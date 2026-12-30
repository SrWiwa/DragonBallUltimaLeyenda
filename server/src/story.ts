import type { StoryBattleEvent } from "./engine";
import { CHAPTERS_SAGA2 } from "./story-saga2";
import { CHAPTERS_SAGA3 } from "./story-saga3";
import { CHAPTERS_SAGA4 } from "./story-saga4";
import { CHAPTERS_SAGA5 } from "./story-saga5";
import { CHAPTERS_SAGA6 } from "./story-saga6";
// Saga 1: Saga de Morgana (60 capítulos, 5 arcos de 12).
// Títulos, tipos, niveles recomendados, combates, recompensas y sinopsis
// salen del documento de la saga aprobado por Pkm; los diálogos completos
// escena a escena viven en story-saga1-dialogue.ts (generado desde ese
// documento, sin resumir ni recortar). Canon: {hero} es {hijo} de Shallot
// y {nieto} de Daikon en otro universo; el Shallot y el Giblet que aparecen
// son de otro universo y no tuvieron descendencia; nadie sabe quién es
// {hero}, solo que su ki se parece al de Shallot; Glacier se une a los
// héroes con desconfianza; Zahha y Super Zahha solo salen en flashbacks;
// Daikon purificado vive como mentor; {hero} no pasa del SSJ4 en esta saga.
// Niveles parejos: enemigos normales a ±1-2 del nivel recomendado y jefes
// como máximo +2-3 (validado por cálculo contra statsAt en scripts/).
export type SceneId = "ciudad" | "paramo" | "namek" | "torneo" | "laboratorio" | "demonio" | "bills" | "vacio" | "casa" | "playa" | "atalaya" | "sala" | "dojo" | "templo" | "capital" | "torneo-noche";

export interface StoryFighter {
  cardId: string; level: number; boss?: boolean;
  displayLabel?: string;
}

export interface Chapter {
  id: number; title: string;
  arc: number; arcTitle: string; kind: string; level: number;
  scene: SceneId; sceneName: string;
  team: StoryFighter[];
  enemies: StoryFighter[];
  rewardStones: number; rewardZeni: number;
  grantCards: string[];
  noBattle?: boolean;
  /** Medición guionizada: Kael gana y para antes de hacer daño; completar
   *  los turnos cuenta como superar el capítulo sin derrotarlo. */
  measurementTurns?: number;
  originalId?: number;
}

export const STORY_ARCS: { arc: number; title: string; from: number; to: number }[] = [
  { arc: 1, title: "El último saiyan", from: 1, to: 12 },
  { arc: 2, title: "Las bolas de dragón y los saiyans de Morgana", from: 13, to: 24 },
  { arc: 3, title: "Réplicas, Cellion y Bujin", from: 25, to: 36 },
  { arc: 4, title: "Reino Demoníaco y Biru", from: 37, to: 48 },
  { arc: 5, title: "Morgana", from: 49, to: 60 },
  { arc: 6, title: "La paz tiene ring", from: 61, to: 72 },
  { arc: 7, title: "La familia que vuelve", from: 73, to: 84 },
  { arc: 8, title: "Las grietas se abren", from: 85, to: 96 },
  { arc: 9, title: "El Reino Demoníaco", from: 97, to: 108 },
  { arc: 10, title: "La guerra del mundo exterior", from: 109, to: 120 },
  { arc: 11, title: "La Tierra en paz", from: 121, to: 126 },
  { arc: 12, title: "Buscando al más fuerte", from: 127, to: 132 },
  { arc: 13, title: "La sombra de Kael", from: 133, to: 138 },
  { arc: 14, title: "El legado de Jiren", from: 139, to: 144 },
  { arc: 15, title: "La grieta", from: 145, to: 150 },
  { arc: 16, title: "Enemigos sin origen", from: 151, to: 160 },
  { arc: 17, title: "Súbditos de Morgana", from: 161, to: 172 },
  { arc: 18, title: "Élites y dioses", from: 173, to: 182 },
  { arc: 19, title: "Ki divino", from: 183, to: 192 },
  { arc: 20, title: "Glacier contra Kael", from: 193, to: 202 },
  { arc: 21, title: "Morgana divina", from: 203, to: 210 },
  { arc: 22, title: "La estudiante y el reclutador", from: 211, to: 218 },
  { arc: 23, title: "Sombras en la Tierra", from: 219, to: 226 },
  { arc: 24, title: "El ejército de Glacier", from: 227, to: 234 },
  { arc: 25, title: "Black Glacier", from: 235, to: 242 },
  { arc: 26, title: "Después del exterminio", from: 243, to: 248 },
  { arc: 27, title: "La paz y las señales", from: 249, to: 258 },
  { arc: 28, title: "El juicio de los desertados", from: 259, to: 268 },
  { arc: 29, title: "Orígenes y hakai", from: 269, to: 278 },
  { arc: 30, title: "El león y el Kaioshin", from: 279, to: 288 },
  { arc: 31, title: "La esfera de Vael", from: 289, to: 298 },
  { arc: 32, title: "Decidir sin venganza", from: 299, to: 308 },
];

