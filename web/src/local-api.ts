// API local de la web estática (GitHub Pages): misma superficie que las
// acciones del Space, pero resuelta en el navegador reutilizando el
// catálogo y el motor puros de server/src. La partida vive en
// localStorage de este navegador. El PvP Ranked es online real entre
// navegadores contra un backend MQTT público y gratuito (brokers
// EMQX/HiveMQ/Mosquitto, sin cuenta): los perfiles online se publican
// como mensajes retenidos (clasificación persistente entre dispositivos),
// la cola de matchmaking es un topic retenido con caducidad y los
// movimientos viajan al inbox de cada perfil. Exige perfil online creado
// (nombre + avatar) y solo empareja perfiles buscando partida. Cero bots.
// Combate por turnos igual que el de historia, con un jugador como
// anfitrión que resuelve los turnos.
// La batalla PvP NO se guarda: vive solo en memoria mientras ambos están
// conectados; al terminar/abandonar se limpia y solo quedan puntos/liga.
//
// Este fichero se copia a web/.build-src/api.ts al compilar (web/build.mjs),
// por eso importa de "./server/..." (copia de server/src/catalog|story|engine).
import {
  BANNERS, CARDS, CARD_MAP, RARITY_ORDER, bannerLockMessage, bannerPoolForGender, canonicalCardIdForGender,
  canonicalTeamForGender, isBannerLocked, isCardVisibleForGender, mergeChosenCounterpartOwned,
  RARITY_XP_PER_DUPE, defaultEquipped,
  getCard, heroNameFor, isArtPending, learnedMoves, learnset, maxRarityTier, rarityTierForXp,
  leagueFor, seasonKey, seasonRewardForRank, xpForLevel, SAGA3_CARD_IDS, SAGA4_CARD_IDS, SAGA5_CARD_IDS, type Rarity,
} from "./server/catalog";
import {
  aiChoice, createBattle, resolveRound,
  type BattleState, type Choice, type Difficulty, type FighterInput,
} from "./server/engine";
import { CHAPTERS, STORY_BATTLE_EVENTS, chapterById, spouseFighters, swapSpouseCardId, type StoryFighter } from "./server/story";
import {
  MISSIONS, allMissionStates, missionById, missionClaimId, missionProgressValue,
  missionReward, missionState, type MissionProgress,
} from "./server/missions";

/** Marca de progreso de la Saga 1 nueva (ver servidor): sin ella, un
 *  storyChapter antiguo de la historia borrada se reinicia a 0. */
const SAGA1_MARKER = "__saga1_nueva_v2";
function storyFighterInput(save: Save, f: StoryFighter): FighterInput {
  const card = getCard(f.cardId);
  return {
    cardId: f.cardId, level: f.level, boss: f.boss,
    displayName: f.displayLabel
      ?? (card.name === "{hero}" ? heroNameFor(save.profile.heroGender) : undefined),
    anonymous: !!f.displayLabel,
  };
}

export type ApiResponse<T, K extends keyof T> = Awaited<ReturnType<T[K]>>;
export type ApiRequest<T, K extends keyof T> = Parameters<T[K]>[0];

const SAVE_KEY = "db-ultima-leyenda-saga1-v2";

interface Owned {
  cardId: string; level: number; xp: number; dupes: number;
  rarityXp: number; rarityTier: number;
  equipped: string[]; forgotten: string[]; pendingLearn: string[];
}
/** Cierre de una temporada online mensual: puesto final y recompensa. */
interface SeasonSnapshot {
  season: string; points: number; wins: number; losses: number;
}
interface ClaimedSeasonReward extends SeasonSnapshot {
  rank: number; total: number; gems: number; zeni: number;
  dragonBalls: number; claimedAt: string;
}
interface Profile {
  heroName: string | null; heroGender: "chico" | "chica"; displayName: string | null;
  zeni: number; stones: number; dragonBalls: number; moveReminders: number;
  storyChapter: number; towerFloor: number; rankedPoints: number; season: string;
  // wins/losses = historial PvP total (misiones); seasonWins/Losses se
  // resetean cada temporada junto a los puntos de la clasificación.
  wins: number; losses: number; seasonWins: number; seasonLosses: number;
  seasonHistory: SeasonSnapshot[];
  pendingSeasonRewards: SeasonSnapshot[];
  claimedSeasonRewards: ClaimedSeasonReward[];
  summonPity: number; lastDaily: string;
  onlineId: string | null; onlineName: string | null; onlineAvatar: string | null;
  achievements: string[];
}
interface PveSave {
  id: number; mode: "story" | "training" | "tower"; chapterId: number | null;
  difficulty: Difficulty; state: BattleState; team: string[];
  status: "active" | "finished"; rewards: PveRewards | null;
}
interface PvpSave {
  id: number; opponentName: string; opponentPoints: number;
  state: BattleState; status: "active" | "finished"; won: boolean | null;
  updatedAt: string;
}
interface Save {
  profile: Profile; owned: Record<string, Owned>; team: string[];
  pve: PveSave | null; pvp: PvpSave | null; nextBattleId: number;
}
export interface PveRewards {
  won: boolean; zeni: number; stones: number; xp: number;
  dragonBall: boolean; reminder: boolean; grantedCards: string[];
  dupeCard: string | null;
  firstClear?: boolean; chapterId?: number; storyChapter?: number;
  bannerUnlocked?: boolean;
  leveled: { cardId: string; from: number; to: number }[];
  autoLearned: { cardId: string; moveId: string }[];
}

function missionProgressOf(save: Save): MissionProgress {
  const owned = Object.values(save.owned).filter((o) => inCatalog(o.cardId));
  return {
    towerFloor: save.profile.towerFloor,
    cards: owned.length,
    wins: save.profile.wins,
    storyChapter: Math.min(CHAPTERS.length, Math.max(0, save.profile.storyChapter)),
    maxLevel: owned.reduce((max, o) => Math.max(max, o.level), 0),
  };
}

function freshSave(): Save {
  return {
    profile: {
      heroName: null, heroGender: "chico", displayName: null, zeni: 0, stones: 0, dragonBalls: 0,
      moveReminders: 0, storyChapter: 0, towerFloor: 1, rankedPoints: 1000,
      season: seasonKey(), wins: 0, losses: 0, seasonWins: 0, seasonLosses: 0,
      seasonHistory: [], pendingSeasonRewards: [], claimedSeasonRewards: [],
      summonPity: 0, lastDaily: "", onlineId: null, onlineName: null, onlineAvatar: null,
      achievements: [],
    },
    owned: {}, team: [], pve: null, pvp: null, nextBattleId: 1,
  };
}

function sanitizeSeasonSnapshots(raw: unknown): SeasonSnapshot[] {
  if (!Array.isArray(raw)) return [];
  const bySeason = new Map<string, SeasonSnapshot>();
  for (const item of raw) {
    if (!item || typeof item !== "object") continue;
    const o = item as Record<string, unknown>;
    const season = typeof o.season === "string" ? o.season : "";
    if (!/^\d{4}-\d{2}$/.test(season)) continue;
    bySeason.set(season, {
      season,
      points: Math.max(0, Math.min(99_999, Math.round(Number(o.points) || 1000))),
      wins: Math.max(0, Math.min(999_999, Math.round(Number(o.wins) || 0))),
      losses: Math.max(0, Math.min(999_999, Math.round(Number(o.losses) || 0))),
    });
  }
  return [...bySeason.values()].sort((a, b) => a.season.localeCompare(b.season)).slice(-12);
}
function sanitizeClaimedSeasonRewards(raw: unknown): ClaimedSeasonReward[] {
  if (!Array.isArray(raw)) return [];
  const bySeason = new Map<string, ClaimedSeasonReward>();
  for (const item of raw) {
    if (!item || typeof item !== "object") continue;
    const o = item as Record<string, unknown>;
    const [snapshot] = sanitizeSeasonSnapshots([o]);
    if (!snapshot) continue;
    bySeason.set(snapshot.season, {
      ...snapshot,
      rank: Math.max(1, Math.round(Number(o.rank) || 1)),
      total: Math.max(1, Math.round(Number(o.total) || 1)),
      gems: Math.max(0, Math.round(Number(o.gems) || 0)),
      zeni: Math.max(0, Math.round(Number(o.zeni) || 0)),
      dragonBalls: Math.max(0, Math.min(7, Math.round(Number(o.dragonBalls) || 0))),
      claimedAt: typeof o.claimedAt === "string" ? o.claimedAt.slice(0, 40) : "",
    });
  }
  return [...bySeason.values()].sort((a, b) => a.season.localeCompare(b.season)).slice(-12);
}

