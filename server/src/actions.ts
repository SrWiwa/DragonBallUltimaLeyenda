import { defineAction, z, type ActionsModule, type Ctx } from "@hatch/space-sdk";
import { and, asc, desc, eq, gte, ne, sql } from "drizzle-orm";
import * as schema from "./schema";
import {
  BANNERS, CARDS, CARD_MAP, RARITY_ORDER, RARITY_XP_PER_DUPE, defaultEquipped, getCard, isArtPending,
  learnedMoves, learnset, maxRarityTier, rarityTierForXp, seasonKey, xpForLevel,
  type Rarity,
} from "./catalog";
import { CHAPTERS } from "./story";
import {
  aiChoice, createBattle, resolveRound,
  type BattleState, type Choice, type Difficulty, type FighterInput,
} from "./engine";

type Db = ReturnType<Ctx["db"]>;

/** Atomicidad con la API real del SDK: no hay `transaction` (D1 rechaza
 *  BEGIN/SAVEPOINT), pero `db.batch([...])` ejecuta el conjunto de
 *  escrituras de forma atómica (todo o nada). Cobro y concesión van en el
 *  mismo batch: o se aplican ambos o ninguno, también ante reintentos.
 *
 *  Guarda CAS dentro del batch: batch no aborta si un UPDATE condicional
 *  toca 0 filas, así que la primera escritura lleva una guarda
 *  `case when <condición> then <valor> else null end` sobre una columna
 *  NOT NULL. Si la condición ya no se cumple (saldo insuficiente, combate
 *  ya cerrado por otra petición, carta tocada en paralelo), el NULL viola
 *  el NOT NULL y el batch entero se revierte: ni cobro sin concesión ni
 *  concesión sin cobro. El error se captura y se traduce a un mensaje
 *  jugable o a un reintento con estado fresco. */
async function runBatch(db: Db, statements: unknown[]): Promise<void> {
  if (statements.length === 0) return;
  await db.batch(statements as unknown as Parameters<Db["batch"]>[0]);
}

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

// Cartas sin diseño retiradas momentáneamente del catálogo: sus filas se
// conservan en la DB (progreso intacto) pero no se muestran ni juegan.
function inCatalog(cardId: string): boolean { return CARD_MAP.has(cardId); }
/** Jugable en superficies nuevas: en catálogo y sin arte pendiente. La
 *  colección y los combates ya empezados no se tocan (ver ART_PENDING_IDS). */
function playableCard(cardId: string): boolean { return inCatalog(cardId) && !isArtPending(cardId); }
function requirePlayable(cardId: string) {
  if (isArtPending(cardId)) throw new Error("Esa carta tiene el arte pendiente de corrección y no es jugable todavía. No se te ha cobrado nada.");
}
function requireCatalog(cardId: string) {
  if (!inCatalog(cardId)) throw new Error("Esa carta está retirada momentáneamente hasta que tenga su diseño.");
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
        id: key, heroName: null, displayName: name, zeni: 0, stones: 0,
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
  return profile;
}

/** Escritura de concesión de carta (upsert atómico) lista para meter en un
 *  batch junto al cobro que la paga. Si ya la tienes, el duplicado suma XP
 *  de rareza una sola vez aunque lleguen dos concesiones en paralelo. */
function grantCardStatement(db: Db, profileId: string, cardId: string, startLevel = 1) {
  const card = getCard(cardId);
  const equipped = defaultEquipped(card, startLevel);
  const forgotten = learnedMoves(card, startLevel).map((m) => m.id).filter((id) => !equipped.includes(id));
  const maxTier = maxRarityTier(card);
  return db.insert(schema.ownedCards).values({
    profileId, cardId, level: startLevel,
    equipped: JSON.stringify(equipped), forgotten: JSON.stringify(forgotten),
  }).onConflictDoUpdate({
    target: [schema.ownedCards.profileId, schema.ownedCards.cardId],
    set: {
      dupes: sql`${schema.ownedCards.dupes} + 1`,
      rarityXp: sql`${schema.ownedCards.rarityXp} + ${RARITY_XP_PER_DUPE}`,
      rarityTier: sql`min(${maxTier}, case
        when ${schema.ownedCards.rarityXp} + ${RARITY_XP_PER_DUPE} >= 1350 then 6
        when ${schema.ownedCards.rarityXp} + ${RARITY_XP_PER_DUPE} >= 1000 then 5
        when ${schema.ownedCards.rarityXp} + ${RARITY_XP_PER_DUPE} >= 700 then 4
        when ${schema.ownedCards.rarityXp} + ${RARITY_XP_PER_DUPE} >= 450 then 3
        when ${schema.ownedCards.rarityXp} + ${RARITY_XP_PER_DUPE} >= 250 then 2
        when ${schema.ownedCards.rarityXp} + ${RARITY_XP_PER_DUPE} >= 100 then 1
        else 0 end)`,
      version: sql`${schema.ownedCards.version} + 1`,
    },
  });
}

type OwnedSnapshot = Map<string, { dupes: number; rarityXp: number; rarityTier: number }>;
async function ownedSnapshot(db: Db, profileId: string): Promise<OwnedSnapshot> {
  const rows = await db.select().from(schema.ownedCards).where(eq(schema.ownedCards.profileId, profileId));
  return new Map(rows.map((r) => [r.cardId, { dupes: r.dupes, rarityXp: r.rarityXp, rarityTier: r.rarityTier }]));
}
/** Resultado de conceder una carta calculado sobre la foto de la colección,
 *  para poder anunciar isNew/duplicado sin esperar a leer tras el batch.
 *  Muta la foto: conceder la misma carta dos veces en un batch cuenta bien.
 *  En paralelo con otra concesión de la misma carta el anuncio puede ir un
 *  duplicado por detrás; la colección en DB siempre queda exacta. */