const CHAPTERS_SAGA1: Chapter[] = [
  {"id": 1, "title": "La última luz de los saiyans", "arc": 1, "arcTitle": "El último saiyan", "kind": "Historia", "level": 5, "scene": "paramo", "sceneName": "Refugio entre montañas", "team": [], "enemies": [], "rewardStones": 32, "rewardZeni": 3750, "grantCards": ["aka", "kaito-fusion", "nailo", "lapis", "rudo"], "noBattle": true},
  {"id": 2, "title": "La noche en que cayó un pueblo", "arc": 1, "arcTitle": "El último saiyan", "kind": "Flashback", "level": 6, "scene": "vacio", "sceneName": "Un pueblo saiyan, años atrás", "team": [], "enemies": [], "rewardStones": 34, "rewardZeni": 4100, "grantCards": ["shallot"], "noBattle": true},
  {"id": 3, "title": "Exploradores de hielo", "arc": 1, "arcTitle": "El último saiyan", "kind": "Combate", "level": 7, "scene": "paramo", "sceneName": "Valle del refugio", "team": [{"cardId": "hero-base", "level": 7}, {"cardId": "aka-potencial", "level": 7}, {"cardId": "lapis", "level": 7}, {"cardId": "rudo", "level": 7}, {"cardId": "nailo", "level": 7}, {"cardId": "kaito-fusion", "level": 7}], "enemies": [{"cardId": "bruma", "level": 4}, {"cardId": "helada", "level": 4}, {"cardId": "granizo", "level": 5}, {"cardId": "ventisca", "level": 5}, {"cardId": "capitan-escarcha", "level": 6, "boss": true}], "rewardStones": 76, "rewardZeni": 7450, "grantCards": []},
  {"id": 4, "title": "Lo que el hielo se llevó", "arc": 1, "arcTitle": "El último saiyan", "kind": "Flashback", "level": 8, "scene": "ciudad", "sceneName": "Ciudad de Aka, en el pasado", "team": [], "enemies": [], "rewardStones": 38, "rewardZeni": 4800, "grantCards": ["kaito-fusion"], "noBattle": true},
  {"id": 5, "title": "Grietas", "arc": 1, "arcTitle": "El último saiyan", "kind": "Combate de entrenamiento", "level": 9, "scene": "vacio", "sceneName": "Grietas sobre el valle", "team": [{"cardId": "hero-base", "level": 9}, {"cardId": "aka-potencial", "level": 9}, {"cardId": "kaito-fusion", "level": 9}, {"cardId": "nailo-potencial", "level": 9}, {"cardId": "lapis-super", "level": 9}, {"cardId": "rudo-super", "level": 9}], "enemies": [{"cardId": "krilin", "level": 7}, {"cardId": "tenshinhan", "level": 8}, {"cardId": "c17", "level": 9}, {"cardId": "c18", "level": 9}], "rewardStones": 80, "rewardZeni": 8150, "grantCards": ["krilin", "c18"]},
  {"id": 6, "title": "El radar que no miente", "arc": 1, "arcTitle": "El último saiyan", "kind": "Historia", "level": 10, "scene": "paramo", "sceneName": "Refugio entre montañas", "team": [], "enemies": [], "rewardStones": 42, "rewardZeni": 5500, "grantCards": [], "noBattle": true},
  {"id": 7, "title": "El heredero de Namek", "arc": 1, "arcTitle": "El último saiyan", "kind": "Historia", "level": 11, "scene": "namek", "sceneName": "Campamento junto al lago", "team": [], "enemies": [], "rewardStones": 44, "rewardZeni": 5850, "grantCards": ["piccolo"], "noBattle": true},
  {"id": 8, "title": "El primer Super Saiyan", "arc": 1, "arcTitle": "El último saiyan", "kind": "Flashback", "level": 12, "scene": "paramo", "sceneName": "Era antigua saiyan", "team": [], "enemies": [], "rewardStones": 46, "rewardZeni": 6200, "grantCards": ["daikon"], "noBattle": true},
  {"id": 9, "title": "Lo que Daikon no firmó", "arc": 1, "arcTitle": "El último saiyan", "kind": "Flashback", "level": 12, "scene": "paramo", "sceneName": "Pueblo saiyan antiguo", "team": [], "enemies": [], "rewardStones": 48, "rewardZeni": 6200, "grantCards": [], "noBattle": true},
  {"id": 10, "title": "El general de Glacier", "arc": 1, "arcTitle": "El último saiyan", "kind": "Combate", "level": 13, "scene": "ciudad", "sceneName": "Pueblo evacuado", "team": [{"cardId": "hero-base", "level": 13}, {"cardId": "aka-potencial", "level": 13}, {"cardId": "nailo-potencial", "level": 13}, {"cardId": "kaito-fusion", "level": 13}, {"cardId": "lapis-super", "level": 13}, {"cardId": "rudo-super", "level": 13}], "enemies": [{"cardId": "freezer-base", "level": 11, "displayLabel": "Soldado de Glacier"}, {"cardId": "freezer-base", "level": 11, "displayLabel": "Soldado de Glacier"}, {"cardId": "freezer-base", "level": 12, "displayLabel": "Soldado de Glacier"}, {"cardId": "darko", "level": 12, "displayLabel": "Soldado de élite de Glacier"}, {"cardId": "glacier-final", "level": 14, "boss": true, "displayLabel": "General Sleet"}], "rewardStones": 90, "rewardZeni": 9550, "grantCards": []},
  {"id": 11, "title": "Aka", "arc": 1, "arcTitle": "El último saiyan", "kind": "Historia", "level": 14, "scene": "paramo", "sceneName": "Refugio entre montañas", "team": [], "enemies": [], "rewardStones": 52, "rewardZeni": 6900, "grantCards": [], "noBattle": true},
  {"id": 12, "title": "Dorado", "arc": 1, "arcTitle": "El último saiyan", "kind": "Combate", "level": 15, "scene": "ciudad", "sceneName": "Pueblo en llamas de hielo", "team": [{"cardId": "hero-base", "level": 15}, {"cardId": "kaito-fusion", "level": 15}, {"cardId": "nailo-potencial", "level": 15}, {"cardId": "lapis-super", "level": 15}, {"cardId": "rudo-super", "level": 15}], "enemies": [{"cardId": "freezer-base", "level": 13, "displayLabel": "Soldado de Glacier"}, {"cardId": "freezer-base", "level": 13, "displayLabel": "Soldado de Glacier"}, {"cardId": "freezer-base", "level": 14, "displayLabel": "Soldado de Glacier"}, {"cardId": "darko", "level": 14, "displayLabel": "Soldado de élite de Glacier"}, {"cardId": "glacier-final", "level": 16, "boss": true, "displayLabel": "General Sleet"}], "rewardStones": 94, "rewardZeni": 10250, "grantCards": ["hero-ssj"]},
  {"id": 13, "title": "Siete esferas, una promesa", "arc": 2, "arcTitle": "Las bolas de dragón y los saiyans de Morgana", "kind": "Historia", "level": 16, "scene": "paramo", "sceneName": "Campamento de las bolas de dragón", "team": [], "enemies": [], "rewardStones": 56, "rewardZeni": 7600, "grantCards": ["pan", "trunks-gt"], "noBattle": true},
  {"id": 14, "title": "Órdenes", "arc": 2, "arcTitle": "Las bolas de dragón y los saiyans de Morgana", "kind": "Flashback", "level": 17, "scene": "laboratorio", "sceneName": "Base militar, en el pasado", "team": [], "enemies": [], "rewardStones": 58, "rewardZeni": 7950, "grantCards": ["lapis-super", "rudo-super"], "noBattle": true},
  {"id": 15, "title": "Turno de noche", "arc": 2, "arcTitle": "Las bolas de dragón y los saiyans de Morgana", "kind": "Historia", "level": 17, "scene": "paramo", "sceneName": "Campamento nocturno", "team": [], "enemies": [], "rewardStones": 60, "rewardZeni": 7950, "grantCards": [], "noBattle": true},
  {"id": 16, "title": "Hermanos de otro Namek", "arc": 2, "arcTitle": "Las bolas de dragón y los saiyans de Morgana", "kind": "Combate", "level": 18, "scene": "namek", "sceneName": "Ruinas namekianas", "team": [{"cardId": "hero-base", "level": 18}, {"cardId": "nailo-potencial", "level": 18}, {"cardId": "kaito-fusion", "level": 18}, {"cardId": "lapis-super", "level": 18}, {"cardId": "rudo-super", "level": 18}], "enemies": [{"cardId": "bujin", "level": 16, "displayLabel": "Réplica de Morgana"}, {"cardId": "cellion", "level": 16, "displayLabel": "Réplica de Morgana"}, {"cardId": "darko", "level": 17}, {"cardId": "narak", "level": 18, "boss": true}], "rewardStones": 102, "rewardZeni": 11300, "grantCards": []},
  {"id": 17, "title": "Volver", "arc": 2, "arcTitle": "Las bolas de dragón y los saiyans de Morgana", "kind": "Historia", "level": 20, "scene": "paramo", "sceneName": "Claro del deseo", "team": [], "enemies": [], "rewardStones": 64, "rewardZeni": 9000, "grantCards": ["aka-potencial"], "noBattle": true},
  {"id": 18, "title": "Los saiyans de la hechicera", "arc": 2, "arcTitle": "Las bolas de dragón y los saiyans de Morgana", "kind": "Flashback", "level": 21, "scene": "laboratorio", "sceneName": "Fortaleza de Morgana", "team": [], "enemies": [], "rewardStones": 66, "rewardZeni": 9350, "grantCards": ["zuke", "nasu"], "noBattle": true},
  {"id": 19, "title": "No soy Goku", "arc": 2, "arcTitle": "Las bolas de dragón y los saiyans de Morgana", "kind": "Combate", "level": 22, "scene": "paramo", "sceneName": "Valle de entrenamiento", "team": [{"cardId": "hero-ssj", "level": 22}, {"cardId": "aka-potencial", "level": 22}, {"cardId": "nailo-potencial", "level": 22}, {"cardId": "lapis-super", "level": 22}], "enemies": [{"cardId": "nasu", "level": 20}, {"cardId": "zuke", "level": 21, "boss": true}], "rewardStones": 108, "rewardZeni": 12700, "grantCards": ["vegeta"]},
  {"id": 20, "title": "Deudas", "arc": 2, "arcTitle": "Las bolas de dragón y los saiyans de Morgana", "kind": "Historia", "level": 23, "scene": "laboratorio", "sceneName": "Fortaleza de Morgana", "team": [], "enemies": [], "rewardStones": 70, "rewardZeni": 10050, "grantCards": ["korn"], "noBattle": true},
  {"id": 21, "title": "Tres maneras de deber", "arc": 2, "arcTitle": "Las bolas de dragón y los saiyans de Morgana", "kind": "Historia", "level": 23, "scene": "laboratorio", "sceneName": "Fortaleza de Morgana", "team": [], "enemies": [], "rewardStones": 72, "rewardZeni": 10050, "grantCards": [], "noBattle": true},
  {"id": 22, "title": "Proteger", "arc": 2, "arcTitle": "Las bolas de dragón y los saiyans de Morgana", "kind": "Combate", "level": 25, "scene": "paramo", "sceneName": "Refugio asediado", "team": [{"cardId": "hero-ssj", "level": 25}, {"cardId": "aka-potencial", "level": 25}, {"cardId": "nasu", "level": 25}, {"cardId": "lapis-super", "level": 25}], "enemies": [{"cardId": "cellion", "level": 21, "displayLabel": "Dron tsufuru"}, {"cardId": "bujin", "level": 22, "displayLabel": "Dron tsufuru"}, {"cardId": "darko", "level": 21, "displayLabel": "Dron tsufuru"}, {"cardId": "narak", "level": 22, "displayLabel": "Dron tsufuru"}, {"cardId": "hatchi", "level": 23, "boss": true, "displayLabel": "Réplica tsufuru de Hatchi"}], "rewardStones": 114, "rewardZeni": 13400, "grantCards": ["hero-ssj2"]},
  {"id": 23, "title": "Hermanos", "arc": 2, "arcTitle": "Las bolas de dragón y los saiyans de Morgana", "kind": "Flashback", "level": 25, "scene": "vacio", "sceneName": "Colapso multiversal, en el pasado", "team": [], "enemies": [], "rewardStones": 76, "rewardZeni": 10750, "grantCards": ["giblet", "shallet"], "noBattle": true},
  {"id": 24, "title": "El parásito", "arc": 2, "arcTitle": "Las bolas de dragón y los saiyans de Morgana", "kind": "Combate", "level": 26, "scene": "ciudad", "sceneName": "Pueblo bajo el parásito", "team": [{"cardId": "hero-ssj", "level": 26}, {"cardId": "aka-potencial", "level": 26}, {"cardId": "nasu", "level": 26}, {"cardId": "korn", "level": 26}, {"cardId": "lapis-super", "level": 26}, {"cardId": "rudo-super", "level": 26}], "enemies": [{"cardId": "cellion", "level": 24, "displayLabel": "Dron tsufuru"}, {"cardId": "bujin", "level": 24, "displayLabel": "Dron tsufuru"}, {"cardId": "baby-vegeta", "level": 26, "boss": true, "displayLabel": "Réplica de Baby Vegeta"}], "rewardStones": 118, "rewardZeni": 14100, "grantCards": ["hatchi"]},
  {"id": 25, "title": "Ingredientes", "arc": 3, "arcTitle": "Réplicas, Cellion y Bujin", "kind": "Historia", "level": 27, "scene": "laboratorio", "sceneName": "Cocina de Morgana", "team": [], "enemies": [], "rewardStones": 80, "rewardZeni": 11450, "grantCards": ["morgana"], "noBattle": true},
  {"id": 26, "title": "Lo que Freezer no pudo", "arc": 3, "arcTitle": "Réplicas, Cellion y Bujin", "kind": "Combate", "level": 29, "scene": "ciudad", "sceneName": "Puerto de hielo", "team": [{"cardId": "hero-ssj", "level": 29}, {"cardId": "kaito-fusion", "level": 29}, {"cardId": "nailo-orange", "level": 29}, {"cardId": "glacier-final", "level": 29}, {"cardId": "lapis-super", "level": 29}, {"cardId": "rudo-super", "level": 29}], "enemies": [{"cardId": "freezer-base", "level": 27, "displayLabel": "Réplica de soldado"}, {"cardId": "bujin", "level": 27, "displayLabel": "Réplica de Morgana"}, {"cardId": "cellion", "level": 28, "displayLabel": "Réplica de Morgana"}, {"cardId": "freezer", "level": 28, "displayLabel": "Réplica de Freezer"}, {"cardId": "cooler", "level": 29, "boss": true, "displayLabel": "Réplica de Cooler"}], "rewardStones": 122, "rewardZeni": 15150, "grantCards": ["freezer", "cooler", "glacier"]},
  {"id": 27, "title": "Dos voces, un cuerpo", "arc": 3, "arcTitle": "Réplicas, Cellion y Bujin", "kind": "Flashback", "level": 30, "scene": "laboratorio", "sceneName": "Laboratorio de Morgana", "team": [], "enemies": [], "rewardStones": 84, "rewardZeni": 12500, "grantCards": ["darko", "narak"], "noBattle": true},
  {"id": 28, "title": "La grieta que escucha", "arc": 3, "arcTitle": "Réplicas, Cellion y Bujin", "kind": "Historia", "level": 30, "scene": "paramo", "sceneName": "Refugio entre montañas", "team": [], "enemies": [], "rewardStones": 86, "rewardZeni": 12500, "grantCards": [], "noBattle": true},
  {"id": 29, "title": "Darkarak", "arc": 3, "arcTitle": "Réplicas, Cellion y Bujin", "kind": "Combate", "level": 31, "scene": "namek", "sceneName": "Ruinas namekianas", "team": [{"cardId": "hero-ssj", "level": 31}, {"cardId": "nailo-orange", "level": 31}, {"cardId": "lapis-super", "level": 31}, {"cardId": "rudo-super", "level": 31}, {"cardId": "aka-potencial", "level": 31}, {"cardId": "kaito-fusion", "level": 31}], "enemies": [{"cardId": "bujin", "level": 30, "displayLabel": "Réplica de Morgana"}, {"cardId": "hatchi", "level": 30, "displayLabel": "Réplica de Morgana"}, {"cardId": "cellion", "level": 30, "displayLabel": "Réplica de Morgana"}, {"cardId": "freezer-base", "level": 30, "displayLabel": "Réplica de soldado"}, {"cardId": "darkarak", "level": 33, "boss": true}], "rewardStones": 128, "rewardZeni": 15850, "grantCards": ["lapis-rudo", "darkarak"]},
  {"id": 30, "title": "Tres minutos", "arc": 3, "arcTitle": "Réplicas, Cellion y Bujin", "kind": "Combate", "level": 32, "scene": "paramo", "sceneName": "Valle del refugio", "team": [{"cardId": "hero-ssj2", "level": 32}, {"cardId": "aka-potencial", "level": 32}, {"cardId": "rudo-super", "level": 32}, {"cardId": "kaito-fusion", "level": 32}, {"cardId": "nailo-orange", "level": 32}, {"cardId": "lapis-super", "level": 32}], "enemies": [{"cardId": "buu-flaco", "level": 31, "displayLabel": "Réplica majin"}, {"cardId": "buu", "level": 31, "displayLabel": "Réplica majin"}, {"cardId": "gomah", "level": 32, "displayLabel": "Réplica majin"}, {"cardId": "majin-kuu", "level": 32, "displayLabel": "Réplica majin"}, {"cardId": "bujin", "level": 33, "boss": true}], "rewardStones": 130, "rewardZeni": 16200, "grantCards": ["hero-ssj3", "bujin"]},
  {"id": 31, "title": "Copiar a todos, no ser nadie", "arc": 3, "arcTitle": "Réplicas, Cellion y Bujin", "kind": "Flashback", "level": 33, "scene": "laboratorio", "sceneName": "Cuba de Cellion", "team": [], "enemies": [], "rewardStones": 92, "rewardZeni": 13550, "grantCards": ["cellion"], "noBattle": true},
  {"id": 32, "title": "El espejo perfecto", "arc": 3, "arcTitle": "Réplicas, Cellion y Bujin", "kind": "Combate", "level": 34, "scene": "ciudad", "sceneName": "Ciudad en evacuación", "team": [{"cardId": "hero-ssj2", "level": 34}, {"cardId": "aka-potencial", "level": 34}, {"cardId": "nailo-orange", "level": 34}, {"cardId": "lapis-super", "level": 34}, {"cardId": "rudo-super", "level": 34}, {"cardId": "kaito-fusion", "level": 34}], "enemies": [{"cardId": "cellion", "level": 33, "displayLabel": "Réplica de Cellion"}, {"cardId": "cellion", "level": 33, "displayLabel": "Réplica de Cellion"}, {"cardId": "cell", "level": 34, "displayLabel": "Eco de Cell"}, {"cardId": "cellion", "level": 36, "boss": true}], "rewardStones": 134, "rewardZeni": 16900, "grantCards": []},
  {"id": 33, "title": "Sangre legendaria", "arc": 3, "arcTitle": "Réplicas, Cellion y Bujin", "kind": "Historia", "level": 35, "scene": "vacio", "sceneName": "Grieta de entrenamiento", "team": [], "enemies": [], "rewardStones": 96, "rewardZeni": 14250, "grantCards": ["caulifla", "broly-super-base"], "noBattle": true},
  {"id": 34, "title": "Herencia prestada", "arc": 3, "arcTitle": "Réplicas, Cellion y Bujin", "kind": "Historia", "level": 35, "scene": "paramo", "sceneName": "Refugio entre montañas", "team": [], "enemies": [], "rewardStones": 98, "rewardZeni": 14250, "grantCards": [], "noBattle": true},
  {"id": 35, "title": "Identidad", "arc": 3, "arcTitle": "Réplicas, Cellion y Bujin", "kind": "Combate", "level": 36, "scene": "laboratorio", "sceneName": "Instalación tsufuru", "team": [{"cardId": "lapis-super", "level": 36}, {"cardId": "rudo-super", "level": 36}, {"cardId": "hero-ssj2", "level": 36}, {"cardId": "aka-potencial", "level": 36}, {"cardId": "nailo-orange", "level": 36}, {"cardId": "kaito-fusion", "level": 36}], "enemies": [{"cardId": "cellion", "level": 35, "displayLabel": "Dron tsufuru"}, {"cardId": "hatchi", "level": 36}, {"cardId": "super-c17-gt", "level": 37, "boss": true, "displayLabel": "Réplica de Super C17"}], "rewardStones": 140, "rewardZeni": 17600, "grantCards": ["super-c17-gt"]},
  {"id": 36, "title": "No vuelvo a transformarme", "arc": 3, "arcTitle": "Réplicas, Cellion y Bujin", "kind": "Historia", "level": 38, "scene": "paramo", "sceneName": "Refugio entre montañas", "team": [], "enemies": [], "rewardStones": 102, "rewardZeni": 15300, "grantCards": [], "noBattle": true},
  {"id": 37, "title": "La corona del Reino Demoníaco", "arc": 4, "arcTitle": "Reino Demoníaco y Biru", "kind": "Flashback", "level": 39, "scene": "demonio", "sceneName": "Reino Demoníaco", "team": [], "enemies": [], "rewardStones": 104, "rewardZeni": 15650, "grantCards": ["glorio", "panzy"], "noBattle": true},
  {"id": 38, "title": "La puerta se abre", "arc": 4, "arcTitle": "Reino Demoníaco y Biru", "kind": "Combate", "level": 40, "scene": "demonio", "sceneName": "Puerta del Reino Demoníaco", "team": [{"cardId": "hero-ssj2", "level": 40}, {"cardId": "aka-kaioken", "level": 40}, {"cardId": "nasu", "level": 40}, {"cardId": "glacier-final", "level": 40}, {"cardId": "nailo-orange", "level": 40}, {"cardId": "lapis-super", "level": 40}], "enemies": [{"cardId": "majin-duu", "level": 40}, {"cardId": "janemba", "level": 41, "displayLabel": "Eco de Janemba"}, {"cardId": "gomahra", "level": 42, "boss": true}], "rewardStones": 146, "rewardZeni": 19000, "grantCards": []},
  {"id": 39, "title": "Herencia, no maldición", "arc": 4, "arcTitle": "Reino Demoníaco y Biru", "kind": "Historia", "level": 41, "scene": "vacio", "sceneName": "Grieta de los SSJ4", "team": [], "enemies": [], "rewardStones": 108, "rewardZeni": 16350, "grantCards": ["goku-gt-ssj4", "vegeta-gt-ssj4"], "noBattle": true},
  {"id": 40, "title": "Primera patrulla", "arc": 4, "arcTitle": "Reino Demoníaco y Biru", "kind": "Combate de patrulla", "level": 41, "scene": "ciudad", "sceneName": "Pueblo fronterizo", "team": [{"cardId": "hero-base", "level": 41}, {"cardId": "aka-kaioken", "level": 41}, {"cardId": "glacier-final", "level": 41}, {"cardId": "nasu", "level": 41}], "enemies": [{"cardId": "darko", "level": 40, "displayLabel": "Resto demoníaco"}, {"cardId": "bujin", "level": 40, "displayLabel": "Resto demoníaco"}, {"cardId": "gomah", "level": 40, "displayLabel": "Resto demoníaco"}, {"cardId": "hatchi", "level": 40, "displayLabel": "Resto demoníaco"}, {"cardId": "buu", "level": 40, "displayLabel": "Majin menor"}, {"cardId": "majin-kuu", "level": 42, "boss": true, "displayLabel": "Majin menor jefe"}], "rewardStones": 150, "rewardZeni": 19350, "grantCards": []},
  {"id": 41, "title": "Cuatro", "arc": 4, "arcTitle": "Reino Demoníaco y Biru", "kind": "Combate", "level": 42, "scene": "demonio", "sceneName": "Llanura demoníaca", "team": [{"cardId": "hero-ssj4", "level": 42}, {"cardId": "aka-kaioken", "level": 42}, {"cardId": "nasu", "level": 42}, {"cardId": "glacier-final", "level": 42}, {"cardId": "lapis-rudo", "level": 42}, {"cardId": "nailo-orange", "level": 42}], "enemies": [{"cardId": "bujin", "level": 44, "displayLabel": "Demonio menor"}, {"cardId": "gomahra-monstruo", "level": 43, "boss": true}, {"cardId": "majin-kuu", "level": 44, "displayLabel": "Demonio menor"}], "rewardStones": 152, "rewardZeni": 19700, "grantCards": ["hero-ssj4"]},
  {"id": 42, "title": "El hijo de Bills", "arc": 4, "arcTitle": "Reino Demoníaco y Biru", "kind": "Flashback", "level": 43, "scene": "bills", "sceneName": "Planeta de Bills, en el pasado", "team": [], "enemies": [], "rewardStones": 114, "rewardZeni": 17050, "grantCards": ["biru-corrupto"], "noBattle": true},
  {"id": 43, "title": "Padre contra hijo", "arc": 4, "arcTitle": "Reino Demoníaco y Biru", "kind": "Combate", "level": 44, "scene": "bills", "sceneName": "Planeta de Bills", "team": [{"cardId": "hero-ssj4", "level": 44}, {"cardId": "bills", "level": 44}, {"cardId": "aka-kaioken", "level": 44}, {"cardId": "nasu", "level": 44}, {"cardId": "glacier-final", "level": 44}, {"cardId": "nailo-orange", "level": 44}], "enemies": [{"cardId": "bujin", "level": 43, "displayLabel": "Réplica corrupta"}, {"cardId": "cellion-perfecto", "level": 43, "displayLabel": "Réplica corrupta"}, {"cardId": "bujin", "level": 44, "displayLabel": "Réplica corrupta"}, {"cardId": "darkarak", "level": 44, "displayLabel": "Réplica corrupta"}, {"cardId": "biru-destruccion", "level": 44, "displayLabel": "Eco corrupto de Biru"}, {"cardId": "biru-corrupto", "level": 46, "boss": true}], "rewardStones": 156, "rewardZeni": 20400, "grantCards": ["biru", "bills", "whis"]},
  {"id": 44, "title": "Un ki que le resultaba familiar", "arc": 4, "arcTitle": "Reino Demoníaco y Biru", "kind": "Combate", "level": 45, "scene": "paramo", "sceneName": "Cráter del primer encuentro", "team": [{"cardId": "hero-ssj4", "level": 45}, {"cardId": "aka-kaioken", "level": 45}, {"cardId": "nasu", "level": 45}, {"cardId": "biru", "level": 45}, {"cardId": "glacier-final", "level": 45}, {"cardId": "kaito-fusion", "level": 45}], "enemies": [{"cardId": "cellion-perfecto", "level": 44, "displayLabel": "Réplica de Morgana"}, {"cardId": "bujin", "level": 45, "displayLabel": "Réplica de Morgana"}, {"cardId": "daikon-final", "level": 44, "boss": true, "displayLabel": "Daikon Super Saiyan Maligno"}], "rewardStones": 158, "rewardZeni": 20750, "grantCards": []},
  {"id": 45, "title": "Dos saiyans en la grieta", "arc": 4, "arcTitle": "Reino Demoníaco y Biru", "kind": "Historia", "level": 47, "scene": "vacio", "sceneName": "Grieta entre universos", "team": [], "enemies": [], "rewardStones": 120, "rewardZeni": 18450, "grantCards": ["shallot-ssj", "giblet-ssj"], "noBattle": true},
  {"id": 46, "title": "El peso de una mano", "arc": 4, "arcTitle": "Reino Demoníaco y Biru", "kind": "Historia", "level": 48, "scene": "paramo", "sceneName": "Refugio entre montañas", "team": [], "enemies": [], "rewardStones": 122, "rewardZeni": 18800, "grantCards": [], "noBattle": true},
  {"id": 47, "title": "El precio del deseo", "arc": 4, "arcTitle": "Reino Demoníaco y Biru", "kind": "Combate", "level": 48, "scene": "vacio", "sceneName": "Grieta de los deseos", "team": [{"cardId": "hero-ssj3", "level": 48}, {"cardId": "aka-kaioken", "level": 48}, {"cardId": "biru", "level": 48}, {"cardId": "glacier-final", "level": 49}, {"cardId": "whis", "level": 48}, {"cardId": "nasu-ssj", "level": 48}], "enemies": [{"cardId": "moro", "level": 47, "displayLabel": "Réplica de Moro"}, {"cardId": "granolah", "level": 48, "displayLabel": "Eco de Granolah"}, {"cardId": "gas", "level": 49, "boss": true, "displayLabel": "Réplica de Gas"}], "rewardStones": 164, "rewardZeni": 21800, "grantCards": ["moro", "granolah"]},
  {"id": 48, "title": "Silencio", "arc": 4, "arcTitle": "Reino Demoníaco y Biru", "kind": "Historia", "level": 49, "scene": "paramo", "sceneName": "Campamento en silencio", "team": [], "enemies": [], "rewardStones": 126, "rewardZeni": 19150, "grantCards": [], "noBattle": true},
  {"id": 49, "title": "La hechicera", "arc": 5, "arcTitle": "Morgana", "kind": "Flashback", "level": 50, "scene": "vacio", "sceneName": "Pasado de Morgana", "team": [], "enemies": [], "rewardStones": 128, "rewardZeni": 19500, "grantCards": [], "noBattle": true},
  {"id": 50, "title": "El Otro Mundo", "arc": 5, "arcTitle": "Morgana", "kind": "Historia", "level": 51, "scene": "vacio", "sceneName": "El Otro Mundo", "team": [], "enemies": [], "rewardStones": 130, "rewardZeni": 19850, "grantCards": ["kaito-kaioken", "kaio-del-norte"], "noBattle": true},
  {"id": 51, "title": "Muy lejos de los dioses", "arc": 5, "arcTitle": "Morgana", "kind": "Combate", "level": 52, "scene": "vacio", "sceneName": "Grieta del Torneo del Poder", "team": [{"cardId": "hero-ssj4", "level": 52}, {"cardId": "biru", "level": 52}, {"cardId": "aka-kaioken", "level": 52}, {"cardId": "whis", "level": 52}, {"cardId": "kaito-potencial", "level": 52}, {"cardId": "glacier-final", "level": 53}], "enemies": [{"cardId": "hit", "level": 51, "displayLabel": "Eco de Hit"}, {"cardId": "toppo-base", "level": 52, "displayLabel": "Eco de Toppo"}, {"cardId": "jiren", "level": 54, "boss": true, "displayLabel": "Eco de Jiren"}], "rewardStones": 172, "rewardZeni": 23200, "grantCards": ["hit", "jiren"]},
  {"id": 52, "title": "Sin corona", "arc": 5, "arcTitle": "Morgana", "kind": "Combate", "level": 53, "scene": "demonio", "sceneName": "Reino Demoníaco", "team": [{"cardId": "hero-ssj4", "level": 53}, {"cardId": "aka-kaioken", "level": 53}, {"cardId": "nailo-orange", "level": 53}, {"cardId": "glorio", "level": 53}, {"cardId": "lapis-rudo", "level": 53}, {"cardId": "biru", "level": 53}], "enemies": [{"cardId": "majin-kuu", "level": 52}, {"cardId": "majin-duu", "level": 52}, {"cardId": "darko", "level": 53, "displayLabel": "Esbirro demoníaco"}, {"cardId": "gomahra-monstruo", "level": 55, "boss": true, "displayLabel": "Gomahra demoníaco"}], "rewardStones": 174, "rewardZeni": 23550, "grantCards": ["gomahra"]},
  {"id": 53, "title": "Sin corona, sin jefa", "arc": 5, "arcTitle": "Morgana", "kind": "Historia", "level": 53, "scene": "demonio", "sceneName": "Reino Demoníaco", "team": [], "enemies": [], "rewardStones": 136, "rewardZeni": 20550, "grantCards": [], "noBattle": true},
  {"id": 54, "title": "Lo que no se puede copiar", "arc": 5, "arcTitle": "Morgana", "kind": "Combate", "level": 54, "scene": "laboratorio", "sceneName": "Espejo de Cellion", "team": [{"cardId": "hero-ssj4", "level": 54}, {"cardId": "aka-kaioken", "level": 54}], "enemies": [{"cardId": "cellion", "level": 53, "displayLabel": "Réplica de Cellion"}, {"cardId": "cellion-perfecto", "level": 56, "boss": true}], "rewardStones": 178, "rewardZeni": 23900, "grantCards": ["cellion-perfecto"]},
  {"id": 55, "title": "Daikon, padre", "arc": 5, "arcTitle": "Morgana", "kind": "Flashback", "level": 56, "scene": "paramo", "sceneName": "Casa saiyan, en el pasado", "team": [], "enemies": [], "rewardStones": 140, "rewardZeni": 21600, "grantCards": [], "noBattle": true},
  {"id": 56, "title": "El ejército de réplicas", "arc": 5, "arcTitle": "Morgana", "kind": "Combate", "level": 57, "scene": "ciudad", "sceneName": "Ciudad de las réplicas", "team": [{"cardId": "hero-ssj4", "level": 57}, {"cardId": "nasu-ssj", "level": 57}, {"cardId": "zuke-ssj", "level": 57}, {"cardId": "korn-ssj", "level": 57}, {"cardId": "biru", "level": 57}, {"cardId": "glacier-final", "level": 58}], "enemies": [{"cardId": "darkarak", "level": 56, "displayLabel": "Réplica de Morgana"}, {"cardId": "cellion-perfecto", "level": 57, "displayLabel": "Réplica de Morgana"}, {"cardId": "gomahra-monstruo", "level": 57, "displayLabel": "Réplica de Morgana"}, {"cardId": "freezer", "level": 58, "displayLabel": "Réplica de Freezer"}, {"cardId": "omega-shenron", "level": 60, "boss": true}], "rewardStones": 182, "rewardZeni": 24950, "grantCards": ["omega-shenron"]},
  {"id": 57, "title": "La noche antes del cráter", "arc": 5, "arcTitle": "Morgana", "kind": "Historia", "level": 57, "scene": "paramo", "sceneName": "Campamento antes del cráter", "team": [], "enemies": [], "rewardStones": 144, "rewardZeni": 21950, "grantCards": [], "noBattle": true},
  {"id": 58, "title": "No te voy a matar", "arc": 5, "arcTitle": "Morgana", "kind": "Combate", "level": 58, "scene": "paramo", "sceneName": "Cráter de Daikon", "team": [{"cardId": "hero-ssj4", "level": 58}, {"cardId": "aka-kaioken", "level": 58}, {"cardId": "nasu-ssj", "level": 58}, {"cardId": "zuke-ssj", "level": 58}, {"cardId": "korn-ssj", "level": 58}, {"cardId": "glacier-final", "level": 59}], "enemies": [{"cardId": "darkarak", "level": 57, "displayLabel": "Réplica de Morgana"}, {"cardId": "bujin", "level": 58, "displayLabel": "Réplica de Morgana"}, {"cardId": "daikon", "level": 60, "boss": true, "displayLabel": "Daikon Maligno poseído por Morgana"}], "rewardStones": 186, "rewardZeni": 25300, "grantCards": ["daikon-final"]},
  {"id": 59, "title": "La puerta", "arc": 5, "arcTitle": "Morgana", "kind": "Historia", "level": 59, "scene": "vacio", "sceneName": "La puerta entre universos", "team": [], "enemies": [], "rewardStones": 148, "rewardZeni": 22650, "grantCards": [], "noBattle": true},
  {"id": 60, "title": "La última leyenda", "arc": 5, "arcTitle": "Morgana", "kind": "Combate final", "level": 60, "scene": "vacio", "sceneName": "Cráter de la puerta", "team": [{"cardId": "hero-ssj4", "level": 60}, {"cardId": "daikon-purificado", "level": 59}, {"cardId": "aka-kaioken", "level": 60}, {"cardId": "nasu-ssj", "level": 60}, {"cardId": "biru", "level": 60}, {"cardId": "glacier-final", "level": 61}], "enemies": [{"cardId": "zuke-maligno", "level": 59, "displayLabel": "Réplica maligna de Morgana"}, {"cardId": "bujin", "level": 59, "displayLabel": "Réplica de Morgana"}, {"cardId": "darkarak", "level": 59, "displayLabel": "Réplica de Morgana"}, {"cardId": "cellion-perfecto", "level": 60, "displayLabel": "Réplica de Morgana"}, {"cardId": "gomahra-monstruo", "level": 60, "displayLabel": "Réplica de Morgana"}, {"cardId": "morgana", "level": 62, "boss": true, "displayLabel": "Morgana con el poder de la puerta"}], "rewardStones": 390, "rewardZeni": 26000, "grantCards": ["morgana"]},
];