function load(): Save {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return freshSave();
    const parsed = JSON.parse(raw) as Save;
    const base = freshSave();
    const save: Save = {
      ...base, ...parsed,
      profile: { ...base.profile, ...(parsed.profile ?? {}) },
      owned: parsed.owned ?? {}, team: parsed.team ?? [],
    };
    // Migración Saga 1: fuera cartas que ya no existen y combates con esas
    // cartas; un progreso de historia sin marca es de la historia borrada
    // y la saga nueva empieza en 0. El resto de la partida se queda.
    if (!Array.isArray(save.profile.achievements)) save.profile.achievements = [];
    save.profile.onlineId = typeof save.profile.onlineId === "string" && save.profile.onlineId.length >= 8
      ? save.profile.onlineId.slice(0, 64) : null;
    save.profile.onlineName = typeof save.profile.onlineName === "string"
      && save.profile.onlineName.trim().length >= 2
      ? save.profile.onlineName.trim().slice(0, 18) : null;
    save.profile.onlineAvatar = typeof save.profile.onlineAvatar === "string"
      && CARD_MAP.has(save.profile.onlineAvatar) && !isArtPending(save.profile.onlineAvatar)
      ? save.profile.onlineAvatar : null;
    if (!save.profile.onlineId || !save.profile.onlineName || !save.profile.onlineAvatar) {
      save.profile.onlineId = null; save.profile.onlineName = null; save.profile.onlineAvatar = null;
    }
    // Migración nombre canónico: Shion (chico) / Shara (chica). La partida
    // antigua conserva todo su progreso; solo cambia el nombre mostrado.
    // Género guardado manda; si una partida antigua/importada no lo trae,
    // se detecta por el nombre canónico: Shara = chica (Yuto), Shion = chico (Yuna).
    const rawGender = (parsed.profile as { heroGender?: unknown } | undefined)?.heroGender;
    save.profile.heroGender = rawGender === "chica" || rawGender === "chico"
      ? rawGender
      : save.profile.heroName === "Shara" ? "chica" : "chico";
    if (save.profile.heroName) save.profile.heroName = heroNameFor(save.profile.heroGender);
    if (!save.profile.achievements.includes(SAGA1_MARKER)) save.profile.storyChapter = 0;
    save.profile.storyChapter = Math.min(
      CHAPTERS.length, Math.max(0, save.profile.storyChapter || 0));
    for (const id of Object.keys(save.owned)) if (!CARD_MAP.has(id)) delete save.owned[id];
    // Sin doble protagonista: la contraparte elegida se funde en hero-*
    // (máximos de nivel/dupes/rareza); la opuesta se queda invocable.
    save.owned = Object.fromEntries(
      mergeChosenCounterpartOwned(Object.values(save.owned), save.profile.heroGender)
        .map((o) => [o.cardId, o]));
    // Ataques guardados: solo ids reales de cada carta (fuera hero-m1 y
    // demás ids internos antiguos); si no queda ninguno, los de serie.
    for (const o of Object.values(save.owned)) {
      const card = getCard(o.cardId);
      const valid = new Set(learnset(card).map((m) => m.id));
      o.equipped = [...new Set((o.equipped ?? []).filter((id) => valid.has(id)))].slice(0, 4);
      if (o.equipped.length === 0) o.equipped = defaultEquipped(card, o.level);
      o.forgotten = [...new Set((o.forgotten ?? []).filter((id) => valid.has(id) && !o.equipped.includes(id)))];
      o.pendingLearn = [...new Set((o.pendingLearn ?? []).filter((id) => valid.has(id) && !o.equipped.includes(id)))];
    }
    save.team = canonicalTeamForGender(save.team, save.profile.heroGender)
      .filter((id) => save.owned[id]);
    const canonicalBattle = (state: BattleState | undefined) => {
      if (!state) return;
      for (const side of [state.a, state.b]) {
        const seen = new Set<string>();
        side.fighters = side.fighters.filter((f) => {
          f.cardId = canonicalCardIdForGender(f.cardId, save.profile.heroGender);
          if (seen.has(f.cardId)) return false;
          seen.add(f.cardId); return true;
        });
        side.active = Math.min(side.active, Math.max(0, side.fighters.length - 1));
      }
    };
    canonicalBattle(save.pve?.state);
    if (save.pve) save.pve.team = canonicalTeamForGender(save.pve.team, save.profile.heroGender);
    canonicalBattle(save.pvp?.state);
    const battlePlayable = (s: BattleState | undefined) =>
      !!s && [...s.a.fighters, ...s.b.fighters].every((f) => CARD_MAP.has(f.cardId));
    if (save.pve && (!battlePlayable(save.pve.state)
      || (save.pve.mode === "story"
        && (save.pve.chapterId === null || !chapterById(save.pve.chapterId)
          || chapterById(save.pve.chapterId)?.noBattle)))) save.pve = null;
    if (save.pvp && !battlePlayable(save.pvp.state)) save.pvp = null;
    if (save.profile.heroName && Object.keys(save.owned).length === 0) {
      grantCard(save, "shion", 5);
      save.team = ["shion"];
    }
    // Temporadas online de 1 mes: al cambiar de mes se guarda el cierre
    // de la anterior (para cobrar recompensa por puesto), la
    // clasificación se resetea (1.000 puntos, 0V/0D de temporada) y el
    // historial total PvP se conserva para las misiones.
    const rawProfile = (parsed.profile ?? {}) as Record<string, unknown>;
    save.profile.seasonWins = typeof rawProfile.seasonWins === "number"
      ? Math.max(0, Math.round(rawProfile.seasonWins)) : save.profile.wins;
    save.profile.seasonLosses = typeof rawProfile.seasonLosses === "number"
      ? Math.max(0, Math.round(rawProfile.seasonLosses)) : save.profile.losses;
    save.profile.seasonHistory = sanitizeSeasonSnapshots(rawProfile.seasonHistory);
    save.profile.pendingSeasonRewards = sanitizeSeasonSnapshots(rawProfile.pendingSeasonRewards)
      .filter((x) => !sanitizeClaimedSeasonRewards(rawProfile.claimedSeasonRewards)
        .some((c) => c.season === x.season));
    save.profile.claimedSeasonRewards = sanitizeClaimedSeasonRewards(rawProfile.claimedSeasonRewards);
    const season = seasonKey();
    if (save.profile.season !== season) {
      const oldSeason = save.profile.season;
      if (/^\d{4}-\d{2}$/.test(oldSeason) && oldSeason < season) {
        const snapshot: SeasonSnapshot = {
          season: oldSeason, points: save.profile.rankedPoints,
          wins: save.profile.seasonWins, losses: save.profile.seasonLosses,
        };
        save.profile.seasonHistory = [
          ...save.profile.seasonHistory.filter((x) => x.season !== oldSeason), snapshot,
        ].slice(-12);
        // Recompensa solo si tenías perfil online y jugaste esa temporada.
        const played = snapshot.wins + snapshot.losses > 0;
        if (played && save.profile.onlineId
          && !save.profile.pendingSeasonRewards.some((x) => x.season === oldSeason)
          && !save.profile.claimedSeasonRewards.some((x) => x.season === oldSeason)) {
          save.profile.pendingSeasonRewards = [
            ...save.profile.pendingSeasonRewards, snapshot,
          ].slice(-12);
        }
      }
      save.profile.rankedPoints = 1000;
      save.profile.seasonWins = 0;
      save.profile.seasonLosses = 0;
      save.profile.season = season;
    }
    return save;
  } catch {
    return freshSave();
  }
}
function store(save: Save) {
  localStorage.setItem(SAVE_KEY, JSON.stringify(save));
}

// ---- Exportar / importar / borrar partida ----
// Formato de fichero versionado, el mismo que exporta el servidor del
// Space: { game, version, exportedAt, save }. La importación valida y
// sanea todo antes de tocar la partida actual: si algo no cuadra, error
// claro y la partida guardada queda intacta.
export const SAVE_FILE_GAME = "dragon-ball-ultima-leyenda";
export const SAVE_FILE_VERSION = 1;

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

/** Valida y sanea una partida importada. Lanza Error con mensaje claro si
 *  el fichero no es una partida válida; nunca devuelve media partida. */
function sanitizeImportedSave(raw: unknown): Save {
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
  const p = data.profile;
  const heroNameRaw = p.heroName;
  if (heroNameRaw !== null && heroNameRaw !== undefined && typeof heroNameRaw !== "string") {
    throw new Error("Fichero de partida no válido: nombre de protagonista incorrecto.");
  }
  const heroName = typeof heroNameRaw === "string" ? heroNameRaw.trim() : null;
  if (heroName !== null && (heroName.length < 2 || heroName.length > 18)) {
    throw new Error("Fichero de partida no válido: el nombre del protagonista debe tener entre 2 y 18 letras.");
  }
  const base = freshSave();
  const save: Save = {
    ...base,
    profile: {
      heroName: heroName ? heroNameFor(p.heroGender === "chica" || p.heroGender === "chico" ? p.heroGender : heroName === "Shara" ? "chica" : "chico") : null,
      heroGender: p.heroGender === "chica" || p.heroGender === "chico" ? p.heroGender : heroName === "Shara" ? "chica" : "chico",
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
      seasonWins: clampInt(p.seasonWins, 0, 999_999, clampInt(p.wins, 0, 999_999, 0)),
      seasonLosses: clampInt(p.seasonLosses, 0, 999_999, clampInt(p.losses, 0, 999_999, 0)),
      seasonHistory: sanitizeSeasonSnapshots(p.seasonHistory),
      pendingSeasonRewards: sanitizeSeasonSnapshots(p.pendingSeasonRewards),
      claimedSeasonRewards: sanitizeClaimedSeasonRewards(p.claimedSeasonRewards),
      summonPity: clampInt(p.summonPity, 0, 999, 0),
      lastDaily: typeof p.lastDaily === "string" && /^\d{4}-\d{2}-\d{2}$/.test(p.lastDaily) ? p.lastDaily : "",
      achievements: stringList(p.achievements, 10000),
      onlineId: typeof p.onlineId === "string" && p.onlineId.length >= 8 ? p.onlineId.slice(0, 64) : null,
      onlineName: typeof p.onlineName === "string" && p.onlineName.trim().length >= 2
        ? p.onlineName.trim().slice(0, 18) : null,
      onlineAvatar: typeof p.onlineAvatar === "string" && CARD_MAP.has(p.onlineAvatar)
        && !isArtPending(p.onlineAvatar) ? p.onlineAvatar : null,
    },
    owned: {}, team: [], pve: null, pvp: null, nextBattleId: 1,
  };
  // Cartas: se acepta el registro local o una lista; las desconocidas
  // (p. ej. de la historia borrada) se filtran, no rompen la importación.
  const ownedEntries: [string, unknown][] = isRecord(data.owned)
    ? Object.entries(data.owned)
    : Array.isArray(data.owned)
      ? data.owned.filter(isRecord).map((o) => [String(o.cardId ?? ""), o] as [string, unknown])
      : [];
  if (!isRecord(data.owned) && !Array.isArray(data.owned)) {
    throw new Error("Fichero de partida no válido: falta la colección de cartas.");
  }
  for (const [key, value] of ownedEntries) {
    if (!isRecord(value)) continue;
    const cardId = typeof value.cardId === "string" ? value.cardId : key;
    if (!CARD_MAP.has(cardId) || save.owned[cardId]) continue;
    const card = getCard(cardId);
    const level = clampInt(value.level, 1, 200, 1);
    const moveIds = new Set(learnset(card).map((m) => m.id));
    const validMoves = (v: unknown, max: number) =>
      stringList(v, 64).filter((id) => moveIds.has(id)).slice(0, max);
    let equipped = validMoves(value.equipped, 4);
    if (equipped.length === 0) equipped = defaultEquipped(card, level);
    save.owned[cardId] = {
      cardId, level,
      xp: clampInt(value.xp, 0, 10_000_000, 0),
      dupes: clampInt(value.dupes, 0, 999_999, 0),
      rarityXp: clampInt(value.rarityXp, 0, 10_000_000, 0),
      rarityTier: clampInt(value.rarityTier, 0, maxRarityTier(card), 0),
      equipped,
      forgotten: validMoves(value.forgotten, 64).filter((id) => !equipped.includes(id)),
      pendingLearn: validMoves(value.pendingLearn, 64).filter((id) => !equipped.includes(id)),
    };
  }
  if (!save.profile.onlineId || !save.profile.onlineName || !save.profile.onlineAvatar) {
    save.profile.onlineId = null; save.profile.onlineName = null; save.profile.onlineAvatar = null;
  }
  save.owned = Object.fromEntries(
    mergeChosenCounterpartOwned(Object.values(save.owned), save.profile.heroGender)
      .map((o) => [o.cardId, o]));
  save.team = canonicalTeamForGender(stringList(data.team, 6), save.profile.heroGender)
    .filter((id) => save.owned[id]).slice(0, 6);
  if (save.profile.heroName && Object.keys(save.owned).length === 0) {
    grantCard(save, "shion", 5);
    save.team = ["shion"];
  }
  // Combates guardados: solo se conservan si su estructura es sana y todas
  // sus cartas siguen en el catálogo; si no, se descartan sin romper nada.
  const battleOk = (s: unknown): s is BattleState => isRecord(s)
    && isRecord(s.a) && isRecord(s.b)
    && Array.isArray(s.a.fighters) && Array.isArray(s.b.fighters)
    && [...s.a.fighters, ...s.b.fighters].every(
      (f) => isRecord(f) && typeof f.cardId === "string" && CARD_MAP.has(f.cardId));
  if (isRecord(data.pve) && battleOk(data.pve.state)
    && (data.pve.mode !== "story"
      || (typeof data.pve.chapterId === "number" && !!chapterById(data.pve.chapterId)
        && !chapterById(data.pve.chapterId)?.noBattle))) {
    save.pve = data.pve as unknown as PveSave;
  }
  if (isRecord(data.pvp) && battleOk(data.pvp.state)) {
    save.pvp = data.pvp as unknown as PvpSave;
  }
  for (const battle of [save.pve, save.pvp]) {
    if (!battle) continue;
    for (const side of [battle.state.a, battle.state.b]) {
      const seen = new Set<string>();
      side.fighters = side.fighters.filter((f) => {
        f.cardId = canonicalCardIdForGender(f.cardId, save.profile.heroGender);
        if (seen.has(f.cardId)) return false;
        seen.add(f.cardId); return true;
      });
      side.active = Math.min(side.active, Math.max(0, side.fighters.length - 1));
    }
  }
  if (save.pve) save.pve.team = canonicalTeamForGender(save.pve.team, save.profile.heroGender);
  const maxBattleId = Math.max(save.pve?.id ?? 0, save.pvp?.id ?? 0);
  save.nextBattleId = Math.max(maxBattleId + 1, clampInt(data.nextBattleId, 1, 999_999_999, 1));
  return save;
}

