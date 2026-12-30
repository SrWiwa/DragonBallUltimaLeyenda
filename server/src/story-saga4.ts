// Saga 4 — La venganza de Morgana (capítulos 151-210).
// Enemigos sin origen, súbditos y élite de Morgana, Naraka Potencial
// Desatado, Nailaro, Biru que se abstiene, ki divino God y Blue solo en
// la batalla final, Glacier Golden contra Kael, secreto del ancla,
// Jiren junto a Kael y {hero} contra Morgana transformada divina.
// Solo viñetas: sin sinopsis ni metatexto. Flashbacks con flashback:true.
import type { Chapter } from "./story";
import type { StoryScene } from "./story-saga1-dialogue";

export const CHAPTERS_SAGA4: Chapter[] = [
 {
  "id": 151,
  "title": "Después de la grieta",
  "arc": 16,
  "arcTitle": "Enemigos sin origen",
  "kind": "Historia",
  "level": 124,
  "scene": "casa",
  "sceneName": "Casa de Saito",
  "team": [],
  "enemies": [],
  "rewardStones": 230,
  "rewardZeni": 52000,
  "grantCards": [],
  "noBattle": true
 },
 {
  "id": 152,
  "title": "Soldados sin bandera",
  "arc": 16,
  "arcTitle": "Enemigos sin origen",
  "kind": "Combate",
  "level": 124,
  "scene": "ciudad",
  "sceneName": "Capital, distrito del puerto",
  "team": [
   {
    "cardId": "hero-ssj4-lb",
    "level": 124
   },
   {
    "cardId": "joven-saito-ssj2",
    "level": 123
   },
   {
    "cardId": "aka-kaioken",
    "level": 123
   },
   {
    "cardId": "lapis-super",
    "level": 122
   }
  ],
  "enemies": [
   {
    "cardId": "soldado-raso-glacier",
    "level": 122,
    "displayLabel": "Soldado sin origen"
   },
   {
    "cardId": "soldado-raso-glacier",
    "level": 123,
    "displayLabel": "Soldado sin origen"
   },
   {
    "cardId": "velkor",
    "level": 121,
    "displayLabel": "Soldado sin origen"
   },
   {
    "cardId": "gorath",
    "level": 123,
    "boss": true,
    "displayLabel": "Capitán sin origen"
   }
  ],
  "rewardStones": 233,
  "rewardZeni": 53100,
  "grantCards": []
 },
 {
  "id": 153,
  "title": "Runas en el templo",
  "arc": 16,
  "arcTitle": "Enemigos sin origen",
  "kind": "Combate",
  "level": 125,
  "scene": "templo",
  "sceneName": "Templo de la colina",
  "team": [
   {
    "cardId": "nailo-orange",
    "level": 125
   },
   {
    "cardId": "kaito-kaioken",
    "level": 124
   },
   {
    "cardId": "joven-saito-ssj2",
    "level": 124
   },
   {
    "cardId": "kael",
    "level": 126
   }
  ],
  "enemies": [
   {
    "cardId": "orvath",
    "level": 121,
    "displayLabel": "Hechicero sin origen"
   },
   {
    "cardId": "nyxara",
    "level": 122,
    "displayLabel": "Hechicera sin origen"
   },
   {
    "cardId": "vharos",
    "level": 124,
    "boss": true,
    "displayLabel": "Hechicero sin origen"
   }
  ],
  "rewardStones": 236,
  "rewardZeni": 54200,
  "grantCards": []
 },
 {
  "id": 154,
  "title": "Lo que no dejan los muertos",
  "arc": 16,
  "arcTitle": "Enemigos sin origen",
  "kind": "Combate",
  "level": 125,
  "scene": "laboratorio",
  "sceneName": "Laboratorio de la Patrulla",
  "team": [
   {
    "cardId": "lapis-super",
    "level": 125
   },
   {
    "cardId": "rudo-super",
    "level": 125
   },
   {
    "cardId": "merus",
    "level": 124
   },
   {
    "cardId": "general-luno",
    "level": 123
   }
  ],
  "enemies": [
   {
    "cardId": "soldado-raso-glacier",
    "level": 123,
    "displayLabel": "Soldado sin origen"
   },
   {
    "cardId": "velkor",
    "level": 121,
    "displayLabel": "Soldado sin origen"
   },
   {
    "cardId": "gorath",
    "level": 123,
    "displayLabel": "Soldado de élite sin origen"
   },
   {
    "cardId": "zhalia",
    "level": 124,
    "boss": true,
    "displayLabel": "Capitana sin origen"
   }
  ],
  "rewardStones": 239,
  "rewardZeni": 55300,
  "grantCards": []
 },
 {
  "id": 155,
  "title": "Tormenta en la costa",
  "arc": 16,
  "arcTitle": "Enemigos sin origen",
  "kind": "Combate",
  "level": 126,
  "scene": "playa",
  "sceneName": "Costa de Aka",
  "team": [
   {
    "cardId": "aka-kaioken",
    "level": 126
   },
   {
    "cardId": "joven-saito-ssj2",
    "level": 126
   },
   {
    "cardId": "kael",
    "level": 127
   },
   {
    "cardId": "nailo-orange",
    "level": 125
   }
  ],
  "enemies": [
   {
    "cardId": "nyxara",
    "level": 122,
    "displayLabel": "Hechicera sin origen"
   },
   {
    "cardId": "orvath",
    "level": 123,
    "displayLabel": "Hechicero sin origen"
   },
   {
    "cardId": "vharos",
    "level": 125,
    "boss": true,
    "displayLabel": "Hechicero sin origen"
   }
  ],
  "rewardStones": 242,
  "rewardZeni": 56400,
  "grantCards": []
 },
 {
  "id": 156,
  "title": "Conocen nuestros nombres",
  "arc": 16,
  "arcTitle": "Enemigos sin origen",
  "kind": "Combate",
  "level": 126,
  "scene": "dojo",
  "sceneName": "Dojo de Kai y patio trasero",
  "team": [
   {
    "cardId": "kaito-kaioken",
    "level": 126
   },
   {
    "cardId": "joven-saito-ssj2",
    "level": 125
   },
   {
    "cardId": "aka-kaioken",
    "level": 125
   },
   {
    "cardId": "rudo-super",
    "level": 124
   },
   {
    "cardId": "kael",
    "level": 126
   }
  ],
  "enemies": [
   {
    "cardId": "soldado-raso-glacier",
    "level": 125,
    "displayLabel": "Soldado sin origen"
   },
   {
    "cardId": "gorath",
    "level": 123,
    "displayLabel": "Capitán sin origen"
   },
   {
    "cardId": "nyxara",
    "level": 124,
    "displayLabel": "Hechicera sin origen"
   },
   {
    "cardId": "velkor",
    "level": 125,
    "boss": true,
    "displayLabel": "Soldado de élite sin origen"
   }
  ],
  "rewardStones": 245,
  "rewardZeni": 57500,
  "grantCards": []
 },
 {
  "id": 157,
  "title": "Consejo en la Atalaya",
  "arc": 16,
  "arcTitle": "Enemigos sin origen",
  "kind": "Combate",
  "level": 127,
  "scene": "atalaya",
  "sceneName": "Atalaya de la Tierra",
  "team": [
   {
    "cardId": "hero-ssj4-lb",
    "level": 127
   },
   {
    "cardId": "kael",
    "level": 128
   },
   {
    "cardId": "nailo-orange",
    "level": 126
   },
   {
    "cardId": "lapis-super",
    "level": 126
   },
   {
    "cardId": "joven-saito-ssj2",
    "level": 125
   }
  ],
  "enemies": [
   {
    "cardId": "orvath",
    "level": 123,
    "displayLabel": "Hechicero sin origen"
   },
   {
    "cardId": "nyxara",
    "level": 124,
    "displayLabel": "Hechicera sin origen"
   },
   {
    "cardId": "velkor",
    "level": 124,
    "displayLabel": "Soldado sin origen"
   },
   {
    "cardId": "vharos",
    "level": 126,
    "boss": true,
    "displayLabel": "Hechicero sin origen"
   }
  ],
  "rewardStones": 248,
  "rewardZeni": 58600,
  "grantCards": []
 },
 {
  "id": 158,
  "title": "Una voz desde el más allá",
  "arc": 16,
  "arcTitle": "Enemigos sin origen",
  "kind": "Combate",
  "level": 127,
  "scene": "atalaya",
  "sceneName": "Atalaya de la Tierra",
  "team": [
   {
    "cardId": "kaito-kaioken",
    "level": 127
   },
   {
    "cardId": "nailo-orange",
    "level": 126
   },
   {
    "cardId": "aka-kaioken",
    "level": 126
   },
   {
    "cardId": "kael",
    "level": 128
   },
   {
    "cardId": "joven-saito-ssj2",
    "level": 126
   }
  ],
  "enemies": [
   {
    "cardId": "nyxara",
    "level": 123,
    "displayLabel": "Hechicera sin origen"
   },
   {
    "cardId": "soldado-raso-glacier",
    "level": 124,
    "displayLabel": "Soldado sin origen"
   },
   {
    "cardId": "orvath",
    "level": 125,
    "displayLabel": "Hechicero sin origen"
   },
   {
    "cardId": "vharos",
    "level": 126,
    "boss": true,
    "displayLabel": "Hechicero sin origen"
   }
  ],
  "rewardStones": 251,
  "rewardZeni": 59700,
  "grantCards": []
 },
 {
  "id": 159,
  "title": "La capital arde en violeta",
  "arc": 16,
  "arcTitle": "Enemigos sin origen",
  "kind": "Combate",
  "level": 128,
  "scene": "capital",
  "sceneName": "Capital, plaza mayor",
  "team": [
   {
    "cardId": "hero-ssj4-lb",
    "level": 128
   },
   {
    "cardId": "joven-saito-ssj2",
    "level": 127
   },
   {
    "cardId": "aka-kaioken",
    "level": 127
   },
   {
    "cardId": "lapis-super",
    "level": 127
   },
   {
    "cardId": "rudo-super",
    "level": 126
   },
   {
    "cardId": "kael",
    "level": 129
   }
  ],
  "enemies": [
   {
    "cardId": "soldado-raso-glacier",
    "level": 126,
    "displayLabel": "Soldado sin origen"
   },
   {
    "cardId": "velkor",
    "level": 124,
    "displayLabel": "Soldado sin origen"
   },
   {
    "cardId": "gorath",
    "level": 125,
    "displayLabel": "Capitán sin origen"
   },
   {
    "cardId": "orvath",
    "level": 126,
    "displayLabel": "Hechicero sin origen"
   },
   {
    "cardId": "zhalia",
    "level": 127,
    "boss": true,
    "displayLabel": "Soldada de élite sin origen"
   }
  ],
  "rewardStones": 254,
  "rewardZeni": 60800,
  "grantCards": []
 },
 {
  "id": 160,
  "title": "El aviso de Kaio del Norte",
  "arc": 16,
  "arcTitle": "Enemigos sin origen",
  "kind": "Combate",
  "level": 128,
  "scene": "paramo",
  "sceneName": "Valle de Kael",
  "team": [
   {
    "cardId": "hero-ssj4-lb",
    "level": 128
   },
   {
    "cardId": "joven-saito-ssj2",
    "level": 128
   },
   {
    "cardId": "kael",
    "level": 129
   },
   {
    "cardId": "nailo-orange",
    "level": 127
   },
   {
    "cardId": "kaito-kaioken",
    "level": 127
   }
  ],
  "enemies": [
   {
    "cardId": "soldado-raso-glacier",
    "level": 124,
    "displayLabel": "Soldado sin origen"
   },
   {
    "cardId": "nyxara",
    "level": 125,
    "displayLabel": "Nyxara (proyección)"
   },
   {
    "cardId": "gorath",
    "level": 126,
    "displayLabel": "Gorath (proyección)"
   },
   {
    "cardId": "vharos",
    "level": 128,
    "boss": true,
    "displayLabel": "Vharos (proyección)"
   }
  ],
  "rewardStones": 257,
  "rewardZeni": 61900,
  "grantCards": []
 },
 {
  "id": 161,
  "title": "Zhalia busca a Aka",
  "arc": 17,
  "arcTitle": "Súbditos de Morgana",
  "kind": "Combate",
  "level": 129,
  "scene": "capital",
  "sceneName": "Capital, avenida del mercado",
  "team": [
   {
    "cardId": "aka-kaioken",
    "level": 129
   },
   {
    "cardId": "joven-saito-ssj2",
    "level": 128
   },
   {
    "cardId": "lapis-super",
    "level": 128
   },
   {
    "cardId": "nailo-orange",
    "level": 129
   },
   {
    "cardId": "rudo-super",
    "level": 129
   }
  ],
  "enemies": [
   {
    "cardId": "soldado-raso-glacier",
    "level": 127,
    "displayLabel": "Soldado de Zhalia"
   },
   {
    "cardId": "soldado-raso-glacier",
    "level": 125,
    "displayLabel": "Soldado de Zhalia"
   },
   {
    "cardId": "zhalia",
    "level": 131,
    "boss": true
   }
  ],
  "rewardStones": 260,
  "rewardZeni": 63000,
  "grantCards": []
 },
 {
  "id": 162,
  "title": "Duelo en el páramo",
  "arc": 17,
  "arcTitle": "Súbditos de Morgana",
  "kind": "Combate",
  "level": 129,
  "scene": "paramo",
  "sceneName": "Páramo de las piedras rojas",
  "team": [
   {
    "cardId": "aka-kaioken",
    "level": 129
   },
   {
    "cardId": "kaito-kaioken",
    "level": 128
   },
   {
    "cardId": "joven-saito-ssj2",
    "level": 127
   },
   {
    "cardId": "nailo-orange",
    "level": 129
   },
   {
    "cardId": "lapis-super",
    "level": 129
   }
  ],
  "enemies": [
   {
    "cardId": "soldado-raso-glacier",
    "level": 126,
    "displayLabel": "Soldado de Zhalia"
   },
   {
    "cardId": "zhalia",
    "level": 132,
    "boss": true
   },
   {
    "cardId": "soldado-raso-glacier",
    "level": 130,
    "displayLabel": "Soldado de Zhalia"
   },
   {
    "cardId": "soldado-raso-glacier",
    "level": 130,
    "displayLabel": "Soldado de Zhalia"
   }
  ],
  "rewardStones": 263,
  "rewardZeni": 64100,
  "grantCards": [
   "zhalia"
  ]
 },
 {
  "id": 163,
  "title": "Orvath y las mil puertas",
  "arc": 17,
  "arcTitle": "Súbditos de Morgana",
  "kind": "Combate",
  "level": 130,
  "scene": "dojo",
  "sceneName": "Dojo de Kai",
  "team": [
   {
    "cardId": "kaito-kaioken",
    "level": 130
   },
   {
    "cardId": "nailo-orange",
    "level": 129
   },
   {
    "cardId": "joven-saito-ssj2",
    "level": 128
   },
   {
    "cardId": "aka-kaioken",
    "level": 130
   },
   {
    "cardId": "lapis-super",
    "level": 130
   },
   {
    "cardId": "kael",
    "level": 130
   }
  ],
  "enemies": [
   {
    "cardId": "kaito-kaioken",
    "level": 126,
    "displayLabel": "Kai falso"
   },
   {
    "cardId": "kaito-kaioken",
    "level": 127,
    "displayLabel": "Kai falso"
   },
   {
    "cardId": "orvath",
    "level": 132,
    "boss": true
   }
  ],
  "rewardStones": 266,
  "rewardZeni": 65200,
  "grantCards": []
 },
 {
  "id": 164,
  "title": "El humano que escucha el suelo",
  "arc": 17,
  "arcTitle": "Súbditos de Morgana",
  "kind": "Combate",
  "level": 130,
  "scene": "templo",
  "sceneName": "Templo de la colina",
  "team": [
   {
    "cardId": "kaito-kaioken",
    "level": 130
   },
   {
    "cardId": "aka-kaioken",
    "level": 129
   },
   {
    "cardId": "kael",
    "level": 131
   }
  ],
  "enemies": [
   {
    "cardId": "soldado-raso-glacier",
    "level": 127,
    "displayLabel": "Soldado de Orvath"
   },
   {
    "cardId": "orvath",
    "level": 133,
    "boss": true
   }
  ],
  "rewardStones": 269,
  "rewardZeni": 66300,
  "grantCards": [
   "orvath"
  ]
 },
 {
  "id": 165,
  "title": "Vharos en el jardín",
  "arc": 17,
  "arcTitle": "Súbditos de Morgana",
  "kind": "Combate",
  "level": 131,
  "scene": "templo",
  "sceneName": "Jardín del templo",
  "team": [
   {
    "cardId": "nailo-orange",
    "level": 131
   },
   {
    "cardId": "joven-saito-ssj2",
    "level": 130
   },
   {
    "cardId": "kaito-kaioken",
    "level": 129
   },
   {
    "cardId": "kael",
    "level": 131
   }
  ],
  "enemies": [
   {
    "cardId": "soldado-raso-glacier",
    "level": 127,
    "displayLabel": "Soldado de Vharos"
   },
   {
    "cardId": "soldado-raso-glacier",
    "level": 128,
    "displayLabel": "Soldado de Vharos"
   },
   {
    "cardId": "vharos",
    "level": 133,
    "boss": true
   }
  ],
  "rewardStones": 272,
  "rewardZeni": 67400,
  "grantCards": []
 },
 {
  "id": 166,
  "title": "El río vuelve a cantar",
  "arc": 17,
  "arcTitle": "Súbditos de Morgana",
  "kind": "Combate",
  "level": 131,
  "scene": "paramo",
  "sceneName": "Valle del río claro",
  "team": [
   {
    "cardId": "nailo-dios",
    "level": 131
   },
   {
    "cardId": "lapis-super",
    "level": 130
   },
   {
    "cardId": "rudo-super",
    "level": 129
   },
   {
    "cardId": "kael",
    "level": 131
   }
  ],
  "enemies": [
   {
    "cardId": "soldado-raso-glacier",
    "level": 133,
    "displayLabel": "Soldado de Vharos"
   },
   {
    "cardId": "vharos",
    "level": 134,
    "boss": true
   }
  ],
  "rewardStones": 275,
  "rewardZeni": 68500,
  "grantCards": [
   "vharos"
  ]
 },
 {
  "id": 167,
  "title": "Nyxara apaga la ciudad",
  "arc": 17,
  "arcTitle": "Súbditos de Morgana",
  "kind": "Combate",
  "level": 132,
  "scene": "torneo-noche",
  "sceneName": "Capital de noche, barrio del torneo",
  "team": [
   {
    "cardId": "lapis-super",
    "level": 132
   },
   {
    "cardId": "rudo-super",
    "level": 132
   },
   {
    "cardId": "joven-saito-ssj2",
    "level": 131
   },
   {
    "cardId": "kael",
    "level": 132
   }
  ],
  "enemies": [
   {
    "cardId": "soldado-raso-glacier",
    "level": 128,
    "displayLabel": "Soldado de Nyxara"
   },
   {
    "cardId": "soldado-raso-glacier",
    "level": 129,
    "displayLabel": "Soldado de Nyxara"
   },
   {
    "cardId": "nyxara",
    "level": 134,
    "boss": true
   }
  ],
  "rewardStones": 278,
  "rewardZeni": 69600,
  "grantCards": []
 },
 {
  "id": 168,
  "title": "La androide paciente",
  "arc": 17,
  "arcTitle": "Súbditos de Morgana",
  "kind": "Combate",
  "level": 132,
  "scene": "laboratorio",
  "sceneName": "Laboratorio de la Patrulla",
  "team": [
   {
    "cardId": "lapis-super",
    "level": 132
   },
   {
    "cardId": "merus",
    "level": 131
   },
   {
    "cardId": "general-luno",
    "level": 130
   }
  ],
  "enemies": [
   {
    "cardId": "soldado-raso-glacier",
    "level": 129,
    "displayLabel": "Soldado de Nyxara"
   },
   {
    "cardId": "nyxara",
    "level": 135,
    "boss": true
   }
  ],
  "rewardStones": 281,
  "rewardZeni": 70700,
  "grantCards": [
   "nyxara"
  ]
 },
 {
  "id": 169,
  "title": "Gorath y el puente",
  "arc": 17,
  "arcTitle": "Súbditos de Morgana",
  "kind": "Combate",
  "level": 133,
  "scene": "ciudad",
  "sceneName": "Puente nuevo de la capital",
  "team": [
   {
    "cardId": "rudo-super",
    "level": 133
   },
   {
    "cardId": "aka-kaioken",
    "level": 132
   },
   {
    "cardId": "joven-saito-ssj2",
    "level": 132
   },
   {
    "cardId": "kael",
    "level": 133
   }
  ],
  "enemies": [
   {
    "cardId": "soldado-raso-glacier",
    "level": 131,
    "displayLabel": "Soldado de Gorath"
   },
   {
    "cardId": "soldado-raso-glacier",
    "level": 129,
    "displayLabel": "Soldado de Gorath"
   },
   {
    "cardId": "gorath",
    "level": 135,
    "boss": true
   }
  ],
  "rewardStones": 284,
  "rewardZeni": 71800,
  "grantCards": []
 },
 {
  "id": 170,
  "title": "Rudo no es una pared",
  "arc": 17,
  "arcTitle": "Súbditos de Morgana",
  "kind": "Combate",
  "level": 133,
  "scene": "torneo",
  "sceneName": "Arena del torneo, al amanecer",
  "team": [
   {
    "cardId": "rudo-super",
    "level": 133
   },
   {
    "cardId": "lapis-super",
    "level": 132
   },
   {
    "cardId": "kael",
    "level": 134
   },
   {
    "cardId": "joven-saito-ssj2",
    "level": 131
   }
  ],
  "enemies": [
   {
    "cardId": "soldado-raso-glacier",
    "level": 130,
    "displayLabel": "Soldado de Gorath"
   },
   {
    "cardId": "gorath",
    "level": 136,
    "boss": true
   }
  ],
  "rewardStones": 287,
  "rewardZeni": 72900,
  "grantCards": [
   "gorath"
  ]
 },
 {
  "id": 171,
  "title": "El último estandarte de Velkor",
  "arc": 17,
  "arcTitle": "Súbditos de Morgana",
  "kind": "Combate",
  "level": 133,
  "scene": "capital",
  "sceneName": "Capital en ruinas",
  "team": [
   {
    "cardId": "hero-ssj4-lb",
    "level": 134
   },
   {
    "cardId": "joven-saito-ssj2",
    "level": 133
   },
   {
    "cardId": "kael",
    "level": 134
   },
   {
    "cardId": "aka-kaioken",
    "level": 132
   },
   {
    "cardId": "kaito-kaioken",
    "level": 132
   },
   {
    "cardId": "lapis-super",
    "level": 131
   }
  ],
  "enemies": [
   {
    "cardId": "velkor",
    "level": 136,
    "boss": true
   },
   {
    "cardId": "gorath",
    "level": 133
   },
   {
    "cardId": "zhalia",
    "level": 132
   }
  ],
  "rewardStones": 290,
  "rewardZeni": 74000,
  "grantCards": [
   "velkor"
  ]
 },
 {
  "id": 172,
  "title": "Reagrupación bajo un cielo roto",
  "arc": 17,
  "arcTitle": "Súbditos de Morgana",
  "kind": "Historia",
  "level": 134,
  "scene": "casa",
  "sceneName": "Refugio de los héroes",
  "team": [],
  "enemies": [],
  "rewardStones": 293,
  "rewardZeni": 75100,
  "grantCards": [
   "zuke-ssj",
   "korn-ssj",
   "nasu-ssj"
  ],
  "noBattle": true
 },
 {
  "id": 173,
  "title": "Serath, la élite que no parpadea",
  "arc": 18,
  "arcTitle": "Élites y dioses",
  "kind": "Combate",
  "level": 135,
  "scene": "paramo",
  "sceneName": "Páramo de las grietas",
  "team": [
   {
    "cardId": "zuke-ssj",
    "level": 136
   },
   {
    "cardId": "hero-ssj4-lb",
    "level": 135
   },
   {
    "cardId": "kael",
    "level": 135
   },
   {
    "cardId": "joven-saito-ssj2",
    "level": 134
   },
   {
    "cardId": "rudo-super",
    "level": 133
   }
  ],
  "enemies": [
   {
    "cardId": "serath",
    "level": 138,
    "boss": true
   },
   {
    "cardId": "kaitha",
    "level": 136
   }
  ],
  "rewardStones": 296,
  "rewardZeni": 76200,
  "grantCards": []
 },
 {
  "id": 174,
  "title": "La hoja fría de Kaitha",
  "arc": 18,
  "arcTitle": "Élites y dioses",
  "kind": "Combate",
  "level": 136,
  "scene": "ciudad",
  "sceneName": "Distrito evacuado",
  "team": [
   {
    "cardId": "korn-ssj",
    "level": 137
   },
   {
    "cardId": "hero-ssj4-lb",
    "level": 136
   },
   {
    "cardId": "kael",
    "level": 137
   },
   {
    "cardId": "lapis-super",
    "level": 135
   },
   {
    "cardId": "kaito-kaioken",
    "level": 134
   }
  ],
  "enemies": [
   {
    "cardId": "kaitha",
    "level": 139,
    "boss": true
   },
   {
    "cardId": "dorgath",
    "level": 136
   }
  ],
  "rewardStones": 299,
  "rewardZeni": 77300,
  "grantCards": []
 },
 {
  "id": 175,
  "title": "Nasu duda, Dorgath avanza",
  "arc": 18,
  "arcTitle": "Élites y dioses",
  "kind": "Combate",
  "level": 136,
  "scene": "torneo",
  "sceneName": "Ring del torneo vacío",
  "team": [
   {
    "cardId": "nasu-ssj",
    "level": 136
   },
   {
    "cardId": "hero-ssj4-lb",
    "level": 137
   },
   {
    "cardId": "joven-saito-ssj2",
    "level": 136
   },
   {
    "cardId": "aka-kaioken",
    "level": 135
   },
   {
    "cardId": "kael",
    "level": 136
   }
  ],
  "enemies": [
   {
    "cardId": "dorgath",
    "level": 139,
    "boss": true
   },
   {
    "cardId": "serath",
    "level": 137
   }
  ],
  "rewardStones": 302,
  "rewardZeni": 78400,
  "grantCards": []
 },
 {
  "id": 176,
  "title": "Biru no ayuda",
  "arc": 18,
  "arcTitle": "Élites y dioses",
  "kind": "Combate",
  "level": 137,
  "scene": "bills",
  "sceneName": "Planeta de Biru",
  "team": [
   {
    "cardId": "hero-ssj4-lb",
    "level": 138
   },
   {
    "cardId": "kael",
    "level": 137
   },
   {
    "cardId": "zuke-ssj",
    "level": 137
   },
   {
    "cardId": "korn-ssj",
    "level": 136
   },
   {
    "cardId": "nasu-ssj",
    "level": 136
   }
  ],
  "enemies": [
   {
    "cardId": "serath",
    "level": 139,
    "boss": true
   },
   {
    "cardId": "kaitha",
    "level": 138
   },
   {
    "cardId": "dorgath",
    "level": 138
   }
  ],
  "rewardStones": 305,
  "rewardZeni": 79500,
  "grantCards": []
 },
 {
  "id": 177,
  "title": "Lo que Naraka guardaba dentro",
  "arc": 18,
  "arcTitle": "Élites y dioses",
  "kind": "Combate",
  "level": 137,
  "scene": "atalaya",
  "sceneName": "Atalaya de Escaro",
  "team": [
   {
    "cardId": "naraka",
    "level": 137
   },
   {
    "cardId": "nailo-dios",
    "level": 138
   },
   {
    "cardId": "escaro",
    "level": 136
   },
   {
    "cardId": "hero-ssj4-lb",
    "level": 138
   },
   {
    "cardId": "kael",
    "level": 137
   }
  ],
  "enemies": [
   {
    "cardId": "kaitha",
    "level": 140,
    "boss": true
   },
   {
    "cardId": "dorgath",
    "level": 138
   }
  ],
  "rewardStones": 308,
  "rewardZeni": 80600,
  "grantCards": []
 },
 {
  "id": 178,
  "title": "Potencial Desatado",
  "arc": 18,
  "arcTitle": "Élites y dioses",
  "kind": "Combate",
  "level": 138,
  "scene": "namek",
  "sceneName": "Llanura de Namek",
  "team": [
   {
    "cardId": "naraka-potencial",
    "level": 139
   },
   {
    "cardId": "hero-ssj4-lb",
    "level": 138
   },
   {
    "cardId": "joven-saito-ssj2",
    "level": 137
   },
   {
    "cardId": "kael",
    "level": 138
   },
   {
    "cardId": "nailo-dios",
    "level": 137
   }
  ],
  "enemies": [
   {
    "cardId": "dorgath",
    "level": 141,
    "boss": true
   },
   {
    "cardId": "serath",
    "level": 139
   }
  ],
  "rewardStones": 311,
  "rewardZeni": 81700,
  "grantCards": [
   "naraka-potencial"
  ]
 },
 {
  "id": 179,
  "title": "Nailaro nace",
  "arc": 18,
  "arcTitle": "Élites y dioses",
  "kind": "Combate",
  "level": 138,
  "scene": "templo",
  "sceneName": "Templo de la Tierra",
  "team": [
   {
    "cardId": "nailo-dios",
    "level": 139
   },
   {
    "cardId": "escaro",
    "level": 138
   },
   {
    "cardId": "hero-ssj4-lb",
    "level": 138
   },
   {
    "cardId": "kael",
    "level": 139
   },
   {
    "cardId": "joven-saito-ssj2",
    "level": 137
   },
   {
    "cardId": "naraka-potencial",
    "level": 138
   }
  ],
  "enemies": [
   {
    "cardId": "serath",
    "level": 141,
    "boss": true
   },
   {
    "cardId": "kaitha",
    "level": 139
   }
  ],
  "rewardStones": 314,
  "rewardZeni": 82800,
  "grantCards": [
   "nailaro"
  ]
 },
 {
  "id": 180,
  "title": "Dos élites contra un solo corazón",
  "arc": 18,
  "arcTitle": "Élites y dioses",
  "kind": "Combate",
  "level": 139,
  "scene": "dojo",
  "sceneName": "Dojo en la montaña",
  "team": [
   {
    "cardId": "nailaro",
    "level": 140
   },
   {
    "cardId": "zuke-ssj",
    "level": 139
   },
   {
    "cardId": "korn-ssj",
    "level": 139
   },
   {
    "cardId": "nasu-ssj",
    "level": 138
   },
   {
    "cardId": "kael",
    "level": 139
   },
   {
    "cardId": "naraka-potencial",
    "level": 139
   }
  ],
  "enemies": [
   {
    "cardId": "kaitha",
    "level": 141,
    "boss": true
   },
   {
    "cardId": "dorgath",
    "level": 141,
    "boss": true
   }
  ],
  "rewardStones": 317,
  "rewardZeni": 83900,
  "grantCards": []
 },
 {
  "id": 181,
  "title": "Tres saiyans, una sola línea",
  "arc": 18,
  "arcTitle": "Élites y dioses",
  "kind": "Combate",
  "level": 139,
  "scene": "torneo-noche",
  "sceneName": "Torneo bajo la luna",
  "team": [
   {
    "cardId": "zuke-ssj",
    "level": 140
   },
   {
    "cardId": "korn-ssj",
    "level": 140
   },
   {
    "cardId": "nasu-ssj",
    "level": 139
   },
   {
    "cardId": "hero-ssj4-lb",
    "level": 140
   },
   {
    "cardId": "kael",
    "level": 139
   },
   {
    "cardId": "joven-saito-ssj2",
    "level": 138
   }
  ],
  "enemies": [
   {
    "cardId": "serath",
    "level": 142,
    "boss": true
   },
   {
    "cardId": "kaitha",
    "level": 140
   },
   {
    "cardId": "dorgath",
    "level": 140
   }
  ],
  "rewardStones": 320,
  "rewardZeni": 85000,
  "grantCards": [
   "serath",
   "kaitha",
   "dorgath"
  ]
 },
 {
  "id": 182,
  "title": "La élite cae, Morgana mira",
  "arc": 18,
  "arcTitle": "Élites y dioses",
  "kind": "Combate",
  "level": 140,
  "scene": "vacio",
  "sceneName": "Borde de la grieta",
  "team": [
   {
    "cardId": "hero-ssj4-lb",
    "level": 141
   },
   {
    "cardId": "nailaro",
    "level": 140
   },
   {
    "cardId": "naraka-potencial",
    "level": 140
   },
   {
    "cardId": "kael",
    "level": 141
   },
   {
    "cardId": "joven-saito-ssj2",
    "level": 139
   }
  ],
  "enemies": [
   {
    "cardId": "serath",
    "level": 142,
    "boss": true
   },
   {
    "cardId": "kaitha",
    "level": 140
   },
   {
    "cardId": "dorgath",
    "level": 140
   },
   {
    "cardId": "morgana",
    "level": 143,
    "boss": true,
    "displayLabel": "Proyección de Morgana"
   }
  ],
  "rewardStones": 323,
  "rewardZeni": 86100,
  "grantCards": []
 },
 {
  "id": 183,
  "title": "Dos llamas azules",
  "arc": 19,
  "arcTitle": "Ki divino",
  "kind": "Combate de entrenamiento",
  "level": 140,
  "scene": "playa",
  "sceneName": "Playa del amanecer",
  "team": [
   {
    "cardId": "hero-ssj4-lb",
    "level": 141
   },
   {
    "cardId": "joven-saito-ssj2",
    "level": 139
   },
   {
    "cardId": "kael",
    "level": 140
   },
   {
    "cardId": "zuke-ssj",
    "level": 139
   }
  ],
  "enemies": [
   {
    "cardId": "goku-blue",
    "level": 141,
    "boss": true
   },
   {
    "cardId": "vegeta-blue",
    "level": 141,
    "boss": true
   }
  ],
  "rewardStones": 326,
  "rewardZeni": 87200,
  "grantCards": [
   "goku-blue",
   "vegeta-blue"
  ]
 },
 {
  "id": 184,
  "title": "Vegeta no acepta excusas",
  "arc": 19,
  "arcTitle": "Ki divino",
  "kind": "Combate de entrenamiento",
  "level": 141,
  "scene": "sala",
  "sceneName": "Sala del Tiempo",
  "team": [
   {
    "cardId": "hero-ssj4-lb",
    "level": 142
   },
   {
    "cardId": "kael",
    "level": 141
   },
   {
    "cardId": "joven-saito-ssj2",
    "level": 139
   }
  ],
  "enemies": [
   {
    "cardId": "vegeta-blue",
    "level": 142,
    "boss": true
   }
  ],
  "rewardStones": 329,
  "rewardZeni": 88300,
  "grantCards": []
 },
 {
  "id": 185,
  "title": "Goku escucha el ki",
  "arc": 19,
  "arcTitle": "Ki divino",
  "kind": "Combate de entrenamiento",
  "level": 141,
  "scene": "paramo",
  "sceneName": "Valle del viento",
  "team": [
   {
    "cardId": "hero-ssj4-lb",
    "level": 142
   },
   {
    "cardId": "joven-saito-ssj2",
    "level": 140
   },
   {
    "cardId": "kael",
    "level": 141
   }
  ],
  "enemies": [
   {
    "cardId": "goku-blue",
    "level": 142,
    "boss": true
   }
  ],
  "rewardStones": 332,
  "rewardZeni": 89400,
  "grantCards": []
 },
 {
  "id": 186,
  "title": "Vuelven Shallot y Giblet",
  "arc": 19,
  "arcTitle": "Ki divino",
  "kind": "Historia",
  "level": 142,
  "scene": "casa",
  "sceneName": "Refugio de los héroes",
  "team": [],
  "enemies": [],
  "rewardStones": 335,
  "rewardZeni": 90500,
  "grantCards": [
   "shallot-blue",
   "giblet-god"
  ],
  "noBattle": true
 },
 {
  "id": 187,
  "title": "Familia elegida de Daikon",
  "arc": 19,
  "arcTitle": "Ki divino",
  "kind": "Combate de entrenamiento",
  "level": 142,
  "scene": "dojo",
  "sceneName": "Dojo de Daikon",
  "team": [
   {
    "cardId": "hero-ssj4-lb",
    "level": 143
   },
   {
    "cardId": "kael",
    "level": 142
   },
   {
    "cardId": "joven-saito-ssj2",
    "level": 141
   },
   {
    "cardId": "daikon-purificado",
    "level": 142
   }
  ],
  "enemies": [
   {
    "cardId": "shallot-blue",
    "level": 143,
    "boss": true
   },
   {
    "cardId": "giblet-god",
    "level": 143,
    "boss": true
   }
  ],
  "rewardStones": 338,
  "rewardZeni": 91600,
  "grantCards": []
 },
 {
  "id": 188,
  "title": "La puerta que no se abre",
  "arc": 19,
  "arcTitle": "Ki divino",
  "kind": "Combate",
  "level": 143,
  "scene": "demonio",
  "sceneName": "Umbral del Reino Demoníaco",
  "team": [
   {
    "cardId": "hero-ssj4-lb",
    "level": 144
   },
   {
    "cardId": "shallot-blue",
    "level": 143
   },
   {
    "cardId": "giblet-god",
    "level": 143
   },
   {
    "cardId": "kael",
    "level": 144
   },
   {
    "cardId": "joven-saito-ssj2",
    "level": 142
   }
  ],
  "enemies": [
   {
    "cardId": "morgana",
    "level": 146,
    "boss": true,
    "displayLabel": "Proyección de Morgana"
   },
   {
    "cardId": "serath",
    "level": 143
   }
  ],
  "rewardStones": 341,
  "rewardZeni": 92700,
  "grantCards": []
 },
 {
  "id": 189,
  "title": "El Dios Super Saiyan despierta",
  "arc": 19,
  "arcTitle": "Ki divino",
  "kind": "Combate",
  "level": 144,
  "scene": "templo",
  "sceneName": "Templo entre grietas",
  "team": [
   {
    "cardId": "hero-ssj4-lb",
    "level": 145
   },
   {
    "cardId": "kael",
    "level": 144
   },
   {
    "cardId": "joven-saito-ssj2",
    "level": 143
   },
   {
    "cardId": "goku-blue",
    "level": 144
   },
   {
    "cardId": "vegeta-blue",
    "level": 144
   }
  ],
  "enemies": [
   {
    "cardId": "morgana",
    "level": 147,
    "boss": true,
    "displayLabel": "Proyección de Morgana"
   },
   {
    "cardId": "serath",
    "level": 144
   },
   {
    "cardId": "kaitha",
    "level": 144
   },
   {
    "cardId": "dorgath",
    "level": 144
   }
  ],
  "rewardStones": 344,
  "rewardZeni": 93800,
  "grantCards": [
   "hero-god"
  ]
 },
 {
  "id": 190,
  "title": "Rojo contra la divinidad de Morgana",
  "arc": 19,
  "arcTitle": "Ki divino",
  "kind": "Combate",
  "level": 145,
  "scene": "vacio",
  "sceneName": "Corazón de la grieta",
  "team": [
   {
    "cardId": "hero-god",
    "level": 146
   },
   {
    "cardId": "kael",
    "level": 146
   },
   {
    "cardId": "joven-saito-ssj2",
    "level": 145
   },
   {
    "cardId": "shallot-blue",
    "level": 145
   },
   {
    "cardId": "giblet-god",
    "level": 145
   },
   {
    "cardId": "nailaro",
    "level": 144
   }
  ],
  "enemies": [
   {
    "cardId": "morgana",
    "level": 148,
    "boss": true,
    "displayLabel": "Proyección de Morgana"
   },
   {
    "cardId": "serath",
    "level": 145
   },
   {
    "cardId": "kaitha",
    "level": 145
   },
   {
    "cardId": "dorgath",
    "level": 145
   }
  ],
  "rewardStones": 347,
  "rewardZeni": 94900,
  "grantCards": []
 },
 {
  "id": 191,
  "title": "Un dios que respira",
  "arc": 19,
  "arcTitle": "Ki divino",
  "kind": "Combate de entrenamiento",
  "level": 145,
  "scene": "atalaya",
  "sceneName": "La Atalaya",
  "team": [
   {
    "cardId": "hero-god",
    "level": 145
   },
   {
    "cardId": "shallot-blue",
    "level": 145
   },
   {
    "cardId": "giblet-god",
    "level": 145
   },
   {
    "cardId": "kael",
    "level": 145
   },
   {
    "cardId": "joven-saito-ssj2",
    "level": 145
   }
  ],
  "enemies": [
   {
    "cardId": "goku-blue",
    "level": 144
   },
   {
    "cardId": "vegeta-blue",
    "level": 144,
    "boss": true
   }
  ],
  "rewardStones": 350,
  "rewardZeni": 96000,
  "grantCards": []
 },
 {
  "id": 192,
  "title": "El pulso de un dios",
  "arc": 19,
  "arcTitle": "Ki divino",
  "kind": "Combate",
  "level": 146,
  "scene": "templo",
  "sceneName": "Templo del pulso quieto",
  "team": [
   {
    "cardId": "hero-god",
    "level": 146
   },
   {
    "cardId": "goku-blue",
    "level": 146
   },
   {
    "cardId": "vegeta-blue",
    "level": 146
   }
  ],
  "enemies": [
   {
    "cardId": "kaitha",
    "level": 146
   },
   {
    "cardId": "dorgath",
    "level": 148,
    "boss": true
   }
  ],
  "rewardStones": 353,
  "rewardZeni": 97100,
  "grantCards": []
 },
 {
  "id": 193,
  "title": "Glacier escucha la oferta",
  "arc": 20,
  "arcTitle": "Glacier contra Kael",
  "kind": "Combate",
  "level": 146,
  "scene": "paramo",
  "sceneName": "Páramo de los huesos fríos",
  "team": [
   {
    "cardId": "glacier-final",
    "level": 146
   },
   {
    "cardId": "zhalia",
    "level": 146
   },
   {
    "cardId": "gorath",
    "level": 146
   }
  ],
  "enemies": [
   {
    "cardId": "serath",
    "level": 147,
    "boss": true
   },
   {
    "cardId": "kaitha",
    "level": 146
   }
  ],
  "rewardStones": 356,
  "rewardZeni": 98200,
  "grantCards": []
 },
 {
  "id": 194,
  "title": "Oro enterrado",
  "arc": 20,
  "arcTitle": "Glacier contra Kael",
  "kind": "Combate",
  "level": 147,
  "scene": "laboratorio",
  "sceneName": "Laboratorio del linaje de Glacier",
  "team": [
   {
    "cardId": "glacier-final",
    "level": 147
   },
   {
    "cardId": "zhalia",
    "level": 147
   },
   {
    "cardId": "gorath",
    "level": 147
   },
   {
    "cardId": "velkor",
    "level": 147
   }
  ],
  "enemies": [
   {
    "cardId": "dorgath",
    "level": 148,
    "boss": true
   },
   {
    "cardId": "serath",
    "level": 146
   }
  ],
  "rewardStones": 359,
  "rewardZeni": 99300,
  "grantCards": []
 },
 {
  "id": 195,
  "title": "La ciudad que no duerme",
  "arc": 20,
  "arcTitle": "Glacier contra Kael",
  "kind": "Combate",
  "level": 148,
  "scene": "ciudad",
  "sceneName": "Ciudad en alerta",
  "team": [
   {
    "cardId": "kael",
    "level": 148
   },
   {
    "cardId": "joven-saito-ssj2",
    "level": 148
   },
   {
    "cardId": "hero-god",
    "level": 148
   }
  ],
  "enemies": [
   {
    "cardId": "glacier-dorado",
    "level": 150,
    "boss": true
   }
  ],
  "rewardStones": 362,
  "rewardZeni": 100400,
  "grantCards": []
 },
 {
  "id": 196,
  "title": "Sin testigos",
  "arc": 20,
  "arcTitle": "Glacier contra Kael",
  "kind": "Combate",
  "level": 149,
  "scene": "paramo",
  "sceneName": "Páramo vacío",
  "team": [
   {
    "cardId": "kael",
    "level": 149
   }
  ],
  "enemies": [
   {
    "cardId": "glacier-dorado",
    "level": 151,
    "boss": true
   }
  ],
  "rewardStones": 365,
  "rewardZeni": 101500,
  "grantCards": []
 },
 {
  "id": 197,
  "title": "La grieta se cierra sola",
  "arc": 20,
  "arcTitle": "Glacier contra Kael",
  "kind": "Combate",
  "level": 150,
  "scene": "vacio",
  "sceneName": "Vacío entre grietas",
  "team": [
   {
    "cardId": "kael",
    "level": 150
   },
   {
    "cardId": "hero-god",
    "level": 150
   },
   {
    "cardId": "joven-saito-ssj2",
    "level": 150
   }
  ],
  "enemies": [
   {
    "cardId": "glacier-dorado",
    "level": 152,
    "boss": true
   }
  ],
  "rewardStones": 368,
  "rewardZeni": 102600,
  "grantCards": []
 },
 {
  "id": 198,
  "title": "Kael no mata",
  "arc": 20,
  "arcTitle": "Glacier contra Kael",
  "kind": "Combate",
  "level": 151,
  "scene": "paramo",
  "sceneName": "Páramo de la deuda",
  "team": [
   {
    "cardId": "kael",
    "level": 151
   }
  ],
  "enemies": [
   {
    "cardId": "glacier-dorado",
    "level": 153,
    "boss": true
   }
  ],
  "rewardStones": 411,
  "rewardZeni": 103700,
  "grantCards": []
 },
 {
  "id": 199,
  "title": "La grieta sobre la plaza",
  "arc": 20,
  "arcTitle": "Glacier contra Kael",
  "kind": "Combate",
  "level": 151,
  "scene": "ciudad",
  "sceneName": "Plaza de la ciudad",
  "team": [
   {
    "cardId": "hero-god",
    "level": 151
   },
   {
    "cardId": "kael",
    "level": 151
   },
   {
    "cardId": "joven-saito-ssj2",
    "level": 151
   }
  ],
  "enemies": [
   {
    "cardId": "serath",
    "level": 151
   },
   {
    "cardId": "kaitha",
    "level": 153,
    "boss": true
   }
  ],
  "rewardStones": 374,
  "rewardZeni": 104800,
  "grantCards": []
 },
 {
  "id": 200,
  "title": "La capital en alerta",
  "arc": 20,
  "arcTitle": "Glacier contra Kael",
  "kind": "Combate",
  "level": 152,
  "scene": "capital",
  "sceneName": "Capital en alerta",
  "team": [
   {
    "cardId": "hero-god",
    "level": 152
   },
   {
    "cardId": "naraka-potencial",
    "level": 152
   },
   {
    "cardId": "nailaro",
    "level": 152
   }
  ],
  "enemies": [
   {
    "cardId": "dorgath",
    "level": 152
   },
   {
    "cardId": "serath",
    "level": 154,
    "boss": true
   }
  ],
  "rewardStones": 377,
  "rewardZeni": 105900,
  "grantCards": []
 },
 {
  "id": 201,
  "title": "Torneo de noche",
  "arc": 20,
  "arcTitle": "Glacier contra Kael",
  "kind": "Combate",
  "level": 153,
  "scene": "torneo-noche",
  "sceneName": "Torneo de noche",
  "team": [
   {
    "cardId": "hero-god",
    "level": 153
   },
   {
    "cardId": "kael",
    "level": 153
   },
   {
    "cardId": "joven-saito-ssj2",
    "level": 153
   },
   {
    "cardId": "naraka-potencial",
    "level": 153
   },
   {
    "cardId": "nailaro",
    "level": 153
   },
   {
    "cardId": "shallot-blue",
    "level": 153
   }
  ],
  "enemies": [
   {
    "cardId": "serath",
    "level": 153
   },
   {
    "cardId": "kaitha",
    "level": 153
   },
   {
    "cardId": "dorgath",
    "level": 155,
    "boss": true
   }
  ],
  "rewardStones": 380,
  "rewardZeni": 107000,
  "grantCards": []
 },
 {
  "id": 202,
  "title": "El sello se abre por dentro",
  "arc": 20,
  "arcTitle": "Glacier contra Kael",
  "kind": "Combate",
  "level": 154,
  "scene": "demonio",
  "sceneName": "Reino demoníaco",
  "team": [
   {
    "cardId": "hero-god",
    "level": 154
   },
   {
    "cardId": "kael",
    "level": 154
   },
   {
    "cardId": "naraka-potencial",
    "level": 154
   }
  ],
  "enemies": [
   {
    "cardId": "morgana",
    "level": 154,
    "displayLabel": "Proyección de Morgana"
   },
   {
    "cardId": "serath",
    "level": 156,
    "boss": true
   }
  ],
  "rewardStones": 383,
  "rewardZeni": 108100,
  "grantCards": []
 },
 {
  "id": 203,
  "title": "El secreto del ancla",
  "arc": 21,
  "arcTitle": "Morgana divina",
  "kind": "Historia",
  "level": 154,
  "scene": "vacio",
  "sceneName": "Vacío entre grietas",
  "team": [],
  "enemies": [],
  "rewardStones": 386,
  "rewardZeni": 109200,
  "grantCards": [],
  "noBattle": true
 },
 {
  "id": 204,
  "title": "Lo que Kael decide",
  "arc": 21,
  "arcTitle": "Morgana divina",
  "kind": "Historia",
  "level": 155,
  "scene": "casa",
  "sceneName": "Casa de la familia",
  "team": [],
  "enemies": [],
  "rewardStones": 389,
  "rewardZeni": 110300,
  "grantCards": [],
  "noBattle": true
 },
 {
  "id": 205,
  "title": "Morgana empuja",
  "arc": 21,
  "arcTitle": "Morgana divina",
  "kind": "Combate",
  "level": 156,
  "scene": "demonio",
  "sceneName": "Reino demoníaco",
  "team": [
   {
    "cardId": "hero-god",
    "level": 156
   },
   {
    "cardId": "kael",
    "level": 156
   },
   {
    "cardId": "joven-saito-ssj2",
    "level": 156
   }
  ],
  "enemies": [
   {
    "cardId": "morgana",
    "level": 156,
    "displayLabel": "Proyección de Morgana"
   },
   {
    "cardId": "serath",
    "level": 158,
    "boss": true
   }
  ],
  "rewardStones": 392,
  "rewardZeni": 111400,
  "grantCards": []
 },
 {
  "id": 206,
  "title": "Jiren llega",
  "arc": 21,
  "arcTitle": "Morgana divina",
  "kind": "Combate",
  "level": 157,
  "scene": "vacio",
  "sceneName": "Vacío entre grietas",
  "team": [
   {
    "cardId": "hero-god",
    "level": 157
   },
   {
    "cardId": "kael",
    "level": 157
   },
   {
    "cardId": "jiren",
    "level": 157
   }
  ],
  "enemies": [
   {
    "cardId": "morgana",
    "level": 157,
    "displayLabel": "Proyección de Morgana"
   },
   {
    "cardId": "kaitha",
    "level": 159,
    "boss": true
   }
  ],
  "rewardStones": 395,
  "rewardZeni": 112500,
  "grantCards": []
 },
 {
  "id": 207,
  "title": "Morgana divina",
  "arc": 21,
  "arcTitle": "Morgana divina",
  "kind": "Combate",
  "level": 158,
  "scene": "demonio",
  "sceneName": "Reino demoníaco",
  "team": [
   {
    "cardId": "hero-god",
    "level": 158
   },
   {
    "cardId": "kael",
    "level": 158
   },
   {
    "cardId": "jiren",
    "level": 158
   }
  ],
  "enemies": [
   {
    "cardId": "morgana-divina",
    "level": 160,
    "boss": true
   }
  ],
  "rewardStones": 398,
  "rewardZeni": 113600,
  "grantCards": []
 },
 {
  "id": 208,
  "title": "El río bajo el hielo",
  "arc": 21,
  "arcTitle": "Morgana divina",
  "kind": "Combate",
  "level": 159,
  "scene": "vacio",
  "sceneName": "Vacío entre grietas",
  "team": [
   {
    "cardId": "hero-god",
    "level": 159
   },
   {
    "cardId": "kael",
    "level": 159
   },
   {
    "cardId": "jiren",
    "level": 159
   },
   {
    "cardId": "joven-saito-ssj2",
    "level": 159
   },
   {
    "cardId": "shallot-blue",
    "level": 159
   }
  ],
  "enemies": [
   {
    "cardId": "morgana-divina",
    "level": 161,
    "boss": true
   },
   {
    "cardId": "serath",
    "level": 159
   }
  ],
  "rewardStones": 401,
  "rewardZeni": 114700,
  "grantCards": []
 },
 {
  "id": 209,
  "title": "Morgana muere de verdad",
  "arc": 21,
  "arcTitle": "Morgana divina",
  "kind": "Combate final",
  "level": 160,
  "scene": "vacio",
  "sceneName": "Vacío entre grietas",
  "team": [
   {
    "cardId": "hero-blue",
    "level": 160
   },
   {
    "cardId": "kael",
    "level": 160
   },
   {
    "cardId": "jiren",
    "level": 160
   },
   {
    "cardId": "shallot-blue",
    "level": 160
   },
   {
    "cardId": "goku-blue",
    "level": 160
   },
   {
    "cardId": "vegeta-blue",
    "level": 160
   }
  ],
  "enemies": [
   {
    "cardId": "morgana-divina",
    "level": 162,
    "boss": true
   },
   {
    "cardId": "serath",
    "level": 160
   },
   {
    "cardId": "kaitha",
    "level": 160
   },
   {
    "cardId": "dorgath",
    "level": 160
   }
  ],
  "rewardStones": 444,
  "rewardZeni": 115800,
  "grantCards": [
   "hero-blue"
  ]
 },
 {
  "id": 210,
  "title": "Epílogo y exterminio",
  "arc": 21,
  "arcTitle": "Morgana divina",
  "kind": "Historia",
  "level": 160,
  "scene": "casa",
  "sceneName": "Casa de la familia",
  "team": [],
  "enemies": [],
  "rewardStones": 407,
  "rewardZeni": 116900,
  "grantCards": [],
  "noBattle": true
 }
];

export const SAGA4_DIALOGUE: Record<number, StoryScene[]> = {
 "151": [
  {
   "title": "Escena 1 — El crujido — FLASHBACK",
   "flashback": true,
   "lines": [
    {
     "speaker": "Narración",
     "text": "FLASHBACK. La noche anterior, el cielo sobre la Tierra se resquebrajó como cristal fino. No cayó nada. No sonó ninguna alarma. Y eso fue lo peor.",
     "art": "joven-saito"
    },
    {
     "speaker": "Saito",
     "text": "¿Habéis sentido eso? Como si el cielo acabara de abrirse por una costura.",
     "art": "joven-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Esa presencia... La conozco. No puede ser. No otra vez.",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "{hero}, quédate cerca. Saito, ven aquí. Nadie se separa esta noche.",
     "art": "yuna"
    },
    {
     "speaker": "Kael",
     "text": "Así que ha empezado. Lo que llevaba años en silencio ya no va a esperar mucho más.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "Kael, ¿tú sabes qué es eso? Porque tu cara dice que sí y tu boca dice que no.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "Mi cara no ha firmado ningún informe, Saito. Y mi boca tampoco va a inventarse una respuesta.",
     "art": "kael"
    },
    {
     "speaker": "Narración",
     "text": "La grieta se cerró antes de que nadie pudiera medirla. Quedó solo una sensación: algo viejo había empujado desde el otro lado.",
     "art": "kael"
    },
    {
     "speaker": "{hero}",
     "text": "Si vuelve a crujir, quiero estar mirando al cielo. No quiero que nos pille cenando.",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "Pues mañana miramos al cielo con el desayuno. Hoy dormimos por turnos, como en los viejos tiempos.",
     "art": "yuna"
    }
   ]
  },
  {
   "title": "Escena 2 — Una mañana que no encaja",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Amanece sin sirenas. La casa huele a pan tostado y a noche mal dormida.",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "He dormido tres horas y he soñado con grietas. ¿Eso cuenta como entrenamiento mental?",
     "art": "joven-saito"
    },
    {
     "speaker": "{conyuge}",
     "text": "Cuenta como que necesitas zumo y menos dramatismo antes de las ocho.",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "Los sensores de Merus no registraron nave, portal ni ki. Nada entró anoche.",
     "art": "hero-base"
    },
    {
     "speaker": "Saito",
     "text": "¿Y si lo que entró no tiene ki? Como Lapis y Rudo, pero en versión siniestra.",
     "art": "joven-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Lapis y Rudo son de fiar. Lo de anoche no olía a máquina. Olía a... recuerdo.",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "A mí me preocupa otra cosa: que el cielo cruja y la Tierra siga haciendo cola en la panadería como si nada.",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "Eso es bueno, ¿no? La gente tranquila, nosotros vigilando. Para eso estamos.",
     "art": "joven-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Para eso estamos. Pero quiero a todo el mundo localizado hoy. Aka, Kai, Nailo, Lapis, Rudo y Kael.",
     "art": "hero-base"
    },
    {
     "speaker": "Saito",
     "text": "Kael ya está en el tejado. Dice que desde ahí se ve mejor el cielo. Yo creo que le gusta el tejado.",
     "art": "joven-saito"
    }
   ]
  },
  {
   "title": "Escena 3 — Sin nave, sin aviso",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "A mediodía, la capital hierve de gente. En el distrito del puerto, el aire se dobla como sobre una hoguera.",
     "art": "general-luno"
    },
    {
     "speaker": "General Luno",
     "text": "Merus, repíteme eso despacio. ¿Cómo que han aparecido dentro del perímetro?",
     "art": "general-luno"
    },
    {
     "speaker": "Merus",
     "text": "Sin nave, sin cápsula, sin rastro de teletransporte conocido. Estaban en la plaza y, de pronto, había soldados entre la gente.",
     "art": "merus"
    },
    {
     "speaker": "Aka",
     "text": "¿Soldados de quién? Porque si son de Glacier, voy a tener unas palabras muy físicas con ellos.",
     "art": "aka"
    },
    {
     "speaker": "Merus",
     "text": "No llevan insignia de Glacier. No llevan insignia de nadie. Armaduras clásicas, armas de energía y un silencio que da más miedo que los gritos.",
     "art": "merus"
    },
    {
     "speaker": "Lapis",
     "text": "Confirmo: no detecté ki antes de que aparecieran. Ni durante. Es como si el aire los hubiera escupido.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "El aire escupiendo soldados. Vale. La Tierra ha subido de nivel otra vez.",
     "art": "rudo"
    },
    {
     "speaker": "Saito",
     "text": "{padre}, están evacuando el puerto. Si peleamos allí, que sea lejos de la gente.",
     "art": "joven-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Primero la gente, después las preguntas. Kael, cubre la salida norte. Aka, conmigo.",
     "art": "hero-base"
    },
    {
     "speaker": "Kael",
     "text": "Entendido. Y Saito... no te lances de cabeza. Hoy el suelo puede no ser suelo.",
     "art": "kael"
    },
    {
     "speaker": "Narración",
     "text": "En la plaza, un capitán sin bandera levanta la mano. Sus soldados apuntan al cielo, no a la multitud. Esperan a alguien.",
     "art": "gorath"
    }
   ]
  }
 ],
 "152": [
  {
   "title": "Escena 1 — La plaza del puerto",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "La evacuación avanza a gritos y bocinazos. Los soldados sin bandera ocupan la plaza como si la hubieran ensayado.",
     "art": "aka"
    },
    {
     "speaker": "Aka",
     "text": "¡Eh! ¡Los de la armadura bonita! ¿Quién os manda?",
     "art": "aka"
    },
    {
     "speaker": "Capitán sin origen",
     "text": "Nadie que debas conocer, terrícola.",
     "art": "gorath"
    },
    {
     "speaker": "Aka",
     "text": "Terrícola, dice. Se nota que no me conoce. Saito, ¿has oído? Me ha llamado terrícola como insulto.",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "Aka, foco. Hay dos soldados en el tejado de la lonja y otro junto a la grúa.",
     "art": "joven-saito"
    },
    {
     "speaker": "Lapis",
     "text": "Y su capitán tras los contenedores. No emiten ki. Los sigo por el calor y por lo mal que se esconden: dos en el tejado, uno en la grúa y el capitán.",
     "art": "lapis"
    },
    {
     "speaker": "{hero}",
     "text": "No disparan a la gente. Nos están esperando a nosotros.",
     "art": "hero-base"
    },
    {
     "speaker": "Capitán sin origen",
     "text": "{art} {saiyan}. Y su cachorro. Y la peleona. La lista era correcta.",
     "art": "gorath"
    },
    {
     "speaker": "Saito",
     "text": "¿Cachorro? ¡Tengo edad de votar y de partirte la armadura!",
     "art": "joven-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Saito. Respira. Si saben quiénes somos, alguien les ha dado nuestros nombres.",
     "art": "hero-base"
    }
   ]
  },
  {
   "title": "Escena 2 — Sin insignias",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "El combate estalla entre contenedores y redes de pesca. Los soldados pelean con disciplina de ejército viejo, sin gritos y sin miedo.",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Aka",
     "text": "¡Kaioken! ¡A ver si vuestra lista decía también que pego así de fuerte!",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "¡Aka, por tu izquierda! ¡Ese lleva una red de energía!",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Lapis",
     "text": "Red desactivada. De nada. Por cierto, sus armas no tienen número de serie. Ni marca. Ni tornillos normales.",
     "art": "lapis"
    },
    {
     "speaker": "{hero}",
     "text": "Capitán. Última oportunidad: ¿de dónde venís?",
     "art": "hero-base"
    },
    {
     "speaker": "Capitán sin origen",
     "text": "De donde no miráis. De donde nadie mira hasta que es tarde.",
     "art": "gorath"
    },
    {
     "speaker": "Saito",
     "text": "Eso no es una respuesta, es una frase para camiseta.",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Capitán sin origen",
     "text": "Entonces quédate con la camiseta, cachorro. Y con esto.",
     "art": "gorath"
    },
    {
     "speaker": "Narración",
     "text": "El capitán aprieta un amuleto violeta. Su cuerpo se deshace en chispas antes de tocar el suelo.",
     "art": "gorath"
    },
    {
     "speaker": "Aka",
     "text": "¡Eh! ¡No vale desintegrarse cuando pierdes! ¡Eso es trampa en cualquier planeta!",
     "art": "aka"
    }
   ]
  },
  {
   "title": "Escena 3 — Chispas violetas",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Los soldados caídos se deshacen igual: chispas violetas, olor a ozono y ni un solo cuerpo que interrogar.",
     "art": "lapis"
    },
    {
     "speaker": "Lapis",
     "text": "Sin cadáveres, sin armas, sin restos. Solo un amuleto partido. Lo guardo en una bolsa de pruebas, por si acaso.",
     "art": "lapis"
    },
    {
     "speaker": "Merus",
     "text": "La Patrulla no tiene registro de una tecnología así. Ni de una magia así, ya puestos.",
     "art": "merus"
    },
    {
     "speaker": "General Luno",
     "text": "Un ejército que aparece sin nave y desaparece sin dejar muertos. Esto no es una invasión normal.",
     "art": "general-luno"
    },
    {
     "speaker": "Saito",
     "text": "Sabían nuestros nombres. Sabían que vendríamos. ¿Quién les pasa una lista así?",
     "art": "joven-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Alguien que nos conoce desde hace mucho. Y que no quiere que sepamos su nombre todavía.",
     "art": "hero-base"
    },
    {
     "speaker": "Kael",
     "text": "La salida norte quedó limpia, {hero}. Y la grieta de anoche no fue una puerta. Fue un aviso de que algo empuja.",
     "art": "kael"
    },
    {
     "speaker": "Aka",
     "text": "Pues que empuje. Aquí hay gente que empuja de vuelta.",
     "art": "aka"
    },
    {
     "speaker": "{conyuge}",
     "text": "Primero curamos a los heridos y cenamos algo. Los misterios con hambre se piensan peor.",
     "art": "yuna"
    },
    {
     "speaker": "Narración",
     "text": "En la bolsa de pruebas, el amuleto partido late una vez. Solo una. Como un corazón pequeño y paciente.",
     "art": "lapis"
    }
   ]
  }
 ],
 "153": [
  {
   "title": "Escena 1 — El templo de la colina",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Al día siguiente, el templo de la colina amanece rodeado de runas violetas dibujadas en el aire.",
     "art": "nailo"
    },
    {
     "speaker": "Nailo",
     "text": "No toquéis las runas. Respiran. Y lo que respira suele morder.",
     "art": "nailo"
    },
    {
     "speaker": "Kai",
     "text": "Un templo, runas en el aire y monjes encerrados dentro. Esto ya no es cosa de soldados.",
     "art": "kaito"
    },
    {
     "speaker": "Saito",
     "text": "¿Hechiceros? ¿En serio? ¿Ahora también hay hechiceros sin origen? Son tres, y una es hechicera.",
     "art": "joven-saito"
    },
    {
     "speaker": "Hechicero sin origen",
     "text": "El templo guarda algo que no os pertenece. Apartad vuestras manos pequeñas de la puerta.",
     "art": "vharos"
    },
    {
     "speaker": "Kael",
     "text": "Las manos pequeñas han salvado este planeta más veces que tus runas, anciano.",
     "art": "kael"
    },
    {
     "speaker": "Hechicero sin origen",
     "text": "Kael. El guardián callado. También estabas en la lista.",
     "art": "vharos"
    },
    {
     "speaker": "Kael",
     "text": "Pues tachadme. No pienso moverme de esta escalera.",
     "art": "kael"
    },
    {
     "speaker": "Nailo",
     "text": "Kai, el círculo de la izquierda se alimenta del miedo de los monjes. Hay que calmarlos primero.",
     "art": "nailo"
    },
    {
     "speaker": "Kai",
     "text": "Yo hablo con ellos. Tú vigila las runas. Saito, si algo brilla, no lo toques.",
     "art": "kaito"
    },
    {
     "speaker": "Saito",
     "text": "¿Por qué todo el mundo cree que voy a tocar lo que brilla? ...Vale, porque suelo tocarlo.",
     "art": "joven-saito"
    }
   ]
  },
  {
   "title": "Escena 2 — Magia vieja",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Las runas lanzan cadenas de luz. Nailo las detiene con las palmas abiertas, sin prisa y sin enfado.",
     "art": "nailo"
    },
    {
     "speaker": "Nailo",
     "text": "Tu magia es vieja, hechicero. Más vieja que este templo. ¿Quién te enseñó?",
     "art": "nailo"
    },
    {
     "speaker": "Hechicero sin origen",
     "text": "Quien enseña no siempre se deja nombrar, namekiano.",
     "art": "vharos"
    },
    {
     "speaker": "Kai",
     "text": "¡Los monjes están fuera! ¡El círculo pierde fuerza!",
     "art": "kaito"
    },
    {
     "speaker": "Saito",
     "text": "¡Ahora sí que brilla todo! ¡Kael, la escalera se está partiendo!",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Kael",
     "text": "La escalera aguanta. Yo aguanto. Tú pega donde te diga Nailo.",
     "art": "kael"
    },
    {
     "speaker": "Nailo",
     "text": "En el centro del círculo, Saito. Sin rabia. Con precisión.",
     "art": "nailo"
    },
    {
     "speaker": "Saito",
     "text": "Precisión, vale. ¡Masenko!",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Narración",
     "text": "El círculo se rompe como hielo fino. Los hechiceros retroceden, sorprendidos de que un joven les haya leído el truco.",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Hechicero sin origen",
     "text": "La lista no decía que el cachorro pensara.",
     "art": "vharos"
    },
    {
     "speaker": "Saito",
     "text": "¡Dejad de llamarme cachorro, que ya peino canas en el alma!",
     "art": "joven-saito-ssj2"
    }
   ]
  },
  {
   "title": "Escena 3 — Lo que buscaban",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Los hechiceros retroceden entre chispas violetas antes de que nadie pueda retenerlos. Bajo el templo no hay tesoro: solo una cámara vacía y una piedra negra con una corona grabada.",
     "art": "kaito"
    },
    {
     "speaker": "Kai",
     "text": "Buscaban esto. Una piedra con una corona. Sin ki, sin calor, sin nada.",
     "art": "kaito"
    },
    {
     "speaker": "Nailo",
     "text": "No es un arma. Es una señal. Como las que dejan los pastores en las puertas.",
     "art": "nailo"
    },
    {
     "speaker": "Kael",
     "text": "O como las que dejan los acreedores. Alguien marca lo que considera suyo.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "¿La Tierra marcada como propiedad de alguien? Ni de broma.",
     "art": "joven-saito"
    },
    {
     "speaker": "Merus",
     "text": "Por radio: hay informes parecidos en tres continentes. Soldados en puertos, hechiceros en templos y ruinas.",
     "art": "merus"
    },
    {
     "speaker": "General Luno",
     "text": "Patrón claro: buscan lugares viejos. Lugares con historia. Lugares donde algo estuvo sellado.",
     "art": "general-luno"
    },
    {
     "speaker": "{hero}",
     "text": "Por radio: sellado... Esa palabra no me gusta nada.",
     "art": "hero-base"
    },
    {
     "speaker": "Nailo",
     "text": "A mí tampoco. Pero el miedo no es un mapa. Sigamos las marcas y encontraremos la mano.",
     "art": "nailo"
    },
    {
     "speaker": "Narración",
     "text": "La corona grabada en la piedra se tiñe de violeta un instante. Nadie lo ve. Casi nadie.",
     "art": "kael"
    }
   ]
  }
 ],
 "154": [
  {
   "title": "Escena 1 — El amuleto partido",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "En el laboratorio de la Patrulla, el amuleto partido flota sobre una mesa de contención.",
     "art": "lapis"
    },
    {
     "speaker": "Lapis",
     "text": "No es tecnología. No es solo magia. Es las dos cosas cosidas con muy mal gusto.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "¿Cosidas? ¿Como un peluche del mal?",
     "art": "rudo"
    },
    {
     "speaker": "Merus",
     "text": "La costura es una runa de retorno. Al romperse, lo que sea que vino vuelve a su origen... si es que el cuerpo estuvo aquí alguna vez, y no solo una proyección.",
     "art": "merus"
    },
    {
     "speaker": "General Luno",
     "text": "Por eso no quedan cadáveres. Ni prisioneros. Ni respuestas.",
     "art": "general-luno"
    },
    {
     "speaker": "Lapis",
     "text": "El retorno apunta a un vector que no existe en nuestros mapas. No es otro planeta. Es... fuera del mapa.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "Fuera del mapa suena a sitio donde no hay cobertura ni bocadillos. Paso.",
     "art": "rudo"
    },
    {
     "speaker": "General Luno",
     "text": "Si alguien quiere recuperar este amuleto, vendrá a por él. Y quiero estar mirando cuando pase.",
     "art": "general-luno"
    },
    {
     "speaker": "Merus",
     "text": "Entonces hoy el laboratorio es una trampa. Y nosotros, el queso.",
     "art": "merus"
    },
    {
     "speaker": "Rudo",
     "text": "Me encanta ser queso. Es mi segundo trabajo favorito después de ser androide.",
     "art": "rudo"
    }
   ]
  },
  {
   "title": "Escena 2 — Vienen a por las pruebas",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Las luces parpadean. Soldados sin bandera aparecen entre las mesas como si siempre hubieran estado allí, con una capitana y un soldado de élite al frente.",
     "art": "rudo"
    },
    {
     "speaker": "Soldado sin origen",
     "text": "Entregad el amuleto. No habrá segunda petición.",
     "art": "soldado-raso-glacier"
    },
    {
     "speaker": "Rudo",
     "text": "¿Segunda petición? Tío, ni siquiera ha habido primera. Esto es un asalto con buenos modales.",
     "art": "rudo"
    },
    {
     "speaker": "Lapis",
     "text": "Rudo, protege a los técnicos. Yo me encargo de los de la puerta.",
     "art": "lapis"
    },
    {
     "speaker": "Merus",
     "text": "¡General, por la escalera de incendios! ¡Quieren la mesa de contención!",
     "art": "merus"
    },
    {
     "speaker": "General Luno",
     "text": "Que la quieran. Lapis, Rudo: sin destruir el laboratorio, si puede ser.",
     "art": "general-luno"
    },
    {
     "speaker": "Rudo",
     "text": "Sin destruir el laboratorio, dice. Como si yo destruyera laboratorios por afición.",
     "art": "rudo"
    },
    {
     "speaker": "Lapis",
     "text": "El mes pasado rompiste una pared.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "Era una pared sospechosa. Y hoy voy a ser finísimo, ya verás.",
     "art": "rudo"
    },
    {
     "speaker": "Narración",
     "text": "Rudo pelea entre probetas sin romper ni una. Lapis apaga armas con dos dedos y cara de aburrimiento.",
     "art": "lapis"
    }
   ]
  },
  {
   "title": "Escena 3 — Fuera del mapa",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "El último soldado se deshace en chispas. El amuleto, en su mesa, sigue latiendo despacio.",
     "art": "merus"
    },
    {
     "speaker": "Merus",
     "text": "Han venido a por una prueba, no a conquistar. Eso significa que temen que aprendamos.",
     "art": "merus"
    },
    {
     "speaker": "General Luno",
     "text": "Bien. Que teman. Lapis, ¿puedes seguir el vector de retorno?",
     "art": "general-luno"
    },
    {
     "speaker": "Lapis",
     "text": "Puedo seguirlo hasta donde deja de ser un lugar. Después... es como mirar una puerta cerrada desde dentro.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "¿Desde dentro de qué?",
     "art": "rudo"
    },
    {
     "speaker": "Lapis",
     "text": "Esa es la pregunta, Rudo. Creo que ya estamos dentro de algo. Y algo empuja para salir.",
     "art": "lapis"
    },
    {
     "speaker": "General Luno",
     "text": "Informaré a {hero}. Y quiero patrullas en cada templo, ruina y puerto del planeta.",
     "art": "general-luno"
    },
    {
     "speaker": "Merus",
     "text": "General, son miles de lugares.",
     "art": "merus"
    },
    {
     "speaker": "General Luno",
     "text": "Pues empezamos por los que tengan corona grabada en alguna piedra.",
     "art": "general-luno"
    },
    {
     "speaker": "Narración",
     "text": "En la pantalla, el vector de retorno dibuja una espiral violeta. En el centro, un punto que no debería existir.",
     "art": "lapis"
    }
   ]
  }
 ],
 "155": [
  {
   "title": "Escena 1 — La costa de Aka",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "La costa amanece con una tormenta que no venía en ningún parte meteorológico. Sobre las nubes, tres figuras con capa: dos hechiceros y una hechicera sin origen.",
     "art": "aka"
    },
    {
     "speaker": "Aka",
     "text": "Esto no es tiempo de playa. Esto es tiempo de hechicero con mala leche.",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "Los pescadores están atrapados en el espigón. ¡Kael, el oleaje va a partir el muelle!",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "Yo sujeto el muelle. Tú saca a la gente. Aka, busca al que mueve las nubes.",
     "art": "kael"
    },
    {
     "speaker": "Nailo",
     "text": "El viento gira contra las agujas del reloj. Alguien lo está cosiendo desde arriba.",
     "art": "nailo"
    },
    {
     "speaker": "Hechicero sin origen",
     "text": "La costa también estaba marcada, peleona. Todo lo viejo vuelve a su dueña.",
     "art": "vharos"
    },
    {
     "speaker": "Aka",
     "text": "¿Dueña? Aquí la única dueña de esta costa soy yo, que la barro cada verano.",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "¡Aka, no discutas con el hechicero, pégale!",
     "art": "joven-saito"
    },
    {
     "speaker": "Aka",
     "text": "Estoy en ello, Saito. Primero le dejo claro el concepto de propiedad.",
     "art": "aka"
    },
    {
     "speaker": "Narración",
     "text": "Una ola enorme se levanta sobre el puerto. Kael la parte con un solo brazo, sin cambiar de expresión.",
     "art": "kael"
    }
   ]
  },
  {
   "title": "Escena 2 — Tormenta cosida",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Nailo camina sobre el agua revuelta con las manos juntas. La tormenta duda, como si escuchara.",
     "art": "nailo"
    },
    {
     "speaker": "Nailo",
     "text": "El mar no quiere esta pelea. Tu hechizo lo obliga, y lo obligado se rompe.",
     "art": "nailo"
    },
    {
     "speaker": "Hechicero sin origen",
     "text": "Todo se rompe, namekiano. Hasta los sellos. Hasta los planetas.",
     "art": "vharos"
    },
    {
     "speaker": "Saito",
     "text": "¡Pescadores a salvo! ¡Ahora sí, a por el de las nubes!",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Aka",
     "text": "¡Kaioken! ¡Baja de ahí, cobarde con capa!",
     "art": "aka"
    },
    {
     "speaker": "Kael",
     "text": "Aka, su escudo se alimenta de la tormenta. Primero corta el hilo, luego pega.",
     "art": "kael"
    },
    {
     "speaker": "Nailo",
     "text": "El hilo está en la boya del faro. Saito, ¿puedes llegar sin tocar el agua?",
     "art": "nailo"
    },
    {
     "speaker": "Saito",
     "text": "Puedo llegar volando y con estilo. ¡Mirad y aprended!",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Narración",
     "text": "Saito arranca la runa de la boya. La tormenta se desinfla como un globo pinchado.",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Hechicero sin origen",
     "text": "La lista... la lista no decía esto.",
     "art": "vharos"
    },
    {
     "speaker": "Aka",
     "text": "Vuestra lista está desactualizada, colega. Actualizadla con un puñetazo.",
     "art": "aka"
    }
   ]
  },
  {
   "title": "Escena 3 — Lo viejo vuelve",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Los tres hechiceros se deshacen en chispas sobre el mar en calma. Queda una boya rota y mucha gente empapada.",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "«Todo lo viejo vuelve a su dueña». ¿Dueña de qué? ¿De la costa? ¿Del templo? ¿De la Tierra?",
     "art": "joven-saito"
    },
    {
     "speaker": "Nailo",
     "text": "De algo más viejo que todo eso, me temo.",
     "art": "nailo"
    },
    {
     "speaker": "Kael",
     "text": "Las marcas aparecen donde hubo sellos, batallas o promesas. Alguien revisa su antigua casa.",
     "art": "kael"
    },
    {
     "speaker": "Aka",
     "text": "Pues que sepa que la casa tiene inquilinos y que pagamos el alquiler a puñetazos.",
     "art": "aka"
    },
    {
     "speaker": "{hero}",
     "text": "Por radio: buen trabajo en la costa. Aquí, en la capital, han aparecido runas en el museo de historia.",
     "art": "hero-base"
    },
    {
     "speaker": "Saito",
     "text": "{padre}, esto ya no son ataques sueltos. Es una búsqueda. Están peinando el planeta.",
     "art": "joven-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Lo sé. Y cada día peinan más cerca de nosotros.",
     "art": "hero-base"
    },
    {
     "speaker": "Narración",
     "text": "En el museo, entre vitrinas de cerámica antigua, una corona de piedra abre los ojos de violeta.",
     "art": "hero-base"
    }
   ]
  }
 ],
 "156": [
  {
   "title": "Escena 1 — Proteger sin gloria — FLASHBACK",
   "flashback": true,
   "lines": [
    {
     "speaker": "Narración",
     "text": "FLASHBACK. Años atrás, en el patio de casa, un Saito niño entrenaba con una escoba como si fuera un arma legendaria.",
     "art": "nino-saito"
    },
    {
     "speaker": "Saito",
     "text": "¡Cuando sea mayor, pelearé contra el villano más fuerte del universo y todo el mundo sabrá mi nombre!",
     "art": "nino-saito"
    },
    {
     "speaker": "{hero}",
     "text": "¿Y si el villano más fuerte no viene nunca? ¿Qué harás entonces?",
     "art": "hero-base"
    },
    {
     "speaker": "Saito",
     "text": "Pues... entrenar. Y esperar. Y comer mucho.",
     "art": "nino-saito"
    },
    {
     "speaker": "{conyuge}",
     "text": "Y ayudar en casa. Los héroes también barren, Saito.",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "Escúchame bien: proteger no es buscar al más fuerte. Es estar donde hace falta, aunque nadie mire.",
     "art": "hero-base"
    },
    {
     "speaker": "Saito",
     "text": "¿Aunque sea aburrido? ¿Aunque sea sujetar un muelle o sacar pescadores del agua?",
     "art": "nino-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Sobre todo entonces. La gloria llega sola o no llega. La gente, en cambio, te necesita hoy.",
     "art": "hero-base"
    },
    {
     "speaker": "Saito",
     "text": "Vale. Pero si viene el villano más fuerte, me dejáis pelear, ¿eh?",
     "art": "nino-saito"
    },
    {
     "speaker": "{conyuge}",
     "text": "Si viene, pelearemos en familia. Y luego cenamos. En ese orden.",
     "art": "yuna"
    }
   ]
  },
  {
   "title": "Escena 2 — Emboscada en el dojo",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "De vuelta al presente: el dojo de Kai amanece con las puertas abiertas y el tatami cubierto de ceniza violeta.",
     "art": "kaito"
    },
    {
     "speaker": "Kai",
     "text": "Nadie entra en mi dojo sin saludar. Es la primera norma. La segunda es no dejar ceniza mágica.",
     "art": "kaito"
    },
    {
     "speaker": "Capitán sin origen",
     "text": "Kai. El humano. El que pelea sin transformarse. Curioso espécimen.",
     "art": "gorath"
    },
    {
     "speaker": "Kai",
     "text": "Espécimen, dice. Aka, ¿este también trae lista?",
     "art": "kaito"
    },
    {
     "speaker": "Aka",
     "text": "Traen lista, traen ceniza y traen muy mala educación. ¡A por ellos!",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "¡Rudo, la puerta trasera! ¡Quieren rodear el patio!",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Rudo",
     "text": "Puerta trasera cubierta. Y oye, estos saben dónde está cada salida. Han estudiado el dojo.",
     "art": "rudo"
    },
    {
     "speaker": "Capitán sin origen",
     "text": "Hemos estudiado todo lo que importa. Vuestras casas. Vuestras rutas. Vuestros nombres.",
     "art": "gorath"
    },
    {
     "speaker": "Kai",
     "text": "Pues habéis estudiado mal una cosa: en este dojo, el que entra sin saludar, sale sin prisa... o no sale.",
     "art": "kaito"
    },
    {
     "speaker": "Narración",
     "text": "Kai pelea sin gritos y sin transformarse: pasos cortos, manos exactas, soldados cayendo como fichas, mientras Kael cubre el patio y contiene a la hechicera y al soldado de élite para que nadie escape por el tejado.",
     "art": "kaito"
    }
   ]
  },
  {
   "title": "Escena 3 — Nos conocen",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Los atacantes se deshacen en chispas. En el tatami queda dibujado, con ceniza, un mapa de la ciudad.",
     "art": "aka"
    },
    {
     "speaker": "Aka",
     "text": "Han marcado nuestras casas. La mía, la de Kai, la vuestra, Saito.",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "Nos conocen. Nombres, rutas, dojos, costas. ¿Desde cuándo nos vigilan?",
     "art": "joven-saito"
    },
    {
     "speaker": "Kai",
     "text": "Desde antes de la grieta, seguro. La grieta no fue el principio. Fue el momento en que dejaron de esconderse.",
     "art": "kaito"
    },
    {
     "speaker": "Rudo",
     "text": "Lapis dice que el amuleto late más fuerte cada día. Como si algo se acercara a la puerta.",
     "art": "rudo"
    },
    {
     "speaker": "{hero}",
     "text": "Por radio: entonces dejamos de esperar en casa. Consejo en la Atalaya, mañana. Todos.",
     "art": "hero-base"
    },
    {
     "speaker": "Kael",
     "text": "Yo iré. Y esta vez no me sentaré en la escalera.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "Kael en un consejo. Esto se está poniendo serio de verdad.",
     "art": "joven-saito"
    },
    {
     "speaker": "Narración",
     "text": "Esa noche, nadie duerme del todo. En cada casa marcada, alguien vigila la ventana por turnos.",
     "art": "joven-saito"
    }
   ]
  }
 ],
 "157": [
  {
   "title": "Escena 1 — Consejo en la Atalaya",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "La Atalaya de la Tierra reúne a todos sobre las nubes. Abajo, el planeta parece tranquilo. Es mentira.",
     "art": "hero-base"
    },
    {
     "speaker": "General Luno",
     "text": "Resumen: soldados y hechiceros sin origen, marcas de corona, amuletos de retorno y una lista con nuestros nombres.",
     "art": "general-luno"
    },
    {
     "speaker": "Merus",
     "text": "La Patrulla Galáctica no tiene precedentes. Ni el ejército de Glacier actúa así.",
     "art": "merus"
    },
    {
     "speaker": "Daikon",
     "text": "Glacier no es. Conozco su disciplina, sus armaduras y su manera de firmar el miedo. Esto es más viejo.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Saito",
     "text": "Daikon, tú que has visto de todo: ¿qué clase de ejército no deja cadáveres?",
     "art": "joven-saito"
    },
    {
     "speaker": "Daikon",
     "text": "Uno que no quiere ser contado. O uno cuyo dueño teme que contemos hasta su puerta.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Nailo",
     "text": "Las runas huelen a magia de sellos. De la que encierra cosas, no de la que las libera.",
     "art": "nailo"
    },
    {
     "speaker": "Kael",
     "text": "O de la que comprueba si el sello aguanta. Como quien golpea una pared para oír si está hueca.",
     "art": "kael"
    },
    {
     "speaker": "{hero}",
     "text": "¿Y si la pared está hueca, Kael?",
     "art": "hero-base"
    },
    {
     "speaker": "Kael",
     "text": "Entonces lo que hay detrás ya sabe que lo sabemos. Y vendrá a por las marcas que faltan.",
     "art": "kael"
    },
    {
     "speaker": "Lapis",
     "text": "Las marcas que faltan... El mapa de ceniza tenía un hueco. Justo aquí. En la Atalaya.",
     "art": "lapis"
    }
   ]
  },
  {
   "title": "Escena 2 — La marca que falta",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "El suelo de la Atalaya se ilumina con runas. Un soldado y tres hechiceros —una de ellos hechicera— aparecen entre las columnas.",
     "art": "kael"
    },
    {
     "speaker": "Hechicero sin origen",
     "text": "La Atalaya también estaba marcada. Solo faltaba que os reunirais para abrirla.",
     "art": "vharos"
    },
    {
     "speaker": "Aka",
     "text": "¡Nos han usado de llave! ¡Qué rabia me da ser una llave!",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "¡{padre}, protejo la salida! ¡Que nadie caiga de aquí arriba!",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "{hero}",
     "text": "Kael, el centro es tuyo. Nailo, rompe las runas. Lapis, que no toquen el borde. Aka, Kai: sacad al consejo de aquí.",
     "art": "hero-base"
    },
    {
     "speaker": "Kael",
     "text": "Centro cubierto. Que vengan de uno en uno o de diez en diez.",
     "art": "kael"
    },
    {
     "speaker": "Nailo",
     "text": "Las runas se alimentan de nuestra reunión. Si nos separamos, pierden fuerza.",
     "art": "nailo"
    },
    {
     "speaker": "Lapis",
     "text": "Separados pero coordinados. Como una banda de música con puños.",
     "art": "lapis"
    },
    {
     "speaker": "Narración",
     "text": "El equipo se dispersa por la Atalaya y el círculo violeta se agrieta. El hechicero mayor retrocede.",
     "art": "nailo"
    },
    {
     "speaker": "Hechicero sin origen",
     "text": "La dueña tenía razón: sois un problema que se mueve.",
     "art": "vharos"
    },
    {
     "speaker": "Kael",
     "text": "Dile a tu dueña que el problema tiene nombre y dirección. Y que no piensa mudarse.",
     "art": "kael"
    }
   ]
  },
  {
   "title": "Escena 3 — Una palabra antigua",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Los soldados y hechiceros se deshacen en chispas violetas y la Atalaya queda en silencio, con las columnas marcadas de violeta y el cielo demasiado limpio.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Daikon",
     "text": "«La dueña». En mis tiempos, solo una clase de ser se hacía llamar así por sus ejércitos.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "{hero}",
     "text": "Daikon. Si sabes algo, dilo. Sin rodeos de saiyan viejo.",
     "art": "hero-base"
    },
    {
     "speaker": "Daikon",
     "text": "Sé que hay nombres que no se pronuncian hasta estar seguro. Y yo aún no lo estoy. Casi, pero no.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Saito",
     "text": "¿Casi? ¿Qué te falta para estar seguro?",
     "art": "joven-saito"
    },
    {
     "speaker": "Daikon",
     "text": "Una señal de alguien que mire desde más lejos que nosotros. Desde mucho más lejos.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Kai",
     "text": "¿Desde el más allá? Kaio del Norte lleva años en silencio.",
     "art": "kaito"
    },
    {
     "speaker": "Nailo",
     "text": "El silencio del más allá también es un mensaje, Kai. Solo hay que saber escucharlo.",
     "art": "nailo"
    },
    {
     "speaker": "Narración",
     "text": "Esa noche, Kai medita en la Atalaya hasta que las estrellas se mueven. Y algo, muy lejos, se gira hacia él.",
     "art": "kaito"
    }
   ]
  }
 ],
 "158": [
  {
   "title": "Escena 1 — El planeta de Kaio del Norte",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Muy lejos de la Tierra, en el más allá, un planeta pequeño gira bajo un cielo de nubes doradas.",
     "art": "kaio-del-norte"
    },
    {
     "speaker": "Kaio del Norte",
     "text": "¡Otra vez ese picor en las antenas! Y no es el polen, que aquí no hay polen.",
     "art": "kaio-del-norte"
    },
    {
     "speaker": "Kaio del Norte",
     "text": "A ver... Tierra, grieta, soldados sin bandera, hechiceros con runas de sello...",
     "art": "kaio-del-norte"
    },
    {
     "speaker": "Kaio del Norte",
     "text": "No, no, no. Esa firma de ki no puede ser. La enterramos. La sellamos. ¡Le pusimos tres candados y una nota de «no abrir»!",
     "art": "kaio-del-norte"
    },
    {
     "speaker": "Narración",
     "text": "Kaio del Norte corre en círculos alrededor de su casa, con las manos en la cabeza.",
     "art": "kaio-del-norte"
    },
    {
     "speaker": "Kaio del Norte",
     "text": "Si es ella, los de la Tierra tienen que saberlo ya. ¡Kai! ¡{hero}! ¡Alguien con antenas receptivas!",
     "art": "kaio-del-norte"
    },
    {
     "speaker": "Kaio del Norte",
     "text": "La señal rebota. Algo la está tapando. Hechiceros, seguro. Siempre tapando señales, los muy...",
     "art": "kaio-del-norte"
    },
    {
     "speaker": "Narración",
     "text": "La voz de Kaio se pierde entre interferencias violetas, como una radio vieja bajo una tormenta.",
     "art": "kaio-del-norte"
    },
    {
     "speaker": "Kaio del Norte",
     "text": "Pues a gritar más fuerte. ¡Kai! ¡Kai, despierta, que esto es importante!",
     "art": "kaio-del-norte"
    }
   ]
  },
  {
   "title": "Escena 2 — Interferencia violeta",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "En la Atalaya, Kai abre los ojos de golpe. La meditación se rompe como un vaso.",
     "art": "kaito"
    },
    {
     "speaker": "Kai",
     "text": "¡He oído algo! Una voz... vieja, nerviosa y muy conocida.",
     "art": "kaito"
    },
    {
     "speaker": "Aka",
     "text": "¿Kaio del Norte? ¿Después de años de silencio?",
     "art": "aka"
    },
    {
     "speaker": "Kai",
     "text": "Solo un fragmento: «...no es... ella...». Y luego interferencia. Como si alguien tapara la señal con las manos.",
     "art": "kaito"
    },
    {
     "speaker": "Nailo",
     "text": "Las runas de la Atalaya laten al ritmo de tu meditación, Kai. Te están escuchando escuchar.",
     "art": "nailo"
    },
    {
     "speaker": "Kael",
     "text": "Entonces que escuchen esto: quien tape la voz de un amigo nuestro va a tener que taparnos a todos.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "¡Tres hechiceros en las columnas otra vez —una hechicera entre ellos— y un soldado cubriéndolos! ¡Vienen a cortar la señal!",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Aka",
     "text": "Pues que corten. Yo les corto el paso. ¡Kai, sigue meditando, que nosotros hacemos de antena con puños!",
     "art": "aka"
    },
    {
     "speaker": "Kai",
     "text": "Meditar con una batalla al lado. Mi maestro estaría orgulloso. O horrorizado.",
     "art": "kaito"
    },
    {
     "speaker": "Narración",
     "text": "Kai cierra los ojos en mitad del combate. A su alrededor, el equipo forma un círculo de puños y ki.",
     "art": "kaito"
    }
   ]
  },
  {
   "title": "Escena 3 — Un fragmento más",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Los hechiceros caen. La interferencia se afina un instante, como una puerta entreabierta.",
     "art": "kaio-del-norte"
    },
    {
     "speaker": "Kaio del Norte",
     "text": "¡Kai! ¡Escúchame! ¡No vienen solos! ¡Los mueve una voluntad antigua!",
     "art": "kaio-del-norte"
    },
    {
     "speaker": "Kai",
     "text": "¡Kaio! ¿Qué voluntad? ¡Dime el nombre!",
     "art": "kaito"
    },
    {
     "speaker": "Kaio del Norte",
     "text": "¡La que sellasteis! ¡La de la corona! ¡Está reclutando desde detrás del sello!",
     "art": "kaio-del-norte"
    },
    {
     "speaker": "Aka",
     "text": "¿La de la corona? ¿La dueña? Kai, pregúntale quién es la dueña.",
     "art": "aka"
    },
    {
     "speaker": "Kaio del Norte",
     "text": "¡No puedo sostener la señal! ¡Mañana, en la capital, intentaré...!",
     "art": "kaio-del-norte"
    },
    {
     "speaker": "Narración",
     "text": "La voz se corta. Queda el viento de la Atalaya y cuatro caras mirándose.",
     "art": "kaito"
    },
    {
     "speaker": "Nailo",
     "text": "«La que sellasteis». Solo hay un sello así en nuestra historia, y todos lo sabéis.",
     "art": "nailo"
    },
    {
     "speaker": "Kael",
     "text": "Decirlo en voz alta no lo hace más real. Pero callarlo tampoco lo hace menos peligroso.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "Mañana en la capital. Kaio intentará hablar otra vez. Y seguro que ellos también vienen.",
     "art": "joven-saito"
    },
    {
     "speaker": "Aka",
     "text": "Que vengan. Esta vez la lista la hacemos nosotros.",
     "art": "aka"
    }
   ]
  }
 ],
 "159": [
  {
   "title": "Escena 1 — La plaza mayor",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "La capital amanece evacuada por sectores. En la plaza mayor, el equipo espera bajo un cielo violeta.",
     "art": "hero-base"
    },
    {
     "speaker": "General Luno",
     "text": "Evacuación completa. Si Kaio del Norte va a hablar, que sea sin civiles de por medio.",
     "art": "general-luno"
    },
    {
     "speaker": "Merus",
     "text": "Los sensores marcan apariciones en todo el centro. Soldados, un hechicero y una soldada de élite, coordinados.",
     "art": "merus"
    },
    {
     "speaker": "Lapis",
     "text": "Coordinados y puntuales. Odio a los enemigos puntuales.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "Yo odio a los que no dejan cadáveres. ¿Cómo les pongo nota si se deshacen?",
     "art": "rudo"
    },
    {
     "speaker": "Saito",
     "text": "{padre}, la plaza está vacía. Hoy puedo pelear sin mirar por encima del hombro.",
     "art": "joven-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Pelea con la cabeza, Saito. Hoy no buscamos ganar una plaza. Buscamos oír un nombre.",
     "art": "hero-base"
    },
    {
     "speaker": "Kael",
     "text": "Ahí vienen. Y traen más runas que nunca. Quieren tapar el cielo entero.",
     "art": "kael"
    },
    {
     "speaker": "Aka",
     "text": "Pues les rompemos las runas y les oímos el nombre. Plan perfecto.",
     "art": "aka"
    },
    {
     "speaker": "Narración",
     "text": "Las runas se encienden sobre la plaza como una cúpula violeta. Dentro, el aire sabe a tormenta.",
     "art": "aka"
    }
   ]
  },
  {
   "title": "Escena 2 — La cúpula violeta",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "El combate llena la plaza de luz. Cada runa rota aclara un poco la señal del más allá.",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Kai",
     "text": "¡Desde la Atalaya os oigo por el vínculo! ¡Kaio está empujando la voz a través de la cúpula!",
     "art": "kaito"
    },
    {
     "speaker": "Capitán sin origen",
     "text": "¡Cerrad la cúpula! ¡La dueña no quiere testigos del más allá!",
     "art": "gorath"
    },
    {
     "speaker": "Aka",
     "text": "¡La dueña otra vez! ¡Capitán, tu dueña tiene un nombre y hoy lo vamos a oír!",
     "art": "aka"
    },
    {
     "speaker": "Lapis",
     "text": "Runa del norte rota. Runa del este, casi. Rudo, la del oeste es tuya.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "¡Runa del oeste, voy a por ti con todo mi cariño androide!",
     "art": "rudo"
    },
    {
     "speaker": "Saito",
     "text": "¡Kael, el hechicero de la fuente está rehaciendo el círculo!",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Kael",
     "text": "Ya no. La fuente es mía ahora. Que busque otro sitio para sus dibujos.",
     "art": "kael"
    },
    {
     "speaker": "{hero}",
     "text": "¡Kai, ahora! ¡La cúpula se abre, empuja con él desde la Atalaya!",
     "art": "hero-base"
    },
    {
     "speaker": "Narración",
     "text": "La cúpula se agrieta y una voz antigua cae sobre la plaza como lluvia de verano.",
     "art": "kaio-del-norte"
    }
   ]
  },
  {
   "title": "Escena 3 — El nombre",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Los enemigos retroceden entre chispas. La voz de Kaio del Norte resuena en cada cabeza de la plaza.",
     "art": "kaio-del-norte"
    },
    {
     "speaker": "Kaio del Norte",
     "text": "¡Escuchadme todos! ¡La voluntad que mueve a estos ejércitos tiene nombre!",
     "art": "kaio-del-norte"
    },
    {
     "speaker": "Kaio del Norte",
     "text": "¡Es Morgana, como temíais desde que oísteis su voz! Desde detrás del sello ha reclutado hechiceros y soldados del espacio para su venganza.",
     "art": "kaio-del-norte"
    },
    {
     "speaker": "Saito",
     "text": "Morgana... Su voz en el sello y ahora un ejército. Era ella desde el principio.",
     "art": "joven-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Lo sabía y no quería saberlo. Kaio, ¿está libre? ¿Ha salido del sello?",
     "art": "hero-base"
    },
    {
     "speaker": "Kaio del Norte",
     "text": "¡No libre, pero el sello tiene grietas y su voz pasa! ¡Sus súbditos hacen el trabajo fuera!",
     "art": "kaio-del-norte"
    },
    {
     "speaker": "Aka",
     "text": "Súbditos. Entonces los de la lista tienen jefes con nombre. Bien. A los jefes se les puede pegar.",
     "art": "aka"
    },
    {
     "speaker": "Kaio del Norte",
     "text": "¡Y ojo: los capitanes y hechiceros sin origen que habéis peleado eran proyecciones de sus súbditos a través de las grietas, no ellos en persona! ¡Mañana os doy sus nombres con calma!",
     "art": "kaio-del-norte"
    },
    {
     "speaker": "Kael",
     "text": "Morgana reclutando ejércitos. El tablero vuelve a moverse.",
     "art": "kael"
    },
    {
     "speaker": "Narración",
     "text": "En la plaza vacía, una última runa se apaga. En su centro, una corona violeta parpadea y desaparece.",
     "art": "hero-ssj4-lb"
    }
   ]
  }
 ],
 "160": [
  {
   "title": "Escena 1 — El aviso completo",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Al amanecer, en el valle de Kael, el equipo escucha a Kaio del Norte sin interferencias por fin.",
     "art": "kaio-del-norte"
    },
    {
     "speaker": "Kaio del Norte",
     "text": "A ver, con calma y por orden. Morgana sigue sellada, pero la grieta deja pasar su voz y su magia pequeña.",
     "art": "kaio-del-norte"
    },
    {
     "speaker": "Kaio del Norte",
     "text": "Con esa voz ha reclutado hechiceros y soldados del espacio. Les promete poder, venganza y una corona nueva.",
     "art": "kaio-del-norte"
    },
    {
     "speaker": "Nailo",
     "text": "Por eso buscan lugares sellados: comprueban qué candados aguantan y cuáles no.",
     "art": "nailo"
    },
    {
     "speaker": "Kaio del Norte",
     "text": "Exacto. Y escuchad los nombres, que ya es hora: sus soldados son Zhalia, Gorath y Velkor; sus hechiceros, Orvath, Nyxara y Vharos. Hasta hoy solo habéis peleado contra proyecciones suyas; los de verdad vienen ahora, de uno en uno.",
     "art": "kaio-del-norte"
    },
    {
     "speaker": "Saito",
     "text": "Que vengan con nombre. Así sabré a quién estoy ganando.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kai",
     "text": "Kaio, ¿por qué no avisaste antes?",
     "art": "kaito"
    },
    {
     "speaker": "Kaio del Norte",
     "text": "¡Porque su magia tapaba la señal, Kai! ¡Llevo días gritando como un loco en mi planeta!",
     "art": "kaio-del-norte"
    },
    {
     "speaker": "{hero}",
     "text": "Gracias por gritar, Kaio. Ahora sabemos contra quién peleamos.",
     "art": "hero-base"
    },
    {
     "speaker": "Kael",
     "text": "Contra su ejército primero. Contra ella... cuando el sello decida.",
     "art": "kael"
    },
    {
     "speaker": "Narración",
     "text": "El valle tiembla. Runas violetas brotan entre las piedras como flores de cristal.",
     "art": "kael"
    }
   ]
  },
  {
   "title": "Escena 2 — El gran hechicero",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Sobre la roca mayor se forma la última proyección: Vharos, con las proyecciones de Gorath y Nyxara y un soldado junto a ellos.",
     "art": "vharos"
    },
    {
     "speaker": "Vharos (proyección)",
     "text": "La dueña os manda un saludo, {saiyan}. Y una advertencia: sus súbditos ya están en camino hacia vuestro mundo.",
     "art": "vharos"
    },
    {
     "speaker": "{hero}",
     "text": "Dile a Morgana que su saludo llega tarde. Ya sabemos su nombre.",
     "art": "hero-base"
    },
    {
     "speaker": "Vharos (proyección)",
     "text": "Saber su nombre no os salvará de sus manos. Esta proyección es solo la primera mano; mi cuerpo aún no ha cruzado.",
     "art": "vharos"
    },
    {
     "speaker": "Saito",
     "text": "Pues la primera mano se va a llevar el primer puñetazo. ¡Kael, por la izquierda!",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Kael",
     "text": "Izquierda cubierta. Nailo, las runas del suelo son tuyas.",
     "art": "kael"
    },
    {
     "speaker": "Nailo",
     "text": "Runas contenidas. Kai, el círculo pequeño se rompe si pisas su centro.",
     "art": "nailo"
    },
    {
     "speaker": "Kai",
     "text": "Centro pisado. Esto de pelear contra dibujos me está gustando.",
     "art": "kaito"
    },
    {
     "speaker": "Narración",
     "text": "El gran hechicero levanta una tormenta de cristales violetas. El equipo la atraviesa en formación.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Vharos (proyección)",
     "text": "¡La lista no decía que pelearais así, juntos!",
     "art": "vharos"
    },
    {
     "speaker": "{hero}",
     "text": "Vuestra lista siempre llega tarde. Somos familia, no una lista.",
     "art": "hero-base"
    }
   ]
  },
  {
   "title": "Escena 3 — Súbditos en camino",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "El gran hechicero se deshace en chispas. Sobre el valle, el cielo vuelve a ser azul. Casi.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kaio del Norte",
     "text": "¡Buen trabajo! Pero escuchad: los súbditos de Morgana vendrán de uno en uno, buscando a cada uno de vosotros.",
     "art": "kaio-del-norte"
    },
    {
     "speaker": "Aka",
     "text": "Por radio: ¿Buscándonos? Perfecto. Que vengan. Yo les espero con el Kaioken caliente.",
     "art": "aka"
    },
    {
     "speaker": "Kai",
     "text": "A cada uno, dice. Como duelos. Morgana quiere medirnos por separado.",
     "art": "kaito"
    },
    {
     "speaker": "Nailo",
     "text": "Entonces no pelearemos separados. Aunque el duelo sea de uno, la familia estará cerca.",
     "art": "nailo"
    },
    {
     "speaker": "Lapis",
     "text": "Por radio: sensores en todo el planeta, Rudo y yo de guardia permanente. Que intenten aparecer sin avisar.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "Por radio: guardia permanente con bocadillos. Es mi condición y no negocio.",
     "art": "rudo"
    },
    {
     "speaker": "Saito",
     "text": "{padre}, ¿estás bien? Llevas un rato mirando el cielo.",
     "art": "joven-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Estoy pensando que Morgana ha tenido años para preparar esto. Y nosotros, días para responder.",
     "art": "hero-base"
    },
    {
     "speaker": "Kael",
     "text": "Días bastan si se usan bien. Que vengan sus súbditos. Aquí se les espera de pie.",
     "art": "kael"
    },
    {
     "speaker": "Narración",
     "text": "Muy lejos, seis presencias nuevas cruzan el borde del sistema. Cada una busca un nombre distinto.",
     "art": "kael"
    }
   ]
  }
 ],
 "161": [
  {
   "title": "Escena 1 — Una soldado con nombre",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "La avenida del mercado se vacía en minutos. En el centro, una soldado de armadura clásica espera con la lanza apoyada en el suelo.",
     "art": "zhalia"
    },
    {
     "speaker": "Zhalia",
     "text": "Aka. La peleona. Mi señora Morgana me ha dado tu nombre y tu medida.",
     "art": "zhalia"
    },
    {
     "speaker": "Aka",
     "text": "Pues tu señora se ha quedado corta en la medida. Tu armadura me suena de las proyecciones... ¿Y tú quién eres, soldado con nombre?",
     "art": "aka"
    },
    {
     "speaker": "Zhalia",
     "text": "Zhalia, capitana de la guardia de Morgana. He venido en persona, no como las proyecciones que os han tanteado, a comprobar si la lista exagera.",
     "art": "zhalia"
    },
    {
     "speaker": "Saito",
     "text": "Aka, hay civiles en los soportales. Si peleáis aquí, que sea con cuidado.",
     "art": "joven-saito"
    },
    {
     "speaker": "Lapis",
     "text": "Dos soldados en los tejados, Aka. Nailo y Rudo los contienen; no disparan: observan, como público con armadura.",
     "art": "lapis"
    },
    {
     "speaker": "Zhalia",
     "text": "Mis soldados no tocarán a la gente. Esto es un duelo de honor, no una carnicería.",
     "art": "zhalia"
    },
    {
     "speaker": "Aka",
     "text": "Honor, dice la que sirve a una hechicera sellada. Vale, Zhalia. Enséñame tu honor.",
     "art": "aka"
    },
    {
     "speaker": "Narración",
     "text": "Zhalia levanta la lanza y la avenida entera contiene la respiración.",
     "art": "zhalia"
    }
   ]
  },
  {
   "title": "Escena 2 — Honor de capitana",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "El duelo es rápido y limpio: lanza contra puños, disciplina contra rabia contenida.",
     "art": "aka"
    },
    {
     "speaker": "Zhalia",
     "text": "Pegas como una soldado, Aka. Sin adornos. Sin miedo. Morgana no exageraba.",
     "art": "zhalia"
    },
    {
     "speaker": "Aka",
     "text": "Y tú te mueves como si el suelo te debiera dinero. ¡Kaioken!",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "¡Aka, el puesto de fruta! ¡Hay una abuela detrás!",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Narración",
     "text": "Aka frena su ataque a un palmo de la abuela y recibe el golpe de Zhalia en el hombro.",
     "art": "aka"
    },
    {
     "speaker": "Zhalia",
     "text": "Has elegido a la anciana antes que el golpe. Interesante. Débil, pero interesante.",
     "art": "zhalia"
    },
    {
     "speaker": "Aka",
     "text": "Débil es pelear sin mirar a quién pisas, capitana. Aquí miramos.",
     "art": "aka"
    },
    {
     "speaker": "Lapis",
     "text": "Aka, el hombro. Te está sangrando la manga.",
     "art": "lapis"
    },
    {
     "speaker": "Aka",
     "text": "Es un arañazo con pretensiones. Zhalia, mañana, fuera de la ciudad, sin abuelas de por medio.",
     "art": "aka"
    },
    {
     "speaker": "Zhalia",
     "text": "Mañana, en el páramo de las piedras rojas. Trae tu honor entero, peleona.",
     "art": "zhalia"
    }
   ]
  },
  {
   "title": "Escena 3 — La lista se acorta",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Zhalia aprieta su amuleto y ella y sus soldados se deshacen en chispas violetas. La avenida vuelve a llenarse de ruido y de gente.",
     "art": "lapis"
    },
    {
     "speaker": "Saito",
     "text": "Te ha dejado ir, Aka. Podía haber seguido y no lo ha hecho.",
     "art": "joven-saito"
    },
    {
     "speaker": "Aka",
     "text": "Tiene un código. Retorcido, pero código. Morgana elige bien a sus perros de presa.",
     "art": "aka"
    },
    {
     "speaker": "Lapis",
     "text": "Perros de presa con honor. Esto complica las cosas: no son monstruos, son creyentes.",
     "art": "lapis"
    },
    {
     "speaker": "{hero}",
     "text": "Por radio: Aka, ¿estás bien? Kaio dice que cada súbdito buscará a uno de nosotros.",
     "art": "hero-base"
    },
    {
     "speaker": "Aka",
     "text": "Estoy bien, {hero}. Y mañana le enseño a Zhalia lo que es un duelo sin público.",
     "art": "aka"
    },
    {
     "speaker": "Kael",
     "text": "Llego tarde a esta pelea, pero vigilaré el páramo. Si trae trampa, la trampa tendrá que pasar por mí.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "Y yo llevo vendas, agua y bocadillos. Duelo de honor sí, pero con intendencia.",
     "art": "joven-saito"
    },
    {
     "speaker": "Narración",
     "text": "Esa noche, Aka entrena en la azotea hasta que las estrellas se cansan de mirarla.",
     "art": "aka"
    }
   ]
  }
 ],
 "162": [
  {
   "title": "Escena 1 — Piedras rojas",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "El páramo de las piedras rojas amanece vacío. Zhalia espera en el centro, con tres soldados lejos, tras las piedras rojas.",
     "art": "zhalia"
    },
    {
     "speaker": "Zhalia",
     "text": "Has venido. Y con testigos, pero lejos. Tu honor también tiene código, Aka.",
     "art": "zhalia"
    },
    {
     "speaker": "Aka",
     "text": "Kai, Saito, Nailo y Lapis miran desde la colina. Si tus tres soldados se mueven, ellos se encargan. Tú y yo, a lo nuestro.",
     "art": "aka"
    },
    {
     "speaker": "Kai",
     "text": "Desde aquí se ve todo, Aka. Pelea tranquila, que el páramo es tuyo.",
     "art": "kaito"
    },
    {
     "speaker": "Saito",
     "text": "¡Aka, el hombro! ¡No fuerces el hombro!",
     "art": "joven-saito"
    },
    {
     "speaker": "Aka",
     "text": "Saito, si gritas cada vez que muevo un brazo, te vas a quedar sin voz antes del almuerzo.",
     "art": "aka"
    },
    {
     "speaker": "Zhalia",
     "text": "Morgana me prometió un ejército propio si te derroto. Un mundo donde mandar sin pedir permiso.",
     "art": "zhalia"
    },
    {
     "speaker": "Aka",
     "text": "Y yo te prometo una cosa gratis: mandar sin cuidar a nadie es solo estar sola con armadura.",
     "art": "aka"
    },
    {
     "speaker": "Narración",
     "text": "Las dos se miran un instante largo. Luego, el páramo estalla en polvo rojo.",
     "art": "aka"
    }
   ]
  },
  {
   "title": "Escena 2 — Kaioken contra lanza",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "La lanza de Zhalia dibuja círculos perfectos. Aka los rompe entrando por donde duele.",
     "art": "aka"
    },
    {
     "speaker": "Zhalia",
     "text": "¡Tu Kaioken quema tu cuerpo! ¡Cada segundo te cuesta vida!",
     "art": "zhalia"
    },
    {
     "speaker": "Aka",
     "text": "¡Y cada segundo tuyo te cuesta honor, capitana! ¡Peleas por una promesa, yo por mi gente!",
     "art": "aka"
    },
    {
     "speaker": "Kai",
     "text": "Aka está entrando en su ritmo. Zhalia repite el tercer giro siempre igual.",
     "art": "kaito"
    },
    {
     "speaker": "Saito",
     "text": "¡Aka, el tercer giro! ¡Por abajo, como en el entrenamiento!",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Narración",
     "text": "Aka se agacha bajo la lanza y golpea el centro de la armadura. La lanza se parte en dos.",
     "art": "aka"
    },
    {
     "speaker": "Zhalia",
     "text": "Imposible... Mi guardia era perfecta.",
     "art": "zhalia"
    },
    {
     "speaker": "Aka",
     "text": "Perfecta y previsible. En la Tierra aprendemos a improvisar, Zhalia. Es nuestro deporte nacional.",
     "art": "aka"
    },
    {
     "speaker": "Zhalia",
     "text": "Entonces... he perdido contra una improvisación. Morgana se va a reír de mí.",
     "art": "zhalia"
    },
    {
     "speaker": "Aka",
     "text": "Que se ría. Tú sigues viva para oírlo. Eso ya es más de lo que ella da a los suyos.",
     "art": "aka"
    }
   ]
  },
  {
   "title": "Escena 3 — Una capitana derrotada",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Zhalia, de rodillas entre piedras rojas, aprieta su amuleto. Antes de deshacerse, mira a Aka.",
     "art": "zhalia"
    },
    {
     "speaker": "Zhalia",
     "text": "Aka. Cuando Morgana salga del sello, no tendrá piedad con tu gente. Ni conmigo, si vuelvo derrotada.",
     "art": "zhalia"
    },
    {
     "speaker": "Aka",
     "text": "Pues no vuelvas. Quédate y pelea con nosotros. Aquí el honor no se paga con mundos.",
     "art": "aka"
    },
    {
     "speaker": "Zhalia",
     "text": "No puedo. Aún no. Pero recordaré que me ofreciste una puerta.",
     "art": "zhalia"
    },
    {
     "speaker": "Narración",
     "text": "Zhalia se deshace en chispas. Queda media lanza clavada en la tierra roja.",
     "art": "zhalia"
    },
    {
     "speaker": "Saito",
     "text": "¿Crees que volverá, Aka? ¿Como enemiga o como aliada?",
     "art": "joven-saito"
    },
    {
     "speaker": "Aka",
     "text": "Volverá como Zhalia. Lo demás ya lo veremos a puñetazos o a café.",
     "art": "aka"
    },
    {
     "speaker": "Kai",
     "text": "Kaio dice que el siguiente súbdito ya se mueve. Y que huele a hechicero viejo.",
     "art": "kaito"
    },
    {
     "speaker": "Aka",
     "text": "Que venga. Hoy he ganado yo. Mañana le toca a otro de la familia.",
     "art": "aka"
    },
    {
     "speaker": "Narración",
     "text": "Aka recoge media lanza y la clava junto a la puerta de su casa, como un trofeo y como un aviso.",
     "art": "aka"
    }
   ]
  }
 ],
 "163": [
  {
   "title": "Escena 1 — Puertas en el dojo",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "El dojo de Kai amanece con puertas donde antes había paredes. Puertas violetas, entreabiertas, susurrando.",
     "art": "kaito"
    },
    {
     "speaker": "Kai",
     "text": "Vale. Esto ya es pasarse. Mi dojo no es un centro comercial de hechiceros.",
     "art": "kaito"
    },
    {
     "speaker": "Orvath",
     "text": "Kai. El humano. El que pelea sin transformarse, sin forma dorada, sin nada. Qué espécimen tan... pobre.",
     "art": "orvath"
    },
    {
     "speaker": "Kai",
     "text": "Pobre, dice. Orvath, ¿no? Kaio nos dio vuestros nombres y el tuyo suena a mueble antiguo.",
     "art": "kaito"
    },
    {
     "speaker": "Nailo",
     "text": "No cruces ninguna puerta, Kai. Cada una huele a un recuerdo distinto.",
     "art": "nailo"
    },
    {
     "speaker": "Saito",
     "text": "¡Esa puerta suena como mi casa! ¡Y esa otra como el templo!",
     "art": "joven-saito"
    },
    {
     "speaker": "Lapis",
     "text": "Las puertas no tienen bisagras ni sensores, Kai. Solo runas. No crucéis ninguna sin que yo la marque.",
     "art": "lapis"
    },
    {
     "speaker": "Kael",
     "text": "Yo guardo la salida real del dojo. Que ninguna puerta falsa os saque de aquí.",
     "art": "kael"
    },
    {
     "speaker": "Orvath",
     "text": "Cada puerta es una vida que pudiste tener, humano. Poder, gloria, una forma dorada como tus amigos.",
     "art": "orvath"
    },
    {
     "speaker": "Kai",
     "text": "Mis amigos no son dorados por capricho, Orvath. Y yo no necesito una puerta para ser quien soy.",
     "art": "kaito"
    },
    {
     "speaker": "Narración",
     "text": "Las puertas se abren a la vez. De cada una sale un Kai distinto, con auras de colores imposibles.",
     "art": "orvath"
    },
    {
     "speaker": "Saito",
     "text": "¡Kai, hay Kais falsos por todas partes y todos brillan más que tú!",
     "art": "joven-saito"
    },
    {
     "speaker": "Kai",
     "text": "Brillar no es lo mismo que estar, Saito. Quédate detrás de Nailo y mira los pies.",
     "art": "kaito"
    }
   ]
  },
  {
   "title": "Escena 2 — Los pies no mienten",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Los Kais falsos atacan con técnicas perfectas. El Kai verdadero se mueve entre ellos sin prisa.",
     "art": "kaito"
    },
    {
     "speaker": "Kai",
     "text": "Ese no apoya el talón. Ese respira al revés. Ese... ese ni siquiera parpadea.",
     "art": "kaito"
    },
    {
     "speaker": "Orvath",
     "text": "¡Mis ilusiones son perfectas! ¡Las he cosido con tus propios recuerdos!",
     "art": "orvath"
    },
    {
     "speaker": "Kai",
     "text": "Con mis recuerdos, sí. Pero no con mi cuerpo. El cuerpo recuerda lo que la mente olvida.",
     "art": "kaito"
    },
    {
     "speaker": "Nailo",
     "text": "Las puertas se cierran cuando Kai nombra el fallo. Sigue así, amigo.",
     "art": "nailo"
    },
    {
     "speaker": "Saito",
     "text": "¡Kai, el de la izquierda lleva tu misma cara de concentración!",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Aka",
     "text": "¡Ese Kai falso me ha guiñado un ojo! ¿Lo rompo, Kai, o lo dejas para tu colección?",
     "art": "aka"
    },
    {
     "speaker": "Kai",
     "text": "Esa cara la pongo cuando cocino, Saito. No cuando peleo. Fuera.",
     "art": "kaito"
    },
    {
     "speaker": "Narración",
     "text": "Puerta a puerta, ilusión a ilusión, el dojo vuelve a tener paredes. Orvath retrocede hacia la última puerta.",
     "art": "orvath"
    },
    {
     "speaker": "Orvath",
     "text": "Morgana me prometió tu alma como trofeo, humano. Volveré con mejores espejos.",
     "art": "orvath"
    },
    {
     "speaker": "Kai",
     "text": "Trae los espejos que quieras. Yo seguiré teniendo pies.",
     "art": "kaito"
    }
   ]
  },
  {
   "title": "Escena 3 — Sin forma, sin miedo",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "El dojo queda en silencio, con olor a incienso y a madera vieja. Kai barre la ceniza violeta.",
     "art": "kaito"
    },
    {
     "speaker": "Saito",
     "text": "Kai, ¿no te da rabia? Todos tenemos formas y transformaciones... y tú solo tienes tu Kaio-ken, que ni forma es.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kai",
     "text": "¿Rabia? Saito, yo elegí este camino. El Kaio-ken es una técnica, no una forma prestada. Ser humano sin transformarme es mi técnica secreta.",
     "art": "kaito"
    },
    {
     "speaker": "Nailo",
     "text": "Orvath volverá. Los hechiceros de Morgana no aceptan un no a la primera.",
     "art": "nailo"
    },
    {
     "speaker": "Kai",
     "text": "Que vuelva. Mañana lo esperaré en el templo, donde el suelo es de piedra y se oye todo; si me busca, que me encuentre allí.",
     "art": "kaito"
    },
    {
     "speaker": "Aka",
     "text": "Kai, ¿estás entero? Zhalia ya cayó. Te toca a ti, humano.",
     "art": "aka"
    },
    {
     "speaker": "Kai",
     "text": "Entero y barriendo, Aka. Mañana le enseño a Orvath cómo suena una piedra honesta.",
     "art": "kaito"
    },
    {
     "speaker": "Narración",
     "text": "Esa noche, Kai entrena descalzo sobre la piedra fría del patio, escuchando cada paso.",
     "art": "kaito"
    },
    {
     "speaker": "Saito",
     "text": "Pues mañana llevo la escoba, por si hay que barrer espejos.",
     "art": "joven-saito"
    }
   ]
  }
 ],
 "164": [
  {
   "title": "Escena 1 — Escuchar el suelo — FLASHBACK",
   "flashback": true,
   "lines": [
    {
     "speaker": "Narración",
     "text": "FLASHBACK. Años atrás, un Kai joven entrenaba descalzo en un patio de piedra, con los ojos vendados.",
     "art": "kaito"
    },
    {
     "speaker": "Kai",
     "text": "No veo nada. Solo oigo pájaros y mi propia respiración de tonto.",
     "art": "kaito"
    },
    {
     "speaker": "{hero}",
     "text": "Escucha el suelo, Kai. Cada paso de tu rival llega antes por la piedra que por el aire.",
     "art": "hero-base"
    },
    {
     "speaker": "Kai",
     "text": "Tú tienes ki, aura y mil formas. Yo tengo pies y una venda. No es justo.",
     "art": "kaito"
    },
    {
     "speaker": "{hero}",
     "text": "No es justo. Es tu camino. Y un camino propio vale más que diez prestados.",
     "art": "hero-base"
    },
    {
     "speaker": "Kai",
     "text": "¿Y si un día viene un hechicero con ilusiones y espejos?",
     "art": "kaito"
    },
    {
     "speaker": "{hero}",
     "text": "Entonces tus pies verán lo que tus ojos no puedan. Confía en lo que has entrenado.",
     "art": "hero-base"
    },
    {
     "speaker": "Narración",
     "text": "Kai da un paso, escucha, gira y detiene el puño de {hero} sin quitarse la venda.",
     "art": "kaito"
    },
    {
     "speaker": "Kai",
     "text": "¡Lo he oído! ¡La piedra me ha avisado!",
     "art": "kaito"
    },
    {
     "speaker": "{hero}",
     "text": "La piedra siempre avisa, Kai. Solo hay que estar descalzo y callado.",
     "art": "hero-base"
    }
   ]
  },
  {
   "title": "Escena 2 — Espejos en el templo",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "En el templo de la colina, Orvath despliega espejos violetas entre las columnas, con un soldado suyo entre ellas. Cada espejo muestra un Kai poderoso.",
     "art": "orvath"
    },
    {
     "speaker": "Orvath",
     "text": "Mira, humano: el Kai que Morgana te ofrece. Aura, gloria, un nombre que tiemble en los templos.",
     "art": "orvath"
    },
    {
     "speaker": "Kai",
     "text": "Ese Kai de ahí no apoya los talones. Y lleva mi cara de cocinar. Otra vez.",
     "art": "kaito"
    },
    {
     "speaker": "Aka",
     "text": "Kai, hay espejos hasta en el tejado. Si necesitas que rompa algo, avisa.",
     "art": "aka"
    },
    {
     "speaker": "Kai",
     "text": "Rompe solo los que yo te diga, Aka. Hoy el suelo manda.",
     "art": "kaito"
    },
    {
     "speaker": "Kael",
     "text": "Yo guardo la escalera. Que ningún espejo baje a la aldea.",
     "art": "kael"
    },
    {
     "speaker": "Orvath",
     "text": "¡Pelea contra tu propia grandeza, humano! ¡O arrodíllate ante ella!",
     "art": "orvath"
    },
    {
     "speaker": "Narración",
     "text": "Kai camina entre espejos con los ojos cerrados, guiado por la piedra. Cada paso rompe una ilusión.",
     "art": "kaito"
    },
    {
     "speaker": "Kai",
     "text": "Grandeza... paso. Gloria... paso. Aura dorada... paso. Yo soy esto, Orvath. Pies y piedra.",
     "art": "kaito"
    },
    {
     "speaker": "Orvath",
     "text": "¡No! ¡Nadie rechaza el poder de Morgana!",
     "art": "orvath"
    },
    {
     "speaker": "Kai",
     "text": "Pues apunta mi nombre en esa lista también: Kai, el que dijo que no.",
     "art": "kaito"
    }
   ]
  },
  {
   "title": "Escena 3 — El humano que dijo que no",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "El último espejo se rompe. Orvath cae de rodillas entre cristales violetas que se apagan.",
     "art": "orvath"
    },
    {
     "speaker": "Orvath",
     "text": "Un humano... sin transformarse... me ha ganado escuchando el suelo.",
     "art": "orvath"
    },
    {
     "speaker": "Kai",
     "text": "No te he ganado yo solo, Orvath. Me han ganado años de patio, piedra y amigos que creen en mí.",
     "art": "kaito"
    },
    {
     "speaker": "Aka",
     "text": "Y una venda, no te olvides de la venda. Es parte de la leyenda ya.",
     "art": "aka"
    },
    {
     "speaker": "Kael",
     "text": "Morgana pierde otro súbdito. Su lista se acorta, Kai.",
     "art": "kael"
    },
    {
     "speaker": "Orvath",
     "text": "Morgana no pierde, guardián. Morgana espera. Y cuando salga...",
     "art": "orvath"
    },
    {
     "speaker": "Narración",
     "text": "Orvath aprieta su amuleto y se deshace en chispas antes de terminar la frase. Queda un espejo roto con forma de corona.",
     "art": "orvath"
    },
    {
     "speaker": "Saito",
     "text": "Por radio: ¡Kai, lo has hecho! ¡El humano sin transformarse ha tumbado a un hechicero de Morgana!",
     "art": "joven-saito"
    },
    {
     "speaker": "Kai",
     "text": "Humano sin transformarme, Saito. Mi Kaio-ken es técnica, no una forma prestada. Y a mucha honra. ¿Quién es el siguiente?",
     "art": "kaito"
    },
    {
     "speaker": "Narración",
     "text": "Kaio del Norte, desde el más allá, sonríe entre sus antenas. La señal, por hoy, es clara.",
     "art": "kaio-del-norte"
    }
   ]
  }
 ],
 "165": [
  {
   "title": "Escena 1 — El jardín enfermo",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "El jardín del templo amanece con las flores cerradas y el agua del estanque teñida de violeta. Dos soldados de Vharos guardan el estanque.",
     "art": "nailo"
    },
    {
     "speaker": "Nailo",
     "text": "El jardín está enfermo. Alguien ha cosido veneno en el agua y tristeza en las raíces.",
     "art": "nailo"
    },
    {
     "speaker": "Vharos",
     "text": "Nailo. El namekiano sereno. Morgana dice que tu calma es una muralla. Vengo a comprobarlo.",
     "art": "vharos"
    },
    {
     "speaker": "Nailo",
     "text": "Vharos. Kaio nos dio tu nombre, y en persona hueles a invierno y a biblioteca cerrada. ¿Por qué envenenas un jardín?",
     "art": "nailo"
    },
    {
     "speaker": "Vharos",
     "text": "Porque la calma se rompe mejor atacando lo que ama. Mira tus flores, namekiano.",
     "art": "vharos"
    },
    {
     "speaker": "Saito",
     "text": "¡Nailo, las raíces se mueven! ¡Están agarrando las columnas!",
     "art": "joven-saito"
    },
    {
     "speaker": "Kai",
     "text": "El suelo suena hueco bajo el estanque. Hay un círculo enterrado, Nailo.",
     "art": "kaito"
    },
    {
     "speaker": "Nailo",
     "text": "Gracias, Kai. Saito, no quemes las raíces: están asustadas, no son enemigas.",
     "art": "nailo"
    },
    {
     "speaker": "Vharos",
     "text": "¿Asustadas? Son plantas, namekiano. Tu serenidad es solo lentitud con buena prensa.",
     "art": "vharos"
    },
    {
     "speaker": "Narración",
     "text": "Nailo se arrodilla junto al estanque y mete las manos en el agua violeta. El agua, despacio, aclara.",
     "art": "nailo"
    }
   ]
  },
  {
   "title": "Escena 2 — Calma contra invierno",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Vharos lanza lanzas de hielo violeta. Nailo las deshace con las palmas, sin retroceder ni un paso.",
     "art": "nailo"
    },
    {
     "speaker": "Vharos",
     "text": "¡Pelea en serio! ¡Morgana no me envió a regar flores contigo!",
     "art": "vharos"
    },
    {
     "speaker": "Nailo",
     "text": "Estoy peleando en serio, Vharos. Solo que mi serio no grita.",
     "art": "nailo"
    },
    {
     "speaker": "Saito",
     "text": "¡Nailo, el círculo del estanque se está abriendo!",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Kai",
     "text": "Si lo rompo pisando el centro, ¿funciona como con Orvath?",
     "art": "kaito"
    },
    {
     "speaker": "Nailo",
     "text": "No, Kai. Este círculo se alimenta de prisa. Hay que dejarlo sin prisa que comer.",
     "art": "nailo"
    },
    {
     "speaker": "Vharos",
     "text": "¿Sin prisa? ¡Te voy a congelar el jardín entero, namekiano!",
     "art": "vharos"
    },
    {
     "speaker": "Narración",
     "text": "Nailo respira hondo y su aura naranja calienta el jardín como un amanecer pequeño.",
     "art": "nailo-orange"
    },
    {
     "speaker": "Nailo",
     "text": "El invierno también es una estación, Vharos. Y las estaciones pasan.",
     "art": "nailo"
    },
    {
     "speaker": "Vharos",
     "text": "Esto no ha acabado. Mañana, en el valle del río, veremos si tu calma sabe nadar.",
     "art": "vharos"
    },
    {
     "speaker": "Narración",
     "text": "Vharos se deshace en chispas frías. Las flores del jardín, una a una, vuelven a abrirse.",
     "art": "nailo"
    }
   ]
  },
  {
   "title": "Escena 3 — Lo que ama la calma",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "El estanque vuelve a ser claro. Los monjes salen al jardín con cubos y caras de alivio.",
     "art": "kaito"
    },
    {
     "speaker": "Kai",
     "text": "Te ha atacado el jardín porque sabe que te importa, Nailo. Morgana estudia nuestros puntos blandos.",
     "art": "kaito"
    },
    {
     "speaker": "Nailo",
     "text": "Todos tenemos algo que amamos, Kai. Eso no es un punto blando. Es la razón de pelear.",
     "art": "nailo"
    },
    {
     "speaker": "Saito",
     "text": "Mañana en el río. Yo llevo toallas, por si la calma necesita secarse.",
     "art": "joven-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Por radio: Nailo, Lapis y Rudo irán contigo al valle. Sin prisa, como a ti te gusta.",
     "art": "hero-base"
    },
    {
     "speaker": "Nailo",
     "text": "Sin prisa, {hero}. El río y yo nos entendemos desde hace años.",
     "art": "nailo"
    },
    {
     "speaker": "Kael",
     "text": "Yo guardaré el templo. Que Vharos no use el jardín como rehén otra vez.",
     "art": "kael"
    },
    {
     "speaker": "Narración",
     "text": "Esa noche, Nailo riega el jardín en silencio, planta a planta, como quien pide perdón por la batalla.",
     "art": "nailo"
    },
    {
     "speaker": "Saito",
     "text": "Y yo aviso a la aldea del río. Que nadie beba agua violeta, por si acaso.",
     "art": "joven-saito"
    }
   ]
  }
 ],
 "166": [
  {
   "title": "Escena 1 — El valle del río claro",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "El río claro baja teñido de violeta. Los peces saltan fuera del agua, huyendo de su propia casa.",
     "art": "nailo"
    },
    {
     "speaker": "Vharos",
     "text": "Bienvenido a mi río, namekiano. Hoy tu calma se ahoga o se congela. Elige.",
     "art": "vharos"
    },
    {
     "speaker": "Nailo",
     "text": "No es tu río, Vharos. Es de los peces, de las piedras y de la aldea de abajo.",
     "art": "nailo"
    },
    {
     "speaker": "Lapis",
     "text": "La aldea está evacuada, Nailo. Rudo ha puesto barreras en el puente.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "Barreras preciosas, por cierto. Si el río se desborda, que sea con estilo.",
     "art": "rudo"
    },
    {
     "speaker": "Kael",
     "text": "Yo cubro la aldea y el puente. Que el soldado de Vharos no baje por la orilla.",
     "art": "kael"
    },
    {
     "speaker": "Vharos",
     "text": "Androides y un namekiano contra el invierno de Morgana. Qué lista tan triste.",
     "art": "vharos"
    },
    {
     "speaker": "Nailo",
     "text": "Triste es envenenar un río para ganar una pelea, Vharos.",
     "art": "nailo"
    },
    {
     "speaker": "Narración",
     "text": "Vharos levanta una ola violeta sobre el valle. Nailo se planta en la orilla, con las manos juntas.",
     "art": "nailo"
    },
    {
     "speaker": "Lapis",
     "text": "Nailo, la ola lleva runas dentro. Si la rompes, el veneno se reparte.",
     "art": "lapis"
    },
    {
     "speaker": "Nailo",
     "text": "Entonces no la rompo. La convenzo.",
     "art": "nailo"
    }
   ]
  },
  {
   "title": "Escena 2 — La forma del dios sereno",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "El aura de Nailo cambia: más grande, más antigua, como una montaña que respira. La ola duda.",
     "art": "nailo-dios"
    },
    {
     "speaker": "Vharos",
     "text": "Esa forma... Morgana no me habló de un dios en la lista.",
     "art": "vharos"
    },
    {
     "speaker": "Nailo",
     "text": "No soy un dios, Vharos. Soy un jardinero con mucha paciencia.",
     "art": "nailo"
    },
    {
     "speaker": "Rudo",
     "text": "¡La ola se está deshaciendo sola! ¡Nailo, estás convenciendo al agua!",
     "art": "rudo"
    },
    {
     "speaker": "Lapis",
     "text": "El veneno se separa del río. Las runas se apagan una a una. Es... precioso, la verdad.",
     "art": "lapis"
    },
    {
     "speaker": "Vharos",
     "text": "¡No! ¡Mi invierno! ¡Morgana me prometió un reino helado!",
     "art": "vharos"
    },
    {
     "speaker": "Nailo",
     "text": "Un reino helado es solo un jardín muerto con corona, Vharos.",
     "art": "nailo"
    },
    {
     "speaker": "Narración",
     "text": "El río vuelve a ser claro y canta entre las piedras. Vharos cae de rodillas en la orilla.",
     "art": "nailo"
    },
    {
     "speaker": "Vharos",
     "text": "Tu calma... no era lentitud. Era una muralla, como dijo Morgana.",
     "art": "vharos"
    },
    {
     "speaker": "Nailo",
     "text": "Una muralla con flores, Vharos. Vuelve a tu señora y dile que aquí el río canta.",
     "art": "nailo"
    }
   ]
  },
  {
   "title": "Escena 3 — El río canta",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Vharos aprieta su amuleto y se deshace en chispas frías. Los peces vuelven al agua como si nada hubiera pasado.",
     "art": "rudo"
    },
    {
     "speaker": "Rudo",
     "text": "Nailo, has ganado una pelea convenciendo a un río. Yo ni convenzo a mi tostadora.",
     "art": "rudo"
    },
    {
     "speaker": "Lapis",
     "text": "Kaio avisa: quedan dos súbditos en movimiento, uno que huele a sombra y otro a armadura enorme. De Velkor, en cambio, sigue sin haber rastro.",
     "art": "lapis"
    },
    {
     "speaker": "Nailo",
     "text": "Que vengan. Cada uno encontrará a alguien de la familia esperándole.",
     "art": "nailo"
    },
    {
     "speaker": "Saito",
     "text": "Por radio: ¡Nailo, la aldea os está preparando una comida de agradecimiento!",
     "art": "joven-saito"
    },
    {
     "speaker": "Nailo",
     "text": "Diles que llevo las manos limpias y el corazón contento, Saito.",
     "art": "nailo"
    },
    {
     "speaker": "Kael",
     "text": "Tres súbditos caídos. Morgana empieza a quedarse sin manos.",
     "art": "kael"
    },
    {
     "speaker": "Narración",
     "text": "Esa noche, el río claro refleja las estrellas sin una sola mancha violeta.",
     "art": "nailo"
    },
    {
     "speaker": "Lapis",
     "text": "Sensores limpios en todo el valle. Hoy el agua gana, Vharos pierde.",
     "art": "lapis"
    }
   ]
  }
 ],
 "167": [
  {
   "title": "Escena 1 — La ciudad se apaga",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "El barrio del torneo se queda sin luz de golpe. Solo quedan las sombras, y se mueven solas.",
     "art": "lapis"
    },
    {
     "speaker": "Lapis",
     "text": "Apagón total, sin avería. Las sombras tienen prisa y mala intención.",
     "art": "lapis"
    },
    {
     "speaker": "Nyxara",
     "text": "Lapis. La androide. Morgana dice que no tienes ki que robar ni alma que asustar. Qué aburrida.",
     "art": "nyxara"
    },
    {
     "speaker": "Lapis",
     "text": "Aburrida y con visión nocturna, Nyxara. Kaio nos dio tu nombre, y en persona tus sombras se ven de maravilla.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "¡Lapis, mi sombra me está haciendo gestos feos! ¡Dile que pare!",
     "art": "rudo"
    },
    {
     "speaker": "Saito",
     "text": "¡Las sombras agarran a la gente de los tobillos! ¡Hay que sacarlos del barrio!",
     "art": "joven-saito"
    },
    {
     "speaker": "Nyxara",
     "text": "La ciudad es mi teatro, androide. Cada farola apagada es un telón que cae.",
     "art": "nyxara"
    },
    {
     "speaker": "Lapis",
     "text": "Pues yo soy la que enciende las luces, Nyxara. Rudo, generadores. Saito, evacúa la plaza.",
     "art": "lapis"
    },
    {
     "speaker": "Narración",
     "text": "Lapis se mueve entre sombras sin hacer ruido, apagando runas con dos dedos y paciencia infinita.",
     "art": "lapis"
    },
    {
     "speaker": "Nyxara",
     "text": "¿No tienes miedo, androide? ¿Ni un poco?",
     "art": "nyxara"
    },
    {
     "speaker": "Lapis",
     "text": "Tengo protocolos, Nyxara. El miedo es opcional y hoy no lo he instalado.",
     "art": "lapis"
    }
   ]
  },
  {
   "title": "Escena 2 — Sombras con prisa",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Las sombras se juntan en una figura enorme sobre la arena del torneo. Nyxara ríe desde el tejado.",
     "art": "nyxara"
    },
    {
     "speaker": "Nyxara",
     "text": "¡Morgana me prometió la noche entera! ¡Todas las ciudades, todas las sombras!",
     "art": "nyxara"
    },
    {
     "speaker": "Lapis",
     "text": "La noche no es de nadie, Nyxara. Ni siquiera de la luna, y eso que la alquila.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "¡Generador uno encendido! ¡La plaza vuelve a tener luz!",
     "art": "rudo"
    },
    {
     "speaker": "Kael",
     "text": "Callejón cubierto: los soldados de Nyxara ya no agarran a nadie por los tobillos.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "¡La gente está fuera! ¡Lapis, la sombra grande se está deshaciendo por los bordes!",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Lapis",
     "text": "Porque la luz no pelea, Nyxara. Solo está. Y las sombras, sin oscuridad, se quedan sin casa.",
     "art": "lapis"
    },
    {
     "speaker": "Nyxara",
     "text": "Esto no ha acabado, androide paciente. Mañana iré a tu laboratorio, donde guardas tus secretos.",
     "art": "nyxara"
    },
    {
     "speaker": "Lapis",
     "text": "Ven cuando quieras. El laboratorio tiene luz, cámaras y a mí.",
     "art": "lapis"
    },
    {
     "speaker": "Narración",
     "text": "Nyxara se deshace en chispas oscuras. Las farolas del barrio parpadean y vuelven a encenderse.",
     "art": "lapis"
    }
   ]
  },
  {
   "title": "Escena 3 — Protocolos y familia",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "El barrio recupera la luz y el ruido. Rudo reparte mantas y chistes malos a partes iguales.",
     "art": "rudo"
    },
    {
     "speaker": "Rudo",
     "text": "Lapis, has peleado contra la noche y has ganado encendiendo farolas. Eres mi heroína de mantenimiento.",
     "art": "rudo"
    },
    {
     "speaker": "Lapis",
     "text": "Mañana vendrá al laboratorio, Rudo. Quiere el amuleto partido y nuestros datos.",
     "art": "lapis"
    },
    {
     "speaker": "General Luno",
     "text": "Por radio: laboratorio preparado, Lapis. Merus y yo estaremos dentro contigo.",
     "art": "general-luno"
    },
    {
     "speaker": "Saito",
     "text": "¿Y yo? ¿Puedo ir? Prometo no tocar lo que brille.",
     "art": "joven-saito"
    },
    {
     "speaker": "Lapis",
     "text": "Tú guardas la ciudad con Kael, Saito. Si Nyxara trae sombras de repuesto, que no pillen el barrio vacío.",
     "art": "lapis"
    },
    {
     "speaker": "Kael",
     "text": "Barrio cubierto. Que la hechicera de las sombras pruebe suerte con la luz encendida.",
     "art": "kael"
    },
    {
     "speaker": "Narración",
     "text": "Esa noche, Lapis revisa cada farola del barrio, una a una, como quien cuenta ovejas de cristal.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "Y yo dejo las mantas en el centro cívico. Noche tranquila para el barrio.",
     "art": "rudo"
    }
   ]
  }
 ],
 "168": [
  {
   "title": "Escena 1 — Aprender a proteger — FLASHBACK",
   "flashback": true,
   "lines": [
    {
     "speaker": "Narración",
     "text": "FLASHBACK. Años atrás, en un laboratorio parecido, Lapis y Rudo aprendían a patrullar una ciudad dormida.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "Pregunta seria: si somos androides, ¿por qué patrullamos de noche como vigilantes con insomnio?",
     "art": "rudo"
    },
    {
     "speaker": "Lapis",
     "text": "Porque la ciudad duerme y alguien tiene que mirar. Mirar también es proteger, Rudo.",
     "art": "lapis"
    },
    {
     "speaker": "General Luno",
     "text": "La Patrulla no os pide que seáis humanos. Os pide que seáis de fiar.",
     "art": "general-luno"
    },
    {
     "speaker": "Rudo",
     "text": "De fiar soy. Lo que no soy es silencioso. Mi motor hace un ruidito al andar.",
     "art": "rudo"
    },
    {
     "speaker": "Lapis",
     "text": "Ese ruidito avisa a los gatos y espanta a los ladrones. Es un sistema de seguridad.",
     "art": "lapis"
    },
    {
     "speaker": "Narración",
     "text": "Aquella noche, Lapis encendió una farola rota y una abuela pudo volver a casa sin miedo.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "Vale. Mirar, encender farolas y ser de fiar. Puedo con eso.",
     "art": "rudo"
    },
    {
     "speaker": "Lapis",
     "text": "Podemos, Rudo. En plural. Como siempre.",
     "art": "lapis"
    }
   ]
  },
  {
   "title": "Escena 2 — Sombras en el laboratorio",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "De vuelta al presente: el laboratorio se apaga por sectores. Las sombras de Nyxara entran por las rendijas, con un soldado suyo tras ellas.",
     "art": "nyxara"
    },
    {
     "speaker": "Nyxara",
     "text": "Tu laboratorio, androide. Tus datos, tu amuleto, tus secretos. Todo será de Morgana.",
     "art": "nyxara"
    },
    {
     "speaker": "Lapis",
     "text": "Mis secretos son aburridísimos, Nyxara. Recetas, sensores y una lista de farolas por reparar.",
     "art": "lapis"
    },
    {
     "speaker": "Merus",
     "text": "¡Lapis, las sombras van a por la mesa de contención!",
     "art": "merus"
    },
    {
     "speaker": "General Luno",
     "text": "¡Que no toquen el amuleto! ¡Lapis, el plan de la luz!",
     "art": "general-luno"
    },
    {
     "speaker": "Lapis",
     "text": "Plan de la luz en marcha. Nyxara, ¿sabes qué pasa cuando una sombra entra en una habitación sin esquinas?",
     "art": "lapis"
    },
    {
     "speaker": "Nyxara",
     "text": "¿Qué pasa, androide paciente?",
     "art": "nyxara"
    },
    {
     "speaker": "Lapis",
     "text": "Que se queda sin sitio donde esconderse. Como tú, ahora mismo.",
     "art": "lapis"
    },
    {
     "speaker": "Narración",
     "text": "El laboratorio se inunda de luz blanca. Las sombras se deshacen y Nyxara queda sola en el centro.",
     "art": "lapis"
    },
    {
     "speaker": "Nyxara",
     "text": "¡Morgana me prometió la noche! ¡La noche entera!",
     "art": "nyxara"
    },
    {
     "speaker": "Lapis",
     "text": "La noche es de quien duerme en ella, Nyxara. Y esta ciudad duerme tranquila.",
     "art": "lapis"
    }
   ]
  },
  {
   "title": "Escena 3 — La androide paciente",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Nyxara, de rodillas bajo la luz blanca, aprieta su amuleto con manos temblorosas.",
     "art": "nyxara"
    },
    {
     "speaker": "Nyxara",
     "text": "Sin miedo, sin ki, sin prisa... ¿Qué eres, Lapis?",
     "art": "nyxara"
    },
    {
     "speaker": "Lapis",
     "text": "Soy la que enciende las farolas, Nyxara. Y la que espera. Esperar también gana peleas.",
     "art": "lapis"
    },
    {
     "speaker": "Merus",
     "text": "Cuatro súbditos caídos. Queda uno en movimiento, y es enorme. Y Velkor sigue sin dar señales.",
     "art": "merus"
    },
    {
     "speaker": "General Luno",
     "text": "Gorath. Soldado de asedio. Kaio dice que busca a Rudo.",
     "art": "general-luno"
    },
    {
     "speaker": "Rudo",
     "text": "Por radio: ¿A mí? ¿El enorme me busca a mí? Vale, que venga. Llevo bocadillos y barreras.",
     "art": "rudo"
    },
    {
     "speaker": "Lapis",
     "text": "Rudo, mañana en el puente nuevo. Yo te cubro desde la orilla.",
     "art": "lapis"
    },
    {
     "speaker": "Narración",
     "text": "Nyxara se deshace en chispas. En el laboratorio, todas las luces quedan encendidas, por si acaso.",
     "art": "lapis"
    },
    {
     "speaker": "Kaio del Norte",
     "text": "¡Buen trabajo, Lapis! ¡La señal está clarísima hoy! ¡Morgana debe de estar furiosa!",
     "art": "kaio-del-norte"
    },
    {
     "speaker": "Lapis",
     "text": "Que se enfade, Kaio. Aquí seguimos encendiendo farolas.",
     "art": "lapis"
    }
   ]
  }
 ],
 "169": [
  {
   "title": "Escena 1 — El puente nuevo",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "El puente nuevo de la capital tiembla con cada paso de Gorath, un soldado enorme con armadura de asedio.",
     "art": "gorath"
    },
    {
     "speaker": "Gorath",
     "text": "¡Rudo! ¡El androide gracioso! ¡Morgana dice que tu barrera es famosa! ¡Vengo a romperla!",
     "art": "gorath"
    },
    {
     "speaker": "Rudo",
     "text": "Mi barrera y yo estamos muy unidos, Gorath. En persona eres aún más grande de lo que Kaio nos contó, por cierto. Y el puente también, que lo acaban de inaugurar.",
     "art": "rudo"
    },
    {
     "speaker": "Aka",
     "text": "Rudo, hay obreros en el andamio y Kael contiene a los dos soldados de Gorath en el otro extremo. Si Gorath golpea el puente, se caen.",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "¡Yo saco a los obreros! ¡Rudo, aguanta al enorme sin romper nada!",
     "art": "joven-saito"
    },
    {
     "speaker": "Gorath",
     "text": "¡Aguantar! ¡Eso hacen las paredes! ¡Y las paredes caen, androide!",
     "art": "gorath"
    },
    {
     "speaker": "Rudo",
     "text": "Las paredes caen, sí. Pero yo no soy una pared, Gorath. Soy un androide con reflejos y chistes.",
     "art": "rudo"
    },
    {
     "speaker": "Narración",
     "text": "Gorath golpea el puente y Rudo pone su barrera bajo el andamio, salvando a los obreros por segundos.",
     "art": "rudo"
    },
    {
     "speaker": "Gorath",
     "text": "¡Has elegido a los obreros antes que pegarme! ¡Débil!",
     "art": "gorath"
    },
    {
     "speaker": "Rudo",
     "text": "Débil es golpear puentes con gente encima, colega. Aquí elegimos gente. Siempre.",
     "art": "rudo"
    }
   ]
  },
  {
   "title": "Escena 2 — Barrera contra asedio",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Gorath embiste una y otra vez. La barrera de Rudo cruje, pero el puente aguanta.",
     "art": "rudo"
    },
    {
     "speaker": "Aka",
     "text": "¡Rudo, tu barrera tiene grietas! ¡Déjame entrar a pegar!",
     "art": "aka"
    },
    {
     "speaker": "Rudo",
     "text": "¡No! Si peleamos aquí, el puente se parte. Mañana, en la arena del torneo, sin obreros ni puentes.",
     "art": "rudo"
    },
    {
     "speaker": "Saito",
     "text": "¡Obreros a salvo! ¡Rudo, Gorath está cargando otro golpe!",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Gorath",
     "text": "¡Morgana me prometió una ciudad para asediar! ¡La tuya, androide!",
     "art": "gorath"
    },
    {
     "speaker": "Rudo",
     "text": "Mi ciudad no se asedia, Gorath. Se visita, se come bien y se va uno a casa contento.",
     "art": "rudo"
    },
    {
     "speaker": "Narración",
     "text": "Rudo desvía el golpe de Gorath hacia el río. Una columna de agua empapa a todo el mundo.",
     "art": "rudo"
    },
    {
     "speaker": "Gorath",
     "text": "Mañana, en tu arena, androide gracioso. Sin puentes que te salven.",
     "art": "gorath"
    },
    {
     "speaker": "Rudo",
     "text": "Mañana, Gorath. Trae tu mejor golpe. Yo traigo la barrera y los bocadillos.",
     "art": "rudo"
    }
   ]
  },
  {
   "title": "Escena 3 — No es una pared",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Gorath se deshace en chispas enormes. El puente, mojado y entero, sigue en pie.",
     "art": "aka"
    },
    {
     "speaker": "Aka",
     "text": "Rudo, has aguantado a un asedio con patas sin romper ni una barandilla.",
     "art": "aka"
    },
    {
     "speaker": "Rudo",
     "text": "Es mi talento oculto: aguantar cosas enormes mientras hago chistes nerviosos.",
     "art": "rudo"
    },
    {
     "speaker": "Saito",
     "text": "Mañana en la arena. Lapis te cubre, Kael vigila y yo llevo toallas otra vez.",
     "art": "joven-saito"
    },
    {
     "speaker": "Lapis",
     "text": "Por radio: barrera revisada, Rudo. Mañana no será una pared. Será una puerta que se cierra cuando tú digas.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "Me gusta. Puerta con chistes. Gorath no sabe lo que le espera.",
     "art": "rudo"
    },
    {
     "speaker": "Kael",
     "text": "El último súbdito de esta oleada. Si cae, Morgana tendrá que pensar otro plan.",
     "art": "kael"
    },
    {
     "speaker": "Narración",
     "text": "Esa noche, Rudo duerme en el puente nuevo, de guardia, con una manta y una sonrisa.",
     "art": "rudo"
    },
    {
     "speaker": "Saito",
     "text": "Yo aviso a la arena y vacío las gradas. Mañana, duelo limpio y sin público.",
     "art": "joven-saito"
    }
   ]
  }
 ],
 "170": [
  {
   "title": "Escena 1 — Arena al amanecer",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "La arena del torneo amanece vacía y limpia. Gorath espera en el centro, golpeando el suelo con el puño.",
     "art": "gorath"
    },
    {
     "speaker": "Gorath",
     "text": "¡Rudo! ¡Sin puentes, sin obreros, sin excusas! ¡Hoy tu barrera cae!",
     "art": "gorath"
    },
    {
     "speaker": "Rudo",
     "text": "Buenos días a ti también, Gorath. ¿Has desayunado? Yo sí. Dos veces.",
     "art": "rudo"
    },
    {
     "speaker": "Lapis",
     "text": "Rudo, recuerda: la barrera es una puerta. Tú decides cuándo se abre.",
     "art": "lapis"
    },
    {
     "speaker": "Kael",
     "text": "Yo guardo las gradas. Que ningún soldado de Gorath arruine el duelo.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "¡Rudo, estamos contigo! ¡El androide gracioso contra el asedio con patas!",
     "art": "joven-saito"
    },
    {
     "speaker": "Gorath",
     "text": "¡Morgana me prometió esta ciudad! ¡Y tú eres la puerta, androide!",
     "art": "gorath"
    },
    {
     "speaker": "Rudo",
     "text": "Pues la puerta hoy no abre, Gorath. Y mira que suelo ser hospitalario.",
     "art": "rudo"
    },
    {
     "speaker": "Narración",
     "text": "Gorath embiste como un tren de armadura. Rudo, en el centro de la arena, no retrocede ni un paso.",
     "art": "rudo"
    }
   ]
  },
  {
   "title": "Escena 2 — La puerta que se cierra",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "La barrera de Rudo recibe el golpe entero. La arena tiembla, pero Rudo sonríe entre grietas de luz.",
     "art": "rudo"
    },
    {
     "speaker": "Gorath",
     "text": "¡Cae! ¡Cae de una vez, pared con chistes!",
     "art": "gorath"
    },
    {
     "speaker": "Rudo",
     "text": "No soy una pared, Gorath. Soy una puerta. Y las puertas... ¡se cierran de golpe!",
     "art": "rudo"
    },
    {
     "speaker": "Narración",
     "text": "Rudo abre la barrera un instante y la cierra sobre el puño de Gorath, usando su propia fuerza contra él.",
     "art": "rudo"
    },
    {
     "speaker": "Lapis",
     "text": "Perfecto, Rudo. Su asedio contra su armadura.",
     "art": "lapis"
    },
    {
     "speaker": "Gorath",
     "text": "¡Mi golpe! ¡Me has ganado con mi golpe!",
     "art": "gorath"
    },
    {
     "speaker": "Rudo",
     "text": "Es que tu golpe era buenísimo, colega. Solo había que devolverlo con cariño.",
     "art": "rudo"
    },
    {
     "speaker": "Saito",
     "text": "¡Gorath está de rodillas! ¡Rudo lo ha hecho!",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Kael",
     "text": "El último súbdito de la oleada cae. Morgana se queda sin manos en la Tierra.",
     "art": "kael"
    },
    {
     "speaker": "Gorath",
     "text": "Morgana... me prometió una ciudad. Y un androide gracioso me la ha negado.",
     "art": "gorath"
    },
    {
     "speaker": "Rudo",
     "text": "La ciudad no era suya para prometerla, Gorath. Vuelve y díselo de mi parte.",
     "art": "rudo"
    }
   ]
  },
  {
   "title": "Escena 3 — Queda una señal",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Gorath aprieta su amuleto y se deshace en chispas enormes. Desde las gradas bajan {hero}, {conyuge}, Aka y Nailo, y la familia entera respira por fin.",
     "art": "hero-base"
    },
    {
     "speaker": "{hero}",
     "text": "Cinco súbditos caídos. Zhalia, Orvath, Vharos, Nyxara y Gorath.",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "Y la Tierra sigue en pie, con sus farolas, sus ríos y sus puentes. Eso es lo que importa.",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "{padre}, ¿y ahora qué? ¿Morgana se rinde y nos deja en paz?",
     "art": "joven-saito"
    },
    {
     "speaker": "Kaio del Norte",
     "text": "¡Ojalá, Saito! ¡Pero escuchad: queda una señal más! ¡La más silenciosa de todas!",
     "art": "kaio-del-norte"
    },
    {
     "speaker": "Aka",
     "text": "¿Otra señal? Kaio, ¿no puede Morgana tomarse unas vacaciones?",
     "art": "aka"
    },
    {
     "speaker": "Kaio del Norte",
     "text": "¡Esta señal no busca a nadie en concreto! ¡Busca algo! ¡Y se acerca despacio!",
     "art": "kaio-del-norte"
    },
    {
     "speaker": "Kael",
     "text": "Que se acerque. Aquí ya no peleamos a ciegas: sabemos su nombre y su juego.",
     "art": "kael"
    },
    {
     "speaker": "Nailo",
     "text": "Y sabemos el nuestro, Kael. Familia, calma y farolas encendidas.",
     "art": "nailo"
    },
    {
     "speaker": "Rudo",
     "text": "Y bocadillos. No olvidemos los bocadillos, que son estrategia oficial.",
     "art": "rudo"
    },
    {
     "speaker": "Narración",
     "text": "Muy lejos, una última presencia cruza el borde del sistema en silencio, buscando algo que nadie ha nombrado aún.",
     "art": "kael"
    }
   ]
  }
 ],
 "171": [
  {
   "title": "Escena 1 — El estandarte sigue en pie",
   "flashback": false,
   "lines": [
    {
     "speaker": "Velkor",
     "text": "Vharos cayó, Nyxara cayó, Orvath cayó. Y aun así mi estandarte sigue en pie sobre vuestra capital.",
     "art": "velkor"
    },
    {
     "speaker": "{hero}",
     "text": "Tu estandarte está clavado en ruinas, Velkor. Por fin en persona, y no como la proyección que nos tanteó. Morgana os mandó a morir lejos de ella y ni siquiera mira.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Velkor",
     "text": "Un soldado no necesita que lo miren. Necesita una orden y un enemigo delante. Tengo las dos cosas.",
     "art": "velkor"
    },
    {
     "speaker": "Saito",
     "text": "Pues míranos bien, porque somos el último enemigo que vas a tener delante.",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Kael",
     "text": "Cuidado. Gorath y Zhalia volvieron por sus amuletos de retorno, como los demás súbditos caídos.",
     "art": "kael"
    },
    {
     "speaker": "Gorath",
     "text": "El chico de pelo verde azulado huele las emboscadas. Morgana tenía razón al pedir que te observáramos.",
     "art": "gorath"
    },
    {
     "speaker": "Kael",
     "text": "Observad lo que queráis. No vais a tocar a nadie de esta ciudad.",
     "art": "kael"
    },
    {
     "speaker": "Aka",
     "text": "La gente ya está evacuada, {hero}. Kai y Lapis cubren las calles del norte.",
     "art": "aka"
    },
    {
     "speaker": "Kai",
     "text": "Si Velkor quiere una última batalla, que la tenga lejos de las casas. ¡Ven aquí, soldado!",
     "art": "kaito"
    },
    {
     "speaker": "Velkor",
     "text": "Con gusto. Cuando caigáis, Morgana sabrá que su último súbdito cumplió hasta el final.",
     "art": "velkor"
    }
   ]
  },
  {
   "title": "Escena 2 — Sin órdenes que valgan",
   "flashback": false,
   "lines": [
    {
     "speaker": "Lapis",
     "text": "Zhalia, tu armadura está rota por tres sitios. ¿De verdad quieres seguir peleando así?",
     "art": "lapis"
    },
    {
     "speaker": "Zhalia",
     "text": "Una soldado del espacio no se retira porque le duela. Se retira cuando su comandante lo ordena.",
     "art": "zhalia"
    },
    {
     "speaker": "Aka",
     "text": "Tu comandante os está usando de escudo mientras prepara algo peor. ¿No lo ves?",
     "art": "aka"
    },
    {
     "speaker": "Zhalia",
     "text": "Lo veo desde el primer día. Y aun así elegí este bando. No me compadezcas, Rudo.",
     "art": "zhalia"
    },
    {
     "speaker": "{hero}",
     "text": "Respeto eso, Zhalia. Pero elegir un bando no te obliga a morir por una mentira.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Gorath",
     "text": "¡Basta de palabras! ¡Velkor, dame la orden y aplasto a {art} {saiyan} de la cola!",
     "art": "gorath"
    },
    {
     "speaker": "Velkor",
     "text": "La orden es la de siempre, Gorath: nadie pasa. Ni {art} {saiyan} de ki familiar, ni el chico, ni nadie.",
     "art": "velkor"
    },
    {
     "speaker": "Saito",
     "text": "¿Nadie pasa? ¡Pues mira cómo paso! ¡Kael, cubre a mi familia!",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Kael",
     "text": "Saito, no te lances solo. Gorath pega más fuerte de lo que parece.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "Ya lo sé. Por eso quiero que me pegue a mí y no a los demás.",
     "art": "joven-saito-ssj2"
    }
   ]
  },
  {
   "title": "Escena 3 — El último súbdito cae",
   "flashback": false,
   "lines": [
    {
     "speaker": "{hero}",
     "text": "Velkor, tu gente está en el suelo y tú apenas te sostienes. Ríndete y vivirás.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Velkor",
     "text": "¿Vivir para qué? ¿Para contarle a Morgana que su último súbdito se arrodilló?",
     "art": "velkor"
    },
    {
     "speaker": "Kai",
     "text": "Vivir para elegir por ti mismo, por una vez. Eso ya es más de lo que ella te dio.",
     "art": "kaito"
    },
    {
     "speaker": "Velkor",
     "text": "Palabras bonitas... Escuchadme bien, porque no lo repetiré: nosotros éramos solo la primera fila.",
     "art": "velkor"
    },
    {
     "speaker": "Kael",
     "text": "¿La primera fila de qué? Habla claro, Velkor.",
     "art": "kael"
    },
    {
     "speaker": "Velkor",
     "text": "Detrás de los súbditos vienen las élites. Serath, Kaitha y Dorgath. Y detrás de ellos... ella.",
     "art": "velkor"
    },
    {
     "speaker": "Aka",
     "text": "¿Ella? ¿Morgana piensa venir en persona esta vez?",
     "art": "aka"
    },
    {
     "speaker": "Velkor",
     "text": "Morgana ya no es la hechicera que conocisteis. Cuando la veáis, entenderéis por qué obedecíamos.",
     "art": "velkor"
    },
    {
     "speaker": "{hero}",
     "text": "Que venga. Hemos detenido a sus súbditos uno a uno y la detendremos a ella también.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Velkor",
     "text": "Eso... quiero verlo. Lástima que un soldado caído no pueda quedarse a mirar.",
     "art": "velkor"
    }
   ]
  }
 ],
 "172": [
  {
   "title": "Escena 1 — Lo que costó llegar hasta aquí — FLASHBACK",
   "flashback": true,
   "lines": [
    {
     "speaker": "Vharos",
     "text": "Mi sello cerrará vuestras defensas, pequeños héroes. Morgana lo ha visto en sus runas.",
     "art": "vharos"
    },
    {
     "speaker": "Aka",
     "text": "Tus runas no vieron esto, Vharos: seguimos en pie y tu hielo se derrite.",
     "art": "aka"
    },
    {
     "speaker": "Nyxara",
     "text": "Mis sombras apagan la luz, Lapis. Sin luz, nadie puede resistirse a Morgana.",
     "art": "nyxara"
    },
    {
     "speaker": "Lapis",
     "text": "Yo no duermo cuando mis amigos pelean, Nyxara. Tu hechizo se acabó.",
     "art": "lapis"
    },
    {
     "speaker": "Orvath",
     "text": "Cada puerta que cierro es una tumba para vosotros. Rendíos y os abriré la última.",
     "art": "orvath"
    },
    {
     "speaker": "Kai",
     "text": "La última puerta la abro yo, Orvath. Y detrás no hay ninguna tumba, hay una salida.",
     "art": "kaito"
    },
    {
     "speaker": "Zhalia",
     "text": "Soldados del espacio, formación cerrada. Nadie toca a la hechicera.",
     "art": "zhalia"
    },
    {
     "speaker": "Rudo",
     "text": "Tu formación se rompió, Zhalia. Acepta que Morgana os dejó solos.",
     "art": "rudo"
    },
    {
     "speaker": "Gorath",
     "text": "¡Yo no necesito a nadie! ¡Gorath aplasta lo que Gorath quiere!",
     "art": "gorath"
    },
    {
     "speaker": "Saito",
     "text": "Y aun así caíste, Gorath. Todos cayeron. Pero Velkor tenía razón: era solo la primera fila.",
     "art": "joven-saito"
    }
   ]
  },
  {
   "title": "Escena 2 — Reagrupación",
   "flashback": false,
   "lines": [
    {
     "speaker": "{hero}",
     "text": "Contad heridos y descansad. {conyuge} está preparando comida y nadie va a decir que no tiene hambre.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Saito",
     "text": "Yo tengo hambre de sobra. Pelear contra Velkor me ha dejado el estómago vacío.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "Come despacio, Saito. Las grietas del cielo siguen abiertas y no sé cuánto durará la calma.",
     "art": "kael"
    },
    {
     "speaker": "Nailo",
     "text": "Escaro y yo sentimos tres ki enormes acercándose. No son súbditos, {hero}. Son otra cosa.",
     "art": "nailo-orange"
    },
    {
     "speaker": "Escaro",
     "text": "Como Dios de la Tierra debería poder nombrarlos, pero su ki no pertenece a este mundo.",
     "art": "escaro"
    },
    {
     "speaker": "Naraka",
     "text": "Si vienen a por nosotros, que vengan. Mi hermano y yo no pensamos escondernos.",
     "art": "naraka"
    },
    {
     "speaker": "Aka",
     "text": "Nadie se esconde, Naraka. Pero pelear cansados contra una élite es regalarles la victoria.",
     "art": "aka"
    },
    {
     "speaker": "Lapis",
     "text": "Kai y yo reforzaremos el refugio. Rudo, tú vigila el cielo conmigo.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "De acuerdo. Si esas élites quieren guerra, nos encontrarán despiertos.",
     "art": "rudo"
    },
    {
     "speaker": "{hero}",
     "text": "Descansamos, comemos y luego entrenamos. Morgana quiere cogernos rotos y no le daré ese gusto.",
     "art": "hero-ssj4-lb"
    }
   ]
  },
  {
   "title": "Escena 3 — Tres saiyans en la puerta",
   "flashback": false,
   "lines": [
    {
     "speaker": "Zuke",
     "text": "¡Eh! ¿Es aquí donde se apunta uno para pegarle a Morgana? Porque vengo con ganas.",
     "art": "zuke-ssj"
    },
    {
     "speaker": "Korn",
     "text": "Zuke, baja la voz. Hemos llegado a un refugio, no a una fiesta.",
     "art": "korn-ssj"
    },
    {
     "speaker": "Nasu",
     "text": "Perdonad a Zuke. Lleva todo el camino hablando de lo fuerte que se ha vuelto.",
     "art": "nasu-ssj"
    },
    {
     "speaker": "Zuke",
     "text": "¡Y es verdad! Super Saiyan y listo para lo que sea. ¿Quién manda aquí?",
     "art": "zuke-ssj"
    },
    {
     "speaker": "{hero}",
     "text": "Soy {hero}, y ellos son Saito y Kael. Aquí no manda nadie, Zuke. Peleamos juntos o caemos por separado.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Korn",
     "text": "Eso me gusta. Soy Korn. Nasu y yo hemos seguido el ki de las élites hasta este planeta.",
     "art": "korn-ssj"
    },
    {
     "speaker": "Nasu",
     "text": "Serath, Kaitha y Dorgath. Los conocimos de oídas... y ojalá se hubiera quedado en eso.",
     "art": "nasu-ssj"
    },
    {
     "speaker": "Saito",
     "text": "¿Tan fuertes son? Velkor habló de ellos como si fueran monstruos.",
     "art": "joven-saito"
    },
    {
     "speaker": "Korn",
     "text": "Velkor era un soldado fiel. Las élites son otra cosa: pelean como si nunca hubieran perdido.",
     "art": "korn-ssj"
    },
    {
     "speaker": "Kael",
     "text": "Pues que vengan. Tarde o temprano alguien tiene que enseñarles a perder.",
     "art": "kael"
    }
   ]
  }
 ],
 "173": [
  {
   "title": "Escena 1 — Serath desciende",
   "flashback": false,
   "lines": [
    {
     "speaker": "Serath",
     "text": "Así que estos son los héroes que acabaron con los súbditos de Morgana. Esperaba algo más grande.",
     "art": "serath"
    },
    {
     "speaker": "Zuke",
     "text": "¡Eh, tú! ¿Me estás llamando pequeño? ¡Ven aquí y repítelo de cerca!",
     "art": "zuke-ssj"
    },
    {
     "speaker": "Korn",
     "text": "Desde la colina te lo digo, Zuke: no muerdas el anzuelo. Serath provoca para que pelees sin pensar.",
     "art": "korn-ssj"
    },
    {
     "speaker": "Serath",
     "text": "El saiyan serio tiene razón. Aunque pensar tampoco os salvará de mí.",
     "art": "serath"
    },
    {
     "speaker": "{hero}",
     "text": "Serath, ¿verdad? Velkor nos habló de ti antes de caer. Dijo que los súbditos eran solo la primera fila y que detrás veníais vosotros, las élites.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Serath",
     "text": "Velkor hablaba demasiado para ser un soldado. Por eso Morgana lo puso delante, para gastar vuestras fuerzas.",
     "art": "serath"
    },
    {
     "speaker": "Kael",
     "text": "¿Y a ti te pone delante para qué? ¿Para que nos midamos contigo?",
     "art": "kael"
    },
    {
     "speaker": "Serath",
     "text": "A mí me pone delante para terminar el trabajo. Kaitha, cúbreme y entra cuando veas el hueco. Quiero ver cómo se mueven.",
     "art": "serath"
    },
    {
     "speaker": "Kaitha",
     "text": "Entro contigo, Serath. El de pelo verde azulado se mueve raro, como si el aire lo ayudara.",
     "art": "kaitha"
    },
    {
     "speaker": "Zuke",
     "text": "¡Pues a mí me ayuda la rabia! ¡Serath, prepárate, que voy a por ti!",
     "art": "zuke-ssj"
    }
   ]
  },
  {
   "title": "Escena 2 — Zuke contra la élite",
   "flashback": false,
   "lines": [
    {
     "speaker": "Zuke",
     "text": "¡Toma esto! ¡Y esto! ¡Ja! ¿Qué pasa, élite, ya no te ríes?",
     "art": "zuke-ssj"
    },
    {
     "speaker": "Serath",
     "text": "Pegas fuerte, Zuke. Más de lo que esperaba de un Super Saiyan cualquiera.",
     "art": "serath"
    },
    {
     "speaker": "Zuke",
     "text": "¿Cualquiera? ¡Yo no soy cualquiera! ¡Pregúntale a los que me han visto pelear!",
     "art": "zuke-ssj"
    },
    {
     "speaker": "Nasu",
     "text": "¡Desde la colina, Zuke, cuidado! Te está llevando hacia las rocas. ¡No le sigas el juego!",
     "art": "nasu-ssj"
    },
    {
     "speaker": "Serath",
     "text": "Tu amiga lo ha visto antes que tú. Lástima que avisar no baste.",
     "art": "serath"
    },
    {
     "speaker": "Rudo",
     "text": "¡Zuke! ¡Agáchate! Su golpe viene por la izquierda.",
     "art": "rudo"
    },
    {
     "speaker": "Zuke",
     "text": "¡Gracias, Rudo! Uf... vale, élite, reconozco que pegas como un camión.",
     "art": "zuke-ssj"
    },
    {
     "speaker": "{hero}",
     "text": "Zuke, respira. Serath quiere que gastes todo tu ki en los primeros minutos.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Zuke",
     "text": "Ya, ya lo sé. Pero es que me hierve la sangre, {hero}. Este tío me cae fatal.",
     "art": "zuke-ssj"
    },
    {
     "speaker": "Serath",
     "text": "Odio, orgullo y prisa. Los saiyans sois tan fáciles de leer que casi da pena.",
     "art": "serath"
    }
   ]
  },
  {
   "title": "Escena 3 — La primera grieta en Serath",
   "flashback": false,
   "lines": [
    {
     "speaker": "Kael",
     "text": "Serath, llevas tres minutos esquivando a Zuke y ni una vez has mirado a Saito. Error.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "¡Ahora! ¡Kael, a tu señal!",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Serath",
     "text": "¿Qué...? El chico y el de pelo verde azulado atacan a la vez. Interesante.",
     "art": "serath"
    },
    {
     "speaker": "Zuke",
     "text": "¡Y yo remato! ¡No te olvides de mí, élite!",
     "art": "zuke-ssj"
    },
    {
     "speaker": "Serath",
     "text": "Me habéis tocado. A mí. Hacía años que nadie me tocaba en un combate.",
     "art": "serath"
    },
    {
     "speaker": "Korn",
     "text": "No te confíes, Zuke. Herir su orgullo lo hará más peligroso, no menos.",
     "art": "korn-ssj"
    },
    {
     "speaker": "Serath",
     "text": "Korn tiene razón otra vez. Kaitha, nos retiramos. Morgana querrá saber esto.",
     "art": "serath"
    },
    {
     "speaker": "Kaitha",
     "text": "¿Retirarnos? Serath, podríamos seguir. Aún no hemos usado ni la mitad.",
     "art": "kaitha"
    },
    {
     "speaker": "Serath",
     "text": "Precisamente. Hoy he aprendido cómo peleáis. La próxima vez no habrá sorpresas.",
     "art": "serath"
    },
    {
     "speaker": "{hero}",
     "text": "La próxima vez nosotros también habremos aprendido, Serath. No lo olvides.",
     "art": "hero-ssj4-lb"
    }
   ]
  }
 ],
 "174": [
  {
   "title": "Escena 1 — Kaitha en la ciudad",
   "flashback": false,
   "lines": [
    {
     "speaker": "Kaitha",
     "text": "Qué ciudad tan silenciosa. Evacuasteis a la gente antes de que llegara. Qué considerados.",
     "art": "kaitha"
    },
    {
     "speaker": "Korn",
     "text": "Kaitha. Sé cómo peleas: rápida, precisa y sin desperdiciar un solo movimiento.",
     "art": "korn-ssj"
    },
    {
     "speaker": "Kaitha",
     "text": "¿Me has estudiado, Korn? Qué halago. Yo también te he estudiado a ti.",
     "art": "kaitha"
    },
    {
     "speaker": "{hero}",
     "text": "Si habéis venido a pelear, peleemos lejos de las casas. La gente querrá volver algún día.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Kaitha",
     "text": "Morgana no me mandó a destruir casas, saiyan. Me mandó a mediros a vosotros.",
     "art": "kaitha"
    },
    {
     "speaker": "Lapis",
     "text": "Pues mídenos bien, porque no pensamos ponértelo fácil.",
     "art": "lapis"
    },
    {
     "speaker": "Kai",
     "text": "Korn, tú la conoces. ¿Por dónde suele atacar primero?",
     "art": "kaito"
    },
    {
     "speaker": "Korn",
     "text": "Por donde menos miras. Kaitha nunca repite el mismo ángulo dos veces.",
     "art": "korn-ssj"
    },
    {
     "speaker": "Kaitha",
     "text": "Y tú nunca dejas de proteger a los demás, Korn. Eso también es un ángulo.",
     "art": "kaitha"
    },
    {
     "speaker": "Kael",
     "text": "Si vas a por los demás, Kaitha, tendrás que pasar primero por mí.",
     "art": "kael"
    }
   ]
  },
  {
   "title": "Escena 2 — Korn no retrocede",
   "flashback": false,
   "lines": [
    {
     "speaker": "Kaitha",
     "text": "Siempre en medio, Korn. Siempre cubriendo a alguien. ¿No te cansas de ser un escudo?",
     "art": "kaitha"
    },
    {
     "speaker": "Korn",
     "text": "Un escudo no se cansa. Y mientras yo esté en pie, no tocarás a nadie.",
     "art": "korn-ssj"
    },
    {
     "speaker": "Kaitha",
     "text": "Qué noble. Qué previsible. Dorgath, entra por el callejón.",
     "art": "kaitha"
    },
    {
     "speaker": "Dorgath",
     "text": "Ya era hora. Odio esperar mientras Kaitha habla.",
     "art": "dorgath"
    },
    {
     "speaker": "Lapis",
     "text": "¡Kai, Dorgath viene por detrás! ¡Cúbreme mientras cargo!",
     "art": "lapis"
    },
    {
     "speaker": "Kai",
     "text": "¡Lo tengo! Korn, sigue con Kaitha, nosotros paramos al grandullón.",
     "art": "kaito"
    },
    {
     "speaker": "Korn",
     "text": "Kaitha, tu plan era separarnos. No ha funcionado.",
     "art": "korn-ssj"
    },
    {
     "speaker": "Kaitha",
     "text": "Todavía no, Korn. Pero mira tu brazo. Sangras y ni te has dado cuenta.",
     "art": "kaitha"
    },
    {
     "speaker": "Korn",
     "text": "Un corte no es una derrota. He peleado con cosas peores que tu hoja.",
     "art": "korn-ssj"
    },
    {
     "speaker": "{hero}",
     "text": "Korn, no te quedes solo contra ella. Kael y yo entramos ahora.",
     "art": "hero-ssj4-lb"
    }
   ]
  },
  {
   "title": "Escena 3 — La hoja se detiene",
   "flashback": false,
   "lines": [
    {
     "speaker": "Kaitha",
     "text": "Tres contra una y aun así no me habéis derribado. Morgana subestimó vuestra coordinación.",
     "art": "kaitha"
    },
    {
     "speaker": "Korn",
     "text": "Y tú subestimaste una cosa, Kaitha: no peleo solo por mí. Por eso no retrocedo.",
     "art": "korn-ssj"
    },
    {
     "speaker": "Kaitha",
     "text": "Esa frase... la he oído antes, en otro campo de batalla. ¿De quién la aprendiste?",
     "art": "kaitha"
    },
    {
     "speaker": "Korn",
     "text": "De entrenar con Zuke y Nasu. Protegemos a nuestra gente, y yo daré la vida por ellos si hace falta.",
     "art": "korn-ssj"
    },
    {
     "speaker": "Kael",
     "text": "Nadie va a morir hoy, Korn. Ni tú ni ella, si se retira ahora.",
     "art": "kael"
    },
    {
     "speaker": "Dorgath",
     "text": "Kaitha, Serath nos llama. Dice que Morgana quiere el informe ya.",
     "art": "dorgath"
    },
    {
     "speaker": "Kaitha",
     "text": "Está bien. Korn, la próxima vez no hablaré tanto. Iré directa a tu corazón.",
     "art": "kaitha"
    },
    {
     "speaker": "Korn",
     "text": "La próxima vez estaré esperándote. Y no estaré solo.",
     "art": "korn-ssj"
    },
    {
     "speaker": "{hero}",
     "text": "Se retiran otra vez. Nos están midiendo, Kael. Preparan algo grande.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Kael",
     "text": "Que midan lo que quieran. Cuando vengan en serio, seremos más fuertes que hoy.",
     "art": "kael"
    }
   ]
  }
 ],
 "175": [
  {
   "title": "Escena 1 — Lo que Nasu vio una vez",
   "flashback": true,
   "lines": [
    {
     "speaker": "Nasu",
     "text": "Os lo cuento tal y como lo viví: la primera vez que oí hablar de Dorgath, yo era una cría y él ya era una leyenda del espacio.",
     "art": "nasu"
    },
    {
     "speaker": "Dorgath",
     "text": "Dicen que una saiyan pequeña tembló al oír mi nombre. Que siga temblando.",
     "art": "dorgath"
    },
    {
     "speaker": "Nasu",
     "text": "No temblaba de miedo. Temblaba porque sabía que algún día tendría que enfrentarme a ti.",
     "art": "nasu"
    },
    {
     "speaker": "Zuke",
     "text": "¡Nasu! ¿Estás bien? Ese grandullón te ha mirado como si no existieras.",
     "art": "zuke-ssj"
    },
    {
     "speaker": "Nasu",
     "text": "Estoy bien, Zuke. Algún día le demostraré que existo.",
     "art": "nasu"
    },
    {
     "speaker": "Korn",
     "text": "No pelees por demostrarle nada a Dorgath, Nasu. Pelea por tu gente.",
     "art": "korn-ssj"
    },
    {
     "speaker": "Nasu",
     "text": "Lo sé, Korn. Pero a veces la duda pesa más que el ki.",
     "art": "nasu"
    },
    {
     "speaker": "Zuke",
     "text": "¡Pues la duda se quema entrenando! ¡Ven, que te enseño mi nuevo golpe!",
     "art": "zuke-ssj"
    },
    {
     "speaker": "Nasu",
     "text": "Tu nuevo golpe es el de siempre pero gritando más, Zuke.",
     "art": "nasu"
    },
    {
     "speaker": "Korn",
     "text": "Y aun así funciona. Nasu, cuando llegue el día, no estarás sola. Recuérdalo.",
     "art": "korn-ssj"
    }
   ]
  },
  {
   "title": "Escena 2 — Dorgath en el ring",
   "flashback": false,
   "lines": [
    {
     "speaker": "Dorgath",
     "text": "Un ring vacío. Perfecto. Aquí nadie podrá decir que me escondí entre edificios.",
     "art": "dorgath"
    },
    {
     "speaker": "Nasu",
     "text": "Dorgath. He esperado años para estar frente a ti sin temblar.",
     "art": "nasu-ssj"
    },
    {
     "speaker": "Dorgath",
     "text": "¿Te conozco, saiyan? No recuerdo tu cara de ningún campo de batalla.",
     "art": "dorgath"
    },
    {
     "speaker": "Nasu",
     "text": "De cría temblé al oír tu leyenda. Hoy existo frente a ti, Dorgath.",
     "art": "nasu-ssj"
    },
    {
     "speaker": "Saito",
     "text": "Nasu, estamos contigo. Si necesitas ayuda, grita y entramos.",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Aka",
     "text": "Saito tiene razón. Esto es un equipo, no un examen.",
     "art": "aka"
    },
    {
     "speaker": "Dorgath",
     "text": "Qué tierno. Serath, mira cómo se apoyan unos a otros. Casi me da pena aplastarlos.",
     "art": "dorgath"
    },
    {
     "speaker": "Serath",
     "text": "No te confíes, Dorgath. La saiyan duda, pero su ki no para de crecer.",
     "art": "serath"
    },
    {
     "speaker": "{hero}",
     "text": "Nasu, respira. La duda no te hace débil. Te hace pensar antes de golpear.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Nasu",
     "text": "Gracias, {hero}. Dorgath, ven. Hoy la cría que tembló te planta cara.",
     "art": "nasu-ssj"
    }
   ]
  },
  {
   "title": "Escena 3 — Nasu se queda en pie",
   "flashback": false,
   "lines": [
    {
     "speaker": "Dorgath",
     "text": "¡Imposible! ¡Has parado mi golpe con las dos manos!",
     "art": "dorgath"
    },
    {
     "speaker": "Nasu",
     "text": "No lo he parado sola. Cada amigo que tengo detrás empuja conmigo.",
     "art": "nasu-ssj"
    },
    {
     "speaker": "Kael",
     "text": "Bien dicho, Nasu. Ahora apártate, que Saito y yo rematamos.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "¡Vamos, Kael! ¡Que Dorgath aprenda nuestros nombres!",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Dorgath",
     "text": "Serath... estos no son los saiyans débiles que Morgana nos prometió.",
     "art": "dorgath"
    },
    {
     "speaker": "Serath",
     "text": "Morgana no promete, Dorgath. Morgana ordena. Y su orden es seguir midiéndolos.",
     "art": "serath"
    },
    {
     "speaker": "Nasu",
     "text": "¿Seguir midiéndonos? ¿Cuándo pensáis pelear en serio?",
     "art": "nasu-ssj"
    },
    {
     "speaker": "Serath",
     "text": "Cuando ella lo diga, Nasu. Y ese día desearéis que siguiéramos midiendo.",
     "art": "serath"
    },
    {
     "speaker": "{hero}",
     "text": "Que ese día nos encuentre preparados. Nasu, hoy has ganado algo más que un combate.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Nasu",
     "text": "Hoy he dejado de dudar de mi sitio, {hero}. Estoy con vosotros hasta el final.",
     "art": "nasu-ssj"
    }
   ]
  }
 ],
 "176": [
  {
   "title": "Escena 1 — El planeta de Biru",
   "flashback": false,
   "lines": [
    {
     "speaker": "Biru",
     "text": "¿Quién se atreve a despertar a un dios destructor con tanto ruido? Ah, sois vosotros.",
     "art": "biru"
    },
    {
     "speaker": "{hero}",
     "text": "Biru, te presento a Zuke, Korn y Nasu. Las élites de Morgana nos siguen hasta aquí y necesitamos tu ayuda.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Biru",
     "text": "¿Mi ayuda? Qué palabra tan fea. Un dios destructor no ayuda, {hero}. Destruye.",
     "art": "biru"
    },
    {
     "speaker": "Zuke",
     "text": "¡Eh, gato grande! ¡Si destruyes a las élites, ya nos estás ayudando!",
     "art": "zuke-ssj"
    },
    {
     "speaker": "Biru",
     "text": "Zuke, ¿verdad? Tu insolencia es casi tan grande como tu ki. Casi.",
     "art": "biru"
    },
    {
     "speaker": "Korn",
     "text": "Biru, Morgana amenaza este universo entero. También tu planeta.",
     "art": "korn-ssj"
    },
    {
     "speaker": "Biru",
     "text": "Si Morgana toca mi planeta, la destruiré por tocarlo. Pero no pelearé vuestra guerra.",
     "art": "biru"
    },
    {
     "speaker": "Nasu",
     "text": "¿Aunque eso signifique que caigamos todos?",
     "art": "nasu-ssj"
    },
    {
     "speaker": "Biru",
     "text": "Aunque signifique eso. Cada dios tiene su función, Nasu. La mía no es salvar a nadie.",
     "art": "biru"
    },
    {
     "speaker": "Kael",
     "text": "Entendido, Biru. No te pediremos que pelees por nosotros. Pero no nos estorbes.",
     "art": "kael"
    }
   ]
  },
  {
   "title": "Escena 2 — Las élites llegan",
   "flashback": false,
   "lines": [
    {
     "speaker": "Serath",
     "text": "El planeta de un dios destructor. Soy Serath, y vengo con Kaitha y Dorgath. Morgana tenía razón: vendríais a suplicar aquí.",
     "art": "serath"
    },
    {
     "speaker": "{hero}",
     "text": "No hemos venido a suplicar, Serath. Y Biru ya ha dicho que no peleará.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Kaitha",
     "text": "¿El dios se abstiene? Qué conveniente para nosotros.",
     "art": "kaitha"
    },
    {
     "speaker": "Biru",
     "text": "Kaitha, no confundas mi abstención con permiso. Si rompéis mi planeta, os destruyo a todos.",
     "art": "biru"
    },
    {
     "speaker": "Dorgath",
     "text": "¿A todos? ¿También a ellos, dios destructor?",
     "art": "dorgath"
    },
    {
     "speaker": "Biru",
     "text": "A todos. Mi paciencia no distingue bandos, Dorgath. Pelead lejos de mi casa.",
     "art": "biru"
    },
    {
     "speaker": "Zuke",
     "text": "¡Ja! ¡Ni el dios nos salva ni nos hunde! ¡Perfecto, así la gloria es nuestra!",
     "art": "zuke-ssj"
    },
    {
     "speaker": "Korn",
     "text": "Zuke, concéntrate. Serath viene por la izquierda y Kaitha por arriba.",
     "art": "korn-ssj"
    },
    {
     "speaker": "Nasu",
     "text": "Yo cubro a Korn. Hoy nadie pelea solo, ni siquiera contra una élite.",
     "art": "nasu-ssj"
    },
    {
     "speaker": "Kael",
     "text": "Bien. Que Biru mire si quiere. Nosotros nos bastamos.",
     "art": "kael"
    }
   ]
  },
  {
   "title": "Escena 3 — Sin dios que valga",
   "flashback": false,
   "lines": [
    {
     "speaker": "Serath",
     "text": "Habéis aguantado sin la ayuda de vuestro dios. Morgana tomará nota de esto.",
     "art": "serath"
    },
    {
     "speaker": "{hero}",
     "text": "Biru no es nuestro dios, Serath. Es un dios destructor y hace lo que hacen los destructores: nada por nadie.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Biru",
     "text": "Exacto. Y ahora largo de mi planeta, todos. Me habéis estropeado la siesta.",
     "art": "biru"
    },
    {
     "speaker": "Kaitha",
     "text": "Serath, si seguimos aquí, el dios puede cambiar de opinión y destruirnos a todos.",
     "art": "kaitha"
    },
    {
     "speaker": "Serath",
     "text": "Tienes razón, Kaitha. Nos retiramos. Pero la próxima medición será la última.",
     "art": "serath"
    },
    {
     "speaker": "Dorgath",
     "text": "Odio retirarme. Cuando Morgana dé la orden, aplastaré a estos saiyans.",
     "art": "dorgath"
    },
    {
     "speaker": "Zuke",
     "text": "¡Ven cuando quieras, grandullón! ¡Zuke te estará esperando con una sonrisa!",
     "art": "zuke-ssj"
    },
    {
     "speaker": "Korn",
     "text": "No provoques, Zuke. Hemos ganado tiempo, no la guerra.",
     "art": "korn-ssj"
    },
    {
     "speaker": "Nasu",
     "text": "Tiempo para entrenar. Naraka y Nailo preparan algo en la Atalaya, ¿verdad?",
     "art": "nasu-ssj"
    },
    {
     "speaker": "{hero}",
     "text": "Sí. Y sea lo que sea, lo necesitaremos. Las élites ya no vienen a medirnos.",
     "art": "hero-ssj4-lb"
    }
   ]
  }
 ],
 "177": [
  {
   "title": "Escena 1 — Hermanos de Namek",
   "flashback": true,
   "lines": [
    {
     "speaker": "Naraka",
     "text": "Hermano mayor, ¿por qué tú siempre entrenas y yo siempre miro?",
     "art": "naraka"
    },
    {
     "speaker": "Nailo",
     "text": "Porque yo soy el mayor, Naraka, y tu fuerza aún duerme. Llegará cuando la necesite de verdad.",
     "art": "nailo"
    },
    {
     "speaker": "Naraka",
     "text": "¿Y si llega tarde? ¿Y si un día no puedo proteger a nadie?",
     "art": "naraka"
    },
    {
     "speaker": "Escaro",
     "text": "Escuchadme los dos. El potencial de un namekiano no se mide por su edad.",
     "art": "escaro"
    },
    {
     "speaker": "Naraka",
     "text": "Escaro, tú eres el Dios de la Tierra. ¿Puedes ver mi potencial?",
     "art": "naraka"
    },
    {
     "speaker": "Escaro",
     "text": "Puedo ver que duerme. Y lo que duerme, un día despierta.",
     "art": "escaro"
    },
    {
     "speaker": "Nailo",
     "text": "Cuando despierte, estaré a tu lado, hermano. Como siempre.",
     "art": "nailo"
    },
    {
     "speaker": "Naraka",
     "text": "Prometido, Nailo. Y yo estaré al tuyo, aunque tenga que gritar para despertar.",
     "art": "naraka"
    },
    {
     "speaker": "Escaro",
     "text": "Gritar no bastará, Naraka. Hará falta un motivo que te queme por dentro.",
     "art": "escaro"
    },
    {
     "speaker": "Naraka",
     "text": "Entonces espero que ese motivo no llegue nunca... pero si llega, gritaré.",
     "art": "naraka"
    }
   ]
  },
  {
   "title": "Escena 2 — La Atalaya bajo ataque",
   "flashback": false,
   "lines": [
    {
     "speaker": "Kaitha",
     "text": "La Atalaya de Escaro. Qué lugar tan alto para caer desde él.",
     "art": "kaitha"
    },
    {
     "speaker": "Escaro",
     "text": "Kaitha, este lugar es sagrado. No permitiré que lo profanes.",
     "art": "escaro"
    },
    {
     "speaker": "Nailo",
     "text": "Escaro, quédate detrás de mí. Kaitha y Dorgath vienen a por ti, lo siento.",
     "art": "nailo-dios"
    },
    {
     "speaker": "Dorgath",
     "text": "El dios de la Tierra y el namekiano. Morgana quiere saber qué preparáis aquí arriba.",
     "art": "dorgath"
    },
    {
     "speaker": "Naraka",
     "text": "¡No toquéis a mi hermano! ¡Ni a Escaro! ¡Pasaréis por encima de mí!",
     "art": "naraka"
    },
    {
     "speaker": "{hero}",
     "text": "Naraka, no te lances. Kael y yo cubrimos los flancos.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Kael",
     "text": "Dorgath viene directo, {hero}. Kaitha busca el ángulo de siempre.",
     "art": "kael"
    },
    {
     "speaker": "Naraka",
     "text": "Siempre miro, siempre espero. Hoy no. Hoy peleo en primera fila.",
     "art": "naraka"
    },
    {
     "speaker": "Nailo",
     "text": "Naraka, tu ki... está cambiando. ¿Lo notas, Escaro?",
     "art": "nailo-dios"
    },
    {
     "speaker": "Escaro",
     "text": "Lo noto, Nailo. Lo que dormía en tu hermano empieza a despertar.",
     "art": "escaro"
    }
   ]
  },
  {
   "title": "Escena 3 — Algo despierta en Naraka",
   "flashback": false,
   "lines": [
    {
     "speaker": "Dorgath",
     "text": "¡Aparta, namekiano pequeño! ¡No eres rival para Dorgath!",
     "art": "dorgath"
    },
    {
     "speaker": "Naraka",
     "text": "¡No soy pequeño! ¡Soy el hermano de Nailo y el escudo de Escaro!",
     "art": "naraka"
    },
    {
     "speaker": "Kaitha",
     "text": "Su piel... está cambiando de tono. Serath tenía que ver esto.",
     "art": "kaitha"
    },
    {
     "speaker": "Nailo",
     "text": "Naraka, tu aura es blanca y salen rayos de tu cuerpo. ¿Qué te está pasando?",
     "art": "nailo-dios"
    },
    {
     "speaker": "Naraka",
     "text": "No lo sé, hermano. Solo sé que ya no tengo miedo. ¡Ven, Dorgath!",
     "art": "naraka"
    },
    {
     "speaker": "{hero}",
     "text": "Kael, ¿sientes ese ki? No es una transformación saiyan. Es otra cosa.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Kael",
     "text": "Es potencial puro, {hero}. Naraka está sacando lo que llevaba dentro.",
     "art": "kael"
    },
    {
     "speaker": "Escaro",
     "text": "El Potencial Desatado. Lo que dormía en Naraka ha despertado al fin.",
     "art": "escaro"
    },
    {
     "speaker": "Dorgath",
     "text": "Kaitha, nos vamos. Morgana debe saber que el namekiano ha cambiado.",
     "art": "dorgath"
    },
    {
     "speaker": "Naraka",
     "text": "¡Corred! ¡Y decidle a Morgana que Naraka ya no mira desde atrás!",
     "art": "naraka"
    }
   ]
  }
 ],
 "178": [
  {
   "title": "Escena 1 — Piel amarilla, aura blanca",
   "flashback": false,
   "lines": [
    {
     "speaker": "Naraka",
     "text": "Hermano, mírame. Mi piel es más amarilla, mis músculos han crecido y el aura no se apaga.",
     "art": "naraka-potencial"
    },
    {
     "speaker": "Nailo",
     "text": "Y tus ojos siguen siendo los tuyos, Naraka. Eso es lo que más me tranquiliza.",
     "art": "nailo-dios"
    },
    {
     "speaker": "Escaro",
     "text": "El Potencial Desatado no te convierte en otro, Naraka. Te convierte en ti, sin límites.",
     "art": "escaro"
    },
    {
     "speaker": "Saito",
     "text": "¡Naraka, estás increíble! ¡Los rayos de tu aura se ven desde el cielo!",
     "art": "joven-saito"
    },
    {
     "speaker": "Naraka",
     "text": "Saito, no te acerques mucho. Aún no controlo esta fuerza y no quiero hacerte daño.",
     "art": "naraka-potencial"
    },
    {
     "speaker": "{hero}",
     "text": "Controlarla es cuestión de práctica, Naraka. Y práctica vas a tener: Dorgath vuelve.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Kael",
     "text": "Lo siento venir, y Serath con él. Vienen a comprobar si tu cambio es real.",
     "art": "kael"
    },
    {
     "speaker": "Naraka",
     "text": "Que comprueben lo que quieran. Hoy peleo en primera fila, como prometí.",
     "art": "naraka-potencial"
    },
    {
     "speaker": "Nailo",
     "text": "Y yo a tu lado, hermano. Como siempre te prometí.",
     "art": "nailo-dios"
    },
    {
     "speaker": "Escaro",
     "text": "La Tierra os acoge y Namek os mira, hijos míos. Haced que ambos se sientan orgullosos.",
     "art": "escaro"
    }
   ]
  },
  {
   "title": "Escena 2 — Naraka contra Dorgath",
   "flashback": false,
   "lines": [
    {
     "speaker": "Dorgath",
     "text": "Namekiano, tu nuevo aspecto no me asusta. Dorgath aplasta lo que sea.",
     "art": "dorgath"
    },
    {
     "speaker": "Naraka",
     "text": "Aplasta esto, Dorgath. Es el golpe de todos los años que miré desde atrás.",
     "art": "naraka-potencial"
    },
    {
     "speaker": "Serath",
     "text": "Increíble. Su ki ha multiplicado su fuerza sin perder el control.",
     "art": "serath"
    },
    {
     "speaker": "{hero}",
     "text": "Serath, si quieres medir a Naraka, tendrás que pasar por mí y por Saito.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Saito",
     "text": "¡Eso! ¡Naraka tiene su momento y nadie se lo va a robar!",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Dorgath",
     "text": "¡Mi brazo! ¡El namekiano me ha roto la guardia de un solo golpe!",
     "art": "dorgath"
    },
    {
     "speaker": "Naraka",
     "text": "No te he roto nada, Dorgath. Solo te he enseñado que ya no soy el pequeño.",
     "art": "naraka-potencial"
    },
    {
     "speaker": "Kael",
     "text": "Bien, Naraka. Pero no te confíes: Serath está buscando tu punto débil.",
     "art": "kael"
    },
    {
     "speaker": "Naraka",
     "text": "Que busque. Mi punto débil era el miedo y hoy se ha quedado en casa.",
     "art": "naraka-potencial"
    },
    {
     "speaker": "Nailo",
     "text": "Ese es mi hermano. El que siempre supe que llevabas dentro.",
     "art": "nailo-dios"
    }
   ]
  },
  {
   "title": "Escena 3 — La élite retrocede",
   "flashback": false,
   "lines": [
    {
     "speaker": "Serath",
     "text": "Dorgath, retirada. El namekiano ha cambiado las cuentas de Morgana.",
     "art": "serath"
    },
    {
     "speaker": "Dorgath",
     "text": "Odio retirarme ante un namekiano. Pero hoy... hoy me ha ganado.",
     "art": "dorgath"
    },
    {
     "speaker": "Naraka",
     "text": "Vete, Dorgath. Y dile a Morgana que en Namek ya no hay nadie mirando desde atrás.",
     "art": "naraka-potencial"
    },
    {
     "speaker": "{hero}",
     "text": "Naraka, lo has hecho. Tu potencial desatado es real y es tuyo.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Saito",
     "text": "¡Naraka! ¡Cuando volvamos a casa tienes que enseñarme ese golpe!",
     "art": "joven-saito"
    },
    {
     "speaker": "Naraka",
     "text": "Te lo enseñaré, Saito. Aunque tu fuerza saiyan no necesita mis trucos.",
     "art": "naraka-potencial"
    },
    {
     "speaker": "Kael",
     "text": "No celebremos aún. Serath se ha ido pensando, y eso nunca es buena señal.",
     "art": "kael"
    },
    {
     "speaker": "Escaro",
     "text": "Kael tiene razón. Y Nailo, tú y yo tenemos una conversación pendiente.",
     "art": "escaro"
    },
    {
     "speaker": "Nailo",
     "text": "Lo sé, Escaro. Lo que me propusiste en la Atalaya... creo que ha llegado el momento.",
     "art": "nailo-dios"
    },
    {
     "speaker": "Naraka",
     "text": "¿Qué conversación, hermano? ¿Qué me estáis ocultando los dos?",
     "art": "naraka-potencial"
    }
   ]
  }
 ],
 "179": [
  {
   "title": "Escena 1 — La propuesta de Escaro",
   "flashback": false,
   "lines": [
    {
     "speaker": "Escaro",
     "text": "Nailo, un Dios de la Tierra y un namekiano de tu linaje pueden fundirse en un solo ser.",
     "art": "escaro"
    },
    {
     "speaker": "Nailo",
     "text": "¿Fusionarnos, Escaro? ¿Dejar de ser Nailo y dejar de ser tú?",
     "art": "nailo-dios"
    },
    {
     "speaker": "Naraka",
     "text": "¡No! ¡Mi hermano no va a desaparecer dentro de nadie!",
     "art": "naraka-potencial"
    },
    {
     "speaker": "Escaro",
     "text": "No desaparecería, Naraka. Sería Nailo y sería Escaro, en un solo corazón.",
     "art": "escaro"
    },
    {
     "speaker": "{hero}",
     "text": "Escaro, ¿esto es seguro? No quiero perder a ninguno de los dos.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Escaro",
     "text": "Seguro no hay nada en una guerra, {hero}. Pero Nailaro sería más fuerte que nosotros dos.",
     "art": "escaro"
    },
    {
     "speaker": "Kael",
     "text": "Nailaro. El nombre ya suena a alguien que puede plantar cara a Serath.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "Nailo, si lo haces, que sea porque tú quieres. No porque nos haga falta.",
     "art": "joven-saito"
    },
    {
     "speaker": "Nailo",
     "text": "Quiero proteger esta Tierra, Saito. Y quiero seguir protegiendo a mi hermano.",
     "art": "nailo-dios"
    },
    {
     "speaker": "Naraka",
     "text": "Hermano... si Nailaro me mira con tus ojos, lo reconoceré. Hazlo.",
     "art": "naraka-potencial"
    }
   ]
  },
  {
   "title": "Escena 2 — Nailaro nace",
   "flashback": false,
   "lines": [
    {
     "speaker": "Serath",
     "text": "Qué bonito, una ceremonia en el templo. Kaitha, interrumpámosla.",
     "art": "serath"
    },
    {
     "speaker": "Kaitha",
     "text": "Serath, el ki de Nailo y el de Escaro se están mezclando. Esto no me gusta.",
     "art": "kaitha"
    },
    {
     "speaker": "Nailo",
     "text": "Escaro, ahora. Antes de que Serath lo impida.",
     "art": "nailo-dios"
    },
    {
     "speaker": "Escaro",
     "text": "Ahora, Nailo. Que la Tierra y Namek respiren en un solo pecho.",
     "art": "escaro"
    },
    {
     "speaker": "Nailaro",
     "text": "Soy Nailaro. Llevo la túnica de Nailo, la capa de Escaro y el corazón de los dos.",
     "art": "nailaro"
    },
    {
     "speaker": "Naraka",
     "text": "Hermano... eres tú y eres Escaro. Te reconozco, Nailaro.",
     "art": "naraka-potencial"
    },
    {
     "speaker": "Nailaro",
     "text": "Naraka, sigo siendo tu hermano. Y ahora también soy el guardián de esta Tierra.",
     "art": "nailaro"
    },
    {
     "speaker": "{hero}",
     "text": "Nailaro, tu ki es enorme. Serath, ¿sigues queriendo interrumpir la ceremonia?",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Serath",
     "text": "Quiero comprobar si ese Nailaro es tan fuerte como parece. Kaitha, a mi lado.",
     "art": "serath"
    },
    {
     "speaker": "Kael",
     "text": "Saito, cubre a Naraka. Nailaro tiene su momento y lo va a aprovechar.",
     "art": "kael"
    }
   ]
  },
  {
   "title": "Escena 3 — Serath contra Nailaro",
   "flashback": false,
   "lines": [
    {
     "speaker": "Serath",
     "text": "Nailaro, tu fusión es impresionante. Pero una élite no se impresiona, se impone.",
     "art": "serath"
    },
    {
     "speaker": "Nailaro",
     "text": "Imponte si puedes, Serath. Llevo dos vidas de entrenamiento en un solo cuerpo.",
     "art": "nailaro"
    },
    {
     "speaker": "Kaitha",
     "text": "Serath, su defensa no tiene ángulos. Es como pelear contra una montaña.",
     "art": "kaitha"
    },
    {
     "speaker": "Saito",
     "text": "¡Nailaro! ¡Ese golpe ha sido increíble! ¡Serath está retrocediendo!",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Naraka",
     "text": "Mi hermano y Escaro juntos... Morgana no contaba con esto.",
     "art": "naraka-potencial"
    },
    {
     "speaker": "Serath",
     "text": "Retirada, Kaitha. Nailaro cambia las cuentas otra vez.",
     "art": "serath"
    },
    {
     "speaker": "{hero}",
     "text": "Serath, dile a Morgana que cada vez somos más y más fuertes.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Serath",
     "text": "Se lo diré, saiyan. Y ella responderá. Créeme que responderá.",
     "art": "serath"
    },
    {
     "speaker": "Nailaro",
     "text": "Que responda. La Tierra tiene un guardián nuevo y no piensa dormirse.",
     "art": "nailaro"
    },
    {
     "speaker": "Kael",
     "text": "Nailaro, Naraka... Morgana va a tener que replantearse su guerra entera.",
     "art": "kael"
    }
   ]
  }
 ],
 "180": [
  {
   "title": "Escena 1 — Kaitha y Dorgath vuelven",
   "flashback": false,
   "lines": [
    {
     "speaker": "Kaitha",
     "text": "Nailaro, Morgana nos manda a comprobar si tu fusión aguanta una pelea larga.",
     "art": "kaitha"
    },
    {
     "speaker": "Dorgath",
     "text": "Y yo quiero revancha contra el namekiano amarillo. Naraka me debe una.",
     "art": "dorgath"
    },
    {
     "speaker": "Naraka",
     "text": "Aquí estoy, Dorgath. Ven a cobrarla cuando quieras.",
     "art": "naraka-potencial"
    },
    {
     "speaker": "Nailaro",
     "text": "Naraka, hoy no. Kaitha y Dorgath vienen a por mí. Tú cubre a los saiyans.",
     "art": "nailaro"
    },
    {
     "speaker": "Zuke",
     "text": "¡Eh! ¡Zuke no necesita que lo cubran! ¡Zuke cubre a los demás!",
     "art": "zuke-ssj"
    },
    {
     "speaker": "Korn",
     "text": "Zuke, por una vez haz caso. Nailaro sabe lo que hace.",
     "art": "korn-ssj"
    },
    {
     "speaker": "Nasu",
     "text": "Korn tiene razón. Formamos línea detrás de Nailaro y esperamos su señal.",
     "art": "nasu-ssj"
    },
    {
     "speaker": "Kael",
     "text": "Yo vigilo las grietas del cielo. Si Morgana mira, quiero saberlo.",
     "art": "kael"
    },
    {
     "speaker": "Kaitha",
     "text": "Qué equipo tan ordenado. Lástima que el orden se rompa con un buen golpe.",
     "art": "kaitha"
    },
    {
     "speaker": "Nailaro",
     "text": "Golpea, Kaitha. Mi corazón es uno, pero mi defensa es de dos mundos.",
     "art": "nailaro"
    }
   ]
  },
  {
   "title": "Escena 2 — Un solo corazón",
   "flashback": false,
   "lines": [
    {
     "speaker": "Dorgath",
     "text": "¡Nailaro! ¡Aguanta esto si puedes!",
     "art": "dorgath"
    },
    {
     "speaker": "Nailaro",
     "text": "Lo aguanto, Dorgath. Y te devuelvo el golpe con la calma de Escaro.",
     "art": "nailaro"
    },
    {
     "speaker": "Kaitha",
     "text": "Su calma es peor que su fuerza. No comete errores, Serath tenía razón.",
     "art": "kaitha"
    },
    {
     "speaker": "Zuke",
     "text": "¡Ahora, Korn! ¡Kaitha ha bajado la guardia por la derecha!",
     "art": "zuke-ssj"
    },
    {
     "speaker": "Korn",
     "text": "Visto, Zuke. Nasu, conmigo. Que Kaitha sienta que no pelea solo contra Nailaro.",
     "art": "korn-ssj"
    },
    {
     "speaker": "Nasu",
     "text": "Voy, Korn. Hoy mi duda se quedó en casa, como la de Naraka.",
     "art": "nasu-ssj"
    },
    {
     "speaker": "Kael",
     "text": "Bien, equipo. Dorgath se cansa y Kaitha ya no encuentra ángulos.",
     "art": "kael"
    },
    {
     "speaker": "Dorgath",
     "text": "¡No me canso! ¡Dorgath nunca se cansa!",
     "art": "dorgath"
    },
    {
     "speaker": "Naraka",
     "text": "Te cansas, Dorgath. Y Nailaro ni siquiera ha empezado a sudar.",
     "art": "naraka-potencial"
    },
    {
     "speaker": "Nailaro",
     "text": "Termina esto conmigo, Naraka. Hermano y guardián, como siempre.",
     "art": "nailaro"
    }
   ]
  },
  {
   "title": "Escena 3 — Dos élites en retirada",
   "flashback": false,
   "lines": [
    {
     "speaker": "Kaitha",
     "text": "Dorgath, retirada. Nailaro es más de lo que Morgana calculó.",
     "art": "kaitha"
    },
    {
     "speaker": "Dorgath",
     "text": "Otra retirada... Morgana va a enfadarse con nosotros.",
     "art": "dorgath"
    },
    {
     "speaker": "Nailaro",
     "text": "Decidle a Morgana que la Tierra y Namek pelean juntos ahora.",
     "art": "nailaro"
    },
    {
     "speaker": "Zuke",
     "text": "¡Ja! ¡Dos élites corriendo! ¡Esto hay que celebrarlo con comida!",
     "art": "zuke-ssj"
    },
    {
     "speaker": "Korn",
     "text": "Celebraremos cuando la guerra acabe, Zuke. Aún queda Serath y queda Morgana.",
     "art": "korn-ssj"
    },
    {
     "speaker": "Nasu",
     "text": "Y queda lo que sea que Morgana prepara detrás de sus élites.",
     "art": "nasu-ssj"
    },
    {
     "speaker": "Kael",
     "text": "Las grietas del cielo laten más fuerte cada día. Algo se acerca, Nailaro.",
     "art": "kael"
    },
    {
     "speaker": "Nailaro",
     "text": "Lo siento en la Tierra, Kael. Como si el planeta contuviera la respiración.",
     "art": "nailaro"
    },
    {
     "speaker": "Naraka",
     "text": "Pues que respire tranquila. Nailaro y yo estamos en primera fila.",
     "art": "naraka-potencial"
    },
    {
     "speaker": "Kael",
     "text": "Ojalá baste con eso, Naraka. Ojalá baste.",
     "art": "kael"
    }
   ]
  }
 ],
 "181": [
  {
   "title": "Escena 1 — La élite al completo",
   "flashback": false,
   "lines": [
    {
     "speaker": "Serath",
     "text": "Se acabaron las mediciones, héroes. Morgana ha dado la orden: terminad con ellos.",
     "art": "serath"
    },
    {
     "speaker": "Kaitha",
     "text": "Por fin. Odio pelear con una mano atada, Serath.",
     "art": "kaitha"
    },
    {
     "speaker": "Dorgath",
     "text": "¡Por fin! ¡Dorgath aplasta sin que nadie lo llame de vuelta!",
     "art": "dorgath"
    },
    {
     "speaker": "Zuke",
     "text": "¡Perfecto! ¡Zuke también odia las medias tintas! ¡Venid los tres!",
     "art": "zuke-ssj"
    },
    {
     "speaker": "Korn",
     "text": "Zuke, Nasu, formación. Cada uno con su élite, como entrenamos.",
     "art": "korn-ssj"
    },
    {
     "speaker": "Nasu",
     "text": "Yo con Dorgath. Hoy no dudo, Korn. Hoy sé dónde es mi sitio.",
     "art": "nasu-ssj"
    },
    {
     "speaker": "{hero}",
     "text": "Saito, Kael, conmigo. Si una élite rompe la línea, la tapamos entre los tres.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Saito",
     "text": "Entendido. Nadie pasa esta noche, ¿verdad, Kael?",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Kael",
     "text": "Nadie pasa, Saito. Que la luna sea testigo.",
     "art": "kael"
    },
    {
     "speaker": "Serath",
     "text": "Qué bonito. Lástima que Morgana no premie la belleza, solo la victoria.",
     "art": "serath"
    }
   ]
  },
  {
   "title": "Escena 2 — Tres saiyans, una línea",
   "flashback": false,
   "lines": [
    {
     "speaker": "Zuke",
     "text": "¡Serath! ¡Este golpe es por cada vez que me llamaste cualquiera!",
     "art": "zuke-ssj"
    },
    {
     "speaker": "Serath",
     "text": "Tu rabia te hace fuerte, Zuke. Pero también te hace previsible.",
     "art": "serath"
    },
    {
     "speaker": "Korn",
     "text": "Previsible no, Serath. Zuke ataca y yo cubro. Nasu remata. Así peleamos.",
     "art": "korn-ssj"
    },
    {
     "speaker": "Nasu",
     "text": "¡Dorgath, este es por la cría que apartaste! ¡Ya no soy esa cría!",
     "art": "nasu-ssj"
    },
    {
     "speaker": "Dorgath",
     "text": "¡La saiyan me ha derribado! ¡Dorgath no cae ante una saiyan!",
     "art": "dorgath"
    },
    {
     "speaker": "Kaitha",
     "text": "Korn, tu escudo tiene grietas. Sangras otra vez.",
     "art": "kaitha"
    },
    {
     "speaker": "Korn",
     "text": "Sangro, Kaitha. Pero mi línea no se rompe. Mira a tu alrededor.",
     "art": "korn-ssj"
    },
    {
     "speaker": "{hero}",
     "text": "Kael, Saito, ahora. Serath está mirando a Zuke y no a nosotros.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Kael",
     "text": "Voy, {hero}. Saito, por arriba. Que Serath aprenda a mirar a todos.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "¡Serath! ¡Esto es por Velkor y por todos los que Morgana gastó!",
     "art": "joven-saito-ssj2"
    }
   ]
  },
  {
   "title": "Escena 3 — La línea aguanta",
   "flashback": false,
   "lines": [
    {
     "speaker": "Serath",
     "text": "Imposible... Vuestra línea de saiyans y el chico de pelo verde azulado han roto a la élite de Morgana.",
     "art": "serath"
    },
    {
     "speaker": "Zuke",
     "text": "¡Ja! ¿Lo has oído, Korn? ¡Hemos roto a la élite! ¡Zuke es imparable!",
     "art": "zuke-ssj"
    },
    {
     "speaker": "Korn",
     "text": "Hemos aguantado, Zuke. Que no es lo mismo. Pero sí, hoy hemos ganado.",
     "art": "korn-ssj"
    },
    {
     "speaker": "Nasu",
     "text": "Dorgath está en el suelo y yo sigo en pie. La cría que apartó ya no existe.",
     "art": "nasu-ssj"
    },
    {
     "speaker": "Kaitha",
     "text": "Serath, si seguimos, caemos los tres. Morgana debe saberlo.",
     "art": "kaitha"
    },
    {
     "speaker": "Dorgath",
     "text": "Me levanto... Dorgath se levanta siempre... aunque hoy duela.",
     "art": "dorgath"
    },
    {
     "speaker": "{hero}",
     "text": "Idos. Decidle a Morgana que su élite no ha podido con nosotros.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Serath",
     "text": "Se lo diré, saiyan. Y cuando ella venga en persona, desearéis habernos dejado ganar.",
     "art": "serath"
    },
    {
     "speaker": "Kael",
     "text": "Que venga, Serath. Cada día que pasa somos más fuertes.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "Y cada día somos más familia. Eso Morgana no lo entiende.",
     "art": "joven-saito"
    }
   ]
  }
 ],
 "182": [
  {
   "title": "Escena 1 — Biru mira desde lejos",
   "flashback": false,
   "lines": [
    {
     "speaker": "Biru",
     "text": "Vaya, vaya. Habéis roto a la élite de Morgana sin mi ayuda. Qué inesperado.",
     "art": "biru"
    },
    {
     "speaker": "{hero}",
     "text": "Biru, ¿has venido a ayudar al fin o solo a mirar?",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Biru",
     "text": "A mirar, {hero}. Un dios destructor solo destruye, no ayuda. Ya te lo dije.",
     "art": "biru"
    },
    {
     "speaker": "Nailaro",
     "text": "Entonces mira, Biru. La Tierra se defiende sola, como siempre ha hecho.",
     "art": "nailaro"
    },
    {
     "speaker": "Naraka",
     "text": "Y Namek con ella. Que el dios destructor tome nota.",
     "art": "naraka-potencial"
    },
    {
     "speaker": "Biru",
     "text": "Tomo nota, Naraka. Tu potencial desatado es... interesante. Casi tanto como un buen postre.",
     "art": "biru"
    },
    {
     "speaker": "Saito",
     "text": "Biru, si Morgana viene en persona, ¿seguirás mirando?",
     "art": "joven-saito"
    },
    {
     "speaker": "Biru",
     "text": "Si Morgana amenaza mi planeta, la destruyo. Si os amenaza a vosotros, es vuestra guerra.",
     "art": "biru"
    },
    {
     "speaker": "Kael",
     "text": "Claro como el agua, Biru. No contaremos contigo.",
     "art": "kael"
    },
    {
     "speaker": "Biru",
     "text": "Sabia decisión, Kael. Contad con vosotros mismos, que os va bien.",
     "art": "biru"
    }
   ]
  },
  {
   "title": "Escena 2 — Morgana se deja ver",
   "flashback": false,
   "lines": [
    {
     "speaker": "Morgana",
     "text": "Serath, Kaitha, Dorgath. Mi élite, rota por un puñado de saiyans y namekianos.",
     "art": "morgana"
    },
    {
     "speaker": "Serath",
     "text": "Morgana... perdónanos. Han crecido más de lo que calculamos.",
     "art": "serath"
    },
    {
     "speaker": "Morgana",
     "text": "El perdón no existe en mi ejército, Serath. Pero aún me sois útiles. Probadlos una vez más, con lo que os queda, y retiraos.",
     "art": "morgana"
    },
    {
     "speaker": "Kaitha",
     "text": "¡Como ordenes, Morgana! ¡Dorgath, por la izquierda, que Nailaro no nos cierre el paso!",
     "art": "kaitha"
    },
    {
     "speaker": "Dorgath",
     "text": "¡Dorgath carga aunque le duela todo! ¡Apartaos, namekianos!",
     "art": "dorgath"
    },
    {
     "speaker": "Naraka",
     "text": "¡Desato mi potencial y freno a Dorgath! ¡La élite herida no pasa de este borde!",
     "art": "naraka-potencial"
    },
    {
     "speaker": "Nailaro",
     "text": "Kaitha, tu hoja busca a Kael y encuentra mi brazo. Hoy no cobras ninguna pieza.",
     "art": "nailaro"
    },
    {
     "speaker": "Saito",
     "text": "¡Serath, a mí! ¡En Super Saiyan 2 te aguanto hasta que {hero} te eche de la grieta!",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "{hero}",
     "text": "Serath, retrocede. Vuestra élite ya cayó una vez hoy; no la hagáis caer dos veces por orgullo.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Serath",
     "text": "Morgana, nos empujan fuera del borde. La proyección se agrieta si seguimos forzándola.",
     "art": "serath"
    },
    {
     "speaker": "{hero}",
     "text": "Morgana. Eso no es tu cuerpo: es una proyección desde el sello.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Morgana",
     "text": "Velkor tenía razón, saiyan. Mira bien esta proyección: mi ki ya no es de este mundo.",
     "art": "morgana"
    },
    {
     "speaker": "Kael",
     "text": "Su ki... es divino. Como el de un dios, pero torcido, oscuro.",
     "art": "kael"
    },
    {
     "speaker": "Nailaro",
     "text": "Escaro en mí tiembla, {hero}. Morgana ha robado algo que no le pertenece.",
     "art": "nailaro"
    },
    {
     "speaker": "Morgana",
     "text": "No he robado nada, Nailaro. Lo he ganado. Y pronto vendré a cobrar mi venganza.",
     "art": "morgana"
    },
    {
     "speaker": "Saito",
     "text": "¡Ven cuando quieras, Morgana! ¡Aquí te esperamos todos!",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Morgana",
     "text": "Todos... qué palabra tan bonita, Saito. Veremos cuántos quedan cuando vuelva.",
     "art": "morgana"
    }
   ]
  },
  {
   "title": "Escena 3 — Un ki que no es de este mundo",
   "flashback": false,
   "lines": [
    {
     "speaker": "{hero}",
     "text": "Se ha ido, pero su ki se me ha quedado grabado. Era divino, Kael. Divino de verdad.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Kael",
     "text": "Lo sé. Y contra un ki divino, nuestro ki mortal puede no bastar.",
     "art": "kael"
    },
    {
     "speaker": "Naraka",
     "text": "Mi potencial desatado no tembló ante Dorgath, pero ante Morgana... tembló.",
     "art": "naraka-potencial"
    },
    {
     "speaker": "Nailaro",
     "text": "No es vergüenza temblar, Naraka. Es el cuerpo avisando de lo que viene.",
     "art": "nailaro"
    },
    {
     "speaker": "Saito",
     "text": "¿Y qué hacemos? ¿Entrenar más fuerte? ¿Buscar a alguien con ki divino?",
     "art": "joven-saito"
    },
    {
     "speaker": "Biru",
     "text": "Alguien con ki divino... Qué idea tan interesante, Saito.",
     "art": "biru"
    },
    {
     "speaker": "{hero}",
     "text": "Biru, ¿sabes algo que no nos cuentas?",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Biru",
     "text": "Sé que el universo es grande, {hero}. Y no pienso darte ni una pista.",
     "art": "biru"
    },
    {
     "speaker": "Kael",
     "text": "Entendido, Biru. No contaremos contigo ni con tus pistas.",
     "art": "kael"
    },
    {
     "speaker": "Biru",
     "text": "No. Un dios destructor no ayuda, Kael. Ni siquiera con pistas. Adiós.",
     "art": "biru"
    }
   ]
  }
 ],
 "183": [
  {
   "title": "Escena 1 — Llamas azules en la playa",
   "flashback": false,
   "lines": [
    {
     "speaker": "Goku",
     "text": "¡Hola! ¡Soy Goku! Sentí un ki divino torcido y otro a punto de despertar. Vegeta y yo vinimos a verlo. ¿Quién de vosotros es el que está a punto de despertar?",
     "art": "goku-blue"
    },
    {
     "speaker": "Vegeta",
     "text": "Kakarotto, deja de presentarte como si esto fuera una fiesta. Hemos venido a entrenar al saiyan que casi despierta el ki divino.",
     "art": "vegeta-blue"
    },
    {
     "speaker": "{hero}",
     "text": "Soy {hero}. Goku... Vegeta... Vuestro ki es azul y no se siente como el de ningún mortal.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Goku",
     "text": "Es el Super Saiyan Blue, {hero}. Ki divino mezclado con Super Saiyan. ¿Quieres aprender?",
     "art": "goku-blue"
    },
    {
     "speaker": "Vegeta",
     "text": "Aprender no se regala, Kakarotto. Primero que demuestre que merece nuestro tiempo.",
     "art": "vegeta-blue"
    },
    {
     "speaker": "Vegeta",
     "text": "Y escucha esto, {hero}: traemos el Blue contenido a la altura de tu Limit Breaker. La grieta se alimenta del ki divino extranjero; si lo soltamos entero aquí, Morgana lo usará para empujar el sello.",
     "art": "vegeta-blue"
    },
    {
     "speaker": "Goku",
     "text": "Por eso entrenamos a tu techo, no por encima de ti. El que tiene que plantarle cara a Morgana eres tú, y nadie te va a robar ese golpe.",
     "art": "goku-blue"
    },
    {
     "speaker": "Saito",
     "text": "¡Soy Saito! ¡Vuestro pelo es azul! ¿Y ese aura? ¡Es como el mar en llamas!",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "Soy Kael. Ki divino de verdad. Como el de Morgana, pero limpio. Sin oscuridad.",
     "art": "kael"
    },
    {
     "speaker": "Zuke",
     "text": "¡Eh, Vegeta! ¡Soy Zuke y también soy Super Saiyan! ¿Me entrenas a mí también?",
     "art": "zuke-ssj"
    },
    {
     "speaker": "Vegeta",
     "text": "Tú primero aprende a no gritar, Zuke. Luego hablamos de ki divino.",
     "art": "vegeta-blue"
    },
    {
     "speaker": "Goku",
     "text": "Ja, ja. Vegeta es así, pero en el fondo quiere ayudar. ¿Empezamos, {hero}?",
     "art": "goku-blue"
    }
   ]
  },
  {
   "title": "Escena 2 — Primera lección: no basta la fuerza",
   "flashback": false,
   "lines": [
    {
     "speaker": "{hero}",
     "text": "Mi Super Saiyan 4 Limit Breaker ha roto a la élite de Morgana. ¿Por qué no basta contra ella?",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Vegeta",
     "text": "Porque Morgana usa ki divino y tú peleas como una bestia con cola. La fuerza bruta tiene un techo.",
     "art": "vegeta-blue"
    },
    {
     "speaker": "Goku",
     "text": "Vegeta tiene razón, {hero}. El ki divino no se grita, se escucha. Es calma, no rabia.",
     "art": "goku-blue"
    },
    {
     "speaker": "Saito",
     "text": "¿Calma? Pero si pelear es todo lo contrario de estar calmado.",
     "art": "joven-saito"
    },
    {
     "speaker": "Goku",
     "text": "Peleando calmado ves lo que el enemigo va a hacer antes de que lo haga, Saito.",
     "art": "goku-blue"
    },
    {
     "speaker": "Kael",
     "text": "Eso suena a lo que hago yo sin darme cuenta. Escuchar el aire antes del golpe.",
     "art": "kael"
    },
    {
     "speaker": "Vegeta",
     "text": "Kael, tu ki es raro. No es divino, pero tampoco es normal. Ya hablaremos de ti.",
     "art": "vegeta-blue"
    },
    {
     "speaker": "Kael",
     "text": "Habla de lo que quieras, Vegeta. Mi ki es mío y no esconde nada.",
     "art": "kael"
    },
    {
     "speaker": "{hero}",
     "text": "Enseñadme. Si Morgana tiene ki divino, yo necesito el mío para plantarle cara.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Goku",
     "text": "Esa es la actitud, {hero}. Pero ojo: el Blue no llega el primer día. Primero viene el Dios.",
     "art": "goku-blue"
    }
   ]
  },
  {
   "title": "Escena 3 — Entrenamiento en la playa",
   "flashback": false,
   "lines": [
    {
     "speaker": "Vegeta",
     "text": "Atácame, {hero}. Con todo tu Super Saiyan 4. Quiero ver tu techo.",
     "art": "vegeta-blue"
    },
    {
     "speaker": "{hero}",
     "text": "¿Seguro, Vegeta? Mi Limit Breaker no es un juego.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Vegeta",
     "text": "Seguro. Y no te contengas, que odio perder el tiempo.",
     "art": "vegeta-blue"
    },
    {
     "speaker": "Goku",
     "text": "¡Vamos, {hero}! ¡Enséñale a Vegeta de qué estás hecho!",
     "art": "goku-blue"
    },
    {
     "speaker": "Saito",
     "text": "¡Dale, {hero}! ¡Que Vegeta se entere de quién manda en esta playa!",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Vegeta",
     "text": "Fuerte. Muy fuerte. Pero tu ki se escapa por todas partes, como agua entre los dedos.",
     "art": "vegeta-blue"
    },
    {
     "speaker": "{hero}",
     "text": "¿Y cómo se contiene un ki así, Vegeta?",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Vegeta",
     "text": "Con orgullo y con control. Un saiyan de verdad no desperdicia ni una gota de su poder.",
     "art": "vegeta-blue"
    },
    {
     "speaker": "Goku",
     "text": "Y con calma, {hero}. Respira, escucha tu ki y luego golpea.",
     "art": "goku-blue"
    },
    {
     "speaker": "Kael",
     "text": "Calma y orgullo. Morgana no tiene ninguna de las dos cosas. Eso jugará a nuestro favor.",
     "art": "kael"
    }
   ]
  }
 ],
 "184": [
  {
   "title": "Escena 1 — Vegeta no acepta excusas",
   "flashback": false,
   "lines": [
    {
     "speaker": "Vegeta",
     "text": "Otra vez, {hero}. Peleo contenido a tu techo y aun así tu ki se ha escapado en el tercer golpe. Otra vez.",
     "art": "vegeta-blue"
    },
    {
     "speaker": "{hero}",
     "text": "Llevo horas en esta sala de entrenamiento a la que nos trajisteis, Vegeta. El aire pesa y el suelo quema.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Vegeta",
     "text": "¿Excusas? Morgana no aceptará excusas cuando venga a por tu familia.",
     "art": "vegeta-blue"
    },
    {
     "speaker": "Saito",
     "text": "Vegeta, {hero} está al límite. ¿No puedes bajar un poco el ritmo?",
     "art": "joven-saito"
    },
    {
     "speaker": "Vegeta",
     "text": "Saito, tu familia morirá si {hero} no aprende esto. ¿Quieres que baje el ritmo?",
     "art": "vegeta-blue"
    },
    {
     "speaker": "Kael",
     "text": "Vegeta tiene razón, Saito. Aunque duela oírlo.",
     "art": "kael"
    },
    {
     "speaker": "{hero}",
     "text": "No pasa nada, Saito. Vegeta me entrena como se entrena en mi raza: sin piedad.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Vegeta",
     "text": "Exacto. Y ningún saiyan de verdad se rinde por un poco de calor.",
     "art": "vegeta-blue"
    },
    {
     "speaker": "Goku",
     "text": "Vegeta, no te pases. {hero} aprende rápido, solo necesita encontrar su calma.",
     "art": "goku-blue"
    },
    {
     "speaker": "Vegeta",
     "text": "La calma es tu especialidad, Kakarotto. La mía es el orgullo. Que aprenda de los dos.",
     "art": "vegeta-blue"
    }
   ]
  },
  {
   "title": "Escena 2 — El orgullo saiyan",
   "flashback": false,
   "lines": [
    {
     "speaker": "Vegeta",
     "text": "Escúchame, {hero}. El ki divino no se le da a cualquiera. Se gana o se nace para él.",
     "art": "vegeta-blue"
    },
    {
     "speaker": "{hero}",
     "text": "Yo no nací para nada, Vegeta. Nací en un mundo que Glacier destruyó.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Vegeta",
     "text": "Y aun así sigues en pie. Eso es orgullo saiyan, aunque no lo llames así.",
     "art": "vegeta-blue"
    },
    {
     "speaker": "Kael",
     "text": "Vegeta, ¿tú también perdiste tu mundo?",
     "art": "kael"
    },
    {
     "speaker": "Vegeta",
     "text": "Perdí mi planeta, mi padre y mi orgullo, Kael. Y lo recuperé todo peleando.",
     "art": "vegeta-blue"
    },
    {
     "speaker": "Saito",
     "text": "¿Y el Blue? ¿Cómo lo conseguiste tú?",
     "art": "joven-saito"
    },
    {
     "speaker": "Vegeta",
     "text": "Entrenando con dioses y sin rendirme jamás. Como harás tú algún día, Saito.",
     "art": "vegeta-blue"
    },
    {
     "speaker": "{hero}",
     "text": "Vegeta, si consigo el Dios Super Saiyan, ¿podré mirar a Morgana a los ojos?",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Vegeta",
     "text": "Podrás mirarla y podrás pegarle. Pero el Blue, {hero}, el Blue aún no es para ti.",
     "art": "vegeta-blue"
    },
    {
     "speaker": "Goku",
     "text": "Paso a paso, {hero}. Primero el Dios, luego ya veremos. Sin prisa y sin saltos.",
     "art": "goku-blue"
    }
   ]
  },
  {
   "title": "Escena 3 — Un destello rojo",
   "flashback": false,
   "lines": [
    {
     "speaker": "{hero}",
     "text": "Vegeta, siento algo. Mi ki se está aquietando y a la vez arde más que nunca.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Vegeta",
     "text": "Eso es. No lo fuerces, {hero}. Déjalo venir como viene la marea.",
     "art": "vegeta-blue"
    },
    {
     "speaker": "Goku",
     "text": "¡Eso es, {hero}! ¡Ese destello rojo es el camino del Dios Super Saiyan!",
     "art": "goku-blue"
    },
    {
     "speaker": "Saito",
     "text": "¡Tu aura ha cambiado un segundo! ¡Era roja como el fuego tranquilo!",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "Lo he sentido, {hero}. Tu ki ha tocado algo divino y ha vuelto.",
     "art": "kael"
    },
    {
     "speaker": "{hero}",
     "text": "Se ha ido. Lo tenía y se ha ido, Vegeta.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Vegeta",
     "text": "No se ha ido. Ha asomado. La próxima vez asomará más. Así se gana el ki divino.",
     "art": "vegeta-blue"
    },
    {
     "speaker": "Goku",
     "text": "Ja, ja. Vegeta está orgulloso y no lo quiere admitir. Buen trabajo, {hero}.",
     "art": "goku-blue"
    },
    {
     "speaker": "Vegeta",
     "text": "Cállate, Kakarotto. {hero}, mañana repetimos. Y sin excusas.",
     "art": "vegeta-blue"
    },
    {
     "speaker": "{hero}",
     "text": "Sin excusas, Vegeta. Morgana no me va a encontrar con la guardia baja.",
     "art": "hero-ssj4-lb"
    }
   ]
  }
 ],
 "185": [
  {
   "title": "Escena 1 — Goku escucha el ki",
   "flashback": false,
   "lines": [
    {
     "speaker": "Goku",
     "text": "Hoy entrenas conmigo, {hero}, y yo peleo contenido a tu techo para no alimentar la grieta. Nada de gritar. Solo respirar y escuchar.",
     "art": "goku-blue"
    },
    {
     "speaker": "{hero}",
     "text": "Goku, mi ki de Super Saiyan 4 es todo lo contrario de escuchar. Es rugir.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Goku",
     "text": "Por eso te cuesta el Dios. El ki divino es un lago, no una cascada.",
     "art": "goku-blue"
    },
    {
     "speaker": "Saito",
     "text": "¿Un lago? Goku, tus ejemplos son raros, pero creo que lo entiendo.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "Un lago refleja el cielo, Saito. Un ki calmado refleja al enemigo.",
     "art": "kael"
    },
    {
     "speaker": "Goku",
     "text": "¡Eso es, Kael! Tú ya lo haces sin saberlo. Tu ki es muy especial.",
     "art": "goku-blue"
    },
    {
     "speaker": "Kael",
     "text": "Mi ki es mío, Goku. No le busques más vueltas.",
     "art": "kael"
    },
    {
     "speaker": "Goku",
     "text": "Vale, vale. {hero}, cierra los ojos y siente el viento del valle.",
     "art": "goku-blue"
    },
    {
     "speaker": "{hero}",
     "text": "Siento el viento, siento a Saito, siento a Kael... y siento algo rojo dentro de mí.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Goku",
     "text": "Ese algo rojo es tu Dios esperando. No lo persigas, {hero}. Déjale acercarse.",
     "art": "goku-blue"
    }
   ]
  },
  {
   "title": "Escena 2 — Calma contra velocidad",
   "flashback": false,
   "lines": [
    {
     "speaker": "Goku",
     "text": "Voy a atacarte sin avisar, {hero}. No pienses, escucha.",
     "art": "goku-blue"
    },
    {
     "speaker": "{hero}",
     "text": "¡Te he esquivado! ¡Ni siquiera te he visto venir, Goku!",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Goku",
     "text": "Ja, ja. Eso es la calma, {hero}. Tu cuerpo ha oído mi ki antes que tus ojos.",
     "art": "goku-blue"
    },
    {
     "speaker": "Saito",
     "text": "¡Increíble! ¿Yo también puedo aprender eso, Goku?",
     "art": "joven-saito"
    },
    {
     "speaker": "Goku",
     "text": "Claro, Saito. Pero tu camino es el tuyo. No copies el de nadie.",
     "art": "goku-blue"
    },
    {
     "speaker": "Kael",
     "text": "Goku, Morgana usa ki divino oscuro. ¿La calma también funciona contra eso?",
     "art": "kael"
    },
    {
     "speaker": "Goku",
     "text": "La calma funciona contra todo, Kael. El que se enfada primero, pierde primero.",
     "art": "goku-blue"
    },
    {
     "speaker": "{hero}",
     "text": "Morgana se enfada con facilidad. Su venganza la ciega.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Goku",
     "text": "Entonces ya tienes una ventaja, {hero}. Úsala cuando llegue el momento.",
     "art": "goku-blue"
    },
    {
     "speaker": "Vegeta",
     "text": "Kakarotto tiene razón por una vez. Pero sin fuerza, la calma no basta. Mañana, conmigo.",
     "art": "vegeta-blue"
    }
   ]
  },
  {
   "title": "Escena 3 — El lago y la cascada",
   "flashback": false,
   "lines": [
    {
     "speaker": "{hero}",
     "text": "Goku, hoy he sentido el destello rojo más tiempo que ayer.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Goku",
     "text": "Porque hoy no lo has perseguido, {hero}. El Dios viene cuando el corazón está quieto.",
     "art": "goku-blue"
    },
    {
     "speaker": "Saito",
     "text": "¿Y cuándo vendrá del todo? Morgana no va a esperar a que estemos listos.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "Vendrá cuando haga falta, Saito. Como mi ki, como el potencial de Naraka.",
     "art": "kael"
    },
    {
     "speaker": "Vegeta",
     "text": "No te confíes, {hero}. Un destello no es una transformación.",
     "art": "vegeta-blue"
    },
    {
     "speaker": "{hero}",
     "text": "Lo sé, Vegeta. Pero es un comienzo. Y los comienzos importan.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Goku",
     "text": "Ja, ja. Hablas como alguien de mi raza de verdad, {hero}. Shallot estaría orgulloso.",
     "art": "goku-blue"
    },
    {
     "speaker": "{hero}",
     "text": "Shallot... Ojalá pudiera ver esto. Ojalá supiera lo que estamos peleando.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Goku",
     "text": "Quién sabe, {hero}. El universo es grande y las grietas conectan mundos.",
     "art": "goku-blue"
    },
    {
     "speaker": "Kael",
     "text": "Las grietas conectan mundos, sí. Y a veces traen a quien menos esperas.",
     "art": "kael"
    }
   ]
  }
 ],
 "186": [
  {
   "title": "Escena 1 — Lo que Shallot y Giblet vieron",
   "flashback": true,
   "lines": [
    {
     "speaker": "Shallot",
     "text": "Giblet, este ki divino no es como el de los dioses que conocemos. Es saiyan, como nosotros.",
     "art": "shallot-blue"
    },
    {
     "speaker": "Giblet",
     "text": "Shallot, tu Blue arde azul y mi God arde rojo. Somos saiyans con ki de dios.",
     "art": "giblet-god"
    },
    {
     "speaker": "Shallot",
     "text": "Y aun así no basta para volver a casa. Las grietas no se abren cuando queremos.",
     "art": "shallot-blue"
    },
    {
     "speaker": "Giblet",
     "text": "Las grietas se abren cuando alguien las necesita, hermano. Ten paciencia.",
     "art": "giblet-god"
    },
    {
     "speaker": "Shallot",
     "text": "Paciencia... Llevo años oyendo eso. Quiero ver a mi familia, Giblet.",
     "art": "shallot-blue"
    },
    {
     "speaker": "Giblet",
     "text": "Y la verás, Shallot. Tu sangre tira de ti como un imán entre universos.",
     "art": "giblet-god"
    },
    {
     "speaker": "Shallot",
     "text": "¿Sientes eso? Un ki parecido al mío, al otro lado de la grieta. Joven y fuerte.",
     "art": "shallot-blue"
    },
    {
     "speaker": "Giblet",
     "text": "Lo siento. Y junto a él, un ki raro que estabiliza la grieta. Como si la cosiera.",
     "art": "giblet-god"
    },
    {
     "speaker": "Shallot",
     "text": "Sea quien sea, nos está abriendo el camino sin saberlo.",
     "art": "shallot-blue"
    },
    {
     "speaker": "Giblet",
     "text": "Entonces crucemos, hermano. Que el otro lado nos reciba como sea.",
     "art": "giblet-god"
    }
   ]
  },
  {
   "title": "Escena 2 — Vuelven Shallot y Giblet",
   "flashback": false,
   "lines": [
    {
     "speaker": "Shallot",
     "text": "¡Por fin! ¡Tierra firme! Giblet, lo hemos conseguido, hemos cruzado.",
     "art": "shallot-blue"
    },
    {
     "speaker": "Giblet",
     "text": "Y con ki divino intacto, Shallot. Tu Blue sigue ardiendo.",
     "art": "giblet-god"
    },
    {
     "speaker": "Shallot",
     "text": "Arde contenido, Giblet. Al cruzar, la grieta tiró de mi ki como si quisiera beberlo; si suelto el Blue entero en este mundo, la hechicera que empuja desde el otro lado notará cada gota y el sello lo pagará.",
     "art": "shallot-blue"
    },
    {
     "speaker": "Giblet",
     "text": "Entonces peleamos a la altura de {hero} hasta que su propio ki divino marque el techo. Nada de superar al de casa en su propia guerra.",
     "art": "giblet-god"
    },
    {
     "speaker": "{hero}",
     "text": "Shallot... Giblet... Ese ki es como el mío, pero divino. ¿De verdad sois vosotros?",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Shallot",
     "text": "Soy yo, {hero}. Has crecido, y tu ki ya casi toca el mío.",
     "art": "shallot-blue"
    },
    {
     "speaker": "Daikon",
     "text": "He sentido vuestro ki desde lejos y he venido a verlo con mis ojos. Shallot. Giblet. Mis descendientes... con ki divino. Esto no puede ser.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Giblet",
     "text": "Daikon. El primer Super Saiyan de nuestro linaje, en persona.",
     "art": "giblet-god"
    },
    {
     "speaker": "Daikon",
     "text": "¿Saiyans con ki divino? ¿De mi linaje de elección? Yo, que creí que el dorado era el techo...",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Shallot",
     "text": "El techo era más alto, Daikon. Y {hero} está a punto de tocarlo también.",
     "art": "shallot-blue"
    },
    {
     "speaker": "Saito",
     "text": "¡Shallot es como un padre para {hero}! ¡Y ha vuelto con el pelo azul!",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "La grieta se ha cerrado detrás de ellos sin romperse. Como si alguien la hubiera cosido.",
     "art": "kael"
    }
   ]
  },
  {
   "title": "Escena 3 — Daikon no sale de su asombro",
   "flashback": false,
   "lines": [
    {
     "speaker": "Daikon",
     "text": "Shallot en Blue, Giblet en God y {hero} a las puertas del Dios. Mi linaje, divino.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Giblet",
     "text": "No te asombres tanto, Daikon. Tu sangre siempre fue especial.",
     "art": "giblet-god"
    },
    {
     "speaker": "Daikon",
     "text": "Yo peleé con ki mortal toda mi vida. Y mis descendientes pelean con ki de dios.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "{hero}",
     "text": "Daikon, tu ki mortal nos trajo hasta aquí. Sin ti no habría linaje que divinizar.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Shallot",
     "text": "Bien dicho. {hero}, tenemos mucho de qué hablar y poco tiempo para hacerlo.",
     "art": "shallot-blue"
    },
    {
     "speaker": "Vegeta",
     "text": "Shallot, Giblet. Vuestro ki divino es real. Morgana va a notar vuestra llegada.",
     "art": "vegeta-blue"
    },
    {
     "speaker": "Goku",
     "text": "¡Ja, ja! ¡Más saiyans divinos! ¡Morgana lo va a tener crudo!",
     "art": "goku-blue"
    },
    {
     "speaker": "Saito",
     "text": "¿Y yo? ¿Yo también podré tener ki divino algún día?",
     "art": "joven-saito"
    },
    {
     "speaker": "Giblet",
     "text": "Tu camino es tuyo, Saito. Pero con esta familia, todo es posible.",
     "art": "giblet-god"
    },
    {
     "speaker": "Kael",
     "text": "Familia... Qué palabra tan grande para una grieta tan pequeña.",
     "art": "kael"
    }
   ]
  }
 ],
 "187": [
  {
   "title": "Escena 1 — Familia elegida de Daikon",
   "flashback": false,
   "lines": [
    {
     "speaker": "Daikon",
     "text": "Quiero verlo con mis ojos: Shallot en Blue y Giblet en God, contra {hero}.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Shallot",
     "text": "Daikon, {hero} aún no tiene el Dios. No quiero hacerle daño.",
     "art": "shallot-blue"
    },
    {
     "speaker": "{hero}",
     "text": "Shallot, no te contengas. Necesito medir mi ki contra el divino de verdad.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Giblet",
     "text": "Ese orgullo es de la familia, Shallot. Déjale intentarlo.",
     "art": "giblet-god"
    },
    {
     "speaker": "Saito",
     "text": "¡Yo también peleo! ¡Kael y yo cubrimos a {hero}!",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Kael",
     "text": "Saito, cuidado. El ki divino de Shallot pesa como una montaña.",
     "art": "kael"
    },
    {
     "speaker": "Daikon",
     "text": "Mirad bien, todos, y contad conmigo en la pelea: cubro a Saito y a Kael. Esto es lo que mi familia elegida ha llegado a ser.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Shallot",
     "text": "{hero}, voy. Blue contenido contra Limit Breaker, a tu techo y ni un paso por encima. Enséñame hasta dónde llegas.",
     "art": "shallot-blue"
    },
    {
     "speaker": "{hero}",
     "text": "Y tú enséñame el cielo, Shallot. ¡Vamos!",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Giblet",
     "text": "Y yo con mi God rojo, para que veas que hay más de un camino divino.",
     "art": "giblet-god"
    }
   ]
  },
  {
   "title": "Escena 2 — Blue y God contra Limit Breaker",
   "flashback": false,
   "lines": [
    {
     "speaker": "Shallot",
     "text": "Fuerte, {hero}. Tu Limit Breaker empuja mi Blue más de lo que esperaba.",
     "art": "shallot-blue"
    },
    {
     "speaker": "{hero}",
     "text": "Y tu Blue me empuja a mí, Shallot. Mi ki busca algo rojo dentro de mí.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Giblet",
     "text": "Ese algo rojo es el Dios, {hero}. Mi God lo reconoce. Está cerca.",
     "art": "giblet-god"
    },
    {
     "speaker": "Saito",
     "text": "¡Kael, el aura de {hero} parpadea en rojo otra vez!",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Kael",
     "text": "Lo veo, Saito. Cada vez dura más. El Dios está a las puertas.",
     "art": "kael"
    },
    {
     "speaker": "Daikon",
     "text": "Mi descendiente, a las puertas del ki divino. Yo, que morí creyendo en el dorado...",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Shallot",
     "text": "Daikon, tu dorado nos dio el camino. Nuestro divino es solo el siguiente paso.",
     "art": "shallot-blue"
    },
    {
     "speaker": "Giblet",
     "text": "Y el paso de {hero} será el Dios, no el Blue. Cada saiyan a su ritmo.",
     "art": "giblet-god"
    },
    {
     "speaker": "{hero}",
     "text": "Lo sé, Giblet. El Blue aún no es para mí. Primero el Dios, como dijo Goku.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Daikon",
     "text": "Primero el Dios. Y yo estaré aquí para verlo, {hero}. Te lo prometo.",
     "art": "daikon-purificado"
    }
   ]
  },
  {
   "title": "Escena 3 — Lo que Morgana ha notado",
   "flashback": false,
   "lines": [
    {
     "speaker": "Vegeta",
     "text": "Shallot, Giblet, vuestra llegada ha hecho temblar las grietas. Morgana lo habrá notado.",
     "art": "vegeta-blue"
    },
    {
     "speaker": "Shallot",
     "text": "Que lo note, Vegeta. Ya no peleamos escondidos.",
     "art": "shallot-blue"
    },
    {
     "speaker": "Goku",
     "text": "¡Eso es! ¡Con tanto ki divino, Morgana tendrá que venir en persona!",
     "art": "goku-blue"
    },
    {
     "speaker": "Kael",
     "text": "Eso es lo que temo, Goku. Que venga en persona y antes de tiempo.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "Kael, ¿por qué te preocupa tanto que venga? Somos más fuertes que nunca.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "Porque Morgana no viene solo a pelear, Saito. Viene a buscar algo.",
     "art": "kael"
    },
    {
     "speaker": "{hero}",
     "text": "¿A buscar qué, Kael? Si sabes algo, cuéntalo.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Kael",
     "text": "No sé nada seguro, {hero}. Solo siento que las grietas laten hacia mí.",
     "art": "kael"
    },
    {
     "speaker": "Giblet",
     "text": "Las grietas laten hacia ti, Kael. Eso no es normal y lo sabes.",
     "art": "giblet-god"
    },
    {
     "speaker": "Kael",
     "text": "Lo sé, Giblet. Y cuando sepa por qué, seréis los primeros en saberlo.",
     "art": "kael"
    }
   ]
  }
 ],
 "188": [
  {
   "title": "Escena 1 — Daikon mira a su familia elegida",
   "flashback": false,
   "lines": [
    {
     "speaker": "Daikon",
     "text": "Cuando yo era joven, el dorado era un mito y los saiyans peleaban por sobrevivir.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Shallot",
     "text": "Y tú convertiste el mito en realidad, Daikon. El primer Super Saiyan.",
     "art": "shallot-blue"
    },
    {
     "speaker": "Daikon",
     "text": "Lo convertí en realidad a golpes, Shallot. Nadie me regaló nada.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Giblet",
     "text": "A nosotros tampoco, Daikon. El ki divino se gana, no se hereda.",
     "art": "giblet-god"
    },
    {
     "speaker": "Daikon",
     "text": "¿Y {hero}? ¿Lo ganará a tiempo contra Morgana?",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Shallot",
     "text": "{hero} tiene mi ejemplo y tu orgullo, Daikon. Lo ganará.",
     "art": "shallot-blue"
    },
    {
     "speaker": "Giblet",
     "text": "Y tiene algo que nosotros no tuvimos: una familia que pelea a su lado.",
     "art": "giblet-god"
    },
    {
     "speaker": "Daikon",
     "text": "Una familia... Yo peleé solo casi siempre. Quizá ese fue mi error.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Shallot",
     "text": "No fue un error, Daikon. Fue tu camino. El de {hero} es otro.",
     "art": "shallot-blue"
    },
    {
     "speaker": "Daikon",
     "text": "Que sea el camino que le lleve al Dios. Y que yo lo vea con estos ojos.",
     "art": "daikon-purificado"
    }
   ]
  },
  {
   "title": "Escena 2 — Morgana ataca el umbral",
   "flashback": false,
   "lines": [
    {
     "speaker": "Morgana",
     "text": "Shallot en Blue, Giblet en God y {art} {saiyan} de ki familiar a las puertas del ki divino. Qué familia tan divina.",
     "art": "morgana"
    },
    {
     "speaker": "{hero}",
     "text": "Morgana. Tu proyección ha venido antes de lo que esperábamos.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Morgana",
     "text": "Mi proyección ha venido a comprobar si el destello rojo del saiyan es real o un cuento.",
     "art": "morgana"
    },
    {
     "speaker": "Serath",
     "text": "Morgana, la élite está lista. Solo falta tu orden.",
     "art": "serath"
    },
    {
     "speaker": "Morgana",
     "text": "Mi orden es probarlos, Serath. Hoy quiero ver sufrir a {art} {saiyan} sin su ki divino, y tú serás mi mano aquí.",
     "art": "morgana"
    },
    {
     "speaker": "Shallot",
     "text": "No tocarás a mi familia, Morgana. Mi Blue te lo impide.",
     "art": "shallot-blue"
    },
    {
     "speaker": "Giblet",
     "text": "Y mi God rojo también. Somos dos saiyans divinos contra ti.",
     "art": "giblet-god"
    },
    {
     "speaker": "Kael",
     "text": "Saito, quédate cerca de mí. Las grietas laten muy fuerte hoy.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "Estoy contigo, Kael. Nadie te toca mientras yo respire.",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Morgana",
     "text": "Qué tierno, Saito. Protege a Kael. A ver cuánto aguantas protegiéndolo.",
     "art": "morgana"
    }
   ]
  },
  {
   "title": "Escena 3 — La puerta no se abre",
   "flashback": false,
   "lines": [
    {
     "speaker": "{hero}",
     "text": "¡Vamos, Dios! ¡Ahora! ¡Mi familia te necesita ahora!",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Morgana",
     "text": "Grita lo que quieras, saiyan. Tu Dios no viene cuando lo llamas a gritos.",
     "art": "morgana"
    },
    {
     "speaker": "Goku",
     "text": "{hero}, no lo fuerces. Vegeta y yo no podemos soltar el Blue aquí sin abrirle camino a Morgana; el Dios viene con calma, no con desesperación.",
     "art": "goku-blue"
    },
    {
     "speaker": "Vegeta",
     "text": "Kakarotto tiene razón. Tu rabia cierra la puerta que tu calma abrió.",
     "art": "vegeta-blue"
    },
    {
     "speaker": "Shallot",
     "text": "{hero}, respira. Estamos aquí. No peleas en soledad.",
     "art": "shallot-blue"
    },
    {
     "speaker": "Giblet",
     "text": "Mi God y el Blue de Shallot, contenidos para no alimentar el sello, te cubren. El golpe que la eche tiene que ser tuyo: encuentra tu lago, {hero}.",
     "art": "giblet-god"
    },
    {
     "speaker": "Kael",
     "text": "{hero}, escucha mi ki. Sigue mi ritmo y aquieta el tuyo.",
     "art": "kael"
    },
    {
     "speaker": "{hero}",
     "text": "Kael... tu ki me calma. El destello rojo vuelve, pero no se queda.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Morgana",
     "text": "Casi, saiyan. Casi. Mi proyección se retira, y Serath conmigo. La próxima vez que nos veamos, veremos si tu Dios despierta.",
     "art": "morgana"
    },
    {
     "speaker": "Saito",
     "text": "¡La próxima vez {hero} te dará una sorpresa, Morgana! ¡Ya lo verás!",
     "art": "joven-saito"
    }
   ]
  }
 ],
 "189": [
  {
   "title": "Escena 1 — El templo entre grietas",
   "flashback": false,
   "lines": [
    {
     "speaker": "Morgana",
     "text": "Mi proyección os espera en el templo entre grietas. Qué lugar tan apropiado para ver caer a una familia divina.",
     "art": "morgana"
    },
    {
     "speaker": "{hero}",
     "text": "Hoy no cae nadie, Morgana. Hoy mi Dios despierta o caigo intentándolo.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Goku",
     "text": "{hero}, recuerda el lago. Calma, no rabia. Escucha tu ki.",
     "art": "goku-blue"
    },
    {
     "speaker": "Vegeta",
     "text": "Y recuerda tu orgullo, {hero}. Un saiyan de tu linaje no se arrodilla.",
     "art": "vegeta-blue"
    },
    {
     "speaker": "Saito",
     "text": "Estamos contigo, {hero}. Kael y yo, como siempre.",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Kael",
     "text": "Las grietas laten, {hero}. Pero hoy laten a nuestro favor. Lo siento.",
     "art": "kael"
    },
    {
     "speaker": "Morgana",
     "text": "Palabras bonitas antes de la caída. Serath, a por ellos: que el Dios despierte mirando cómo caen los suyos.",
     "art": "morgana"
    },
    {
     "speaker": "Kaitha",
     "text": "¡Dorgath, a por Saito y Kael! ¡Si el Dios despierta, que despierte mirando cómo caen los suyos!",
     "art": "kaitha"
    },
    {
     "speaker": "Dorgath",
     "text": "¡Dorgath rompe el muro antes de que el pelo rojo se quede!",
     "art": "dorgath"
    },
    {
     "speaker": "Saito",
     "text": "¡Ni lo sueñes, Dorgath! ¡Yo aguanto en Super Saiyan 2 y Kael con su ki hasta que {hero} abra los ojos!",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Shallot",
     "text": "Morgana, desde el perímetro y con el Blue contenido para no alimentar tu sello te lo digo: si tocas a mi familia, te perseguiré entre universos.",
     "art": "shallot-blue"
    },
    {
     "speaker": "Giblet",
     "text": "Y mi God rojo con él. Somos la familia elegida de Daikon, Morgana.",
     "art": "giblet-god"
    },
    {
     "speaker": "Morgana",
     "text": "La familia elegida de Daikon... Veamos si ese ki divino es de verdad.",
     "art": "morgana"
    }
   ]
  },
  {
   "title": "Escena 2 — El lago se aquieta",
   "flashback": false,
   "lines": [
    {
     "speaker": "{hero}",
     "text": "Respiro. Escucho. Mi ki deja de rugir y empieza a brillar.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Kael",
     "text": "Eso es, {hero}. Sigue mi ritmo. El lago se aquieta.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "Tu aura... ya no es dorada ni de bestia. Es roja y tranquila.",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Goku",
     "text": "¡Lo está haciendo, Vegeta! ¡{hero} está despertando el Dios Super Saiyan!",
     "art": "goku-blue"
    },
    {
     "speaker": "Vegeta",
     "text": "Lo veo, Kakarotto. Goku y yo contenemos a Serath, Kaitha y Dorgath: que nadie lo interrumpa. Ni siquiera tú, Morgana.",
     "art": "vegeta-blue"
    },
    {
     "speaker": "Morgana",
     "text": "¿Qué es esto? Su ki divino es limpio, sin oscuridad. Como el de Goku y Vegeta.",
     "art": "morgana"
    },
    {
     "speaker": "Shallot",
     "text": "Es mi familia, Morgana. Es el linaje de elección de Daikon despertando.",
     "art": "shallot-blue"
    },
    {
     "speaker": "Giblet",
     "text": "Mi God rojo reconoce al suyo. Ya pisas el ki divino, {hero}.",
     "art": "giblet-god"
    },
    {
     "speaker": "{hero}",
     "text": "Lo siento. No es rabia, no es orgullo. Es calma con fuego dentro.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Kael",
     "text": "Despierta, {hero}. Despierta y planta cara a Morgana.",
     "art": "kael"
    }
   ]
  },
  {
   "title": "Escena 3 — Dios Super Saiyan",
   "flashback": false,
   "lines": [
    {
     "speaker": "{hero}",
     "text": "Soy Super Saiyan God, Morgana. Y no he venido a gritar. He venido a detenerte.",
     "art": "hero-god"
    },
    {
     "speaker": "Morgana",
     "text": "Pelo rojo, aura de fuego tranquilo... Tu Dios es real, saiyan.",
     "art": "morgana"
    },
    {
     "speaker": "Saito",
     "text": "¡{hero} lo ha hecho! ¡Ki divino de verdad, sin prisa y sin odio!",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Goku",
     "text": "Ja, ja. Primero el Dios, como debe ser. Hoy basta con eso.",
     "art": "goku-blue"
    },
    {
     "speaker": "Vegeta",
     "text": "Bien, {hero}. Ahora demuestra que tu Dios no es solo un color bonito.",
     "art": "vegeta-blue"
    },
    {
     "speaker": "{hero}",
     "text": "Morgana, este golpe lleva la calma de Goku, el orgullo de Vegeta y el ejemplo de Daikon.",
     "art": "hero-god"
    },
    {
     "speaker": "Morgana",
     "text": "¡Imposible! ¡Tu Dios empuja mi ki divino como si fuera humo!",
     "art": "morgana"
    },
    {
     "speaker": "Kael",
     "text": "No es humo, Morgana. Es un lago contra tu tormenta. Y el lago gana.",
     "art": "kael"
    },
    {
     "speaker": "Shallot",
     "text": "Esa es mi familia. Daikon, ¿lo estás viendo? Tu linaje es divino.",
     "art": "shallot-blue"
    },
    {
     "speaker": "{hero}",
     "text": "Retírate, Morgana. Hoy el Dios ha despertado y tu venganza tendrá que esperar.",
     "art": "hero-god"
    }
   ]
  }
 ],
 "190": [
  {
   "title": "Escena 1 — Rojo contra oscuridad",
   "flashback": false,
   "lines": [
    {
     "speaker": "Morgana",
     "text": "No me retiraré ante un ki divino recién despertado, {saiyan}. Mi ki divino es más antiguo.",
     "art": "morgana"
    },
    {
     "speaker": "{hero}",
     "text": "Tu ki divino es robado y oscuro, Morgana. El mío nació de mi familia.",
     "art": "hero-god"
    },
    {
     "speaker": "Kael",
     "text": "{hero}, su tormenta busca las grietas. Si las rompe, este mundo se parte.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "¡Pues que no las rompa! ¡Kael y yo cubrimos este lado!",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Shallot",
     "text": "Mi Blue, contenido para no darle de comer a su sello, cubre el otro lado, {hero}. Tú concéntrate en Morgana: el golpe decisivo es tuyo.",
     "art": "shallot-blue"
    },
    {
     "speaker": "Giblet",
     "text": "Y mi God rojo sella lo que su oscuridad abra. Somos un muro, familia.",
     "art": "giblet-god"
    },
    {
     "speaker": "Nailaro",
     "text": "He sentido tu Dios desde la Atalaya y he venido volando. La Tierra y Namek también empujan, {hero}. Nailaro está contigo.",
     "art": "nailaro"
    },
    {
     "speaker": "Kaitha",
     "text": "¡Serath, Dorgath, el muro tiene un lado débil: el chico! ¡Por ahí!",
     "art": "kaitha"
    },
    {
     "speaker": "Dorgath",
     "text": "¡Dorgath entra por el chico y rompe la familia por dentro!",
     "art": "dorgath"
    },
    {
     "speaker": "Morgana",
     "text": "Todos contra mí. Qué bonito y qué inútil. Mi venganza no conoce muros.",
     "art": "morgana"
    },
    {
     "speaker": "{hero}",
     "text": "Tu venganza conoce una cosa, Morgana: la derrota. Y hoy la va a conocer otra vez.",
     "art": "hero-god"
    },
    {
     "speaker": "Kael",
     "text": "Las grietas se aquietan cuando peleas calmado, {hero}. Sigue así.",
     "art": "kael"
    }
   ]
  },
  {
   "title": "Escena 2 — El muro de la familia",
   "flashback": false,
   "lines": [
    {
     "speaker": "Morgana",
     "text": "¡Kael! Tu ki cose las grietas que yo abro. ¿Qué eres tú en realidad?",
     "art": "morgana"
    },
    {
     "speaker": "Kael",
     "text": "Soy Kael, Morgana. Y no te debo ninguna explicación.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "¡Aléjate de Kael, Morgana! ¡Tendrás que pasar por mí!",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "{hero}",
     "text": "Y por mí, Morgana. Mi Dios protege a los míos antes que a nadie.",
     "art": "hero-god"
    },
    {
     "speaker": "Shallot",
     "text": "Y por mi Blue. Esta familia no entrega a ninguno de los suyos.",
     "art": "shallot-blue"
    },
    {
     "speaker": "Giblet",
     "text": "Ni por mi God rojo. Kael es de los nuestros, Morgana. Acéptalo.",
     "art": "giblet-god"
    },
    {
     "speaker": "Nailaro",
     "text": "La Tierra protege a Kael como protege a todos sus hijos.",
     "art": "nailaro"
    },
    {
     "speaker": "Morgana",
     "text": "Todos protegiendo al chico de pelo verde azulado... Interesante. Muy interesante.",
     "art": "morgana"
    },
    {
     "speaker": "Kael",
     "text": "No soy un misterio para tu colección, Morgana. Soy un héroe más.",
     "art": "kael"
    },
    {
     "speaker": "{hero}",
     "text": "Y los héroes, Morgana, hoy ganan. ¡Este es el golpe del Dios Super Saiyan!",
     "art": "hero-god"
    }
   ]
  },
  {
   "title": "Escena 3 — Morgana se retira, la guerra sigue",
   "flashback": false,
   "lines": [
    {
     "speaker": "Morgana",
     "text": "Mi proyección se retira, saiyan, y mi élite conmigo. Tu Dios me ha ganado hoy, pero mi venganza es paciente.",
     "art": "morgana"
    },
    {
     "speaker": "{hero}",
     "text": "Vete, Morgana. Y cuando vuelvas, mi Dios estará esperándote. Sin prisa y sin odio.",
     "art": "hero-god"
    },
    {
     "speaker": "Saito",
     "text": "¡Lo hemos hecho! ¡Morgana se retira y {hero} es un Dios Super Saiyan!",
     "art": "joven-saito"
    },
    {
     "speaker": "Goku",
     "text": "Ja, ja. Buen trabajo, familia. {hero} ha despertado el Dios en su momento.",
     "art": "goku-blue"
    },
    {
     "speaker": "Vegeta",
     "text": "Hoy el Dios basta y sobra, Kakarotto.",
     "art": "vegeta-blue"
    },
    {
     "speaker": "Shallot",
     "text": "Daikon lo ha visto, {hero}. Tu linaje divino ya no es un sueño.",
     "art": "shallot-blue"
    },
    {
     "speaker": "Giblet",
     "text": "Y Kael sigue a salvo con nosotros. Sea lo que sea que Morgana busca en él.",
     "art": "giblet-god"
    },
    {
     "speaker": "Kael",
     "text": "Gracias por protegerme, todos. Cuando sepa qué busca Morgana, lo sabréis.",
     "art": "kael"
    },
    {
     "speaker": "Nailaro",
     "text": "La Tierra respira tranquila esta noche. Mañana, a entrenar otra vez.",
     "art": "nailaro"
    },
    {
     "speaker": "{hero}",
     "text": "Mañana entrenamos, familia. Morgana volverá, y nos encontrará más fuertes.",
     "art": "hero-god"
    }
   ]
  }
 ],
 "191": [
  {
   "title": "Escena 1 — Un dios que respira",
   "flashback": false,
   "lines": [
    {
     "speaker": "{hero}",
     "text": "Otra vez. El ki divino no se grita, se sostiene. Si lo fuerzo, se me escapa entre los dedos.",
     "art": "hero-god"
    },
    {
     "speaker": "Goku",
     "text": "Eso es, {hero}. Cuando peleas con rabia tu aura ruge, pero un dios no necesita rugir para que tiemble el suelo.",
     "art": "goku-blue"
    },
    {
     "speaker": "Vegeta",
     "text": "No le des coba, Kakarotto. Todavía aprieta los puños como un crío que teme perder su juguete.",
     "art": "vegeta-blue"
    },
    {
     "speaker": "{hero}",
     "text": "No temo perderlo, Vegeta. Temo usarlo mal y que paguen otros mi error.",
     "art": "hero-god"
    },
    {
     "speaker": "Shallot",
     "text": "Esa frase te honra, pero en batalla dudar también mata. Tu abuelo Daikon lo aprendió tarde.",
     "art": "shallot-blue"
    },
    {
     "speaker": "Daikon",
     "text": "Y aun así sigo aquí, Shallot. Mi {nieto} de elección ha llegado a un ki que yo ni soñé pisando planetas enteros.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Giblet",
     "text": "Padre, no te quedes mirando. Si {hero} baja la guardia, hasta yo puedo tumbarte de un golpe.",
     "art": "giblet-god"
    },
    {
     "speaker": "{hero}",
     "text": "Inténtalo, tío. Pero avisa antes, que Saito está mirando y luego copia tus trampas.",
     "art": "hero-god"
    },
    {
     "speaker": "Saito",
     "text": "¡Yo no copio trampas! Copio técnicas. Es muy distinto, ¿verdad, {conyuge}?",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "{conyuge}",
     "text": "Verdad a medias, Saito. Y tú, {hero}, respira. Llevas una hora con los hombros en las orejas.",
     "art": "yuna"
    }
   ]
  },
  {
   "title": "Escena 2 — Entrenar sin romper el cielo",
   "flashback": false,
   "lines": [
    {
     "speaker": "Vegeta",
     "text": "Basta de charla. Goku y yo atacaremos a la vez, contenidos a tu God y ni una gota por encima: la grieta aún escucha el ki extranjero. Si tu ki divino es de verdad, aguantarás sin retroceder.",
     "art": "vegeta-blue"
    },
    {
     "speaker": "Goku",
     "text": "Sin pasarnos, Vegeta. La Atalaya no tiene recambios y Nailaro nos cobraría el arreglo en sermones.",
     "art": "goku-blue"
    },
    {
     "speaker": "Nailaro",
     "text": "Os lo cobraría en silencio, que duele más. Pelead arriba, lejos de las baldosas que acabo de reparar.",
     "art": "nailaro"
    },
    {
     "speaker": "{hero}",
     "text": "Venid. No pienso esconderme detrás de nadie, ni siquiera de mi propia familia.",
     "art": "hero-god"
    },
    {
     "speaker": "Shallot",
     "text": "Ahí está {hero}. Giblet, Kael, Saito: entramos con él, que para eso somos equipo. Esto va a levantar viento aunque no quieran.",
     "art": "shallot-blue"
    },
    {
     "speaker": "Giblet",
     "text": "Cubierto. Saito, mira los pies, no las manos. Los saiyans mienten con las manos y confiesan con los pies.",
     "art": "giblet-god"
    },
    {
     "speaker": "Saito",
     "text": "¡Vale, entro con vosotros! ¡Eh, eso ha sido rapidísimo! ¿Cómo ha parado {hero} los dos golpes a la vez?",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Daikon",
     "text": "No los ha parado. Ha dejado que el ki divino ocupara el sitio exacto donde iban a doler.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "{hero}",
     "text": "No me siento más fuerte que antes. Me siento con la mente clara. Como si el ruido se hubiera ido a otra habitación.",
     "art": "hero-god"
    },
    {
     "speaker": "Vegeta",
     "text": "Bien. Un ki divino sereno es más peligroso que un bruto furioso. No lo olvides cuando Morgana sonría.",
     "art": "vegeta-blue"
    }
   ]
  },
  {
   "title": "Escena 3 — La calma antes del oro",
   "flashback": false,
   "lines": [
    {
     "speaker": "Kaio del Norte",
     "text": "{hero}, ¿me oyes? Soy el Kaio del Norte. No es una visita de cortesía, así que escucha sin interrumpir.",
     "art": "kaio-del-norte"
    },
    {
     "speaker": "{hero}",
     "text": "Te oigo, Kaio. Tu voz suena como si viniera de muy lejos y con prisa.",
     "art": "hero-god"
    },
    {
     "speaker": "Kaio del Norte",
     "text": "Glacier se mueve. No hacia vosotros, todavía. Busca algo enterrado que Morgana le ha señalado con el dedo.",
     "art": "kaio-del-norte"
    },
    {
     "speaker": "Kael",
     "text": "Glacier no busca tesoros. Busca una ventaja. Si Morgana se la ofrece, es porque quiere usarlo de llave o de escudo.",
     "art": "kael"
    },
    {
     "speaker": "Kai",
     "text": "¿Y nosotros qué hacemos, esperamos a que vuelva más fuerte y le aplaudimos?",
     "art": "kaito"
    },
    {
     "speaker": "Lapis",
     "text": "Kai tiene un punto, aunque lo diga con esa cara de querer cobrar entrada.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "Si Glacier viene, que venga. Le debo una conversación desde que arrasó mi aldea de entrenamiento.",
     "art": "rudo"
    },
    {
     "speaker": "{hero}",
     "text": "Nadie va solo contra Glacier. Ni tú, Rudo. Ni tú, Kael, aunque pongas esa cara de estatua.",
     "art": "hero-god"
    },
    {
     "speaker": "Kael",
     "text": "No pensaba ir solo. Pensaba llegar antes. Es distinto, y a veces basta.",
     "art": "kael"
    },
    {
     "speaker": "{conyuge}",
     "text": "Pues esta vez llegamos juntos. Familia y amigos, como siempre que el cielo se pone feo.",
     "art": "yuna"
    }
   ]
  }
 ],
 "192": [
  {
   "title": "Escena 1 — El templo del pulso quieto",
   "flashback": false,
   "lines": [
    {
     "speaker": "Nailaro",
     "text": "Este templo guardaba campanas que solo sonaban cuando un dios cruzaba la puerta. Hoy han sonado tres veces.",
     "art": "nailaro"
    },
    {
     "speaker": "{hero}",
     "text": "¿Tres? Goku, Vegeta y yo. ¿O cuentan también a Shallot y a Giblet y se han quedado cortas?",
     "art": "hero-god"
    },
    {
     "speaker": "Shallot",
     "text": "No bromees con eso. El ki divino de mi linaje aún me parece un sueño prestado.",
     "art": "shallot-blue"
    },
    {
     "speaker": "Giblet",
     "text": "Pues pellízcate, hermano. A mí me duele todo el cuerpo, así que sueño no es.",
     "art": "giblet-god"
    },
    {
     "speaker": "Daikon",
     "text": "En mi época un saiyan con ki divino habría sido leyenda o herejía. Hoy es mi familia desayunando junta.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Vegeta",
     "text": "La nostalgia no afila el puño, Daikon. {hero}, hoy aprenderás a pelear sin gastar ni una gota de más.",
     "art": "vegeta-blue"
    },
    {
     "speaker": "Goku",
     "text": "Y a comer después. Un dios con hambre piensa en arroz, no en estrategia.",
     "art": "goku-blue"
    },
    {
     "speaker": "Saito",
     "text": "¡Yo traigo arroz! Bueno, lo trae {conyuge}. Yo traigo el apetito, que también cuenta.",
     "art": "joven-saito"
    },
    {
     "speaker": "{conyuge}",
     "text": "Cuenta el doble, Saito. {hero}, antes de entrenar, prométeme una cosa: nada de cargar el mundo a solas.",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "Prometido. Si el mundo pesa, lo repartimos. Aunque Vegeta proteste por su parte.",
     "art": "hero-god"
    }
   ]
  },
  {
   "title": "Escena 2 — Kaitha y Dorgath en la puerta",
   "flashback": false,
   "lines": [
    {
     "speaker": "Kaitha",
     "text": "Qué escena tan tierna. Morgana manda saludos y dos élites para estropearos la merienda.",
     "art": "kaitha"
    },
    {
     "speaker": "Dorgath",
     "text": "Yo solo he venido a medir a {art} {saiyan} de ki divino. Si me decepciona, rompo el templo y me voy.",
     "art": "dorgath"
    },
    {
     "speaker": "Serath",
     "text": "Yo miro desde el umbral, sin entrar. No rompáis nada sin orden: Morgana quiere datos, no escombros bonitos.",
     "art": "serath"
    },
    {
     "speaker": "{hero}",
     "text": "Serath, Kaitha, Dorgath. Tres nombres conocidos y la misma costumbre de entrar sin llamar.",
     "art": "hero-god"
    },
    {
     "speaker": "Kael",
     "text": "No vienen a ganar. Vienen a mirar cómo peleas con ki divino y a contarle a Morgana cada gesto. Yo saco a la familia del templo.",
     "art": "kael"
    },
    {
     "speaker": "Vegeta",
     "text": "Pues que miren esto: un príncipe no repite trucos para espías.",
     "art": "vegeta-blue"
    },
    {
     "speaker": "Goku",
     "text": "Vegeta, espera. Entramos con {hero}, contenidos a su techo y sellando la puerta: él marca el ritmo contra Kaitha y Dorgath y nosotros cerramos cada trampa. Si soltamos el Blue entero, Morgana aprende más de la grieta que de {hero}.",
     "art": "goku-blue"
    },
    {
     "speaker": "{hero}",
     "text": "De acuerdo. Kaitha, Dorgath, venid de uno en uno o juntos. Hoy no gasto de más.",
     "art": "hero-god"
    },
    {
     "speaker": "Kaitha",
     "text": "¿Sin gastar? Qué arrogancia tan divina. Voy a arañarte esa calma hasta que sangres orgullo.",
     "art": "kaitha"
    },
    {
     "speaker": "Dorgath",
     "text": "Y yo voy a comprobar si tu hueso suena como el de un dios o como el de un crío con suerte.",
     "art": "dorgath"
    }
   ]
  },
  {
   "title": "Escena 3 — Lo que Morgana ha aprendido",
   "flashback": false,
   "lines": [
    {
     "speaker": "Kaitha",
     "text": "No... no ha usado ni la mitad de su fuerza. Nos ha leído como un libro abierto.",
     "art": "kaitha"
    },
    {
     "speaker": "Dorgath",
     "text": "Retirada, Kaitha. Si seguimos, {art} {saiyan} de ki divino nos deja en ridículo delante de Serath.",
     "art": "dorgath"
    },
    {
     "speaker": "Serath",
     "text": "Ya es tarde para el ridículo. Morgana tendrá su informe: {hero} controla el ki divino, pelea con Goku y Vegeta a su techo y su familia vigila cada paso.",
     "art": "serath"
    },
    {
     "speaker": "{hero}",
     "text": "Dile también esto a Morgana: no me escondo, no huyo y no pienso dejar que use a Glacier como perro de caza.",
     "art": "hero-god"
    },
    {
     "speaker": "Kael",
     "text": "Glacier no es perro de nadie. Ese es el problema. Si acepta ayuda de Morgana, es porque planea morderla después.",
     "art": "kael"
    },
    {
     "speaker": "Shallot",
     "text": "Un exterminador con planes propios. Como si no tuviéramos bastante con la hechicera.",
     "art": "shallot-blue"
    },
    {
     "speaker": "Naraka",
     "text": "He sentido las grietas temblar durante la pelea. No era el templo. Era algo lejos, muy lejos.",
     "art": "naraka-potencial"
    },
    {
     "speaker": "Nailaro",
     "text": "Las grietas responden a presencias que no deberían cruzar. Morgana sigue sellada, pero su sombra aprende caminos.",
     "art": "nailaro"
    },
    {
     "speaker": "Saito",
     "text": "¿Y si Glacier encuentra lo que busca antes que nosotros?",
     "art": "joven-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Entonces lo enfrentamos juntos, Saito. Y esta vez nadie se queda mirando desde lejos.",
     "art": "hero-god"
    }
   ]
  }
 ],
 "193": [
  {
   "title": "Escena 1 — El páramo de los huesos fríos",
   "flashback": false,
   "lines": [
    {
     "speaker": "Glacier",
     "text": "Este páramo fue una ciudad. Yo la dejé así. Morgana, tu mensajero tiene diez segundos para no acabar igual.",
     "art": "glacier-final"
    },
    {
     "speaker": "Serath",
     "text": "No soy mensajero, Glacier. Soy Serath, élite de Morgana, y traigo una oferta que ni tú rechazarás.",
     "art": "serath"
    },
    {
     "speaker": "Glacier",
     "text": "Ofertas. Los débiles las llaman así cuando no pueden dar órdenes.",
     "art": "glacier-final"
    },
    {
     "speaker": "Kaitha",
     "text": "Morgana conoce el sitio donde duerme un poder de tu propia sangre. Oro enterrado, lo llama.",
     "art": "kaitha"
    },
    {
     "speaker": "Zhalia",
     "text": "Glacier, Gorath y yo peleamos contigo. Si Serath y Kaitha se pasan de listos, no salen del páramo.",
     "art": "zhalia"
    },
    {
     "speaker": "Gorath",
     "text": "Entramos contigo, Glacier. La prueba es tuya; Serath y Kaitha, nuestros.",
     "art": "gorath"
    },
    {
     "speaker": "Glacier",
     "text": "Mi sangre no duerme. Mi sangre extermina. Habla claro o calla para siempre.",
     "art": "glacier-final"
    },
    {
     "speaker": "Serath",
     "text": "Hay un laboratorio bajo estas ruinas. Tu linaje guardó allí una forma que nunca llegaste a despertar.",
     "art": "serath"
    },
    {
     "speaker": "Glacier",
     "text": "¿Mi forma final no era el final? Interesante. Sigue, y no adornes. Odio los adornos.",
     "art": "glacier-final"
    },
    {
     "speaker": "Kaitha",
     "text": "Morgana te lo muestra. A cambio, cuando ella te pida un favor, lo pagas. Sin preguntas.",
     "art": "kaitha"
    },
    {
     "speaker": "Glacier",
     "text": "Pago deudas con cadáveres, no con obediencia. Pero escucharé. Solo porque el oro me intriga.",
     "art": "glacier-final"
    }
   ]
  },
  {
   "title": "Escena 2 — La prueba de Serath",
   "flashback": false,
   "lines": [
    {
     "speaker": "Serath",
     "text": "Antes de bajar, Morgana quiere saber si sigues siendo el exterminador o una leyenda cansada.",
     "art": "serath"
    },
    {
     "speaker": "Glacier",
     "text": "¿Una prueba? Para mí. Qué atrevimiento tan breve va a ser vuestra vida.",
     "art": "glacier-final"
    },
    {
     "speaker": "Kaitha",
     "text": "No queremos matarte, Glacier. Queremos verte pelear sin contenerte, como antes.",
     "art": "kaitha"
    },
    {
     "speaker": "Glacier",
     "text": "Antes no me contenía porque nadie merecía que me contuviera. Vosotros tampoco.",
     "art": "glacier-final"
    },
    {
     "speaker": "Serath",
     "text": "Entonces ven. Si caemos, Morgana buscará otro. Si caes tú, el oro dormirá para siempre.",
     "art": "serath"
    },
    {
     "speaker": "Glacier",
     "text": "No caeré. Y cuando acabe, me diréis dónde está ese laboratorio con la voz que os quede.",
     "art": "glacier-final"
    },
    {
     "speaker": "Kaitha",
     "text": "Su velocidad... Serath, esto no es la forma que nos describieron.",
     "art": "kaitha"
    },
    {
     "speaker": "Serath",
     "text": "Es su forma final, Kaitha. Aguanta y observa. Morgana necesita saber su techo.",
     "art": "serath"
    },
    {
     "speaker": "Glacier",
     "text": "¿Mi techo? Ni yo lo conozco. Por eso vuestra oferta huele a trampa y a oportunidad a la vez.",
     "art": "glacier-final"
    }
   ]
  },
  {
   "title": "Escena 3 — Hacia abajo",
   "flashback": false,
   "lines": [
    {
     "speaker": "Serath",
     "text": "Basta. Has pasado la prueba y casi nos matas en el intento. El laboratorio está bajo la torre partida.",
     "art": "serath"
    },
    {
     "speaker": "Glacier",
     "text": "Casi no es mi estilo. Os dejo vivos porque necesito testigos de que no pedí ayuda, la acepté.",
     "art": "glacier-final"
    },
    {
     "speaker": "Kaitha",
     "text": "Morgana dijo que dirías algo así. También dijo que el oro cambiará tu forma de mirar a Kael.",
     "art": "kaitha"
    },
    {
     "speaker": "Glacier",
     "text": "Kael. Ese nombre me sigue como una deuda. ¿Qué tiene que ver con mi sangre?",
     "art": "glacier-final"
    },
    {
     "speaker": "Serath",
     "text": "Todo, según Morgana. Kael podría haberte matado una vez y no lo hizo. El oro es para que no vuelva a pasar.",
     "art": "serath"
    },
    {
     "speaker": "Glacier",
     "text": "Kael no me mató. Me interrumpió. Hay una diferencia que pienso corregir con mis manos.",
     "art": "glacier-final"
    },
    {
     "speaker": "Kaitha",
     "text": "Baja, entonces. Abajo no hay luz, solo máquinas viejas y un corazón de tu linaje latiendo en frío.",
     "art": "kaitha"
    },
    {
     "speaker": "Glacier",
     "text": "Si es una trampa, Serath, tu cabeza será el primer escalón de vuelta.",
     "art": "glacier-final"
    },
    {
     "speaker": "Serath",
     "text": "Entendido. Y si es verdad, Glacier, ni Kael ni {art} {saiyan} de ki divino podrán mirarte desde arriba.",
     "art": "serath"
    }
   ]
  }
 ],
 "194": [
  {
   "title": "Escena 1 — El laboratorio de su linaje",
   "flashback": false,
   "lines": [
    {
     "speaker": "Glacier",
     "text": "Estas cápsulas... Mi linaje guardaba cuerpos como quien guarda armas. Qué familia tan práctica.",
     "art": "glacier-final"
    },
    {
     "speaker": "Glacier",
     "text": "Zhalia, Gorath, Velkor: conmigo dentro. Si Serath y Dorgath se mueven, son vuestros. Kaitha, tú a la consola; si peleas hoy, que sea contra las máquinas.",
     "art": "glacier-final"
    },
    {
     "speaker": "Velkor",
     "text": "Entrada sellada, Glacier. Lo que despierte ahí dentro, que despierte mirándote a ti.",
     "art": "velkor"
    },
    {
     "speaker": "Dorgath",
     "text": "Morgana me mandó a esperarte junto al núcleo, Glacier. No toques nada: reconoce tu sangre, pero también puede freírte.",
     "art": "dorgath"
    },
    {
     "speaker": "Glacier",
     "text": "Si me fríe, Dorgath, serás el primero en olerlo. Abre la cámara central.",
     "art": "glacier-final"
    },
    {
     "speaker": "Serath",
     "text": "La cámara lleva cerrada desde antes de que tu planeta tuviera nombre. Nadie ha entrado y salido contándolo.",
     "art": "serath"
    },
    {
     "speaker": "Glacier",
     "text": "Yo no cuento historias. Yo las cierro. Abre.",
     "art": "glacier-final"
    },
    {
     "speaker": "Kaitha",
     "text": "El escáner reacciona a tu ki. No a tu forma final, a algo más hondo. Como si te esperara.",
     "art": "kaitha"
    },
    {
     "speaker": "Glacier",
     "text": "Esperar es de débiles. Pero admito que este sitio me conoce mejor que mi propia memoria.",
     "art": "glacier-final"
    },
    {
     "speaker": "Dorgath",
     "text": "Dentro hay una luz dorada. No es fuego, no es ki normal. Es... ¿oro líquido flotando?",
     "art": "dorgath"
    },
    {
     "speaker": "Glacier",
     "text": "Es mi herencia. Y las herencias, en mi familia, se cobran con sangre.",
     "art": "glacier-final"
    }
   ]
  },
  {
   "title": "Escena 2 — Oro en las venas",
   "flashback": false,
   "lines": [
    {
     "speaker": "Serath",
     "text": "¡Glacier, tu piel está cambiando! La luz se te mete por los brazos como si buscara las venas.",
     "art": "serath"
    },
    {
     "speaker": "Glacier",
     "text": "Duele. Bien. El dolor honesto es el único maestro que nunca me ha mentido.",
     "art": "glacier-final"
    },
    {
     "speaker": "Kaitha",
     "text": "Su ki sube sin parar. Serath, si esto explota, el laboratorio y nosotros somos historia.",
     "art": "kaitha"
    },
    {
     "speaker": "Glacier",
     "text": "No explota. Se ordena. Cada célula de mi cuerpo recuerda una forma que nunca me enseñaron.",
     "art": "glacier-final"
    },
    {
     "speaker": "Dorgath",
     "text": "¡Está dorado! Entero dorado, como una estatua que respira y odia.",
     "art": "dorgath"
    },
    {
     "speaker": "Glacier",
     "text": "Dorado. Así se llama esto. No es un disfraz, es mi sangre por fin despierta del todo.",
     "art": "glacier-final"
    },
    {
     "speaker": "Serath",
     "text": "Morgana tenía razón. Con esa forma, Kael ya no podrá interrumpirte.",
     "art": "serath"
    },
    {
     "speaker": "Glacier",
     "text": "Kael no es mi meta, Serath. Es mi primer examen. Luego vendrá {art} {saiyan} de ki divino y su familia entera.",
     "art": "glacier-final"
    },
    {
     "speaker": "Kaitha",
     "text": "Cuidado con lo que prometes, Glacier. Morgana escucha incluso cuando no está.",
     "art": "kaitha"
    }
   ]
  },
  {
   "title": "Escena 3 — La primera prueba dorada",
   "flashback": false,
   "lines": [
    {
     "speaker": "Dorgath",
     "text": "Si tan fuerte eres ahora, demuéstralo. Yo aguanto golpes que parten montañas.",
     "art": "dorgath"
    },
    {
     "speaker": "Glacier",
     "text": "¿Quieres ser mi primera montaña dorada, Dorgath? Qué generoso por tu parte.",
     "art": "glacier-final"
    },
    {
     "speaker": "Serath",
     "text": "No lo mates, Glacier. Morgana necesita a sus élites enteras para lo que viene.",
     "art": "serath"
    },
    {
     "speaker": "Glacier",
     "text": "Entero no significa intacto. Aprende la diferencia, Serath.",
     "art": "glacier-final"
    },
    {
     "speaker": "Kaitha",
     "text": "¡Un solo golpe y Dorgath ha cruzado tres muros! Esto no es una mejora, es otro monstruo.",
     "art": "kaitha"
    },
    {
     "speaker": "Dorgath",
     "text": "Estoy vivo... creo. Mi armadura no. Glacier, tu oro pesa como un planeta.",
     "art": "dorgath"
    },
    {
     "speaker": "Glacier",
     "text": "Y aún no lo domino. Cuando lo domine, Kael sabrá lo que es mirar a la muerte sin que le perdone la vida.",
     "art": "glacier-final"
    },
    {
     "speaker": "Serath",
     "text": "Morgana te pedirá ese favor pronto. Recuérdalo cuando el oro te haga sentir invencible.",
     "art": "serath"
    },
    {
     "speaker": "Glacier",
     "text": "Que lo pida. Primero Kael. Después, veremos quién le debe qué a quién.",
     "art": "glacier-final"
    }
   ]
  }
 ],
 "195": [
  {
   "title": "Escena 1 — Una ciudad que no duerme",
   "flashback": false,
   "lines": [
    {
     "speaker": "Saito",
     "text": "La ciudad está rara hoy. La gente mira al cielo como si esperara que cayera algo con nombre propio.",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "{hero}",
     "text": "Es el ki de Glacier, Saito. No se ve, pero el cuerpo lo nota antes que los ojos.",
     "art": "hero-god"
    },
    {
     "speaker": "Kael",
     "text": "Ha cambiado. Antes su ki era hielo afilado. Ahora es hielo con oro dentro. Morgana le ha dado algo.",
     "art": "kael"
    },
    {
     "speaker": "Kai",
     "text": "¿Oro dentro? Suena a que Glacier ha subido de nivel y nosotros a mirar el cartel.",
     "art": "kaito-kaioken"
    },
    {
     "speaker": "Lapis",
     "text": "Kai, si Glacier viene a la ciudad, tu trabajo es evacuar, no comentar el partido.",
     "art": "lapis-super"
    },
    {
     "speaker": "Rudo",
     "text": "Evacuar y luego volver. Yo no dejo mi calle sin pelear, Lapis.",
     "art": "rudo-super"
    },
    {
     "speaker": "Aka",
     "text": "Rudo, tu calle tiene tres puestos de fideos y un gato. Pelea por la gente, no por los fideos.",
     "art": "aka-kaioken"
    },
    {
     "speaker": "{conyuge}",
     "text": "Aka tiene razón. Saito, conmigo a la plaza. Si Glacier baja, nadie se queda grabando con el móvil.",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "Vale, pero si Kael pelea, quiero verlo. Aprendo más en un minuto suyo que en una semana de libros.",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Kael",
     "text": "Mirar también es entrenar, Saito, si miras lo correcto. Hoy mira mis pies y mi respiración.",
     "art": "kael"
    }
   ]
  },
  {
   "title": "Escena 2 — Glacier baja a saludar",
   "flashback": false,
   "lines": [
    {
     "speaker": "Glacier",
     "text": "Kael. Qué ciudad tan limpia para un reencuentro. Casi me da pena ensuciarla contigo.",
     "art": "glacier-dorado"
    },
    {
     "speaker": "Kael",
     "text": "Glacier. El oro te sienta como una corona robada. ¿Morgana te la ha puesto o te la has ganado?",
     "art": "kael"
    },
    {
     "speaker": "Glacier",
     "text": "Me la he ganado bajando a un laboratorio de mi linaje. Morgana solo señaló la puerta.",
     "art": "glacier-dorado"
    },
    {
     "speaker": "{hero}",
     "text": "Y ahora vienes a probarla contra Kael en mitad de una ciudad. Muy valiente, Glacier.",
     "art": "hero-god"
    },
    {
     "speaker": "Glacier",
     "text": "{saiyan} de ki divino, no te metas. Esto es entre Kael y yo desde antes de que tuvieras ki de dios.",
     "art": "glacier-dorado"
    },
    {
     "speaker": "Kael",
     "text": "{hero}, déjame medirlo. Si la ciudad corre peligro, entras. Hasta entonces, es mi examen.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "Kael, su ki es enorme. ¿Seguro que quieres medirlo a puñetazos?",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Kael",
     "text": "Medir no es ganar, Saito. Es saber cuánto ha crecido el problema antes de que crezca sobre inocentes.",
     "art": "kael"
    },
    {
     "speaker": "Glacier",
     "text": "Habla menos, Kael. Tu silencio de antes me gustaba más. Era el de un hombre que no dudaba.",
     "art": "glacier-dorado"
    },
    {
     "speaker": "Kael",
     "text": "No dudo. Calculo. Ven y enséñame tu oro.",
     "art": "kael"
    }
   ]
  },
  {
   "title": "Escena 3 — Medirse sin romperse",
   "flashback": false,
   "lines": [
    {
     "speaker": "Glacier",
     "text": "¡Has aguantado mi golpe dorado sin retroceder! Antes te habría partido el brazo.",
     "art": "glacier-dorado"
    },
    {
     "speaker": "Kael",
     "text": "Antes no conocía tu ritmo. Ahora tu oro canta antes de golpear. Escucho la canción y me aparto.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "¡Kael lo ha esquivado todo! Bueno, casi todo. Ese último le ha rozado la mejilla.",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "{hero}",
     "text": "Kael está midiendo de verdad, Saito. Cada esquiva es una nota. Tú y yo entramos por los flancos para que la ciudad no pague: Glacier pega más fuerte, pero Kael lee mejor.",
     "art": "hero-god"
    },
    {
     "speaker": "Glacier",
     "text": "Deja de leerme, Kael, y pelea. Odio que me trates como un libro con patas.",
     "art": "glacier-dorado"
    },
    {
     "speaker": "Kael",
     "text": "Peleo protegiendo esta ciudad. Tú peleas probando tu corona. Por eso hoy no ganas.",
     "art": "kael"
    },
    {
     "speaker": "Kai",
     "text": "La plaza está vacía, {hero}. Lapis y Rudo han sacado a todo el mundo. Aka vigila el puente.",
     "art": "kaito-kaioken"
    },
    {
     "speaker": "Glacier",
     "text": "Otro día, Kael. Sin ciudad, sin testigos y sin tu compañía cubriéndote los flancos. Solo tú y mi oro.",
     "art": "glacier-dorado"
    },
    {
     "speaker": "Kael",
     "text": "Otro día. Y Glacier, escúchame: el oro no te ha hecho libre. Te ha hecho más caro para Morgana.",
     "art": "kael"
    },
    {
     "speaker": "Glacier",
     "text": "Que Morgana ponga precio. Yo pondré el exterminio.",
     "art": "glacier-dorado"
    }
   ]
  }
 ],
 "196": [
  {
   "title": "Escena 1 — Sin testigos",
   "flashback": false,
   "lines": [
    {
     "speaker": "Glacier",
     "text": "Páramo vacío, Kael. Ni ciudad, ni familia, ni {art} {saiyan} de ki divino. Como pediste sin pedirlo.",
     "art": "glacier-dorado"
    },
    {
     "speaker": "Kael",
     "text": "No pedí soledad, Glacier. Pedí que nadie pagara por tu orgullo. Es distinto.",
     "art": "kael"
    },
    {
     "speaker": "Glacier",
     "text": "Mi orgullo es lo único que Morgana no puede comprar. Por eso me teme un poco.",
     "art": "glacier-dorado"
    },
    {
     "speaker": "Kael",
     "text": "Morgana no teme. Calcula. Y tú eres una cifra que le sale a cuenta, de momento.",
     "art": "kael"
    },
    {
     "speaker": "Glacier",
     "text": "Basta de Morgana. Hoy solo existimos tú, yo y la deuda de la última vez.",
     "art": "glacier-dorado"
    },
    {
     "speaker": "Kael",
     "text": "La última vez te dejé vivo. No fue piedad, Glacier. Fue una decisión.",
     "art": "kael"
    },
    {
     "speaker": "Glacier",
     "text": "¡No me des decisiones, dame pelea! Tu calma me insulta más que un puño.",
     "art": "glacier-dorado"
    },
    {
     "speaker": "Kael",
     "text": "Entonces ven. Pero si caes, no dirás que no te avisé de tu punto débil.",
     "art": "kael"
    },
    {
     "speaker": "Glacier",
     "text": "¿Mi punto débil? ¡Soy oro vivo! No tengo puntos débiles, tengo objetivos.",
     "art": "glacier-dorado"
    }
   ]
  },
  {
   "title": "Escena 2 — El oro canta",
   "flashback": false,
   "lines": [
    {
     "speaker": "Kael",
     "text": "Tu oro canta antes de golpear, Glacier. Sube por tu hombro, brilla en tu codo y avisa a mi ojo.",
     "art": "kael"
    },
    {
     "speaker": "Glacier",
     "text": "¡Pues golpearé sin cantar! ¡A ver si tu ojo lee el silencio!",
     "art": "glacier-dorado"
    },
    {
     "speaker": "Kael",
     "text": "Mejor. Ese golpe sí era de exterminador. Me has roto la guardia y casi la costilla.",
     "art": "kael"
    },
    {
     "speaker": "Glacier",
     "text": "¿Casi? Kael, estás sangrando. Tu calma tiene grietas, como todo lo que proteges.",
     "art": "glacier-dorado"
    },
    {
     "speaker": "Kael",
     "text": "Sangrar no es caer. Y proteger no es debilidad, aunque tu linaje nunca lo entendiera.",
     "art": "kael"
    },
    {
     "speaker": "Glacier",
     "text": "Mi linaje entendía una cosa: el que queda en pie escribe la historia.",
     "art": "glacier-dorado"
    },
    {
     "speaker": "Kael",
     "text": "Y el que queda en pie solo, la escribe para nadie. Por eso tu historia siempre acaba en ruinas.",
     "art": "kael"
    },
    {
     "speaker": "Glacier",
     "text": "¡Cállate y pelea! ¡No he venido a un sermón con puños!",
     "art": "glacier-dorado"
    },
    {
     "speaker": "Kael",
     "text": "Has venido a demostrar que el oro te hizo libre. Todavía no lo has demostrado.",
     "art": "kael"
    }
   ]
  },
  {
   "title": "Escena 3 — Primera sangre, ninguna victoria",
   "flashback": false,
   "lines": [
    {
     "speaker": "Glacier",
     "text": "Estás aguantando más de lo que aguantó Dorgath. Mi oro pesa y tú sigues de pie.",
     "art": "glacier-dorado"
    },
    {
     "speaker": "Kael",
     "text": "Dorgath aguanta golpes. Yo aguanto intenciones. La tuya se ve venir desde lejos.",
     "art": "kael"
    },
    {
     "speaker": "Glacier",
     "text": "¿Mi intención? Matarte despacio para que entiendas que dejarme vivo fue un error.",
     "art": "glacier-dorado"
    },
    {
     "speaker": "Kael",
     "text": "Dejarte vivo fue dejarte elegir. Aún puedes elegir no ser el arma de Morgana.",
     "art": "kael"
    },
    {
     "speaker": "Glacier",
     "text": "¡Yo no soy arma de nadie! ¡Soy Glacier, el exterminio con nombre propio!",
     "art": "glacier-dorado"
    },
    {
     "speaker": "Kael",
     "text": "Entonces demuéstralo parando cuando tú quieras, no cuando Morgana silbe.",
     "art": "kael"
    },
    {
     "speaker": "Serath",
     "text": "He seguido tu ki dorado hasta el páramo, Glacier. Morgana ordena retirarse: hay movimientos en las grietas y te necesita entero.",
     "art": "serath"
    },
    {
     "speaker": "Glacier",
     "text": "¿Ves, Kael? Ni siquiera me dejan acabar mi propia pelea. Esto no queda así.",
     "art": "glacier-dorado"
    },
    {
     "speaker": "Kael",
     "text": "No queda así. Pero escucha tu propia frase, Glacier: no te dejan. Piensa en eso esta noche.",
     "art": "kael"
    }
   ]
  }
 ],
 "197": [
  {
   "title": "Escena 1 — El vacío entre grietas",
   "flashback": false,
   "lines": [
    {
     "speaker": "{hero}",
     "text": "Este vacío no es un sitio, Kael. Es un hueco donde las grietas se miran unas a otras.",
     "art": "hero-god"
    },
    {
     "speaker": "Kael",
     "text": "Aquí el ki se comporta raro. El tuyo divino se ordena solo. El mío... también, y no sé por qué.",
     "art": "kael"
    },
    {
     "speaker": "Naraka",
     "text": "Naraka siente que cerca de Kael las grietas dejan de temblar. Como niños que se calman con una mano en la frente.",
     "art": "naraka-potencial"
    },
    {
     "speaker": "Nailaro",
     "text": "Lo he notado en el templo también. Kael, tu presencia calma lo que otros rompen.",
     "art": "nailaro"
    },
    {
     "speaker": "Kael",
     "text": "No me pongáis un título que no he pedido. Yo solo peleo y protejo. Lo demás es ruido.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "Pues el ruido te sigue, Kael. Glacier viene hacia aquí, y viene dorado y enfadado.",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "{hero}",
     "text": "Saito, detrás de mí. Kael, esta vez no peleas solo si el vacío empieza a romperse.",
     "art": "hero-god"
    },
    {
     "speaker": "Kael",
     "text": "De acuerdo. Pero Glacier es mío hasta que ponga en peligro algo más que mi orgullo.",
     "art": "kael"
    },
    {
     "speaker": "Nailaro",
     "text": "Naraka y yo no entramos en el duelo, Kael: sostenemos el vacío para que la grieta no se trague a nadie mientras peleáis.",
     "art": "nailaro"
    },
    {
     "speaker": "Glacier",
     "text": "He seguido tu ki hasta este vacío, Kael. Qué bonito ring: aquí nadie os oirá caer.",
     "art": "glacier-dorado"
    }
   ]
  },
  {
   "title": "Escena 2 — Dorado desatado",
   "flashback": false,
   "lines": [
    {
     "speaker": "Glacier",
     "text": "¡Hoy no canto antes de golpear, Kael! ¡Hoy mi oro es tormenta, no canción!",
     "art": "glacier-dorado"
    },
    {
     "speaker": "Kael",
     "text": "Tormenta también se lee. El viento avisa, la presión avisa. Tú avisas con los ojos.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "¡Kael está recibiendo golpes de verdad! {hero}, ¿no deberíamos entrar ya?",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "{hero}",
     "text": "Mira sus pies, Saito. Kael retrocede en círculo, no en línea: está llevando a Glacier lejos de la grieta grande. Entramos por los lados sin robarle el duelo: tú cubres la grieta, yo a Kael.",
     "art": "hero-god"
    },
    {
     "speaker": "Naraka",
     "text": "La grieta grande se cierra cuando Kael pasa cerca. No es casualidad, {hero}. No puede serlo.",
     "art": "naraka-potencial"
    },
    {
     "speaker": "Glacier",
     "text": "¡Deja de proteger grietas y protégeme de tu desprecio, Kael! ¡Pelea como si me odiaras!",
     "art": "glacier-dorado"
    },
    {
     "speaker": "Kael",
     "text": "No te odio, Glacier. Odio lo que haces. Si te odiara a ti, ya estarías muerto.",
     "art": "kael"
    },
    {
     "speaker": "Glacier",
     "text": "¡Esa frase otra vez! ¡Tu piedad es mi cadena más pesada!",
     "art": "glacier-dorado"
    },
    {
     "speaker": "Kael",
     "text": "No es piedad. Es respeto por lo que podrías ser si dejaras de exterminar por costumbre.",
     "art": "kael"
    }
   ]
  },
  {
   "title": "Escena 3 — La grieta se cierra sola",
   "flashback": false,
   "lines": [
    {
     "speaker": "Nailaro",
     "text": "Mirad la grieta. Se ha cerrado sin que nadie la tocara. Solo Kael estaba cerca, sangrando y de pie.",
     "art": "nailaro"
    },
    {
     "speaker": "{hero}",
     "text": "Kael, eso no es normal ni para nosotros. Tu ki ha calmado el vacío mientras peleabas.",
     "art": "hero-god"
    },
    {
     "speaker": "Kael",
     "text": "No he hecho nada. Solo he aguantado. Si mi ki calma grietas, nadie me lo explicó de niño.",
     "art": "kael"
    },
    {
     "speaker": "Glacier",
     "text": "¿Calmas las grietas, Kael? Morgana no me habló de eso. Morgana me oculta cosas.",
     "art": "glacier-dorado"
    },
    {
     "speaker": "Saito",
     "text": "Glacier, estás dudando. Se te nota hasta en el oro, que ha dejado de brillar tan fuerte.",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Glacier",
     "text": "No dudo, crío. Calculo. Como tu maestro. Y mi cálculo dice que hoy no es el día.",
     "art": "glacier-dorado"
    },
    {
     "speaker": "Kael",
     "text": "Vete, Glacier. Y pregunta a Morgana por qué tu oro vino con correa.",
     "art": "kael"
    },
    {
     "speaker": "Glacier",
     "text": "Preguntaré. Y cuando vuelva, Kael, será para acabar nuestra deuda, no para calmar nada.",
     "art": "glacier-dorado"
    },
    {
     "speaker": "{hero}",
     "text": "Kael, tenemos que hablar de tu ki. Sin prisa, pero sin escondernos nada.",
     "art": "hero-god"
    }
   ]
  }
 ],
 "198": [
  {
   "title": "Escena 1 — La deuda se cobra en el páramo",
   "flashback": false,
   "lines": [
    {
     "speaker": "Glacier",
     "text": "Última vez, Kael. Sin grietas, sin ciudad, sin interrupciones. Hoy uno de los dos deja de deber.",
     "art": "glacier-dorado"
    },
    {
     "speaker": "Kael",
     "text": "De acuerdo. Pero escúchame antes: si gano, no te mato. Y si pierdo, protege a quien puedas. No a Morgana.",
     "art": "kael"
    },
    {
     "speaker": "Glacier",
     "text": "¿Proteger yo? Tu humor es peor que tus puños, Kael.",
     "art": "glacier-dorado"
    },
    {
     "speaker": "{hero}",
     "text": "Estaré lejos, Kael, como pediste. Pero si Glacier cruza la línea, entro. Eso no se negocia.",
     "art": "hero-god"
    },
    {
     "speaker": "Saito",
     "text": "Kael, vuelve entero. Me debes una clase de pies y respiración, ¿recuerdas?",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Kael",
     "text": "Volveré, Saito. Y la clase será larga, así que trae paciencia.",
     "art": "kael"
    },
    {
     "speaker": "Glacier",
     "text": "Qué familia tan pegajosa tienes ahora, Kael. Antes eras silencio y puños.",
     "art": "glacier-dorado"
    },
    {
     "speaker": "Kael",
     "text": "Antes era un niño entrenado para aguantar. Ahora elijo por quién aguanto. Esa es la diferencia.",
     "art": "kael"
    },
    {
     "speaker": "Glacier",
     "text": "¡Pues aguanta esto, hombre que elige!",
     "art": "glacier-dorado"
    }
   ]
  },
  {
   "title": "Escena 2 — Kael deja de medir",
   "flashback": false,
   "lines": [
    {
     "speaker": "Glacier",
     "text": "¡Tu velocidad ha cambiado! ¡Ya no mides, Kael, ahora cazas!",
     "art": "glacier-dorado"
    },
    {
     "speaker": "Kael",
     "text": "Medí tu oro tres veces, Glacier. Ya sé dónde canta, dónde calla y dónde miente.",
     "art": "kael"
    },
    {
     "speaker": "Glacier",
     "text": "¡Mi oro no miente! ¡Mi oro extermina!",
     "art": "glacier-dorado"
    },
    {
     "speaker": "Kael",
     "text": "Tu oro se cansa. Cada golpe grande te deja el costado abierto un instante. Ese instante es mío.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "¡Lo ha tumbado! ¡Kael ha tumbado a Glacier dorado de un solo golpe al costado!",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "{hero}",
     "text": "No ha sido un golpe, Saito. Han sido tres peleas de paciencia en un solo puño.",
     "art": "hero-god"
    },
    {
     "speaker": "Glacier",
     "text": "No... no puedo levantarme. Mi oro se apaga. Kael, acaba. No me dejes así otra vez.",
     "art": "glacier-dorado"
    },
    {
     "speaker": "Kael",
     "text": "No voy a acabar contigo, Glacier. Escúchame bien porque no lo repetiré gritando.",
     "art": "kael"
    },
    {
     "speaker": "Glacier",
     "text": "Tu piedad otra vez. Es lo que más odio de ti.",
     "art": "glacier-dorado"
    }
   ]
  },
  {
   "title": "Escena 3 — Vivo, por decisión",
   "flashback": false,
   "lines": [
    {
     "speaker": "Kael",
     "text": "No es piedad, Glacier. Es que protejo, no me vengo. Matarte no devuelve a nadie ni cierra ninguna grieta.",
     "art": "kael"
    },
    {
     "speaker": "Glacier",
     "text": "Te he dado pelea, Kael. Reconócelo al menos. Mi oro te ha hecho sangrar como a nadie.",
     "art": "glacier-dorado"
    },
    {
     "speaker": "Kael",
     "text": "Te lo reconozco. Has dado una pelea enorme. Y aun así, has perdido. Aprende a vivir con las dos cosas.",
     "art": "kael"
    },
    {
     "speaker": "{hero}",
     "text": "Glacier, vete cuando puedas moverte. Y dile a Morgana que su oro no bastó.",
     "art": "hero-god"
    },
    {
     "speaker": "Glacier",
     "text": "Morgana... Morgana me usó de examen para Kael. Lo veo ahora, tirado en mi propio páramo.",
     "art": "glacier-dorado"
    },
    {
     "speaker": "Saito",
     "text": "¿Vas a cambiar, Glacier? ¿Vas a dejar de exterminar?",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Glacier",
     "text": "No, crío. No me pidas milagros. Solo voy a pensar quién me ha estado moviendo como una pieza.",
     "art": "glacier-dorado"
    },
    {
     "speaker": "Kael",
     "text": "Pensar ya es un paso, Glacier. El siguiente lo eliges tú, no Morgana ni yo.",
     "art": "kael"
    },
    {
     "speaker": "Glacier",
     "text": "Volveré, Kael. No sé cuándo ni cómo, pero esta deuda ya no es la misma.",
     "art": "glacier-dorado"
    }
   ]
  }
 ],
 "199": [
  {
   "title": "Escena 1 — La ciudad respira",
   "flashback": false,
   "lines": [
    {
     "speaker": "{conyuge}",
     "text": "La ciudad vuelve a respirar, {hero}. La gente sale, compra pan y finge que el cielo no tembló ayer.",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "Fingir normalidad también es una forma de valentía. Saito, ¿has dormido algo?",
     "art": "hero-god"
    },
    {
     "speaker": "Saito",
     "text": "Poco. Soñé con el oro de Glacier apagándose. Kael, ¿de verdad no quisiste matarlo?",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "De verdad, Saito. Proteger no es vengar. Si lo mato, Morgana gana un mártir y yo pierdo mi camino.",
     "art": "kael"
    },
    {
     "speaker": "Kai",
     "text": "Pues yo habría acabado. Glacier ha arrasado demasiado para merecer siestas en el páramo.",
     "art": "kaito"
    },
    {
     "speaker": "Lapis",
     "text": "Kai, Kael no dice que Glacier merezca nada. Dice que él no quiere convertirse en Glacier.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "Eso lo entiendo. Mi puño es para defender mi calle, no para cobrar deudas viejas.",
     "art": "rudo"
    },
    {
     "speaker": "Aka",
     "text": "Bien dicho, Rudo. Hoy entrenamos defensa, no venganza. Que conste en acta.",
     "art": "aka"
    },
    {
     "speaker": "Kael",
     "text": "Gracias, Aka. Y Kai, tu rabia no es mala. Solo hay que darle un sitio donde no queme inocentes.",
     "art": "kael"
    }
   ]
  },
  {
   "title": "Escena 2 — Serath viene a cobrar",
   "flashback": false,
   "lines": [
    {
     "speaker": "Serath",
     "text": "Kael, Morgana quiere saber cómo venciste al oro. Entrégate y la ciudad no pagará tu silencio.",
     "art": "serath"
    },
    {
     "speaker": "Kaitha",
     "text": "Y si no te entregas, pagará igual. Morgana está de un humor muy poco negociador.",
     "art": "kaitha"
    },
    {
     "speaker": "{hero}",
     "text": "Serath, Kaitha, habéis elegido mal día para amenazar una ciudad que acaba de recuperar el pan.",
     "art": "hero-god"
    },
    {
     "speaker": "Kael",
     "text": "No me entrego. Y no porque tema a Morgana, sino porque sé que me quiere para algo peor que matarme.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "¿Para qué te quiere, Kael? Nadie nos lo ha explicado todavía.",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Kaitha",
     "text": "El crío pregunta lo que todos callan. Kael es especial, Saito. Más de lo que su maestro le contó.",
     "art": "kaitha"
    },
    {
     "speaker": "Kael",
     "text": "Mi maestro me entrenó para aguantar. Si hay más, lo descubriré sin vuestra ayuda.",
     "art": "kael"
    },
    {
     "speaker": "Serath",
     "text": "Entonces pelearemos aquí, y la ciudad verá cómo Morgana cobra a los que se niegan.",
     "art": "serath"
    },
    {
     "speaker": "{hero}",
     "text": "La ciudad verá otra cosa, Serath: a su gente protegida. Saito, conmigo. Kael, a mi izquierda.",
     "art": "hero-god"
    }
   ]
  },
  {
   "title": "Escena 3 — La grieta sobre la plaza",
   "flashback": false,
   "lines": [
    {
     "speaker": "Naraka",
     "text": "¡Llego a tiempo, {hero}! ¡La grieta sobre la plaza se abre y Naraka siente el vacío tirando de las tejas!",
     "art": "naraka-potencial"
    },
    {
     "speaker": "Serath",
     "text": "¡Kaitha, ahora! ¡Si Kael no se entrega, que la plaza aprenda el precio!",
     "art": "serath"
    },
    {
     "speaker": "Kaitha",
     "text": "¡Voy a por el chico, Serath! ¡A ver si el Dios elige entre su familia y su llave!",
     "art": "kaitha"
    },
    {
     "speaker": "Saito",
     "text": "¡En Super Saiyan 2 no me apartas de Kael, Kaitha! ¡Este golpe es por amenazar mi ciudad!",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "{hero}",
     "text": "Serath, tu puño contra mi God y ni un paso más. Kai, plaza despejada; nosotros cerramos esto aquí.",
     "art": "hero-god"
    },
    {
     "speaker": "Kai",
     "text": "¡Kaioken y plaza vacía, {hero}! ¡Lapis, Rudo y Aka sacan a la gente; vosotros echad a las élites!",
     "art": "kaito-kaioken"
    },
    {
     "speaker": "Kael",
     "text": "Kaitha, retrocede. No voy a entregarme y no voy a dejar que cobres mi silencio con inocentes.",
     "art": "kael"
    },
    {
     "speaker": "Nailaro",
     "text": "He venido con Naraka al sentir la grieta, Kael. Acércate a la plaza: tu presencia la calma. Ya no es teoría, es un hecho que he visto tres veces.",
     "art": "nailaro"
    },
    {
     "speaker": "Kael",
     "text": "Voy. {hero}, cubre a Saito. Si la grieta me traga, no vengas detrás sin pensar.",
     "art": "kael"
    },
    {
     "speaker": "{hero}",
     "text": "No te traga nada hoy, Kael. Peleo a tu lado y la grieta se cierra con nosotros mirando.",
     "art": "hero-god"
    },
    {
     "speaker": "Serath",
     "text": "¡La grieta se cierra solo con Kael cerca! Morgana tenía razón, es la llave.",
     "art": "serath"
    },
    {
     "speaker": "Kaitha",
     "text": "¡Cállate, Serath! Eso no se dice delante de ellos.",
     "art": "kaitha"
    },
    {
     "speaker": "Saito",
     "text": "¿Llave? ¿Kael es una llave? ¿Llave de qué, de un barco gigante entre universos?",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Kael",
     "text": "Llave... Mi maestro nunca usó esa palabra. Pero mi ki siempre calmó lo que otros rompían.",
     "art": "kael"
    },
    {
     "speaker": "{hero}",
     "text": "Serath, te has ido de la lengua. Ahora Morgana tendrá que explicar qué quiere de Kael.",
     "art": "hero-god"
    },
    {
     "speaker": "Serath",
     "text": "Kaitha, retirada. Hemos cobrado un dato y pagado con dos élites magulladas; Morgana querrá oírlo de mi boca.",
     "art": "serath"
    },
    {
     "speaker": "Kaitha",
     "text": "Retirada, sí. Pero la próxima vez, {hero}, no habrá plaza que proteger: habrá una puerta que abrir.",
     "art": "kaitha"
    }

   ]
  }
 ],
 "200": [
  {
   "title": "Escena 1 — La capital en alerta",
   "flashback": false,
   "lines": [
    {
     "speaker": "Zuke",
     "text": "La capital ha cerrado las puertas del cielo, {hero}. Ni una nave entra sin que Korn la huela antes.",
     "art": "zuke-ssj"
    },
    {
     "speaker": "Korn",
     "text": "Yo no huelo naves, Zuke. Leo trayectorias. Y la de Dorgath viene directa al palacio.",
     "art": "korn-ssj"
    },
    {
     "speaker": "Nasu",
     "text": "Dorgath y Serath juntos. Morgana ya no manda recados, manda martillos.",
     "art": "nasu-ssj"
    },
    {
     "speaker": "{hero}",
     "text": "Naraka, Nailaro, conmigo al palacio. Kael se queda con Saito en la ciudad, lejos de Morgana.",
     "art": "hero-god"
    },
    {
     "speaker": "Naraka",
     "text": "Naraka protege la capital. Mi potencial desatado canta cuando las grietas se enfadan.",
     "art": "naraka-potencial"
    },
    {
     "speaker": "Nailaro",
     "text": "Y yo coso lo que pueda con calma. Kael cose sin querer, yo coso queriendo. Cada uno su oficio.",
     "art": "nailaro"
    },
    {
     "speaker": "Shallot",
     "text": "{hero}, Giblet y yo cubrimos el puerto aéreo con el ki contenido a tu techo, para no alimentar el sello. Ninguna élite pasará sin saludar a mi linaje.",
     "art": "shallot-blue"
    },
    {
     "speaker": "Giblet",
     "text": "Saludar con los puños, hermano. Que Daikon nos mira desde la torre y quiero que presuma.",
     "art": "giblet-god"
    },
    {
     "speaker": "Daikon",
     "text": "Presumo ya, hijos míos. Saiyans con ki divino defendiendo una capital. Mi época no lo habría creído.",
     "art": "daikon-purificado"
    }
   ]
  },
  {
   "title": "Escena 2 — Martillos contra la capital",
   "flashback": false,
   "lines": [
    {
     "speaker": "Dorgath",
     "text": "¡Capital, abrid las puertas! Morgana quiere a Kael y vosotros solo sois el envoltorio.",
     "art": "dorgath"
    },
    {
     "speaker": "{hero}",
     "text": "Dorgath, tu armadura aún recuerda el oro de Glacier. ¿Quieres que mi ki divino te haga otro recuerdo?",
     "art": "hero-god"
    },
    {
     "speaker": "Serath",
     "text": "No venimos por la capital, {saiyan} de ki divino. Venimos a que Kael salga de su escondite.",
     "art": "serath"
    },
    {
     "speaker": "Naraka",
     "text": "Kael no se esconde. Kael protege. Naraka lo ha visto calmar grietas con solo estar.",
     "art": "naraka-potencial"
    },
    {
     "speaker": "Nailaro",
     "text": "Y vosotros habéis dicho demasiado, Serath. Llave, dijiste en la plaza. Explícalo o vete.",
     "art": "nailaro"
    },
    {
     "speaker": "Serath",
     "text": "Explicar es trabajo de Morgana. El mío es llevarme a Kael o dejar la capital en ruinas.",
     "art": "serath"
    },
    {
     "speaker": "Dorgath",
     "text": "¡Ruinas, entonces! ¡Mi puño no sabe negociar, solo firmar!",
     "art": "dorgath"
    },
    {
     "speaker": "{hero}",
     "text": "Tu puño firma mal, Dorgath. Naraka, Nailaro, formación. Que la capital vea que no está sola.",
     "art": "hero-god"
    },
    {
     "speaker": "Naraka",
     "text": "¡Naraka desata su potencial! ¡Que las grietas miren y aprendan a estarse quietas!",
     "art": "naraka-potencial"
    }
   ]
  },
  {
   "title": "Escena 3 — Glacier no viene",
   "flashback": false,
   "lines": [
    {
     "speaker": "Kaitha",
     "text": "Serath, por comunicador: Glacier no responde. Morgana lo llamó dos veces y el páramo contestó con silencio.",
     "art": "kaitha"
    },
    {
     "speaker": "Nailaro",
     "text": "Dorgath, tu puño se queda en mi palma y tu armadura en el suelo de la capital. Aquí no firmas ruinas.",
     "art": "nailaro"
    },
    {
     "speaker": "{hero}",
     "text": "Serath, mi God empuja tu línea fuera del palacio. La capital aguanta porque peleamos juntos, no porque Kael se esconda.",
     "art": "hero-god"
    },
    {
     "speaker": "Serath",
     "text": "Glacier perdió contra Kael y ahora duda. Un exterminador que duda es un arma sin seguro.",
     "art": "serath"
    },
    {
     "speaker": "{hero}",
     "text": "Glacier no es vuestra arma, Serath. Nunca lo fue. Solo tardó en darse cuenta.",
     "art": "hero-god"
    },
    {
     "speaker": "Dorgath",
     "text": "Retirada, Serath. La capital aguanta y mi armadura ya tiene suficientes recuerdos.",
     "art": "dorgath"
    },
    {
     "speaker": "Nailaro",
     "text": "Se van. Pero Morgana ha aprendido algo peor que un dato: ha aprendido que Kael importa.",
     "art": "nailaro"
    },
    {
     "speaker": "Naraka",
     "text": "Naraka siente las grietas inquietas, como si algo grande empujara desde el otro lado.",
     "art": "naraka-potencial"
    },
    {
     "speaker": "Shallot",
     "text": "{hero}, el puerto está limpio. Giblet ha hecho amigos nuevos a puñetazos, como siempre.",
     "art": "shallot-blue"
    },
    {
     "speaker": "Giblet",
     "text": "Amigos que ya no vuelven, hermano. Es mi tipo de amistad favorita con las élites.",
     "art": "giblet-god"
    },
    {
     "speaker": "{hero}",
     "text": "Volvamos con Kael. Es hora de que alguien nos cuente qué es una llave y por qué Morgana lo quiere.",
     "art": "hero-god"
    }
   ]
  }
 ],
 "201": [
  {
   "title": "Escena 1 — Torneo de noche, sin público",
   "flashback": false,
   "lines": [
    {
     "speaker": "Saito",
     "text": "Un torneo de noche y sin público es lo más triste que he visto. Ni palomitas, ni gritos, ni nada.",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "{hero}",
     "text": "El público está a salvo en casa, Saito. Morgana nos citó aquí amenazando con abrir una grieta sobre la ciudad si no veníamos; eligió este sitio para que peleáramos sin testigos.",
     "art": "hero-god"
    },
    {
     "speaker": "Kael",
     "text": "O para que nadie vea cómo intenta llevarme. Serath, Kaitha y Dorgath vienen los tres.",
     "art": "kael"
    },
    {
     "speaker": "Kai",
     "text": "Tres élites contra nosotros. Por fin una noche con algo de emoción, aunque sea sin palomitas.",
     "art": "kaito-kaioken"
    },
    {
     "speaker": "Lapis",
     "text": "Kai, tu emoción me preocupa. Rudo, Aka, vigilad las gradas. Nadie entra por sorpresa.",
     "art": "lapis-super"
    },
    {
     "speaker": "Rudo",
     "text": "Gradas limpias, Lapis. Si alguien entra, lo saludo con el puño y luego pregunto.",
     "art": "rudo-super"
    },
    {
     "speaker": "Aka",
     "text": "Ese orden me gusta, Rudo. Primero proteger, luego preguntar. Kael nos ha pegado su manía.",
     "art": "aka-kaioken"
    },
    {
     "speaker": "Kael",
     "text": "Buena manía, Aka. {hero}, hoy Morgana mirará desde lejos. Pelea como si no mirara.",
     "art": "kael"
    },
    {
     "speaker": "{hero}",
     "text": "Pelearé como siempre, Kael. Protegiendo a los míos y sin gastar de más.",
     "art": "hero-god"
    }
   ]
  },
  {
   "title": "Escena 2 — Tres élites, una llave",
   "flashback": false,
   "lines": [
    {
     "speaker": "Serath",
     "text": "Kael, última oferta de Morgana: ven por tu pie y nadie de tu familia elegida saldrá herido.",
     "art": "serath"
    },
    {
     "speaker": "Kael",
     "text": "Mi familia elegida no se negocia, Serath. Y yo no camino hacia Morgana por mi pie ni arrastrado.",
     "art": "kael"
    },
    {
     "speaker": "Kaitha",
     "text": "Entonces te llevamos a trozos de orgullo, Kael. Morgana solo necesita tu ki, no tu sonrisa.",
     "art": "kaitha"
    },
    {
     "speaker": "Dorgath",
     "text": "¡Yo cargo con Kael! ¡Pesa menos que una montaña y se queja parecido!",
     "art": "dorgath"
    },
    {
     "speaker": "Saito",
     "text": "¡Ni lo sueñes, Dorgath! Kael me debe una clase y nadie se lo lleva antes de pagarla.",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "{hero}",
     "text": "Saito, a mi lado. Kael, no te separes. Hoy las élites caen juntas o no caen.",
     "art": "hero-god"
    },
    {
     "speaker": "Shallot",
     "text": "Yo entro con vosotros, con el Blue contenido a tu techo, {hero}: si lo suelto entero, la grieta le sirve la cena a Morgana.",
     "art": "shallot-blue"
    },
    {
     "speaker": "Naraka",
     "text": "Naraka desata su potencial contra Dorgath. La llave no se toca, la familia no se rompe.",
     "art": "naraka-potencial"
    },
    {
     "speaker": "Nailaro",
     "text": "Y Nailaro cose el ring para que ninguna élite salga con Kael por una grieta. Pelead, que el suelo aguanta.",
     "art": "nailaro"
    },
    {
     "speaker": "Serath",
     "text": "{saiyan} de ki divino, tu ki es hermoso, pero Morgana ya sabe cómo cansarlo.",
     "art": "serath"
    },
    {
     "speaker": "Kael",
     "text": "Que lo intente. Mi ki calma grietas, Serath. Imagina lo que hace con vuestros planes.",
     "art": "kael"
    },
    {
     "speaker": "Kaitha",
     "text": "¡No le dejéis hablar! ¡Cuando Kael habla tranquilo, algo se nos rompe!",
     "art": "kaitha"
    }
   ]
  },
  {
   "title": "Escena 3 — La noche se queda sin élites",
   "flashback": false,
   "lines": [
    {
     "speaker": "Dorgath",
     "text": "No puedo más. El crío pega como su familia entera y Kael no se cansa nunca.",
     "art": "dorgath"
    },
    {
     "speaker": "Kaitha",
     "text": "Serath, retirada. Morgana tendrá que venir ella misma si quiere a su llave.",
     "art": "kaitha"
    },
    {
     "speaker": "Serath",
     "text": "Morgana vendrá, Kaitha. Y cuando venga, ni el ki divino ni la llave bastarán.",
     "art": "serath"
    },
    {
     "speaker": "{hero}",
     "text": "Que venga, Serath. Llevamos todo este tiempo esperándola detrás de mensajeros y élites.",
     "art": "hero-god"
    },
    {
     "speaker": "Kael",
     "text": "No la provoques, {hero}. Morgana sellada ya es peligrosa. Morgana libre sería otra historia.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "Kael, ¿qué es exactamente una llave? Llevo dos días oyendo la palabra y nadie me la explica.",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Kael",
     "text": "Te lo explicaré cuando lo entienda yo, Saito. Mi maestro me debe esa respuesta desde niño.",
     "art": "kael"
    },
    {
     "speaker": "Kai",
     "text": "Pues que tu maestro aparezca pronto, Kael. Porque Morgana no va a esperar a que hagamos los deberes.",
     "art": "kaito-kaioken"
    },
    {
     "speaker": "Lapis",
     "text": "Kai tiene razón otra vez. Odio cuando pasa, pero hay que prepararse para Morgana en persona.",
     "art": "lapis-super"
    }
   ]
  }
 ],
 "202": [
  {
   "title": "Escena 1 — El reino demoníaco tiembla",
   "flashback": false,
   "lines": [
    {
     "speaker": "Nailaro",
     "text": "El reino demoníaco tiembla sin terremoto, {hero}. El sello de Morgana respira como un animal dormido.",
     "art": "nailaro"
    },
    {
     "speaker": "{hero}",
     "text": "Respira y sueña con Kael, Nailaro. Eso es lo que me preocupa.",
     "art": "hero-god"
    },
    {
     "speaker": "Kael",
     "text": "Estoy aquí porque el sello reacciona a mi ki. Si me alejo, no aprendemos nada. Si me acerco, quizá demasiado.",
     "art": "kael"
    },
    {
     "speaker": "Naraka",
     "text": "Naraka siente el sello calmarse cerca de Kael. No abrirse, calmarse. Como si Kael fuera su llave y su cerradura.",
     "art": "naraka-potencial"
    },
    {
     "speaker": "Saito",
     "text": "¿Llave y cerradura a la vez? Kael, eres el objeto más raro de la familia.",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "{conyuge}",
     "text": "Saito, no llames objeto a Kael. Kael, si el sello te llama, no contestes sin nosotros.",
     "art": "yuna"
    },
    {
     "speaker": "Kael",
     "text": "No contesto, {conyuge}. Escucho. Hay diferencia, y mi maestro me la enseñó a golpes de silencio.",
     "art": "kael"
    },
    {
     "speaker": "Shallot",
     "text": "Tu maestro suena a hombre de pocas palabras y puños enormes, Kael.",
     "art": "shallot-blue"
    },
    {
     "speaker": "Kael",
     "text": "Lo era, Shallot. Lo es. Y creo que ha llegado la hora de que aparezca y explique lo que calló.",
     "art": "kael"
    }
   ]
  },
  {
   "title": "Escena 2 — Morgana desde el sello",
   "flashback": false,
   "lines": [
    {
     "speaker": "Morgana",
     "text": "Kael... mi pieza preciosa. Tanto tiempo buscándote y estabas protegiendo críos saiyans.",
     "art": "morgana"
    },
    {
     "speaker": "Serath",
     "text": "Morgana, déjame probarlo aquí mismo. Si Kael es la puerta, que la puerta sangre un poco antes de abrirse.",
     "art": "serath"
    },
    {
     "speaker": "Naraka",
     "text": "¡Serath carga contra Kael! Naraka lo frena con su potencial; el sello no se cobra a nadie hoy.",
     "art": "naraka-potencial"
    },
    {
     "speaker": "{hero}",
     "text": "Serath, mi God contra tu puño y ni un paso hacia Kael. Si Morgana quiere salir, que lo intente mirándome a mí.",
     "art": "hero-god"
    },
    {
     "speaker": "Kael",
     "text": "Y yo no me aparto, Serath. Mi ki calma el sello porque protejo, no porque obedezca a Morgana.",
     "art": "kael"
    },
    {
     "speaker": "Serath",
     "text": "Morgana, el God de {hero} y la calma de Kael me echan del umbral. La proyección no aguanta otro asalto.",
     "art": "serath"
    },
    {
     "speaker": "Kael",
     "text": "No soy tu pieza, Morgana. Soy un hombre que protege. Tu sello no me pone nombre.",
     "art": "kael"
    },
    {
     "speaker": "Morgana",
     "text": "Tu ki interesa a las grietas entre universos, Kael. Donde tú estás, el vacío se ordena de una forma muy útil.",
     "art": "morgana"
    },
    {
     "speaker": "{hero}",
     "text": "Eso explica la plaza y el vacío. Kael, tu ki calma lo que Morgana agita.",
     "art": "hero-god"
    },
    {
     "speaker": "Morgana",
     "text": "Y con él puedo acercarme a la salida del sello, {saiyan} de ki divino. Limpia, entera, sin perder ni una gota de poder.",
     "art": "morgana"
    },
    {
     "speaker": "Saito",
     "text": "¿Salir sin romper el sello? ¿Como pasar por una puerta que Kael mantiene quieta?",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Morgana",
     "text": "El crío lo entiende mejor que vosotros. Kael es la puerta quieta y la llave, crío. Yo solo tengo que obligarlo a girar.",
     "art": "morgana"
    },
    {
     "speaker": "Kael",
     "text": "No cruzarás por mí, Morgana. Mi ki protege, no abre caminos a quien extermina mundos.",
     "art": "kael"
    },
    {
     "speaker": "Morgana",
     "text": "Veremos, Kael. Cuando transforme mi poder, ni tu calma podrá negarme el paso.",
     "art": "morgana"
    }
   ]
  },
  {
   "title": "Escena 3 — El sello se abre por dentro",
   "flashback": false,
   "lines": [
    {
     "speaker": "Naraka",
     "text": "¡El sello se abre por dentro! Naraka siente a Morgana empujando con un ki nuevo, enorme y frío.",
     "art": "naraka-potencial"
    },
    {
     "speaker": "Nailaro",
     "text": "No es el ki de antes. Morgana está cambiando dentro del sello, como una crisálida con corona.",
     "art": "nailaro"
    },
    {
     "speaker": "{hero}",
     "text": "Kael, aléjate del sello. Si tu ki la ayuda sin querer, no le demos esa ventaja.",
     "art": "hero-god"
    },
    {
     "speaker": "Kael",
     "text": "Me alejo, pero escucha, Morgana: si sales, te enfrentarás a todos nosotros. No a una llave, a una familia.",
     "art": "kael"
    },
    {
     "speaker": "Morgana",
     "text": "Familia... qué palabra tan pequeña para lo que viene. Preparaos, {saiyan} de ki divino. Mi forma divina os espera.",
     "art": "morgana"
    },
    {
     "speaker": "Serath",
     "text": "Me retiro herido, Morgana, pero el sello ya respira distinto. Que tu forma divina acabe lo que mi puño no pudo.",
     "art": "serath"
    },
    {
     "speaker": "Saito",
     "text": "¿Forma divina? ¿Morgana también tendrá una forma divina ahora?",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "{conyuge}",
     "text": "Eso parece, Saito. Y por eso necesitamos a todos: Goku, Vegeta, Shallot, Giblet y al maestro de Kael.",
     "art": "yuna"
    },
    {
     "speaker": "Shallot",
     "text": "Mi linaje entero contra Morgana divina. Y Daikon acaba de llegar tras nosotros: padre, esto ya no es una leyenda, es una guerra de familia.",
     "art": "shallot-blue"
    },
    {
     "speaker": "Daikon",
     "text": "Entonces que la familia pelee unida, Shallot. Yo miraré y rezaré como los viejos que ya no pueden puñetear.",
     "art": "daikon-purificado"
    }
   ]
  }
 ],
 "203": [
  {
   "title": "Escena 1 — El secreto del ancla",
   "flashback": false,
   "lines": [
    {
     "speaker": "Kaio del Norte",
     "text": "Escuchadme todos, que esto lo sé desde el más allá y me ha costado tres siestas divinas averiguarlo.",
     "art": "kaio-del-norte"
    },
    {
     "speaker": "{hero}",
     "text": "Kaio, habla claro. ¿Qué es Kael y por qué Morgana lo quiere como llave?",
     "art": "hero-god"
    },
    {
     "speaker": "Kaio del Norte",
     "text": "Kael nació con un ki que estabiliza las grietas entre universos. No lo aprendió, nació con ello, como otros nacen con cola.",
     "art": "kaio-del-norte"
    },
    {
     "speaker": "Kael",
     "text": "Nací así... Entonces mi maestro lo supo desde el principio y nunca me lo dijo.",
     "art": "kael"
    },
    {
     "speaker": "Nailaro",
     "text": "Eso explica el templo, la plaza y el vacío. Tu presencia ordena el ki del mundo, Kael.",
     "art": "nailaro"
    },
    {
     "speaker": "Naraka",
     "text": "Naraka lo sintió siempre. Cerca de Kael, las grietas duermen. Lejos, muerden.",
     "art": "naraka-potencial"
    },
    {
     "speaker": "Saito",
     "text": "Kael, eres como una manta para el universo. Una manta que pega puñetazos, pero manta.",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Kael",
     "text": "No me siento manta, Saito. Me siento usado por un secreto que nadie me contó.",
     "art": "kael"
    },
    {
     "speaker": "{conyuge}",
     "text": "Kael, míranos. Para nosotros no eres un ancla. Eres familia, con secreto o sin él.",
     "art": "yuna"
    }
   ]
  },
  {
   "title": "Escena 2 — Por qué Jiren lo entrenó",
   "flashback": false,
   "lines": [
    {
     "speaker": "Kaio del Norte",
     "text": "Jiren encontró a Kael de niño, solo, con las grietas abriéndose a su alrededor sin que él lo supiera.",
     "art": "kaio-del-norte"
    },
    {
     "speaker": "Kael",
     "text": "Jiren... Mi maestro. Me entrenó en silencio, sin explicar nunca por qué aguantaba tanto.",
     "art": "kael"
    },
    {
     "speaker": "Kaio del Norte",
     "text": "Te entrenó por tu ki, Kael, sí. Pero también porque le recordabas a él de pequeño: solo, serio y cargando un mundo.",
     "art": "kaio-del-norte"
    },
    {
     "speaker": "{hero}",
     "text": "Jiren, el hombre que solo confiaba en su fuerza, protegiendo a un niño que le recordaba a sí mismo.",
     "art": "hero-god"
    },
    {
     "speaker": "Kael",
     "text": "Me enseñó a proteger sin vengar. A aguantar sin odiar. Todo lo que soy viene de ese silencio.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "Kael, tu maestro suena duro pero bueno. Como Vegeta con menos gritos.",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Vegeta",
     "text": "Oí eso, crío. Y sí, Jiren es duro. Si entrenó a Kael, Kael es de fiar hasta el hueso.",
     "art": "vegeta-blue"
    },
    {
     "speaker": "Goku",
     "text": "Jiren pelea como nadie, {hero}. Si aparece, Morgana tendrá un problema muy serio.",
     "art": "goku-blue"
    },
    {
     "speaker": "Kael",
     "text": "Aparecerá. Jiren siempre aparece cuando el universo tiembla de verdad.",
     "art": "kael"
    }
   ]
  },
  {
   "title": "Escena 3 — Lo que Morgana quiere",
   "flashback": false,
   "lines": [
    {
     "speaker": "Kaio del Norte",
     "text": "Morgana quiere a Kael para salir del sello sin romperlo y salir entera. Si fuerza la salida sin su ancla, saldrá incompleta: parte de su poder quedará tras el sello y su forma divina se agrietará hasta completarse con él o apagarse.",
     "art": "kaio-del-norte"
    },
    {
     "speaker": "{hero}",
     "text": "Por eso no lo mató nunca. Por eso mandó élites a medirlo y a Glacier a probarlo.",
     "art": "hero-god"
    },
    {
     "speaker": "Kael",
     "text": "Glacier fue un examen, las élites fueron mensajeros y yo fui la puerta. Todo encaja y todo duele.",
     "art": "kael"
    },
    {
     "speaker": "Shallot",
     "text": "Kael, escúchame como a un padre: no eres una puerta. Eres quien decide si la puerta se abre.",
     "art": "shallot-blue"
    },
    {
     "speaker": "Giblet",
     "text": "Y si Morgana empuja, empujamos todos de vuelta. Mi ki divino y el de Shallot no son de adorno.",
     "art": "giblet-god"
    },
    {
     "speaker": "Daikon",
     "text": "Mi linaje con ki divino y un ancla que protege. Morgana no sabe la familia que ha despertado.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Saito",
     "text": "Kael, si Morgana viene a por ti, tendrá que pasar por mí. Y pego como mi familia entera, según Dorgath.",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Kael",
     "text": "Gracias, Saito. Pero si viene, peleamos juntos y con cabeza. Nada de héroes solos.",
     "art": "kael"
    },
    {
     "speaker": "{hero}",
     "text": "Volvemos a casa por la grieta que Kael mantiene quieta. Y que Jiren nos encuentre peleando, no esperando.",
     "art": "hero-god"
    }
   ]
  }
 ],
 "204": [
  {
   "title": "Escena 1 — Recuerdo: quedarse",
   "flashback": true,
   "lines": [
    {
     "speaker": "Kael",
     "text": "Tras perder mi pueblo, las grietas se abrían a mi alrededor. Yo creía que el cielo me odiaba.",
     "art": "kael-nino"
    },
    {
     "speaker": "Jiren",
     "text": "Niño, no llores. No temas a tu ki. Aprende a sostenerlo y deja de temblar con él.",
     "art": "jiren"
    },
    {
     "speaker": "Kael",
     "text": "¿Quién eres? Todos huyen cuando el aire se raja cerca de mí.",
     "art": "kael-nino"
    },
    {
     "speaker": "Jiren",
     "text": "Soy Jiren. Las grietas se abren porque aún no sabes sostener tu ki. Respira y míralas sin huir.",
     "art": "jiren"
    },
    {
     "speaker": "Kael",
     "text": "¿Y si no puedo? Todos dicen que la raja viene conmigo, Jiren.",
     "art": "kael-nino"
    },
    {
     "speaker": "Jiren",
     "text": "Puedes. No hoy entero y no solo. Me quedo hasta que aprendas a sostenerte.",
     "art": "jiren"
    },
    {
     "speaker": "Kael",
     "text": "¿Entrenarme para qué? ¿Para pelear contra las grietas?",
     "art": "kael-nino"
    },
    {
     "speaker": "Jiren",
     "text": "Para proteger. Pelear es fácil. Proteger sin odiar es lo que separa a un hombre de un arma.",
     "art": "jiren"
    },
    {
     "speaker": "Kael",
     "text": "No entendí nada aquel día. Solo entendí que alguien se quedaba.",
     "art": "kael-nino"
    }
   ]
  },
  {
   "title": "Escena 2 — Recuerdo: elegir",
   "flashback": true,
   "lines": [
    {
     "speaker": "Jiren",
     "text": "Aguanta, Kael. No empujes la grieta: deja que pase a tu alrededor sin llevarte.",
     "art": "jiren"
    },
    {
     "speaker": "Kael",
     "text": "Maestro, llevo horas de pie y las piernas me tiemblan. ¿Esto es entrenar o castigar?",
     "art": "kael-nino"
    },
    {
     "speaker": "Jiren",
     "text": "Es aprender que aguantar no es sufrir. Es elegir quedarte cuando podrías huir.",
     "art": "jiren"
    },
    {
     "speaker": "Kael",
     "text": "¿Y si un día alguien quiere usar mi ki para abrir lo que yo cierro?",
     "art": "kael-nino"
    },
    {
     "speaker": "Jiren",
     "text": "Ese día decidirás tú, Kael. Nadie más. Ni yo, ni quien te busque, ni tu propio miedo.",
     "art": "jiren"
    },
    {
     "speaker": "Kael",
     "text": "¿Y si un día decidir es quedarme en la puerta aunque todos quieran apartarme?",
     "art": "kael-nino"
    },
    {
     "speaker": "Jiren",
     "text": "Entonces te quedas, pero no solo. Un protector también acepta manos a su lado.",
     "art": "jiren"
    },
    {
     "speaker": "Kael",
     "text": "¿Aunque tiemble, maestro?",
     "art": "kael-nino"
    },
    {
     "speaker": "Jiren",
     "text": "Aunque tiembles. Temblar no es huir, Kael.",
     "art": "jiren"
    }
   ]
  },
  {
   "title": "Escena 3 — Kael decide",
   "flashback": false,
   "lines": [
    {
     "speaker": "{hero}",
     "text": "Kael, no hace falta repetir lo que Kaio nos contó. Dinos qué has decidido.",
     "art": "hero-god"
    },
    {
     "speaker": "Kael",
     "text": "Que no me esconderé ni seré cebo a ciegas. Me pondré en el umbral del sello, en el Reino Demoníaco, con vosotros, y mantendré quieta la grieta para que Morgana no salga entera.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "Kael, tu maestro te quería a su manera silenciosa. Como Vegeta, pero sin gritar lo de príncipe.",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Vegeta",
     "text": "Crío, un día de estos te entreno yo y aprendes a callar con estilo.",
     "art": "vegeta-blue"
    },
    {
     "speaker": "{conyuge}",
     "text": "Entonces cada uno a su sitio: Kael en el umbral, {hero} a su lado y Saito conmigo. Nadie decide solo.",
     "art": "yuna"
    },
    {
     "speaker": "Kai",
     "text": "Vale, umbral y familia. ¿Y Glacier? Morgana aún puede cobrarle el favor del oro.",
     "art": "kaito"
    },
    {
     "speaker": "Lapis",
     "text": "A Glacier lo vigilamos: su ki dorado sigue en el páramo. Si se mueve hacia una grieta, lo sabremos antes de que llegue.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "Yo preparo la calle, Aka el puente y Kai que no se coma mi parte.",
     "art": "rudo"
    },
    {
     "speaker": "Kael",
     "text": "Mañana cruzamos al Reino Demoníaco por la grieta mayor, atravesando el Vacío. Si Morgana empuja, que me encuentre eligiendo, no escondido. Y Jiren lo sentirá.",
     "art": "kael"
    }
   ]
  }
 ],
 "205": [
  {
   "title": "Escena 1 — Morgana empuja",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "La grieta mayor os deja en el Reino Demoníaco tras cruzar el Vacío. El sello de Morgana se alza al fondo y las grietas menores laten a los lados como venas.",
     "art": "kael"
    },
    {
     "speaker": "Kael",
     "text": "Estoy en el umbral, Morgana, como decidí. Mi ki tiene dueño, y soy yo.",
     "art": "kael"
    },
    {
     "speaker": "{hero}",
     "text": "Morgana, deja de hablar como si Kael fuera una cerradura con patas. Es familia y se le respeta.",
     "art": "hero-god"
    },
    {
     "speaker": "Morgana",
     "text": "{saiyan} de ki divino, tu ki es bonito, pero mi forma divina lo apagará como una vela.",
     "art": "morgana"
    },
    {
     "speaker": "Saito",
     "text": "¡No apagas nada, Morgana! Mi familia lleva años apagando tus planes.",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Serath",
     "text": "Morgana, las élites estamos listas. Y Glacier ha contestado por fin: viene a pagar el favor, no a servirte.",
     "art": "serath"
    },
    {
     "speaker": "Kaitha",
     "text": "Cóbraselo ahora, Morgana: que golpee el sello desde fuera y nos abra el paso.",
     "art": "kaitha"
    },
    {
     "speaker": "Dorgath",
     "text": "Yo guardo la grieta menor, Morgana. Si Kael intenta huir por el Vacío, me encuentra a mí.",
     "art": "dorgath"
    },
    {
     "speaker": "Kael",
     "text": "Nadie carga conmigo, Dorgath. Camino solo y elijo mi sitio: entre Morgana y los míos.",
     "art": "kael"
    }
   ]
  },
  {
   "title": "Escena 2 — Pelear sin abrir la puerta",
   "flashback": false,
   "lines": [
    {
     "speaker": "{hero}",
     "text": "Kael, si peleas cerca del sello, tu ki puede ayudarla sin querer. Aléjate y déjanos el frente.",
     "art": "hero-god"
    },
    {
     "speaker": "Kael",
     "text": "Si me alejo, Morgana empujará más fuerte. Mi presencia calma el sello, {hero}, no lo abre.",
     "art": "kael"
    },
    {
     "speaker": "Nailaro",
     "text": "Kael tiene razón. Su ki estabiliza, no abre. Morgana necesita que él quiera cruzar, y no quiere. Naraka y yo sostenemos las grietas menores.",
     "art": "nailaro"
    },
    {
     "speaker": "Naraka",
     "text": "Naraka lo confirma: el sello duerme cerca de Kael y muerde lejos de él.",
     "art": "naraka-potencial"
    },
    {
     "speaker": "Morgana",
     "text": "Si Glacier agrieta el sello y yo fuerzo el paso, saldré aunque sea a pedazos. Luego tu ancla me completará, Kael.",
     "art": "morgana"
    },
    {
     "speaker": "Saito",
     "text": "¿Salir a pedazos y completarte con Kael? Eso suena a trampa con corona.",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Morgana",
     "text": "Es evolución, crío. Morgana divina no pedirá permiso a un ancla ni a {art} {saiyan} de ki divino.",
     "art": "morgana"
    },
    {
     "speaker": "Shallot",
     "text": "{hero}, Giblet y yo guardamos la grieta mayor y a Saito. Que Morgana mire a mi linaje y tiemble, pero el frente es vuestro.",
     "art": "shallot-blue"
    },
    {
     "speaker": "Giblet",
     "text": "Tiemble o no, hermano, nadie toca a Saito mientras guardemos esta grieta. Lección de ki divino familiar, desde nuestro puesto.",
     "art": "giblet-god"
    }
   ]
  },
  {
   "title": "Escena 3 — Algo se acerca en silencio",
   "flashback": false,
   "lines": [
    {
     "speaker": "Kael",
     "text": "Esperad. Siento un ki dorado acercándose por la grieta menor. Es Glacier, y viene directo al sello.",
     "art": "kael"
    },
    {
     "speaker": "{hero}",
     "text": "Glacier, Morgana te cobra el favor del oro. ¿Has venido a servirla o a cerrar tu deuda?",
     "art": "hero-god"
    },
    {
     "speaker": "Glacier",
     "text": "Morgana, cobras el favor: un golpe al sello, desde fuera. Ni uno más. No soy tu élite ni tu perro.",
     "art": "glacier-dorado"
    },
    {
     "speaker": "Morgana",
     "text": "Un golpe basta, Glacier. Agrieta mi prisión y tu deuda muere con el eco.",
     "art": "morgana"
    },
    {
     "speaker": "Narración",
     "text": "El puño dorado de Glacier raja el sello, pero la calma de Kael impide que se abra entero: queda una grieta estrecha, insuficiente para salir completa.",
     "art": "glacier-dorado"
    },
    {
     "speaker": "Glacier",
     "text": "Deuda pagada, Morgana. Si vuelves a llamarme, vendré como enemigo. Me retiro al páramo; que vuestros sensores me sigan si quieren.",
     "art": "glacier-dorado"
    },
    {
     "speaker": "{hero}",
     "text": "Déjalo ir, Kael. Su deuda con Morgana queda cerrada y sabemos dónde estará. Nuestro problema es la raja del sello.",
     "art": "hero-god"
    },
    {
     "speaker": "Kael",
     "text": "Y siento otro ki, enorme y silencioso, acercándose por el Vacío hacia la grieta mayor. Es Jiren, Saito.",
     "art": "kael"
    },
    {
     "speaker": "{hero}",
     "text": "Kaitha se retira por la grieta menor al Vacío para ensanchar la raja desde el otro lado. La seguimos, salimos al encuentro de Jiren y cerramos esa boca.",
     "art": "hero-god"
    }
   ]
  }
 ],
 "206": [
  {
   "title": "Escena 1 — Jiren llega",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Cruzáis la grieta menor del Reino Demoníaco al Vacío tras Kaitha. Al otro lado, Jiren ya sostiene la boca de la grieta con su sola presencia.",
     "art": "jiren"
    },
    {
     "speaker": "Kael",
     "text": "Maestro. Has llegado por el Vacío antes que nosotros. Kaitha quiere ensanchar desde aquí la raja que Glacier hizo en el sello.",
     "art": "kael"
    },
    {
     "speaker": "Jiren",
     "text": "No vengo a contarte tu pasado, Kael. Vengo a sostener esta boca contigo: si Morgana fuerza la raja sin tu consentimiento, saldrá incompleta y cada minuto fuera le costará poder.",
     "art": "jiren"
    },
    {
     "speaker": "{hero}",
     "text": "Jiren, soy {hero}. Glacier ya pagó su favor con ese golpe y se retiró al páramo. No servirá a Morgana otra vez.",
     "art": "hero-god"
    },
    {
     "speaker": "Jiren",
     "text": "{saiyan} de ki divino. Tu ki es claro y tu familia es ruidosa. Kael ha elegido bien su sitio.",
     "art": "jiren"
    },
    {
     "speaker": "Saito",
     "text": "¡Jiren en persona! Kael, tu maestro es aún más enorme y silencioso de lo que contabas.",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Jiren",
     "text": "Crío, habla menos y mira más. Hoy aprenderás lo que es proteger sin odiar.",
     "art": "jiren"
    },
    {
     "speaker": "Morgana",
     "text": "Jiren, maestro del ancla. Desde el otro lado de esta grieta verás cómo tu alumno me completa o cae negándose.",
     "art": "morgana"
    },
    {
     "speaker": "Jiren",
     "text": "Morgana, Kael no te abrirá nada. Y yo pelearé junto a él y junto al {saiyan} de ki divino.",
     "art": "jiren"
    }
   ]
  },
  {
   "title": "Escena 2 — Tres contra la sombra",
   "flashback": false,
   "lines": [
    {
     "speaker": "Serath",
     "text": "He cruzado tras Kaitha desde el Reino Demoníaco, Morgana. Jiren, Kael y {art} {saiyan} de ki divino juntos: esto ya no es una captura, es una guerra.",
     "art": "serath"
    },
    {
     "speaker": "Kaitha",
     "text": "Pues guerra, Serath. Dorgath guarda el otro lado y yo ensancho la raja desde el Vacío, aunque Jiren nos ignore con esa cara de piedra.",
     "art": "kaitha"
    },
    {
     "speaker": "Dorgath",
     "text": "Yo me quedo en el Reino Demoníaco guardando la grieta menor, Morgana. Que nadie vuelva sin tu orden.",
     "art": "dorgath"
    },
    {
     "speaker": "Jiren",
     "text": "Élites de Morgana, apartad. No sois el problema. Sois el ruido antes del problema.",
     "art": "jiren"
    },
    {
     "speaker": "Kael",
     "text": "Maestro, déjame el frente con {hero}. Tú guarda la boca de esta grieta, que tu ki la ordena a la fuerza.",
     "art": "kael"
    },
    {
     "speaker": "{hero}",
     "text": "Kael, Jiren y yo. Tres formas de aguantar: calma, silencio y familia. Morgana, elige por dónde caer.",
     "art": "hero-god"
    },
    {
     "speaker": "Morgana",
     "text": "Qué trío tan solemne. Cuando mi forma divina despierte, vuestra solemnidad será ceniza.",
     "art": "morgana"
    },
    {
     "speaker": "Saito",
     "text": "¡Eso ya lo veremos, Morgana! Mi familia no es ceniza de nadie.",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "{conyuge}",
     "text": "Saito, conmigo y con Kai. Dejemos el centro a Kael, Jiren y {hero}.",
     "art": "yuna"
    }
   ]
  },
  {
   "title": "Escena 3 — El sello cruje",
   "flashback": false,
   "lines": [
    {
     "speaker": "Naraka",
     "text": "¡El sello cruje al otro lado, en el Reino Demoníaco! Naraka siente a Morgana transformándose y empujando por la raja de Glacier.",
     "art": "naraka-potencial"
    },
    {
     "speaker": "Nailaro",
     "text": "Si fuerza la raja sin Kael, saldrá incompleta, con parte de su poder atrapada tras el sello. Por eso quiere tocar al ancla en cuanto salga.",
     "art": "nailaro"
    },
    {
     "speaker": "Jiren",
     "text": "Kael, tu ki calma el sello. Sigue así. {hero}, prepara tu ki divino. Lo que viene no es una élite.",
     "art": "jiren"
    },
    {
     "speaker": "{hero}",
     "text": "Preparado, Jiren. Mi ki divino está claro y mi familia está detrás. No me muevo.",
     "art": "hero-god"
    },
    {
     "speaker": "Kael",
     "text": "Maestro, si sale incompleta pero divina, ¿podremos con ella entre los tres?",
     "art": "kael"
    },
    {
     "speaker": "Jiren",
     "text": "Podremos si peleamos como uno. Tú calmas, {hero} golpea, yo sostengo. Sin odio, Kael.",
     "art": "jiren"
    },
    {
     "speaker": "Morgana",
     "text": "¡Sentid mi forma divina al otro lado de la grieta! ¡Morgana ya no pide paso, lo toma aunque sea a pedazos!",
     "art": "morgana"
    },
    {
     "speaker": "Saito",
     "text": "Su ki es enorme... Kael, Jiren, {hero}, no os caigáis. Por favor, no os caigáis.",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Kael",
     "text": "Volvemos al Reino Demoníaco por la grieta mayor antes de que fuerce la raja. Yo la mantengo quieta; cruzad pegados a mí para que el Vacío no nos separe.",
     "art": "kael"
    }
   ]
  }
 ],
 "207": [
  {
   "title": "Escena 1 — Morgana divina",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "De vuelta en el Reino Demoníaco, Morgana fuerza la raja de Glacier y sale sin el ancla: divina, enorme... y agrietada de pies a cabeza.",
     "art": "morgana-divina"
    },
    {
     "speaker": "{hero}",
     "text": "Morgana divina, pero no entera. Tu aura tiene grietas y parte de tu ki sigue atrapada tras el sello.",
     "art": "hero-god"
    },
    {
     "speaker": "Morgana",
     "text": "La venganza también puede ser divina, {art} {saiyan}. Y cuando toque a Kael, mi ancla me completará.",
     "art": "morgana-divina"
    },
    {
     "speaker": "Kael",
     "text": "Glacier pagó su favor y se fue, Morgana. Yo no te completaré: mi calma es mía y la uso para negarte.",
     "art": "kael"
    },
    {
     "speaker": "Jiren",
     "text": "Morgana, tu poder ha crecido. Tu corazón no. Por eso caerás igual.",
     "art": "jiren"
    },
    {
     "speaker": "Morgana",
     "text": "Jiren, maestro silencioso, tu alumno es mi ancla y tú eres su cadena. Hoy rompo ambas cosas.",
     "art": "morgana-divina"
    },
    {
     "speaker": "Saito",
     "text": "¡Kael no es ancla de nadie! ¡Es familia y pega como una montaña con calma!",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Shallot",
     "text": "{hero}, Giblet y yo cubrimos a Saito y a {conyuge}. El centro es vuestro: Kael, Jiren y tú.",
     "art": "shallot-blue"
    },
    {
     "speaker": "Giblet",
     "text": "Y si Morgana divina mira hacia aquí, le enseño el ki divino de mi linaje a puñetazos.",
     "art": "giblet-god"
    }
   ]
  },
  {
   "title": "Escena 2 — El primer golpe divino",
   "flashback": false,
   "lines": [
    {
     "speaker": "Morgana",
     "text": "¡Recibid mi primer golpe divino, trío solemne! ¡Que el vacío aprenda mi nombre!",
     "art": "morgana-divina"
    },
    {
     "speaker": "Jiren",
     "text": "Aguanto. Kael, calma la grieta. {hero}, golpea cuando su aura baje un instante.",
     "art": "jiren"
    },
    {
     "speaker": "{hero}",
     "text": "¡Ahora! Mi ki divino contra tu venganza, Morgana. ¡No pasarás por Kael ni por nadie!",
     "art": "hero-god"
    },
    {
     "speaker": "Kael",
     "text": "Cada golpe tuyo ensancha tus grietas, Morgana. Sin ancla, tu forma divina se deshace mientras peleas.",
     "art": "kael"
    },
    {
     "speaker": "Morgana",
     "text": "¡Ancla insolente! ¡Tu calma me niega completarme y tu maestro me niega la victoria!",
     "art": "morgana-divina"
    },
    {
     "speaker": "Naraka",
     "text": "Naraka siente el sello cerrándose detrás de Morgana con parte de su poder dentro. Ya no puede volver a esconderse ni a recuperarlo.",
     "art": "naraka-potencial"
    },
    {
     "speaker": "Nailaro",
     "text": "Está fuera incompleta y sin puerta de vuelta. Si no se completa con Kael, se apagará; si cae, cae de verdad.",
     "art": "nailaro"
    },
    {
     "speaker": "Saito",
     "text": "¿De verdad de verdad? ¿Sin sello, sin truco, sin volver nunca más?",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "{hero}",
     "text": "De verdad, Saito. Esta vez Morgana no se sella. Esta vez se acaba.",
     "art": "hero-god"
    }
   ]
  },
  {
   "title": "Escena 3 — Nadie cae solo",
   "flashback": false,
   "lines": [
    {
     "speaker": "Morgana",
     "text": "Vuestro trío aguanta más de lo previsto. Jiren sostiene, Kael calma y {art} {saiyan} de ki divino golpea.",
     "art": "morgana-divina"
    },
    {
     "speaker": "Jiren",
     "text": "Así se protege, Morgana. Cada uno en su sitio, ninguno solo, ninguno odiando.",
     "art": "jiren"
    },
    {
     "speaker": "Kael",
     "text": "Maestro, su aura se agrieta y busca la grieta menor: en el Vacío el sello tirará menos de ella.",
     "art": "kael"
    },
    {
     "speaker": "{hero}",
     "text": "Bastará, Kael. Mi ki divino aún tiene fondo. Lo siento claro, como un río bajo el hielo.",
     "art": "hero-god"
    },
    {
     "speaker": "Morgana",
     "text": "¿Fondo, {art} {saiyan} de ki divino? Cruzaré al Vacío, tocaré a Kael y me completaré lejos del sello.",
     "art": "morgana-divina"
    },
    {
     "speaker": "Vegeta",
     "text": "Acabamos de cruzar tras vosotros, {hero}. Deja de hablar con la hechicera y pelea: Goku y yo guardamos a los tuyos.",
     "art": "vegeta-blue"
    },
    {
     "speaker": "Goku",
     "text": "Tú puedes, {hero}. Tu ki divino suena distinto hoy. Como si estuviera a punto de cambiar de color.",
     "art": "goku-blue"
    },
    {
     "speaker": "{hero}",
     "text": "Goku, no digas eso ahora. Si mi ki cambia, que cambie protegiendo, no presumiendo.",
     "art": "hero-god"
    },
    {
     "speaker": "Kael",
     "text": "La seguimos por la grieta menor al Vacío, pegados a mi calma para que no nos separe. Y no dejéis que me toque: si me usa de ancla, se completa.",
     "art": "kael"
    }
   ]
  }
 ],
 "208": [
  {
   "title": "Escena 1 — El río bajo el hielo",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Morgana cruza la grieta menor del Reino Demoníaco al Vacío y la familia la sigue pegada a la calma de Kael. Serath cruza tras ella para cubrirla; Goku, Vegeta y Daikon cruzan tras la familia y guardan la boca desde el Vacío.",
     "art": "morgana-divina"
    },
    {
     "speaker": "Jiren",
     "text": "Kael, la grieta. {hero}, tu ki tiembla. No de miedo, de cambio. Déjalo cambiar.",
     "art": "jiren"
    },
    {
     "speaker": "{hero}",
     "text": "Mi ki divino... se ordena solo, como si el río bajo el hielo rompiera la superficie.",
     "art": "hero-god"
    },
    {
     "speaker": "Kael",
     "text": "{hero}, tu aura cambia de color. No es el rojo de un dios. Es algo más profundo, más quieto.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "¡Es azul! ¡El aura de {hero} es azul y enorme y no quema, ordena!",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Goku",
     "text": "¡Lo sabía! ¡Super Saiyan Blue! {hero} lo ha despertado en mitad de la batalla.",
     "art": "goku-blue"
    },
    {
     "speaker": "Vegeta",
     "text": "No celebres aún, Kakarotto. Que la domine primero y luego ya pondremos nombre a la fiesta.",
     "art": "vegeta-blue"
    },
    {
     "speaker": "{hero}",
     "text": "No necesito nombre, Vegeta. Necesito proteger a Kael, a Jiren y a mi familia. Y ahora puedo.",
     "art": "hero-blue"
    },
    {
     "speaker": "Morgana",
     "text": "¿Azul? ¿Un ki divino azul contra mi forma divina agrietada? ¡Tocaré a Kael, me completaré y no me harás sombra, {art} {saiyan}!",
     "art": "morgana-divina"
    }
   ]
  },
  {
   "title": "Escena 2 — Azul contra divina",
   "flashback": false,
   "lines": [
    {
     "speaker": "{hero}",
     "text": "Morgana, este azul no es orgullo. Es calma con filo. Ven y comprueba la diferencia.",
     "art": "hero-blue"
    },
    {
     "speaker": "Morgana",
     "text": "¡Mi ki divino oscuro te apagará, {art} {saiyan} azul! ¡Nadie me niega completarme dos veces!",
     "art": "morgana-divina"
    },
    {
     "speaker": "Jiren",
     "text": "Bien, {hero}. Golpeas sin odiar. Kael, sigue calmando la grieta. Yo sostengo el centro.",
     "art": "jiren"
    },
    {
     "speaker": "Kael",
     "text": "Maestro, con {hero} así, Morgana retrocede y sus grietas se ensanchan. No ha podido tocarme ni completarse.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "¡{hero} la está empujando! ¡Yo contengo a Serath, que viene a cubrirla! ¡Azul contra divina y gana el azul de mi familia!",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "{conyuge}",
     "text": "Saito, no grites victoria antes de tiempo. {hero}, estamos aquí, detrás de ti, como siempre.",
     "art": "yuna"
    },
    {
     "speaker": "Shallot",
     "text": "{hero} con un ki azul que ordena el cielo, y yo a Serath lejos de él. Daikon, padre, mira lo que ha hecho nuestro linaje.",
     "art": "shallot-blue"
    },
    {
     "speaker": "Daikon",
     "text": "Lo miro, Shallot, y lloro como un viejo. Un ki divino azul protegiendo, no exterminando.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Morgana",
     "text": "¡No lloréis aún, linaje maldito! ¡Si no me completo con el ancla, me llevaré al ancla conmigo!",
     "art": "morgana-divina"
    }
   ]
  },
  {
   "title": "Escena 3 — El último truco de Morgana",
   "flashback": false,
   "lines": [
    {
     "speaker": "Morgana",
     "text": "¡Ven aquí, Kael! ¡Un solo contacto con mi ancla y mi forma divina quedará entera!",
     "art": "morgana-divina"
    },
    {
     "speaker": "Kael",
     "text": "No me tocas, Morgana. Mi ki estabiliza grietas y mi corazón estabiliza mi sitio: entre tú y los míos, sin completarte.",
     "art": "kael"
    },
    {
     "speaker": "Jiren",
     "text": "Kael, no te muevas. {hero}, ahora. Tu azul y mi fuerza y su calma, todo a la vez.",
     "art": "jiren"
    },
    {
     "speaker": "{hero}",
     "text": "¡Todo a la vez! ¡Por Kael, por Jiren, por mi familia y por cada mundo que Morgana quiso apagar!",
     "art": "hero-blue"
    },
    {
     "speaker": "Morgana",
     "text": "¡Mi aura se rompe! ¡Sin ancla, mi forma divina incompleta se agrieta como el sello que me guardaba!",
     "art": "morgana-divina"
    },
    {
     "speaker": "Naraka",
     "text": "Naraka siente a Morgana caer por dentro. Lo que dejó tras el sello ya no puede volver a ella, y lo que trajo se apaga.",
     "art": "naraka-potencial"
    },
    {
     "speaker": "Nailaro",
     "text": "En el Vacío el sello tira menos, pero su forma incompleta se deshace igual. Si cae ahora, cae para siempre.",
     "art": "nailaro"
    },
    {
     "speaker": "Saito",
     "text": "¡Kaitha y Dorgath cruzan las grietas menores desde el Reino Demoníaco! ¡Vienen a cubrir a Morgana en el Vacío!",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "{hero}",
     "text": "Un golpe más, Saito, con las élites o sin ellas. Y lo damos juntos, como todo lo importante en esta familia.",
     "art": "hero-blue"
    }
   ]
  }
 ],
 "209": [
  {
   "title": "Escena 1 — El golpe de todos",
   "flashback": false,
   "lines": [
    {
     "speaker": "{hero}",
     "text": "Kael, Jiren, conmigo. Sin odio, sin venganza. Solo proteger hasta el final.",
     "art": "hero-blue"
    },
    {
     "speaker": "Kael",
     "text": "Contigo, {hero}. Mi calma, tu azul y la fuerza de mi maestro. Morgana, esto se acaba.",
     "art": "kael"
    },
    {
     "speaker": "Jiren",
     "text": "Kael, has protegido sin odiar. {hero}, has golpeado sin presumir. Así se gana una guerra.",
     "art": "jiren"
    },
    {
     "speaker": "Morgana",
     "text": "¡No! ¡Soy Morgana divina! ¡No caigo incompleta ante un ancla que se niega, un maestro y {art} {saiyan} azul!",
     "art": "morgana-divina"
    },
    {
     "speaker": "Shallot",
     "text": "¡{hero}, mi ki divino va contigo! ¡Que mi linaje empuje tu azul hasta el final!",
     "art": "shallot-blue"
    },
    {
     "speaker": "Kaitha",
     "text": "Serath, cubre a Morgana. Dorgath y yo aguantamos las grietas menores para que nadie la encierre en el Vacío.",
     "art": "kaitha"
    },
    {
     "speaker": "Goku",
     "text": "¡Todos, ahora! ¡Vegeta y yo empujamos con nuestro ki junto al de {hero}, sin robarle el momento!",
     "art": "goku-blue"
    },
    {
     "speaker": "Dorgath",
     "text": "¡Aguanto, Kaitha! ¡Aunque el azul de {hero} pese como tres montañas y media!",
     "art": "dorgath"
    },
    {
     "speaker": "Saito",
     "text": "¡Empujad, familia! ¡Desde aquí detrás os lo grito: Morgana, mi familia entera te dice que no pasarás!",
     "art": "joven-saito-ssj2"
    }
   ]
  },
  {
   "title": "Escena 2 — Morgana muere de verdad",
   "flashback": false,
   "lines": [
    {
     "speaker": "Morgana",
     "text": "Mi forma divina... se apaga. Sin sello, sin puerta, sin ancla que me salve.",
     "art": "morgana-divina"
    },
    {
     "speaker": "{hero}",
     "text": "Se acabó, Morgana. No te sello, no te encierro, no te dejo un rincón donde soñar venganzas.",
     "art": "hero-blue"
    },
    {
     "speaker": "Kael",
     "text": "Muere de verdad, Morgana. Y yo sigo vivo, libre y protegiendo. Tu plan ha muerto contigo.",
     "art": "kael"
    },
    {
     "speaker": "Jiren",
     "text": "Kael, respira. El ancla ya no es una cadena. Es solo tu ki, y tú decides su uso.",
     "art": "jiren"
    },
    {
     "speaker": "Morgana",
     "text": "Ancla... saiyan azul... maestro silencioso... Os odio hasta el último grano de mi ki.",
     "art": "morgana-divina"
    },
    {
     "speaker": "Nailaro",
     "text": "Su ki se apaga del todo. No queda sombra, ni eco, ni semilla. Morgana ha muerto, y Serath cayó cubriéndola: no quiso rendirse y su ki también se ha apagado.",
     "art": "nailaro"
    },
    {
     "speaker": "Naraka",
     "text": "Naraka siente las grietas dormir por fin. Kaitha y Dorgath están vivos y heridos, han soltado las armas y se rinden; ya no tienen a quién obedecer.",
     "art": "naraka-potencial"
    },
    {
     "speaker": "Saito",
     "text": "¿Se acabó? ¿De verdad de verdad? ¿Puedo bajar los puños y pedir palomitas?",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "{conyuge}",
     "text": "Puedes, Saito. {hero}, ven aquí. Azul o dios, eres familia y estás entero.",
     "art": "yuna"
    }
   ]
  },
  {
   "title": "Escena 3 — Después del azul",
   "flashback": false,
   "lines": [
    {
     "speaker": "{hero}",
     "text": "Mi aura vuelve a la calma. El azul se guarda dentro, como el río bajo el hielo, esperando su momento.",
     "art": "hero-god"
    },
    {
     "speaker": "Kael",
     "text": "{hero}, gracias por pelear a mi lado sin tratarme como una puerta. Eso no lo olvido.",
     "art": "kael"
    },
    {
     "speaker": "Jiren",
     "text": "Kael, mi alumno, ya no necesitas maestro. Necesitas familia, y la has encontrado.",
     "art": "jiren"
    },
    {
     "speaker": "Kael",
     "text": "Maestro, gracias por quedarte cuando era un niño solo. Todo lo demás vino de ahí.",
     "art": "kael"
    },
    {
     "speaker": "Shallot",
     "text": "Jiren, mi linaje te debe una. Giblet, {hero} y yo no olvidamos quién protege a los suyos.",
     "art": "shallot-blue"
    },
    {
     "speaker": "Giblet",
     "text": "Kaitha y Dorgath cruzarán de vuelta al Reino Demoníaco custodiados por Naraka y Nailaro. Allí responderán por lo que hicieron, sin Morgana que los mande.",
     "art": "giblet-god"
    },
    {
     "speaker": "Daikon",
     "text": "Leyenda con ki divino azul en mi linaje. Mi época exterminaba, esta protege. Qué cambio tan hermoso.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Vegeta",
     "text": "{hero}, domina ese azul en entrenamiento. Nada de presumir en la cena.",
     "art": "vegeta-blue"
    },
    {
     "speaker": "Goku",
     "text": "Y Glacier sigue localizado en el páramo, con su deuda pagada. Hoy no lo perseguimos: hoy cenamos y cerramos las grietas.",
     "art": "goku-blue"
    }
   ]
  }
 ],
 "210": [
  {
   "title": "Escena 1 — Epílogo en casa",
   "flashback": false,
   "lines": [
    {
     "speaker": "{conyuge}",
     "text": "Casa, cena y nadie peleando en el salón. Casi no reconozco nuestra vida, {hero}.",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "Reconócela, {conyuge}. Es la vida que protegimos: pan caliente, Saito hablando y Kael en la mesa.",
     "art": "hero-base"
    },
    {
     "speaker": "Saito",
     "text": "Kael en la mesa y Jiren mirando el plato como si fuera un enemigo silencioso.",
     "art": "joven-saito"
    },
    {
     "speaker": "Jiren",
     "text": "Crío, como en silencio. Es mi manera de celebrar sin hacer ruido.",
     "art": "jiren"
    },
    {
     "speaker": "Kael",
     "text": "Maestro celebrando en una cena familiar. Si lo cuento en el páramo, nadie me cree.",
     "art": "kael"
    },
    {
     "speaker": "Kai",
     "text": "Yo sí te creo, Kael. Y mañana entrenamos defensa otra vez, que Lapis ya ha puesto horario.",
     "art": "kaito"
    },
    {
     "speaker": "Lapis",
     "text": "Horario y normas, Kai. Nada de cobrar entrada a los entrenamientos de la familia.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "Mi calle está tranquila, Aka guarda el puente y yo por fin ceno sin mirar al cielo.",
     "art": "rudo"
    },
    {
     "speaker": "Aka",
     "text": "Brindemos con agua, que mañana hay clase de pies y respiración con Kael.",
     "art": "aka"
    }
   ]
  },
  {
   "title": "Escena 2 — Cierres de cada uno",
   "flashback": false,
   "lines": [
    {
     "speaker": "Naraka",
     "text": "Naraka vuelve al Reino Demoníaco a custodiar a Kaitha y Dorgath, con las grietas dormidas. Gracias por pelear conmigo.",
     "art": "naraka-potencial"
    },
    {
     "speaker": "Nailaro",
     "text": "Yo cierro las grietas menores y dejo una marca donde cayó Serath. Ni élite ni Morgana volverán por ahí.",
     "art": "nailaro"
    },
    {
     "speaker": "Zuke",
     "text": "Korn, Nasu y yo guardamos la capital. Si algo se acerca, lo veremos antes de que respire.",
     "art": "zuke"
    },
    {
     "speaker": "Korn",
     "text": "Trayectorias limpias, Zuke. Por fin un cielo aburrido, como debe ser.",
     "art": "korn"
    },
    {
     "speaker": "Nasu",
     "text": "Aburrido y nuestro. Que dure mucho, que ya hemos tenido bastante emoción.",
     "art": "nasu"
    },
    {
     "speaker": "Shallot",
     "text": "Giblet, Daikon y yo nos quedamos cerca una temporada. El linaje se cuida en familia.",
     "art": "shallot"
    },
    {
     "speaker": "Giblet",
     "text": "Y si Saito quiere aprender trucos de tío, que traiga paciencia y merienda.",
     "art": "giblet"
    },
    {
     "speaker": "Daikon",
     "text": "Yo contaré la historia del ki divino azul a quien quiera oírla. Y a quien no, también.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Vegeta",
     "text": "Goku y yo nos vamos a entrenar. {hero}, domina tu azul. La próxima vez no habrá cena previa.",
     "art": "vegeta-blue"
    }
   ]
  },
  {
   "title": "Escena 3 — Teaser: el páramo frío",
   "flashback": false,
   "lines": [
    {
     "speaker": "Saito",
     "text": "Kael, Glacier pagó su favor, se retiró al páramo y Lapis lo tiene localizado. ¿Crees que se quedará quieto?",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "Su deuda con Morgana está cerrada, Saito, pero Glacier piensa. Y un exterminador que piensa puede volverse algo nuevo, para bien o para mal.",
     "art": "kael"
    },
    {
     "speaker": "{hero}",
     "text": "Si vuelve, lo enfrentamos juntos. Como a Morgana, como a todo. Familia y calma.",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "Y si no vuelve, cenamos tranquilos muchos años. Que también nos lo merecemos.",
     "art": "yuna"
    },
    {
     "speaker": "Jiren",
     "text": "Kael, vigila las grietas. Tu ki las calma, pero el universo siempre encuentra una nueva herida.",
     "art": "jiren"
    },
    {
     "speaker": "Kael",
     "text": "Lo haré, maestro. Proteger sin vengar, como me enseñaste de niño.",
     "art": "kael"
    },
    {
     "speaker": "Glacier",
     "text": "(En el páramo, lejos de la cena) Kael me dejó vivo. Morgana me usó. Mi oro no bastó. Entonces buscaré algo más oscuro que el oro.",
     "art": "glacier-dorado"
    },
    {
     "speaker": "Glacier",
     "text": "«Es el momento del exterminio»",
     "art": "glacier-dorado"
    },
    {
     "speaker": "Narración",
     "text": "Black Glacier. Continuará...",
     "art": "glacier-dorado"
    }
   ]
  }
 ]
};