export const CHAPTERS: Chapter[] = [...CHAPTERS_SAGA1, ...CHAPTERS_SAGA2, ...CHAPTERS_SAGA3, ...CHAPTERS_SAGA4, ...CHAPTERS_SAGA5, ...CHAPTERS_SAGA6];

/** Eventos guionizados de batalla de historia: transformación/fusión
 *  narrativa SOLO cuando el guion lo permite (turno o umbral de Vida).
 *  En combate normal no existe transformarse ni fusionarse: cada forma y
 *  cada fusión es una carta aparte. Estos eventos solo se inyectan en
 *  batallas de historia de estos capítulos. */
export const STORY_BATTLE_EVENTS: Record<number, StoryBattleEvent[]> = {
  // Primer Super Saiyan del protagonista tras perder a Aka.
  12: [{ id: "ch12-ssj", side: "a", cardId: "hero-base", toCardId: "hero-ssj",
    trigger: { type: "turn", turn: 3 }, label: "¡SUPER SAIYAN!",
    text: "★ ¡El pelo se vuelve dorado y el ki estalla! ¡Primer SUPER SAIYAN! No vais a quitarme a nadie más." }],
  // Enciende el Super Saiyan ya controlado ante Darko y Narak.
  16: [{ id: "ch16-ssj", side: "a", cardId: "hero-base", toCardId: "hero-ssj",
    trigger: { type: "turn", turn: 2 }, label: "¡SUPER SAIYAN!",
    text: "★ Ya no es el estallido descontrolado: es una llama que obedece. ¡SUPER SAIYAN!" }],
  // SSJ2 protegiendo a Nasu, no vengando.
  22: [{ id: "ch22-ssj2", side: "a", cardId: "hero-ssj", toCardId: "hero-ssj2",
    trigger: { type: "turn", turn: 3 }, label: "¡SUPER SAIYAN 2!",
    text: "★ El ki estalla como una decisión que se enciende: rayos dorados, pelo erizado… ¡SUPER SAIYAN 2, el escudo que golpea!" }],
  // SSJ2 en dosis corta y precisa contra la réplica de Baby Vegeta.
  24: [{ id: "ch24-ssj2", side: "a", cardId: "hero-ssj", toCardId: "hero-ssj2",
    trigger: { type: "turn", turn: 2 }, label: "¡SUPER SAIYAN 2!",
    text: "★ No un incendio, un escudo que golpea: ¡SUPER SAIYAN 2!" }],
  // SSJ2 contra la réplica de Freezer, rabia contra Morgana.
  26: [{ id: "ch26-ssj2", side: "a", cardId: "hero-ssj", toCardId: "hero-ssj2",
    trigger: { type: "turn", turn: 2 }, label: "¡SUPER SAIYAN 2!",
    text: "★ ¡Se transforma en SSJ2 con un grito que no es de venganza: es de rabia contra Morgana!" }],
  // Lapis y Rudo se fusionan por elección propia; Darkarak ya viene
  // asimilado por la fuerza desde la presentación, no se forma en combate.
  29: [
    { id: "ch29-fusion-androides", side: "a", cardId: "lapis-super", partnerCardId: "rudo-super",
      toCardId: "lapis-rudo", trigger: { type: "turn", turn: 2 }, label: "¡FUSIÓN!",
      text: "★ Lapis y Rudo se miran, asienten… ¡y se fusionan por elección propia! ¡ANDROIDE PERFECTO!" },
    { id: "ch29-ssj2", side: "a", cardId: "hero-ssj", toCardId: "hero-ssj2",
      trigger: { type: "turn", turn: 3 }, label: "¡SUPER SAIYAN 2!",
      text: "★ Ahora sí: rayos dorados y pelo erizado. ¡SUPER SAIYAN 2!" },
  ],
  // SSJ3 de tres minutos contra Bujin.
  30: [{ id: "ch30-ssj3", side: "a", cardId: "hero-ssj2", toCardId: "hero-ssj3",
    trigger: { type: "turn", turn: 2 }, label: "¡SUPER SAIYAN 3!",
    text: "★ El ki sube como una marea que por fin rompe: pelo larguísimo, rayos… ¡SUPER SAIYAN 3! Tres minutos, ni uno más." }],
  // SSJ3 contra Cellion, que lo copia sin pagarlo igual. Cellion aún no
  // es perfecto: su forma perfecta llega después, absorbiendo datos.
  32: [{ id: "ch32-ssj3", side: "a", cardId: "hero-ssj2", toCardId: "hero-ssj3",
    trigger: { type: "turn", turn: 2 }, label: "¡SUPER SAIYAN 3!",
    text: "★ Pelo hasta la cintura y rayos azules: ¡SUPER SAIYAN 3, aunque el cuerpo pase factura!" }],
  // SSJ3, SSJ4 descontrolado y Gomahra en su forma monstruo.
  38: [
    { id: "ch38-ssj3", side: "a", cardId: "hero-ssj2", toCardId: "hero-ssj3",
      trigger: { type: "turn", turn: 2 }, label: "¡SUPER SAIYAN 3!",
      text: "★ El pelo dorado crece, el ki ruge y el suelo tiembla: ¡SUPER SAIYAN 3!" },
    { id: "ch38-ssj4-descontrolado", side: "a", cardId: "hero-ssj3", toCardId: "hero-ssj4",
      trigger: { type: "turn", turn: 4 }, label: "¡SSJ4 DESCONTROLADO!",
      text: "★ El pelaje cubre su cuerpo, la cola se eriza y los ojos pierden reconocimiento… ¡SSJ4 DESCONTROLADO! ¡GRAAAH!" },
    { id: "ch38-gomahra-monstruo", side: "b", cardId: "gomahra", toCardId: "gomahra-monstruo",
      trigger: { type: "hpBelow", ratio: 0.55 }, label: "¡FORMA MONSTRUO!", boss: true,
      text: "★ La corona se agrieta y Gomahra se desata en su forma monstruo." },
  ],
  // Patrulla en forma base y SSJ2, sin atreverse aún a buscar el pelaje.
  40: [{ id: "ch40-ssj2", side: "a", cardId: "hero-base", toCardId: "hero-ssj2",
    trigger: { type: "turn", turn: 2 }, label: "¡SUPER SAIYAN 2!",
    text: "★ Sin buscar el pelaje delante de civiles: ¡SUPER SAIYAN 2!" }],
  // SSJ4 solo lejos de Moro, que drena el ki cercano.
  47: [{ id: "ch47-ssj4", side: "a", cardId: "hero-ssj3", toCardId: "hero-ssj4",
    trigger: { type: "turn", turn: 3 }, label: "¡SUPER SAIYAN 4!",
    text: "★ Lejos del drenaje de Moro, pelaje y cola con la voz suya: ¡SUPER SAIYAN 4 controlado!" }],
  83: [{ id: "ch83-saito-ssj", side: "a", cardId: "nino-saito", toCardId: "nino-saito-ssj",
    trigger: { type: "turn", turn: 2 }, label: "¡SAITO SUPER SAIYAN!",
    text: "★ En la Sala, el pelo de Saito se vuelve dorado: ¡SUPER SAIYAN! Fuera solo serán destellos breves e inestables, sin SSJ2." }],
  104: [{ id: "ch104-lb-fallado", side: "a", cardId: "hero-ssj4", toCardId: "hero-ssj4-lb",
    trigger: { type: "turn", turn: 3 }, label: "¡LIMIT BREAKER FALLADO!",
    text: "★ El SSJ4 rompe su límite un instante… y se apaga. Todavía no: falta pelear por alguien, no contra alguien." }],
  118: [{ id: "ch118-lb", side: "a", cardId: "hero-ssj4", toCardId: "hero-ssj4-lb",
    trigger: { type: "turn", turn: 3 }, label: "¡SSJ4 LIMIT BREAKER!",
    text: "★ Sin ki divino y sin atajos: el SSJ4 rompe su límite por su familia. ¡LIMIT BREAKER!" }],
  146: [{ id: "ch146-saito-ssj", side: "a", cardId: "joven-saito", toCardId: "joven-saito-ssj",
    trigger: { type: "turn", turn: 3 }, label: "¡SUPER SAIYAN!",
    text: "★ Saito deja de contenerse por los suyos: ¡SUPER SAIYAN controlado! Kael asiente, sin retroceder." }],
  147: [{ id: "ch147-saito-ssj2", side: "a", cardId: "joven-saito-ssj", toCardId: "joven-saito-ssj2",
    trigger: { type: "turn", turn: 2 }, label: "¡SAITO SUPER SAIYAN 2!",
    text: "★ Las rocas caen hacia el camino y Saito se interpone por los suyos: rayos, ki afilado… ¡SUPER SAIYAN 2 protegiendo, no atacando! Kael levanta la mirada." }],
  119: [{ id: "ch119-ojo-arrancado", side: "b", cardId: "gomahra-tercer-ojo", toCardId: "gomahra-monstruo",
    trigger: { type: "hpBelow", ratio: 0.35 }, label: "¡OJO ARRANCADO!", boss: true,
    text: "★ ¡El Tercer Ojo sale de la frente de Gomahra! Contención conseguida: el Ojo se sella aparte y Gomahra vive, destronado." }],
  // Saga 4: transformaciones/fusión solo donde manda el guion.
  177: [{ id: "ch177-naraka-potencial", side: "a", cardId: "naraka", toCardId: "naraka-potencial",
    trigger: { type: "turn", turn: 3 }, label: "¡POTENCIAL DESATADO!",
    text: "★ La piel de Naraka tira a amarillo, el aura blanca estalla con rayos y sus ojos siguen siendo los suyos: ¡POTENCIAL DESATADO!" }],
  179: [{ id: "ch179-nailaro", side: "a", cardId: "nailo-dios", partnerCardId: "escaro",
    toCardId: "nailaro", trigger: { type: "turn", turn: 2 }, label: "¡NAILARO!",
    text: "★ Nailo y Escaro se miran, asienten… ¡y se fusionan en NAILARO, guardián de la Tierra y de Namek!" }],
  189: [{ id: "ch189-hero-god", side: "a", cardId: "hero-ssj4-lb", toCardId: "hero-god",
    trigger: { type: "turn", turn: 3 }, label: "¡DIOS SUPER SAIYAN!",
    text: "★ El lago se aquieta: pelo rojo, aura de fuego tranquilo y ki divino limpio. ¡DIOS SUPER SAIYAN!" }],
  194: [{ id: "ch194-glacier-golden", side: "a", cardId: "glacier-final", toCardId: "glacier-dorado",
    trigger: { type: "turn", turn: 2 }, label: "¡GOLDEN GLACIER!",
    text: "★ El oro de su linaje despierta célula a célula: ¡GOLDEN GLACIER!" }],
  208: [{ id: "ch208-hero-blue", side: "a", cardId: "hero-god", toCardId: "hero-blue",
    trigger: { type: "turn", turn: 2 }, label: "¡SUPER SAIYAN BLUE!",
    text: "★ Solo en la batalla final, el río bajo el hielo rompe la superficie: ¡SUPER SAIYAN BLUE!" }],
  // Black Glacier: SSJ3, Blue Evolution y fusión purificada. La fusión
  // Darkarak del 221 y el UI Señal del 238 ocurren en la narración tras
  // el corte (222 pelea contra Darkarak; 238 ya entra en UI Señal), así
  // que no llevan evento en combate: sería duplicarlos.
  222: [{ id: "ch222-saito-ssj3", side: "a", cardId: "adulto-saito-ssj2", toCardId: "adulto-saito-ssj3",
    trigger: { type: "turn", turn: 3 }, label: "¡SAITO SUPER SAIYAN 3!",
    text: "★ Protegiendo, no presumiendo: la melena crece, los rayos estallan… ¡SUPER SAIYAN 3!" }],
  231: [{ id: "ch231-blue-evo", side: "a", cardId: "hero-blue", toCardId: "hero-blue-evo",
    trigger: { type: "turn", turn: 3 }, label: "¡BLUE EVOLUTION!",
    text: "★ El río se vuelve océano: azul profundo, calma absoluta… ¡BLUE EVOLUTION!" }],
  245: [{ id: "ch245-darkarak-purificado", side: "a", cardId: "darko-purificado", partnerCardId: "narak-purificado",
    toCardId: "darkarak-purificado", trigger: { type: "turn", turn: 2 }, label: "¡DARKARAK PURIFICADO!",
    text: "★ Darko y Narak se fusionan por elección propia, para proteger: ¡DARKARAK PURIFICADO!" }],
};

