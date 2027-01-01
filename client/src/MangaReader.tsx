import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, FastForward, RotateCcw, SkipForward } from "lucide-react";
import { getCard } from "../../server/src/catalog";
import { renderStoryText, swapSpouseCardId, type SceneId } from "../../server/src/story";
import type { StoryScene } from "../../server/src/story-saga1-dialogue";
import { buildStoryPanels, DIALOGUE_ART, isShout, isThought, type StoryEffect } from "./story-effects";
import { CharacterArt, DialogueArt, SceneBg } from "./ui";

// Lector de historia en viñetas manga: una viñeta por réplica, avance
// tocando la viñeta (o con botones/teclas), bocadillos con rabillo hacia el
// personaje, cartelas de narración, onomatopeyas y efectos ligeros CSS
// según la narrativa (pelea, explosión, técnica, transformación, impacto,
// serio). El fondo de escena es fijo: solo se mueven personaje y efectos,
// nunca el fondo ni el texto. Respeta prefers-reduced-motion vía theme.css
// (todas las animaciones manga usan clases anim-*).
const PARTICLES: [number, number, number, number][] = [
  [12, 78, 0, 7], [24, 86, 0.12, 5], [38, 80, 0.05, 8], [52, 88, 0.2, 6],
  [66, 82, 0.08, 7], [78, 87, 0.16, 5], [88, 76, 0.02, 8], [45, 92, 0.26, 5],
];

