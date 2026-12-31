// Validación de las Sagas 1, 2, 3, 4 y 5 + misiones infinitas + banners de historia.
// Uso: bun scripts/validate-saga1.mjs
// Comprueba 308 capítulos, cartas existentes, desbloqueos, niveles parejos,
// dificultad por cálculo contra statsAt, género sin barras, pool del banner
// y fórmula/migración de misiones. Falla con código 1 si algo no cuadra.
import {
  BANNERS, CARDS, CARD_MAP, bannerDescription, bannerLockMessage, bannerLockProgress, bannerPoolForGender, canonicalTeamForGender, getCard,
  isCardVisibleForGender, learnset, mergeChosenCounterpartOwned, statsAt, ultimateMove,
} from "../server/src/catalog.ts";
import { existsSync, readFileSync } from "node:fs";
import { CHAPTERS, SPOUSE_BY_GENDER, STORY_ARCS, STORY_BATTLE_EVENTS, renderStoryText } from "../server/src/story.ts";
import { SAGA1_DIALOGUE } from "../server/src/story-saga1-dialogue.ts";
import { SAGA2_DIALOGUE } from "../server/src/story-saga2.ts";
import { SAGA3_DIALOGUE } from "../server/src/story-saga3.ts";
import { SAGA4_DIALOGUE } from "../server/src/story-saga4.ts";
import { SAGA5_DIALOGUE } from "../server/src/story-saga5.ts";
import { SAGA6_DIALOGUE } from "../server/src/story-saga6.ts";
const DIALOGUE = { ...SAGA1_DIALOGUE, ...SAGA2_DIALOGUE, ...SAGA3_DIALOGUE, ...SAGA4_DIALOGUE, ...SAGA5_DIALOGUE, ...SAGA6_DIALOGUE };
import { aiChoice, canUltimate, createBattle, estimateDamage, resolveRound } from "../server/src/engine.ts";
import { classifyStoryLine, isFlashbackScene, FLASHBACK_SCENES } from "../client/src/story-effects.ts";
import {
  MISSIONS, allMissionStates, missionGoal, missionReward, missionState,
} from "../server/src/missions.ts";

const errors = [];
const check = (cond, msg) => { if (!cond) errors.push(msg); };

check(CHAPTERS.length === 308, `capítulos: ${CHAPTERS.length} != 150`);
check(STORY_ARCS.length === 32, "arcos != 15");
CHAPTERS.forEach((c, i) => {
  check(c.id === i + 1, `id capítulo ${c.id} fuera de orden`);
  check(STORY_ARCS.some((a) => a.arc === c.arc && c.id >= a.from && c.id <= a.to && a.title === c.arcTitle), `arco capítulo ${c.id}`);
  check(!!c.title && !!c.kind && c.level > 0, `metadatos capítulo ${c.id}`);
  const scenes = DIALOGUE[c.id] ?? [];
  check(scenes.length > 0, `sin escenas capítulo ${c.id}`);
  check(scenes.every((s) => s.lines.length > 0), `escena vacía capítulo ${c.id}`);
  for (const id of c.grantCards) check(CARD_MAP.has(id), `grant inexistente ${id} cap ${c.id}`);
  for (const f of [...c.team, ...c.enemies]) {
    check(CARD_MAP.has(f.cardId), `carta inexistente ${f.cardId} cap ${c.id}`);
  }
  if (c.noBattle) {
    check(c.enemies.length === 0, `capítulo sin combate con enemigos ${c.id}`);
    check(!/combate/i.test(c.kind), `etiqueta contradictoria cap ${c.id}: "${c.kind}" + Solo historia`);
  } else {
    check(c.team.length >= 1 && c.team.length <= 6, `equipo cap ${c.id}: ${c.team.length}`);
    check(c.enemies.length >= 1 && c.enemies.length <= 6, `enemigos cap ${c.id}: ${c.enemies.length}`);
    for (const f of c.team) {
      check(f.level - c.level >= -2 && f.level - c.level <= 1, `nivel aliado cap ${c.id}: ${f.cardId} ${f.level} vs ${c.level}`);
    }
    for (const f of c.enemies) {
      const delta = f.level - c.level;
      if (f.boss) check(delta >= -2 && delta <= 3, `jefe cap ${c.id}: ${f.cardId} +${delta}`);
      else check(delta >= -4 && delta <= 2, `enemigo cap ${c.id}: ${f.cardId} ${delta}`);
    }
    // Dificultad por cálculo: potencia efectiva total (statsAt) de cada
    // bando. El equipo suele llevar más luchadores pero de menor poder
    // individual que los jefes/réplicas, así que el ratio total sano va
    // de 0,7 a 2,2; la simulación de abajo comprueba que se puede ganar.
    const eff = (f) => {
      const st = statsAt(getCard(f.cardId), f.level);
      return st.hp / 16 + st.atk + st.def + st.kiAtk + st.kiDef + st.spd;
    };
    const teamPower = c.team.reduce((sum, f) => sum + eff(f), 0);
    const enemyPower = c.enemies.reduce((sum, f) => sum + eff(f), 0);
    const ratio = teamPower / enemyPower;
    check(ratio >= (c.measurementTurns ? 0.5 : 0.6) && ratio <= (c.enemies.length === 1 ? 3.6 : 3.0),
      `dificultad cap ${c.id} ${c.title}: ratio equipo/enemigos ${ratio.toFixed(2)}`);
    console.log(
      `cap ${String(c.id).padStart(2)} Nv${c.level} equipo ${c.team.length} vs enemigos ${c.enemies.length}`
      + ` ratio ${ratio.toFixed(2)}`);
  }
});

