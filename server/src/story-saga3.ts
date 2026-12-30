// Saga 3 — El terrícola más fuerte (capítulos 121-150).
// Mini saga terrestre de relleno, puente a la Saga 4: Saito joven busca
// con Aka, Kai, Nailo, Lapis y Rudo al terrícola más fuerte por encargo
// de Merus y el General Luno, y encuentra a Kael, discípulo de Jiren.
// Solo viñetas: sin sinopsis ni metatexto. Flashbacks con flashback:true.
import type { Chapter } from "./story";
import type { StoryScene } from "./story-saga1-dialogue";

export const CHAPTERS_SAGA3: Chapter[] = [
 {
  "id": 121,
  "title": "La Tierra sin sirenas",
  "arc": 11,
  "arcTitle": "La Tierra en paz",
  "kind": "Historia",
  "level": 115,
  "scene": "casa",
  "sceneName": "Casa de Saito",
  "team": [],
  "enemies": [],
  "rewardStones": 170,
  "rewardZeni": 42000,
  "grantCards": [
   "joven-saito"
  ],
  "noBattle": true
 },
 {
  "id": 122,
  "title": "El encargo de Merus",
  "arc": 11,
  "arcTitle": "La Tierra en paz",
  "kind": "Historia",
  "level": 115,
  "scene": "capital",
  "sceneName": "Oficina de la Patrulla",
  "team": [],
  "enemies": [],
  "rewardStones": 172,
  "rewardZeni": 42900,
  "grantCards": [],
  "noBattle": true
 },
 {
  "id": 123,
  "title": "Aka no hace de niñera",
  "arc": 11,
  "arcTitle": "La Tierra en paz",
  "kind": "Combate de entrenamiento",
  "level": 115,
  "scene": "dojo",
  "sceneName": "Dojo de la Escuela Tortuga",
  "team": [
   {
    "cardId": "joven-saito",
    "level": 115
   },
   {
    "cardId": "aka-potencial",
    "level": 115
   },
   {
    "cardId": "kaito-potencial",
    "level": 115
   }
  ],
  "enemies": [
   {
    "cardId": "lapis-super",
    "level": 114
   },
   {
    "cardId": "rudo-super",
    "level": 115
   },
   {
    "cardId": "nailo-orange",
    "level": 116,
    "boss": true
   }
  ],
  "rewardStones": 214,
  "rewardZeni": 43800,
  "grantCards": []
 },
 {
  "id": 124,
  "title": "Kai, humano a secas",
  "arc": 11,
  "arcTitle": "La Tierra en paz",
  "kind": "Historia",
  "level": 116,
  "scene": "ciudad",
  "sceneName": "Ciudad en paz",
  "team": [],
  "enemies": [],
  "rewardStones": 176,
  "rewardZeni": 44700,
  "grantCards": [],
  "noBattle": true
 },
 {
  "id": 125,
  "title": "Nailo y el hermano guardián",
  "arc": 11,
  "arcTitle": "La Tierra en paz",
  "kind": "Historia",
  "level": 116,
  "scene": "templo",
  "sceneName": "Umbral guardado",
  "team": [],
  "enemies": [],
  "rewardStones": 178,
  "rewardZeni": 45600,
  "grantCards": [],
  "noBattle": true
 },
 {
  "id": 126,
  "title": "El terrícola más fuerte",
  "arc": 11,
  "arcTitle": "La Tierra en paz",
  "kind": "Historia",
  "level": 116,
  "scene": "dojo",
  "sceneName": "Dojo de Kameshi",
  "team": [],
  "enemies": [],
  "rewardStones": 180,
  "rewardZeni": 46500,
  "grantCards": [],
  "noBattle": true
 },
 {
  "id": 127,
  "title": "Pistas de gimnasio",
  "arc": 12,
  "arcTitle": "Buscando al más fuerte",
  "kind": "Combate de entrenamiento",
  "level": 117,
  "scene": "torneo",
  "sceneName": "Gimnasio de la capital",
  "team": [
   {
    "cardId": "joven-saito",
    "level": 117
   },
   {
    "cardId": "lapis-super",
    "level": 117
   },
   {
    "cardId": "rudo-super",
    "level": 117
   }
  ],
  "enemies": [
   {
    "cardId": "yuna",
    "level": 116
   },
   {
    "cardId": "kameshi-100",
    "level": 117
   },
   {
    "cardId": "c17",
    "level": 118,
    "boss": true
   }
  ],
  "rewardStones": 222,
  "rewardZeni": 47400,
  "grantCards": []
 },
 {
  "id": 128,
  "title": "La campeona conoce un rumor",
  "arc": 12,
  "arcTitle": "Buscando al más fuerte",
  "kind": "Historia",
  "level": 117,
  "scene": "ciudad",
  "sceneName": "Barrio de la campeona",
  "team": [],
  "enemies": [],
  "rewardStones": 184,
  "rewardZeni": 48300,
  "grantCards": [],
  "noBattle": true
 },
 {
  "id": 129,
  "title": "General Luno, patrullero cansado",
  "arc": 12,
  "arcTitle": "Buscando al más fuerte",
  "kind": "Historia",
  "level": 117,
  "scene": "capital",
  "sceneName": "Archivo de la Patrulla",
  "team": [],
  "enemies": [],
  "rewardStones": 186,
  "rewardZeni": 49200,
  "grantCards": [],
  "noBattle": true
 },
 {
  "id": 130,
  "title": "Glacier no pide perdón",
  "arc": 12,
  "arcTitle": "Buscando al más fuerte",
  "kind": "Combate de patrulla",
  "level": 118,
  "scene": "vacio",
  "sceneName": "Borde del imperio de Glacier",
  "team": [
   {
    "cardId": "glacier-final",
    "level": 118
   },
   {
    "cardId": "capitan-escarcha",
    "level": 118
   },
   {
    "cardId": "ventisca",
    "level": 118
   }
  ],
  "enemies": [
   {
    "cardId": "freezer-base",
    "level": 116,
    "displayLabel": "Soldado renegado"
   },
   {
    "cardId": "freezer-base",
    "level": 117,
    "displayLabel": "Soldado renegado"
   },
   {
    "cardId": "darko",
    "level": 118,
    "displayLabel": "Mercenario del borde"
   },
   {
    "cardId": "glacier-final",
    "level": 120,
    "boss": true,
    "displayLabel": "Comandante renegado"
   }
  ],
  "rewardStones": 228,
  "rewardZeni": 50100,
  "grantCards": []
 },
 {
  "id": 131,
  "title": "Un pueblo que ya no está",
  "arc": 12,
  "arcTitle": "Buscando al más fuerte",
  "kind": "Flashback",
  "level": 118,
  "scene": "paramo",
  "sceneName": "Pueblo de Kael, en el pasado",
  "team": [],
  "enemies": [],
  "rewardStones": 190,
  "rewardZeni": 51000,
  "grantCards": [],
  "noBattle": true
 },
 {
  "id": 132,
  "title": "Zakuro firma con la otra mano",
  "arc": 12,
  "arcTitle": "Buscando al más fuerte",
  "kind": "Historia",
  "level": 118,
  "scene": "demonio",
  "sceneName": "Tribunal de la frontera",
  "team": [],
  "enemies": [],
  "rewardStones": 192,
  "rewardZeni": 51900,
  "grantCards": [],
  "noBattle": true
 },
 {
  "id": 133,
  "title": "Naraka no se asimila",
  "arc": 13,
  "arcTitle": "La sombra de Kael",
  "kind": "Historia",
  "level": 119,
  "scene": "templo",
  "sceneName": "Umbral guardado",
  "team": [],
  "enemies": [],
  "rewardStones": 194,
  "rewardZeni": 52800,
  "grantCards": [],
  "noBattle": true
 },
 {
  "id": 134,
  "title": "El hombre que no se mete",
  "arc": 13,
  "arcTitle": "La sombra de Kael",
  "kind": "Combate",
  "level": 119,
  "scene": "paramo",
  "sceneName": "Valle del legado",
  "team": [
   {
    "cardId": "joven-saito",
    "level": 119
   },
   {
    "cardId": "aka-potencial",
    "level": 119
   },
   {
    "cardId": "nailo-orange",
    "level": 119
   }
  ],
  "enemies": [
   {
    "cardId": "capitan-escarcha",
    "level": 118,
    "displayLabel": "Cazador de reliquias"
   },
   {
    "cardId": "granizo",
    "level": 119,
    "displayLabel": "Cazador de reliquias"
   },
   {
    "cardId": "helada",
    "level": 120,
    "boss": true,
    "displayLabel": "Jefa cazadora"
   }
  ],
  "rewardStones": 236,
  "rewardZeni": 53700,
  "grantCards": []
 },
 {
  "id": 135,
  "title": "Aka reconoce una mirada",
  "arc": 13,
  "arcTitle": "La sombra de Kael",
  "kind": "Historia",
  "level": 119,
  "scene": "paramo",
  "sceneName": "Valle del legado",
  "team": [],
  "enemies": [],
  "rewardStones": 198,
  "rewardZeni": 54600,
  "grantCards": [],
  "noBattle": true
 },
 {
  "id": 136,
  "title": "Kai pregunta mal",
  "arc": 13,
  "arcTitle": "La sombra de Kael",
  "kind": "Historia",
  "level": 120,
  "scene": "casa",
  "sceneName": "Casa de Saito",
  "team": [],
  "enemies": [],
  "rewardStones": 200,
  "rewardZeni": 55500,
  "grantCards": [],
  "noBattle": true
 },
 {
  "id": 137,
  "title": "Lapis mide, Rudo entiende",
  "arc": 13,
  "arcTitle": "La sombra de Kael",
  "kind": "Historia",
  "level": 120,
  "scene": "laboratorio",
  "sceneName": "Taller de Lapis y Rudo",
  "team": [],
  "enemies": [],
  "rewardStones": 202,
  "rewardZeni": 56400,
  "grantCards": [],
  "noBattle": true
 },
 {
  "id": 138,
  "title": "Saito quiere medirse",
  "arc": 13,
  "arcTitle": "La sombra de Kael",
  "kind": "Combate de entrenamiento",
  "level": 120,
  "scene": "dojo",
  "sceneName": "Dojo de la Escuela Tortuga",
  "team": [
   {
    "cardId": "joven-saito-ssj",
    "level": 120
   },
   {
    "cardId": "aka-potencial",
    "level": 120
   },
   {
    "cardId": "kaito-potencial",
    "level": 120
   }
  ],
  "enemies": [
   {
    "cardId": "nailo-orange",
    "level": 120
   },
   {
    "cardId": "lapis-super",
    "level": 120
   },
   {
    "cardId": "rudo-super",
    "level": 121,
    "boss": true
   }
  ],
  "rewardStones": 244,
  "rewardZeni": 57300,
  "grantCards": [
   "joven-saito-ssj"
  ]
 },
 {
  "id": 139,
  "title": "La Tierra también entrena",
  "arc": 14,
  "arcTitle": "El legado de Jiren",
  "kind": "Historia",
  "level": 121,
  "scene": "playa",
  "sceneName": "Escuela Tortuga",
  "team": [],
  "enemies": [],
  "rewardStones": 206,
  "rewardZeni": 58200,
  "grantCards": [],
  "noBattle": true
 },
 {
  "id": 140,
  "title": "Glacier en el borde",
  "arc": 14,
  "arcTitle": "El legado de Jiren",
  "kind": "Historia",
  "level": 121,
  "scene": "vacio",
  "sceneName": "Flota de Glacier",
  "team": [],
  "enemies": [],
  "rewardStones": 208,
  "rewardZeni": 59100,
  "grantCards": [],
  "noBattle": true
 },
 {
  "id": 141,
  "title": "Lo que Jiren dejó",
  "arc": 14,
  "arcTitle": "El legado de Jiren",
  "kind": "Historia",
  "level": 121,
  "scene": "paramo",
  "sceneName": "Valle del legado",
  "team": [],
  "enemies": [],
  "rewardStones": 210,
  "rewardZeni": 60000,
  "grantCards": [],
  "noBattle": true
 },
 {
  "id": 142,
  "title": "Proteger no es vengarse",
  "arc": 14,
  "arcTitle": "El legado de Jiren",
  "kind": "Historia",
  "level": 122,
  "scene": "paramo",
  "sceneName": "Valle del legado",
  "team": [],
  "enemies": [],
  "rewardStones": 212,
  "rewardZeni": 60900,
  "grantCards": [],
  "noBattle": true
 },
 {
  "id": 143,
  "title": "Zakuro quiere una corona sin trono",
  "arc": 14,
  "arcTitle": "El legado de Jiren",
  "kind": "Combate de entrenamiento",
  "level": 122,
  "scene": "demonio",
  "sceneName": "Tribunal de la frontera",
  "team": [
   {
    "cardId": "naraka",
    "level": 122
   },
   {
    "cardId": "nailo-orange",
    "level": 122
   },
   {
    "cardId": "joven-saito",
    "level": 122
   }
  ],
  "enemies": [
   {
    "cardId": "zakuro",
    "level": 123,
    "boss": true
   }
  ],
  "rewardStones": 254,
  "rewardZeni": 61800,
  "grantCards": []
 },
 {
  "id": 144,
  "title": "Naraka guarda la puerta",
  "arc": 14,
  "arcTitle": "El legado de Jiren",
  "kind": "Historia",
  "level": 122,
  "scene": "templo",
  "sceneName": "Umbral guardado",
  "team": [],
  "enemies": [],
  "rewardStones": 216,
  "rewardZeni": 62700,
  "grantCards": [],
  "noBattle": true
 },
 {
  "id": 145,
  "title": "La víspera tranquila",
  "arc": 15,
  "arcTitle": "La grieta",
  "kind": "Historia",
  "level": 123,
  "scene": "casa",
  "sceneName": "Casa de Saito",
  "team": [],
  "enemies": [],
  "rewardStones": 218,
  "rewardZeni": 63600,
  "grantCards": [],
  "noBattle": true
 },
 {
  "id": 146,
  "title": "Saito contra Kael",
  "arc": 15,
  "arcTitle": "La grieta",
  "kind": "Combate",
  "level": 123,
  "scene": "paramo",
  "sceneName": "Valle del legado",
  "team": [
   {
    "cardId": "joven-saito-ssj",
    "level": 123
   },
   {
    "cardId": "aka-potencial",
    "level": 123
   },
   {
    "cardId": "kaito-potencial",
    "level": 123
   },
   {
    "cardId": "nailo-orange",
    "level": 123
   },
   {
    "cardId": "lapis-super",
    "level": 123
   },
   {
    "cardId": "rudo-super",
    "level": 123
   }
  ],
  "enemies": [
   {
    "cardId": "kael",
    "level": 125,
    "boss": true
   }
  ],
  "rewardStones": 260,
  "rewardZeni": 64500,
  "grantCards": []
 },
 {
  "id": 147,
  "title": "Super Saiyan 2",
  "arc": 15,
  "arcTitle": "La grieta",
  "kind": "Combate",
  "level": 123,
  "scene": "paramo",
  "sceneName": "Valle del legado",
  "team": [
   {
    "cardId": "joven-saito-ssj",
    "level": 123
   },
   {
    "cardId": "aka-potencial",
    "level": 123
   },
   {
    "cardId": "kaito-potencial",
    "level": 123
   },
   {
    "cardId": "nailo-orange",
    "level": 123
   },
   {
    "cardId": "lapis-super",
    "level": 123
   },
   {
    "cardId": "rudo-super",
    "level": 123
   }
  ],
  "enemies": [
   {
    "cardId": "kael",
    "level": 125,
    "boss": true
   }
  ],
  "rewardStones": 262,
  "rewardZeni": 65400,
  "grantCards": []
 },
 {
  "id": 148,
  "title": "Legado Terrícola",
  "arc": 15,
  "arcTitle": "La grieta",
  "kind": "Combate final",
  "level": 124,
  "scene": "paramo",
  "sceneName": "Valle del legado",
  "team": [
   {
    "cardId": "joven-saito-ssj2",
    "level": 124
   },
   {
    "cardId": "aka-potencial",
    "level": 124
   },
   {
    "cardId": "kaito-potencial",
    "level": 124
   },
   {
    "cardId": "nailo-orange",
    "level": 124
   },
   {
    "cardId": "lapis-super",
    "level": 124
   },
   {
    "cardId": "rudo-super",
    "level": 124
   }
  ],
  "enemies": [
   {
    "cardId": "kael",
    "level": 127,
    "boss": true
   }
  ],
  "rewardStones": 264,
  "rewardZeni": 66300,
  "grantCards": [
   "joven-saito-ssj2"
  ]
 },
 {
  "id": 149,
  "title": "Respeto sin bandera",
  "arc": 15,
  "arcTitle": "La grieta",
  "kind": "Historia",
  "level": 124,
  "scene": "paramo",
  "sceneName": "Valle del legado",
  "team": [],
  "enemies": [],
  "rewardStones": 226,
  "rewardZeni": 67200,
  "grantCards": [
   "kael"
  ],
  "noBattle": true
 },
 {
  "id": 150,
  "title": "La grieta",
  "arc": 15,
  "arcTitle": "La grieta",
  "kind": "Historia",
  "level": 124,
  "scene": "vacio",
  "sceneName": "Sello entre universos",
  "team": [],
  "enemies": [],
  "rewardStones": 318,
  "rewardZeni": 68100,
  "grantCards": [],
  "noBattle": true
 }
];

