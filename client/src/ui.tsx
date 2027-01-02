import { useEffect, useRef, useState } from "react";
import { Brain, Crosshair, Flame, Info, Shield, Wind, X } from "lucide-react";
import { effectiveRarity, heroNameFor, type CardDef, type CardType, type Rarity } from "../../server/src/catalog";
import type { SceneId } from "../../server/src/story";
import { ART } from "./art";
import { ART_THUMB } from "./art-thumb";
import torneoImg from "./assets/scenes/torneo.webp";

// Género elegido para el protagonista: cambia solo su arte (las cartas
// hero-* usan los diseños protagonista-chica-* si se eligió chica).
export type HeroGender = "chico" | "chica";
let currentHeroGender: HeroGender = "chico";
export function setHeroGender(g: HeroGender) { currentHeroGender = g; }
export function heroArtKey(card: CardDef, gender: HeroGender = currentHeroGender): string {
  if (gender === "chica" && card.id.startsWith("hero-")) {
    return card.art.replace("orig/protagonista-", "orig/protagonista-chica-");
  }
  return card.art;
}
import namekImg from "./assets/scenes/namek.webp";
import demonioImg from "./assets/scenes/demonio.webp";
import vacioImg from "./assets/scenes/vacio.webp";
import casaImg from "./assets/scenes/torneo.webp";
import playaImg from "./assets/scenes/namek.webp";
import atalayaImg from "./assets/scenes/torneo.webp";
import salaImg from "./assets/scenes/vacio.webp";
import dojoImg from "./assets/scenes/torneo.webp";
import temploImg from "./assets/scenes/namek.webp";
import capitalImg from "./assets/scenes/torneo.webp";

// Escenarios ilustrados: cada lugar narrado tiene su imagen (casa junto al
// río con huerto, playa, Atalaya, interior de la Sala, dojo, templo Glind
// con su árbol y capital reconstruida). Nada de bandas CSS abstractas.
export const SCENES: Record<SceneId, { img: string; filter: string; label: string }> = {
  ciudad: { img: torneoImg, filter: "hue-rotate(-18deg) saturate(1.1)", label: "Ciudad" },
  paramo: { img: namekImg, filter: "hue-rotate(52deg) sepia(.45) saturate(1.2)", label: "Páramo" },
  namek: { img: namekImg, filter: "none", label: "Namek" },
  torneo: { img: torneoImg, filter: "none", label: "Torneo de Artes Marciales" },
  laboratorio: { img: demonioImg, filter: "hue-rotate(-55deg) saturate(.85) brightness(.9)", label: "Laboratorio" },
  demonio: { img: demonioImg, filter: "none", label: "Reino Demoníaco" },
  bills: { img: vacioImg, filter: "hue-rotate(48deg) saturate(1.15)", label: "Planeta de Bills" },
  vacio: { img: vacioImg, filter: "none", label: "Realidades rotas" },
  casa: { img: casaImg, filter: "none", label: "Casa junto al río" },
  playa: { img: playaImg, filter: "none", label: "Playa" },
  atalaya: { img: atalayaImg, filter: "none", label: "Atalaya" },
  sala: { img: salaImg, filter: "none", label: "Sala del Espacio-Tiempo" },
  dojo: { img: dojoImg, filter: "none", label: "Dojo" },
  templo: { img: temploImg, filter: "none", label: "Templo Glind" },
  capital: { img: capitalImg, filter: "none", label: "Capital reconstruida" },
  "torneo-noche": { img: torneoImg, filter: "brightness(.34) hue-rotate(24deg) saturate(.65)", label: "Torneo de noche" },
};

export function SceneBg({ scene, blur = true, plain = false }: { scene: SceneId; blur?: boolean; plain?: boolean }) {
  const s = SCENES[scene];
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden>
      <img src={s.img} alt="" className={`h-full w-full object-cover ${plain ? "" : "scale-110"} ${!plain && blur ? "blur-[3px]" : ""}`}
        style={plain ? undefined : { filter: `${s.filter} brightness(.82)` }} />
      {!plain && <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/55" />}
    </div>
  );
}

// ── Cartas con los diseños cerrados de Jesús ─────────────────────────────
// Solo entran cartas del juego: personaje recortado
// del fondo verde, centrado sobre fondo de energía según tipo, marco según
// rareza y placa con nombre/forma. Sin cartas placeholder.
export const RARITY_STYLE: Record<Rarity, { text: string; label: string; stars: number }> = {
  N:      { text: "text-slate-200",   label: "N",      stars: 1 },
  R:      { text: "text-sky-200",     label: "R",      stars: 2 },
  SR:     { text: "text-emerald-200", label: "SR",     stars: 3 },
  SSR:    { text: "text-violet-200",  label: "SSR",    stars: 4 },
  UR:     { text: "text-orange-200",  label: "UR",     stars: 5 },
  LR:     { text: "text-yellow-200",  label: "LR",     stars: 6 },
  DIVINA: { text: "text-fuchsia-200", label: "DIVINA", stars: 7 },
};