// Simulación de combates: jugador con IA difícil contra IA normal del
// juego, 20 semillas por capítulo. Ningún capítulo puede ser imposible.
for (const c of CHAPTERS.filter((x) => !x.noBattle)) {
  const input = (f) => ({
    cardId: f.cardId, level: f.level, boss: f.boss,
    displayName: f.displayLabel
      ?? (getCard(f.cardId).name === "{hero}" ? "Protagonista" : undefined),
    anonymous: !!f.displayLabel,
  });
  let wins = 0, turns = 0, faints = 0, maxUlt = 0;
  for (let i = 0; i < 20; i++) {
    const state = createBattle(c.team.map(input), c.enemies.map(input), 1000 + i * 7919 + c.id, STORY_BATTLE_EVENTS[c.id], c.measurementTurns);
    for (let turn = 0; turn < 400 && !state.winner; turn++) {
      const before = state.events?.length ?? 0;
      if (state.pendingSwitch) {
        const side = state.pendingSwitch;
        const choice = aiChoice(state, side, side === "a" ? "dificil" : "normal");
        resolveRound(state, choice, choice);
      } else {
        resolveRound(state, aiChoice(state, "a", "dificil"), aiChoice(state, "b", "normal"));
      }
      for (const e of (state.events ?? []).slice(before)) {
        if (e.kind === "ultimate" && e.dmg) {
          const def = e.side === "a" ? state.b : state.a;
          maxUlt = Math.max(maxUlt, e.dmg / def.fighters[def.active].maxHp);
        }
      }
    }
    if (state.winner === "a") wins += 1;
    turns += state.turn;
    faints += state.a.fighters.filter((f) => f.fainted).length;
  }
  const avgTurns = turns / 20, avgFaints = faints / 20;
  console.log(`sim cap ${c.id}: ${wins}/20 victorias, ${avgTurns.toFixed(1)} turnos, ${avgFaints.toFixed(2)} caídos, ultimate máx ${(maxUlt * 100).toFixed(0)}% Vida`);
  check(wins >= 2, `combate cap ${c.id} casi imposible: ${wins}/20 victorias simuladas`);
  if (c.id <= 24) check(maxUlt <= 0.56, `ultimate temprano cap ${c.id} quita ${(maxUlt * 100).toFixed(0)}% de Vida máxima`);
  if (c.id === 3) {
    check(wins >= 14, `cap 3 no parejo: ${wins}/20 victorias`);
    check(avgTurns <= 29, `cap 3 demasiado largo: ${avgTurns.toFixed(1)} turnos medios`);
    check(avgFaints <= 3.6, `cap 3 demasiados caídos: ${avgFaints.toFixed(2)} medios`);
  }
}

// Formas del protagonista concedidas en su momento, máximo SSJ4 en la saga.
// En combate no hay transformarse ni fusionarse por decisión: cada forma es
// una carta aparte y solo un evento guionizado de historia puede cambiarla.
const grantChapter = (cardId) => CHAPTERS.find((c) => c.grantCards.includes(cardId))?.id;
check(grantChapter("hero-ssj") === 12, `hero-ssj en capítulo ${grantChapter("hero-ssj")}`);
check(grantChapter("hero-ssj2") === 22, `hero-ssj2 en capítulo ${grantChapter("hero-ssj2")}`);
check(grantChapter("hero-ssj3") === 30, `hero-ssj3 en capítulo ${grantChapter("hero-ssj3")}`);
check(grantChapter("hero-ssj4") === 41, `hero-ssj4 en capítulo ${grantChapter("hero-ssj4")}`);
for (const c of CHAPTERS) {
  for (const id of c.grantCards) {
    if (c.id <= 60) check(!/^hero-(ssj4-lb|god|blue|ui|ultra|final)/.test(id),
      `forma divina concedida en la Saga 1: ${id} cap ${c.id}`);
    if (c.id < 189) check(!/^hero-(god|blue|ui|ultra|final)/.test(id),
      `ki divino concedido antes de tiempo: ${id} cap ${c.id}`);
    if (c.id < 209) check(id !== "hero-blue", `Blue concedido antes del final cap ${c.id}`);
    check(c.id >= 301 || !/^hero-(blue-evo|ui|ultra|final)/.test(id), `forma sobre Blue antes de tiempo cap ${c.id}: ${id}`);
  }
  for (const f of c.team) {
    if (f.cardId.startsWith("hero-")) {
      const allowed = c.id >= 284 ? ["hero-blue", "hero-blue-evo", "hero-ui-sign", "hero-ultra-ego"] : c.id >= 231 ? ["hero-blue", "hero-blue-evo", "hero-ui-sign"] : c.id >= 208 ? ["hero-god", "hero-blue"] : c.id >= 190 ? ["hero-god"] : ["hero-base", "hero-ssj", "hero-ssj2", "hero-ssj3", "hero-ssj4", "hero-ssj4-lb"];
      check(allowed.includes(f.cardId) && (f.cardId !== "hero-ssj4-lb" || c.id >= 118),
        `protagonista forma fuera de canon cap ${c.id}: ${f.cardId}`);
    }
  }
}
// Glacier aliado cuando se une (capítulo 26) y en el equipo desde la patrulla.
check(CHAPTERS[25].grantCards.includes("glacier"), "Glacier no se concede en el capítulo 26");
check(CHAPTERS.some((c) => c.id >= 40 && c.team.some((f) => f.cardId.startsWith("glacier"))),
  "Glacier nunca pelea como aliado");

