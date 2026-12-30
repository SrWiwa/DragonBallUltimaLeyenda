// Motor de combate por turnos: 1vs1 con equipo de 6, cambios, solo Ki
// (sin PP), 4 ataques equipados + ultimate repetible con Ki ≥80%.
//
// Regla de Pkm: en combate NO hay transformarse ni fusionarse por decisión
// del jugador ni de la IA: cada carta lucha en su forma y las formas y
// fusiones (Vegetto, Gogeta, Shallet, Darkarak, Androide Perfecto, Kefla…)
// son cartas aparte que se consiguen y se ponen en el equipo. La única
// excepción es la batalla de HISTORIA cuando el guion lo permite: eventos
// narrativos definidos en datos (StoryBattleEvent) que transforman o
// fusionan a un personaje al llegar su turno o umbral de Vida, con
// animación estilo viñeta. Fuera de historia esos eventos no existen y
// cualquier elección forjada de transformarse/fusionarse se descarta.
//
// Profundidad táctica (v15):
// - Ventaja de tipo fuerte y visible (×1,65 / ×0,6) con daño estimado.
// - Ki con decisiones: cargar da mucho Ki pero deja EXPUESTO (recibes ×1,35
//   y más críticos); gastar un ataque caro o el ultimate también expone.
// - Defender: guardia que reduce el daño, esquiva físicos, bloquea estados
//   y bajadas, recupera algo de Ki y puede CONTRAATACAR.
// - Esquiva por Velocidad, estados (quemadura y parálisis), combos que
//   suben el daño y la probabilidad de crítico, críticos que se explican.
// - Jefes con fases: a 2/3 y 1/3 de Vida se limpian estados y suben stats
//   con moderación; en jefes tempranos la fase no regala ultimate de un
//   golpe (diagnóstico capítulo 3: niveles parejos también en sensación).
// - IA que lee el combate: remata, castiga al expuesto, no spamea físicos
//   contra la guardia, cambia por tipo, se cura, defiende el ultimate rival.
import {
  getCard, statsAt, learnedMoves, defaultEquipped, ultimateMove, typeMultiplier,
  type CardDef, type MoveDef,
} from "./catalog";

export interface FighterInput {
  cardId: string; level: number; rarityTier?: number; equipped?: string[];
  displayName?: string; boss?: boolean;
  /** Rival anónimo: se muestra displayName, no el catálogo. */
  anonymous?: boolean;
}

/** Evento guionizado de batalla de historia: transformación o fusión
 *  narrativa cuando el guion lo permite. Solo lo inyecta el modo historia
 *  desde los datos del capítulo; entrenamiento, torre y PvP nunca lo
 *  reciben, así que allí transformarse/fusionarse es imposible. */
export interface StoryBattleEvent {
  id: string;
  side: "a" | "b";
  /** Carta que se transforma (o base de la fusión) en ese equipo. */
  cardId: string;
  /** Si fusiona, la otra carta del equipo que deja de luchar por separado. */
  partnerCardId?: string;
  /** Carta destino: la forma o fusión, que es una carta del catálogo. */
  toCardId: string;
  /** Disparador: turno concreto o Vida del personaje por debajo de ratio. */
  trigger: { type: "turn"; turn: number } | { type: "hpBelow"; ratio: number };
  /** Rótulo estilo viñeta (¡SUPER SAIYAN!, ¡FUSIÓN!…). */
  label: string;
  /** Línea de registro narrativa al dispararse. */
  text: string;
  /** El destino entra como jefe (fases) tras el evento. */
  boss?: boolean;
}
export type StatusKind = "quemadura" | "paralisis";
export interface Fighter {
  cardId: string; level: number; rarityTier: number; displayName: string;
  hp: number; maxHp: number; ki: number; maxKi: number;
  equipped: string[];
  /** Legado de estados antiguos; el ultimate es repetible y ya no limita. */
  ultimateUsed: boolean;
  atkStage: number; defStage: number; spdStage: number;
  stunned: boolean; fainted: boolean;
  // v15
  status: StatusKind | null; statusTurns: number;
  combo: number; guard: boolean; exposedTurns: number;
  /** Turnos hasta poder soltar el primer ultimate: nada de apertura. */
  ultimateDelay?: number;
  boss: boolean; phase: number;
  anonymous?: boolean;
}
export interface TeamState {
  fighters: Fighter[]; active: number; ultimateUsed?: boolean;
}
export type BattleEventKind =
  | "fisico" | "ki" | "apoyo" | "ultimate" | "charge" | "switch" | "storyEvent"
  | "heal" | "buff" | "debuff" | "faint" | "miss" | "stun"
  | "guard" | "dodge" | "counter" | "status" | "phase";
export interface BattleEvent {
  side: "a" | "b"; kind: BattleEventKind; moveName?: string;
  dmg?: number; heal?: number; crit?: boolean;
  /** Etiqueta corta para el banner dramático (¡Expuesto!, ¡Fase 2!…). */
  note?: string;
  /** Multiplicador de tipo del golpe, para mostrar «¡Muy eficaz!». */
  mult?: number;
  /** Vida de los activos justo DESPUÉS de este evento. La interfaz anima
   *  los eventos uno a uno sobre el estado final del turno: sin esta foto,
   *  la barra ya mostraba el daño rival mientras aún se veía cargar Ki,
   *  defender o lanzar el ultimate, y parecía que esas acciones costaban
   *  Vida. No cuestan: solo daña el rival/estado. */
  vitals?: Record<"a" | "b", { hp: number; maxHp: number; ki?: number; maxKi?: number }>;
  /** Líneas de registro visibles hasta este evento (inclusive). */
  logUpTo?: number;
  /** Evento de historia: carta antes/después para animar el cambio de arte. */
  fromCardId?: string; toCardId?: string;
}
export interface BattleState {
  a: TeamState; b: TeamState; turn: number; log: string[];
  winner: "a" | "b" | null; pendingSwitch: "a" | "b" | null; rng: number;
  events?: BattleEvent[];
  /** Eventos guionizados pendientes (solo batallas de historia). */
  storyEvents?: StoryBattleEvent[];
  /** Medición guionizada de historia (Kael): nadie cae y al cumplir los
   *  turnos Kael para antes de hacer daño; winner "a" = capítulo superado. */
  scriptedMeasurement?: { turns: number; floored?: string[] };
  /** Última elección de cada lado: la IA la lee para adaptarse. */
  memory?: { a?: string; b?: string };
}
export type Choice =
  | { kind: "attack"; moveId: string }
  | { kind: "ultimate" }
  | { kind: "switch"; index: number }
  | { kind: "charge" }
  | { kind: "guard" };