function exportSaveFile(save: Save): string {
  return JSON.stringify({
    game: SAVE_FILE_GAME,
    version: SAVE_FILE_VERSION,
    exportedAt: new Date().toISOString(),
    save,
  }, null, 2);
}

function inCatalog(cardId: string) { return CARD_MAP.has(cardId); }
function playableCard(cardId: string) { return inCatalog(cardId) && !isArtPending(cardId); }
function requirePlayable(cardId: string) {
  if (isArtPending(cardId)) throw new Error("Esa carta tiene el arte pendiente de corrección y no es jugable todavía. No se te ha cobrado nada.");
}
function requireCatalog(cardId: string) {
  if (!inCatalog(cardId)) throw new Error("Esa carta ya no forma parte del juego.");
}

function grantCard(save: Save, rawCardId: string, startLevel = 1) {
  const cardId = canonicalCardIdForGender(rawCardId, save.profile.heroGender);
  const prev = save.owned[cardId];
  if (!prev) {
    const card = getCard(cardId);
    const equipped = defaultEquipped(card, startLevel);
    save.owned[cardId] = {
      cardId, level: startLevel, xp: 0, dupes: 0, rarityXp: 0, rarityTier: 0,
      equipped,
      forgotten: learnedMoves(card, startLevel).map((m) => m.id).filter((id) => !equipped.includes(id)),
      pendingLearn: [],
    };
    return { isNew: true, dupes: 0, rarityTier: 0, rarityTierUp: false };
  }
  prev.dupes += 1;
  prev.rarityXp += RARITY_XP_PER_DUPE;
  const tier = Math.min(maxRarityTier(getCard(cardId)), rarityTierForXp(prev.rarityXp));
  const up = tier > prev.rarityTier;
  prev.rarityTier = tier;
  return { isNew: false, dupes: prev.dupes, rarityTier: tier, rarityTierUp: up };
}

function applyXp(row: Owned, xp: number) {
  const card = getCard(row.cardId);
  if (row.equipped.length === 0) {
    row.equipped = defaultEquipped(card, row.level);
    row.forgotten = learnedMoves(card, row.level).map((m) => m.id).filter((id) => !row.equipped.includes(id));
  }
  const from = row.level;
  let cur = row.xp + xp;
  while (row.level < 200 && cur >= xpForLevel(row.level)) { cur -= xpForLevel(row.level); row.level += 1; }
  if (row.level >= 200) { row.level = 200; cur = 0; }
  row.xp = cur;
  const learnedNow: string[] = [];
  if (row.level > from) {
    for (const m of learnset(card).filter((x) => x.learnLevel > from && x.learnLevel <= row.level)) {
      if (row.equipped.includes(m.id) || row.pendingLearn.includes(m.id)) continue;
      if (row.equipped.length < 4) { row.equipped.push(m.id); learnedNow.push(m.id); }
      else row.pendingLearn.push(m.id);
    }
  }
  return { from, to: row.level, learnedNow };
}

function teamInputs(save: Save): FighterInput[] {
  let ids = save.team.filter((id) => save.owned[id] && playableCard(id));
  if (ids.length === 0) {
    ids = Object.values(save.owned).filter((o) => playableCard(o.cardId))
      .sort((a, b) => b.level - a.level).slice(0, 6).map((o) => o.cardId);
  }
  return ids.slice(0, 6).map((cardId) => {
    const o = save.owned[cardId]!;
    const card = getCard(cardId);
    return {
      cardId, level: o.level, rarityTier: o.rarityTier, equipped: [...o.equipped],
      displayName: card.name === "{hero}" ? heroNameFor(save.profile.heroGender) : card.name,
    };
  });
}

function shuffledReal(maxPower: number) {
  return CARDS.filter((c) => c.id !== "legendario" && c.power <= maxPower && playableCard(c.id))
    .sort(() => Math.random() - 0.5);
}

function storyGrantLevel(chapter: { id: number; level: number }): number {
  return chapter.id === 21 ? 40 : Math.min(30, chapter.level);
}
function grantStoryCard(save: Save, cardId: string, chapter: { id: number; level: number }) {
  const level = storyGrantLevel(chapter);
  const result = grantCard(save, cardId, level);
  const row = save.owned[cardId];
  if (row && row.level < level) {
    row.level = level; row.xp = 0;
    row.equipped = defaultEquipped(getCard(cardId), level);
    row.forgotten = learnedMoves(getCard(cardId), level).map((m) => m.id)
      .filter((id) => !row.equipped.includes(id));
    row.pendingLearn = [];
  }
  return result;
}

function planPveRewards(
  save: Save, mode: "story" | "training" | "tower",
  chapterId: number | undefined, difficulty: Difficulty,
  won: boolean, teamCardIds: string[],
): PveRewards {
  const p = save.profile;
  // XP solo para cartas que ya eran tuyas antes de las concesiones.
  const team = teamCardIds.filter((id) => save.owned[id] && inCatalog(id));
  let zeni = 0; let stones = 0; let xp = 0; let reminderBonus = 0;
  let ballChance = won ? 0.08 : 0.03;
  const grantedCards: string[] = [];
  let dupeCard: string | null = null;
  const grant = (cardId: string, chapter: { id: number; level: number }) => {
    if (isArtPending(cardId)) return { isNew: false };
    return grantStoryCard(save, cardId, chapter);
  };
  let firstClear = false;
  if (mode === "story") {
    const chapter = chapterId !== undefined ? chapterById(chapterId) : undefined;
    if (!chapter || chapter.noBattle) {
      throw new Error("Ese capítulo de historia no tiene combate jugable.");
    }
    firstClear = won && chapter.id === p.storyChapter + 1;
    xp = won ? 450 + chapter.level * 45 : 200 + chapter.level * 15;
    if (!won) { zeni = 200; stones = 2; }
    else if (firstClear) {
      stones = chapter.rewardStones; zeni = chapter.rewardZeni;
      for (const cardId of chapter.grantCards.map((id) => swapSpouseCardId(id, p.heroGender))) {
        grant(cardId, chapter);
        grantedCards.push(cardId);
      }
      p.storyChapter = chapter.id;
      if (!p.achievements.includes(SAGA1_MARKER)) p.achievements.push(SAGA1_MARKER);
    } else {
      stones = Math.ceil(chapter.rewardStones * 0.25);
      zeni = Math.ceil(chapter.rewardZeni * 0.25);
      xp = Math.ceil(xp * 0.5);
    }
  } else if (mode === "training") {
    xp = won ? { facil: 450, normal: 800, dificil: 1400, extremo: 2400 }[difficulty] : 180;
    zeni = won ? { facil: 600, normal: 1100, dificil: 1800, extremo: 3000 }[difficulty] : 200;
    stones = won ? { facil: 3, normal: 5, dificil: 8, extremo: 12 }[difficulty] : 1;
    ballChance = won ? { facil: 0.03, normal: 0.05, dificil: 0.08, extremo: 0.12 }[difficulty] : 0.02;
  } else {
    const floor = p.towerFloor;
    xp = won ? 350 + floor * 110 : 150 + floor * 30;
    zeni = won ? 500 + floor * 200 : 250;
    stones = won ? (floor % 5 === 0 ? 15 : 5) : 2;
    ballChance = won ? 0.09 : 0.03;
    if (won) p.towerFloor = floor + 1;
  }
  const dragonBall = p.dragonBalls < 7 && Math.random() < ballChance;
  const reminder = Math.random() < (won ? 0.05 : 0.02);
  if (reminder) reminderBonus += 1;
  p.zeni += zeni; p.stones += stones;
  if (dragonBall) p.dragonBalls += 1;
  p.moveReminders += reminderBonus;
  const leveled: PveRewards["leveled"] = [];
  const autoLearned: PveRewards["autoLearned"] = [];
  for (const cardId of team) {
    const row = save.owned[cardId];
    if (!row || row.level >= 200) continue; // equipo fijo de historia puede no ser tuyo
    const r = applyXp(row, xp);
    if (r.to > r.from) leveled.push({ cardId, from: r.from, to: r.to });
    for (const moveId of r.learnedNow) autoLearned.push({ cardId, moveId });
  }
  return {
    won, zeni, stones, xp, dragonBall, reminder, grantedCards, dupeCard, leveled, autoLearned,
    ...(mode === "story" ? {
      firstClear, chapterId, storyChapter: p.storyChapter,
      bannerUnlocked: firstClear && chapterId !== undefined && (chapterId >= CHAPTERS.length),
    } : {}),
  };
}