// Diálogos: arte existente y género sin barras en ambos géneros.
let lines = 0;
for (const c of CHAPTERS) {
  for (const [sceneIdx, scene] of DIALOGUE[c.id].entries()) {
    for (const line of scene.lines) {
      lines += 1;
      if (line.art) check(CARD_MAP.has(line.art), `arte viñeta inexistente ${line.art} cap ${c.id}`);
      for (const a of line.arts ?? []) check(CARD_MAP.has(a), `arte grupo inexistente ${a} cap ${c.id}`);
      // Consistencia de arte: cada uno con su arte propio, base o su
      // transformación (Lapis/Rudo Súper, Kai Kaio-ken); Kaito (fusión
      // de Kai y Kaio) solo con kaito-fusion hasta separarse en el
      // capítulo 50, y Kai humano con kaito/kaito-kaioken desde ahí
      // (y en el flashback de su muerte, capítulo 4).
      const allowedArt = { Lapis: ["lapis", "lapis-super"], Rudo: ["rudo", "rudo-super"], Kaito: ["kaito-fusion"], Kai: ["kaito", "kaito-kaioken"], "Kaio del Norte": ["kaio-del-norte"], "Voz de Kaio del Norte": ["kaio-del-norte"] }[line.speaker];
      if (allowedArt) check(allowedArt.includes(line.art),
        `arte inconsistente ${line.speaker}: ${line.art} no es ${allowedArt.join("/")} cap ${c.id}`);
      // Tramos Kai/Kaito/Kaio: Kai humano solo en el flashback del cap. 4
      // (antes de fusionarse) y desde la escena 5 del cap. 50 (separados);
      // Kaito fusión en todo el tramo fusionado (caps. 1-50, hasta la
      // escena 4 del 50); Kaio aparte solo en flashback cap. 4 y cap. 50.
      if (line.speaker === "Kai") check(
        (c.id === 4 && sceneIdx >= 2 && sceneIdx <= 4) || c.id > 50 || (c.id === 50 && sceneIdx >= 4),
        `Kai humano fuera de tramo cap ${c.id} escena ${sceneIdx + 1}`);
      if (line.speaker === "Kaito") check(
        c.id < 50 || (c.id === 50 && sceneIdx <= 3) || (c.id === 4 && sceneIdx >= 5),
        `Kaito fusión fuera de tramo cap ${c.id} escena ${sceneIdx + 1}`);
      if (line.speaker.includes("Kaio del Norte")) check(
        (c.id === 4 && sceneIdx >= 2 && sceneIdx <= 4) || c.id === 50 || c.id >= 151,
        `Kaio aparte fuera de tramo cap ${c.id} escena ${sceneIdx + 1}`);
      // Ninguna viñeta con arte de diseño equivocado, hable quien hable.
      if ((line.art === "kaito" || line.art === "kaito-kaioken") && c.id < 151) check(line.speaker === "Kai",
        `arte Kai humano sin Kai cap ${c.id}: ${line.speaker}`);
      if (line.art === "kaito-fusion") check(line.speaker === "Kaito",
        `arte Kaito fusión sin Kaito cap ${c.id}: ${line.speaker}`);
      if (line.art === "kaio-del-norte" && c.id < 151) check(line.speaker.includes("Kaio del Norte"),
        `arte Kaio sin Kaio cap ${c.id}: ${line.speaker}`);
      for (const gender of ["chico", "chica"]) {
        const rendered = renderStoryText(
          `${line.speaker} ${line.note ?? ""} ${line.text}`, "Arcamus", gender);
        check(!/\{[a-z]+\}/.test(rendered),
          `token sin renderizar cap ${c.id} ${gender}`);
        check(!/(^|\s)(el\/la|hijo\/a|nieto\/a|último\/a)(\s|$)/.test(rendered),
          `barra de género cap ${c.id} ${gender}: ${rendered.slice(0, 80)}`);
      }
    }
  }
}
console.log(`diálogos: ${lines} réplicas/narraciones en 308 capítulos`);
check(renderStoryText("{art} {ultimo} {saiyan}, {hijo} de Shallot y {nieto} de Daikon", "A", "chica")
  === "la última saiyana, hija de Shallot y nieta de Daikon", "render género chica");
check(renderStoryText("{art} {ultimo} {saiyan}, {hijo} de Shallot y {nieto} de Daikon", "A", "chico")
  === "el último saiyan, hijo de Shallot y nieto de Daikon", "render género chico");
check(renderStoryText("te quería {vivo}, {nieto} {elegido}", "A", "chica")
  === "te quería viva, nieta elegida", "render vivo/elegido chica");
// Fugas de género fijo referidas a la protagonista en chica.
for (const c of CHAPTERS) for (const scene of DIALOGUE[c.id] ?? []) for (const line of scene.lines) {
  const rendered = renderStoryText(line.text, "Arcamus", "chica");
  check(!/te quería vivo|la última saiyan\b|mi nieto de elección|nieta elegido|amigo de medio mundo/.test(rendered),
    `fuga género chica cap ${c.id}: ${rendered.slice(0, 100)}`);
}

// Banner Personajes Historia: 104 creadas en cada ruta (117 en catálogo
// menos las 13 de la contraparte que ya eres), bloqueado al 60. Saga 2: 23,
// bloqueado hasta completar la Saga 2 (capítulo 120).
const historia = BANNERS.find((b) => b.id === "personajes-historia");
check(!!historia, "falta banner personajes-historia");
check(historia?.name === "Personajes Historia", "nombre del banner");
check(historia?.lockedUntilStory === 60, "banner no bloqueado hasta el capítulo 60");
const pool = bannerPoolForGender(historia, "chica", 210);
check(pool.length === 125, `pool Personajes Historia chica tras Saga 4: ${pool.length} != 125`);
check(bannerPoolForGender(historia, "chico", 210).length === 125, "pool Personajes Historia chico tras Saga 4 != 125");
check(bannerPoolForGender(historia, "chica", 209).length === 113, "Saga 4 filtrada a Personajes Historia antes del 210");
check(bannerPoolForGender(historia, "chica", 149).length === 106, "Saga 3 filtrada a Personajes Historia antes del 150");
check(bannerDescription(historia, 149).includes("106 cartas"), "desc Personajes Historia antes del 150 != 106");
check(bannerDescription(historia, 150).includes("113 cartas"), "desc Personajes Historia tras el 150 != 113");
check(bannerDescription(historia, 210).includes("125 cartas"), "desc Personajes Historia tras el 210 != 125");
const saga3Banner = BANNERS.find((b) => b.id === "saga-3");
check(JSON.stringify(bannerLockProgress(saga3Banner, 120)) === "[0,30]", "progreso Saga 3 en 120 != 0/30");
check(JSON.stringify(bannerLockProgress(saga3Banner, 121)) === "[1,30]", "progreso Saga 3 en 121 != 1/30");
check(JSON.stringify(bannerLockProgress(saga3Banner, 149)) === "[29,30]", "progreso Saga 3 en 149 != 29/30");
check(bannerLockMessage(saga3Banner, 121).includes("1/30 capítulos de la Saga 3"), "mensaje bloqueo Saga 3 no cuenta 0-30");
check(CHAPTERS[82].team.some((f) => f.cardId === "nino-saito"), "cap 83 equipo sin Niño Saito base");
check(!CHAPTERS[82].team.some((f) => f.cardId === "nino-saito-ssj"), "cap 83 equipo ya SSJ: evento muerto");
check(CARDS.length === 295, `catálogo: ${CARDS.length} != 295`);
check(new Set(CARDS.map((c) => c.id)).size === CARDS.length, "IDs de carta duplicados");
check(pool.every((c) => c.origin === "original" && !c.id.startsWith("hero-")),
  "pool Personajes Historia con cartas no creadas o protagonista");