export const STORY_TOTAL = CHAPTERS.length;
export function chapterById(id: number): Chapter | undefined {
  return CHAPTERS.find((c) => c.id === id);
}

/** Cónyuge según la elección chico/chica: con protagonista chico es Yuna
 *  y con protagonista chica es Yuto, luchador profesional terrícola con el
 *  mismo papel (torneo, boda, padre de Saito). En la historia nunca salen
 *  los dos: el guion está escrito con Yuna y se transforma a Yuto en la
 *  ruta chica (nombre, pronombres, mamá/papá, arte y carta de combate),
 *  sin duplicar al personaje en la ruta contraria. En colección/banners
 *  existen ambas cartas. */
export const SPOUSE_BY_GENDER: Record<
  "chico" | "chica",
  { name: string; cardId: string }
> = {
  chico: { name: "Yuna", cardId: "yuna" },
  chica: { name: "Yuto", cardId: "yuto" },
};
export function spouseCardId(gender: "chico" | "chica"): string {
  return SPOUSE_BY_GENDER[gender].cardId;
}
/** Carta del cónyuge que toca según género; el resto de ids no cambia. */
export function swapSpouseCardId(id: string, gender: "chico" | "chica"): string {
  if (id !== "yuna" && id !== "yuto") return id;
  return spouseCardId(gender);
}
export function spouseFighters(
  fighters: StoryFighter[], gender: "chico" | "chica",
): StoryFighter[] {
  return fighters.map((f) => ({ ...f, cardId: swapSpouseCardId(f.cardId, gender) }));
}
/** Texto de la ruta Yuna leído en ruta Yuto: nombre, pronombres y
 *  mamá/papá de Saito (con protagonista chica, ella es mamá y Yuto papá).
 *  La madre de Yuna/Yuto sigue siendo su madre y no se toca. */