function simulateGrant(owned: OwnedSnapshot, cardId: string) {
  const prev = owned.get(cardId);
  if (!prev) {
    owned.set(cardId, { dupes: 0, rarityXp: 0, rarityTier: 0 });
    return { isNew: true, dupes: 0, rarityTier: 0, rarityTierUp: false };
  }
  const rarityXp = prev.rarityXp + RARITY_XP_PER_DUPE;
  const rarityTier = Math.min(maxRarityTier(getCard(cardId)), rarityTierForXp(rarityXp));
  const next = { dupes: prev.dupes + 1, rarityXp, rarityTier };
  owned.set(cardId, next);
  return { isNew: false, dupes: next.dupes, rarityTier, rarityTierUp: rarityTier > prev.rarityTier };
}

async function grantCard(db: Db, profileId: string, cardId: string, startLevel = 1): Promise<{ isNew: boolean; dupes: number; rarityTier: number; rarityTierUp: boolean }> {
  requirePlayable(cardId); // ninguna obtención nueva de cartas con arte pendiente
  const owned = await ownedSnapshot(db, profileId);
  const result = simulateGrant(owned, cardId);
  await grantCardStatement(db, profileId, cardId, startLevel);
  return result;
}

type OwnedRow = typeof schema.ownedCards.$inferSelect;
/** Plan de XP sobre una fila leída: nivel/XP/equipados resultantes y qué se
 *  aprendió. Puro: la escritura va aparte para poder meterla en un batch. */
function xpPlan(row: OwnedRow, xp: number) {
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
  const learnedNow: string[] = [];
  if (level > row.level) {
    // Ataques aprendidos al subir: si hay hueco se equipan solos;
    // si ya tiene 4, quedan pendientes de elegir sustituir u olvidar.
    const newMoves = learnset(card).filter((m) => m.learnLevel > row.level && m.learnLevel <= level);
    for (const m of newMoves) {
      if (equipped.includes(m.id) || pending.includes(m.id)) continue;
      if (equipped.length < 4) { equipped.push(m.id); learnedNow.push(m.id); }
      else pending.push(m.id);
    }
  }
  return { level, xp: cur, equipped, forgotten, pending, learnedNow };
}
/** Escritura de XP con guarda CAS por versión: si otra petición tocó la
 *  carta desde la lectura, el nivel cae a NULL (NOT NULL) y el batch que la
 *  lleve se revierte entero en vez de pisar el XP ajeno o cobrar sin dar XP. */
function xpStatement(db: Db, row: OwnedRow, plan: ReturnType<typeof xpPlan>) {
  return db.update(schema.ownedCards).set({
    level: sql`case when ${schema.ownedCards.version} = ${row.version} then ${plan.level} else null end`,
    xp: plan.xp,
    equipped: JSON.stringify(plan.equipped),
    forgotten: JSON.stringify(plan.forgotten),
    pendingLearn: JSON.stringify(plan.pending),
    version: sql`${schema.ownedCards.version} + 1`,
  }).where(eq(schema.ownedCards.id, row.id));
}

async function teamInputs(db: Db, profileId: string, heroName: string | null): Promise<FighterInput[]> {
  const slots = await db.select().from(schema.teamSlots)
    .where(eq(schema.teamSlots.profileId, profileId)).orderBy(asc(schema.teamSlots.slot));
  const owned = await db.select().from(schema.ownedCards).where(eq(schema.ownedCards.profileId, profileId));
  const byId = new Map(owned.map((o) => [o.cardId, o]));
  let ids = slots.map((s) => s.cardId).filter((id) => byId.has(id) && playableCard(id));
  if (ids.length === 0) {
    ids = [...owned].filter((o) => playableCard(o.cardId)).sort((a, b) => b.level - a.level).slice(0, 6).map((o) => o.cardId);
  }
  return ids.slice(0, 6).map((cardId) => {
    const o = byId.get(cardId)!;
    const card = getCard(cardId);
    return {
      cardId, level: o.level, rarityTier: o.rarityTier,
      equipped: JSON.parse(o.equipped) as string[],
      displayName: card.name === "{hero}" ? (heroName ?? "Protagonista") : card.name,
    };
  });
}

const profileSchema = z.object({
  heroName: z.string().nullable(), displayName: z.string().nullable(),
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
    heroName: p.heroName, displayName: p.displayName, zeni: p.zeni, stones: p.stones,
    dragonBalls: p.dragonBalls, moveReminders: p.moveReminders,
    storyChapter: p.storyChapter, towerFloor: p.towerFloor, rankedPoints: p.rankedPoints,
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
  z.object({ kind: z.literal("transform") }),
]);

export const ACHIEVEMENTS = [
  { id: "historia-3", metric: "story", goal: 3, stones: 100 },
  { id: "historia-8", metric: "story", goal: 8, stones: 200 },
  { id: "historia-14", metric: "story", goal: 14, stones: 400 },
  { id: "torre-5", metric: "tower", goal: 6, stones: 150 },
  { id: "torre-15", metric: "tower", goal: 16, stones: 300 },
  { id: "coleccion-25", metric: "cards", goal: 25, stones: 150 },
  { id: "coleccion-60", metric: "cards", goal: 60, stones: 350 },
  { id: "coleccion-120", metric: "cards", goal: 120, stones: 700 },
  { id: "online-5", metric: "wins", goal: 5, stones: 200 },
  { id: "online-20", metric: "wins", goal: 20, stones: 500 },
] as const;

/** Recompensas PvE: solo las concede el servidor al resolver un combate
 *  que él mismo creó (startPveBattle/pveMove), nunca un resultado que
 *  declare el cliente. Cualquier combate da zeni y gemas, y rara vez una
 *  Bola de Dragón o un objeto recordador.
 *
 *  Esto solo PLANIFICA: devuelve el objeto de recompensas y las escrituras
 *  que lo aplican, sin ejecutar nada. pveMove las mete en el mismo batch
 *  atómico que marca el combate como terminado y guarda las recompensas,
 *  así que o se cierra el combate con su recompensa o no se cierra: un
 *  fallo o reintento nunca pierde la recompensa ni la paga dos veces.
 *  Los reclamos de avance (capítulo/piso) y el XP llevan guarda CAS con
 *  NULL: si el estado se movió en paralelo, el batch se revierte y
 *  pveMove reintenta con estado fresco. */