for (const rarity of historia.rates.map(([r]) => r)) {
  check(pool.some((c) => c.rarity === rarity), `banner Historia anuncia ${rarity} sin cartas`);
}
for (const b of BANNERS.filter((x) => !["personajes-historia", "saga-2", "saga-3", "saga-4", "saga-5", "saga-6"].includes(x.id))) {
  check(CARDS.filter(b.pool).some((c) => c.id === "morgana"),
    `los creados han salido del banner ${b.id}`);
  check(CARDS.filter(b.pool).some((c) => c.id === "gomahra-tercer-ojo"),
    `las cartas Saga 2 han salido del banner general ${b.id}`);
}
const saga2 = BANNERS.find((b) => b.id === "saga-2");
check(!!saga2, "falta banner saga-2");
check(saga2?.lockedUntilStory === 120 && saga2?.lockedUntilSaga === 2,
  "banner Saga 2 no bloqueado hasta completar la Saga 2");
const poolSaga2 = CARDS.filter(saga2.pool);
check(poolSaga2.length === 23, `pool Saga 2: ${poolSaga2.length} != 23`);
check(poolSaga2.every((c) => c.origin === "original"), "pool Saga 2 con cartas no creadas");
for (const rarity of saga2.rates.map(([r]) => r)) {
  check(poolSaga2.some((c) => c.rarity === rarity), `banner Saga 2 anuncia ${rarity} sin cartas`);
}
// Shion/Shara: en catálogo 13+13, pero en cada ruta solo sale la opuesta;
// la elegida se funde en hero-* sin duplicar colección/equipo/banners.
for (const [gender, chosen, opposite] of [["chica", "shara", "shion"], ["chico", "shion", "shara"]]) {
  const visible = CARDS.filter((c) => isCardVisibleForGender(c.id, gender));
  check(visible.length === 282, `colección visible ${gender}: ${visible.length} != 282`);
  check(!visible.some((c) => c.id.startsWith(`${chosen}-`)), `${chosen} visible en ruta ${gender}`);
  check(visible.filter((c) => c.id.startsWith(`${opposite}-`)).length === 13,
    `${opposite} no conserva 13 en ruta ${gender}`);
  for (const banner of BANNERS) {
    const bannerPool = bannerPoolForGender(banner, gender, 308);
    check(!bannerPool.some((c) => c.id.startsWith(`${chosen}-`)),
      `${chosen} en banner ${banner.id} ruta ${gender}`);
    if (!["saga-2", "saga-3", "saga-4", "saga-5", "saga-6"].includes(banner.id)) {
      check(bannerPool.filter((c) => c.id.startsWith(`${opposite}-`)).length === 13,
        `${opposite} fuera de banner ${banner.id} ruta ${gender}`);
      check(bannerPool.some((c) => c.id === "yuna") && bannerPool.some((c) => c.id === "yuto"),
        `Yuna/Yuto fuera de banner ${banner.id} ruta ${gender}`);
    }
  }
  const merged = mergeChosenCounterpartOwned([
    { cardId: "hero-ssj", level: 40, xp: 10, dupes: 2, rarityXp: 250, rarityTier: 2,
      equipped: ["hero-ssj-m5"], forgotten: [], pendingLearn: [] },
    { cardId: `${chosen}-ssj`, level: 55, xp: 20, dupes: 5, rarityXp: 700, rarityTier: 4,
      equipped: [`${chosen}-ssj-m15`], forgotten: [`${chosen}-ssj-m5`], pendingLearn: [] },
    { cardId: `${opposite}-ssj`, level: 30, xp: 0, dupes: 0, rarityXp: 0, rarityTier: 0,
      equipped: [`${opposite}-ssj-m5`], forgotten: [], pendingLearn: [] },
  ], gender);
  const hero = merged.find((o) => o.cardId === "hero-ssj");
  check(merged.length === 2 && hero?.level === 55 && hero?.dupes === 5
    && hero?.rarityXp === 700 && hero?.rarityTier === 4
    && hero.equipped.includes("hero-ssj-m15"),
  `fusión contraparte elegida mal en ruta ${gender}`);
  check(canonicalTeamForGender(["hero-ssj", `${chosen}-ssj`, `${opposite}-ssj`], gender)
    .join(",") === `hero-ssj,${opposite}-ssj`, `equipo duplicado en ruta ${gender}`);
}
check(CARDS.some((c) => c.id === "yuna") && CARDS.some((c) => c.id === "yuto"), "faltan Yuna/Yuto");
check(renderStoryText("{hero} y Saito", "NombreViejo", "chico") === "Shion y Saito", "canónico chico");
check(renderStoryText("{hero} y Saito", "NombreViejo", "chica") === "Shara y Saito", "canónico chica");
console.log(`banner Saga 2: ${poolSaga2.length} cartas, bloqueado hasta completar la Saga 2`);
console.log(`banner Personajes Historia: ${pool.length} cartas por ruta, bloqueado hasta capítulo 60`);

