// Validación del lector manga + regla de combate de Pkm.
// Uso: bun scripts/validate-manga-combate.mjs
// - Clasificación de efectos en los momentos clave de la Saga 1.
// - En combate normal no hay transformarse ni fusionarse (ni jugador ni IA,
//   ni elección forjada): cada carta lucha en su forma.
// - En batallas de historia, el evento guionizado sí transforma/fusiona.
// - Partidas antiguas con transformaciones se resuelven con gracia.
import { SAGA1_DIALOGUE } from "../server/src/story-saga1-dialogue.ts";
import { CHAPTERS, STORY_BATTLE_EVENTS } from "../server/src/story.ts";
import {
  aiChoice, createBattle, normalizeState, resolveRound, sanitizeChoice,
} from "../server/src/engine.ts";
import { classifyStoryLine } from "../client/src/story-effects.ts";

const errors = [];
const check = (cond, msg) => { if (!cond) errors.push(msg); };

// ── Clasificación en momentos clave ───────────────────────────────────────
function effectAt(chapter, sceneIdx, lineIdx) {
  const scene = SAGA1_DIALOGUE[chapter][sceneIdx];
  return classifyStoryLine(scene.lines[lineIdx],
    { chapterId: chapter, sceneTitle: scene.title });
}
const cases = [
  [11, 0, 13, "serio", "muerte de Aka"],
  [12, 1, 1, "transformacion", "primer SSJ (grito)"],
  [12, 1, 4, "impacto", "primer SSJ arrasa"],
  [17, 1, 0, "serio", "Aka resucita"],
  [22, 2, 7, "transformacion", "SSJ2 protegiendo"],
  [26, 2, 11, "transformacion", "SSJ2 contra réplica"],
  [30, 2, 0, "transformacion", "SSJ3 tres minutos"],
  [38, 2, 12, "transformacion", "SSJ4 descontrolado"],
  [41, 0, 15, "transformacion", "SSJ4 controlado"],
  [41, 2, 13, "tecnica", "esfera de destrucción de Biru"],
  [41, 2, 20, "explosion", "la esfera cae"],
  [43, 2, 7, "serio", "Bills purifica a Biru"],
  [48, 2, 4, "serio", "el golpe atraviesa al protagonista"],
  [50, 0, 0, "serio", "muerte del protagonista"],
  [50, 4, 10, "serio", "resurrección del protagonista"],
  [58, 1, 11, "serio", "Daikon purificado"],
  [60, 1, 10, "tecnica", "sello entre todos"],
  [60, 3, 8, "serio", "final de la saga"],
];
for (const [ch, si, li, kind, label] of cases) {
  const e = effectAt(ch, si, li);
  check(e.kind === kind, `${label} cap ${ch}: efecto ${e.kind} != ${kind}`);
  console.log(`efecto cap ${ch} ${label}: ${e.kind}${e.label ? ` ${e.label}` : ""}${e.onomatopoeia ? ` ${e.onomatopoeia}` : ""}`);
}
// Reparto global: hay de todo y la mayoría de réplicas tranquilas no explotan.
const counts = {};
for (const [ch, scenes] of Object.entries(SAGA1_DIALOGUE)) {
  for (const scene of scenes) for (const line of scene.lines) {
    const e = classifyStoryLine(line, { chapterId: Number(ch), sceneTitle: scene.title });
    counts[e.kind] = (counts[e.kind] ?? 0) + 1;
  }
}
console.log("reparto de efectos:", counts);
for (const k of ["pelea", "explosion", "tecnica", "transformacion", "impacto", "serio"]) {
  check((counts[k] ?? 0) > 0, `sin viñetas de efecto ${k}`);
}
check(counts.ninguno > counts.pelea, "demasiadas viñetas con efecto: la calma debe mandar");

// ── Sin transformarse/fusionarse en combate normal ────────────────────────
check(sanitizeChoice({ kind: "transform" }).kind === "guard", "transform forjado no se descarta");
check(sanitizeChoice({ kind: "fusion" }).kind === "guard", "fusión forjada no se descarta");
{
  // Entrenamiento: sin eventos, nadie cambia de carta aunque pasen turnos,
  // y la IA jamás elige transformarse/fusionarse.
  const state = createBattle(
    [{ cardId: "hero-base", level: 20 }, { cardId: "lapis-super", level: 20 }, { cardId: "rudo-super", level: 20 }],
    [{ cardId: "goku", level: 20 }, { cardId: "vegeta", level: 20 }],
    42,
  );
  check(state.storyEvents === undefined, "entrenamiento con eventos de historia");
  for (let i = 0; i < 30 && !state.winner; i++) {
    const a = aiChoice(state, "a", "dificil");
    const b = aiChoice(state, "b", "extremo");
    check(a.kind !== "transform" && a.kind !== "fusion", "IA aliada se transforma/fusiona");
    check(b.kind !== "transform" && b.kind !== "fusion", "IA rival se transforma/fusiona");
    resolveRound(state, i === 0 ? { kind: "transform" } : a, b);
    if (state.pendingSwitch) {
      const c = aiChoice(state, state.pendingSwitch, "normal");
      resolveRound(state, c, c);
    }
  }
  const ids = [...state.a.fighters, ...state.b.fighters].map((f) => f.cardId);
  check(ids.includes("hero-base") && !ids.includes("hero-ssj"),
    `sin guion alguien cambió de forma: ${ids.join(",")}`);
  check(!ids.includes("lapis-rudo"), "sin guion Lapis y Rudo se fusionaron");
  console.log("entrenamiento sin transformación ni fusión: ok", ids.join(","));
}

