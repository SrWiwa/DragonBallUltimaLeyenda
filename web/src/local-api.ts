// API local de la web estática (GitHub Pages): misma superficie que las
// acciones del Space, pero resuelta en el navegador reutilizando el
// catálogo, la historia y el motor puros de server/src. La partida vive en
// localStorage de este navegador. El "PvP ranked" no puede ser real sin
// servidor: aquí es un torneo contra IA local, etiquetado como tal en la UI,
// con puntos/liga guardados en la misma partida. Nada finge ser online.
//
// Este fichero se copia a web/.build-src/api.ts al compilar (web/build.mjs),
// por eso importa de "./server/..." (copia de server/src/catalog|story|engine).
import {
  BANNERS, CARDS, CARD_MAP, RARITY_ORDER, RARITY_XP_PER_DUPE, defaultEquipped,
  getCard, isArtPending, learnedMoves, learnset, maxRarityTier, rarityTierForXp,
  seasonKey, xpForLevel, type Rarity,
} from "./server/catalog";
import { CHAPTERS } from "./server/story";
import {
  aiChoice, createBattle, resolveRound,
  type BattleState, type Choice, type Difficulty, type FighterInput,
} from "./server/engine";

export type ApiResponse<T, K extends keyof T> = Awaited<ReturnType<T[K]>>;
export type ApiRequest<T, K extends keyof T> = Parameters<T[K]>[0];

const SAVE_KEY = "db-ultima-leyenda-save-v1";

interface Owned {
  cardId: string; level: number; xp: number; dupes: number;
  rarityXp: number; rarityTier: number;
  equipped: string[]; forgotten: string[]; pendingLearn: string[];
}
interface Profile {
  heroName: string | null; heroGender: "chico" | "chica"; displayName: string | null;
  zeni: number; stones: number; dragonBalls: number; moveReminders: number;
  storyChapter: number; towerFloor: number; rankedPoints: number; season: string;
  wins: number; losses: number; summonPity: number; lastDaily: string;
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
  leveled: { cardId: string; from: number; to: number }[];
  autoLearned: { cardId: string; moveId: string }[];
}

const ACHIEVEMENTS = [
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

function freshSave(): Save {
  return {
    profile: {
      heroName: null, heroGender: "chico", displayName: null, zeni: 0, stones: 0, dragonBalls: 0,
      moveReminders: 0, storyChapter: 0, towerFloor: 1, rankedPoints: 1000,
      season: seasonKey(), wins: 0, losses: 0, summonPity: 0, lastDaily: "",
      achievements: [],
    },
    owned: {}, team: [], pve: null, pvp: null, nextBattleId: 1,
  };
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
    const season = seasonKey();
    if (save.profile.season !== season) {
      save.profile.rankedPoints = 1000 + Math.round((save.profile.rankedPoints - 1000) / 2);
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

function inCatalog(cardId: string) { return CARD_MAP.has(cardId); }
function playableCard(cardId: string) { return inCatalog(cardId) && !isArtPending(cardId); }
function requirePlayable(cardId: string) {
  if (isArtPending(cardId)) throw new Error("Esa carta tiene el arte pendiente de corrección y no es jugable todavía. No se te ha cobrado nada.");
}
function requireCatalog(cardId: string) {
  if (!inCatalog(cardId)) throw new Error("Esa carta está retirada momentáneamente hasta que tenga su diseño.");
}

function grantCard(save: Save, cardId: string, startLevel = 1) {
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
      displayName: card.name === "{hero}" ? (save.profile.heroName ?? "Protagonista") : card.name,
    };
  });
}

function shuffledReal(maxPower: number) {
  return CARDS.filter((c) => c.origin === "real" && c.power <= maxPower && playableCard(c.id))
    .sort(() => Math.random() - 0.5);
}

