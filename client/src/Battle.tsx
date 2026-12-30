import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUp, Heart, Repeat, Shield, Sparkles, Star, Swords, Zap } from "lucide-react";
import {
  activeFighter, canUltimate, equippedMoves, estimateDamage, fighterCard, fighterName,
  isBigSpend, statusChance,
  type BattleEvent, type BattleState, type Choice, type Difficulty, type Fighter, type TeamState,
} from "../../server/src/engine";
import { api, type ApiResponse } from "./api";

export type PveRewards = NonNullable<ApiResponse<typeof api, "pveMove">["rewards"]>;
import { effectiveRarity, typeMultiplier, ultimateMove } from "../../server/src/catalog";
import type { SceneId } from "../../server/src/story";
import { music } from "./music";
import { CharacterArt, RarityBadge, SceneBg, TypeEmblem, epicNameSize } from "./ui";

// HUD compacto alineado con su sprite: rival arriba a la derecha y jugador
// abajo a la izquierda, desplazados para no tapar cabeza ni cuerpo.
function Plate({ fighter, team, align }: { fighter: Fighter; team: TeamState; align: "left" | "right" }) {
  const card = fighterCard(fighter);
  const name = fighterName(fighter);
  const hpPct = Math.max(0, Math.min(100, (fighter.hp / Math.max(1, fighter.maxHp)) * 100));
  const kiPct = Math.max(0, Math.min(100, (fighter.ki / Math.max(1, fighter.maxKi)) * 100));
  return (
    <div className={`w-[48%] max-w-[212px] lg:max-w-[260px] rounded-2xl bg-black/55 p-2 ring-1 ring-white/30 backdrop-blur-md ${align === "right" ? "ml-auto" : ""}`}
      style={{ boxShadow: "0 8px 22px rgba(0,0,0,.55)" }}>
      <div className={`flex items-start gap-1.5 ${align === "right" ? "flex-row-reverse text-right" : ""}`}>
        <TypeEmblem type={card.type} size={26} />
        <div className="min-w-0 flex-1">
          <p className="font-display epic-name leading-[1.0] text-white" style={{ fontSize: epicNameSize(name, 19) }}>
            {name}
          </p>
          <p className={`flex flex-wrap items-center gap-1 text-[11px] font-bold leading-tight text-orange-200 ${align === "right" ? "justify-end" : ""}`}>
            Nv {fighter.level}
            <RarityBadge rarity={effectiveRarity(card, fighter.rarityTier)} tier={fighter.rarityTier} size={10} />
          </p>
        </div>
      </div>
      <div className="mt-1.5">
        <div className="flex justify-between text-[10px] font-bold leading-none text-white/90">
          <span>Vida</span><span>{Math.round(fighter.hp)} / {Math.round(fighter.maxHp)}</span>
        </div>
        <div className="mt-0.5 h-2.5 overflow-hidden rounded-full bg-black/70 ring-1 ring-white/25">
          <div className={`h-full rounded-full transition-all duration-700 ${hpPct > 35 ? "bg-gradient-to-r from-emerald-500 to-emerald-300" : "bg-gradient-to-r from-red-600 to-red-400"}`}
            style={{ width: `${hpPct}%` }} />
        </div>
        <div className="mt-1 flex justify-between text-[10px] font-bold leading-none text-white/90">
          <span>Ki</span><span>{Math.round(fighter.ki)} / {Math.round(fighter.maxKi)}</span>
        </div>
        <div className="mt-0.5 h-2 overflow-hidden rounded-full bg-black/70 ring-1 ring-white/25">
          <div className="h-full rounded-full bg-gradient-to-r from-sky-600 to-cyan-300 transition-all duration-700" style={{ width: `${kiPct}%` }} />
        </div>
      </div>
      <div className={`mt-1.5 flex items-center gap-1 ${align === "right" ? "justify-end" : ""}`} aria-label="Equipo y ultimates">
        {team.fighters.map((f, i) => (
          <span key={i} title={`${fighterName(f)}${canUltimate(f) ? " · ultimate listo (Ki ≥80%)" : " · ultimate sin Ki suficiente"}`}
            className={`flex h-4 w-4 items-center justify-center rounded-full border text-[9px] ${
              f.fainted ? "border-red-400 bg-red-800 text-red-200"
              : i === team.active ? "border-yellow-200 bg-yellow-400 text-yellow-900"
              : "border-emerald-300 bg-emerald-600 text-white"}`}>
            {canUltimate(f) ? "★" : "·"}
          </span>
        ))}
        {(fighter.atkStage !== 0 || fighter.defStage !== 0 || fighter.spdStage !== 0 || fighter.stunned) && (
          <span className="ml-1 text-[10px] font-bold text-yellow-200">
            {fighter.atkStage !== 0 && `ATQ ${fighter.atkStage > 0 ? "+" : ""}${fighter.atkStage} `}
            {fighter.defStage !== 0 && `DEF ${fighter.defStage > 0 ? "+" : ""}${fighter.defStage} `}
            {fighter.spdStage !== 0 && `VEL ${fighter.spdStage > 0 ? "+" : ""}${fighter.spdStage} `}
            {fighter.stunned && "Aturdido"}
          </span>
        )}
      </div>
      {((fighter.boss ?? false) || fighter.status || (fighter.combo ?? 0) >= 2
        || (fighter.exposedTurns ?? 0) > 0 || fighter.guard) && (
        <div className={`mt-1 flex flex-wrap gap-1 ${align === "right" ? "justify-end" : ""}`}>
          {(fighter.boss ?? false) && (
            <span className="rounded-full bg-red-700 px-1.5 py-px text-[10px] font-black text-white ring-1 ring-red-300/60">
              JEFE · FASE {fighter.phase ?? 1}
            </span>
          )}
          {fighter.status === "quemadura" && (
            <span className="rounded-full bg-orange-600 px-1.5 py-px text-[10px] font-black text-white">🔥 Quemadura {fighter.statusTurns}t</span>
          )}
          {fighter.status === "paralisis" && (
            <span className="rounded-full bg-yellow-500 px-1.5 py-px text-[10px] font-black text-yellow-950">⚡ Parálisis {fighter.statusTurns}t</span>
          )}
          {(fighter.combo ?? 0) >= 2 && (
            <span className="rounded-full bg-fuchsia-700 px-1.5 py-px text-[10px] font-black text-white">
              Combo ×{fighter.combo} (+{Math.min(5, fighter.combo) * 4}%)
            </span>
          )}
          {(fighter.exposedTurns ?? 0) > 0 && (
            <span className="anim-aura rounded-full bg-red-600 px-1.5 py-px text-[10px] font-black text-white">⚠ Expuesto</span>
          )}
          {fighter.guard && (
            <span className="rounded-full bg-sky-700 px-1.5 py-px text-[10px] font-black text-white">🛡 Guardia</span>
          )}
        </div>
      )}
    </div>
  );
}

