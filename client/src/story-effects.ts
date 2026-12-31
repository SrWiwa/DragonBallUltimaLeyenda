// Efectos de viñeta manga para la historia narrativa.
//
// Cada réplica de la saga se clasifica en un efecto visual (ninguno, pelea,
// explosión, técnica, transformación, impacto o serio) con reglas sobre el
// texto y la escena, más overrides en los momentos clave de la Saga 1
// (muerte de Aka y primer Super Saiyan, SSJ2, SSJ3, SSJ4 descontrolado y
// controlado, Biru contra Bills, muerte y resurrección del protagonista,
// Daikon purificado y el final). Es SOLO presentación narrativa: en el
// combate jugable no hay transformaciones ni fusiones (cada carta lucha en
// su forma; las formas y fusiones son cartas aparte).
export type StoryEffectKind =
  | "ninguno" | "pelea" | "explosion" | "tecnica"
  | "transformacion" | "impacto" | "serio";

export interface StoryEffect {
  kind: StoryEffectKind;
  /** Rótulo estilo manga (nombre de técnica o de forma). */
  label?: string;
  /** Color del aura/rayo de la técnica o transformación. */
  color?: string;
  /** Onomatopeya de la viñeta (¡BOOM!, ¡ZAS!…). */
  onomatopoeia?: string;
  /** Arte frontal a mostrar si la réplica no trae uno (o debe cambiar). */
  art?: string;
  /** Tono sobrio: muerte, resurrección, purificación o cierre. */
  serioTone?: "muerte" | "resurreccion" | "purificacion" | "final";
}

export interface StoryLineLike {
  speaker: string; text: string; note?: string; art?: string;
}
export interface StoryEffectContext {
  chapterId: number; sceneTitle?: string;
}

const norm = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

