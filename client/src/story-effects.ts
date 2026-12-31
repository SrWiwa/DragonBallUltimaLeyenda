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
  // El SSJ normal de Daikon aún no tiene diseño aprobado (pendiente de
  // enseñar a Jesús): la viñeta va sin arte y sin aura/rótulo flotando,
  // nunca con el arte maligno/base haciéndolo pasar por SSJ normal.
  { chapter: 8, pattern: /pelo dorado, los ojos verdes/,
    effect: { kind: "ninguno" } },
  { chapter: 8, pattern: /super saiyan maligno arraso/,
    effect: { kind: "transformacion", label: "¡SUPER SAIYAN MALIGNO!", color: "#a855f7", art: "daikon-ssj-maligno-purificado" } },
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
    effect: { kind: "serio", serioTone: "purificacion", art: "daikon-purificado" } },
  { chapter: 58, pattern: /daikon cayo de rodillas, puro por primera vez/,
    effect: { kind: "serio", serioTone: "purificacion", art: "daikon-purificado" } },
  // Cap. 83: Niño Saito SSJ1 solo dentro de la Sala, arte dorado.
  { chapter: 83, pattern: /el pelo se le levanta dorado/,
    effect: { kind: "transformacion", label: "¡SAITO SSJ!", color: "#facc15", art: "nino-saito-ssj" } },
  // Cap. 118: SSJ4 Limit Breaker sin ki divino. Solo la viñeta en que
  // cambia: mencionar «Limit Breaker» después no repite la transformación.
  { chapter: 118, pattern: /el ssj4 de \{hero\} cambio sin dejar de ser ssj4/,
    effect: { kind: "transformacion", label: "¡SSJ4 LIMIT BREAKER!", color: "#f97316", art: "hero-ssj4-lb" } },
  // Cap. 60: sellado de Morgana y cierre de la saga.
  { chapter: 60, pattern: /empujo con el, ki contra ki/,
    effect: { kind: "tecnica", label: "¡SELLO ENTRE TODOS!", color: "#facc15", art: "hero-ssj4" } },
  { chapter: 60, pattern: /la puerta se cerro\. shallet/,
    effect: { kind: "serio", serioTone: "final", art: "shallet" } },
  { chapter: 60, pattern: /y asi termino la (saga|amenaza) de morgana/,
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
  // Hakai solo cuando alguien lo usa/borra en la viñeta: mencionarlo,
  // recordarlo, negarlo o hablar del residual no pone aura a nadie.
  { pattern: /(lanza|lanzo|lanzando|usa|uso|usando|activa|activo|dispara|disparo|prepara|preparo|forma|formo|crea|creo|invoca|invoco|desata|desato|concentra|concentro|extiende|extendio|borra|borro|borrando|destruye|destruyo|aniquila|aniquilo|interpuso)[^.]{0,48}hakai|hakai (borro|borra|destruyo|destruye|aniquilo|deshizo|consumio|devoro)|esfera de hakai (cayo|crecio|nacio|avanzo|descendio|descendia)|hakai (directo|completo|total) contra/, label: "¡HAKAI!", color: "#a855f7" },
  { pattern: /esfera de destruccion (nacio|crecio|cayo|descendio|avanzo|se formo)|lanza una esfera de destruccion|lanzo una esfera de destruccion/, label: "¡ESFERA DE DESTRUCCIÓN!", color: "#a855f7" },
  { pattern: /ataque big bang|big bang/, label: "¡ATAQUE BIG BANG!", color: "#60a5fa" },
  { pattern: /puno del dragon/, label: "¡PUÑO DEL DRAGÓN!", color: "#fbbf24" },
  { pattern: /golpea el sello|clava en el sello|activa el sello|sello namekiano (cayo|se cerro|atrapo)/, label: "¡SELLO NAMEKIANO!", color: "#4ade80" },
  { pattern: /contencion criogenica|hielo de glacier (contuvo|cubrio|cerro|atrapo|congelo)|glacier (activo|lanzo|levanto)[^.]{0,30}hielo/, label: "¡CONTENCIÓN CRIOGÉNICA!", color: "#67e8f9" },
  { pattern: /(levanto|reforzo|activo|creo|mantiene|mantuvo|interpuso)[^.]{0,30}(barrera|cortina de ki)|barrera (sobre|de ki) (aguanto|contuvo|protegio|detuvo)/, label: "¡BARRERA DE KI!", color: "#7dd3fc" },
  { pattern: /(lanza|lanzo|dispara|disparo|descarga|descargo) (un ataque|una onda|un rayo|una rafaga|un chorro)|rayo de \w+ (partio|quemo|atraveso|golpeo)|(onda|rafaga|chorro) de (ki|energia) (golpeo|atraveso|partio|quemo|derribo|salio|estallo)/, label: "¡ONDA DE KI!", color: "#38bdf8" },
];