// Pausas dramáticas: cada evento dura lo que merece (ultimate y fases, más).
const FX_MS: Record<string, number> = {
  ultimate: 1550, phase: 1650, storyEvent: 1750, faint: 1250, counter: 1100,
  status: 1000, ki: 920, charge: 920, heal: 900, stun: 900, dodge: 860,
  fisico: 840, switch: 820, buff: 800, debuff: 800, miss: 800, guard: 760, apoyo: 800,
};
const fxMs = (e?: BattleEvent) => FX_MS[e?.kind ?? ""] ?? 840;

export function Arena({ state, mySide, scene = "torneo", onChoice, onAbandon, busy, waitingText }: {
  state: BattleState; mySide: "a" | "b"; scene?: SceneId;
  onChoice?: (choice: Choice) => void; onAbandon?: () => void; busy?: boolean; waitingText?: string;
}) {
  const [menu, setMenu] = useState<"main" | "attack" | "defense" | "switch">("main");
  const [sel, setSel] = useState("attack");
  const [fxIdx, setFxIdx] = useState(-1);
  const seenTurn = useRef<string>("");
  const me = state[mySide];
  const foeSide = mySide === "a" ? "b" : "a";
  const foe = state[foeSide];
  const myFighter = activeFighter(me);
  const foeFighter = activeFighter(foe);
  const events: BattleEvent[] = state.events ?? [];
  const fxKey = `${state.turn}-${state.log.length}-${events.map((e) => e.kind + (e.dmg ?? "")).join(",")}`;

  // Reproduce los eventos del turno uno a uno, con pausa dramática según
  // la importancia de cada momento (ultimate, fase de jefe, caída…).
  useEffect(() => {
    if (seenTurn.current === fxKey) return;
    seenTurn.current = fxKey;
    if (events.length === 0) { setFxIdx(-1); return; }
    let i = 0;
    let timer: ReturnType<typeof setTimeout>;
    const play = () => {
      setFxIdx(i);
      music.sfx(events[i]!.kind === "apoyo" ? "buff" : events[i]!.kind);
      timer = setTimeout(() => {
        i += 1;
        if (i >= events.length) { setFxIdx(-1); return; }
        play();
      }, fxMs(events[i]));
    };
    play();
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fxKey]);

  // Antes de que arranque la animación de un turno nuevo, mostrar ya el
  // primer evento: si no, un fotograma enseñaba la Vida final del turno
  // (con el daño rival ya restado) sobre tu acción de cargar/defender/etc.
  const pendingFx = seenTurn.current !== fxKey && events.length > 0;
  const displayFxIdx = pendingFx ? 0 : fxIdx;
  const fx = displayFxIdx >= 0 ? events[displayFxIdx] : undefined;
  const animating = displayFxIdx >= 0;
  // Vida mostrada = foto tras el evento en pantalla, no la final del turno.
  const shownFighter = (fighter: Fighter, side: "a" | "b"): Fighter => {
    const v = fx?.vitals?.[side];
    let shown = v ? { ...fighter, hp: v.hp, maxHp: v.maxHp, ki: v.ki ?? fighter.ki, maxKi: v.maxKi ?? fighter.maxKi } : fighter;
    // Evento de historia aún por reproducir: se ve la forma anterior hasta
    // que la viñeta del evento cambia el arte a la forma/fusión nueva.
    if (displayFxIdx >= 0) {
      const upcoming = events.slice(displayFxIdx).find(
        (e) => e.kind === "storyEvent" && e.side === side && e.fromCardId);
      const current = events[displayFxIdx];
      if (upcoming && current !== upcoming && fighter.cardId === upcoming.toCardId) {
        shown = { ...shown, cardId: upcoming.fromCardId! };
      }
    }
    return shown;
  };
  const shownLog = fx?.logUpTo !== undefined ? state.log.slice(0, fx.logUpTo) : state.log;
  const mustSwitch = state.pendingSwitch === mySide;
  const canAct = !!onChoice && !state.winner && !busy && !waitingText && !animating;
  const moves = equippedMoves(myFighter);
  const ult = ultimateMove(fighterCard(myFighter));
  const choose = (c: Choice) => { setMenu("main"); onChoice?.(c); };

  const fighterAnim = (side: "a" | "b", isFoe: boolean): string => {
    const fighter = side === mySide ? myFighter : foeFighter;
    if (fighter.fainted) return "anim-faint";
    if (!fx) return "anim-floaty";
    const actor = fx.side === side;
    const target = fx.side !== side;
    if (actor) {
      const mn = (fx.moveName ?? "").toLowerCase();
      if (/teletransporte|transmisión|desaparece/.test(mn)) return "anim-teleport";
      if (/ráfaga|rafaga|ametralladora|lluvia|barrage/.test(mn)) return "anim-barrage";
      if (fx.kind === "fisico" || fx.kind === "counter") return isFoe ? "anim-lunge-l" : "anim-lunge-r";
      if (fx.kind === "ki" || fx.kind === "ultimate") return "anim-ult-zoom";
      if (fx.kind === "storyEvent" || fx.kind === "phase") return "anim-manga-pop";
      if (fx.kind === "switch") return isFoe ? "anim-switch-in-foe" : "anim-switch-in";
      if (fx.kind === "dodge") return isFoe ? "anim-lunge-r" : "anim-lunge-l";
      if (fx.kind === "stun" || fx.kind === "status") return "anim-shake";
      return "";
    }
    if (target && (fx.kind === "fisico" || fx.kind === "ki" || fx.kind === "ultimate" || fx.kind === "counter")) {
      return "anim-hit";
    }
    return "";
  };

  const fxOverlay = (side: "a" | "b") => {
    if (!fx) return null;
    const actor = fx.side === side;
    const target = fx.side !== side;
    return (
      <>
        {actor && (fx.kind === "charge" || fx.kind === "storyEvent" || fx.kind === "ultimate") && (
          <>
            <span className="anim-charge-ring absolute left-1/2 top-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-sky-300/90" aria-hidden />
            <span className="anim-charge-ring absolute left-1/2 top-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-yellow-300/80" style={{ animationDelay: "0.18s" }} aria-hidden />
          </>
        )}
        {actor && fx.kind === "heal" && (
          <span className="anim-heal dmg-text absolute left-1/2 top-4 -translate-x-1/2 whitespace-nowrap text-center font-display text-3xl text-emerald-300">
            +{fx.heal} <Heart className="inline" size={20} />
          </span>
        )}
        {actor && fx.kind === "buff" && (
          <span className="anim-buff absolute left-1/2 top-4 -translate-x-1/2 text-yellow-300 drop-shadow-[0_2px_2px_rgba(0,0,0,.8)]">
            <ArrowUp size={36} strokeWidth={3} />
          </span>
        )}
        {target && fx.kind === "debuff" && (
          <span className="anim-debuff absolute left-1/2 top-4 -translate-x-1/2 text-fuchsia-300 drop-shadow-[0_2px_2px_rgba(0,0,0,.8)]">
            <ArrowDown size={36} strokeWidth={3} />
          </span>
        )}
        {target && fx.dmg !== undefined && (
          <span className={`anim-dmg dmg-text absolute left-1/2 top-2 z-40 -translate-x-1/2 whitespace-nowrap font-display ${fx.crit ? "text-5xl text-yellow-300" : "text-4xl text-white"}`}>
            -{fx.dmg}{fx.crit ? " ¡CRÍTICO!" : ""}
          </span>
        )}
        {target && (fx.kind === "fisico" || fx.kind === "ki" || fx.kind === "ultimate") && (
          <>
            <span aria-hidden className="anim-impact absolute left-1/2 top-[38%] z-30 h-36 w-36 -translate-x-1/2 -translate-y-1/2"
              style={{ background: "repeating-conic-gradient(from 0deg, rgba(255,236,170,.95) 0deg 9deg, transparent 9deg 24deg)", borderRadius: "50%", filter: "blur(1px) drop-shadow(0 0 18px rgba(255,170,0,.9))" }} />
            <span aria-hidden className="anim-speed-lines absolute inset-0 z-20"
              style={{ background: "repeating-conic-gradient(from -90deg at 50% 45%, rgba(255,255,255,.35) 0deg 2deg, transparent 2deg 10deg)" }} />
          </>
        )}
        {actor && (fx.kind === "charge" || fx.kind === "storyEvent" || fx.kind === "ultimate") && (
          <>
            <span aria-hidden className="anim-aura-flames absolute bottom-0 left-1/2 z-0 h-[92%] w-[88%] -translate-x-1/2"
              style={{ background: `radial-gradient(52% 68% at 50% 78%, rgba(255,240,180,.95), ${fx.kind === "storyEvent" ? "rgba(250,204,21,.8)" : "rgba(56,189,248,.7)"} 48%, transparent 74%)`, filter: "blur(7px)", borderRadius: "50% 50% 46% 46% / 62% 62% 34% 34%" }} />
            {[18, 34, 50, 66, 82].map((x, i) => (
              <span key={x} aria-hidden className="anim-ki-particle absolute bottom-[8%] z-20 rounded-full"
                style={{ left: `${x}%`, width: 7, height: 7, animationDelay: `${i * 0.11}s`,
                  background: "radial-gradient(circle,#fffbe6,#fbbf24 70%,transparent)", boxShadow: "0 0 10px 3px rgba(251,191,36,.9)" }} />
            ))}
          </>
        )}
        {target && fx.kind === "miss" && (
          <span className="anim-dmg dmg-text absolute left-1/2 top-2 z-40 -translate-x-1/2 whitespace-nowrap font-display text-3xl text-sky-200">
            ¡Falla!
          </span>
        )}
        {actor && fx.kind === "guard" && (
          <span aria-hidden className="anim-pop absolute left-1/2 top-[34%] z-30 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-sky-300/90 bg-sky-400/20"
            style={{ boxShadow: "0 0 30px rgba(56,189,248,.8), inset 0 0 26px rgba(56,189,248,.55)" }}>
            <Shield size={44} className="text-sky-100" />
          </span>
        )}
        {actor && fx.kind === "status" && fx.dmg !== undefined && (
          <span className="anim-dmg dmg-text absolute left-1/2 top-2 z-40 -translate-x-1/2 whitespace-nowrap font-display text-3xl text-orange-300">
            🔥 -{fx.dmg}
          </span>
        )}
        {target && fx.dmg !== undefined && fx.mult !== undefined && fx.mult !== 1 && (
          <span className={`anim-dmg absolute left-1/2 top-14 z-40 -translate-x-1/2 whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-black text-white ${fx.mult > 1 ? "bg-emerald-600" : "bg-red-700"}`}>
            {fx.mult > 1 ? "▲ Muy eficaz ×1,65" : "▼ Poco eficaz ×0,6"}
          </span>
        )}
      </>
    );
  };

  return (
    <div className="relative h-[calc(100dvh-0.5rem)] overflow-hidden">
      {/* Escenario a pantalla: personajes grandes y enteros, HUD en esquinas */}
      <div className={`relative overflow-hidden rounded-3xl ring-2 ring-white/25 ${fx?.kind === "ultimate" ? "anim-screen-shake" : ""}`}
        style={{ boxShadow: "0 18px 40px rgba(0,0,0,.6)" }}>
        <SceneBg scene={scene} blur={false} />
        {(fx?.kind === "ultimate" || fx?.kind === "phase" || fx?.kind === "storyEvent") && <div className="absolute inset-0 bg-black/45" aria-hidden />}
        {(fx?.kind === "storyEvent" || fx?.kind === "ultimate" || fx?.kind === "phase") && (
          <div aria-hidden className="anim-flash pointer-events-none absolute inset-0 z-30 bg-white" />
        )}
        <div className="relative h-[calc(100dvh-0.5rem)]">
          {/* Rival: sprite y HUD arriba a la derecha */}
          <div className="absolute right-2 top-2 z-20 w-full">
            <Plate fighter={shownFighter(foeFighter, foeSide)} team={foe} align="right" />
          </div>
          <div className="absolute right-0 top-[31%] z-10 h-[43%] w-[52%] lg:w-[46%]">
            <div className="relative h-full">
              <CharacterArt key={shownFighter(foeFighter, foeSide).cardId + foe.active} card={fighterCard(shownFighter(foeFighter, foeSide))}
                displayName={fighterName(foeFighter)} rarityTier={foeFighter.rarityTier} showLabel={false}
                className={`h-full w-full ${fighterAnim(foeSide, true)}`} />
              {fxOverlay(foeSide)}
            </div>
            <div className="mx-auto -mt-2 h-3.5 w-3/5 rounded-[50%] bg-black/55 blur-[4px]" aria-hidden />
          </div>
          {/* Tu luchador: sprite y HUD abajo a la izquierda */}
          <div className="absolute bottom-[17%] left-0 z-10 h-[58%] w-[58%] lg:w-[50%]">
            <div className="relative h-full">
              <CharacterArt key={shownFighter(myFighter, mySide).cardId + me.active} card={fighterCard(shownFighter(myFighter, mySide))}
                displayName={fighterName(myFighter)} rarityTier={myFighter.rarityTier} showLabel={false}
                className={`h-full w-full ${fighterAnim(mySide, false)}`} />
              {fxOverlay(mySide)}
            </div>
            <div className="mx-auto -mt-2 h-4 w-3/5 rounded-[50%] bg-black/55 blur-[4px]" aria-hidden />
          </div>
          <div className="absolute bottom-2 left-2 z-20 w-full">
            <Plate fighter={shownFighter(myFighter, mySide)} team={me} align="left" />
          </div>
          {/* Proyectil de Ki */}
          {fx && (fx.kind === "ki" || fx.kind === "ultimate") && (() => {
            const mn = (fx.moveName ?? "").toLowerCase();
            const mine = fx.side === mySide;
            if (/disco|kienz|destructo/.test(mn)) return (
              <span aria-hidden className={`absolute z-30 rounded-full ${mine ? "anim-disc left-[24%] top-[56%]" : "anim-disc-l right-[24%] top-[30%]"}`}
                style={{ width: 54, height: 54, background: "radial-gradient(circle,#fff 0 18%,#fde68a 35%,#f59e0b 70%,transparent 72%)", boxShadow: "0 0 30px 8px rgba(245,158,11,.9)" }} />
            );
            if (/kame|galick|final|cañón|canon|onda|rayo|haz|makank|special beam/.test(mn) || fx.kind === "ultimate") return (
              <span aria-hidden className={`absolute z-30 h-10 rounded-full ${mine ? "anim-beam-shot left-[22%] top-[52%] w-[58%]" : "anim-beam-shot-r right-[22%] top-[28%] w-[58%]"}`}
                style={{ background: "linear-gradient(90deg,#fff,#7dd3fc 35%,#2563eb 80%,transparent)", boxShadow: "0 0 34px 12px rgba(56,189,248,.9)", transform: mine ? "rotate(-14deg)" : "rotate(180deg)" }} />
            );
            return (
              <span aria-hidden className={`absolute z-30 rounded-full ${mine ? "anim-blast-foe left-[24%] top-[56%]" : "anim-blast-me right-[24%] top-[30%]"}`}
                style={{ width: 44, height: 44, background: "radial-gradient(circle at 40% 35%, #ffffff, #7dd3fc 45%, #2563eb 80%)", boxShadow: "0 0 32px 10px rgba(56,189,248,.9)" }} />
            );
          })()}
          {fx?.kind === "ultimate" && (
            <div aria-hidden className="anim-ult-cutin absolute inset-x-0 top-[38%] z-40 bg-gradient-to-r from-fuchsia-700 via-orange-500 to-yellow-400 py-2 text-center shadow-2xl">
              <span className="font-display text-4xl text-white drop-shadow-[0_3px_3px_rgba(0,0,0,.8)]">★ {fx.moveName}</span>
            </div>
          )}
          {/* Banner del momento: movimiento o nota dramática (fase, expuesto…) */}
          {(fx?.moveName || fx?.note) && (
            <div className="anim-pop absolute left-1/2 top-[40%] z-40 max-w-[92%] -translate-x-1/2 rounded-2xl bg-black/78 px-4 py-1.5 text-center ring-2 ring-yellow-300/80">
              <span className={`font-display leading-tight ${fx.kind === "ultimate" || fx.kind === "phase" || fx.kind === "storyEvent" ? "text-fuchsia-300" : "text-yellow-200"}`}
                style={{ fontSize: epicNameSize(fx.kind === "phase" || fx.kind === "storyEvent" ? (fx.note ?? "") : (fx.moveName ?? fx.note ?? ""), fx.kind === "phase" || fx.kind === "storyEvent" ? 38 : 26) }}>
                {fx.kind === "ultimate" || fx.kind === "storyEvent" ? "★ " : ""}{fx.kind === "phase" || fx.kind === "storyEvent" ? fx.note : (fx.moveName ?? fx.note)}
              </span>
              {fx.moveName && fx.note && fx.kind !== "phase" && fx.kind !== "storyEvent" && (
                <span className="block text-xs font-black text-white/90">{fx.note}</span>
              )}
            </div>
          )}
          {/* VS bien visible en el centro */}
          {!fx?.moveName && !fx?.note && (
            <span aria-hidden className="anim-vs-burst font-display absolute left-1/2 top-[47%] z-20 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-[26px] text-white ring-[3px] ring-yellow-200"
              style={{ background: "radial-gradient(circle at 35% 28%, #fdba74, #ea580c 55%, #7c2d12)", boxShadow: "0 0 26px rgba(234,88,12,.85), 0 8px 18px rgba(0,0,0,.6)", textShadow: "0 2px 2px rgba(0,0,0,.8)" }}>
              VS
            </span>
          )}
          <span className="absolute left-1/2 top-2 z-20 -translate-x-1/2 rounded-full bg-black/65 px-3 py-0.5 text-xs font-black text-white ring-1 ring-white/40">
            Turno {state.turn}
          </span>
          {(() => {
            const mult = typeMultiplier(fighterCard(myFighter).type, fighterCard(foeFighter).type);
            return (
              <span className={`absolute left-2 top-9 z-20 max-w-[68%] truncate whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-black text-white ring-1 ${
                mult > 1 ? "bg-emerald-700/90 ring-emerald-300/70"
                : mult < 1 ? "bg-red-800/90 ring-red-300/70"
                : "bg-black/60 ring-white/30"}`}>
                {mult > 1
                  ? `▲ ${fighterCard(myFighter).type} vence a ${fighterCard(foeFighter).type} · ×1,65`
                  : mult < 1
                    ? `▼ ${fighterCard(myFighter).type} pierde contra ${fighterCard(foeFighter).type} · ×0,6`
                    : `Tipos neutros · ${fighterCard(myFighter).type} vs ${fighterCard(foeFighter).type}`}
              </span>
            );
          })()}
        </div>
      </div>

      <div className="absolute bottom-2 left-2 z-40 max-w-[46%] space-y-0.5 rounded-2xl bg-black/55 px-3 py-2 ring-1 ring-white/10"
        aria-live="polite" aria-label="Registro de combate">
        {[...shownLog].slice(-1).map((line, i, arr) => (
          <p key={`${shownLog.length}-${i}`} className={`${i < arr.length - 2 ? "hidden sm:block " : ""}${i === arr.length - 1 ? "text-[15px] font-bold leading-snug text-white" : "text-[13px] font-semibold leading-snug text-white/50"}`}>{line}</p>
        ))}
        <details className="pt-1">
          <summary className="cursor-pointer text-xs font-black text-sky-300">Cómo ganar con estrategia</summary>
          <p className="pt-1 text-xs font-semibold leading-relaxed text-white/75">
            Rueda de tipos: STR vence a PHY · PHY a INT · INT a TEQ · TEQ a AGL · AGL a STR
            (ventaja ×1,65, desventaja ×0,6: cambiar de luchador importa).
            Cargar Ki, defender y el ultimate <b>no cuestan Vida</b>: si tu Vida baja ese turno es por el ataque rival (o una quemadura). Cargar Ki da mucho Ki pero te deja <b>expuesto</b> (+35% de daño recibido y más críticos);
            gastar un ataque caro o el ultimate también expone. El <b>ultimate</b> se suelta con
            el Ki al 80% o más y es <b>repetible</b>: al volver el Ki al 80% puedes usarlo otra vez,
            pero te deja sin Ki y expuesto. <b>Cada carta lucha en su forma</b>: no hay
            transformarse ni fusionarse en combate; las formas y fusiones son cartas aparte
            que se consiguen y se ponen en el equipo. Solo en batallas de historia, cuando el
            guion lo permite, alguien puede transformarse o fusionarse como evento narrativo.
            <b> Defender</b> reduce el daño, esquiva físicos, bloquea estados y bajadas, recupera Ki
            y puede contraatacar. Los ataques de Ki fuertes pueden <b>quemar</b> y los físicos fuertes
            <b> paralizar</b>. Encadenar golpes sube tu <b>combo</b> (+4% por golpe, hasta +20%);
            fallar o que te esquiven lo rompe. Los jefes cambian de fase al perder Vida.
          </p>
        </details>
      </div>

      {canAct && !mustSwitch && (() => {
        const hint = (foeFighter.exposedTurns ?? 0) > 0
          ? "🎯 ¡El rival está EXPUESTO! Golpea fuerte ahora: +35% de daño y más críticos."
          : (myFighter.exposedTurns ?? 0) > 0
            ? "⚠ Estás expuesto: Defender o Cambiar lo limpia antes de que te castiguen."
            : canUltimate(foeFighter)
              ? "⚠ Rival con el Ki al 80% o más y el ultimate listo: valora Defender o rematarlo."
              : (myFighter.combo ?? 0) >= 3
                ? `🔥 Combo ×${myFighter.combo}: sigue pegando para mantener el +${Math.min(5, myFighter.combo) * 4}% (fallar lo rompe).`
                : null;
        return hint ? (
          <p role="status" className="anim-pop rounded-2xl bg-amber-500/20 px-3 py-2 text-center text-sm font-black text-amber-200 ring-1 ring-amber-300/50">
            {hint}
          </p>
        ) : null;
      })()}

      {state.winner ? (
        <p className="font-display anim-pop text-center text-5xl text-yellow-300" style={{ textShadow: "0 3px 0 rgba(0,0,0,.8), 0 0 26px rgba(250,204,21,.7)" }}>
          {state.winner === mySide ? "¡VICTORIA!" : "DERROTA"}
        </p>
      ) : waitingText ? (
        <p className="absolute bottom-3 right-3 z-40 rounded-2xl bg-black/65 p-3 text-center font-bold text-white">{waitingText}</p>
      ) : canAct ? (
        <div className="absolute bottom-2 right-2 z-40 w-[min(430px,52%)] space-y-2">
          {mustSwitch && <p className="text-center font-bold text-yellow-200">Tu luchador ha caído. Elige quién entra:</p>}
          {!mustSwitch && menu === "main" && (
            <div className="ml-auto flex w-full max-w-sm flex-col gap-2" role="menu" aria-label="Menú de combate">
              {([
                ["attack", "⚔ ATACAR", "linear-gradient(100deg,#ea580c,#f97316)"],
                ["defense", "🛡 DEFENSA", "linear-gradient(100deg,#065f46,#059669)"],
                ["ki", "⚡ KI · Cargar", "linear-gradient(100deg,#075985,#0284c7)"],
                ["switch", "⇄ CAMBIAR", "linear-gradient(100deg,#334155,#64748b)"],
                ["abandon", "✕ ABANDONAR", "linear-gradient(100deg,#450a0a,#991b1b)"],
              ] as const).map(([id, label, bg]) => (
                <button key={id} type="button" role="menuitem"
                  onMouseEnter={() => setSel(id)} onFocus={() => setSel(id)}
                  onClick={() => {
                    if (id === "attack") setMenu("attack");
                    else if (id === "defense") setMenu("defense");
                    else if (id === "switch") setMenu("switch");
                    else if (id === "ki") choose({ kind: "charge" });
                    else onAbandon?.();
                  }}
                  className={`battle-pill px-6 py-2 font-display text-2xl text-white ${sel === id ? "battle-pill-selected" : ""}`}
                  style={{ background: bg }}>
                  {sel === id ? "▶ " : ""}{label}
                </button>
              ))}
              <p className="text-right text-xs font-bold text-[var(--dim)]">
                {fighterCard(myFighter).spd + myFighter.level >= fighterCard(foeFighter).spd + foeFighter.level
                  ? "Actúas primero por velocidad" : "El rival actúa primero por velocidad"}
              </p>
            </div>
          )}
          {!mustSwitch && menu === "defense" && (
            <div className="ml-auto flex w-full max-w-sm flex-col gap-2" role="menu" aria-label="Defensa">
              <button type="button" onClick={() => choose({ kind: "guard" })} className="battle-pill px-6 py-3 text-left font-display text-3xl text-white" style={{ background: "linear-gradient(100deg,#065f46,#059669)" }}>
                ▶ BLOQUEO / ESQUIVA
                <span className="block font-sans text-xs font-bold text-emerald-100">Reduce daño, esquiva físicos, contraataca y +Ki</span>
              </button>
              <button type="button" onClick={() => setMenu("main")} className="battle-pill bg-white/10 px-6 py-2.5 font-display text-2xl text-white">◀ Volver</button>
            </div>
          )}
          {!mustSwitch && menu === "attack" && (
            <>
              <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
                {moves.map((m) => {
                  const disabled = myFighter.ki < m.kiCost;
                  const est = estimateDamage(myFighter, foeFighter, m);
                  const mult = est.mult;
                  const sc = statusChance(m);
                  const big = m.kind !== "apoyo" && isBigSpend(myFighter, m);
                  const effectLabel = m.effect === "curar" ? "Cura Vida"
                    : m.effect === "subirAtaque" ? "ATQ +1"
                    : m.effect === "subirDefensa" ? "DEF +1"
                    : m.effect === "bajarDefensa" ? "DEF rival −1"
                    : m.effect === "bajarVelocidad" ? "VEL rival −1"
                    : m.effect === "cargarKi" ? "Ki +45% · expuesto"
                    : m.effect === "aturdir" ? "Puede aturdir"
                    : m.effect === "drenar" ? "Roba Ki rival" : null;
                  const grad = m.kind === "ki"
                    ? "linear-gradient(160deg,#1e3a8a,#0c4a6e)"
                    : m.kind === "apoyo" ? "linear-gradient(160deg,#064e3b,#134e4a)"
                    : "linear-gradient(160deg,#7c2d12,#431407)";
                  return (
                    <button key={m.id} type="button" disabled={disabled} onClick={() => choose({ kind: "attack", moveId: m.id })}
                      aria-label={`${m.name}, ${m.kind}, potencia ${m.power || "—"}, cuesta ${m.kiCost} de Ki${m.kind !== "apoyo" ? `, daño aproximado ${est.min} a ${est.max}` : ""}${mult > 1 && m.kind !== "apoyo" ? ", muy eficaz" : mult < 1 && m.kind !== "apoyo" ? ", poco eficaz" : ""}${sc ? `, puede causar ${sc.status}` : ""}${big ? ", te deja expuesto" : ""}${est.canKo ? ", puede rematar" : ""}`}
                      className="min-h-[72px] sm:min-h-[86px] lg:min-h-[64px] rounded-2xl p-2.5 lg:p-2 text-left ring-1 ring-white/25 transition active:scale-[.97] disabled:opacity-40"
                      style={{ background: grad, boxShadow: "inset 0 2px 4px rgba(255,255,255,.18), 0 6px 14px rgba(0,0,0,.45)" }}>
                      <span className="flex items-start gap-1.5">
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-black/45 ring-1 ring-white/35">
                          {m.kind === "ki" ? <Zap size={14} className="text-sky-300" />
                            : m.kind === "apoyo" ? <Sparkles size={14} className="text-emerald-300" />
                            : <Swords size={14} className="text-orange-300" />}
                        </span>
                        <span className="font-display epic-name leading-[1.02] text-white" style={{ fontSize: epicNameSize(m.name, 20) }}>
                          {m.name}
                        </span>
                      </span>
                      <span className="mt-1 flex flex-wrap items-center gap-1 text-[11px] font-bold text-white/85">
                        <span className="rounded-full bg-black/45 px-1.5 py-px ring-1 ring-white/25">
                          {m.kind === "apoyo" ? "Apoyo" : m.kind === "ki" ? "Ki" : "Físico"}{m.power ? ` · Pot ${m.power}` : ""}
                        </span>
                        <span className={`rounded-full px-1.5 py-px ring-1 ${disabled ? "bg-red-900/70 text-red-200 ring-red-300/50" : "bg-sky-900/70 text-sky-100 ring-sky-300/50"}`}>
                          {m.kiCost} Ki
                        </span>
                        {m.kind !== "apoyo" && (
                          <span className="rounded-full bg-black/55 px-1.5 py-px text-yellow-200 ring-1 ring-yellow-300/40">
                            ≈{est.min}–{est.max} daño
                          </span>
                        )}
                        {est.canKo && <span className="anim-aura rounded-full bg-red-600 px-1.5 py-px text-white">¡Remata!</span>}
                        {m.kind !== "apoyo" && mult > 1 && <span className="rounded-full bg-emerald-600 px-1.5 py-px text-white">▲ ×1,65</span>}
                        {m.kind !== "apoyo" && mult < 1 && <span className="rounded-full bg-red-700 px-1.5 py-px text-white">▼ ×0,6</span>}
                        {effectLabel && <span className="rounded-full bg-emerald-800 px-1.5 py-px text-emerald-100">{effectLabel}</span>}
                        {sc && !foeFighter.status && (
                          <span className="rounded-full bg-orange-700 px-1.5 py-px text-white">
                            {sc.status === "quemadura" ? "🔥 puede quemar" : "⚡ puede paralizar"}
                          </span>
                        )}
                        {big && <span className="rounded-full bg-red-900 px-1.5 py-px text-red-200 ring-1 ring-red-400/60">⚠ te expone</span>}
                        {m.accuracy < 100 && <span className="rounded-full bg-black/45 px-1.5 py-px ring-1 ring-white/25">Precisión {m.accuracy}%</span>}
                      </span>
                    </button>
                  );
                })}
              </div>
              <button type="button" disabled={!canUltimate(myFighter)} onClick={() => choose({ kind: "ultimate" })}
                aria-label={`Ultimate: ${ult.name}${canUltimate(myFighter) ? " (Ki al 80% o más, listo, repetible al volver el Ki al 80%)" : ` (necesita el Ki al 80%: ${myFighter.ki} de ${myFighter.maxKi})`}`}
                className="anim-aura relative w-full overflow-hidden rounded-2xl bg-gradient-to-r from-fuchsia-700 via-pink-600 to-orange-500 p-3 lg:p-2 text-left font-bold text-white ring-2 ring-yellow-200/70 disabled:opacity-40">
                <span aria-hidden className="anim-shine-loop pointer-events-none absolute inset-y-0 left-0 w-1/4"
                  style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,.45), transparent)" }} />
                <span className="relative flex items-center gap-2">
                  <Star size={22} className="shrink-0 text-yellow-200" fill="currentColor" />
                  <span className="font-display epic-name leading-[1.02]" style={{ fontSize: epicNameSize(ult.name, 24) }}>{ult.name}</span>
                </span>
                <span className="relative block text-xs font-bold text-white/90">
                  {!canUltimate(myFighter)
                    ? (myFighter.ultimateDelay ?? 0) > 0
                      ? `★ ULTIMATE · se carga durante los primeros turnos · necesita el Ki al 80% (${myFighter.ki}/${myFighter.maxKi})`
                      : `★ ULTIMATE · necesita el Ki al 80% (${myFighter.ki}/${myFighter.maxKi}) · repetible`
                    : (() => {
                        const est = estimateDamage(myFighter, foeFighter, ult);
                        return `★ ULTIMATE · Ki ≥80% · repetible · ≈${est.min}–${est.max} daño${est.canKo ? " · ¡REMATA!" : ""} · te deja sin Ki y expuesto`;
                      })()}
                </span>
              </button>
              <button type="button" onClick={() => setMenu("main")} className="battle-pill bg-white/10 px-6 py-2.5 font-display text-2xl text-white">◀ Volver</button>
            </>
          )}
          {(mustSwitch || menu === "switch") && (
            <div className="space-y-2">
              <div className="grid grid-cols-3 gap-2 lg:grid-cols-6">
                {me.fighters.map((f, i) => {
                  const card = fighterCard(f);
                  const disabled = f.fainted || i === me.active;
                  const fName = fighterName(f);
                  const mult = typeMultiplier(card.type, fighterCard(foeFighter).type);
                  const hpPct = Math.max(0, Math.min(100, (f.hp / Math.max(1, f.maxHp)) * 100));
                  return (
                    <button key={i} type="button" disabled={disabled} onClick={() => choose({ kind: "switch", index: i })}
                      aria-label={`Cambiar a ${fName}, vida ${f.hp} de ${f.maxHp}${mult > 1 ? ", ventaja de tipo" : mult < 1 ? ", desventaja de tipo" : ""}${f.status ? `, ${f.status}` : ""}${f.fainted ? ", caído" : ""}${canUltimate(f) ? ", ultimate listo" : ", ultimate sin Ki suficiente"}`}
                      className={`overflow-hidden rounded-2xl bg-[var(--surface2)] text-left ring-2 disabled:opacity-40 ${mult > 1 && !disabled ? "ring-emerald-400/80" : "ring-white/20"}`}>
                      <span className="relative block h-24 bg-gradient-to-b from-sky-900/70 to-indigo-950">
                        <CharacterArt card={card} displayName={fName} rarityTier={f.rarityTier} showLabel={false} className="h-full w-full" />
                        <span className={`absolute right-1 top-1 text-base ${canUltimate(f) ? "text-fuchsia-300" : "text-white/30"}`} aria-hidden>★</span>
                        <span className="absolute left-1 top-1"><TypeEmblem type={card.type} size={20} /></span>
                        {mult !== 1 && (
                          <span className={`absolute bottom-1 left-1 rounded-full px-1.5 py-px text-[10px] font-black text-white ${mult > 1 ? "bg-emerald-600" : "bg-red-700"}`}>
                            {mult > 1 ? "▲ ×1,65" : "▼ ×0,6"}
                          </span>
                        )}
                        {f.status && (
                          <span className="absolute bottom-1 right-1 text-sm" aria-hidden>{f.status === "quemadura" ? "🔥" : "⚡"}</span>
                        )}
                      </span>
                      <span className="font-display block px-2 pt-1 leading-[1.02] text-white" style={{ fontSize: epicNameSize(fName, 16) }}>{fName}</span>
                      <span className="block px-2 text-[11px] font-bold text-[var(--dim)]">
                        Nv {f.level} · {f.hp}/{f.maxHp} Vida
                      </span>
                      <span className="mx-2 mb-1.5 mt-0.5 block h-1.5 overflow-hidden rounded-full bg-black/60">
                        <span className={`block h-full rounded-full ${hpPct > 35 ? "bg-emerald-400" : "bg-red-500"}`} style={{ width: `${hpPct}%` }} />
                      </span>
                    </button>
                  );
                })}
              </div>
              {!mustSwitch && (
                <button type="button" onClick={() => setMenu("main")} className="w-full rounded-2xl bg-white/10 py-2.5 font-bold">
                  ◀ Volver
                </button>
              )}
            </div>
          )}
        </div>
      ) : animating ? (
        <p className="rounded-2xl bg-white/5 p-2.5 text-center text-sm font-bold text-[var(--dim)]">Combatiendo…</p>
      ) : null}
    </div>
  );
}