// Misiones infinitas: fórmula creciente y migración de logros antiguos.
for (const def of MISSIONS) {
  for (let lvl = 1; lvl < 40; lvl += 1) {
    check(missionGoal(def, lvl + 1) > missionGoal(def, lvl),
      `objetivo no crece ${def.id} nivel ${lvl}`);
    check(missionReward(def, lvl + 1).stones >= missionReward(def, lvl).stones,
      `recompensa no crece ${def.id} nivel ${lvl}`);
  }
}
const torre = MISSIONS.find((m) => m.id === "torre");
const migrated = missionState(torre, 30, ["torre-5", "torre-15"]);
check(migrated.level === 3 && migrated.goal === 25 && migrated.claimable,
  `migración torre: nivel ${migrated.level} objetivo ${migrated.goal}`);
check(migrated.pendingLevels.join(",") === "3", "migración torre: pendientes duplicados");
const chain = allMissionStates(
  { towerFloor: 101, cards: 130, wins: 55, storyChapter: 60, maxLevel: 60 },
  ["torre-5", "coleccion-25", "online-5"]);
check(chain.every((m) => m.pendingLevels.length > 0), "cadena de reclamo total vacía");
console.log("misiones:", chain.map((m) => `${m.def.id} pendientes ${m.pendingLevels.join("+")}`).join(" · "));

// Rebalanceo capítulo 3: Escarcha no tumba de un ultimate a nadie sano del
// equipo recomendado (antes 130-147% de la Vida; ahora tope 55%).
{
  const c = CHAPTERS[2];
  const input = (f) => ({ cardId: f.cardId, level: f.level, boss: f.boss });
  const state = createBattle(c.team.map(input), c.enemies.map(input), 1);
  const escarcha = state.b.fighters[state.b.fighters.length - 1];
  for (const f of state.a.fighters) {
    const est = estimateDamage(escarcha, f, ultimateMove(getCard(escarcha.cardId)));
    check(est.max <= f.maxHp * 0.56,
      `ultimate Escarcha vs ${f.cardId}: ${est.max}/${f.maxHp} Vida`);
    check(!est.canKo, `ultimate Escarcha puede tumbar sano a ${f.cardId}`);
  }
  console.log("cap 3: ultimate de Escarcha sin one-shot contra equipo recomendado");
}

// Flashbacks marcados por escena, presente sin teñir en capítulos mixtos.
for (const [chapterId, sceneIdxs] of Object.entries(FLASHBACK_SCENES)) {
  const scenes = SAGA1_DIALOGUE[chapterId] ?? [];
  for (const sceneIdx of sceneIdxs) {
    check(sceneIdx < scenes.length, `flashback cap ${chapterId} escena ${sceneIdx} inexistente`);
    check(isFlashbackScene(Number(chapterId), sceneIdx, scenes[sceneIdx]?.title),
      `flashback cap ${chapterId} escena ${sceneIdx} no marcado`);
  }
}
for (const [chapterId, sceneIdx] of [[2, 3], [4, 0], [4, 6], [14, 0], [14, 3], [18, 3], [27, 2], [31, 2], [42, 0], [55, 2]]) {
  const scenes = SAGA1_DIALOGUE[chapterId] ?? [];
  check(!isFlashbackScene(chapterId, sceneIdx, scenes[sceneIdx]?.title),
    `presente marcado flashback cap ${chapterId} escena ${sceneIdx}`);
}
console.log("flashbacks: escenas pasadas marcadas, presente sin teñir");

// Falsos positivos de viñeta capítulos 1-4: metáforas no son pelea/muerte.
for (const [chapterId, pattern] of [
  [1, /Puño\. Patada\. Respiración/], [2, /El flashback se cierra/],
  [2, /corazón golpeándole/], [4, /escuchar antes de golpear/],
]) {
  for (const scene of SAGA1_DIALOGUE[chapterId]) {
    for (const line of scene.lines) {
      if (pattern.test(line.text)) {
        const effect = classifyStoryLine(line, { chapterId, sceneTitle: scene.title });
        check(effect.kind !== "pelea", `falso WHAM cap ${chapterId}: ${line.text.slice(0, 60)}`);
      }
    }
  }
}


