// Catálogo de cartas, ataques y reglas base. Datos puros: lo usan cliente y servidor.
// Cartas del juego: las 13 formas del protagonista (chico/chica), las 132
// reales de Dragon Ball, las 11 de Shallot, Giblet y su fusión Shallet y
// las 48 cartas creadas de la historia anterior, restauradas tal cual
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
  transformTo?: string; obtain: "gacha" | "story" | "starter";
  origin: "original" | "real";
}

type Tuple = [string, string, string, Rarity, CardType, string, number, Archetype, string, string, (string | undefined)?, ("gacha" | "story" | "starter" | undefined)?];

const ORIG: Tuple[] = [
  ["hero-base", "{hero}", "Base", "SR", "STR", "orig/protagonista-base", 100, "equilibrado", "Puño del linaje", "Onda de dos linajes", "hero-ssj", "starter"],
  ["hero-ssj", "{hero}", "Super Saiyan", "SSR", "STR", "orig/protagonista-ssj", 128, "equilibrado", "Ráfaga dorada", "Kamehameha heredado", "hero-ssj2", "story"],
  ["hero-ssj2", "{hero}", "Super Saiyan 2", "UR", "AGL", "orig/protagonista-ssj2", 152, "veloz", "Trueno contenido", "Descarga del despertar", "hero-ssj3", "story"],
  ["hero-ssj3", "{hero}", "Super Saiyan 3", "UR", "PHY", "orig/protagonista-ssj3", 168, "fisico", "Golpe que consume", "Onda sin freno", "hero-ssj4", "story"],
  ["hero-ssj4", "{hero}", "Super Saiyan 4", "UR", "STR", "orig/protagonista-ssj4", 182, "fisico", "Instinto salvaje", "Kamehameha x10 heredado", undefined, "story"],
  ["hero-ssj4-lb", "{hero}", "SSJ4 Limit Breaker", "LR", "PHY", "orig/protagonista-ssj4-limit-breaker", 192, "fisico", "Romper el límite", "Puño del dragón heredado", "hero-god", "story"],
  ["hero-god", "{hero}", "Super Saiyan Dios", "LR", "TEQ", "orig/protagonista-god", 198, "ki", "Toque divino", "Esfera de los dioses", "hero-blue", "story"],
  ["hero-blue", "{hero}", "Super Saiyan Blue", "LR", "INT", "orig/protagonista-blue", 212, "ki", "Azul sereno", "Kamehameha Blue", "hero-blue-evo", "story"],
  ["hero-blue-evo", "{hero}", "Blue Evolution", "LR", "PHY", "orig/protagonista-blue-evolution", 222, "fisico", "Orgullo azul", "Final heredado", undefined, "story"],
  ["hero-ui-sign", "{hero}", "Ultra Instinto Señal", "LR", "AGL", "orig/protagonista-ultra-instinto-senal", 218, "veloz", "Esquiva sin pensar", "Contraataque instintivo", "hero-ui", "story"],
  ["hero-ui", "{hero}", "Ultra Instinto", "DIVINA", "AGL", "orig/protagonista-ultra-instinto", 238, "veloz", "Cuerpo que decide", "Onda del instinto", undefined, "story"],
  ["hero-ultra-ego", "{hero}", "Ultra Ego", "DIVINA", "STR", "orig/protagonista-ultra-ego", 238, "fisico", "Aguantar y devolver", "Destrucción heredada", undefined, "story"],
  ["hero-final", "{hero}", "Ultra Ego del Instinto", "DIVINA", "INT", "orig/protagonista-ultra-ego-instinto", 262, "equilibrado", "Dos caminos, uno", "La última leyenda", undefined, "story"],
];

// Shallot y Giblet (hijos de Daikon) y su fusión Shallet, con armaduras
// modernas y el Blue Dark inventado por Pkm. Salen en summons (gacha).
const LEGENDS: Tuple[] = [
  ["giblet", "Giblet", "Base", "SSR", "STR", "orig/giblet-base", 132, "fisico", "Puño escarlata", "Explosión escarlata", "giblet-ssj"],
  ["giblet-ssj", "Giblet", "Super Saiyan", "UR", "STR", "orig/giblet-ssj", 160, "fisico", "Ráfaga dorada de Giblet", "Onda definitiva de Giblet", "giblet-god"],
  ["giblet-god", "Giblet", "Super Saiyan Dios", "LR", "TEQ", "orig/giblet-god", 200, "ki", "Llama divina de Giblet", "Juicio carmesí"],
  ["shallot", "Shallot", "Base", "SSR", "AGL", "orig/shallot-base", 134, "equilibrado", "Cañón salvaje", "Onda del linaje", "shallot-ssj"],
  ["shallot-ssj", "Shallot", "Super Saiyan", "UR", "AGL", "orig/shallot-ssj", 162, "veloz", "Cañón salvaje dorado", "Explosión dorada de Shallot", "shallot-ssj2"],
  ["shallot-ssj2", "Shallot", "Super Saiyan 2", "UR", "STR", "orig/shallot-ssj2", 180, "fisico", "Trueno de Shallot", "Cañón salvaje definitivo", "shallot-ssj3"],
  ["shallot-ssj3", "Shallot", "Super Saiyan 3", "LR", "PHY", "orig/shallot-ssj3", 205, "fisico", "Furia ancestral", "Onda sin límite de Shallot", "shallot-god"],
  ["shallot-god", "Shallot", "Super Saiyan Dios", "LR", "TEQ", "orig/shallot-god", 210, "ki", "Toque divino de Shallot", "Esfera carmesí divina", "shallot-blue"],
  ["shallot-blue", "Shallot", "Super Saiyan Blue", "LR", "INT", "orig/shallot-blue", 218, "ki", "Kamehameha Blue de Shallot", "Azul absoluto de Shallot"],
  ["shallet", "Shallet", "Fusión", "LR", "STR", "orig/shallet", 232, "fisico", "Puño de la fusión", "Explosión de dos linajes", "shallet-blue-dark"],
  ["shallet-blue-dark", "Shallet", "Blue Dark", "DIVINA", "INT", "orig/shallet-blue-dark", 254, "equilibrado", "Ki Dark divino", "Blue Dark absoluto"],
];