export function PvEBattle({ title, scene, mode, chapterId, difficulty, onFinish, onExit }: {
  title: string; scene: SceneId;
  mode: "story" | "training" | "tower"; chapterId?: number; difficulty?: Difficulty;
  onFinish: (rewards: PveRewards) => void; onExit: () => void;
}) {
  // El combate PvE vive en el servidor: él crea los rivales, resuelve cada
  // turno (tu elección y la de la IA) y concede las recompensas al terminar.
  const [battleId, setBattleId] = useState<number | null>(null);
  const [state, setState] = useState<BattleState | null>(null);
  const [rewards, setRewards] = useState<PveRewards | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    api.startPveBattle({ mode, chapterId, difficulty })
      .then((r) => { setBattleId(r.battleId); setState(JSON.parse(r.stateJson) as BattleState); })
      .catch((e) => setError(e instanceof Error ? e.message : "No se pudo empezar el combate."));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const applyChoice = (choice: Choice) => {
    if (busy || battleId === null || !state || (state.winner && rewards)) return;
    setBusy(true);
    api.pveMove({ battleId, choice })
      .then((r) => {
        const next = JSON.parse(r.stateJson) as BattleState;
        setState(next);
        if (r.rewards) setRewards(r.rewards);
        const wait = 350 + (next.events ?? []).reduce((sum, e) => sum + fxMs(e), 0);
        setTimeout(() => setBusy(false), wait);
      })
      .catch((e) => {
        setError(e instanceof Error ? e.message : "No se pudo enviar el movimiento.");
        setBusy(false);
      });
  };

  const abandon = () => {
    if (battleId !== null) void api.pveAbandon({ battleId }).catch(() => undefined);
    onExit();
  };

  return (
    <div className="mx-auto w-full max-w-2xl space-y-2.5 px-3 pb-safe pt-3 lg:max-w-5xl lg:px-6 xl:max-w-6xl">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-display epic-name leading-[1.02] text-orange-300" style={{ fontSize: epicNameSize(title, 30) }}>{title}</h2>
        {!state?.winner && (
          <button type="button" onClick={abandon} className="shrink-0 rounded-full bg-white/10 px-3.5 py-1.5 font-bold ring-1 ring-white/20" aria-label="Abandonar combate">
            Abandonar
          </button>
        )}
      </div>
      {error && (
        <p role="alert" className="rounded-2xl bg-red-900/70 p-3 font-bold">
          {error}{" "}
          <button type="button" className="underline" onClick={onExit}>Volver</button>
        </p>
      )}
      {!state && !error && (
        <p className="py-16 text-center font-display text-3xl text-orange-300">Preparando combate…</p>
      )}
      {state && <Arena state={state} mySide="a" scene={scene} onChoice={applyChoice} onAbandon={abandon} busy={busy} />}
      {state?.winner && !busy && rewards && (
        <button type="button" onClick={() => onFinish(rewards)}
          className="anim-pop w-full rounded-2xl bg-[var(--accent)] py-3.5 text-lg font-bold text-white">
          {rewards.won ? "Recoger recompensas" : "Volver"}
        </button>
      )}
      {state?.winner && !busy && !rewards && battleId !== null && (
        <button type="button" onClick={() => applyChoice({ kind: "guard" })}
          className="anim-pop w-full rounded-2xl bg-[var(--accent)] py-3.5 text-lg font-bold text-white">
          Recoger recompensas
        </button>
      )}
    </div>
  );
}
