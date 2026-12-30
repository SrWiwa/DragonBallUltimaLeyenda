// Catálogo de cartas, ataques y reglas base. Datos puros: lo usan cliente y servidor.
// Cartas del juego: las 13 formas del protagonista (chico/chica), las 132
// reales de Dragon Ball, las 11 de Shallot, Giblet y su fusión Shallet,
// las 48 cartas creadas de la historia anterior, restauradas tal cual, y
// los 5 Exploradores de Hielo de Glacier (capítulo 3 y flashbacks),
// Kaito (fusión de Kai y Kaio del Norte), Kaio del Norte y las 23 cartas
// de la Saga 2 (aliados, Saito, secuaces demoníacos, Gomahra Tercer Ojo,
// Zakuro y Naraka), añadidas antes de implementar la Saga 2.
// existían antes de borrarse la historia (solo obtain pasa a gacha para
// que salgan en summons ahora que no hay historia que las desbloquee).
// C17 Súper usa el recorte limpio del guardabosques (verificado correcto).
// Buu flaco (el Buu de Super que entrena contra Goku antes del Torneo del
// Poder) y Baby criatura (antes de apoderarse de Vegeta): diseños ya hechos,
// se quedan como estaban, jugables (confirmado por Jesús 2026-12-28).
export type Rarity = "N" | "R" | "SR" | "SSR" | "UR" | "LR" | "DIVINA";
export type CardType = "STR" | "AGL" | "TEQ" | "INT" | "PHY";
export type Archetype = "fisico" | "ki" | "equilibrado" | "tanque" | "veloz" | "apoyo";

export interface CardDef {
  id: string; name: string; form: string; rarity: Rarity; type: CardType;
  art: string; power: number; archetype: Archetype;
  signature: string; ultimate: string;
  /** Linaje de formas (qué carta es la forma siguiente): solo datos de
   *  colección/narrativa. En combate no transforma a nadie: cada forma es
   *  una carta aparte. */
  transformTo?: string; obtain: "gacha" | "story" | "starter";
  origin: "original" | "real";
}

/** Nombre canónico del protagonista: Shion si es chico, Shara si es chica.
 *  Ya no se elige nombre; las partidas antiguas se migran a este. */
export function heroNameFor(gender: "chico" | "chica"): string {
  return gender === "chica" ? "Shara" : "Shion";
}

export type HeroGender = "chico" | "chica";
/** Contraparte que ya eres tú: Shara si elegiste chica, Shion si chico.
 *  Sus cartas no conviven con hero-* (sería la misma persona dos veces);
 *  la contraparte opuesta sí queda invocable en sus 13 formas. */
export function chosenCounterpartPrefix(gender: HeroGender): "shion" | "shara" {
  return gender === "chica" ? "shara" : "shion";
}
export function oppositeCounterpartPrefix(gender: HeroGender): "shion" | "shara" {
  return gender === "chica" ? "shion" : "shara";
}
export function isChosenCounterpartCard(cardId: string, gender: HeroGender): boolean {
  return cardId.startsWith(`${chosenCounterpartPrefix(gender)}-`);
}
export function isCardVisibleForGender(cardId: string, gender: HeroGender): boolean {
  return !isChosenCounterpartCard(cardId, gender);
}
/** Id canónico en tu colección: la contraparte elegida se funde en hero-*. */
export function canonicalCardIdForGender(cardId: string, gender: HeroGender): string {
  const prefix = `${chosenCounterpartPrefix(gender)}-`;
  return cardId.startsWith(prefix) ? `hero-${cardId.slice(prefix.length)}` : cardId;
}
export interface OwnedCardProgress {
  cardId: string; level: number; xp: number; dupes: number;
  rarityXp: number; rarityTier: number;
  equipped: string[]; forgotten: string[]; pendingLearn: string[];
}
/** Fusiona hero-* con la contraparte elegida de la misma forma tomando el
 *  máximo de nivel/XP/dupes/rareza y uniendo ataques sin perder ninguno. */
export function mergeChosenCounterpartOwned<T extends OwnedCardProgress>(
  rows: T[], gender: HeroGender,
): T[] {
  const byId = new Map<string, T>();
  const chosenPrefix = `${chosenCounterpartPrefix(gender)}-`;
  const mapMove = (id: string) => id.startsWith(chosenPrefix)
    ? `hero-${id.slice(chosenPrefix.length)}` : id;
  for (const row of rows) {
    const cardId = canonicalCardIdForGender(row.cardId, gender);
    const next = {
      ...row, cardId,
      equipped: row.equipped.map(mapMove),
      forgotten: row.forgotten.map(mapMove),
      pendingLearn: row.pendingLearn.map(mapMove),
    } as T;
    const prev = byId.get(cardId);
    if (!prev) { byId.set(cardId, next); continue; }
    const stronger = next.level > prev.level ? next : prev;
    const weaker = stronger === next ? prev : next;
    const equipped = [...new Set([...stronger.equipped, ...weaker.equipped])].slice(0, 4);
    byId.set(cardId, {
      ...stronger,
      level: Math.max(prev.level, next.level),
      xp: Math.max(prev.xp, next.xp),
      dupes: Math.max(prev.dupes, next.dupes),
      rarityXp: Math.max(prev.rarityXp, next.rarityXp),
      rarityTier: Math.max(prev.rarityTier, next.rarityTier),
      equipped,
      forgotten: [...new Set([...prev.forgotten, ...next.forgotten, ...weaker.equipped])]
        .filter((id) => !equipped.includes(id)),
      pendingLearn: [...new Set([...prev.pendingLearn, ...next.pendingLearn])]
        .filter((id) => !equipped.includes(id)),
    } as T);
  }
  return [...byId.values()];
}
export function canonicalTeamForGender(team: string[], gender: HeroGender): string[] {
  return [...new Set(team.map((id) => canonicalCardIdForGender(id, gender)))].slice(0, 6);
}

type Tuple = [string, string, string, Rarity, CardType, string, number, Archetype, string, string, (string | undefined)?, ("gacha" | "story" | "starter" | undefined)?];

const ORIG: Tuple[] = [
  ["hero-base", "{hero}", "Base", "SR", "STR", "orig/protagonista-base", 100, "equilibrado", "Puño del Linaje", "Cañón Salvaje", "hero-ssj", "starter"],
  ["hero-ssj", "{hero}", "Super Saiyan", "SSR", "STR", "orig/protagonista-ssj", 128, "equilibrado", "Cañón Salvaje", "Kamehameha", "hero-ssj2", "story"],
  ["hero-ssj2", "{hero}", "Super Saiyan 2", "UR", "AGL", "orig/protagonista-ssj2", 152, "veloz", "Kamehameha Instantáneo", "Destello Final", "hero-ssj3", "story"],
  ["hero-ssj3", "{hero}", "Super Saiyan 3", "UR", "PHY", "orig/protagonista-ssj3", 168, "fisico", "Kamehameha", "Genkidama", "hero-ssj4", "story"],
  ["hero-ssj4", "{hero}", "Super Saiyan 4", "UR", "STR", "orig/protagonista-ssj4", 182, "fisico", "Kamehameha x10", "Puño del Dragón", "hero-ssj4-lb", "story"],
  ["hero-ssj4-lb", "{hero}", "SSJ4 Limit Breaker", "LR", "PHY", "orig/protagonista-ssj4-limit-breaker", 192, "fisico", "Puño del Dragón", "Kamehameha x10", "hero-god", "story"],
  ["hero-god", "{hero}", "Super Saiyan Dios", "LR", "TEQ", "orig/protagonista-god", 198, "ki", "Esfera de los Dioses", "Kamehameha", "hero-blue", "story"],
  ["hero-blue", "{hero}", "Super Saiyan Blue", "LR", "INT", "orig/protagonista-blue", 212, "ki", "Kamehameha Blue", "Kamehameha Final", "hero-blue-evo", "story"],
  ["hero-blue-evo", "{hero}", "Blue Evolution", "LR", "PHY", "orig/protagonista-blue-evolution", 222, "fisico", "Destello Final", "Destello de Ráfaga Gamma", undefined, "story"],
  ["hero-ui-sign", "{hero}", "Ultra Instinto Señal", "LR", "AGL", "orig/protagonista-ultra-instinto-senal", 218, "veloz", "Ultra Instinto", "Ultra Kamehameha", "hero-ui", "story"],
  ["hero-ui", "{hero}", "Ultra Instinto", "DIVINA", "AGL", "orig/protagonista-ultra-instinto", 238, "veloz", "Ultra Instinto", "Ultra Kamehameha", undefined, "story"],
  ["hero-ultra-ego", "{hero}", "Ultra Ego", "DIVINA", "STR", "orig/protagonista-ultra-ego", 238, "fisico", "Hakai", "Explosión Final", undefined, "story"],
  ["hero-final", "{hero}", "Ultra Ego del Instinto", "DIVINA", "INT", "orig/protagonista-ultra-ego-instinto", 262, "equilibrado", "Dos Caminos, Uno", "La Última Leyenda", undefined, "story"],
];

// Shion y Shara completos en catálogo (13 formas cada uno), pero en cada
// partida solo sale la contraparte opuesta a la elegida: la elegida ya es
// hero-* y no se duplica en colección, equipo ni banners.
const CONTRAPARTES: Tuple[] = (["shion", "shara"] as const).flatMap((who) =>
  ORIG.map((t): Tuple => [
    t[0].replace("hero-", `${who}-`),
    who === "shara" ? "Shara" : "Shion",
    t[2], t[3], t[4],
    who === "shara" ? t[5].replace("orig/protagonista-", "orig/protagonista-chica-") : t[5],
    t[6], t[7], t[8], t[9],
    t[10]?.replace("hero-", `${who}-`),
    "gacha",
  ]),
);

// Shallot y Giblet (hijos de Daikon) y su fusión Shallet, con armaduras
// modernas y el Blue Dark inventado por Pkm. Salen en summons (gacha).
const LEGENDS: Tuple[] = [
  ["giblet", "Giblet", "Base", "SSR", "STR", "orig/giblet-base", 132, "fisico", "Puño Escarlata", "Cañón Salvaje", "giblet-ssj"],
  ["giblet-ssj", "Giblet", "Super Saiyan", "UR", "STR", "orig/giblet-ssj", 160, "fisico", "Cañón Salvaje", "Kamehameha", "giblet-god"],
  ["giblet-god", "Giblet", "Super Saiyan Dios", "LR", "TEQ", "orig/giblet-god", 200, "ki", "Cañón Salvaje", "Kamehameha"],
  ["shallot", "Shallot", "Base", "SSR", "AGL", "orig/shallot-base", 134, "equilibrado", "Cañón Salvaje", "Kamehameha", "shallot-ssj"],
  ["shallot-ssj", "Shallot", "Super Saiyan", "UR", "AGL", "orig/shallot-ssj", 162, "veloz", "Cañón Salvaje", "Ataque Big Bang", "shallot-ssj2"],
  ["shallot-ssj2", "Shallot", "Super Saiyan 2", "UR", "STR", "orig/shallot-ssj2", 180, "fisico", "Cañón Salvaje", "Destello Final", "shallot-ssj3"],
  ["shallot-ssj3", "Shallot", "Super Saiyan 3", "LR", "PHY", "orig/shallot-ssj3", 205, "fisico", "Cañón Salvaje", "Genkidama", "shallot-god"],
  ["shallot-god", "Shallot", "Super Saiyan Dios", "LR", "TEQ", "orig/shallot-god", 210, "ki", "Cañón Salvaje", "Kamehameha", "shallot-blue"],
  ["shallot-blue", "Shallot", "Super Saiyan Blue", "LR", "INT", "orig/shallot-blue", 218, "ki", "Kamehameha Blue", "Cañón Salvaje"],
  ["shallet", "Shallet", "Fusión", "LR", "STR", "orig/shallet", 232, "fisico", "Puño de la Fusión", "Big Bang Kamehameha", "shallet-blue-dark"],
  ["shallet-blue-dark", "Shallet", "Blue Dark", "DIVINA", "INT", "orig/shallet-blue-dark", 254, "equilibrado", "Cañón Salvaje", "Blue Dark Absoluto"],
];