// Cartas creadas de la historia anterior, restauradas exactamente como
// existían (ids, stats, rareza, arte y transformaciones); obtain gacha.
const HISTORIA: Tuple[] = [
  ["aka", "Aka", "Base", "SR", "TEQ", "orig/aka-base", 98, "veloz", "Trenza al viento", "Onda de quien protege", "aka-kaioken", "gacha"],
  ["aka-potencial", "Aka", "Potencial desatado", "SSR", "TEQ", "orig/aka-potencial", 126, "ki", "Ki liberado", "Lluvia de energía", undefined, "gacha"],
  ["aka-kaioken", "Aka", "Kaio-ken", "UR", "STR", "orig/aka-kaioken", 150, "veloz", "Kaio-ken x10", "Golpe carmesí", undefined, "gacha"],
  ["kaito", "Kaito", "Base", "SR", "PHY", "orig/kaito-base", 98, "equilibrado", "Segunda vida", "Kaio-ken aprendido muerto", "kaito-kaioken", "gacha"],
  ["kaito-potencial", "Kaito", "Potencial desatado", "SSR", "PHY", "orig/kaito-potencial", 126, "fisico", "Puño de Kaio", "Onda del Otro Mundo", undefined, "gacha"],
  ["kaito-kaioken", "Kaito", "Kaio-ken", "UR", "STR", "orig/kaito-kaioken", 154, "fisico", "Kaio-ken x20", "En honor a Kaio", undefined, "gacha"],
  ["nailo", "Nailo", "Base", "SR", "INT", "orig/nailo-base", 100, "apoyo", "Curación namekiana", "Makankosappo joven", "nailo-potencial", "gacha"],
  ["nailo-potencial", "Nailo", "Potencial desatado", "SSR", "INT", "orig/nailo-potencial", 130, "ki", "Brazo elástico", "Cañón especial", undefined, "gacha"],
  ["nailo-orange", "Nailo", "Orange", "UR", "PHY", "orig/nailo-orange", 158, "tanque", "Muralla naranja", "Golpe gigante", undefined, "gacha"],
  ["nailo-dios", "Nailo", "Forma divina", "LR", "TEQ", "orig/nailo-dios", 196, "apoyo", "Bendición de Namek", "Luz de su pueblo", undefined, "gacha"],
  ["glacier", "Glacier", "Base", "SSR", "INT", "orig/glacier-base", 132, "ki", "Rayo mortal propio", "Supernova contenida", "glacier-final", "gacha"],
  ["glacier-final", "Glacier", "Forma final", "UR", "INT", "orig/glacier-forma-final", 162, "ki", "Disco cortante", "Planeta que no destruye", undefined, "gacha"],
  ["glacier-negro", "Glacier", "Cooler", "LR", "STR", "orig/glacier-cooler", 196, "fisico", "Sombra de Cooler", "Eclipse personal", "glacier-dorado", "gacha"],
  ["glacier-dorado", "Glacier", "Golden Glacier", "LR", "AGL", "orig/glacier-golden-cooler", 216, "veloz", "Brillo rebelde", "Nova dorada", "glacier-black", "gacha"],
  ["glacier-black", "Glacier", "Black Glacier", "DIVINA", "INT", "orig/glacier-black-cooler", 240, "ki", "Juicio negro", "Fin del linaje tirano", undefined, "gacha"],
  ["lapis", "Lapis", "Base", "SR", "AGL", "orig/lapis-base", 102, "equilibrado", "Barrera gemela", "Onda infinita", "lapis-super", "gacha"],
  ["lapis-super", "Lapis", "Súper", "UR", "TEQ", "orig/lapis-super", 160, "equilibrado", "Calma de androide", "Esfera perfecta", undefined, "gacha"],
  ["rudo", "Rudo", "Base", "SR", "STR", "orig/rudo-base", 102, "fisico", "Puño rebelde", "Ráfaga infinita", "rudo-super", "gacha"],
  ["rudo-super", "Rudo", "Súper", "UR", "PHY", "orig/rudo-super", 160, "fisico", "Sin frenos", "Golpe de hermano", undefined, "gacha"],
  ["lapis-rudo", "Androide Perfecto", "Fusión", "LR", "TEQ", "orig/lapis-rudo-fusion", 206, "equilibrado", "No somos un deseo", "Onda de hermanos", undefined, "gacha"],
  ["biru", "Biru", "Purificado", "UR", "INT", "orig/biru-purificado", 166, "ki", "Hakai elegido", "Destrucción con permiso propio", undefined, "gacha"],
  ["biru-destruccion", "Biru", "Destrucción", "LR", "STR", "orig/biru-destruccion", 210, "fisico", "Poder de Hakaishin", "Hakai total", undefined, "gacha"],
  ["biru-corrupto", "Biru", "Corrupto", "UR", "STR", "orig/biru-corrupto", 170, "fisico", "Hakai sin permiso", "Destrucción ciega", undefined, "gacha"],
  ["cellion", "Cellion", "Base", "SSR", "TEQ", "orig/cellion-base", 130, "equilibrado", "Caza Saiyans", "Absorción aprendida", "cellion-perfecto", "gacha"],
  ["cellion-perfecto", "Cellion", "Perfecto", "UR", "TEQ", "orig/cellion-perfecto", 164, "equilibrado", "Perfección cazadora", "Kamehameha robado", undefined, "gacha"],
  ["gomahra", "Gomahra", "Base", "SSR", "INT", "orig/gomahra-base", 128, "ki", "Magia demoníaca", "Trono sin rey", "gomahra-monstruo", "gacha"],
  ["gomahra-monstruo", "Gomahra", "Transformación", "UR", "PHY", "orig/gomahra-transformacion", 166, "tanque", "Bestia del Reino Demoníaco", "Garra infernal", undefined, "gacha"],
  ["bujin", "Bujin", "Majin oscuro", "SSR", "AGL", "orig/bujin-base", 134, "veloz", "Goma viviente", "Caos que no se sella", undefined, "gacha"],
  ["darko", "Darko", "Namekiano oscuro", "SR", "INT", "orig/darko-base", 108, "ki", "Rabia de Namek", "Cañón oscuro", "darkarak", "gacha"],
  ["narak", "Narak", "Namekiano oscuro", "SR", "PHY", "orig/narak-base", 108, "tanque", "Escudo de su pueblo", "Golpe de renuncia", "darkarak", "gacha"],
  ["darkarak", "Darkarak", "Fusión", "UR", "INT", "orig/darkarak-fusion", 168, "ki", "Dos nombres, uno", "Makankosappo oscuro", undefined, "gacha"],
  ["hatchi", "Hatchi", "Tsufur mutante", "SSR", "TEQ", "orig/hatchi-base", 126, "apoyo", "Control tecnológico", "Venganza tsufur", undefined, "gacha"],
  ["morgana", "Morgana", "Hechicera", "UR", "INT", "orig/morgana-base", 160, "ki", "Magia devuelta", "Hechizo de dos amos", undefined, "gacha"],
  ["zuke", "Zuke", "Base", "UR", "AGL", "orig/zuke-base", 162, "equilibrado", "Orgullo puro", "Onda del heredero", "zuke-ssj", "gacha"],
  ["zuke-ssj", "Zuke", "Super Saiyan", "LR", "AGL", "orig/zuke-ssj", 198, "veloz", "Dorado arrogante", "Juicio del puro", undefined, "gacha"],
  ["zuke-maligno", "Zuke", "SSJ Maligno", "DIVINA", "STR", "orig/zuke-ssj-maligno", 234, "fisico", "Ozaru perfeccionado", "Rugido maligno", undefined, "gacha"],
  ["korn", "Korn", "Base", "UR", "PHY", "orig/korn-base", 162, "fisico", "Provocación", "Garra que mide", "korn-ssj", "gacha"],
  ["korn-ssj", "Korn", "Super Saiyan", "LR", "PHY", "orig/korn-ssj", 198, "fisico", "Risa dorada", "Impacto burlón", undefined, "gacha"],
  ["korn-maligno", "Korn", "SSJ Maligno", "DIVINA", "PHY", "orig/korn-ssj-maligno", 234, "tanque", "Bestia que juega", "Aplastamiento maligno", undefined, "gacha"],
  ["nasu", "Nasu", "Base", "UR", "INT", "orig/nasu-base", 164, "ki", "Convicción", "Onda de la creyente", "nasu-ssj", "gacha"],
  ["nasu-ssj", "Nasu", "Super Saiyan", "LR", "INT", "orig/nasu-ssj", 202, "ki", "Fe dorada", "Reescribir el mundo", undefined, "gacha"],
  ["nasu-maligno", "Nasu", "SSJ Maligno", "DIVINA", "INT", "orig/nasu-ssj-maligno", 238, "ki", "La más peligrosa", "Sentencia maligna", undefined, "gacha"],
  ["daikon", "Daikon", "Saiyan Maligno", "LR", "STR", "orig/daikon-base", 208, "equilibrado", "Magia prohibida", "Romper realidades", "daikon-freezer", "gacha"],
  ["daikon-freezer", "Daikon", "ADN Freezer", "LR", "INT", "orig/daikon-freezer", 214, "ki", "Miedo heredado", "Supernova de Daikon", undefined, "gacha"],
  ["daikon-cell", "Daikon", "ADN Cell", "LR", "TEQ", "orig/daikon-cell", 216, "equilibrado", "Perfección ajena", "Kamehameha de Daikon", undefined, "gacha"],
  ["daikon-buu", "Daikon", "ADN Buu", "LR", "AGL", "orig/daikon-buu", 216, "veloz", "Caos heredado", "Explosión de Daikon", undefined, "gacha"],
  ["daikon-moro", "Daikon", "ADN Moro", "DIVINA", "INT", "orig/daikon-moro", 232, "ki", "Hambre de energía", "Devorar el Ki", undefined, "gacha"],
  ["daikon-final", "Daikon", "Forma Final", "DIVINA", "STR", "orig/daikon-forma-final", 258, "equilibrado", "Todos los monstruos", "Orden de Daikon", undefined, "gacha"],
];