export const SAGA3_DIALOGUE: Record<number, StoryScene[]> = {
 "121": [
  {
   "title": "Escena 1 — Desayuno sin alarmas",
   "flashback": false,
   "lines": [
    {
     "speaker": "Yuna",
     "text": "Saito, si sigues mirando por la ventana, se te enfrían las tostadas.",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "Es que no suena nada, mamá. Ni sirenas, ni naves, ni un monstruo gigante pidiendo pelea.",
     "art": "joven-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Eso se llama una mañana normal. Cuesta acostumbrarse, ¿eh?",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Saito",
     "text": "{padre}, llevamos meses así. Entreno, como, duermo... y nadie intenta conquistar la Tierra.",
     "art": "joven-saito"
    },
    {
     "speaker": "Yuna",
     "text": "Pues aprovecha. La paz también se entrena: hoy ayudas en el gimnasio y luego haces lo que quieras.",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "Vale, pero si aparece un ejército multiversal, me avisáis antes de que acabe de barrer.",
     "art": "joven-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Trato hecho. Aunque, entre nosotros, barrer te viene bien para la paciencia.",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Saito",
     "text": "Mi paciencia está perfecta. Solo está... aburrida.",
     "art": "joven-saito"
    }
   ]
  },
  {
   "title": "Escena 2 — Cada uno a lo suyo",
   "flashback": false,
   "lines": [
    {
     "speaker": "Aka",
     "text": "Llegas tarde, Saito. La costa no se patrulla sola.",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "Son las ocho, Aka. Hasta los invasores estarían desayunando.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kai",
     "text": "Yo ya he dado dos clases. Los peques del dojo tienen más energía que tú.",
     "art": "kaito"
    },
    {
     "speaker": "Nailo",
     "text": "La energía sin calma solo hace ruido. Hoy el viento viene limpio.",
     "art": "nailo"
    },
    {
     "speaker": "Lapis",
     "text": "Yo he arreglado tres máquinas del puerto y Rudo ha repartido cajas por media ciudad.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "Y nadie me ha dado las gracias. La vida de héroe es durísima.",
     "art": "rudo"
    },
    {
     "speaker": "Saito",
     "text": "¿Veis? Todos tenéis algo. Yo solo espero a que pase algo gordo.",
     "art": "joven-saito"
    },
    {
     "speaker": "Aka",
     "text": "Pues deja de esperar. Si la Tierra está tranquila, protégela tranquila.",
     "art": "aka"
    }
   ]
  },
  {
   "title": "Escena 3 — Una calma que pesa",
   "flashback": false,
   "lines": [
    {
     "speaker": "Kameshi",
     "text": "En mi escuela ya no caben los alumnos, Saito. La paz trae más gente que la guerra.",
     "art": "kameshi"
    },
    {
     "speaker": "Escaro",
     "text": "Y, sin embargo, hay una calma rara en el aire. Como cuando el mar se retira antes de volver.",
     "art": "escaro"
    },
    {
     "speaker": "Saito",
     "text": "¿Eso es una amenaza, Escaro? Porque puedo salir volando ahora mismo.",
     "art": "joven-saito"
    },
    {
     "speaker": "Escaro",
     "text": "No. Es solo una sensación. La Tierra respira, pero alguien, en algún sitio, contiene la respiración.",
     "art": "escaro"
    },
    {
     "speaker": "Kameshi",
     "text": "Traducción: no te lances a pegar puñetazos al cielo, muchacho.",
     "art": "kameshi"
    },
    {
     "speaker": "Saito",
     "text": "No iba a hacerlo... Bueno, quizá un poco.",
     "art": "joven-saito"
    },
    {
     "speaker": "Escaro",
     "text": "Guarda esa fuerza. Puede que pronto te pidan usar la cabeza antes que los puños.",
     "art": "escaro"
    }
   ]
  }
 ],
 "122": [
  {
   "title": "Escena 1 — Visita desde las estrellas",
   "flashback": false,
   "lines": [
    {
     "speaker": "Biru",
     "text": "Merus, si me has traído a la Tierra, espero que haya algo decente para comer.",
     "art": "biru"
    },
    {
     "speaker": "Merus",
     "text": "Lo habrá, señor Biru. Pero antes tenemos un asunto que tratar con Saito.",
     "art": "merus"
    },
    {
     "speaker": "Saito",
     "text": "Cuando un ángel dice «asunto», normalmente acaba en pelea.",
     "art": "joven-saito"
    },
    {
     "speaker": "Yuna",
     "text": "Pues que espere a que recoja la mesa. En mi casa, ni los dioses se saltan las normas.",
     "art": "yuna"
    },
    {
     "speaker": "Biru",
     "text": "Me gusta esta humana. Tiene más carácter que media galaxia.",
     "art": "biru"
    },
    {
     "speaker": "{hero}",
     "text": "Merus, ¿es Morgana? ¿El sello?",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Merus",
     "text": "No. El sello aguanta. Esto es otra cosa: una pregunta antigua de la Patrulla Galáctica.",
     "art": "merus"
    },
    {
     "speaker": "Saito",
     "text": "¿Una pregunta? Eso sí que es nuevo.",
     "art": "joven-saito"
    }
   ]
  },
  {
   "title": "Escena 2 — El terrícola más fuerte",
   "flashback": false,
   "lines": [
    {
     "speaker": "General Luno",
     "text": "Perdonad el retraso. Mi nave tiene más años que yo y peor humor.",
     "art": "general-luno"
    },
    {
     "speaker": "Merus",
     "text": "El General Luno fue mi compañero en la Patrulla. Trae un registro que nunca se cerró.",
     "art": "merus"
    },
    {
     "speaker": "General Luno",
     "text": "Durante años hemos detectado, muy de vez en cuando, un ki nacido en la Tierra. Breve, enorme... y luego nada.",
     "art": "general-luno"
    },
    {
     "speaker": "Saito",
     "text": "¿Más fuerte que {padre}? ¿Que mamá? ¿Que yo?",
     "art": "joven-saito"
    },
    {
     "speaker": "General Luno",
     "text": "No lo sabemos. Nunca se queda lo bastante quieto para medirlo.",
     "art": "general-luno"
    },
    {
     "speaker": "Merus",
     "text": "Queremos que encuentres al terrícola más fuerte, Saito. Sin cazarlo. Sin provocarlo.",
     "art": "merus"
    },
    {
     "speaker": "Yuna",
     "text": "¿Y por qué mi hijo y no un ejército de patrulleros?",
     "art": "yuna"
    },
    {
     "speaker": "General Luno",
     "text": "Porque si esa persona se esconde, no confiará en uniformes. Quizá confíe en alguien de su mundo.",
     "art": "general-luno"
    }
   ]
  },
  {
   "title": "Escena 3 — Aceptar sin saber",
   "flashback": false,
   "lines": [
    {
     "speaker": "Aka",
     "text": "Suena a buscar una aguja en un pajar que puede partirte la cara.",
     "art": "aka"
    },
    {
     "speaker": "Kai",
     "text": "O a conocer a alguien que lleva años protegiendo la Tierra sin pedir aplausos.",
     "art": "kaito"
    },
    {
     "speaker": "Nailo",
     "text": "Si su ki aparece y desaparece, quizá solo actúa cuando hace falta.",
     "art": "nailo"
    },
    {
     "speaker": "Lapis",
     "text": "Yo puedo revisar registros de torneos, gimnasios y cámaras del puerto.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "Y yo pregunto por ahí. La gente me cuenta cosas porque parezco inofensivo.",
     "art": "rudo"
    },
    {
     "speaker": "Saito",
     "text": "Vale, lo busco. Pero si no quiere ser encontrado, no lo arrastro hasta aquí.",
     "art": "joven-saito"
    },
    {
     "speaker": "Merus",
     "text": "Esa es exactamente la condición, Saito.",
     "art": "merus"
    },
    {
     "speaker": "General Luno",
     "text": "Empieza por la Tierra que conoces. Los fuertes de verdad dejan huellas aunque no firmen.",
     "art": "general-luno"
    }
   ]
  }
 ],
 "123": [
  {
   "title": "Escena 1 — Entrenamiento al amanecer",
   "flashback": false,
   "lines": [
    {
     "speaker": "Aka",
     "text": "Arriba. Si quieres buscar al más fuerte, primero deja de pelear como si tuvieras prisa.",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "¡Si ni ha salido el sol, Aka!",
     "art": "joven-saito"
    },
    {
     "speaker": "Aka",
     "text": "El sol no hace de niñera. Y yo tampoco.",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "Llevo años entrenando. Sé controlar mi ki.",
     "art": "joven-saito"
    },
    {
     "speaker": "Aka",
     "text": "Sabes soltarlo. Controlarlo es otra historia. Atácame sin transformarte.",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "¿Sin transformarme? Eso es darte ventaja.",
     "art": "joven-saito"
    },
    {
     "speaker": "Aka",
     "text": "Eso es enseñarte a no depender de un destello dorado.",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "Vale. Pero luego no te quejes si te despeino.",
     "art": "joven-saito"
    }
   ]
  },
  {
   "title": "Escena 2 — Puños con cabeza",
   "flashback": false,
   "lines": [
    {
     "speaker": "Aka",
     "text": "Otra vez. Has cargado el hombro antes de moverte. Te he visto venir desde ayer.",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "Es que si no cargo, no te hago ni cosquillas.",
     "art": "joven-saito"
    },
    {
     "speaker": "Aka",
     "text": "No necesitas hacerme daño. Necesitas llegar. Precisión, Saito.",
     "art": "aka"
    },
    {
     "speaker": "Kai",
     "text": "Hazle caso. Aka lleva media hora ganándote sin sudar.",
     "art": "kaito"
    },
    {
     "speaker": "Saito",
     "text": "Gracias por el apoyo, Kai.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kai",
     "text": "De nada. Es mi especialidad.",
     "art": "kaito"
    },
    {
     "speaker": "Aka",
     "text": "Respira. Escucha el suelo. Y cuando dudes, no pegues más fuerte: mira mejor.",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "¿Así?",
     "art": "joven-saito"
    },
    {
     "speaker": "Aka",
     "text": "Así. Ves como no era tan difícil, crío.",
     "art": "aka"
    }
   ]
  },
  {
   "title": "Escena 3 — La costa de Aka",
   "flashback": false,
   "lines": [
    {
     "speaker": "Saito",
     "text": "¿Por qué patrullas siempre esta costa, Aka?",
     "art": "joven-saito"
    },
    {
     "speaker": "Aka",
     "text": "Porque aquí la gente pesca, trabaja y vuelve a casa. Alguien tiene que mirar el horizonte.",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "¿Y si el terrícola más fuerte hace lo mismo en otro sitio?",
     "art": "joven-saito"
    },
    {
     "speaker": "Aka",
     "text": "Entonces no lo encontrarás en un cartel de torneo. Lo encontrarás donde la gente duerme tranquila sin saber por qué.",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "Eso suena casi bonito, viniendo de ti.",
     "art": "joven-saito"
    },
    {
     "speaker": "Aka",
     "text": "No te acostumbres.",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "¿Crees que puedo encontrarlo sin meter la pata?",
     "art": "joven-saito"
    },
    {
     "speaker": "Aka",
     "text": "Creo que puedes aprender. Que ya es más de lo que creía cuando eras un renacuajo.",
     "art": "aka"
    }
   ]
  }
 ],
 "124": [
  {
   "title": "Escena 1 — El dojo de Kai",
   "flashback": false,
   "lines": [
    {
     "speaker": "Kai",
     "text": "Pies firmes, espalda recta. No hace falta gritar para pegar bien.",
     "art": "kaito"
    },
    {
     "speaker": "Saito",
     "text": "Tus alumnos te miran como si fueras una leyenda.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kai",
     "text": "Soy un humano a secas, Saito. Solo llevo muchos años cayéndome y levantándome.",
     "art": "kaito"
    },
    {
     "speaker": "Saito",
     "text": "Pero has peleado contra cosas que podrían borrar una ciudad.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kai",
     "text": "Y por eso enseño a huir, a cubrirse y a pedir ayuda. No todo es plantar cara.",
     "art": "kaito"
    },
    {
     "speaker": "Saito",
     "text": "Mamá dice lo mismo en el gimnasio.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kai",
     "text": "Tu madre es lista. Hazle caso más a menudo.",
     "art": "kaito"
    }
   ]
  },
  {
   "title": "Escena 2 — Técnica contra fuerza",
   "flashback": false,
   "lines": [
    {
     "speaker": "Saito",
     "text": "Venga, Kai. Un asalto. Sin transformarme, como dice Aka.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kai",
     "text": "Perfecto. Tú pones la fuerza; yo pongo los años.",
     "art": "kaito"
    },
    {
     "speaker": "Saito",
     "text": "¡Eh! ¿Cómo me has desviado el brazo?",
     "art": "joven-saito"
    },
    {
     "speaker": "Kai",
     "text": "No he parado tu puño. He cambiado su camino. Es más barato.",
     "art": "kaito"
    },
    {
     "speaker": "Saito",
     "text": "Si el terrícola más fuerte es humano, podría pelear así.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kai",
     "text": "Podría. La fuerza bruta se mide fácil; la maestría se esconde en los detalles.",
     "art": "kaito"
    },
    {
     "speaker": "Saito",
     "text": "Otra vez. Esta vez miro mejor.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kai",
     "text": "Eso quería oír.",
     "art": "kaito"
    }
   ]
  },
  {
   "title": "Escena 3 — Lo que no sale en los registros",
   "flashback": false,
   "lines": [
    {
     "speaker": "Lapis",
     "text": "He revisado torneos de diez años. Kai aparece, Yuna aparece... y luego hay huecos raros.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "¿Huecos de qué? ¿De gente que gana y se va sin foto?",
     "art": "rudo"
    },
    {
     "speaker": "Kai",
     "text": "En los pueblos pequeños pasa mucho. Alguien ayuda, cobra en comida y desaparece.",
     "art": "kaito"
    },
    {
     "speaker": "Saito",
     "text": "¿Crees que nuestro misterioso terrícola vive así?",
     "art": "joven-saito"
    },
    {
     "speaker": "Kai",
     "text": "Creo que si quisiera fama, ya la tendría. Busca a quien protege sin quedarse al aplauso.",
     "art": "kaito"
    },
    {
     "speaker": "Lapis",
     "text": "Entonces nada de estadios. Gimnasios de barrio, puertos, escuelas.",
     "art": "lapis"
    },
    {
     "speaker": "Saito",
     "text": "Vale. Mañana empezamos por donde la gente entrena sin cámaras.",
     "art": "joven-saito"
    }
   ]
  }
 ],
 "125": [
  {
   "title": "Escena 1 — Meditación interrumpida",
   "flashback": false,
   "lines": [
    {
     "speaker": "Nailo",
     "text": "Siéntate, Saito. El ki que buscas no se encuentra corriendo.",
     "art": "nailo"
    },
    {
     "speaker": "Saito",
     "text": "Llevo sentado diez minutos y solo oigo pájaros.",
     "art": "joven-saito"
    },
    {
     "speaker": "Nailo",
     "text": "Entonces ya oyes más que ayer.",
     "art": "nailo"
    },
    {
     "speaker": "Naraka",
     "text": "Sigues enseñando paciencia, hermano. Qué desperdicio de talento.",
     "art": "naraka"
    },
    {
     "speaker": "Nailo",
     "text": "Naraka. Has venido sin avisar.",
     "art": "nailo"
    },
    {
     "speaker": "Naraka",
     "text": "Los guardianes no avisamos. Aparecemos cuando la puerta cruje.",
     "art": "naraka"
    },
    {
     "speaker": "Saito",
     "text": "¿Qué puerta?",
     "art": "joven-saito"
    },
    {
     "speaker": "Naraka",
     "text": "Una que nadie quiere vigilar, chico. Por eso la vigilo yo.",
     "art": "naraka"
    }
   ]
  },
  {
   "title": "Escena 2 — El puesto de Naraka",
   "flashback": true,
   "lines": [
    {
     "speaker": "Naraka",
     "text": "Cuando todo acabó, me ofrecieron irme lejos. Muy lejos.",
     "art": "naraka"
    },
    {
     "speaker": "Nailo",
     "text": "Y elegiste quedarte cerca de lo que una vez ayudaste a abrir.",
     "art": "nailo"
    },
    {
     "speaker": "Naraka",
     "text": "No por nobleza. Porque sé cómo suena una cerradura cuando alguien la fuerza desde dentro.",
     "art": "naraka"
    },
    {
     "speaker": "Saito",
     "text": "¿Eso es pagar una deuda?",
     "art": "joven-saito"
    },
    {
     "speaker": "Naraka",
     "text": "Llámalo como quieras. Yo lo llamo turno de noche eterno.",
     "art": "naraka"
    },
    {
     "speaker": "Nailo",
     "text": "Aun así, vienes a vernos. Eso también cuenta.",
     "art": "nailo"
    },
    {
     "speaker": "Naraka",
     "text": "Vengo porque el silencio de ahí abajo ha cambiado. No mucho. Lo justo para no dormir.",
     "art": "naraka"
    }
   ]
  },
  {
   "title": "Escena 3 — Un ki que se retira",
   "flashback": false,
   "lines": [
    {
     "speaker": "Saito",
     "text": "Naraka, ¿has sentido alguna vez un ki terrícola enorme y breve?",
     "art": "joven-saito"
    },
    {
     "speaker": "Naraka",
     "text": "Hace años. Cerca de la costa, o de las montañas... La memoria de un guardián mezcla los mapas.",
     "art": "naraka"
    },
    {
     "speaker": "Nailo",
     "text": "¿Te acercaste?",
     "art": "nailo"
    },
    {
     "speaker": "Naraka",
     "text": "No hizo falta. Lo que amenazaba aquel sitio dejó de amenazar. Y el ki se retiró como si pidiera perdón por existir.",
     "art": "naraka"
    },
    {
     "speaker": "Saito",
     "text": "¿Alguien tan fuerte pidiendo perdón por existir?",
     "art": "joven-saito"
    },
    {
     "speaker": "Naraka",
     "text": "Alguien tan fuerte que no necesita que lo miren. Ten cuidado, Saito: hay puertas que se abren empujando y personas que se cierran igual.",
     "art": "naraka"
    },
    {
     "speaker": "Nailo",
     "text": "Lo buscaremos sin empujar, hermano.",
     "art": "nailo"
    },
    {
     "speaker": "Naraka",
     "text": "Eso espero. Ya hay bastantes cosas empujando desde el otro lado.",
     "art": "naraka"
    }
   ]
  }
 ],
 "126": [
  {
   "title": "Escena 1 — Lista de candidatos",
   "flashback": false,
   "lines": [
    {
     "speaker": "Rudo",
     "text": "Vale, candidatos: Yuna, Kai, Kameshi, Aka si cuenta, Nailo si cuenta...",
     "art": "rudo"
    },
    {
     "speaker": "Lapis",
     "text": "Terrícola es nacido en la Tierra, Rudo. No vale colar a medio universo.",
     "art": "lapis"
    },
    {
     "speaker": "Aka",
     "text": "Yo no nací aquí, pero esta costa es mi casa. Aun así, ese ki no era mío.",
     "art": "aka"
    },
    {
     "speaker": "Kai",
     "text": "Yuna podría ser la humana más fuerte que conocemos. Pero el registro es anterior a su fama.",
     "art": "kaito"
    },
    {
     "speaker": "Yuna",
     "text": "Gracias por lo de «que conocemos», Kai. Muy diplomático.",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "¿Y si soy yo? Nací aquí.",
     "art": "joven-saito"
    },
    {
     "speaker": "General Luno",
     "text": "Tu ki lo conocemos, Saito. El otro aparece desde antes de que pudieras andar.",
     "art": "general-luno"
    },
    {
     "speaker": "Saito",
     "text": "Vale, descartado. Qué golpe para mi ego.",
     "art": "joven-saito"
    }
   ]
  },
  {
   "title": "Escena 2 — Registros incompletos",
   "flashback": false,
   "lines": [
    {
     "speaker": "Escaro",
     "text": "He revisado lo que la Tierra recuerda: tormentas que se apartaron, incendios que se apagaron solos...",
     "art": "escaro"
    },
    {
     "speaker": "Lapis",
     "text": "¿Incendios que se apagan solos? Eso no sale en ningún parte.",
     "art": "lapis"
    },
    {
     "speaker": "Escaro",
     "text": "Precisamente. Alguien actúa y la historia lo llama suerte.",
     "art": "escaro"
    },
    {
     "speaker": "General Luno",
     "text": "La Patrulla tiene tres lecturas en veinte años. Tres. Y ninguna con imagen.",
     "art": "general-luno"
    },
    {
     "speaker": "Merus",
     "text": "Quien sea, conoce el valor de no ser visto.",
     "art": "merus"
    },
    {
     "speaker": "Saito",
     "text": "O protege algo que saldría perdiendo si lo vieran.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kai",
     "text": "Eso cambia la búsqueda. No buscamos un campeón. Buscamos un guardián.",
     "art": "kaito"
    },
    {
     "speaker": "Aka",
     "text": "Como Naraka, pero sin la mala leche.",
     "art": "aka"
    }
   ]
  },
  {
   "title": "Escena 3 — Cambiar el plan",
   "flashback": false,
   "lines": [
    {
     "speaker": "Saito",
     "text": "Nada de retos públicos ni de gritar su nombre en una plaza.",
     "art": "joven-saito"
    },
    {
     "speaker": "Rudo",
     "text": "Mi plan favorito, cancelado.",
     "art": "rudo"
    },
    {
     "speaker": "Yuna",
     "text": "Preguntad en gimnasios, puertos y pueblos. La gente recuerda a quien la ayudó.",
     "art": "yuna"
    },
    {
     "speaker": "Nailo",
     "text": "Y escuchad sin prisa. Los rumores verdaderos hablan bajito.",
     "art": "nailo"
    },
    {
     "speaker": "Lapis",
     "text": "Yo cruzo fechas: lecturas de ki, accidentes evitados y torneos sin ganador claro.",
     "art": "lapis"
    },
    {
     "speaker": "General Luno",
     "text": "Bien. Esto ya no es una cacería. Es una investigación.",
     "art": "general-luno"
    },
    {
     "speaker": "Saito",
     "text": "Y si lo encontramos... primero hablamos. Lo prometí.",
     "art": "joven-saito"
    },
    {
     "speaker": "Merus",
     "text": "La Tierra te está enseñando, Saito. Sigue así.",
     "art": "merus"
    }
   ]
  }
 ],
 "127": [
  {
   "title": "Escena 1 — El gimnasio de Yuna",
   "flashback": false,
   "lines": [
    {
     "speaker": "Yuna",
     "text": "Aquí entrena gente normal, Saito. Madres, bomberos, chavales que quieren dejar de tener miedo.",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "¿Y ninguno levanta un camión cuando nadie mira?",
     "art": "joven-saito"
    },
    {
     "speaker": "Yuna",
     "text": "Que yo sepa, no. Y si lo hiciera, le cobraría la cuota igual.",
     "art": "yuna"
    },
    {
     "speaker": "Kai",
     "text": "Los récords de la pared son de hace años. ¿Quién es ese de la marca sin nombre?",
     "art": "kaito"
    },
    {
     "speaker": "Yuna",
     "text": "Eso no es un récord. Es una broma de los veteranos: «el día que la barra se levantó sola».",
     "art": "yuna"
    },
    {
     "speaker": "Lapis",
     "text": "¿Sola?",
     "art": "lapis"
    },
    {
     "speaker": "Yuna",
     "text": "Hubo un accidente con una grúa fuera. Alguien sujetó la carga... y cuando miramos, ya no estaba.",
     "art": "yuna"
    }
   ]
  },
  {
   "title": "Escena 2 — Falsa pista",
   "flashback": false,
   "lines": [
    {
     "speaker": "Rudo",
     "text": "¡Lo tengo! Un tío en el puerto levanta contenedores con una mano.",
     "art": "rudo"
    },
    {
     "speaker": "Saito",
     "text": "Rudo, eso es una carretilla elevadora.",
     "art": "joven-saito"
    },
    {
     "speaker": "Rudo",
     "text": "Vale, pero la maneja con una confianza tremenda.",
     "art": "rudo"
    },
    {
     "speaker": "Lapis",
     "text": "Tres gimnasios, dos dojos y un circo. Nada que encaje con las fechas.",
     "art": "lapis"
    },
    {
     "speaker": "Kai",
     "text": "El circo ha estado bien, eso sí.",
     "art": "kaito"
    },
    {
     "speaker": "Aka",
     "text": "Dejad de buscar músculos. Buscad ausencias: quién falta en todas las fotos.",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "Mi madre ha dicho algo parecido. La barra que se levantó sola...",
     "art": "joven-saito"
    },
    {
     "speaker": "Rudo",
     "text": "¿Volvemos al gimnasio? Prometo no enamorarme de otra carretilla.",
     "art": "rudo"
    }
   ]
  },
  {
   "title": "Escena 3 — Yuna recuerda",
   "flashback": false,
   "lines": [
    {
     "speaker": "Yuna",
     "text": "Aquello de la grúa no fue lo único. Cuando yo aún competía, oí una historia en la costa.",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "¿Una historia de qué, mamá?",
     "art": "joven-saito"
    },
    {
     "speaker": "Yuna",
     "text": "De un pueblo que ya no sale en los mapas y de alguien que no quiso que lo llamaran héroe.",
     "art": "yuna"
    },
    {
     "speaker": "Kai",
     "text": "¿Nombre?",
     "art": "kaito"
    },
    {
     "speaker": "Yuna",
     "text": "Un nombre susurrado, como si decirlo alto trajera mala suerte.",
     "art": "yuna"
    },
    {
     "speaker": "Lapis",
     "text": "¿Lo tienes apuntado en algún sitio?",
     "art": "lapis"
    },
    {
     "speaker": "Yuna",
     "text": "No. Pero sé quién me lo contó. Y sé dónde entrenaba entonces.",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "Pues mañana vamos a oír ese susurro en persona.",
     "art": "joven-saito"
    }
   ]
  }
 ],
 "128": [
  {
   "title": "Escena 1 — El susurro de la costa",
   "flashback": false,
   "lines": [
    {
     "speaker": "Yuna",
     "text": "Era mi primer año de campeona. Viajábamos de pueblo en pueblo y en la costa nadie celebraba nada.",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "¿Por qué?",
     "art": "joven-saito"
    },
    {
     "speaker": "Yuna",
     "text": "Porque años atrás algo cayó del cielo sobre un pueblo cercano. No quedó casi nadie para contarlo.",
     "art": "yuna"
    },
    {
     "speaker": "Aka",
     "text": "Freezer. Glacier. Esa época dejó cicatrices por media galaxia.",
     "art": "aka"
    },
    {
     "speaker": "Yuna",
     "text": "La gente no hablaba de invasores. Hablaba de un chico que sobrevivió... y de que volvió distinto.",
     "art": "yuna"
    },
    {
     "speaker": "Kai",
     "text": "¿Distinto cómo?",
     "art": "kaito"
    },
    {
     "speaker": "Yuna",
     "text": "Fuerte. Callado. Y con un nombre que solo decían bajito: Kael.",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "Kael... ¿Solo eso? ¿Un nombre?",
     "art": "joven-saito"
    }
   ]
  },
  {
   "title": "Escena 2 — Rumor, no persona",
   "flashback": false,
   "lines": [
    {
     "speaker": "Yuna",
     "text": "Solo un rumor, Saito. Nadie me enseñó una foto. Nadie sabía dónde vivía.",
     "art": "yuna"
    },
    {
     "speaker": "Aka",
     "text": "Un superviviente que se esconde. Eso sí encaja con un ki que aparece y se retira.",
     "art": "aka"
    },
    {
     "speaker": "Nailo",
     "text": "Y con proteger sin quedarse al aplauso.",
     "art": "nailo"
    },
    {
     "speaker": "Saito",
     "text": "¿Crees que es él, mamá? ¿El terrícola más fuerte?",
     "art": "joven-saito"
    },
    {
     "speaker": "Yuna",
     "text": "Creo que es una pista, no una respuesta. No conviertas un susurro en un culpable.",
     "art": "yuna"
    },
    {
     "speaker": "Kai",
     "text": "Ni en un trofeo, Saito.",
     "art": "kaito"
    },
    {
     "speaker": "Saito",
     "text": "Vale. Rumor primero. Persona después. Si quiere.",
     "art": "joven-saito"
    }
   ]
  },
  {
   "title": "Escena 3 — Un nombre en un parte viejo",
   "flashback": false,
   "lines": [
    {
     "speaker": "General Luno",
     "text": "He buscado en los partes antiguos de la Patrulla. Ese nombre aparece una vez.",
     "art": "general-luno"
    },
    {
     "speaker": "Lapis",
     "text": "¿Una vez? ¿Con foto, dirección, algo?",
     "art": "lapis"
    },
    {
     "speaker": "General Luno",
     "text": "Con una nota: «No molestar. La zona se protege sola».",
     "art": "general-luno"
    },
    {
     "speaker": "Merus",
     "text": "Alguien en la Patrulla decidió mirar hacia otro lado.",
     "art": "merus"
    },
    {
     "speaker": "Saito",
     "text": "¿Quién firmó esa nota?",
     "art": "joven-saito"
    },
    {
     "speaker": "General Luno",
     "text": "La firma está borrada. O nunca existió.",
     "art": "general-luno"
    },
    {
     "speaker": "Aka",
     "text": "Entonces vamos a la costa. Y si Kael es solo un rumor, que el rumor nos lo diga a la cara.",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "Sin empujar, Aka. Lo prometimos.",
     "art": "joven-saito"
    }
   ]
  }
 ],
 "129": [
  {
   "title": "Escena 1 — Papeles y café frío",
   "flashback": false,
   "lines": [
    {
     "speaker": "General Luno",
     "text": "Informes, sellos, rutas... La galaxia se salva con puños, pero se mantiene con papeles.",
     "art": "general-luno"
    },
    {
     "speaker": "Saito",
     "text": "¿Duerme usted alguna vez, General?",
     "art": "joven-saito"
    },
    {
     "speaker": "General Luno",
     "text": "Duermo cuando la nave me deja. Y la nave es una gruñona.",
     "art": "general-luno"
    },
    {
     "speaker": "Merus",
     "text": "Luno lleva décadas sin tomarse un descanso de verdad.",
     "art": "merus"
    },
    {
     "speaker": "General Luno",
     "text": "Alguien tiene que cerrar los expedientes que otros dejan abiertos, Merus.",
     "art": "general-luno"
    },
    {
     "speaker": "Saito",
     "text": "¿Como el del terrícola más fuerte?",
     "art": "joven-saito"
    },
    {
     "speaker": "General Luno",
     "text": "Como ese. Y como otros que prefiero no recordar con café frío.",
     "art": "general-luno"
    }
   ]
  },
  {
   "title": "Escena 2 — Lo que aprendió patrullando",
   "flashback": true,
   "lines": [
    {
     "speaker": "General Luno",
     "text": "De joven creía que todo ki grande era una amenaza con patas.",
     "art": "general-luno"
    },
    {
     "speaker": "Merus",
     "text": "Y yo te repetía que primero se pregunta.",
     "art": "merus"
    },
    {
     "speaker": "General Luno",
     "text": "Una vez perseguí a un guardián de un planeta pequeño. Casi provoco la guerra que quería evitar.",
     "art": "general-luno"
    },
    {
     "speaker": "Saito",
     "text": "¿Qué pasó?",
     "art": "joven-saito"
    },
    {
     "speaker": "General Luno",
     "text": "Que el «monstruo» protegía a su gente de nosotros. Desde entonces, pregunto antes de apuntar.",
     "art": "general-luno"
    },
    {
     "speaker": "Merus",
     "text": "Por eso este encargo es tuyo, Saito. No queremos repetir errores viejos.",
     "art": "merus"
    },
    {
     "speaker": "General Luno",
     "text": "Estoy cansado, sí. Pero no tanto como para dejar de aprender.",
     "art": "general-luno"
    }
   ]
  },
  {
   "title": "Escena 3 — Confianza prestada",
   "flashback": false,
   "lines": [
    {
     "speaker": "Saito",
     "text": "¿Por qué confía en mí, General? Ni siquiera sé si ese Kael existe.",
     "art": "joven-saito"
    },
    {
     "speaker": "General Luno",
     "text": "Porque tu primera pregunta no fue «¿puedo ganarle?». Fue «¿y si no quiere?».",
     "art": "general-luno"
    },
    {
     "speaker": "Yuna",
     "text": "Eso lo ha aprendido en casa, que conste.",
     "art": "yuna"
    },
    {
     "speaker": "General Luno",
     "text": "Pues enhorabuena, campeona. Habéis criado a alguien que escucha.",
     "art": "general-luno"
    },
    {
     "speaker": "Saito",
     "text": "No se retire todavía, ¿vale? Aún nos queda costa por recorrer.",
     "art": "joven-saito"
    },
    {
     "speaker": "General Luno",
     "text": "Retirarme... Qué idea tan bonita y tan imposible.",
     "art": "general-luno"
    },
    {
     "speaker": "Merus",
     "text": "Descansa esta noche, Luno. Mañana la Tierra sigue ahí.",
     "art": "merus"
    },
    {
     "speaker": "General Luno",
     "text": "Vale. Pero si la nave ronca, la culpa es suya.",
     "art": "general-luno"
    }
   ]
  }
 ],
 "130": [
  {
   "title": "Escena 1 — Una señal lejana",
   "flashback": false,
   "lines": [
    {
     "speaker": "Lapis",
     "text": "Tenemos una señal en el borde del sistema. Grande, fría y muy educada.",
     "art": "lapis"
    },
    {
     "speaker": "Aka",
     "text": "Glacier.",
     "art": "aka"
    },
    {
     "speaker": "General Luno",
     "text": "Su flota pasa de largo. No viene a la Tierra.",
     "art": "general-luno"
    },
    {
     "speaker": "Saito",
     "text": "¿Seguro?",
     "art": "joven-saito"
    },
    {
     "speaker": "Merus",
     "text": "Seguro. Glacier sabe que este planeta ya no es un objetivo fácil.",
     "art": "merus"
    },
    {
     "speaker": "Aka",
     "text": "Que no se acerque. Hay cosas que no se olvidan aunque haya paz.",
     "art": "aka"
    },
    {
     "speaker": "Rudo",
     "text": "¿Le mandamos un mensaje? ¿«Hola, sigue tu camino»?",
     "art": "rudo"
    },
    {
     "speaker": "General Luno",
     "text": "Mejor no. Hay silencios que también son diplomacia.",
     "art": "general-luno"
    }
   ]
  },
  {
   "title": "Escena 2 — Glacier, en el espacio",
   "flashback": false,
   "lines": [
    {
     "speaker": "Glacier",
     "text": "Que conste en el registro: no cruzaremos el sector de la Tierra.",
     "art": "glacier"
    },
    {
     "speaker": "Glacier",
     "text": "No pido perdón. No busco redención. No necesito que me quieran.",
     "art": "glacier"
    },
    {
     "speaker": "Glacier",
     "text": "Mi imperio se mantiene con orden, no con disculpas.",
     "art": "glacier"
    },
    {
     "speaker": "Glacier",
     "text": "Pero tampoco soy un necio. Esa Tierra tiene guardianes... y memoria.",
     "art": "glacier"
    },
    {
     "speaker": "Glacier",
     "text": "Si algún día volvemos a vernos, que sea porque el universo lo exige. No por nostalgia.",
     "art": "glacier"
    },
    {
     "speaker": "Glacier",
     "text": "Seguid rumbo. Hay mundos que aún entienden lo que significa obedecer.",
     "art": "glacier"
    }
   ]
  },
  {
   "title": "Escena 3 — Lo que queda por proteger",
   "flashback": false,
   "lines": [
    {
     "speaker": "Aka",
     "text": "No pide perdón. Ni lo pedirá.",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "¿Y eso te enfada más que si lo pidiera?",
     "art": "joven-saito"
    },
    {
     "speaker": "Aka",
     "text": "Me enfada que el universo siga girando con él dentro.",
     "art": "aka"
    },
    {
     "speaker": "Nailo",
     "text": "Gira también con nosotros, Aka. Eso es lo que protegemos.",
     "art": "nailo"
    },
    {
     "speaker": "Kai",
     "text": "Y quizá con un tal Kael protegiendo su rincón sin que nadie lo sepa.",
     "art": "kaito"
    },
    {
     "speaker": "Lapis",
     "text": "Hablando de eso: lectura breve en la costa. Muy breve. Muy grande.",
     "art": "lapis"
    },
    {
     "speaker": "Saito",
     "text": "¿Ahora?",
     "art": "joven-saito"
    },
    {
     "speaker": "General Luno",
     "text": "Ahora, Saito. Y recuerda: primero se pregunta.",
     "art": "general-luno"
    },
    {
     "speaker": "Saito",
     "text": "Vale. Vamos a conocer un rumor... sin empujar.",
     "art": "joven-saito"
    }
   ]
  }
 ],
 "131": [
  {
   "title": "Escena 1 — El valle antes del hielo",
   "flashback": true,
   "lines": [
    {
     "speaker": "Narración",
     "text": "FLASHBACK. Años atrás, en un valle terrícola de casas bajas y campos verdes, un Kael niño cargaba agua sin quejarse y miraba el cielo como si el cielo le debiera una respuesta.",
     "arts": [
      "kael"
     ]
    },
    {
     "speaker": "Kael",
     "text": "Madre, hoy he terminado antes. Si me dejas, subo a la colina a entrenar hasta que anochezca.",
     "art": "kael"
    },
    {
     "speaker": "Madre de Kael",
     "text": "Entrenarás después de cenar. Y nada de mirar las estrellas como si fueran enemigas, Kael.",
     "art": "kael"
    },
    {
     "speaker": "Kael",
     "text": "No son enemigas. Es que a veces siento que algo se acerca y nadie más lo nota.",
     "art": "kael"
    },
    {
     "speaker": "Padre de Kael",
     "text": "Tienes buen oído para el peligro, hijo. Úsalo para cuidar a los tuyos, no para vivir con miedo.",
     "art": "kael"
    },
    {
     "speaker": "Kael",
     "text": "Eso haré. Este pueblo es mío. Nadie lo tocará mientras yo respire.",
     "art": "kael"
    }
   ]
  },
  {
   "title": "Escena 2 — Freezer y su hijo",
   "flashback": true,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Las naves bajaron sin avisar. No buscaban una guerra: buscaban un punto en un mapa, recursos y silencio. El escudo de Freezer brillaba en los cascos y, junto a él, el hielo de Glacier.",
     "arts": [
      "freezer",
      "glacier"
     ]
    },
    {
     "speaker": "Soldado de Glacier",
     "text": "Sector marcado. El príncipe Glacier quiere el valle vacío antes del amanecer.",
     "art": "glacier"
    },
    {
     "speaker": "Kael",
     "text": "¡Fuera de mi pueblo! ¡No os hemos hecho nada!",
     "art": "kael"
    },
    {
     "speaker": "Padre de Kael",
     "text": "¡Kael, corre a la cueva! ¡Protege a tu madre y no mires atrás!",
     "art": "kael"
    },
    {
     "speaker": "Kael",
     "text": "¡No! ¡Puedo pelear! ¡He entrenado para esto!",
     "art": "kael"
    },
    {
     "speaker": "Madre de Kael",
     "text": "Vive, Kael. Si hoy caemos, que quede alguien que recuerde cómo éramos.",
     "art": "kael"
    },
    {
     "speaker": "Narración",
     "text": "El hielo cubrió los tejados antes que el fuego. Cuando el ruido cesó, el valle seguía en el mapa, pero el pueblo ya no estaba.",
     "arts": [
      "glacier",
      "kael"
     ]
    }
   ]
  },
  {
   "title": "Escena 3 — Una mano enorme",
   "flashback": true,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Kael despertó entre ceniza fría, con los puños cerrados y la garganta rota de gritar nombres que ya no contestaban.",
     "art": "kael"
    },
    {
     "speaker": "Kael",
     "text": "Glacier… Freezer… Os encontraré. Aunque tarde toda la vida, os encontraré.",
     "art": "kael"
    },
    {
     "speaker": "Voz desconocida",
     "text": "La venganza te hará fuerte un día. Y vacío todos los demás.",
     "art": "jiren"
    },
    {
     "speaker": "Kael",
     "text": "¿Quién eres? ¿Por qué me miras así?",
     "art": "kael"
    },
    {
     "speaker": "Voz desconocida",
     "text": "Porque yo también fui un niño entre ruinas. Levántate, Kael. Si quieres proteger algo, primero aprende a no romperte.",
     "art": "jiren"
    },
    {
     "speaker": "Kael",
     "text": "Enséñame. No quiero ser débil nunca más.",
     "art": "kael"
    },
    {
     "speaker": "Narración",
     "text": "La mano que se tendió hacia Kael era enorme, firme y sin lástima. El niño la agarró como quien agarra un legado.",
     "arts": [
      "jiren",
      "kael"
     ]
    }
   ]
  }
 ],
 "132": [
  {
   "title": "Escena 1 — La regencia vigilada",
   "flashback": false,
   "lines": [
    {
     "speaker": "Merus",
     "text": "Zakuro, el consejo revisará cada decreto tuyo. Sin excepción.",
     "art": "merus"
    },
    {
     "speaker": "Zakuro",
     "text": "Qué honor. Un Kaioshin con niñera galáctica.",
     "art": "zakuro"
    },
    {
     "speaker": "Merus",
     "text": "Quisiste reinar sobre los universos. Ahora administras uno bajo vigilancia.",
     "art": "merus"
    },
    {
     "speaker": "Zakuro",
     "text": "Administrar. Qué palabra tan pequeña para alguien como yo.",
     "art": "zakuro"
    },
    {
     "speaker": "Saito",
     "text": "Firma el acuerdo de rutas y dejamos de discutir.",
     "art": "joven-saito"
    },
    {
     "speaker": "Zakuro",
     "text": "¿Y si firmo con la otra mano? ¿También lo revisaréis?",
     "art": "zakuro"
    },
    {
     "speaker": "Merus",
     "text": "Firma con la que quieras. El contenido es lo que importa.",
     "art": "merus"
    }
   ]
  },
  {
   "title": "Escena 2 — Una mano, otra intención",
   "flashback": false,
   "lines": [
    {
     "speaker": "Zakuro",
     "text": "Ahí tienes. Rutas seguras, impuestos justos, paz para todos.",
     "art": "zakuro"
    },
    {
     "speaker": "Aka",
     "text": "Has tardado mucho en escribir tres líneas, Zakuro.",
     "art": "aka"
    },
    {
     "speaker": "Zakuro",
     "text": "Caligrafía, querida Aka. Los dioses también tenemos estilo.",
     "art": "zakuro"
    },
    {
     "speaker": "Kai",
     "text": "O estabas pensando en otra cosa mientras firmabas.",
     "art": "kaito"
    },
    {
     "speaker": "Zakuro",
     "text": "Pienso en muchas cosas. Ninguna que puedas probar, Kai.",
     "art": "zakuro"
    },
    {
     "speaker": "Saito",
     "text": "Si preparas algo, lo sabremos antes de que muevas un dedo.",
     "art": "joven-saito"
    },
    {
     "speaker": "Zakuro",
     "text": "Tranquilo, héroe. Mis planes, si existen, son a muy largo plazo.",
     "art": "zakuro"
    },
    {
     "speaker": "Merus",
     "text": "Esa frase queda registrada, Zakuro.",
     "art": "merus"
    }
   ]
  },
  {
   "title": "Escena 3 — Sin invasión",
   "flashback": false,
   "lines": [
    {
     "speaker": "Nailo",
     "text": "¿Por qué no lo encerramos y acabamos con esto?",
     "art": "nailo"
    },
    {
     "speaker": "Merus",
     "text": "Porque su regencia mantiene estables doce sistemas. Por ahora.",
     "art": "merus"
    },
    {
     "speaker": "Zakuro",
     "text": "Escuchad al ángel. Soy útil. Qué humillante y qué cierto.",
     "art": "zakuro"
    },
    {
     "speaker": "Lapis",
     "text": "Útil no significa de fiar. Te estaré midiendo cada semana.",
     "art": "lapis"
    },
    {
     "speaker": "Zakuro",
     "text": "Mide lo que quieras, Lapis. No encontrarás ejércitos ni portales.",
     "art": "zakuro"
    },
    {
     "speaker": "Rudo",
     "text": "¿Y qué encontraremos si miramos dentro de ti?",
     "art": "rudo"
    },
    {
     "speaker": "Zakuro",
     "text": "Ambición dormida, Rudo. Dormida no es muerta, pero tampoco despierta.",
     "art": "zakuro"
    },
    {
     "speaker": "Saito",
     "text": "Pues que siga dormida. Es tu única opción.",
     "art": "joven-saito"
    }
   ]
  }
 ],
 "133": [
  {
   "title": "Escena 1 — El guardián en reparación",
   "flashback": false,
   "lines": [
    {
     "speaker": "Naraka",
     "text": "No toquéis ese núcleo. Aún no estoy... entero.",
     "art": "naraka"
    },
    {
     "speaker": "Nailo",
     "text": "Hermano, solo queremos ayudarte a repararte.",
     "art": "nailo"
    },
    {
     "speaker": "Naraka",
     "text": "Ayudar no es asimilar. No me fundiré con vuestro sistema.",
     "art": "naraka"
    },
    {
     "speaker": "Lapis",
     "text": "Nadie te pide que te fundas. Solo que no te apagues.",
     "art": "lapis"
    },
    {
     "speaker": "Naraka",
     "text": "Soy un guardián, no una pieza de repuesto de la Tierra.",
     "art": "naraka"
    },
    {
     "speaker": "Saito",
     "text": "Vale. Tú decides el ritmo. Nosotros solo sujetamos la luz.",
     "art": "joven-saito"
    },
    {
     "speaker": "Naraka",
     "text": "Eso... puedo aceptarlo. Sujetadla sin temblar.",
     "art": "naraka"
    }
   ]
  },
  {
   "title": "Escena 2 — Hermanos",
   "flashback": false,
   "lines": [
    {
     "speaker": "Nailo",
     "text": "Antes me enseñaste a escuchar las puertas antes de abrirlas.",
     "art": "nailo"
    },
    {
     "speaker": "Naraka",
     "text": "Y tú abrías igual. Siempre has sido un desastre, Nailo.",
     "art": "naraka"
    },
    {
     "speaker": "Nailo",
     "text": "Pero volvía. Eso también me lo enseñaste tú.",
     "art": "nailo"
    },
    {
     "speaker": "Aka",
     "text": "Naraka, si te reparas, ¿volverás a tu puesto?",
     "art": "aka"
    },
    {
     "speaker": "Naraka",
     "text": "Mi puesto ya no existe como antes. Tendré que inventarme otro.",
     "art": "naraka"
    },
    {
     "speaker": "Kai",
     "text": "Inventarse un sitio no está mal. Yo lo hago cada lunes.",
     "art": "kaito"
    },
    {
     "speaker": "Naraka",
     "text": "No compares tu desorden con mi deber, Kai.",
     "art": "naraka"
    },
    {
     "speaker": "Nailo",
     "text": "Déjalo, hermano. En el fondo te cae bien.",
     "art": "nailo"
    }
   ]
  },
  {
   "title": "Escena 3 — A su manera",
   "flashback": false,
   "lines": [
    {
     "speaker": "Rudo",
     "text": "He traído piezas del taller. Sin marcas, sin rastreadores.",
     "art": "rudo"
    },
    {
     "speaker": "Naraka",
     "text": "¿Por qué haces esto por un guardián roto, Rudo?",
     "art": "naraka"
    },
    {
     "speaker": "Rudo",
     "text": "Porque Nailo te quiere entero. Y porque sé lo que es que te quieran cambiar.",
     "art": "rudo"
    },
    {
     "speaker": "Naraka",
     "text": "Entonces repara conmigo, no sobre mí. Esa es la condición.",
     "art": "naraka"
    },
    {
     "speaker": "Lapis",
     "text": "Condición aceptada. Empiezo por el conducto izquierdo.",
     "art": "lapis"
    },
    {
     "speaker": "Saito",
     "text": "Cuando estés listo, eliges tú dónde guardar. Aquí o lejos.",
     "art": "joven-saito"
    },
    {
     "speaker": "Naraka",
     "text": "Quizá guarde esto. A mi manera. Sin asimilarme a nadie.",
     "art": "naraka"
    }
   ]
  }
 ],
 "134": [
  {
   "title": "Escena 1 — El santuario del legado",
   "flashback": false,
   "lines": [
    {
     "speaker": "General Luno",
     "text": "Este santuario guarda un legado antiguo. Glacier lo quiere intacto.",
     "art": "general-luno"
    },
    {
     "speaker": "Saito",
     "text": "Pues dile a Glacier que no va a tocar ni una piedra.",
     "art": "joven-saito"
    },
    {
     "speaker": "Aka",
     "text": "Saito, hay alguien sentado en la escalinata. Ni se ha movido.",
     "art": "aka"
    },
    {
     "speaker": "Kael",
     "text": "Largaos. Este lugar no es vuestro campo de batalla.",
     "art": "kael"
    },
    {
     "speaker": "General Luno",
     "text": "¿Quién eres tú para darme órdenes, miserable?",
     "art": "general-luno"
    },
    {
     "speaker": "Kael",
     "text": "Alguien que no se mete en vuestras guerras. Salvo aquí.",
     "art": "kael"
    },
    {
     "speaker": "Kai",
     "text": "¿Eso es una amenaza o una presentación?",
     "art": "kaito"
    }
   ]
  },
  {
   "title": "Escena 2 — Solo por el legado",
   "flashback": false,
   "lines": [
    {
     "speaker": "General Luno",
     "text": "Soldados, tomad el santuario. Al intruso, fuego libre.",
     "art": "general-luno"
    },
    {
     "speaker": "Kael",
     "text": "Te lo he advertido una vez. No habrá segunda.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "¡Cuidado, detrás de ti!",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "No necesito tu aviso, crío. Y no me debes nada.",
     "art": "kael"
    },
    {
     "speaker": "Nailo",
     "text": "Ha detenido tres disparos sin levantarse del escalón.",
     "art": "nailo"
    },
    {
     "speaker": "Kael",
     "text": "Este legado se protege. Lo demás, vuestro problema.",
     "art": "kael"
    },
    {
     "speaker": "General Luno",
     "text": "Retirada. Informaré a Glacier de este... obstáculo.",
     "art": "general-luno"
    },
    {
     "speaker": "Kael",
     "text": "Informa también de que sigo sin meterme. Que no me obligue.",
     "art": "kael"
    }
   ]
  },
  {
   "title": "Escena 3 — Sin nombre todavía",
   "flashback": false,
   "lines": [
    {
     "speaker": "Aka",
     "text": "Gracias por ayudarnos. Aunque digas que no era por nosotros.",
     "art": "aka"
    },
    {
     "speaker": "Kael",
     "text": "No era por vosotros. No lo conviertas en deuda.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "¿Cómo te llamas? Al menos dinos eso.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "Kael. Y ya es más de lo que suelo dar.",
     "art": "kael"
    },
    {
     "speaker": "Lapis",
     "text": "Tu energía no encaja con ningún registro que tenga.",
     "art": "lapis"
    },
    {
     "speaker": "Kael",
     "text": "Mejor. Los registros son para gente que quiere ser encontrada.",
     "art": "kael"
    },
    {
     "speaker": "Rudo",
     "text": "¿Y si Glacier vuelve con más naves?",
     "art": "rudo"
    },
    {
     "speaker": "Kael",
     "text": "Entonces volveré a sentarme en mi escalón. Nada más.",
     "art": "kael"
    }
   ]
  }
 ],
 "135": [
  {
   "title": "Escena 1 — De vuelta en la base",
   "flashback": false,
   "lines": [
    {
     "speaker": "Kai",
     "text": "Kael. Suena a nombre de villano de película mala.",
     "art": "kaito"
    },
    {
     "speaker": "Aka",
     "text": "No es su nombre lo que me preocupa. Es su mirada.",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "¿Lo conocías de antes, Aka?",
     "art": "joven-saito"
    },
    {
     "speaker": "Aka",
     "text": "No a él. Esa forma de mirar sí. Como quien ya perdió y decidió no perder más.",
     "art": "aka"
    },
    {
     "speaker": "Nailo",
     "text": "Yo también la vi. Tranquila por fuera, cerrada por dentro.",
     "art": "nailo"
    },
    {
     "speaker": "Lapis",
     "text": "Su pulso ni se alteró cuando dispararon. Eso no es normal.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "O es entrenamiento. Del de verdad, del que te cambia.",
     "art": "rudo"
    }
   ]
  },
  {
   "title": "Escena 2 — Lo que Aka sabe",
   "flashback": false,
   "lines": [
    {
     "speaker": "Saito",
     "text": "¿Crees que es un enemigo, Aka? Dilo claro.",
     "art": "joven-saito"
    },
    {
     "speaker": "Aka",
     "text": "Creo que es alguien orgulloso que no pide ayuda ni la ofrece.",
     "art": "aka"
    },
    {
     "speaker": "Kai",
     "text": "Tipo C-17, ¿no? Guapo, frío y a su bola.",
     "art": "kaito"
    },
    {
     "speaker": "Aka",
     "text": "Algo así, pero con una herida más vieja que la tuya, Kai.",
     "art": "aka"
    },
    {
     "speaker": "Kai",
     "text": "Oye, que yo también tengo traumas con estilo.",
     "art": "kaito"
    },
    {
     "speaker": "Nailo",
     "text": "Si quisiera hacernos daño, ya lo habría hecho en el santuario.",
     "art": "nailo"
    },
    {
     "speaker": "Aka",
     "text": "Exacto. Protegió el lugar y nos dejó ir. Eso dice mucho.",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "Dice que no está de nuestro lado. Solo del suyo.",
     "art": "joven-saito"
    }
   ]
  },
  {
   "title": "Escena 3 — Una pista",
   "flashback": false,
   "lines": [
    {
     "speaker": "Lapis",
     "text": "He revisado el santuario. El legado lleva siglos sellado.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "¿Y Kael lleva siglos guardándolo? No aparenta ni treinta.",
     "art": "rudo"
    },
    {
     "speaker": "Aka",
     "text": "Quizá no lo guarda desde siempre. Quizá se lo encargó alguien.",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "¿Alguien que le enseñó a no meterse?",
     "art": "joven-saito"
    },
    {
     "speaker": "Aka",
     "text": "O alguien que le enseñó cuándo sí meterse. Solo por lo que importa.",
     "art": "aka"
    },
    {
     "speaker": "Kai",
     "text": "Sea quien sea su maestro, debe de ser un hueso duro.",
     "art": "kaito"
    },
    {
     "speaker": "Nailo",
     "text": "No saquemos conclusiones. Observemos, como hace él.",
     "art": "nailo"
    }
   ]
  }
 ],
 "136": [
  {
   "title": "Escena 1 — Preguntas directas",
   "flashback": false,
   "lines": [
    {
     "speaker": "Kai",
     "text": "Vale, Kael, pregunta rápida: ¿de qué planeta eres?",
     "art": "kaito"
    },
    {
     "speaker": "Kael",
     "text": "De uno que ya no está en vuestros mapas.",
     "art": "kael"
    },
    {
     "speaker": "Kai",
     "text": "¿Y tu maestro? ¿Es fuerte? ¿Más que Saito?",
     "art": "kaito"
    },
    {
     "speaker": "Kael",
     "text": "Preguntas mal, Kai. Preguntas como quien colecciona datos.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "Kai, déjalo. No ha venido a que lo interroguemos.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kai",
     "text": "Solo quiero saber si podemos fiarnos de él.",
     "art": "kaito"
    },
    {
     "speaker": "Kael",
     "text": "No podéis. No soy de los vuestros. Fiaros de eso.",
     "art": "kael"
    }
   ]
  },
  {
   "title": "Escena 2 — La pregunta buena",
   "flashback": false,
   "lines": [
    {
     "speaker": "Aka",
     "text": "¿Qué proteges exactamente en ese santuario, Kael?",
     "art": "aka"
    },
    {
     "speaker": "Kael",
     "text": "Un legado. Algo que alguien dejó para quien lo merezca.",
     "art": "kael"
    },
    {
     "speaker": "Aka",
     "text": "¿Y tú decides quién lo merece?",
     "art": "aka"
    },
    {
     "speaker": "Kael",
     "text": "No. Yo solo evito que lo roben los que seguro que no.",
     "art": "kael"
    },
    {
     "speaker": "Nailo",
     "text": "Eso es más honesto que la mitad de los guardianes que conozco.",
     "art": "nailo"
    },
    {
     "speaker": "Kai",
     "text": "Vale, esa pregunta era mejor que las mías. Lo admito.",
     "art": "kaito"
    },
    {
     "speaker": "Kael",
     "text": "Aprende a preguntar, Kai. O aprende a callar. Ambas sirven.",
     "art": "kael"
    },
    {
     "speaker": "Kai",
     "text": "Apuntado. Callar me cuesta más, aviso.",
     "art": "kaito"
    }
   ]
  },
  {
   "title": "Escena 3 — Orgullo",
   "flashback": false,
   "lines": [
    {
     "speaker": "Lapis",
     "text": "¿Necesitas suministros? Podemos dejarte comida y agua.",
     "art": "lapis"
    },
    {
     "speaker": "Kael",
     "text": "No necesito nada vuestro, Lapis. Gracias, supongo.",
     "art": "kael"
    },
    {
     "speaker": "Rudo",
     "text": "Ese «supongo» te ha costado, ¿eh?",
     "art": "rudo"
    },
    {
     "speaker": "Kael",
     "text": "El orgullo cuesta menos que deber favores, Rudo.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "No todo favor es una cadena, Kael.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "Para mí sí, Saito. Por eso no acepto ninguno.",
     "art": "kael"
    },
    {
     "speaker": "Aka",
     "text": "Dejémosle su escalón. Ya nos ha dado más de lo que quería.",
     "art": "aka"
    }
   ]
  }
 ],
 "137": [
  {
   "title": "Escena 1 — Mediciones",
   "flashback": false,
   "lines": [
    {
     "speaker": "Lapis",
     "text": "Kael, tu energía sube y baja sin patrón. Como si la contuvieras.",
     "art": "lapis"
    },
    {
     "speaker": "Kael",
     "text": "La contengo. ¿Algún problema con eso, Lapis?",
     "art": "kael"
    },
    {
     "speaker": "Lapis",
     "text": "Ninguno. Solo que contener tanto cansa. Lo sé por experiencia.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "Lapis mide números. Yo mido otra cosa, Kael.",
     "art": "rudo"
    },
    {
     "speaker": "Kael",
     "text": "¿Y qué mides tú, Rudo? ¿Buenas intenciones?",
     "art": "kael"
    },
    {
     "speaker": "Rudo",
     "text": "Mido cuándo alguien protege algo porque se lo debe a un muerto.",
     "art": "rudo"
    },
    {
     "speaker": "Kael",
     "text": "...Ten cuidado con lo que entiendes en voz alta.",
     "art": "kael"
    }
   ]
  },
  {
   "title": "Escena 2 — El pueblo perdido",
   "flashback": false,
   "lines": [
    {
     "speaker": "Saito",
     "text": "Kael, ¿Glacier tuvo algo que ver con tu pueblo?",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "Freezer primero. Glacier después, recogiendo las cenizas.",
     "art": "kael"
    },
    {
     "speaker": "Aka",
     "text": "Lo siento, Kael. De verdad.",
     "art": "aka"
    },
    {
     "speaker": "Kael",
     "text": "No lo sientas. Podría matar a Glacier si quisiera. Lo sé.",
     "art": "kael"
    },
    {
     "speaker": "Kai",
     "text": "¿Y por qué no lo haces? ¡Sería lo justo!",
     "art": "kaito"
    },
    {
     "speaker": "Kael",
     "text": "Porque me entrenaron para proteger, no para vengarme.",
     "art": "kael"
    },
    {
     "speaker": "Nailo",
     "text": "Eso... es exactamente lo que te diría un maestro de verdad.",
     "art": "nailo"
    },
    {
     "speaker": "Kael",
     "text": "No hables de mi maestro, Nailo. No le conoces.",
     "art": "kael"
    }
   ]
  },
  {
   "title": "Escena 3 — Entender sin invadir",
   "flashback": false,
   "lines": [
    {
     "speaker": "Rudo",
     "text": "No te pedimos que te unas, Kael. Solo que no nos odies.",
     "art": "rudo"
    },
    {
     "speaker": "Kael",
     "text": "No os odio, Rudo. Simplemente no me meto.",
     "art": "kael"
    },
    {
     "speaker": "Lapis",
     "text": "Dejaré el sensor apagado cuando pase por aquí. Palabra.",
     "art": "lapis"
    },
    {
     "speaker": "Kael",
     "text": "Eso es lo más decente que me han ofrecido en años, Lapis.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "Si un día el legado te necesita y no puedes solo, llámanos.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "No llamaré, Saito. Pero... gracias por decirlo.",
     "art": "kael"
    },
    {
     "speaker": "Aka",
     "text": "Vámonos. Entender a alguien también es saber irse a tiempo.",
     "art": "aka"
    }
   ]
  }
 ],
 "138": [
  {
   "title": "Escena 1 — El reto",
   "flashback": false,
   "lines": [
    {
     "speaker": "Saito",
     "text": "Kael, quiero medirme contigo. Un combate limpio, sin legado de por medio.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "No.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "¿Solo «no»? Ni siquiera lo has pensado.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "Lo he pensado antes de que terminaras la frase, Saito.",
     "art": "kael"
    },
    {
     "speaker": "Kai",
     "text": "Venga, hombre, un asalto. Todos queremos verlo.",
     "art": "kaito"
    },
    {
     "speaker": "Kael",
     "text": "Vosotros queréis espectáculo. Yo no soy vuestro espectáculo.",
     "art": "kael"
    },
    {
     "speaker": "Aka",
     "text": "Saito, no insistas. Te ha dado su respuesta.",
     "art": "aka"
    }
   ]
  },
  {
   "title": "Escena 2 — Por qué no",
   "flashback": false,
   "lines": [
    {
     "speaker": "Saito",
     "text": "¿Es porque crees que me ganarías fácil? ¿Orgullo?",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "Es porque no peleo para medir egos, ni el tuyo ni el mío.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "Yo no busco ego. Busco saber si estoy listo para Glacier.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "Entonces entrena para proteger a los tuyos, no para ganarme a mí.",
     "art": "kael"
    },
    {
     "speaker": "Nailo",
     "text": "Tiene razón, Saito. Medirte con él no te prepara para nada.",
     "art": "nailo"
    },
    {
     "speaker": "Saito",
     "text": "Lo sé. Pero me frustra no saber dónde estoy.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "Estás donde tienes que estar si sigues protegiendo. Créeme.",
     "art": "kael"
    },
    {
     "speaker": "Rudo",
     "text": "Eso ha sonado casi a consejo, Kael.",
     "art": "rudo"
    }
   ]
  },
  {
   "title": "Escena 3 — Respeto",
   "flashback": false,
   "lines": [
    {
     "speaker": "Kael",
     "text": "Si un día el legado peligra de verdad, pelearé a vuestro lado.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "¿Solo entonces? ¿Ni un minuto antes?",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "Solo entonces, Saito. Es mi norma y no la rompo.",
     "art": "kael"
    },
    {
     "speaker": "Aka",
     "text": "La respetamos, Kael. Aunque nos cueste entenderla.",
     "art": "aka"
    },
    {
     "speaker": "Kai",
     "text": "Vale, sin combate. Pero un día me enseñas ese bloqueo, ¿eh?",
     "art": "kaito"
    },
    {
     "speaker": "Kael",
     "text": "No, Kai. Pero pregunta mejor y quizá te responda algo.",
     "art": "kael"
    },
    {
     "speaker": "Lapis",
     "text": "Progreso: hoy Kael ha hablado más que en toda la semana.",
     "art": "lapis"
    }
   ]
  }
 ],
 "139": [
  {
   "title": "Escena 1 — Entrenamiento en la Tierra",
   "flashback": false,
   "lines": [
    {
     "speaker": "Yuna",
     "text": "¡Saito, baja de ahí! Que la cena no se calienta sola.",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "¡Un minuto más, abuela! Estoy probando una guardia nueva.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kameshi",
     "text": "Guardia nueva, dice. La misma que te enseñé con diez años.",
     "art": "kameshi"
    },
    {
     "speaker": "Aka",
     "text": "Maestro Kameshi, ¿de verdad entrenaba así de niño?",
     "art": "aka"
    },
    {
     "speaker": "Kameshi",
     "text": "Peor. Lloraba, se caía y volvía a subir. Como ahora.",
     "art": "kameshi"
    },
    {
     "speaker": "Kai",
     "text": "Eso me consuela mucho, maestro. Gracias.",
     "art": "kaito"
    },
    {
     "speaker": "Nailo",
     "text": "La Tierra entrena a su manera: comiendo, riendo y repitiendo.",
     "art": "nailo"
    }
   ]
  },
  {
   "title": "Escena 2 — Lo que se protege",
   "flashback": false,
   "lines": [
    {
     "speaker": "Lapis",
     "text": "He calculado vuestro progreso. Todos habéis mejorado un doce por ciento.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "¿Y el otro ochenta y ocho, Lapis?",
     "art": "rudo"
    },
    {
     "speaker": "Lapis",
     "text": "Es lo que aún nos falta si Glacier rompe la tregua.",
     "art": "lapis"
    },
    {
     "speaker": "Saito",
     "text": "Pues a entrenar ese ochenta y ocho. Sin prisa, pero sin pausa.",
     "art": "joven-saito"
    },
    {
     "speaker": "Aka",
     "text": "Entrenamos para proteger esto, no para presumir ante Kael.",
     "art": "aka"
    },
    {
     "speaker": "Kai",
     "text": "Vale, vale. Aunque un poquito de presumir tampoco mata.",
     "art": "kaito"
    },
    {
     "speaker": "Kameshi",
     "text": "Presumir no mata, Kai. Distraerse sí. A la colina, todos.",
     "art": "kameshi"
    },
    {
     "speaker": "Yuna",
     "text": "Y a la vuelta, cena caliente. Eso también es entrenamiento.",
     "art": "yuna"
    }
   ]
  },
  {
   "title": "Escena 3 — Señal lejana",
   "flashback": false,
   "lines": [
    {
     "speaker": "Merus",
     "text": "Saito, Zakuro ha firmado tres decretos más. Todos correctos.",
     "art": "merus"
    },
    {
     "speaker": "Saito",
     "text": "¿Y eso te preocupa o te tranquiliza, Merus?",
     "art": "joven-saito"
    },
    {
     "speaker": "Merus",
     "text": "Ambas cosas. Un Zakuro correcto es un Zakuro que espera.",
     "art": "merus"
    },
    {
     "speaker": "Naraka",
     "text": "Mi reparación avanza. Pronto guardaré a mi manera.",
     "art": "naraka"
    },
    {
     "speaker": "Nailo",
     "text": "Eso es, hermano. Sin prisa y sin asimilarte.",
     "art": "nailo"
    },
    {
     "speaker": "Aka",
     "text": "Y Kael sigue en su escalón, sin meterse. Como siempre.",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "Que siga así. Nosotros a lo nuestro: proteger la Tierra.",
     "art": "joven-saito"
    }
   ]
  }
 ],
 "140": [
  {
   "title": "Escena 1 — El borde del sistema",
   "flashback": false,
   "lines": [
    {
     "speaker": "Glacier",
     "text": "General Luno, ¿ese Kael sigue sentado en su santuario?",
     "art": "glacier"
    },
    {
     "speaker": "General Luno",
     "text": "Sí, señor. No se mete en nada salvo en el legado.",
     "art": "general-luno"
    },
    {
     "speaker": "Glacier",
     "text": "Un hombre que podría matarme y elige no hacerlo. Interesante.",
     "art": "glacier"
    },
    {
     "speaker": "Freezer",
     "text": "No te fíes de los que eligen no matar, Glacier. Suelen cambiar de idea.",
     "art": "freezer"
    },
    {
     "speaker": "Glacier",
     "text": "Freezer, tu sombra ya no manda aquí. Yo decido la tregua.",
     "art": "glacier"
    },
    {
     "speaker": "General Luno",
     "text": "La tregua con la Tierra se mantiene, señor. Por ahora.",
     "art": "general-luno"
    },
    {
     "speaker": "Glacier",
     "text": "Por ahora. Que Saito lo recuerde cada mañana.",
     "art": "glacier"
    }
   ]
  },
  {
   "title": "Escena 2 — Tregua sin perdón",
   "flashback": false,
   "lines": [
    {
     "speaker": "Saito",
     "text": "Glacier está en el borde del sistema. Ni entra ni se va.",
     "art": "joven-saito"
    },
    {
     "speaker": "Aka",
     "text": "Es su forma de decir que la tregua es suya, no nuestra.",
     "art": "aka"
    },
    {
     "speaker": "Kai",
     "text": "Pues que se quede en el borde. Aquí no se le ha perdonado nada.",
     "art": "kaito"
    },
    {
     "speaker": "Nailo",
     "text": "Tregua no es perdón, Kai. Es solo tiempo para prepararnos.",
     "art": "nailo"
    },
    {
     "speaker": "Lapis",
     "text": "Sus naves no cargan armas. Pero tampoco apagan motores.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "Como Kael en su escalón. Todos esperando algo.",
     "art": "rudo"
    },
    {
     "speaker": "Saito",
     "text": "Nosotros no esperamos. Protegemos. Es distinto.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "Bien dicho, Saito. Aunque no me meta, lo he oído.",
     "art": "kael"
    }
   ]
  },
  {
   "title": "Escena 3 — Lo que viene",
   "flashback": false,
   "lines": [
    {
     "speaker": "Glacier",
     "text": "Dile a Saito que no he venido a pedir perdón, Luno.",
     "art": "glacier"
    },
    {
     "speaker": "General Luno",
     "text": "¿Y a qué ha venido, señor? Si puedo preguntar.",
     "art": "general-luno"
    },
    {
     "speaker": "Glacier",
     "text": "A recordarles que el espacio también tiene memoria.",
     "art": "glacier"
    },
    {
     "speaker": "Saito",
     "text": "Recibido, Glacier. La Tierra también recuerda. Y entrena.",
     "art": "joven-saito"
    },
    {
     "speaker": "Aka",
     "text": "No caeremos en su provocación. Hoy no.",
     "art": "aka"
    },
    {
     "speaker": "Zakuro",
     "text": "Qué bonito, todos tan contenidos. Yo también espero, ¿sabéis?",
     "art": "zakuro"
    },
    {
     "speaker": "Merus",
     "text": "Zakuro, vuelve a tu despacho vigilado. Ahora.",
     "art": "merus"
    },
    {
     "speaker": "Saito",
     "text": "Que esperen ellos. Nosotros seguimos protegiendo lo nuestro.",
     "art": "joven-saito"
    }
   ]
  }
 ],
 "141": [
  {
   "flashback": false,
   "lines": [
    {
     "art": "joven-saito",
     "speaker": "Saito",
     "text": "Kael, llevamos días siguiéndote y todavía no sé quién te enseñó a pelear así."
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "Porque no era asunto vuestro. Pero habéis llegado hasta aquí sin rendiros, y eso merece una respuesta."
    },
    {
     "art": "aka",
     "speaker": "Aka",
     "text": "Pues suéltala ya, que Saito se pone insoportable cuando se queda con la intriga."
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "Mi maestro se llama Jiren."
    },
    {
     "art": "kaito",
     "speaker": "Kai",
     "text": "¿Jiren? ¿El Jiren de verdad? ¿El del Universo 11?"
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "El mismo. Sigue vivo, sigue entrenando y sigue sin tener paciencia para los débiles que se quejan."
    },
    {
     "art": "joven-saito",
     "speaker": "Saito",
     "text": "¿Un terrícola entrenado por Jiren? Eso explica que ni siquiera te hayamos visto sudar."
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "No me entrenó por mi fuerza, Saito. Me entrenó por lo que había perdido."
    }
   ],
   "title": "Escena 1 — Un nombre que pesa"
  },
  {
   "flashback": true,
   "lines": [
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "Cuando era pequeño, mi pueblo ardió. Freezer dio la orden y Glacier la cumplió sin pestañear."
    },
    {
     "art": "jiren",
     "speaker": "Jiren",
     "text": "Levántate. Si te quedas entre las cenizas, las cenizas decidirán por ti."
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "¡No me queda nadie! ¡No me queda nada!"
    },
    {
     "art": "jiren",
     "speaker": "Jiren",
     "text": "Te queda tu vida. Yo también perdí mi pueblo de niño, y sé lo que hace ese vacío por dentro."
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "¿Por eso me has salvado? ¿Porque te recuerdo a ti?"
    },
    {
     "art": "jiren",
     "speaker": "Jiren",
     "text": "Porque me recuerdas a mí antes de aprender. No dejaré que el odio sea tu único maestro."
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "Enséñame a ser fuerte. Tan fuerte que nadie vuelva a quitarme nada."
    },
    {
     "art": "jiren",
     "speaker": "Jiren",
     "text": "Te enseñaré algo más difícil: a proteger sin convertirte en lo que destruyó tu hogar."
    }
   ],
   "title": "Escena 2 — El niño entre cenizas"
  },
  {
   "flashback": false,
   "lines": [
    {
     "art": "lapis",
     "speaker": "Lapis",
     "text": "Jiren te vio a ti y se vio a sí mismo. Por eso no pudo mirar hacia otro lado."
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "Me dio disciplina, un camino y una deuda que no se paga con palabras."
    },
    {
     "art": "rudo",
     "speaker": "Rudo",
     "text": "Vale, vale. ¿Y por qué te escondes aquí, lejos de todo el mundo?"
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "No me escondo. Guardo lo que mi maestro dejó en mis manos."
    },
    {
     "art": "nailo",
     "speaker": "Nailo",
     "text": "¿Qué dejó exactamente, Kael?"
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "Hay cosas que aún no puedo contaros. Ni siquiera a vosotros."
    },
    {
     "art": "joven-saito",
     "speaker": "Saito",
     "text": "¿No puedes o no quieres?"
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "Cuando llegue el momento, lo entenderás. Hasta entonces, no me preguntes otra vez."
    }
   ],
   "title": "Escena 3 — Lo que Kael no cuenta"
  }
 ],
 "142": [
  {
   "flashback": false,
   "lines": [
    {
     "art": "joven-saito",
     "speaker": "Saito",
     "text": "Si Glacier destruyó tu pueblo, ¿por qué no vas a por él? Con tu fuerza podrías."
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "Podría encontrarlo. Podría matarlo. No te voy a mentir en eso."
    },
    {
     "art": "aka",
     "speaker": "Aka",
     "text": "¿Y qué te frena? Porque yo, en tu lugar, ya estaría volando hacia allí."
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "Me frena lo que Jiren me enseñó cada día durante años."
    },
    {
     "art": "kaito",
     "speaker": "Kai",
     "text": "¿Que la venganza no devuelve a los muertos?"
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "Que un puño guiado por venganza siempre acaba golpeando a quien no debe."
    },
    {
     "art": "joven-saito",
     "speaker": "Saito",
     "text": "Pero Glacier sigue libre. ¿Eso es justicia para ti?"
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "No. Es una herida abierta. Y aun así, no pienso vivir solo para cerrarla con sangre."
    }
   ],
   "title": "Escena 1 — La pregunta de Saito"
  },
  {
   "flashback": false,
   "lines": [
    {
     "art": "glacier",
     "speaker": "Glacier",
     "text": "Freezer cayó, Morgana cayó, y sin embargo todos siguen pronunciando mi nombre con miedo."
    },
    {
     "art": "glacier",
     "speaker": "Glacier",
     "text": "Que lo pronuncien. El miedo también es una forma de obediencia."
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "Glacier cree que el universo le pertenece porque nadie se lo ha quitado de las manos."
    },
    {
     "art": "lapis",
     "speaker": "Lapis",
     "text": "¿Y si un día viene a la Tierra?"
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "Entonces me encontrará delante. No por mi pueblo. Por la gente que vive ahora."
    },
    {
     "art": "rudo",
     "speaker": "Rudo",
     "text": "Eso suena muy noble, pero también suena a que esperas a que sea tarde."
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "Proteger no es esperar, Rudo. Es estar preparado sin dejar que el pasado te gobierne."
    }
   ],
   "title": "Escena 2 — Glacier, lejos de la Tierra"
  },
  {
   "flashback": true,
   "lines": [
    {
     "art": "jiren",
     "speaker": "Jiren",
     "text": "Otra vez. Tu golpe busca castigar, no defender. Por eso llega tarde."
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "¡Quiero que paguen por lo que hicieron!"
    },
    {
     "art": "jiren",
     "speaker": "Jiren",
     "text": "Y yo quiero que vivas. La venganza te dará un día de satisfacción y te robará todos los demás."
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "¿Entonces olvido a mi pueblo?"
    },
    {
     "art": "jiren",
     "speaker": "Jiren",
     "text": "Nunca. Lo honras protegiendo a otros como nadie os protegió a vosotros."
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "Proteger, no vengar. Lo repetiré hasta que me salga solo."
    },
    {
     "art": "joven-saito",
     "speaker": "Saito",
     "text": "Ahora entiendo por qué no te unes a nadie, Kael. Tu bandera es esa frase."
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "Mi bandera es la gente que aún puede salvarse. Lo demás es ruido."
    }
   ],
   "title": "Escena 3 — La lección de Jiren"
  }
 ],
 "143": [
  {
   "flashback": false,
   "lines": [
    {
     "art": "zakuro",
     "speaker": "Zakuro",
     "text": "Una corona sin trono sigue siendo una corona, si todos aprenden a inclinarse."
    },
    {
     "art": "zakuro",
     "speaker": "Zakuro",
     "text": "Los Kaioshin observan, aconsejan, esperan. Yo nací para algo más que esperar."
    },
    {
     "art": "merus",
     "speaker": "Merus",
     "text": "Zakuro lleva tiempo moviendo piezas sin mostrar la mano. Eso me preocupa más que un ataque directo."
    },
    {
     "art": "general-luno",
     "speaker": "General Luno",
     "text": "Un Kaioshin que quiso reinar y aprendió a sonreír. Mala combinación, Merus."
    },
    {
     "art": "merus",
     "speaker": "Merus",
     "text": "Por ahora solo son favores, promesas y puertas que se abren donde no deberían."
    },
    {
     "art": "general-luno",
     "speaker": "General Luno",
     "text": "Pues vigilaremos cada puerta. Y que Saito y los suyos no bajen la guardia."
    },
    {
     "art": "zakuro",
     "speaker": "Zakuro",
     "text": "Vigilad, sí. La paciencia también es una forma de poder, y yo tengo siglos de sobra."
    }
   ],
   "title": "Escena 1 — El Kaioshin paciente"
  },
  {
   "flashback": false,
   "lines": [
    {
     "art": "zakuro",
     "speaker": "Zakuro",
     "text": "No necesito un ejército hoy. Necesito que mañana todos crean que me necesitan a mí."
    },
    {
     "art": "zakuro",
     "speaker": "Zakuro",
     "text": "Un terrícola más fuerte que nadie, un guardián en su puerta, un sello que nadie mira..."
    },
    {
     "art": "zakuro",
     "speaker": "Zakuro",
     "text": "Todo encaja si se coloca en el orden correcto y se deja madurar."
    },
    {
     "art": "merus",
     "speaker": "Merus",
     "text": "¿Has oído eso? Ha mencionado el sello como quien habla del tiempo."
    },
    {
     "art": "general-luno",
     "speaker": "General Luno",
     "text": "Lo he oído. Y no me gusta ni un pelo, pero sin pruebas no podemos acusar a un Kaioshin."
    },
    {
     "art": "zakuro",
     "speaker": "Zakuro",
     "text": "Sin pruebas, sin prisa y sin ruido. Así se construye un reinado que nadie ve venir."
    },
    {
     "art": "zakuro",
     "speaker": "Zakuro",
     "text": "Que los héroes celebren su paz. Yo celebraré cuando la paz necesite un rey."
    }
   ],
   "title": "Escena 2 — Semillas para mañana"
  },
  {
   "flashback": false,
   "lines": [
    {
     "art": "merus",
     "speaker": "Merus",
     "text": "Saito, no os llamo por Kael. Os llamo por Zakuro."
    },
    {
     "art": "joven-saito",
     "speaker": "Saito",
     "text": "¿El Kaioshin que quería reinar? Pensaba que eso había quedado atrás."
    },
    {
     "art": "general-luno",
     "speaker": "General Luno",
     "text": "Quien quiere una corona no la olvida, muchacho. Solo aprende a esconder las manos."
    },
    {
     "art": "aka",
     "speaker": "Aka",
     "text": "Genial. Otro que sonríe mientras prepara algo. Me encantan estos tipos."
    },
    {
     "art": "nailo",
     "speaker": "Nailo",
     "text": "Si Zakuro mira hacia alguna puerta, mi hermano Naraka debería saberlo."
    },
    {
     "art": "merus",
     "speaker": "Merus",
     "text": "Avisadle, pero sin alarmar a nadie. Todavía no sabemos qué planea."
    },
    {
     "art": "joven-saito",
     "speaker": "Saito",
     "text": "Vale. Kael, Zakuro, Naraka... La Tierra está en paz, pero todo el mundo guarda algo."
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "Bienvenido a la paz de verdad, Saito. Es el momento en el que más hay que vigilar."
    }
   ],
   "title": "Escena 3 — Aviso entre amigos"
  }
 ],
 "144": [
  {
   "flashback": false,
   "lines": [
    {
     "art": "naraka",
     "speaker": "Naraka",
     "text": "Nadie cruza esta puerta sin mi permiso. Nadie. Ni dioses, ni reyes, ni curiosos."
    },
    {
     "art": "nailo",
     "speaker": "Nailo",
     "text": "Hermano, soy yo. ¿También vas a pedirme permiso para darte un abrazo?"
    },
    {
     "art": "naraka",
     "speaker": "Naraka",
     "text": "A ti te dejo pasar, Nailo. Pero solo porque sé que no traes problemas... casi nunca."
    },
    {
     "art": "joven-saito",
     "speaker": "Saito",
     "text": "Naraka, Merus cree que Zakuro está tramando algo y que puede mirar hacia aquí."
    },
    {
     "art": "naraka",
     "speaker": "Naraka",
     "text": "Que mire. Mirar no abre puertas. Y esta puerta tiene guardián."
    },
    {
     "art": "lapis",
     "speaker": "Lapis",
     "text": "¿No te cansas de estar aquí solo, día tras día?"
    },
    {
     "art": "naraka",
     "speaker": "Naraka",
     "text": "Alguien tiene que quedarse cuando los demás celebran. Ese alguien soy yo."
    }
   ],
   "title": "Escena 1 — El guardián"
  },
  {
   "flashback": false,
   "lines": [
    {
     "art": "nailo",
     "speaker": "Nailo",
     "text": "De pequeños soñabas con viajar. Y ahora no te mueves de este sitio ni para comer."
    },
    {
     "art": "naraka",
     "speaker": "Naraka",
     "text": "De pequeños no sabíamos lo que había al otro lado. Ahora sí lo sé."
    },
    {
     "art": "nailo",
     "speaker": "Nailo",
     "text": "¿Y no te da miedo quedarte aquí para siempre?"
    },
    {
     "art": "naraka",
     "speaker": "Naraka",
     "text": "Me da más miedo que un día no haya nadie guardando. Eso sí que sería el fin."
    },
    {
     "art": "nailo",
     "speaker": "Nailo",
     "text": "Pues no estarás solo. Vendré más a menudo, aunque me eches a patadas."
    },
    {
     "art": "naraka",
     "speaker": "Naraka",
     "text": "Trae comida de la Tierra la próxima vez y a lo mejor no te echo."
    },
    {
     "art": "rudo",
     "speaker": "Rudo",
     "text": "¡Eso es! Hasta el guardián más serio se ablanda con un buen bocadillo."
    },
    {
     "art": "naraka",
     "speaker": "Naraka",
     "text": "No te pases, Rudo. La puerta sigue cerrada y mi paciencia también tiene límite."
    }
   ],
   "title": "Escena 2 — Hermanos"
  },
  {
   "flashback": false,
   "lines": [
    {
     "art": "naraka",
     "speaker": "Naraka",
     "text": "Esperad. ¿Habéis oído eso?"
    },
    {
     "art": "kaito",
     "speaker": "Kai",
     "text": "¿El qué? Yo solo oigo el viento y a Rudo respirando como un fuelle."
    },
    {
     "art": "naraka",
     "speaker": "Naraka",
     "text": "Un crujido. Lejano, como hielo que se parte en algún sitio que no se ve."
    },
    {
     "art": "joven-saito",
     "speaker": "Saito",
     "text": "¿La puerta?"
    },
    {
     "art": "naraka",
     "speaker": "Naraka",
     "text": "La puerta está firme. Lo que cruje está más lejos... y eso me gusta aún menos."
    },
    {
     "art": "nailo",
     "speaker": "Nailo",
     "text": "Hermano, si algo pasa, avísanos. No cargues con todo tú solo."
    },
    {
     "art": "naraka",
     "speaker": "Naraka",
     "text": "Os avisaré. Pero mientras yo esté aquí, nadie pasa. Esa es mi palabra."
    }
   ],
   "title": "Escena 3 — Un crujido lejano"
  }
 ],
 "145": [
  {
   "flashback": false,
   "lines": [
    {
     "art": "yuna",
     "speaker": "Yuna",
     "text": "Siéntate un rato, {hero}. Llevas todo el día con la cabeza en otra parte."
    },
    {
     "art": "hero-ssj4-lb",
     "speaker": "{hero}",
     "text": "Es que mañana Saito se mide con Kael, y no dejo de darle vueltas."
    },
    {
     "art": "yuna",
     "speaker": "Yuna",
     "text": "Saito ya no es un niño. Ha aprendido de ti y de {padre}, y sabrá cuidarse."
    },
    {
     "art": "hero-ssj4-lb",
     "speaker": "{hero}",
     "text": "Lo sé. Pero verle crecer tan deprisa me deja sin palabras a veces."
    },
    {
     "art": "yuna",
     "speaker": "Yuna",
     "text": "Pues come algo y descansa. Mañana habrá tiempo de preocuparse con el estómago lleno."
    },
    {
     "art": "hero-ssj4-lb",
     "speaker": "{hero}",
     "text": "Vale, vale. En esta casa mandas tú, y {padre} diría exactamente lo mismo."
    },
    {
     "art": "yuna",
     "speaker": "Yuna",
     "text": "Exacto. Y si Saito vuelve con un ojo morado, le curamos y le regañamos, en ese orden."
    }
   ],
   "title": "Escena 1 — En casa"
  },
  {
   "flashback": false,
   "lines": [
    {
     "art": "aka",
     "speaker": "Aka",
     "text": "Mañana Saito contra Kael. ¿Alguien quiere apostar? Yo pongo la cena."
    },
    {
     "art": "kaito",
     "speaker": "Kai",
     "text": "No apuesto contra un alumno de Jiren ni aunque me pagues, Aka."
    },
    {
     "art": "lapis",
     "speaker": "Lapis",
     "text": "No es una pelea por ganar. Saito quiere medirse y Kael quiere enseñarle algo."
    },
    {
     "art": "rudo",
     "speaker": "Rudo",
     "text": "Pues que le enseñe rápido, que yo quiero verlo todo sin quedarme dormido."
    },
    {
     "art": "nailo",
     "speaker": "Nailo",
     "text": "Naraka me ha dicho que guardará la puerta y que no nos preocupemos por Zakuro esta noche."
    },
    {
     "art": "joven-saito",
     "speaker": "Saito",
     "text": "Gracias por estar, chicos. Mañana puede que caiga, pero no pienso caer sin aprender."
    },
    {
     "art": "aka",
     "speaker": "Aka",
     "text": "Esa es la actitud. Y si caes, te recogemos. Para eso estamos."
    }
   ],
   "title": "Escena 2 — Los amigos, sin prisa"
  },
  {
   "flashback": false,
   "lines": [
    {
     "art": "joven-saito",
     "speaker": "Saito",
     "text": "Kael, mañana no pienso contenerme. Quiero ver hasta dónde llego."
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "Eso espero. Si te contienes, no aprenderás nada y habremos perdido el día."
    },
    {
     "art": "joven-saito",
     "speaker": "Saito",
     "text": "¿Y tú? ¿Vas a contenerme tú a mí?"
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "Voy a pelear como me enseñó Jiren: sin odio, sin prisa y sin darte nada gratis."
    },
    {
     "art": "joven-saito",
     "speaker": "Saito",
     "text": "Perfecto. Entonces mañana, al amanecer, sin banderas y sin excusas."
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "Al amanecer. Duerme bien, Saito. Lo vas a necesitar."
    },
    {
     "art": "joven-saito",
     "speaker": "Saito",
     "text": "Tú también, Kael. Aunque algo me dice que tú duermes como si nada pudiera tocarte."
    }
   ],
   "title": "Escena 3 — La noche antes"
  }
 ],
 "146": [
  {
   "flashback": false,
   "lines": [
    {
     "art": "general-luno",
     "speaker": "General Luno",
     "text": "Recordad: esto es una medición, no una guerra. Quien se pase, se las verá conmigo."
    },
    {
     "art": "merus",
     "speaker": "Merus",
     "text": "Saito, Kael, cuando queráis. La Tierra entera contiene la respiración."
    },
    {
     "art": "joven-saito",
     "speaker": "Saito",
     "text": "¡Allá voy, Kael! ¡No parpadees!"
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "Te he visto venir desde que has despegado. Demasiado ruido, demasiada prisa."
    },
    {
     "art": "aka",
     "speaker": "Aka",
     "text": "¡Lo ha esquivado sin mover casi los pies! ¿Cómo narices hace eso?"
    },
    {
     "art": "kaito",
     "speaker": "Kai",
     "text": "No persigue a Saito. Espera, lee y deja que Saito se canse solo."
    },
    {
     "art": "joven-saito",
     "speaker": "Saito",
     "text": "¡No me subestimes! ¡Esto acaba de empezar!"
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "Bien. Esa rabia úsala para moverte mejor, no para golpear a ciegas."
    }
   ],
   "title": "Escena 1 — Al amanecer"
  },
  {
   "flashback": false,
   "lines": [
    {
     "art": "joven-saito",
     "speaker": "Saito",
     "text": "¿Qué ha sido eso? ¡No he visto el golpe y ya estoy en el suelo!"
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "Puño Invisible. Jiren me lo enseñó a base de caerme mil veces."
    },
    {
     "art": "lapis",
     "speaker": "Lapis",
     "text": "El aire se mueve antes que su brazo. Por eso no se ve venir."
    },
    {
     "art": "rudo",
     "speaker": "Rudo",
     "text": "¡Saito, levanta! ¡Que todavía no hemos desayunado y ya vas perdiendo!"
    },
    {
     "art": "joven-saito",
     "speaker": "Saito",
     "text": "Estoy bien... Estoy bien. Solo necesito un segundo y una idea mejor."
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "Tómate el segundo. La idea tendrás que ganártela."
    },
    {
     "art": "nailo",
     "speaker": "Nailo",
     "text": "Kael no se burla. Le está enseñando en mitad del combate."
    }
   ],
   "title": "Escena 2 — El puño invisible"
  },
  {
   "flashback": false,
   "lines": [
    {
     "art": "joven-saito-ssj",
     "speaker": "Saito",
     "text": "Vale, Kael. Sin contenerme, como dijimos. ¡HAAAA!"
    },
    {
     "art": "aka",
     "speaker": "Aka",
     "text": "¡Ahí está! ¡Super Saiyan! ¡Ahora sí que empieza lo bueno!"
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "Mejor. Tu ki ya no tiembla. Ahora pégame como si protegieras a alguien."
    },
    {
     "art": "joven-saito-ssj",
     "speaker": "Saito",
     "text": "¡Protejo a los míos! ¡Y por eso no pienso retroceder ni un paso!"
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "Eso es. Pero proteger también es saber cuándo tu fuerza no basta."
    },
    {
     "art": "joven-saito-ssj",
     "speaker": "Saito",
     "text": "¿Que no basta? ¡Todavía me queda mucho por dar!"
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "Dámelo todo, Saito. Quiero ver qué hay detrás de ese límite tuyo."
    },
    {
     "art": "merus",
     "speaker": "Merus",
     "text": "Kael lo está empujando a propósito. Está buscando algo en Saito."
    }
   ],
   "title": "Escena 3 — Super Saiyan"
  }
 ],
 "147": [
  {
   "flashback": false,
   "lines": [
    {
     "art": "joven-saito-ssj",
     "speaker": "Saito",
     "text": "No... no pienso quedarme aquí. ¡No mientras los míos me miren!"
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "Deja de pelear contra mí y pelea por ellos. Ahí está tu verdadera fuerza."
    },
    {
     "art": "joven-saito-ssj2",
     "speaker": "Saito",
     "text": "¡Por ellos! ¡Por todos los que quiero proteger! ¡HAAAAAA!"
    },
    {
     "art": "aka",
     "speaker": "Aka",
     "text": "¡Rayos! ¡Tiene rayos alrededor! ¿Eso es lo que creo que es?"
    },
    {
     "art": "kaito",
     "speaker": "Kai",
     "text": "Super Saiyan 2. Saito acaba de romper su límite delante de todos."
    },
    {
     "art": "lapis",
     "speaker": "Lapis",
     "text": "Su ki ha cambiado por completo. Es más afilado, más serio."
    },
    {
     "art": "joven-saito-ssj2",
     "speaker": "Saito",
     "text": "Kael... ahora sí. Ahora puedo seguirte el ritmo."
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "Enhorabuena, Saito. Ahora viene la parte difícil: controlarlo."
    }
   ],
   "title": "Escena 1 — El límite se rompe"
  },
  {
   "flashback": false,
   "lines": [
    {
     "art": "joven-saito-ssj2",
     "speaker": "Saito",
     "text": "¡Te tengo! ¡Esta vez no te escapas!"
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "Casi. Tu velocidad ha crecido, pero tus golpes siguen anunciándose."
    },
    {
     "art": "rudo",
     "speaker": "Rudo",
     "text": "¡Le ha rozado! ¡Por primera vez le ha rozado, lo habéis visto!"
    },
    {
     "art": "nailo",
     "speaker": "Nailo",
     "text": "Y Kael ni se ha inmutado. Sigue tan tranquilo como al principio."
    },
    {
     "art": "joven-saito-ssj2",
     "speaker": "Saito",
     "text": "¿Cómo puedes estar tan calmado con todo este poder delante?"
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "Porque Jiren me enseñó que la calma también es un arma. Y la mía lleva años afilada."
    },
    {
     "art": "joven-saito-ssj2",
     "speaker": "Saito",
     "text": "Pues afila lo que quieras, ¡que yo no pienso bajar el ritmo!"
    }
   ],
   "title": "Escena 2 — Rayos contra calma"
  },
  {
   "flashback": false,
   "lines": [
    {
     "art": "merus",
     "speaker": "Merus",
     "text": "Saito ha desbloqueado el Super Saiyan 2, y aun así Kael no ha cambiado ni la postura."
    },
    {
     "art": "general-luno",
     "speaker": "General Luno",
     "text": "Eso, Merus, es la diferencia entre tener poder y haberlo dominado toda la vida."
    },
    {
     "art": "joven-saito-ssj2",
     "speaker": "Saito",
     "text": "¡Impacto total! ¡Con todo lo que tengo!"
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "Impacto de Poder. Así se detiene un golpe sin odio y sin miedo."
    },
    {
     "art": "aka",
     "speaker": "Aka",
     "text": "¡Lo ha parado con una mano! ¡Con una mano, tíos!"
    },
    {
     "art": "joven-saito-ssj2",
     "speaker": "Saito",
     "text": "No puede ser... Ni con el Super Saiyan 2 consigo moverte."
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "No te avergüences. Hoy has ganado una forma nueva. Yo solo te estoy mostrando el camino que queda."
    },
    {
     "art": "joven-saito-ssj2",
     "speaker": "Saito",
     "text": "Pues muéstramelo entero, Kael. No me dejes a medias."
    }
   ],
   "title": "Escena 3 — La diferencia"
  }
 ],
 "148": [
  {
   "flashback": false,
   "lines": [
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "¿Quieres verlo entero? Entonces mira bien, porque esto es lo que Jiren dejó en mí."
    },
    {
     "art": "joven-saito-ssj2",
     "speaker": "Saito",
     "text": "Estoy listo. Ven con todo, Kael."
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "No es venganza. No es orgullo. Es la promesa de que nadie más perderá su hogar."
    },
    {
     "art": "kaito",
     "speaker": "Kai",
     "text": "Su ki no explota, se ordena. Como si todo su cuerpo fuera una sola decisión."
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "¡Legado Terrícola!"
    },
    {
     "art": "joven-saito-ssj2",
     "speaker": "Saito",
     "text": "¡No puedo... frenarlo! ¡Es demasiado!"
    },
    {
     "art": "lapis",
     "speaker": "Lapis",
     "text": "¡Saito! ¡Aguanta, por favor, aguanta!"
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "Ya está. No hace falta más. Has aguantado más de lo que nadie esperaba."
    }
   ],
   "title": "Escena 1 — Lo que Jiren dejó en Kael"
  },
  {
   "flashback": false,
   "lines": [
    {
     "art": "joven-saito",
     "speaker": "Saito",
     "text": "He perdido... y ni siquiera ha sido una pelea igualada."
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "Has perdido hoy. Has ganado el Super Saiyan 2 y una lección que vale más que la victoria."
    },
    {
     "art": "aka",
     "speaker": "Aka",
     "text": "Kael gana fácilmente y encima lo dice como si nada. Qué tío."
    },
    {
     "art": "rudo",
     "speaker": "Rudo",
     "text": "Saito, tío, te has levantado contra eso. Yo me habría quedado en el suelo a vivir."
    },
    {
     "art": "joven-saito",
     "speaker": "Saito",
     "text": "Kael, ¿algún día podré proteger a los míos como tú proteges lo tuyo?"
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "Ya empezaste hoy, cuando rompiste tu límite pensando en ellos y no en ti."
    },
    {
     "art": "nailo",
     "speaker": "Nailo",
     "text": "Proteger, no vengar. Ahora lo entiendo de verdad."
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "Entonces Jiren también os ha enseñado algo hoy, aunque no esté aquí."
    }
   ],
   "title": "Escena 2 — Kael gana"
  },
  {
   "flashback": false,
   "lines": [
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "Levántate, Saito. Un protector no se queda en el suelo lamentándose."
    },
    {
     "art": "joven-saito",
     "speaker": "Saito",
     "text": "Gracias... por no contenerme y por no humillarme. Las dos cosas."
    },
    {
     "art": "merus",
     "speaker": "Merus",
     "text": "Confirmado, General. Kael es el terrícola más fuerte de la Tierra, sin discusión."
    },
    {
     "art": "general-luno",
     "speaker": "General Luno",
     "text": "Y Saito acaba de dar un salto que ni nosotros esperábamos. Buen día para la Tierra."
    },
    {
     "art": "joven-saito",
     "speaker": "Saito",
     "text": "Kael, la próxima vez te obligaré a sudar. Te lo prometo."
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "Estaré esperando. Pero entrena tu calma tanto como tus rayos."
    },
    {
     "art": "aka",
     "speaker": "Aka",
     "text": "Vale, se acabó la pelea. Ahora a comer, que yo invito... bueno, paga Rudo."
    }
   ],
   "title": "Escena 3 — La mano tendida"
  }
 ],
 "149": [
  {
   "flashback": false,
   "lines": [
    {
     "art": "merus",
     "speaker": "Merus",
     "text": "Kael, la Tierra te necesita. Únete a nosotros y nadie tendrá que buscarte cuando haya peligro."
    },
    {
     "art": "general-luno",
     "speaker": "General Luno",
     "text": "Tendrías recursos, información y un sitio entre los nuestros. Piénsalo bien."
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "Lo he pensado. Mi respuesta es no."
    },
    {
     "art": "joven-saito",
     "speaker": "Saito",
     "text": "¿No? Después de todo lo que hemos pasado juntos, ¿ni siquiera eso?"
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "No llevo bandera de nadie, Saito. Ni siquiera la vuestra, y os respeto más que a nadie."
    },
    {
     "art": "lapis",
     "speaker": "Lapis",
     "text": "Respeto sin bandera. Suena a Kael, desde luego."
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "Si algo amenaza lo que amo, si amenaza esta Tierra y a su gente, me encontraréis delante. Sin que nadie me llame."
    }
   ],
   "title": "Escena 1 — La invitación"
  },
  {
   "flashback": false,
   "lines": [
    {
     "art": "nailo",
     "speaker": "Nailo",
     "text": "Naraka seguirá guardando su puerta. Dice que la paz también necesita guardianes."
    },
    {
     "art": "kaito",
     "speaker": "Kai",
     "text": "Y Zakuro seguirá sonriendo en alguna parte, tramando lo suyo sin prisa."
    },
    {
     "art": "merus",
     "speaker": "Merus",
     "text": "Lo vigilaremos. Sus planes son de futuro, pero el futuro siempre acaba llegando."
    },
    {
     "art": "aka",
     "speaker": "Aka",
     "text": "Pues que llegue. Aquí estaremos, con Saito soltando rayos y todo."
    },
    {
     "art": "rudo",
     "speaker": "Rudo",
     "text": "Y conmigo trayendo bocadillos. Cada uno protege a su manera."
    },
    {
     "art": "joven-saito",
     "speaker": "Saito",
     "text": "Kael, gracias por la lección. Proteger, no vengar. No lo olvidaré."
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "Cuida de los tuyos, Saito. Y recuerda: hay cosas que aún no puedo contarte."
    },
    {
     "art": "joven-saito",
     "speaker": "Saito",
     "text": "Lo sé. Cuando llegue el momento, estaré listo para oírlas."
    }
   ],
   "title": "Escena 2 — Cada uno a su sitio"
  },
  {
   "flashback": false,
   "lines": [
    {
     "art": "yuna",
     "speaker": "Yuna",
     "text": "Un ojo morado, como predije. Siéntate, Saito, que te curo y luego te regaño."
    },
    {
     "art": "joven-saito",
     "speaker": "Saito",
     "text": "He desbloqueado el Super Saiyan 2, y aun así Kael me ha ganado fácilmente."
    },
    {
     "art": "hero-ssj4-lb",
     "speaker": "{hero}",
     "text": "Eso no es una derrota, Saito. Es el primer día de algo mucho más grande."
    },
    {
     "art": "yuna",
     "speaker": "Yuna",
     "text": "{padre} estaría tan en desacuerdo con que te arriesgaras... y tan a favor de que protegieras a los tuyos."
    },
    {
     "art": "hero-ssj4-lb",
     "speaker": "{hero}",
     "text": "En esta familia protegemos. Eso nos lo enseñó {padre} y eso seguirá contigo."
    },
    {
     "art": "joven-saito",
     "speaker": "Saito",
     "text": "Proteger, no vengar. Kael y Jiren dicen lo mismo que vosotros, a su manera."
    },
    {
     "art": "yuna",
     "speaker": "Yuna",
     "text": "Pues come, descansa y mañana entrenas. La paz también se cuida en casa."
    }
   ],
   "title": "Escena 3 — En casa, otra vez"
  }
 ],
 "150": [
  {
   "flashback": false,
   "lines": [
    {
     "art": "joven-saito-ssj2",
     "speaker": "Saito",
     "text": "Super Saiyan 2 controlado, o casi. Hoy no me han explotado los rayos en la cara."
    },
    {
     "art": "aka",
     "speaker": "Aka",
     "text": "Progreso es progreso. Ayer casi nos dejas sin cejas a todos."
    },
    {
     "art": "lapis",
     "speaker": "Lapis",
     "text": "La Tierra está tranquila. Kael en su sitio, Naraka en su puerta, nosotros aquí."
    },
    {
     "art": "kaito",
     "speaker": "Kai",
     "text": "Demasiado tranquila, ¿no? Cuando todo encaja, algo suele moverse por debajo."
    },
    {
     "art": "rudo",
     "speaker": "Rudo",
     "text": "Kaito, tío, disfruta un día sin catástrofes. Solo uno, te lo pido."
    },
    {
     "art": "nailo",
     "speaker": "Nailo",
     "text": "Mi hermano me ha mandado un mensaje. Dice que la puerta sigue firme."
    },
    {
     "art": "joven-saito",
     "speaker": "Saito",
     "text": "Entonces hoy celebramos. Mañana ya veremos qué trae el cielo."
    }
   ],
   "title": "Escena 1 — Calma en la Tierra"
  },
  {
   "flashback": false,
   "lines": [
    {
     "art": "naraka",
     "speaker": "Naraka",
     "text": "Otra vez ese crujido. Más cerca que antes. Mucho más cerca."
    },
    {
     "art": "zakuro",
     "speaker": "Zakuro",
     "text": "Ah... ahí está. Las piezas se mueven solas cuando el tablero está bien preparado."
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "Eso que siento no es un ki cualquiera. Es algo viejo despertándose."
    },
    {
     "art": "merus",
     "speaker": "Merus",
     "text": "General, los sensores marcan una fluctuación en el sello. Pequeña, pero real."
    },
    {
     "art": "general-luno",
     "speaker": "General Luno",
     "text": "¿El sello de Morgana? Merus, dime que es un error de lectura."
    },
    {
     "art": "merus",
     "speaker": "Merus",
     "text": "Ojalá pudiera. La lectura se repite y crece, muy despacio."
    },
    {
     "art": "naraka",
     "speaker": "Naraka",
     "text": "Sea lo que sea, que venga. Esta puerta tiene guardián y no pienso apartarme."
    }
   ],
   "title": "Escena 2 — Los que sienten el crujido"
  },
  {
   "flashback": false,
   "lines": [
    {
     "art": "joven-saito",
     "speaker": "Saito",
     "text": "¿Habéis sentido eso? Como si el cielo acabara de resquebrajarse."
    },
    {
     "art": "hero-ssj4-lb",
     "speaker": "{hero}",
     "text": "Esa presencia... La conozco. No puede ser, no otra vez."
    },
    {
     "art": "yuna",
     "speaker": "Yuna",
     "text": "{hero}, quédate cerca. Y que {padre} nos guarde si esto es lo que creo que es."
    },
    {
     "art": "kael",
     "speaker": "Kael",
     "text": "Así que ha empezado. Lo que guardaba en silencio ya no podrá esperar mucho más."
    },
    {
     "art": "zakuro",
     "speaker": "Zakuro",
     "text": "Una corona sin trono, un sello con grietas... El futuro acaba de llamar a la puerta."
    },
    {
     "art": "morgana",
     "speaker": "Morgana",
     "text": "¿Lo oís, pequeños héroes? El sello se agrieta... y yo sigo aquí."
    },
    {
     "art": "morgana",
     "speaker": "Morgana",
     "text": "Saga 4 — Continuará."
    }
   ],
   "title": "Escena 3 — El sello se agrieta"
  }
 ]
};