// ── Overrides de momentos clave (capítulo + patrón del texto) ─────────────
interface Override {
  chapter: number; pattern: RegExp; effect: StoryEffect;
}
const OVERRIDES: Override[] = [
  // Cap. 8: primer Super Saiyan y Super Saiyan Maligno (Daikon).
  { chapter: 8, pattern: /pelo dorado, los ojos verdes/,
    effect: { kind: "transformacion", label: "¡SUPER SAIYAN!", color: "#facc15", art: "dialogo-daikon-ssj" } },
  { chapter: 8, pattern: /super saiyan maligno arraso/,
    effect: { kind: "transformacion", label: "¡SUPER SAIYAN MALIGNO!", color: "#a855f7", art: "dialogo-daikon-ssj-maligno" } },
  // Cap. 11: muerte de Aka (serio, sin espectáculo).
  { chapter: 11, pattern: /aka murio contando/,
    effect: { kind: "serio", serioTone: "muerte", art: "aka" } },
  // Cap. 12: primer Super Saiyan del protagonista tras perder a Aka.
  { chapter: 12, pattern: /no vais a quitarme a nadie mas/,
    effect: { kind: "transformacion", label: "¡SUPER SAIYAN!", color: "#facc15", art: "hero-ssj" } },
  { chapter: 12, pattern: /glacier se equivoco/,
    effect: { kind: "transformacion", label: "¡SUPER SAIYAN!", color: "#facc15", art: "hero-ssj", onomatopoeia: "¡GRAAAH!" } },
  { chapter: 12, pattern: /primer super saiyan de esta epoca/,
    effect: { kind: "impacto", onomatopoeia: "¡KRAK!", art: "hero-ssj" } },
  // Cap. 17: Aka resucita.
  { chapter: 17, pattern: /aka esta de rodillas en la hierba, respirando/,
    effect: { kind: "serio", serioTone: "resurreccion", art: "aka" } },
  { chapter: 17, pattern: /bienvenida de vuelta, aka/,
    effect: { kind: "serio", serioTone: "resurreccion", art: "aka" } },
  // Cap. 22: SSJ2 protegiendo, no vengando.
  { chapter: 22, pattern: /el ki estalla\. no como el primer super saiyan/,
    effect: { kind: "transformacion", label: "¡SUPER SAIYAN 2!", color: "#fde047", art: "hero-ssj2" } },
  { chapter: 22, pattern: /en super saiyan 2 rompe la replica de hatchi/,
    effect: { kind: "impacto", onomatopoeia: "¡KRAK!", art: "hero-ssj2" } },
  // Cap. 26: SSJ2 contra la réplica de Freezer.
  { chapter: 26, pattern: /se transforma en ssj2/,
    effect: { kind: "transformacion", label: "¡SUPER SAIYAN 2!", color: "#fde047", art: "hero-ssj2" } },
  // Cap. 30: SSJ3 de tres minutos contra Bujin.
  { chapter: 30, pattern: /el ki sube como una marea/,
    effect: { kind: "transformacion", label: "¡SUPER SAIYAN 3!", color: "#fbbf24", art: "hero-ssj3" } },
  { chapter: 30, pattern: /el ssj3 de \{hero\} dura tres minutos/,
    effect: { kind: "pelea", onomatopoeia: "¡ZAS!", art: "hero-ssj3" } },
  // Cap. 38: SSJ4 descontrolado.
  { chapter: 38, pattern: /el pelaje cubrio el cuerpo de \{hero\}/,
    effect: { kind: "transformacion", label: "¡SSJ4 DESCONTROLADO!", color: "#ef4444", art: "hero-ssj4", onomatopoeia: "¡GRAAAH!" } },
  { chapter: 38, pattern: /primer golpe lo partio en dos/,
    effect: { kind: "impacto", onomatopoeia: "¡KRAK!", art: "hero-ssj4" } },
  // Cap. 41: SSJ4 controlado y esfera de destrucción de Biru.
  { chapter: 41, pattern: /\{hero\} se transformo\. el pelaje, la cola, los ojos firmes/,
    effect: { kind: "transformacion", label: "¡SUPER SAIYAN 4!", color: "#f97316", art: "hero-ssj4" } },
  { chapter: 41, pattern: /cuatro\. ssj4\. y sigo siendo/,
    effect: { kind: "transformacion", label: "¡SUPER SAIYAN 4!", color: "#f97316", art: "hero-ssj4" } },
  { chapter: 41, pattern: /una esfera de destruccion nacio sobre su mano/,
    effect: { kind: "tecnica", label: "¡ESFERA DE DESTRUCCIÓN!", color: "#a855f7", art: "biru-corrupto" } },
  { chapter: 41, pattern: /la esfera cayo\. \{hero\} se interpuso en ssj4/,
    effect: { kind: "explosion", onomatopoeia: "¡BOOM!", art: "hero-ssj4" } },
  // Cap. 43: Biru contra Bills; Bills rompe la hechicería, no a su hijo.
  { chapter: 43, pattern: /bills salio bostezando\. luego vio a biru/,
    effect: { kind: "impacto", onomatopoeia: "¡PUM!", art: "bills" } },
  { chapter: 43, pattern: /la esfera de destruccion crecio\. \{hero\} se transformo en ssj4/,
    effect: { kind: "transformacion", label: "¡SUPER SAIYAN 4!", color: "#f97316", art: "hero-ssj4" } },
  { chapter: 43, pattern: /bills golpeo una ultima vez, no para destruir a biru/,
    effect: { kind: "serio", serioTone: "purificacion", art: "biru" } },
  { chapter: 43, pattern: /la corrupcion se agrieto/,
    effect: { kind: "serio", serioTone: "purificacion", art: "biru" } },
  // Cap. 48: el protagonista muere protegiendo a Aka.
  { chapter: 48, pattern: /el golpe atraveso a \{hero\}/,
    effect: { kind: "serio", serioTone: "muerte", art: "hero-ssj4" } },
  { chapter: 48, pattern: /ha muerto protegiendo a una humana/,
    effect: { kind: "serio", serioTone: "muerte" } },
  { chapter: 48, pattern: /hoy, solo silencio/,
    effect: { kind: "serio", serioTone: "muerte" } },
  // Cap. 50: muerte y resurrección del protagonista.
  { chapter: 50, pattern: /\{hero\} murio protegiendo a una amiga/,
    effect: { kind: "serio", serioTone: "muerte", art: "hero-ssj4" } },
  { chapter: 50, pattern: /\{hero\} volvio a la vida en namek/,
    effect: { kind: "serio", serioTone: "resurreccion", art: "hero-base" } },
  // Cap. 58: Daikon purificado.
  { chapter: 58, pattern: /la purificacion no fue un rayo de luz/,
    effect: { kind: "serio", serioTone: "purificacion", art: "daikon" } },
  { chapter: 58, pattern: /daikon cayo de rodillas, puro por primera vez/,
    effect: { kind: "serio", serioTone: "purificacion", art: "daikon" } },
  // Cap. 83: Niño Saito SSJ1 solo dentro de la Sala, arte dorado.
  { chapter: 83, pattern: /el pelo se le levanta dorado/,
    effect: { kind: "transformacion", label: "¡SAITO SSJ!", color: "#facc15", art: "nino-saito-ssj" } },
  // Cap. 118: SSJ4 Limit Breaker sin ki divino.
  { chapter: 118, pattern: /limit breaker/,
    effect: { kind: "transformacion", label: "¡SSJ4 LIMIT BREAKER!", color: "#f97316", art: "hero-ssj4-lb" } },
  // Cap. 60: sellado de Morgana y cierre de la saga.
  { chapter: 60, pattern: /empujo con el, ki contra ki/,
    effect: { kind: "tecnica", label: "¡SELLO ENTRE TODOS!", color: "#facc15", art: "hero-ssj4" } },
  { chapter: 60, pattern: /la puerta se cerro\. shallet/,
    effect: { kind: "serio", serioTone: "final", art: "shallet" } },
  { chapter: 60, pattern: /y asi termino la saga de morgana/,
    effect: { kind: "serio", serioTone: "final" } },
];