/** Elecciones de partidas antiguas o forjadas (transformarse/fusionarse ya
 *  no existen como acción): se descartan con gracia como Defender, sin
 *  romper el combate guardado ni la importación. */
export function sanitizeChoice(c: unknown): Choice {
  const kind = (c as { kind?: unknown } | null)?.kind;
  if (kind === "attack" && typeof (c as { moveId?: unknown }).moveId === "string")
    return { kind: "attack", moveId: (c as { moveId: string }).moveId };
  if (kind === "ultimate") return { kind: "ultimate" };
  if (kind === "switch" && Number.isInteger((c as { index?: unknown }).index))
    return { kind: "switch", index: (c as { index: number }).index };
  if (kind === "charge") return { kind: "charge" };
  return { kind: "guard" };
}

function makeFighter(input: FighterInput): Fighter {
  const card = getCard(input.cardId);
  const stats = statsAt(card, input.level, input.rarityTier ?? 0);
  const learned = learnedMoves(card, input.level);
  let equipped = (input.equipped ?? []).filter((id) => learned.some((m) => m.id === id));
  if (equipped.length === 0) equipped = defaultEquipped(card, input.level);
  return {
    cardId: card.id, level: input.level, rarityTier: input.rarityTier ?? 0,
    displayName: input.displayName ?? card.name,
    hp: stats.hp, maxHp: stats.hp, ki: Math.round(stats.kiMax * 0.35), maxKi: stats.kiMax,
    equipped: equipped.slice(0, 4), ultimateUsed: false,
    atkStage: 0, defStage: 0, spdStage: 0, stunned: false, fainted: false,
    status: null, statusTurns: 0, combo: 0, guard: false, exposedTurns: 0, ultimateDelay: 2,
    boss: !!input.boss, phase: 1, anonymous: !!input.anonymous,
  };
}

/** Estados guardados antes de v15 no traen los campos nuevos: se completan. */
export function normalizeState(s: BattleState): BattleState {
  for (const team of [s.a, s.b]) {
    // Legado de cuando transformarse/fusionarse era acción de combate: se
    // limpian los campos viejos. Si un luchador guardado ya estaba en otra
    // forma, simplemente sigue luchando como esa carta (cada forma es una
    // carta aparte) y sus ataques se validan contra esa carta.
    delete (team as Record<string, unknown>).transformUsed;
    for (const f of team.fighters) {
      delete (f as Record<string, unknown>).transformed;
      delete (f as Record<string, unknown>).transformCap;
      const learned = learnedMoves(fighterCard(f), f.level);
      f.equipped = (f.equipped ?? []).filter((id) => learned.some((m) => m.id === id));
      if (f.equipped.length === 0) f.equipped = defaultEquipped(fighterCard(f), f.level);
      // El ultimate vuelve a ser repetible al llegar el Ki al 80%: un estado
      // guardado con ultimateUsed=true no debe seguir bloqueándolo.
      f.ultimateUsed = false;
      f.status ??= null; f.statusTurns ??= 0; f.combo ??= 0; f.ultimateDelay ??= 0;
      f.guard ??= false; f.exposedTurns ??= 0; f.boss ??= false; f.phase ??= 1;
    }
  }
  s.memory ??= {};
  // Eventos y memoria de acciones que ya no existen (transform/fusion).
  if (s.events) s.events = s.events.filter((e) =>
    (e.kind as string) !== "transform" && (e.kind as string) !== "fusion");
  for (const side of ["a", "b"] as const) {
    if (s.memory[side] === "transform" || s.memory[side] === "fusion")
      delete s.memory[side];
  }
  return s;
}

export function createBattle(
  teamA: FighterInput[], teamB: FighterInput[], seed = Date.now() % 2147483647,
  storyEvents?: StoryBattleEvent[], measurementTurns?: number,
): BattleState {
  const b = { fighters: teamB.slice(0, 6).map(makeFighter), active: 0 };
  const boss = b.fighters.find((f) => f.boss);
  return {
    a: { fighters: teamA.slice(0, 6).map(makeFighter), active: 0 },
    b, turn: 1,
    log: boss
      ? ["¡Comienza el combate!"]
      : ["¡Comienza el combate!"],
    winner: null, pendingSwitch: null, events: [], memory: {},
    // Solo la historia inyecta eventos guionizados; sin ellos, nadie se
    // transforma ni se fusiona en combate.
    storyEvents: storyEvents?.length ? [...storyEvents] : undefined,
    scriptedMeasurement: measurementTurns ? { turns: measurementTurns } : undefined,
    rng: Math.abs(seed) || 12345,
  };
}

function rand(s: BattleState): number {
  s.rng = (Math.imul(s.rng, 1103515245) + 12345) & 0x7fffffff;
  return s.rng / 0x7fffffff;
}
export function activeFighter(team: TeamState): Fighter {
  return team.fighters[team.active] ?? team.fighters[0]!;
}
export function fighterCard(f: Fighter): CardDef { return getCard(f.cardId); }
export function fighterName(f: Fighter): string {
  if (f.anonymous) return f.displayName;
  const c = fighterCard(f);
  // Solo el protagonista usa nombre personalizado; el resto sigue el catálogo
  // (así un renombrado como Androide Perfecto se aplica también a PvP antiguos).
  if (c.name !== "{hero}") return `${c.name} ${c.form === "Base" ? "" : `· ${c.form}`}`.trim();
  return `${f.displayName} (${c.form})`;
}
export function equippedMoves(f: Fighter): MoveDef[] {
  const learned = learnedMoves(fighterCard(f), f.level);
  return f.equipped.map((id) => learned.find((m) => m.id === id)).filter((m): m is MoveDef => !!m);
}
/** El ultimate (tipo Ataque Z) se suelta con el Ki al 80% o más y es
 *  repetible: en cuanto el Ki vuelve a llegar al 80% se puede usar otra
 *  vez. Al usarlo consume todo el Ki y deja expuesto. */
export const ULTIMATE_KI_RATIO = 0.8;
export function canUltimate(f: Fighter): boolean {
  return (f.ultimateDelay ?? 0) <= 0 && f.ki >= f.maxKi * ULTIMATE_KI_RATIO;
}