// Cartas creadas de la historia anterior, restauradas exactamente como
// existían (ids, stats, rareza, arte y transformaciones); obtain gacha.
const HISTORIA: Tuple[] = [
  ["aka", "Aka", "Base", "SR", "TEQ", "orig/aka-base", 98, "veloz", "Trenza al Viento", "Kamehameha", "aka-kaioken", "gacha"],
  ["aka-potencial", "Aka", "Potencial desatado", "SSR", "TEQ", "orig/aka-potencial", 126, "ki", "Kamehameha", "Genkidama", undefined, "gacha"],
  ["aka-kaioken", "Aka", "Kaio-ken", "UR", "STR", "orig/aka-kaioken", 150, "veloz", "Kaio-ken x10", "Kamehameha", undefined, "gacha"],
  ["kaito", "Kai", "Base", "SR", "PHY", "orig/kaito-base", 98, "equilibrado", "Kaio-ken", "Kamehameha", "kaito-kaioken", "gacha"],
  ["kaito-potencial", "Kai", "Potencial desatado", "SSR", "PHY", "orig/kaito-potencial", 126, "fisico", "Kamehameha", "Genkidama", undefined, "gacha"],
  ["kaito-kaioken", "Kai", "Kaio-ken", "UR", "STR", "orig/kaito-kaioken", 154, "fisico", "Kaio-ken x20", "Kamehameha", undefined, "gacha"],
  ["nailo", "Nailo", "Base", "SR", "INT", "orig/nailo-base", 100, "apoyo", "Makankosappo", "Granada Infernal", "nailo-potencial", "gacha"],
  ["nailo-potencial", "Nailo", "Potencial desatado", "SSR", "INT", "orig/nailo-potencial", 130, "ki", "Brazo Elástico", "Makankosappo", undefined, "gacha"],
  ["nailo-orange", "Nailo", "Orange", "UR", "PHY", "orig/nailo-orange", 158, "tanque", "Puño Gigante", "Makankosappo", undefined, "gacha"],
  ["nailo-dios", "Nailo", "Forma divina", "LR", "TEQ", "orig/nailo-dios", 196, "apoyo", "Curación", "Makankosappo", undefined, "gacha"],
  ["glacier", "Glacier", "Base", "SSR", "INT", "orig/glacier-base", 132, "ki", "Rayo Mortal", "Supernova", "glacier-final", "gacha"],
  ["glacier-final", "Glacier", "Forma final", "UR", "INT", "orig/glacier-forma-final", 162, "ki", "Disco Cortante", "Bola Mortal", undefined, "gacha"],
  ["glacier-negro", "Glacier", "Cooler", "LR", "STR", "orig/glacier-cooler", 196, "fisico", "Rayo Mortal", "Supernova", "glacier-dorado", "gacha"],
  ["glacier-dorado", "Glacier", "Golden Glacier", "LR", "AGL", "orig/glacier-golden-cooler", 216, "veloz", "Rayo Mortal", "Supernova", "glacier-black", "gacha"],
  ["glacier-black", "Glacier", "Black Glacier", "DIVINA", "INT", "orig/glacier-black-cooler", 240, "ki", "Rayo Mortal", "Bola Mortal", undefined, "gacha"],
  ["lapis", "Lapis", "Base", "SR", "AGL", "orig/lapis-base", 102, "equilibrado", "Barrera de Energía", "Kienzan", "lapis-super", "gacha"],
  ["lapis-super", "Lapis", "Súper", "UR", "TEQ", "orig/lapis-super", 160, "equilibrado", "Danza Acelerada", "Esfera de Energía", undefined, "gacha"],
  ["rudo", "Rudo", "Base", "SR", "STR", "orig/rudo-base", 102, "fisico", "Golpe Eléctrico Supremo", "Barrera de Energía", "rudo-super", "gacha"],
  ["rudo-super", "Rudo", "Súper", "UR", "PHY", "orig/rudo-super", 160, "fisico", "Golpe Eléctrico Supremo", "Esfera de Energía", undefined, "gacha"],
  ["lapis-rudo", "Androide Perfecto", "Fusión", "LR", "TEQ", "orig/lapis-rudo-fusion", 206, "equilibrado", "Barrera de Energía", "Onda de Hermanos", undefined, "gacha"],
  ["biru", "Biru", "Purificado", "UR", "INT", "orig/biru-purificado", 166, "ki", "Hakai", "Energía de la Destrucción", undefined, "gacha"],
  ["biru-destruccion", "Biru", "Destrucción", "LR", "STR", "orig/biru-destruccion", 210, "fisico", "Hakai", "Esfera de la Destrucción", undefined, "gacha"],
  ["biru-corrupto", "Biru", "Corrupto", "UR", "STR", "orig/biru-corrupto", 170, "fisico", "Hakai", "Energía de la Destrucción", undefined, "gacha"],
  ["cellion", "Cellion", "Base", "SSR", "TEQ", "orig/cellion-base", 130, "equilibrado", "Absorción", "Kamehameha", "cellion-perfecto", "gacha"],
  ["cellion-perfecto", "Cellion", "Perfecto", "UR", "TEQ", "orig/cellion-perfecto", 164, "equilibrado", "Kamehameha Solar", "Autodestrucción", undefined, "gacha"],
  ["gomahra", "Gomahra", "Base", "SSR", "INT", "orig/gomahra-base", 128, "ki", "Magia Demoníaca", "Garra Infernal", "gomahra-monstruo", "gacha"],
  ["gomahra-monstruo", "Gomahra", "Transformación", "UR", "PHY", "orig/gomahra-transformacion", 166, "tanque", "Garra Infernal", "Magia Demoníaca", "gomahra-tercer-ojo", "gacha"],
  ["bujin", "Bujin", "Majin oscuro", "SSR", "AGL", "orig/bujin-base", 134, "veloz", "Goma Viviente", "Rayo de Transfiguración", undefined, "gacha"],
  ["darko", "Darko", "Namekiano oscuro", "SR", "INT", "orig/darko-base", 108, "ki", "Makankosappo Oscuro", "Granada Infernal", "darkarak", "gacha"],
  ["narak", "Narak", "Namekiano oscuro", "SR", "PHY", "orig/narak-base", 108, "tanque", "Brazo Elástico", "Makankosappo Oscuro", "darkarak", "gacha"],
  ["darkarak", "Darkarak", "Fusión", "UR", "INT", "orig/darkarak-fusion", 168, "ki", "Makankosappo Oscuro", "Granada Infernal", undefined, "gacha"],
  ["hatchi", "Hatchi", "Tsufur mutante", "SSR", "TEQ", "orig/hatchi-base", 126, "apoyo", "Control Tecnológico", "Bola Mortal de la Venganza", undefined, "gacha"],
  ["morgana", "Morgana", "Hechicera", "UR", "INT", "orig/morgana-base", 160, "ki", "Hechizo de Morgana", "Magia Devuelta", undefined, "gacha"],
  ["zuke", "Zuke", "Base", "UR", "AGL", "orig/zuke-base", 162, "equilibrado", "Cañón Galick", "Destello Final", "zuke-ssj", "gacha"],
  ["zuke-ssj", "Zuke", "Super Saiyan", "LR", "AGL", "orig/zuke-ssj", 198, "veloz", "Destello Final", "Ataque Big Bang", undefined, "gacha"],
  ["zuke-maligno", "Zuke", "SSJ Maligno", "DIVINA", "STR", "orig/zuke-ssj-maligno", 234, "fisico", "Rugido Maligno", "Destello Final", undefined, "gacha"],
  ["korn", "Korn", "Base", "UR", "PHY", "orig/korn-base", 162, "fisico", "Garra que Mide", "Ataque Big Bang", "korn-ssj", "gacha"],
  ["korn-ssj", "Korn", "Super Saiyan", "LR", "PHY", "orig/korn-ssj", 198, "fisico", "Ataque Big Bang", "Cañón Galick", undefined, "gacha"],
  ["korn-maligno", "Korn", "SSJ Maligno", "DIVINA", "PHY", "orig/korn-ssj-maligno", 234, "tanque", "Ataque Big Bang", "Destello Final", undefined, "gacha"],
  ["nasu", "Nasu", "Base", "UR", "INT", "orig/nasu-base", 164, "ki", "Kamehameha", "Masenko", "nasu-ssj", "gacha"],
  ["nasu-ssj", "Nasu", "Super Saiyan", "LR", "INT", "orig/nasu-ssj", 202, "ki", "Kamehameha", "Destello Final", undefined, "gacha"],
  ["nasu-maligno", "Nasu", "SSJ Maligno", "DIVINA", "INT", "orig/nasu-ssj-maligno", 238, "ki", "Kamehameha", "Destello Final", undefined, "gacha"],
  ["daikon", "Daikon", "Saiyan Maligno", "LR", "STR", "orig/daikon-base", 208, "equilibrado", "Magia Prohibida", "Hakai", "daikon-freezer", "gacha"],
  ["daikon-freezer", "Daikon", "ADN Freezer", "LR", "INT", "orig/daikon-freezer", 214, "ki", "Rayo Mortal", "Supernova", undefined, "gacha"],
  ["daikon-cell", "Daikon", "ADN Cell", "LR", "TEQ", "orig/daikon-cell", 216, "equilibrado", "Kamehameha Solar", "Absorción", undefined, "gacha"],
  ["daikon-buu", "Daikon", "ADN Buu", "LR", "AGL", "orig/daikon-buu", 216, "veloz", "Rayo de Transfiguración", "Explosión de Ira", undefined, "gacha"],
  ["daikon-moro", "Daikon", "ADN Moro", "DIVINA", "INT", "orig/daikon-moro", 232, "ki", "Absorción de Energía", "Materialización Mágica", undefined, "gacha"],
  ["daikon-final", "Daikon", "Forma Final", "DIVINA", "STR", "orig/daikon-forma-final", 258, "equilibrado", "Hakai", "Orden de Daikon", undefined, "gacha"],
  ["daikon-purificado", "Daikon", "Purificado", "LR", "STR", "orig/daikon-purificado", 224, "equilibrado", "Cañón Galick", "Genkidama", undefined, "gacha"],
  ["daikon-ssj-maligno-purificado", "Daikon", "SSJ Maligno Purificado", "DIVINA", "STR", "orig/daikon-ssj-maligno-purificado", 260, "fisico", "Destello Final", "Puño del Dragón", undefined, "gacha"],
  // Exploradores de Hielo: élite de Glacier estilo Fuerza Ginyu, unidad de
  // castigo de la garra de hielo que arrasó la ciudad de Aka. Diseños
  // aprobados por Pkm («Perfecto», 2026-12-29). Poder parejo al capítulo 3.
  ["capitan-escarcha", "Capitán Escarcha", "Exploradores de Hielo", "UR", "INT", "orig/capitan-escarcha", 118, "ki", "Garra de Hielo", "Cero Absoluto", undefined, "gacha"],
  ["granizo", "Granizo", "Exploradores de Hielo", "SSR", "PHY", "orig/granizo", 110, "tanque", "Puño Avalancha", "Meteoro de Granizo", undefined, "gacha"],
  ["ventisca", "Ventisca", "Exploradores de Hielo", "SSR", "AGL", "orig/ventisca", 112, "veloz", "Cuchillas de Ventisca", "Tormenta Blanca", undefined, "gacha"],
  ["bruma", "Bruma", "Exploradores de Hielo", "SSR", "INT", "orig/bruma", 104, "apoyo", "Niebla que Escucha", "Silencio Helado", undefined, "gacha"],
  ["helada", "Helada", "Exploradores de Hielo", "SSR", "TEQ", "orig/helada", 106, "ki", "Rayo de Escarcha", "Prisión de Cristal", undefined, "gacha"],
  ["anciana-saiyan", "Anciana Saiyan", "Profetisa", "SR", "INT", "orig/anciana-saiyan", 82, "apoyo", "Profecía Antigua", "Voz del Pueblo Saiyan", undefined, "gacha"],
  ["joven-saiyan", "Joven Saiyan", "Defensor", "SR", "STR", "orig/joven-saiyan", 88, "fisico", "Puño Desafiante", "Última Resistencia", undefined, "gacha"],
  // Kai y Kaio del Norte: el humano es Kai; fusionado con Kaio del Norte
  // es Kaito (diseño azul con antenas) hasta separarse en el capítulo 50.
  // Los ids kaito* de Kai se conservan para no romper partidas guardadas.
  ["kaito-fusion", "Kaito", "Fusión de Kai y Kaio", "UR", "TEQ", "orig/kaito-fusion", 174, "equilibrado", "Barrera de Ki", "Genkidama", undefined, "gacha"],
  ["kaio-del-norte", "Kaio del Norte", "Guardián del Otro Mundo", "UR", "INT", "orig/kaio-del-norte", 160, "apoyo", "Kaio-ken", "Genkidama", undefined, "gacha"],
];

// Saga 2: diseños aprobados por Pkm (2026-12-29), cartas añadidas antes de
// implementar la saga. Salen en banners generales e Historia como el resto
// de creados, y además en el banner «Saga 2» (solo estas 23), bloqueado
// hasta completar la Saga 2 (capítulo 120 cuando exista).
const SAGA2: Tuple[] = [
  ["general-luno", "General Luno", "General Galáctico", "UR", "INT", "orig/general-luno", 176, "apoyo", "Orden Galáctica", "Juicio de la Patrulla", undefined, "gacha"],
  ["escaro", "Escaro", "Dios de la Tierra", "UR", "TEQ", "orig/escaro", 168, "apoyo", "Curación", "Bendición del Guardián", undefined, "gacha"],
  ["kameshi", "Kameshi", "Escuela Tortuga", "SR", "PHY", "orig/kameshi-base", 104, "equilibrado", "Corriente Serena", "Kamehameha", "kameshi-100", "gacha"],
  ["kameshi-100", "Kameshi", "100% de Poder", "UR", "STR", "orig/kameshi-100", 152, "fisico", "Caparazón de Ki", "Kamehameha Máximo", undefined, "gacha"],
  ["yuna", "Yuna", "Luchadora Profesional", "SSR", "AGL", "orig/yuna", 116, "veloz", "Patada Giratoria de Yuna", "Combo de la Campeona", undefined, "gacha"],
  ["yuto", "Yuto", "Luchador Profesional", "SSR", "AGL", "orig/yuto", 116, "veloz", "Patada Giratoria de Yuto", "Combo del Campeón", undefined, "gacha"],
  ["nino-saito", "Niño Saito", "Base", "SR", "STR", "orig/nino-saito-base", 102, "equilibrado", "Puño del Híbrido", "Masenko", "nino-saito-ssj", "gacha"],
  ["nino-saito-ssj", "Niño Saito", "Super Saiyan", "SSR", "STR", "orig/nino-saito-ssj", 136, "fisico", "Kamehameha", "Masenko Dorado", undefined, "gacha"],
  ["joven-saito", "Joven Saito", "Base", "SSR", "AGL", "orig/joven-saito-base", 140, "equilibrado", "Masenko", "Kamehameha", "joven-saito-ssj", "gacha"],
  ["joven-saito-ssj", "Joven Saito", "Super Saiyan", "UR", "AGL", "orig/joven-saito-ssj", 170, "veloz", "Kamehameha", "Masenko Dorado", "joven-saito-ssj2", "gacha"],
  ["joven-saito-ssj2", "Joven Saito", "Super Saiyan 2", "UR", "STR", "orig/joven-saito-ssj2", 186, "fisico", "Kamehameha Padre-Hijo", "Rayo del Linaje", undefined, "gacha"],
  ["adulto-saito", "Adulto Saito", "Base", "UR", "PHY", "orig/adulto-saito-base", 178, "equilibrado", "Masenko", "Kamehameha", "adulto-saito-ssj", "gacha"],
  ["adulto-saito-ssj", "Adulto Saito", "Super Saiyan", "LR", "STR", "orig/adulto-saito-ssj", 208, "fisico", "Kamehameha", "Puño del Linaje", "adulto-saito-ssj2", "gacha"],
  ["adulto-saito-ssj2", "Adulto Saito", "Super Saiyan 2", "LR", "STR", "orig/adulto-saito-ssj2", 224, "fisico", "Destello Final", "Kamehameha Máximo", "adulto-saito-ssj3", "gacha"],
  ["adulto-saito-ssj3", "Adulto Saito", "Super Saiyan 3", "DIVINA", "PHY", "orig/adulto-saito-ssj3", 244, "fisico", "Puño del Dragón", "Kamehameha x10", undefined, "gacha"],
  ["capitan-vorgath", "Capitán Vorgath", "Ejército Demoníaco", "UR", "INT", "orig/capitan-vorgath", 182, "equilibrado", "Espada del Capitán", "Orden del Reino Demoníaco", undefined, "gacha"],
  ["sylthara", "Sylthara", "Ejército Demoníaco", "SSR", "AGL", "orig/sylthara", 150, "veloz", "Alas de Ilusión", "Danza de Sylthara", undefined, "gacha"],
  ["brukk", "Brukk", "Ejército Demoníaco", "SSR", "PHY", "orig/brukk", 148, "tanque", "Maza de Brukk", "Embate del Ogro", undefined, "gacha"],
  ["umbrak", "Umbrak", "Ejército Demoníaco", "SSR", "INT", "orig/umbrak", 146, "veloz", "Garras de Sombra", "Silencio de Umbrak", undefined, "gacha"],
  ["pyraxis", "Pyraxis", "Ejército Demoníaco", "UR", "AGL", "orig/pyraxis", 172, "veloz", "Dos Espadas de Pyraxis", "Cruce Demoníaco", undefined, "gacha"],
  ["gomahra-tercer-ojo", "Gomahra", "Tercer Ojo", "DIVINA", "STR", "orig/gomahra-tercer-ojo", 252, "fisico", "Puño del Tercer Ojo", "Rayo del Tercer Ojo", undefined, "gacha"],
  ["zakuro", "Zakuro", "Kaioshin Glind", "LR", "INT", "orig/zakuro", 216, "apoyo", "Parálisis", "Juicio del Reino Demoníaco", undefined, "gacha"],
  ["naraka", "Naraka", "Hermano Mayor de Nailo", "UR", "PHY", "orig/naraka", 180, "tanque", "Makankosappo Oscuro", "Granada Infernal", "naraka-potencial", "gacha"],
];
export const SAGA2_CARD_IDS: ReadonlySet<string> = new Set(SAGA2.map((t) => t[0]));