// ── Evento guionizado de historia: dispara y cambia la carta ──────────────
{
  const chapter = CHAPTERS[11]; // cap. 12 Dorado
  const input = (f) => ({ cardId: f.cardId, level: f.level, boss: f.boss });
  const state = createBattle(chapter.team.map(input), chapter.enemies.map(input),
    7, STORY_BATTLE_EVENTS[12]);
  check(state.a.fighters[0].cardId === "hero-base", "cap 12 no empieza en base");
  for (let i = 0; i < 3; i++) resolveRound(state, { kind: "guard" }, { kind: "guard" });
  check(state.a.fighters[0].cardId === "hero-ssj",
    `evento SSJ cap 12 no disparó: ${state.a.fighters[0].cardId}`);
  check(state.log.some((l) => l.includes("SUPER SAIYAN")), "sin línea narrativa del evento SSJ");
  console.log("evento historia cap 12: hero-base -> hero-ssj en turno 3");
}
{
  // Fusión guionizada cap. 29: Lapis+Rudo y Darko+Narak.
  const chapter = CHAPTERS[28];
  const input = (f) => ({ cardId: f.cardId, level: f.level, boss: f.boss });
  const state = createBattle(chapter.team.map(input), chapter.enemies.map(input),
    9, STORY_BATTLE_EVENTS[29]);
  for (let i = 0; i < 3; i++) resolveRound(state, { kind: "guard" }, { kind: "guard" });
  const aIds = state.a.fighters.map((f) => f.cardId);
  const bIds = state.b.fighters.map((f) => f.cardId);
  check(aIds.includes("lapis-rudo"), `fusión Androide Perfecto no disparó: ${aIds}`);
  check(bIds.includes("darkarak"), `asimilación Darkarak no disparó: ${bIds}`);
  const partner = state.a.fighters.find((f) => f.cardId === "rudo-super");
  check(partner?.fainted === true, "Rudo sigue luchando por separado tras fusionarse");
  console.log("evento historia cap 29: fusión Androide Perfecto + Darkarak");
}
{
  // Umbral de Vida: Cellion perfecto cap. 32.
  const chapter = CHAPTERS[31];
  const input = (f) => ({ cardId: f.cardId, level: f.level, boss: f.boss });
  const state = createBattle(chapter.team.map(input), chapter.enemies.map(input),
    11, STORY_BATTLE_EVENTS[32]);
  const bossIdx = state.b.fighters.findIndex((f) => f.cardId === "cellion" && f.boss);
  state.b.active = bossIdx;
  const boss = state.b.fighters[bossIdx];
  boss.hp = Math.round(boss.maxHp * 0.5);
  resolveRound(state, { kind: "guard" }, { kind: "guard" });
  check(boss.cardId === "cellion-perfecto", `Cellion no alcanzó forma perfecta: ${boss.cardId}`);
  console.log("evento historia cap 32: Cellion -> Cellion Perfecto por umbral de Vida");
}
// Todos los eventos definidos apuntan a cartas presentes en su capítulo.
for (const [ch, events] of Object.entries(STORY_BATTLE_EVENTS)) {
  const chapter = CHAPTERS[Number(ch) - 1];
  for (const ev of events) {
    const team = ev.side === "a" ? chapter.team : chapter.enemies;
    check(team.some((f) => f.cardId === ev.cardId),
      `evento ${ev.id}: ${ev.cardId} no está en el equipo del cap ${ch}`);
    if (ev.partnerCardId) {
      check(team.some((f) => f.cardId === ev.partnerCardId),
        `evento ${ev.id}: compañero ${ev.partnerCardId} no está en el cap ${ch}`);
    }
  }
}

// ── Partida antigua con transformación: se resuelve con gracia ────────────
{
  const state = createBattle([{ cardId: "hero-ssj", level: 20 }], [{ cardId: "goku", level: 20 }], 3);
  const legacy = JSON.parse(JSON.stringify(state));
  legacy.a.fighters[0].transformed = true;
  legacy.a.fighters[0].transformCap = "hero-ssj2";
  legacy.a.transformUsed = true;
  legacy.events = [{ side: "a", kind: "transform", note: "¡Transformación!" }];
  legacy.memory = { a: "transform" };
  normalizeState(legacy);
  check(legacy.a.fighters[0].transformed === undefined, "legado transformed no limpio");
  check(legacy.events.length === 0, "evento transform legado no filtrado");
  resolveRound(legacy, { kind: "transform" }, { kind: "fusion" });
  check(legacy.a.fighters[0].cardId === "hero-ssj", "legado cambió de forma sin guion");
  console.log("partida antigua con transformación: resuelta sin romper");
}

if (errors.length) {
  console.error("\nERRORES:\n- " + errors.join("\n- "));
  process.exit(1);
}
console.log("\nOK: viñetas manga y regla sin transformarse/fusionarse (salvo guion de historia).");