export const TYPE_STYLE: Record<string, string> = {
  STR: "bg-red-600", AGL: "bg-sky-600", TEQ: "bg-emerald-600", INT: "bg-violet-600", PHY: "bg-amber-600",
};
const TYPE_BG: Record<CardType, string> = {
  STR: "radial-gradient(120% 90% at 50% 0%, #fca5a5 0%, #dc2626 42%, #450a0a 100%)",
  AGL: "radial-gradient(120% 90% at 50% 0%, #bae6fd 0%, #0284c7 42%, #082f49 100%)",
  TEQ: "radial-gradient(120% 90% at 50% 0%, #a5f3fc 0%, #0e7490 42%, #083344 100%)",
  INT: "radial-gradient(120% 90% at 50% 0%, #ddd6fe 0%, #7c3aed 42%, #2e1065 100%)",
  PHY: "radial-gradient(120% 90% at 50% 0%, #fde68a 0%, #d97706 42%, #451a03 100%)",
};
export const TYPE_LABEL: Record<CardType, string> = {
  STR: "Fuerza", AGL: "Agilidad", TEQ: "Técnica", INT: "Inteligencia", PHY: "Físico",
};

// Categoría = linaje/grupo del personaje; tiñe la placa y el filtro de colección.
export interface Category { id: string; label: string; bolt: string }
const CATEGORIES: Record<string, Category> = {
  saiyan:    { id: "saiyan",    label: "Saiyan",          bolt: "#fde047" },
  divino:    { id: "divino",    label: "Poder divino",    bolt: "#e9d5ff" },
  namekiano: { id: "namekiano", label: "Namekiano",       bolt: "#86efac" },
  androide:  { id: "androide",  label: "Androide",        bolt: "#67e8f9" },
  razaFreezer: { id: "raza-freezer", label: "Raza de Freezer", bolt: "#d8b4fe" },
  demonio:   { id: "demonio",   label: "Reino Demoníaco", bolt: "#f9a8d4" },
  majin:     { id: "majin",     label: "Majin",           bolt: "#fbcfe8" },
  humano:    { id: "humano",    label: "Terrícola",       bolt: "#fdba74" },
  fusion:    { id: "fusion",    label: "Fusión",          bolt: "#5eead4" },
  maligno:   { id: "maligno",   label: "Maligno",         bolt: "#fca5a5" },
  guerrero:  { id: "guerrero",  label: "Guerrero",        bolt: "#bfdbfe" },
  exploradoresHielo: { id: "exploradores-hielo", label: "Exploradores de Hielo", bolt: "#a5f3fc" },
};
export function cardCategory(card: CardDef): Category {
  const id = card.id; const form = card.form;
  if (id.startsWith("shallet") || /Fusión/.test(form) || ["gogeta", "gogeta-ssj", "gogeta-blue", "vegetto", "kefla", "kefla-ssj2", "darkarak", "lapis-rudo", "nailaro"].includes(id))
    return CATEGORIES.fusion!;
  // Linaje antes que Maligno: Freezer, Cooler y Glacier son Raza de Freezer
  // en todas sus formas; Darko y Narak son Namekiano aunque sean oscuros.
  if (["glacier", "zargon", "bruk", "vex", "mira", "explorador", "soldado-imperial", "guardia-glacier", "freezer", "cooler"].some((p) => id.startsWith(p)))
    return CATEGORIES.razaFreezer!;
  if (id === "darko" || id === "narak" || id.startsWith("naraka") || id === "escaro") return CATEGORIES.namekiano!;
  if (["capitan-escarcha", "granizo", "ventisca", "bruma", "helada"].includes(id))
    return CATEGORIES.exploradoresHielo!;
  // Daikon purificado ya no es maligno: saiyan puro, como su linaje.
  if (id.startsWith("daikon-purificado") || id.startsWith("daikon-ssj-maligno-purificado"))
    return CATEGORIES.saiyan!;
  if (id === "c17" || id.startsWith("super-c17")) return CATEGORIES.androide!;
  if (/Maligno|maligno|Corrupto|oscuro|Black/.test(form) || id.startsWith("daikon") ||
      ["zuke", "korn", "nasu", "cellion", "hatchi", "morgana", "baby", "super-baby", "vharos", "nyxara", "orvath", "zhalia", "gorath", "velkor", "serath", "kaitha", "dorgath"].some((p) => id.startsWith(p)) ||
      ["cell-base", "cell", "moro", "moro-androide", "moro-merus", "gas", "gas-full", "gas-esqueletico", "zamasu", "goku-black"].includes(id))
    return CATEGORIES.maligno!;
  if (/Dios|Ángel|Hakaishin|Ultra|Beast|divina|Destrucción|Purificado|Rey de Todo/.test(form) ||
      ["zeno", "whis", "vados", "merus", "biru", "biru-destruccion", "nailo-dios", "shin-adulto", "kaio-del-norte", "zakuro"].includes(id))
    return CATEGORIES.divino!;
  if (["nailo", "piccolo"].some((p) => id.startsWith(p))) return CATEGORIES.namekiano!;
  if (["lapis", "rudo", "c18"].some((p) => id.startsWith(p))) return CATEGORIES.androide!;
  if (["gomahra", "gomah", "tamagami", "glorio", "panzy", "arinsu", "degesu", "janemba", "capitan-vorgath", "sylthara", "brukk", "umbrak", "pyraxis"].some((p) => id.startsWith(p))) return CATEGORIES.demonio!;
  if (["buu", "buu-flaco", "super-buu", "kid-buu", "bujin", "majuub", "majin-kuu", "majin-duu"].includes(id)) return CATEGORIES.majin!;
  if (["ren", "ryo", "akira", "luchador", "bandido", "anciana", "hijo", "humano", "publico", "aldeano", "aka", "kaito", "krilin", "tenshinhan", "pan", "uub", "kameshi", "yuna", "yuto", "kael", "madre-de-kael", "padre-de-kael"].some((p) => id.startsWith(p))) return CATEGORIES.humano!;
  if (["shion", "legendario", "shara", "daikon", "hero-", "goku", "vegeta", "gohan", "goten", "trunks", "bardock", "cabba", "caulifla", "kale", "broly", "shallot", "giblet", "nino-saito", "joven-saito", "adulto-saito"]
        .some((p) => id.startsWith(p))) return CATEGORIES.saiyan!;
  return CATEGORIES.guerrero!;
}