function planPveRewards(
  save: Save, mode: "story" | "training" | "tower",
  chapterId: number | undefined, difficulty: Difficulty,
  won: boolean, teamCardIds: string[],
): PveRewards {
  const p = save.profile;
  const team = teamCardIds.filter((id) => save.owned[id] && inCatalog(id));
  let zeni = 0; let stones = 0; let xp = 0; let reminderBonus = 0;
  let ballChance = won ? 0.08 : 0.03;
  const grantedCards: string[] = [];
  let dupeCard: string | null = null;
  const grant = (cardId: string, startLevel: number) => {
    if (isArtPending(cardId)) return { isNew: false };
    return grantCard(save, cardId, startLevel);
  };
  if (mode === "story") {
    const chapter = CHAPTERS.find((c) => c.id === chapterId);
    if (!chapter) throw new Error("Capítulo desconocido.");
    const rewardId = chapter.originalId ?? chapter.id;
    xp = won ? 260 + rewardId * 130 : 90 + rewardId * 30;
    ballChance = won ? 0.10 : 0.04;
    const firstClear = won && p.storyChapter === chapter.id - 1;
    if (firstClear) {
      p.storyChapter = chapter.id;
      zeni = chapter.rewardZeni * 3; stones = chapter.rewardStones * 4;
      reminderBonus += 1;
      for (const cardId of chapter.grantCards) {
        const g = grant(cardId, Math.max(5, rewardId * 4));
        if (g.isNew) grantedCards.push(cardId); else dupeCard = cardId;
      }
    } else if (won) {
      zeni = Math.round(chapter.rewardZeni * 0.8);
      stones = 15 + rewardId * 2;
      const missing = chapter.grantCards.filter((id) => !save.owned[id]);
      if (missing.length) {
        for (const cardId of missing) { grant(cardId, Math.max(5, rewardId * 4)); grantedCards.push(cardId); }
      } else if (chapter.grantCards.length) {
        dupeCard = chapter.grantCards[Math.floor(Math.random() * chapter.grantCards.length)] ?? null;
        if (dupeCard) grant(dupeCard, 1);
      }
    } else {
      zeni = 600 + rewardId * 150; stones = 8;
    }
  } else if (mode === "training") {
    const mult = { facil: 1, normal: 1.8, dificil: 3.2, extremo: 5.5 }[difficulty];
    xp = Math.round((won ? 300 : 110) * mult);
    zeni = won ? Math.round(900 * mult) : 250;
    stones = won ? { facil: 10, normal: 18, dificil: 30, extremo: 50 }[difficulty] : 4;
    ballChance = won ? { facil: 0.03, normal: 0.05, dificil: 0.08, extremo: 0.12 }[difficulty] : 0.02;
  } else {
    const floor = p.towerFloor;
    xp = won ? 240 + floor * 90 : 100 + floor * 25;
    zeni = won ? 700 + floor * 350 : 300;
    stones = won ? (floor % 5 === 0 ? 60 : 20) : 6;
    ballChance = won ? 0.09 : 0.03;
    if (won) p.towerFloor = floor + 1;
  }
  const dragonBall = Math.random() < ballChance;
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
  return { won, zeni, stones, xp, dragonBall, reminder, grantedCards, dupeCard, leveled, autoLearned };
}

function publicProfile(p: Profile) {
  return {
    heroName: p.heroName, heroGender: p.heroGender === "chica" ? "chica" as const : "chico" as const,
    displayName: p.displayName, zeni: p.zeni, stones: p.stones,
    dragonBalls: p.dragonBalls, moveReminders: p.moveReminders,
    storyChapter: p.storyChapter, towerFloor: p.towerFloor,
    rankedPoints: p.rankedPoints, season: p.season, wins: p.wins, losses: p.losses,
    summonPity: p.summonPity,
    dailyAvailable: p.lastDaily !== new Date().toISOString().slice(0, 10),
    achievements: [...p.achievements],
  };
}

function finishPvp(save: Save, pvp: PvpSave) {
  const won = pvp.state.winner === "a";
  pvp.status = "finished"; pvp.won = won;
  const p = save.profile;
  const expected = 1 / (1 + Math.pow(10, (pvp.opponentPoints - p.rankedPoints) / 400));
  const delta = Math.round(32 * ((won ? 1 : 0) - expected));
  p.rankedPoints = Math.max(0, p.rankedPoints + delta);
  if (won) p.wins += 1; else p.losses += 1;
  p.stones += won ? 25 : 10;
  p.zeni += won ? 2500 : 800;
  if (Math.random() < (won ? 0.10 : 0.03)) p.dragonBalls += 1;
}