const stageMult = (stage: number) => stage >= 0 ? 1 + stage * 0.22 : 1 / (1 - stage * 0.22);

function effectiveStats(f: Fighter) {
  const base = statsAt(fighterCard(f), f.level, f.rarityTier ?? 0);
  return {
    ...base,
    atk: base.atk * stageMult(f.atkStage) * (f.status === "quemadura" ? 0.85 : 1),
    kiAtk: base.kiAtk * stageMult(f.atkStage),
    def: base.def * stageMult(f.defStage),
    kiDef: base.kiDef * stageMult(f.defStage),
    spd: base.spd * stageMult(f.spdStage) * (f.status === "paralisis" ? 0.55 : 1),
  };
}

/** Estado que puede aplicar un ataque dañino, y con qué probabilidad. */
export function statusChance(move: MoveDef): { status: StatusKind; chance: number } | null {
  if (move.kind === "ki" && move.power >= 110) return { status: "quemadura", chance: 0.22 };
  if (move.kind === "fisico" && move.power >= 110) return { status: "paralisis", chance: 0.18 };
  return null;
}
/** Gastar mucho Ki de golpe deja al luchador expuesto. */
export function isBigSpend(f: Fighter, move: MoveDef): boolean {
  return move.kiCost >= f.maxKi * 0.3;
}
// Combo acotado: +4% por golpe hasta +20% (antes +30% y bola de nieve).
export const comboBonus = (f: Fighter) => 1 + Math.min(5, f.combo ?? 0) * 0.04;

function rawDamage(atk: Fighter, def: Fighter, move: MoveDef, variance: number, crit: boolean): number {
  const aStats = effectiveStats(atk);
  const dStats = effectiveStats(def);
  const atkStat = move.kind === "ki" ? aStats.kiAtk : aStats.atk;
  const defStat = move.kind === "ki" ? dStats.kiDef : dStats.def;
  const typeMult = typeMultiplier(fighterCard(atk).type, fighterCard(def).type);
  const levelFactor = 0.75 + atk.level / 140; // daño temprano menos esponja: combates parejos sin 30 turnos
  // El ultimate tiene potencia fija 440 en el catálogo: sin escalar, a
  // nivel bajo tumba de un golpe a un luchador sano de nivel recomendado
  // (Escarcha Nv8: 130-147% de la Vida del equipo Nv7). Escala con el
  // nivel del atacante hasta plena potencia hacia el nivel 37 y, como
  // red de seguridad, ningún golpe quita más del 55% de la Vida máxima
  // del defensor: remata a quien ya está herido, no borra a quien está
  // sano. La guardia sigue reduciendo por debajo de ese tope.
  const isUltimate = move.power >= 300;
  const ultimateScale = isUltimate
    ? Math.max(0.38, Math.min(1, (atk.level + 18) / 55)) : 1;
  let dmg = (atkStat / Math.max(1, defStat))
    * Math.pow(move.power * ultimateScale, 0.75) * 20
    * levelFactor * typeMult * variance * comboBonus(atk) * (crit ? 1.6 : 1);
  if ((def.exposedTurns ?? 0) > 0) dmg *= 1.35;
  if (def.guard) dmg *= move.kind === "ki" ? 0.55 : 0.45;
  dmg = Math.min(dmg, def.maxHp * 0.55);
  return Math.max(1, Math.round(dmg));
}

/** Daño aproximado para decidir con cabeza (sin crítico; la guardia rival lo reduce). */
export function estimateDamage(atk: Fighter, def: Fighter, move: MoveDef): {
  min: number; max: number; mult: number; canKo: boolean;
} {
  const mult = typeMultiplier(fighterCard(atk).type, fighterCard(def).type);
  if (move.kind === "apoyo" || move.power <= 0) return { min: 0, max: 0, mult, canKo: false };
  const min = rawDamage(atk, def, move, 0.86, false);
  const max = rawDamage(atk, def, move, 1.14, false);
  return { min, max, mult, canKo: min >= def.hp };
}

function pushEvent(s: BattleState, e: BattleEvent) {
  const a = activeFighter(s.a); const b = activeFighter(s.b);
  e.vitals = { a: { hp: a.hp, maxHp: a.maxHp, ki: a.ki, maxKi: a.maxKi }, b: { hp: b.hp, maxHp: b.maxHp, ki: b.ki, maxKi: b.maxKi } };
  // El evento se registra justo antes de su línea de registro.
  e.logUpTo = s.log.length + 1;
  (s.events ??= []).push(e);
}
function sideOf(s: BattleState, team: TeamState): "a" | "b" { return team === s.a ? "a" : "b"; }
const otherSide = (side: "a" | "b"): "a" | "b" => side === "a" ? "b" : "a";

function gainKi(f: Fighter, ratio: number) {
  f.ki = Math.min(f.maxKi, f.ki + Math.round(f.maxKi * ratio));
}

function doSwitch(s: BattleState, side: "a" | "b", index: number) {
  const team = s[side];
  const next = team.fighters[index];
  if (!next || next.fainted || index === team.active) return;
  const prev = activeFighter(team);
  prev.atkStage = 0; prev.defStage = 0; prev.spdStage = 0;
  prev.combo = 0; prev.guard = false; prev.exposedTurns = 0;
  team.active = index;
  pushEvent(s, { side, kind: "switch" });
  const statusNote = next.status ? ` Entra ${next.status === "quemadura" ? "con quemadura" : "con parálisis"}: el estado no se cura en el banquillo.` : "";
  s.log.push(`${fighterName(prev)} se retira. ¡Entra ${fighterName(next)}!${statusNote}`);
}

/** Evento guionizado de historia: el personaje se transforma o se fusiona
 *  porque el guion lo permite, no por decisión de nadie. Cambia a la carta
 *  de esa forma/fusión conservando proporción de Vida y Ki, y sus ataques
 *  compatibles. En fusión, el compañero deja de luchar por separado. */