export function renderSpouseText(text: string, gender: "chico" | "chica"): string {
  if (gender === "chico") return text;
  return text
    .replaceAll("campeonato", "CAMPEONATO_TMP")
    .replaceAll("Yuna es mamá", "Yuto es papá")
    .replaceAll("mamá Yuna", "papá Yuto")
    .replaceAll("Una Yuna falsa", "Un Yuto falso")
    .replaceAll("una profesional humana", "un profesional humano")
    .replaceAll("Señora Yuna", "Señor Yuto")
    .replaceAll("La Yuna verdadera", "El Yuto verdadero")
    .replaceAll("Yuna", "Yuto")
    .replaceAll("la campeona", "el campeón")
    .replaceAll("una campeona", "un campeón")
    .replaceAll("campeona", "campeón")
    .replaceAll("Campeona", "Campeón")
    .replaceAll("luchadora", "luchador")
    .replaceAll("Luchadora", "Luchador")
    .replaceAll("alumnas", "alumnos")
    .replaceAll("la esposa", "el esposo")
    .replaceAll("una mujer que te ha elegido", "un hombre que te ha elegido")
    .replaceAll("Yuto: humana,", "Yuto: humano,")
    .replaceAll("con ella cerca", "con él cerca")
    .replaceAll("detrás de ella sin convertirlo", "detrás de él sin convertirlo")
    .replaceAll("que ella sostuvo", "que él sostuvo")
    .replaceAll("El público la conoce. El público la adora.",
      "El público lo conoce. El público lo adora.")
    .replaceAll("pelo suelto cayéndole por la espalda", "pelo alborotado")
    .replaceAll("la profesional de pelo suelto", "el profesional de pelo alborotado")
    .replaceAll("El pelo suelto le tapa la cara", "El flequillo le tapa la cara")
    .replaceAll("Lleva el pelo suelto, como siempre", "Lleva el pelo alborotado, como siempre")
    .replaceAll("Pelo suelto, guardia alta", "Pelo alborotado, guardia alta")
    .replaceAll("¿Enfadada de verdad?", "¿Enfadado de verdad?")
    .replaceAll("Enfadada de deportista", "Enfadado de deportista")
    .replaceAll("un {companero} de entrenamiento", "una {companero} de entrenamiento")
    .replaceAll("una humana profesional", "un humano profesional")
    .replaceAll("leyenda saiyan del planeta", "leyenda saiyana del planeta")
    .replaceAll("en cuanto ella toca el suelo", "en cuanto él toca el suelo")
    .replaceAll("estoy enfadada", "estoy enfadado")
    .replaceAll("una cría enfadada", "un crío enfadado")
    .replaceAll("conocerme entera", "conocerme entero")
    // Saito: mamá es la protagonista y papá es Yuto.
    .replaceAll("yo soy tu mamá. La que te va a enseñar",
      "yo soy tu papá. El que te va a enseñar")
    .replaceAll("yo soy mamá y {hero} es tu {padre}",
      "yo soy papá y {hero} es tu {padre}")
    .replaceAll("cuida a mamá", "cuida a papá")
    .replaceAll("mamá me da agua", "papá me da agua")
    .replaceAll("en mamá, en estar en casa", "en papá, en estar en casa")
    .replaceAll("Son como las tuyas, mamá", "Son como las tuyas, papá")
    .replaceAll("Guardia compartida, mamá", "Guardia compartida, papá")
    .replaceAll("¡Protejo, mamá!", "¡Protejo, papá!")
    .replaceAll("Entendido, mamá. Primero abrazo", "Entendido, papá. Primero abrazo")
    .replaceAll("Entendido, mamá.", "Entendido, papá.")
    .replaceAll("tu madre", "tu padre")
    .replaceAll("abrázala primero", "abrázalo primero")
    .replaceAll("corre directo a su madre", "corre directo a su padre")
    .replaceAll("botas de su madre", "botas de su padre")
    .replaceAll("junto a su madre", "junto a su padre")
    .replaceAll("su madre marca el camino", "su padre marca el camino")
    .replaceAll("contenido por su madre", "contenido por su padre")
    .replaceAll("su madre le mira", "su padre le mira")
    .replaceAll("vio a su madre cubrir", "vio a su padre cubrir")
    .replaceAll("Mi madre nunca dice", "Mi padre nunca dice")
    .replaceAll("Mi madre dice", "Mi padre dice")
    .replaceAll("no eres mi madre", "no eres mi padre")
    .replaceAll("No toques a mi madre", "No toques a mi padre")
    .replaceAll("Ni a mi madre,", "Ni a mi padre,")
    .replaceAll("la madre con labia", "el padre con labia")
    .replaceAll("la madre reconoce", "el padre reconoce")
    .replaceAll("la madre mira como", "el padre mira como")
    .replaceAll("CAMPEONATO_TMP", "campeonato");
}

