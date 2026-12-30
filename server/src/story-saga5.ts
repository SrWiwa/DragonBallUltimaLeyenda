// Saga 5 — Black Glacier (capítulos 211-248).
// Saito adulto y Noa, Glacier recluta tsufurus y namekianos, SSJ3 contra
// Darkarak, Hatchi, Blue, Golden Glacier, Merus y Blue Evolution, Black
// Glacier mata a Kael, Ultra Instinto Señal, purificación con Shenlong,
// Hatchi escapa con ADN saiyan, reino saiyan en el desierto y teaser de
// Biru ante el despertar de los Dioses Destructores Desertados (sin
// meterlos: son de otra saga). Sin referencias meta en la narrativa.
import type { Chapter } from "./story";
import type { StoryScene } from "./story-saga1-dialogue";

export const CHAPTERS_SAGA5: Chapter[] = [
 {
  "id": 211,
  "title": "La chica de la biblioteca",
  "arc": 22,
  "arcTitle": "La estudiante y el reclutador",
  "kind": "Historia",
  "level": 161,
  "scene": "capital",
  "sceneName": "Universidad de la Capital",
  "team": [],
  "enemies": [],
  "rewardStones": 240,
  "rewardZeni": 60000,
  "grantCards": [
   "noa"
  ],
  "noBattle": true
 },
 {
  "id": 212,
  "title": "Café y ki contenido",
  "arc": 22,
  "arcTitle": "La estudiante y el reclutador",
  "kind": "Historia",
  "level": 162,
  "scene": "capital",
  "sceneName": "Cafetería junto a la universidad",
  "team": [],
  "enemies": [],
  "rewardStones": 244,
  "rewardZeni": 61500,
  "grantCards": [],
  "noBattle": true
 },
 {
  "id": 213,
  "title": "El planeta de los tsufurus",
  "arc": 22,
  "arcTitle": "La estudiante y el reclutador",
  "kind": "Historia",
  "level": 163,
  "scene": "vacio",
  "sceneName": "Un planeta sin nombre",
  "team": [],
  "enemies": [],
  "rewardStones": 248,
  "rewardZeni": 63000,
  "grantCards": [],
  "noBattle": true
 },
 {
  "id": 214,
  "title": "Un examen y una alarma",
  "arc": 22,
  "arcTitle": "La estudiante y el reclutador",
  "kind": "Combate",
  "level": 163,
  "scene": "capital",
  "sceneName": "Universidad de la Capital",
  "team": [
   {
    "cardId": "adulto-saito",
    "level": 163
   },
   {
    "cardId": "aka-kaioken",
    "level": 163
   },
   {
    "cardId": "nailo-orange",
    "level": 163
   },
   {
    "cardId": "lapis-super",
    "level": 163
   }
  ],
  "enemies": [
   {
    "cardId": "soldado-raso-glacier",
    "level": 159
   },
   {
    "cardId": "soldado-raso-glacier",
    "level": 159
   },
   {
    "cardId": "vexal",
    "level": 162,
    "boss": true
   }
  ],
  "rewardStones": 252,
  "rewardZeni": 64500,
  "grantCards": []
 },
 {
  "id": 215,
  "title": "Lo que Noa vio",
  "arc": 22,
  "arcTitle": "La estudiante y el reclutador",
  "kind": "Historia",
  "level": 164,
  "scene": "capital",
  "sceneName": "Parque de la Capital",
  "team": [],
  "enemies": [],
  "rewardStones": 256,
  "rewardZeni": 66000,
  "grantCards": [],
  "noBattle": true
 },
 {
  "id": 216,
  "title": "Namekianos en la Tierra",
  "arc": 22,
  "arcTitle": "La estudiante y el reclutador",
  "kind": "Combate",
  "level": 165,
  "scene": "namek",
  "sceneName": "Ruinas junto al lago",
  "team": [
   {
    "cardId": "adulto-saito-ssj",
    "level": 165
   },
   {
    "cardId": "nailo-orange",
    "level": 165
   },
   {
    "cardId": "naraka",
    "level": 165
   },
   {
    "cardId": "aka-kaioken",
    "level": 165
   }
  ],
  "enemies": [
   {
    "cardId": "darko",
    "level": 166
   },
   {
    "cardId": "narak",
    "level": 168,
    "boss": true
   },
   {
    "cardId": "soldado-raso-glacier",
    "level": 165
   },
   {
    "cardId": "soldado-raso-glacier",
    "level": 165
   }
  ],
  "rewardStones": 260,
  "rewardZeni": 67500,
  "grantCards": []
 },
 {
  "id": 217,
  "title": "Tsufurus en la costa",
  "arc": 22,
  "arcTitle": "La estudiante y el reclutador",
  "kind": "Combate",
  "level": 165,
  "scene": "playa",
  "sceneName": "Costa de la Capital",
  "team": [
   {
    "cardId": "adulto-saito-ssj",
    "level": 165
   },
   {
    "cardId": "lapis-super",
    "level": 165
   },
   {
    "cardId": "rudo-super",
    "level": 165
   },
   {
    "cardId": "kaito-kaioken",
    "level": 165
   }
  ],
  "enemies": [
   {
    "cardId": "giran",
    "level": 161
   },
   {
    "cardId": "tsura",
    "level": 164,
    "boss": true
   }
  ],
  "rewardStones": 264,
  "rewardZeni": 69000,
  "grantCards": [
   "giran",
   "tsura"
  ]
 },
 {
  "id": 218,
  "title": "La calma antes",
  "arc": 22,
  "arcTitle": "La estudiante y el reclutador",
  "kind": "Historia",
  "level": 166,
  "scene": "casa",
  "sceneName": "Casa de Saito",
  "team": [],
  "enemies": [],
  "rewardStones": 268,
  "rewardZeni": 70500,
  "grantCards": [],
  "noBattle": true
 },
 {
  "id": 219,
  "title": "Avisos en tres ciudades",
  "arc": 23,
  "arcTitle": "Sombras en la Tierra",
  "kind": "Combate",
  "level": 167,
  "scene": "ciudad",
  "sceneName": "Capital, distrito del puerto",
  "team": [
   {
    "cardId": "adulto-saito-ssj2",
    "level": 167
   },
   {
    "cardId": "aka-kaioken",
    "level": 167
   },
   {
    "cardId": "nasu-ssj",
    "level": 167
   },
   {
    "cardId": "zuke-ssj",
    "level": 167
   },
   {
    "cardId": "hero-god",
    "level": 167
   }
  ],
  "enemies": [
   {
    "cardId": "soldado-raso-glacier",
    "level": 163
   },
   {
    "cardId": "soldado-raso-glacier",
    "level": 163
   },
   {
    "cardId": "soldado-raso-glacier",
    "level": 163
   },
   {
    "cardId": "bront",
    "level": 163
   },
   {
    "cardId": "vexal",
    "level": 166,
    "boss": true
   }
  ],
  "rewardStones": 272,
  "rewardZeni": 72000,
  "grantCards": []
 },
 {
  "id": 220,
  "title": "El laboratorio de Hatchi",
  "arc": 23,
  "arcTitle": "Sombras en la Tierra",
  "kind": "Combate",
  "level": 168,
  "scene": "laboratorio",
  "sceneName": "Instalación tsufuru oculta",
  "team": [
   {
    "cardId": "adulto-saito-ssj2",
    "level": 168
   },
   {
    "cardId": "lapis-rudo",
    "level": 168
   },
   {
    "cardId": "nailo-orange",
    "level": 168
   }
  ],
  "enemies": [
   {
    "cardId": "tsuon",
    "level": 164
   },
   {
    "cardId": "giran",
    "level": 164
   },
   {
    "cardId": "tsura",
    "level": 167,
    "boss": true
   }
  ],
  "rewardStones": 276,
  "rewardZeni": 73500,
  "grantCards": [
   "tsuon"
  ]
 },
 {
  "id": 221,
  "title": "Darko y Narak, otra vez",
  "arc": 23,
  "arcTitle": "Sombras en la Tierra",
  "kind": "Combate",
  "level": 169,
  "scene": "namek",
  "sceneName": "Ruinas namekianas",
  "team": [
   {
    "cardId": "adulto-saito-ssj2",
    "level": 169
   },
   {
    "cardId": "naraka-potencial",
    "level": 169
   },
   {
    "cardId": "nailo-orange",
    "level": 169
   },
   {
    "cardId": "escaro",
    "level": 169
   }
  ],
  "enemies": [
   {
    "cardId": "darko",
    "level": 168
   },
   {
    "cardId": "narak",
    "level": 172,
    "boss": true
   },
   {
    "cardId": "soldado-raso-glacier",
    "level": 167
   },
   {
    "cardId": "soldado-raso-glacier",
    "level": 167
   }
  ],
  "rewardStones": 280,
  "rewardZeni": 75000,
  "grantCards": []
 },
 {
  "id": 222,
  "title": "Darkarak",
  "arc": 23,
  "arcTitle": "Sombras en la Tierra",
  "kind": "Combate",
  "level": 169,
  "scene": "namek",
  "sceneName": "Ruinas namekianas",
  "team": [
   {
    "cardId": "adulto-saito-ssj2",
    "level": 169
   },
   {
    "cardId": "aka-kaioken",
    "level": 169
   }
  ],
  "enemies": [
   {
    "cardId": "darkarak",
    "level": 172,
    "boss": true
   }
  ],
  "rewardStones": 284,
  "rewardZeni": 76500,
  "grantCards": []
 },
 {
  "id": 223,
  "title": "SSJ3",
  "arc": 23,
  "arcTitle": "Sombras en la Tierra",
  "kind": "Historia",
  "level": 170,
  "scene": "casa",
  "sceneName": "Casa de Saito",
  "team": [],
  "enemies": [],
  "rewardStones": 288,
  "rewardZeni": 78000,
  "grantCards": [
   "adulto-saito-ssj3"
  ],
  "noBattle": true
 },
 {
  "id": 224,
  "title": "La trampa de Hatchi",
  "arc": 23,
  "arcTitle": "Sombras en la Tierra",
  "kind": "Combate",
  "level": 171,
  "scene": "paramo",
  "sceneName": "Valle del refugio",
  "team": [
   {
    "cardId": "adulto-saito-ssj3",
    "level": 171
   },
   {
    "cardId": "aka-kaioken",
    "level": 171
   },
   {
    "cardId": "nasu-ssj",
    "level": 171
   },
   {
    "cardId": "nailaro",
    "level": 171
   },
   {
    "cardId": "lapis-rudo",
    "level": 171
   }
  ],
  "enemies": [
   {
    "cardId": "giran",
    "level": 167
   },
   {
    "cardId": "tsura",
    "level": 167
   },
   {
    "cardId": "tsuon",
    "level": 170,
    "boss": true
   }
  ],
  "rewardStones": 292,
  "rewardZeni": 79500,
  "grantCards": []
 },
 {
  "id": 225,
  "title": "Hatchi contra el SSJ3",
  "arc": 23,
  "arcTitle": "Sombras en la Tierra",
  "kind": "Combate",
  "level": 171,
  "scene": "paramo",
  "sceneName": "Valle del refugio",
  "team": [
   {
    "cardId": "adulto-saito-ssj3",
    "level": 171
   }
  ],
  "enemies": [
   {
    "cardId": "hatchi",
    "level": 167
   }
  ],
  "rewardStones": 296,
  "rewardZeni": 81000,
  "grantCards": [],
  "measurementTurns": 6
 },
 {
  "id": 226,
  "title": "Blue",
  "arc": 23,
  "arcTitle": "Sombras en la Tierra",
  "kind": "Combate",
  "level": 172,
  "scene": "paramo",
  "sceneName": "Valle del refugio",
  "team": [
   {
    "cardId": "hero-blue",
    "level": 172
   },
   {
    "cardId": "adulto-saito-ssj2",
    "level": 172
   },
   {
    "cardId": "aka-kaioken",
    "level": 172
   }
  ],
  "enemies": [
   {
    "cardId": "hatchi",
    "level": 171,
    "boss": true
   },
   {
    "cardId": "giran",
    "level": 168
   },
   {
    "cardId": "tsura",
    "level": 168
   }
  ],
  "rewardStones": 300,
  "rewardZeni": 82500,
  "grantCards": []
 },
 {
  "id": 227,
  "title": "El ejército despierta",
  "arc": 24,
  "arcTitle": "El ejército de Glacier",
  "kind": "Historia",
  "level": 173,
  "scene": "vacio",
  "sceneName": "Órbita de la Tierra",
  "team": [],
  "enemies": [],
  "rewardStones": 304,
  "rewardZeni": 84000,
  "grantCards": [],
  "noBattle": true
 },
 {
  "id": 228,
  "title": "Primera oleada",
  "arc": 24,
  "arcTitle": "El ejército de Glacier",
  "kind": "Combate",
  "level": 174,
  "scene": "ciudad",
  "sceneName": "Capital en evacuación",
  "team": [
   {
    "cardId": "hero-blue",
    "level": 174
   },
   {
    "cardId": "adulto-saito-ssj2",
    "level": 174
   },
   {
    "cardId": "aka-kaioken",
    "level": 174
   },
   {
    "cardId": "nasu-ssj",
    "level": 174
   },
   {
    "cardId": "zuke-ssj",
    "level": 174
   },
   {
    "cardId": "korn-ssj",
    "level": 174
   }
  ],
  "enemies": [
   {
    "cardId": "soldado-raso-glacier",
    "level": 174
   },
   {
    "cardId": "soldado-raso-glacier",
    "level": 174
   },
   {
    "cardId": "vexal",
    "level": 174
   },
   {
    "cardId": "bront",
    "level": 176,
    "boss": true
   },
   {
    "cardId": "capitan-escarcha",
    "level": 174
   },
   {
    "cardId": "granizo",
    "level": 174
   }
  ],
  "rewardStones": 308,
  "rewardZeni": 85500,
  "grantCards": []
 },
 {
  "id": 229,
  "title": "Golden Glacier",
  "arc": 24,
  "arcTitle": "El ejército de Glacier",
  "kind": "Combate",
  "level": 175,
  "scene": "ciudad",
  "sceneName": "Capital, distrito del puerto",
  "team": [
   {
    "cardId": "hero-blue",
    "level": 175
   },
   {
    "cardId": "kael",
    "level": 175
   },
   {
    "cardId": "adulto-saito-ssj3",
    "level": 175
   }
  ],
  "enemies": [
   {
    "cardId": "glacier-dorado",
    "level": 177,
    "boss": true
   },
   {
    "cardId": "vexal",
    "level": 173
   },
   {
    "cardId": "bront",
    "level": 173
   }
  ],
  "rewardStones": 312,
  "rewardZeni": 87000,
  "grantCards": [],
  "measurementTurns": 6
 },
 {
  "id": 230,
  "title": "Después de la derrota",
  "arc": 24,
  "arcTitle": "El ejército de Glacier",
  "kind": "Historia",
  "level": 175,
  "scene": "casa",
  "sceneName": "Casa de Saito",
  "team": [],
  "enemies": [],
  "rewardStones": 316,
  "rewardZeni": 88500,
  "grantCards": [],
  "noBattle": true
 },
 {
  "id": 231,
  "title": "Entrenamiento con Merus",
  "arc": 24,
  "arcTitle": "El ejército de Glacier",
  "kind": "Combate",
  "level": 176,
  "scene": "sala",
  "sceneName": "Sala del Tiempo y el Espacio",
  "team": [
   {
    "cardId": "hero-blue",
    "level": 176
   }
  ],
  "enemies": [
   {
    "cardId": "merus",
    "level": 172
   }
  ],
  "rewardStones": 320,
  "rewardZeni": 90000,
  "grantCards": [],
  "measurementTurns": 6
 },
 {
  "id": 232,
  "title": "La Tierra aguanta",
  "arc": 24,
  "arcTitle": "El ejército de Glacier",
  "kind": "Combate",
  "level": 177,
  "scene": "ciudad",
  "sceneName": "Capital asediada",
  "team": [
   {
    "cardId": "kael",
    "level": 177
   },
   {
    "cardId": "adulto-saito-ssj3",
    "level": 177
   },
   {
    "cardId": "aka-kaioken",
    "level": 177
   },
   {
    "cardId": "nailo-orange",
    "level": 177
   }
  ],
  "enemies": [
   {
    "cardId": "darkarak",
    "level": 176,
    "boss": true
   },
   {
    "cardId": "giran",
    "level": 173
   },
   {
    "cardId": "tsura",
    "level": 173
   },
   {
    "cardId": "tsuon",
    "level": 176
   }
  ],
  "rewardStones": 324,
  "rewardZeni": 91500,
  "grantCards": []
 },
 {
  "id": 233,
  "title": "Blue Evolution",
  "arc": 24,
  "arcTitle": "El ejército de Glacier",
  "kind": "Combate",
  "level": 177,
  "scene": "paramo",
  "sceneName": "Páramo del exterminio",
  "team": [
   {
    "cardId": "hero-blue-evo",
    "level": 177
   },
   {
    "cardId": "kael",
    "level": 177
   }
  ],
  "enemies": [
   {
    "cardId": "glacier-dorado",
    "level": 173
   }
  ],
  "rewardStones": 328,
  "rewardZeni": 93000,
  "grantCards": []
 },
 {
  "id": 234,
  "title": "El precio de perdonar",
  "arc": 24,
  "arcTitle": "El ejército de Glacier",
  "kind": "Historia",
  "level": 178,
  "scene": "vacio",
  "sceneName": "Un planeta sin nombre",
  "team": [],
  "enemies": [],
  "rewardStones": 332,
  "rewardZeni": 94500,
  "grantCards": [],
  "noBattle": true
 },
 {
  "id": 235,
  "title": "Black Glacier",
  "arc": 25,
  "arcTitle": "Black Glacier",
  "kind": "Historia",
  "level": 179,
  "scene": "vacio",
  "sceneName": "Órbita de la Tierra",
  "team": [],
  "enemies": [],
  "rewardStones": 336,
  "rewardZeni": 96000,
  "grantCards": [],
  "noBattle": true
 },
 {
  "id": 236,
  "title": "Evolution y Kael contra Black",
  "arc": 25,
  "arcTitle": "Black Glacier",
  "kind": "Combate",
  "level": 180,
  "scene": "paramo",
  "sceneName": "Páramo del exterminio",
  "team": [
   {
    "cardId": "hero-blue-evo",
    "level": 180
   },
   {
    "cardId": "kael",
    "level": 180
   }
  ],
  "enemies": [
   {
    "cardId": "glacier-black",
    "level": 176
   }
  ],
  "rewardStones": 340,
  "rewardZeni": 97500,
  "grantCards": [],
  "measurementTurns": 6
 },
 {
  "id": 237,
  "title": "La muerte de Kael",
  "arc": 25,
  "arcTitle": "Black Glacier",
  "kind": "Historia",
  "level": 181,
  "scene": "paramo",
  "sceneName": "Páramo del exterminio",
  "team": [],
  "enemies": [],
  "rewardStones": 344,
  "rewardZeni": 99000,
  "grantCards": [],
  "noBattle": true
 },
 {
  "id": 238,
  "title": "Ultra Instinto Señal",
  "arc": 25,
  "arcTitle": "Black Glacier",
  "kind": "Combate",
  "level": 181,
  "scene": "paramo",
  "sceneName": "Páramo del exterminio",
  "team": [
   {
    "cardId": "hero-ui-sign",
    "level": 181
   },
   {
    "cardId": "adulto-saito-ssj3",
    "level": 181
   }
  ],
  "enemies": [
   {
    "cardId": "glacier-black",
    "level": 177
   }
  ],
  "rewardStones": 348,
  "rewardZeni": 100500,
  "grantCards": []
 },
 {
  "id": 239,
  "title": "La batalla del páramo",
  "arc": 25,
  "arcTitle": "Black Glacier",
  "kind": "Combate",
  "level": 182,
  "scene": "paramo",
  "sceneName": "Páramo del exterminio",
  "team": [
   {
    "cardId": "adulto-saito-ssj3",
    "level": 182
   },
   {
    "cardId": "aka-kaioken",
    "level": 182
   },
   {
    "cardId": "nasu-ssj",
    "level": 182
   },
   {
    "cardId": "zuke-ssj",
    "level": 182
   },
   {
    "cardId": "korn-ssj",
    "level": 182
   },
   {
    "cardId": "nailo-orange",
    "level": 182
   }
  ],
  "enemies": [
   {
    "cardId": "giran",
    "level": 178
   },
   {
    "cardId": "tsura",
    "level": 178
   },
   {
    "cardId": "tsuon",
    "level": 178
   },
   {
    "cardId": "darkarak",
    "level": 181,
    "boss": true
   },
   {
    "cardId": "soldado-raso-glacier",
    "level": 178
   },
   {
    "cardId": "soldado-raso-glacier",
    "level": 178
   }
  ],
  "rewardStones": 352,
  "rewardZeni": 102000,
  "grantCards": []
 },
 {
  "id": 240,
  "title": "El fin de Black Glacier",
  "arc": 25,
  "arcTitle": "Black Glacier",
  "kind": "Combate",
  "level": 183,
  "scene": "paramo",
  "sceneName": "Páramo del exterminio",
  "team": [
   {
    "cardId": "hero-ui-sign",
    "level": 183
   },
   {
    "cardId": "adulto-saito-ssj3",
    "level": 183
   }
  ],
  "enemies": [
   {
    "cardId": "glacier-black",
    "level": 183,
    "boss": true
   }
  ],
  "rewardStones": 356,
  "rewardZeni": 103500,
  "grantCards": []
 },
 {
  "id": 241,
  "title": "Kael",
  "arc": 25,
  "arcTitle": "Black Glacier",
  "kind": "Historia",
  "level": 183,
  "scene": "casa",
  "sceneName": "Casa de Saito",
  "team": [],
  "enemies": [],
  "rewardStones": 360,
  "rewardZeni": 105000,
  "grantCards": [],
  "noBattle": true
 },
 {
  "id": 242,
  "title": "El deseo",
  "arc": 25,
  "arcTitle": "Black Glacier",
  "kind": "Historia",
  "level": 184,
  "scene": "atalaya",
  "sceneName": "Atalaya de Kami",
  "team": [],
  "enemies": [],
  "rewardStones": 364,
  "rewardZeni": 106500,
  "grantCards": [
   "darko-purificado",
   "narak-purificado",
   "darkarak-purificado"
  ],
  "noBattle": true
 },
 {
  "id": 243,
  "title": "Hatchi y el ADN",
  "arc": 26,
  "arcTitle": "Después del exterminio",
  "kind": "Historia",
  "level": 185,
  "scene": "laboratorio",
  "sceneName": "Restos del laboratorio tsufuru",
  "team": [],
  "enemies": [],
  "rewardStones": 368,
  "rewardZeni": 108000,
  "grantCards": [],
  "noBattle": true
 },
 {
  "id": 244,
  "title": "Un reino en el desierto",
  "arc": 26,
  "arcTitle": "Después del exterminio",
  "kind": "Historia",
  "level": 186,
  "scene": "paramo",
  "sceneName": "Desierto del sur",
  "team": [],
  "enemies": [],
  "rewardStones": 372,
  "rewardZeni": 109500,
  "grantCards": [],
  "noBattle": true
 },
 {
  "id": 245,
  "title": "Entrenar a los nuevos",
  "arc": 26,
  "arcTitle": "Después del exterminio",
  "kind": "Combate",
  "level": 187,
  "scene": "dojo",
  "sceneName": "Dojo del nuevo reino",
  "team": [
   {
    "cardId": "darko-purificado",
    "level": 187
   },
   {
    "cardId": "narak-purificado",
    "level": 187
   },
   {
    "cardId": "adulto-saito-ssj2",
    "level": 187
   },
   {
    "cardId": "naraka-potencial",
    "level": 187
   }
  ],
  "enemies": [
   {
    "cardId": "nasu-ssj",
    "level": 183
   },
   {
    "cardId": "zuke-ssj",
    "level": 183
   },
   {
    "cardId": "korn-ssj",
    "level": 186,
    "boss": true
   }
  ],
  "rewardStones": 376,
  "rewardZeni": 111000,
  "grantCards": []
 },
 {
  "id": 246,
  "title": "Noa",
  "arc": 26,
  "arcTitle": "Después del exterminio",
  "kind": "Historia",
  "level": 187,
  "scene": "capital",
  "sceneName": "Universidad de la Capital",
  "team": [],
  "enemies": [],
  "rewardStones": 380,
  "rewardZeni": 112500,
  "grantCards": [],
  "noBattle": true
 },
 {
  "id": 247,
  "title": "Lo que Biru ve",
  "arc": 26,
  "arcTitle": "Después del exterminio",
  "kind": "Historia",
  "level": 188,
  "scene": "bills",
  "sceneName": "Planeta de Bills",
  "team": [],
  "enemies": [],
  "rewardStones": 384,
  "rewardZeni": 114000,
  "grantCards": [],
  "noBattle": true
 },
 {
  "id": 248,
  "title": "La última leyenda continúa",
  "arc": 26,
  "arcTitle": "Después del exterminio",
  "kind": "Historia",
  "level": 189,
  "scene": "casa",
  "sceneName": "Casa de Saito",
  "team": [],
  "enemies": [],
  "rewardStones": 388,
  "rewardZeni": 115500,
  "grantCards": [],
  "noBattle": true
 }
];
export const SAGA5_DIALOGUE: Record<number, StoryScene[]> = {
 "211": [
  {
   "title": "Escena 1 — Libros que caen",
   "lines": [
    {
     "speaker": "Narración",
     "text": "Han pasado años desde que el cielo se cerró sobre la Tierra. Saito ya no es el chico que contaba grietas: es un hombre hecho, y aun así sigue llegando tarde a todo lo que no sea una pelea.",
     "art": "adulto-saito"
    },
    {
     "speaker": "Saito",
     "text": "Perdón, perdón… ¿La sala de estudio es por aquí? Me dijeron que si suspendo otra vez me echan, y mi {padre} me mata antes que cualquier villano.",
     "art": "adulto-saito"
    },
    {
     "speaker": "Narración",
     "text": "Una torre de libros se tambalea en la escalera. Saito la sostiene con una mano, sin mirar, como quien sostiene una puerta.",
     "art": "noa"
    },
    {
     "speaker": "Noa",
     "text": "Vale. O eres muy fuerte o esos libros pesan menos de lo que creía. Soy Noa. Estudio biología, y tú acabas de salvar mi tesis y mi dignidad.",
     "art": "noa"
    },
    {
     "speaker": "Saito",
     "text": "Saito. Estudio… lo que me dejan. Y no era para tanto: entreno un poco.",
     "art": "adulto-saito"
    },
    {
     "speaker": "Noa",
     "text": "«Un poco». Claro. La gente que entrena un poco no detiene quince libros con dos dedos.",
     "art": "noa"
    },
    {
     "speaker": "Saito",
     "text": "¿Quince? Pensé que eran doce. ¿Ves? Por eso suspendo matemáticas.",
     "art": "adulto-saito"
    },
    {
     "speaker": "Noa",
     "text": "Te ayudo con matemáticas si me explicas eso de los dos dedos. Trato justo.",
     "art": "noa"
    }
   ]
  },
  {
   "title": "Escena 2 — En casa",
   "lines": [
    {
     "speaker": "{conyuge}",
     "text": "¿Una compañera de estudio? ¿Y te ha invitado a café o se lo has pedido tú con cara de cachorro?",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "¡No es eso! Solo es estudiar. Se llama Noa. Es… normal. Me trata como a una persona normal.",
     "art": "adulto-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Eso, en esta familia, es casi un superpoder. Cuídala, Saito. Y estudia de verdad.",
     "art": "hero-base"
    },
    {
     "speaker": "Saito",
     "text": "Sí, {padre}. Aunque no prometo aprobar a la primera.",
     "art": "adulto-saito"
    },
    {
     "speaker": "Narración",
     "text": "Esa noche Saito sonríe mirando el techo. En otro rincón de la galaxia, alguien que no sonríe desde hace años abre los ojos en la oscuridad de un páramo.",
     "art": "adulto-saito"
    },
    {
     "speaker": "Glacier",
     "text": "Kael me dejó vivir. Me dejó vivir… como se deja vivir a un insecto que ya no merece ni el pisotón.",
     "art": "glacier-final"
    },
    {
     "speaker": "Glacier",
     "text": "Es el momento del exterminio. Y esta vez no vendré solo.",
     "art": "glacier-final"
    }
   ]
  }
 ],
 "212": [
  {
   "title": "Escena 1 — Matemáticas",
   "lines": [
    {
     "speaker": "Noa",
     "text": "Si x vale tres, no puede valer también siete, Saito. Las matemáticas no son tan flexibles como tú.",
     "art": "noa"
    },
    {
     "speaker": "Saito",
     "text": "En mi familia x ha valido tres cosas a la vez. Pero vale, lo intento a tu manera.",
     "art": "adulto-saito"
    },
    {
     "speaker": "Noa",
     "text": "¿Tu familia es de esas que salen en las noticias cuando el cielo hace cosas raras?",
     "art": "noa"
    },
    {
     "speaker": "Saito",
     "text": "…A veces. ¿Te da miedo?",
     "art": "adulto-saito"
    },
    {
     "speaker": "Noa",
     "text": "Me da curiosidad. El miedo viene después, si me mientes. No me mientas y estamos bien.",
     "art": "noa"
    },
    {
     "speaker": "Saito",
     "text": "Trato. Aunque hay cosas que ni yo sé explicar sin que suenen a locura.",
     "art": "adulto-saito"
    },
    {
     "speaker": "Noa",
     "text": "Empieza por las que sí sabes. Por ejemplo: ¿por qué miras la puerta cada diez segundos?",
     "art": "noa"
    },
    {
     "speaker": "Saito",
     "text": "Costumbre. En mi casa, si algo entra sin avisar, suele querer matarnos.",
     "art": "adulto-saito"
    }
   ]
  },
  {
   "title": "Escena 2 — Reclutando en el páramo",
   "lines": [
    {
     "speaker": "Narración",
     "text": "Glacier recorre los restos de su viejo ejército como quien revisa una tumba que piensa reabrir.",
     "art": "glacier-final"
    },
    {
     "speaker": "Glacier",
     "text": "Soldados rasos, oficiales caídos, cuentas pendientes. Todo el que odie a los saiyans o tema quedarse sin mundo tendrá un sitio a mi lado.",
     "art": "glacier-final"
    },
    {
     "speaker": "Narración",
     "text": "Dos sombras namekianas escuchan desde las ruinas. Darko y Narak, vivos, separados y sin amo desde que Morgana cayó.",
     "art": "darko"
    },
    {
     "speaker": "Darko",
     "text": "¿Nos ofreces venganza, Glacier? Morgana nos creó para obedecer. No cambiamos una cadena por otra.",
     "art": "darko"
    },
    {
     "speaker": "Glacier",
     "text": "Os ofrezco lo que Morgana nunca os dio: elegir. Pelead conmigo y seréis temidos por vuestro nombre, no por el suyo.",
     "art": "glacier-final"
    },
    {
     "speaker": "Narak",
     "text": "Suena bonito. Las cadenas bonitas siguen siendo cadenas, pero… escucha, Darko. Al menos este nos mira a la cara.",
     "art": "narak"
    },
    {
     "speaker": "Darko",
     "text": "Lo pensaremos. Y si nos usas como carne de cañón, te arrancamos la cola y te la hacemos tragar.",
     "art": "darko"
    },
    {
     "speaker": "Glacier",
     "text": "Trato justo. Pensadlo deprisa: el exterminio no espera a nadie.",
     "art": "glacier-final"
    }
   ]
  }
 ],
 "213": [
  {
   "title": "Escena 1 — Conquista",
   "lines": [
    {
     "speaker": "Narración",
     "text": "Glacier no conquista el planeta en un día. Lo hace en una tarde, y deja que los tsufurus que lo habitan vean exactamente cuánto tarda. Frente a él, Giran, Tsura y Tsuon, tres voces de su pueblo, lo escuchan sin arrodillarse.",
     "art": "glacier-final"
    },
    {
     "speaker": "Glacier",
     "text": "Vuestro pueblo fue exterminado por los saiyans una vez. Yo os doy armas, naves y un enemigo común. A cambio, vuestra ciencia pelea para mí.",
     "art": "glacier-final"
    },
    {
     "speaker": "Giran",
     "text": "Los tsufurus no servimos a nadie, Glacier. Pero odiamos a los saiyans más de lo que te tememos a ti.",
     "art": "giran"
    },
    {
     "speaker": "Tsura",
     "text": "Habla por ti, Giran. Yo quiero ver a un saiyan suplicar. Si tu guerra me da eso, mi laboratorio es tuyo.",
     "art": "tsura"
    },
    {
     "speaker": "Tsuon",
     "text": "Y yo quiero que recuerden nuestro nombre cuando el cielo arda. Tsuon. Que lo aprendan antes de morir.",
     "art": "tsuon"
    },
    {
     "speaker": "Narración",
     "text": "Entre las sombras del laboratorio, una figura conocida sonríe. Hatchi, el tsufur que odia a todos los saiyans, ha encontrado por fin una guerra a su medida.",
     "art": "hatchi"
    },
    {
     "speaker": "Hatchi",
     "text": "Glacier quiere exterminar a quien se oponga. Yo solo quiero a los saiyans. Nuestros caminos se cruzan… de momento.",
     "art": "hatchi"
    },
    {
     "speaker": "Glacier",
     "text": "De momento basta. Preparad vuestros guerreros. La Tierra será el primer aviso.",
     "art": "glacier-final"
    }
   ]
  },
  {
   "title": "Escena 2 — Señales",
   "lines": [
    {
     "speaker": "Merus",
     "text": "{hero}, la Patrulla ha detectado movimientos en tres sectores. Naves sin bandera y un ki que conoces demasiado bien.",
     "art": "merus"
    },
    {
     "speaker": "{hero}",
     "text": "Glacier. Llevaba años callado. Sabía que el silencio no era paz.",
     "art": "hero-base"
    },
    {
     "speaker": "Kael",
     "text": "Lo dejé vivir porque proteger no es venganza. Si vuelve a por todos, lo pararemos. Sin convertirnos en él.",
     "art": "kael"
    },
    {
     "speaker": "{hero}",
     "text": "Kael… a veces proteger sin matar sale caro.",
     "art": "hero-base"
    },
    {
     "speaker": "Kael",
     "text": "Lo sé. Aun así es lo que somos. Si dejamos de serlo, Glacier ya ha ganado.",
     "art": "kael"
    },
    {
     "speaker": "Narración",
     "text": "En la Capital, Saito cierra un libro y mira por la ventana. Noa le golpea suavemente la frente con un lápiz.",
     "art": "hero-base"
    },
    {
     "speaker": "Noa",
     "text": "Eh. Tierra llamando a Saito. Si vas a salvar el mundo, primero aprueba este examen.",
     "art": "noa"
    }
   ]
  }
 ],
 "214": [
  {
   "title": "Escena 1 — Antes del examen",
   "lines": [
    {
     "speaker": "Noa",
     "text": "Respira. Es un examen, no el fin del mundo.",
     "art": "noa"
    },
    {
     "speaker": "Saito",
     "text": "El fin del mundo lo he visto. Esto es peor: aquí no puedo pegar puñetazos a las preguntas.",
     "art": "adulto-saito"
    },
    {
     "speaker": "Narración",
     "text": "La alarma de la universidad suena antes de que repartan los folios. No es un simulacro: hay ki hostil sobre el campus.",
     "art": "adulto-saito"
    },
    {
     "speaker": "Saito",
     "text": "Noa, sal con los demás. Por la escalera de atrás, sin correr, y no mires arriba.",
     "art": "adulto-saito"
    },
    {
     "speaker": "Noa",
     "text": "¿Y tú qué vas a hacer?",
     "art": "noa"
    },
    {
     "speaker": "Saito",
     "text": "Lo de mi familia. Pero vuelvo. Te lo prometo, y en mi casa las promesas se cumplen.",
     "art": "adulto-saito"
    }
   ]
  },
  {
   "title": "Escena 2 — Soldados sin bandera",
   "lines": [
    {
     "speaker": "Aka",
     "text": "¡Saito! Soldados de Glacier, pero sin insignias. Nailo, en su forma naranja, y Lapis, en su forma súper, cubren las salidas. Esto es un aviso, no una invasión.",
     "art": "aka-kaioken"
    },
    {
     "speaker": "Vexal",
     "text": "Un aviso con fuego real, niña. Soy Vexal, oficial de Glacier, y vengo a saludar a los saiyans de la Tierra.",
     "art": "vexal"
    },
    {
     "speaker": "Saito",
     "text": "Pues salúdale de mi parte: que venga él, si se atreve.",
     "art": "adulto-saito"
    },
    {
     "speaker": "Narración",
     "text": "El combate es breve y feo: Aka, con el Kaio-ken encendido, y Saito contienen a Vexal y sus soldados entre aulas vacías y cristales rotos. Los soldados se retiran en cuanto han medido la respuesta.",
     "art": "adulto-saito"
    },
    {
     "speaker": "Noa",
     "text": "Has vuelto. Con la camisa rota y cara de «no era para tanto».",
     "art": "noa"
    },
    {
     "speaker": "Saito",
     "text": "Era para tanto. Pero estoy bien. ¿Y el examen?",
     "art": "adulto-saito"
    },
    {
     "speaker": "Noa",
     "text": "Suspendido por invasión alienígena. Creo que es la mejor excusa de la historia de esta universidad.",
     "art": "noa"
    }
   ]
  }
 ],
 "215": [
  {
   "title": "Escena 1 — La verdad a medias",
   "lines": [
    {
     "speaker": "Noa",
     "text": "Te vi volar, Saito. Y vi a tu amiga lanzar fuego por las manos. Así que nada de «entreno un poco».",
     "art": "noa"
    },
    {
     "speaker": "Saito",
     "text": "Soy medio saiyan. Mi familia protege este planeta desde antes de que yo naciera. No te lo conté porque… quería ser normal contigo un rato.",
     "art": "adulto-saito"
    },
    {
     "speaker": "Noa",
     "text": "¿Y ahora?",
     "art": "noa"
    },
    {
     "speaker": "Saito",
     "text": "Ahora quiero que lo sepas todo y aun así te quedes. Si quieres irte, lo entiendo. De verdad.",
     "art": "adulto-saito"
    },
    {
     "speaker": "Noa",
     "text": "No me voy. Pero nada de secretos que me pongan en peligro. Si viene algo a por ti, quiero saberlo antes de que rompa la ventana.",
     "art": "noa"
    },
    {
     "speaker": "Saito",
     "text": "Trato. Aunque mi {padre} va a querer conocerte y eso sí que da miedo.",
     "art": "adulto-saito"
    },
    {
     "speaker": "Noa",
     "text": "Tu {padre} me da menos miedo que tus matemáticas. Vamos paso a paso, Saito.",
     "art": "noa"
    }
   ]
  },
  {
   "title": "Escena 2 — Cena en casa",
   "lines": [
    {
     "speaker": "{conyuge}",
     "text": "Noa, come. En esta casa, quien se sienta a la mesa ya es familia hasta que demuestre lo contrario.",
     "art": "yuna"
    },
    {
     "speaker": "Noa",
     "text": "Gracias. Saito habla de ustedes como si fueran héroes de leyenda.",
     "art": "noa"
    },
    {
     "speaker": "{hero}",
     "text": "Somos gente que no sabe rendirse. La leyenda viene después, si viene.",
     "art": "hero-base"
    },
    {
     "speaker": "Kael",
     "text": "Y a veces ni eso. Soy Kael, por cierto. Bienvenida, Noa. Si Glacier vuelve, esta casa es el sitio más seguro y el más peligroso de la Tierra.",
     "art": "kael"
    },
    {
     "speaker": "Noa",
     "text": "Entonces me quedo cerca. Alguien tiene que recordarles que hay exámenes, cenas y vida normal.",
     "art": "noa"
    },
    {
     "speaker": "Saito",
     "text": "¿Veis? Os dije que era especial.",
     "art": "adulto-saito"
    },
    {
     "speaker": "{conyuge}",
     "text": "Lo veo, hijo. Lo veo perfectamente.",
     "art": "yuna"
    }
   ]
  }
 ],
 "216": [
  {
   "title": "Escena 1 — Dos sombras",
   "lines": [
    {
     "speaker": "Nailo",
     "text": "Ese ki… Darko y Narak. Están en la Tierra y no vienen a pedir perdón.",
     "art": "nailo-orange"
    },
    {
     "speaker": "Darko",
     "text": "Nailo. El namekiano bueno. Venimos con soldados de Glacier a medir cuánto habéis crecido desde que Morgana cayó.",
     "art": "darko"
    },
    {
     "speaker": "Narak",
     "text": "Y a dejar un recado: Glacier reúne un ejército. Nosotros solo somos la primera página.",
     "art": "narak"
    },
    {
     "speaker": "Saito",
     "text": "Pues la primera página se arranca. Aquí no vais a tocar a nadie.",
     "art": "adulto-saito-ssj"
    },
    {
     "speaker": "Naraka",
     "text": "Nailo, en tu forma naranja, quédate detrás de mí. Aka, con el Kaio-ken encendido, cubre a Saito en Super Saiyan. Estos dos pelean sucio y se ríen mientras lo hacen.",
     "art": "naraka"
    }
   ]
  },
  {
   "title": "Escena 2 — Retirada",
   "lines": [
    {
     "speaker": "Narración",
     "text": "Darko y Narak no buscan ganar: buscan datos. Cada golpe que reciben es una nota en el informe de Glacier.",
     "art": "darko"
    },
    {
     "speaker": "Darko",
     "text": "Suficiente. El chico ha crecido. Glacier querrá saberlo.",
     "art": "darko"
    },
    {
     "speaker": "Narak",
     "text": "Nos vemos pronto, héroes. La próxima vez no vendremos solos.",
     "art": "narak"
    },
    {
     "speaker": "Nailo",
     "text": "Se han ido. Pero han dejado algo en el aire… como si hubieran marcado este sitio.",
     "art": "nailo-orange"
    },
    {
     "speaker": "{hero}",
     "text": "Están probando nuestras defensas. Glacier no va a repetir errores: primero mira, luego golpea.",
     "art": "hero-base"
    },
    {
     "speaker": "Saito",
     "text": "Pues que mire. Cuando venga, nos encontrará despiertos.",
     "art": "adulto-saito"
    }
   ]
  }
 ],
 "217": [
  {
   "title": "Escena 1 — Laboratorios que caminan",
   "lines": [
    {
     "speaker": "Lapis",
     "text": "Señales tecnológicas en la costa. No son naves: son personas con laboratorios encima.",
     "art": "lapis-super"
    },
    {
     "speaker": "Giran",
     "text": "Tsufurus, androide. Aprende la palabra antes de que te desmontemos.",
     "art": "giran"
    },
    {
     "speaker": "Tsura",
     "text": "Queremos muestras de saiyan. Sangre, ki, lo que sea. Hatchi paga bien por datos.",
     "art": "tsura"
    },
    {
     "speaker": "Saito",
     "text": "Hatchi… Así que el viejo odio sigue vivo.",
     "art": "adulto-saito-ssj"
    },
    {
     "speaker": "Rudo",
     "text": "Pues que venga él a pedir muestras. A vosotros os devolvemos en piezas pequeñas.",
     "art": "rudo-super"
    }
   ]
  },
  {
   "title": "Escena 2 — Datos",
   "lines": [
    {
     "speaker": "Narración",
     "text": "Giran y Tsura pierden el combate y ganan lo que vinieron a buscar: lecturas completas del ki de Saito.",
     "art": "tsura"
    },
    {
     "speaker": "Tsura",
     "text": "Perfecto. Hatchi va a adorar estos números.",
     "art": "tsura"
    },
    {
     "speaker": "Kai",
     "text": "Se retiran demasiado contentos para haber perdido. Nos han usado de examen.",
     "art": "kaito-kaioken"
    },
    {
     "speaker": "Saito",
     "text": "Todo el mundo me examina últimamente. Empiezo a echar de menos la universidad.",
     "art": "adulto-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Glacier, tsufurus, namekianos… Está juntando cada odio que quedó suelto. Hay que prepararse en serio.",
     "art": "hero-base"
    }
   ]
  }
 ],
 "218": [
  {
   "title": "Escena 1 — Entrenamiento",
   "lines": [
    {
     "speaker": "Kael",
     "text": "Otra vez, Saito. Sin transformarte. El SSJ2 no es un atajo, es una responsabilidad.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "Llevo años en SSJ2, Kael. ¿Cuándo voy a romper el techo?",
     "art": "adulto-saito"
    },
    {
     "speaker": "Kael",
     "text": "Cuando dejes de buscar el techo y empieces a proteger lo que hay debajo. Así llegó tu SSJ2. Así llegará lo demás.",
     "art": "kael"
    },
    {
     "speaker": "{hero}",
     "text": "Kael tiene razón. Mi Blue llegó protegiendo, no presumiendo. Ten paciencia, hijo.",
     "art": "hero-god"
    },
    {
     "speaker": "Saito",
     "text": "Paciencia. La técnica secreta de la familia.",
     "art": "adulto-saito"
    }
   ]
  },
  {
   "title": "Escena 2 — Una llamada",
   "lines": [
    {
     "speaker": "Noa",
     "text": "¿Mañana estudiamos? He hecho resúmenes de colores. Hasta tú vas a entenderlos.",
     "art": "noa"
    },
    {
     "speaker": "Saito",
     "text": "Mañana. Y Noa… gracias por quedarte.",
     "art": "adulto-saito"
    },
    {
     "speaker": "Noa",
     "text": "Gracias a ti por no mentirme. Ahora duerme, héroe. Que mañana hay examen y, con suerte, ningún alienígena.",
     "art": "noa"
    },
    {
     "speaker": "Narración",
     "text": "Lejos de la Tierra, Glacier observa un mapa de luces. Cada luz es un odio reclutado. Solo falta encenderlas todas a la vez.",
     "art": "glacier-final"
    },
    {
     "speaker": "Glacier",
     "text": "Que empiece el exterminio. Primero, que tiemblen.",
     "art": "glacier-final"
    }
   ]
  }
 ],
 "219": [
  {
   "title": "Escena 1 — Tres frentes",
   "lines": [
    {
     "speaker": "Merus",
     "text": "Tres ataques a la vez en tres ciudades. Glacier quiere dividirnos.",
     "art": "merus"
    },
    {
     "speaker": "{hero}",
     "text": "Pues no nos dividimos: nos multiplicamos. Aka, y Nasu y Zuke en Super Saiyan, con Saito en SSJ2 y conmigo, en Super Saiyan Dios, en el puerto. Las otras dos ciudades aguantan con sus defensores.",
     "art": "hero-god"
    },
    {
     "speaker": "Aka",
     "text": "Como en los viejos tiempos. Solo que ahora el chico manda en su frente.",
     "art": "aka-kaioken"
    },
    {
     "speaker": "Saito",
     "text": "No mando: aguanto. Que nadie toque a los civiles.",
     "art": "adulto-saito-ssj2"
    }
   ]
  },
  {
   "title": "Escena 2 — Oficiales",
   "lines": [
    {
     "speaker": "Bront",
     "text": "Soy Bront, oficial de Glacier. Vexal y nuestros soldados ya han cerrado las salidas, y tú eres el hijo del saiyan: Glacier pagará bien por tu cabeza.",
     "art": "bront"
    },
    {
     "speaker": "Saito",
     "text": "Glacier paga con promesas. Yo pago con puños. A ver quién cobra antes.",
     "art": "adulto-saito-ssj2"
    },
    {
     "speaker": "Narración",
     "text": "Los tres frentes aguantan. Los oficiales se retiran dejando el mismo mensaje en cada ciudad: un círculo de hielo con una grieta en el centro.",
     "art": "adulto-saito-ssj2"
    },
    {
     "speaker": "Nasu",
     "text": "Es una firma. Está diciendo: «sé dónde vivís».",
     "art": "nasu-ssj"
    },
    {
     "speaker": "{hero}",
     "text": "Y nosotros le respondemos: «ven a buscarnos». Pero con la gente a salvo primero.",
     "art": "hero-god"
    }
   ]
  }
 ],
 "220": [
  {
   "title": "Escena 1 — Muestras",
   "lines": [
    {
     "speaker": "Lapis",
     "text": "Aquí procesan las muestras que nos robaron. Ki saiyan en probetas… Hatchi está construyendo algo. Nailo, en tu forma naranja, cubre la puerta. Rudo, a mi lado: si hay pelea, nos fusionamos en el Androide Perfecto.",
     "art": "lapis-super"
    },
    {
     "speaker": "Tsuon",
     "text": "Construyendo el fin de vuestra raza, androide. Cada probeta es un saiyan menos en el futuro.",
     "art": "tsuon"
    },
    {
     "speaker": "Saito",
     "text": "Mi sangre no es vuestra arma. Destruid este sitio conmigo o apartaos.",
     "art": "adulto-saito-ssj2"
    },
    {
     "speaker": "Giran",
     "text": "Ven a por él, chico. Los datos ya viajaron. Esto solo es la cáscara.",
     "art": "giran"
    }
   ]
  },
  {
   "title": "Escena 2 — Cáscara vacía",
   "lines": [
    {
     "speaker": "Narración",
     "text": "El laboratorio arde, pero los servidores ya están vacíos. Hatchi siempre va un paso por delante de su propio odio.",
     "art": "lapis-rudo"
    },
    {
     "speaker": "Tsura",
     "text": "Nos vemos en la guerra, Saito. Trae a tu familia: quiero muestras de todos.",
     "art": "tsura"
    },
    {
     "speaker": "Nailo",
     "text": "Se han ido. Y han dejado las probetas rotas a propósito, para que sepamos que no las necesitan.",
     "art": "nailo-orange"
    },
    {
     "speaker": "Saito",
     "text": "¿Qué está haciendo Hatchi con mi ki?",
     "art": "adulto-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Nada bueno. Cuando Hatchi calla, está afilando algo.",
     "art": "hero-god"
    }
   ]
  }
 ],
 "221": [
  {
   "title": "Escena 1 — Sin amo",
   "lines": [
    {
     "speaker": "Darko",
     "text": "Hemos vuelto, héroes, con soldados de Glacier a la espalda. Esta vez no a medir: a cobraros lo de Morgana.",
     "art": "darko"
    },
    {
     "speaker": "Naraka",
     "text": "Cobrar ¿qué? Saito, quédate con Nailo en su forma naranja y con Escaro. Morgana os hizo y Morgana cayó. Sois libres y elegís esto.",
     "art": "naraka-potencial"
    },
    {
     "speaker": "Narak",
     "text": "Libres para odiar a quien queramos, grandullón. Y os odiamos a vosotros, que tenéis un hogar.",
     "art": "narak"
    },
    {
     "speaker": "Nailo",
     "text": "Podéis tenerlo también. Namek os aceptaría si dejarais de pelear.",
     "art": "nailo-orange"
    },
    {
     "speaker": "Darko",
     "text": "Namek nos miraría como monstruos. Glacier nos mira como armas. Al menos las armas sirven para algo.",
     "art": "darko"
    }
   ]
  },
  {
   "title": "Escena 2 — La decisión",
   "lines": [
    {
     "speaker": "Narración",
     "text": "Acorralados tras perder la pelea, con los soldados de Glacier retirados, Darko y Narak se miraron. No había orden de Morgana ni grito de Glacier: solo dos hermanos de laboratorio eligiendo lo único que conocen.",
     "art": "darkarak"
    },
    {
     "speaker": "Narak",
     "text": "¿Lo hacemos, Darko? Como antes.",
     "art": "narak"
    },
    {
     "speaker": "Darko",
     "text": "Como antes. Juntos somos lo que Morgana temía y Glacier desea.",
     "art": "darko"
    },
    {
     "speaker": "Saito",
     "text": "¡No! ¡No os fusionéis por él!",
     "art": "adulto-saito-ssj2"
    },
    {
     "speaker": "Narración",
     "text": "La asimilación namekiana los une en una sola conciencia. Darkarak abre los ojos, y el lago entero se queda en silencio.",
     "art": "darkarak"
    }
   ]
  }
 ],
 "222": [
  {
   "title": "Escena 1 — Perfección namekiana",
   "lines": [
    {
     "speaker": "Darkarak",
     "text": "Dos odios, un cuerpo. Dos cadenas, una voluntad. Esto es lo que somos cuando nadie nos manda.",
     "art": "darkarak"
    },
    {
     "speaker": "Saito",
     "text": "No. Eso es lo que sois cuando dejáis que el odio mande. ¡Ven!",
     "art": "adulto-saito-ssj2"
    },
    {
     "speaker": "Narración",
     "text": "Darkarak pelea como dos guerreros a la vez: la frialdad de Darko y la furia de Narak en cada golpe. El SSJ2 de Saito empieza a quedarse corto.",
     "art": "darkarak"
    },
    {
     "speaker": "Aka",
     "text": "¡Saito, retrocede! ¡Te está leyendo todos los movimientos! Naraka y Nailo mantienen a la gente lejos: esto es entre vosotros.",
     "art": "aka-kaioken"
    },
    {
     "speaker": "Saito",
     "text": "Si retrocedo, llega a la ciudad. ¡Aguanto aquí!",
     "art": "adulto-saito-ssj2"
    }
   ]
  },
  {
   "title": "Escena 2 — Techo roto",
   "lines": [
    {
     "speaker": "Narración",
     "text": "Saito piensa en Noa cerrando un libro, en su {padre} contando hasta diez, en Kael diciendo «protege lo que hay debajo». Y el techo, por fin, se rompe.",
     "art": "adulto-saito-ssj2"
    },
    {
     "speaker": "Saito",
     "text": "¡¡¡AAAAAH!!! ¡No vais a pasar! ¡Ni vosotros ni Glacier ni nadie!",
     "art": "adulto-saito-ssj3"
    },
    {
     "speaker": "Naraka",
     "text": "El pelo… Saito ha alcanzado el Super Saiyan 3.",
     "art": "naraka-potencial"
    },
    {
     "speaker": "Darkarak",
     "text": "Imposible. El chico… ha roto su límite protegiendo. Como su {padre}.",
     "art": "darkarak"
    },
    {
     "speaker": "Narración",
     "text": "El SSJ3 de Saito no es rabia: es un muro con corazón. Darkarak cae, se separa en dos cuerpos exhaustos y huye antes de que nadie decida su destino.",
     "art": "adulto-saito-ssj3"
    },
    {
     "speaker": "Saito",
     "text": "Lo he hecho… Kael, lo he hecho protegiendo.",
     "art": "adulto-saito"
    }
   ]
  }
 ],
 "223": [
  {
   "title": "Escena 1 — Contarlo",
   "lines": [
    {
     "speaker": "{conyuge}",
     "text": "Super Saiyan 3. Mi hijo. ¿Has comido? Porque con esa melena seguro que gastas el doble.",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "Acabo de romper mi límite y tu primera pregunta es la comida.",
     "art": "adulto-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Es la pregunta correcta. El SSJ3 devora energía, Saito. Úsalo como un escudo, no como una corona.",
     "art": "hero-base"
    },
    {
     "speaker": "Kael",
     "text": "Bien hecho. Y ahora escucha: el poder nuevo atrae enemigos nuevos. Hatchi ya lo sabe.",
     "art": "kael"
    },
    {
     "speaker": "Noa",
     "text": "¿Puedo verlo? La melena, digo. Solo un segundo y sin romper la casa.",
     "art": "noa"
    },
    {
     "speaker": "Saito",
     "text": "Solo para ti. Y si me desmayo, me despiertas con matemáticas.",
     "art": "adulto-saito-ssj3"
    },
    {
     "speaker": "Noa",
     "text": "Trato. …Vale, impresiona. Pero sigues debiéndome un examen aprobado.",
     "art": "noa"
    }
   ]
  },
  {
   "title": "Escena 2 — El informe",
   "lines": [
    {
     "speaker": "Hatchi",
     "text": "SSJ3 confirmado. Darko y Narak lo vieron de cerca y han vuelto contándolo. Las muestras encajan. Glacier, tu ejército tiene un problema nuevo.",
     "art": "hatchi"
    },
    {
     "speaker": "Glacier",
     "text": "Los problemas se exterminan, Hatchi. ¿Puedes con el chico?",
     "art": "glacier-final"
    },
    {
     "speaker": "Hatchi",
     "text": "Puedo con todos los saiyans. Es lo único que sé hacer bien. Prepárame el campo de batalla.",
     "art": "hatchi"
    },
    {
     "speaker": "Glacier",
     "text": "Elige tú el sitio. Quiero que {hero} lo vea caer.",
     "art": "glacier-final"
    }
   ]
  }
 ],
 "224": [
  {
   "title": "Escena 1 — Cebo",
   "lines": [
    {
     "speaker": "Aka",
     "text": "Tres tsufurus en abierto y ni un soldado de Glacier. Nasu, en Super Saiyan, Nailaro y el Androide Perfecto de Lapis y Rudo, con Saito y conmigo: esto huele a trampa.",
     "art": "aka-kaioken"
    },
    {
     "speaker": "Giran",
     "text": "Huele a ciencia, saiyan. Vuestro ki ya está en nuestras máquinas.",
     "art": "giran"
    },
    {
     "speaker": "Saito",
     "text": "Pues que vuestras máquinas aprendan esto: no me rindo.",
     "art": "adulto-saito-ssj3"
    },
    {
     "speaker": "Narración",
     "text": "Cada ataque de Saito alimenta los sensores. Hatchi no quiere ganar este combate: quiere medir el SSJ3 hasta el último vatio.",
     "art": "tsuon"
    }
   ]
  },
  {
   "title": "Escena 2 — Medido",
   "lines": [
    {
     "speaker": "Tsura",
     "text": "Datos completos. Hatchi, el chico es todo tuyo.",
     "art": "tsura"
    },
    {
     "speaker": "Hatchi",
     "text": "Gracias, Tsura. Saito… tu abuelo de elección, tu {padre}, tú. Todos los saiyans caen igual: protegiendo a alguien.",
     "art": "hatchi"
    },
    {
     "speaker": "Saito",
     "text": "Ven y compruébalo, Hatchi.",
     "art": "adulto-saito-ssj3"
    },
    {
     "speaker": "Hatchi",
     "text": "Mañana. Hoy quiero que duermas sabiendo que te he medido entero.",
     "art": "hatchi"
    },
    {
     "speaker": "Narración",
     "text": "Hatchi se retira con sus guerreros. Saito se queda con la melena del SSJ3 y una certeza incómoda: el enemigo ya conoce su techo.",
     "art": "hatchi"
    }
   ]
  }
 ],
 "225": [
  {
   "title": "Escena 1 — El odio paciente",
   "lines": [
    {
     "speaker": "Hatchi",
     "text": "He esperado años, Saito. Cada saiyan que respira es una deuda de mi pueblo.",
     "art": "hatchi"
    },
    {
     "speaker": "Saito",
     "text": "Tu pueblo no te pidió esto, Hatchi. Esto es solo tu odio con laboratorio.",
     "art": "adulto-saito-ssj3"
    },
    {
     "speaker": "Hatchi",
     "text": "Mi odio es lo único que queda de mi pueblo. Y hoy cobra.",
     "art": "hatchi"
    },
    {
     "speaker": "Narración",
     "text": "Hatchi pelea con la precisión de quien ha estudiado cada golpe de Saito en una pantalla. El SSJ3 golpea el aire donde Hatchi ya no está.",
     "art": "hatchi"
    }
   ]
  },
  {
   "title": "Escena 2 — Caída",
   "lines": [
    {
     "speaker": "Narración",
     "text": "El SSJ3 se apaga como una vela en un huracán. Saito cae de rodillas, vacío, y Hatchi levanta la mano para el golpe final.",
     "art": "adulto-saito"
    },
    {
     "speaker": "Hatchi",
     "text": "Un saiyan menos. Y luego tu {padre}. Y luego todos.",
     "art": "hatchi"
    },
    {
     "speaker": "{hero}",
     "text": "¡Aléjate de mi hijo!",
     "art": "hero-blue"
    },
    {
     "speaker": "Narración",
     "text": "El azul del Blue rompe el valle. Hatchi retrocede por primera vez en años, calculando un poder que sus máquinas no midieron.",
     "art": "hero-blue"
    },
    {
     "speaker": "Hatchi",
     "text": "Blue… Mis máquinas no midieron esto. Esto cambia los números.",
     "art": "hatchi"
    }
   ]
  }
 ],
 "226": [
  {
   "title": "Escena 1 — En pie",
   "lines": [
    {
     "speaker": "{hero}",
     "text": "Saito, en SSJ2 y detrás de mí. Aka, cubre el flanco con el Kaio-ken encendido. Hatchi, tu guerra es conmigo.",
     "art": "hero-blue"
    },
    {
     "speaker": "Hatchi",
     "text": "Siempre es con todos vosotros. Giran y Tsura piensan igual: esa es la gracia del exterminio.",
     "art": "hatchi"
    },
    {
     "speaker": "Narración",
     "text": "El Blue no pelea con rabia: pelea con calma de río bajo el hielo. Hatchi, medido y preciso, no encuentra ni una grieta.",
     "art": "hero-blue"
    },
    {
     "speaker": "Saito",
     "text": "{padre}… así que esto es el Blue de verdad.",
     "art": "adulto-saito-ssj2"
    }
   ]
  },
  {
   "title": "Escena 2 — Retirada tsufuru",
   "lines": [
    {
     "speaker": "Hatchi",
     "text": "Retirada. Hoy no. Glacier querrá saber que el Blue es más de lo que medimos.",
     "art": "hatchi"
    },
    {
     "speaker": "Giran",
     "text": "¿Huimos, Hatchi?",
     "art": "giran"
    },
    {
     "speaker": "Hatchi",
     "text": "Vivimos, Giran. Los muertos no exterminan a nadie.",
     "art": "hatchi"
    },
    {
     "speaker": "{hero}",
     "text": "Saito, ¿puedes andar?",
     "art": "hero-blue"
    },
    {
     "speaker": "Saito",
     "text": "Puedo. Y {padre}… gracias. La próxima vez aguanto yo el golpe.",
     "art": "adulto-saito"
    },
    {
     "speaker": "{hero}",
     "text": "La próxima vez lo aguantamos juntos. Así funciona esta familia.",
     "art": "hero-base"
    }
   ]
  }
 ],
 "227": [
  {
   "title": "Escena 1 — Naves",
   "lines": [
    {
     "speaker": "Merus",
     "text": "Cientos de naves, {hero}. Glacier ya no se esconde: viene con todo su ejército y con los tsufurus.",
     "art": "merus"
    },
    {
     "speaker": "{hero}",
     "text": "Y con Darko y Narak. Cada odio que dejó suelto, en una sola flota.",
     "art": "hero-base"
    },
    {
     "speaker": "Kael",
     "text": "Entonces peleamos como siempre: protegiendo a la gente primero y ganando después.",
     "art": "kael"
    },
    {
     "speaker": "{conyuge}",
     "text": "Noa se queda en casa conmigo. Si la Tierra arde, que arda sabiendo que alguien guarda la puerta.",
     "art": "yuna"
    },
    {
     "speaker": "Noa",
     "text": "No pienso esconderme sin hacer nada. Puedo organizar evacuaciones, curas, lo que sea.",
     "art": "noa"
    },
    {
     "speaker": "Saito",
     "text": "Eso es hacer mucho, Noa. Más de lo que crees.",
     "art": "adulto-saito"
    }
   ]
  },
  {
   "title": "Escena 2 — Glacier habla",
   "lines": [
    {
     "speaker": "Glacier",
     "text": "Tierra. Saiyans. Kael. Me dejaste vivir, y ese fue tu error. Vengo a corregirlo.",
     "art": "glacier-final"
    },
    {
     "speaker": "Kael",
     "text": "Te dejé vivir a ti, Glacier. No confundas misericordia con debilidad.",
     "art": "kael"
    },
    {
     "speaker": "Glacier",
     "text": "La misericordia fue tu error. El exterminio será mi respuesta.",
     "art": "glacier-final"
    },
    {
     "speaker": "Narración",
     "text": "Las naves tapan el sol. En la Capital, Noa levanta la vista y, por primera vez, entiende del todo en qué familia se ha metido.",
     "art": "glacier-final"
    }
   ]
  }
 ],
 "228": [
  {
   "title": "Escena 1 — Evacuación",
   "lines": [
    {
     "speaker": "Noa",
     "text": "¡Por aquí! ¡Niños primero, sin correr! Saito, la calle del mercado está despejada.",
     "art": "noa"
    },
    {
     "speaker": "Saito",
     "text": "Eres increíble, ¿lo sabes?",
     "art": "adulto-saito-ssj2"
    },
    {
     "speaker": "Noa",
     "text": "Luego me lo dices. Ahora pelea y vuelve entero.",
     "art": "noa"
    },
    {
     "speaker": "Aka",
     "text": "Primera oleada en el puerto. Soldados rasos con Vexal, Bront, el Capitán Escarcha y Granizo al frente. Nasu, Zuke y Korn, en Super Saiyan, cubren el mercado; {hero}, en Blue, y Saito en SSJ2, conmigo. Glacier nos está probando otra vez.",
     "art": "aka-kaioken"
    }
   ]
  },
  {
   "title": "Escena 2 — Aguantar",
   "lines": [
    {
     "speaker": "Narración",
     "text": "La primera oleada cae, pero nadie celebra: detrás vienen diez más, y el cielo sigue negro de naves.",
     "art": "hero-blue"
    },
    {
     "speaker": "Korn",
     "text": "Esto no es una batalla, es un asedio. Glacier quiere cansarnos.",
     "art": "korn-ssj"
    },
    {
     "speaker": "{hero}",
     "text": "Pues que se canse él mirando. Nadie toca la Capital.",
     "art": "hero-blue"
    },
    {
     "speaker": "Merus",
     "text": "{hero}, detecto un ki enorme en la nave insignia. Glacier no viene en forma final.",
     "art": "merus"
    }
   ]
  }
 ],
 "229": [
  {
   "title": "Escena 1 — Oro",
   "lines": [
    {
     "speaker": "Narración",
     "text": "Glacier desciende dorado, con el oro de su linaje ardiendo célula a célula. El puerto entero contiene la respiración.",
     "art": "glacier-dorado"
    },
    {
     "speaker": "Glacier",
     "text": "Golden Glacier. La forma que Kael humilló una vez. Hoy la humillación cambia de dueño.",
     "art": "glacier-dorado"
    },
    {
     "speaker": "Kael",
     "text": "No te humillé, Glacier. Te perdoné. Si eso te quema, el problema es tu orgullo, no mi misericordia.",
     "art": "kael"
    },
    {
     "speaker": "Glacier",
     "text": "¡Mi orgullo es lo único que me queda! ¡Y hoy lo recupero con vuestra sangre!",
     "art": "glacier-dorado"
    }
   ]
  },
  {
   "title": "Escena 2 — Blue contra oro",
   "lines": [
    {
     "speaker": "Narración",
     "text": "Mientras Saito, en SSJ3, y Kael contienen a Vexal y Bront, el Blue y el oro chocan sobre el puerto. Cada golpe mueve las nubes. Pero Glacier ha entrenado años para este día, y el Blue empieza a ceder.",
     "art": "hero-blue"
    },
    {
     "speaker": "Saito",
     "text": "¡{padre}! ¡Aguanta, voy!",
     "art": "adulto-saito-ssj3"
    },
    {
     "speaker": "{hero}",
     "text": "¡No, Saito! ¡Protege a la gente! ¡Es una orden!",
     "art": "hero-blue"
    },
    {
     "speaker": "Glacier",
     "text": "Qué bonito. El saiyan cae protegiendo, como todos. Como siempre.",
     "art": "glacier-dorado"
    },
    {
     "speaker": "Narración",
     "text": "El golpe final de Golden Glacier apaga el Blue. {hero} cae al agua del puerto, y el ejército entero ruge.",
     "art": "glacier-dorado"
    },
    {
     "speaker": "Kael",
     "text": "¡{hero}! …Glacier, esto no ha terminado.",
     "art": "kael"
    },
    {
     "speaker": "Glacier",
     "text": "Ha terminado por hoy. Que vivan con la derrota. Mañana vuelvo a por el resto.",
     "art": "glacier-dorado"
    }
   ]
  }
 ],
 "230": [
  {
   "title": "Escena 1 — Heridas",
   "lines": [
    {
     "speaker": "{conyuge}",
     "text": "Respira, amor. Estás en casa. Glacier se ha ido… por hoy.",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "Me ganó, {conyuge}. El Blue no bastó. Años entrenando y no bastó.",
     "art": "hero-base"
    },
    {
     "speaker": "Saito",
     "text": "{padre}, no digas eso. Aguantaste solo contra él y su ejército.",
     "art": "adulto-saito"
    },
    {
     "speaker": "Kael",
     "text": "Glacier ganó una batalla, no la guerra. Pero necesitamos algo más que el Blue.",
     "art": "kael"
    },
    {
     "speaker": "Merus",
     "text": "Hay alguien que puede enseñarle ese algo más. Alguien que lleva años observando su ki divino.",
     "art": "merus"
    }
   ]
  },
  {
   "title": "Escena 2 — El ángel",
   "lines": [
    {
     "speaker": "Merus",
     "text": "Soy un ángel, {hero}. No de los que se anuncian con trompetas: de los que entrenan en silencio. Tu Blue tiene un techo, y yo sé dónde está la escalera.",
     "art": "merus"
    },
    {
     "speaker": "{hero}",
     "text": "¿Por qué ahora, Merus? ¿Por qué no antes?",
     "art": "hero-base"
    },
    {
     "speaker": "Merus",
     "text": "Porque antes no lo necesitabas para proteger a nadie. Ahora sí. Y porque hay otra puerta en ti, más silenciosa, que solo se abre cuando el cuerpo deja de pensar.",
     "art": "merus"
    },
    {
     "speaker": "Kael",
     "text": "Ve, {hero}. Yo guardo la Tierra. Y a tu familia.",
     "art": "kael"
    },
    {
     "speaker": "{conyuge}",
     "text": "Vuelve entero. Es lo único que te pido, y sabes que no pido poco.",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "Vuelvo. Y vuelvo con lo que haga falta para que Glacier no toque a nadie más.",
     "art": "hero-base"
    }
   ]
  }
 ],
 "231": [
  {
   "title": "Escena 1 — Calma",
   "lines": [
    {
     "speaker": "Merus",
     "text": "Tu Blue es un río, {hero}. Pero lo empujas como si fuera una avalancha. El Blue Evolution no se empuja: se deja arder sin quemarte.",
     "art": "merus"
    },
    {
     "speaker": "{hero}",
     "text": "Suena fácil cuando lo dice un ángel.",
     "art": "hero-blue"
    },
    {
     "speaker": "Merus",
     "text": "Nada de esto es fácil. Por eso funciona. Pelea conmigo sin contenerte; yo contendré mi poder de ángel. Otra vez: respira, suelta, arde.",
     "art": "merus"
    },
    {
     "speaker": "Narración",
     "text": "Días dentro de la Sala, horas fuera. El azul se oscurece, se concentra, y por primera vez el Blue deja de temblar.",
     "art": "hero-blue"
    }
   ]
  },
  {
   "title": "Escena 2 — La otra puerta",
   "lines": [
    {
     "speaker": "Merus",
     "text": "¿Lo notas? Cuando dejas de pensar en el golpe, tu cuerpo se mueve solo un instante. Eso es una semilla, {hero}. No la fuerces: algún día, cuando no quede nada más, florecerá sola.",
     "art": "merus"
    },
    {
     "speaker": "{hero}",
     "text": "¿Ultra Instinto? Eso es de dioses y de Goku.",
     "art": "hero-blue"
    },
    {
     "speaker": "Merus",
     "text": "Es de quien protege sin pensar en sí mismo. Guárdalo. Hoy basta con el Evolution.",
     "art": "merus"
    },
    {
     "speaker": "Narración",
     "text": "El aura se vuelve azul profundo, casi violeta en los bordes. Blue Evolution: el río convertido en océano.",
     "art": "hero-blue-evo"
    },
    {
     "speaker": "{hero}",
     "text": "Glacier… ahora sí.",
     "art": "hero-blue-evo"
    }
   ]
  }
 ],
 "232": [
  {
   "title": "Escena 1 — Sin {hero}",
   "lines": [
    {
     "speaker": "Kael",
     "text": "{hero} entrena. Nosotros aguantamos. Que nadie cruce esta línea.",
     "art": "kael"
    },
    {
     "speaker": "Darkarak",
     "text": "Giran, Tsura, Tsuon: conmigo. Sin el Blue, sois solo recuerdos de una guerra ganada.",
     "art": "darkarak"
    },
    {
     "speaker": "Saito",
     "text": "Somos la familia que te ganó, Darkarak. Y hoy repetimos.",
     "art": "adulto-saito-ssj3"
    },
    {
     "speaker": "Narración",
     "text": "Kael pelea como un muro con nombre propio, con Saito en SSJ3, Aka con el Kaio-ken encendido y Nailo en su forma naranja cubriendo la línea. Darkarak y los tsufurus no pasan, pero el asedio no afloja.",
     "art": "kael"
    }
   ]
  },
  {
   "title": "Escena 2 — Señal",
   "lines": [
    {
     "speaker": "Merus",
     "text": "Kael, escúchame desde la Sala: dile a Glacier que mire al cielo. {hero} vuelve.",
     "art": "merus"
    },
    {
     "speaker": "Narración",
     "text": "Un ki azul profundo rompe las nubes sobre la Capital. Darkarak, Giran, Tsura y Tsuon se retiran hacia la flota, y el ejército de Glacier, por primera vez, duda.",
     "art": "hero-blue-evo"
    },
    {
     "speaker": "Glacier",
     "text": "Ese ki… No. No puede haber crecido tanto en tan poco tiempo.",
     "art": "glacier-dorado"
    },
    {
     "speaker": "{hero}",
     "text": "Glacier. Terminemos esto lejos de la gente.",
     "art": "hero-blue-evo"
    }
   ]
  }
 ],
 "233": [
  {
   "title": "Escena 1 — Océano contra oro",
   "lines": [
    {
     "speaker": "Glacier",
     "text": "¿Blue Evolution? ¿Un color nuevo para la misma derrota?",
     "art": "glacier-dorado"
    },
    {
     "speaker": "{hero}",
     "text": "No es un color, Glacier. Es calma. La que tú nunca tendrás.",
     "art": "hero-blue-evo"
    },
    {
     "speaker": "Narración",
     "text": "El Evolution no choca con el oro: lo rodea, lo cansa, lo apaga, mientras Kael cubre cada flanco para que Glacier no escape ni reciba ayuda. Golden Glacier cae de rodillas en el páramo donde una vez esperó su venganza.",
     "art": "hero-blue-evo"
    },
    {
     "speaker": "Glacier",
     "text": "Mátame. Hazlo. No me dejes otra vez con la misericordia de un saiyan.",
     "art": "glacier-dorado"
    }
   ]
  },
  {
   "title": "Escena 2 — No matar",
   "lines": [
    {
     "speaker": "{hero}",
     "text": "No. Kael te dejó vivir y yo también. No por ti: por nosotros. No somos exterminadores.",
     "art": "hero-blue-evo"
    },
    {
     "speaker": "Kael",
     "text": "Vete, Glacier. Y no vuelvas. La Tierra no es tuya ni lo será.",
     "art": "kael"
    },
    {
     "speaker": "Glacier",
     "text": "Os arrepentiréis. Los dos. La misericordia es la semilla de vuestra tumba.",
     "art": "glacier-dorado"
    },
    {
     "speaker": "Narración",
     "text": "Glacier escapa en una cápsula de su ejército, dorado apagado y orgullo en llamas. Su flota se retira con él, y la Tierra respira por primera vez en días.",
     "art": "glacier-final"
    },
    {
     "speaker": "Saito",
     "text": "Lo has hecho, {padre}. Sin matar a nadie.",
     "art": "adulto-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Reza para que baste, hijo. Reza para que baste.",
     "art": "hero-base"
    }
   ]
  }
 ],
 "234": [
  {
   "title": "Escena 1 — Entrenamiento de Glacier",
   "lines": [
    {
     "speaker": "Narración",
     "text": "Glacier entrena como no ha entrenado nunca: sin ejército, sin testigos, con la humillación como único entrenador.",
     "art": "glacier-final"
    },
    {
     "speaker": "Glacier",
     "text": "Kael me perdonó. {hero} me perdonó. Dos veces insecto. Dos veces pisoteado sin pisotón.",
     "art": "glacier-final"
    },
    {
     "speaker": "Hatchi",
     "text": "He estudiado a tu familia y su oro durante años, Glacier. Tu forma dorada tiene un techo. Pero hay algo más allá del oro. Algo negro.",
     "art": "hatchi"
    },
    {
     "speaker": "Glacier",
     "text": "Black. Como el vacío que dejaron los saiyans en mi familia. Enséñame, Hatchi, y te daré tu exterminio.",
     "art": "glacier-final"
    },
    {
     "speaker": "Hatchi",
     "text": "Trato. Tu odio y el mío, por fin, en la misma dirección.",
     "art": "hatchi"
    }
   ]
  },
  {
   "title": "Escena 2 — Paz breve",
   "lines": [
    {
     "speaker": "Noa",
     "text": "Examen aprobado, Saito. Con nota. ¿Ves? Sobrevivir a invasiones y a matemáticas es posible.",
     "art": "noa"
    },
    {
     "speaker": "Saito",
     "text": "Contigo, todo parece posible. Incluso aprobar.",
     "art": "adulto-saito"
    },
    {
     "speaker": "{conyuge}",
     "text": "Miradlos. Jóvenes, enamorándose y sin saber que el cielo aún guarda una tormenta.",
     "art": "yuna"
    },
    {
     "speaker": "Kael",
     "text": "Déjalos, {conyuge}. La paz breve también es paz. Y la merecen.",
     "art": "kael"
    },
    {
     "speaker": "Narración",
     "text": "Lejos, en un planeta sin nombre, el oro de Glacier se apaga y algo negro empieza a respirar.",
     "art": "glacier-dorado"
    }
   ]
  }
 ],
 "235": [
  {
   "title": "Escena 1 — Negro",
   "lines": [
    {
     "speaker": "Narración",
     "text": "Glacier vuelve sin flota que lo anuncie; la suya espera oculta tras la luna, a la orden de Hatchi. Solo un ki negro que apaga las estrellas a su paso.",
     "art": "glacier-black"
    },
    {
     "speaker": "Merus",
     "text": "{hero}… eso no es Golden. Es algo que no debería existir.",
     "art": "merus"
    },
    {
     "speaker": "Glacier",
     "text": "Black Glacier. El exterminio, por fin, con su color verdadero.",
     "art": "glacier-black"
    },
    {
     "speaker": "Kael",
     "text": "Glacier. Te perdonamos dos veces, {hero} y yo. No me obligues a arrepentirme.",
     "art": "kael"
    },
    {
     "speaker": "Glacier",
     "text": "Arrepiéntete, Kael. Es lo último que harás.",
     "art": "glacier-black"
    }
   ]
  },
  {
   "title": "Escena 2 — Aviso",
   "lines": [
    {
     "speaker": "{hero}",
     "text": "Kael, conmigo. Los demás, proteged la Capital. Saito, cuida de Noa y de {conyuge}.",
     "art": "hero-blue-evo"
    },
    {
     "speaker": "Saito",
     "text": "{padre}, puedo pelear.",
     "art": "adulto-saito-ssj3"
    },
    {
     "speaker": "{hero}",
     "text": "Puedes, y pelearás si caigo. Pero primero la gente. Siempre la gente.",
     "art": "hero-blue-evo"
    },
    {
     "speaker": "Noa",
     "text": "Vuelve, Saito. Y trae a tu {padre} contigo.",
     "art": "noa"
    },
    {
     "speaker": "Narración",
     "text": "El cielo se oscurece sobre el páramo. Dos héroes contra el negro absoluto.",
     "art": "glacier-black"
    }
   ]
  }
 ],
 "236": [
  {
   "title": "Escena 1 — Dos contra el negro",
   "lines": [
    {
     "speaker": "Kael",
     "text": "Como en los viejos tiempos, {hero}. Tú por la izquierda, yo por la derecha.",
     "art": "kael"
    },
    {
     "speaker": "{hero}",
     "text": "Y Glacier en el centro, arrepintiéndose de haber vuelto.",
     "art": "hero-blue-evo"
    },
    {
     "speaker": "Glacier",
     "text": "Qué bonito. La misericordia y el océano, juntos. Hoy se ahogan los dos.",
     "art": "glacier-black"
    },
    {
     "speaker": "Narración",
     "text": "El Evolution y el legado de Jiren golpean a la vez, y Black Glacier apenas se mueve. Cada ataque se apaga en su aura como cerillas en un pozo.",
     "art": "glacier-black"
    }
   ]
  },
  {
   "title": "Escena 2 — No basta",
   "lines": [
    {
     "speaker": "Narración",
     "text": "Kael cae de rodillas, sangrando. {hero} se interpone y recibe el golpe que iba para su amigo.",
     "art": "kael"
    },
    {
     "speaker": "{hero}",
     "text": "Kael… levanta. No hemos terminado.",
     "art": "hero-blue-evo"
    },
    {
     "speaker": "Kael",
     "text": "{hero}… escúchame. Si caigo, protege a los tuyos. No te conviertas en él por venganza.",
     "art": "kael"
    },
    {
     "speaker": "Glacier",
     "text": "Palabras bonitas. Las grabaré en tu tumba, Kael.",
     "art": "glacier-black"
    },
    {
     "speaker": "Narración",
     "text": "Glacier levanta la mano negra sobre Kael. El páramo entero contiene el aliento.",
     "art": "glacier-black"
    }
   ]
  }
 ],
 "237": [
  {
   "title": "Escena 1 — El golpe",
   "lines": [
    {
     "speaker": "Narración",
     "text": "Kael se levanta una última vez, no para ganar, sino para ponerse entre Glacier y {hero}. Como siempre: protegiendo.",
     "art": "kael"
    },
    {
     "speaker": "Kael",
     "text": "Proteger sin matar… era lo que somos. Cuida de ellos, {hero}. Cuida de Saito. Y no dejes que el odio te haga suyo.",
     "art": "kael"
    },
    {
     "speaker": "Glacier",
     "text": "Muere, misericordioso.",
     "art": "glacier-black"
    },
    {
     "speaker": "Narración",
     "text": "El rayo negro atraviesa a Kael. El terrícola que perdonó a Glacier cae sin gritar, con la mirada en el cielo que protegió toda su vida.",
     "art": "glacier-black"
    },
    {
     "speaker": "{hero}",
     "text": "¡KAEL! ¡No! ¡No, no, no!",
     "art": "hero-blue-evo"
    }
   ]
  },
  {
   "title": "Escena 2 — Casi",
   "lines": [
    {
     "speaker": "Glacier",
     "text": "Tu turno, saiyan. Tu Evolution, tu familia, tu leyenda… todo se apaga hoy.",
     "art": "glacier-black"
    },
    {
     "speaker": "Narración",
     "text": "{hero} pelea roto por dentro, y Black Glacier lo desarma golpe a golpe. El Evolution se apaga. El cuerpo ya no responde. Saito llega desde la Capital, dejando a Noa y a {conyuge} a salvo con Aka.",
     "art": "hero-blue-evo"
    },
    {
     "speaker": "Saito",
     "text": "¡{padre}! ¡Aguanta!",
     "art": "adulto-saito-ssj3"
    },
    {
     "speaker": "Glacier",
     "text": "Mira, chico. Mira cómo muere tu {padre} por perdonarme.",
     "art": "glacier-black"
    },
    {
     "speaker": "Narración",
     "text": "Y entonces, cuando ya no queda pensamiento ni rabia ni plan, el cuerpo de {hero} se mueve solo.",
     "art": "hero-ui-sign"
    }
   ]
  }
 ],
 "238": [
  {
   "title": "Escena 1 — La semilla",
   "lines": [
    {
     "speaker": "Narración",
     "text": "El pelo se eriza plateado, los ojos se vuelven de plata líquida y el ki deja de gritar: susurra. Ultra Instinto Señal, la semilla de Merus floreciendo en el peor momento.",
     "art": "hero-ui-sign"
    },
    {
     "speaker": "Glacier",
     "text": "¿Qué… qué es esto? ¡No te mueves como un saiyan!",
     "art": "glacier-black"
    },
    {
     "speaker": "{hero}",
     "text": "No pienso, Glacier. Protejo. Es lo único que queda cuando todo lo demás cae.",
     "art": "hero-ui-sign"
    },
    {
     "speaker": "Narración",
     "text": "Cada golpe de Black Glacier encuentra aire. Cada respuesta de {hero} encuentra el punto exacto, con Saito en SSJ3 cubriendo cada flanco para que Glacier no escape. La batalla deja de ser fuerza y se vuelve verdad.",
     "art": "hero-ui-sign"
    }
   ]
  },
  {
   "title": "Escena 2 — Ejército",
   "lines": [
    {
     "speaker": "Hatchi",
     "text": "¡Ejército, a por él! ¡Todos! ¡Que el saiyan no respire!",
     "art": "hatchi"
    },
    {
     "speaker": "Narración",
     "text": "La flota de Glacier y los guerreros tsufurus descienden sobre el páramo. Aka, Nasu, Zuke, Korn y Nailo llegan desde la Capital y forman, con Saito, una línea entre el ejército y la Capital.",
     "art": "soldado-raso-glacier"
    },
    {
     "speaker": "Saito",
     "text": "¡Nadie pasa! ¡Por Kael!",
     "art": "adulto-saito-ssj3"
    },
    {
     "speaker": "Aka",
     "text": "¡Por Kael! ¡Y por la Tierra!",
     "art": "aka-kaioken"
    }
   ]
  }
 ],
 "239": [
  {
   "title": "Escena 1 — Línea",
   "lines": [
    {
     "speaker": "Giran",
     "text": "Tsufurus, por nuestro pueblo. Que ningún saiyan salga de este páramo.",
     "art": "giran"
    },
    {
     "speaker": "Tsura",
     "text": "Por Hatchi. Por todos los que cayeron antes.",
     "art": "tsura"
    },
    {
     "speaker": "Saito",
     "text": "Vuestro pueblo no os pidió morir aquí. ¡Retiraos y vivid!",
     "art": "adulto-saito-ssj3"
    },
    {
     "speaker": "Tsuon",
     "text": "Vivir sin venganza no es vivir, chico. ¡Darkarak, con nosotros! ¡Soldados de Glacier, a por ellos!",
     "art": "tsuon"
    }
   ]
  },
  {
   "title": "Escena 2 — Coste",
   "lines": [
    {
     "speaker": "Narración",
     "text": "La batalla es épica y terrible: Saito en SSJ3, Aka con el Kaio-ken encendido, Nasu, Zuke y Korn en Super Saiyan y Nailo en su forma naranja aguantan la línea. Darkarak cae separado en dos cuerpos. Los guerreros tsufurus pelean hasta el final y caen con el ejército de Glacier, sin rendirse.",
     "art": "darkarak"
    },
    {
     "speaker": "Nailo",
     "text": "Darko… Narak… siguen vivos. Heridos, pero vivos.",
     "art": "nailo-orange"
    },
    {
     "speaker": "Saito",
     "text": "Giran, Tsura, Tsuon… no han querido vivir. Qué desperdicio de odio.",
     "art": "adulto-saito"
    },
    {
     "speaker": "Aka",
     "text": "Mira al cielo, Saito. Tu {padre} sigue peleando.",
     "art": "aka-kaioken"
    }
   ]
  }
 ],
 "240": [
  {
   "title": "Escena 1 — Plata contra negro",
   "lines": [
    {
     "speaker": "Glacier",
     "text": "¡Yo soy el exterminio! ¡Mi familia, mi orgullo, mi negro absoluto!",
     "art": "glacier-black"
    },
    {
     "speaker": "{hero}",
     "text": "Tu familia te hizo verdugo, Glacier. Kael te ofreció ser persona. Elegiste el negro.",
     "art": "hero-ui-sign"
    },
    {
     "speaker": "Narración",
     "text": "El Ultra Instinto Señal no perdona ni se venga: simplemente acierta, con Saito en SSJ3 guardando cada flanco para que nadie interrumpa. El golpe final atraviesa el aura negra y apaga a Black Glacier para siempre.",
     "art": "hero-ui-sign"
    },
    {
     "speaker": "Glacier",
     "text": "Kael… me perdonó… y yo…",
     "art": "glacier-black"
    },
    {
     "speaker": "Narración",
     "text": "Glacier muere en el páramo donde esperó su venganza, y su ejército, sin él, se deshace como humo.",
     "art": "glacier-black"
    }
   ]
  },
  {
   "title": "Escena 2 — Hatchi escapa",
   "lines": [
    {
     "speaker": "Hatchi",
     "text": "Glacier ha caído. Su guerra ha terminado. La mía, no.",
     "art": "hatchi"
    },
    {
     "speaker": "Saito",
     "text": "¡Hatchi! ¡No huyas!",
     "art": "adulto-saito-ssj3"
    },
    {
     "speaker": "Narración",
     "text": "Hatchi desaparece entre los restos de su laboratorio móvil, llevándose las probetas que había llenado con la sangre derramada en el páramo: ADN saiyan de Saito, de {hero}, de Nasu, de Zuke y de Korn.",
     "art": "hatchi"
    },
    {
     "speaker": "{hero}",
     "text": "Déjalo, Saito. El Señal me ha dejado sin fuerzas para perseguirlo. Hoy hemos perdido bastante. Kael… Kael ya no está.",
     "art": "hero-base"
    },
    {
     "speaker": "Narración",
     "text": "El páramo queda en silencio. La Tierra ha ganado, y el precio tiene nombre propio.",
     "art": "kael"
    }
   ]
  }
 ],
 "241": [
  {
   "title": "Escena 1 — Duelo",
   "lines": [
    {
     "speaker": "{conyuge}",
     "text": "Kael nos enseñó que proteger sin matar era posible. Glacier lo mató por eso. Y aun así… Kael tenía razón.",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "¿Cómo puedes decir eso? Si Kael hubiera matado a Glacier, seguiría vivo.",
     "art": "adulto-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Y sería otro Glacier con otro nombre. Kael eligió ser Kael hasta el final. Lo honramos viviendo así, no vengándolo.",
     "art": "hero-base"
    },
    {
     "speaker": "Noa",
     "text": "No lo conocí mucho. Pero me trató como familia desde el primer día. Eso no se olvida.",
     "art": "noa"
    },
    {
     "speaker": "Aka",
     "text": "Por Kael. El terrícola que nos enseñó a ser héroes sin ser verdugos.",
     "art": "aka-kaioken"
    }
   ]
  },
  {
   "title": "Escena 2 — Los namekianos",
   "lines": [
    {
     "speaker": "Nailo",
     "text": "Trajimos a Darko y a Narak del páramo y están custodiados. Heridos, separados… y por primera vez, sin amo ni ejército.",
     "art": "nailo-orange"
    },
    {
     "speaker": "Naraka",
     "text": "¿Qué hacemos con ellos? Han peleado contra nosotros dos veces.",
     "art": "naraka-potencial"
    },
    {
     "speaker": "{hero}",
     "text": "Lo que Kael habría hecho. Darles la oportunidad de ser personas. Pero no con palabras: con un deseo.",
     "art": "hero-base"
    },
    {
     "speaker": "Saito",
     "text": "¿Las bolas de dragón?",
     "art": "adulto-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Las bolas de dragón. Que Shenlong les quite lo que Morgana les metió dentro.",
     "art": "hero-base"
    }
   ]
  }
 ],
 "242": [
  {
   "title": "Escena 1 — Shenlong",
   "lines": [
    {
     "speaker": "Narración",
     "text": "Reunidas tras días de búsqueda, las siete bolas brillan sobre la Atalaya. El cielo se oscurece y la voz de Shenlong llena el mundo, aunque nadie necesita verlo para saber que está ahí.",
     "art": "hero-base"
    },
    {
     "speaker": "{hero}",
     "text": "Shenlong, mi deseo es este: purifica a Darko y a Narak. Quítales la corrupción que Morgana les creó dentro y déjales solo lo que ellos elijan ser.",
     "art": "hero-base"
    },
    {
     "speaker": "Narración",
     "text": "La luz envuelve a los dos namekianos. La piel oscura se aclara, las venas de corrupción se apagan y, por primera vez, Darko respira sin odio en la garganta.",
     "art": "darko-purificado"
    },
    {
     "speaker": "Darko",
     "text": "¿Qué… qué me has hecho? Ya no oigo a Morgana. Ya no oigo nada.",
     "art": "darko-purificado"
    },
    {
     "speaker": "Narak",
     "text": "Estoy… tranquilo. No sabía que se podía estar así.",
     "art": "narak-purificado"
    }
   ]
  },
  {
   "title": "Escena 2 — Elegir",
   "lines": [
    {
     "speaker": "Nailo",
     "text": "Ahora podéis elegir de verdad. Namek, la Tierra, o el camino que queráis.",
     "art": "nailo-orange"
    },
    {
     "speaker": "Darko",
     "text": "Elegimos quedarnos. Y pelear por este planeta, si nos aceptáis. No como armas: como personas.",
     "art": "darko-purificado"
    },
    {
     "speaker": "Narak",
     "text": "Y si un día nos fusionamos, será para proteger, no para obedecer. Darkarak purificado suena… bien.",
     "art": "narak-purificado"
    },
    {
     "speaker": "Saito",
     "text": "Bienvenidos a la familia. Es un poco rara, pero se come bien.",
     "art": "adulto-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Kael estaría orgulloso. Proteger sin matar, hasta el final.",
     "art": "hero-base"
    }
   ]
  }
 ],
 "243": [
  {
   "title": "Escena 1 — Probetas vacías",
   "lines": [
    {
     "speaker": "Lapis",
     "text": "Hatchi se llevó ADN saiyan de todos: Saito, {hero}, Nasu, Zuke, Korn. Y los servidores están limpios.",
     "art": "lapis-super"
    },
    {
     "speaker": "{hero}",
     "text": "Con eso puede crear cualquier cosa. Guerreros, parásitos, un nuevo Baby…",
     "art": "hero-base"
    },
    {
     "speaker": "Merus",
     "text": "La Patrulla lo buscará. Pero Hatchi lleva años escapando de todos, incluidos los dioses.",
     "art": "merus"
    },
    {
     "speaker": "Saito",
     "text": "Cuando vuelva, estaremos listos. Y esta vez no medirá a nadie sin permiso.",
     "art": "adulto-saito"
    }
   ]
  },
  {
   "title": "Escena 2 — Aviso",
   "lines": [
    {
     "speaker": "Narración",
     "text": "En una nave pequeña, lejos de la Tierra, Hatchi guarda las probetas como quien guarda semillas.",
     "art": "hatchi"
    },
    {
     "speaker": "Hatchi",
     "text": "Glacier quería exterminar a todos. Yo solo quiero a los saiyans. Y ahora tengo su sangre para hacerlo desde dentro.",
     "art": "hatchi"
    },
    {
     "speaker": "Narración",
     "text": "La nave se pierde entre las estrellas. El odio tsufuru, una vez más, sobrevive a la guerra.",
     "art": "hatchi"
    }
   ]
  }
 ],
 "244": [
  {
   "title": "Escena 1 — La idea",
   "lines": [
    {
     "speaker": "Korn",
     "text": "Nasu, Zuke, yo… somos saiyans sin planeta. La Tierra nos acogió, pero merecemos un hogar con nuestro nombre.",
     "art": "korn"
    },
    {
     "speaker": "Nasu",
     "text": "El desierto del sur está vacío. Podríamos reconstruir el reino saiyan ahí. Sin reyes, sin exterminios: un hogar.",
     "art": "nasu"
    },
    {
     "speaker": "Zuke",
     "text": "Un reino saiyan que protege en vez de conquistar. Nuestros antepasados se revolverían… y luego pedirían sitio.",
     "art": "zuke"
    },
    {
     "speaker": "{hero}",
     "text": "Hacedlo. Y contad conmigo para la primera piedra.",
     "art": "hero-base"
    }
   ]
  },
  {
   "title": "Escena 2 — Primera piedra",
   "lines": [
    {
     "speaker": "Narración",
     "text": "Korn, Nasu y Zuke levantan la primera piedra del nuevo reino saiyan en mitad del desierto, con {hero} cumpliendo su palabra junto a ellos y Darko y Narak purificados ayudando a cargar vigas.",
     "art": "korn"
    },
    {
     "speaker": "Darko",
     "text": "Construir en vez de destruir. Morgana no nos enseñó esto.",
     "art": "darko-purificado"
    },
    {
     "speaker": "Narak",
     "text": "Pues aprendemos. Tenemos toda la vida, hermano.",
     "art": "narak-purificado"
    },
    {
     "speaker": "Saito",
     "text": "Un reino, una familia, una estudiante que me aprueba los exámenes… La Tierra no está mal.",
     "art": "adulto-saito"
    },
    {
     "speaker": "Noa",
     "text": "La Tierra está muy bien, Saito. Y tú también.",
     "art": "noa"
    }
   ]
  }
 ],
 "245": [
  {
   "title": "Escena 1 — Prueba",
   "lines": [
    {
     "speaker": "Nasu",
     "text": "Darko, Narak: si vais a proteger este reino, entrenad con Zuke, Korn y conmigo, los tres en Super Saiyan. Sin odio, sin amo.",
     "art": "nasu-ssj"
    },
    {
     "speaker": "Darko",
     "text": "Aceptamos. Y si caemos, nos levantamos como personas, no como armas.",
     "art": "darko-purificado"
    },
    {
     "speaker": "Saito",
     "text": "Esto va a ser divertido. Tres saiyans contra dos namekianos purificados, Naraka con su potencial desatado y un servidor en SSJ2.",
     "art": "adulto-saito-ssj2"
    },
    {
     "speaker": "Narak",
     "text": "Que gane quien proteja mejor, no quien pegue más fuerte.",
     "art": "narak-purificado"
    }
   ]
  },
  {
   "title": "Escena 2 — Fusión purificada",
   "lines": [
    {
     "speaker": "Narración",
     "text": "La prueba terminó con los dos hermanos de pie, respirando al mismo ritmo por primera vez sin odio, y Nasu, Zuke y Korn reconociéndola superada ante {hero}, que observaba desde la primera piedra. Entonces, Darko y Narak se fusionan por elección propia, con la piel clara y la mirada tranquila: Darkarak purificado, guardián del nuevo reino.",
     "art": "darkarak-purificado"
    },
    {
     "speaker": "Darkarak",
     "text": "Dos personas, una voluntad. Esta vez, la nuestra.",
     "art": "darkarak-purificado"
    },
    {
     "speaker": "Korn",
     "text": "Vale. Con un guardián así, el reino puede dormir tranquilo.",
     "art": "korn-ssj"
    },
    {
     "speaker": "{hero}",
     "text": "Kael lo habría aprobado. Proteger, siempre proteger.",
     "art": "hero-base"
    }
   ]
  }
 ],
 "246": [
  {
   "title": "Escena 1 — Graduación",
   "lines": [
    {
     "speaker": "Noa",
     "text": "Graduada, Saito. Y tú has aprobado todo. ¿Quién lo iba a decir?",
     "art": "noa"
    },
    {
     "speaker": "Saito",
     "text": "Tú lo decías. Cada día. Con resúmenes de colores.",
     "art": "adulto-saito"
    },
    {
     "speaker": "Noa",
     "text": "Y ahora qué, héroe. ¿Más guerras, más cielos negros?",
     "art": "noa"
    },
    {
     "speaker": "Saito",
     "text": "Ahora, si quieres, una vida normal entre guerra y guerra. Contigo.",
     "art": "adulto-saito"
    },
    {
     "speaker": "Noa",
     "text": "Quiero. Pero la próxima invasión me avisas antes de que rompa la ventana. Trato.",
     "art": "noa"
    },
    {
     "speaker": "Saito",
     "text": "Trato. Para siempre, si quieres.",
     "art": "adulto-saito"
    }
   ]
  },
  {
   "title": "Escena 2 — Familia",
   "lines": [
    {
     "speaker": "{conyuge}",
     "text": "Miradlos, {hero}. Nuestro hijo, enamorado y con estudios. Kael se reiría de orgullo.",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "Kael estaría aquí, comiendo y diciendo que proteger también es esto: dejar que vivan.",
     "art": "hero-base"
    },
    {
     "speaker": "Narración",
     "text": "La paz, esta vez, sabe a futuro. Pero el universo es grande, y los dioses no duermen para siempre.",
     "art": "adulto-saito"
    }
   ]
  }
 ],
 "247": [
  {
   "title": "Escena 1 — Despertares",
   "lines": [
    {
     "speaker": "Narración",
     "text": "Lejos de la Tierra, Biru se detiene en mitad de una comida. Algo antiguo se ha movido en un rincón del universo que ni los ángeles vigilan.",
     "art": "biru"
    },
    {
     "speaker": "Biru",
     "text": "Whis… ¿has sentido eso? Dioses que desertaron hace eones. Están despertando.",
     "art": "biru"
    },
    {
     "speaker": "Whis",
     "text": "Lo he sentido, señor Biru. Cinco presencias. Y ninguna viene a pedir permiso.",
     "art": "whis"
    },
    {
     "speaker": "Biru",
     "text": "Cinco Dioses Destructores que abandonaron su puesto… Si despiertan del todo, ni la Tierra de {hero} quedará fuera.",
     "art": "biru"
    }
   ]
  },
  {
   "title": "Escena 2 — Aviso lejano",
   "lines": [
    {
     "speaker": "Whis",
     "text": "¿Avisamos a {hero}, señor?",
     "art": "whis"
    },
    {
     "speaker": "Biru",
     "text": "Todavía no. Que disfruten su paz. Cuando esos cinco abran los ojos del todo, quiero estar delante… y quiero a {hero} a mi lado.",
     "art": "biru"
    },
    {
     "speaker": "Narración",
     "text": "Biru vuelve a su comida, pero ya no saborea igual. En la oscuridad entre universos, cinco ojos antiguos empiezan a abrirse.",
     "art": "biru"
    },
    {
     "speaker": "Narración",
     "text": "En la Tierra, Saito y Noa miran las estrellas sin saber que las estrellas, esta vez, les devuelven la mirada.",
     "art": "hero-base"
    }
   ]
  }
 ],
 "248": [
  {
   "title": "Escena 1 — Cena",
   "lines": [
    {
     "speaker": "Narración",
     "text": "La mesa está llena: {hero}, {conyuge}, Saito, Noa, Aka, Nailo, Naraka, Darko y Narak purificados, y un sitio vacío que nadie ocupa por respeto a Kael.",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "Por Kael. Por los que cayeron protegiendo. Y por los que siguen aquí para proteger mañana.",
     "art": "hero-base"
    },
    {
     "speaker": "Saito",
     "text": "Por la familia. La de sangre y la de elección.",
     "art": "adulto-saito"
    },
    {
     "speaker": "Noa",
     "text": "Y por aprobar exámenes entre invasiones. Que conste en acta.",
     "art": "noa"
    },
    {
     "speaker": "Darko",
     "text": "Por tener, por fin, un hogar que no nos creó para obedecer.",
     "art": "darko-purificado"
    }
   ]
  },
  {
   "title": "Escena 2 — Promesa",
   "lines": [
    {
     "speaker": "Narración",
     "text": "Glacier ha caído, Hatchi ha escapado con ADN saiyan, un reino saiyan nace en el desierto y cinco dioses desertados despiertan lejos de aquí.",
     "art": "hero-base"
    },
    {
     "speaker": "{hero}",
     "text": "La última leyenda no era un poder, Kael. Era una promesa. Y las promesas, en esta familia, se cumplen.",
     "art": "hero-base"
    },
    {
     "speaker": "Narración",
     "text": "Saito toma la mano de Noa bajo la mesa. Fuera, el cielo está en calma. Por ahora, la Tierra respira.",
     "art": "adulto-saito"
    }
   ]
  }
 ]
};