export function cardName(card: CardDef, heroName: string | null): string {
  return card.name === "{hero}" ? heroNameFor(currentHeroGender) : card.name;
}

// ── Emblemas de tipo y rarezas épicas ────────────────────────────────────
const TYPE_EMBLEM: Record<CardType, { icon: typeof Flame; grad: string; glow: string }> = {
  STR: { icon: Flame,    grad: "radial-gradient(circle at 35% 28%, #fecaca, #ef4444 52%, #7f1d1d)", glow: "rgba(239,68,68,.9)" },
  AGL: { icon: Wind,     grad: "radial-gradient(circle at 35% 28%, #bae6fd, #0ea5e9 52%, #0c2d4d)", glow: "rgba(56,189,248,.9)" },
  TEQ: { icon: Crosshair,grad: "radial-gradient(circle at 35% 28%, #a7f3d0, #10b981 52%, #064e3b)", glow: "rgba(52,211,153,.9)" },
  INT: { icon: Brain,    grad: "radial-gradient(circle at 35% 28%, #e9d5ff, #a855f7 52%, #3b0764)", glow: "rgba(192,132,252,.95)" },
  PHY: { icon: Shield,   grad: "radial-gradient(circle at 35% 28%, #fde68a, #f59e0b 52%, #78350f)", glow: "rgba(251,191,36,.95)" },
};

export function TypeEmblem({ type, size = 36 }: { type: CardType; size?: number }) {
  const e = TYPE_EMBLEM[type];
  const Icon = e.icon;
  return (
    <span className="flex flex-col items-center" style={{ filter: `drop-shadow(0 0 7px ${e.glow})` }}
      role="img" aria-label={`Tipo ${type}, ${TYPE_LABEL[type]}`}>
      <span className="flex items-center justify-center rounded-full ring-2 ring-white/85"
        style={{ width: size, height: size, background: e.grad, boxShadow: `0 4px 12px rgba(0,0,0,.55), inset 0 -4px 8px rgba(0,0,0,.45), inset 0 3px 5px rgba(255,255,255,.55)` }}>
        <Icon size={Math.round(size * 0.58)} strokeWidth={2.6} className="text-white drop-shadow-[0_2px_2px_rgba(0,0,0,.7)]" />
      </span>
      <span className="-mt-1.5 rounded-full bg-black/75 px-1.5 py-px font-black leading-none text-white ring-1 ring-white/40"
        style={{ fontSize: Math.max(8, Math.round(size * 0.3)) }}>{type}</span>
    </span>
  );
}

// Marco, placa y efectos escalando por rareza. DIVINA = máximo espectáculo.
const RARITY_EPIC: Record<Rarity, { frame: string; plate: string; badge: string; glow: string; holo: number; shine: boolean; particles: boolean }> = {
  N:      { frame: "linear-gradient(160deg,#e2e8f0,#64748b 45%,#cbd5e1 70%,#475569)", plate: "linear-gradient(180deg,rgba(30,41,59,.92),rgba(2,6,23,.96))", badge: "linear-gradient(160deg,#94a3b8,#334155)", glow: "rgba(148,163,184,.35)", holo: 0, shine: false, particles: false },
  R:      { frame: "linear-gradient(160deg,#bae6fd,#0284c7 45%,#7dd3fc 70%,#075985)", plate: "linear-gradient(180deg,rgba(8,47,73,.92),rgba(2,12,27,.96))", badge: "linear-gradient(160deg,#38bdf8,#075985)", glow: "rgba(56,189,248,.5)", holo: 0, shine: false, particles: false },
  SR:     { frame: "linear-gradient(160deg,#a7f3d0,#059669 45%,#6ee7b7 70%,#065f46)", plate: "linear-gradient(180deg,rgba(6,60,44,.92),rgba(2,20,14,.96))", badge: "linear-gradient(160deg,#34d399,#065f46)", glow: "rgba(52,211,153,.55)", holo: 0.25, shine: false, particles: false },
  SSR:    { frame: "linear-gradient(160deg,#f3e8ff,#9333ea 40%,#e9d5ff 62%,#6b21a8 85%,#d8b4fe)", plate: "linear-gradient(180deg,rgba(59,7,100,.92),rgba(20,2,38,.96))", badge: "linear-gradient(160deg,#c084fc,#6b21a8)", glow: "rgba(192,132,252,.65)", holo: 0.45, shine: true, particles: false },
  UR:     { frame: "linear-gradient(160deg,#ffedd5,#ea580c 38%,#fde68a 60%,#9a3412 82%,#fdba74)", plate: "linear-gradient(180deg,rgba(90,32,4,.93),rgba(30,10,2,.97))", badge: "linear-gradient(160deg,#fb923c,#9a3412)", glow: "rgba(251,146,60,.75)", holo: 0.6, shine: true, particles: false },
  LR:     { frame: "linear-gradient(160deg,#fef9c3,#eab308 35%,#fff7cc 55%,#a16207 78%,#fde047)", plate: "linear-gradient(180deg,rgba(96,66,4,.94),rgba(36,24,2,.97))", badge: "linear-gradient(160deg,#fde047,#a16207)", glow: "rgba(250,204,21,.85)", holo: 0.8, shine: true, particles: true },
  DIVINA: { frame: "linear-gradient(160deg,#fdf4ff,#e879f9 28%,#fde047 50%,#22d3ee 72%,#a855f7 92%)", plate: "linear-gradient(180deg,#8a5a12 0%,#5c3a06 55%,#2e1c02 100%)", badge: "linear-gradient(160deg,#f0abfc,#a21caf 55%,#701a75)", glow: "rgba(232,121,249,.95)", holo: 1, shine: true, particles: true },
};