// ── Técnicas canónicas y descriptivas ─────────────────────────────────────
const TECHNIQUES: { pattern: RegExp; label: string; color: string }[] = [
  { pattern: /kamehameha( final| x10| blue| instantaneo)?/, label: "¡KAMEHAMEHA!", color: "#38bdf8" },
  { pattern: /canon galick|galick/, label: "¡CAÑÓN GALICK!", color: "#c084fc" },
  { pattern: /destello final|final flash/, label: "¡DESTELLO FINAL!", color: "#fde047" },
  { pattern: /makankosappo|canon de haz especial/, label: "¡MAKANKOSAPPO!", color: "#fbbf24" },
  { pattern: /genkidama|bola de energia vital/, label: "¡GENKIDAMA!", color: "#7dd3fc" },
  { pattern: /masenko/, label: "¡MASENKO!", color: "#facc15" },
  { pattern: /taiyoken|destello solar/, label: "¡TAIYOKEN!", color: "#fef08a" },
  { pattern: /hakai/, label: "¡HAKAI!", color: "#a855f7" },
  { pattern: /esfera de destruccion/, label: "¡ESFERA DE DESTRUCCIÓN!", color: "#a855f7" },
  { pattern: /ataque big bang|big bang/, label: "¡ATAQUE BIG BANG!", color: "#60a5fa" },
  { pattern: /puno del dragon/, label: "¡PUÑO DEL DRAGÓN!", color: "#fbbf24" },
  { pattern: /sello namekiano|golpea el sello|clava en el sello|el sello se/, label: "¡SELLO NAMEKIANO!", color: "#4ade80" },
  { pattern: /contencion criogenica al maximo|hielo en las mutaciones/, label: "¡CONTENCIÓN CRIOGÉNICA!", color: "#67e8f9" },
  { pattern: /cortina de ki|barrera de ki|barrera sobre|levanto una barrera|reforzo la barrera/, label: "¡BARRERA DE KI!", color: "#7dd3fc" },
  { pattern: /(lanza|lanzo) (un ataque|una onda|un rayo)|rayo de \w+ (partio|quemo|atraveso)|onda de ki|onda de energia|onda demoniaca|rafaga de ki|chorro de ki|absorbe cada onda/, label: "¡ONDA DE KI!", color: "#38bdf8" },
];