function publicProfile(p: Profile) {
  return {
    heroName: p.heroName, heroGender: p.heroGender === "chica" ? "chica" as const : "chico" as const,
    displayName: p.displayName, zeni: p.zeni, stones: p.stones,
    dragonBalls: p.dragonBalls, moveReminders: p.moveReminders,
    storyChapter: Math.min(CHAPTERS.length, Math.max(0, p.storyChapter)), towerFloor: p.towerFloor,
    rankedPoints: p.rankedPoints, season: p.season, wins: p.wins, losses: p.losses,
    seasonWins: p.seasonWins, seasonLosses: p.seasonLosses,
    claimedSeasonRewards: p.claimedSeasonRewards.map((x) => ({ ...x })),
    summonPity: p.summonPity,
    onlineProfile: p.onlineId && p.onlineName && p.onlineAvatar
      ? { id: p.onlineId, name: p.onlineName, avatarCardId: p.onlineAvatar } : null,
    dailyAvailable: p.lastDaily !== new Date().toISOString().slice(0, 10),
    achievements: [...p.achievements],
  };
}

// ---- PvP online real (backend MQTT público, perfil online obligatorio) ----
// Sin cuenta y sin servidor propio: tres brokers MQTT públicos gratuitos
// a la vez (EMQX, HiveMQ, Mosquitto) por WebSocket seguro. Basta que uno
// responda en móvil y PC; los mensajes llevan id y se deduplican.
// - profiles/<id> retenido: perfil + puntos => clasificación persistente
//   visible en cualquier dispositivo, aunque el dueño esté offline.
// - queue/<id> retenido con caducidad + latido: solo empareja perfiles
//   online que estén buscando partida de verdad. Cero bots.
// - inbox/<id>: start/move/state/resign/ping entre los dos perfiles.
// El perfil con id menor es anfitrión (lado "a") y resuelve los turnos
// con el mismo motor que la historia. La sesión vive solo en memoria.
const MQTT_BROKERS = [
  "wss://broker.emqx.io:8084/mqtt",
  "wss://broker.hivemq.com:8884/mqtt",
  "wss://test.mosquitto.org:8081/mqtt",
];
const ONLINE_NS = "srwiwa/dbul-saga1-v3";

function mqttEncLen(n: number): number[] {
  const out: number[] = [];
  do { let b = n % 128; n = Math.floor(n / 128); if (n) b |= 128; out.push(b); } while (n);
  return out;
}
function mqttEncStr(str: string): number[] {
  const b = new TextEncoder().encode(str);
  return [b.length >> 8, b.length & 255, ...b];
}
function mqttPacket(type: number, body: number[]): Uint8Array {
  return new Uint8Array([type, ...mqttEncLen(body.length), ...body]);
}

interface MqttConn {
  url: string; ws: WebSocket | null; connected: boolean;
  pending: Uint8Array[]; packetId: number; retryMs: number;
}
type OnlineHandler = (topic: string, msg: Record<string, unknown>) => void;

class OnlineBus {
  conns: MqttConn[] = MQTT_BROKERS.map((url) => ({
    url, ws: null, connected: false, pending: [], packetId: 1, retryMs: 1000,
  }));
  subs = new Set<string>();
  handlers = new Map<string, OnlineHandler>();
  seen = new Set<string>();
  profiles = new Map<string, Record<string, unknown>>();
  queueSeen = new Map<string, number>();
  clientId = `dbul-${Math.random().toString(36).slice(2, 12)}`;
  willTopic = "";
  started = false;
  firstConnectedAt = 0;

  start(willTopic: string) {
    this.willTopic = willTopic;
    if (this.started) return;
    this.started = true;
    for (const conn of this.conns) this.connect(conn);
    setInterval(() => {
      for (const conn of this.conns) {
        if (conn.connected && conn.ws?.readyState === WebSocket.OPEN) {
          conn.ws.send(mqttPacket(0xc0, [])); // PINGREQ
        }
      }
    }, 30_000);
  }

  get connected() { return this.conns.some((c) => c.connected); }

  connect(conn: MqttConn) {
    let ws: WebSocket;
    try { ws = new WebSocket(conn.url, "mqtt"); } catch { this.scheduleRetry(conn); return; }
    conn.ws = ws;
    ws.binaryType = "arraybuffer";
    let buf = new Uint8Array(0);
    ws.onopen = () => {
      // CONNECT MQTT 3.1.1, clean session, keepalive 60, will = limpiar
      // mi cola retenida si el dispositivo se desconecta de golpe.
      const will = this.willTopic
        ? [...mqttEncStr(this.willTopic), 0, 0] : [];
      const flags = 0x02 | (this.willTopic ? 0x04 | 0x20 : 0); // clean + will + will retain
      ws.send(mqttPacket(0x10, [
        ...mqttEncStr("MQTT"), 4, flags, 0, 60,
        ...mqttEncStr(this.clientId), ...will,
      ]));
    };
    ws.onmessage = (ev) => {
      const chunk = new Uint8Array(ev.data as ArrayBuffer);
      const merged = new Uint8Array(buf.length + chunk.length);
      merged.set(buf); merged.set(chunk, buf.length);
      buf = merged;
      for (;;) {
        if (buf.length < 2) break;
        let i = 1, mult = 1, len = 0, ok = true;
        for (;;) {
          if (i >= buf.length) { ok = false; break; }
          const b = buf[i++]!;
          len += (b & 127) * mult; mult *= 128;
          if (!(b & 128)) break;
        }
        if (!ok || buf.length < i + len) break;
        const head = buf[0]!;
        const body = buf.slice(i, i + len);
        buf = buf.slice(i + len);
        this.onPacket(conn, head, body);
      }
    };
    ws.onclose = () => { conn.connected = false; this.scheduleRetry(conn); };
    ws.onerror = () => { try { ws.close(); } catch { /* noop */ } };
  }

  scheduleRetry(conn: MqttConn) {
    if (!this.started) return;
    setTimeout(() => this.connect(conn), conn.retryMs);
    conn.retryMs = Math.min(30_000, conn.retryMs * 2);
  }

  onPacket(conn: MqttConn, head: number, body: Uint8Array) {
    const type = head >> 4;
    if (type === 2) { // CONNACK
      if (body[1] !== 0) { try { conn.ws?.close(); } catch { /* noop */ } return; }
      conn.connected = true;
      if (!this.firstConnectedAt) this.firstConnectedAt = Date.now();
      conn.retryMs = 1000;
      for (const topic of this.subs) this.sendSub(conn, topic);
      const pending = conn.pending.splice(0);
      for (const pkt of pending) conn.ws?.send(pkt);
      // Al (re)conectar, republico mi perfil retenido y, si estoy en
      // cola, también mi entrada de cola (lo hace el latido de sesión).
      publishMyProfile(true);
      return;
    }
    if (type !== 3) return; // solo PUBLISH entrante
    const topicLen = (body[0]! << 8) | body[1]!;
    const topic = new TextDecoder().decode(body.slice(2, 2 + topicLen));
    let off = 2 + topicLen;
    const qos = (head >> 1) & 3;
    if (qos > 0) {
      const pid = (body[off]! << 8) | body[off + 1]!;
      off += 2;
      if (qos === 1 && conn.ws?.readyState === WebSocket.OPEN) {
        conn.ws.send(mqttPacket(0x40, [pid >> 8, pid & 255])); // PUBACK
      }
    }
    const payload = new TextDecoder().decode(body.slice(off));
    if (!payload) { // retained vacío = borrado
      const id = topic.split("/").pop() ?? "";
      if (topic.includes("/profiles/")) this.profiles.delete(id);
      if (topic.includes("/queue/")) this.queueSeen.delete(id);
      return;
    }
    let msg: Record<string, unknown>;
    try { msg = JSON.parse(payload) as Record<string, unknown>; } catch { return; }
    const mid = typeof msg.mid === "string" ? msg.mid : "";
    if (mid) {
      if (this.seen.has(mid)) return;
      this.seen.add(mid);
      if (this.seen.size > 4000) this.seen = new Set([...this.seen].slice(-2000));
    }
    if (topic.includes("/profiles/")) {
      const id = topic.split("/").pop() ?? "";
      if (id && msg.id === id) this.profiles.set(id, msg);
    }
    if (topic.includes("/queue/")) {
      const id = topic.split("/").pop() ?? "";
      if (id) this.queueSeen.set(id, Number(msg.exp) || 0);
    }
    for (const handler of this.handlers.values()) handler(topic, msg);
  }

  sendSub(conn: MqttConn, topic: string) {
    const pid = conn.packetId = (conn.packetId % 65535) + 1;
    conn.ws?.send(mqttPacket(0x82, [pid >> 8, pid & 255, ...mqttEncStr(topic), 1]));
  }

  subscribe(topic: string) {
    if (this.subs.has(topic)) return;
    this.subs.add(topic);
    for (const conn of this.conns) if (conn.connected) this.sendSub(conn, topic);
  }

  publish(topic: string, msg: Record<string, unknown> | null, retain = false) {
    const payload = msg ? JSON.stringify(msg) : "";
    for (const conn of this.conns) {
      const pid = conn.packetId = (conn.packetId % 65535) + 1;
      const pkt = mqttPacket(0x32 | (retain ? 1 : 0), [
        ...mqttEncStr(topic), pid >> 8, pid & 255,
        ...new TextEncoder().encode(payload),
      ]);
      if (conn.connected && conn.ws?.readyState === WebSocket.OPEN) conn.ws.send(pkt);
      else if (conn.pending.length < 200) conn.pending.push(pkt);
    }
  }
}
let onlineBus: OnlineBus | null = null;
let lastProfilePublish = 0;
let lastProfileJson = "";

function ensureOnlineBus(save: Save): OnlineBus | null {
  const profile = onlineProfileOf(save);
  if (!profile) return null;
  if (!onlineBus) onlineBus = new OnlineBus();
  onlineBus.start(`${ONLINE_NS}/queue/${profile.id}`);
  onlineBus.subscribe(`${ONLINE_NS}/profiles/+`);
  onlineBus.subscribe(`${ONLINE_NS}/queue/+`);
  publishMyProfile(false);
  return onlineBus;
}