// Siete errores J.A.R.V.I.S. Saga 2 + auditoría similar.
{
  const byId = Object.fromEntries(CHAPTERS.map((c) => [c.id, c]));
  check(byId[61].scene === "casa", "cap 61 fondo no es casa junto al río");
  check(byId[62].scene === "playa", "cap 62 fondo no es playa");
  check(byId[83].scene === "sala", "cap 83 fondo no es Sala");
  check(byId[120].scene === "capital", "cap 120 fondo no es capital");
  const lines = (id) => SAGA2_DIALOGUE[id].flatMap((sc) => sc.lines).filter((l) => l.speaker !== "Semilla");
  check(lines(62)[0].arts?.includes("kameshi"), "cap 62 viñeta 1 sin Kameshi");
  check(lines(62)[15].arts?.includes("kameshi"), "cap 62 viñeta 16 sin Kameshi");
  check(lines(83).some((l) => l.art === "nino-saito-ssj" || l.arts?.includes("nino-saito-ssj")),
    "cap 83 sin arte Niño Saito SSJ");
  check(byId[83].team[0].cardId === "nino-saito"
    && STORY_BATTLE_EVENTS[83]?.some((e) => e.id === "ch83-saito-ssj" && e.cardId === "nino-saito" && e.toCardId === "nino-saito-ssj"),
    "cap 83 sin base + evento a Niño Saito SSJ");
  // Fondos ilustrados, no bandas CSS: imagen por lugar narrado y tabla de
  // escena a escena para toda la Saga 2.
  for (const scene of ["casa", "playa", "atalaya", "sala", "dojo", "templo", "capital"]) {
    const local = new URL(`../docs/art/scenes/${scene}.webp.txt`, import.meta.url);
    const uiText = readFileSync(new URL("../client/src/ui.tsx", import.meta.url), "utf8");
    check(existsSync(local) || uiText.includes(`assets/scenes/${scene}.webp`),
      `fondo ilustrado ausente: ${scene}`);
  }
  const ui = readFileSync(new URL("../client/src/ui.tsx", import.meta.url), "utf8");
  check(!/css:/.test(ui) && !/linear-gradient\(180deg,#7dd3fc/.test(ui),
    "quedan fondos de bandas CSS en ui.tsx");
  // Bulma y Madre de Aka: arte solo de diálogo, nunca cartas jugables.
  for (const id of ["bulma", "madre-de-aka", "presentadora", "satan-jr", "neva", "giru", "chichi", "gohan-nino", "kibito-joven", "goku-nino-gt", "dende", "dabura", "nailo-joven", "anciano-gimnasio", "anciano-glind", "enfermera", "soldados-parasitados", "anciana-matriarca", "anciana-del-gato", "alma-anciana", "madre-yuna-yuto"]) {
    check(!CARD_MAP.has(id), `${id} no debe ser carta jugable`);
    check(existsSync(new URL(`../docs/art/orig/${id}.webp.txt`, import.meta.url)), `arte diálogo ausente: ${id}`);
    check(existsSync(new URL(`../docs/art/thumb/orig/${id}.webp.txt`, import.meta.url)), `thumb diálogo ausente: ${id}`);
  }
  const reader = readFileSync(new URL("../client/src/story-effects.ts", import.meta.url), "utf8");
  check(reader.includes('Bulma: "dialogo-bulma"') && reader.includes('"Madre de {conyuge}": "dialogo-madre-yuna-yuto"') && reader.includes('"Voz joven": "panzy"'),
    "arte de diálogo sin asignar en story-effects");
  for (let id = 61; id <= 120; id++) {
    check(new RegExp(`\\n  ${id}: \\[`).test(reader), `sin fondo auditado cap ${id}`);
  }
  check(/83: \["sala", "sala", "atalaya"\]/.test(reader), "cap 83 fondos Sala/Sala/Atalaya");
  // Nombre de técnica con complemento: calificativo antes de «de Yuna».
  const yunaMoves = learnset(getCard("yuna")).map((m) => m.name);
  check(!yunaMoves.some((n) => /de Yuna (definitiva|perfeccionada|suprema)/.test(n)),
    `nombre raro de Yuna: ${yunaMoves.join(" | ")}`);
  check(!lines(98).some((l) => l.text.startsWith(". ")), "cap 98 punto suelto");
  check(!lines(98).some((l) => l.arts?.includes("kaito")), "cap 98 Kai haciendo de Kibito");
  check(lines(98)[0].arts?.includes("escaro"), "cap 98 viñeta 1 sin Escaro");
  const last104 = lines(104).at(-1);
  check(last104.arts?.includes("yuna") && last104.arts?.includes("nino-saito"),
    "cap 104 Yuna/Saito no visibles en la última viñeta");
  check(SAGA2_DIALOGUE[120][0].flashback === false, "cap 120 presente marcado flashback");
  check(lines(120)[0].arts?.includes("naraka"), "cap 120 Naraka no visible");
  check(lines(120).at(-1).text.startsWith("SAGA 3"), "cap 120 viñeta final sin SAGA 3");
  for (const [id, pattern] of [
    [61, /pelear y divertirse/], [61, /eco del estadio/],
    [62, /se entrena para vivir mejor/], [64, /comprar sin pelearse/],
    [71, /el estadio explota/], [72, /pelear por sobrevivir/],
    [85, /detrás de cada explosión/], [94, /se partió en dos ecos/],
    [103, /Gohan, niño, llora/], [107, /mira a Goku pelear/],
    [118, /Nadie donó ki/],
  ]) {
    for (const scene of SAGA2_DIALOGUE[id]) for (const line of scene.lines) {
      if (pattern.test(line.text)) {
        const fx = classifyStoryLine(line, { chapterId: id, sceneTitle: scene.title });
        check(!["pelea", "impacto", "explosion"].includes(fx.kind),
          `efecto tranquilo cap ${id}: ${line.text.slice(0, 60)}`);
      }
    }
  }
  // Combate 63: asalto contenido parejo y ultimate imposible de apertura.
  check(byId[63].enemies[0].cardId === "yuna" && byId[63].team.length === byId[63].enemies.length,
    "cap 63 no es el asalto contenido y parejo contra Yuna");
  const st = createBattle(byId[63].team, byId[63].enemies, 1);
  for (const f of [...st.a.fighters, ...st.b.fighters]) {
    f.ki = f.maxKi;
    check(!canUltimate(f), `ultimate de apertura disponible: ${f.cardId}`);
  }
  console.log("siete errores Saga 2: fondos, artes, presente, SAGA 3 y ultimate de apertura OK");
}

// Markdown visible y rótulo FLASHBACK sin tapar placas de nombre.
{
  let visible = 0;
  for (const [id, scenes] of Object.entries(DIALOGUE)) {
    for (const scene of scenes) {
      check(!scene.title.includes("*"), `asterisco en título cap ${id}: ${scene.title}`);
      for (const line of scene.lines) {
        if (line.speaker === "Semilla") continue;
        visible++;
        check(!line.text.includes("*") && !line.speaker.includes("*"),
          `asterisco visible cap ${id}: ${line.text.slice(0, 70)}`);
        // Encabezados y notas de tokens son meta: el lector los filtra.
        check(!line.text.includes("Niño Saito") && !line.speaker.includes("Niño Saito"),
          `Niño Saito en historia cap ${id} (solo nombre de carta): ${line.text.slice(0, 70)}`);
      }
    }
  }
  const reader = readFileSync(new URL("../client/src/MangaReader.tsx", import.meta.url), "utf8");
  const effects = readFileSync(new URL("../client/src/story-effects.ts", import.meta.url), "utf8");
  check(/cleanVisibleText/.test(effects), "story-effects sin limpieza de markdown visible");
  check(/absolute bottom-16 left-3[^"]*FLASHBACK|FLASHBACK/.test(reader)
    && /bottom-16 left-3/.test(reader) && !/bottom-2 left-3/.test(reader),
    "rótulo FLASHBACK sigue abajo del todo tapando placas");
  check(!CHAPTERS.some((c) => c.title.includes("Niño Saito")),
    "Niño Saito en título de capítulo (solo nombre de carta)");
  check(getCard("nino-saito").name === "Niño Saito"
    && getCard("nino-saito-ssj").name === "Niño Saito",
    "la carta debe seguir llamándose Niño Saito");
  check(SPOUSE_BY_GENDER.chico?.name === "Yuna" && SPOUSE_BY_GENDER.chica?.name === "Yuto",
    "cónyuge: Yuna con chico, Yuto con chica");
  check(renderStoryText("{conyuge}", "Prueba", "chico") === "Yuna"
    && renderStoryText("{conyuge}", "Prueba", "chica") === "Yuto"
    && renderStoryText("{conyugeTitulo}", "Prueba", "chica") === "marido",
    "tokens de cónyuge no resuelven");
  // Ruta chica: Yuto en viñetas, sin Yuna ni mamá-cónyuge; Saito papá/mamá.
  const rutaChica = [...Object.values(SAGA2_DIALOGUE), ...Object.values(SAGA4_DIALOGUE)].flatMap((sc) => sc)
    .flatMap((sc) => sc.lines).filter((l) => l.speaker !== "Semilla")
    .map((l) => renderStoryText(`${l.speaker}: ${l.text}`, "Prueba", "chica"));
  check(!rutaChica.some((t) => /\bYuna\b/.test(t)), "ruta chica con Yuna en viñetas");
  check(rutaChica.some((t) => t.startsWith("Yuto:")), "ruta chica sin Yuto hablando");
  check(renderStoryText("Saito, con tu madre. ¡Protejo, mamá! {hero} es tu {padre}.", "Prueba", "chica")
    === "Saito, con tu padre. ¡Protejo, papá! Shara es tu mamá.",
    "mamá/papá de Saito en ruta chica");
  const yuto = getCard("yuto"), yuna = getCard("yuna");
  check(yuto.rarity === yuna.rarity && yuto.type === yuna.type
    && yuto.power === yuna.power && yuto.archetype === yuna.archetype,
    "carta Yuto no equivale a Yuna en rareza/tipo/poder/arquetipo");
  for (const banner of BANNERS) {
    if (banner.id === "saga-2") check(banner.pool(yuto) && banner.pool(yuna), "Yuto/Yuna fuera de banner Saga 2");
    if (banner.id === "personajes-historia") check(banner.pool(yuto), "Yuto fuera de Personajes Historia");
  }
  console.log(`markdown visible: ${visible} líneas sin asteriscos; rótulo FLASHBACK sobre las placas; Saito a secas en historia`);
}

// Doble contraparte, elección sin scroll, moneda inicial y viñetas 73/104.
{
  const read = (rel) => readFileSync(new URL(rel, import.meta.url), "utf8");
  const app = read("../client/src/App.tsx");
  const reader = read("../client/src/MangaReader.tsx");
  const localApi = read("../web/src/local-api.ts");
  const actions = read("../server/src/actions.ts");
  check(/h-dvh max-h-dvh overflow-hidden/.test(app)
    && /grid-rows-\[auto_auto_minmax\(0,1fr\)_auto_auto\]/.test(app)
    && /safe-area-inset-bottom/.test(app),
    "elección protagonista sin layout dvh/safe-area sin scroll");
  check(app.includes("Empiezas con tu carta, 0 gemas y 0 zeni."),
    "onboarding no anuncia 0 gemas y 0 zeni");
  check(!/zeni \+= 500000|stones \+= 3000|zeni = 500000|stones = 3000/.test(localApi),
    "web sigue regalando moneda inicial");
  check(!/profiles\.zeni\} \+ 500000|profiles\.stones\} \+ 3000|zeni: 500000, stones: 3000/.test(actions),
    "servidor sigue regalando moneda inicial");
  check(/pb-8/.test(reader) && reader.includes("Toca para seguir"),
    "viñetas de grupo sin reserva inferior: Toca para seguir puede tapar placas");
  const cap73 = SAGA2_DIALOGUE[73].flatMap((sc) => sc.lines);
  const cap73Chica = cap73.map((l) => renderStoryText(`${l.speaker}: ${l.text}`, null, "chica")).join("\n");
  check(!/¿Enfadada de verdad|un compañera|una humana profesional|leyenda saiyan del planeta|ella toca el suelo/.test(cap73Chica),
    "cap 73 ruta Yuto/Shara con fugas de género");
  check(cap73.some((l) => l.arts?.includes("yuna") && l.arts?.includes("hero-base")),
    "cap 73 sin Yuto/Yuna y protagonista visibles juntos");
  const madrePadre = SAGA2_DIALOGUE[78].flatMap((sc) => sc.lines)
    .find((l) => l.text.includes("Si tu madre y tu {padre}"));
  check(madrePadre?.arts?.includes("yuna") && madrePadre.arts.includes("hero-base"),
    "viñeta tu madre/padre sin cónyuge y protagonista visibles");
  check(renderStoryText(madrePadre.text, null, "chica")
    === "Puedes. Si tu padre y tu mamá están de acuerdo.",
    "viñeta tu madre/padre mal renderizada en ruta chica");
  console.log("doble contraparte, elección dvh, moneda 0 y viñetas 73/78/104 OK");
}