function EffectLayers({ effect, side, hasArt }: { effect: StoryEffect; side: "left" | "right"; hasArt: boolean }) {
  // Sin personaje en la viñeta no hay aura de ki flotando en el fondo:
  // solo el tono serio y una explosión del entorno pueden ir sin él.
  if (!hasArt && effect.kind !== "serio" && effect.kind !== "explosion") return null;
  const color = effect.color ?? "#facc15";
  const charSide = side === "left" ? "left-[3%]" : "right-[3%]";
  switch (effect.kind) {
    case "pelea":
      return (
        <>
          <span aria-hidden className="anim-manga-speed absolute inset-0 z-[1]"
            style={{ background: "repeating-conic-gradient(from -90deg at 50% 55%, rgba(255,255,255,.30) 0deg 2deg, transparent 2deg 11deg)" }} />
          <span aria-hidden className={`anim-manga-impact absolute top-[30%] z-[2] h-32 w-32 ${charSide}`}
            style={{ background: "repeating-conic-gradient(from 0deg, rgba(255,236,170,.95) 0deg 10deg, transparent 10deg 26deg)", borderRadius: "50%", filter: "drop-shadow(0 0 16px rgba(255,170,0,.9))" }} />
        </>
      );
    case "impacto":
      return (
        <>
          <span aria-hidden className="anim-manga-speed absolute inset-0 z-[1]"
            style={{ background: "repeating-conic-gradient(from -90deg at 50% 50%, rgba(255,255,255,.38) 0deg 2deg, transparent 2deg 9deg)" }} />
          <span aria-hidden className={`anim-manga-impact absolute top-[38%] z-[2] h-44 w-44 ${charSide}`}
            style={{ background: "repeating-conic-gradient(from 12deg, rgba(255,240,190,.98) 0deg 9deg, transparent 9deg 24deg)", borderRadius: "50%", filter: "drop-shadow(0 0 22px rgba(255,150,0,.95))" }} />
          <span aria-hidden className="anim-manga-flash absolute inset-0 z-[2] bg-white" />
        </>
      );
    case "explosion":
      return (
        <>
          <span aria-hidden className="anim-manga-flash absolute inset-0 z-[2]"
            style={{ background: `radial-gradient(circle at ${side === "left" ? "26%" : "74%"} 55%, rgba(255,255,230,.98), rgba(255,170,40,.75) 42%, transparent 72%)` }} />
          <span aria-hidden className={`anim-manga-ring absolute top-[45%] z-[2] h-40 w-40 rounded-full border-[6px] border-orange-200/90 ${charSide}`}
            style={{ boxShadow: "0 0 34px rgba(255,140,0,.9), inset 0 0 24px rgba(255,140,0,.7)" }} />
          {PARTICLES.map(([x, y, delay, size], i) => (
            <span key={i} aria-hidden className="anim-manga-particle absolute z-[2] rounded-full"
              style={{ left: `${x}%`, top: `${y}%`, width: size, height: size, animationDelay: `${delay}s`,
                background: "radial-gradient(circle,#fff7d6,#f97316 70%,transparent)",
                boxShadow: "0 0 12px 3px rgba(249,115,22,.85)" }} />
          ))}
          {[22, 50, 76].map((x, i) => (
            <span key={x} aria-hidden className="anim-manga-smoke absolute bottom-[6%] z-[2] h-20 w-28 rounded-[50%] bg-zinc-300/35 blur-xl"
              style={{ left: `${x - 12}%`, animationDelay: `${i * 0.18}s` }} />
          ))}
        </>
      );
    case "tecnica":
      return (
        <>
          <span aria-hidden className={`anim-manga-aura absolute bottom-0 z-[1] h-[86%] w-[52%] max-w-[320px] ${charSide}`}
            style={{ background: `radial-gradient(52% 68% at 50% 78%, rgba(255,255,255,.9), ${color}cc 48%, transparent 74%)`,
              filter: "blur(8px)", borderRadius: "50% 50% 46% 46% / 62% 62% 34% 34%" }} />
          <span aria-hidden className="anim-manga-beam absolute top-[46%] z-[2] h-5 w-[72%] rounded-full"
            style={{
              [side === "left" ? "left" : "right"]: "16%",
              background: `linear-gradient(${side === "left" ? "90deg" : "270deg"}, #ffffff, ${color} 45%, transparent)`,
              boxShadow: `0 0 26px 8px ${color}aa`,
              transformOrigin: side === "left" ? "left center" : "right center",
            } as React.CSSProperties} />
          {PARTICLES.slice(0, 6).map(([x, y, delay, size], i) => (
            <span key={i} aria-hidden className="anim-manga-particle absolute z-[2] rounded-full"
              style={{ left: `${side === "left" ? x / 2 : 50 + x / 2}%`, top: `${y}%`, width: size, height: size,
                animationDelay: `${delay}s`, background: `radial-gradient(circle,#ffffff,${color} 70%,transparent)`,
                boxShadow: `0 0 10px 3px ${color}99` }} />
          ))}
        </>
      );
    case "transformacion":
      return (
        <>
          <span aria-hidden className="anim-manga-flash absolute inset-0 z-[2] bg-white" />
          <span aria-hidden className={`anim-manga-aura absolute bottom-0 z-[1] h-[96%] w-[52%] max-w-[320px] ${charSide}`}
            style={{ background: `radial-gradient(52% 68% at 50% 78%, rgba(255,255,255,.95), ${color}dd 46%, transparent 74%)`,
              filter: "blur(7px)", borderRadius: "50% 50% 46% 46% / 62% 62% 34% 34%" }} />
          <span aria-hidden className={`anim-manga-ring-side absolute bottom-[8%] z-[2] h-44 w-44 rounded-full border-[5px] ${charSide}`}
            style={{ borderColor: color, boxShadow: `0 0 36px ${color}` }} />
          {PARTICLES.map(([x, y, delay, size], i) => (
            <span key={i} aria-hidden className="anim-manga-particle absolute z-[2] rounded-full"
              style={{ left: `${side === "left" ? x / 2 : 50 + x / 2}%`, top: `${y}%`, width: size + 2, height: size + 2,
                animationDelay: `${delay}s`, background: `radial-gradient(circle,#fffbe6,${color} 70%,transparent)`,
                boxShadow: `0 0 12px 4px ${color}aa` }} />
          ))}
        </>
      );
    case "serio": {
      const light = effect.serioTone === "resurreccion" || effect.serioTone === "purificacion";
      return (
        <>
          <span aria-hidden className="absolute inset-0 z-[1]"
            style={{ background: light
              ? "radial-gradient(70% 60% at 50% 30%, rgba(255,244,200,.34), transparent 70%), linear-gradient(180deg, rgba(10,10,30,.18), rgba(5,5,20,.55))"
              : "linear-gradient(180deg, rgba(8,8,24,.42), rgba(4,4,16,.72))", backdropFilter: "saturate(.55)" }} />
          {light && PARTICLES.slice(0, 5).map(([x, y, delay, size], i) => (
            <span key={i} aria-hidden className="anim-manga-particle absolute z-[2] rounded-full bg-amber-100/90"
              style={{ left: `${x}%`, top: `${y}%`, width: size - 2, height: size - 2,
                animationDelay: `${delay + 0.3}s`, boxShadow: "0 0 10px 3px rgba(253,230,160,.8)" }} />
          ))}
        </>
      );
    }
    default:
      return null;
  }
}