function publishMyProfile(force: boolean) {
  const save = load();
  const profile = onlineProfileOf(save);
  if (!profile || !onlineBus) return;
  const p = save.profile;
  const msg = {
    id: profile.id, name: profile.name, avatarCardId: profile.avatarCardId,
    heroName: p.heroName, heroGender: p.heroGender,
    points: p.rankedPoints, wins: p.seasonWins, losses: p.seasonLosses,
    totalWins: p.wins, totalLosses: p.losses,
    season: p.season, seasonHistory: p.seasonHistory.slice(-6),
    updatedAt: Date.now(),
  };
  const json = JSON.stringify({ ...msg, updatedAt: 0 });
  const now = Date.now();
  if (!force && json === lastProfileJson && now - lastProfilePublish < 120_000) return;
  lastProfileJson = json;
  lastProfilePublish = now;
  onlineBus.profiles.set(profile.id, msg);
  onlineBus.publish(`${ONLINE_NS}/profiles/${profile.id}`,
    { ...msg, mid: `prof-${profile.id}-${now}` }, true);
}

interface PvpSession {
  cleanup: () => void;
  side: "a" | "b";
  battleId: number;
  opponentName: string;
  opponentAvatar: string;
  opponentOnlineId: string;
  opponentPoints: number;
  state: BattleState | null;
  status: "queue" | "active" | "finished";
  won: boolean | null;
  myChoice: Choice | null;
  oppChoice: Choice | null;
  rewarded: boolean;
  lastOppAt: number;
  acked: boolean;
  send: (msg: Record<string, unknown>) => void;
}
let pvpSession: PvpSession | null = null;

interface OnlineProfileMsg { id: string; name: string; avatarCardId: string }
function onlineProfileOf(save: Save): OnlineProfileMsg | null {
  const p = save.profile;
  return p.onlineId && p.onlineName && p.onlineAvatar
    ? { id: p.onlineId, name: p.onlineName, avatarCardId: p.onlineAvatar } : null;
}
function sanitizeOnlineProfile(raw: unknown): OnlineProfileMsg | null {
  if (!raw || typeof raw !== "object") return null;
  const o = raw as Record<string, unknown>;
  const id = typeof o.id === "string" ? o.id.slice(0, 64) : "";
  const name = typeof o.name === "string" ? o.name.trim().slice(0, 18) : "";
  const avatarCardId = typeof o.avatarCardId === "string" ? o.avatarCardId : "";
  if (id.length < 8 || name.length < 2 || !inCatalog(avatarCardId) || isArtPending(avatarCardId)) return null;
  return { id, name, avatarCardId };
}

function sanitizeTeam(raw: unknown): FighterInput[] {
  if (!Array.isArray(raw)) return [];
  return raw.slice(0, 6).flatMap((f) => {
    if (!f || typeof f !== "object") return [];
    const o = f as Record<string, unknown>;
    const cardId = typeof o.cardId === "string" ? o.cardId : "";
    if (!inCatalog(cardId) || isArtPending(cardId)) return [];
    const level = Math.max(1, Math.min(200, Math.round(Number(o.level) || 1)));
    const equipped = Array.isArray(o.equipped)
      ? o.equipped.filter((m): m is string => typeof m === "string").slice(0, 4) : undefined;
    return [{ cardId, level, equipped,
      displayName: typeof o.displayName === "string" ? o.displayName.slice(0, 24) : undefined }];
  });
}

function finishPvpSession(sess: PvpSession) {
  if (sess.rewarded || !sess.state?.winner) return;
  sess.rewarded = true;
  sess.status = "finished";
  sess.won = sess.state.winner === sess.side;
  const save = load();
  save.pvp = null; // la batalla no se guarda, solo puntos/liga/recompensas
  const p = save.profile;
  const expected = 1 / (1 + Math.pow(10, (sess.opponentPoints - p.rankedPoints) / 400));
  const delta = Math.round(32 * ((sess.won ? 1 : 0) - expected));
  const leagueBefore = leagueFor(p.rankedPoints);
  p.rankedPoints = Math.max(0, p.rankedPoints + delta);
  if (sess.won) { p.wins += 1; p.seasonWins += 1; }
  else { p.losses += 1; p.seasonLosses += 1; }
  p.stones += sess.won ? 8 : 3;
  p.zeni += sess.won ? 1200 : 400;
  sess.state.log.push(sess.won
    ? `¡Victoria PvP! +${delta} puntos, +8 gemas y +1.200 zeni.`
    : `Derrota PvP. ${delta} puntos, +3 gemas y +400 zeni.`);
  const leagueAfter = leagueFor(p.rankedPoints);
  if (sess.won && leagueAfter !== leagueBefore) {
    p.stones += 30; p.zeni += 3000;
    sess.state.log.push(`¡Subes a rango ${leagueAfter}! Bonus: +30 gemas y +3.000 zeni.`);
    if (["Oro", "Platino", "Diamante", "Leyenda"].includes(leagueAfter) && p.dragonBalls < 7) {
      p.dragonBalls += 1;
      sess.state.log.push(`¡Bola de Dragón por hito de rango! Ahora tienes ${p.dragonBalls}/7.`);
    }
  } else if (Math.random() < (sess.won ? 0.10 : 0.03) && p.dragonBalls < 7) {
    p.dragonBalls += 1;
    sess.state.log.push(`¡Bola de Dragón! Ahora tienes ${p.dragonBalls}/7.`);
  }
  store(save);
  publishMyProfile(true); // puntos/historial nuevos a la clasificación
}

function clearPvpSession() {
  const sess = pvpSession;
  pvpSession = null;
  if (sess) sess.cleanup();
  const save = load();
  if (save.pvp) { save.pvp = null; store(save); }
}

// Anfitrión: resuelve cuando tiene las elecciones que tocan y difunde estado.
function hostResolve(sess: PvpSession) {
  const state = sess.state;
  if (!state || state.winner || sess.side !== "a") return;
  if (state.pendingSwitch) {
    const need = state.pendingSwitch === "a" ? sess.myChoice : sess.oppChoice;
    if (!need) return;
    resolveRound(state, need, need);
  } else {
    if (!sess.myChoice || !sess.oppChoice) return;
    resolveRound(state, sess.myChoice, sess.oppChoice);
  }
  sess.myChoice = null; sess.oppChoice = null;
  sess.send({ t: "state", state });
  if (state.winner) finishPvpSession(sess);
}

async function startPvpQueue(save: Save): Promise<PvpSession> {
  const myTeam = teamInputs(save);
  const myProfile = onlineProfileOf(save);
  if (!myProfile) throw new Error("Crea tu perfil online antes de jugar PvP.");
  const bus = ensureOnlineBus(save);
  if (!bus) throw new Error("Crea tu perfil online antes de jugar PvP.");
  const myName = myProfile.name;
  const myPoints = save.profile.rankedPoints;
  const myQueueTopic = `${ONLINE_NS}/queue/${myProfile.id}`;
  const myInboxTopic = `${ONLINE_NS}/inbox/${myProfile.id}`;
  bus.subscribe(myInboxTopic);
  publishMyProfile(true);

  let seq = 0;
  const sess: PvpSession = {
    cleanup: () => {},
    side: "a",
    battleId: Date.now() % 1_000_000_000,
    opponentName: "", opponentAvatar: "shion", opponentOnlineId: "",
    opponentPoints: myPoints,
    state: null, status: "queue", won: null,
    myChoice: null, oppChoice: null, rewarded: false,
    lastOppAt: Date.now(), acked: false,
    send: (msg) => {
      if (!sess.opponentOnlineId) return;
      bus.publish(`${ONLINE_NS}/inbox/${sess.opponentOnlineId}`, {
        ...msg, from: myProfile.id, battleId: sess.battleId,
        mid: `${myProfile.id}-${sess.battleId}-${++seq}-${Date.now()}`,
      });
    },
  };

  const publishQueue = () => {
    if (sess.status !== "queue") return;
    bus.publish(myQueueTopic, {
      profile: myProfile, name: myName, points: myPoints, team: myTeam,
      exp: Date.now() + 20_000,
      mid: `queue-${myProfile.id}-${Date.now()}`,
    }, true);
  };
  const clearQueue = () => bus.publish(myQueueTopic, null, true);

  const matchWith = (oppProfile: OnlineProfileMsg, oppTeam: FighterInput[], oppPoints: number) => {
    sess.opponentName = oppProfile.name;
    sess.opponentAvatar = oppProfile.avatarCardId;
    sess.opponentOnlineId = oppProfile.id;
    sess.opponentPoints = oppPoints;
    sess.side = myProfile.id < oppProfile.id ? "a" : "b";
    sess.status = "active";
    sess.lastOppAt = Date.now();
    clearQueue();
    if (sess.side === "a") {
      sess.state = createBattle(myTeam, oppTeam);
      sess.send({ t: "start", profile: myProfile, name: myName, points: myPoints, state: sess.state });
    }
    // Lado "b": el anfitrión manda el start a mi inbox; si no llega en
    // 15 s (rival ya emparejado con otro), vuelvo a la cola.
  };

  const handler: OnlineHandler = (topic, msg) => {
    if (pvpSession !== sess) return;
    if (topic.startsWith(`${ONLINE_NS}/queue/`) && sess.status === "queue") {
      const oppProfile = sanitizeOnlineProfile(msg.profile);
      const oppTeam = sanitizeTeam(msg.team);
      // Solo perfiles online creados y buscando partida ahora mismo
      // (cola retenida sin caducar). Sin perfil válido no hay combate:
      // cero bots y cero clientes viejos.
      if (!oppProfile || oppProfile.id === myProfile.id || oppTeam.length === 0) return;
      if (Number(msg.exp) < Date.now()) return;
      matchWith(oppProfile, oppTeam, Math.max(0, Math.round(Number(msg.points) || 1000)));
      return;
    }
    if (topic !== myInboxTopic) return;
    const from = typeof msg.from === "string" ? msg.from : "";
    if (!from || from === myProfile.id) return;
    if (sess.opponentOnlineId && from !== sess.opponentOnlineId) return;
    if (msg.t === "start" && sess.status !== "finished" && !sess.state) {
      const oppProfile = sanitizeOnlineProfile(msg.profile);
      if (!oppProfile || oppProfile.id !== from) return;
      const state = msg.state as BattleState;
      if (!state?.a?.fighters?.length || !state?.b?.fighters?.length) return;
      if (![...state.a.fighters, ...state.b.fighters].every((f) => inCatalog(f.cardId))) return;
      sess.opponentName = oppProfile.name;
      sess.opponentAvatar = oppProfile.avatarCardId;
      sess.opponentOnlineId = oppProfile.id;
      sess.opponentPoints = Math.max(0, Math.round(Number(msg.points) || sess.opponentPoints));
      sess.side = "b";
      sess.status = "active";
      sess.state = state;
      sess.battleId = Number(msg.battleId) || sess.battleId;
      sess.lastOppAt = Date.now();
      clearQueue();
      sess.send({ t: "ack" });
      return;
    }
    if (Number(msg.battleId) !== sess.battleId) return;
    sess.lastOppAt = Date.now();
    if (msg.t === "ack" && sess.side === "a") {
      sess.acked = true;
    } else if (msg.t === "move" && sess.side === "a" && sess.status === "active") {
      sess.acked = true;
      sess.oppChoice = msg.choice as Choice;
      hostResolve(sess);
    } else if (msg.t === "state" && sess.side === "b" && sess.status === "active") {
      const state = msg.state as BattleState;
      if (!state?.a?.fighters?.length) return;
      sess.state = state;
      sess.myChoice = null;
      if (state.winner) finishPvpSession(sess);
    } else if (msg.t === "resign" && sess.status === "active" && sess.state) {
      sess.state.winner = sess.side;
      sess.state.log.push(`${sess.opponentName} abandona el combate PvP.`);
      finishPvpSession(sess);
    }
    // "ping": solo refresca lastOppAt (rival sigue conectado).
  };
  bus.handlers.set(myInboxTopic, handler);

  const heartbeat = setInterval(() => {
    if (pvpSession !== sess) return;
    if (sess.status === "queue") { publishQueue(); return; }
    if (sess.status !== "active") return;
    sess.send({ t: "ping" });
    const silentMs = Date.now() - sess.lastOppAt;
    if (!sess.state && silentMs > 15_000) {
      // Emparejado como invitado pero el anfitrión no manda el start:
      // de vuelta a la cola a buscar otro perfil.
      sess.status = "queue";
      sess.opponentOnlineId = ""; sess.opponentName = "";
      sess.battleId = Date.now() % 1_000_000_000;
      sess.lastOppAt = Date.now();
      publishQueue();
    } else if (sess.state && sess.side === "a" && !sess.acked && silentMs > 15_000) {
      sess.status = "queue";
      sess.state = null;
      sess.opponentOnlineId = ""; sess.opponentName = "";
      sess.battleId = Date.now() % 1_000_000_000;
      sess.lastOppAt = Date.now();
      publishQueue();
    } else if (sess.state && silentMs > 60_000 && !sess.state.winner) {
      sess.state.winner = sess.side;
      sess.state.log.push(`${sess.opponentName} se ha desconectado. ¡Victoria PvP!`);
      finishPvpSession(sess);
    }
  }, 5_000);

  sess.cleanup = () => {
    clearInterval(heartbeat);
    bus.handlers.delete(myInboxTopic);
    clearQueue();
  };

  publishQueue();
  return sess;
}