function doStoryEvent(s: BattleState, ev: StoryBattleEvent) {
  const team = s[ev.side];
  // Si hay réplicas de la misma carta, el evento es del que está en el
  // campo; si no, del jefe; si no, del primero vivo. Entra al campo como
  // parte de la escena (la fusión puede venir del banquillo).
  let idx = team.fighters.findIndex((f, i) =>
    i === team.active && f.cardId === ev.cardId && !f.fainted);
  if (idx < 0) idx = team.fighters.findIndex((f) =>
    f.cardId === ev.cardId && f.boss && !f.fainted);
  if (idx < 0) idx = team.fighters.findIndex((f) =>
    f.cardId === ev.cardId && !f.fainted);
  if (idx < 0) return;
  const f = team.fighters[idx]!;
  team.active = idx;
  const fromCardId = f.cardId;
  if (ev.partnerCardId) {
    const partner = team.fighters.find((x) => x.cardId === ev.partnerCardId && !x.fainted && x !== f);
    if (partner) {
      partner.fainted = true; partner.hp = 0; partner.combo = 0; partner.guard = false;
      if (team.fighters[team.active] === partner) team.active = idx;
    }
  }
  const hpRatio = f.hp / Math.max(1, f.maxHp);
  const kiRatio = f.ki / Math.max(1, f.maxKi);
  const previousMoves = equippedMoves(f).slice(0, 4);
  f.cardId = ev.toCardId;
  f.exposedTurns = 0;
  f.status = null; f.statusTurns = 0; f.stunned = false;
  if (ev.boss) { f.boss = true; f.phase = Math.max(1, f.phase); }
  const stats = statsAt(fighterCard(f), f.level, f.rarityTier ?? 0);
  f.maxHp = stats.hp; f.hp = Math.max(1, Math.round(stats.hp * hpRatio));
  f.maxKi = stats.kiMax; f.ki = Math.round(stats.kiMax * Math.min(1, kiRatio + 0.25));
  const learned = learnedMoves(fighterCard(f), f.level);
  const used = new Set<string>();
  const kept: (string | null)[] = previousMoves.map((move) => {
    const id = learned.find((m) => m.name === move.name)?.id ?? null;
    if (!id || used.has(id)) return null;
    used.add(id);
    return id;
  });
  const defaults = defaultEquipped(fighterCard(f), f.level)
    .filter((id) => !used.has(id));
  const equipped = kept.map((id) => id ?? defaults.shift() ?? null)
    .filter((id): id is string => !!id);
  for (const id of defaults) {
    if (equipped.length >= Math.min(4, learned.length)) break;
    equipped.push(id);
  }
  f.equipped = equipped.slice(0, 4);
  pushEvent(s, { side: ev.side, kind: "storyEvent", note: ev.label, fromCardId, toCardId: ev.toCardId });
  s.log.push(ev.text);
}

/** Dispara los eventos de historia cuyo disparador ya se cumple y cuyo
 *  personaje está en el campo. Sin eventos (fuera de historia) no hace nada. */
function checkStoryEvents(s: BattleState) {
  if (!s.storyEvents?.length || s.winner) return;
  for (const ev of [...s.storyEvents]) {
    const team = s[ev.side];
    const active = activeFighter(team);
    // Por turno: basta que el personaje siga vivo en el equipo (entra en
    // escena). Por umbral de Vida: tiene que ser el que está en el campo.
    const due = ev.trigger.type === "turn"
      ? s.turn >= ev.trigger.turn
        && team.fighters.some((f) => f.cardId === ev.cardId && !f.fainted)
      : active.cardId === ev.cardId && !active.fainted
        && active.hp <= active.maxHp * ev.trigger.ratio;
    if (!due) continue;
    s.storyEvents = s.storyEvents.filter((x) => x !== ev);
    doStoryEvent(s, ev);
  }
  if (s.storyEvents.length === 0) s.storyEvents = undefined;
}

/** Fases de jefe: a 2/3 y 1/3 de Vida. Devuelve true si cambió de fase. */
function checkBossPhase(s: BattleState, team: TeamState): boolean {
  const f = activeFighter(team);
  if (!f.boss || f.fainted || f.hp <= 0) return false;
  const ratio = f.hp / f.maxHp;
  const side = sideOf(s, team);
  let changed = false;
  if (f.phase < 2 && ratio <= 0.66) {
    f.phase = 2; changed = true;
    f.status = null; f.statusTurns = 0; f.stunned = false;
    if (f.level >= 15) f.atkStage = Math.min(3, f.atkStage + 1);
    gainKi(f, f.level >= 15 ? 0.5 : 0.3);
    pushEvent(s, { side, kind: "phase", note: "¡FASE 2!" });
    s.log.push(`⚠ ¡${fighterName(f)} entra en FASE 2! Se limpia los estados y recupera Ki.`);
  }
  if (f.phase < 3 && ratio <= 0.33) {
    f.phase = 3; changed = true;
    f.status = null; f.statusTurns = 0; f.stunned = false;
    if (f.level >= 15) {
      f.defStage = Math.min(3, f.defStage + 1);
      f.spdStage = Math.min(3, f.spdStage + 1);
    }
    // Ki al umbral del ultimate, no al máximo: hay que ganarse el remate.
    f.ki = Math.max(f.ki, Math.round(f.maxKi * ULTIMATE_KI_RATIO));
    pushEvent(s, { side, kind: "phase", note: "¡FASE FINAL!" });
    s.log.push(`⚠ ¡FASE FINAL de ${fighterName(f)}! Se limpia los estados y su Ki llega al umbral del ULTIMATE. ¡Defiende o acaba con él ya!`);
  }
  return changed;
}

function checkFaint(s: BattleState, team: TeamState, side: "a" | "b") {
  const f = activeFighter(team);
  if (s.scriptedMeasurement && f.hp <= 0 && !f.fainted) {
    // Medición: Kael no cae (queda muy por encima) y Saito aguanta de pie
    // hasta que Kael pare la medición; nadie gana por KO.
    f.hp = side === "b" ? Math.max(1, Math.round(f.maxHp * 0.35)) : 1;
    s.scriptedMeasurement.floored ??= [];
    if (!s.scriptedMeasurement.floored.includes(side)) {
      s.scriptedMeasurement.floored.push(side);
      s.log.push(side === "b"
        ? `★ ${fighterName(f)} sigue en pie, sin inmutarse: la medición no se gana por KO.`
        : `★ ${fighterName(f)} aguanta de pie por los suyos; el rival no busca hacer daño.`);
    }
    return;
  }
  if (f.hp <= 0 && !f.fainted) {
    f.fainted = true; f.hp = 0; f.combo = 0; f.guard = false;
    pushEvent(s, { side, kind: "faint", note: "¡Ha caído!" });
    s.log.push(`¡${fighterName(f)} ha caído!`);
  }
}