// Saga 3: Kael, terrícola misterioso y orgulloso, discípulo de Jiren
// (DIVINA como Jiren base, tipo INT), su familia del pueblo perdido, el
// soldado raso de Glacier del flashback y sus oficiales Vexal y Bront
// (rollo Zarbon/Dodoria, importantes pero bajo los Exploradores de Hielo,
// sin hielo: morado/dorado y rosa/rojo). Salen en banners generales e Historia y
// en el banner «Saga 3», bloqueado hasta completar la Saga 3 (cap. 150).
// Padres terrícolas sin rareza divina; Joven Kael con potencial, sin acercarse
// al Kael adulto; el raso es débil.
const SAGA3: Tuple[] = [
  ["kael", "Kael", "Legado de Jiren", "DIVINA", "INT", "orig/kael", 240, "equilibrado", "Impacto de Poder", "Legado Terrícola", undefined, "gacha"],
  ["madre-de-kael", "Lira", "Defensora del Valle", "SR", "TEQ", "orig/madre-de-kael", 90, "apoyo", "Voz del Valle", "Que Quede Alguien que Recuerde", undefined, "gacha"],
  ["padre-de-kael", "Doran", "Defensor del Valle", "SR", "PHY", "orig/padre-de-kael", 94, "tanque", "Puño del Valle", "Que Nadie Toque el Valle", undefined, "gacha"],
  ["kael-nino", "Joven Kael", "Defensor del Valle", "SSR", "INT", "orig/kael-nino", 96, "equilibrado", "Puño Cerrado", "Puño del Pueblo", "kael", "gacha"],
  ["soldado-raso-glacier", "Soldado Raso de Glacier", "Ejército de Glacier", "SR", "AGL", "orig/soldado-raso-glacier", 72, "veloz", "Disparo de Bláster", "Fuego de Cobertura", undefined, "gacha"],
  ["vexal", "Vexal", "Oficial de Glacier", "SSR", "INT", "orig/vexal", 102, "ki", "Rayo Violeta", "Sentencia Violeta", undefined, "gacha"],
  ["bront", "Bront", "Oficial de Glacier", "SSR", "PHY", "orig/bront", 100, "tanque", "Puño de Bront", "Muro de Bront", undefined, "gacha"],
];
export const SAGA3_CARD_IDS: ReadonlySet<string> = new Set(SAGA3.map((t) => t[0]));

// Saga 4: diseños aprobados por Pkm uno a uno (2026-12-30). Hechiceros y
// soldados reclutados por Morgana, su élite, Naraka Potencial Desatado,
// Nailaro (fusión Nailo + Escaro) y Morgana transformada divina. Banner
// «Saga 4» bloqueado hasta completar el capítulo 210; hasta entonces no
// se filtran a Leyendas/Divino/Personajes Historia/Shenron.
const SAGA4: Tuple[] = [
  ["vharos", "Vharos", "Hechicero de Morgana", "UR", "INT", "orig/vharos", 184, "ki", "Sello de Vharos", "Juicio del Sello Roto", undefined, "gacha"],
  ["nyxara", "Nyxara", "Hechicera de Morgana", "UR", "TEQ", "orig/nyxara", 182, "ki", "Orbes de Nyxara", "Eclipse Esmeralda", undefined, "gacha"],
  ["orvath", "Orvath", "Hechicero de Morgana", "UR", "INT", "orig/orvath", 186, "apoyo", "Cristal de Orvath", "Pacto del Anciano", undefined, "gacha"],
  ["zhalia", "Zhalia", "Soldada del Espacio", "UR", "AGL", "orig/zhalia", 184, "veloz", "Ráfaga de Zhalia", "Orden de la Capitana", undefined, "gacha"],
  ["gorath", "Gorath", "Soldado del Espacio", "UR", "PHY", "orig/gorath", 188, "tanque", "Embate de Gorath", "Muro de la Legión", undefined, "gacha"],
  ["velkor", "Velkor", "Soldado del Espacio", "UR", "AGL", "orig/velkor", 182, "veloz", "Disparo de Velkor", "Caza Violeta", undefined, "gacha"],
  ["serath", "Serath", "Élite de Morgana", "LR", "INT", "orig/serath", 206, "ki", "Hoja de Serath", "Sentencia de la Élite", undefined, "gacha"],
  ["kaitha", "Kaitha", "Élite de Morgana", "LR", "AGL", "orig/kaitha", 204, "veloz", "Danza de Kaitha", "Eclipse de la Élite", undefined, "gacha"],
  ["dorgath", "Dorgath", "Élite de Morgana", "LR", "PHY", "orig/dorgath", 208, "tanque", "Puño de Dorgath", "Juicio de la Élite", undefined, "gacha"],
  ["naraka-potencial", "Naraka", "Potencial Desatado", "LR", "PHY", "orig/naraka-potencial", 214, "tanque", "Makankosappo", "Granada Infernal Máxima", undefined, "gacha"],
  ["nailaro", "Nailaro", "Fusión de Nailo y Escaro", "LR", "TEQ", "orig/nailaro", 220, "apoyo", "Makankosappo", "Bendición del Guardián Fusionado", undefined, "gacha"],
  ["morgana-divina", "Morgana", "Transformada Divina", "DIVINA", "INT", "orig/morgana-divina", 256, "ki", "Sello Divino de Morgana", "Venganza entre Universos", undefined, "gacha"],
];
export const SAGA4_CARD_IDS: ReadonlySet<string> = new Set(SAGA4.map((t) => t[0]));

// Black Glacier: Noa, Darko/Narak/Darkarak purificados y los guerreros
// tsufurus Giran, Tsura y Tsuon, con diseños aprobados por Jesús uno a uno.
// Banner propio bloqueado hasta completar el capítulo 248.
const SAGA5: Tuple[] = [
  ["noa", "Noa", "Estudiante", "SR", "TEQ", "orig/noa", 80, "apoyo", "Resumen de Colores", "Vida Normal", undefined, "gacha"],
  ["darko-purificado", "Darko", "Purificado", "UR", "INT", "orig/darko-purificado", 190, "ki", "Makankosappo", "Granada Infernal", "darkarak-purificado", "gacha"],
  ["narak-purificado", "Narak", "Purificado", "UR", "PHY", "orig/narak-purificado", 190, "tanque", "Brazo Elástico", "Makankosappo", "darkarak-purificado", "gacha"],
  ["darkarak-purificado", "Darkarak", "Purificado", "LR", "TEQ", "orig/darkarak-purificado", 228, "equilibrado", "Makankosappo", "Guardián del Nuevo Reino", undefined, "gacha"],
  ["giran", "Giran", "Guerrero Tsufuru", "UR", "INT", "orig/giran", 196, "ki", "Rayo Tsufuru", "Venganza de un Pueblo", undefined, "gacha"],
  ["tsura", "Tsura", "Guerrera Tsufuru", "UR", "AGL", "orig/tsura", 196, "veloz", "Corte Tsufuru", "Laboratorio de Guerra", undefined, "gacha"],
  ["tsuon", "Tsuon", "Guerrero Tsufuru", "LR", "STR", "orig/tsuon", 210, "fisico", "Puño Tsufuru", "Nombre que Recordarán", undefined, "gacha"],
];
export const SAGA5_CARD_IDS: ReadonlySet<string> = new Set(SAGA5.map((t) => t[0]));

// Saga 6: Dioses Destructores Desertados, diseños aprobados por Jesús.
// Banner propio bloqueado hasta completar el capítulo 308.
const SAGA6: Tuple[] = [
  ["boro", "Boro", "Dios Destructor Desertado", "DIVINA", "PHY", "orig/boro", 248, "tanque", "Hakai", "Juicio del Toro que Guardaba Mundos", undefined, "gacha"],
  ["zaru", "Zaru", "Dios Destructor Desertado", "DIVINA", "STR", "orig/zaru", 246, "fisico", "Hakai", "El Fuerte Guarda la Entrada", undefined, "gacha"],
  ["kroko", "Kroko", "Dios Destructor Desertado", "DIVINA", "INT", "orig/kroko", 247, "ki", "Hakai", "El Círculo que Cuenta Latidos", undefined, "gacha"],
  ["vael", "Vael", "Dios Destructor Desertado", "DIVINA", "INT", "orig/vael", 258, "ki", "Hakai", "Esfera de la Balanza Rota", undefined, "gacha"],
  ["raion", "Raion", "Dios Destructor Desertado", "DIVINA", "STR", "orig/raion", 252, "fisico", "Hakai", "Rugido del León sin Correa", undefined, "gacha"],
];
export const SAGA6_CARD_IDS: ReadonlySet<string> = new Set(SAGA6.map((t) => t[0]));