/** Renderiza los tokens de género del guion según la elección chico/chica
 *  y el nombre del jugador. Nunca aparecen barras de género en pantalla:
 *  aparece la palabra que toca. */
export function renderStoryText(
  text: string, heroName: string | null, gender: "chico" | "chica",
): string {
  const chica = gender === "chica";
  return renderSpouseText(text, gender)
    .replaceAll("{art} {ultimo}", chica ? "la última" : "el último")
    .replaceAll("{hero}", chica ? "Shara" : "Shion")
    .replaceAll("{art}", chica ? "la" : "el")
    .replaceAll("{pron}", chica ? "ella" : "él")
    .replaceAll("{hijo}", chica ? "hija" : "hijo")
    .replaceAll("{nieto}", chica ? "nieta" : "nieto")
    .replaceAll("{ultimo}", chica ? "la última" : "el último")
    .replaceAll("{cansado}", chica ? "cansada" : "cansado")
    .replaceAll("{solo}", chica ? "sola" : "solo")
    .replaceAll("{saiyan}", chica ? "saiyana" : "saiyan")
    .replaceAll("{padre}", chica ? "mamá" : "papá")
    .replaceAll("{distraido}", chica ? "distraída" : "distraído")
    .replaceAll("{furioso}", chica ? "furiosa" : "furioso")
    .replaceAll("{heroe}", chica ? "heroína" : "héroe")
    .replaceAll("{subcampeon}", chica ? "subcampeona" : "subcampeón")
    .replaceAll("{amigo}", chica ? "amiga" : "amigo")
    .replaceAll("{terco}", chica ? "terca" : "terco")
    .replaceAll("{rodeado}", chica ? "rodeada" : "rodeado")
    .replaceAll("{companero}", chica ? "compañera" : "compañero")
    .replaceAll("{contenido}", chica ? "contenida" : "contenido")
    .replaceAll("{orgulloso}", chica ? "orgullosa" : "orgulloso")
    .replaceAll("{listo}", chica ? "lista" : "listo")
    .replaceAll("{mismo}", chica ? "misma" : "mismo")
    .replaceAll("{preparado}", chica ? "preparada" : "preparado")
    .replaceAll("{vivo}", chica ? "viva" : "vivo")
    .replaceAll("{elegido}", chica ? "elegida" : "elegido")
    .replaceAll("{seguro}", chica ? "segura" : "seguro")
    .replaceAll("{conyuge}", chica ? "Yuto" : "Yuna")
    .replaceAll("{conyugePron}", chica ? "él" : "ella")
    .replaceAll("{conyugeTitulo}", chica ? "marido" : "esposa");
}