interface StandingRow {
  id: string; name: string; heroName: string | null; avatarCardId: string;
  points: number; wins: number; losses: number; isYou: boolean;
  heroGender: "chico" | "chica";
}
/** Clasificación completa de una temporada: la actual sale de los
 *  perfiles retenidos en el servidor; una cerrada sale del historial
 *  de cierre que cada perfil publica (seasonHistory) o de su perfil
 *  retenido si aún no ha abierto el juego en el mes nuevo. */
function seasonStandings(save: Save, targetSeason: string): StandingRow[] {
  const p = save.profile;
  const bus = ensureOnlineBus(save);
  const rows = new Map<string, StandingRow>();
  if (bus) {
    for (const raw of bus.profiles.values()) {
      const prof = sanitizeOnlineProfile(raw);
      if (!prof) continue;
      if (Date.now() - (Number(raw.updatedAt) || 0) > 400 * 24 * 3600_000) continue;
      let entry: SeasonSnapshot | null = null;
      if (raw.season === targetSeason) {
        entry = {
          season: targetSeason,
          points: Math.max(0, Math.round(Number(raw.points) || 1000)),
          wins: Math.max(0, Math.round(Number(raw.wins) || 0)),
          losses: Math.max(0, Math.round(Number(raw.losses) || 0)),
        };
      } else {
        entry = sanitizeSeasonSnapshots(raw.seasonHistory)
          .find((x) => x.season === targetSeason) ?? null;
      }
      if (!entry) continue;
      // En una temporada cerrada solo clasifica quien jugó esa temporada.
      if (targetSeason !== p.season && entry.wins + entry.losses === 0) continue;
      rows.set(prof.id, {
        id: prof.id, name: prof.name,
        heroName: typeof raw.heroName === "string" ? raw.heroName : null,
        avatarCardId: prof.avatarCardId,
        points: entry.points, wins: entry.wins, losses: entry.losses,
        isYou: prof.id === p.onlineId,
        heroGender: raw.heroGender === "chica" ? "chica" : "chico",
      });
    }
  }
  if (p.onlineId && p.onlineName && p.onlineAvatar) {
    const mine: SeasonSnapshot | null = targetSeason === p.season
      ? { season: targetSeason, points: p.rankedPoints, wins: p.seasonWins, losses: p.seasonLosses }
      : p.pendingSeasonRewards.find((x) => x.season === targetSeason)
        ?? p.seasonHistory.find((x) => x.season === targetSeason) ?? null;
    if (mine && (targetSeason === p.season || mine.wins + mine.losses > 0)) {
      rows.set(p.onlineId, {
        id: p.onlineId, name: p.onlineName, heroName: p.heroName,
        avatarCardId: p.onlineAvatar, points: mine.points,
        wins: mine.wins, losses: mine.losses,
        isYou: true, heroGender: p.heroGender,
      });
    }
  }
  return [...rows.values()].sort((a, b) =>
    b.points - a.points || b.wins - a.wins || a.losses - b.losses
    || a.name.localeCompare(b.name));
}

function leaderboardRows(save: Save) {
  return seasonStandings(save, save.profile.season).slice(0, 50)
    .map(({ id: _id, ...row }) => row);
}

/** Recompensas de temporadas cerradas pendientes de cobrar, con el
 *  puesto final calculado contra la clasificación de ese mes. */
function pendingSeasonRewardRows(save: Save) {
  const connectedForMs = onlineBus?.firstConnectedAt
    ? Date.now() - onlineBus.firstConnectedAt : 0;
  return save.profile.pendingSeasonRewards.map((snapshot) => {
    const standings = seasonStandings(save, snapshot.season);
    const idx = standings.findIndex((r) => r.isYou);
    const rank = idx >= 0 ? idx + 1 : null;
    const reward = rank ? seasonRewardForRank(rank) : null;
    const ballsFit = reward
      ? Math.min(reward.dragonBalls, Math.max(0, 7 - save.profile.dragonBalls)) : 0;
    return {
      season: snapshot.season, points: snapshot.points,
      wins: snapshot.wins, losses: snapshot.losses,
      rank, total: standings.length,
      gems: reward ? reward.gems + (reward.dragonBalls - ballsFit) * 100 : 0,
      zeni: reward?.zeni ?? 0,
      dragonBalls: ballsFit,
      dragonBallsOverflow: reward ? reward.dragonBalls - ballsFit : 0,
      // Cobrar solo cuando el servidor online ya ha entregado los
      // perfiles retenidos (si no, el puesto saldría inflado).
      ready: !!onlineBus?.connected && connectedForMs >= 5_000 && rank !== null,
      standings: standings.slice(0, 50).map(({ id: _id, ...row }) => row),
    };
  });
}

function onlineSearchingCount(save: Save): number {
  if (!onlineBus) return 0;
  const now = Date.now();
  let n = 0;
  for (const [id, exp] of onlineBus.queueSeen) {
    if (id !== save.profile.onlineId && exp > now) n += 1;
  }
  return n;
}