const REAL: Tuple[] = [
  ["goku", "Goku", "Base", "SSR", "AGL", "real/goku-base", 130, "equilibrado", "Kamehameha", "Genkidama"],
  ["goku-ssj", "Goku", "Super Saiyan", "UR", "STR", "real/goku-ssj", 158, "equilibrado", "Kamehameha Instantáneo", "Super Kamehameha"],
  ["goku-blue", "Goku", "Super Saiyan Blue", "LR", "INT", "real/goku-blue", 214, "ki", "Kamehameha Blue", "Kamehameha con Kaio-ken x20"],
  ["goku-ui", "Goku", "Ultra Instinto", "DIVINA", "AGL", "real/goku-ultra-instinto", 242, "veloz", "Ultra Instinto", "Ultra Kamehameha"],
  ["vegeta", "Vegeta", "Base", "SSR", "TEQ", "real/vegeta-base", 130, "fisico", "Cañón Galick", "Cañón Galick"],
  ["vegeta-ssj", "Vegeta", "Super Saiyan", "UR", "AGL", "real/vegeta-ssj", 158, "fisico", "Ataque Big Bang", "Destello Final"],
  ["vegeta-blue", "Vegeta", "Super Saiyan Blue", "LR", "STR", "real/vegeta-blue", 212, "fisico", "Destello Final", "Destello de Ráfaga Gamma"],
  ["vegeta-ultra-ego", "Vegeta", "Ultra Ego", "DIVINA", "STR", "real/vegeta-ultra-ego", 240, "fisico", "Hakai", "Explosión Final"],
  ["gohan-base", "Gohan", "Base", "SSR", "INT", "real/gohan-base", 132, "equilibrado", "Masenko", "Kamehameha"],
  ["gohan-ssj2", "Gohan", "Super Saiyan 2", "UR", "STR", "real/gohan-ssj2", 168, "fisico", "Kamehameha", "Kamehameha Padre-Hijo"],
  ["gohan", "Gohan", "Potencial desatado", "UR", "INT", "real/gohan-potencial", 178, "ki", "Masenko", "Kamehameha"],
  ["gohan-beast", "Gohan", "Beast", "DIVINA", "INT", "real/gohan-bestia", 236, "ki", "Makankosappo", "Makankosappo"],
  ["piccolo", "Piccolo", "Base", "SSR", "INT", "real/piccolo-base", 128, "apoyo", "Makankosappo", "Granada Infernal"],
  ["piccolo-potencial", "Piccolo", "Potencial desatado", "UR", "TEQ", "real/piccolo-potencial", 176, "ki", "Makankosappo", "Granada Infernal"],
  ["piccolo-orange", "Piccolo", "Orange", "LR", "PHY", "real/piccolo-orange", 204, "tanque", "Puño Gigante", "Makankosappo"],
  ["trunks", "Trunks del futuro", "Base", "SSR", "TEQ", "real/trunks-futuro-base", 136, "veloz", "Cañón Galick", "Cúpula de Calor"],
  ["trunks-ssj", "Trunks del futuro", "Super Saiyan", "UR", "AGL", "real/trunks-futuro-ssj", 164, "veloz", "Ataque de la Espada Brillante", "Ataque Ardiente"],
  ["trunks-ssj2", "Trunks del futuro", "Super Saiyan 2", "UR", "STR", "real/trunks-futuro-ssj2", 178, "fisico", "Ataque Ardiente", "Cañón Galick"],
  ["trunks-rage", "Trunks del futuro", "Rage", "LR", "INT", "real/trunks-futuro-rage", 206, "equilibrado", "Espada de la Esperanza", "Genkidama"],
  ["pan", "Pan", "Base", "SR", "AGL", "real/pan-base", 104, "veloz", "Kamehameha", "Estallido de la Doncella"],
  ["bardock", "Bardock", "Base", "SSR", "STR", "real/bardock-base", 126, "fisico", "Jabalina Rebelde", "Cañón Espiritual Final"],
  ["krilin", "Krilin", "Súper", "SSR", "TEQ", "real/krillin-super", 138, "apoyo", "Kienzan", "Kakusandan"],
  ["tenshinhan", "Tenshinhan", "Súper", "SSR", "PHY", "real/tenshinhan-super", 136, "equilibrado", "Kikoho", "Shin Kikoho"],
  ["c17", "C17", "Súper", "UR", "TEQ", "real/c17-super", 174, "equilibrado", "Barrera de Energía", "Golpe Eléctrico Supremo"],
  ["c18", "C18", "Súper", "UR", "AGL", "real/c18-super", 172, "veloz", "Kienzan", "Danza Acelerada"],
  ["cabba", "Cabba", "Base", "SR", "TEQ", "real/cabba-base", 112, "veloz", "Artillería Galick", "Artillería Galick"],
  ["cabba-ssj", "Cabba", "Super Saiyan", "SSR", "AGL", "real/cabba-ssj", 146, "veloz", "Artillería Galick", "Corte de Impulso"],
  ["cabba-ssj2", "Cabba", "Super Saiyan 2", "UR", "STR", "real/cabba-ssj2", 178, "fisico", "Corte de Impulso", "Artillería Galick"],
  ["caulifla", "Caulifla", "Base", "SR", "STR", "real/caulifla-base", 116, "fisico", "Cañón Devastador", "Cañón Devastador"],
  ["caulifla-ssj", "Caulifla", "Super Saiyan", "SSR", "AGL", "real/caulifla-ssj", 150, "veloz", "Cañón Devastador", "Cañón Devastador"],
  ["caulifla-ssj2", "Caulifla", "Super Saiyan 2", "UR", "PHY", "real/caulifla-ssj2", 182, "fisico", "Estallido de Energía", "Cañón Devastador"],
  ["kale", "Kale", "Base", "SR", "TEQ", "real/kale-base", 108, "apoyo", "Martillo Gigante", "Impacto Gigantesco"],
  ["kale-controlled", "Kale", "Controlada", "UR", "STR", "real/kale-controlled", 190, "fisico", "Impacto Gigantesco", "Meteoro Explosivo"],
  ["kale-legendary", "Kale", "Legendaria", "LR", "PHY", "real/kale-legendary", 208, "tanque", "Impacto Gigantesco", "Meteoro Explosivo"],
  ["kefla", "Kefla", "Base", "UR", "AGL", "real/kefla-base", 188, "veloz", "Estallido Gigantesco", "Rompedor Gigantesco"],
  ["kefla-ssj2", "Kefla", "Super Saiyan 2", "LR", "STR", "real/kefla-ssj2", 222, "fisico", "Rompedor Gigantesco", "Estallido Gigantesco"],
  ["gogeta", "Gogeta", "Base", "LR", "TEQ", "real/gogeta-base", 210, "equilibrado", "Castigador de Almas", "Big Bang Kamehameha"],
  ["gogeta-ssj", "Gogeta", "Super Saiyan", "LR", "STR", "real/gogeta-ssj", 226, "fisico", "Big Bang Kamehameha", "Castigador de Almas"],
  ["gogeta-blue", "Gogeta", "Super Saiyan Blue", "DIVINA", "AGL", "real/gogeta-blue", 244, "equilibrado", "Explosión de Polvo de Estrellas", "Kamehameha de Fuerza Total"],
  ["vegetto", "Vegetto", "Base", "LR", "INT", "real/vegetto-base", 214, "ki", "Espada Espiritual", "Kamehameha Final"],
  ["vegetto-ssj", "Vegetto", "Super Saiyan", "LR", "STR", "real/vegetto-ssj", 230, "fisico", "Espada Espiritual", "Kamehameha Final"],
  ["vegetto-blue", "Vegetto", "Super Saiyan Blue", "DIVINA", "INT", "real/vegetto-blue", 246, "ki", "Espada Espiritual", "Kamehameha Final"],
  ["goku-gt-ssj4", "Goku GT", "Super Saiyan 4", "LR", "STR", "real/goku-gt-ssj4", 228, "fisico", "Kamehameha x10", "Puño del Dragón"],
  ["vegeta-gt-ssj4", "Vegeta GT", "Super Saiyan 4", "LR", "PHY", "real/vegeta-gt-ssj4", 226, "fisico", "Ataque de Brillo Final", "Destello Final"],
  ["freezer-base", "Freezer", "Base", "SSR", "INT", "real/freezer-base", 122, "ki", "Rayo Mortal", "Bola Mortal"],
  ["freezer", "Freezer", "Forma final", "UR", "INT", "real/freezer-final", 164, "ki", "Rayo Mortal", "Supernova"],
  ["freezer-golden", "Freezer", "Golden", "LR", "AGL", "real/freezer-golden", 206, "veloz", "Rayo Mortal", "Supernova"],
  ["freezer-black", "Freezer", "Black", "DIVINA", "INT", "real/freezer-black", 244, "ki", "Rayo Mortal", "Bola Mortal"],
  ["cooler", "Cooler", "Base", "UR", "PHY", "real/cooler-base", 158, "fisico", "Supernova", "Bola Mortal"],
  ["cooler-final", "Cooler", "Forma final", "LR", "STR", "real/cooler-final", 196, "fisico", "Supernova", "Supernova"],
  ["cell-base", "Cell", "Base", "SSR", "TEQ", "real/cell-base", 140, "equilibrado", "Kamehameha", "Absorción"],
  ["cell", "Cell", "Perfecto", "UR", "TEQ", "real/cell-perfecto", 172, "equilibrado", "Kamehameha Solar", "Autodestrucción"],
  ["buu", "Majin Buu", "Gordo", "SSR", "PHY", "real/buu-gordo", 138, "tanque", "Rayo de Transfiguración", "Cañón de la Inocencia"],
  ["buu-flaco", "Majin Buu", "Flaco", "SSR", "INT", "real/buu-flaco", 150, "ki", "Rayo de Transfiguración", "Explosión de Ira"],
  ["super-buu", "Super Buu", "Base", "UR", "AGL", "real/super-buu", 184, "veloz", "Grito Dimensional", "Rayo de Transfiguración"],
  ["kid-buu", "Kid Buu", "Base", "LR", "STR", "real/kid-buu", 204, "fisico", "Bola de Destrucción Planetaria", "Bola de Destrucción Planetaria"],
  ["hit", "Hit", "Base", "LR", "AGL", "real/hit-base", 208, "veloz", "Salto Temporal", "Prisión del Tiempo"],
  ["jiren", "Jiren", "Base", "DIVINA", "STR", "real/jiren-base", 236, "tanque", "Impacto de Poder", "Impacto de Poder"],
  ["jiren-full", "Jiren", "Full Power", "DIVINA", "PHY", "real/jiren-full-power", 252, "tanque", "Impacto de Poder", "Onda de Energía a Máxima Potencia"],
  ["toppo-base", "Toppo", "Base", "UR", "PHY", "real/toppo-base", 188, "tanque", "Destello de la Justicia", "Tornado de la Justicia"],
  ["toppo", "Toppo", "Hakaishin", "LR", "STR", "real/toppo-hakaishin", 212, "tanque", "Hakai", "Energía de la Destrucción"],
  ["granolah", "Granolah", "Base", "LR", "AGL", "real/granolah-base", 204, "veloz", "Rayo de Dedo", "Disparo Certero"],
  ["granolah-full", "Granolah", "Full Power", "LR", "TEQ", "real/granolah-full-power", 226, "veloz", "Rayo de Dedo", "Disparo Certero"],
  ["gas", "Gas", "Base", "LR", "PHY", "real/gas-base", 202, "fisico", "Armas de Ki", "Martillo de Ki"],
  ["gas-full", "Gas", "Full Power", "LR", "STR", "real/gas-full-power", 222, "fisico", "Armas de Ki", "Lanza de Ki"],
  ["gas-esqueletico", "Gas", "Esquelético", "DIVINA", "INT", "real/gas-esqueletico", 234, "ki", "Escudo de Ki", "Armas de Ki"],
  ["moro", "Moro", "Base", "LR", "INT", "real/moro-base", 210, "ki", "Absorción de Energía", "Materialización Mágica"],
  ["moro-androide", "Moro", "Absorbió al androide", "DIVINA", "TEQ", "real/moro-androide", 232, "ki", "Absorción de Energía", "Materialización Mágica"],
  ["moro-merus", "Moro", "Absorbió a Merus", "DIVINA", "AGL", "real/moro-merus", 242, "veloz", "Ultra Instinto", "Absorción de Energía"],
  ["merus", "Merus", "Patrulla Galáctica", "UR", "TEQ", "real/merus-patrulla", 186, "veloz", "Disparo de la Patrulla Galáctica", "Ultra Instinto"],
  ["zeno", "Zeno", "Rey de Todo", "DIVINA", "INT", "real/zeno-base", 260, "apoyo", "Borrado", "Borrado"],
  ["whis", "Whis", "Ángel", "DIVINA", "TEQ", "real/whis-base", 246, "apoyo", "Ultra Instinto", "Retroceso Temporal"],
  ["vados", "Vados", "Ángel", "DIVINA", "AGL", "real/vados-base", 244, "apoyo", "Ultra Instinto", "Retroceso Temporal"],
  ["iwan", "Iwan", "Hakaishin del Universo 1", "LR", "PHY", "real/iwan-base", 230, "tanque", "Hakai", "Energía de la Destrucción"],
  ["helles", "Helles", "Hakaishin del Universo 2", "LR", "INT", "real/helles-base", 228, "ki", "Hakai", "Energía de la Destrucción"],
  ["mosco", "Mosco", "Hakaishin del Universo 3", "LR", "PHY", "real/mosco-base", 232, "tanque", "Hakai", "Energía de la Destrucción"],
  ["quitela", "Quitela", "Hakaishin del Universo 4", "LR", "AGL", "real/quitela-base", 226, "veloz", "Hakai", "Energía de la Destrucción"],
  ["arak", "Arak", "Hakaishin del Universo 5", "LR", "TEQ", "real/arak-base", 224, "equilibrado", "Hakai", "Energía de la Destrucción"],
  ["champa", "Champa", "Hakaishin del Universo 6", "LR", "STR", "real/champa-base", 234, "fisico", "Hakai", "Esfera de la Destrucción"],
  ["bills", "Bills", "Hakaishin del Universo 7", "DIVINA", "STR", "real/bills-base", 238, "equilibrado", "Hakai", "Esfera de la Destrucción"],
  ["liquiir", "Liquiir", "Hakaishin del Universo 8", "LR", "AGL", "real/liquiir-base", 230, "veloz", "Hakai", "Energía de la Destrucción"],
  ["sidra", "Sidra", "Hakaishin del Universo 9", "LR", "INT", "real/sidra-base", 222, "ki", "Hakai", "Energía de la Destrucción"],
  ["rumsshi", "Rumsshi", "Hakaishin del Universo 10", "LR", "PHY", "real/rumsshi-base", 228, "tanque", "Hakai", "Energía de la Destrucción"],
  ["belmod", "Belmod", "Hakaishin del Universo 11", "LR", "TEQ", "real/belmod-base", 226, "equilibrado", "Hakai", "Energía de la Destrucción"],
  ["geene", "Geene", "Hakaishin del Universo 12", "LR", "INT", "real/geene-base", 232, "ki", "Hakai", "Energía de la Destrucción"],
  // GT confirmados por Jesús con «sigue» (2026-12-28)
  ["goten-gt", "Goten GT", "Base", "SR", "AGL", "real/goten-gt-base", 118, "veloz", "Kamehameha", "Kamehameha"],
  ["goten-gt-ssj", "Goten GT", "Super Saiyan", "SSR", "STR", "real/goten-gt-ssj", 150, "fisico", "Kamehameha", "Kamehameha"],
  ["gohan-gt", "Gohan GT", "Base", "SSR", "INT", "real/gohan-gt-base", 140, "equilibrado", "Masenko", "Kamehameha"],
  ["gohan-gt-ssj", "Gohan GT", "Super Saiyan", "UR", "AGL", "real/gohan-gt-ssj", 172, "veloz", "Masenko", "Kamehameha"],
  ["trunks-gt", "Trunks GT", "Base", "SR", "TEQ", "real/trunks-gt-base", 120, "veloz", "Ataque Ardiente", "Cañón Destructor"],
  ["trunks-gt-ssj", "Trunks GT", "Super Saiyan", "SSR", "AGL", "real/trunks-gt-ssj", 154, "veloz", "Ataque Ardiente", "Cañón Galick"],
  ["uub", "Uub", "Base", "SSR", "PHY", "real/uub-base", 148, "fisico", "Kamehameha", "Kamehameha"],
  ["majuub", "Majuub", "Base", "UR", "PHY", "real/majuub-base", 188, "fisico", "Rayo de Chocolate", "Kamehameha"],
  ["baby", "Baby", "Base", "SSR", "INT", "real/baby-base", 150, "ki", "Posesión Tsufur", "Bola Mortal de la Venganza"],
  ["baby-vegeta", "Baby Vegeta", "Base", "UR", "STR", "real/baby-vegeta", 184, "fisico", "Cañón Galick", "Bola Mortal de la Venganza"],
  ["super-baby-vegeta", "Super Baby Vegeta", "Base", "LR", "INT", "real/super-baby-vegeta", 206, "ki", "Bola Mortal de la Venganza", "Ataque Big Bang"],
  ["super-baby-vegeta-2", "Super Baby Vegeta 2", "Base", "LR", "STR", "real/super-baby-vegeta-2", 222, "fisico", "Bola Mortal de la Venganza", "Destello Final"],
  ["baby-ozaru", "Baby Vegeta", "Ozaru Dorado", "LR", "PHY", "real/baby-ozaru-dorado", 218, "tanque", "Rayo Bucal", "Cañón Galick"],
  ["super-c17-gt", "Super C17", "GT", "LR", "TEQ", "real/super-c17-gt", 210, "equilibrado", "Absorción de Energía", "Tormenta Infernal"],
  ["haze-shenron", "Haze Shenron", "Dragón maligno", "SR", "TEQ", "real/haze-shenron", 124, "apoyo", "Niebla Venenosa", "Niebla Tóxica"],
  ["rage-shenron", "Rage Shenron", "Dragón maligno", "SSR", "PHY", "real/rage-shenron", 148, "tanque", "Bola Eléctrica", "Descarga Eléctrica"],
  ["oceanus-shenron", "Oceanus Shenron", "Dragón maligno", "SSR", "AGL", "real/oceanus-shenron", 152, "ki", "Tornado", "Huracán"],
  ["nuova-shenron", "Nuova Shenron", "Dragón maligno", "UR", "STR", "real/nuova-shenron", 186, "fisico", "Esfera de Fuego", "Tormenta Ardiente"],
  ["eis-shenron", "Eis Shenron", "Dragón maligno", "UR", "AGL", "real/eis-shenron", 182, "veloz", "Rayo Congelante", "Congelación"],
  ["syn-shenron", "Syn Shenron", "Dragón maligno", "LR", "INT", "real/syn-shenron", 212, "ki", "Garra del Dragón Maligno", "Bola de Energía Negativa"],
  ["omega-shenron", "Omega Shenron", "Dragón maligno", "DIVINA", "STR", "real/omega-shenron", 236, "equilibrado", "Bola de Energía Negativa", "Bola de Karma Negativo"],
  // Daima confirmados por Jesús con «sigue» (2026-12-28), calcados de sus capturas de la Wiki
  ["goku-daima-ssj4", "Goku Daima", "Super Saiyan 4", "LR", "STR", "real/goku-daima-ssj4", 232, "fisico", "Kamehameha", "Kamehameha x10"],
  ["goku-mini-ssj4", "Goku mini", "Super Saiyan 4", "LR", "AGL", "real/goku-mini-ssj4", 220, "veloz", "Kamehameha", "Kamehameha"],
  ["vegeta-daima-ssj3", "Vegeta Daima", "Super Saiyan 3", "LR", "PHY", "real/vegeta-daima-ssj3", 224, "fisico", "Cañón Galick", "Destello Final"],
  ["vegeta-mini-ssj3", "Vegeta mini", "Super Saiyan 3", "LR", "TEQ", "real/vegeta-mini-ssj3", 214, "fisico", "Cañón Galick", "Destello Final"],
  ["glorio", "Glorio", "Base", "UR", "TEQ", "real/glorio-base", 172, "veloz", "Rayo Eléctrico", "Magia Eléctrica"],
  ["panzy", "Panzy", "Base", "SR", "INT", "real/panzy-base", 112, "apoyo", "Ayuda de Panzy", "Ayuda de Panzy"],
  ["gomah", "Gomah", "Base", "SSR", "INT", "real/gomah-base", 150, "ki", "Magia del Rey Demonio", "Hechizo del Reino Demoníaco"],
  ["gomah-tercer-ojo", "Gomah", "Tercer ojo", "LR", "STR", "real/gomah-tercer-ojo", 218, "fisico", "Puño del Tercer Ojo", "Magia del Rey Demonio"],
  ["tamagami-1", "Tamagami 1", "Guardián", "UR", "AGL", "real/tamagami-1", 186, "veloz", "Espada del Tamagami", "Corte del Guardián"],
  ["tamagami-3", "Tamagami 3", "Guardián", "UR", "PHY", "real/tamagami-3", 178, "tanque", "Martillo del Tamagami", "Golpe del Guardián"],
  ["majin-kuu", "Majin Kuu", "Base", "UR", "TEQ", "real/majin-kuu", 176, "equilibrado", "Onda de Ki", "Explosión de Ki"],
  ["majin-duu", "Majin Duu", "Base", "LR", "PHY", "real/majin-duu", 204, "tanque", "Puño de Duu", "Onda de Ki"],
  ["tamagami-2", "Tamagami 2", "Guardián", "UR", "INT", "real/tamagami-2", 182, "veloz", "Tridente del Tamagami", "Estocada del Guardián"],
  // Daima y Broly Z confirmados por Jesús (2026-12-28), calcados de sus capturas
  ["arinsu", "Arinsu", "Base", "UR", "INT", "real/arinsu-base", 176, "ki", "Magia de Arinsu", "Hechizo del Reino Demoníaco"],
  ["degesu", "Degesu", "Base", "SSR", "INT", "real/degesu-base", 150, "apoyo", "Magia de Degesu", "Hechizo del Reino Demoníaco"],
  ["shin-adulto", "Shin", "Adulto", "UR", "INT", "real/shin-adulto", 178, "apoyo", "Parálisis", "Onda de Choque"],
  ["broly-z-base", "Broly Z", "Base", "SSR", "STR", "real/broly-z-base", 152, "fisico", "Cañón Borrador", "Racimo Gigantesco"],
  ["broly-z-ssj", "Broly Z", "Super Saiyan", "UR", "STR", "real/broly-z-ssj", 186, "fisico", "Cañón Borrador", "Meteoro Explosivo"],
  ["broly-z-legendary", "Broly Z", "Legendario", "LR", "PHY", "real/broly-z-legendary", 218, "tanque", "Cañón Borrador", "Bláster Omega"],
  ["broly-super-base", "Broly Super", "Base", "SSR", "PHY", "real/broly-super-base", 156, "fisico", "Rugido Gigantesco", "Cañón Gigantesco"],
  ["broly-super-rage", "Broly Super", "Rage", "UR", "STR", "real/broly-super-rage", 198, "fisico", "Rugido Gigantesco", "Impacto Gigantesco"],
  ["broly-super-ssj", "Broly Super", "Super Saiyan", "LR", "STR", "real/broly-super-ssj", 224, "fisico", "Cañón Gigantesco", "Impacto Gigantesco"],
  ["broly-super-legendary", "Broly Super", "Legendario", "DIVINA", "PHY", "real/broly-super-legendary", 240, "tanque", "Impacto Gigantesco", "Catástrofe Gigantesca"],
  ["janemba", "Janemba", "Super Janemba", "UR", "PHY", "real/janemba-base", 190, "fisico", "Garra de Rakshasa", "Corte Dimensional"],
  ["zamasu", "Zamasu", "Base", "UR", "INT", "real/zamasu-base", 178, "ki", "Hoja Divina", "Juicio Divino"],
  ["goku-black", "Goku Black", "Base", "UR", "STR", "real/goku-black-base", 186, "fisico", "Hoz de la Desesperación", "Kamehameha Oscuro"],
];

