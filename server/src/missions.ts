// Misiones infinitas escalonadas: cada misión tiene niveles sin fin.
// Al reclamar un nivel aparece el siguiente, con el progreso ya contado
// (el progreso es el contador real del jugador: pisos, cartas, victorias,
// capítulos, nivel máximo). Objetivos y recompensas crecen por fórmula
// tras la serie inicial, que conserva los objetivos y gemas de los logros
// antiguos para migrar partidas sin perder ni duplicar recompensas:
// torre-5/torre-15, coleccion-25/60/120 y online-5/20 son los primeros
// niveles de su misión y, si ya estaban reclamados, cuentan como tales.
//
// El estado reclamado vive en la lista `achievements` del perfil con ids
// `mision:<id>:<nivel>` (los logros antiguos se leen como su nivel).
export type MissionMetric = "tower" | "cards" | "wins" | "story" | "maxLevel";

export interface MissionDef {
  id: string;
  label: string;
  metric: MissionMetric;
  unit: string;
  /** Objetivos de los primeros niveles (los antiguos, tal cual). */
  goals: number[];
  /** Multiplicador del objetivo tras la serie inicial. */
  goalGrowth: number;
  /** Gemas de los primeros niveles (las antiguas, tal cual). */
  stones: number[];
  /** Multiplicador de gemas tras la serie inicial. */
  stonesGrowth: number;
  /** Zeni por nivel = gemas * zeniPerStone. */
  zeniPerStone: number;
  /** Logros antiguos que equivalen a niveles de esta misión. */
  legacy: Record<string, number>;
}

export const MISSIONS: MissionDef[] = [
  {
    id: "torre", label: "Supera pisos de la torre", metric: "tower", unit: "pisos superados",
    goals: [5, 15, 25, 50, 100], goalGrowth: 2,
    stones: [150, 300, 450, 700, 1100], stonesGrowth: 1.6, zeniPerStone: 120,
    legacy: { "torre-5": 1, "torre-15": 2 },
  },
  {
    id: "coleccion", label: "Reúne cartas en tu colección", metric: "cards", unit: "cartas",
    goals: [25, 60, 120, 180], goalGrowth: 1.8,
    stones: [150, 350, 700, 1100], stonesGrowth: 1.6, zeniPerStone: 120,
    legacy: { "coleccion-25": 1, "coleccion-60": 2, "coleccion-120": 3 },
  },
  {
    id: "online", label: "Gana combates online / torneo", metric: "wins", unit: "victorias",
    goals: [5, 20, 50, 100, 200], goalGrowth: 2,
    stones: [200, 500, 800, 1300, 2100], stonesGrowth: 1.6, zeniPerStone: 120,
    legacy: { "online-5": 1, "online-20": 2 },
  },
  {
    id: "historia", label: "Completa capítulos de la historia", metric: "story", unit: "capítulos",
    goals: [1, 6, 12, 24, 36, 48, 60], goalGrowth: 1.5,
    stones: [100, 200, 350, 500, 700, 950, 1500], stonesGrowth: 1.6, zeniPerStone: 120,
    legacy: {},
  },
  {
    id: "nivel", label: "Sube una carta de nivel", metric: "maxLevel", unit: "nivel máximo",
    goals: [10, 25, 50, 100, 150, 200], goalGrowth: 1.5,
    stones: [100, 200, 400, 800, 1300, 2100], stonesGrowth: 1.6, zeniPerStone: 120,
    legacy: {},
  },
];

export function missionById(id: string): MissionDef | undefined {
  return MISSIONS.find((m) => m.id === id);
}

/** Objetivo del nivel (1-indexado), sin fin: tras la serie inicial crece
 *  multiplicando, redondeado a un número bonito. */
export function missionGoal(def: MissionDef, level: number): number {
  const lvl = Math.max(1, Math.floor(level));
  if (lvl <= def.goals.length) return def.goals[lvl - 1]!;
  const raw = def.goals[def.goals.length - 1]! * Math.pow(def.goalGrowth, lvl - def.goals.length);
  const step = raw >= 1000 ? 100 : raw >= 200 ? 25 : 5;
  return Math.ceil(raw / step) * step;
}

export function missionReward(def: MissionDef, level: number): { stones: number; zeni: number } {
  const lvl = Math.max(1, Math.floor(level));
  let stones: number;
  if (lvl <= def.stones.length) stones = def.stones[lvl - 1]!;
  else {
    const raw = def.stones[def.stones.length - 1]! * Math.pow(def.stonesGrowth, lvl - def.stones.length);
    stones = Math.round(raw / 10) * 10;
  }
  return { stones, zeni: stones * def.zeniPerStone };
}

export function missionClaimId(missionId: string, level: number): string {
  return `mision:${missionId}:${level}`;
}

/** Niveles ya reclamados de una misión, incluidos los logros antiguos. */
export function claimedMissionLevels(def: MissionDef, achievements: string[]): Set<number> {
  const levels = new Set<number>();
  for (const a of achievements) {
    const legacy = def.legacy[a];
    if (legacy) levels.add(legacy);
    const m = a.match(/^mision:([^:]+):(\d+)$/);
    if (m && m[1] === def.id) levels.add(Number(m[2]));
  }
  return levels;
}

export interface MissionState {
  def: MissionDef;
  /** Siguiente nivel por reclamar (el menor no reclamado). */
  level: number;
  goal: number;
  progress: number;
  stones: number;
  zeni: number;
  claimable: boolean;
  /** Niveles reclamables en cadena ahora mismo (para el reclamo total). */
  pendingLevels: number[];
  pendingStones: number;
  pendingZeni: number;
}

export function missionState(
  def: MissionDef, progress: number, achievements: string[],
): MissionState {
  const claimed = claimedMissionLevels(def, achievements);
  let level = 1;
  while (claimed.has(level)) level += 1;
  const pendingLevels: number[] = [];
  let pendingStones = 0; let pendingZeni = 0;
  for (let lvl = level; progress >= missionGoal(def, lvl); lvl += 1) {
    if (claimed.has(lvl)) continue;
    pendingLevels.push(lvl);
    const r = missionReward(def, lvl);
    pendingStones += r.stones; pendingZeni += r.zeni;
    if (pendingLevels.length > 500) break; // cordura, nunca en la práctica
  }
  const reward = missionReward(def, level);
  return {
    def, level, goal: missionGoal(def, level), progress,
    stones: reward.stones, zeni: reward.zeni,
    claimable: progress >= missionGoal(def, level),
    pendingLevels, pendingStones, pendingZeni,
  };
}

export interface MissionProgress {
  towerFloor: number; cards: number; wins: number; storyChapter: number; maxLevel: number;
}

export function missionProgressValue(def: MissionDef, p: MissionProgress): number {
  switch (def.metric) {
    case "tower": return Math.max(0, p.towerFloor - 1);
    case "cards": return p.cards;
    case "wins": return p.wins;
    case "story": return p.storyChapter;
    case "maxLevel": return p.maxLevel;
  }
}

export function allMissionStates(p: MissionProgress, achievements: string[]): MissionState[] {
  return MISSIONS.map((def) => missionState(def, missionProgressValue(def, p), achievements));
}
