import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, FastForward, RotateCcw, SkipForward } from "lucide-react";
import { getCard } from "../../server/src/catalog";
import { renderStoryText, swapSpouseCardId, type SceneId } from "../../server/src/story";
import type { StoryScene } from "../../server/src/story-saga1-dialogue";
import { classifyStoryLine, isFlashbackScene, isShout, isThought, type StoryEffect } from "./story-effects";
import { CharacterArt, DialogueArt, SceneBg } from "./ui";

// Lector de historia en viñetas manga: una viñeta por réplica, avance
// tocando la viñeta (o con botones/teclas), bocadillos con rabillo hacia el
// personaje, cartelas de narración, onomatopeyas y efectos ligeros CSS
// según la narrativa (pelea, explosión, técnica, transformación, impacto,
// serio). El fondo de escena es fijo: solo se mueven personaje y efectos,
// nunca el fondo ni el texto. Respeta prefers-reduced-motion vía theme.css
// (todas las animaciones manga usan clases anim-*).
interface Panel {
  sceneIdx: number; sceneTitle: string; lineIdx: number;
  speaker: string; text: string; note?: string; art?: string; arts?: string[];
  effect: StoryEffect; side: "left" | "right"; firstOfScene: boolean;
  flashback: boolean; sceneBg: SceneId;
}

const PARTICLES: [number, number, number, number][] = [
  [12, 78, 0, 7], [24, 86, 0.12, 5], [38, 80, 0.05, 8], [52, 88, 0.2, 6],
  [66, 82, 0.08, 7], [78, 87, 0.16, 5], [88, 76, 0.02, 8], [45, 92, 0.26, 5],
];