// Arte de la forma nueva cuando la transformación es del protagonista y la
// réplica no trae arte de esa forma (la narrativa sí transforma; el combate
// jugable no: allí cada forma es su propia carta).
const HERO_FORM_ART: { pattern: RegExp; label: string; color: string; art: string }[] = [
  { pattern: /ssj4|super saiyan 4/, label: "¡SUPER SAIYAN 4!", color: "#f97316", art: "hero-ssj4" },
  { pattern: /ssj3|super saiyan 3/, label: "¡SUPER SAIYAN 3!", color: "#fbbf24", art: "hero-ssj3" },
  { pattern: /ssj2|super saiyan 2/, label: "¡SUPER SAIYAN 2!", color: "#fde047", art: "hero-ssj2" },
  { pattern: /super saiyan maligno/, label: "¡SUPER SAIYAN MALIGNO!", color: "#a855f7", art: "daikon" },
  { pattern: /super saiyan|ssj/, label: "¡SUPER SAIYAN!", color: "#facc15", art: "hero-ssj" },
];

const PELEA_ONOMATOPEYAS = ["¡ZAS!", "¡POW!", "¡BAM!", "¡WHAM!"];

export function classifyStoryLine(
  line: StoryLineLike, ctx: StoryEffectContext,
): StoryEffect {
  const text = norm(`${line.text} ${line.note ?? ""}`);
  const scene = norm(ctx.sceneTitle ?? "");
  const isNarration = line.speaker === "Narración" || line.speaker === "Semilla";

  for (const o of OVERRIDES) {
    if (o.chapter === ctx.chapterId && o.pattern.test(text)) return { ...o.effect };
  }

  // Serio: resurrecciones y muertes contadas, no amenazas ("¡vas a morir!"
  // es pelea, no duelo). Negaciones fuera ("no murió", "casi muero").
  if (/(volvio a la vida|vuelve a la vida|ha resucitado|resucito|bienvenida de vuelta|bienvenido de vuelta)/.test(text)
      && !/(podriamos|si algun dia|para resucitar|necesitamos resucitar|quiero resucitar)/.test(text)) {
    return { kind: "serio", serioTone: "resurreccion" };
  }
  if (!/(no murio|casi muero|casi murio|no te murieras|no pienso quedarme|como aka cuando murio|habia muerto protegiendo|muertes que son|si no esta muerto|si no esta muerta|no esta muerto|no esta muerta)/.test(text)
      && (isNarration
        ? /(murio|ha muerto|muerte de|funeral|entierro|tumba|sin vida|ya no respira|dejo de respirar|cuerpo sin vida)/.test(text)
        : /(ha muerto|esta muerto|esta muerta|murio protegiendo)/.test(text))) {
    return { kind: "serio", serioTone: "muerte" };
  }
  if (/(purificarse|quedo purificado|ya purificado|sin mutaciones|sin venas negras)/.test(text) && isNarration) {
    return { kind: "serio", serioTone: "purificacion" };
  }

  // Transformación / fusión narrativa (solo historia: en combate, cartas).
  // Solo acción presente narrada: fuera falsos positivos cotidianos o
  // conversacionales («infusión» contiene «fusión de»; «se fusionan porque
  // se quieren» hablando de otros; «si se transforma…» hipotético; relatos
  // en pasado de transformaciones ya ocurridas).
  const fusion = isNarration
    && /\b(se fusionan en|se fusionaron|la fusion de .+ es|se han fusionado|fusionados)\b/.test(text)
    && !/(insinuada|posibilidad|broma|promesa|asusta|nunca|si se fusionan|podriamos)/.test(text);
  const transformVerb = isNarration
    && /(se transforma en|se transformo en|se transformo\.|se transformo y|enciende el super saiyan|entra en super saiyan|entra en ssj|el pelaje cubrio|pelo dorado crecio|aura dorada estalla|el ki estalla)/.test(text)
    && !/(^| )si (se transforma|{hero} se transforma)|no se transforma|sin transformarse/.test(text);
  if (fusion) {
    return { kind: "transformacion", label: "¡FUSIÓN!", color: "#5eead4", onomatopoeia: "¡FLASH!" };
  }
  if (transformVerb) {
    const form = HERO_FORM_ART.find((f) => f.pattern.test(text));
    // El arte de la forma es de quien se transforma, no siempre del
    // protagonista: Daikon, Saito, Glacier, Morgana, Nailo, Darkarak…
    const subjectArt =
      /daikon/.test(text) ? (/maligno/.test(text) ? "dialogo-daikon-ssj-maligno" : "dialogo-daikon-ssj")
      : /saito/.test(text) ? line.art
      : /glacier/.test(text) ? (/black|negro/.test(text) ? "glacier-black" : /golden|dorado/.test(text) ? "glacier-dorado" : line.art)
      : /morgana/.test(text) ? "morgana-divina"
      : /nailo/.test(text) ? (/orange|naranja/.test(text) ? "nailo-orange" : line.art)
      : /darkarak/.test(text) ? line.art
      : /\{hero\}|shion|shara/.test(text) ? form?.art
      : line.art;
    return {
      kind: "transformacion",
      label: form?.label ?? "¡TRANSFORMACIÓN!",
      color: form?.color ?? "#facc15",
      art: subjectArt ?? line.art,
    };
  }

  // Técnica nombrada o descrita (rayo, onda, esfera, barrera, sello…).
  // Fuera planes y metáforas: "sin disparar", "no fue un rayo", semillas.
  const tecnicaNegada = /(sin disparar|no disparar|no fue un rayo|dispararle|si disparamos|aprendiera a dispararnos)/.test(text);
  const tecnicaActuada = isNarration
    || (line.text.trim().startsWith("¡") && line.text.trim().endsWith("!"));
  for (const t of TECHNIQUES) {
    if (line.speaker === "Semilla" || tecnicaNegada || !tecnicaActuada) break;
    if (t.pattern.test(text)) {
      // "un cañón de roca" es paisaje, no técnica.
      if (/canon de (roca|piedra)/.test(text) && !/galick|makanko/.test(text)) continue;
      return { kind: "tecnica", label: t.label, color: t.color, art: line.art };
    }
  }

  // Explosión (sin negaciones: "no hubo explosión", "sin explosiones").
  if (!/(no hubo explosion|sin grandes explosiones|sin explosiones|no es una explosion|explosivo\?|no explotan|no arraso|no hubo una explosion|el estadio explota|detras de cada explosion)/.test(text)
      && ((isNarration && /(explosion|explota|exploto|detonacion|detono|onda expansiva|hongo de|estallo el|estallo la|estallaron|planeta estallo)/.test(text))
        || (isNarration && /(arraso|arrasando|se derrumbo|derrumbe|suelo desaparecio|quemo el aire|polvo se asento)/.test(text)))) {
    return { kind: "explosion", onomatopoeia: "¡BOOM!", art: line.art };
  }

  // Impacto: un golpe grande y concreto.
  if (!/(se partio en dos ecos|sombra de cellion se partio)/.test(text)
      && /(partio en dos|partio un|rompio la armadura|rompio el|atraveso|estrello contra|lanzo contra la montana|golpe final|derribo|agrieto|deshizo en colores|rompio el eco|salio despedid|lo lanzo contra|partiria montanas|habrian partido montanas)/.test(text)) {
    return { kind: "impacto", onomatopoeia: "¡KRAK!", art: line.art };
  }

  // Metáforas e hipótesis no son pelea: corazón golpeando costillas,
  // escuchar antes de golpear, entrenar en silencio, cerrar un flashback.
  if (/(corazon golpeandole|corazon golpeando|antes de golpear|entrena en silencio|puno\. patada\. respiracion|el flashback se cierra|volvemos al presente|pelear y divertirse|comprar sin pelearse|se entrena para vivir mejor|no de pelear por sobrevivir|el eco se apaga|estadio antiguo|mira a goku pelear|observado la pelea|nadie dono ki|gohan, nino, llora|sin que me comparen|peleas mejor cuando|no ha estado mal pelear|entrenan con .* una tecnica nueva: proteger|se va sobre el mar helado|bajan soldados demon| cerraron las tres grietas|habia cruzado de nuevo marcado|calculo el precio)/.test(text)) {
    return { kind: "ninguno", art: line.art };
  }

  // Pelea: acción física concreta narrada, no la palabra «pelea» en una
  // reflexión, un eco tranquilo o una metáfora.
  const fightWords = /(ataca primero|ataca rapido|ataca igual|ataco|atacaron|golpea|golpeo|golpean|golpearon|intercambian golpes|intercambio final|ultimo intercambio|asalto es|combate es|combate estalla|pelean|pelea con|pelea en|pelea contra|peleo para|peleo como|peleo a su lado|pelea pareja|lucha se mueve|esquiva|esquivo|bloquea|bloqueo|bloqueos|embiste|embistio|zarpazo|patada giratoria|barrido|contraataca|contraataque|se interpuso|se interpone|retrocedio herido|herido por una onda|presion de ki hacia|presiona con golpes|multiplicaba su imagen|dejaba golpear aire|se deslizo entre sombras|no golpeo a|golpeo el suelo|ataco con|atacaron con|cayo de rodillas, derrotado|golpe directo|golpe fue directo|rompio la barrera con un golpe|se lanzo contra|corto el paso|deslizo hacia|rompian los absorbedores|golpes fisicos|cayeron sobre la capital|aguanto su frente)/.test(text);
  if (fightWords && (isNarration || /(combate|duelo|pelea|batalla)/.test(scene))) {
    const idx = Math.abs(text.length) % PELEA_ONOMATOPEYAS.length;
    return { kind: "pelea", onomatopoeia: PELEA_ONOMATOPEYAS[idx], art: line.art };
  }

  return { kind: "ninguno", art: line.art };
}