export function MangaReader({ chapterId, scene, scenes, heroName, gender, onReachEnd, sceneOffset = 0, initialHeroForm, battleHeroForm }: {
  chapterId: number; scene: SceneId; scenes: StoryScene[]; sceneOffset?: number;
  heroName: string | null; gender: "chico" | "chica";
  initialHeroForm?: string; battleHeroForm?: string;
  /** Se llama cuando la lectura llega a la última viñeta (o se salta a ella). */
  onReachEnd: (reached: boolean) => void;
}) {
  const panels = useMemo(
    () => buildStoryPanels(chapterId, scene, scenes, gender, sceneOffset, swapSpouseCardId,
      { initialHeroForm, battleHeroForm }),
    [chapterId, scene, scenes, gender, sceneOffset, initialHeroForm, battleHeroForm],
  );
  const [idx, setIdx] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const total = panels.length;
  const panel = panels[Math.min(idx, Math.max(0, total - 1))];
  const isLast = idx >= total - 1;

  useEffect(() => { setIdx(0); }, [chapterId]);
  useEffect(() => { onReachEnd(isLast); }, [isLast, onReachEnd]);

  if (!panel) return null;
  const render = (t: string) => renderStoryText(t, heroName, gender);
  const speaker = render(panel.speaker);
  const isNarration = panel.speaker === "Narración";
  const artId = swapSpouseCardId(panel.effect.art ?? panel.art ?? "", gender) || undefined;
  const artCard = artId ? (() => { try { return getCard(artId); } catch { return null; } })() : null;
  const dialogueArtKey = artId ? DIALOGUE_ART[artId] : undefined;
  const hasArt = !!artCard || !!dialogueArtKey;
  const shout = !isNarration && isShout(panel);
  const thought = !isNarration && isThought(panel);
  const nextSceneStart = panels.findIndex((p) => p.sceneIdx === panel.sceneIdx + 1);
  const go = (n: number) => setIdx(Math.max(0, Math.min(total - 1, n)));
  const shake = panel.effect.kind === "pelea" || panel.effect.kind === "impacto"
    || panel.effect.kind === "explosion";

  return (
    <section className="flex h-full min-h-0 flex-col gap-3" aria-label="Lector manga">
      {/* Viñeta: marco manga grueso, fondo fijo, tocar para avanzar */}
      <div ref={panelRef} role="button" tabIndex={0}
        aria-label={`${panel.flashback ? "Flashback. " : ""}${isLast
          ? `Última viñeta. ${speaker}: ${render(panel.text)}`
          : `Viñeta ${idx + 1} de ${total}. Toca para avanzar. ${speaker}: ${render(panel.text)}`}`}
        onClick={() => { if (!isLast) go(idx + 1); }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === " " || e.key === "Enter") { e.preventDefault(); go(idx + 1); }
          if (e.key === "ArrowLeft") { e.preventDefault(); go(idx - 1); }
        }}
        className={`relative min-h-0 w-full flex-1 cursor-pointer touch-manipulation select-none overflow-hidden rounded-[4px] bg-black shadow-[8px_8px_0_rgba(0,0,0,.55)] ring-4 outline-none focus-visible:ring-orange-400 ${
          panel.flashback ? "ring-[#4a3418]" : "ring-black"}`}>
        <div aria-hidden className="anim-manga-kenburns absolute inset-0"
          style={panel.flashback ? { filter: "sepia(.8) grayscale(.45) contrast(1.06) brightness(.9)" } : undefined}>
          <SceneBg scene={panel.sceneBg} blur={false} />
        </div>
        {panel.flashback && (
          <span aria-hidden className="pointer-events-none absolute inset-0 z-[7] border-[10px] border-[#2b1d0e]/85 shadow-[inset_0_0_70px_rgba(43,29,14,.75)]" />
        )}
        {/* Trama de puntos manga sobre el fondo (fija, no se mueve) */}
        <span aria-hidden className="absolute inset-0 z-[1] opacity-25"
          style={{ backgroundImage: "radial-gradient(rgba(0,0,0,.55) 1px, transparent 1.4px)", backgroundSize: "7px 7px" }} />
        <div key={idx} className="manga-panel-anim absolute inset-0">
          <EffectLayers effect={panel.effect} side={panel.side} hasArt={hasArt} />

          {/* Grupo de personajes nombrados en la narración, todos visibles */}
          {panel.arts && panel.arts.length > 1 ? (
            <div className="absolute inset-x-0 bottom-0 z-[3] flex h-[56%] items-end justify-center gap-3 px-4 pb-10"
              style={panel.flashback ? { filter: "sepia(.55) grayscale(.35) contrast(1.04)" } : undefined}>
              {panel.arts.map((id) => {
                let card = null;
                try { card = getCard(id); } catch { card = null; }
                const dlg = DIALOGUE_ART[id];
                if (!card && !dlg) return null;
                return (
                  <div key={id} className="anim-manga-enter-r h-full max-w-[260px] shrink"
                    style={{ width: `${Math.min(36, 100 / panel.arts!.length)}%` }}>
                    {card ? (
                      <CharacterArt card={card} heroName={heroName}
                        displayName={id.startsWith("hero-") ? (gender === "chica" ? "Shara" : "Shion") : card.name}
                        showLabel={true} className="h-full w-full" />
                    ) : (
                      <DialogueArt artKey={dlg!} name={speaker} className="h-full w-full" />
                    )}
                  </div>
                );
              })}
            </div>
          ) : hasArt && (
            <div className={`absolute bottom-[3%] z-[3] h-[54%] w-[46%] max-w-[300px] ${
              panel.side === "left" ? "left-0" : "right-0"} ${shake ? "anim-manga-shake" : ""} ${
              panel.effect.kind === "transformacion" ? "anim-manga-pop" : panel.side === "left" ? "anim-manga-enter-l" : "anim-manga-enter-r"}`}
              style={panel.flashback ? { filter: "sepia(.55) grayscale(.35) contrast(1.04)" } : undefined}>
              {artCard ? (
                <CharacterArt card={artCard} heroName={heroName} displayName={speaker}
                  showLabel={false} className="h-full w-full" />
              ) : (
                <DialogueArt artKey={dialogueArtKey!} name={speaker} className="h-full w-full" />
              )}
            </div>
          )}

          {/* Rótulo de técnica / forma, estilo manga, sin tapar el bocadillo */}
          {panel.effect.label && hasArt && (
            <p aria-hidden className={`anim-manga-label font-display absolute bottom-[4%] z-[6] max-w-[86%] -rotate-2 px-3 py-1 text-3xl leading-none text-white sm:text-4xl ${
              panel.side === "left" ? "right-[3%] text-right" : "left-[3%]"}`}
              style={{ textShadow: `3px 3px 0 #000, -2px -2px 0 #000, 0 0 22px ${panel.effect.color ?? "#facc15"}` }}>
              {panel.effect.label}
            </p>
          )}

          {/* Onomatopeya anclada al personaje que actúa */}
          {panel.effect.onomatopoeia && !panel.effect.label && (hasArt || panel.effect.kind === "explosion") && (
            <p aria-hidden className={`anim-manga-ono font-display absolute z-[6] -rotate-6 text-5xl leading-none text-yellow-300 sm:text-6xl ${
              panel.flashback ? "bottom-[24%]" : "bottom-[6%]"} ${
              panel.side === "left" ? "left-[5%]" : "right-[5%]"}`}
              style={{ textShadow: "3px 3px 0 #7c2d12, -2px -2px 0 #000, 0 0 24px rgba(255,150,0,.8)" }}>
              {panel.effect.onomatopoeia}
            </p>
          )}

          {/* Bocadillo / cartela de narración: siempre por encima de efectos */}
          {isNarration ? (
            <div className={`anim-bubble-pop absolute inset-x-4 z-[8] border-[3px] p-4 sm:inset-x-6 sm:p-5 text-zinc-900 shadow-[5px_5px_0_rgba(0,0,0,.55)] ${
              panel.flashback ? "border-[#4a3418] bg-[#f3e2b8]" : "border-black bg-[#fff8e1]"} ${
              "top-4"}`}>
              <p lang="es" className={`break-words font-semibold italic leading-[1.55] [hyphens:auto] ${
                /^SAGA \d+/.test(panel.text)
                  ? "whitespace-pre-line text-center font-display text-4xl not-italic tracking-wide"
                  : "text-[clamp(14px,2.2dvh,18px)]"}`}>
                {render(panel.text)}
              </p>
            </div>
          ) : (
            <div className={`anim-bubble-pop absolute top-4 z-[8] w-fit max-w-[88%] sm:max-w-[68%] ${
              panel.side === "left" ? "left-4" : "right-4"}`}>
              <div className={`relative p-3 text-zinc-900 shadow-[5px_5px_0_rgba(0,0,0,.55)] ${
                panel.flashback ? "bg-[#fff3d6]" : "bg-white"} ${
                thought ? "rounded-[2rem] border-[3px] border-dashed border-black px-5 py-4"
                : shout ? "rotate-[-1deg] rounded-[2rem] border-4 border-black px-5 py-4"
                : "rounded-[2rem] border-[3px] border-black px-5 py-4"}`}>
                <p lang="es" className="font-display break-words text-[clamp(15px,2.4dvh,20px)] leading-tight text-orange-700 [hyphens:auto]">{speaker}</p>
                {panel.note && (
                  <p className="text-[13px] font-semibold italic leading-4 text-zinc-500">
                    ({render(panel.note)})
                  </p>
                )}
                <p className={`break-words text-[clamp(14px,2.2dvh,18px)] leading-[1.55] [hyphens:auto] ${
                  shout ? "font-black" : "font-semibold"}`}>
                  {render(panel.text)}
                </p>
                {/* Rabillo hacia el personaje */}
                <span aria-hidden className={`absolute -bottom-[13px] h-6 w-6 rotate-45 border-b-[3px] border-r-[3px] border-black ${
                  panel.flashback ? "bg-[#fff3d6]" : "bg-white"}`}
                  style={{ [panel.side === "left" ? "left" : "right"]: "26%" } as React.CSSProperties} />
              </div>
            </div>
          )}

          {panel.flashback && (
            <span className="font-display absolute bottom-16 left-3 z-[8] -rotate-2 bg-[#2b1d0e] px-2.5 py-1 text-sm tracking-[.22em] text-amber-100 shadow-[3px_3px_0_rgba(0,0,0,.6)] ring-1 ring-amber-200/70">
              FLASHBACK
            </span>
          )}
          {!isLast && (
            <span aria-hidden className="absolute bottom-32 right-3 z-[8] rounded-full bg-black/65 px-2.5 py-0.5 text-xs font-black text-white ring-1 ring-white/40">
              Toca para seguir ▸
            </span>
          )}
        </div>
      </div>

      {/* Controles: anterior/siguiente, saltar escena/capítulo, releer */}
      <div className="flex shrink-0 flex-wrap gap-2 pb-1 sm:flex-nowrap">
        <button type="button" disabled={idx === 0} onClick={() => go(idx - 1)}
          className="flex items-center gap-1 rounded-2xl bg-white/10 px-2.5 py-2.5 text-sm font-bold ring-1 ring-white/20 disabled:opacity-40 sm:px-4 sm:py-3 sm:text-base">
          <ChevronLeft size={18} /> Anterior
        </button>
        {!isLast ? (
          <button type="button" onClick={() => go(idx + 1)}
            className="flex flex-1 items-center justify-center gap-1 min-w-0 rounded-2xl bg-[var(--accent)] px-2.5 py-2.5 text-sm font-bold text-white sm:px-4 sm:py-3 sm:text-base">
            <span className="truncate">Siguiente viñeta</span> <ChevronRight size={18} />
          </button>
        ) : (
          <button type="button" onClick={() => go(0)}
            className="flex flex-1 items-center justify-center gap-1 min-w-0 rounded-2xl bg-[var(--accent)] px-2.5 py-2.5 text-sm font-bold text-white sm:px-4 sm:py-3 sm:text-base">
            <RotateCcw size={18} /> <span className="truncate">Releer capítulo</span>
          </button>
        )}
        {nextSceneStart > idx && (
          <button type="button" onClick={() => go(nextSceneStart)}
            className="flex items-center gap-1 rounded-2xl bg-white/10 px-2.5 py-2.5 text-sm font-bold ring-1 ring-white/20 sm:px-3 sm:py-3 sm:text-base"
            aria-label="Saltar a la siguiente escena">
            <SkipForward size={17} /> Escena
          </button>
        )}
        {!isLast && (
          <button type="button" onClick={() => go(total - 1)}
            className="flex items-center gap-1 rounded-2xl bg-white/10 px-2.5 py-2.5 text-sm font-bold ring-1 ring-white/20 sm:px-3 sm:py-3 sm:text-base"
            aria-label="Saltar al final del capítulo">
            <FastForward size={17} /> Final
          </button>
        )}
        {idx > 0 && !isLast && (
          <button type="button" onClick={() => go(0)}
            className="flex items-center gap-1 rounded-2xl bg-white/10 px-2.5 py-2.5 text-sm font-bold ring-1 ring-white/20 sm:px-3 sm:py-3 sm:text-base"
            aria-label="Releer desde el principio">
            <RotateCcw size={17} /> Releer
          </button>
        )}
      </div>
    </section>
  );
}