function toCard(t: Tuple, origin: "original" | "real"): CardDef {
  return {
    id: t[0], name: t[1], form: t[2], rarity: t[3], type: t[4], art: t[5],
    power: t[6], archetype: t[7], signature: t[8], ultimate: t[9],
    transformTo: t[10], obtain: t[11] ?? "gacha", origin,
  };
}

export const CARDS: CardDef[] = [
  ...ORIG.map((t) => toCard(t, "original")),
  ...CONTRAPARTES.map((t) => toCard(t, "original")),
  ...LEGENDS.map((t) => toCard(t, "original")),
  ...HISTORIA.map((t) => toCard(t, "original")),
  ...SAGA2.map((t) => toCard(t, "original")),
  ...SAGA3.map((t) => toCard(t, "original")),
  ...SAGA4.map((t) => toCard(t, "original")),
  ...SAGA5.map((t) => toCard(t, "original")),
  ...SAGA6.map((t) => toCard(t, "original")),
  ...REAL.map((t) => toCard(t, "real")),
];
export const CARD_MAP = new Map(CARDS.map((c) => [c.id, c]));
export function getCard(id: string): CardDef {
  const c = CARD_MAP.get(id);
  if (!c) throw new Error(`Carta desconocida: ${id}`);
  return c;
}

export const RARITY_ORDER: Rarity[] = ["N", "R", "SR", "SSR", "UR", "LR", "DIVINA"];

/** Sin cartas con arte pendiente: c17-super, buu-flaco y baby verificadas
 *  correctas en juego y jugables. Mecanismo vacío por si una futura carta
 *  necesitara retirarse de superficies jugables. */
export const ART_PENDING_IDS: ReadonlySet<string> = new Set();
export function isArtPending(cardId: string): boolean { return ART_PENDING_IDS.has(cardId); }
export const TYPE_BEATS: Record<CardType, CardType> = {
  STR: "PHY", PHY: "INT", INT: "TEQ", TEQ: "AGL", AGL: "STR",
};
// Ventaja de tipo decisiva y visible: cambiar de luchador por tipo importa.
export function typeMultiplier(atk: CardType, def: CardType): number {
  if (TYPE_BEATS[atk] === def) return 1.65;
  if (TYPE_BEATS[def] === atk) return 0.6;
  return 1;
}

// ---- Stats (7): Vida, Ataque, Defensa, Ataque Ki, Defensa Ki, Velocidad, Ki máximo
export interface Stats { hp: number; atk: number; def: number; kiAtk: number; kiDef: number; spd: number; kiMax: number }
const WEIGHTS: Record<Archetype, Stats> = {
  fisico:     { hp: 1.05, atk: 1.35, def: 1.05, kiAtk: 0.7,  kiDef: 0.85, spd: 1.0,  kiMax: 0.9 },
  ki:         { hp: 0.95, atk: 0.7,  def: 0.85, kiAtk: 1.4,  kiDef: 1.05, spd: 0.95, kiMax: 1.25 },
  equilibrado:{ hp: 1.05, atk: 1.1,  def: 1.0,  kiAtk: 1.1,  kiDef: 1.0,  spd: 1.05, kiMax: 1.05 },
  tanque:     { hp: 1.45, atk: 0.95, def: 1.35, kiAtk: 0.8,  kiDef: 1.3,  spd: 0.7,  kiMax: 0.95 },
  veloz:      { hp: 0.9,  atk: 1.15, def: 0.85, kiAtk: 1.0,  kiDef: 0.85, spd: 1.5,  kiMax: 1.0 },
  apoyo:      { hp: 1.1,  atk: 0.8,  def: 1.05, kiAtk: 1.05, kiDef: 1.15, spd: 1.0,  kiMax: 1.2 },
};
// ---- Rareza mejorable con duplicados (rama distinta al nivel/ataques):
// cada duplicado da XP de rareza; al subir de tier, la rareza efectiva sube
// un escalón (hasta Divina) y las stats mejoran un 9% por tier.
export const RARITY_XP_PER_DUPE = 50;
export const RARITY_TIER_XP = [100, 250, 450, 700, 1000, 1350]; // XP acumulada para tier 1..6
export function rarityTierForXp(xp: number): number {
  let tier = 0;
  for (const need of RARITY_TIER_XP) if (xp >= need) tier += 1;
  return tier;
}
export function effectiveRarity(card: CardDef, rarityTier = 0): Rarity {
  const idx = Math.min(RARITY_ORDER.length - 1, RARITY_ORDER.indexOf(card.rarity) + Math.max(0, rarityTier));
  return RARITY_ORDER[idx] ?? card.rarity;
}
export function maxRarityTier(card: CardDef): number {
  return RARITY_ORDER.length - 1 - RARITY_ORDER.indexOf(card.rarity);
}

export function statsAt(card: CardDef, level: number, rarityTier = 0): Stats {
  const w = WEIGHTS[card.archetype];
  const lvl = 1 + (Math.min(200, Math.max(1, level)) - 1) * 0.042;
  const rarityBoost = 1 + Math.min(6, Math.max(0, rarityTier)) * 0.09;
  const p = card.power * lvl * rarityBoost;
  return {
    hp: Math.round(p * 16 * w.hp),
    atk: Math.round(p * 1.55 * w.atk),
    def: Math.round(p * 1.35 * w.def),
    kiAtk: Math.round(p * 1.55 * w.kiAtk),
    kiDef: Math.round(p * 1.35 * w.kiDef),
    spd: Math.round(p * 1.15 * w.spd),
    kiMax: Math.round(60 + p * 0.55 * w.kiMax),
  };
}
export function xpForLevel(level: number): number {
  return Math.round(80 * Math.pow(level, 1.55));
}

// ---- Ataques: aprende cada 5 niveles hasta 100, luego cada 10. Máx 200.
export type MoveKind = "fisico" | "ki" | "apoyo";
export interface MoveDef {
  id: string; name: string; kind: MoveKind; power: number;
  kiCost: number; accuracy: number; learnLevel: number;
  effect?: "curar" | "subirAtaque" | "subirDefensa" | "bajarDefensa" | "bajarVelocidad" | "cargarKi" | "aturdir" | "drenar";
}
export const LEARN_LEVELS = [1, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100, 110, 120, 130, 140, 150, 160, 170, 180, 190, 200];

// Apoyo: técnicas básicas canónicas de control del Ki (no nombres
// inventados por personaje). El resto de huecos de daño sale de la familia
// de técnicas propias de cada personaje (FAMILIES), nunca de un pool
// genérico compartido.
const SUPPORT: [string, NonNullable<MoveDef["effect"]>][] = [
  ["Cargar Ki", "cargarKi"], ["Barrera de Ki", "subirDefensa"], ["Aumento de Poder", "subirAtaque"],
  ["Curación", "curar"], ["Onda de Choque", "bajarDefensa"], ["Zanzoken", "bajarVelocidad"],
  ["Kiai", "aturdir"], ["Absorción de Energía", "drenar"],
];

