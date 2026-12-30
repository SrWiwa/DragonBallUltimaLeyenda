import { defineAction, z, type ActionsModule, type Ctx } from "@hatch/space-sdk";
import { and, asc, desc, eq, isNull, ne, or, sql, type SQL } from "drizzle-orm";
import type { BatchItem } from "drizzle-orm/batch";
import * as schema from "./schema";
import {
  BANNERS, CARDS, CARD_MAP, RARITY_ORDER, bannerLockMessage, bannerPoolForGender, canonicalCardIdForGender,
  canonicalTeamForGender, isBannerLocked, isCardVisibleForGender, isChosenCounterpartCard,
  mergeChosenCounterpartOwned, RARITY_XP_PER_DUPE, defaultEquipped, getCard,
  heroNameFor, leagueFor, learnedMoves, learnset, maxRarityTier, rarityTierForXp, seasonKey, xpForLevel,
  SAGA3_CARD_IDS, SAGA4_CARD_IDS, SAGA5_CARD_IDS, SAGA6_CARD_IDS,
  type Rarity,
} from "./catalog";
import {
  aiChoice, createBattle, resolveRound,
  type BattleState, type Choice, type Difficulty, type FighterInput,
} from "./engine";
import { CHAPTERS, STORY_BATTLE_EVENTS, chapterById, spouseFighters, swapSpouseCardId, type StoryFighter } from "./story";
import {
  MISSIONS, allMissionStates, missionById, missionClaimId, missionProgressValue,
  missionReward, missionState, type MissionProgress,
} from "./missions";

/** Marca en achievements de que el progreso de historia es de la Saga 1
 *  nueva: partidas antiguas (historia borrada) sin marca empiezan en 0. */
const SAGA1_MARKER = "__saga1_v1";
function hasSaga1Marker(achievementsJson: string): boolean {
  try {
    const list = JSON.parse(achievementsJson) as unknown;
    return Array.isArray(list) && list.includes(SAGA1_MARKER);
  } catch { return false; }
}
function storyFighterInput(f: StoryFighter, gender: "chico" | "chica"): FighterInput {
  const card = getCard(f.cardId);
  return {
    cardId: f.cardId, level: f.level, boss: f.boss,
    displayName: f.displayLabel ?? (card.name === "{hero}" ? heroNameFor(gender) : undefined),
    anonymous: !!f.displayLabel,
  };
}

type Db = ReturnType<Ctx["db"]>;

function viewerKey(ctx: Ctx): { key: string; name: string | null; canWrite: boolean } {
  const v = ctx.viewer;
  // La partida del propietario solo se abre cuando el runtime verifica que
  // quien llama ES el propietario (o su Muse actuando por él). Sin viewer,
  // en grupo o con enlace de invitado nunca se cae en la cuenta "owner":
  // se juega como invitado de solo lectura, sin tocar ninguna partida.
  if (!v) return { key: "guest:anon", name: null, canWrite: false };
  if (v.source === "peer") return { key: `peer:${v.museId}`, name: v.name ?? null, canWrite: v.role !== "view" };
  if (v.source === "local") {
    if (v.onBehalfOf) return { key: `peer:${v.onBehalfOf.museId}`, name: v.onBehalfOf.name ?? null, canWrite: v.onBehalfOf.role !== "view" };
    if (v.isOwner === true) return { key: "owner", name: null, canWrite: true };
    return { key: "guest:group", name: null, canWrite: false };
  }
  if (v.isOwner === true) return { key: "owner", name: null, canWrite: true };
  return { key: `guest:${v.shareId}`, name: null, canWrite: false };
}

// Cartas fuera del catálogo (p. ej. las de la historia borrada): sus filas
// se conservan en la DB pero no se muestran ni juegan, y no rompen la partida.
function inCatalog(cardId: string): boolean { return CARD_MAP.has(cardId); }
function requireCatalog(cardId: string) {
  if (!inCatalog(cardId)) throw new Error("Esa carta ya no forma parte del juego.");
}

function requireWrite(ctx: Ctx) {
  if (!viewerKey(ctx).canWrite) throw new Error("No tienes permiso para jugar en este espacio.");
}

async function ensureProfile(ctx: Ctx) {
  const db = ctx.db<typeof schema>();
  const { key, name, canWrite } = viewerKey(ctx);
  const rows = await db.select().from(schema.profiles).where(eq(schema.profiles.id, key)).limit(1);
  let profile = rows[0];
  if (!profile) {
    if (!canWrite) {
      // Invitado o solo-lectura sin partida: perfil efímero en memoria, sin
      // escribir nada en la DB ni crearle cuenta a nadie.
      const now = new Date();
      return {
        id: key, heroName: null, heroGender: "chico", displayName: name, zeni: 0, stones: 0,
        storyChapter: 0, towerFloor: 1, rankedPoints: 1000, season: seasonKey(),
        dragonBalls: 0, moveReminders: 0, wins: 0, lastDaily: "", summonPity: 0,
        achievements: "[]", losses: 0, createdAt: now, updatedAt: now,
      } satisfies typeof schema.profiles.$inferSelect;
    }
    const season = seasonKey();
    await db.insert(schema.profiles).values({ id: key, displayName: name, season });
    profile = (await db.select().from(schema.profiles).where(eq(schema.profiles.id, key)).limit(1))[0]!;
  }
  const season = seasonKey();
  if (profile.season !== season) {
    const points = 1000 + Math.round((profile.rankedPoints - 1000) / 2);
    if (canWrite) {
      await db.update(schema.profiles)
        .set({ season, rankedPoints: points, updatedAt: new Date() })
        .where(and(eq(schema.profiles.id, key), eq(schema.profiles.season, profile.season)));
    }
    profile = { ...profile, season, rankedPoints: points };
  }
  // Migración Saga 1: un storyChapter sin marca es de la historia borrada;
  // la saga nueva empieza en el capítulo 0 sin tocar el resto de la partida.
  if (profile.storyChapter !== 0 && !hasSaga1Marker(profile.achievements)) {
    if (canWrite) {
      await db.update(schema.profiles).set({ storyChapter: 0, updatedAt: new Date() })
        .where(and(eq(schema.profiles.id, key), eq(schema.profiles.storyChapter, profile.storyChapter)));
    }
    profile = { ...profile, storyChapter: 0 };
  }
  if (canWrite) await migrateChosenCounterpart(db, profile);
  return profile;
}

/** Sin doble protagonista en DB: funde la contraparte elegida (Shara si
 *  chica, Shion si chico) en hero-* con máximos de nivel/dupes/rareza y
 *  reescribe el equipo sin duplicados. La opuesta queda invocable. */
async function migrateChosenCounterpart(
  db: Db, profile: typeof schema.profiles.$inferSelect,
) {
  const gender = profile.heroGender === "chica" ? "chica" as const : "chico" as const;
  const rows = await db.select().from(schema.ownedCards)
    .where(eq(schema.ownedCards.profileId, profile.id));
  const chosen = rows.filter((o) => isChosenCounterpartCard(o.cardId, gender));
  const slots = await db.select().from(schema.teamSlots)
    .where(eq(schema.teamSlots.profileId, profile.id)).orderBy(asc(schema.teamSlots.slot));
  const team = canonicalTeamForGender(slots.map((x) => x.cardId), gender);
  const teamChanged = team.length !== slots.length
    || team.some((id, i) => id !== slots[i]?.cardId);
  if (chosen.length === 0 && !teamChanged) return;
  const parsed = rows.filter((o) => inCatalog(o.cardId)).map((o) => ({
    cardId: o.cardId, level: o.level, xp: o.xp, dupes: o.dupes,
    rarityXp: o.rarityXp, rarityTier: o.rarityTier,
    equipped: JSON.parse(o.equipped) as string[],
    forgotten: JSON.parse(o.forgotten) as string[],
    pendingLearn: JSON.parse(o.pendingLearn) as string[],
  }));
  const merged = new Map(mergeChosenCounterpartOwned(parsed, gender).map((o) => [o.cardId, o]));
  const stmts: Stmt[] = [];
  for (const row of chosen) {
    const heroId = canonicalCardIdForGender(row.cardId, gender);
    const hero = rows.find((o) => o.cardId === heroId);
    const next = merged.get(heroId)!;
    if (hero) {
      stmts.push(db.update(schema.ownedCards).set({
        level: next.level, xp: next.xp, dupes: next.dupes,
        rarityXp: next.rarityXp, rarityTier: next.rarityTier,
        equipped: JSON.stringify(next.equipped),
        forgotten: JSON.stringify(next.forgotten),
        pendingLearn: JSON.stringify(next.pendingLearn),
        version: hero.version + 1,
      }).where(and(
        eq(schema.ownedCards.id, hero.id),
        eq(schema.ownedCards.version, hero.version),
      )));
    } else {
      stmts.push(db.insert(schema.ownedCards).values({
        profileId: profile.id, cardId: heroId, level: next.level, xp: next.xp,
        dupes: next.dupes, rarityXp: next.rarityXp, rarityTier: next.rarityTier,
        equipped: JSON.stringify(next.equipped),
        forgotten: JSON.stringify(next.forgotten),
        pendingLearn: JSON.stringify(next.pendingLearn),
        version: 0,
      }));
    }
    stmts.push(db.delete(schema.ownedCards).where(and(
      eq(schema.ownedCards.id, row.id),
      eq(schema.ownedCards.version, row.version),
    )));
  }
  if (teamChanged) {
    stmts.push(db.delete(schema.teamSlots).where(eq(schema.teamSlots.profileId, profile.id)));
    stmts.push(...team.filter((id) => merged.has(id)).map((cardId, slot) =>
      db.insert(schema.teamSlots).values({ profileId: profile.id, slot, cardId })));
  }
  if (stmts.length) await runBatch(db, stmts);
}

// ---- Recompensas transaccionales e idempotentes ----
// Cada operación que cobra o paga se aplica en UNA transacción (db.batch)
// guardada por un reclamo en reward_claims: pending -> spent -> done.
// - El primer statement inserta el reclamo (si ya existe, no hace nada).
// - El segundo lo pasa a "spent" solo si se cumple la condición de cobro o
//   de derecho (saldo suficiente, combate terminado, héroe sin crear…).
// - Todos los efectos van guardados por exists(reclamo en "spent"): si la
//   condición no se cumplió, o el reclamo ya estaba "done" (reintento), no
//   se aplica ningún efecto. Nada de cobrar sin entregar ni pagar dos veces.
// - El último statement marca el reclamo "done" con el resultado guardado,
//   así un reintento con la misma clave devuelve el mismo resultado.
type Stmt = BatchItem<"sqlite">;

async function runBatch(db: Db, stmts: Stmt[]): Promise<unknown[]> {
  const [first, ...rest] = stmts;
  if (!first) return [];
  return db.batch([first, ...rest]) as Promise<unknown[]>;
}
function claimGuard(claimId: string, status: string): SQL {
  return sql`exists (select 1 from reward_claims where id = ${claimId} and status = ${status})`;
}
function claimInsert(db: Db, claimId: string, payload: string): Stmt {
  return db.insert(schema.rewardClaims)
    .values({ id: claimId, status: "pending", payload })
    .onConflictDoNothing();
}
/** pending -> spent solo si `condition` se cumple en la misma transacción. */
function claimSpend(db: Db, claimId: string, payload: string, condition: SQL): Stmt {
  return db.update(schema.rewardClaims).set({ status: "spent", payload })
    .where(and(
      eq(schema.rewardClaims.id, claimId),
      eq(schema.rewardClaims.status, "pending"),
      condition,
    )).returning({ id: schema.rewardClaims.id });
}
function claimDone(db: Db, claimId: string): Stmt {
  return db.update(schema.rewardClaims).set({ status: "done" })
    .where(and(eq(schema.rewardClaims.id, claimId), eq(schema.rewardClaims.status, "spent")))
    .returning({ id: schema.rewardClaims.id });
}
async function readClaim(db: Db, claimId: string) {
  return (await db.select().from(schema.rewardClaims)
    .where(eq(schema.rewardClaims.id, claimId)).limit(1))[0];
}
const rowsOf = (result: unknown): unknown[] => (Array.isArray(result) ? result : []);

/** Concesión de carta como statement guardado por el reclamo: si ya la
 *  tienes, el duplicado suma XP de rareza (upsert atómico relativo). */
function grantCardStmt(
  db: Db, claimId: string, profileId: string, cardId: string, startLevel = 1,
): Stmt {
  const card = getCard(cardId);
  const equipped = defaultEquipped(card, startLevel);
  const forgotten = learnedMoves(card, startLevel).map((m) => m.id).filter((id) => !equipped.includes(id));
  const maxTier = maxRarityTier(card);
  return db.run(sql`
    insert into owned_cards
      (profile_id, card_id, level, xp, dupes, rarity_xp, rarity_tier, equipped, forgotten, pending_learn, version, created_at)
    select ${profileId}, ${cardId}, ${startLevel}, 0, 0, 0, 0,
      ${JSON.stringify(equipped)}, ${JSON.stringify(forgotten)}, '[]', 0, ${Date.now()}
    where ${claimGuard(claimId, "spent")}
    on conflict(profile_id, card_id) do update set
      dupes = owned_cards.dupes + 1,
      rarity_xp = owned_cards.rarity_xp + ${RARITY_XP_PER_DUPE},
      rarity_tier = min(${maxTier}, case
        when owned_cards.rarity_xp + ${RARITY_XP_PER_DUPE} >= 1350 then 6
        when owned_cards.rarity_xp + ${RARITY_XP_PER_DUPE} >= 1000 then 5
        when owned_cards.rarity_xp + ${RARITY_XP_PER_DUPE} >= 700 then 4
        when owned_cards.rarity_xp + ${RARITY_XP_PER_DUPE} >= 450 then 3
        when owned_cards.rarity_xp + ${RARITY_XP_PER_DUPE} >= 250 then 2
        when owned_cards.rarity_xp + ${RARITY_XP_PER_DUPE} >= 100 then 1
        else 0 end),
      version = owned_cards.version + 1`);
}

/** Resultado previsto de conceder una carta, simulando sobre la colección
 *  leída (para mostrar nueva/duplicado sin esperar a la transacción). */