function applyStatus(s: BattleState, atk: Fighter, def: Fighter, defSide: "a" | "b", move: MoveDef) {
  const sc = statusChance(move);
  if (!sc || def.fainted || def.status) return;
  const chance = sc.chance * (def.guard ? 0.5 : 1);
  if (rand(s) >= chance) return;
  def.status = sc.status;
  def.statusTurns = 3;
  pushEvent(s, { side: defSide, kind: "status", note: sc.status === "quemadura" ? "🔥 ¡Quemadura!" : "⚡ ¡Parálisis!" });
  s.log.push(sc.status === "quemadura"
    ? `🔥 ¡${fighterName(def)} sufre QUEMADURA! Perderá Vida cada turno y su Ataque físico baja.`
    : `⚡ ¡${fighterName(def)} queda con PARÁLISIS! Su Velocidad se desploma y a veces no podrá atacar.`);
  void atk;
}

/** Contraataque tras aguantar un golpe en guardia. */
function tryCounter(s: BattleState, defTeam: TeamState, atkTeam: TeamState) {
  const def = activeFighter(defTeam);
  const atk = activeFighter(atkTeam);
  if (def.fainted || atk.fainted || !def.guard) return;
  const spdDiff = effectiveStats(def).spd - effectiveStats(atk).spd;
  const chance = 0.55 + Math.max(-0.2, Math.min(0.25, spdDiff / 400));
  if (rand(s) >= chance) return;
  const counterMove: MoveDef = {
    id: "counter", name: "Contraataque", kind: "fisico", power: 62,
    kiCost: 0, accuracy: 100, learnLevel: 1,
  };
  const dmg = rawDamage(def, atk, counterMove, 0.92 + rand(s) * 0.16, false);
  atk.hp = Math.max(0, atk.hp - dmg);
  gainKi(def, 0.08);
  pushEvent(s, { side: sideOf(s, defTeam), kind: "counter", moveName: "Contraataque", dmg, note: "¡Contraataque!" });
  s.log.push(`↩ ¡${fighterName(def)} aguanta en guardia y CONTRAATACA a ${fighterName(atk)}: ${dmg} de daño!`);
  checkFaint(s, atkTeam, sideOf(s, atkTeam));
  checkBossPhase(s, atkTeam);
}