// Técnicas originales de cada personaje (manga/anime/películas/juegos),
// con el nombre asentado en España: nombres propios japoneses cuando es
// así como se conocen aquí (Kamehameha, Genkidama, Makankosappo, Masenko,
// Kienzan, Taiyoken, Kikoho, Kaio-ken, Hakai) y traducción asentada en
// doblaje/juegos de España cuando existe (Cañón Galick, Ataque Big Bang,
// Destello Final, Ataque Ardiente, Rayo Mortal, Bola Mortal, Supernova,
// Cañón Borrador, Cañón Salvaje de Shallot/Giblet en Legends, etc.).
// Villanos reales igual: nada inventado para ellos. Solo los personajes
// inventados conservan algún ataque propio, mezclado con técnicas
// canónicas según raza/linaje. El learnset recorre esta lista en orden y
// al agotarla repite con calificativo (perfeccionado, definitivo...),
// así ningún hueco de daño cae en un nombre genérico inventado.
const FAMILIES: [string, string[]][] = [
  ["goku-ui", ["Ultra Instinto", "Kamehameha", "Taiyoken", "Kamehameha Instantáneo", "Genkidama", "Ultra Kamehameha"]],
  ["goku-blue", ["Kamehameha", "Kaio-ken", "Taiyoken", "Kamehameha Instantáneo", "Kamehameha Blue", "Genkidama", "Kamehameha con Kaio-ken x20"]],
  ["goku", ["Kamehameha", "Taiyoken", "Kaio-ken", "Zanzoken", "Kamehameha Instantáneo", "Genkidama", "Super Kamehameha", "Puño del Dragón", "Kamehameha x10"]],
  ["vegeta-ultra-ego", ["Hakai", "Cañón Galick", "Ataque Big Bang", "Destello Final", "Energía de la Destrucción", "Explosión Final"]],
  ["vegeta-blue", ["Cañón Galick", "Ataque Big Bang", "Destello Prominente", "Destello Final", "Destello de Ráfaga Gamma", "Explosión Final"]],
  ["vegeta", ["Cañón Galick", "Disparo Brillante", "Ataque Big Bang", "Bombardeo Final", "Destello Final", "Explosión Final", "Ataque de Brillo Final"]],
  ["gohan-beast", ["Makankosappo", "Masenko", "Kamehameha", "Kamehameha Padre-Hijo", "Super Kamehameha"]],
  ["gohan", ["Masenko", "Kamehameha", "Makankosappo", "Kamehameha Padre-Hijo", "Super Kamehameha"]],
  ["piccolo-orange", ["Makankosappo", "Granada Infernal", "Onda Demoníaca Explosiva", "Masenko", "Puño Gigante", "Brazo Elástico"]],
  ["piccolo", ["Makankosappo", "Masenko", "Onda Demoníaca Explosiva", "Granada Infernal", "Brazo Elástico", "Onda de Choque"]],
  ["trunks-rage", ["Espada de la Esperanza", "Cañón Galick", "Ataque Ardiente", "Cúpula de Calor", "Genkidama"]],
  ["trunks", ["Ataque Ardiente", "Cañón Destructor", "Cañón Galick", "Ataque de la Espada Brillante", "Cúpula de Calor", "Espada de la Esperanza"]],
  ["pan", ["Kamehameha", "Masenko", "Estallido de la Doncella"]],
  ["bardock", ["Jabalina Rebelde", "Cañón Espiritual Final", "Bola de Energía"]],
  ["krilin", ["Kienzan", "Taiyoken", "Kamehameha", "Kakusandan", "Kienzan en Cadena"]],
  ["tenshinhan", ["Dodonpa", "Taiyoken", "Kikoho", "Técnica de los Cuatro Cuerpos", "Golpe de Voleibol", "Shin Kikoho"]],
  ["c17", ["Barrera de Energía", "Esfera de Energía", "Golpe Eléctrico Supremo", "Ráfaga de Energía"]],
  ["c18", ["Kienzan", "Danza Acelerada", "Barrera de Energía", "Esfera de Energía"]],
  ["cabba", ["Artillería Galick", "Corte de Impulso", "Cañón Big Bang", "Volea al Máximo"]],
  ["caulifla", ["Cañón Devastador", "Estallido de Energía", "Onda de Ki"]],
  ["kale-legendary", ["Impacto Gigantesco", "Meteoro Explosivo", "Rugido Gigantesco", "Martillo Gigante"]],
  ["kale-controlled", ["Impacto Gigantesco", "Martillo Gigante", "Meteoro Explosivo"]],
  ["kale", ["Martillo Gigante", "Impacto Gigantesco", "Meteoro Explosivo"]],
  ["kefla", ["Estallido Gigantesco", "Cañón Devastador", "Impacto Gigantesco", "Rompedor Gigantesco"]],
  ["gogeta-blue", ["Explosión de Polvo de Estrellas", "Kamehameha", "Ataque Big Bang", "Big Bang Kamehameha", "Kamehameha de Fuerza Total"]],
  ["gogeta", ["Castigador de Almas", "Kamehameha", "Cañón Galick", "Ataque Big Bang", "Big Bang Kamehameha"]],
  ["vegetto", ["Espada Espiritual", "Kamehameha", "Cañón Galick", "Ataque Big Bang", "Kamehameha Final"]],
  ["freezer-golden", ["Rayo Mortal", "Andanada de Rayo Mortal", "Disco Cortante", "Telequinesis", "Bola Mortal", "Supernova"]],
  ["freezer-black", ["Rayo Mortal", "Andanada de Rayo Mortal", "Disco Cortante", "Bola Mortal", "Supernova"]],
  ["freezer", ["Rayo Mortal", "Andanada de Rayo Mortal", "Disco Cortante", "Telequinesis", "Bola Mortal", "Supernova"]],
  ["cooler", ["Rayo Mortal", "Rayo de Ojos Oscuros", "Combinación Fatal", "Bola Mortal", "Supernova"]],
  ["cell", ["Kamehameha", "Makankosappo", "Masenko", "Taiyoken", "Kienzan", "Kikoho", "Absorción", "Kamehameha Solar"]],
  ["buu-flaco", ["Rayo de Transfiguración", "Cañón de la Inocencia", "Explosión de Ira", "Goma Viviente"]],
  ["buu", ["Rayo de Transfiguración", "Cañón de la Inocencia", "Explosión de Ira", "Goma Viviente"]],
  ["super-buu", ["Rayo de Transfiguración", "Grito Dimensional", "Absorción", "Kamehameha", "Explosión de Ira", "Goma Viviente"]],
  ["kid-buu", ["Bola de Destrucción Planetaria", "Rayo de Transfiguración", "Kamehameha Instantáneo", "Explosión de Ira", "Goma Viviente"]],
  ["hit", ["Salto Temporal", "Puño Destello", "Jaula del Tiempo", "Prisión del Tiempo"]],
  ["jiren", ["Impacto de Poder", "Puño Invisible", "Onda de Energía a Máxima Potencia"]],
  ["kael", ["Impacto de Poder", "Puño Invisible", "Legado Terrícola"]],
  ["madre-de-kael", ["Voz del Valle", "Barrera de Ki", "Recuerdo del Valle", "Abrazo del Valle", "Raíz que Aguanta", "Luz de la Casa"]],
  ["padre-de-kael", ["Puño del Valle", "Onda de Choque", "Última Resistencia del Valle", "Guardia del Camino", "Golpe de la Tierra", "Muro del Valle"]],
  ["kael-nino", ["Puño Cerrado", "Onda de Ki", "Defensor del Valle", "Carrera del Valle", "Golpe Valiente", "Grito del Pueblo"]],
  ["soldado-raso-glacier", ["Disparo de Bláster", "Ráfaga de Bláster", "Sector Marcado", "Orden Recibida", "Tiro de Cobertura", "Retirada Táctica"]],
  ["vexal", ["Rayo Violeta", "Telequinesis", "Orden de Vexal", "Hoja de Ki Violeta", "Mirada del Oficial", "Círculo Violeta"]],
  ["bront", ["Puño de Bront", "Onda de Choque", "Embate de Bront", "Carga del Oficial", "Golpe Sísmico", "Presión de Bront"]],
  ["toppo-base", ["Destello de la Justicia", "Tornado de la Justicia"]],
  ["toppo", ["Hakai", "Energía de la Destrucción", "Destello de la Justicia", "Esfera de la Destrucción", "Barrera de la Destrucción"]],
  ["granolah", ["Rayo de Dedo", "Disparo Certero", "Teletransporte"]],
  ["gas", ["Armas de Ki", "Espada de Ki", "Martillo de Ki", "Lanza de Ki", "Escudo de Ki"]],
  ["moro-merus", ["Ultra Instinto", "Absorción de Energía", "Materialización Mágica", "Telequinesis"]],
  ["moro", ["Absorción de Energía", "Materialización Mágica", "Telequinesis", "Barrera de Energía"]],
  ["merus", ["Disparo de la Patrulla Galáctica", "Ultra Instinto", "Teletransporte"]],
  ["zeno", ["Borrado", "Borrado de un Universo"]],
  ["whis", ["Ultra Instinto", "Retroceso Temporal", "Barrera Angelical"]],
  ["vados", ["Ultra Instinto", "Retroceso Temporal", "Barrera Angelical"]],
  ["bills", ["Hakai", "Esfera de la Destrucción", "Energía de la Destrucción", "Ira del Dios de la Destrucción", "Barrera de la Destrucción"]],
  ["goten-gt", ["Kamehameha", "Onda de Ki"]],
  ["gohan-gt", ["Masenko", "Kamehameha"]],
  ["trunks-gt", ["Ataque Ardiente", "Cañón Destructor", "Cañón Galick"]],
  ["uub", ["Kamehameha", "Onda de Ki"]],
  ["majuub", ["Rayo de Chocolate", "Kamehameha", "Goma Viviente"]],
  ["baby-ozaru", ["Rayo Bucal", "Cañón Galick", "Bola Mortal de la Venganza"]],
  ["baby-vegeta", ["Cañón Galick", "Ataque Big Bang", "Bola Mortal de la Venganza", "Destello Final"]],
  ["super-baby", ["Bola Mortal de la Venganza", "Cañón Galick", "Ataque Big Bang", "Destello Final"]],
  ["baby", ["Posesión Tsufur", "Bola Mortal de la Venganza", "Cañón Galick"]],
  ["super-c17", ["Absorción de Energía", "Bola de Energía", "Bombardero Relámpago", "Tormenta Infernal"]],
  ["haze-shenron", ["Niebla Venenosa", "Niebla Tóxica"]],
  ["rage-shenron", ["Bola Eléctrica", "Descarga Eléctrica"]],
  ["oceanus-shenron", ["Tornado", "Remolino", "Huracán"]],
  ["nuova-shenron", ["Esfera de Fuego", "Tormenta Ardiente", "Llama Ardiente"]],
  ["eis-shenron", ["Rayo Congelante", "Congelación", "Garra de Hielo"]],
  ["syn-shenron", ["Bola de Energía Negativa", "Garra del Dragón Maligno"]],
  ["omega-shenron", ["Bola de Energía Negativa", "Bola de Karma Negativo", "Garra del Dragón Maligno"]],
  ["glorio", ["Rayo Eléctrico", "Magia Eléctrica"]],
  ["panzy", ["Ayuda de Panzy", "Onda de Ki"]],
  ["gomah-tercer-ojo", ["Puño del Tercer Ojo", "Magia del Rey Demonio", "Rayo del Tercer Ojo"]],
  ["gomah", ["Magia del Rey Demonio", "Hechizo del Reino Demoníaco"]],
  ["tamagami-1", ["Espada del Tamagami", "Corte del Guardián"]],
  ["tamagami-3", ["Martillo del Tamagami", "Golpe del Guardián"]],
  ["tamagami-2", ["Tridente del Tamagami", "Estocada del Guardián"]],
  ["majin-kuu", ["Onda de Ki", "Explosión de Ki"]],
  ["majin-duu", ["Puño de Duu", "Onda de Ki", "Explosión de Ki"]],
  ["arinsu", ["Magia de Arinsu", "Hechizo del Reino Demoníaco"]],
  ["degesu", ["Magia de Degesu", "Hechizo del Reino Demoníaco"]],
  ["shin-adulto", ["Parálisis", "Onda de Choque", "Teletransporte", "Curación"]],
  ["broly-z", ["Cañón Borrador", "Racimo Gigantesco", "Meteoro Explosivo", "Bláster Omega"]],
  ["broly-super", ["Rugido Gigantesco", "Cañón Gigantesco", "Impacto Gigantesco", "Meteoro Explosivo", "Catástrofe Gigantesca"]],
  ["janemba", ["Garra de Rakshasa", "Corte Dimensional", "Lluvia de Rayos", "Espada Dimensional"]],
  ["zamasu", ["Hoja Divina", "Juicio Divino", "Telequinesis", "Curación"]],
  ["goku-black", ["Hoz de la Desesperación", "Kamehameha Oscuro", "Teletransporte"]],
  ["hero-ssj4", ["Kamehameha x10", "Puño del Dragón", "Cañón Salvaje", "Destello Final"]],
  ["hero-god", ["Esfera de los Dioses", "Kamehameha", "Cañón Salvaje", "Taiyoken"]],
  ["hero-blue", ["Kamehameha Blue", "Cañón Salvaje", "Destello Final", "Kamehameha Final"]],
  ["hero-ui", ["Ultra Instinto", "Ultra Kamehameha", "Cañón Salvaje", "Kamehameha Instantáneo"]],
  ["hero-ultra-ego", ["Hakai", "Destello Final", "Cañón Salvaje", "Explosión Final"]],
  ["hero-final", ["Ultra Instinto", "Hakai", "Kamehameha Final", "Cañón Salvaje", "Genkidama", "La Última Leyenda"]],
  ["shion-", ["Cañón Salvaje", "Kamehameha", "Taiyoken", "Cañón Galick", "Kamehameha Instantáneo", "Ataque Big Bang", "Destello Final", "Genkidama", "Puño del Dragón", "Kamehameha Final"]],
  ["shara-", ["Cañón Salvaje", "Kamehameha", "Taiyoken", "Cañón Galick", "Kamehameha Instantáneo", "Ataque Big Bang", "Destello Final", "Genkidama", "Puño del Dragón", "Kamehameha Final"]],
  ["hero-", ["Cañón Salvaje", "Kamehameha", "Taiyoken", "Cañón Galick", "Kamehameha Instantáneo", "Ataque Big Bang", "Destello Final", "Genkidama", "Puño del Dragón", "Kamehameha Final"]],
  ["giblet", ["Cañón Salvaje", "Puño Escarlata", "Kamehameha", "Cañón Galick", "Ataque Big Bang", "Destello Final"]],
  ["shallot", ["Cañón Salvaje", "Kamehameha", "Cañón Galick", "Kienzan", "Kikoho", "Ataque Big Bang", "Destello Final", "Genkidama"]],
  ["shallet", ["Cañón Salvaje", "Kamehameha Final", "Big Bang Kamehameha", "Puño de la Fusión", "Blue Dark Absoluto"]],
  ["aka", ["Trenza al Viento", "Kaio-ken", "Kamehameha", "Taiyoken", "Genkidama"]],
  ["kaito", ["Kaio-ken", "Kamehameha", "Taiyoken", "Genkidama"]],
  ["kaito-fusion", ["Barrera de Ki", "Kaio-ken", "Kamehameha", "Taiyoken", "Genkidama"]],
  ["kaio-del-norte", ["Kaio-ken", "Genkidama", "Taiyoken", "Kamehameha"]],
  ["nailo", ["Makankosappo", "Granada Infernal", "Masenko", "Brazo Elástico", "Curación"]],
  ["glacier", ["Rayo Mortal", "Disco Cortante", "Andanada de Rayo Mortal", "Bola Mortal", "Supernova"]],
  ["lapis-rudo", ["Barrera de Energía", "Kienzan", "Danza Acelerada", "Golpe Eléctrico Supremo", "Onda de Hermanos"]],
  ["lapis", ["Barrera de Energía", "Kienzan", "Danza Acelerada", "Esfera de Energía"]],
  ["rudo", ["Golpe Eléctrico Supremo", "Barrera de Energía", "Esfera de Energía", "Kienzan"]],
  ["biru", ["Hakai", "Energía de la Destrucción", "Esfera de la Destrucción", "Barrera de la Destrucción"]],
  ["cellion", ["Kamehameha", "Makankosappo", "Masenko", "Taiyoken", "Kienzan", "Absorción", "Kamehameha Solar"]],
  ["general-luno", ["Orden Galáctica", "Disparo de la Patrulla Galáctica", "Barrera de Ki", "Juicio de la Patrulla"]],
  ["escaro", ["Curación", "Barrera de Ki", "Makankosappo", "Bendición del Guardián"]],
  ["kameshi", ["Corriente Serena", "Caparazón de Ki", "Kamehameha", "Taiyoken", "Kamehameha Máximo"]],
  ["yuna", ["Patada Giratoria de Yuna", "Zanzoken", "Kiai", "Combo de la Campeona"]],
  ["yuto", ["Patada Giratoria de Yuto", "Zanzoken", "Kiai", "Combo del Campeón"]],
  ["nino-saito", ["Puño del Híbrido", "Masenko", "Kamehameha", "Masenko Dorado"]],
  ["joven-saito", ["Masenko", "Kamehameha", "Masenko Dorado", "Kamehameha Padre-Hijo", "Rayo del Linaje"]],
  ["adulto-saito", ["Masenko", "Kamehameha", "Puño del Linaje", "Destello Final", "Kamehameha Máximo", "Puño del Dragón", "Kamehameha x10"]],
  ["capitan-vorgath", ["Espada del Capitán", "Kiai", "Orden del Reino Demoníaco"]],
  ["sylthara", ["Alas de Ilusión", "Zanzoken", "Danza de Sylthara"]],
  ["brukk", ["Maza de Brukk", "Onda de Choque", "Embate del Ogro"]],
  ["umbrak", ["Garras de Sombra", "Zanzoken", "Silencio de Umbrak"]],
  ["pyraxis", ["Dos Espadas de Pyraxis", "Zanzoken", "Cruce Demoníaco"]],
  ["gomahra-tercer-ojo", ["Puño del Tercer Ojo", "Garra Infernal", "Magia Demoníaca", "Rayo del Tercer Ojo"]],
  ["zakuro", ["Parálisis", "Telequinesis", "Curación", "Juicio del Reino Demoníaco"]],
  ["naraka", ["Makankosappo Oscuro", "Brazo Elástico", "Granada Infernal"]],
  ["gomahra", ["Magia Demoníaca", "Garra Infernal", "Hechizo del Reino Demoníaco"]],
  ["bujin", ["Goma Viviente", "Rayo de Transfiguración", "Cañón de la Inocencia", "Explosión de Ira"]],
  ["darko", ["Makankosappo Oscuro", "Onda Demoníaca Explosiva", "Granada Infernal", "Masenko"]],
  ["noa", ["Resumen de Colores", "Vida Normal", "Curación", "Barrera de Ki"]],
  ["darko-purificado", ["Makankosappo", "Granada Infernal", "Masenko", "Brazo Elástico"]],
  ["narak-purificado", ["Brazo Elástico", "Makankosappo", "Granada Infernal", "Masenko"]],
  ["darkarak-purificado", ["Makankosappo", "Granada Infernal Máxima", "Guardián del Nuevo Reino", "Brazo Elástico"]],
  ["giran", ["Rayo Tsufuru", "Venganza de un Pueblo", "Onda de Energía", "Barrera de Energía"]],
  ["tsura", ["Corte Tsufuru", "Laboratorio de Guerra", "Ráfaga de Energía", "Zanzoken"]],
  ["tsuon", ["Puño Tsufuru", "Nombre que Recordarán", "Onda de Choque", "Bola de Energía"]],
  ["narak", ["Makankosappo Oscuro", "Granada Infernal", "Brazo Elástico", "Masenko"]],
  ["darkarak", ["Makankosappo Oscuro", "Granada Infernal", "Onda Demoníaca Explosiva", "Masenko"]],
  ["hatchi", ["Control Tecnológico", "Posesión Tsufur", "Bola Mortal de la Venganza"]],
  ["vharos", ["Sello de Vharos", "Telequinesis", "Barrera de Ki", "Juicio del Sello Roto"]],
  ["nyxara", ["Orbes de Nyxara", "Barrera de Energía", "Eclipse Esmeralda", "Telequinesis"]],
  ["orvath", ["Cristal de Orvath", "Telequinesis", "Pacto del Anciano", "Barrera de Ki"]],
  ["zhalia", ["Ráfaga de Zhalia", "Disparo de Bláster", "Zanzoken", "Orden de la Capitana"]],
  ["gorath", ["Embate de Gorath", "Onda de Choque", "Muro de la Legión", "Puño Sísmico"]],
  ["velkor", ["Disparo de Velkor", "Zanzoken", "Caza Violeta", "Ráfaga Violeta"]],
  ["serath", ["Hoja de Serath", "Telequinesis", "Sentencia de la Élite", "Sello Violeta"]],
  ["kaitha", ["Danza de Kaitha", "Zanzoken", "Eclipse de la Élite", "Hoja Azul"]],
  ["dorgath", ["Puño de Dorgath", "Onda de Choque", "Juicio de la Élite", "Muro Naranja"]],
  ["naraka-potencial", ["Makankosappo", "Brazo Elástico", "Granada Infernal Máxima", "Onda de Choque"]],
  ["nailaro", ["Makankosappo", "Curación", "Granada Infernal", "Bendición del Guardián Fusionado"]],
  ["morgana-divina", ["Sello Divino de Morgana", "Telequinesis", "Absorción de Energía", "Venganza entre Universos"]],
  ["morgana", ["Hechizo de Morgana", "Magia Devuelta", "Telequinesis", "Absorción de Energía"]],
  ["capitan-escarcha", ["Garra de Hielo", "Rayo Mortal", "Disco de Hielo", "Cero Absoluto"]],
  ["granizo", ["Puño Avalancha", "Meteoro de Granizo", "Carga de Glaciar"]],
  ["ventisca", ["Cuchillas de Ventisca", "Zanzoken", "Tormenta Blanca"]],
  ["bruma", ["Niebla que Escucha", "Kiai", "Silencio Helado"]],
  ["helada", ["Rayo de Escarcha", "Barrera de Ki", "Prisión de Cristal"]],
  ["zuke", ["Cañón Galick", "Destello Final", "Ataque Big Bang", "Bola de Energía", "Rugido Maligno"]],
  ["korn", ["Garra que Mide", "Ataque Big Bang", "Cañón Galick", "Destello Final"]],
  ["nasu", ["Kamehameha", "Masenko", "Destello Final", "Cañón Galick"]],
  ["daikon-ssj-maligno-purificado", ["Destello Final", "Puño del Dragón", "Cañón Galick", "Ataque Big Bang", "Genkidama"]],
  ["daikon-purificado", ["Cañón Galick", "Ataque Big Bang", "Destello Final", "Genkidama", "Kamehameha"]],
  ["daikon", ["Magia Prohibida", "Kamehameha", "Cañón Galick", "Supernova", "Hakai", "Absorción de Energía", "Rayo de Transfiguración", "Orden de Daikon"]],
  ["iwan", ["Hakai", "Energía de la Destrucción", "Esfera de la Destrucción", "Barrera de la Destrucción"]],
  ["helles", ["Hakai", "Energía de la Destrucción", "Esfera de la Destrucción", "Barrera de la Destrucción"]],
  ["mosco", ["Hakai", "Energía de la Destrucción", "Esfera de la Destrucción", "Barrera de la Destrucción"]],
  ["quitela", ["Hakai", "Energía de la Destrucción", "Esfera de la Destrucción", "Barrera de la Destrucción"]],
  ["arak", ["Hakai", "Energía de la Destrucción", "Esfera de la Destrucción", "Barrera de la Destrucción"]],
  ["champa", ["Hakai", "Energía de la Destrucción", "Esfera de la Destrucción", "Barrera de la Destrucción"]],
  ["liquiir", ["Hakai", "Energía de la Destrucción", "Esfera de la Destrucción", "Barrera de la Destrucción"]],
  ["sidra", ["Hakai", "Energía de la Destrucción", "Esfera de la Destrucción", "Barrera de la Destrucción"]],
  ["rumsshi", ["Hakai", "Energía de la Destrucción", "Esfera de la Destrucción", "Barrera de la Destrucción"]],
  ["belmod", ["Hakai", "Energía de la Destrucción", "Esfera de la Destrucción", "Barrera de la Destrucción", "Cartas de Ki"]],
  ["geene", ["Hakai", "Energía de la Destrucción", "Esfera de la Destrucción", "Barrera de la Destrucción"]],
];
export function signatureFamily(card: CardDef): string[] {
  const match = [...FAMILIES].sort((a, b) => b[0].length - a[0].length)
    .find(([prefix]) => card.id.startsWith(prefix));
  return match ? match[1] : [card.signature];
}
const SIGNATURE_LEVELS = [5, 15, 25, 40, 50, 65, 80, 100, 130, 160, 200];

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return Math.abs(h);
}