export const api = {
  async getState(_args: Record<string, never>) {
    const save = load();
    const p = save.profile;
    if (save.pvp) { save.pvp = null; store(save); } // batallas PvP no se guardan
    const sess = pvpSession;
    const pvp = sess && sess.state && sess.status !== "queue"
      ? {
          battleId: sess.battleId, side: sess.side,
          opponentName: sess.opponentName, opponentAvatar: sess.opponentAvatar,
          stateJson: JSON.stringify(sess.state),
          waitingOpponent: sess.status === "active" && !!sess.myChoice
            && sess.state.pendingSwitch !== sess.side,
          status: sess.status === "finished" ? "finished" as const : "active" as const,
          won: sess.won, updatedAt: new Date(sess.lastOppAt).toISOString(),
        }
      : null;
    return {
      profile: publicProfile(p),
      owned: Object.values(save.owned).filter((o) => inCatalog(o.cardId))
        .map((o) => ({ ...o, equipped: [...o.equipped], forgotten: [...o.forgotten], pendingLearn: [...o.pendingLearn] })),
      team: save.team.filter(playableCard),
      // En cola o emparejado esperando el estado inicial del anfitrión:
      // la UI sigue en "buscando/conectando" y sondeando, no vuelve al
      // botón de buscar rival.
      inQueue: pvpSession?.status === "queue"
        || (pvpSession?.status === "active" && !pvpSession.state),
      pvp,
      leaderboard: leaderboardRows(save),
      seasonRewards: pendingSeasonRewardRows(save),
      mySeasonRank: (() => {
        const standings = seasonStandings(save, p.season);
        const idx = standings.findIndex((r) => r.isYou);
        return idx >= 0 ? { rank: idx + 1, total: standings.length } : null;
      })(),
      onlineConnected: !!onlineBus?.connected,
      onlineSearching: onlineSearchingCount(save),
    };
  },

  async createHero(args: { name?: string; gender?: "chico" | "chica" }) {
    const save = load();
    const gender = args.gender === "chica" ? "chica" as const : "chico" as const;
    const name = heroNameFor(gender);
    if (save.profile.achievements.includes("__starter_v1")) return { ok: true };
    if (save.profile.heroName && Object.keys(save.owned).length > 0) return { ok: true };
    const team = ["shion"];
    save.profile.heroName = name;
    save.profile.heroGender = gender;
    save.profile.stones = 150; save.profile.zeni = 20000;
    save.profile.achievements.push("__starter_v1");
    for (const cardId of team) grantCard(save, cardId, 5);
    save.team = [...team];
    store(save);
    return { ok: true };
  },

  async renameHero(_args: { name?: string }) {
    const save = load();
    // Ya no se elige nombre: siempre el canónico según chico/chica.
    save.profile.heroName = heroNameFor(save.profile.heroGender);
    store(save);
    return { ok: true };
  },

  async setTeam(args: { cardIds: string[] }) {
    const save = load();
    save.team = canonicalTeamForGender(args.cardIds, save.profile.heroGender)
      .filter((id) => save.owned[id] && playableCard(id)).slice(0, 6);
    store(save);
    return { ok: true };
  },

  async resolveLearn(args: { cardId: string; moveId: string; replaceMoveId: string | null }) {
    const save = load();
    const cardId = canonicalCardIdForGender(args.cardId, save.profile.heroGender);
    requireCatalog(cardId);
    const row = save.owned[cardId];
    if (!row) throw new Error("No tienes esa carta.");
    if (!row.pendingLearn.includes(args.moveId)) throw new Error("Ese ataque no está pendiente de aprender.");
    row.pendingLearn = row.pendingLearn.filter((id) => id !== args.moveId);
    if (args.replaceMoveId) {
      if (!row.equipped.includes(args.replaceMoveId)) throw new Error("El ataque a sustituir no está equipado.");
      row.equipped = row.equipped.map((id) => (id === args.replaceMoveId ? args.moveId : id));
      if (!row.forgotten.includes(args.replaceMoveId)) row.forgotten.push(args.replaceMoveId);
    } else if (row.equipped.length < 4) {
      row.equipped.push(args.moveId);
    } else if (!row.forgotten.includes(args.moveId)) {
      row.forgotten.push(args.moveId);
    }
    store(save);
    return { ok: true };
  },

  async remindMove(args: { cardId: string; moveId: string; replaceMoveId: string | null }) {
    const save = load();
    const cardId = canonicalCardIdForGender(args.cardId, save.profile.heroGender);
    requireCatalog(cardId);
    requirePlayable(cardId);
    if (save.profile.moveReminders < 1) throw new Error("No tienes objetos recordadores. Se consiguen rara vez en combates.");
    const row = save.owned[cardId];
    if (!row) throw new Error("No tienes esa carta.");
    if (!row.forgotten.includes(args.moveId)) throw new Error("Ese ataque no está olvidado.");
    if (row.equipped.length >= 4 && (!args.replaceMoveId || !row.equipped.includes(args.replaceMoveId))) {
      throw new Error("Elige qué ataque equipado sustituye.");
    }
    row.forgotten = row.forgotten.filter((id) => id !== args.moveId);
    if (row.equipped.length < 4) row.equipped.push(args.moveId);
    else {
      row.equipped = row.equipped.map((id) => (id === args.replaceMoveId ? args.moveId : id));
      row.forgotten.push(args.replaceMoveId!);
    }
    save.profile.moveReminders -= 1;
    store(save);
    return { ok: true };
  },

  async trainCard(args: { cardId: string; sessions: number }) {
    const save = load();
    const cardId = canonicalCardIdForGender(args.cardId, save.profile.heroGender);
    requireCatalog(cardId);
    requirePlayable(cardId);
    const sessions = Math.max(1, Math.min(20, Math.floor(args.sessions)));
    const cost = sessions * 600;
    const row = save.owned[cardId];
    if (!row) throw new Error("No tienes esa carta: solo puedes entrenar cartas de tu colección.");
    if (row.level >= 200) throw new Error("Esa carta ya está al nivel máximo (200): no se gasta zeni en entrenarla.");
    if (save.profile.zeni < cost) throw new Error("No tienes zeni suficiente. El zeni solo se gasta entrenando y se gana en cualquier combate.");
    save.profile.zeni -= cost;
    const r = applyXp(row, sessions * 650);
    store(save);
    return {
      ok: true,
      leveled: r.to > r.from ? [{ cardId, from: r.from, to: r.to }] : [],
      autoLearned: r.learnedNow.map((moveId) => ({ cardId, moveId })),
    };
  },

  async summon(args: { bannerId: string; count: 1 | 10 }) {
    const save = load();
    const p = save.profile;
    if (args.bannerId === "shenron") {
      if (p.dragonBalls < 7) {
        throw new Error(`Necesitas las 7 Bolas de Dragón para invocar a Shenron. Tienes ${p.dragonBalls}. Se consiguen rara vez en cualquier combate.`);
      }
      const pool = CARDS.filter((c) => c.obtain === "gacha" && !isArtPending(c.id)
        && isCardVisibleForGender(c.id, p.heroGender)
        && (p.storyChapter >= 150 || !SAGA3_CARD_IDS.has(c.id))
        && (p.storyChapter >= 210 || !SAGA4_CARD_IDS.has(c.id))
        && (p.storyChapter >= 248 || !SAGA5_CARD_IDS.has(c.id))
        && (c.rarity === "LR" || c.rarity === "DIVINA"));
      const divina = pool.filter((c) => c.rarity === "DIVINA");
      const lr = pool.filter((c) => c.rarity === "LR");
      const candidates = Math.random() < 0.35 && divina.length ? divina : lr;
      const cardId = candidates[Math.floor(Math.random() * candidates.length)]!.id;
      p.dragonBalls -= 7;
      const g = grantCard(save, cardId, 1);
      store(save);
      return {
        results: [{ cardId, isNew: g.isNew, dupes: g.dupes, rarityTier: g.rarityTier, rarityTierUp: g.rarityTierUp }],
        stonesLeft: p.stones, dragonBallsLeft: p.dragonBalls,
      };
    }
    const banner = BANNERS.find((b) => b.id === args.bannerId);
    if (!banner) throw new Error("Banner desconocido.");
    if (isBannerLocked(banner, p.storyChapter)) {
      throw new Error(bannerLockMessage(banner, p.storyChapter));
    }
    const cost = args.count === 10 ? banner.cost10 : banner.cost1;
    if (p.stones < cost) throw new Error("No tienes gemas suficientes. Las gemas se ganan en cualquier combate.");
    const pool = bannerPoolForGender(banner, p.heroGender, p.storyChapter);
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
    const cardIds: string[] = [];
    for (let i = 0; i < args.count; i++) cardIds.push(pick(rollRarity()));
    if (args.count === 10 && !cardIds.some((id) => RARITY_ORDER.indexOf(getCard(id).rarity) >= RARITY_ORDER.indexOf("SR"))) {
      cardIds[9] = pick("SR");
    }
    let pity = p.summonPity;
    for (let i = 0; i < cardIds.length; i++) {
      pity += 1;
      const tier = RARITY_ORDER.indexOf(getCard(cardIds[i]!).rarity);
      if (tier >= RARITY_ORDER.indexOf("SSR")) pity = 0;
      else if (pity >= 30) { cardIds[i] = pickPity(); pity = 0; }
    }
    p.stones -= cost;
    p.summonPity = pity;
    const results = cardIds.map((cardId) => {
      const g = grantCard(save, cardId, 1);
      return { cardId, isNew: g.isNew, dupes: g.dupes, rarityTier: g.rarityTier, rarityTierUp: g.rarityTierUp };
    });
    store(save);
    return { results, stonesLeft: p.stones, dragonBallsLeft: p.dragonBalls };
  },

  async completeStoryChapter(args: { chapterId: number }) {
    const save = load();
    const p = save.profile;
    if (!p.heroName) throw new Error("Primero crea tu protagonista.");
    const chapter = chapterById(args.chapterId);
    if (!chapter) throw new Error("Ese capítulo no existe.");
    if (!chapter.noBattle) {
      throw new Error("Ese capítulo tiene combate: léelo y gana el combate para completarlo.");
    }
    if (chapter.id <= p.storyChapter) {
      return {
        ok: true, firstClear: false, zeni: 0, stones: 0, grantedCards: [] as string[],
        storyChapter: p.storyChapter, bannerUnlocked: false,
      };
    }
    if (chapter.id > p.storyChapter + 1) {
      throw new Error(
        `Capítulo bloqueado: la historia se juega en orden. `
        + `Completa antes el capítulo ${p.storyChapter + 1}.`);
    }
    p.zeni += chapter.rewardZeni;
    p.stones += chapter.rewardStones;
    p.storyChapter = chapter.id;
    if (!p.achievements.includes(SAGA1_MARKER)) p.achievements.push(SAGA1_MARKER);
    for (const cardId of chapter.grantCards.map((id) => swapSpouseCardId(id, p.heroGender))) grantStoryCard(save, cardId, chapter);
    store(save);
    return {
      ok: true, firstClear: true, zeni: chapter.rewardZeni, stones: chapter.rewardStones,
      grantedCards: chapter.grantCards.map((id) => swapSpouseCardId(id, p.heroGender)), storyChapter: chapter.id,
      bannerUnlocked: chapter.id >= CHAPTERS.length,
    };
  },

  async startPveBattle(args: {
    mode: "story" | "training" | "tower"; chapterId?: number; difficulty?: Difficulty;
  }) {
    const save = load();
    if (!save.profile.heroName) throw new Error("Primero crea tu protagonista.");
    let playerTeam = teamInputs(save);
    let enemyTeam: FighterInput[] = [];
    let difficulty: Difficulty = "normal";
    let chapterId: number | null = null;
    if (args.mode === "story") {
      const chapter = args.chapterId !== undefined ? chapterById(args.chapterId) : undefined;
      if (!chapter) throw new Error("Ese capítulo no existe.");
      if (chapter.noBattle) throw new Error("Ese capítulo es solo de historia, sin combate.");
      if (chapter.id > save.profile.storyChapter + 1) {
        throw new Error(
          `Capítulo bloqueado: la historia se juega en orden. `
          + `Completa antes el capítulo ${save.profile.storyChapter + 1}.`);
      }
      playerTeam = spouseFighters(chapter.team, save.profile.heroGender).map((f) => storyFighterInput(save, f));
      enemyTeam = spouseFighters(chapter.enemies, save.profile.heroGender).map((f) => storyFighterInput(save, f));
      difficulty = "normal";
      chapterId = chapter.id;
    } else if (args.mode === "training") {
      difficulty = args.difficulty ?? "normal";
      // Dificultad pareja: nunca enemigos +5/+10 niveles (ver servidor).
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
      const floor = save.profile.towerFloor;
      difficulty = floor < 4 ? "normal" : floor < 10 ? "dificil" : "extremo";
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
    if (playerTeam.length === 0) throw new Error("Necesitas al menos una carta en tu equipo.");
    if (enemyTeam.length === 0) throw new Error("No se pudieron generar rivales para este combate.");
    // Eventos guionizados SOLO en batallas de historia con capítulo.
    const state = createBattle(playerTeam, enemyTeam, undefined,
      args.mode === "story" && chapterId !== null
        ? STORY_BATTLE_EVENTS[chapterId] : undefined,
      args.mode === "story" && chapterId !== null
        ? chapterById(chapterId)?.measurementTurns : undefined);
    const id = save.nextBattleId++;
    save.pve = {
      id, mode: args.mode, chapterId, difficulty, state,
      team: playerTeam.map((f) => f.cardId), status: "active", rewards: null,
    };
    store(save);
    return { battleId: id, stateJson: JSON.stringify(state) };
  },

  async pveMove(args: { battleId: number; choice: Choice }) {
    const save = load();
    const battle = save.pve;
    if (!battle || battle.id !== args.battleId) throw new Error("Ese combate no es tuyo.");
    if (battle.status !== "active") {
      return { stateJson: JSON.stringify(battle.state), rewards: battle.rewards };
    }
    const state = battle.state;
    if (state.pendingSwitch === "a") {
      resolveRound(state, args.choice, args.choice);
    } else {
      resolveRound(state, args.choice, aiChoice(state, "b", battle.difficulty));
    }
    let guard = 0;
    while (state.pendingSwitch === "b" && !state.winner && guard++ < 4) {
      const c = aiChoice(state, "b", battle.difficulty);
      resolveRound(state, c, c);
    }
    let rewards: PveRewards | null = null;
    if (state.winner) {
      rewards = planPveRewards(
        save, battle.mode, battle.chapterId ?? undefined,
        battle.difficulty, state.winner === "a", battle.team,
      );
      battle.status = "finished";
      battle.rewards = rewards;
    }
    store(save);
    return { stateJson: JSON.stringify(state), rewards };
  },

  async pveAbandon(args: { battleId: number }) {
    const save = load();
    if (save.pve && save.pve.id === args.battleId && save.pve.status === "active") {
      save.pve = null;
      store(save);
    }
    return { ok: true };
  },

  async createOnlineProfile(args: { name: string; avatarCardId: string }) {
    const save = load();
    if (!save.profile.heroName) throw new Error("Primero crea tu protagonista.");
    const name = String(args.name ?? "").trim().replace(/\s+/g, " ").slice(0, 18);
    if (name.length < 2) throw new Error("Elige un nombre online de al menos 2 letras.");
    if (!inCatalog(args.avatarCardId) || isArtPending(args.avatarCardId)) {
      throw new Error("Elige un avatar válido.");
    }
    if (!save.profile.onlineId) {
      save.profile.onlineId = globalThis.crypto?.randomUUID?.()
        ?? `online-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
    }
    save.profile.onlineName = name;
    save.profile.onlineAvatar = args.avatarCardId;
    store(save);
    ensureOnlineBus(save);
    publishMyProfile(true); // entra ya en la clasificación online
    return { ok: true, profile: onlineProfileOf(save) };
  },

  // PvP online real (backend MQTT): cola solo entre perfiles online creados.
  // Sin rival buscando partida no hay combate: nada de bots ni IA.
  async pvpJoin(_args: Record<string, never>) {
    const save = load();
    if (!save.profile.heroName) throw new Error("Primero crea tu protagonista.");
    if (!onlineProfileOf(save)) throw new Error("Crea tu perfil online antes de jugar PvP.");
    if (pvpSession?.status === "active") {
      return { matched: true, battleId: pvpSession.battleId };
    }
    if (pvpSession?.status === "queue") return { matched: false, battleId: 0 };
    clearPvpSession(); // limpia resultado anterior antes de buscar rival
    if (teamInputs(save).length === 0) throw new Error("Necesitas al menos una carta en tu equipo.");
    pvpSession = await startPvpQueue(save);
    return { matched: false, battleId: 0 };
  },

  // Salir de la cola o limpiar el resultado: la batalla no queda guardada.
  async pvpCancel(_args: Record<string, never>) {
    clearPvpSession();
    return { ok: true };
  },

  async pvpMove(args: { battleId: number; choice: Choice }) {
    const sess = pvpSession;
    if (!sess || sess.status !== "active" || !sess.state || sess.battleId !== args.battleId) {
      throw new Error("Combate PvP no activo. Busca rival otra vez.");
    }
    if (sess.state.pendingSwitch && sess.state.pendingSwitch !== sess.side) {
      throw new Error("Espera: tu rival está cambiando de luchador.");
    }
    sess.myChoice = args.choice;
    if (sess.side === "a") hostResolve(sess);
    else sess.send({ t: "move", choice: args.choice });
    return { resolved: true, finished: sess.status === "finished" };
  },

  async pvpResign(args: { battleId: number }) {
    const sess = pvpSession;
    if (!sess || sess.battleId !== args.battleId) { clearPvpSession(); return { ok: true }; }
    if (sess.status === "active" && sess.state) {
      sess.send({ t: "resign" });
      sess.state.winner = sess.side === "a" ? "b" : "a";
      sess.state.log.push("Abandonas el combate PvP.");
      finishPvpSession(sess); // resultado en pantalla hasta salir/limpiar
    } else {
      clearPvpSession();
    }
    return { ok: true };
  },

  // Abandonar desde la pantalla de batalla: avisa al rival, aplica el
  // resultado y limpia la sesión al instante para volver al menú PvP
  // sin que la batalla quede incrustada ni guardada en pantalla.
  async pvpAbandonAndClear(args: { battleId: number }) {
    const sess = pvpSession;
    if (sess && sess.battleId === args.battleId && sess.status === "active" && sess.state) {
      sess.send({ t: "resign" });
      sess.state.winner = sess.side === "a" ? "b" : "a";
      sess.state.log.push("Abandonas el combate PvP.");
      finishPvpSession(sess);
    }
    clearPvpSession();
    return { ok: true };
  },

  async pvpClaim(args: { battleId: number }) {
    const sess = pvpSession;
    if (!sess || sess.status !== "active" || !sess.state || sess.battleId !== args.battleId) {
      throw new Error("Combate PvP no activo.");
    }
    if (Date.now() - sess.lastOppAt < 60_000) {
      throw new Error("Tu rival sigue conectado: espera 60 s sin su movimiento para reclamar.");
    }
    sess.state.winner = sess.side;
    sess.state.log.push(`${sess.opponentName} no mueve. ¡Victoria PvP reclamada!`);
    finishPvpSession(sess);
    return { ok: true };
  },

  // Cobrar la recompensa de una temporada cerrada según el puesto
  // final: gemas + zeni + Bolas de Dragón (las que no quepan por el
  // tope de 7 se convierten en +100 gemas cada una). Una vez por mes.
  async claimSeasonReward(args: { season: string }) {
    const save = load();
    const p = save.profile;
    if (!onlineProfileOf(save)) throw new Error("Crea tu perfil online para cobrar la recompensa de temporada.");
    const row = pendingSeasonRewardRows(save).find((x) => x.season === args.season);
    if (!row) throw new Error("No tienes recompensa pendiente de esa temporada.");
    if (!row.ready || row.rank === null) {
      throw new Error("Espera a que cargue la clasificación final del servidor online y vuelve a intentarlo.");
    }
    p.stones += row.gems;
    p.zeni += row.zeni;
    p.dragonBalls = Math.min(7, p.dragonBalls + row.dragonBalls);
    p.pendingSeasonRewards = p.pendingSeasonRewards.filter((x) => x.season !== row.season);
    p.claimedSeasonRewards = [...p.claimedSeasonRewards, {
      season: row.season, points: row.points, wins: row.wins, losses: row.losses,
      rank: row.rank, total: row.total, gems: row.gems, zeni: row.zeni,
      dragonBalls: row.dragonBalls, claimedAt: new Date().toISOString(),
    }].slice(-12);
    store(save);
    publishMyProfile(true);
    return {
      season: row.season, rank: row.rank, total: row.total,
      gems: row.gems, zeni: row.zeni, dragonBalls: row.dragonBalls,
      dragonBallsOverflow: row.dragonBallsOverflow,
    };
  },

  async claimDaily(_args: Record<string, never>) {
    const save = load();
    const today = new Date().toISOString().slice(0, 10);
    if (save.profile.lastDaily === today) throw new Error("Ya has recogido la recompensa de hoy. Vuelve mañana.");
    save.profile.lastDaily = today;
    save.profile.stones += 25;
    save.profile.zeni += 6000;
    store(save);
    return { stones: 25, zeni: 6000 };
  },

  async claimAchievement(args: { achievementId: string }) {
    const save = load();
    const p = save.profile;
    const def = missionById(args.achievementId)
      ?? MISSIONS.find((m) => args.achievementId in m.legacy);
    if (!def) throw new Error("Misión desconocida.");
    const progress = missionProgressValue(def, missionProgressOf(save));
    const state = missionState(def, progress, p.achievements);
    if (!state.claimable) {
      throw new Error(
        `Aún no has completado el nivel ${state.level} de «${def.label}»: `
        + `llevas ${Math.min(progress, state.goal)}/${state.goal} ${def.unit}.`);
    }
    const claimId = missionClaimId(def.id, state.level);
    if (p.achievements.includes(claimId)) {
      throw new Error("Ese nivel de misión ya estaba reclamado.");
    }
    p.achievements.push(claimId);
    p.stones += state.stones;
    p.zeni += state.zeni;
    store(save);
    return { stones: state.stones, zeni: state.zeni, missionId: def.id, level: state.level };
  },

  async claimAllMissions(_args: Record<string, never>) {
    const save = load();
    const p = save.profile;
    const states = allMissionStates(missionProgressOf(save), p.achievements);
    const pending = states.flatMap((st) => st.pendingLevels.map((level) => ({
      missionId: st.def.id, level, ...missionReward(st.def, level),
    })));
    if (pending.length === 0) return { stones: 0, zeni: 0, count: 0, missions: [] };
    for (const entry of pending) {
      const claimId = missionClaimId(entry.missionId, entry.level);
      if (!p.achievements.includes(claimId)) p.achievements.push(claimId);
    }
    const stones = pending.reduce((sum, e) => sum + e.stones, 0);
    const zeni = pending.reduce((sum, e) => sum + e.zeni, 0);
    p.stones += stones;
    p.zeni += zeni;
    store(save);
    return { stones, zeni, count: pending.length, missions: pending };
  },

  async exportSave(_args: Record<string, never>) {
    return { ok: true, content: exportSaveFile(load()) };
  },

  async importSave(args: { content: string }) {
    let parsed: unknown;
    try {
      parsed = JSON.parse(args.content);
    } catch {
      throw new Error("Ese fichero no es un JSON válido. Elige el fichero de partida exportado por el juego.");
    }
    // Validar y sanear todo antes de sobrescribir: si falla, la partida
    // actual queda intacta.
    const save = sanitizeImportedSave(parsed);
    store(save);
    return { ok: true, heroName: save.profile.heroName, cards: Object.keys(save.owned).length };
  },

  async deleteSave(_args: Record<string, never>) {
    localStorage.removeItem(SAVE_KEY);
    return { ok: true };
  },

  async resetSave(args: { heroName: string }) {
    const save = freshSave();
    save.profile.heroName = args.heroName.trim();
    save.profile.zeni = 20000;
    save.profile.stones = 150;
    save.profile.moveReminders = 5;
    save.profile.achievements = ["__reset_v13", "__starter_v1"];
    grantCard(save, "shion", 5);
    save.team = ["shion"];
    store(save);
    return { ok: true, alreadyDone: false };
  },
};