/** ¿La réplica es un grito? Bocadillo con borde grueso y leve giro. */
export function isShout(line: StoryLineLike): boolean {
  const t = line.text.trim();
  return t.startsWith("¡") && t.endsWith("!")
    && (t.length <= 60 || /[A-ZÁÉÍÓÚÑ]{4,}/.test(t));
}

/** ¿Es un pensamiento/aparte? Bocadillo de nube (borde discontinuo). */
export function isThought(line: StoryLineLike): boolean {
  return /(para si|pensando|en voz baja|aparte|murmura|susurra)/i.test(line.note ?? "");
}

// ── Flashbacks por escena (índices 0-based en SAGA1_DIALOGUE) ───────────
// Varios capítulos mezclan presente y pasado: marcar todo el capítulo
// teñiría el presente. Mapa revisado escena a escena; el lector pinta
// estas viñetas en sepia/blanco y negro con marco y rótulo FLASHBACK.
export const FLASHBACK_SCENES: Record<number, number[]> = {
  2: [0, 1, 2],
  4: [1, 2, 3, 4, 5],
  8: [0, 1, 2],
  9: [1, 2, 3],
  14: [1, 2],
  18: [0, 1, 2],
  23: [1, 2, 3],
  27: [0, 1],
  31: [0, 1],
  37: [1, 2],
  42: [1, 2, 3],
  49: [0, 1, 2, 3, 4],
  55: [0, 1],
};

export function isFlashbackScene(
  chapterId: number, sceneIdx: number, sceneTitle = "", marked = false,
): boolean {
  if (marked) return true;
  if ((FLASHBACK_SCENES[chapterId] ?? []).includes(sceneIdx)) return true;
  // Red de seguridad: título explícito de flashback en capítulos futuros.
  return /^flashback\b/i.test(sceneTitle.trim());
}