// Nombres únicos por carta: cuando una familia de ataques propios se agota,
// el siguiente nivel sube el calificativo (perfeccionado → definitivo →
// supremo…) en vez de repetir el mismo nombre o apilar «perfeccionado
// perfeccionado». Solo cambia el nombre: id, nivel, tipo, potencia, coste,
// precisión y efecto quedan como estaban.
const MOVE_QUALIFIERS: [string, string, string, string][] = [
  ["perfeccionado", "perfeccionada", "perfeccionados", "perfeccionadas"],
  ["definitivo", "definitiva", "definitivos", "definitivas"],
  ["supremo", "suprema", "supremos", "supremas"],
  ["legendario", "legendaria", "legendarios", "legendarias"],
  ["absoluto", "absoluta", "absolutos", "absolutas"],
  ["trascendido", "trascendida", "trascendidos", "trascendidas"],
  ["divino", "divina", "divinos", "divinas"],
  ["eterno", "eterna", "eternos", "eternas"],
  ["infinito", "infinita", "infinitos", "infinitas"],
  ["cósmico", "cósmica", "cósmicos", "cósmicas"],
  ["universal", "universal", "universales", "universales"],
  ["omnipotente", "omnipotente", "omnipotentes", "omnipotentes"],
];
// Solo estos calificativos se sustituyen al progresar; los que forman parte
// del nombre canónico (Hoja Divina, Borrado Universal, Blue Dark Absoluto,
// Destello Final) se conservan y el calificativo se añade detrás.
const QUALIFIER_PATTERN =
  "perfeccionad[oa]s?|perfect[oa]s?|definitiv[oa]s?|suprem[oa]s?|legendari[oa]s?"
  + "|trascendid[oa]s?";

function qualifierStage(word: string): number {
  const w = word.toLowerCase();
  if (w.startsWith("perfeccionad") || w.startsWith("perfect")) return 0;
  if (w.startsWith("definitiv") || w.startsWith("final")) return 1;
  if (w.startsWith("suprem")) return 2;
  if (w.startsWith("legendari")) return 3;
  if (w.startsWith("absolut")) return 4;
  if (w.startsWith("trascendid")) return 5;
  if (w.startsWith("divin")) return 6;
  if (w.startsWith("etern")) return 7;
  if (w.startsWith("infinit")) return 8;
  if (w.startsWith("cósmic")) return 9;
  if (w.startsWith("universal")) return 10;
  return 11;
}

/** Índice género/número para el calificativo: 0 masc. sing., 1 fem. sing.,
 *  2 masc. plural, 3 fem. plural. */
function qualifierIndex(core: string, qualifier?: string): number {
  const q = qualifier?.toLowerCase();
  if (q?.endsWith("as")) return 3;
  if (q?.endsWith("os")) return 2;
  if (q?.endsWith("a")) return 1;
  if (q?.endsWith("o")) return 0;
  const first = core.toLowerCase().split(/\s+/)[0] ?? "";
  if (["kamehameha", "planeta", "caos", "plan", "omega", "final", "ultra"].includes(first)) return 0;
  if (first.endsWith("as")) return 3;
  if (first.endsWith("os")) return 2;
  if (/(ción|sión|dad|tud)$/.test(first)) return 1;
  if (["luz", "orden", "goma", "venganza", "explosión", "destrucción", "supernova",
    "ráfaga", "onda", "barrera", "magia", "furia", "energía", "garra", "ayuda",
    "llama", "niebla", "voz", "raíz", "luz", "carrera", "retirada", "mirada", "carga", "presión", "congelación", "electricidad", "esfera", "bola", "alma",
    "artillería", "cúpula", "guadaña", "hoz", "jaula", "danza", "andanada",
    "jabalina", "catástrofe", "telequinesis", "granada", "prisión", "volea",
    "aura", "mirada", "genkidama"].includes(first)) return 1;
  if (first.endsWith("a")) return 1;
  return 0;
}

/** Nombre siguiente de la progresión a partir de `base`, sin repetir ninguno
 *  de `used`: sustituye el calificativo que ya traiga por el siguiente
 *  (nunca «perfeccionado perfeccionado») o lo añade si no trae. */
function progressedMoveName(base: string, steps: number, used: Set<string>): string {
  const middle = base.match(new RegExp(`^(.*) (${QUALIFIER_PATTERN}) ((?:de|del) .+)$`, "i"));
  const trailing = middle ? null : base.match(new RegExp(`^(.*) (${QUALIFIER_PATTERN})$`, "i"));
  // Sin calificativo previo, el complemento va tras el calificativo nuevo:
  // «Patada Giratoria definitiva de Yuna», nunca «...de Yuna definitiva».
  const possessive = !middle && !trailing ? base.match(/^(.+?) ((?:de|del) .+)$/i) : null;
  const core = middle?.[1] ?? trailing?.[1] ?? possessive?.[1] ?? base;
  const suffix = middle ? ` ${middle[3]}` : possessive ? ` ${possessive[2]}` : "";
  const existing = middle?.[2] ?? trailing?.[2];
  const startStage = (existing ? qualifierStage(existing) + 1 : 0) + steps;
  const gender = qualifierIndex(core, existing);
  for (let stage = startStage; ; stage++) {
    const qualifier = MOVE_QUALIFIERS[Math.min(stage, MOVE_QUALIFIERS.length - 1)]![gender]!;
    const candidate = `${core} ${qualifier}${suffix}`;
    if (!used.has(candidate)) return candidate;
    if (stage >= MOVE_QUALIFIERS.length - 1) return `${candidate} ${stage}`;
  }
}