export const api = {
  async getState(_args: Record<string, never>) {
    const save = load();
    const p = save.profile;
    const pvp = save.pvp && (save.pvp.status === "active"
      || Date.now() - new Date(save.pvp.updatedAt).getTime() < 1000 * 60 * 60 * 24)
      ? {
          battleId: save.pvp.id, side: "a" as const,
          opponentName: save.pvp.opponentName,
          stateJson: JSON.stringify(save.pvp.state),
          waitingOpponent: false, status: save.pvp.status,
          won: save.pvp.won, updatedAt: save.pvp.updatedAt,
        }
      : null;
    return {
      profile: publicProfile(p),
      owned: Object.values(save.owned).filter((o) => inCatalog(o.cardId))
        .map((o) => ({ ...o, equipped: [...o.equipped], forgotten: [...o.forgotten], pendingLearn: [...o.pendingLearn] })),
      team: save.team.filter(playableCard),
      inQueue: false,
      pvp,
      leaderboard: p.heroName
        ? [{ name: p.heroName, heroName: p.heroName, points: p.rankedPoints, wins: p.wins, losses: p.losses, isYou: true }]
        : [],
    };
  },

  async createHero(args: { name: string; gender?: "chico" | "chica" }) {
    const save = load();
    const name = args.name.trim();
    if (name.length < 2 || name.length > 18) throw new Error("Elige un nombre de 2 a 18 letras.");
    if (save.profile.achievements.includes("__starter_v1")) return { ok: true };
    if (save.profile.heroName && Object.keys(save.owned).length > 0) return { ok: true };
    const team = ["hero-base", "aka", "kaito"];
    save.profile.heroName = name;
    save.profile.heroGender = args.gender === "chica" ? "chica" : "chico";
    save.profile.zeni += 500000;
    save.profile.stones += 3000;
    save.profile.achievements.push("__starter_v1");
    for (const cardId of team) grantCard(save, cardId, 5);
    save.team = [...team];
    store(save);
    return { ok: true };
  },

  async renameHero(args: { name: string }) {
    const save = load();
    const name = args.name.trim();
    if (name.length < 2 || name.length > 18) throw new Error("Elige un nombre de 2 a 18 letras.");
    save.profile.heroName = name;
    store(save);
    return { ok: true };
  },

  async setTeam(args: { cardIds: string[] }) {
    const save = load();
    save.team = [...new Set(args.cardIds)]
      .filter((id) => save.owned[id] && playableCard(id)).slice(0, 6);
    store(save);
    return { ok: true };
  },

  async resolveLearn(args: { cardId: string; moveId: string; replaceMoveId: string | null }) {
    const save = load();
    requireCatalog(args.cardId);
    const row = save.owned[args.cardId];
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
    requireCatalog(args.cardId);
    requirePlayable(args.cardId);
    if (save.profile.moveReminders < 1) throw new Error("No tienes objetos recordadores. Se consiguen en la historia y rara vez en combates.");
    const row = save.owned[args.cardId];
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
    requireCatalog(args.cardId);
    requirePlayable(args.cardId);
    const sessions = Math.max(1, Math.min(20, Math.floor(args.sessions)));
    const cost = sessions * 800;
    const row = save.owned[args.cardId];
    if (!row) throw new Error("No tienes esa carta: solo puedes entrenar cartas de tu colección.");
    if (row.level >= 200) throw new Error("Esa carta ya está al nivel máximo (200): no se gasta zeni en entrenarla.");
    if (save.profile.zeni < cost) throw new Error("No tienes zeni suficiente. El zeni solo se gasta entrenando y se gana en cualquier combate.");
    save.profile.zeni -= cost;
    const r = applyXp(row, sessions * 420);
    store(save);
    return {
      ok: true,
      leveled: r.to > r.from ? [{ cardId: args.cardId, from: r.from, to: r.to }] : [],
      autoLearned: r.learnedNow.map((moveId) => ({ cardId: args.cardId, moveId })),
    };
  },

  async summon(args: { bannerId: string; count: 1 | 10 }) {
    const save = load();
    const p = save.profile;
    if (args.bannerId === "shenron") {
      if (p.dragonBalls < 7) {
        throw new Error(`Necesitas las 7 Bolas de Dragón para invocar a Shenron. Tienes ${p.dragonBalls}. Se consiguen rara vez en cualquier combate.`);
      }
      const pool = CARDS.filter((c) => c.origin === "real" && c.obtain === "gacha" && !isArtPending(c.id)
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
    const cost = args.count === 10 ? banner.cost10 : banner.cost1;
    if (p.stones < cost) throw new Error("No tienes gemas suficientes. Las gemas se ganan en cualquier combate.");
    const pool = CARDS.filter(banner.pool);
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
    let pity = p.summonPity;
    for (let i = 0; i < cardIds.length; i++) {
      pity += 1;
      const tier = RARITY_ORDER.indexOf(getCard(cardIds[i]!).rarity);
      if (tier >= RARITY_ORDER.indexOf("SSR")) pity = 0;
      else if (pity >= 30) { cardIds[i] = pick(Math.random() < 0.25 ? "UR" : "SSR"); pity = 0; }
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
    if (!save.profile.heroName) throw new Error("Primero crea tu protagonista.");
    const chapter = CHAPTERS.find((c) => c.id === args.chapterId);
    if (!chapter || !chapter.noBattle) throw new Error("Ese capítulo no es un capítulo de diálogo.");
    if (save.profile.storyChapter >= chapter.id) {
      return { ok: true, firstClear: false, zeni: 0, stones: 0 };
    }
    if (save.profile.storyChapter !== chapter.id - 1) {
      throw new Error("Ese capítulo aún no está desbloqueado: supera antes el anterior.");
    }
    save.profile.storyChapter = chapter.id;
    save.profile.zeni += chapter.rewardZeni;
    save.profile.stones += chapter.rewardStones;
    store(save);
    return { ok: true, firstClear: true, zeni: chapter.rewardZeni, stones: chapter.rewardStones };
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
      const chapter = CHAPTERS.find((c) => c.id === args.chapterId);
      if (!chapter) throw new Error("Capítulo desconocido.");
      if (chapter.noBattle) {
        throw new Error("Ese capítulo es de solo historia y diálogos: no tiene combate.");
      }
      if (chapter.id > save.profile.storyChapter + 1) {
        throw new Error("Ese capítulo aún no está desbloqueado: supera antes el anterior.");
      }
      chapterId = chapter.id;
      difficulty = (chapter.originalId ?? chapter.id) < 6 ? "normal" : (chapter.originalId ?? chapter.id) < 21 ? "dificil" : "extremo";
      // Equipo fijo pertinente del capítulo, nunca el mazo del jugador,
      // con techo de transformación de saga/capítulo.
      const storyFighter = (f: (typeof chapter.team)[number]): FighterInput => {
        const card = getCard(f.cardId);
        return {
          cardId: f.cardId, level: f.level, boss: f.boss, transformCap: f.transformCap,
          anonymous: !!f.displayLabel,
          displayName: f.displayLabel ?? (card.name === "{hero}" ? (save.profile.heroName ?? "Protagonista") : card.name),
        };
      };
      playerTeam = chapter.team.map(storyFighter);
      enemyTeam = chapter.enemies.filter((e) => playableCard(e.cardId)).map(storyFighter);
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
      const floor = save.profile.towerFloor;
      difficulty = floor < 4 ? "normal" : floor < 10 ? "dificil" : "extremo";
      const level = 6 + floor * 4;
      const count = Math.min(6, 2 + Math.floor(floor / 2));
      enemyTeam = shuffledReal(Math.min(262, 120 + floor * 14)).slice(0, count).map((c, i) => ({
        cardId: c.id,
        level: Math.min(200, level + i * 2),
        boss: floor >= 5 && i === count - 1,
      }));
    }
    if (playerTeam.length === 0) throw new Error("Necesitas al menos una carta en tu equipo.");
    if (enemyTeam.length === 0) throw new Error("No se pudieron generar rivales para este combate.");
    const state = createBattle(playerTeam, enemyTeam);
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

  // Torneo contra IA local (sin servidor no hay PvP real): rival generado
  // según tu nivel, puntos/liga en tu partida de este navegador.
  async pvpJoin(_args: Record<string, never>) {
    const save = load();
    if (!save.profile.heroName) throw new Error("Primero crea tu protagonista.");
    if (save.pvp && save.pvp.status === "active") {
      return { matched: true, battleId: save.pvp.id };
    }
    const playerTeam = teamInputs(save);
    if (playerTeam.length === 0) throw new Error("Necesitas al menos una carta en tu equipo.");
    const avg = Math.round(playerTeam.reduce((s, f) => s + f.level, 0) / playerTeam.length);
    const count = Math.min(6, Math.max(3, playerTeam.length));
    const enemyTeam: FighterInput[] = shuffledReal(999).slice(0, count).map((c, i) => ({
      cardId: c.id,
      level: Math.max(1, Math.min(200, avg + i - 1)),
      boss: i === count - 1,
    }));
    const state = createBattle(playerTeam, enemyTeam);
    const id = save.nextBattleId++;
    save.pvp = {
      id, opponentName: "Rival IA · Torneo local",
      opponentPoints: Math.max(0, save.profile.rankedPoints + Math.round((Math.random() - 0.5) * 200)),
      state, status: "active", won: null, updatedAt: new Date().toISOString(),
    };
    store(save);
    return { matched: true, battleId: id };
  },

  async pvpCancel(_args: Record<string, never>) {
    return { ok: true };
  },

  async pvpMove(args: { battleId: number; choice: Choice }) {
    const save = load();
    const pvp = save.pvp;
    if (!pvp || pvp.id !== args.battleId || pvp.status !== "active") {
      throw new Error("Combate no activo.");
    }
    const state = pvp.state;
    if (state.pendingSwitch === "a") {
      resolveRound(state, args.choice, args.choice);
    } else if (!state.pendingSwitch) {
      resolveRound(state, args.choice, aiChoice(state, "b", "dificil"));
    }
    let guard = 0;
    while (state.pendingSwitch === "b" && !state.winner && guard++ < 4) {
      const c = aiChoice(state, "b", "dificil");
      resolveRound(state, c, c);
    }
    pvp.updatedAt = new Date().toISOString();
    let finished = false;
    if (state.winner) { finishPvp(save, pvp); finished = true; }
    store(save);
    return { resolved: true, finished };
  },

  async pvpResign(args: { battleId: number }) {
    const save = load();
    const pvp = save.pvp;
    if (!pvp || pvp.id !== args.battleId || pvp.status !== "active") return { ok: true };
    pvp.state.winner = "b";
    pvp.state.log.push("Abandonas el combate del torneo local.");
    pvp.updatedAt = new Date().toISOString();
    finishPvp(save, pvp);
    store(save);
    return { ok: true };
  },

  async pvpClaim(_args: { battleId: number }) {
    throw new Error("En la web local el rival es IA: no hay inactividad que reclamar. Juega tu turno o abandona el combate.");
  },

  async claimDaily(_args: Record<string, never>) {
    const save = load();
    const today = new Date().toISOString().slice(0, 10);
    if (save.profile.lastDaily === today) throw new Error("Ya has recogido la recompensa de hoy. Vuelve mañana.");
    save.profile.lastDaily = today;
    save.profile.stones += 60;
    save.profile.zeni += 20000;
    store(save);
    return { stones: 60, zeni: 20000 };
  },

  async claimAchievement(args: { achievementId: string }) {
    const save = load();
    const p = save.profile;
    if (p.achievements.includes(args.achievementId)) throw new Error("Logro ya reclamado.");
    const def = ACHIEVEMENTS.find((a) => a.id === args.achievementId);
    if (!def) throw new Error("Logro desconocido.");
    const progress = def.metric === "story" ? p.storyChapter
      : def.metric === "tower" ? p.towerFloor
      : def.metric === "wins" ? p.wins
      : Object.keys(save.owned).filter(inCatalog).length;
    if (progress < def.goal) throw new Error("Aún no has conseguido este logro.");
    p.achievements.push(def.id);
    p.stones += def.stones;
    store(save);
    return { stones: def.stones };
  },

  async resetSave(args: { heroName: string }) {
    const save = freshSave();
    save.profile.heroName = args.heroName.trim();
    save.profile.zeni = 500000;
    save.profile.stones = 3000;
    save.profile.moveReminders = 5;
    save.profile.achievements = ["__reset_v13", "__starter_v1"];
    for (const cardId of ["hero-base", "aka", "kaito"]) grantCard(save, cardId, 5);
    save.team = ["hero-base", "aka", "kaito"];
    store(save);
    return { ok: true, alreadyDone: false };
  },
};
