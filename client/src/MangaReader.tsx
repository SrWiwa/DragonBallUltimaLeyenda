import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, FastForward, RotateCcw, SkipForward } from "lucide-react";
import { getCard } from "../../server/src/catalog";
import { renderStoryText, swapSpouseCardId, type SceneId } from "../../server/src/story";
import type { StoryScene } from "../../server/src/story-saga1-dialogue";
import { buildStoryPanels, DIALOGUE_ART, isShout, isThought } from "./story-effects";
import { CharacterArt, DialogueArt, SceneBg } from "./ui";

// Lector de historia en viñetas: SIN ningún efecto visual (orden de
// Jesus): nada de ki, luz, aura, líneas de impacto, humo, tono serio,
// onomatopeyas (¡ZAS!), rótulos de técnica, temblores ni animaciones.
// Solo fondo fijo, icono del personaje y bocadillo/cartela. En la
// narración se ven los iconos de TODOS los personajes nombrados.
// Nombre corto bajo cada icono del grupo: legible en móvil sin truncar.
const SHORT_NAME: Record<string, string> = {
  "ren": "Ren", "genbu": "Genbu", "daikon-vagabundo": "Daikon",
  "legendario": "Legendario", "explorador1": "Explorador 1", "explorador2": "Explorador 2",
  "soldado-imperial-1": "Soldado 1", "soldado-imperial-2": "Soldado 2", "soldado-imperial-3": "Soldado 3",
  "guardia-glacier-1": "Guardia 1", "guardia-glacier-2": "Guardia 2",
  "monstruo-herido": "Monstruo", "luchador-tramposo": "Tramposo", "aldeano-pueblo": "Aldeano",
  "luchador-local-1": "Local 1", "luchador-local-2": "Local 2",
  "anciana-carta": "Anciana", "hijo-anciana": "Hijo Anciana",
  "humano-ciudad-1": "Humano 1", "humano-ciudad-2": "Humana 2",
  "luchador-torneo-1": "Torneo 1", "luchador-torneo-2": "Torneo 2", "luchador-torneo-3": "Torneo 3",
  "publico-torneo": "Público",
};

// Rejilla del grupo según cuántos iconos haya: en móvil 3-4 por fila
// (iconos grandes, sin apretar) y en PC una fila ancha o dos si son
// muchos. Todos visibles siempre, ninguno tapado por la cartela.
function groupGridClass(count: number): string {
  if (count <= 2) return "grid-cols-2 max-w-[430px]";
  if (count === 3) return "grid-cols-3 max-w-[580px]";
  if (count === 4) return "grid-cols-4 max-w-[700px]";
  if (count === 5) return "grid-cols-3 sm:grid-cols-5 max-w-[780px]";
  if (count === 6) return "grid-cols-3 sm:grid-cols-6 max-w-[860px]";
  if (count <= 8) return "grid-cols-4 sm:grid-cols-8 max-w-[980px]";
  return "grid-cols-4 sm:grid-cols-6 max-w-[860px]";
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

  return (
    <section className="flex h-full min-h-0 flex-col gap-3" aria-label="Lector manga">
      {/* Viñeta: marco manga grueso, fondo fijo, tocar para avanzar */}
      <div ref={panelRef} role="button" tabIndex={0}
        aria-label={`${isLast
          ? `Última viñeta. ${speaker}: ${render(panel.text)}`
          : `Viñeta ${idx + 1} de ${total}. Toca para avanzar. ${speaker}: ${render(panel.text)}`}`}
        onClick={() => { if (!isLast) go(idx + 1); }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === " " || e.key === "Enter") { e.preventDefault(); go(idx + 1); }
          if (e.key === "ArrowLeft") { e.preventDefault(); go(idx - 1); }
        }}
        className={`relative min-h-0 w-full flex-1 cursor-pointer touch-manipulation select-none overflow-hidden rounded-[4px] bg-black shadow-[8px_8px_0_rgba(0,0,0,.55)] ring-4 outline-none focus-visible:ring-orange-400 ${
          panel.flashback ? "ring-[#4a3418]" : "ring-black"}`}>
        <div aria-hidden className="absolute inset-0">
          <SceneBg scene={panel.sceneBg} blur={false} plain />
        </div>
        <div key={idx} className="absolute inset-0">

          {/* Grupo de personajes nombrados en la narración, todos visibles:
              rejilla de iconos redondos con nombre corto, abajo y centrada,
              sin tapar la cartela ni salirse en móvil o PC. */}
          {panel.arts && panel.arts.length > 1 ? (
            <div className="absolute inset-x-0 bottom-0 z-[3] flex max-h-[62%] justify-center px-3 pb-4 pt-2 sm:px-6 sm:pb-6">
              <div className={`grid w-full items-end justify-items-center gap-x-2 gap-y-2.5 sm:gap-x-3 sm:gap-y-3 ${groupGridClass(panel.arts.length)}`}>
                {panel.arts.map((id) => {
                  let card = null;
                  try { card = getCard(id); } catch { card = null; }
                  const dlg = DIALOGUE_ART[id];
                  if (!card && !dlg) return null;
                  const label = SHORT_NAME[id] ?? card?.name ?? speaker;
                  return (
                    <figure key={id} className="flex w-full min-w-0 max-w-[92px] flex-col items-center gap-1 sm:max-w-[150px]">
                      <div className="aspect-square w-full">
                        {card ? (
                          <CharacterArt card={card} heroName={heroName}
                            displayName={id.startsWith("hero-") ? (gender === "chica" ? "Shara" : "Shion") : card.name}
                            showLabel={false} plain className="h-full w-full" />
                        ) : (
                          <DialogueArt artKey={dlg!} name={label} plain className="h-full w-full" />
                        )}
                      </div>
                      <figcaption className="max-w-full truncate rounded-full bg-black/75 px-2 py-0.5 text-center text-[10px] font-bold leading-tight text-amber-100 ring-1 ring-amber-200/50 sm:text-xs">
                        {label}
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            </div>
          ) : hasArt && (
            <div className={`absolute bottom-[3%] z-[3] h-[54%] w-[46%] max-w-[300px] ${
              panel.side === "left" ? "left-0" : "right-0"}`}>
              {artCard ? (
                <CharacterArt card={artCard} heroName={heroName} displayName={speaker}
                  showLabel={false} plain className="h-full w-full" />
              ) : (
                <DialogueArt artKey={dialogueArtKey!} name={speaker} plain className="h-full w-full" />
              )}
            </div>
          )}


          {/* Bocadillo / cartela de narración: siempre por encima de efectos */}
          {isNarration ? (
            <div className={`absolute inset-x-4 z-[8] border-[3px] p-4 sm:inset-x-6 sm:p-5 text-zinc-900 shadow-[5px_5px_0_rgba(0,0,0,.55)] ${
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
            <div className={`absolute top-4 z-[8] w-fit max-w-[88%] sm:max-w-[68%] ${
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
            <span className="font-display absolute bottom-3 left-3 z-[8] -rotate-2 bg-[#2b1d0e] px-2.5 py-1 text-sm tracking-[.22em] text-amber-100 shadow-[3px_3px_0_rgba(0,0,0,.6)] ring-1 ring-amber-200/70">
              FLASHBACK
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