function doAttack(s: BattleState, atkTeam: TeamState, defTeam: TeamState, move: MoveDef, isUltimate: boolean) {
  const side = sideOf(s, atkTeam);
  const defSide = sideOf(s, defTeam);
  const atk = activeFighter(atkTeam);
  const def = activeFighter(defTeam);
  if (atk.fainted || def.fainted) return;
  if (atk.stunned) {
    atk.stunned = false;
    pushEvent(s, { side, kind: "stun", moveName: move.name, note: "Aturdido…" });
    s.log.push(`${fighterName(atk)} está aturdido y no puede moverse.`);
    return;
  }
  if (atk.status === "paralisis" && rand(s) < 0.25) {
    pushEvent(s, { side, kind: "status", moveName: move.name, note: "⚡ ¡Parálisis!" });
    s.log.push(`⚡ La parálisis frena a ${fighterName(atk)}: no puede usar ${move.name}.`);
    return;
  }
  if (!isUltimate) {
    if (atk.ki < move.kiCost) {
      pushEvent(s, { side, kind: "charge", moveName: move.name });
      s.log.push(`${fighterName(atk)} no tiene Ki suficiente para ${move.name} y carga energía, quedando expuesto.`);
      gainKi(atk, 0.3);
      atk.exposedTurns = Math.max(atk.exposedTurns, 2);
      return;
    }
    atk.ki -= move.kiCost;
    if (move.kind !== "apoyo" && isBigSpend(atk, move)) {
      atk.exposedTurns = Math.max(atk.exposedTurns, 2);
    }
  } else {
    // Repetible: consume todo el Ki y expone; podrá repetirlo al volver al 80%.
    atk.ki = 0;
    atk.exposedTurns = Math.max(atk.exposedTurns, 2);
  }
  if (rand(s) * 100 > move.accuracy) {
    atk.combo = 0;
    pushEvent(s, { side, kind: "miss", moveName: move.name, note: "¡Falla!" });
    s.log.push(`${fighterName(atk)} usa ${move.name}… ¡pero falla! Su combo se rompe.`);
    return;
  }
  if (move.kind === "apoyo") {
    const offensive = move.effect === "bajarDefensa" || move.effect === "bajarVelocidad"
      || move.effect === "aturdir" || move.effect === "drenar";
    if (offensive && def.guard) {
      gainKi(def, 0.1);
      pushEvent(s, { side: defSide, kind: "guard", moveName: move.name, note: "🛡 ¡Bloqueado!" });
      s.log.push(`🛡 ${fighterName(def)} está en guardia y bloquea ${move.name}. La guardia también frena estados y bajadas.`);
      return;
    }
    switch (move.effect) {
      case "curar": {
        const heal = Math.round(atk.maxHp * (move.power / 100));
        atk.hp = Math.min(atk.maxHp, atk.hp + heal);
        pushEvent(s, { side, kind: "heal", moveName: move.name, heal });
        s.log.push(`${fighterName(atk)} usa ${move.name} y recupera ${heal} de Vida.`);
        break;
      }
      case "cargarKi":
        gainKi(atk, 0.45);
        atk.exposedTurns = Math.max(atk.exposedTurns, 2);
        pushEvent(s, { side, kind: "charge", moveName: move.name, note: "¡Expuesto!" });
        s.log.push(`${fighterName(atk)} concentra su Ki… pero queda expuesto.`);
        break;
      case "subirAtaque":
        atk.atkStage = Math.min(3, atk.atkStage + 1);
        pushEvent(s, { side, kind: "buff", moveName: move.name });
        s.log.push(`${fighterName(atk)} aumenta su Ataque y Ataque Ki (ATQ ${atk.atkStage > 0 ? "+" : ""}${atk.atkStage}).`);
        break;
      case "subirDefensa":
        atk.defStage = Math.min(3, atk.defStage + 1);
        pushEvent(s, { side, kind: "buff", moveName: move.name });
        s.log.push(`${fighterName(atk)} aumenta su Defensa y Defensa Ki (DEF ${atk.defStage > 0 ? "+" : ""}${atk.defStage}).`);
        break;
      case "bajarDefensa":
        def.defStage = Math.max(-3, def.defStage - 1);
        pushEvent(s, { side, kind: "debuff", moveName: move.name });
        s.log.push(`${fighterName(atk)} intimida a ${fighterName(def)}: su Defensa baja (DEF ${def.defStage}).`);
        break;
      case "bajarVelocidad":
        def.spdStage = Math.max(-3, def.spdStage - 1);
        pushEvent(s, { side, kind: "debuff", moveName: move.name });
        s.log.push(`${fighterName(def)} pierde Velocidad (VEL ${def.spdStage}): atacará más tarde y esquivará menos.`);
        break;
      case "aturdir": {
        const dmg = Math.round(def.maxHp * 0.05);
        def.hp = Math.max(0, def.hp - dmg);
        if (rand(s) < 0.55) def.stunned = true;
        pushEvent(s, { side, kind: "fisico", moveName: move.name, dmg });
        s.log.push(`${fighterName(atk)} golpea a ${fighterName(def)} (${dmg})${def.stunned ? " y lo aturde: perderá su próximo ataque" : ""}.`);
        break;
      }
      case "drenar": {
        const drain = Math.min(def.ki, Math.round(def.maxKi * 0.25));
        def.ki -= drain; atk.ki = Math.min(atk.maxKi, atk.ki + drain);
        pushEvent(s, { side, kind: "debuff", moveName: move.name });
        s.log.push(`${fighterName(atk)} roba ${drain} de Ki a ${fighterName(def)}.`);
        break;
      }
      default:
        s.log.push(`${fighterName(atk)} usa ${move.name}.`);
    }
    checkFaint(s, defTeam, defSide);
    checkBossPhase(s, defTeam);
    return;
  }

  // Esquiva: Velocidad del defensor + guardia contra físicos.
  // El ultimate no se esquiva: hay que aguantarlo en guardia o cambiar.
  if (!isUltimate) {
    const spdDiff = effectiveStats(def).spd - effectiveStats(atk).spd;
    let dodge = Math.max(0, Math.min(0.12, spdDiff / 650));
    if (def.guard && move.kind === "fisico") dodge += 0.22;
    if (move.kind === "ki") dodge *= 0.5;
    if (dodge > 0 && rand(s) < dodge) {
      atk.combo = 0;
      gainKi(def, 0.1);
      pushEvent(s, { side: defSide, kind: "dodge", moveName: move.name, note: "¡Esquiva!" });
      s.log.push(def.guard && move.kind === "fisico"
        ? `💨 ¡${fighterName(def)} esquiva ${move.name} desde su guardia! El combo de ${fighterName(atk)} se rompe.`
        : `💨 ¡${fighterName(def)} esquiva ${move.name} por Velocidad! El combo de ${fighterName(atk)} se rompe.`);
      return;
    }
  }

  const typeMult = typeMultiplier(fighterCard(atk).type, fighterCard(def).type);
  const exposed = def.exposedTurns > 0;
  const critChance = 0.07 + Math.min(5, atk.combo) * 0.01
    + (exposed ? 0.15 : 0) + (typeMult > 1 ? 0.05 : 0);
  const crit = !def.guard && rand(s) < critChance;
  const variance = 0.86 + rand(s) * 0.28;
  const dmg = rawDamage(atk, def, move, variance, crit);
  def.hp = Math.max(0, def.hp - dmg);
  atk.combo = Math.min(9, atk.combo + 1);
  if (crit) def.combo = 0;
  gainKi(atk, move.kind === "fisico" ? 0.1 : 0.03);
  gainKi(def, Math.min(0.18, (dmg / Math.max(1, def.maxHp)) * 0.35));

  const reasons: string[] = [];
  if (typeMult > 1) reasons.push("¡Muy eficaz! Ventaja de tipo ×1,65");
  if (typeMult < 1) reasons.push("Poco eficaz… desventaja de tipo ×0,6");
  if (exposed) reasons.push("estaba expuesto (+35%)");
  if (def.guard) reasons.push("la guardia reduce el daño");
  if (atk.combo >= 3) reasons.push(`combo ×${atk.combo} (+${Math.min(5, atk.combo - 1) * 4}%)`);
  if (isUltimate) reasons.push(`el ultimate no cuesta Vida: ${fighterName(atk)} queda sin Ki y expuesto al golpe rival`);
  else if (isBigSpend(atk, move)) reasons.push(`${fighterName(atk)} queda expuesto por gastar tanto Ki`);

  pushEvent(s, {
    side, kind: isUltimate ? "ultimate" : move.kind === "ki" ? "ki" : "fisico",
    moveName: move.name, dmg, crit, mult: typeMult,
    note: crit ? "¡CRÍTICO!" : typeMult > 1 ? "¡Muy eficaz!" : undefined,
  });
  s.log.push(
    `${isUltimate ? "★ ULTIMATE: " : ""}${fighterName(atk)} usa ${move.name}: ${dmg} de daño a ${fighterName(def)}.`
    + `${crit ? " ¡Golpe crítico!" : ""}${reasons.length ? ` (${reasons.join(" · ")})` : ""}`,
  );
  applyStatus(s, atk, def, defSide, move);
  checkFaint(s, defTeam, defSide);
  if (!def.fainted) {
    checkBossPhase(s, defTeam);
    tryCounter(s, defTeam, atkTeam);
  }
}

function teamAlive(team: TeamState): boolean { return team.fighters.some((f) => !f.fainted); }

function endOfRound(s: BattleState) {
  for (const side of ["a", "b"] as const) {
    const team = s[side];
    const f = activeFighter(team);
    if (f.fainted) continue;
    // Quemadura: daño por turno
    if (f.status === "quemadura") {
      const burn = Math.max(1, Math.round(f.maxHp * 0.06));
      f.hp = Math.max(0, f.hp - burn);
      pushEvent(s, { side, kind: "status", dmg: burn, note: "🔥 Quemadura" });
      s.log.push(`🔥 La quemadura hace ${burn} de daño a ${fighterName(f)}.`);
      checkFaint(s, team, side);
      if (!f.fainted) checkBossPhase(s, team);
    }
    if (f.status && !f.fainted) {
      f.statusTurns -= 1;
      if (f.statusTurns <= 0) {
        s.log.push(`${fighterName(f)} se libra de ${f.status === "quemadura" ? "la quemadura" : "la parálisis"}.`);
        f.status = null;
      }
    }
    if (!f.fainted) gainKi(f, 0.12);
    if ((f.ultimateDelay ?? 0) > 0) f.ultimateDelay = (f.ultimateDelay ?? 0) - 1;
    f.guard = false;
    if (f.exposedTurns > 0) f.exposedTurns -= 1;
  }
  if (s.scriptedMeasurement && s.turn >= s.scriptedMeasurement.turns) {
    s.winner = "a";
    s.pendingSwitch = null;
    s.log.push(`★ Medición completa: ${fighterName(activeFighter(s.b))} gana fácilmente y para antes de hacer daño. ${fighterName(activeFighter(s.a))} ha aprendido dónde está.`);
    return;
  }
  const aAlive = teamAlive(s.a); const bAlive = teamAlive(s.b);
  if (!aAlive || !bAlive) {
    s.winner = aAlive ? "a" : bAlive ? "b" : "a";
    s.log.push(s.winner === "a" ? "¡Victoria del primer equipo!" : "¡Victoria del segundo equipo!");
    s.pendingSwitch = null;
    return;
  }
  if (activeFighter(s.a).fainted) s.pendingSwitch = "a";
  else if (activeFighter(s.b).fainted) s.pendingSwitch = "b";
  else s.pendingSwitch = null;
  s.turn += 1;
}