function grantPreview(
  sim: Map<string, { dupes: number; rarityXp: number; rarityTier: number }>,
  cardId: string,
): { isNew: boolean; dupes: number; rarityTier: number; rarityTierUp: boolean } {
  const card = getCard(cardId);
  const maxTier = maxRarityTier(card);
  const prev = sim.get(cardId);
  if (!prev) {
    sim.set(cardId, { dupes: 0, rarityXp: 0, rarityTier: 0 });
    return { isNew: true, dupes: 0, rarityTier: 0, rarityTierUp: false };
  }
  const rarityXp = prev.rarityXp + RARITY_XP_PER_DUPE;
  const rarityTier = Math.min(maxTier, rarityTierForXp(rarityXp));
  const next = { dupes: prev.dupes + 1, rarityXp, rarityTier };
  sim.set(cardId, next);
  return { isNew: false, dupes: next.dupes, rarityTier, rarityTierUp: rarityTier > prev.rarityTier };
}

type OwnedRow = typeof schema.ownedCards.$inferSelect;
interface XpResult {
  level: number; xp: number; equipped: string[]; forgotten: string[]; pending: string[];
  leveled: { cardId: string; from: number; to: number }[];
  autoLearned: { cardId: string; moveId: string }[];
}
/** Calcula el efecto de ganar XP sobre una carta (nivel, ataques aprendidos
 *  tipo Pokémon: auto-equipados si hay hueco, pendientes si ya tiene 4). */
function computeXp(row: OwnedRow, xp: number): XpResult | null {
  if (row.level >= 200) return null;
  const card = getCard(row.cardId);
  let equipped = JSON.parse(row.equipped) as string[];
  let forgotten = JSON.parse(row.forgotten) as string[];
  const pending = JSON.parse(row.pendingLearn) as string[];
  if (equipped.length === 0) {
    equipped = defaultEquipped(card, row.level);
    forgotten = learnedMoves(card, row.level).map((m) => m.id).filter((id) => !equipped.includes(id));
  }
  let level = row.level; let cur = row.xp + xp;
  while (level < 200 && cur >= xpForLevel(level)) { cur -= xpForLevel(level); level += 1; }
  if (level >= 200) { level = 200; cur = 0; }
  const autoLearned: { cardId: string; moveId: string }[] = [];
  if (level > row.level) {
    const newMoves = learnset(card).filter((m) => m.learnLevel > row.level && m.learnLevel <= level);
    for (const m of newMoves) {
      if (equipped.includes(m.id) || pending.includes(m.id)) continue;
      if (equipped.length < 4) { equipped.push(m.id); autoLearned.push({ cardId: row.cardId, moveId: m.id }); }
      else pending.push(m.id);
    }
  }
  return {
    level, xp: cur, equipped, forgotten, pending,
    leveled: level > row.level ? [{ cardId: row.cardId, from: row.level, to: level }] : [],
    autoLearned,
  };
}
/** XP como statement guardado por el reclamo y por la versión de la carta:
 *  si otra petición la tocó a la vez, no pisa nada y el llamador reintenta
 *  con addXp sobre el estado fresco. */
function xpStmt(db: Db, claimId: string, row: OwnedRow, result: XpResult): Stmt {
  return db.update(schema.ownedCards).set({
    level: result.level, xp: result.xp,
    equipped: JSON.stringify(result.equipped),
    forgotten: JSON.stringify(result.forgotten),
    pendingLearn: JSON.stringify(result.pending),
    version: row.version + 1,
  }).where(and(
    eq(schema.ownedCards.id, row.id),
    eq(schema.ownedCards.version, row.version),
    claimGuard(claimId, "spent"),
  )).returning({ id: schema.ownedCards.id });
}

async function addXp(db: Db, profileId: string, cardIds: string[], xp: number) {
  const leveled: { cardId: string; from: number; to: number }[] = [];
  const autoLearned: { cardId: string; moveId: string }[] = [];
  for (const cardId of cardIds) {
    if (!inCatalog(cardId)) continue;
    // Compare-and-swap por versión: si otra petición tocó la carta a la vez,
    // se relee y se reaplica sobre el estado fresco (sin perder ni duplicar XP).
    for (let attempt = 0; attempt < 6; attempt++) {
      const row = (await db.select().from(schema.ownedCards)
        .where(and(eq(schema.ownedCards.profileId, profileId), eq(schema.ownedCards.cardId, cardId))).limit(1))[0];
      if (!row) break;
      const result = computeXp(row, xp);
      if (!result) break;
      const updated = await db.update(schema.ownedCards).set({
        level: result.level, xp: result.xp,
        equipped: JSON.stringify(result.equipped),
        forgotten: JSON.stringify(result.forgotten),
        pendingLearn: JSON.stringify(result.pending),
        version: row.version + 1,
      }).where(and(eq(schema.ownedCards.id, row.id), eq(schema.ownedCards.version, row.version)))
        .returning({ id: schema.ownedCards.id });
      if (updated.length === 0) continue;
      leveled.push(...result.leveled);
      autoLearned.push(...result.autoLearned);
      break;
    }
  }
  return { leveled, autoLearned };
}

async function teamInputs(db: Db, profileId: string, gender: "chico" | "chica"): Promise<FighterInput[]> {
  const slots = await db.select().from(schema.teamSlots)
    .where(eq(schema.teamSlots.profileId, profileId)).orderBy(asc(schema.teamSlots.slot));
  const owned = await db.select().from(schema.ownedCards).where(eq(schema.ownedCards.profileId, profileId));
  const merged = mergeChosenCounterpartOwned(
    owned.filter((o) => inCatalog(o.cardId)).map((o) => ({
      cardId: o.cardId, level: o.level, xp: o.xp, dupes: o.dupes,
      rarityXp: o.rarityXp, rarityTier: o.rarityTier,
      equipped: JSON.parse(o.equipped) as string[],
      forgotten: JSON.parse(o.forgotten) as string[],
      pendingLearn: JSON.parse(o.pendingLearn) as string[],
    })), gender);
  const byId = new Map(merged.map((o) => [o.cardId, o]));
  let ids = canonicalTeamForGender(slots.map((s) => s.cardId), gender)
    .filter((id) => byId.has(id) && inCatalog(id));
  if (ids.length === 0) {
    ids = [...merged].sort((a, b) => b.level - a.level).slice(0, 6).map((o) => o.cardId);
  }
  return ids.slice(0, 6).map((cardId) => {
    const o = byId.get(cardId)!;
    const card = getCard(cardId);
    return {
      cardId, level: o.level, rarityTier: o.rarityTier,
      equipped: [...o.equipped],
      displayName: card.name === "{hero}" ? heroNameFor(gender) : card.name,
    };
  });
}

const profileSchema = z.object({
  heroName: z.string().nullable(), heroGender: z.enum(["chico", "chica"]),
  displayName: z.string().nullable(),
  zeni: z.number(), stones: z.number(), dragonBalls: z.number(), moveReminders: z.number(),
  storyChapter: z.number(), towerFloor: z.number(),
  rankedPoints: z.number(), season: z.string(), wins: z.number(), losses: z.number(),
  summonPity: z.number(), dailyAvailable: z.boolean(), achievements: z.array(z.string()),
});
const ownedSchema = z.object({
  cardId: z.string(), level: z.number(), xp: z.number(), dupes: z.number(),
  rarityXp: z.number(), rarityTier: z.number(),
  equipped: z.array(z.string()), forgotten: z.array(z.string()), pendingLearn: z.array(z.string()),
});

function publicProfile(p: typeof schema.profiles.$inferSelect) {
  return {
    heroName: p.heroName ? heroNameFor(p.heroGender === "chica" ? "chica" : "chico") : null, heroGender: p.heroGender === "chica" ? "chica" as const : "chico" as const,
    displayName: p.displayName, zeni: p.zeni, stones: p.stones,
    dragonBalls: p.dragonBalls, moveReminders: p.moveReminders,
    storyChapter: Math.min(CHAPTERS.length, Math.max(0, p.storyChapter)), towerFloor: p.towerFloor, rankedPoints: p.rankedPoints,
    season: p.season, wins: p.wins, losses: p.losses,
    summonPity: p.summonPity,
    dailyAvailable: p.lastDaily !== new Date().toISOString().slice(0, 10),
    achievements: JSON.parse(p.achievements) as string[],
  };
}

const choiceSchema = z.union([
  z.object({ kind: z.literal("attack"), moveId: z.string() }),
  z.object({ kind: z.literal("ultimate") }),
  z.object({ kind: z.literal("switch"), index: z.number().int().min(0).max(5) }),
  z.object({ kind: z.literal("charge") }),
  z.object({ kind: z.literal("guard") }),
  // Sin transformarse ni fusionarse: no son elecciones de combate. Solo un
  // evento guionizado de historia puede transformar/fusionar a alguien.
]);

function missionProgressOf(
  profile: typeof schema.profiles.$inferSelect,
  owned: { cardId: string; level: number }[],
): MissionProgress {
  const catalogOwned = owned.filter((o) => inCatalog(o.cardId));
  return {
    towerFloor: profile.towerFloor,
    cards: catalogOwned.length,
    wins: profile.wins,
    storyChapter: Math.min(CHAPTERS.length, Math.max(0, profile.storyChapter)),
    maxLevel: catalogOwned.reduce((max, o) => Math.max(max, o.level), 0),
  };
}

/** Recompensas PvE: solo las concede el servidor al resolver un combate
 *  que él mismo creó (startPveBattle/pveMove), nunca un resultado que
 *  declare el cliente. Cualquier combate da zeni y gemas, y rara vez una
 *  Bola de Dragón o un objeto recordador.
 *
 *  Transaccional e idempotente: todo (monedas, avance de historia/torre,
 *  cartas desbloqueadas, XP del equipo y el resultado guardado en el
 *  combate) se aplica en un solo batch guardado por el reclamo
 *  `pve:<battleId>`. Si la petición se repite o el proceso muere a mitad,
 *  el reclamo impide pagar dos veces y la siguiente llamada devuelve el
 *  resultado ya guardado; si murió antes del batch, se recalcula y se
 *  aplica entonces. */
async function grantPveRewards(
  db: Db,
  battleId: number,
  profile: typeof schema.profiles.$inferSelect,
  mode: "story" | "training" | "tower",
  chapterId: number | undefined,
  difficulty: Difficulty,
  won: boolean,
  teamCardIds: string[],
) {
  const claimId = `pve:${battleId}`;
  const existing = await readClaim(db, claimId);
  if (existing?.status === "done" && existing.payload) {
    return JSON.parse(existing.payload) as PveRewards;
  }
  const owned = await db.select().from(schema.ownedCards).where(eq(schema.ownedCards.profileId, profile.id));
  const ownedById = new Map(owned.map((o) => [o.cardId, o]));
  const team = teamCardIds.filter((id) => ownedById.has(id) && inCatalog(id));
  let zeni = 0; let stones = 0; let xp = 0; let reminderBonus = 0;
  let ballChance = won ? 0.08 : 0.03;
  const grantedCards: string[] = [];
  let dupeCard: string | null = null;
  const grantStmts: Stmt[] = [];
  const progressStmts: Stmt[] = [];
  let firstClear = false;
  if (mode === "story") {
    const chapter = chapterId !== undefined ? chapterById(chapterId) : undefined;
    if (!chapter || chapter.noBattle) {
      throw new Error("Ese capítulo de historia no tiene combate jugable.");
    }
    // Primera vez: recompensa completa, cartas del capítulo y avance
    // secuencial. Repetir un capítulo ya completado da una parte y nunca
    // vuelve a entregar cartas ni a avanzar el progreso.
    firstClear = won && chapter.id === profile.storyChapter + 1;
    xp = won ? 250 + chapter.level * 35 : 110 + chapter.level * 10;
    if (!won) { zeni = 250; stones = 4; }
    else if (firstClear) {
      stones = chapter.rewardStones; zeni = chapter.rewardZeni;
      const grantIds = chapter.grantCards.map((id) => swapSpouseCardId(id, profile.heroGender === "chica" ? "chica" as const : "chico" as const));
      grantedCards.push(...grantIds);
      grantStmts.push(...grantIds.map(
        (cardId) => grantCardStmt(db, claimId, profile.id, cardId, chapter.level)));
      progressStmts.push(db.update(schema.profiles).set({
        storyChapter: chapter.id,
        achievements: sql`case when exists (
            select 1 from json_each(${schema.profiles.achievements}) where value = ${SAGA1_MARKER})
          then ${schema.profiles.achievements}
          else json_insert(${schema.profiles.achievements}, '$[#]', ${SAGA1_MARKER}) end`,
        updatedAt: new Date(),
      }).where(and(
        eq(schema.profiles.id, profile.id),
        eq(schema.profiles.storyChapter, chapter.id - 1),
        claimGuard(claimId, "spent"),
      )));
    } else {
      stones = Math.ceil(chapter.rewardStones * 0.25);
      zeni = Math.ceil(chapter.rewardZeni * 0.25);
      xp = Math.ceil(xp * 0.5);
    }
  } else if (mode === "training") {
    const mult = { facil: 1, normal: 1.8, dificil: 3.2, extremo: 5.5 }[difficulty];
    xp = Math.round((won ? 300 : 110) * mult);
    zeni = won ? Math.round(900 * mult) : 250;
    stones = won ? { facil: 10, normal: 18, dificil: 30, extremo: 50 }[difficulty] : 4;
    ballChance = won
      ? { facil: 0.03, normal: 0.05, dificil: 0.08, extremo: 0.12 }[difficulty]
      : 0.02;
  } else {
    const floor = profile.towerFloor;
    xp = won ? 240 + floor * 90 : 100 + floor * 25;
    zeni = won ? 700 + floor * 350 : 300;
    stones = won ? (floor % 5 === 0 ? 60 : 20) : 6;
    ballChance = won ? 0.09 : 0.03;
    if (won) {
      // Subir de piso se reclama condicionalmente: un mismo piso no sube dos veces.
      progressStmts.push(db.update(schema.profiles)
        .set({ towerFloor: floor + 1, updatedAt: new Date() })
        .where(and(
          eq(schema.profiles.id, profile.id),
          eq(schema.profiles.towerFloor, floor),
          claimGuard(claimId, "spent"),
        )));
    }
  }
  const dragonBall = Math.random() < ballChance;
  const reminder = Math.random() < (won ? 0.05 : 0.02);
  if (reminder) reminderBonus += 1;
  // XP del equipo calculada sobre las filas leídas; cada statement lleva
  // CAS por versión dentro de la transacción.
  const xpStmts: Stmt[] = [];
  const xpCards: string[] = [];
  const leveled: PveRewards["leveled"] = [];
  const autoLearned: PveRewards["autoLearned"] = [];
  for (const cardId of team) {
    const row = ownedById.get(cardId);
    if (!row) continue;
    const result = computeXp(row, xp);
    if (!result) continue;
    xpStmts.push(xpStmt(db, claimId, row, result));
    xpCards.push(cardId);
    leveled.push(...result.leveled);
    autoLearned.push(...result.autoLearned);
  }
  const rewards: PveRewards = {
    won, zeni, stones, xp, dragonBall, reminder, grantedCards, dupeCard, leveled, autoLearned,
    ...(mode === "story" ? {
      firstClear, chapterId,
      storyChapter: firstClear && chapterId !== undefined ? chapterId : profile.storyChapter,
      bannerUnlocked: firstClear && chapterId !== undefined && (chapterId === 60 || chapterId === 120 || chapterId === 150 || chapterId >= CHAPTERS.length),
    } : {}),
  };
  const payload = JSON.stringify(rewards);
  const stmts: Stmt[] = [
    claimInsert(db, claimId, payload),
    // Solo se paga si el combate está terminado en la DB (lo marcó el CAS
    // de pveMove) y el reclamo aún no se había gastado.
    claimSpend(db, claimId, payload, sql`exists (
      select 1 from pve_battles where id = ${battleId} and status = 'finished')`),
    db.update(schema.profiles).set({
      zeni: sql`${schema.profiles.zeni} + ${zeni}`,
      stones: sql`${schema.profiles.stones} + ${stones}`,
      dragonBalls: sql`${schema.profiles.dragonBalls} + ${dragonBall ? 1 : 0}`,
      moveReminders: sql`${schema.profiles.moveReminders} + ${reminderBonus}`,
      updatedAt: new Date(),
    }).where(and(eq(schema.profiles.id, profile.id), claimGuard(claimId, "spent"))),
    ...progressStmts,
    ...grantStmts,
    ...xpStmts,
    db.update(schema.pveBattles).set({ rewards: payload })
      .where(and(eq(schema.pveBattles.id, battleId), claimGuard(claimId, "spent"))),
    claimDone(db, claimId),
  ];
  const results = await runBatch(db, stmts);
  if (rowsOf(results[1]).length === 0) {
    // Otra petición ya pagó (o el combate no está terminado): se devuelve
    // el resultado guardado sin volver a pagar.
    const claim = await readClaim(db, claimId);
    if (claim?.status === "done" && claim.payload) {
      return JSON.parse(claim.payload) as PveRewards;
    }
    throw new Error("Las recompensas de este combate aún no se pueden conceder.");
  }
  // XP que no entró por un cambio concurrente de la carta: se reaplica
  // sobre el estado fresco (el resto ya quedó pagado una sola vez).
  const xpOffset = 3 + progressStmts.length + grantStmts.length;
  const missed = xpCards.filter((_, i) => rowsOf(results[xpOffset + i]).length === 0);
  if (missed.length) {
    const retry = await addXp(db, profile.id, missed, xp);
    rewards.leveled = [...leveled.filter((l) => !missed.includes(l.cardId)), ...retry.leveled];
    rewards.autoLearned = [...autoLearned.filter((l) => !missed.includes(l.cardId)), ...retry.autoLearned];
    await db.update(schema.rewardClaims).set({ payload: JSON.stringify(rewards) })
      .where(and(eq(schema.rewardClaims.id, claimId), eq(schema.rewardClaims.status, "done")));
    await db.update(schema.pveBattles).set({ rewards: JSON.stringify(rewards) })
      .where(eq(schema.pveBattles.id, battleId));
  }
  return rewards;
}