export function learnset(card: CardDef): MoveDef[] {
  const h = hash(card.id);
  const family = signatureFamily(card);
  const usedNames = new Set<string>();
  let damageIdx = 0;
  return LEARN_LEVELS.map((lvl, i) => {
    const tier = i; // 0..30
    const sigIdx = SIGNATURE_LEVELS.indexOf(lvl);
    const isSignature = sigIdx >= 0;
    const supportEvery = card.archetype === "apoyo" ? 3 : 5;
    if (!isSignature && i > 0 && i % supportEvery === supportEvery - 1) {
      const [baseName, effect] = SUPPORT[(h + i) % SUPPORT.length] ?? SUPPORT[0]!;
      const name = usedNames.has(baseName)
        ? progressedMoveName(baseName, 0, usedNames) : baseName;
      usedNames.add(name);
      return {
        id: `${card.id}-m${lvl}`, name, kind: "apoyo" as const, power: effect === "curar" ? 22 + tier : 0,
        kiCost: 8 + tier, accuracy: 100, learnLevel: lvl, effect,
      };
    }
    const kiKind = card.archetype === "ki" || (card.archetype !== "fisico" && (h + i) % 2 === 0);
    // Todo hueco de daño sale de las técnicas propias del personaje, en
    // orden; al agotarse la lista se repite con calificativo creciente
    // (perfeccionado -> definitivo -> supremo...). Sin pool genérico: un
    // personaje real nunca aprende un ataque inventado. El id sigue siendo
    // carta-m<nivel>, así que las partidas guardadas no se rompen.
    const baseName = family[damageIdx % family.length] ?? card.signature;
    const cycle = Math.floor(damageIdx / family.length);
    damageIdx += 1;
    let name: string;
    if (cycle === 0 && !usedNames.has(baseName)) {
      name = baseName;
    } else {
      name = progressedMoveName(baseName, Math.max(0, cycle - 1), usedNames);
    }
    usedNames.add(name);
    const power = Math.round((34 + tier * 7.5) * (isSignature ? 1.45 : 1));
    return {
      id: `${card.id}-m${lvl}`, name, kind: kiKind ? "ki" as const : "fisico" as const,
      power, kiCost: Math.round(6 + tier * 2.6 + (isSignature ? 14 : 0)),
      accuracy: isSignature ? 92 : 96, learnLevel: lvl,
    };
  });
}
export function learnedMoves(card: CardDef, level: number): MoveDef[] {
  return learnset(card).filter((m) => m.learnLevel <= level);
}
export function defaultEquipped(card: CardDef, level: number): string[] {
  const learned = learnedMoves(card, level);
  const dmg = learned.filter((m) => m.kind !== "apoyo").slice(-3);
  const sup = learned.filter((m) => m.kind === "apoyo").slice(-1);
  const picked = [...dmg, ...sup].map((m) => m.id);
  for (const m of [...learned].reverse()) {
    if (picked.length >= 4) break;
    if (!picked.includes(m.id)) picked.push(m.id);
  }
  return picked.slice(0, 4);
}
export function ultimateMove(card: CardDef): MoveDef {
  // Si el ultimate se llama igual que un ataque aprendido de la misma carta,
  // se distingue como su versión máxima para que ningún nombre se repita.
  const usedNames = new Set(learnset(card).map((m) => m.name));
  let name = card.ultimate;
  if (usedNames.has(name)) {
    const maximo = ["máximo", "máxima", "máximos", "máximas"][qualifierIndex(name)]!;
    const possessive = name.match(/^(.+?) ((?:de|del) .+)$/i);
    name = possessive ? `${possessive[1]} ${maximo} ${possessive[2]}` : `${name} ${maximo}`;
    if (usedNames.has(name)) name = progressedMoveName(name, 0, usedNames);
  }
  return {
    id: `${card.id}-ultimate`, name, kind: card.archetype === "fisico" ? "fisico" : "ki",
    power: 440, kiCost: 0, accuracy: 100, learnLevel: 1,
  };
}

// ---- Banners gacha
export interface Banner {
  id: string; name: string; desc: string; cost1: number; cost10: number;
  pool: (c: CardDef) => boolean; rates: [Rarity, number][];
  /** Capítulos de historia que hay que completar para desbloquearlo. */
  lockedUntilStory?: number;
  /** Saga que hay que completar para desbloquearlo (1 = caps. 1-60,
   *  2 = caps. 61-120 cuando exista). */
  lockedUntilSaga?: 1 | 2 | 3 | 4 | 5;
}
export function isBannerLocked(banner: Banner, storyChapter: number): boolean {
  return !!banner.lockedUntilStory && storyChapter < banner.lockedUntilStory;
}
export function bannerLockProgress(banner: Banner, storyChapter: number): [number, number] {
  if (banner.lockedUntilSaga === 6) return [Math.max(0, Math.min(60, storyChapter - 248)), 60];
  if (banner.lockedUntilSaga === 5) return [Math.max(0, Math.min(38, storyChapter - 210)), 38];
  if (banner.lockedUntilSaga === 4) return [Math.max(0, Math.min(60, storyChapter - 150)), 60];
  if (banner.lockedUntilSaga === 3) return [Math.max(0, Math.min(30, storyChapter - 120)), 30];
  if (banner.lockedUntilSaga === 2) return [Math.max(0, Math.min(60, storyChapter - 60)), 60];
  return [Math.min(storyChapter, banner.lockedUntilStory ?? 60), banner.lockedUntilStory ?? 60];
}
export function bannerDescription(banner: Banner, storyChapter: number): string {
  if (banner.id !== "personajes-historia") return banner.desc;
  const count = storyChapter >= 308 ? 137 : storyChapter >= 248 ? 132 : storyChapter >= 210 ? 125 : storyChapter >= 150 ? 113 : 106;
  const saga3 = storyChapter >= 308
    ? "incluidas las 7 de la Saga 3, las 12 de la Saga 4, las 7 de Black Glacier y los 5 Dioses Desertados"
    : storyChapter >= 248
    ? "incluidas las 7 de la Saga 3, las 12 de la Saga 4 y las 7 de Black Glacier"
    : storyChapter >= 210
    ? "incluidas las 7 de la Saga 3 y las 12 de la Saga 4"
    : storyChapter >= 150
      ? "incluidas las 7 de la Saga 3; las 12 de la Saga 4 se unen al completar la Saga 4"
      : "las 7 de la Saga 3 se unen al completar la Saga 3";
  return "Solo personajes creados de la historia: Aka, Kai, Kaito, Kaio del Norte, Nailo, Glacier, "
    + "los Exploradores de Hielo, Morgana, Daikon, Shallot, Giblet, Shallet, la contraparte opuesta "
    + `de tu protagonista, los de la Saga 2 y todos los demás (${count} cartas en tu ruta; ${saga3}). `
    + "Se desbloquea al completar la Saga 1 entera.";
}
export function bannerLockMessage(banner: Banner, storyChapter: number): string {
  const [done, total] = bannerLockProgress(banner, storyChapter);
  const saga = banner.lockedUntilSaga ?? 1;
  return `El banner ${banner.name} está bloqueado: completa la Saga ${saga} entera `
    + `para desbloquearlo. Llevas ${done}/${total} capítulos de la Saga ${saga}.`;
}
// El pool real no tiene cartas N ni R (la rareza mínima es SR), así que el
// banner solo anuncia rarezas que existen, con su probabilidad real por
// tirada: SR 80% (antes N 26 + R 30 + SR 24 caían todos en SR), SSR 12,5%,
// UR 5%, LR 2% y Divina 0,5%. La garantía de la multi x10 y el pity SSR+
// se explican en la pantalla de invocaciones.
const BASE_RATES: [Rarity, number][] = [["SR", 80], ["SSR", 12.5], ["UR", 5], ["LR", 2], ["DIVINA", 0.5]];
// Summons: personajes de Dragon Ball y Shallot, Giblet y Shallet. Las
// formas del protagonista no salen en summons (obtain story/starter): se
// consiguen con la historia. Los personajes creados salen en los banners
// generales y, además, en su banner propio «Personajes Historia» (las 48
// cartas creadas de la historia anterior + las 11 de Shallot, Giblet y
// Shallet, Daikon purificado, los 5 Exploradores de Hielo, Kaito
// (fusión de Kai y Kaio), Kaio del Norte, las 23 de la Saga 2 y solo la
// contraparte opuesta del protagonista = 113 cartas por ruta, protagonista
// y contraparte elegida fuera), bloqueado hasta completar la Saga 1 entera
// (capítulo 60). Además, banner «Saga 2» solo con sus 23 cartas, bloqueado
// hasta completar la Saga 2 entera (capítulo 120).
export const BANNERS: Banner[] = [
  {
    id: "leyendas", name: "Leyendas", desc: "Héroes y villanos de Dragon Ball, la contraparte opuesta de tu protagonista, Shallot, Giblet y Shallet.",
    cost1: 10, cost10: 100, pool: (c) => c.obtain === "gacha", rates: BASE_RATES,
  },
  {
    id: "divino", name: "Banner Divino", desc: "Probabilidades altas de UR, LR y rareza Divina.",
    cost1: 10, cost10: 100, pool: (c) => c.obtain === "gacha",
    rates: [["SR", 30], ["SSR", 34], ["UR", 22], ["LR", 11], ["DIVINA", 3]],
  },
  {
    id: "personajes-historia", name: "Personajes Historia",
    desc: "Solo personajes creados de la historia: Aka, Kai, Kaito, Kaio del Norte, Nailo, Glacier, los Exploradores de Hielo, Morgana, Daikon, Shallot, Giblet, Shallet, la contraparte opuesta de tu protagonista, los de la Saga 2 y todos los demás (106 cartas en tu ruta; las 7 de la Saga 3 se unen al completar la Saga 3). Se desbloquea al completar la Saga 1 entera.",
    cost1: 10, cost10: 100,
    pool: (c) => c.origin === "original" && c.obtain === "gacha",
    rates: BASE_RATES, lockedUntilStory: 60, lockedUntilSaga: 1,
  },
  {
    id: "saga-2", name: "Saga 2",
    desc: "Solo personajes de la Saga 2: General Luno, Escaro, Kameshi, Yuna, Yuto, Saito en todas sus etapas, el ejército demoníaco de Gomahra, Gomahra Tercer Ojo, Zakuro y Naraka (23 cartas). Se desbloquea al completar la Saga 2 entera.",
    cost1: 10, cost10: 100,
    pool: (c) => SAGA2_CARD_IDS.has(c.id),
    rates: BASE_RATES, lockedUntilStory: 120, lockedUntilSaga: 2,
  },
  {
    id: "saga-3", name: "Saga 3",
    desc: "Solo personajes de la Saga 3: Kael DIVINA INT, Joven Kael, Lira, Doran, el Soldado Raso de Glacier y los oficiales Vexal y Bront (7 cartas). Se desbloquea al completar la Saga 3 entera.",
    cost1: 10, cost10: 100,
    pool: (c) => SAGA3_CARD_IDS.has(c.id),
    // Tasas propias: el banner solo tiene SR, SSR y DIVINA, así que anuncia
    // solo rarezas que existen en su pool.
    rates: [["SR", 70], ["SSR", 25], ["DIVINA", 5]], lockedUntilStory: 150, lockedUntilSaga: 3,
  },
  {
    id: "saga-4", name: "Saga 4",
    desc: "Solo personajes de la Saga 4: los hechiceros Vharos, Nyxara y Orvath, los soldados Zhalia, Gorath y Velkor, la élite Serath, Kaitha y Dorgath, Naraka Potencial Desatado, Nailaro y Morgana Transformada Divina (12 cartas). Se desbloquea al completar la Saga 4 entera.",
    cost1: 10, cost10: 100,
    pool: (c) => SAGA4_CARD_IDS.has(c.id),
    // Tasas propias: el banner solo tiene UR, LR y DIVINA.
    rates: [["UR", 70], ["LR", 25], ["DIVINA", 5]], lockedUntilStory: 210, lockedUntilSaga: 4,
  },
  {
    id: "saga-5", name: "Black Glacier",
    desc: "Solo personajes de Black Glacier: Noa, Darko, Narak y Darkarak purificados y los guerreros tsufurus Giran, Tsura y Tsuon (7 cartas). Se desbloquea al completar la historia de Black Glacier entera.",
    cost1: 10, cost10: 100,
    pool: (c) => SAGA5_CARD_IDS.has(c.id),
    rates: [["SR", 40], ["UR", 45], ["LR", 15]], lockedUntilStory: 248, lockedUntilSaga: 5,
  },
  {
    id: "saga-6", name: "Dioses Desertados",
    desc: "Solo los Dioses Destructores Desertados: Boro, Zaru, Kroko, Vael y Raion (5 cartas DIVINA). Se desbloquea al completar la historia de los Dioses Desertados entera.",
    cost1: 10, cost10: 100,
    pool: (c) => SAGA6_CARD_IDS.has(c.id),
    rates: [["DIVINA", 100]], lockedUntilStory: 308, lockedUntilSaga: 6,
  },
];

/** Pool real de un banner en tu ruta: fuera la contraparte que ya eres. */
export function bannerPoolForGender(
  banner: Banner, gender: HeroGender, storyChapter = 0,
): CardDef[] {
  return CARDS.filter((c) => banner.pool(c) && isCardVisibleForGender(c.id, gender)
    // Las 7 de la Saga 3 no se filtran a Leyendas/Divino/Personajes
    // Historia antes de completar el capítulo 150; en su banner propio
    // salen como destacadas aunque siga bloqueado.
    && (banner.id === "saga-3" || storyChapter >= 150 || !SAGA3_CARD_IDS.has(c.id))
    && (banner.id === "saga-4" || storyChapter >= 210 || !SAGA4_CARD_IDS.has(c.id))
    && (banner.id === "saga-5" || storyChapter >= 248 || !SAGA5_CARD_IDS.has(c.id))
    && (banner.id === "saga-6" || storyChapter >= 308 || !SAGA6_CARD_IDS.has(c.id)));
}

export function leagueFor(points: number, gender?: "chico" | "chica"): string {
  if (points >= 2600) return "Leyenda";
  if (points >= 2200) return "Diamante";
  if (points >= 1850) return "Platino";
  if (points >= 1550) return "Oro";
  if (points >= 1300) return "Plata";
  if (points >= 1100) return "Bronce";
  return gender === "chica" ? "Novata" : "Novato";
}
export function seasonKey(d = new Date()): string {
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
}