/** Resuelve un turno completo con la elección de ambos lados. Muta y devuelve el estado. */
export function resolveRound(s: BattleState, rawA: Choice, rawB: Choice): BattleState {
  normalizeState(s);
  // Transformarse/fusionarse no es una elección: si llega forjada o de una
  // partida antigua, se descarta (Defender) en servidor y en web.
  const choiceA = sanitizeChoice(rawA);
  const choiceB = sanitizeChoice(rawB);
  if (s.winner) return s;
  s.events = [];
  // Cambio forzado tras caída
  if (s.pendingSwitch) {
    const side = s.pendingSwitch;
    const choice = side === "a" ? choiceA : choiceB;
    if (choice.kind === "switch") doSwitch(s, side, choice.index);
    else {
      const team = s[side];
      const idx = team.fighters.findIndex((f) => !f.fainted);
      if (idx >= 0) doSwitch(s, side, idx);
    }
    s.pendingSwitch = null;
    const other = otherSide(side);
    if (activeFighter(s[other]).fainted && teamAlive(s[other])) s.pendingSwitch = other;
    return s;
  }
  const choices: Record<"a" | "b", Choice> = { a: choiceA, b: choiceB };
  s.memory = { a: choiceA.kind, b: choiceB.kind };
  // Eventos guionizados de historia al empezar el turno (solo historia).
  checkStoryEvents(s);
  // Posturas y cambios van primero: defender y cargar son decisiones de riesgo.
  for (const side of ["a", "b"] as const) {
    const c = choices[side];
    const f = activeFighter(s[side]);
    if (c.kind === "switch") doSwitch(s, side, c.index);
    else if (c.kind === "guard") {
      f.guard = true;
      f.exposedTurns = 0;
      gainKi(f, 0.18);
      pushEvent(s, { side, kind: "guard", note: "🛡 Guardia" });
      s.log.push(`🛡 ${fighterName(f)} se pone en guardia: defender no resta Vida; solo reduce el golpe rival, puede esquivar y contraatacar, y recupera Ki.`);
    } else if (c.kind === "charge") {
      gainKi(f, 0.45);
      f.exposedTurns = Math.max(f.exposedTurns, 2);
      pushEvent(s, { side, kind: "charge", note: "¡Expuesto!" });
      s.log.push(`⚡ ${fighterName(f)} carga Ki a lo bestia: cargar no resta Vida, pero queda EXPUESTO y el próximo golpe rival dolerá mucho más.`);
    }
  }
  const attackers = (["a", "b"] as const).filter((side) => {
    const k = choices[side].kind;
    return k === "attack" || k === "ultimate";
  });
  attackers.sort((x, y) => effectiveStats(activeFighter(s[y])).spd - effectiveStats(activeFighter(s[x])).spd);
  for (const side of attackers) {
    const other = otherSide(side);
    const c = choices[side];
    const team = s[side];
    const fighter = activeFighter(team);
    if (fighter.fainted) continue;
    if (c.kind === "ultimate") {
      // Repetible con el Ki al 80% o más; sin ese Ki no hay ultimate
      // (no se consume nada).
      if (!canUltimate(fighter)) {
        s.log.push(`${fighterName(fighter)} intenta su ultimate, pero necesita el Ki al 80% (${fighter.ki}/${fighter.maxKi}).`);
        continue;
      }
      // La parálisis puede frenarlo sin consumirlo (se comprueba en doAttack
      // para ataques normales; aquí se protege el ultimate).
      if (fighter.status === "paralisis" && rand(s) < 0.25) {
        pushEvent(s, { side, kind: "status", note: "⚡ ¡Parálisis!" });
        s.log.push(`⚡ La parálisis frena a ${fighterName(fighter)}: guarda su ultimate para otro turno.`);
        continue;
      }
      doAttack(s, team, s[other], ultimateMove(fighterCard(fighter)), true);
    } else if (c.kind === "attack") {
      // Solo los 4 ataques equipados: un ataque aprendido pero no equipado
      // (u olvidado) no se puede colar por la elección, en PvE ni en PvP.
      const move = equippedMoves(fighter).find((m) => m.id === c.moveId);
      if (move) doAttack(s, team, s[other], move, false);
      else s.log.push(`${fighterName(fighter)} intenta un ataque que no lleva equipado y pierde el turno.`);
    }
    if (!teamAlive(s[other])) break;
    // Umbral de Vida de un evento de historia (p. ej. forma perfecta).
    checkStoryEvents(s);
  }
  endOfRound(s);
  if (s.log.length > 260) s.log = s.log.slice(-260);
  return s;
}