const REAL: Tuple[] = [
  ["goku", "Goku", "Base", "SSR", "AGL", "real/goku-base", 130, "equilibrado", "Kamehameha", "Genkidama"],
  ["goku-ssj", "Goku", "Super Saiyan", "UR", "STR", "real/goku-ssj", 158, "equilibrado", "Kamehameha instantáneo", "Kamehameha padre-hijo"],
  ["goku-blue", "Goku", "Super Saiyan Blue", "LR", "INT", "real/goku-blue", 214, "ki", "Kamehameha Blue", "Kaio-ken Blue x20"],
  ["goku-ui", "Goku", "Ultra Instinto", "DIVINA", "AGL", "real/goku-ultra-instinto", 242, "veloz", "Esquiva perfecta", "Kamehameha del instinto"],
  ["vegeta", "Vegeta", "Base", "SSR", "TEQ", "real/vegeta-base", 130, "fisico", "Galick Ho", "Explosión final"],
  ["vegeta-ssj", "Vegeta", "Super Saiyan", "UR", "AGL", "real/vegeta-ssj", 158, "fisico", "Big Bang Attack", "Final Flash"],
  ["vegeta-blue", "Vegeta", "Super Saiyan Blue", "LR", "STR", "real/vegeta-blue", 212, "fisico", "Final Flash Blue", "Gamma Burst Flash"],
  ["vegeta-ultra-ego", "Vegeta", "Ultra Ego", "DIVINA", "STR", "real/vegeta-ultra-ego", 240, "fisico", "Hakai de Vegeta", "Ultra Ego total"],
  ["gohan-base", "Gohan", "Base", "SSR", "INT", "real/gohan-base", 132, "equilibrado", "Masenko", "Kamehameha de Gohan"],
  ["gohan-ssj2", "Gohan", "Super Saiyan 2", "UR", "STR", "real/gohan-ssj2", 168, "fisico", "Kamehameha de rabia", "Kamehameha padre-hijo"],
  ["gohan", "Gohan", "Potencial desatado", "UR", "INT", "real/gohan-potencial", 178, "ki", "Masenko definitivo", "Kamehameha definitivo"],
  ["gohan-beast", "Gohan", "Beast", "DIVINA", "INT", "real/gohan-bestia", 236, "ki", "Makankosappo Beast", "Bestia desatada"],
  ["piccolo", "Piccolo", "Base", "SSR", "INT", "real/piccolo-base", 128, "apoyo", "Makankosappo", "Granada infernal"],
  ["piccolo-potencial", "Piccolo", "Potencial desatado", "UR", "TEQ", "real/piccolo-potencial", 176, "ki", "Makankosappo potencial", "Granada infernal potencial"],
  ["piccolo-orange", "Piccolo", "Orange", "LR", "PHY", "real/piccolo-orange", 204, "tanque", "Puño gigante", "Makankosappo naranja"],
  ["trunks", "Trunks del futuro", "Base", "SSR", "TEQ", "real/trunks-futuro-base", 136, "veloz", "Galick Ho de Trunks", "Heat Dome Attack"],
  ["trunks-ssj", "Trunks del futuro", "Super Saiyan", "UR", "AGL", "real/trunks-futuro-ssj", 164, "veloz", "Espada justiciera", "Final Flash de Trunks"],
  ["trunks-ssj2", "Trunks del futuro", "Super Saiyan 2", "UR", "STR", "real/trunks-futuro-ssj2", 178, "fisico", "Big Bang de Trunks", "Galick Ho definitivo"],
  ["trunks-rage", "Trunks del futuro", "Rage", "LR", "INT", "real/trunks-futuro-rage", 206, "equilibrado", "Espada de la esperanza", "Genkidama de la esperanza"],
  ["pan", "Pan", "Base", "SR", "AGL", "real/pan-base", 104, "veloz", "Onda de Pan", "Kamehameha de la nieta"],
  ["bardock", "Bardock", "Base", "SSR", "STR", "real/bardock-base", 126, "fisico", "Puño del rebelde", "Última onda de Bardock"],
  ["krilin", "Krilin", "Súper", "SSR", "TEQ", "real/krillin-super", 138, "apoyo", "Kienzan", "Taiyoken y Kienzan"],
  ["tenshinhan", "Tenshinhan", "Súper", "SSR", "PHY", "real/tenshinhan-super", 136, "equilibrado", "Kikoho", "Shin Kikoho"],
  ["c17", "C17", "Súper", "UR", "TEQ", "real/c17-super", 174, "equilibrado", "Barrera androide", "Ráfaga del guardabosques"],
  ["c18", "C18", "Súper", "UR", "AGL", "real/c18-super", 172, "veloz", "Disco de energía", "Ráfaga androide definitiva"],
  ["cabba", "Cabba", "Base", "SR", "TEQ", "real/cabba-base", 112, "veloz", "Golpe impulsivo", "Cañón de Cabba"],
  ["cabba-ssj", "Cabba", "Super Saiyan", "SSR", "AGL", "real/cabba-ssj", 146, "veloz", "Galick Ho de Cabba", "Onda de Cabba"],
  ["cabba-ssj2", "Cabba", "Super Saiyan 2", "UR", "STR", "real/cabba-ssj2", 178, "fisico", "Golpe impulsivo SSJ2", "Cañón definitivo de Cabba"],
  ["caulifla", "Caulifla", "Base", "SR", "STR", "real/caulifla-base", 116, "fisico", "Ráfaga de Caulifla", "Onda de Caulifla"],
  ["caulifla-ssj", "Caulifla", "Super Saiyan", "SSR", "AGL", "real/caulifla-ssj", 150, "veloz", "Ráfaga dorada de Caulifla", "Onda SSJ de Caulifla"],
  ["caulifla-ssj2", "Caulifla", "Super Saiyan 2", "UR", "PHY", "real/caulifla-ssj2", 182, "fisico", "Puño SSJ2 de Caulifla", "Explosión de Caulifla"],
  ["kale", "Kale", "Base", "SR", "TEQ", "real/kale-base", 108, "apoyo", "Onda de Kale", "Ráfaga de Kale"],
  ["kale-controlled", "Kale", "Controlada", "UR", "STR", "real/kale-controlled", 190, "fisico", "Ráfaga controlada", "Explosión controlada"],
  ["kale-legendary", "Kale", "Legendaria", "LR", "PHY", "real/kale-legendary", 208, "tanque", "Furia legendaria", "Explosión legendaria"],
  ["kefla", "Kefla", "Base", "UR", "AGL", "real/kefla-base", 188, "veloz", "Ráfaga caótica", "Láser de Kefla"],
  ["kefla-ssj2", "Kefla", "Super Saiyan 2", "LR", "STR", "real/kefla-ssj2", 222, "fisico", "Ráfaga caótica SSJ2", "Láser final de Kefla"],
  ["gogeta", "Gogeta", "Base", "LR", "TEQ", "real/gogeta-base", 210, "equilibrado", "Stardust Breaker", "Kamehameha de Gogeta"],
  ["gogeta-ssj", "Gogeta", "Super Saiyan", "LR", "STR", "real/gogeta-ssj", 226, "fisico", "Big Bang Kamehameha", "Stardust definitivo"],
  ["gogeta-blue", "Gogeta", "Super Saiyan Blue", "DIVINA", "AGL", "real/gogeta-blue", 244, "equilibrado", "Stardust Breaker Blue", "Kamehameha de fusión"],
  ["vegetto", "Vegetto", "Base", "LR", "INT", "real/vegetto-base", 214, "ki", "Espada de Ki", "Final Kamehameha"],
  ["vegetto-ssj", "Vegetto", "Super Saiyan", "LR", "STR", "real/vegetto-ssj", 230, "fisico", "Espada de Ki SSJ", "Final Kamehameha SSJ"],
  ["vegetto-blue", "Vegetto", "Super Saiyan Blue", "DIVINA", "INT", "real/vegetto-blue", 246, "ki", "Espada de Ki Blue", "Final Kamehameha Blue"],
  ["goku-gt-ssj4", "Goku GT", "Super Saiyan 4", "LR", "STR", "real/goku-gt-ssj4", 228, "fisico", "Kamehameha x10", "Puño del dragón definitivo"],
  ["vegeta-gt-ssj4", "Vegeta GT", "Super Saiyan 4", "LR", "PHY", "real/vegeta-gt-ssj4", 226, "fisico", "Final Shine Attack", "Final Shine definitivo"],
  ["freezer-base", "Freezer", "Base", "SSR", "INT", "real/freezer-base", 122, "ki", "Rayo mortal", "Supernova pequeña"],
  ["freezer", "Freezer", "Forma final", "UR", "INT", "real/freezer-final", 164, "ki", "Rayo mortal", "Supernova"],
  ["freezer-golden", "Freezer", "Golden", "LR", "AGL", "real/freezer-golden", 206, "veloz", "Rayo dorado", "Nova dorada"],
  ["freezer-black", "Freezer", "Black", "DIVINA", "INT", "real/freezer-black", 244, "ki", "Juicio negro", "Fin de los Saiyans"],
  ["cooler", "Cooler", "Base", "UR", "PHY", "real/cooler-base", 158, "fisico", "Supernova de Cooler", "Nova de Cooler"],
  ["cooler-final", "Cooler", "Forma final", "LR", "STR", "real/cooler-final", 196, "fisico", "Supernova final", "Destrucción de Cooler"],
  ["cell-base", "Cell", "Base", "SSR", "TEQ", "real/cell-base", 140, "equilibrado", "Kamehameha de Cell", "Absorción de Cell"],
  ["cell", "Cell", "Perfecto", "UR", "TEQ", "real/cell-perfecto", 172, "equilibrado", "Kamehameha solar", "Explosión de Cell"],
  ["buu", "Majin Buu", "Gordo", "SSR", "PHY", "real/buu-gordo", 138, "tanque", "Convertir en chocolate", "Explosión de ira"],
  ["buu-flaco", "Majin Buu", "Flaco", "SSR", "INT", "real/buu-flaco", 150, "ki", "Goma maligna", "Explosión del Buu flaco"],
  ["super-buu", "Super Buu", "Base", "UR", "AGL", "real/super-buu", 184, "veloz", "Grito dimensional", "Explosión de Super Buu"],
  ["kid-buu", "Kid Buu", "Base", "LR", "STR", "real/kid-buu", 204, "fisico", "Bola de destrucción", "Planeta destruido"],
  ["hit", "Hit", "Base", "LR", "AGL", "real/hit-base", 208, "veloz", "Salto temporal", "Golpe asesino"],
  ["jiren", "Jiren", "Base", "DIVINA", "STR", "real/jiren-base", 236, "tanque", "Puño invisible", "Poder absoluto"],
  ["jiren-full", "Jiren", "Full Power", "DIVINA", "PHY", "real/jiren-full-power", 252, "tanque", "Puño invisible total", "Poder absoluto total"],
  ["toppo-base", "Toppo", "Base", "UR", "PHY", "real/toppo-base", 188, "tanque", "Puño de la justicia", "Explosión de justicia"],
  ["toppo", "Toppo", "Hakaishin", "LR", "STR", "real/toppo-hakaishin", 212, "tanque", "Hakai de Toppo", "Destrucción justa"],
  ["granolah", "Granolah", "Base", "LR", "AGL", "real/granolah-base", 204, "veloz", "Disparo certero", "Francotirador cereza"],
  ["granolah-full", "Granolah", "Full Power", "LR", "TEQ", "real/granolah-full-power", 226, "veloz", "Disparo full power", "Francotirador definitivo"],
  ["gas", "Gas", "Base", "LR", "PHY", "real/gas-base", 202, "fisico", "Armas de Ki", "Furia de Gas"],
  ["gas-full", "Gas", "Full Power", "LR", "STR", "real/gas-full-power", 222, "fisico", "Armas de Ki full", "Furia total de Gas"],
  ["gas-esqueletico", "Gas", "Esquelético", "DIVINA", "INT", "real/gas-esqueletico", 234, "ki", "Armas de Ki esqueléticas", "Vida a cambio de poder"],
  ["moro", "Moro", "Base", "LR", "INT", "real/moro-base", 210, "ki", "Devorar energía", "Hambre planetaria"],
  ["moro-androide", "Moro", "Absorbió al androide", "DIVINA", "TEQ", "real/moro-androide", 232, "ki", "Devorar Ki androide", "Magia de Moro definitiva"],
  ["moro-merus", "Moro", "Absorbió a Merus", "DIVINA", "AGL", "real/moro-merus", 242, "veloz", "Poder de ángel robado", "Hambre divina"],
  ["merus", "Merus", "Patrulla Galáctica", "UR", "TEQ", "real/merus-patrulla", 186, "veloz", "Pistola de la Patrulla", "Juicio de Merus"],
  ["zeno", "Zeno", "Rey de Todo", "DIVINA", "INT", "real/zeno-base", 260, "apoyo", "Borrado", "Borrar un universo"],
  ["whis", "Whis", "Ángel", "DIVINA", "TEQ", "real/whis-base", 246, "apoyo", "Toque angelical", "Retroceder el tiempo"],
  ["vados", "Vados", "Ángel", "DIVINA", "AGL", "real/vados-base", 244, "apoyo", "Toque angelical", "Juicio de Vados"],
  ["iwan", "Iwan", "Hakaishin del Universo 1", "LR", "PHY", "real/iwan-base", 230, "tanque", "Hakai de Iwan", "Destrucción del Universo 1"],
  ["helles", "Helles", "Hakaishin del Universo 2", "LR", "INT", "real/helles-base", 228, "ki", "Hakai de Helles", "Destrucción del Universo 2"],
  ["mosco", "Mosco", "Hakaishin del Universo 3", "LR", "PHY", "real/mosco-base", 232, "tanque", "Hakai de Mosco", "Destrucción del Universo 3"],
  ["quitela", "Quitela", "Hakaishin del Universo 4", "LR", "AGL", "real/quitela-base", 226, "veloz", "Hakai de Quitela", "Destrucción del Universo 4"],
  ["arak", "Arak", "Hakaishin del Universo 5", "LR", "TEQ", "real/arak-base", 224, "equilibrado", "Hakai de Arak", "Destrucción del Universo 5"],
  ["champa", "Champa", "Hakaishin del Universo 6", "LR", "STR", "real/champa-base", 234, "fisico", "Hakai de Champa", "Esfera de destrucción de Champa"],
  ["bills", "Bills", "Hakaishin del Universo 7", "DIVINA", "STR", "real/bills-base", 238, "equilibrado", "Hakai", "Esfera de destrucción"],
  ["liquiir", "Liquiir", "Hakaishin del Universo 8", "LR", "AGL", "real/liquiir-base", 230, "veloz", "Hakai de Liquiir", "Destrucción del Universo 8"],
  ["sidra", "Sidra", "Hakaishin del Universo 9", "LR", "INT", "real/sidra-base", 222, "ki", "Hakai de Sidra", "Destrucción del Universo 9"],
  ["rumsshi", "Rumsshi", "Hakaishin del Universo 10", "LR", "PHY", "real/rumsshi-base", 228, "tanque", "Hakai de Rumsshi", "Destrucción del Universo 10"],
  ["belmod", "Belmod", "Hakaishin del Universo 11", "LR", "TEQ", "real/belmod-base", 226, "equilibrado", "Hakai de Belmod", "Destrucción del Universo 11"],
  ["geene", "Geene", "Hakaishin del Universo 12", "LR", "INT", "real/geene-base", 232, "ki", "Hakai de Geene", "Destrucción del Universo 12"],
  // GT confirmados por Jesús con «sigue» (2026-12-28)
  ["goten-gt", "Goten GT", "Base", "SR", "AGL", "real/goten-gt-base", 118, "veloz", "Kamehameha de Goten", "Kamehameha GT de Goten"],
  ["goten-gt-ssj", "Goten GT", "Super Saiyan", "SSR", "STR", "real/goten-gt-ssj", 150, "fisico", "Kamehameha SSJ de Goten", "Kamehameha GT definitivo"],
  ["gohan-gt", "Gohan GT", "Base", "SSR", "INT", "real/gohan-gt-base", 140, "equilibrado", "Masenko de Gohan GT", "Kamehameha GT de Gohan"],
  ["gohan-gt-ssj", "Gohan GT", "Super Saiyan", "UR", "AGL", "real/gohan-gt-ssj", 172, "veloz", "Kamehameha SSJ GT", "Kamehameha GT definitivo de Gohan"],
  ["trunks-gt", "Trunks GT", "Base", "SR", "TEQ", "real/trunks-gt-base", 120, "veloz", "Onda de Trunks GT", "Burning Attack GT"],
  ["trunks-gt-ssj", "Trunks GT", "Super Saiyan", "SSR", "AGL", "real/trunks-gt-ssj", 154, "veloz", "Burning Attack SSJ", "Onda GT definitiva de Trunks"],
  ["uub", "Uub", "Base", "SSR", "PHY", "real/uub-base", 148, "fisico", "Kamehameha de Uub", "Rayo de Uub"],
  ["majuub", "Majuub", "Base", "UR", "PHY", "real/majuub-base", 188, "fisico", "Rayo de chocolate", "Kamehameha de Majuub"],
  ["baby", "Baby", "Base", "SSR", "INT", "real/baby-base", 150, "ki", "Posesión tsufur", "Venganza tsufur"],
  ["baby-vegeta", "Baby Vegeta", "Base", "UR", "STR", "real/baby-vegeta", 184, "fisico", "Galick Ho de Baby", "Bola de venganza"],
  ["super-baby-vegeta", "Super Baby Vegeta", "Base", "LR", "INT", "real/super-baby-vegeta", 206, "ki", "Bola de venganza", "Bola de venganza perfeccionada"],
  ["super-baby-vegeta-2", "Super Baby Vegeta 2", "Base", "LR", "STR", "real/super-baby-vegeta-2", 222, "fisico", "Bola de venganza definitiva", "Venganza de los tsufur"],
  ["baby-ozaru", "Baby Vegeta", "Ozaru Dorado", "LR", "PHY", "real/baby-ozaru-dorado", 218, "tanque", "Garra de Ozaru", "Rayo bucal dorado"],
  ["super-c17-gt", "Super C17", "GT", "LR", "TEQ", "real/super-c17-gt", 210, "equilibrado", "Absorber energía", "Bola de energía definitiva"],
  ["haze-shenron", "Haze Shenron", "Dragón maligno", "SR", "TEQ", "real/haze-shenron", 124, "apoyo", "Veneno de Haze", "Niebla venenosa"],
  ["rage-shenron", "Rage Shenron", "Dragón maligno", "SSR", "PHY", "real/rage-shenron", 148, "tanque", "Bola de electricidad", "Descarga de Rage"],
  ["oceanus-shenron", "Oceanus Shenron", "Dragón maligno", "SSR", "AGL", "real/oceanus-shenron", 152, "ki", "Tornado de Oceanus", "Remolino devastador"],
  ["nuova-shenron", "Nuova Shenron", "Dragón maligno", "UR", "STR", "real/nuova-shenron", 186, "fisico", "Llama de Nuova", "Esfera de fuego de Nuova"],
  ["eis-shenron", "Eis Shenron", "Dragón maligno", "UR", "AGL", "real/eis-shenron", 182, "veloz", "Hielo de Eis", "Congelación absoluta"],
  ["syn-shenron", "Syn Shenron", "Dragón maligno", "LR", "INT", "real/syn-shenron", 212, "ki", "Garra de Syn", "Bola de energía negativa"],
  ["omega-shenron", "Omega Shenron", "Dragón maligno", "DIVINA", "STR", "real/omega-shenron", 236, "equilibrado", "Bola de energía negativa", "Karma de Omega"],
  // Daima confirmados por Jesús con «sigue» (2026-12-28), calcados de sus capturas de la Wiki
  ["goku-daima-ssj4", "Goku Daima", "Super Saiyan 4", "LR", "STR", "real/goku-daima-ssj4", 232, "fisico", "Kamehameha de Daima", "Kamehameha definitivo de Daima"],
  ["goku-mini-ssj4", "Goku mini", "Super Saiyan 4", "LR", "AGL", "real/goku-mini-ssj4", 220, "veloz", "Kamehameha mini", "Kamehameha definitivo mini"],
  ["vegeta-daima-ssj3", "Vegeta Daima", "Super Saiyan 3", "LR", "PHY", "real/vegeta-daima-ssj3", 224, "fisico", "Galick Ho de Daima", "Final Flash definitivo de Daima"],
  ["vegeta-mini-ssj3", "Vegeta mini", "Super Saiyan 3", "LR", "TEQ", "real/vegeta-mini-ssj3", 214, "fisico", "Galick Ho mini", "Final Flash mini"],
  ["glorio", "Glorio", "Base", "UR", "TEQ", "real/glorio-base", 172, "veloz", "Disparo de Glorio", "Magia eléctrica de Glorio"],
  ["panzy", "Panzy", "Base", "SR", "INT", "real/panzy-base", 112, "apoyo", "Ayuda de Panzy", "Ingenio de Panzy"],
  ["gomah", "Gomah", "Base", "SSR", "INT", "real/gomah-base", 150, "ki", "Magia de Gomah", "Decreto del Rey Demonio"],
  ["gomah-tercer-ojo", "Gomah", "Tercer ojo", "LR", "STR", "real/gomah-tercer-ojo", 218, "fisico", "Puño del tercer ojo", "Furia del Rey Demonio"],
  ["tamagami-1", "Tamagami 1", "Guardián", "UR", "AGL", "real/tamagami-1", 186, "veloz", "Espada del Tamagami", "Corte del guardián"],
  ["tamagami-3", "Tamagami 3", "Guardián", "UR", "PHY", "real/tamagami-3", 178, "tanque", "Martillo del Tamagami", "Golpe del guardián"],
  ["majin-kuu", "Majin Kuu", "Base", "UR", "TEQ", "real/majin-kuu", 176, "equilibrado", "Rayo de Kuu", "Explosión de Kuu"],
  ["majin-duu", "Majin Duu", "Base", "LR", "PHY", "real/majin-duu", 204, "tanque", "Puño de Duu", "Furia de Duu"],
  ["tamagami-2", "Tamagami 2", "Guardián", "UR", "INT", "real/tamagami-2", 182, "veloz", "Tridente del Tamagami", "Estocada del guardián"],
  // Daima y Broly Z confirmados por Jesús (2026-12-28), calcados de sus capturas
  ["arinsu", "Arinsu", "Base", "UR", "INT", "real/arinsu-base", 176, "ki", "Magia de Arinsu", "Plan de la científica demoníaca"],
  ["degesu", "Degesu", "Base", "SSR", "INT", "real/degesu-base", 150, "apoyo", "Magia de Degesu", "Decreto de Degesu"],
  ["shin-adulto", "Shin", "Adulto", "UR", "INT", "real/shin-adulto", 178, "apoyo", "Poder del Kaioshin", "Juicio del Kaioshin"],
  ["broly-z-base", "Broly Z", "Base", "SSR", "STR", "real/broly-z-base", 152, "fisico", "Onda de Broly", "Furia contenida de Broly"],
  ["broly-z-ssj", "Broly Z", "Super Saiyan", "UR", "STR", "real/broly-z-ssj", 186, "fisico", "Onda de Broly SSJ", "Furia de Broly SSJ"],
  ["broly-z-legendary", "Broly Z", "Legendario", "LR", "PHY", "real/broly-z-legendary", 218, "tanque", "Eraser Cannon", "Omega Blaster"],
  ["broly-super-base", "Broly Super", "Base", "SSR", "PHY", "real/broly-super-base", 156, "fisico", "Puño de Broly", "Furia contenida"],
  ["broly-super-rage", "Broly Super", "Rage", "UR", "STR", "real/broly-super-rage", 198, "fisico", "Rayo bucal de Broly", "Furia del Ozaru"],
  ["broly-super-ssj", "Broly Super", "Super Saiyan", "LR", "STR", "real/broly-super-ssj", 224, "fisico", "Puño SSJ de Broly", "Furia SSJ de Broly"],
  ["broly-super-legendary", "Broly Super", "Legendario", "DIVINA", "PHY", "real/broly-super-legendary", 240, "tanque", "Rayo bucal legendario", "Furia legendaria total"],
  ["janemba", "Janemba", "Super Janemba", "UR", "PHY", "real/janemba-base", 190, "fisico", "Espada de Janemba", "Corte dimensional"],
  ["zamasu", "Zamasu", "Base", "UR", "INT", "real/zamasu-base", 178, "ki", "Hoja divina de Zamasu", "Juicio de Zamasu"],
  ["goku-black", "Goku Black", "Base", "UR", "STR", "real/goku-black-base", 186, "fisico", "Hoja de Ki de Goku Black", "Kamehameha Black"],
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
  ...LEGENDS.map((t) => toCard(t, "original")),
  ...HISTORIA.map((t) => toCard(t, "original")),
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

const PHYS = ["Puño veloz", "Patada giratoria", "Golpe sísmico", "Codazo de Ki", "Rodillazo aéreo", "Puño rompeguardia", "Combo de 12 golpes", "Talón descendente", "Golpe fantasma", "Puño de la montaña", "Carga brutal", "Golpe en cadena", "Patada relámpago", "Puño concentrado", "Impacto meteoro", "Golpe del juicio"];
const KI = ["Onda de Ki", "Ráfaga de Ki", "Esfera de energía", "Disparo concentrado", "Lluvia de Ki", "Onda expansiva", "Rayo perforante", "Esfera perseguidora", "Cañón de Ki", "Explosión de aura", "Disco de Ki", "Onda cruzada", "Ráfaga final", "Esfera gigante", "Rayo del cielo", "Onda absoluta"];
const SUPPORT: [string, NonNullable<MoveDef["effect"]>][] = [
  ["Concentrar Ki", "cargarKi"], ["Postura defensiva", "subirDefensa"], ["Grito de guerra", "subirAtaque"],
  ["Respirar y curar", "curar"], ["Mirada intimidante", "bajarDefensa"], ["Paso en falso", "bajarVelocidad"],
  ["Golpe aturdidor", "aturdir"], ["Robar energía", "drenar"],
];

// Ataques reales con variantes, según el personaje (reales y creados).
// Se aprenden en niveles señalados; el resto del learnset es genérico.
const FAMILIES: [string, string[]][] = [
  ["goku", ["Kamehameha", "Taiyoken", "Kaio-ken", "Kamehameha instantáneo", "Genkidama", "Kamehameha x10", "Puño del dragón", "Kamehameha perfeccionado", "Kamehameha definitivo"]],
  ["vegeta", ["Galick Ho", "Big Bang Attack", "Final Flash", "Final Shine Attack", "Explosión Final", "Galick Ho perfeccionado", "Big Bang x10", "Gamma Burst Flash", "Final Flash definitivo"]],
  ["gohan", ["Masenko", "Kamehameha", "Makankosappo", "Kamehameha padre-hijo", "Masenko perfeccionado", "Kamehameha definitivo de Gohan"]],
  ["piccolo", ["Makankosappo", "Granada infernal", "Onda demoníaca", "Brazo elástico", "Makankosappo perfeccionado", "Granada infernal definitiva"]],
  ["trunks", ["Heat Dome Attack", "Espada justiciera", "Galick Ho de Trunks", "Big Bang de Trunks", "Final Flash de Trunks", "Kamehameha de Trunks"]],
  ["pan", ["Kamehameha de Pan", "Masenko de Pan", "Onda de Pan perfeccionada", "Kamehameha de la nieta"]],
  ["krilin", ["Kienzan", "Taiyoken", "Kamehameha", "Kienzan x2", "Kakusandan", "Kienzan perfeccionado", "Kienzan definitivo"]],
  ["c17", ["Barrera androide", "Disco de energía", "Ráfaga androide", "Barrera perfeccionada"]],
  ["c18", ["Disco de energía", "Barrera androide", "Ráfaga androide", "Disco perfeccionado"]],
  ["freezer", ["Rayo mortal", "Disco cortante", "Supernova", "Rayo mortal x10", "Nova de Freezer", "Supernova definitiva"]],
  ["cell", ["Kamehameha de Cell", "Makankosappo de Cell", "Taiyoken de Cell", "Kienzan de Cell", "Kamehameha solar"]],
  ["buu", ["Convertir en chocolate", "Explosión de ira", "Goma viviente", "Onda de Buu perfeccionada"]],
  ["bills", ["Hakai", "Esfera de destrucción", "Hakai perfeccionado", "Destrucción de un dios"]],
  ["whis", ["Toque angelical", "Retroceder el tiempo", "Esquiva angelical", "Juicio del ángel"]],
  ["gogeta", ["Stardust Breaker", "Kamehameha de Gogeta", "Big Bang Kamehameha", "Galick Kamehameha"]],
  ["vegetto", ["Espada de Ki", "Final Kamehameha", "Galick Kamehameha", "Final Kamehameha definitivo"]],
  ["bardock", ["Onda de Bardock", "Puño del rebelde", "Kamehameha de Bardock", "Última onda perfeccionada"]],
  ["moro", ["Devorar energía", "Magia de Moro", "Hambre planetaria", "Devorar Ki perfeccionado"]],
  ["granolah", ["Disparo certero", "Francotirador cereza", "Disparo perfeccionado"]],
  ["gas", ["Armas de Ki", "Furia de Gas", "Armas de Ki perfeccionadas"]],
  ["jiren", ["Puño invisible", "Onda de Jiren", "Puño invisible perfeccionado", "Poder absoluto"]],
  ["hit", ["Salto temporal", "Golpe asesino", "Salto temporal perfeccionado"]],
  ["kefla", ["Ráfaga caótica", "Láser de Kefla", "Ráfaga caótica perfeccionada"]],
  ["toppo", ["Hakai de Toppo", "Esfera de destrucción", "Hakai perfeccionado", "Destrucción justa"]],
  ["tenshinhan", ["Kikoho", "Taiyoken", "Shin Kikoho", "Kikoho perfeccionado"]],
  ["cabba", ["Galick Ho de Cabba", "Golpe impulsivo", "Cañón de Cabba", "Galick Ho perfeccionado"]],
  ["caulifla", ["Ráfaga de Caulifla", "Onda de Caulifla", "Ráfaga SSJ de Caulifla", "Explosión de Caulifla"]],
  ["kale", ["Onda de Kale", "Ráfaga de Kale", "Furia legendaria", "Explosión legendaria"]],
  ["cooler", ["Supernova de Cooler", "Rayo mortal de Cooler", "Nova de Cooler", "Supernova final"]],
  ["super-buu", ["Grito dimensional", "Convertir en chocolate", "Explosión de Super Buu", "Goma viviente"]],
  ["kid-buu", ["Bola de destrucción", "Convertir en chocolate", "Explosión de Kid Buu", "Planeta destruido"]],
  ["buu-flaco", ["Goma maligna", "Convertir en chocolate", "Explosión del Buu flaco"]],
  ["merus", ["Pistola de la Patrulla", "Juicio de Merus", "Disparo certero de Merus"]],
  ["zeno", ["Borrado", "Mirada del Rey de Todo", "Borrar un universo"]],
  ["vados", ["Toque angelical", "Esquiva angelical", "Juicio de Vados"]],
  ["iwan", ["Hakai de Iwan", "Esfera de destrucción", "Hakai perfeccionado"]],
  ["helles", ["Hakai de Helles", "Esfera de destrucción", "Hakai perfeccionado"]],
  ["mosco", ["Hakai de Mosco", "Esfera de destrucción", "Hakai perfeccionado"]],
  ["quitela", ["Hakai de Quitela", "Esfera de destrucción", "Hakai perfeccionado"]],
  ["arak", ["Hakai de Arak", "Esfera de destrucción", "Hakai perfeccionado"]],
  ["champa", ["Hakai de Champa", "Esfera de destrucción", "Hakai perfeccionado"]],
  ["liquiir", ["Hakai de Liquiir", "Esfera de destrucción", "Hakai perfeccionado"]],
  ["sidra", ["Hakai de Sidra", "Esfera de destrucción", "Hakai perfeccionado"]],
  ["rumsshi", ["Hakai de Rumsshi", "Esfera de destrucción", "Hakai perfeccionado"]],
  ["belmod", ["Hakai de Belmod", "Esfera de destrucción", "Hakai perfeccionado"]],
  ["geene", ["Hakai de Geene", "Esfera de destrucción", "Hakai perfeccionado"]],
  ["goten-gt", ["Kamehameha de Goten", "Masenko de Goten", "Kamehameha GT", "Kamehameha perfeccionado de Goten"]],
  ["gohan-gt", ["Masenko de Gohan GT", "Kamehameha GT", "Masenko perfeccionado GT", "Kamehameha GT definitivo"]],
  ["trunks-gt", ["Burning Attack", "Onda de Trunks GT", "Galick Ho GT", "Burning Attack perfeccionado"]],
  ["uub", ["Kamehameha de Uub", "Rayo de Uub", "Kamehameha perfeccionado de Uub"]],
  ["majuub", ["Rayo de chocolate", "Kamehameha de Majuub", "Rayo de chocolate perfeccionado", "Explosión de Majuub"]],
  ["baby", ["Galick Ho de Baby", "Bola de venganza", "Posesión tsufur", "Bola de venganza perfeccionada", "Venganza de los tsufur"]],
  ["super-baby", ["Bola de venganza", "Galick Ho de Baby", "Bola de venganza perfeccionada", "Venganza de los tsufur"]],
  ["super-c17", ["Absorber energía", "Bola de energía", "Ráfaga de Super C17", "Bola de energía definitiva"]],
  ["haze-shenron", ["Veneno de Haze", "Niebla venenosa", "Veneno perfeccionado de Haze"]],
  ["rage-shenron", ["Bola de electricidad", "Descarga de Rage", "Electricidad perfeccionada de Rage"]],
  ["oceanus-shenron", ["Tornado de Oceanus", "Remolino de Oceanus", "Tornado perfeccionado de Oceanus"]],
  ["nuova-shenron", ["Llama de Nuova", "Esfera de fuego de Nuova", "Llama perfeccionada de Nuova"]],
  ["eis-shenron", ["Hielo de Eis", "Congelación de Eis", "Hielo perfeccionado de Eis"]],
  ["syn-shenron", ["Garra de Syn", "Bola de energía negativa", "Garra perfeccionada de Syn"]],
  ["omega-shenron", ["Bola de energía negativa", "Garra de Omega", "Karma de Omega", "Energía negativa definitiva"]],
  ["glorio", ["Disparo de Glorio", "Magia eléctrica", "Disparo certero de Glorio", "Magia eléctrica perfeccionada"]],
  ["panzy", ["Ayuda de Panzy", "Ingenio de Panzy", "Onda de Panzy", "Ayuda perfeccionada de Panzy"]],
  ["gomah-tercer-ojo", ["Puño del tercer ojo", "Furia del Rey Demonio", "Puño perfeccionado del tercer ojo", "Furia definitiva del Rey Demonio"]],
  ["gomah", ["Magia de Gomah", "Decreto del Rey Demonio", "Hechizo del Reino Demoníaco", "Magia perfeccionada de Gomah"]],
  ["tamagami-1", ["Espada del Tamagami", "Corte del guardián", "Espada perfeccionada del Tamagami", "Corte definitivo del guardián"]],
  ["tamagami-3", ["Martillo del Tamagami", "Golpe del guardián", "Martillo perfeccionado del Tamagami", "Golpe definitivo del guardián"]],
  ["majin-kuu", ["Rayo de Kuu", "Explosión de Kuu", "Rayo perfeccionado de Kuu", "Explosión definitiva de Kuu"]],
  ["majin-duu", ["Puño de Duu", "Furia de Duu", "Puño perfeccionado de Duu", "Furia definitiva de Duu"]],
  ["tamagami-2", ["Tridente del Tamagami", "Estocada del guardián", "Tridente perfeccionado del Tamagami", "Estocada definitiva del guardián"]],
  ["arinsu", ["Magia de Arinsu", "Hechizo del Reino Demoníaco", "Magia perfeccionada de Arinsu", "Plan de la científica demoníaca"]],
  ["degesu", ["Magia de Degesu", "Decreto de Degesu", "Magia perfeccionada de Degesu", "Decreto definitivo de Degesu"]],
  ["shin-adulto", ["Poder del Kaioshin", "Teletransporte del Kaioshin", "Poder perfeccionado del Kaioshin", "Juicio del Kaioshin"]],
  ["broly-z", ["Onda de Broly", "Eraser Cannon", "Puño de Broly", "Onda perfeccionada de Broly", "Omega Blaster"]],
  ["broly-super", ["Puño de Broly", "Rayo bucal de Broly", "Onda de Broly", "Furia del Ozaru", "Puño perfeccionado de Broly"]],
  ["janemba", ["Espada de Janemba", "Corte dimensional", "Puño de Janemba", "Espada perfeccionada de Janemba"]],
  ["zamasu", ["Hoja divina de Zamasu", "Onda de Zamasu", "Juicio de Zamasu", "Hoja divina perfeccionada"]],
  ["goku-black", ["Hoja de Ki de Goku Black", "Kamehameha Black", "Galick Ho Black", "Hoja de Ki perfeccionada"]],
  ["giblet", ["Puño escarlata", "Ráfaga de Giblet", "Explosión escarlata", "Onda de Giblet", "Llama divina de Giblet", "Juicio carmesí", "Puño perfeccionado de Giblet"]],
  ["shallot", ["Cañón salvaje", "Onda de Shallot", "Trueno de Shallot", "Furia ancestral", "Kamehameha de Shallot", "Cañón salvaje definitivo", "Azul absoluto de Shallot"]],
  ["shallet", ["Puño de la fusión", "Explosión de dos linajes", "Ki Dark divino", "Onda de Shallet", "Blue Dark absoluto", "Puño perfeccionado de Shallet"]],
  // Protagonista
  ["aka", ["Kaio-ken", "Onda de quien protege", "Kaio-ken x10", "Kamehameha de Aka", "Kaio-ken perfeccionado"]],
  ["kaito", ["Kaio-ken", "Kamehameha de Kaio", "Kaio-ken x10", "Taiyoken del Otro Mundo", "Kaio-ken x20", "En honor a Kaio"]],
  ["nailo", ["Makankosappo joven", "Brazo elástico", "Granada infernal joven", "Makankosappo perfeccionado", "Luz de Namek"]],
  ["glacier", ["Rayo mortal propio", "Disco cortante", "Supernova contenida", "Rayo mortal x10", "Nova de Glacier", "Supernova que no destruye"]],
  ["lapis-rudo", ["Onda de hermanos", "Barrera gemela", "Onda infinita gemela", "No somos un deseo"]],
  ["lapis", ["Barrera gemela", "Onda infinita", "Disco de energía", "Barrera perfecta"]],
  ["rudo", ["Ráfaga infinita", "Barrera gemela", "Puño rebelde", "Ráfaga infinita perfeccionada"]],
  ["biru", ["Hakai elegido", "Esfera de destrucción", "Hakai perfeccionado", "Destrucción con permiso propio"]],
  ["cellion", ["Kamehameha robado", "Makankosappo robado", "Taiyoken robado", "Kienzan robado", "Kamehameha perfecto"]],
  ["gomahra", ["Magia demoníaca", "Garra infernal", "Hechizo del Reino Demoníaco", "Trono sin rey"]],
  ["bujin", ["Goma viviente", "Convertir en chocolate oscuro", "Explosión de caos", "Caos que no se sella"]],
  ["darko", ["Makankosappo oscuro", "Onda demoníaca oscura", "Granada infernal oscura"]],
  ["narak", ["Makankosappo oscuro", "Escudo de su pueblo", "Onda oscura perfeccionada"]],
  ["darkarak", ["Makankosappo oscuro", "Granada infernal oscura", "Dos nombres, uno", "Makankosappo oscuro definitivo"]],
  ["hatchi", ["Control tecnológico", "Onda tsufur", "Venganza tsufur", "Control perfeccionado"]],
  ["morgana", ["Hechizo de Morgana", "Magia devuelta", "Hechizo de dos amos", "Magia definitiva"]],
  ["zuke", ["Galick Ho maligno", "Onda del heredero", "Final Flash maligno", "Juicio del puro"]],
  ["korn", ["Big Bang maligno", "Garra que mide", "Galick Ho maligno", "Impacto burlón"]],
  ["nasu", ["Kamehameha maligno", "Onda de la creyente", "Final Flash maligno", "Reescribir el mundo"]],
  ["daikon", ["Kamehameha maligno", "Galick Ho maligno", "Supernova de Daikon", "Hakai maligno", "Romper realidades", "Orden de Daikon"]],
  ["hero-", ["Kamehameha heredado", "Galick Ho heredado", "Taiyoken heredado", "Kamehameha instantáneo", "Final Flash heredado", "Big Bang heredado", "Genkidama de dos linajes", "Kamehameha x10 heredado", "Final Kamehameha heredado"]],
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
const QUALIFIER_PATTERN =
  "perfeccionad[oa]s?|perfect[oa]s?|definitiv[oa]s?|suprem[oa]s?|legendari[oa]s?"
  + "|absolut[oa]s?|trascendid[oa]s?|divin[oa]s?|etern[oa]s?|infinit[oa]s?"
  + "|cósmic[oa]s?|universal(?:es)?|omnipotente(?:s)?|final(?:es)?";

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
  if (["kamehameha", "planeta", "caos", "plan", "omega", "final"].includes(first)) return 0;
  if (first.endsWith("as")) return 3;
  if (first.endsWith("os")) return 2;
  if (/(ción|sión|dad|tud)$/.test(first)) return 1;
  if (["luz", "orden", "goma", "venganza", "explosión", "destrucción", "supernova",
    "ráfaga", "onda", "barrera", "magia", "furia", "energía", "garra", "ayuda",
    "llama", "niebla", "congelación", "electricidad", "esfera", "bola", "alma",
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
  const core = middle?.[1] ?? trailing?.[1] ?? base;
  const suffix = middle ? ` ${middle[3]}` : "";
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
    const pool = kiKind ? KI : PHYS;
    let name: string;
    if (isSignature) {
      name = sigIdx < family.length
        ? family[sigIdx] ?? card.signature
        : progressedMoveName(
            family[family.length - 1] ?? card.signature,
            sigIdx - family.length,
            usedNames,
          );
      if (usedNames.has(name)) name = progressedMoveName(name, 0, usedNames);
    } else {
      // Genérico: si el nombre que tocaba ya lo usa esta carta, se avanza en
      // el pool hasta uno libre (hay 16 nombres y 14 huecos genéricos).
      let idx = (h + i * 3) % pool.length;
      name = pool[idx] ?? pool[0]!;
      for (let tries = 0; usedNames.has(name) && tries < pool.length; tries++) {
        idx = (idx + 1) % pool.length;
        name = pool[idx] ?? pool[0]!;
      }
      if (usedNames.has(name)) name = progressedMoveName(name, 0, usedNames);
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
    name = `${name} ${maximo}`;
    if (usedNames.has(name)) name = progressedMoveName(name, 0, usedNames);
  }
  return {
    id: `${card.id}-ultimate`, name, kind: card.archetype === "fisico" ? "fisico" : "ki",
    power: 440, kiCost: 0, accuracy: 100, learnLevel: 1,
  };
}

// ---- Banners gacha
export interface Banner { id: string; name: string; desc: string; cost1: number; cost10: number; pool: (c: CardDef) => boolean; rates: [Rarity, number][] }
// El pool real no tiene cartas N ni R (la rareza mínima es SR), así que el
// banner solo anuncia rarezas que existen, con su probabilidad real por
// tirada: SR 80% (antes N 26 + R 30 + SR 24 caían todos en SR), SSR 12,5%,
// UR 5%, LR 2% y Divina 0,5%. La garantía de la multi x10 y el pity SSR+
// se explican en la pantalla de invocaciones.
const BASE_RATES: [Rarity, number][] = [["SR", 80], ["SSR", 12.5], ["UR", 5], ["LR", 2], ["DIVINA", 0.5]];
// Summons: personajes de Dragon Ball y Shallot, Giblet y Shallet. Las
// formas del protagonista no salen en summons (obtain story/starter): se
// conseguirán con la historia nueva.
export const BANNERS: Banner[] = [
  {
    id: "leyendas", name: "Leyendas", desc: "Héroes y villanos de Dragon Ball, Shallot, Giblet y Shallet.",
    cost1: 3, cost10: 25, pool: (c) => c.obtain === "gacha", rates: BASE_RATES,
  },
  {
    id: "divino", name: "Banner Divino", desc: "Probabilidades altas de UR, LR y rareza Divina.",
    cost1: 6, cost10: 50, pool: (c) => c.obtain === "gacha",
    rates: [["SR", 30], ["SSR", 34], ["UR", 22], ["LR", 11], ["DIVINA", 3]],
  },
];

export function leagueFor(points: number): string {
  if (points >= 2600) return "Divina";
  if (points >= 2200) return "Diamante";
  if (points >= 1850) return "Platino";
  if (points >= 1550) return "Oro";
  if (points >= 1300) return "Plata";
  if (points >= 1100) return "Bronce";
  return "Novato";
}
export function seasonKey(d = new Date()): string {
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
}