// Saga 3: Naraka no es el contenedor, Vexal/Bront en historia, medición
// guionizada y pools sin filtrar antes del capítulo 150.
{
  const saga3Text = Object.values(SAGA3_DIALOGUE).flatMap((sc) => sc)
    .flatMap((sc) => sc.lines).map((l) => `${l.speaker}: ${l.text}`).join("\n");
  check(!/contenedor del Ojo|contenido en mí|conteniendo el Ojo|Ojo duerme dentro de mí/.test(saga3Text),
    "Naraka sigue convertido en contenedor del Ojo");
  check(/Vexal:/.test(saga3Text) && /Bront:/.test(saga3Text), "Vexal/Bront no aparecen en la historia");
  check(!CHAPTERS[148].grantCards.includes("kael"), "Kael regalado en el capítulo 149");
  check(CHAPTERS[133].noBattle === true, "cap 134 sigue con combate desalineado");
  for (const id of [146, 147, 148]) {
    const c = CHAPTERS[id - 1];
    check(c.measurementTurns === 6 && c.enemies[0].cardId === "kael" && c.enemies[0].level >= 125,
      `medición cap ${id} no guionizada o Kael flojo`);
  }
  const saga3 = BANNERS.find((b) => b.id === "saga-3");
  check(saga3?.lockedUntilStory === 150 && bannerPoolForGender(saga3, "chico", 149).length === 7,
    "banner Saga 3 no bloqueado hasta 150 o pool != 7");
  for (const b of BANNERS.filter((x) => x.id !== "saga-3")) {
    check(!bannerPoolForGender(b, "chico", 149).some((c) => c.id === "kael"),
      `Kael filtrado a ${b.id} antes del 150`);
  }
  console.log("Saga 3: Naraka/Ojo, Vexal/Bront, medición y pools OK");
}