async function planPveRewards(
  db: Db,
  profile: typeof schema.profiles.$inferSelect,
  mode: "story" | "training" | "tower",
  chapterId: number | undefined,
  difficulty: Difficulty,
  won: boolean,
  teamCardIds: string[],
) {
  const ownedRows = await db.select().from(schema.ownedCards).where(eq(schema.ownedCards.profileId, profile.id));
  const ownedById = new Map(ownedRows.map((o) => [o.cardId, o]));
  const snapshot: OwnedSnapshot = new Map(ownedRows.map((o) => [o.cardId, { dupes: o.dupes, rarityXp: o.rarityXp, rarityTier: o.rarityTier }]));
  const team = teamCardIds.filter((id) => ownedById.has(id) && inCatalog(id));
  const statements: unknown[] = [];
  let zeni = 0; let stones = 0; let xp = 0; let reminderBonus = 0;
  let ballChance = won ? 0.08 : 0.03;
  const grantedCards: string[] = [];
  let dupeCard: string | null = null;
  const grant = (cardId: string, startLevel: number) => {
    if (isArtPending(cardId)) return { isNew: false, dupes: 0, rarityTier: 0, rarityTierUp: false };
    const g = simulateGrant(snapshot, cardId);
    statements.push(grantCardStatement(db, profile.id, cardId, startLevel));
    return g;
  };
  if (mode === "story") {
    const chapter = CHAPTERS.find((c) => c.id === chapterId);
    if (!chapter) throw new Error("Capítulo desconocido.");
    xp = won ? 260 + chapter.id * 130 : 90 + chapter.id * 30;
    ballChance = won ? 0.10 : 0.04;
    // Primera vez: el avance se reclama con guarda CAS; si otra petición ya
    // lo reclamó, el batch se revierte y el reintento lo trata como repetición.
    const firstClear = won && profile.storyChapter === chapter.id - 1;
    if (firstClear) {
      statements.push(db.update(schema.profiles).set({
        storyChapter: sql`case when ${schema.profiles.storyChapter} = ${chapter.id - 1} then ${chapter.id} else null end`,
        updatedAt: new Date(),
      }).where(eq(schema.profiles.id, profile.id)));
      zeni = chapter.rewardZeni * 3; stones = chapter.rewardStones * 4;
      reminderBonus += 1;
      // Las cartas creadas por nosotros se desbloquean en la historia
      for (const cardId of chapter.grantCards) {
        const g = grant(cardId, Math.max(5, chapter.id * 4));
        if (g.isNew) grantedCards.push(cardId); else dupeCard = cardId;
      }
    } else if (won) {
      zeni = Math.round(chapter.rewardZeni * 0.8);
      stones = 15 + chapter.id * 2;
      // Cartas del capítulo que aún no tengas se desbloquean; si ya
      // las tienes todas, una al azar llega como duplicado (XP de rareza)
      const missing = chapter.grantCards.filter((id) => !ownedById.has(id));
      if (missing.length) {
        for (const cardId of missing) {
          grant(cardId, Math.max(5, chapter.id * 4));
          grantedCards.push(cardId);
        }
      } else if (chapter.grantCards.length) {
        dupeCard = chapter.grantCards[Math.floor(Math.random() * chapter.grantCards.length)] ?? null;
        if (dupeCard) grant(dupeCard, 1);
      }
    } else {
      zeni = 600 + chapter.id * 150; stones = 8;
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
      // Subir de piso se reclama con guarda CAS: un mismo piso no sube dos veces.
      statements.push(db.update(schema.profiles).set({
        towerFloor: sql`case when ${schema.profiles.towerFloor} = ${floor} then ${floor + 1} else null end`,
        updatedAt: new Date(),
      }).where(eq(schema.profiles.id, profile.id)));
    }
  }
  const dragonBall = Math.random() < ballChance;
  const reminder = Math.random() < (won ? 0.05 : 0.02);
  if (reminder) reminderBonus += 1;
  statements.push(db.update(schema.profiles).set({
    zeni: sql`${schema.profiles.zeni} + ${zeni}`,
    stones: sql`${schema.profiles.stones} + ${stones}`,
    dragonBalls: sql`${schema.profiles.dragonBalls} + ${dragonBall ? 1 : 0}`,
    moveReminders: sql`${schema.profiles.moveReminders} + ${reminderBonus}`,
    updatedAt: new Date(),
  }).where(eq(schema.profiles.id, profile.id)));
  const leveled: { cardId: string; from: number; to: number }[] = [];
  const autoLearned: { cardId: string; moveId: string }[] = [];
  for (const cardId of team) {
    const row = ownedById.get(cardId)!;
    if (row.level >= 200) continue;
    const plan = xpPlan(row, xp);
    statements.push(xpStatement(db, row, plan));
    if (plan.level > row.level) leveled.push({ cardId, from: row.level, to: plan.level });
    for (const moveId of plan.learnedNow) autoLearned.push({ cardId, moveId });
  }
  const rewards = { won, zeni, stones, xp, dragonBall, reminder, grantedCards, dupeCard, leveled, autoLearned };
  return { rewards, statements };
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
      })),
    }),
    async handler(ctx) {
      const db = ctx.db<typeof schema>();
      const profile = await ensureProfile(ctx);
      const owned = (await db.select().from(schema.ownedCards).where(eq(schema.ownedCards.profileId, profile.id)))
        .filter((o) => inCatalog(o.cardId));
      const slots = await db.select().from(schema.teamSlots)
        .where(eq(schema.teamSlots.profileId, profile.id)).orderBy(asc(schema.teamSlots.slot));
      const queue = await db.select().from(schema.pvpQueue).where(eq(schema.pvpQueue.profileId, profile.id)).limit(1);
      const battles = await db.select().from(schema.pvpBattles)
        .orderBy(desc(schema.pvpBattles.id)).limit(30);
      const mine = battles.find((b) => b.aProfile === profile.id || b.bProfile === profile.id);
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
          opponentName: opp?.displayName ?? opp?.heroName ?? "Rival",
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
        team: slots.map((s) => s.cardId).filter(playableCard),
        inQueue: queue.length > 0,
        pvp,
        leaderboard: top.filter((p) => p.heroName).map((p) => ({
          name: p.displayName ?? p.heroName ?? "Jugador", heroName: p.heroName,
          points: p.rankedPoints, wins: p.wins, losses: p.losses, isYou: p.id === profile.id,
        })),
      };
    },
  }),

  createHero: defineAction({
    description: "Crea el protagonista con el nombre elegido y entrega el equipo inicial.",
    request: z.object({ name: z.string().trim().min(2).max(18) }),
    response: z.object({ ok: z.boolean() }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      requireWrite(ctx);
      const profile = await ensureProfile(ctx);
      // Equipo inicial ya entregado: marcador __starter_v1, o partida anterior
      // a este arreglo con nombre y cartas. Ojo: nombre puesto con renameHero
      // pero sin cartas NO cuenta como creado: crear debe entregar igualmente
      // las 3 cartas iniciales y la moneda (antes esa partida quedaba vacía).
      const claimed = JSON.parse(profile.achievements) as string[];
      if (claimed.includes("__starter_v1")) return { ok: true };
      if (profile.heroName) {
        const owned = await db.select().from(schema.ownedCards)
          .where(eq(schema.ownedCards.profileId, profile.id)).limit(1);
        if (owned.length > 0) return { ok: true };
      }
      // Nombre + moneda + marcador + cartas + equipo en un batch atómico.
      // La guarda CAS sobre el marcador impide entregar dos veces en
      // paralelo: si otra petición ya lo reclamó, el batch se revierte.
      const team = ["hero-base", "aka", "kaito"];
      try {
        await runBatch(db, [
          db.update(schema.profiles).set({
            heroName: args.name,
            zeni: sql`case when not exists (select 1 from json_each(${schema.profiles.achievements}) where value = '__starter_v1') then ${schema.profiles.zeni} + 500000 else null end`,
            stones: sql`${schema.profiles.stones} + 3000`,
            achievements: sql`json_insert(${schema.profiles.achievements}, '$[#]', '__starter_v1')`,
            updatedAt: new Date(),
          }).where(eq(schema.profiles.id, profile.id)),
          ...team.map((cardId) => grantCardStatement(db, profile.id, cardId, 5)),
          ...team.map((cardId, i) => db.insert(schema.teamSlots)
            .values({ profileId: profile.id, slot: i, cardId }).onConflictDoNothing()),
        ]);
      } catch {
        // Otra petición entregó el equipo inicial a la vez: ya está creado.
        const fresh = (await db.select().from(schema.profiles)
          .where(eq(schema.profiles.id, profile.id)).limit(1))[0];
        if (fresh && (JSON.parse(fresh.achievements) as string[]).includes("__starter_v1")) {
          return { ok: true };
        }
        throw new Error("No se pudo crear el protagonista. Inténtalo de nuevo.");
      }
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  renameHero: defineAction({
    description: "Cambia el nombre del protagonista.",
    request: z.object({ name: z.string().trim().min(2).max(18) }),
    response: z.object({ ok: z.boolean() }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      requireWrite(ctx);
      const profile = await ensureProfile(ctx);
      // Renombrar antes de crear no bloquea la creación: createHero entrega
      // el equipo inicial aunque ya haya nombre (ver createHero).
      await db.update(schema.profiles).set({ heroName: args.name, updatedAt: new Date() })
        .where(eq(schema.profiles.id, profile.id));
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
      const ids = [...new Set(args.cardIds)].filter((id) => ownedIds.has(id) && playableCard(id)).slice(0, 6);
      await db.delete(schema.teamSlots).where(eq(schema.teamSlots.profileId, profile.id));
      for (let i = 0; i < ids.length; i++) {
        await db.insert(schema.teamSlots).values({ profileId: profile.id, slot: i, cardId: ids[i]! });
      }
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
      await db.update(schema.ownedCards).set({
        equipped: JSON.stringify(equipped),
        forgotten: JSON.stringify(forgotten),
        pendingLearn: JSON.stringify(pending),
        version: sql`${schema.ownedCards.version} + 1`,
      }).where(eq(schema.ownedCards.id, row.id));
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  remindMove: defineAction({
    description: "Usa un objeto recordador para recuperar un ataque olvidado, sustituyendo uno equipado si ya tiene 4.",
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
      requirePlayable(args.cardId);
      if (profile.moveReminders < 1) throw new Error("No tienes objetos recordadores. Se consiguen en la historia y rara vez en combates.");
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
      const spent = await db.update(schema.profiles).set({
        moveReminders: sql`${schema.profiles.moveReminders} - 1`, updatedAt: new Date(),
      }).where(and(eq(schema.profiles.id, profile.id), gte(schema.profiles.moveReminders, 1)))
        .returning({ id: schema.profiles.id });
      if (spent.length === 0) throw new Error("No tienes objetos recordadores. Se consiguen en la historia y rara vez en combates.");
      await db.update(schema.ownedCards).set({
        equipped: JSON.stringify(equipped),
        forgotten: JSON.stringify(forgotten),
        version: sql`${schema.ownedCards.version} + 1`,
      }).where(eq(schema.ownedCards.id, row.id));
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  trainCard: defineAction({
    description: "Entrena una carta gastando zeni para ganar experiencia.",
    request: z.object({ cardId: z.string(), sessions: z.number().int().min(1).max(20) }),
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
      requirePlayable(args.cardId);
      const cost = args.sessions * 800;
      // Propiedad ANTES de cobrar: entrenar una carta que no tienes (o ya al
      // nivel máximo) no gasta ni un zeni. Cobro y XP van en el mismo batch
      // atómico, con guarda CAS de saldo y de versión de la carta.
      for (let attempt = 0; attempt < 4; attempt++) {
        const row = (await db.select().from(schema.ownedCards)
          .where(and(eq(schema.ownedCards.profileId, profile.id), eq(schema.ownedCards.cardId, args.cardId))).limit(1))[0];
        if (!row) throw new Error("No tienes esa carta: solo puedes entrenar cartas de tu colección.");
        if (row.level >= 200) throw new Error("Esa carta ya está al nivel máximo (200): no se gasta zeni en entrenarla.");
        const freshProfile = (await db.select().from(schema.profiles)
          .where(eq(schema.profiles.id, profile.id)).limit(1))[0] ?? profile;
        if (freshProfile.zeni < cost) throw new Error("No tienes zeni suficiente. El zeni solo se gasta entrenando y se gana en cualquier combate.");
        const plan = xpPlan(row, args.sessions * 420);
        try {
          await runBatch(db, [
            db.update(schema.profiles).set({
              zeni: sql`case when ${schema.profiles.zeni} >= ${cost} then ${schema.profiles.zeni} - ${cost} else null end`,
              updatedAt: new Date(),
            }).where(eq(schema.profiles.id, profile.id)),
            xpStatement(db, row, plan),
          ]);
        } catch {
          // Saldo o carta movidos en paralelo: el batch se revirtió entero
          // (sin cobro) y se reintenta con estado fresco.
          continue;
        }
        ctx.invalidateQueries();
        return {
          ok: true,
          leveled: plan.level > row.level ? [{ cardId: args.cardId, from: row.level, to: plan.level }] : [],
          autoLearned: plan.learnedNow.map((moveId) => ({ cardId: args.cardId, moveId })),
        };
      }
      throw new Error("Tu partida se actualizó a la vez que el entrenamiento. Inténtalo de nuevo: no se te ha cobrado nada.");
    },
  }),

  summon: defineAction({
    description: "Invocación con gemas en un banner (solo personajes originales de Dragon Ball) o invocación especial de Shenron con 7 Bolas de Dragón.",
    request: z.object({ bannerId: z.string(), count: z.union([z.literal(1), z.literal(10)]) }),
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
      // Cobro y concesión siempre en el mismo batch atómico: ni cobrar sin
      // conceder ni conceder sin cobrar, tampoco si la petición se reintenta
      // tras un fallo (el batch o se aplicó entero o no se aplicó).
      const freshBalances = async () => {
        const fresh = (await db.select().from(schema.profiles)
          .where(eq(schema.profiles.id, profile.id)).limit(1))[0];
        return {
          stonesLeft: fresh?.stones ?? profile.stones,
          dragonBallsLeft: fresh?.dragonBalls ?? profile.dragonBalls,
        };
      };
      // Invocación especial: 7 Bolas de Dragón -> Shenron concede una
      // carta original LR o Divina garantizada (35% Divina, 65% LR).
      if (args.bannerId === "shenron") {
        if (profile.dragonBalls < 7) {
          throw new Error(`Necesitas las 7 Bolas de Dragón para invocar a Shenron. Tienes ${profile.dragonBalls}. Se consiguen rara vez en cualquier combate.`);
        }
        const pool = CARDS.filter((c) => c.origin === "real" && c.obtain === "gacha" && !isArtPending(c.id)
          && (c.rarity === "LR" || c.rarity === "DIVINA"));
        const divina = pool.filter((c) => c.rarity === "DIVINA");
        const lr = pool.filter((c) => c.rarity === "LR");
        const candidates = Math.random() < 0.35 && divina.length ? divina : lr;
        const cardId = candidates[Math.floor(Math.random() * candidates.length)]!.id;
        const owned = await ownedSnapshot(db, profile.id);
        const g = simulateGrant(owned, cardId);
        try {
          await runBatch(db, [
            db.update(schema.profiles).set({
              dragonBalls: sql`case when ${schema.profiles.dragonBalls} >= 7 then ${schema.profiles.dragonBalls} - 7 else null end`,
              updatedAt: new Date(),
            }).where(eq(schema.profiles.id, profile.id)),
            grantCardStatement(db, profile.id, cardId, 1),
          ]);
        } catch {
          throw new Error("Necesitas las 7 Bolas de Dragón para invocar a Shenron. Se consiguen rara vez en cualquier combate.");
        }
        ctx.invalidateQueries();
        return {
          results: [{ cardId, isNew: g.isNew, dupes: g.dupes, rarityTier: g.rarityTier, rarityTierUp: g.rarityTierUp }],
          ...(await freshBalances()),
        };
      }
      const banner = BANNERS.find((b) => b.id === args.bannerId);
      if (!banner) throw new Error("Banner desconocido.");
      const cost = args.count === 10 ? banner.cost10 : banner.cost1;
      if (profile.stones < cost) throw new Error("No tienes gemas suficientes. Las gemas se ganan en cualquier combate.");
      const pool = CARDS.filter(banner.pool);
      // Tasas anunciadas = efectivas: cada rareza anunciada debe existir en
      // el pool. Sin fallback silencioso a otra rareza (eso falseaba las
      // tasas del banner Leyendas con N/R inexistentes): si falta, se falla
      // ANTES de cobrar.
      for (const [rarity] of banner.rates) {
        if (!pool.some((c) => c.rarity === rarity)) {
          throw new Error(`El banner ${banner.name} anuncia rareza ${rarity} pero no tiene cartas de esa rareza. No se te ha cobrado nada.`);
        }
      }
      const rollRarity = (): Rarity => {
        const total = banner.rates.reduce((sum, [, w]) => sum + w, 0);
        let r = Math.random() * total;
        for (const [rarity, w] of banner.rates) { r -= w; if (r <= 0) return rarity; }
        return banner.rates[banner.rates.length - 1]![0];
      };
      const pick = (rarity: Rarity): string => {
        const candidates = pool.filter((c) => c.rarity === rarity);
        return candidates[Math.floor(Math.random() * candidates.length)]!.id;
      };
      const cardIds: string[] = [];
      for (let i = 0; i < args.count; i++) cardIds.push(pick(rollRarity()));
      if (args.count === 10 && !cardIds.some((id) => RARITY_ORDER.indexOf(getCard(id).rarity) >= RARITY_ORDER.indexOf("SR"))) {
        cardIds[9] = pick("SR");
      }
      // Pity visible: SSR o mejor garantizado cada 30 tiradas sin SSR+.
      // Si en esta tanda hubo reinicio (SSR+ o garantía), el contador queda
      // en las tiradas desde el reinicio; si no, suma en relativo para no
      // pisar una invocación en paralelo.
      let pity = profile.summonPity;
      let pityReset = false;
      for (let i = 0; i < cardIds.length; i++) {
        pity += 1;
        const tier = RARITY_ORDER.indexOf(getCard(cardIds[i]!).rarity);
        if (tier >= RARITY_ORDER.indexOf("SSR")) { pity = 0; pityReset = true; }
        else if (pity >= 30) { cardIds[i] = pick(Math.random() < 0.25 ? "UR" : "SSR"); pity = 0; pityReset = true; }
      }
      const owned = await ownedSnapshot(db, profile.id);
      const results = cardIds.map((cardId) => {
        const g = simulateGrant(owned, cardId);
        return { cardId, isNew: g.isNew, dupes: g.dupes, rarityTier: g.rarityTier, rarityTierUp: g.rarityTierUp };
      });
      try {
        await runBatch(db, [
          db.update(schema.profiles).set({
            stones: sql`case when ${schema.profiles.stones} >= ${cost} then ${schema.profiles.stones} - ${cost} else null end`,
            summonPity: pityReset ? pity : sql`${schema.profiles.summonPity} + ${args.count}`,
            updatedAt: new Date(),
          }).where(eq(schema.profiles.id, profile.id)),
          ...cardIds.map((cardId) => grantCardStatement(db, profile.id, cardId, 1)),
        ]);
      } catch {
        throw new Error("No tienes gemas suficientes. Las gemas se ganan en cualquier combate.");
      }
      ctx.invalidateQueries();
      return { results, ...(await freshBalances()) };
    },
  }),

  startPveBattle: defineAction({
    description: "Crea en el servidor un combate PvE (historia, entrenamiento o torre): el servidor elige rivales y dificultad según tu progreso y guarda el estado; las recompensas solo se dan al resolverlo aquí.",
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
      const playerTeam = await teamInputs(db, profile.id, profile.heroName);
      if (playerTeam.length === 0) throw new Error("Necesitas al menos una carta en tu equipo.");
      let enemyTeam: FighterInput[] = [];
      let difficulty: Difficulty = "normal";
      let chapterId: number | null = null;
      const shuffledReal = (maxPower: number) => CARDS
        .filter((c) => c.origin === "real" && c.power <= maxPower && playableCard(c.id))
        .sort(() => Math.random() - 0.5);
      if (args.mode === "story") {
        const chapter = CHAPTERS.find((c) => c.id === args.chapterId);
        if (!chapter) throw new Error("Capítulo desconocido.");
        if (chapter.id > profile.storyChapter + 1) {
          throw new Error("Ese capítulo aún no está desbloqueado: supera antes el anterior.");
        }
        chapterId = chapter.id;
        difficulty = chapter.id < 6 ? "normal" : chapter.id < 13 ? "dificil" : "extremo";
        enemyTeam = chapter.enemies.filter((e) => playableCard(e.cardId)).map((e) => ({ cardId: e.cardId, level: e.level, boss: e.boss }));
      } else if (args.mode === "training") {
        difficulty = args.difficulty ?? "normal";
        const spec = {
          facil: { levelDelta: -4, count: 3, maxPower: 140 },
          normal: { levelDelta: 0, count: 4, maxPower: 185 },
          dificil: { levelDelta: 6, count: 5, maxPower: 230 },
          extremo: { levelDelta: 12, count: 6, maxPower: 999 },
        }[difficulty];
        const avg = Math.round(playerTeam.reduce((s, f) => s + f.level, 0) / playerTeam.length);
        enemyTeam = shuffledReal(spec.maxPower).slice(0, spec.count).map((c, i) => ({
          cardId: c.id,
          level: Math.max(1, Math.min(200, avg + spec.levelDelta + i)),
          boss: difficulty === "extremo" && i === spec.count - 1,
        }));
      } else {
        const floor = profile.towerFloor;
        difficulty = floor < 4 ? "normal" : floor < 10 ? "dificil" : "extremo";
        const level = 6 + floor * 4;
        const count = Math.min(6, 2 + Math.floor(floor / 2));
        enemyTeam = shuffledReal(Math.min(262, 120 + floor * 14)).slice(0, count).map((c, i) => ({
          cardId: c.id,
          level: Math.min(200, level + i * 2),
          boss: floor >= 5 && i === count - 1,
        }));
      }
      if (enemyTeam.length === 0) throw new Error("No se pudieron generar rivales para este combate.");
      // Un solo combate PvE activo por jugador: empezar otro abandona el anterior.
      await db.delete(schema.pveBattles)
        .where(and(eq(schema.pveBattles.profileId, profile.id), eq(schema.pveBattles.status, "active")));
      const state = createBattle(playerTeam, enemyTeam);
      try {
        const inserted = await db.insert(schema.pveBattles).values({
          profileId: profile.id, mode: args.mode, chapterId, difficulty,
          state: JSON.stringify(state),
          team: JSON.stringify(playerTeam.map((f) => f.cardId)),
        }).returning();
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
        leveled: z.array(z.object({ cardId: z.string(), from: z.number(), to: z.number() })),
        autoLearned: z.array(z.object({ cardId: z.string(), moveId: z.string() })),
      }).nullable(),
    }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      requireWrite(ctx);
      // Reintentos con estado fresco si el batch final se revierte por una
      // guarda CAS (otra petición cerró el combate, o el avance/XP se movió
      // en paralelo). El combate nunca queda «terminado sin recompensa»:
      // cierre, recompensas guardadas y concesión son un solo batch.
      for (let attempt = 0; attempt < 4; attempt++) {
        const profile = await ensureProfile(ctx);
        const battle = (await db.select().from(schema.pveBattles)
          .where(eq(schema.pveBattles.id, args.battleId)).limit(1))[0];
        if (!battle || battle.profileId !== profile.id) throw new Error("Ese combate no es tuyo.");
        if (battle.status !== "active") {
          // Ya resuelto: se devuelve el resultado guardado, sin volver a pagar.
          return {
            stateJson: battle.state,
            rewards: battle.rewards ? JSON.parse(battle.rewards) : null,
          };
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
        if (!state.winner) {
          // Turno normal: compare-and-swap por versión; la petición duplicada
          // en paralelo recibe el estado ya resuelto sin resolver dos veces.
          const applied = await db.update(schema.pveBattles).set({
            state: JSON.stringify(state),
            version: battle.version + 1,
            updatedAt: new Date(),
          }).where(and(
            eq(schema.pveBattles.id, battle.id),
            eq(schema.pveBattles.version, battle.version),
            eq(schema.pveBattles.status, "active"),
          )).returning({ id: schema.pveBattles.id });
          if (applied.length === 0) continue;
          ctx.invalidateQueries();
          return { stateJson: JSON.stringify(state), rewards: null };
        }
        const plan = await planPveRewards(
          db, profile, battle.mode as "story" | "training" | "tower",
          battle.chapterId ?? undefined, difficulty, state.winner === "a",
          JSON.parse(battle.team) as string[],
        );
        try {
          await runBatch(db, [
            // Guarda: el combate sigue activo en la versión leída. Si otra
            // petición ya lo cerró (o lo abandonó), zeni cae a NULL y todo
            // el batch —cierre y recompensas— se revierte.
            db.update(schema.profiles).set({
              zeni: sql`case when exists (select 1 from ${schema.pveBattles} where ${schema.pveBattles.id} = ${battle.id} and ${schema.pveBattles.version} = ${battle.version} and ${schema.pveBattles.status} = 'active') then ${schema.profiles.zeni} else null end`,
              updatedAt: new Date(),
            }).where(eq(schema.profiles.id, profile.id)),
            db.update(schema.pveBattles).set({
              state: JSON.stringify(state),
              status: "finished",
              rewards: JSON.stringify(plan.rewards),
              version: battle.version + 1,
              updatedAt: new Date(),
            }).where(eq(schema.pveBattles.id, battle.id)),
            ...plan.statements,
          ]);
        } catch {
          continue; // reintento: o ya está cerrado con su recompensa, o se replantea
        }
        ctx.invalidateQueries();
        return { stateJson: JSON.stringify(state), rewards: plan.rewards };
      }
      throw new Error("El combate se actualizó a la vez que tu movimiento. Recarga e inténtalo de nuevo: tu recompensa no se pierde.");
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
      const teamA = await teamInputs(db, rival.profileId, rivalProfile.heroName);
      const teamB = await teamInputs(db, profile.id, profile.heroName);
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
      const inserted = await db.insert(schema.pvpBattles).values({
        aProfile: rival.profileId, bProfile: profile.id, state: JSON.stringify(state),
      }).returning();
      await db.delete(schema.pvpQueue).where(eq(schema.pvpQueue.profileId, profile.id));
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
        if (state.winner) {
          // Cierre + ranked en un batch atómico: si el rival cerró a la vez,
          // la guarda CAS revierte y se reintenta con estado fresco.
          const winnerProfile = state.winner === "a" ? battle.aProfile : battle.bProfile;
          try {
            await finishPvpBattle(db, battle, state, winnerProfile);
          } catch {
            continue;
          }
          ctx.invalidateQueries();
          return { resolved, finished: true };
        }
        const applied = await db.update(schema.pvpBattles).set({
          state: JSON.stringify(state), moveA, moveB,
          version: battle.version + 1, updatedAt: new Date(),
        }).where(and(
          eq(schema.pvpBattles.id, battle.id),
          eq(schema.pvpBattles.version, battle.version),
          eq(schema.pvpBattles.status, "active"),
        )).returning({ id: schema.pvpBattles.id });
        if (applied.length === 0) continue;
        ctx.invalidateQueries();
        return { resolved, finished: false };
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
      try {
        await finishPvpBattle(db, battle, state, winnerProfile);
      } catch {
        // Ya lo cerró otra petición (con su ranked aplicado una sola vez).
        const fresh = (await db.select().from(schema.pvpBattles)
          .where(eq(schema.pvpBattles.id, battle.id)).limit(1))[0];
        if (!fresh || fresh.status !== "active") return { ok: true };
        throw new Error("El combate se actualizó a la vez. Recarga e inténtalo de nuevo.");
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
      try {
        await finishPvpBattle(db, battle, state, profile.id);
      } catch {
        throw new Error("Combate no activo.");
      }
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
    description: "Reclama un logro conseguido (gemas) una sola vez.",
    request: z.object({ achievementId: z.string() }),
    response: z.object({ stones: z.number() }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      requireWrite(ctx);
      const profile = await ensureProfile(ctx);
      const claimed = JSON.parse(profile.achievements) as string[];
      if (claimed.includes(args.achievementId)) throw new Error("Logro ya reclamado.");
      const owned = await db.select().from(schema.ownedCards).where(eq(schema.ownedCards.profileId, profile.id));
      const def = ACHIEVEMENTS.find((a) => a.id === args.achievementId);
      if (!def) throw new Error("Logro desconocido.");
      const progress = def.metric === "story" ? profile.storyChapter
        : def.metric === "tower" ? profile.towerFloor
        : def.metric === "wins" ? profile.wins
        : owned.filter((o) => inCatalog(o.cardId)).length;
      if (progress < def.goal) throw new Error("Aún no has conseguido este logro.");
      void claimed;
      const won = await db.update(schema.profiles).set({
        achievements: sql`json_insert(${schema.profiles.achievements}, '$[#]', ${def.id})`,
        stones: sql`${schema.profiles.stones} + ${def.stones}`,
        updatedAt: new Date(),
      }).where(and(
        eq(schema.profiles.id, profile.id),
        sql`not exists (select 1 from json_each(${schema.profiles.achievements}) where value = ${def.id})`,
      )).returning({ id: schema.profiles.id });
      if (won.length === 0) throw new Error("Logro ya reclamado.");
      ctx.invalidateQueries();
      return { stones: def.stones };
    },
  }),

  resetSave: defineAction({
    description: "Reinicia la partida del propietario conservando el nombre del protagonista, con 3000 gemas y 500000 zeni para probar (una sola vez).",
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
      await db.delete(schema.ownedCards).where(eq(schema.ownedCards.profileId, profile.id));
      await db.delete(schema.teamSlots).where(eq(schema.teamSlots.profileId, profile.id));
      await db.delete(schema.pvpQueue).where(eq(schema.pvpQueue.profileId, profile.id));
      await db.delete(schema.pveBattles).where(eq(schema.pveBattles.profileId, profile.id));
      await db.update(schema.profiles).set({
        heroName: args.heroName, zeni: 500000, stones: 3000, dragonBalls: 0, moveReminders: 5,
        storyChapter: 0, towerFloor: 1, rankedPoints: 1000, wins: 0, losses: 0,
        summonPity: 0, lastDaily: "", achievements: JSON.stringify(["__reset_v13", "__starter_v1"]),
        updatedAt: new Date(),
      }).where(eq(schema.profiles.id, profile.id));
      for (const cardId of ["hero-base", "aka", "kaito"]) await grantCard(db, profile.id, cardId, 5);
      const team = ["hero-base", "aka", "kaito"];
      for (let i = 0; i < team.length; i++) {
        await db.insert(schema.teamSlots).values({ profileId: profile.id, slot: i, cardId: team[i]! });
      }
      ctx.invalidateQueries();
      return { ok: true, alreadyDone: false };
    },
  }),
} satisfies ActionsModule;

/** Escrituras del resultado ranked para meter en el mismo batch atómico que
 *  cierra el PvP: o se cierra el combate con su Elo/recompensas o no se
 *  cierra. Los saldos se suman en relativo; el delta Elo se calcula sobre
 *  la foto leída (en paralelo con otro ranked puede ir un paso por detrás,
 *  pero nunca se paga dos veces el mismo combate: la guarda CAS del cierre
 *  revierte el batch duplicado). */
async function rankedStatements(db: Db, aId: string, bId: string, winnerId: string): Promise<unknown[]> {
  const a = (await db.select().from(schema.profiles).where(eq(schema.profiles.id, aId)).limit(1))[0];
  const b = (await db.select().from(schema.profiles).where(eq(schema.profiles.id, bId)).limit(1))[0];
  if (!a || !b) return [];
  const expectedA = 1 / (1 + Math.pow(10, (b.rankedPoints - a.rankedPoints) / 400));
  const scoreA = winnerId === aId ? 1 : 0;
  const delta = Math.round(32 * (scoreA - expectedA));
  const ballA = Math.random() < (scoreA === 1 ? 0.10 : 0.03) ? 1 : 0;
  const ballB = Math.random() < (scoreA === 0 ? 0.10 : 0.03) ? 1 : 0;
  return [
    db.update(schema.profiles).set({
      rankedPoints: sql`max(0, ${schema.profiles.rankedPoints} + ${delta})`,
      wins: sql`${schema.profiles.wins} + ${scoreA === 1 ? 1 : 0}`,
      losses: sql`${schema.profiles.losses} + ${scoreA === 0 ? 1 : 0}`,
      stones: sql`${schema.profiles.stones} + ${scoreA === 1 ? 25 : 10}`,
      zeni: sql`${schema.profiles.zeni} + ${scoreA === 1 ? 2500 : 800}`,
      dragonBalls: sql`${schema.profiles.dragonBalls} + ${ballA}`,
      updatedAt: new Date(),
    }).where(eq(schema.profiles.id, aId)),
    db.update(schema.profiles).set({
      rankedPoints: sql`max(0, ${schema.profiles.rankedPoints} + ${-delta})`,
      wins: sql`${schema.profiles.wins} + ${scoreA === 0 ? 1 : 0}`,
      losses: sql`${schema.profiles.losses} + ${scoreA === 1 ? 1 : 0}`,
      stones: sql`${schema.profiles.stones} + ${scoreA === 0 ? 25 : 10}`,
      zeni: sql`${schema.profiles.zeni} + ${scoreA === 0 ? 2500 : 800}`,
      dragonBalls: sql`${schema.profiles.dragonBalls} + ${ballB}`,
      updatedAt: new Date(),
    }).where(eq(schema.profiles.id, bId)),
  ];
}

/** Cierre PvP + ranked en un batch atómico con guarda CAS: si otra petición
 *  ya cerró el combate (versión/estado movidos), el batch se revierte y el
 *  ranked no se aplica dos veces. Lanza si la guarda no se cumple. */
async function finishPvpBattle(
  db: Db,
  battle: typeof schema.pvpBattles.$inferSelect,
  state: BattleState,
  winnerProfile: string,
) {
  const ranked = await rankedStatements(db, battle.aProfile, battle.bProfile, winnerProfile);
  await runBatch(db, [
    db.update(schema.profiles).set({
      zeni: sql`case when exists (select 1 from ${schema.pvpBattles} where ${schema.pvpBattles.id} = ${battle.id} and ${schema.pvpBattles.version} = ${battle.version} and ${schema.pvpBattles.status} = 'active') then ${schema.profiles.zeni} else null end`,
      updatedAt: new Date(),
    }).where(eq(schema.profiles.id, battle.aProfile)),
    db.update(schema.pvpBattles).set({
      state: JSON.stringify(state), moveA: null, moveB: null,
      status: "finished", winnerProfile,
      version: battle.version + 1, updatedAt: new Date(),
    }).where(eq(schema.pvpBattles.id, battle.id)),
    ...ranked,
  ]);
}