// ---- IA que lee el combate
export type Difficulty = "facil" | "normal" | "dificil" | "extremo";
export function aiChoice(s: BattleState, side: "a" | "b", difficulty: Difficulty): Choice {
  normalizeState(s);
  const team = s[side];
  const foeSide = otherSide(side);
  const foe = s[foeSide];
  const me = activeFighter(team);
  const enemy = activeFighter(foe);
  const smart = difficulty === "dificil" || difficulty === "extremo";
  const jitter = difficulty === "normal" ? 0.35 : difficulty === "dificil" ? 0.15 : 0.05;

  if (s.pendingSwitch === side || me.fainted) {
    let best = -1; let bestScore = -Infinity;
    team.fighters.forEach((f, i) => {
      if (f.fainted) return;
      const score = f.hp / f.maxHp * 2
        + (typeMultiplier(fighterCard(f).type, fighterCard(enemy).type) - 1)
        + (canUltimate(f) ? 0.25 : 0)
        - (f.status ? 0.4 : 0)
        + (f.ki / f.maxKi) * 0.2;
      if (score > bestScore) { bestScore = score; best = i; }
    });
    return { kind: "switch", index: Math.max(0, best) };
  }

  const moves = equippedMoves(me).filter((m) => me.ki >= m.kiCost);
  const damaging = moves.filter((m) => m.kind !== "apoyo");
  const myHp = me.hp / me.maxHp;
  const foeHp = enemy.hp / enemy.maxHp;
  const foeGuardedLast = s.memory?.[foeSide] === "guard";
  const foeChargedLast = s.memory?.[foeSide] === "charge";

  if (difficulty === "facil") {
    const r = Math.random();
    if (moves.length && r < 0.78) return { kind: "attack", moveId: moves[Math.floor(Math.random() * moves.length)]!.id };
    if (r < 0.88) return { kind: "charge" };
    return { kind: "guard" };
  }

  // La IA tampoco se transforma ni se fusiona: cada carta lucha en su
  // forma. Solo un evento guionizado de historia puede cambiarla.
  // Ultimate con cabeza (Ki ≥80%, repetible): remata, castiga al expuesto
  // o se lo juega al límite.
  if (canUltimate(me)) {
    const ultEst = estimateDamage(me, enemy, ultimateMove(fighterCard(me)));
    const foeGuarding = foeGuardedLast && smart;
    if (!foeGuarding && (
      ultEst.min >= enemy.hp
      || (enemy.exposedTurns > 0 && foeHp < 0.8)
      || (myHp < 0.22 && ultEst.max > enemy.hp * 0.55)
      || (difficulty === "extremo" && foeHp < 0.45 && enemy.combo >= 3)
    )) return { kind: "ultimate" };
  }

  // Cambio táctico: desventaja de tipo, quemado o a punto de caer ante ventaja.
  const myMult = typeMultiplier(fighterCard(me).type, fighterCard(enemy).type);
  if (smart && (myMult < 1 || me.status === "quemadura") && myHp > 0.18) {
    let best = -1; let bestScore = 0;
    team.fighters.forEach((f, i) => {
      if (i === team.active || f.fainted || f.status) return;
      const m = typeMultiplier(fighterCard(f).type, fighterCard(enemy).type);
      const score = (m - 1) + f.hp / f.maxHp - 0.6;
      if (m > 1 && f.hp / f.maxHp > 0.55 && score > bestScore) { bestScore = score; best = i; }
    });
    if (best >= 0 && Math.random() < (difficulty === "extremo" ? 0.9 : 0.7)) {
      return { kind: "switch", index: best };
    }
  }

  // Defender el ultimate rival o limpiarse la exposición con poca Vida.
  if (smart && canUltimate(enemy) && myHp < 0.55 && Math.random() < 0.55) {
    return { kind: "guard" };
  }
  if (me.exposedTurns > 0 && myHp < 0.4 && Math.random() < 0.6) return { kind: "guard" };

  // Curarse si está mal (salvo que pueda rematar a un expuesto).
  const heal = moves.find((m) => m.effect === "curar");
  const canFinish = damaging.some((m) => estimateDamage(me, enemy, m).canKo);
  if (heal && myHp < 0.35 && !canFinish) return { kind: "attack", moveId: heal.id };

  // Sin Ki para pegar: cargar si aguanta, defender si está tocado.
  if (damaging.length === 0) {
    return myHp < 0.4 && Math.random() < 0.6 ? { kind: "guard" } : { kind: "charge" };
  }
  // Cargar con cabeza: Ki bajo, Vida sana y el rival no está a punto de rematar.
  if (me.ki < me.maxKi * 0.28 && myHp > 0.62 && !canFinish && Math.random() < 0.55) {
    return { kind: "charge" };
  }
  // Cerca del 80% de Ki y el ultimate remataría: cargar el último tramo
  // (o defender si está tocado) en vez de gastar el Ki en un ataque.
  if (smart && !canUltimate(me) && me.ki >= me.maxKi * 0.5 && !canFinish
    && estimateDamage(me, enemy, ultimateMove(fighterCard(me))).max >= enemy.hp
    && Math.random() < 0.7) {
    return myHp < 0.35 ? { kind: "guard" } : { kind: "charge" };
  }

  // Apoyo con intención: si el rival se refugia en guardia, bajarle stats;
  // si lleva combo alto, cortarle la Velocidad; si está expuesto, a pegar.
  if (smart && enemy.exposedTurns === 0) {
    const debuff = moves.find((m) => m.effect === "bajarDefensa" || m.effect === "bajarVelocidad" || m.effect === "drenar");
    if (debuff && (foeGuardedLast || enemy.combo >= 3 || (foeChargedLast && debuff.effect === "drenar"))
      && Math.random() < 0.75) {
      return { kind: "attack", moveId: debuff.id };
    }
    const buff = moves.find((m) => m.effect === "subirAtaque" || m.effect === "subirDefensa");
    if (buff && s.turn <= 2 && myHp > 0.8 && Math.random() < 0.4) {
      return { kind: "attack", moveId: buff.id };
    }
  }

  // Pegar: daño esperado, remate, estado, eficiencia de Ki y lectura de guardia.
  const scored = damaging.map((m) => {
    const est = estimateDamage(me, enemy, m);
    let score = ((est.min + est.max) / 2) * (m.accuracy / 100);
    if (est.canKo) score *= 2.2;
    else if (est.max >= enemy.hp) score *= 1.35;
    const sc = statusChance(m);
    if (sc && !enemy.status) score *= 1 + sc.chance * 0.9;
    if (foeGuardedLast && m.kind === "fisico") score *= 0.55; // la guardia esquiva físicos
    if (foeGuardedLast && m.kind === "ki") score *= 1.15;
    if (isBigSpend(me, m) && !est.canKo && enemy.exposedTurns === 0) score *= 0.82; // no regalar exposición
    if (myHp < 0.35 && isBigSpend(me, m)) score *= 0.8;
    score *= 1 - jitter / 2 + Math.random() * jitter;
    return { m, score };
  }).sort((x, y) => y.score - x.score);
  return { kind: "attack", moveId: scored[0]!.m.id };
}