interface PveRewards {
  won: boolean; zeni: number; stones: number; xp: number;
  dragonBall: boolean; reminder: boolean;
  grantedCards: string[]; dupeCard: string | null;
  firstClear?: boolean; chapterId?: number; storyChapter?: number;
  bannerUnlocked?: boolean;
  leveled: { cardId: string; from: number; to: number }[];
  autoLearned: { cardId: string; moveId: string }[];
}

const STARTER_TEAM = ["hero-base"];

/** Equipo inicial garantizado: si el jugador no tiene ninguna carta (p. ej.
 *  una partida antigua donde renombrar fijó el nombre sin crear el héroe),
 *  se le entrega el equipo inicial una sola vez, en una transacción. */
async function ensureStarterTeam(db: Db, profileId: string) {
  const owned = await db.select().from(schema.ownedCards)
    .where(eq(schema.ownedCards.profileId, profileId));
  if (owned.some((o) => inCatalog(o.cardId))) return;
  const claimId = `starter-v2:${profileId}`;
  await runBatch(db, [
    claimInsert(db, claimId, "{}"),
    // Solo si sigue sin ninguna carta dentro de la transacción.
    claimSpend(db, claimId, "{}", sql`not exists (
      select 1 from owned_cards where profile_id = ${profileId}
        and card_id in (${sql.join([...CARD_MAP.keys()].map((id) => sql`${id}`), sql`, `)}))`),
    ...STARTER_TEAM.map((cardId) => grantCardStmt(db, claimId, profileId, cardId, 5)),
    ...STARTER_TEAM.map((cardId, slot) => db.run(sql`
      insert into team_slots (profile_id, slot, card_id)
      select ${profileId}, ${slot}, ${cardId}
      where ${claimGuard(claimId, "spent")}
      on conflict(profile_id, slot) do nothing`)),
    claimDone(db, claimId),
  ]);
}

/** Crea el héroe (nombre + equipo, desde 0 gemas y 0 zeni) en una transacción
 *  idempotente; si ya existía, solo garantiza el equipo inicial. */
async function createHeroOnce(
  db: Db, profile: typeof schema.profiles.$inferSelect, name: string,
  gender: "chico" | "chica" = "chico",
) {
  if (profile.heroName) {
    await ensureStarterTeam(db, profile.id);
    return;
  }
  const claimId = `create-hero:${profile.id}`;
  const results = await runBatch(db, [
    claimInsert(db, claimId, "{}"),
    // Solo quien crea el héroe por primera vez fija nombre y equipo.
    claimSpend(db, claimId, "{}", sql`exists (
      select 1 from profiles where id = ${profile.id} and hero_name is null)`),
    db.update(schema.profiles).set({
      heroName: heroNameFor(gender), heroGender: gender,
      updatedAt: new Date(),
    }).where(and(
      eq(schema.profiles.id, profile.id),
      isNull(schema.profiles.heroName),
      claimGuard(claimId, "spent"),
    )),
    ...STARTER_TEAM.map((cardId) => grantCardStmt(db, claimId, profile.id, cardId, 5)),
    ...STARTER_TEAM.map((cardId, slot) => db.run(sql`
      insert into team_slots (profile_id, slot, card_id)
      select ${profile.id}, ${slot}, ${cardId}
      where ${claimGuard(claimId, "spent")}
      on conflict(profile_id, slot) do nothing`)),
    claimDone(db, claimId),
  ]);
  if (rowsOf(results[1]).length === 0) {
    // Otra petición creó el héroe a la vez (o ya existía): equipo garantizado.
    await ensureStarterTeam(db, profile.id);
  }
}

// ---- Exportar / importar / borrar partida ----
// Mismo formato de fichero versionado que la web local:
// { game, version, exportedAt, save: { profile, owned, team, pve, pvp,
// nextBattleId } }. Una partida exportada en la web se puede importar en
// el Space y al revés; los combates en curso no viajan al servidor
// (pve/pvp se exportan a null y al importar se descartan).
const SAVE_FILE_GAME = "dragon-ball-ultima-leyenda";
const SAVE_FILE_VERSION = 1;

function requireOwner(ctx: Ctx) {
  // Solo el propietario verificado (o su Muse actuando por él): ningún
  // colaborador, invitado o grupo puede exportar, importar ni borrar.
  if (viewerKey(ctx).key !== "owner") {
    throw new Error("Solo el propietario del espacio puede gestionar su partida.");
  }
}

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}
function clampInt(v: unknown, min: number, max: number, fallback: number): number {
  const n = typeof v === "number" ? v : Number(v);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, Math.round(n)));
}
function stringList(v: unknown, max: number): string[] {
  if (!Array.isArray(v)) return [];
  return [...new Set(v.filter((x): x is string => typeof x === "string"))].slice(0, max);
}

interface SanitizedSave {
  profile: {
    heroName: string | null; heroGender: "chico" | "chica"; displayName: string | null;
    zeni: number; stones: number; dragonBalls: number; moveReminders: number;
    storyChapter: number; towerFloor: number; rankedPoints: number; season: string;
    wins: number; losses: number; summonPity: number; lastDaily: string;
    achievements: string[];
  };
  owned: {
    cardId: string; level: number; xp: number; dupes: number;
    rarityXp: number; rarityTier: number;
    equipped: string[]; forgotten: string[]; pendingLearn: string[];
  }[];
  team: string[];
}

/** Valida y sanea una partida importada antes de tocar la DB: si el
 *  fichero no cuadra, error claro y la partida actual queda intacta.
 *  Las cartas desconocidas se filtran. */
function sanitizeImportedSave(raw: unknown): SanitizedSave {
  let data: unknown = raw;
  if (isRecord(raw) && ("game" in raw || "save" in raw || "version" in raw)) {
    if (raw.game !== SAVE_FILE_GAME) {
      throw new Error("Ese fichero no es una partida de Dragon Ball: La Última Leyenda.");
    }
    if (raw.version !== SAVE_FILE_VERSION) {
      throw new Error(`Versión de partida no compatible (${String(raw.version)}). Exporta la partida de nuevo con la versión actual del juego.`);
    }
    data = raw.save;
  }
  if (!isRecord(data) || !isRecord(data.profile)) {
    throw new Error("Fichero de partida no válido: falta el perfil del jugador.");
  }
  if (!isRecord(data.owned) && !Array.isArray(data.owned)) {
    throw new Error("Fichero de partida no válido: falta la colección de cartas.");
  }
  const p = data.profile;
  if (p.heroName !== null && p.heroName !== undefined && typeof p.heroName !== "string") {
    throw new Error("Fichero de partida no válido: nombre de protagonista incorrecto.");
  }
  const heroName = typeof p.heroName === "string" ? p.heroName.trim() : null;
  if (heroName !== null && (heroName.length < 2 || heroName.length > 18)) {
    throw new Error("Fichero de partida no válido: el nombre del protagonista debe tener entre 2 y 18 letras.");
  }
  const ownedEntries: [string, unknown][] = isRecord(data.owned)
    ? Object.entries(data.owned)
    : (data.owned as unknown[]).filter(isRecord)
      .map((o) => [String(o.cardId ?? ""), o] as [string, unknown]);
  let owned: SanitizedSave["owned"] = [];
  const seen = new Set<string>();
  for (const [key, value] of ownedEntries) {
    if (!isRecord(value)) continue;
    const cardId = typeof value.cardId === "string" ? value.cardId : key;
    if (!CARD_MAP.has(cardId) || seen.has(cardId)) continue;
    seen.add(cardId);
    const card = getCard(cardId);
    const level = clampInt(value.level, 1, 200, 1);
    const moveIds = new Set(learnset(card).map((m) => m.id));
    const validMoves = (v: unknown, max: number) =>
      stringList(v, 64).filter((id) => moveIds.has(id)).slice(0, max);
    let equipped = validMoves(value.equipped, 4);
    if (equipped.length === 0) equipped = defaultEquipped(card, level);
    owned.push({
      cardId, level,
      xp: clampInt(value.xp, 0, 10_000_000, 0),
      dupes: clampInt(value.dupes, 0, 999_999, 0),
      rarityXp: clampInt(value.rarityXp, 0, 10_000_000, 0),
      rarityTier: clampInt(value.rarityTier, 0, maxRarityTier(card), 0),
      equipped,
      forgotten: validMoves(value.forgotten, 64).filter((id) => !equipped.includes(id)),
      pendingLearn: validMoves(value.pendingLearn, 64).filter((id) => !equipped.includes(id)),
    });
  }
  const gender = p.heroGender === "chica" ? "chica" as const : "chico" as const;
  owned = mergeChosenCounterpartOwned(owned, gender);
  const ownedIds = new Set(owned.map((o) => o.cardId));
  let team = canonicalTeamForGender(stringList(data.team, 6), gender)
    .filter((id) => ownedIds.has(id)).slice(0, 6);
  if (heroName && owned.length === 0) {
    const card = getCard("hero-base");
    const equipped = defaultEquipped(card, 5);
    owned.push({
      cardId: "hero-base", level: 5, xp: 0, dupes: 0, rarityXp: 0, rarityTier: 0,
      equipped,
      forgotten: learnedMoves(card, 5).map((m) => m.id).filter((id) => !equipped.includes(id)),
      pendingLearn: [],
    });
    team = ["hero-base"];
  }
  return {
    profile: {
      heroName: heroName ? heroNameFor(p.heroGender === "chica" ? "chica" : "chico") : null,
      heroGender: p.heroGender === "chica" ? "chica" : "chico",
      displayName: typeof p.displayName === "string" ? p.displayName.slice(0, 60) : null,
      zeni: clampInt(p.zeni, 0, 999_999_999, 0),
      stones: clampInt(p.stones, 0, 999_999_999, 0),
      dragonBalls: clampInt(p.dragonBalls, 0, 7, 0),
      moveReminders: clampInt(p.moveReminders, 0, 9_999, 0),
      storyChapter: stringList(p.achievements, 10000).includes(SAGA1_MARKER)
        ? clampInt(p.storyChapter, 0, CHAPTERS.length, 0) : 0,
      towerFloor: clampInt(p.towerFloor, 1, 9_999, 1),
      rankedPoints: clampInt(p.rankedPoints, 0, 99_999, 1000),
      season: typeof p.season === "string" && /^\d{4}-\d{2}$/.test(p.season) ? p.season : seasonKey(),
      wins: clampInt(p.wins, 0, 999_999, 0),
      losses: clampInt(p.losses, 0, 999_999, 0),
      summonPity: clampInt(p.summonPity, 0, 999, 0),
      lastDaily: typeof p.lastDaily === "string" && /^\d{4}-\d{2}-\d{2}$/.test(p.lastDaily) ? p.lastDaily : "",
      achievements: stringList(p.achievements, 10000),
    },
    owned, team,
  };
}