function EffectLayers({ effect, side, hasArt }: { effect: StoryEffect; side: "left" | "right"; hasArt: boolean }) {
  // Sin personaje en la viñeta no hay efecto de ki flotando en el fondo:
  // solo el tono serio (oscurecer/aclarar) puede ir sin personaje.
  if (!hasArt && effect.kind !== "serio") return null;
  const color = effect.color ?? "#facc15";
  const charSide = side === "left" ? "left-0" : "right-0";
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


// Narración sin arte: si el texto habla de un personaje, ese personaje se
// ve en la viñeta (el primero nombrado). Sin personaje nombrado, paisaje.
const NARRATION_ART: [RegExp, string][] = [
  [/\{hero\}/, "hero-base"], [/\bAka\b/, "aka"], [/\bKaito\b/, "kaito-fusion"],
  [/\bKaio del Norte\b/, "kaio-del-norte"], [/\bKai\b/, "kaito"],
  [/\bNailo\b/, "nailo"], [/\bLapis\b/, "lapis"], [/\bRudo\b/, "rudo"],
  [/\bGlacier\b/, "glacier"], [/\bMorgana\b/, "morgana"],
  [/\bEscarcha\b/, "capitan-escarcha"], [/\bGranizo\b/, "granizo"],
  [/\bVentisca\b/, "ventisca"], [/\bBruma\b/, "bruma"],
  [/\bHelada\b/, "helada"],
  [/\bDaikon\b/, "daikon"], [/\bShallot\b/, "shallot"],
  [/\bGiblet\b/, "giblet"], [/\bShallet\b/, "shallet"],
  [/\bBiru\b/, "biru"], [/\bBills\b/, "bills"], [/\bHatchi\b/, "hatchi"],
  [/\bZuke\b/, "zuke"], [/\bKorn\b/, "korn"], [/\bNasu\b/, "nasu"],
  [/\bDarkarak\b/, "darkarak"], [/\bDarko\b/, "darko"],
  [/\bNarak\b/, "narak"], [/\bBujin\b/, "bujin"],
  [/\bCellion\b/, "cellion"], [/\bGomahra\b/, "gomahra"],
  [/Goku Daima/, "goku-daima-ssj4"], [/Vegeta Daima/, "vegeta-daima-ssj3"],
  [/\bGoku\b/, "goku"], [/\bVegeta\b/, "vegeta"],
  [/\bPiccolo\b/, "piccolo"], [/\bGohan\b/, "gohan"],
  [/\bFreezer\b/, "freezer"], [/\bCell\b/, "cell"],
  [/\bBroly\b/, "broly-super-base"],
  // Saga 2: nombrados visibles también cuando la línea no trae arte.
  [/\bKameshi\b/, "kameshi"], [/\bYuna\b|\bYuto\b/, "yuna"],
  [/Niño Saito|\bSaito\b/, "nino-saito"], [/\bEscaro\b/, "escaro"],
  [/General Luno|\bLuno\b/, "general-luno"], [/\bMerus\b/, "merus"],
  [/Capitán Vorgath|\bVorgath\b/, "capitan-vorgath"],
  [/\bSylthara\b/, "sylthara"], [/\bBrukk\b/, "brukk"],
  [/\bUmbrak\b/, "umbrak"], [/\bPyraxis\b/, "pyraxis"],
  [/\bZakuro\b/, "zakuro"], [/\bNaraka\b/, "naraka"],
  [/\bGlorio\b/, "glorio"], [/\bPanzy\b/, "panzy"],
  [/\bShin\b|\bNahare\b/, "shin-adulto"], [/\bArinsu\b/, "arinsu"],
  [/\bDegesu\b/, "degesu"], [/\bTamagami\b/, "tamagami-1"],
  [/Super C-17|Super 17/, "super-c17-gt"], [/Eis Shenron/, "eis-shenron"],
  [/Nuova Shenron/, "nuova-shenron"], [/\bBaby\b/, "baby"],
  [/\bWhis\b/, "whis"], [/\bPan\b/, "pan"],
  [/Morgana transformada|Morgana divina/, "morgana-divina"],
  [/Naraka Potencial|Potencial Desatado de Naraka/, "naraka-potencial"],
  [/\bNailaro\b/, "nailaro"], [/\bVharos\b/, "vharos"], [/\bNyxara\b/, "nyxara"],
  [/\bOrvath\b/, "orvath"], [/\bZhalia\b/, "zhalia"], [/\bGorath\b/, "gorath"],
  [/\bVelkor\b/, "velkor"], [/\bSerath\b/, "serath"], [/\bKaitha\b/, "kaitha"],
  [/\bDorgath\b/, "dorgath"], [/\bJiren\b/, "jiren"],
  [/Glacier Golden|Golden Glacier/, "glacier-dorado"],
  [/Goku Blue/, "goku-blue"], [/Vegeta Blue/, "vegeta-blue"],
  [/Shallot Blue/, "shallot-blue"], [/Giblet God/, "giblet-god"],
  [/\bKael\b/, "kael"], [/\bVexal\b/, "vexal"], [/\bBront\b/, "bront"],
  [/C-17/, "c17"],
];
function narrationArt(text: string): string | undefined {
  let best: { at: number; art: string } | undefined;
  for (const [re, art] of NARRATION_ART) {
    const m = re.exec(text);
    if (m && (!best || m.index < best.at)) best = { at: m.index, art };
  }
  return best?.art;
}

// Arte por hablante cuando la línea no lo trae (formas jóvenes con la carta
// existente de ese personaje; quien no tiene carta no se inventa).
const SPEAKER_ART: Record<string, string> = {
  "Shin joven": "shin-adulto", "Arinsu joven": "arinsu",
  "Degesu joven": "degesu", Whis: "whis", Bills: "bills",
  "Goku Daima": "goku-daima-ssj4", "Vegeta Daima": "vegeta-daima-ssj3",
  "Super C-17": "super-c17-gt", "Super 17": "super-c17-gt",
  Freezer: "freezer", "Eis Shenron": "eis-shenron",
  "Nuova Shenron": "nuova-shenron", Saito: "nino-saito",
  "Niño Saito": "nino-saito",
  Lira: "madre-de-kael", Doran: "padre-de-kael",
  "Soldado de Glacier": "soldado-raso-glacier",
  Vexal: "vexal", Bront: "bront", Kael: "kael", "C-17": "c17",
  Vharos: "vharos", Nyxara: "nyxara", Orvath: "orvath", Zhalia: "zhalia",
  Gorath: "gorath", Velkor: "velkor", Serath: "serath", Kaitha: "kaitha",
  Dorgath: "dorgath", Nailaro: "nailaro", Jiren: "jiren",
  "Morgana transformada": "morgana-divina", "Morgana divina": "morgana-divina",
  "Naraka Potencial Desatado": "naraka-potencial",
  "Goku Blue": "goku-blue", "Vegeta Blue": "vegeta-blue",
  "Shallot Blue": "shallot-blue", "Giblet God": "giblet-god",
  "Glacier Golden": "glacier-dorado", "Kaio del Norte": "kaio-del-norte",
  "Voz de Kaio del Norte": "kaio-del-norte", Biru: "biru",
  Daikon: "daikon-purificado", Zuke: "zuke-ssj", Korn: "korn-ssj", Nasu: "nasu-ssj",
  // Solo diálogo, no jugables: diseño propio sin carta en el catálogo.
  Bulma: "dialogo-bulma", "Madre de Aka": "dialogo-madre-de-aka",
  "Presentadora": "dialogo-presentadora",
  "Satán Jr.": "dialogo-satan-jr",
  "Neva": "dialogo-neva",
  "Giru": "dialogo-giru",
  "Chichi": "dialogo-chichi",
  "Gohan niño": "dialogo-gohan-nino",
  "Kibito joven": "dialogo-kibito-joven",
  "Goku niño GT": "dialogo-goku-nino-gt",
  "Dende": "dialogo-dende",
  "Dabura": "dialogo-dabura",
  "Nailo joven": "dialogo-nailo-joven",
  "Anciano": "dialogo-anciano-gimnasio",
  "Anciano del gimnasio": "dialogo-anciano-gimnasio",
  "Anciano Glind": "dialogo-anciano-glind",
  "Enfermera": "dialogo-enfermera",
  "Soldados parasitados": "dialogo-soldados-parasitados",
  "Anciana saiyan": "dialogo-anciana-matriarca",
  "Anciana": "dialogo-anciana-del-gato",
  "Alma anciana": "dialogo-alma-anciana",
  "Madre de {conyuge}": "dialogo-madre-yuna-yuto",
  "Voz joven": "panzy",
  Boro: "boro", Zaru: "zaru", Kroko: "kroko", Vael: "vael", Raion: "raion",
  Noa: "noa", Darkarak: "darkarak-purificado", Merus: "merus", Hatchi: "hatchi",
  "Niña del reino": "dialogo-nina-reino",
  "Niño del reino": "dialogo-nino-reino",
  "Anciana de la cosecha": "dialogo-anciana-cosecha",
  "Ancianas del agua": "dialogo-ancianas-agua",
  "Ángel de Kroko": "dialogo-angel-kroko",
  "Anciana del río": "dialogo-anciana-rio-kroko",
  "Madre de Zaru": "dialogo-madre-zaru",
  "Ángel de Zaru": "dialogo-angel-zaru",
  "Padre de Raion": "dialogo-padre-raion",
  "Kaioshin de Raion": "dialogo-kaioshin-raion",
  "Anciana de la flor": "dialogo-anciana-flor-vael",
  "Hakaishin del flashback": "dialogo-hakaishin-vael-flashback",
  "Niña rezagada": "dialogo-nina-rezagada",
  "Mujer de la fuente": "dialogo-mujer-fuente",
  "Anciano de la asamblea": "dialogo-anciano-asamblea",
  "Niño maestro": "dialogo-nino-maestro",
  "Kroko cría": "dialogo-kroko-cria",
  "Zaru cría": "dialogo-zaru-cria",
  "Raion cachorro": "dialogo-raion-cachorro",
  "Vael Kaioshin joven": "dialogo-vael-kaioshin-joven",
  "Hermano mayor de Kroko": "dialogo-hermano-mayor-kroko",
  "Hermano de Kroko": "dialogo-hermano-kroko-2",
  "General Sleet": "dialogo-general-sleet", Sleet: "dialogo-general-sleet",
  Comandante: "dialogo-comandante",
  "Compañero saiyan": "dialogo-companero-saiyan",
  Oficial: "dialogo-oficial-glacier", "Oficial de Glacier": "dialogo-oficial-glacier",
  "Voz de soldado": "dialogo-voz-soldado",
  Zahha: "dialogo-zahha", "Goku Black": "dialogo-goku-black",
  Zamasu: "dialogo-zamasu", "Omega Shenron": "dialogo-omega-shenron",
  "Réplica de Baby Vegeta": "baby-vegeta",
  "Fusión de Lapis y Rudo": "lapis-rudo",
};
const DIALOGUE_ART: Record<string, string> = {
  "dialogo-bulma": "orig/bulma",
  "dialogo-madre-de-aka": "orig/madre-de-aka",
  "dialogo-presentadora": "orig/presentadora",
  "dialogo-satan-jr": "orig/satan-jr",
  "dialogo-neva": "orig/neva",
  "dialogo-giru": "orig/giru",
  "dialogo-chichi": "orig/chichi",
  "dialogo-gohan-nino": "orig/gohan-nino",
  "dialogo-kibito-joven": "orig/kibito-joven",
  "dialogo-goku-nino-gt": "orig/goku-nino-gt",
  "dialogo-dende": "orig/dende",
  "dialogo-dabura": "orig/dabura",
  "dialogo-nailo-joven": "orig/nailo-joven",
  "dialogo-anciano-gimnasio": "orig/anciano-gimnasio",
  "dialogo-anciano-glind": "orig/anciano-glind",
  "dialogo-enfermera": "orig/enfermera",
  "dialogo-soldados-parasitados": "orig/soldados-parasitados",
  "dialogo-anciana-matriarca": "orig/anciana-matriarca",
  "dialogo-anciana-del-gato": "orig/anciana-del-gato",
  "dialogo-alma-anciana": "orig/alma-anciana",
  "dialogo-madre-yuna-yuto": "orig/madre-yuna-yuto",
  "dialogo-nina-reino": "orig/dialogo-nina-reino",
  "dialogo-nino-reino": "orig/dialogo-nino-reino",
  "dialogo-anciana-cosecha": "orig/dialogo-anciana-cosecha",
  "dialogo-ancianas-agua": "orig/dialogo-ancianas-agua",
  "dialogo-angel-kroko": "orig/dialogo-angel-kroko",
  "dialogo-anciana-rio-kroko": "orig/dialogo-anciana-rio-kroko",
  "dialogo-madre-zaru": "orig/dialogo-madre-zaru",
  "dialogo-angel-zaru": "orig/dialogo-angel-zaru",
  "dialogo-padre-raion": "orig/dialogo-padre-raion",
  "dialogo-kaioshin-raion": "orig/dialogo-kaioshin-raion",
  "dialogo-anciana-flor-vael": "orig/dialogo-anciana-flor-vael",
  "dialogo-hakaishin-vael-flashback": "orig/dialogo-hakaishin-vael-flashback",
  "dialogo-nina-rezagada": "orig/dialogo-nina-rezagada",
  "dialogo-mujer-fuente": "orig/dialogo-mujer-fuente",
  "dialogo-anciano-asamblea": "orig/dialogo-anciano-asamblea",
  "dialogo-nino-maestro": "orig/dialogo-nino-maestro",
  "dialogo-kroko-cria": "orig/dialogo-kroko-cria",
  "dialogo-zaru-cria": "orig/dialogo-zaru-cria",
  "dialogo-raion-cachorro": "orig/dialogo-raion-cachorro",
  "dialogo-vael-kaioshin-joven": "orig/dialogo-vael-kaioshin-joven",
  "dialogo-hermano-mayor-kroko": "orig/dialogo-hermano-mayor-kroko",
  "dialogo-hermano-kroko-2": "orig/dialogo-hermano-kroko-2",
  "dialogo-general-sleet": "orig/general-sleet",
  "dialogo-comandante": "orig/comandante",
  "dialogo-companero-saiyan": "orig/companero-saiyan",
  "dialogo-oficial-glacier": "orig/oficial-glacier",
  "dialogo-voz-soldado": "orig/voz-soldado",
  "dialogo-zahha": "orig/zahha",
  "dialogo-goku-black": "orig/goku-black",
  "dialogo-zamasu": "orig/zamasu",
  "dialogo-omega-shenron": "orig/omega-shenron",
  "dialogo-daikon-ssj": "orig/daikon-ssj",
  "dialogo-daikon-ssj-maligno": "orig/daikon-ssj-maligno",
};

// Solo viñetas: notas de guion, tokens y resúmenes de arco que el documento
// trae al final de algunos capítulos no son viñetas y no se muestran.
function isMetaLine(speaker: string, text: string): boolean {
  return /^- /.test(text) || /^#{1,3} /.test(text)
    || /^Narración final( del arco)?:/.test(text)
    || /^Saga 2: Saga del Reino/.test(text)
    || /^Tokens de género/.test(text) || /^Tokens de género/.test(speaker)
    || /`\{hero\}`/.test(text)
    || /^(Calendario del plazo|Regla de las grietas|Escala de|Niveles recomendados|Tokens de género|Geografía fija|Marca de Neva|Centro Daima|Daima y GT)/.test(speaker)
    || /^(Narración final|Resumen|Nota de|Canon:|Reglas?:)/.test(speaker);
}
// Texto visible limpio: el guion puede traer markdown de autor (asteriscos
// de acotación/énfasis, almohadillas, comillas de código) y en la viñeta
// solo se lee el texto, sin símbolos literales.
function cleanVisibleText(t: string): string {
  return t
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*\(([^)]+)\)\*/g, "($1)")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/\*/g, "")
    .replace(/^#{1,3} /, "")
    .replace(/`([^`]+)`/g, "$1");
}
function displaySpeaker(speaker: string): string {
  return /^Flashback marcado/.test(speaker) ? "Narración" : speaker;
}

// Correcciones arte/texto capítulos 1-4 (diagnóstico): nombrados visibles,
// bebé sin protagonista adulto y saiyan de la cápsula con arte existente.
function narrationOverride(chapterId: number, text: string):
  { art?: string; arts?: string[]; none?: boolean } | undefined {
  if (chapterId === 1 && /Silencio\. Aka deja la taza/.test(text)) return { arts: ["aka", "rudo"] };
  if (chapterId === 2 && /(hangar en llamas|El bebé se calla|Escribe algo en un papel|La cápsula despega)/.test(text)) {
    return { art: "shallot" };
  }
  if (chapterId === 2 && /La cápsula cayó en la Tierra/.test(text)) return { none: true };
  if (chapterId === 2 && /El flashback se cierra/.test(text)) return { arts: ["hero-base", "shallot"] };
  if (chapterId === 3 && /Ganaron en cincuenta y un segundos/.test(text)) return { arts: ["hero-base", "lapis"] };
  if (chapterId === 4 && /El planeta de Kaio del Norte era diminuto/.test(text)) {
    return { arts: ["kaito", "kaio-del-norte"] };
  }
  // Saga 3: Saito ya es joven en la narración presente; en el flashback
  // del pueblo Kael sale niño con su diseño propio, nunca el adulto.
  if (chapterId >= 121 && chapterId <= 150 && /joven Kael|Kael despertó|ruinas de su pueblo|valle terrícola de casas bajas/.test(text)) {
    return { art: "kael-nino" };
  }
  if (chapterId >= 121 && /\bSaito\b/.test(text) && !/aún era un niño/.test(text)) {
    return { art: /Super Saiyan 2|SSJ2/.test(text) ? "joven-saito-ssj2" : "joven-saito" };
  }
  return undefined;
}

// Fondo por escena: auditoría Saga 2 escena a escena contra lo narrado.
// Cada entrada es el lugar de esa escena (casa/río, playa, Atalaya, Sala,
// dojo, templo, Reino Demoníaco, capital...), no el fondo genérico del
// capítulo: así el desayuno no cae en el torneo ni la Sala en ruinas.
const SAGA2_SCENE_BG: Record<number, SceneId[]> = {
  61: ["casa", "casa", "torneo-noche", "torneo", "torneo"],
  62: ["playa", "playa", "playa", "playa"],
  63: ["torneo", "torneo", "torneo"],
  64: ["torneo", "demonio", "torneo", "torneo"],
  65: ["atalaya", "atalaya", "atalaya"],
  66: ["torneo", "paramo", "torneo"],
  67: ["torneo", "torneo", "torneo", "torneo"],
  68: ["torneo", "torneo", "torneo"],
  69: ["torneo", "paramo", "torneo"],
  70: ["ciudad", "ciudad", "ciudad"],
  71: ["torneo", "torneo", "torneo"],
  72: ["playa", "playa", "playa"],
  73: ["dojo", "dojo", "casa"],
  74: ["ciudad", "dojo", "dojo", "ciudad"],
  75: ["casa", "dojo", "casa"],
  76: ["casa", "casa", "casa", "ciudad"],
  77: ["casa", "templo", "demonio", "templo", "dojo"],
  78: ["casa", "paramo", "casa", "paramo", "templo"],
  79: ["vacio", "casa", "casa", "casa"],
  80: ["casa", "casa", "paramo"],
  81: ["playa", "paramo", "paramo"],
  82: ["atalaya", "atalaya", "sala"],
  83: ["sala", "sala", "atalaya"],
  84: ["casa", "ciudad", "ciudad"],
  85: ["casa", "casa", "templo", "ciudad"],
  86: ["playa", "demonio", "playa", "playa"],
  87: ["templo", "templo", "paramo", "templo"],
  88: ["playa", "dojo", "dojo"],
  89: ["templo", "templo", "templo"],
  90: ["paramo", "paramo", "paramo"],
  91: ["templo", "demonio", "templo", "templo"],
  92: ["ciudad", "demonio", "templo", "templo"],
  93: ["paramo", "vacio", "paramo"],
  94: ["templo", "templo", "templo"],
  95: ["ciudad", "ciudad", "ciudad"],
  96: ["templo", "demonio", "templo", "templo"],
  97: ["paramo", "paramo", "demonio", "demonio"],
  98: ["templo", "templo", "templo", "templo", "templo"],
  99: ["demonio", "demonio", "demonio"],
  100: ["demonio", "demonio", "templo"],
  101: ["demonio", "demonio", "demonio", "demonio", "demonio"],
  102: ["demonio", "demonio", "demonio"],
  103: ["demonio", "paramo", "demonio"],
  104: ["demonio", "paramo", "demonio"],
  105: ["paramo", "demonio", "demonio"],
  106: ["demonio", "demonio"],
  107: ["demonio", "paramo", "demonio"],
  108: ["demonio", "demonio", "paramo"],
  109: ["capital", "capital", "playa"],
  110: ["playa", "capital", "playa"],
  111: ["ciudad", "paramo", "paramo"],
  112: ["capital", "capital", "capital"],
  113: ["playa", "paramo", "playa", "playa"],
  114: ["capital", "capital", "capital", "templo"],
  115: ["ciudad", "ciudad", "ciudad"],
  116: ["capital", "capital", "capital"],
  117: ["demonio", "capital", "vacio"],
  118: ["capital", "vacio", "capital"],
  119: ["capital", "capital", "demonio"],
  120: ["capital", "capital", "bills", "paramo"],
};
// Fondo por escena Saga 3 (121-150): cada escena en su lugar narrado,
// con cortes explícitos cuando la acción salta (tribunal, flota de
// Glacier, umbral de Naraka, montañas de Kael, Patrulla, casa).
const SAGA3_SCENE_BG: Record<number, SceneId[]> = {
  121: ["casa", "casa", "playa"],
  122: ["casa", "casa", "casa"],
  123: ["playa", "playa", "playa"],
  124: ["dojo", "dojo", "dojo"],
  125: ["templo", "templo", "templo"],
  126: ["casa", "casa", "casa"],
  127: ["dojo", "dojo", "casa"],
  128: ["casa", "playa", "casa"],
  129: ["capital", "paramo", "casa"],
  130: ["capital", "vacio", "playa"],
  131: ["paramo", "paramo", "paramo"],
  132: ["demonio", "demonio", "casa"],
  133: ["templo", "templo", "templo"],
  134: ["paramo", "paramo", "paramo"],
  135: ["paramo", "casa", "laboratorio"],
  136: ["casa", "casa", "casa"],
  137: ["laboratorio", "laboratorio", "laboratorio"],
  138: ["paramo", "dojo", "paramo"],
  139: ["paramo", "paramo", "casa"],
  140: ["capital", "vacio", "paramo"],
  141: ["paramo", "paramo", "paramo"],
  142: ["paramo", "paramo", "vacio", "paramo"],
  143: ["demonio", "demonio", "casa"],
  144: ["templo", "templo", "templo"],
  145: ["casa", "casa", "paramo"],
  146: ["paramo", "paramo", "paramo"],
  147: ["paramo", "paramo", "paramo"],
  148: ["paramo", "paramo", "paramo"],
  149: ["paramo", "paramo", "casa"],
  150: ["casa", "templo", "paramo", "demonio", "capital", "casa"],
};
// Fondo por escena Saga 4: cortes donde el título no nombra el lugar.
// 151 pasa de casa a la capital/puerto en la escena 3 («Sin nave, sin
// aviso»): sin esto caía al fallback casa del capítulo.
const SAGA4_SCENE_BG: Record<number, SceneId[]> = {
  151: ["casa", "casa", "capital"],
};
function panelScene(chapterId: number, sceneIdx: number, title: string, fallback: SceneId): SceneId {
  const t = title.toLowerCase();
  if (chapterId >= 151) {
    const saga4 = SAGA4_SCENE_BG[chapterId]?.[sceneIdx];
    if (saga4) return saga4;
    // La noche manda sobre el título: en el 167 «La ciudad se apaga» y
    // «Protocolos y familia» no pueden pisar el torneo-noche con fondos
    // soleados de capital/casa.
    if (fallback === "torneo-noche") return fallback;
    if (/casa|hogar|desayuno|familia/.test(t)) return "casa";
    if (/atalaya/.test(t)) return "atalaya";
    if (/templo|umbral|namek/.test(t)) return "templo";
    if (/capital|patrulla|ciudad/.test(t)) return "capital";
    if (/dojo|escuela|entrenamiento/.test(t)) return "dojo";
    if (/playa|orilla|costa/.test(t)) return "playa";
    if (/laboratorio|taller/.test(t)) return "laboratorio";
    if (/bills|biru|dios destructor/.test(t)) return "bills";
    if (/espacio|flota|universos|sello|grieta/.test(t)) return "vacio";
    return fallback;
  }
  if (chapterId >= 121) return SAGA3_SCENE_BG[chapterId]?.[sceneIdx] ?? fallback;
  if (chapterId >= 61) return SAGA2_SCENE_BG[chapterId]?.[sceneIdx] ?? fallback;
  if (/planeta de kaio|planeta de bills/.test(t)) return "bills";
  if (chapterId === 4 && [3, 4, 5].includes(sceneIdx)) return "bills";
  if (chapterId === 4 && [0, 6].includes(sceneIdx)) return "paramo";
  if (chapterId === 2 && [0, 1].includes(sceneIdx)) return "ciudad";
  if (chapterId === 2) return "paramo";
  if (chapterId === 1 || chapterId === 3) return "paramo";
  if (/sala del espacio/.test(t)) return "sala";
  if (/atalaya/.test(t)) return "atalaya";
  if (/playa|orilla|marea|puerto|bahía|costa/.test(t)) return "playa";
  if (/dojo|gimnasio|escuela de kameshi|fiesta de la tortuga/.test(t)) return "dojo";
  if (/templo/.test(t)) return "templo";
  if (/casa|desayuno|boda|infancia|patio|hogar/.test(t)) return "casa";
  if (/capital|reconstruir/.test(t)) return "capital";
  return fallback;
}

export function MangaReader({ chapterId, scene, scenes, heroName, gender, onReachEnd, sceneOffset = 0 }: {
  chapterId: number; scene: SceneId; scenes: StoryScene[]; sceneOffset?: number;
  heroName: string | null; gender: "chico" | "chica";
  /** Se llama cuando la lectura llega a la última viñeta (o se salta a ella). */
  onReachEnd: (reached: boolean) => void;
}) {
  const panels = useMemo<Panel[]>(() => {
    const out: Panel[] = [];
    scenes.forEach((sc, sceneIdx0) => { const sceneIdx = sceneIdx0 + sceneOffset;
      const sides = new Map<string, "left" | "right">();
      // Forma vigente por personaje dentro de la escena: quien se
      // transforma sigue transformado en las viñetas siguientes (también
      // en narración) hasta que el texto lo destransforma. Sin esto el
      // protagonista alternaba SSJ/base viñeta sí, viñeta no.
      const formState = new Map<string, string>();
      const FORM_BY_TEXT: [RegExp, string][] = [
        [/ultra ego del instinto/i, "hero-ultra-ego-instinto"],
        [/ultra ego/i, "hero-ultra-ego"],
        [/ultra instinto señal|ui señal/i, "hero-ui-sign"],
        [/blue evolution/i, "hero-blue-evo"],
        [/super saiyan blue|ssj blue|\bblue\b/i, "hero-blue"],
        [/super saiyan dios|ssj dios|\bgod\b/i, "hero-god"],
        [/ssj4 limit breaker|limit breaker/i, "hero-ssj4-lb"],
        [/super saiyan 4|ssj4/i, "hero-ssj4"],
        [/super saiyan 3|ssj3/i, "hero-ssj3"],
        [/super saiyan 2|ssj2/i, "hero-ssj2"],
        [/super saiyan|ssj(?!\d)/i, "hero-ssj"],
      ];
      const updateHeroForm = (text: string) => {
        if (/se destransforma|vuelve a (su )?forma base|vuelve a base|el aura se apaga|pelo vuelve a ser negro|deja de brillar/i.test(text)) {
          formState.set("{hero}", "hero-base"); return;
        }
        if (!/\{hero\}|Shion|Shara/.test(text)) return;
        if (!/transform|enciende|entra en|despierta|activa|se convierte|aura|pelo|brilla|dorado|azul|violeta/i.test(text)) return;
        for (const [re, art] of FORM_BY_TEXT) if (re.test(text)) { formState.set("{hero}", art); return; }
      };
      sc.lines.filter((line) => line.speaker !== "Semilla" && !isMetaLine(line.speaker, line.text)).forEach((line, lineIdx) => {
        const sideKey = displaySpeaker(line.speaker);
        if (!sides.has(sideKey)) {
          sides.set(sideKey, sides.size % 2 === 0 ? "left" : "right");
        }
        const override = line.speaker === "Narración"
          ? narrationOverride(chapterId, line.text) : undefined;
        out.push({
          sceneIdx, sceneTitle: sc.title, lineIdx,
          speaker: cleanVisibleText(sideKey),
          text: cleanVisibleText(line.text.replace(/^\. /, "")),
          note: line.note ? cleanVisibleText(line.note) : line.note,
          // Cónyuge según género: Yuna con chico, Yuto con chica, sin
          // duplicar al personaje en la ruta contraria.
          arts: (override?.arts ?? line.arts)?.map((id) => swapSpouseCardId(id, gender)),
          art: (() => {
            if (override?.none) return undefined;
            updateHeroForm(line.text);
            const speakerArt = SPEAKER_ART[line.speaker];
            // Hablante con diseño propio fijo: su arte manda sobre un
            // `art` de línea equivocado (p. ej. secundarios con arte del
            // protagonista). Las formas variables quedan fuera.
            const fixedSpeaker = speakerArt && !/^(Saito|Nasu|Korn|Zuke|Daikon|Darkarak)$/.test(line.speaker);
            let art = override?.art
              ?? (fixedSpeaker ? speakerArt : line.art)
              ?? line.arts?.[0] ?? speakerArt;
            if (sideKey === "Narración") {
              const named = narrationArt(line.text);
              // Arte de narración que no es de nadie nombrado en el texto:
              // fuera; se usa el primer nombrado o ninguno.
              if (!override?.art && art && named && art !== named
                  && !/\{hero\}|Shion|Shara/.test(line.text)) art = named;
              if (!art) art = named;
              // El protagonista en narración va en su forma vigente.
              if ((art === "hero-base" || !art) && /\{hero\}|Shion|Shara/.test(line.text)) {
                art = formState.get("{hero}") ?? art ?? "hero-base";
              }
              if (/Daikon/.test(line.text) && formState.get("Daikon")) art = formState.get("Daikon");
            } else if (line.speaker === "{hero}") {
              if (art && art !== "hero-base") formState.set("{hero}", art);
              else if (formState.get("{hero}") && formState.get("{hero}") !== "hero-base"
                  && !/se destransforma|vuelve a base/i.test(line.text)) art = formState.get("{hero}");
            } else if (art) {
              formState.set(line.speaker, art);
            }
            return swapSpouseCardId(art ?? "", gender) || undefined;
          })(),
          flashback: isFlashbackScene(chapterId, sceneIdx, sc.title, sc.flashback),
          sceneBg: panelScene(chapterId, sceneIdx, sc.title, scene),
          effect: classifyStoryLine(line, { chapterId, sceneTitle: sc.title }),
          side: sides.get(sideKey) ?? "left",
          firstOfScene: lineIdx === 0,
        });
      });
    });
    return out;
  }, [chapterId, scene, scenes, gender, sceneOffset]);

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
    <section className="flex h-full min-h-0 flex-col gap-2" aria-label="Lector manga">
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
            <div className="absolute inset-x-0 bottom-0 z-[3] flex h-[62%] items-end justify-center pb-8"
              style={panel.flashback ? { filter: "sepia(.55) grayscale(.35) contrast(1.04)" } : undefined}>
              {panel.arts.map((id) => {
                let card = null;
                try { card = getCard(id); } catch { card = null; }
                return card ? (
                  <div key={id} className="anim-manga-enter-r h-full max-w-[260px] shrink"
                    style={{ width: `${Math.min(36, 100 / panel.arts!.length)}%` }}>
                    <CharacterArt card={card} heroName={heroName}
                      displayName={id.startsWith("hero-") ? (gender === "chica" ? "Shara" : "Shion") : card.name}
                      showLabel={true} className="h-full w-full" />
                  </div>
                ) : null;
              })}
            </div>
          ) : hasArt && (
            <div className={`absolute bottom-0 z-[3] h-[66%] w-[52%] max-w-[320px] ${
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
          {panel.effect.onomatopoeia && !panel.effect.label && hasArt && (
            <p aria-hidden className={`anim-manga-ono font-display absolute z-[6] -rotate-6 text-5xl leading-none text-yellow-300 sm:text-6xl ${
              panel.flashback ? "bottom-[24%]" : "bottom-[6%]"} ${
              panel.side === "left" ? "left-[5%]" : "right-[5%]"}`}
              style={{ textShadow: "3px 3px 0 #7c2d12, -2px -2px 0 #000, 0 0 24px rgba(255,150,0,.8)" }}>
              {panel.effect.onomatopoeia}
            </p>
          )}

          {/* Bocadillo / cartela de narración: siempre por encima de efectos */}
          {isNarration ? (
            <div className={`anim-bubble-pop absolute inset-x-3 z-[8] border-[3px] p-3 text-zinc-900 shadow-[5px_5px_0_rgba(0,0,0,.55)] ${
              panel.flashback ? "border-[#4a3418] bg-[#f3e2b8]" : "border-black bg-[#fff8e1]"} ${
              "top-3"}`}>
              <p lang="es" className={`break-words font-semibold italic leading-[1.35] [hyphens:auto] ${
                /^SAGA \d+/.test(panel.text)
                  ? "whitespace-pre-line text-center font-display text-4xl not-italic tracking-wide"
                  : "text-[clamp(13px,2.1dvh,17px)]"}`}>
                {render(panel.text)}
              </p>
            </div>
          ) : (
            <div className={`anim-bubble-pop absolute top-3 z-[8] w-fit max-w-[92%] sm:max-w-[72%] ${
              panel.side === "left" ? "left-3" : "right-3"}`}>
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
                <p className={`break-words text-[clamp(13px,2.1dvh,17px)] leading-[1.35] [hyphens:auto] ${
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
      <div className="flex shrink-0 flex-nowrap gap-1.5 sm:gap-2">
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