export function RarityBadge({ rarity, tier = 0, size = 15 }: { rarity: Rarity; tier?: number; size?: number }) {
  const e = RARITY_EPIC[rarity];
  return (
    <span className="font-display inline-block rounded-lg px-2 py-0.5 leading-none text-white ring-1 ring-white/70"
      style={{ fontSize: size, background: e.badge, boxShadow: `0 0 14px ${e.glow}, inset 0 2px 3px rgba(255,255,255,.6), inset 0 -3px 5px rgba(0,0,0,.45)`, textShadow: "0 2px 2px rgba(0,0,0,.8)" }}
      role="img" aria-label={`Rareza ${rarity}${tier > 0 ? ` más ${tier}` : ""}`}>
      {rarity}{tier > 0 ? ` +${tier}` : ""}
    </span>
  );
}

// Nombre épico autoajustable: nunca se trunca; encoge y pasa a dos líneas.
export function epicNameSize(name: string, base: number): number {
  const len = name.length;
  const factor = len <= 7 ? 1 : len <= 10 ? 0.88 : len <= 13 ? 0.76 : len <= 17 ? 0.66 : len <= 22 ? 0.57 : 0.5;
  return Math.round(base * factor);
}

const PARTICLES: [number, number, number][] = [[14, 72, 0], [26, 82, 0.7], [48, 88, 1.3], [70, 80, 0.4], [86, 70, 1.0], [60, 92, 1.8], [36, 94, 2.2]];

// Personaje entero con su diseño cerrado (combate, viñetas, inicio).
// La imagen se agranda a todo el alto disponible: sin recortes visibles.
export function CharacterArt({ card, heroName, displayName, rarityTier = 0, className = "", showLabel = true, heroGender, artOverride, plain = false, battleFigure = false }: {
  card: CardDef; heroName?: string | null; displayName?: string; rarityTier?: number; artOverride?: string;
  className?: string; showLabel?: boolean; heroGender?: HeroGender; plain?: boolean; battleFigure?: boolean;
}) {
  const artKey = artOverride ?? heroArtKey(card, heroGender);
  const eff = effectiveRarity(card, rarityTier);
  const cat = cardCategory(card);
  const name = displayName ?? cardName(card, heroName ?? null);
  const [loadedSrc, setLoadedSrc] = useState("");
  useEffect(() => { setLoadedSrc(""); }, [artKey]);
  // En combate, las figuras con giro usan su pose de pelea transparente
  // sobre el campo de batalla; el resto sigue con icono redondo.
  const battleSlug = battleFigure && !artOverride ? combateSlug(card, heroGender) : undefined;
  const [battleSrc, setBattleSrc] = useState("");
  useEffect(() => {
    setBattleSrc("");
    if (!battleSlug) return;
    let alive = true;
    loadGiroSrc(`giro/${battleSlug}/combate.webp`).then((u) => { if (alive && u) setBattleSrc(u); });
    return () => { alive = false; };
  }, [battleSlug]);
  return (
    <div role="img" aria-label={`${name}, ${card.form}, tipo ${card.type}, raza ${cat.label}, rareza ${eff}`}
      className={`flex flex-col items-center justify-end ${className}`}>
      <div className="relative flex min-h-0 w-full flex-1 items-center justify-center [container-type:size]">
        {!plain && !battleSrc && <span aria-hidden className="anim-ki-aura absolute bottom-[4%] left-1/2 h-[72%] w-[86%] -translate-x-1/2 rounded-[50%]"
          style={{ background: `radial-gradient(50% 50% at 50% 62%, ${RARITY_EPIC[eff].glow}, transparent 72%)` }} />}
        {battleSrc ? (
          <img src={battleSrc} alt="" draggable={false} decoding="async"
            className="relative h-full max-h-full w-auto max-w-full object-contain object-bottom drop-shadow-[0_14px_18px_rgba(0,0,0,.55)]" />
        ) : (
        <img src={ART[artKey]} alt="" draggable={false} decoding="async"
          onLoad={(e) => setLoadedSrc(e.currentTarget.src)}
          className={`relative aspect-square h-[min(100cqw,100cqh)] w-[min(100cqw,100cqh)] rounded-full bg-transparent object-cover ring-4 ring-amber-300 [clip-path:circle(50%)] ${plain ? "" : "drop-shadow-[0_12px_16px_rgba(0,0,0,.6)]"} ${loadedSrc ? "opacity-100" : "opacity-0"}`} />
        )}
      </div>
      {showLabel && (
        <div className="mt-1 rounded-xl px-3 py-1.5 text-center ring-1 ring-white/35 backdrop-blur-sm"
          style={{ background: RARITY_EPIC[eff].plate }}>
          <span className="font-display epic-name block whitespace-nowrap leading-[1.02] text-white [word-break:keep-all]"
            style={{ fontSize: epicNameSize(name, 20) }}>{name}</span>
          <span className="block whitespace-nowrap font-bold leading-tight text-white/85" style={{ fontSize: 11 }}>
            {card.form} · {card.type} · <span className={RARITY_STYLE[eff].text}>{eff}{rarityTier > 0 ? ` +${rarityTier}` : ""}</span>
          </span>
        </div>
      )}
    </div>
  );
}