/** Borra todo lo ligado a la partida en statements de una transacción:
 *  cartas, equipo, cola y combates, y los reclamos del perfil (para que
 *  crear protagonista de nuevo vuelva a entregar moneda y equipo). */
function wipeSaveStmts(db: Db, profileId: string): Stmt[] {
  return [
    db.delete(schema.ownedCards).where(eq(schema.ownedCards.profileId, profileId)),
    db.delete(schema.teamSlots).where(eq(schema.teamSlots.profileId, profileId)),
    db.delete(schema.pvpQueue).where(eq(schema.pvpQueue.profileId, profileId)),
    db.delete(schema.pveBattles).where(eq(schema.pveBattles.profileId, profileId)),
    db.delete(schema.pvpBattles).where(or(
      eq(schema.pvpBattles.aProfile, profileId),
      eq(schema.pvpBattles.bProfile, profileId),
    )),
    db.delete(schema.rewardClaims).where(sql`
      id like ${`%:${profileId}`} or id like ${`%:${profileId}:%`}`),
  ];
}

export const Actions = {
  getState: defineAction({
    description: "Estado del jugador: perfil, colección, equipo, PvP activo y clasificación ranked.",
    request: z.object({}),
    response: z.object({
      profile: profileSchema,
      owned: z.array(ownedSchema),
      team: z.array(z.string()),
      inQueue: z.boolean(),
      pvp: z.object({
        battleId: z.number(), side: z.enum(["a", "b"]), opponentName: z.string(),
        stateJson: z.string(), waitingOpponent: z.boolean(), status: z.string(),
        won: z.boolean().nullable(), updatedAt: z.string(),
      }).nullable(),
      leaderboard: z.array(z.object({
        name: z.string(), heroName: z.string().nullable(), points: z.number(),
        wins: z.number(), losses: z.number(), isYou: z.boolean(),
        heroGender: z.enum(["chico", "chica"]),
      })),
    }),
    async handler(ctx) {
      const db = ctx.db<typeof schema>();
      let profile = await ensureProfile(ctx);
      const owned = (await db.select().from(schema.ownedCards).where(eq(schema.ownedCards.profileId, profile.id)))
        .filter((o) => inCatalog(o.cardId));
      const slots = await db.select().from(schema.teamSlots)
        .where(eq(schema.teamSlots.profileId, profile.id)).orderBy(asc(schema.teamSlots.slot));
      const queue = await db.select().from(schema.pvpQueue).where(eq(schema.pvpQueue.profileId, profile.id)).limit(1);
      const battles = await db.select().from(schema.pvpBattles)
        .orderBy(desc(schema.pvpBattles.id)).limit(30);
      const mine = battles.find((b) => b.aProfile === profile.id || b.bProfile === profile.id);
      // Si un combate ranked terminó pero su resultado no llegó a pagarse
      // (proceso muerto a mitad), se completa ahora: el reclamo impide
      // pagarlo dos veces.
      if (mine?.status === "finished" && mine.winnerProfile && viewerKey(ctx).canWrite) {
        await applyRankedResult(db, mine.id, mine.aProfile, mine.bProfile, mine.winnerProfile);
        profile = (await db.select().from(schema.profiles)
          .where(eq(schema.profiles.id, profile.id)).limit(1))[0] ?? profile;
      }
      let pvp = null;
      const mineState = mine ? JSON.parse(mine.state) as BattleState : null;
      const minePlayable = !!mineState && [...mineState.a.fighters, ...mineState.b.fighters].every((f) => inCatalog(f.cardId));
      if (mine && minePlayable && (mine.status === "active" || Date.now() - mine.updatedAt.getTime() < 1000 * 60 * 60 * 24)) {
        const side = mine.aProfile === profile.id ? "a" as const : "b" as const;
        const oppId = side === "a" ? mine.bProfile : mine.aProfile;
        const opp = (await db.select().from(schema.profiles).where(eq(schema.profiles.id, oppId)).limit(1))[0];
        const myMove = side === "a" ? mine.moveA : mine.moveB;
        pvp = {
          battleId: mine.id, side,
          opponentName: opp?.displayName ?? (opp ? heroNameFor(opp.heroGender === "chica" ? "chica" : "chico") : "Rival"),
          stateJson: mine.state,
          waitingOpponent: mine.status === "active" && myMove !== null,
          status: mine.status,
          won: mine.winnerProfile ? mine.winnerProfile === profile.id : null,
          updatedAt: mine.updatedAt.toISOString(),
        };
      }
      const top = await db.select().from(schema.profiles)
        .orderBy(desc(schema.profiles.rankedPoints)).limit(20);
      return {
        profile: publicProfile(profile),
        owned: owned.map((o) => ({
          cardId: o.cardId, level: o.level, xp: o.xp, dupes: o.dupes,
          rarityXp: o.rarityXp, rarityTier: o.rarityTier,
          equipped: JSON.parse(o.equipped) as string[],
          forgotten: JSON.parse(o.forgotten) as string[],
          pendingLearn: JSON.parse(o.pendingLearn) as string[],
        })),
        team: slots.map((s) => s.cardId).filter(inCatalog),
        inQueue: queue.length > 0,
        pvp,
        leaderboard: top.filter((p) => p.heroName).map((p) => ({
          name: p.displayName ?? heroNameFor(p.heroGender === "chica" ? "chica" : "chico"), heroName: heroNameFor(p.heroGender === "chica" ? "chica" : "chico"),
          points: p.rankedPoints, wins: p.wins, losses: p.losses, isYou: p.id === profile.id,
          heroGender: p.heroGender === "chica" ? "chica" as const : "chico" as const,
        })),
      };
    },
  }),

  createHero: defineAction({
    description: "Crea el protagonista (Shion si es chico, Shara si es chica) y entrega el equipo inicial.",
    request: z.object({
      name: z.string().trim().max(18).optional(),
      gender: z.enum(["chico", "chica"]).default("chico"),
    }),
    response: z.object({ ok: z.boolean() }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      requireWrite(ctx);
      const profile = await ensureProfile(ctx);
      await createHeroOnce(db, profile, heroNameFor(args.gender), args.gender);
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  renameHero: defineAction({
    description: "Deja el nombre canónico del protagonista, Shion o Shara (si aún no tiene héroe, lo crea con su equipo inicial).",
    request: z.object({ name: z.string().trim().max(18).optional() }),
    response: z.object({ ok: z.boolean() }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      requireWrite(ctx);
      const profile = await ensureProfile(ctx);
      if (!profile.heroName) {
        // Renombrar sin héroe creado equivale a crearlo: nunca puede dejar
        // al jugador con nombre pero sin equipo inicial ni moneda.
        await createHeroOnce(db, profile, heroNameFor(profile.heroGender === "chica" ? "chica" : "chico"), profile.heroGender === "chica" ? "chica" : "chico");
      } else {
        await db.update(schema.profiles).set({ heroName: heroNameFor(profile.heroGender === "chica" ? "chica" : "chico"), updatedAt: new Date() })
          .where(eq(schema.profiles.id, profile.id));
        // Partidas antiguas que quedaron sin equipo inicial se reparan aquí.
        await ensureStarterTeam(db, profile.id);
      }
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  setTeam: defineAction({
    description: "Guarda el equipo de hasta 6 cartas.",
    request: z.object({ cardIds: z.array(z.string()).max(6) }),
    response: z.object({ ok: z.boolean() }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      requireWrite(ctx);
      const profile = await ensureProfile(ctx);
      const owned = await db.select().from(schema.ownedCards).where(eq(schema.ownedCards.profileId, profile.id));
      const ownedIds = new Set(owned.map((o) => o.cardId));
      const ids = canonicalTeamForGender(args.cardIds, profile.heroGender === "chica" ? "chica" : "chico")
        .filter((id) => ownedIds.has(id) && inCatalog(id)).slice(0, 6);
      // Borrar e insertar en una transacción: nunca queda medio equipo.
      await runBatch(db, [
        db.delete(schema.teamSlots).where(eq(schema.teamSlots.profileId, profile.id)),
        ...ids.map((cardId, slot) => db.insert(schema.teamSlots)
          .values({ profileId: profile.id, slot, cardId })),
      ]);
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  resolveLearn: defineAction({
    description: "Resuelve un ataque nuevo pendiente: sustituye uno equipado (que pasa a olvidado) u olvida el nuevo.",
    request: z.object({
      cardId: z.string(), moveId: z.string(),
      replaceMoveId: z.string().nullable(),
    }),
    response: z.object({ ok: z.boolean() }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      requireWrite(ctx);
      const profile = await ensureProfile(ctx);
      requireCatalog(args.cardId);
      const row = (await db.select().from(schema.ownedCards)
        .where(and(eq(schema.ownedCards.profileId, profile.id), eq(schema.ownedCards.cardId, args.cardId))).limit(1))[0];
      if (!row) throw new Error("No tienes esa carta.");
      let equipped = JSON.parse(row.equipped) as string[];
      let forgotten = JSON.parse(row.forgotten) as string[];
      let pending = JSON.parse(row.pendingLearn) as string[];
      if (!pending.includes(args.moveId)) throw new Error("Ese ataque no está pendiente de aprender.");
      pending = pending.filter((id) => id !== args.moveId);
      if (args.replaceMoveId) {
        if (!equipped.includes(args.replaceMoveId)) throw new Error("El ataque a sustituir no está equipado.");
        equipped = equipped.map((id) => (id === args.replaceMoveId ? args.moveId : id));
        if (!forgotten.includes(args.replaceMoveId)) forgotten.push(args.replaceMoveId);
      } else if (equipped.length < 4) {
        equipped.push(args.moveId);
      } else {
        if (!forgotten.includes(args.moveId)) forgotten.push(args.moveId);
      }
      const applied = await db.update(schema.ownedCards).set({
        equipped: JSON.stringify(equipped),
        forgotten: JSON.stringify(forgotten),
        pendingLearn: JSON.stringify(pending),
        version: sql`${schema.ownedCards.version} + 1`,
      }).where(and(
        eq(schema.ownedCards.id, row.id),
        eq(schema.ownedCards.version, row.version),
      )).returning({ id: schema.ownedCards.id });
      if (applied.length === 0) throw new Error("La carta cambió a la vez. Recarga e inténtalo de nuevo.");
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  remindMove: defineAction({
    description: "Usa un objeto recordador para recuperar un ataque olvidado, sustituyendo uno equipado si ya tiene 4.",
    request: z.object({
      cardId: z.string(), moveId: z.string(),
      replaceMoveId: z.string().nullable(),
      idempotencyKey: z.string().trim().min(8).max(64).optional(),
    }),
    response: z.object({ ok: z.boolean() }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      requireWrite(ctx);
      const profile = await ensureProfile(ctx);
      requireCatalog(args.cardId);
      const claimId = `remind:${profile.id}:${args.idempotencyKey ?? crypto.randomUUID()}`;
      const existing = await readClaim(db, claimId);
      if (existing?.status === "done") return { ok: true };
      const row = (await db.select().from(schema.ownedCards)
        .where(and(eq(schema.ownedCards.profileId, profile.id), eq(schema.ownedCards.cardId, args.cardId))).limit(1))[0];
      if (!row) throw new Error("No tienes esa carta.");
      let equipped = JSON.parse(row.equipped) as string[];
      let forgotten = JSON.parse(row.forgotten) as string[];
      if (!forgotten.includes(args.moveId)) throw new Error("Ese ataque no está olvidado.");
      forgotten = forgotten.filter((id) => id !== args.moveId);
      if (equipped.length < 4) {
        equipped.push(args.moveId);
      } else {
        if (!args.replaceMoveId || !equipped.includes(args.replaceMoveId)) {
          throw new Error("Elige qué ataque equipado sustituye.");
        }
        equipped = equipped.map((id) => (id === args.replaceMoveId ? args.moveId : id));
        forgotten.push(args.replaceMoveId);
      }
      // Cobro del objeto y cambio de ataques en una sola transacción: si no
      // hay objeto, no se toca la carta; si se repite, no se cobra dos veces.
      const results = await runBatch(db, [
        claimInsert(db, claimId, "{}"),
        claimSpend(db, claimId, "{}", sql`exists (
          select 1 from profiles where id = ${profile.id} and move_reminders >= 1)`),
        db.update(schema.profiles).set({
          moveReminders: sql`${schema.profiles.moveReminders} - 1`, updatedAt: new Date(),
        }).where(and(eq(schema.profiles.id, profile.id), claimGuard(claimId, "spent"))),
        db.update(schema.ownedCards).set({
          equipped: JSON.stringify(equipped),
          forgotten: JSON.stringify(forgotten),
          version: row.version + 1,
        }).where(and(
          eq(schema.ownedCards.id, row.id),
          eq(schema.ownedCards.version, row.version),
          claimGuard(claimId, "spent"),
        )).returning({ id: schema.ownedCards.id }),
        claimDone(db, claimId),
      ]);
      if (rowsOf(results[1]).length === 0) {
        const claim = await readClaim(db, claimId);
        if (claim?.status === "done") return { ok: true };
        throw new Error("No tienes objetos recordadores. Se consiguen rara vez en combates.");
      }
      if (rowsOf(results[3]).length === 0) {
        // La carta cambió a la vez y el objeto ya se cobró: se reaplica el
        // cambio sobre el estado fresco sin volver a cobrar.
        const fresh = (await db.select().from(schema.ownedCards)
          .where(eq(schema.ownedCards.id, row.id)).limit(1))[0];
        if (fresh && (JSON.parse(fresh.forgotten) as string[]).includes(args.moveId)) {
          let eq2 = JSON.parse(fresh.equipped) as string[];
          let fg2 = (JSON.parse(fresh.forgotten) as string[]).filter((id) => id !== args.moveId);
          if (eq2.length < 4) eq2.push(args.moveId);
          else if (args.replaceMoveId && eq2.includes(args.replaceMoveId)) {
            eq2 = eq2.map((id) => (id === args.replaceMoveId ? args.moveId : id));
            fg2.push(args.replaceMoveId);
          } else {
            fg2.push(args.moveId);
          }
          await db.update(schema.ownedCards).set({
            equipped: JSON.stringify(eq2), forgotten: JSON.stringify(fg2),
            version: sql`${schema.ownedCards.version} + 1`,
          }).where(eq(schema.ownedCards.id, row.id));
        }
      }
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  trainCard: defineAction({
    description: "Entrena una carta que posees gastando zeni para ganar experiencia.",
    request: z.object({
      cardId: z.string(), sessions: z.number().int().min(1).max(20),
      idempotencyKey: z.string().trim().min(8).max(64).optional(),
    }),
    response: z.object({
      ok: z.boolean(),
      leveled: z.array(z.object({ cardId: z.string(), from: z.number(), to: z.number() })),
      autoLearned: z.array(z.object({ cardId: z.string(), moveId: z.string() })),
    }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      requireWrite(ctx);
      const profile = await ensureProfile(ctx);
      requireCatalog(args.cardId);
      const claimId = `train:${profile.id}:${args.idempotencyKey ?? crypto.randomUUID()}`;
      const existing = await readClaim(db, claimId);
      if (existing?.status === "done" && existing.payload) {
        const saved = JSON.parse(existing.payload) as {
          leveled: { cardId: string; from: number; to: number }[];
          autoLearned: { cardId: string; moveId: string }[];
        };
        return { ok: true, ...saved };
      }
      // Propiedad (y nivel) ANTES de cobrar: entrenar una carta que no
      // tienes, o ya al nivel máximo, no cuesta ni un zeni.
      const row = (await db.select().from(schema.ownedCards)
        .where(and(eq(schema.ownedCards.profileId, profile.id), eq(schema.ownedCards.cardId, args.cardId))).limit(1))[0];
      if (!row) throw new Error("No tienes esa carta: solo puedes entrenar cartas de tu colección.");
      const xp = args.sessions * 420;
      const result = computeXp(row, xp);
      if (!result) throw new Error("Esa carta ya está al nivel máximo (200).");
      const cost = args.sessions * 800;
      const payload = JSON.stringify({ leveled: result.leveled, autoLearned: result.autoLearned });
      // Cobro y XP en una sola transacción guardada por el reclamo.
      const results = await runBatch(db, [
        claimInsert(db, claimId, payload),
        claimSpend(db, claimId, payload, sql`exists (
          select 1 from profiles where id = ${profile.id} and zeni >= ${cost})`),
        db.update(schema.profiles).set({
          zeni: sql`${schema.profiles.zeni} - ${cost}`, updatedAt: new Date(),
        }).where(and(eq(schema.profiles.id, profile.id), claimGuard(claimId, "spent"))),
        xpStmt(db, claimId, row, result),
        claimDone(db, claimId),
      ]);
      if (rowsOf(results[1]).length === 0) {
        const claim = await readClaim(db, claimId);
        if (claim?.status === "done" && claim.payload) {
          return { ok: true, ...JSON.parse(claim.payload) };
        }
        throw new Error("No tienes zeni suficiente. El zeni solo se gasta entrenando y se gana en cualquier combate.");
      }
      let { leveled, autoLearned } = result;
      if (rowsOf(results[3]).length === 0) {
        // La carta cambió a la vez: el cobro ya es firme, la XP se reaplica
        // sobre el estado fresco sin volver a cobrar.
        const retry = await addXp(db, profile.id, [args.cardId], xp);
        leveled = retry.leveled; autoLearned = retry.autoLearned;
        await db.update(schema.rewardClaims)
          .set({ payload: JSON.stringify({ leveled, autoLearned }) })
          .where(and(eq(schema.rewardClaims.id, claimId), eq(schema.rewardClaims.status, "done")));
      }
      ctx.invalidateQueries();
      return { ok: true, leveled, autoLearned };
    },
  }),

  summon: defineAction({
    description: "Invocación con gemas en un banner (Leyendas, Divino, Personajes Historia bloqueado hasta completar la Saga 1, Saga 2 solo con sus 23 cartas bloqueado hasta completar la Saga 2, o Saga 3 solo con sus 7 cartas bloqueado hasta completar la Saga 3) o invocación especial de Shenron con 7 Bolas de Dragón.",
    request: z.object({
      bannerId: z.string(), count: z.union([z.literal(1), z.literal(10)]),
      idempotencyKey: z.string().trim().min(8).max(64).optional(),
    }),
    response: z.object({
      results: z.array(z.object({
        cardId: z.string(), isNew: z.boolean(), dupes: z.number(),
        rarityTier: z.number(), rarityTierUp: z.boolean(),
      })),
      stonesLeft: z.number(), dragonBallsLeft: z.number(),
    }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      requireWrite(ctx);
      const profile = await ensureProfile(ctx);
      type SummonResult = {
        cardId: string; isNew: boolean; dupes: number;
        rarityTier: number; rarityTierUp: boolean;
      };
      type SummonPayload = { results: SummonResult[]; stonesLeft: number; dragonBallsLeft: number };
      const claimId = `summon:${profile.id}:${args.idempotencyKey ?? crypto.randomUUID()}`;
      const existing = await readClaim(db, claimId);
      if (existing?.status === "done" && existing.payload) {
        return JSON.parse(existing.payload) as SummonPayload;
      }
      const owned = await db.select().from(schema.ownedCards)
        .where(eq(schema.ownedCards.profileId, profile.id));
      const sim = new Map(owned.map((o) => [o.cardId, {
        dupes: o.dupes, rarityXp: o.rarityXp, rarityTier: o.rarityTier,
      }]));
      // Cobro y entrega de cartas en una sola transacción guardada por el
      // reclamo: si el saldo no alcanza no se entrega nada, y un reintento
      // con la misma clave devuelve el mismo resultado sin cobrar otra vez.
      const applySummon = async (
        cardIds: string[],
        spendCondition: SQL,
        spendStmt: Stmt,
        payload: SummonPayload,
      ): Promise<boolean> => {
        const payloadJson = JSON.stringify(payload);
        const results = await runBatch(db, [
          claimInsert(db, claimId, payloadJson),
          claimSpend(db, claimId, payloadJson, spendCondition),
          spendStmt,
          ...cardIds.map((cardId) => grantCardStmt(db, claimId, profile.id, cardId, 1)),
          claimDone(db, claimId),
        ]);
        return rowsOf(results[1]).length > 0;
      };
      // Invocación especial: 7 Bolas de Dragón -> Shenron concede una
      // carta LR o Divina garantizada.
      if (args.bannerId === "shenron") {
        if (profile.dragonBalls < 7) {
          throw new Error(`Necesitas las 7 Bolas de Dragón para invocar a Shenron. Tienes ${profile.dragonBalls}. Se consiguen rara vez en cualquier combate.`);
        }
        const pool = CARDS.filter((c) => c.obtain === "gacha"
          && isCardVisibleForGender(c.id, profile.heroGender === "chica" ? "chica" : "chico")
          && (profile.storyChapter >= 150 || !SAGA3_CARD_IDS.has(c.id))
          && (profile.storyChapter >= 210 || !SAGA4_CARD_IDS.has(c.id))
          && (profile.storyChapter >= 248 || !SAGA5_CARD_IDS.has(c.id))
          && (profile.storyChapter >= 308 || !SAGA6_CARD_IDS.has(c.id))
          && (c.rarity === "LR" || c.rarity === "DIVINA"));
        const divina = pool.filter((c) => c.rarity === "DIVINA");
        const lr = pool.filter((c) => c.rarity === "LR");
        const candidates = Math.random() < 0.35 && divina.length ? divina : lr;
        const cardId = candidates[Math.floor(Math.random() * candidates.length)]!.id;
        const payload: SummonPayload = {
          results: [{ cardId, ...grantPreview(sim, cardId) }],
          stonesLeft: profile.stones,
          dragonBallsLeft: profile.dragonBalls - 7,
        };
        const applied = await applySummon(
          [cardId],
          sql`exists (select 1 from profiles where id = ${profile.id} and dragon_balls >= 7)`,
          db.update(schema.profiles).set({
            dragonBalls: sql`${schema.profiles.dragonBalls} - 7`, updatedAt: new Date(),
          }).where(and(eq(schema.profiles.id, profile.id), claimGuard(claimId, "spent"))),
          payload,
        );
        if (!applied) {
          const claim = await readClaim(db, claimId);
          if (claim?.status === "done" && claim.payload) {
            return JSON.parse(claim.payload) as SummonPayload;
          }
          throw new Error("Necesitas las 7 Bolas de Dragón para invocar a Shenron. Se consiguen rara vez en cualquier combate.");
        }
        ctx.invalidateQueries();
        return payload;
      }
      const banner = BANNERS.find((b) => b.id === args.bannerId);
      if (!banner) throw new Error("Banner desconocido.");
      if (isBannerLocked(banner, profile.storyChapter)) {
        throw new Error(bannerLockMessage(banner, profile.storyChapter));
      }
      const cost = args.count === 10 ? banner.cost10 : banner.cost1;
      const pool = bannerPoolForGender(banner, profile.heroGender === "chica" ? "chica" : "chico", profile.storyChapter);
      const rollRarity = (): Rarity => {
        const total = banner.rates.reduce((sum, [, w]) => sum + w, 0);
        let r = Math.random() * total;
        for (const [rarity, w] of banner.rates) { r -= w; if (r <= 0) return rarity; }
        return "SR";
      };
      const pick = (rarity: Rarity): string => {
        let candidates = pool.filter((c) => c.rarity === rarity);
        if (candidates.length === 0) {
          const idx = RARITY_ORDER.indexOf(rarity);
          for (let d = 1; d < RARITY_ORDER.length && candidates.length === 0; d++) {
            candidates = pool.filter((c) => c.rarity === RARITY_ORDER[idx - d] || c.rarity === RARITY_ORDER[idx + d]);
          }
        }
        return candidates[Math.floor(Math.random() * candidates.length)]!.id;
      };
      // Pity SSR+ con fallback: banners sin UR (Saga 3) dan SSR/DIVINA
      // según sus tasas, nunca una rareza inexistente en su pool.
      const pickPity = (): string => {
        if (pool.some((c) => c.rarity === "UR") && pool.some((c) => c.rarity === "SSR")) return pick(Math.random() < 0.25 ? "UR" : "SSR");
        const options = banner.rates.filter(([r]) =>
          RARITY_ORDER.indexOf(r) >= RARITY_ORDER.indexOf("SSR")
          && pool.some((c) => c.rarity === r));
        const total = options.reduce((sum, [, w]) => sum + w, 0);
        let roll = Math.random() * total;
        for (const [rarity, w] of options) { roll -= w; if (roll <= 0) return pick(rarity); }
        return pick(options[options.length - 1]![0]);
      };
      // El pity se reclama junto al gasto dentro de la transacción: dos
      // summons en paralelo no pueden gastar el mismo pity garantizado; el
      // que pierde relee el contador fresco y vuelve a tirar con él.
      for (let attempt = 0; attempt < 6; attempt++) {
        const fresh = attempt === 0 ? profile
          : (await db.select().from(schema.profiles).where(eq(schema.profiles.id, profile.id)).limit(1))[0] ?? profile;
        if (fresh.stones < cost) throw new Error("No tienes gemas suficientes. Las gemas se ganan en cualquier combate.");
        const cardIds: string[] = [];
        for (let i = 0; i < args.count; i++) cardIds.push(pick(rollRarity()));
        if (args.count === 10 && !cardIds.some((id) => RARITY_ORDER.indexOf(getCard(id).rarity) >= RARITY_ORDER.indexOf("SR"))) {
          cardIds[9] = pick("SR");
        }
        // Pity visible: SSR o mejor garantizado cada 30 tiradas sin SSR+
        let pity = fresh.summonPity;
        for (let i = 0; i < cardIds.length; i++) {
          pity += 1;
          const tier = RARITY_ORDER.indexOf(getCard(cardIds[i]!).rarity);
          if (tier >= RARITY_ORDER.indexOf("SSR")) pity = 0;
          else if (pity >= 30) { cardIds[i] = pickPity(); pity = 0; }
        }
        const simAttempt = new Map([...sim].map(([k, v]) => [k, { ...v }]));
        const payload: SummonPayload = {
          results: cardIds.map((cardId) => ({ cardId, ...grantPreview(simAttempt, cardId) })),
          stonesLeft: fresh.stones - cost,
          dragonBallsLeft: fresh.dragonBalls,
        };
        const applied = await applySummon(
          cardIds,
          sql`exists (select 1 from profiles where id = ${profile.id}
            and stones >= ${cost} and summon_pity = ${fresh.summonPity})`,
          db.update(schema.profiles).set({
            stones: sql`${schema.profiles.stones} - ${cost}`, summonPity: pity, updatedAt: new Date(),
          }).where(and(eq(schema.profiles.id, profile.id), claimGuard(claimId, "spent"))),
          payload,
        );
        if (applied) {
          ctx.invalidateQueries();
          return payload;
        }
        const claim = await readClaim(db, claimId);
        if (claim?.status === "done" && claim.payload) {
          return JSON.parse(claim.payload) as SummonPayload;
        }
        // Saldo o pity cambiaron en paralelo: reintentar con datos frescos.
      }
      throw new Error("Otra invocación se cruzó con la tuya. Inténtalo de nuevo.");
    },
  }),

  completeStoryChapter: defineAction({
    description: "Completa un capítulo de historia sin combate de la Saga 1 (desbloqueo secuencial): primera vez entrega recompensas y cartas; repetirlo no vuelve a pagar.",
    request: z.object({ chapterId: z.number().int() }),
    response: z.object({
      ok: z.boolean(), firstClear: z.boolean(), zeni: z.number(), stones: z.number(),
      grantedCards: z.array(z.string()), storyChapter: z.number(), bannerUnlocked: z.boolean(),
    }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      requireWrite(ctx);
      const profile = await ensureProfile(ctx);
      if (!profile.heroName) throw new Error("Primero crea tu protagonista.");
      const chapter = chapterById(args.chapterId);
      if (!chapter) throw new Error("Ese capítulo no existe.");
      if (!chapter.noBattle) {
        throw new Error("Ese capítulo tiene combate: léelo y gana el combate para completarlo.");
      }
      if (chapter.id <= profile.storyChapter) {
        return {
          ok: true, firstClear: false, zeni: 0, stones: 0, grantedCards: [],
          storyChapter: profile.storyChapter, bannerUnlocked: false,
        };
      }
      if (chapter.id > profile.storyChapter + 1) {
        throw new Error(
          `Capítulo bloqueado: la historia se juega en orden. `
          + `Completa antes el capítulo ${profile.storyChapter + 1}.`);
      }
      const result = {
        ok: true, firstClear: true, zeni: chapter.rewardZeni, stones: chapter.rewardStones,
        grantedCards: chapter.grantCards.map((id) => swapSpouseCardId(id, profile.heroGender === "chica" ? "chica" as const : "chico" as const)), storyChapter: chapter.id,
        bannerUnlocked: chapter.id === 60 || chapter.id === 120 || chapter.id === 150 || chapter.id >= CHAPTERS.length,
      };
      const payload = JSON.stringify(result);
      const claimId = `story-first:${profile.id}:${chapter.id}`;
      const results = await runBatch(db, [
        claimInsert(db, claimId, payload),
        claimSpend(db, claimId, payload, sql`exists (
          select 1 from profiles where id = ${profile.id}
            and story_chapter = ${chapter.id - 1})`),
        db.update(schema.profiles).set({
          zeni: sql`${schema.profiles.zeni} + ${chapter.rewardZeni}`,
          stones: sql`${schema.profiles.stones} + ${chapter.rewardStones}`,
          storyChapter: chapter.id,
          achievements: sql`case when exists (
              select 1 from json_each(${schema.profiles.achievements}) where value = ${SAGA1_MARKER})
            then ${schema.profiles.achievements}
            else json_insert(${schema.profiles.achievements}, '$[#]', ${SAGA1_MARKER}) end`,
          updatedAt: new Date(),
        }).where(and(
          eq(schema.profiles.id, profile.id),
          eq(schema.profiles.storyChapter, chapter.id - 1),
          claimGuard(claimId, "spent"),
        )),
        ...chapter.grantCards.map((id) => swapSpouseCardId(id, profile.heroGender === "chica" ? "chica" as const : "chico" as const)).map(
          (cardId) => grantCardStmt(db, claimId, profile.id, cardId, chapter.level)),
        claimDone(db, claimId),
      ]);
      if (rowsOf(results[1]).length === 0) {
        const claim = await readClaim(db, claimId);
        if (claim?.status === "done") {
          const fresh = (await db.select().from(schema.profiles)
            .where(eq(schema.profiles.id, profile.id)).limit(1))[0] ?? profile;
          return {
            ok: true, firstClear: false, zeni: 0, stones: 0, grantedCards: [],
            storyChapter: fresh.storyChapter, bannerUnlocked: false,
          };
        }
        throw new Error("Capítulo bloqueado: la historia se juega en orden.");
      }
      ctx.invalidateQueries();
      return result;
    },
  }),

  startPveBattle: defineAction({
    description: "Crea en el servidor un combate PvE (historia Saga 1 con equipo fijo del capítulo y desbloqueo secuencial, o entrenamiento/torre con tu equipo): el servidor elige rivales y dificultad según tu progreso y guarda el estado; las recompensas solo se dan al resolverlo aquí.",
    request: z.object({
      mode: z.enum(["story", "training", "tower"]),
      chapterId: z.number().int().optional(),
      difficulty: z.enum(["facil", "normal", "dificil", "extremo"]).optional(),
    }),
    response: z.object({ battleId: z.number(), stateJson: z.string() }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      requireWrite(ctx);
      const profile = await ensureProfile(ctx);
      if (!profile.heroName) throw new Error("Primero crea tu protagonista.");
      // Historia: equipo fijo pertinente del capítulo, nunca el mazo del
      // jugador (ni sus niveles ni sus ataques equipados). Entrenamiento y
      // torre sí usan el equipo del jugador.
      let playerTeam: FighterInput[] = [];
      if (args.mode !== "story") {
        playerTeam = await teamInputs(db, profile.id, profile.heroGender === "chica" ? "chica" : "chico");
        if (playerTeam.length === 0) {
          // Partida antigua sin equipo inicial: se entrega y se reintenta.
          await ensureStarterTeam(db, profile.id);
          playerTeam = await teamInputs(db, profile.id, profile.heroGender === "chica" ? "chica" : "chico");
        }
        if (playerTeam.length === 0) throw new Error("Necesitas al menos una carta en tu equipo.");
      }
      let enemyTeam: FighterInput[] = [];
      let difficulty: Difficulty = "normal";
      let chapterId: number | null = null;
      const shuffledReal = (maxPower: number) => CARDS
        .filter((c) => c.origin === "real" && c.power <= maxPower && inCatalog(c.id))
        .sort(() => Math.random() - 0.5);
      if (args.mode === "story") {
        const chapter = args.chapterId !== undefined ? chapterById(args.chapterId) : undefined;
        if (!chapter) throw new Error("Ese capítulo no existe.");
        if (chapter.noBattle) throw new Error("Ese capítulo es solo de historia, sin combate.");
        if (chapter.id > profile.storyChapter + 1) {
          throw new Error(
            `Capítulo bloqueado: la historia se juega en orden. `
            + `Completa antes el capítulo ${profile.storyChapter + 1}.`);
        }
        const gender = profile.heroGender === "chica" ? "chica" as const : "chico" as const;
        playerTeam = spouseFighters(chapter.team, gender).map((f) => storyFighterInput(f, gender));
        enemyTeam = spouseFighters(chapter.enemies, gender).map((f) => storyFighterInput(f, gender));
        difficulty = "normal";
        chapterId = chapter.id;
      } else if (args.mode === "training") {
        difficulty = args.difficulty ?? "normal";
        // Dificultad pareja: nunca enemigos +5/+10 niveles. Normales
        // ±2 como mucho y jefe extremo +3; el reto viene de composición,
        // tipos, estrategia y poder de carta acotado a tu equipo.
        const spec = {
          facil: { levelDelta: -2, count: 3, powerDelta: 0 },
          normal: { levelDelta: 0, count: 4, powerDelta: 20 },
          dificil: { levelDelta: 1, count: 5, powerDelta: 40 },
          extremo: { levelDelta: 2, count: 6, powerDelta: 65 },
        }[difficulty];
        const avg = Math.round(playerTeam.reduce((s, f) => s + f.level, 0) / playerTeam.length);
        const avgPower = Math.round(playerTeam.reduce((s, f) => s + getCard(f.cardId).power, 0) / playerTeam.length);
        let pool = shuffledReal(avgPower + spec.powerDelta);
        if (pool.length < spec.count) {
          pool = shuffledReal(999).sort((a, b) => Math.abs(a.power - avgPower) - Math.abs(b.power - avgPower));
        }
        enemyTeam = pool.slice(0, spec.count).map((c, i) => ({
          cardId: c.id,
          level: Math.max(1, Math.min(200, avg + spec.levelDelta - (i % 2)
            + (difficulty === "extremo" && i === spec.count - 1 ? 1 : 0))),
          boss: difficulty === "extremo" && i === spec.count - 1,
        }));
      } else {
        const floor = profile.towerFloor;
        difficulty = floor < 4 ? "normal" : floor < 10 ? "dificil" : "extremo";
        // Torre pareja con tu equipo: el piso sube composición, poder
        // acotado y jefe, no una montaña de niveles imposible.
        const avg = Math.round(playerTeam.reduce((s, f) => s + f.level, 0) / playerTeam.length);
        const avgPower = Math.round(playerTeam.reduce((s, f) => s + getCard(f.cardId).power, 0) / playerTeam.length);
        const count = Math.min(6, 2 + Math.floor(floor / 2));
        let pool = shuffledReal(avgPower + Math.min(70, 20 + floor * 3));
        if (pool.length < count) {
          pool = shuffledReal(999).sort((a, b) => Math.abs(a.power - avgPower) - Math.abs(b.power - avgPower));
        }
        enemyTeam = pool.slice(0, count).map((c, i) => ({
          cardId: c.id,
          level: Math.max(1, Math.min(200, avg + (floor >= 10 ? 1 : 0) - (i % 2)
            + (floor >= 5 && i === count - 1 ? 1 : 0))),
          boss: floor >= 5 && i === count - 1,
        }));
      }
      if (enemyTeam.length === 0) throw new Error("No se pudieron generar rivales para este combate.");
      // Un solo combate PvE activo por jugador: empezar otro abandona el
      // anterior, en la misma transacción que crea el nuevo.
      // Eventos guionizados SOLO en batallas de historia con capítulo:
      // entrenamiento y torre nunca los reciben.
      const state = createBattle(playerTeam, enemyTeam, undefined,
        args.mode === "story" && chapterId !== null
          ? STORY_BATTLE_EVENTS[chapterId] : undefined,
        args.mode === "story" && chapterId !== null
          ? chapterById(chapterId)?.measurementTurns : undefined);
      try {
        const batchResults = await runBatch(db, [
          db.delete(schema.pveBattles)
            .where(and(eq(schema.pveBattles.profileId, profile.id), eq(schema.pveBattles.status, "active"))),
          db.insert(schema.pveBattles).values({
            profileId: profile.id, mode: args.mode, chapterId, difficulty,
            state: JSON.stringify(state),
            team: JSON.stringify(playerTeam.map((f) => f.cardId)),
          }).returning(),
        ]);
        const inserted = rowsOf(batchResults[1]) as { id: number }[];
        ctx.invalidateQueries();
        return { battleId: inserted[0]!.id, stateJson: JSON.stringify(state) };
      } catch {
        // Arranque en paralelo: el índice único deja un solo combate activo;
        // se devuelve el que ganó en vez de crear un segundo para farmear.
        const existing = (await db.select().from(schema.pveBattles)
          .where(and(eq(schema.pveBattles.profileId, profile.id), eq(schema.pveBattles.status, "active")))
          .limit(1))[0];
        if (!existing) throw new Error("No se pudo empezar el combate. Inténtalo de nuevo.");
        return { battleId: existing.id, stateJson: existing.state };
      }
    },
  }),

  pveMove: defineAction({
    description: "Envía tu movimiento en el combate PvE; el servidor resuelve tu turno y el de la IA, y al terminar concede las recompensas una sola vez.",
    request: z.object({ battleId: z.number().int(), choice: choiceSchema }),
    response: z.object({
      stateJson: z.string(),
      rewards: z.object({
        won: z.boolean(),
        zeni: z.number(), stones: z.number(), xp: z.number(),
        dragonBall: z.boolean(), reminder: z.boolean(),
        grantedCards: z.array(z.string()), dupeCard: z.string().nullable(),
        firstClear: z.boolean().optional(), chapterId: z.number().optional(),
        storyChapter: z.number().optional(), bannerUnlocked: z.boolean().optional(),
        leveled: z.array(z.object({ cardId: z.string(), from: z.number(), to: z.number() })),
        autoLearned: z.array(z.object({ cardId: z.string(), moveId: z.string() })),
      }).nullable(),
    }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      requireWrite(ctx);
      const profile = await ensureProfile(ctx);
      const battle = (await db.select().from(schema.pveBattles)
        .where(eq(schema.pveBattles.id, args.battleId)).limit(1))[0];
      if (!battle || battle.profileId !== profile.id) throw new Error("Ese combate no es tuyo.");
      if (battle.status !== "active") {
        // Ya resuelto: se devuelve el resultado guardado, sin volver a pagar.
        // Si el proceso murió entre terminar el combate y pagar, el reclamo
        // de recompensas permite completar el pago ahora, una sola vez.
        let rewards = battle.rewards ? JSON.parse(battle.rewards) : null;
        if (!rewards) {
          const finalState = JSON.parse(battle.state) as BattleState;
          if (finalState.winner) {
            rewards = await grantPveRewards(
              db, battle.id, profile, battle.mode as "story" | "training" | "tower",
              battle.chapterId ?? undefined, battle.difficulty as Difficulty,
              finalState.winner === "a", JSON.parse(battle.team) as string[],
            );
          }
        }
        return { stateJson: battle.state, rewards };
      }
      const state = JSON.parse(battle.state) as BattleState;
      const difficulty = battle.difficulty as Difficulty;
      if (state.pendingSwitch === "a") {
        resolveRound(state, args.choice as Choice, args.choice as Choice);
      } else {
        resolveRound(state, args.choice as Choice, aiChoice(state, "b", difficulty));
      }
      let guard = 0;
      while (state.pendingSwitch === "b" && !state.winner && guard++ < 4) {
        const c = aiChoice(state, "b", difficulty);
        resolveRound(state, c, c);
      }
      // Compare-and-swap por versión: un turno (y su recompensa final) solo
      // lo aplica una petición; la duplicada en paralelo recibe el estado
      // ya resuelto sin volver a resolver ni a pagar.
      const applied = await db.update(schema.pveBattles).set({
        state: JSON.stringify(state),
        status: state.winner ? "finished" : "active",
        version: battle.version + 1,
        updatedAt: new Date(),
      }).where(and(
        eq(schema.pveBattles.id, battle.id),
        eq(schema.pveBattles.version, battle.version),
        eq(schema.pveBattles.status, "active"),
      )).returning({ id: schema.pveBattles.id });
      if (applied.length === 0) {
        const fresh = (await db.select().from(schema.pveBattles)
          .where(eq(schema.pveBattles.id, battle.id)).limit(1))[0];
        if (!fresh) throw new Error("Ese combate ya no existe.");
        // La petición que ganó el CAS paga; si aún no lo hizo, el reclamo
        // hace que este intento complete el pago sin duplicarlo.
        let rewards = fresh.rewards ? JSON.parse(fresh.rewards) : null;
        const freshState = JSON.parse(fresh.state) as BattleState;
        if (!rewards && fresh.status === "finished" && freshState.winner) {
          rewards = await grantPveRewards(
            db, fresh.id, profile, fresh.mode as "story" | "training" | "tower",
            fresh.chapterId ?? undefined, fresh.difficulty as Difficulty,
            freshState.winner === "a", JSON.parse(fresh.team) as string[],
          );
        }
        return { stateJson: fresh.state, rewards };
      }
      let rewards = null;
      if (state.winner) {
        rewards = await grantPveRewards(
          db, battle.id, profile, battle.mode as "story" | "training" | "tower",
          battle.chapterId ?? undefined, difficulty, state.winner === "a",
          JSON.parse(battle.team) as string[],
        );
      }
      ctx.invalidateQueries();
      return { stateJson: JSON.stringify(state), rewards };
    },
  }),

  pveAbandon: defineAction({
    description: "Abandona el combate PvE activo sin recompensas.",
    request: z.object({ battleId: z.number().int() }),
    response: z.object({ ok: z.boolean() }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      requireWrite(ctx);
      const profile = await ensureProfile(ctx);
      await db.delete(schema.pveBattles)
        .where(and(
          eq(schema.pveBattles.id, args.battleId),
          eq(schema.pveBattles.profileId, profile.id),
          eq(schema.pveBattles.status, "active"),
        ));
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  pvpJoin: defineAction({
    description: "Entra en la cola ranked online; si hay rival esperando, crea el combate PvP.",
    request: z.object({}),
    response: z.object({ matched: z.boolean(), battleId: z.number().nullable() }),
    async handler(ctx) {
      const db = ctx.db<typeof schema>();
      requireWrite(ctx);
      const profile = await ensureProfile(ctx);
      if (!profile.heroName) throw new Error("Primero crea tu protagonista.");
      const active = (await db.select().from(schema.pvpBattles)
        .where(eq(schema.pvpBattles.status, "active")).orderBy(desc(schema.pvpBattles.id)))
        .find((b) => b.aProfile === profile.id || b.bProfile === profile.id);
      if (active) return { matched: true, battleId: active.id };
      const waiting = await db.select().from(schema.pvpQueue)
        .where(ne(schema.pvpQueue.profileId, profile.id)).orderBy(asc(schema.pvpQueue.joinedAt)).limit(1);
      const rival = waiting[0];
      if (!rival) {
        await db.insert(schema.pvpQueue).values({ profileId: profile.id })
          .onConflictDoNothing();
        ctx.invalidateQueries();
        return { matched: false, battleId: null };
      }
      const rivalProfile = (await db.select().from(schema.profiles)
        .where(eq(schema.profiles.id, rival.profileId)).limit(1))[0];
      if (!rivalProfile) {
        await db.delete(schema.pvpQueue).where(eq(schema.pvpQueue.profileId, rival.profileId));
        await db.insert(schema.pvpQueue).values({ profileId: profile.id }).onConflictDoNothing();
        return { matched: false, battleId: null };
      }
      const teamA = await teamInputs(db, rival.profileId, rivalProfile.heroGender === "chica" ? "chica" : "chico");
      const teamB = await teamInputs(db, profile.id, profile.heroGender === "chica" ? "chica" : "chico");
      if (teamA.length === 0 || teamB.length === 0) throw new Error("Ambos jugadores necesitan equipo.");
      // Reclamar al rival de la cola atómicamente: si otra petición se lo
      // llevó en paralelo, esta se pone en cola en vez de duplicar combate.
      const claimedRival = await db.delete(schema.pvpQueue)
        .where(eq(schema.pvpQueue.profileId, rival.profileId))
        .returning({ profileId: schema.pvpQueue.profileId });
      if (claimedRival.length === 0) {
        await db.insert(schema.pvpQueue).values({ profileId: profile.id }).onConflictDoNothing();
        ctx.invalidateQueries();
        return { matched: false, battleId: null };
      }
      const state = createBattle(teamA, teamB);
      const batchResults = await runBatch(db, [
        db.insert(schema.pvpBattles).values({
          aProfile: rival.profileId, bProfile: profile.id, state: JSON.stringify(state),
        }).returning(),
        db.delete(schema.pvpQueue).where(eq(schema.pvpQueue.profileId, profile.id)),
      ]);
      const inserted = rowsOf(batchResults[0]) as { id: number }[];
      ctx.invalidateQueries();
      return { matched: true, battleId: inserted[0]!.id };
    },
  }),

  pvpCancel: defineAction({
    description: "Sale de la cola ranked online.",
    request: z.object({}),
    response: z.object({ ok: z.boolean() }),
    async handler(ctx) {
      const db = ctx.db<typeof schema>();
      requireWrite(ctx);
      const profile = await ensureProfile(ctx);
      await db.delete(schema.pvpQueue).where(eq(schema.pvpQueue.profileId, profile.id));
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  pvpMove: defineAction({
    description: "Envía tu movimiento en el combate PvP; cuando ambos han movido, el servidor resuelve el turno.",
    request: z.object({ battleId: z.number().int(), choice: choiceSchema }),
    response: z.object({ resolved: z.boolean(), finished: z.boolean() }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      requireWrite(ctx);
      const profile = await ensureProfile(ctx);
      // Compare-and-swap por versión con reintento: si el rival movió a la
      // vez, se relee el combate y se reaplica tu movimiento sobre el estado
      // fresco; el turno y el resultado ranked se aplican una sola vez.
      for (let attempt = 0; attempt < 6; attempt++) {
        const battle = (await db.select().from(schema.pvpBattles)
          .where(eq(schema.pvpBattles.id, args.battleId)).limit(1))[0];
        if (!battle || battle.status !== "active") throw new Error("Combate no activo.");
        const side = battle.aProfile === profile.id ? "a" : battle.bProfile === profile.id ? "b" : null;
        if (!side) throw new Error("No participas en este combate.");
        const state = JSON.parse(battle.state) as BattleState;
        if (![...state.a.fighters, ...state.b.fighters].every((f) => inCatalog(f.cardId))) {
          throw new Error("Este combate usa una carta retirada momentáneamente. Puedes abandonarlo sin perder tu progreso.");
        }
        let moveA = battle.moveA; let moveB = battle.moveB;
        if (side === "a") moveA = JSON.stringify(args.choice); else moveB = JSON.stringify(args.choice);
        let resolved = false;
        if (state.pendingSwitch) {
          if (state.pendingSwitch === side) {
            resolveRound(state, args.choice as Choice, args.choice as Choice);
            resolved = true; moveA = null; moveB = null;
          }
        } else if (moveA && moveB) {
          resolveRound(state, JSON.parse(moveA) as Choice, JSON.parse(moveB) as Choice);
          resolved = true; moveA = null; moveB = null;
        }
        const status = state.winner ? "finished" : battle.status;
        const winnerProfile = state.winner
          ? (state.winner === "a" ? battle.aProfile : battle.bProfile)
          : battle.winnerProfile;
        const applied = await db.update(schema.pvpBattles).set({
          state: JSON.stringify(state), moveA, moveB, status, winnerProfile,
          version: battle.version + 1, updatedAt: new Date(),
        }).where(and(
          eq(schema.pvpBattles.id, battle.id),
          eq(schema.pvpBattles.version, battle.version),
          eq(schema.pvpBattles.status, "active"),
        )).returning({ id: schema.pvpBattles.id });
        if (applied.length === 0) continue;
        if (state.winner && winnerProfile) {
          await applyRankedResult(db, battle.id, battle.aProfile, battle.bProfile, winnerProfile);
        }
        ctx.invalidateQueries();
        return { resolved, finished: status === "finished" };
      }
      throw new Error("El combate se actualizó a la vez que tu movimiento. Recarga e inténtalo de nuevo.");
    },
  }),

  pvpResign: defineAction({
    description: "Abandona el combate PvP activo (cuenta como derrota ranked).",
    request: z.object({ battleId: z.number().int() }),
    response: z.object({ ok: z.boolean() }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      requireWrite(ctx);
      const profile = await ensureProfile(ctx);
      const battle = (await db.select().from(schema.pvpBattles)
        .where(eq(schema.pvpBattles.id, args.battleId)).limit(1))[0];
      if (!battle || battle.status !== "active") return { ok: true };
      if (battle.aProfile !== profile.id && battle.bProfile !== profile.id) throw new Error("No participas en este combate.");
      const winnerProfile = battle.aProfile === profile.id ? battle.bProfile : battle.aProfile;
      const state = JSON.parse(battle.state) as BattleState;
      state.winner = winnerProfile === battle.aProfile ? "a" : "b";
      state.log.push("Un jugador abandona el combate.");
      const applied = await db.update(schema.pvpBattles).set({
        state: JSON.stringify(state), status: "finished", winnerProfile,
        version: battle.version + 1, updatedAt: new Date(),
      }).where(and(
        eq(schema.pvpBattles.id, battle.id),
        eq(schema.pvpBattles.version, battle.version),
        eq(schema.pvpBattles.status, "active"),
      )).returning({ id: schema.pvpBattles.id });
      if (applied.length > 0) {
        await applyRankedResult(db, battle.id, battle.aProfile, battle.bProfile, winnerProfile);
      }
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  pvpClaim: defineAction({
    description: "Reclama la victoria si el rival lleva más de 24 horas sin mover.",
    request: z.object({ battleId: z.number().int() }),
    response: z.object({ ok: z.boolean() }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      requireWrite(ctx);
      const profile = await ensureProfile(ctx);
      const battle = (await db.select().from(schema.pvpBattles)
        .where(eq(schema.pvpBattles.id, args.battleId)).limit(1))[0];
      if (!battle || battle.status !== "active") throw new Error("Combate no activo.");
      const side = battle.aProfile === profile.id ? "a" : battle.bProfile === profile.id ? "b" : null;
      if (!side) throw new Error("No participas en este combate.");
      if (Date.now() - battle.updatedAt.getTime() < 1000 * 60 * 60 * 24) {
        throw new Error("El rival aún tiene tiempo para mover (24 h).");
      }
      const state = JSON.parse(battle.state) as BattleState;
      // Solo reclama quien no debe movimiento: el rival es quien debe mover
      // (o cambiar tras una caída) y quien reclama ya envió el suyo.
      const foeSide = side === "a" ? "b" : "a";
      const myMove = side === "a" ? battle.moveA : battle.moveB;
      const foeMove = side === "a" ? battle.moveB : battle.moveA;
      const foeOwes = state.pendingSwitch ? state.pendingSwitch === foeSide : foeMove === null && myMove !== null;
      if (!foeOwes) {
        throw new Error("No puedes reclamar: eres tú quien debe mover en este combate.");
      }
      state.winner = side;
      state.log.push("Victoria reclamada por inactividad del rival.");
      const applied = await db.update(schema.pvpBattles).set({
        state: JSON.stringify(state), status: "finished", winnerProfile: profile.id,
        version: battle.version + 1, updatedAt: new Date(),
      }).where(and(
        eq(schema.pvpBattles.id, battle.id),
        eq(schema.pvpBattles.version, battle.version),
        eq(schema.pvpBattles.status, "active"),
      )).returning({ id: schema.pvpBattles.id });
      if (applied.length === 0) throw new Error("Combate no activo.");
      await applyRankedResult(db, battle.id, battle.aProfile, battle.bProfile, profile.id);
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  claimDaily: defineAction({
    description: "Recompensa diaria de gemas y zeni (una vez al día).",
    request: z.object({}),
    response: z.object({ stones: z.number(), zeni: z.number() }),
    async handler(ctx) {
      const db = ctx.db<typeof schema>();
      requireWrite(ctx);
      const profile = await ensureProfile(ctx);
      const today = new Date().toISOString().slice(0, 10);
      const stones = 60; const zeni = 20000;
      const claimed = await db.update(schema.profiles).set({
        lastDaily: today,
        stones: sql`${schema.profiles.stones} + ${stones}`,
        zeni: sql`${schema.profiles.zeni} + ${zeni}`,
        updatedAt: new Date(),
      }).where(and(eq(schema.profiles.id, profile.id), ne(schema.profiles.lastDaily, today)))
        .returning({ id: schema.profiles.id });
      if (claimed.length === 0) throw new Error("Ya has recogido la recompensa de hoy. Vuelve mañana.");
      ctx.invalidateQueries();
      return { stones, zeni };
    },
  }),

  claimAchievement: defineAction({
    description: "Reclama el siguiente nivel de una misión infinita escalonada (gemas y zeni) una sola vez; al reclamar aparece el siguiente nivel con el progreso ya contado.",
    request: z.object({ achievementId: z.string() }),
    response: z.object({
      stones: z.number(), zeni: z.number(), missionId: z.string(), level: z.number(),
    }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      requireWrite(ctx);
      const profile = await ensureProfile(ctx);
      const def = missionById(args.achievementId)
        ?? MISSIONS.find((m) => args.achievementId in m.legacy);
      if (!def) throw new Error("Misión desconocida.");
      const owned = await db.select().from(schema.ownedCards)
        .where(eq(schema.ownedCards.profileId, profile.id));
      const claimed = JSON.parse(profile.achievements) as string[];
      const progress = missionProgressValue(def, missionProgressOf(profile, owned));
      const state = missionState(def, progress, claimed);
      if (!state.claimable) {
        throw new Error(
          `Aún no has completado el nivel ${state.level} de «${def.label}»: `
          + `llevas ${Math.min(progress, state.goal)}/${state.goal} ${def.unit}.`);
      }
      const claimId = missionClaimId(def.id, state.level);
      const won = await db.update(schema.profiles).set({
        achievements: sql`json_insert(${schema.profiles.achievements}, '$[#]', ${claimId})`,
        stones: sql`${schema.profiles.stones} + ${state.stones}`,
        zeni: sql`${schema.profiles.zeni} + ${state.zeni}`,
        updatedAt: new Date(),
      }).where(and(
        eq(schema.profiles.id, profile.id),
        sql`not exists (select 1 from json_each(${schema.profiles.achievements}) where value = ${claimId})`,
      )).returning({ id: schema.profiles.id });
      if (won.length === 0) throw new Error("Ese nivel de misión ya estaba reclamado.");
      ctx.invalidateQueries();
      return { stones: state.stones, zeni: state.zeni, missionId: def.id, level: state.level };
    },
  }),

  claimAllMissions: defineAction({
    description: "Coge todas las recompensas pendientes de las misiones infinitas en cadena, de una vez y sin duplicar ninguna.",
    request: z.object({}),
    response: z.object({
      stones: z.number(), zeni: z.number(), count: z.number(),
      missions: z.array(z.object({
        missionId: z.string(), level: z.number(), stones: z.number(), zeni: z.number(),
      })),
    }),
    async handler(ctx) {
      const db = ctx.db<typeof schema>();
      requireWrite(ctx);
      let profile = await ensureProfile(ctx);
      const owned = await db.select().from(schema.ownedCards)
        .where(eq(schema.ownedCards.profileId, profile.id));
      for (let attempt = 0; attempt < 6; attempt++) {
        const claimed = JSON.parse(profile.achievements) as string[];
        const states = allMissionStates(missionProgressOf(profile, owned), claimed);
        const pending = states.flatMap((st) => st.pendingLevels.map((level) => ({
          missionId: st.def.id, level, ...missionReward(st.def, level),
        })));
        if (pending.length === 0) {
          return { stones: 0, zeni: 0, count: 0, missions: [] };
        }
        const ids = pending.map((e) => missionClaimId(e.missionId, e.level));
        const stones = pending.reduce((sum, e) => sum + e.stones, 0);
        const zeni = pending.reduce((sum, e) => sum + e.zeni, 0);
        let achievementsExpr = sql`json_insert(${schema.profiles.achievements}`;
        for (const id of ids) achievementsExpr = sql`${achievementsExpr}, '$[#]', ${id}`;
        achievementsExpr = sql`${achievementsExpr})`;
        const won = await db.update(schema.profiles).set({
          achievements: achievementsExpr,
          stones: sql`${schema.profiles.stones} + ${stones}`,
          zeni: sql`${schema.profiles.zeni} + ${zeni}`,
          updatedAt: new Date(),
        }).where(and(
          eq(schema.profiles.id, profile.id),
          sql`not exists (select 1 from json_each(${schema.profiles.achievements})
            where value in (${sql.join(ids.map((id) => sql`${id}`), sql`, `)}))`,
        )).returning({ id: schema.profiles.id });
        if (won.length > 0) {
          ctx.invalidateQueries();
          return { stones, zeni, count: pending.length, missions: pending };
        }
        // Otro reclamo se cruzó: se relee el perfil y se recalcula la cadena.
        profile = (await db.select().from(schema.profiles)
          .where(eq(schema.profiles.id, profile.id)).limit(1))[0] ?? profile;
      }
      throw new Error("Otro reclamo se cruzó con el tuyo. Inténtalo de nuevo.");
    },
  }),

  exportSave: defineAction({
    description: "Exporta la partida completa del propietario como fichero JSON versionado (compatible con la web).",
    request: z.object({}),
    response: z.object({ ok: z.boolean(), content: z.string() }),
    async handler(ctx) {
      const db = ctx.db<typeof schema>();
      requireOwner(ctx);
      const profile = await ensureProfile(ctx);
      const ownedRows = (await db.select().from(schema.ownedCards)
        .where(eq(schema.ownedCards.profileId, profile.id)))
        .filter((o) => inCatalog(o.cardId));
      const slots = await db.select().from(schema.teamSlots)
        .where(eq(schema.teamSlots.profileId, profile.id)).orderBy(asc(schema.teamSlots.slot));
      const owned: Record<string, unknown> = {};
      for (const o of ownedRows) {
        owned[o.cardId] = {
          cardId: o.cardId, level: o.level, xp: o.xp, dupes: o.dupes,
          rarityXp: o.rarityXp, rarityTier: o.rarityTier,
          equipped: JSON.parse(o.equipped) as string[],
          forgotten: JSON.parse(o.forgotten) as string[],
          pendingLearn: JSON.parse(o.pendingLearn) as string[],
        };
      }
      const pub = publicProfile(profile);
      const content = JSON.stringify({
        game: SAVE_FILE_GAME,
        version: SAVE_FILE_VERSION,
        exportedAt: new Date().toISOString(),
        save: {
          profile: {
            heroName: pub.heroName, heroGender: pub.heroGender, displayName: pub.displayName,
            zeni: pub.zeni, stones: pub.stones, dragonBalls: pub.dragonBalls,
            moveReminders: pub.moveReminders, storyChapter: pub.storyChapter,
            towerFloor: pub.towerFloor, rankedPoints: pub.rankedPoints, season: pub.season,
            wins: pub.wins, losses: pub.losses, summonPity: pub.summonPity,
            lastDaily: profile.lastDaily, achievements: pub.achievements,
          },
          owned,
          team: slots.map((s) => s.cardId).filter((id) => owned[id]),
          pve: null, pvp: null, nextBattleId: 1,
        },
      }, null, 2);
      return { ok: true, content };
    },
  }),

  importSave: defineAction({
    description: "Importa una partida exportada (JSON versionado) sobrescribiendo la del propietario. Valida todo antes de tocar la DB.",
    request: z.object({ content: z.string().min(2).max(5_000_000) }),
    response: z.object({
      ok: z.boolean(), heroName: z.string().nullable(), cards: z.number(),
    }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      requireOwner(ctx);
      const profile = await ensureProfile(ctx);
      let parsed: unknown;
      try {
        parsed = JSON.parse(args.content);
      } catch {
        throw new Error("Ese fichero no es un JSON válido. Elige el fichero de partida exportado por el juego.");
      }
      // Validar y sanear todo antes de escribir: si falla, no se toca nada.
      const save = sanitizeImportedSave(parsed);
      await runBatch(db, [
        ...wipeSaveStmts(db, profile.id),
        db.update(schema.profiles).set({
          ...save.profile,
          achievements: JSON.stringify(save.profile.achievements),
          updatedAt: new Date(),
        }).where(eq(schema.profiles.id, profile.id)),
        ...save.owned.map((o) => db.insert(schema.ownedCards).values({
          profileId: profile.id, cardId: o.cardId, level: o.level, xp: o.xp,
          dupes: o.dupes, rarityXp: o.rarityXp, rarityTier: o.rarityTier,
          equipped: JSON.stringify(o.equipped),
          forgotten: JSON.stringify(o.forgotten),
          pendingLearn: JSON.stringify(o.pendingLearn),
          version: 0,
        })),
        ...save.team.map((cardId, slot) => db.insert(schema.teamSlots)
          .values({ profileId: profile.id, slot, cardId })),
      ]);
      ctx.invalidateQueries();
      return { ok: true, heroName: save.profile.heroName, cards: save.owned.length };
    },
  }),

  deleteSave: defineAction({
    description: "Borra por completo la partida del propietario (cartas, equipo, monedas, logros y combates) y vuelve a la creación de protagonista. Se puede repetir.",
    request: z.object({}),
    response: z.object({ ok: z.boolean() }),
    async handler(ctx) {
      const db = ctx.db<typeof schema>();
      requireOwner(ctx);
      const profile = await ensureProfile(ctx);
      await runBatch(db, [
        ...wipeSaveStmts(db, profile.id),
        db.update(schema.profiles).set({
          heroName: null, heroGender: "chico", zeni: 0, stones: 0,
          dragonBalls: 0, moveReminders: 0, storyChapter: 0, towerFloor: 1,
          rankedPoints: 1000, season: seasonKey(), wins: 0, losses: 0,
          summonPity: 0, lastDaily: "", achievements: "[]",
          updatedAt: new Date(),
        }).where(eq(schema.profiles.id, profile.id)),
      ]);
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  resetSave: defineAction({
    description: "Reinicia la partida del propietario conservando a Shion o Shara según la elección, desde 0 gemas y 0 zeni (una sola vez).",
    request: z.object({ heroName: z.string().trim().min(2).max(18) }),
    response: z.object({ ok: z.boolean(), alreadyDone: z.boolean() }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      // Reinicio de prueba solo para el propietario verificado: ningún
      // colaborador, invitado o grupo puede borrar una partida.
      if (ctx.viewer?.isOwner !== true) {
        throw new Error("Solo el propietario del espacio puede reiniciar su partida.");
      }
      const profile = await ensureProfile(ctx);
      const claimed = JSON.parse(profile.achievements) as string[];
      if (claimed.includes("__reset_v13")) return { ok: true, alreadyDone: true };
      // Borrado, saldos y equipo inicial en una sola transacción guardada
      // por el reclamo: o se reinicia todo o no se toca nada, una sola vez.
      const claimId = `reset-v13:${profile.id}`;
      const guard = claimGuard(claimId, "spent");
      const results = await runBatch(db, [
        claimInsert(db, claimId, "{}"),
        claimSpend(db, claimId, "{}", sql`exists (
          select 1 from profiles where id = ${profile.id}
            and not exists (select 1 from json_each(profiles.achievements)
              where value = '__reset_v13'))`),
        db.delete(schema.ownedCards)
          .where(and(eq(schema.ownedCards.profileId, profile.id), guard)),
        db.delete(schema.teamSlots)
          .where(and(eq(schema.teamSlots.profileId, profile.id), guard)),
        db.delete(schema.pvpQueue)
          .where(and(eq(schema.pvpQueue.profileId, profile.id), guard)),
        db.delete(schema.pveBattles)
          .where(and(eq(schema.pveBattles.profileId, profile.id), guard)),
        db.update(schema.profiles).set({
          heroName: heroNameFor(profile.heroGender === "chica" ? "chica" : "chico"), zeni: 0, stones: 0, dragonBalls: 0, moveReminders: 5,
          storyChapter: 0, towerFloor: 1, rankedPoints: 1000, wins: 0, losses: 0,
          summonPity: 0, lastDaily: "", achievements: JSON.stringify(["__reset_v13"]),
          updatedAt: new Date(),
        }).where(and(eq(schema.profiles.id, profile.id), guard)),
        ...STARTER_TEAM.map((cardId) => grantCardStmt(db, claimId, profile.id, cardId, 5)),
        ...STARTER_TEAM.map((cardId, slot) => db.run(sql`
          insert into team_slots (profile_id, slot, card_id)
          select ${profile.id}, ${slot}, ${cardId}
          where ${claimGuard(claimId, "spent")}
          on conflict(profile_id, slot) do nothing`)),
        claimDone(db, claimId),
      ]);
      if (rowsOf(results[1]).length === 0) return { ok: true, alreadyDone: true };
      ctx.invalidateQueries();
      return { ok: true, alreadyDone: false };
    },
  }),
} satisfies ActionsModule;

/** Resultado ranked transaccional e idempotente: puntos, victorias/
 *  derrotas y monedas de ambos jugadores se aplican en un solo batch
 *  guardado por el reclamo `pvp-ranked:<battleId>`, solo si el combate
 *  está terminado con ese ganador. Repetirlo no paga dos veces; si el
 *  proceso murió entre cerrar el combate y pagar, la siguiente llamada
 *  (movimiento, abandono, reclamo o carga del estado) lo completa. */
async function applyRankedResult(
  db: Db, battleId: number, aId: string, bId: string, winnerId: string,
) {
  const claimId = `pvp-ranked:${battleId}`;
  const existing = await readClaim(db, claimId);
  if (existing?.status === "done") return;
  const a = (await db.select().from(schema.profiles).where(eq(schema.profiles.id, aId)).limit(1))[0];
  const b = (await db.select().from(schema.profiles).where(eq(schema.profiles.id, bId)).limit(1))[0];
  if (!a || !b) return;
  const expectedA = 1 / (1 + Math.pow(10, (b.rankedPoints - a.rankedPoints) / 400));
  const scoreA = winnerId === aId ? 1 : 0;
  const delta = Math.round(32 * (scoreA - expectedA));
  const leagueUp = (pts: number, d: number) =>
    d > 0 && leagueFor(Math.max(0, pts + d)) !== leagueFor(pts);
  const upA = leagueUp(a.rankedPoints, delta);
  const upB = leagueUp(b.rankedPoints, -delta);
  const milestone = (pts: number, d: number) =>
    ["Oro", "Platino", "Diamante", "Leyenda"].includes(leagueFor(Math.max(0, pts + d)));
  const ballA = (upA && milestone(a.rankedPoints, delta)) || Math.random() < (scoreA === 1 ? 0.10 : 0.03) ? 1 : 0;
  const ballB = (upB && milestone(b.rankedPoints, -delta)) || Math.random() < (scoreA === 0 ? 0.10 : 0.03) ? 1 : 0;
  const payload = JSON.stringify({ delta, winnerId });
  // Incrementos relativos dentro de la transacción: un gasto o recompensa
  // en paralelo no se pisa, y el reclamo impide aplicar el resultado dos veces.
  await runBatch(db, [
    claimInsert(db, claimId, payload),
    claimSpend(db, claimId, payload, sql`exists (
      select 1 from pvp_battles
      where id = ${battleId} and status = 'finished' and winner_profile = ${winnerId})`),
    db.update(schema.profiles).set({
      rankedPoints: sql`max(0, ${schema.profiles.rankedPoints} + ${delta})`,
      wins: sql`${schema.profiles.wins} + ${scoreA === 1 ? 1 : 0}`,
      losses: sql`${schema.profiles.losses} + ${scoreA === 0 ? 1 : 0}`,
      stones: sql`${schema.profiles.stones} + ${(scoreA === 1 ? 25 : 10) + (upA ? 50 : 0)}`,
      zeni: sql`${schema.profiles.zeni} + ${(scoreA === 1 ? 2500 : 800) + (upA ? 5000 : 0)}`,
      dragonBalls: sql`${schema.profiles.dragonBalls} + ${ballA}`,
      updatedAt: new Date(),
    }).where(and(eq(schema.profiles.id, aId), claimGuard(claimId, "spent"))),
    db.update(schema.profiles).set({
      rankedPoints: sql`max(0, ${schema.profiles.rankedPoints} + ${-delta})`,
      wins: sql`${schema.profiles.wins} + ${scoreA === 0 ? 1 : 0}`,
      losses: sql`${schema.profiles.losses} + ${scoreA === 1 ? 1 : 0}`,
      stones: sql`${schema.profiles.stones} + ${(scoreA === 0 ? 25 : 10) + (upB ? 50 : 0)}`,
      zeni: sql`${schema.profiles.zeni} + ${(scoreA === 0 ? 2500 : 800) + (upB ? 5000 : 0)}`,
      dragonBalls: sql`${schema.profiles.dragonBalls} + ${ballB}`,
      updatedAt: new Date(),
    }).where(and(eq(schema.profiles.id, bId), claimGuard(claimId, "spent"))),
    claimDone(db, claimId),
  ]);
}