// Saga 4: canon, banner, Blue solo final, ancla al final, Morgana muere.
{
  const saga4Text = Object.entries(SAGA4_DIALOGUE).map(([id, scenes]) => scenes.flatMap((sc) => sc.lines).map((l) => `${id} ${l.speaker}: ${l.text}`).join("\n")).join("\n");
  const before203 = Object.entries(SAGA4_DIALOGUE).filter(([id]) => Number(id) < 203).flatMap(([, scenes]) => scenes.flatMap((sc) => sc.lines.map((l) => l.text))).join("\n");
  check(!/\bancla\b/i.test(before203), "secreto ancla revelado antes del capítulo 203");
  check(/ancla/.test(saga4Text) && /Jiren/.test(saga4Text), "falta ancla/Jiren en Saga 4");
  check(!CHAPTERS.some((c) => c.id < 208 && [...c.team, ...c.enemies].some((f) => f.cardId === "hero-blue")), "hero-blue en combate antes de la batalla final");
  check(CHAPTERS[207].team.some((f) => f.cardId === "hero-god"), "cap 208 no empieza en God para evento Blue");
  check(STORY_BATTLE_EVENTS[208]?.some((e) => e.toCardId === "hero-blue"), "sin evento Blue cap 208");
  check(STORY_BATTLE_EVENTS[189]?.some((e) => e.toCardId === "hero-god"), "sin evento God cap 189");
  check(STORY_BATTLE_EVENTS[177]?.some((e) => e.toCardId === "naraka-potencial"), "sin evento Naraka Potencial");
  check(STORY_BATTLE_EVENTS[179]?.some((e) => e.toCardId === "nailaro" && e.partnerCardId === "escaro"), "sin fusión Nailaro");
  check(STORY_BATTLE_EVENTS[194]?.some((e) => e.toCardId === "glacier-dorado"), "sin evento Golden Glacier");
  check(CHAPTERS[197].team.some((f) => f.cardId === "kael") && CHAPTERS[197].enemies.some((f) => f.cardId === "glacier-dorado"), "cap 198 Kael vs Glacier Golden ausente");
  check(/Kael gana|has perdido/.test(saga4Text) && /dejarte vivo|dejó vivo|No voy a acabar contigo/.test(saga4Text), "Kael no gana dejando vivo a Glacier");
  check(/Morgana ha muerto|Muere de verdad, Morgana/.test(saga4Text), "Morgana no muere de verdad");
  check(saga4Text.includes("Es el momento del exterminio") && saga4Text.includes("Black Glacier"), "falta teaser Black Glacier");
  check(!CHAPTERS.some((c) => c.id >= 151 && c.team.some((f) => f.cardId.startsWith("biru"))), "Biru ayuda en equipo Saga 4");
  const saga4 = BANNERS.find((b) => b.id === "saga-4");
  check(saga4?.lockedUntilStory === 210 && saga4?.lockedUntilSaga === 4, "banner Saga 4 no bloqueado hasta 210");
  check(bannerPoolForGender(saga4, "chico", 209).length === 12, "pool Saga 4 != 12");
  check(saga4.cost1 === 10 && saga4.cost10 === 100, "banner Saga 4 no es 10/100");
  check(saga4.rates.reduce((s, [, w]) => s + w, 0) === 100, "tasas Saga 4 no suman 100");
  for (const [rarity] of saga4.rates) check(bannerPoolForGender(saga4, "chico", 210).some((c) => c.rarity === rarity), `Saga 4 anuncia ${rarity} sin cartas`);
  check(JSON.stringify(bannerLockProgress(saga4, 150)) === "[0,60]", "progreso Saga 4 en 150 != 0/60");
  check(JSON.stringify(bannerLockProgress(saga4, 209)) === "[59,60]", "progreso Saga 4 en 209 != 59/60");
  for (const b of BANNERS.filter((x) => x.id !== "saga-4")) {
    check(!bannerPoolForGender(b, "chico", 209).some((c) => c.id === "morgana-divina"), `Morgana divina filtrada a ${b.id} antes del 210`);
  }
  console.log("Saga 4: ancla, God/Blue, Golden, Morgana muere, banner y pools OK");
}

if (errors.length) {
  console.error(`\n${errors.length} errores:`);
  for (const e of errors) console.error(" -", e);
  process.exit(1);
}
console.log("\nValidación Sagas 1 a 6 OK: 308 capítulos, dificultad pareja, banner y misiones correctos.");