// Arte solo de diálogo (Bulma, Madre de Aka): se ven en sus viñetas pero
// no son cartas ni jugables; sin marco, rareza ni placa de combate.
export function DialogueArt({ artKey, name, className = "", plain = false }: {
  artKey: string; name: string; className?: string; plain?: boolean;
}) {
  return (
    <div role="img" aria-label={name} className={`flex flex-col items-center justify-end ${className}`}>
      <div className="relative flex min-h-0 w-full flex-1 items-center justify-center [container-type:size]">
        {!plain && <span aria-hidden className="anim-ki-aura absolute bottom-[4%] left-1/2 h-[72%] w-[86%] -translate-x-1/2 rounded-[50%]"
          style={{ background: "radial-gradient(50% 50% at 50% 62%, rgba(251,191,36,.45), transparent 72%)" }} />}
        <img src={ART[artKey]} alt={name} draggable={false} decoding="async"
          className={`relative aspect-square h-[min(100cqw,100cqh)] w-[min(100cqw,100cqh)] rounded-full bg-transparent object-cover ring-4 ring-amber-300 [clip-path:circle(50%)] ${plain ? "" : "drop-shadow-[0_12px_16px_rgba(0,0,0,.6)]"}`} />
      </div>
    </div>
  );
}

export function DragonBallIcon({ size = 22, stars = 4, dim = false }: { size?: number; stars?: number; dim?: boolean }) {
  const pos: [number, number][] = [[50, 34], [34, 52], [66, 52], [50, 68], [38, 38], [62, 38], [50, 52]];
  return (
    <span aria-hidden className="relative inline-block shrink-0 rounded-full"
      style={{
        width: size, height: size,
        background: dim
          ? "radial-gradient(circle at 35% 30%, #6b5a4a, #3f342a 70%)"
          : "radial-gradient(circle at 35% 30%, #ffd9a0, #ff8c1a 55%, #d95d00 100%)",
        boxShadow: dim ? "inset 0 0 4px rgba(0,0,0,.6)" : "0 0 8px rgba(255,140,26,.75), inset 0 -3px 6px rgba(120,40,0,.55)",
        opacity: dim ? 0.55 : 1,
      }}>
      {pos.slice(0, stars).map(([x, y], i) => (
        <span key={i} className="absolute rounded-full bg-red-700"
          style={{ left: `${x}%`, top: `${y}%`, width: size * 0.16, height: size * 0.16, transform: "translate(-50%,-50%)" }} />
      ))}
    </span>
  );
}

// Radar Dragón: pantalla verde con barrido y puntos de las bolas reunidas
export function DragonRadar({ balls, size = 132 }: { balls: number; size?: number }) {
  const blips: [number, number][] = [[68, 30], [30, 44], [76, 66], [44, 76], [58, 52], [24, 68], [82, 42]];
  const shown = Math.min(7, balls);
  return (
    <div role="img" aria-label={`Radar Dragón: ${balls} de 7 Bolas de Dragón`}
      className="relative shrink-0 overflow-hidden rounded-full border-4 border-[#9aa3ad] shadow-[0_6px_18px_rgba(0,0,0,.55)]"
      style={{
        width: size, height: size,
        background:
          "repeating-radial-gradient(circle at center, transparent 0 18%, rgba(20,80,40,.55) 18% 19.5%)," +
          "linear-gradient(rgba(20,80,40,.5) 1.5px, transparent 1.5px)," +
          "linear-gradient(90deg, rgba(20,80,40,.5) 1.5px, transparent 1.5px)," +
          "radial-gradient(circle at center, #b9f6c8 0%, #57d977 55%, #1e9e4a 100%)",
        backgroundSize: "100% 100%, 25% 25%, 25% 25%, 100% 100%",
      }}>
      <div className="anim-radar-sweep absolute inset-0 rounded-full"
        style={{ background: "conic-gradient(from 0deg, rgba(255,255,255,.55), transparent 70deg)" }} aria-hidden />
      <span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-900" aria-hidden />
      {blips.slice(0, shown).map(([x, y], i) => (
        <span key={i} className="anim-radar-blip absolute rounded-full bg-orange-500 shadow-[0_0_6px_rgba(255,140,0,.95)]"
          style={{ left: `${x}%`, top: `${y}%`, width: size * 0.075, height: size * 0.075, animationDelay: `${i * 0.18}s` }} aria-hidden />
      ))}
      <span className="absolute bottom-[7%] left-1/2 -translate-x-1/2 rounded-full bg-black/55 px-2 py-0.5 text-[11px] font-bold text-emerald-100">
        {balls}/7
      </span>
    </div>
  );
}