// Arte de la forma nueva cuando la transformación es del protagonista y la
// réplica no trae arte de esa forma (la narrativa sí transforma; el combate
// jugable no: allí cada forma es su propia carta).
const HERO_FORM_ART: { pattern: RegExp; label: string; color: string; art: string }[] = [
  { pattern: /ultra ego del instinto/, label: "¡ULTRA EGO DEL INSTINTO!", color: "#c084fc", art: "hero-final" },
  { pattern: /ultra ego/, label: "¡ULTRA EGO!", color: "#a855f7", art: "hero-ultra-ego" },
  { pattern: /ultra instinto senal|ui senal/, label: "¡ULTRA INSTINTO SEÑAL!", color: "#e2e8f0", art: "hero-ui-sign" },
  { pattern: /ultra instinto/, label: "¡ULTRA INSTINTO!", color: "#e2e8f0", art: "hero-ui" },
  { pattern: /blue evolution/, label: "¡BLUE EVOLUTION!", color: "#2563eb", art: "hero-blue-evo" },
  { pattern: /super saiyan blue|ssj blue|\bblue\b/, label: "¡SUPER SAIYAN BLUE!", color: "#38bdf8", art: "hero-blue" },
  { pattern: /dios super saiyan|super saiyan dios|ssj dios/, label: "¡DIOS SUPER SAIYAN!", color: "#f87171", art: "hero-god" },
  { pattern: /ssj4 limit breaker|limit breaker/, label: "¡SSJ4 LIMIT BREAKER!", color: "#f97316", art: "hero-ssj4-lb" },
  { pattern: /ssj4|super saiyan 4/, label: "¡SUPER SAIYAN 4!", color: "#f97316", art: "hero-ssj4" },
  { pattern: /ssj3|super saiyan 3/, label: "¡SUPER SAIYAN 3!", color: "#fbbf24", art: "hero-ssj3" },
  { pattern: /ssj2|super saiyan 2/, label: "¡SUPER SAIYAN 2!", color: "#fde047", art: "hero-ssj2" },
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
  if (/(volvio a la vida|vuelve a la vida|resucito|bienvenida de vuelta|bienvenido de vuelta)/.test(text)
      && !/(podriamos|si algun dia|para resucitar|necesitamos resucitar|quiero resucitar|desde que|habia|hace (dos|tres|un) dias|cuando volvio|despues de que volvio|ha resucitado y piensa)/.test(text)) {
    return { kind: "serio", serioTone: "resurreccion" };
  }
  // Muerte en escena, no tumba/piedra/recuerdo ni «como una tumba».
  if (!/(no murio|casi muero|casi murio|no te murieras|no pienso quedarme|como aka cuando murio|habia muerto protegiendo|muertes que son|si no esta muerto|si no esta muerta|no esta muerto|no esta muerta|no era una tumba|como una tumba|piedra con|nombre grabado|recuerdo de|piensa en)/.test(text)
      && (isNarration
        ? /(\bmurio\b|ha muerto|muerte de \w+ (fue|dejo|cerro)|sin vida|ya no respira|dejo de respirar|cuerpo sin vida|hoy, solo silencio)/.test(text)
        : /(ha muerto|esta muerto|esta muerta)/.test(text)
          && !/(mi padre esta muerto|muere de verdad|kael murio)/.test(text))) {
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
  // Fusión solo si hay sujetos nombrados y resultado conocido: un resumen
  // de batalla que menciona «fusionados» no es una viñeta de fusión.
  // Fusión solo si el verbo de fusión está junto a los dos sujetos:
  // un resumen de batalla que menciona a Lapis/Rudo o a Super 17 como
  // «fusión de androides» no es una viñeta de fusión de ellos.
  const fusionPairs: [RegExp, RegExp, string][] = [
    [/\blapis\b/, /\brudo\b/, "lapis-rudo"],
    [/\bcaulifla\b/, /\bkale\b/, /ssj2|super saiyan 2/.test(text) ? "kefla-ssj2" : "kefla"],
    [/\bdarko\b/, /\bnarak\b/, /purific/.test(text) ? "darkarak-purificado" : "darkarak"],
    [/\bkai\b/, /\bkaio\b/, "kaito-fusion"],
    [/\bshallot\b/, /\bgiblet\b/, "shallet"],
    [/\bnailo\b/, /\bescaro\b/, "nailaro"],
    [/\bgoku\b/, /\bvegeta\b/, "gogeta"],
  ];
  const fusionMatch = /\b(se fusionan|se fusionaron|se han fusionado|se fusiona|la fusion de|fusion de)\b/.exec(text);
  const fusionArt = fusionMatch ? fusionPairs.find(([a, b]) => {
    const near = (re: RegExp) => {
      const m = re.exec(text);
      return !!m && Math.abs(m.index - fusionMatch.index) <= 90;
    };
    return near(a) && near(b);
  })?.[2] : undefined;
  const fusion = isNarration && !!fusionArt
    && !/(insinuada|posibilidad|broma|promesa|asusta|nunca|si se fusionan|podriamos|no se fusionan|porque se quieren|fusion de androides|fusion de otros)/.test(text);
  if (fusion) {
    return { kind: "transformacion", label: "¡FUSIÓN!", color: "#5eead4", onomatopoeia: "¡FLASH!", art: fusionArt };
  }

  // Transformación: acción presente o anuncio de quien la ve («¡{hero}
  // está despertando el Dios!», «¡Super Saiyan controlado!» de Aka sobre
  // Saito). Fuera hipotéticos («podía transformarse», «si se transforma»),
  // recuerdos y formas ya activas que solo se mencionan.
  const transformHypothetical = /(casi se convierte|podia transformarse|podria transformarse|si se transforma|si \{hero\} se transforma|si se transformara|no se transforma|sin transformarse|sin transformarse|cuando me transforme|antes de transformarse\.|no es una transformacion|ni un despertar|destello no es)/.test(text);
  const transformVerbRe = /(se transforma|se transformo|transformarse en|enciende el|enciende su|entra en (super saiyan|ssj|blue|ultra|dios)|esta despertando|despertando el (dios|blue|ultra|super saiyan)|lo ha despertado|ha despertado el (dios|blue|ultra)|despierta el (super saiyan|ssj|blue|ultra|dios|potencial)|activa el (super saiyan|ssj|blue|ultra)|se convierte en|el pelaje cubrio|pelo dorado crecio|pelo se le (vuelve|volvio|levanta|levanto) dorado|pelo se eriza plateado|pelo se tino del|aura dorada estalla|aura se vuelve azul profundo|azul se oscurece|el ki estalla|cambio a (super saiyan|ssj|blue)|paso a (super saiyan|ssj|blue)|sube a (super saiyan|ssj)|envolvio su cuerpo|dejo que su propio ki subiera|ultra ego (incompleto )?(aparecio|desperto)|algo desperto en \{hero\}|desciende dorado|potencial desatado[^.]{0,40}ha despertado|ha despertado[^.]{0,40}potencial|domina por fin la forma|se le levanta dorado)/;
  const transformMatch = transformVerbRe.exec(text);
  const dialogueFormShout = !isNarration
    && /^¡(super saiyan|ssj|blue|ultra|golden|black|fusion)/.test(norm(line.text.trim()));
  const transformVerb = !transformHypothetical
    && ((isNarration && !!transformMatch) || dialogueFormShout
      || (!isNarration && /(esta despertando el|lo ha despertado)/.test(text)));
  if (transformVerb) {
    const verbAt0 = transformVerbRe.exec(text)?.index ?? 0;
    const formWindow = text.slice(verbAt0, verbAt0 + 160);
    const form = HERO_FORM_ART
      .map((f) => ({ f, at: f.pattern.exec(formWindow)?.index ?? -1 }))
      .filter((x) => x.at >= 0 && !new RegExp(`sin (?:${x.f.pattern.source})`).test(text))
      .sort((a, b) => a.at - b.at)[0]?.f
      ?? HERO_FORM_ART.find((f) => f.pattern.test(text)
        && !new RegExp(`sin (?:${f.pattern.source})`).test(text));
    const maligno = /super saiyan maligno|ssj maligno/.test(text);
    const saitoAge = ctx.chapterId < 121 ? "nino-saito"
      : ctx.chapterId < 211 ? "joven-saito" : "adulto-saito";
    const saitoArt = /ssj3|super saiyan 3/.test(text) ? (saitoAge === "adulto-saito" ? "adulto-saito-ssj3" : `${saitoAge}-ssj2`)
      : /ssj2|super saiyan 2/.test(text) ? (saitoAge === "nino-saito" ? "nino-saito-ssj" : `${saitoAge}-ssj2`)
      : `${saitoAge}-ssj`;
    // Sujeto = nombrado más cercano ANTES del verbo en su frase («Daikon
    // pide… {hero} se transforma» es del héroe, no de Daikon; «{hero}
    // entra en SSJ2… Arranca el control de Nasu» tampoco es de Nasu).
    const verbAt = transformMatch?.index ?? 0;
    const candidates: [RegExp, string | undefined][] = [
      [/\{hero\}|\bshion\b|\bshara\b/, form?.art],
      [/\bsaito\b/, saitoArt],
      [/\bzahha\b/, "dialogo-zahha"],
      // Daikon SSJ normal: sin diseño aprobado, sin arte (ver cap. 8).
      [/\bdaikon\b/, maligno ? "daikon-ssj-maligno-purificado" : undefined],
      [/\bglacier\b/, /black|negro/.test(text) ? "glacier-black" : /golden|dorado/.test(text) ? "glacier-dorado" : "glacier-final"],
      [/\bmorgana\b/, ctx.chapterId >= 207 && ctx.chapterId <= 209 ? "morgana-divina" : "morgana"],
      [/\bnailo\b/, /orange|naranja/.test(text) ? "nailo-orange" : /divina|dios/.test(text) ? "nailo-dios" : "nailo-potencial"],
      [/\bzuke\b/, maligno ? "zuke-maligno" : "zuke-ssj"],
      [/\bkorn\b/, maligno ? "korn-maligno" : "korn-ssj"],
      [/\bnasu\b/, maligno ? "nasu-maligno" : "nasu-ssj"],
      [/\baka\b/, /kaio-ken|kaioken/.test(text) ? "aka-kaioken" : "aka-potencial"],
      [/\bkaito\b|\bkai\b/, /kaio-ken|kaioken/.test(text) ? "kaito-kaioken" : "kaito-potencial"],
      [/\bcellion\b/, "cellion-perfecto"],
      [/\bgomahra\b/, /tercer ojo|se transformo/.test(text) ? "gomahra-tercer-ojo" : "gomahra-monstruo"],
      [/\bshallot\b/, /blue/.test(text) ? "shallot-blue" : /dios|god/.test(text) ? "shallot-god" : /ssj3|super saiyan 3/.test(text) ? "shallot-ssj3" : /ssj2|super saiyan 2/.test(text) ? "shallot-ssj2" : "shallot-ssj"],
      [/\bgiblet\b/, /dios|god/.test(text) ? "giblet-god" : "giblet-ssj"],
      [/\bdarkarak\b/, /purific/.test(text) || ctx.chapterId >= 245 ? "darkarak-purificado" : "darkarak"],
      [/\bnaraka\b/, "naraka-potencial"],
      [/\bgoku\b/, /blue/.test(text) ? "goku-blue" : /ultra instinto/.test(text) ? "goku-ui" : /ssj4|super saiyan 4|pelaje rojo/.test(text) ? "goku-gt-ssj4" : /ssj|super saiyan/.test(text) ? "goku-ssj" : "goku"],
      [/\bvegeta\b/, /blue/.test(text) ? "vegeta-blue" : /ultra ego/.test(text) ? "vegeta-ultra-ego" : /ssj4|super saiyan 4/.test(text) ? "vegeta-gt-ssj4" : /ssj|super saiyan/.test(text) ? "vegeta-ssj" : "vegeta"],
      [/\bgohan\b/, "gohan"],
      [/\bbroly\b/, "broly-super-base"],
    ];
    let subject: { at: number; art: string | undefined } | undefined;
    for (const [re, art] of candidates) {
      const g = new RegExp(re.source, "g");
      let m: RegExpExecArray | null;
      while ((m = g.exec(text))) {
        if (m.index <= verbAt && (!subject || m.index > subject.at)) {
          subject = { at: m.index, art };
        }
      }
    }
    // Sin sujeto antes del verbo: hablante que grita su forma, anuncio
    // sobre el héroe, o forma solo del héroe (Dios/Blue/UI/Ultra Ego).
    const speakerSubject = line.speaker === "{hero}" ? form?.art
      : line.speaker === "Saito" || line.speaker === "Niño Saito" ? saitoArt
      : line.speaker === "Zuke" ? "zuke-ssj" : line.speaker === "Korn" ? "korn-ssj"
      : line.speaker === "Nasu" ? "nasu-ssj"
      : line.speaker === "Glacier" || line.speaker === "Glacier Golden" ? "glacier-dorado"
      : undefined;
    const heroOnlyForm = form && ["hero-god", "hero-blue", "hero-blue-evo", "hero-ui", "hero-ui-sign", "hero-ultra-ego", "hero-final"].includes(form.art);
    const subjectArt = subject?.art
      ?? (dialogueFormShout ? speakerSubject : undefined)
      ?? (/\{hero\}/.test(text) || heroOnlyForm ? form?.art : undefined)
      ?? speakerSubject;
    // Aka anunciando el SSJ de Saito: el arte es de Saito (contexto de la
    // escena), nunca aura de transformación sobre Aka.
    const announcedSaito = line.speaker === "Aka" && dialogueFormShout ? saitoArt : undefined;
    return {
      kind: "transformacion",
      label: maligno ? "¡SUPER SAIYAN MALIGNO!"
        : subjectArt === "dialogo-zahha" ? "¡SUPER ZAHHA!"
        : subjectArt === "glacier-dorado" ? "¡GOLDEN GLACIER!"
        : subjectArt === "naraka-potencial" ? "¡POTENCIAL DESATADO!"
        : form?.label ?? "¡TRANSFORMACIÓN!",
      color: maligno ? "#a855f7" : form?.color ?? "#facc15",
      art: announcedSaito ?? subjectArt,
    };
  }

  // Técnica nombrada o descrita (rayo, onda, esfera, barrera, sello…).
  // Fuera planes y metáforas: "sin disparar", "no fue un rayo", semillas.
  const tecnicaNegada = /(no lanzo|no lanza|no usar un hakai|todavia no habia manifestado|habia borrado|habia entrado, habia borrado|no era un hakai|borraria|sin disparar|no disparar|no fue un rayo|dispararle|si disparamos|aprendiera a dispararnos|en vez de una onda|sin hakai|no hubo hakai|no era hakai|hakai residual|no almaceno hakai|sin tocarla|si el hakai|orden|¡[^!]{0,30}, (cortina|barrera|hielo))/.test(text);
  // Diálogo: solo quien grita SU técnica («¡KAMEHAMEHA!»), no quien ordena
  // a otro («¡Nailo, cortina de ki! ¡Kaito, barrera!») ni quien la nombra.
  const tecnicaActuada = isNarration
    || /¡[^!]{0,40}(kamehameha|canon galick|destello final|makankosappo|genkidama|masenko|taiyoken|hakai|ataque big bang|puno del dragon)[^!]{0,20}!/.test(norm(line.text.trim()));
  for (const t of TECHNIQUES) {
    if (line.speaker === "Semilla" || tecnicaNegada || !tecnicaActuada) break;
    const tm = t.pattern.exec(text);
    if (tm) {
      // "un cañón de roca" es paisaje, no técnica.
      if (/canon de (roca|piedra)/.test(text) && !/galick|makanko/.test(text)) continue;
      // Actor = nombrado más cercano antes del verbo de la técnica
      // («rayo de Gomahra… Nailo levantó una barrera» → Nailo).
      const saitoAge = ctx.chapterId < 121 ? "nino-saito"
        : ctx.chapterId < 211 ? "joven-saito" : "adulto-saito";
      const actors: [RegExp, string][] = [
        [/\{hero\}/, "hero-base"], [/\bsaito\b/, saitoAge],
        [/\bglacier\b/, "glacier-final"], [/\bnailo\b/, "nailo"],
        [/\baka\b/, "aka"], [/\bkaito\b|\bkai\b/, "kaito"],
        [/\blapis\b/, "lapis"], [/\brudo\b/, "rudo"],
        [/\bbiru\b/, ctx.chapterId < 44 ? "biru-corrupto" : "biru"],
        [/\bbills\b/, "bills"], [/\bmorgana\b/, "morgana"],
        [/\bhatchi\b/, "hatchi"], [/\bcellion\b/, "cellion"],
        [/\bgomahra\b/, "gomahra"], [/\bdarkarak\b/, "darkarak-purificado"],
        [/\bvael\b/, "vael"], [/\braion\b/, "raion"], [/\bzaru\b/, "zaru"],
        [/\bboro\b/, "boro"], [/\bkroko\b/, "kroko"], [/\bmerus\b/, "merus"],
        [/\bshallot\b/, "shallot-blue"], [/\bgiblet\b/, "giblet-god"],
        [/\bgoku\b/, "goku-blue"], [/\bvegeta\b/, "vegeta-blue"],
        [/\bzuke\b/, "zuke-ssj"], [/\bkorn\b/, "korn-ssj"], [/\bnasu\b/, "nasu-ssj"],
        [/\bdaikon\b/, "daikon-purificado"], [/\bnaraka\b/, "naraka-potencial"],
        [/\bwhis\b/, "whis"], [/\bjiren\b/, "jiren"], [/figura esbelta/, "kroko"],
      ];
      const sentStart = Math.max(text.lastIndexOf(".", tm.index), text.lastIndexOf(":", tm.index)) + 1;
      let actor: { at: number; art: string } | undefined;
      for (const [re, art] of actors) {
        const g = new RegExp(re.source, "g");
        let m: RegExpExecArray | null;
        while ((m = g.exec(text))) {
          if (m.index >= sentStart && m.index <= tm.index + tm[0].length
              && (!actor || m.index > actor.at)) actor = { at: m.index, art };
        }
      }
      // Sin actor conocido no hay aura sobre el receptor: se sigue
      // clasificando (impacto/pelea) sin técnica flotante.
      if (!actor && isNarration) continue;
      return { kind: "tecnica", label: t.label, color: t.color, art: actor?.art };
    }
  }

  // Explosión real en la viñeta (sin negaciones ni metáforas: «no era
  // una explosión», «no llegó con explosiones», «el estadio explota»).
  if (!/(no hubo (una )?explosion|sin grandes explosiones|sin explosiones|no es una explosion|no era una explosion|no llego con explosiones|sin explosion|explosivo\?|no explotan|el estadio explota|detras de cada explosion|explosion que arrasara)/.test(text)
      && isNarration
      && /(\bexplosion\b|explota|exploto|detonacion|detono|onda expansiva|hongo de|estallo el|estallo la|estallaron|planeta estallo)/.test(text)) {
    return { kind: "explosion", onomatopoeia: "¡BOOM!" };
  }

  // Impacto: un golpe grande y concreto, no «rompió el ritmo/silencio»
  // ni «la calma se agrietó» ni hipotéticos («partiría montañas»).
  if (!/(se partio en dos ecos|sombra de cellion se partio|rompio el ritmo|rompio el silencio|se agrieto|calma perfecta|partiria|habrian partido|golpe final, sin prisa|levanta una mano para el golpe final)/.test(text)
      && isNarration
      && /(partio en dos|partio un|rompio la armadura|rompio la replica|rompio la guardia|atraveso a|atraveso el hombro|estrello contra|lanzo contra la montana|derribo|deshizo en colores|rompio el eco|salio despedid|lo lanzo contra|golpe (lo|la|le) (mando|derribo|partio)|recibe el ataque de lleno)/.test(text)) {
    return { kind: "impacto", onomatopoeia: "¡KRAK!" };
  }

  // Metáforas e hipótesis no son pelea: corazón golpeando costillas,
  // escuchar antes de golpear, entrenar en silencio, cerrar un flashback.
  if (/(corazon golpeandole|corazon golpeando|antes de golpear|entrena en silencio|puno\. patada\. respiracion|el flashback se cierra|volvemos al presente|pelear y divertirse|comprar sin pelearse|se entrena para vivir mejor|no de pelear por sobrevivir|el eco se apaga|estadio antiguo|mira a goku pelear|observado la pelea|nadie dono ki|gohan, nino, llora|sin que me comparen|peleas mejor cuando|no ha estado mal pelear|entrenan con .* una tecnica nueva: proteger|se va sobre el mar helado|bajan soldados demon| cerraron las tres grietas|habia cruzado de nuevo marcado|calculo el precio|no ataco|ni ataco|no atacó|tormenta golpea|silencio le golpeo|golpea suavemente|golpea una campana|golpeo una campana|detectaria|yo elijo a quien protejo|se fusionan porque se quieren|sabia que \{hero\} no pensaria|caian? de rodillas\. su conexion|cuenta la historia|junto al fuego|abrir la boca|no decir la verdad|flota de glacier, por fin, rompe|puerto humea|fortaleza de morgana no tenia)/.test(text)) {
    return { kind: "ninguno" };
  }

  // Pelea: acción física concreta narrada, no la palabra «pelea» en una
  // reflexión, un eco tranquilo, una metáfora o un diálogo de planes.
  const fightWords = /(ataca primero|ataca rapido|ataca igual|\bataco\b|atacaron|golpeo a|golpeo al|golpeo contra|golpeo el suelo|golpearon a|golpean a|intercambian golpes|intercambio final|ultimo intercambio|combate estalla|\bpelean\b|peleo para|peleo como|peleo a su lado|lucha se mueve|\besquiva\b|\besquivo\b|\bbloquea\b|\bbloqueo\b|embiste|embistio|zarpazo|patada giratoria|\bbarrido\b|contraataca|contraataque|retrocedio herido|herido por una onda|presiona con golpes|multiplicaba su imagen|dejaba golpear aire|se deslizo entre sombras|ataco con|atacaron con|cayo de rodillas, derrotado|golpe directo|golpe fue directo|rompio la barrera con un golpe|se lanzo contra|corto el paso|rompian los absorbedores|golpes fisicos|cayeron sobre la capital|aguanto su frente|chocaron en el cielo|disparan en formacion|disparaba a los|abren fuego contra)/.test(text);
  if (fightWords && isNarration) {
    const idx = Math.abs(text.length) % PELEA_ONOMATOPEYAS.length;
    return { kind: "pelea", onomatopoeia: PELEA_ONOMATOPEYAS[idx] };
  }

  return { kind: "ninguno" };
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

// ── Construcción de viñetas (antes en MangaReader) ──────────────────────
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
  // Diseños existentes que la narración nombra como sujeto: Zahha con su
  // arte propio, solo-diálogo aprobados y cartas que faltaban.
  [/\bZahha\b/, "dialogo-zahha"], [/\{conyuge\}/, "yuna"],
  [/\bBulma\b/, "dialogo-bulma"], [/\bChichi\b/, "dialogo-chichi"],
  [/\bDende\b/, "dialogo-dende"], [/\bDabura\b/, "dialogo-dabura"],
  [/\bNeva\b/, "dialogo-neva"], [/\bPresentadora\b/, "dialogo-presentadora"],
  [/Satán Jr\./, "dialogo-satan-jr"], [/\bGiru\b/, "dialogo-giru"],
  [/C-18/, "c18"], [/Majin Kuu/, "majin-kuu"], [/Majin Duu/, "majin-duu"],
  [/\bGranolah\b/, "granolah"], [/\bHit\b/, "hit"], [/\bToppo\b/, "toppo"],
  [/Omega Shenron/, "omega-shenron"], [/\bJanemba\b/, "janemba"],
  [/\bNoa\b/, "noa"], [/\bBoro\b/, "boro"], [/\bZaru\b/, "zaru"],
  [/\bKroko\b/, "kroko"], [/\bVael\b/, "vael"], [/\bRaion\b/, "raion"],
  [/figura esbelta[^.]{0,80}dientes afilados/, "kroko"], [/\bVados\b/, "vados"], [/\bGomah\b/, "gomah"],
  [/Darkarak purificado/, "darkarak-purificado"],
  [/Morgana divina/, "morgana-divina"],
  [/Golden Glacier|Glacier Golden/, "glacier-dorado"],
  [/Black Glacier|Glacier Black/, "glacier-black"],
  [/Biru corrupto/, "biru-corrupto"],
  [/Daikon Maligno/, "daikon-ssj-maligno-purificado"],
  [/Daikon purificado/, "daikon-purificado"],
  [/Super Zahha/, "dialogo-zahha"],
];
export function narrationArt(text: string): string | undefined {
  // Sujeto/actor, no posesivo ni lugar ni mención histórica: «en casa de
  // Saito, Kael cena» es Kael; «antes de Freezer, el pueblo…» no es
  // Freezer; «la madre de {conyuge}» no es el cónyuge.
  const candidates: { at: number; art: string }[] = [];
  for (const [re, art] of NARRATION_ART) {
    const g = new RegExp(re.source, "g");
    let m: RegExpExecArray | null;
    while ((m = g.exec(text))) {
      const before = text.slice(Math.max(0, m.index - 34), m.index);
      if (/(casa de|hogar de|madre de|padre de|hermano de|hermana de|hijo de|hija de|nombre de|recuerdo de|historia de|leyenda de|profecía de|profecia de|antes de que|antes de|desde que)\s+(la\s+|el\s+)?$/i.test(before)) {
        // Solo se descarta si hay otro candidato después; si es el único
        // nombrado, mejor él que paisaje vacío.
        candidates.push({ at: m.index + 100000, art });
      } else {
        candidates.push({ at: m.index, art });
      }
    }
  }
  candidates.sort((a, b) => a.at - b.at);
  return candidates[0]?.art;
}

// Arte por hablante cuando la línea no lo trae (formas jóvenes con la carta
// existente de ese personaje; quien no tiene carta no se inventa).
export const SPEAKER_ART: Record<string, string> = {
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
  "Glacier Golden": "glacier-dorado", "Golden Glacier": "glacier-dorado",
  "Black Glacier": "glacier-black", "Glacier Black": "glacier-black",
  "Kaio del Norte": "kaio-del-norte",
  "Voz de Kaio del Norte": "kaio-del-norte", Biru: "biru",
  "Biru corrupto": "biru-corrupto", "Daikon Maligno": "daikon",
  "Daikon corrompido": "daikon", "Daikon purificado": "daikon-purificado",
  "Morgana joven": "morgana", "Cellion perfecto": "cellion-perfecto",
  "Gomahra Tercer Ojo": "gomahra-tercer-ojo",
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
  Aka: "aka", Kai: "kaito", Kaito: "kaito-fusion", Nailo: "nailo",
  Lapis: "lapis", Rudo: "rudo", Darko: "darko", Narak: "narak",
  Glacier: "glacier", Morgana: "morgana",
  Hatchi: "hatchi", Cellion: "cellion", Gomahra: "gomahra",
  Shallot: "shallot", Giblet: "giblet", Shallet: "shallet",
  Noa: "noa", Darkarak: "darkarak-purificado", Merus: "merus",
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
  Zahha: "dialogo-zahha", "Super Zahha": "dialogo-zahha",
  // Con carta en el juego: se usa el diseño de su carta, nunca uno nuevo.
  "Goku Black": "goku-black", Zamasu: "zamasu", "Omega Shenron": "omega-shenron",
  "Lapis y Rudo fusionados": "lapis-rudo",
  "Réplica de Baby Vegeta": "baby-vegeta",
  "Fusión de Lapis y Rudo": "lapis-rudo",
};
// Sin carta ni diseño solo-diálogo aprobado: salen sin arte hasta crear
// su diseño con Jesús. Nunca se les inventa uno ni se les pone el de otro.
export const MISSING_ART_SPEAKERS = new Set([
  "General Sleet", "Sleet", "Comandante", "Compañero saiyan",
  "Oficial", "Oficial de Glacier", "Voz de soldado",
  "Shenron", "Dragón de Namek", "Porunga", "Maestra de Morgana",
]);
export const DIALOGUE_ART: Record<string, string> = {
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
  "dialogo-zahha": "orig/zahha",
};

// Solo viñetas: notas de guion, tokens y resúmenes de arco que el documento
// trae al final de algunos capítulos no son viñetas y no se muestran.
export function isMetaLine(speaker: string, text: string): boolean {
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
  // Sin override de Saito: mencionarlo no lo convierte en sujeto de la
  // viñeta (era la mayor fuente de arte ajeno en sagas 5-6). Su edad se
  // normaliza por capítulo cuando sí es el sujeto/hablante.
  return undefined;
}

// Fondo por escena: auditoría Saga 2 escena a escena contra lo narrado.
// Cada entrada es el lugar de esa escena (casa/río, playa, Atalaya, Sala,
// dojo, templo, Reino Demoníaco, capital...), no el fondo genérico del
// capítulo: así el desayuno no cae en el torneo ni la Sala en ruinas.
const SAGA2_SCENE_BG: Record<number, string[]> = {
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
const SAGA3_SCENE_BG: Record<number, string[]> = {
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
const SAGA4_SCENE_BG: Record<number, string[]> = {
  151: ["casa", "casa", "capital"],
};
export function panelScene(chapterId: number, sceneIdx: number, title: string, fallback: string): string {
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



// Atribución dentro del texto: «—... —dijo Saito» / «—preguntó {hero}».
// En Saga 6 el campo speaker viene desplazado en muchas réplicas; el
// texto atribuye bien y es quien debe salir en la viñeta.
const ATTRIBUTION_NAMES: [RegExp, string][] = [
  [/\{hero\}/, "{hero}"], [/\{conyuge\}/, "{conyuge}"],
  [/\bSaito\b/, "Saito"], [/\bNoa\b/, "Noa"], [/\bMerus\b/, "Merus"],
  [/\bBiru\b/, "Biru"], [/\bBoro\b|el toro\b/, "Boro"],
  [/\bKroko\b|el cocodrilo\b/, "Kroko"], [/\bZaru\b/, "Zaru"],
  [/\bVael\b/, "Vael"], [/\bRaion\b|el león\b/, "Raion"],
  [/\bHatchi\b/, "Hatchi"], [/\bDarkarak\b/, "Darkarak"],
  [/\bKorn\b/, "Korn"], [/\bNasu\b/, "Nasu"], [/\bZuke\b/, "Zuke"],
  [/la anciana\b/, "Anciana de la cosecha"], [/el niño\b/, "Niño maestro"],
  [/una niña\b/, "Niña del reino"], [/otro niño\b/, "Niño del reino"],
  [/un anciano\b/, "Anciano de la asamblea"],
];
function attributedSpeaker(text: string): string | undefined {
  const m = /—\s*(?:dijo|preguntó|respondió|gritó|murmuró|susurró|añadió|continuó|pidió|rugió|bramó|gruñó|sonrió|exclamó|advirtió|ordenó|repitió|insistió)\s+([^—,.;:]{1,30})/i.exec(text);
  if (!m) return undefined;
  for (const [re, name] of ATTRIBUTION_NAMES) if (re.test(m[1])) return name;
  return undefined;
}

export interface StoryPanel {
  sceneIdx: number; sceneTitle: string; lineIdx: number;
  speaker: string; text: string; note?: string; art?: string; arts?: string[];
  effect: StoryEffect; side: "left" | "right"; firstOfScene: boolean;
  flashback: boolean; sceneBg: string;
}

// Formas del protagonista: el arte de línea de los datos es la forma
// desbloqueada, no la de la viñeta (SSJ en la hoguera, base en plena
// transformación). La forma vigente sale del estado narrativo.
const HERO_FORM_BY_TEXT: [RegExp, string][] = [
  [/ultra ego del instinto/i, "hero-final"],
  [/ultra ego|energía violeta|energia violeta|aura violeta/i, "hero-ultra-ego"],
  [/ultra instinto señal|ui señal|ojos (se vuelven )?de plata|pelo se eriza plateado|aura plateada/i, "hero-ui-sign"],
  [/ultra instinto/i, "hero-ui"],
  [/blue evolution|azul profundo|azul más profundo/i, "hero-blue-evo"],
  [/super saiyan blue|ssj blue|aura azul|pelo azul|mi blue|el blue\b/i, "hero-blue"],
  [/dios super saiyan|super saiyan dios|super saiyan god|ssj dios|aura roja|pelo rojo|mi dios\b|el dios ha despertado|golpe del dios|soy un dios super saiyan/i, "hero-god"],
  [/ssj4 limit breaker|limit breaker/i, "hero-ssj4-lb"],
  [/super saiyan 4|ssj4/i, "hero-ssj4"],
  [/super saiyan 3|ssj3/i, "hero-ssj3"],
  [/super saiyan 2|ssj2/i, "hero-ssj2"],
  [/super saiyan|ssj(?!\d)/i, "hero-ssj"],
];
const HERO_TOKEN = /\{hero\}|\bShion\b|\bShara\b/;
const DETRANSFORM = /se destransforma|vuelve a (su )?forma base|vuelve a base|de vuelta en base|el aura se apaga|se apago en cuanto|pelo vuelve a ser negro|pelo volvió a ser negro|deja de brillar|aura se deshace|forma se deshace|bajar el (blue|super saiyan|ssj|ultra)|bajó el (blue|super saiyan|ssj|ultra)|soltó (por completo )?el (blue|super saiyan|ssj|ultra)|dejó caer el (blue|super saiyan|ssj|ultra)|dejando caer el (blue|super saiyan|ssj|ultra)|apagó el aura (dorada|azul|violeta)|pelo negro y (sin|las manos)|lo deja caer|la deja caer|se rompió como un cristal|la señal se rompió|señal apareció y desapareció/i;
const OTHER_SAIYAN = /\b(Saito|Zuke|Korn|Nasu|Daikon|Shallot|Giblet|Goku|Vegeta|Gohan|Broly|Caulifla|Kale)\b/;
const FORM_NEGATED = /(sin (blue evolution|super saiyan|ssj|blue|ultra|limit breaker)|no en (ssj|blue|ultra)|todavía sin|aún sin|no vuelvo|no quiero|nunca|si hubiera|hubiera sido|como en las leyendas|si \{hero\} se transforma|si se transforma|tampoco activ|no activ|sin activar|no llamaste|podría|podia|quizá|quiza|si consigo|si logra|cuando era|desde el (ssj|blue)|recuerdo del|antes de transformarse|no es una transformación|sin ki divino|antes el ssj|antes me consumía|me consumía|despierta o caigo|eso es de dioses|\?)/i;
const FORM_CURRENT = /(transform|enciende|entra en|despierta|despertando|activa|se convierte|pelo|aura|brilla|dorado crece|se le levanta|sube a|cambia a|pasa a|se tiñó|envolvió|ki subiera|ki subió|dejó que su propio ki|en (super saiyan|ssj|blue|ultra|dios)|sigue en|mantiene|con su aura|atacó en|golpeó en|se interpuso en|avanzó en|pelea en|peleando en|entrena en|está en|estaba en|mi (blue|dios|ssj)|el (blue|dios) (ha|es|envuelve|cubre)|ojos (plateados|de plata|azules|rojos|verdes)|pelaje|cola erizada|azul se oscurece|ultra ego (incompleto )?(apareció|despertó|se apagó)|algo despertó)/i;

/** Forma vigente del héroe nombrada como estado actual en una frase que
 *  habla de él (no de otro saiyan, no hipotética ni negada). */
function heroFormInText(text: string, speaker: string): string | undefined {
  // «en Super Saiyan 4 contenido, sin Limit Breaker»: manda el SSJ4.
  if (/sin limit breaker/i.test(text) && /super saiyan 4|ssj4/i.test(text)) return "hero-ssj4";
  if (/sin blue evolution/i.test(text) && /ultra instinto señal|señal/i.test(text)) return "hero-ui-sign";
  if (/sin señal/i.test(text) && /blue evolution|azul profundo/i.test(text)) return "hero-blue-evo";
  for (const sentence of text.split(/(?<=[.!?…])\s+/)) {
    const aboutHero = HERO_TOKEN.test(sentence) || speaker === "{hero}";
    if (!aboutHero) continue;
    if (FORM_NEGATED.test(sentence)) continue;
    // «Saito se transformó en SSJ3 y {hero} lo miró»: la forma es de Saito.
    if (OTHER_SAIYAN.test(sentence)
        && !new RegExp(`(?:${HERO_TOKEN.source})[^.]{0,50}(transform|enciende|entra|despierta|activa|se convierte|en ssj|en super|en blue|en ultra)`, "i").test(sentence)) {
      const heroAt = sentence.search(HERO_TOKEN);
      const otherAt = sentence.search(OTHER_SAIYAN);
      if (otherAt >= 0 && (heroAt < 0 || otherAt < heroAt)) continue;
    }
    if (!FORM_CURRENT.test(sentence)) continue;
    for (const [re, art] of HERO_FORM_BY_TEXT) {
      const fm = re.exec(sentence);
      if (!fm) continue;
      if (new RegExp(`sin (?:${re.source})`, "i").test(sentence)) continue;
      const otherAt = sentence.search(OTHER_SAIYAN);
      const heroAt = sentence.search(HERO_TOKEN);
      if (otherAt >= 0 && Math.abs(fm.index - otherAt) < Math.abs(fm.index - (heroAt >= 0 ? heroAt : fm.index))) continue;
      return art;
    }
  }
  return undefined;
}

// Familias de formas para unificar el arte de un personaje en una escena:
// sin evento de transformación en medio, no alterna base/forma.
const ART_FAMILIES: [RegExp, string, string][] = [
  // [patrón de arte, familia, arte base]
  [/^(nino|joven|adulto)-saito/, "saito", "adulto-saito"],
  [/^glacier/, "glacier", "glacier"],
  [/^morgana/, "morgana", "morgana"],
  [/^nailo/, "nailo", "nailo"],
  [/^darkarak/, "darkarak", "darkarak"], [/^darko/, "darko", "darko"],
  [/^narak(?!a)/, "narak", "narak"],
  [/^zuke/, "zuke", "zuke"], [/^korn/, "korn", "korn"], [/^nasu/, "nasu", "nasu"],
  [/^daikon/, "daikon", "daikon-purificado"],
  [/^aka/, "aka", "aka"], [/^kaito/, "kai", "kaito"],
  [/^lapis-rudo/, "lapis-rudo", "lapis-rudo"],
  [/^lapis/, "lapis", "lapis"], [/^rudo/, "rudo", "rudo"],
  [/^cellion/, "cellion", "cellion"], [/^gomahra/, "gomahra", "gomahra"],
  [/^biru/, "biru", "biru"], [/^shallot/, "shallot", "shallot"],
  [/^giblet/, "giblet", "giblet"], [/^shallet/, "shallet", "shallet"],
  [/^naraka/, "naraka", "naraka"], [/^hatchi/, "hatchi", "hatchi"],
  [/^kael/, "kael", "kael"],
];
function artFamily(art: string): { family: string; base: string } | undefined {
  for (const [re, family, base] of ART_FAMILIES) if (re.test(art)) return { family, base };
  return undefined;
}
// Formas permanentes: en escena tranquila no vuelven a la base.
const PERMANENT_FORMS = new Set([
  "glacier-final", "glacier-negro", "glacier-dorado", "glacier-black",
  "morgana-divina", "darkarak-purificado", "nailo-dios", "biru-purificado",
  "daikon-purificado", "daikon-ssj-maligno-purificado", "cellion-perfecto",
  "gomahra-tercer-ojo", "lapis-super", "rudo-super", "naraka-potencial",
]);

/** Forma/edad que toca por época: Saito niño/joven/adulto, Morgana divina
 *  solo 207-209, Darkarak purificado desde 245, Biru corrupto hasta 43,
 *  Daikon purificado desde 58, Golden/Black Glacier en su arco. */
function normalizeEraArt(
  art: string | undefined, chapterId: number, text: string, speaker: string,
): string | undefined {
  if (!art) return art;
  const t = norm(text);
  if (/^(nino|joven|adulto)-saito/.test(art)) {
    const child = /nino saito|saito nino|aun era un nino|de nino|cuando era nino/.test(t);
    const age = child || chapterId < 121 ? "nino-saito"
      : chapterId < 211 ? "joven-saito" : "adulto-saito";
    if (/ssj3/.test(art)) return age === "adulto-saito" ? "adulto-saito-ssj3" : `${age}-ssj2`.replace("nino-saito-ssj2", "nino-saito-ssj");
    if (/ssj2/.test(art)) return age === "nino-saito" ? "nino-saito-ssj" : `${age}-ssj2`;
    if (/-ssj$/.test(art)) return `${age}-ssj`;
    return age;
  }
  if (art === "morgana-divina" && !(chapterId >= 207 && chapterId <= 209)) return "morgana";
  if (art.startsWith("darkarak")) {
    return chapterId >= 245 ? "darkarak-purificado" : "darkarak";
  }
  if (art.startsWith("biru")) {
    if (speaker === "Biru corrupto") return "biru-corrupto";
    if (chapterId >= 44 && !/biru corrupto|corrupcion de biru/.test(t)) return "biru";
    return art;
  }
  if (art.startsWith("daikon")) {
    if (speaker === "Daikon Maligno" || speaker === "Daikon corrompido") {
      return art === "daikon-final" ? art : "daikon";
    }
    if (speaker === "Daikon purificado") return "daikon-purificado";
    if (chapterId >= 58 && !/daikon maligno|maligno poseido/.test(t)
        && art !== "daikon-ssj-maligno-purificado") return "daikon-purificado";
    if (chapterId < 58 && art === "daikon-purificado"
        && !/purificad/.test(t)) return "daikon";
    return art;
  }
  if (art === "glacier-dorado"
      && !((chapterId >= 194 && chapterId <= 210) || (chapterId >= 229 && chapterId <= 234))) {
    return chapterId >= 235 && chapterId <= 240 ? "glacier-black" : "glacier-final";
  }
  if (art === "glacier-black" && !(chapterId >= 235 && chapterId <= 240)) {
    return "glacier-final";
  }
  return art;
}

const CALM_SCENE = /\b(casa|hogar|campamento|hoguera|cocina|desayuno|cena|funeral|hospital|escuela|boda|refugio|dormir|descanso|calma|paz|entierro)\b|de vuelta|al día siguiente|mañana siguiente|después de la batalla|tras la batalla|duelo tranquilo/i;
const BATTLE_SCENE = /combate|batalla|pelea|duelo|ataca|golpe|enemigo|guerra|asalto|transformación|defensa|contra/i;

/** Construye las viñetas de un capítulo: arte por hablante/narración,
 *  forma vigente por personaje y efecto de cada réplica. Pura y testeable:
 *  el lector la pinta y los scripts la auditan viñeta a viñeta. */
export interface BuildPanelsOptions {
  /** Forma con la que sale del combate jugable (fase post): sin esto la
   *  fase post reiniciaba a base en plena batalla divina. */
  initialHeroForm?: string;
  /** Forma de su carta en el equipo de historia: en escena de batalla
   *  entra con ella si el texto no dice otra cosa. */
  battleHeroForm?: string;
}
export function buildStoryPanels(
  chapterId: number, scene: string, scenes: { title: string; flashback?: boolean; lines: (StoryLineLike & { arts?: string[] })[] }[],
  gender: "chico" | "chica", sceneOffset: number,
  swapSpouseCardId: (id: string, gender: "chico" | "chica") => string,
  opts: BuildPanelsOptions = {},
): StoryPanel[] {
  const out: StoryPanel[] = [];
  // Forma vigente del protagonista durante todo el capítulo (no por
  // escena: eso hacía alternar SSJ/base al cambiar de escena).
  let heroForm = opts.initialHeroForm ?? "hero-base";
  let savedHeroForm: string | undefined;

  scenes.forEach((sc, sceneIdx0) => {
    const sceneIdx = sceneIdx0 + sceneOffset;
    const sides = new Map<string, "left" | "right">();
    const lines = sc.lines.filter((line) => line.speaker !== "Semilla" && !isMetaLine(line.speaker, line.text));
    const flashback = isFlashbackScene(chapterId, sceneIdx, sc.title, sc.flashback);
    const battle = BATTLE_SCENE.test(`${sc.title} ${lines.slice(0, 2).map((l) => l.text).join(" ")}`);
    // Calma solo si el título/lugar es doméstico y no hay batalla: que se
    // nombre a la familia en plena pelea no destransforma a nadie.
    const calm = !battle && CALM_SCENE.test(`${sc.title} ${lines[0]?.text ?? ""}`);

    if (flashback && savedHeroForm === undefined) {
      savedHeroForm = heroForm; heroForm = "hero-base";
    }
    if (!flashback && savedHeroForm !== undefined) {
      heroForm = savedHeroForm; savedHeroForm = undefined;
    }
    // Inicio de escena: en calma vuelve a base; en batalla, si los datos
    // ya lo traen transformado de forma consistente, entra transformado.
    const dataHeroArts = lines
      .filter((l) => l.speaker === "{hero}" || l.art?.startsWith("hero-"))
      .map((l) => l.art).filter((a): a is string => !!a?.startsWith("hero-"));
    const majorityForm = (() => {
      const counts = new Map<string, number>();
      for (const a of dataHeroArts) counts.set(a, (counts.get(a) ?? 0) + 1);
      return [...counts].sort((a, b) => b[1] - a[1])[0]?.[0];
    })();
    if (calm) heroForm = "hero-base";
    else if (battle && heroForm === "hero-base"
        && opts.battleHeroForm && opts.battleHeroForm !== "hero-base") {
      heroForm = opts.battleHeroForm;
    }

    let lastSceneArt: string | undefined;
    lines.forEach((rawLine, lineIdx) => {
      const attributed = rawLine.speaker !== "Narración"
        ? attributedSpeaker(rawLine.text) : undefined;
      const line = attributed && attributed !== rawLine.speaker
        ? { ...rawLine, speaker: attributed, art: undefined } : rawLine;
      const sideKey = displaySpeaker(line.speaker);
      if (!sides.has(sideKey)) sides.set(sideKey, sides.size % 2 === 0 ? "left" : "right");
      const override = line.speaker === "Narración"
        ? narrationOverride(chapterId, line.text) : undefined;
      const effect = classifyStoryLine(line, { chapterId, sceneTitle: sc.title });

      // Actualizar forma del héroe ANTES de pintar: la viñeta de la
      // transformación ya sale transformado, nunca en base con el rótulo.
      if (DETRANSFORM.test(line.text) && (HERO_TOKEN.test(line.text) || line.speaker === "{hero}")) {
        heroForm = "hero-base";
      } else if (effect.kind === "transformacion" && effect.art?.startsWith("hero-")) {
        heroForm = effect.art;
      } else {
        const mentioned = heroFormInText(line.text, line.speaker);
        if (mentioned) heroForm = mentioned;
      }

      const speakerArt = SPEAKER_ART[line.speaker];
      const fixedSpeaker = speakerArt && !/^(Saito|Nasu|Korn|Zuke|Daikon|Darkarak|Nailo|Glacier|Morgana|Aka|Kai|Kaito|Lapis|Rudo|Darko|Narak|Cellion|Gomahra|Shallot|Giblet|Shallet|Hatchi)$/.test(line.speaker);
      let art: string | undefined = override?.art
        ?? (fixedSpeaker ? speakerArt : line.art)
        ?? line.arts?.[0] ?? speakerArt;
      // Hablante con arte de otro personaje en los datos: manda el suyo.
      if (speakerArt && art && artFamily(art)?.family !== artFamily(speakerArt)?.family
          && !art.startsWith("dialogo-") && speakerArt !== art) {
        art = speakerArt;
      }
      if (sideKey === "Narración") {
        const named = narrationArt(line.text);
        if (!override?.art && art && named && art !== named
            && !HERO_TOKEN.test(line.text)) art = named;
        if (!art) art = named;
        // El sujeto del efecto manda: quien se transforma/lanza la
        // técnica es quien se ve con el aura, no el primer nombrado.
        if (effect.art) art = effect.art;
        if (art?.startsWith("hero-") || (HERO_TOKEN.test(line.text) && !art)) art = heroForm;
        else if (named?.startsWith("hero-") && HERO_TOKEN.test(line.text)
            && /^(\{hero\}|El pelo de \{hero\}|La respuesta de|Cada respuesta de \{hero\})/.test(line.text)) art = heroForm;
      } else if (line.speaker === "{hero}") {
        art = heroForm;
      }
      if (art === "glacier" && battle && chapterId >= 26 && chapterId < 193) {
        art = "glacier-final";
      }
      art = normalizeEraArt(art, chapterId, line.text, line.speaker);
      effect.art = normalizeEraArt(effect.art, chapterId, line.text, line.speaker);
      if (!art && lastSceneArt && (effect.kind === "tecnica" || effect.kind === "transformacion")) {
        art = lastSceneArt; effect.art ??= lastSceneArt;
      }
      if (override?.none) art = undefined;
      if (MISSING_ART_SPEAKERS.has(line.speaker)) { art = undefined; effect.art = undefined; }
      if (effect.art && line.speaker !== "Narración" && speakerArt
          && effect.kind !== "transformacion"
          && artFamily(effect.art)?.family !== artFamily(speakerArt)?.family
          && !effect.art.startsWith("dialogo-")) {
        effect.art = undefined;
      }
      // Anuncio de transformación ajena: se ve quien se transforma.
      if (effect.kind === "transformacion" && effect.art
          && line.speaker !== "Narración" && speakerArt
          && artFamily(effect.art)?.family !== artFamily(speakerArt)?.family) {
        art = effect.art;
      }
      // El efecto nunca pisa con una forma vieja: si es del héroe, es la vigente.
      if (effect.art?.startsWith("hero-")) effect.art = heroForm;
      if (effect.kind === "transformacion" && !effect.art && HERO_TOKEN.test(line.text)) {
        effect.art = heroForm;
      }

      if (art) lastSceneArt = art;
      out.push({
        sceneIdx, sceneTitle: sc.title, lineIdx,
        speaker: cleanVisibleText(sideKey),
        text: cleanVisibleText(line.text.replace(/^\. /, "")),
        note: line.note ? cleanVisibleText(line.note) : line.note,
        arts: (() => {
          let ids = (override?.arts ?? line.arts)?.map((id) =>
            swapSpouseCardId(normalizeEraArt(id.startsWith("hero-") ? heroForm : id, chapterId, line.text, line.speaker) ?? id, gender));
          if (ids && ids.length > 1 && effect.art && !ids.includes(effect.art)) {
            ids = [effect.art, ...ids.filter((id) => artFamily(id)?.family !== artFamily(effect.art!)?.family)].slice(0, 6);
          }
          return ids ? [...new Set(ids)] : ids;
        })(),
        art: swapSpouseCardId(art ?? "", gender) || undefined,
        flashback,
        sceneBg: panelScene(chapterId, sceneIdx, sc.title, scene),
        effect,
        side: sides.get(sideKey) ?? "left",
        firstOfScene: lineIdx === 0,
      });
    });

    // Unificar formas del resto de personajes dentro de la escena:
    // segmentos separados por su transformación; sin evento, una sola
    // forma (mayoría; en calma, base salvo forma permanente).
    const scenePanels = out.filter((p) => p.sceneIdx === sceneIdx);
    const families = new Map<string, StoryPanel[]>();
    for (const p of scenePanels) {
      const a = p.effect.art ?? p.art;
      if (!a || a.startsWith("hero-") || a.startsWith("dialogo-")) continue;
      const fam = artFamily(a);
      if (!fam) continue;
      if (!families.has(fam.family)) families.set(fam.family, []);
      families.get(fam.family)!.push(p);
    }
    for (const [family, panels] of families) {
      const arts = panels.map((p) => (p.effect.art ?? p.art)!);
      if (new Set(arts).size < 2) continue;
      const base = artFamily(arts[0])!.base;
      // Segmentos: una transformación del personaje abre segmento nuevo.
      let segment: StoryPanel[] = [];
      const flush = (forced?: string) => {
        if (!segment.length) return;
        const segArts = segment.map((p) => (p.effect.art ?? p.art)!);
        const counts = new Map<string, number>();
        for (const a of segArts) counts.set(a, (counts.get(a) ?? 0) + 1);
        let chosen = forced ?? [...counts].sort((a, b) => b[1] - a[1])[0][0];
        if (!forced && calm && !PERMANENT_FORMS.has(chosen)) chosen = base;
        if (!forced && battle && chosen === base) {
          const nonBase = [...counts].filter(([a]) => a !== base).sort((a, b) => b[1] - a[1])[0];
          if (nonBase) chosen = nonBase[0];
        }
        for (const p of segment) {
          if (p.art && artFamily(p.art)?.family === family) p.art = chosen;
          if (p.effect.art && artFamily(p.effect.art)?.family === family) p.effect.art = chosen;
        }
        segment = [];
      };
      for (const p of panels) {
        if (p.effect.kind === "transformacion" && p.effect.art
            && artFamily(p.effect.art)?.family === family) {
          flush();
          segment = [p];
          flush(p.effect.art);
          // Lo que sigue a la transformación va en la forma nueva hasta
          // que otra transformación/destransformación lo cambie: se marca
          // con un segmento forzado al cerrar la escena.
          segment = [];
          (p as StoryPanel & { _formAfter?: string })._formAfter = p.effect.art;
        } else {
          segment.push(p);
        }
      }
      // Cola tras la última transformación: forma de esa transformación.
      const lastTransform = [...panels].reverse().find((p) =>
        (p as StoryPanel & { _formAfter?: string })._formAfter);
      const tailForm = lastTransform
        ? (lastTransform as StoryPanel & { _formAfter?: string })._formAfter : undefined;
      const tail = tailForm && segment.length
        && panels.indexOf(segment[0]) > panels.indexOf(lastTransform!) ? tailForm : undefined;
      flush(tail);
      for (const p of panels) delete (p as StoryPanel & { _formAfter?: string })._formAfter;
    }
    // La unificación no puede resucitar formas de otra época ni edades
    // que no tocan; y en grupo el aura va al lado de su sujeto.
    for (const p of scenePanels) {
      p.art = normalizeEraArt(p.art, chapterId, p.text, p.speaker);
      p.effect.art = normalizeEraArt(p.effect.art, chapterId, p.text, p.speaker);
      if (p.arts) {
        p.arts = [...new Set(p.arts.map((id) =>
          normalizeEraArt(id, chapterId, p.text, p.speaker) ?? id))];
        if (p.effect.art && p.arts.length > 1 && !p.arts.includes(p.effect.art)) {
          p.arts = [p.effect.art, ...p.arts].slice(0, 6);
        }
        if (p.effect.art && p.arts.length > 1) {
          p.side = p.arts.indexOf(p.effect.art) < p.arts.length / 2 ? "left" : "right";
        }
      }
      if (MISSING_ART_SPEAKERS.has(p.speaker)) { p.art = undefined; p.effect.art = undefined; }
    }
  });
  return out;
}