// ── Figuras giro fluido deslizable (tanda verificada: Shion, Shara,
// Glacier, Daikon) ─────────────────────────────────────────────────────
// 72 ángulos transparentes (cada 5°) en giro/<slug>/fNNN.webp.txt junto a
// la web, fuera de la precache del service worker: se piden al verse y
// quedan en caché runtime. Giro continuo interpolado entre ángulos,
// deslizable con dedo/ratón e inercia. Sin fondo: se ve lo que haya detrás.
export const GIRO_FIGURAS: Record<string, string> = {
  "saga1/shion": "shion",
  "saga1/shara": "shara",
  "saga1/glacier": "glacier",
  "saga1/daikon": "daikon",
  "saga1/luchador-torneo-1": "luchador-torneo-1",
  "saga1/luchador-torneo-2": "luchador-torneo-2",
  "saga1/luchador-torneo-3": "luchador-torneo-3",
  "saga1/publico-torneo": "publico-torneo",
  "saga1/luchador-local-2": "luchador-local-2",
  "saga1/humano-ciudad-1": "humano-ciudad-1",
  "saga1/bandido-1": "bandido-1",
  "saga1/bandido-2": "bandido-2",
  "saga1/luchador-tramposo": "luchador-tramposo",
  "saga1/anciana-carta": "anciana-carta",
  "saga1/hijo-anciana": "hijo-anciana",
  "saga1/humano-ciudad-2": "humano-ciudad-2",
  "saga1/soldado-imperial-1": "soldado-imperial-1",
  "saga1/soldado-imperial-2": "soldado-imperial-2",
  "saga1/soldado-imperial-3": "soldado-imperial-3",
  "saga1/guardia-glacier-1": "guardia-glacier-1",
  "saga1/daikon-vagabundo": "daikon-vagabundo",
  "saga1/ren": "ren",
  "saga1/ryo": "ryo",
  "saga1/akira": "akira",
  "saga1/genbu": "genbu",
  "saga1/zargon": "zargon",
  "saga1/bruk": "bruk",
  "saga1/vex": "vex",
  "saga1/mira": "mira",
  "saga1/explorador1": "explorador1",
  "saga1/explorador2": "explorador2",
  "saga1/legendario": "legendario",
  "saga1/guardia-glacier-2": "guardia-glacier-2",
  "saga1/monstruo-herido": "monstruo-herido",
  "saga1/aldeano-pueblo": "aldeano-pueblo",
  "saga1/luchador-local-1": "luchador-local-1",
};
// Pose de combate transparente sobre el campo: todas las figuras con
// combate.webp subido, tengan ya giro 360 o no.
export const COMBATE_FIGURAS: Record<string, string> = {
  "saga1/shion": "shion", "saga1/shara": "shara", "saga1/glacier": "glacier",
  "saga1/daikon": "daikon", "saga1/daikon-vagabundo": "daikon-vagabundo",
  "saga1/ren": "ren", "saga1/ryo": "ryo", "saga1/akira": "akira",
  "saga1/genbu": "genbu", "saga1/zargon": "zargon", "saga1/bruk": "bruk",
  "saga1/vex": "vex", "saga1/mira": "mira", "saga1/explorador1": "explorador1",
  "saga1/explorador2": "explorador2", "saga1/legendario": "legendario",
  "saga1/soldado-imperial-1": "soldado-imperial-1",
  "saga1/soldado-imperial-2": "soldado-imperial-2",
  "saga1/soldado-imperial-3": "soldado-imperial-3",
  "saga1/guardia-glacier-1": "guardia-glacier-1",
  "saga1/guardia-glacier-2": "guardia-glacier-2",
  "saga1/monstruo-herido": "monstruo-herido",
  "saga1/luchador-tramposo": "luchador-tramposo",
  "saga1/aldeano-pueblo": "aldeano-pueblo",
  "saga1/luchador-local-1": "luchador-local-1",
  "saga1/luchador-local-2": "luchador-local-2",
  "saga1/bandido-1": "bandido-1", "saga1/bandido-2": "bandido-2",
  "saga1/anciana-carta": "anciana-carta", "saga1/hijo-anciana": "hijo-anciana",
  "saga1/humano-ciudad-1": "humano-ciudad-1",
  "saga1/humano-ciudad-2": "humano-ciudad-2",
  "saga1/luchador-torneo-1": "luchador-torneo-1",
  "saga1/luchador-torneo-2": "luchador-torneo-2",
  "saga1/luchador-torneo-3": "luchador-torneo-3",
  "saga1/publico-torneo": "publico-torneo",
};
export function combateSlug(card: CardDef, gender?: HeroGender): string | undefined {
  return COMBATE_FIGURAS[heroArtKey(card, gender)];
}
export function giroSlug(card: CardDef, gender?: HeroGender): string | undefined {
  return GIRO_FIGURAS[heroArtKey(card, gender)];
}
export function tieneGiro(card: CardDef): boolean {
  return !!giroSlug(card);
}
const giroCache = new Map<string, Promise<string>>();
function loadGiroSrc(path: string): Promise<string> {
  let pending = giroCache.get(path);
  if (!pending) {
    pending = fetch(path + ".txt?v=giro-fluido-2")
      .then((r) => { if (!r.ok) throw new Error("giro " + r.status); return r.text(); })
      .then((b64) => {
        const bin = atob(b64.trim());
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        return URL.createObjectURL(new Blob([bytes], { type: "image/webp" }));
      })
      .catch(() => { giroCache.delete(path); return ""; });
    giroCache.set(path, pending);
  }
  return pending;
}
const GIRO_FRAMES = 72;
export function FiguraGiro({ card, heroName, className = "" }: {
  card: CardDef; heroName?: string | null; className?: string;
}) {
  const slug = giroSlug(card);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef({ angle: 0, vel: -28, dragging: false, lastX: 0, lastT: 0, auto: true, samples: [] as { t: number; angle: number }[] });
  const framesRef = useRef<(HTMLImageElement | null)[]>(Array(GIRO_FRAMES).fill(null));
  const [loaded, setLoaded] = useState(0);
  useEffect(() => {
    if (!slug) return;
    let alive = true;
    framesRef.current = Array(GIRO_FRAMES).fill(null);
    setLoaded(0);
    // Primero cada 30° para girar enseguida; luego el resto para fluidez total.
    const order = [...Array(12)].map((_, i) => i * 6)
      .concat([...Array(GIRO_FRAMES).keys()].filter((i) => i % 6 !== 0));
    (async () => {
      for (const i of order) {
        if (!alive) return;
        const url = await loadGiroSrc(`giro/${slug}/f${String(i).padStart(3, "0")}.webp`);
        if (!alive || !url) continue;
        const img = new Image();
        img.src = url;
        await img.decode().catch(() => {});
        if (!alive) return;
        framesRef.current[i] = img;
        setLoaded((n) => n + 1);
      }
    })();
    return () => { alive = false; };
  }, [slug]);
  useEffect(() => {
    let raf = 0;
    let prev = performance.now();
    const loop = (t: number) => {
      const dt = Math.min((t - prev) / 1000, 0.05);
      prev = t;
      const st = stateRef.current;
      if (!st.dragging) {
        if (st.auto) st.vel += (-28 - st.vel) * Math.min(dt * 1.2, 1);
        st.angle += st.vel * dt;
        if (!st.auto) {
          st.vel *= Math.pow(0.35, dt); // inercia natural, frena suave
          if (Math.abs(st.vel) < 4) { st.vel = 0; st.auto = true; }
        }
        st.angle = ((st.angle % 360) + 360) % 360; // 360 continuo sin rebote
      }
      const cv = canvasRef.current;
      const ctx = cv?.getContext("2d");
      if (cv && ctx) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.round(cv.clientWidth * dpr), h = Math.round(cv.clientHeight * dpr);
        if (w > 0 && h > 0 && (cv.width !== w || cv.height !== h)) { cv.width = w; cv.height = h; }
        ctx.clearRect(0, 0, w, h);
        // Frame más cercano, sin crossfade: el fundido entre ángulos se veía
        // como doble imagen/raya. 72 frames (5°) ya dan giro fluido.
        const pos = (((st.angle % 360) + 360) % 360) / 360 * GIRO_FRAMES;
        const i = Math.round(pos) % GIRO_FRAMES;
        let img = framesRef.current[i];
        for (let d = 1; !img && d < GIRO_FRAMES; d++) {
          img = framesRef.current[(i + d) % GIRO_FRAMES] ?? framesRef.current[(i - d + GIRO_FRAMES) % GIRO_FRAMES];
        }
        if (img) {
          const s = Math.min(w / img.naturalWidth, h / img.naturalHeight);
          const dw = img.naturalWidth * s, dh = img.naturalHeight * s;
          ctx.drawImage(img, (w - dw) / 2, h - dh, dw, dh);
        }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  if (!slug) return null;
  const name = cardName(card, heroName ?? null);
  return (
    <div role="img" aria-label={`Figura de ${name} girando; desliza para girarla`}
      className={`relative touch-none select-none ${className}`}
      style={{ cursor: "grab" }}
      onPointerDown={(e) => {
        const st = stateRef.current;
        st.dragging = true; st.auto = false; st.vel = 0;
        st.lastX = e.clientX; st.lastT = performance.now();
        st.samples = [{ t: st.lastT, angle: st.angle }];
        try { (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId); } catch { /* noop */ }
      }}
      onPointerMove={(e) => {
        const st = stateRef.current;
        if (!st.dragging) return;
        // Dirección intuitiva: agarras la figura y la arrastras; deslizar a
        // la derecha gira la cara hacia la derecha del jugador. Los frames
        // avanzan en sentido contrario, por eso el signo va invertido.
        // Una pasada de ~260px = vuelta completa 360.
        const degPerPx = 360 / 260;
        const dx = e.clientX - st.lastX;
        st.angle -= dx * degPerPx;
        st.angle = ((st.angle % 360) + 360) % 360;
        st.lastX = e.clientX;
        const now = performance.now();
        st.samples.push({ t: now, angle: st.angle });
        st.samples = st.samples.filter((x) => now - x.t < 120);
      }}
      onPointerUp={() => {
        const st = stateRef.current;
        st.dragging = false;
        // Inercia desde el gesto real (últimos 120ms), con tope para que
        // no salga disparada ni se raye.
        const sm = st.samples;
        if (sm.length >= 2) {
          const a = sm[0], b = sm[sm.length - 1];
          let d = b.angle - a.angle;
          if (d > 180) d -= 360; if (d < -180) d += 360;
          const dt = Math.max((b.t - a.t) / 1000, 0.03);
          st.vel = Math.max(-540, Math.min(540, d / dt));
        } else st.vel = 0;
        st.samples = [];
      }}
      onPointerCancel={() => { stateRef.current.dragging = false; stateRef.current.vel = 0; }}>
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <span aria-hidden className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-black/55 px-3 py-1 text-xs font-bold text-amber-100">
        {loaded < 12 ? "Cargando figura 3D…" : "← desliza para girar →"}
      </span>
    </div>
  );
}

// Figura aprobada de summons/colección: escultura sobre plataforma con el
// nombre grabado en la propia plataforma. Sin carta ni placa antigua encima.
export function CardTile({ card, heroName, owned = true, onClick, onInfo, heroGender }: {
  card: CardDef; heroName: string | null; level?: number; owned?: boolean; dupes?: number;
  rarityTier?: number; onClick?: () => void; onInfo?: () => void; small?: boolean; pending?: boolean; full?: boolean;
  heroGender?: HeroGender;
}) {
  const artKey = heroArtKey(card, heroGender);
  const name = cardName(card, heroName);
  return (
    <div className={`relative aspect-[640/869] select-none overflow-hidden rounded-[14px] bg-transparent ${owned ? "" : "opacity-60 grayscale"}`}
      role="img" aria-label={name}>
      <img src={ART_THUMB[artKey]} alt="" draggable={false} loading="lazy" decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-center" />
      {onClick && (
        <button type="button" onClick={onClick} aria-label={`Ver figura ampliada: ${name}`}
          className="absolute inset-0 z-30 transition-transform active:scale-[.97]" />
      )}
      {onInfo && (
        <button type="button" onClick={(e) => { e.stopPropagation(); onInfo(); }}
          aria-label={`Info de ${name}: ataques y estadísticas`}
          className="absolute left-1.5 top-[36%] z-40 flex h-7 w-7 items-center justify-center rounded-full bg-[#123a7a] text-white shadow-lg ring-2 ring-yellow-300 transition-transform active:scale-90">
          <Info size={15} strokeWidth={2.6} />
        </button>
      )}
    </div>
  );
}

// Carta ampliada a pantalla completa, con su personaje a sangre completa
let bodyLockCount = 0;
export function useBodyScrollLock(active = true) {
  useEffect(() => {
    if (!active) return;
    bodyLockCount += 1;
    document.body.classList.add("modal-open");
    return () => {
      bodyLockCount = Math.max(0, bodyLockCount - 1);
      if (bodyLockCount === 0) document.body.classList.remove("modal-open");
    };
  }, [active]);
}

export function CardZoom({ card, heroName, level, rarityTier = 0, onClose }: {
  card: CardDef; heroName: string | null; level?: number; rarityTier?: number; onClose: () => void;
}) {
  useBodyScrollLock();
  return (
    <div className="perspective-card overlay-contain fixed inset-0 z-[70] flex items-center justify-center overflow-hidden bg-black/95 p-4 pb-safe pt-safe" role="dialog"
      aria-label={`Figura de ${cardName(card, heroName)} ampliada`} onClick={onClose}>
      <div className="anim-card-reveal w-[min(94vw,440px,calc((100dvh-7rem)*0.736))]" onClick={(e) => e.stopPropagation()}>
        {tieneGiro(card) ? (
          <FiguraGiro card={card} heroName={heroName} className="aspect-[640/869] w-full" />
        ) : (
          <CardTile card={card} heroName={heroName} level={level} rarityTier={rarityTier} onClick={onClose} full />
        )}
      </div>
      <button type="button" onClick={onClose} aria-label="Cerrar figura ampliada"
        className="absolute right-4 top-safe-offset-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur">
        <X size={22} />
      </button>
    </div>
  );
}


export function Bar({ value, max, color, label }: { value: number; max: number; color: string; label: string }) {
  const pct = Math.max(0, Math.min(100, (value / Math.max(1, max)) * 100));
  return (
    <div>
      <div className="flex justify-between text-[11px] font-bold text-white/90">
        <span>{label}</span><span>{Math.round(value)} / {Math.round(max)}</span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-black/60 ring-1 ring-white/20">
        <div className={`h-full rounded-full transition-all duration-700 ${color}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  useBodyScrollLock();
  return (
    <div className="overlay-contain fixed inset-0 z-50 flex items-end justify-center bg-black/70 sm:items-center sm:p-4" role="dialog" aria-modal="true" aria-label={title}>
      <div className="anim-pop flex max-h-[calc(100dvh-env(safe-area-inset-top)-0.5rem)] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl bg-[var(--surface)] ring-1 ring-white/15 sm:max-h-[calc(100dvh-2rem)] sm:rounded-3xl lg:max-w-3xl">
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
          <h2 className="font-display min-w-0 truncate text-2xl text-orange-300">{title}</h2>
          <button type="button" onClick={onClose} aria-label="Cerrar"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white">
            <X size={20} />
          </button>
        </div>
        <div className="modal-scroll min-h-0 flex-1 px-4 py-4 pb-safe">
          {children}
        </div>
      </div>
    </div>
  );
}
