// Saga 2 — El Reino Demoníaco (capítulos 61-120).
// Generado desde saga2-reino-demoniaco-pulida.md (documento aprobado por Pkm,
// con la lista corta de la tercera revisión aplicada en las escenas).
// Solo viñetas: sin sinopsis ni metatexto. Flashbacks/ecos con flashback:true (sepia).
import type { Chapter } from "./story";
import type { StoryScene } from "./story-saga1-dialogue";

export const CHAPTERS_SAGA2: Chapter[] = [
 {
  "id": 61,
  "title": "Después de la tormenta, un cartel",
  "arc": 6,
  "arcTitle": "La paz tiene ring",
  "kind": "Historia",
  "level": 60,
  "scene": "casa",
  "sceneName": "La paz tiene ring",
  "team": [],
  "enemies": [],
  "rewardStones": 150,
  "rewardZeni": 27000,
  "grantCards": [],
  "noBattle": true
 },
 {
  "id": 62,
  "title": "La tortuga vuelve a la orilla",
  "arc": 6,
  "arcTitle": "La paz tiene ring",
  "kind": "Historia",
  "level": 60,
  "scene": "playa",
  "sceneName": "La paz tiene ring",
  "team": [],
  "enemies": [],
  "rewardStones": 153,
  "rewardZeni": 27700,
  "grantCards": [
   "kameshi"
  ],
  "noBattle": true
 },
 {
  "id": 63,
  "title": "{conyuge} no pide permiso",
  "arc": 6,
  "arcTitle": "La paz tiene ring",
  "kind": "Historia con combate",
  "level": 61,
  "scene": "torneo",
  "sceneName": "La paz tiene ring",
  "team": [
   {
    "cardId": "hero-base",
    "level": 62
   },
   {
    "cardId": "aka",
    "level": 62
   }
  ],
  "enemies": [
   {
    "cardId": "yuna",
    "level": 57
   },
   {
    "cardId": "lapis",
    "level": 57
   }
  ],
  "rewardStones": 196,
  "rewardZeni": 28400,
  "grantCards": [
   "yuna"
  ]
 },
 {
  "id": 64,
  "title": "El general que escucha grietas",
  "arc": 6,
  "arcTitle": "La paz tiene ring",
  "kind": "Historia",
  "level": 61,
  "scene": "torneo",
  "sceneName": "La paz tiene ring",
  "team": [],
  "enemies": [],
  "rewardStones": 159,
  "rewardZeni": 29100,
  "grantCards": [
   "general-luno"
  ],
  "noBattle": true
 },
 {
  "id": 65,
  "title": "El dios que riega las plantas",
  "arc": 6,
  "arcTitle": "La paz tiene ring",
  "kind": "Historia",
  "level": 62,
  "scene": "namek",
  "sceneName": "La paz tiene ring",
  "team": [],
  "enemies": [],
  "rewardStones": 162,
  "rewardZeni": 29800,
  "grantCards": [
   "escaro"
  ],
  "noBattle": true
 },
 {
  "id": 66,
  "title": "El ángel que miraba desde lejos",
  "arc": 6,
  "arcTitle": "La paz tiene ring",
  "kind": "Historia",
  "level": 62,
  "scene": "torneo",
  "sceneName": "La paz tiene ring",
  "team": [],
  "enemies": [],
  "rewardStones": 165,
  "rewardZeni": 30500,
  "grantCards": [],
  "noBattle": true
 },
 {
  "id": 67,
  "title": "Cuartos de final: la tortuga al cien por cien",
  "arc": 6,
  "arcTitle": "La paz tiene ring",
  "kind": "Combate de torneo",
  "level": 63,
  "scene": "torneo",
  "sceneName": "La paz tiene ring",
  "team": [
   {
    "cardId": "hero-ssj",
    "level": 64
   },
   {
    "cardId": "aka",
    "level": 64
   }
  ],
  "enemies": [
   {
    "cardId": "kameshi-100",
    "level": 59
   }
  ],
  "rewardStones": 208,
  "rewardZeni": 31200,
  "grantCards": [
   "kameshi-100"
  ]
 },
 {
  "id": 68,
  "title": "Semifinal: {conyuge} no se aparta",
  "arc": 6,
  "arcTitle": "La paz tiene ring",
  "kind": "Combate de torneo",
  "level": 64,
  "scene": "torneo",
  "sceneName": "La paz tiene ring",
  "team": [
   {
    "cardId": "yuna",
    "level": 64
   }
  ],
  "enemies": [
   {
    "cardId": "lapis",
    "level": 64
   }
  ],
  "rewardStones": 211,
  "rewardZeni": 31900,
  "grantCards": []
 },
 {
  "id": 69,
  "title": "El que copia y el que es",
  "arc": 6,
  "arcTitle": "La paz tiene ring",
  "kind": "Historia con combate breve",
  "level": 64,
  "scene": "torneo",
  "sceneName": "La paz tiene ring",
  "team": [
   {
    "cardId": "hero-base",
    "level": 65
   },
   {
    "cardId": "daikon-purificado",
    "level": 63
   }
  ],
  "enemies": [
   {
    "cardId": "cellion",
    "level": 64
   }
  ],
  "rewardStones": 214,
  "rewardZeni": 32600,
  "grantCards": []
 },
 {
  "id": 70,
  "title": "Tres colas en la noche",
  "arc": 6,
  "arcTitle": "La paz tiene ring",
  "kind": "Combate",
  "level": 65,
  "scene": "torneo",
  "sceneName": "La paz tiene ring",
  "team": [
   {
    "cardId": "hero-base",
    "level": 66
   },
   {
    "cardId": "aka",
    "level": 66
   },
   {
    "cardId": "nailo",
    "level": 66
   },
   {
    "cardId": "nasu",
    "level": 66
   }
  ],
  "enemies": [
   {
    "cardId": "zuke",
    "level": 61
   },
   {
    "cardId": "korn",
    "level": 61
   }
  ],
  "rewardStones": 217,
  "rewardZeni": 33300,
  "grantCards": []
 },
 {
  "id": 71,
  "title": "La final: pelear de verdad",
  "arc": 6,
  "arcTitle": "La paz tiene ring",
  "kind": "Combate de torneo, final",
  "level": 66,
  "scene": "torneo",
  "sceneName": "La paz tiene ring",
  "team": [
   {
    "cardId": "hero-ssj4",
    "level": 66
   }
  ],
  "enemies": [
   {
    "cardId": "yuna",
    "level": 66
   }
  ],
  "rewardStones": 220,
  "rewardZeni": 34000,
  "grantCards": []
 },
 {
  "id": 72,
  "title": "Celebración y una uña en el cristal",
  "arc": 6,
  "arcTitle": "La paz tiene ring",
  "kind": "Historia",
  "level": 67,
  "scene": "ciudad",
  "sceneName": "La paz tiene ring",
  "team": [],
  "enemies": [],
  "rewardStones": 183,
  "rewardZeni": 34700,
  "grantCards": [],
  "noBattle": true
 },
 {
  "id": 73,
  "title": "Citas, guantes y amaneceres",
  "arc": 7,
  "arcTitle": "La familia que vuelve",
  "kind": "Historia",
  "level": 69,
  "scene": "ciudad",
  "sceneName": "La familia que vuelve",
  "team": [],
  "enemies": [],
  "rewardStones": 186,
  "rewardZeni": 35400,
  "grantCards": [],
  "noBattle": true
 },
 {
  "id": 74,
  "title": "Lo que {conyuge} no cuenta en las entrevistas",
  "arc": 7,
  "arcTitle": "La familia que vuelve",
  "kind": "Historia",
  "level": 69,
  "scene": "ciudad",
  "sceneName": "La familia que vuelve",
  "team": [],
  "enemies": [],
  "rewardStones": 189,
  "rewardZeni": 36100,
  "grantCards": [],
  "noBattle": true
 },
 {
  "id": 75,
  "title": "La boda sin naves en el cielo",
  "arc": 7,
  "arcTitle": "La familia que vuelve",
  "kind": "Historia",
  "level": 70,
  "scene": "ciudad",
  "sceneName": "La familia que vuelve",
  "team": [],
  "enemies": [],
  "rewardStones": 192,
  "rewardZeni": 36800,
  "grantCards": [],
  "noBattle": true
 },
 {
  "id": 76,
  "title": "El salto y el primer llanto",
  "arc": 7,
  "arcTitle": "La familia que vuelve",
  "kind": "Historia con flashback marcado",
  "level": 70,
  "scene": "ciudad",
  "sceneName": "La familia que vuelve",
  "team": [],
  "enemies": [],
  "rewardStones": 195,
  "rewardZeni": 37500,
  "grantCards": [],
  "noBattle": true
 },
 {
  "id": 77,
  "title": "Pecas, papillas y puertas antiguas",
  "arc": 7,
  "arcTitle": "La familia que vuelve",
  "kind": "Historia con flashback marcado",
  "level": 71,
  "scene": "ciudad",
  "sceneName": "La familia que vuelve",
  "team": [],
  "enemies": [],
  "rewardStones": 198,
  "rewardZeni": 38200,
  "grantCards": [
   "nino-saito"
  ],
  "noBattle": true
 },
 {
  "id": 78,
  "title": "El abuelo que se eligió",
  "arc": 7,
  "arcTitle": "La familia que vuelve",
  "kind": "Historia con flashback",
  "level": 71,
  "scene": "paramo",
  "sceneName": "La familia que vuelve",
  "team": [],
  "enemies": [],
  "rewardStones": 201,
  "rewardZeni": 38900,
  "grantCards": [],
  "noBattle": true
 },
 {
  "id": 79,
  "title": "Cellion viene a mirar",
  "arc": 7,
  "arcTitle": "La familia que vuelve",
  "kind": "Combate y flashback marcado",
  "level": 72,
  "scene": "ciudad",
  "sceneName": "La familia que vuelve",
  "team": [
   {
    "cardId": "hero-base",
    "level": 72
   },
   {
    "cardId": "yuna",
    "level": 72
   },
   {
    "cardId": "daikon-purificado",
    "level": 70
   },
   {
    "cardId": "aka",
    "level": 72
   }
  ],
  "enemies": [
   {
    "cardId": "cellion",
    "level": 73
   },
   {
    "cardId": "darko",
    "level": 72,
    "displayLabel": "Sombra de Darko"
   }
  ],
  "rewardStones": 244,
  "rewardZeni": 39600,
  "grantCards": []
 },
 {
  "id": 80,
  "title": "Zuke, Korn y la que duda",
  "arc": 7,
  "arcTitle": "La familia que vuelve",
  "kind": "Combate",
  "level": 73,
  "scene": "paramo",
  "sceneName": "La familia que vuelve",
  "team": [
   {
    "cardId": "hero-base",
    "level": 74
   },
   {
    "cardId": "aka",
    "level": 74
   },
   {
    "cardId": "nasu",
    "level": 74
   },
   {
    "cardId": "daikon-purificado",
    "level": 72
   }
  ],
  "enemies": [
   {
    "cardId": "zuke",
    "level": 69
   },
   {
    "cardId": "korn",
    "level": 69
   }
  ],
  "rewardStones": 247,
  "rewardZeni": 40300,
  "grantCards": []
 },
 {
  "id": 81,
  "title": "Glacier avisa, nadie confía",
  "arc": 7,
  "arcTitle": "La familia que vuelve",
  "kind": "Combate y alianza circunstancial",
  "level": 74,
  "scene": "ciudad",
  "sceneName": "La familia que vuelve",
  "team": [
   {
    "cardId": "hero-ssj4",
    "level": 74
   },
   {
    "cardId": "glacier",
    "level": 74
   },
   {
    "cardId": "nailo",
    "level": 74
   },
   {
    "cardId": "daikon-purificado",
    "level": 72
   },
   {
    "cardId": "aka",
    "level": 74
   },
   {
    "cardId": "escaro",
    "level": 74
   }
  ],
  "enemies": [
   {
    "cardId": "umbrak",
    "level": 77,
    "boss": true,
    "displayLabel": "Umbrak (sombra)"
   },
   {
    "cardId": "darko",
    "level": 76,
    "displayLabel": "Sombra de Darko"
   },
   {
    "cardId": "pyraxis",
    "level": 76,
    "displayLabel": "Pyraxis (sombra)"
   }
  ],
  "rewardStones": 250,
  "rewardZeni": 41000,
  "grantCards": []
 },
 {
  "id": 82,
  "title": "La puerta de la Sala del Espacio-Tiempo",
  "arc": 7,
  "arcTitle": "La familia que vuelve",
  "kind": "Historia y entrenamiento",
  "level": 75,
  "scene": "paramo",
  "sceneName": "La familia que vuelve",
  "team": [],
  "enemies": [],
  "rewardStones": 213,
  "rewardZeni": 41700,
  "grantCards": [],
  "noBattle": true
 },
 {
  "id": 83,
  "title": "Saito, Super Saiyan",
  "arc": 7,
  "arcTitle": "La familia que vuelve",
  "kind": "Combate de entrenamiento",
  "level": 76,
  "scene": "sala",
  "sceneName": "La familia que vuelve",
  "team": [
   {
    "cardId": "nino-saito",
    "level": 76
   },
   {
    "cardId": "hero-base",
    "level": 76
   }
  ],
  "enemies": [
   {
    "cardId": "aka",
    "level": 76
   },
   {
    "cardId": "kaito",
    "level": 76
   }
  ],
  "rewardStones": 256,
  "rewardZeni": 42400,
  "grantCards": [
   "nino-saito-ssj"
  ]
 },
 {
  "id": 84,
  "title": "Saito y la grieta grande",
  "arc": 7,
  "arcTitle": "La familia que vuelve",
  "kind": "Combate",
  "level": 78,
  "scene": "ciudad",
  "sceneName": "La familia que vuelve",
  "team": [
   {
    "cardId": "hero-ssj4",
    "level": 79
   },
   {
    "cardId": "aka",
    "level": 79
   },
   {
    "cardId": "kameshi-100",
    "level": 79
   },
   {
    "cardId": "nailo",
    "level": 79
   },
   {
    "cardId": "glacier",
    "level": 79
   },
   {
    "cardId": "daikon-purificado",
    "level": 77
   }
  ],
  "enemies": [
   {
    "cardId": "capitan-vorgath",
    "level": 76,
    "boss": true
   },
   {
    "cardId": "sylthara",
    "level": 74
   },
   {
    "cardId": "brukk",
    "level": 74
   },
   {
    "cardId": "pyraxis",
    "level": 74
   }
  ],
  "rewardStones": 259,
  "rewardZeni": 43100,
  "grantCards": [
   "capitan-vorgath"
  ]
 },
 {
  "id": 85,
  "title": "Grietas sobre la paz",
  "arc": 8,
  "arcTitle": "Las grietas se abren",
  "kind": "Historia y combate de contención",
  "level": 79,
  "scene": "ciudad",
  "sceneName": "Las grietas se abren",
  "team": [
   {
    "cardId": "hero-ssj4",
    "level": 79
   },
   {
    "cardId": "aka",
    "level": 79
   },
   {
    "cardId": "daikon-purificado",
    "level": 77
   },
   {
    "cardId": "escaro",
    "level": 79
   }
  ],
  "enemies": [
   {
    "cardId": "umbrak",
    "level": 80,
    "displayLabel": "Umbrak (sombra)"
   },
   {
    "cardId": "sylthara",
    "level": 80,
    "displayLabel": "Sylthara (sombra)"
   },
   {
    "cardId": "darko",
    "level": 79,
    "displayLabel": "Sombra de Darko"
   }
  ],
  "rewardStones": 262,
  "rewardZeni": 43800,
  "grantCards": []
 },
 {
  "id": 86,
  "title": "El ultimátum del Capitán Vorgath",
  "arc": 8,
  "arcTitle": "Las grietas se abren",
  "kind": "Historia y combate",
  "level": 80,
  "scene": "ciudad",
  "sceneName": "Las grietas se abren",
  "team": [
   {
    "cardId": "hero-ssj4",
    "level": 81
   },
   {
    "cardId": "aka",
    "level": 81
   },
   {
    "cardId": "kameshi-100",
    "level": 81
   }
  ],
  "enemies": [
   {
    "cardId": "capitan-vorgath",
    "level": 78,
    "boss": true
   },
   {
    "cardId": "darko",
    "level": 76,
    "displayLabel": "Guardia marcado"
   }
  ],
  "rewardStones": 265,
  "rewardZeni": 44500,
  "grantCards": []
 },
 {
  "id": 87,
  "title": "Sylthara, la de las alas falsas",
  "arc": 8,
  "arcTitle": "Las grietas se abren",
  "kind": "Combate de ilusiones",
  "level": 81,
  "scene": "ciudad",
  "sceneName": "Las grietas se abren",
  "team": [
   {
    "cardId": "hero-ssj4",
    "level": 81
   },
   {
    "cardId": "nailo",
    "level": 81
   },
   {
    "cardId": "escaro",
    "level": 81
   }
  ],
  "enemies": [
   {
    "cardId": "sylthara",
    "level": 84,
    "boss": true
   }
  ],
  "rewardStones": 268,
  "rewardZeni": 45200,
  "grantCards": [
   "sylthara"
  ]
 },
 {
  "id": 88,
  "title": "Brukk, el ogro delgado",
  "arc": 8,
  "arcTitle": "Las grietas se abren",
  "kind": "Combate",
  "level": 82,
  "scene": "ciudad",
  "sceneName": "Las grietas se abren",
  "team": [
   {
    "cardId": "hero-ssj4",
    "level": 82
   },
   {
    "cardId": "kameshi-100",
    "level": 82
   },
   {
    "cardId": "nino-saito",
    "level": 82
   }
  ],
  "enemies": [
   {
    "cardId": "brukk",
    "level": 85,
    "boss": true
   }
  ],
  "rewardStones": 271,
  "rewardZeni": 45900,
  "grantCards": [
   "brukk"
  ]
 },
 {
  "id": 89,
  "title": "Umbrak, la sombra paciente",
  "arc": 8,
  "arcTitle": "Las grietas se abren",
  "kind": "Combate y sigilo",
  "level": 83,
  "scene": "ciudad",
  "sceneName": "Las grietas se abren",
  "team": [
   {
    "cardId": "hero-ssj4",
    "level": 83
   },
   {
    "cardId": "nailo",
    "level": 83
   },
   {
    "cardId": "escaro",
    "level": 83
   }
  ],
  "enemies": [
   {
    "cardId": "umbrak",
    "level": 86,
    "boss": true
   }
  ],
  "rewardStones": 274,
  "rewardZeni": 46600,
  "grantCards": [
   "umbrak"
  ]
 },
 {
  "id": 90,
  "title": "Pyraxis, dos espadas pequeñas",
  "arc": 8,
  "arcTitle": "Las grietas se abren",
  "kind": "Combate",
  "level": 84,
  "scene": "ciudad",
  "sceneName": "Las grietas se abren",
  "team": [
   {
    "cardId": "hero-ssj4",
    "level": 84
   },
   {
    "cardId": "daikon-purificado",
    "level": 82
   },
   {
    "cardId": "yuna",
    "level": 84
   }
  ],
  "enemies": [
   {
    "cardId": "pyraxis",
    "level": 87,
    "boss": true
   }
  ],
  "rewardStones": 277,
  "rewardZeni": 47300,
  "grantCards": [
   "pyraxis"
  ]
 },
 {
  "id": 91,
  "title": "Naraka, el hermano que volvió",
  "arc": 8,
  "arcTitle": "Las grietas se abren",
  "kind": "Historia y combate",
  "level": 85,
  "scene": "ciudad",
  "sceneName": "Las grietas se abren",
  "team": [
   {
    "cardId": "hero-ssj4",
    "level": 85
   },
   {
    "cardId": "nailo",
    "level": 85
   },
   {
    "cardId": "glorio",
    "level": 85
   },
   {
    "cardId": "panzy",
    "level": 85
   }
  ],
  "enemies": [
   {
    "cardId": "naraka",
    "level": 88,
    "boss": true
   }
  ],
  "rewardStones": 280,
  "rewardZeni": 48000,
  "grantCards": [
   "naraka",
   "glorio",
   "panzy"
  ]
 },
 {
  "id": 92,
  "title": "Zakuro, el Kaioshin de pelo largo",
  "arc": 8,
  "arcTitle": "Las grietas se abren",
  "kind": "Historia y combate",
  "level": 86,
  "scene": "ciudad",
  "sceneName": "Las grietas se abren",
  "team": [
   {
    "cardId": "hero-ssj4",
    "level": 87
   },
   {
    "cardId": "nailo",
    "level": 87
   },
   {
    "cardId": "glorio",
    "level": 87
   },
   {
    "cardId": "escaro",
    "level": 87
   }
  ],
  "enemies": [
   {
    "cardId": "zakuro",
    "level": 84,
    "boss": true
   }
  ],
  "rewardStones": 283,
  "rewardZeni": 48700,
  "grantCards": [
   "zakuro"
  ]
 },
 {
  "id": 93,
  "title": "Glacier llega sin ser invitado",
  "arc": 8,
  "arcTitle": "Las grietas se abren",
  "kind": "Historia y combate",
  "level": 87,
  "scene": "ciudad",
  "sceneName": "Las grietas se abren",
  "team": [
   {
    "cardId": "hero-ssj4",
    "level": 87
   },
   {
    "cardId": "aka",
    "level": 87
   },
   {
    "cardId": "glacier",
    "level": 87
   },
   {
    "cardId": "panzy",
    "level": 87
   }
  ],
  "enemies": [
   {
    "cardId": "baby",
    "level": 88,
    "boss": true,
    "displayLabel": "Soldados parasitados"
   },
   {
    "cardId": "baby",
    "level": 87,
    "displayLabel": "Eco de Baby"
   }
  ],
  "rewardStones": 286,
  "rewardZeni": 49400,
  "grantCards": []
 },
 {
  "id": 94,
  "title": "Cellion no quiere ser una casa",
  "arc": 8,
  "arcTitle": "Las grietas se abren",
  "kind": "Combate",
  "level": 88,
  "scene": "ciudad",
  "sceneName": "Las grietas se abren",
  "team": [
   {
    "cardId": "hero-ssj4",
    "level": 88
   },
   {
    "cardId": "lapis-super",
    "level": 88
   },
   {
    "cardId": "rudo-super",
    "level": 88
   }
  ],
  "enemies": [
   {
    "cardId": "cellion-perfecto",
    "level": 91,
    "boss": true
   }
  ],
  "rewardStones": 289,
  "rewardZeni": 50100,
  "grantCards": []
 },
 {
  "id": 95,
  "title": "Zuke, Korn y la ayuda de Nasu",
  "arc": 8,
  "arcTitle": "Las grietas se abren",
  "kind": "Combate",
  "level": 89,
  "scene": "ciudad",
  "sceneName": "Las grietas se abren",
  "team": [
   {
    "cardId": "hero-ssj4",
    "level": 87
   },
   {
    "cardId": "nasu-ssj",
    "level": 87
   },
   {
    "cardId": "korn-ssj",
    "level": 87
   }
  ],
  "enemies": [
   {
    "cardId": "eis-shenron",
    "level": 92,
    "boss": true,
    "displayLabel": "Eco de Eis Shenron"
   }
  ],
  "rewardStones": 292,
  "rewardZeni": 50800,
  "grantCards": []
 },
 {
  "id": 96,
  "title": "La puerta demoníaca",
  "arc": 8,
  "arcTitle": "Las grietas se abren",
  "kind": "Combate final de arco e historia",
  "level": 90,
  "scene": "ciudad",
  "sceneName": "Las grietas se abren",
  "team": [
   {
    "cardId": "hero-ssj4",
    "level": 90
   },
   {
    "cardId": "nailo-orange",
    "level": 90
   },
   {
    "cardId": "escaro",
    "level": 90
   },
   {
    "cardId": "naraka",
    "level": 90
   },
   {
    "cardId": "glacier",
    "level": 90
   },
   {
    "cardId": "daikon-purificado",
    "level": 88
   }
  ],
  "enemies": [
   {
    "cardId": "zakuro",
    "level": 89,
    "boss": true
   },
   {
    "cardId": "capitan-vorgath",
    "level": 87
   },
   {
    "cardId": "sylthara",
    "level": 87
   },
   {
    "cardId": "brukk",
    "level": 87
   },
   {
    "cardId": "umbrak",
    "level": 87
   },
   {
    "cardId": "pyraxis",
    "level": 87
   }
  ],
  "rewardStones": 295,
  "rewardZeni": 51500,
  "grantCards": []
 },
 {
  "id": 97,
  "title": "El cruce",
  "arc": 9,
  "arcTitle": "El Reino Demoníaco",
  "kind": "Historia + combate",
  "level": 91,
  "scene": "demonio",
  "sceneName": "El Reino Demoníaco",
  "team": [
   {
    "cardId": "hero-ssj4",
    "level": 91
   },
   {
    "cardId": "aka",
    "level": 91
   },
   {
    "cardId": "lapis-super",
    "level": 91
   },
   {
    "cardId": "glacier",
    "level": 91
   },
   {
    "cardId": "daikon-purificado",
    "level": 89
   }
  ],
  "enemies": [
   {
    "cardId": "capitan-vorgath",
    "level": 92,
    "boss": true
   },
   {
    "cardId": "sylthara",
    "level": 91
   },
   {
    "cardId": "brukk",
    "level": 91
   }
  ],
  "rewardStones": 298,
  "rewardZeni": 52200,
  "grantCards": []
 },
 {
  "id": 98,
  "title": "Los que vinieron del Reino Demoníaco",
  "arc": 9,
  "arcTitle": "El Reino Demoníaco",
  "kind": "Historia / flashback",
  "level": 92,
  "scene": "demonio",
  "sceneName": "El Reino Demoníaco",
  "team": [],
  "enemies": [],
  "rewardStones": 261,
  "rewardZeni": 52900,
  "grantCards": [],
  "noBattle": true
 },
 {
  "id": 99,
  "title": "Naraka, el hermano que se quedó",
  "arc": 9,
  "arcTitle": "El Reino Demoníaco",
  "kind": "Historia + combate",
  "level": 93,
  "scene": "demonio",
  "sceneName": "El Reino Demoníaco",
  "team": [
   {
    "cardId": "nailo",
    "level": 93
   },
   {
    "cardId": "escaro",
    "level": 93
   },
   {
    "cardId": "hero-ssj4",
    "level": 93
   },
   {
    "cardId": "aka",
    "level": 93
   }
  ],
  "enemies": [
   {
    "cardId": "naraka",
    "level": 95,
    "boss": true
   }
  ],
  "rewardStones": 304,
  "rewardZeni": 53600,
  "grantCards": []
 },
 {
  "id": 100,
  "title": "El precio de Zakuro",
  "arc": 9,
  "arcTitle": "El Reino Demoníaco",
  "kind": "Historia + combate",
  "level": 94,
  "scene": "demonio",
  "sceneName": "El Reino Demoníaco",
  "team": [
   {
    "cardId": "aka",
    "level": 94
   },
   {
    "cardId": "kaito",
    "level": 94
   },
   {
    "cardId": "general-luno",
    "level": 94
   },
   {
    "cardId": "kameshi-100",
    "level": 94
   },
   {
    "cardId": "glacier",
    "level": 94
   }
  ],
  "enemies": [
   {
    "cardId": "umbrak",
    "level": 96,
    "boss": true
   },
   {
    "cardId": "pyraxis",
    "level": 95
   }
  ],
  "rewardStones": 307,
  "rewardZeni": 54300,
  "grantCards": []
 },
 {
  "id": 101,
  "title": "El Tercer Ojo despierta",
  "arc": 9,
  "arcTitle": "El Reino Demoníaco",
  "kind": "Historia + combate",
  "level": 95,
  "scene": "demonio",
  "sceneName": "El Reino Demoníaco",
  "team": [
   {
    "cardId": "hero-ssj4",
    "level": 95
   },
   {
    "cardId": "daikon-purificado",
    "level": 93
   },
   {
    "cardId": "glorio",
    "level": 95
   },
   {
    "cardId": "panzy",
    "level": 93
   },
   {
    "cardId": "yuna",
    "level": 93
   },
   {
    "cardId": "nino-saito",
    "level": 93
   }
  ],
  "enemies": [
   {
    "cardId": "brukk",
    "level": 97
   },
   {
    "cardId": "sylthara",
    "level": 98,
    "boss": true
   }
  ],
  "rewardStones": 310,
  "rewardZeni": 55000,
  "grantCards": [
   "gomahra-tercer-ojo"
  ]
 },
 {
  "id": 102,
  "title": "La derrota de los héroes",
  "arc": 9,
  "arcTitle": "El Reino Demoníaco",
  "kind": "Combate / historia",
  "level": 96,
  "scene": "demonio",
  "sceneName": "El Reino Demoníaco",
  "team": [
   {
    "cardId": "hero-ssj4",
    "level": 97
   },
   {
    "cardId": "daikon-purificado",
    "level": 97
   },
   {
    "cardId": "aka-kaioken",
    "level": 97
   },
   {
    "cardId": "glacier-negro",
    "level": 97
   },
   {
    "cardId": "yuna",
    "level": 97
   },
   {
    "cardId": "escaro",
    "level": 97
   }
  ],
  "enemies": [
   {
    "cardId": "gomahra-tercer-ojo",
    "level": 92
   },
   {
    "cardId": "baby",
    "level": 92
   }
  ],
  "rewardStones": 313,
  "rewardZeni": 55700,
  "grantCards": [],
  "measurementTurns": 6
 },
 {
  "id": 103,
  "title": "Saito protege a su familia",
  "arc": 9,
  "arcTitle": "El Reino Demoníaco",
  "kind": "Historia + combate",
  "level": 97,
  "scene": "demonio",
  "sceneName": "El Reino Demoníaco",
  "team": [
   {
    "cardId": "hero-ssj4",
    "level": 97
   },
   {
    "cardId": "yuna",
    "level": 97
   },
   {
    "cardId": "daikon-purificado",
    "level": 95
   },
   {
    "cardId": "aka",
    "level": 97
   }
  ],
  "enemies": [
   {
    "cardId": "baby",
    "level": 99,
    "boss": true
   },
   {
    "cardId": "darko",
    "level": 99,
    "displayLabel": "Guardia de Baby"
   }
  ],
  "rewardStones": 316,
  "rewardZeni": 56400,
  "grantCards": []
 },
 {
  "id": 104,
  "title": "Limit Breaker, a solas",
  "arc": 9,
  "arcTitle": "El Reino Demoníaco",
  "kind": "Combate / historia",
  "level": 98,
  "scene": "demonio",
  "sceneName": "El Reino Demoníaco",
  "team": [
   {
    "cardId": "hero-ssj4",
    "level": 99
   },
   {
    "cardId": "aka-kaioken",
    "level": 99
   },
   {
    "cardId": "daikon-purificado",
    "level": 97
   },
   {
    "cardId": "yuna",
    "level": 99
   },
   {
    "cardId": "glacier-negro",
    "level": 99
   },
   {
    "cardId": "panzy",
    "level": 99
   }
  ],
  "enemies": [
   {
    "cardId": "gomahra-tercer-ojo",
    "level": 96,
    "boss": true
   },
   {
    "cardId": "super-c17-gt",
    "level": 94
   }
  ],
  "rewardStones": 319,
  "rewardZeni": 57100,
  "grantCards": []
 },
 {
  "id": 105,
  "title": "La lección de Daikon",
  "arc": 9,
  "arcTitle": "El Reino Demoníaco",
  "kind": "Historia / flashback",
  "level": 99,
  "scene": "demonio",
  "sceneName": "El Reino Demoníaco",
  "team": [],
  "enemies": [],
  "rewardStones": 282,
  "rewardZeni": 57800,
  "grantCards": [],
  "noBattle": true
 },
 {
  "id": 106,
  "title": "La elección de Cellion",
  "arc": 9,
  "arcTitle": "El Reino Demoníaco",
  "kind": "Historia + combate",
  "level": 100,
  "scene": "demonio",
  "sceneName": "El Reino Demoníaco",
  "team": [
   {
    "cardId": "hero-ssj4",
    "level": 100
   },
   {
    "cardId": "lapis-super",
    "level": 100
   },
   {
    "cardId": "rudo-super",
    "level": 98
   }
  ],
  "enemies": [
   {
    "cardId": "cellion-perfecto",
    "level": 103,
    "boss": true
   }
  ],
  "rewardStones": 325,
  "rewardZeni": 58500,
  "grantCards": []
 },
 {
  "id": 107,
  "title": "Zuke, Korn y Nasu",
  "arc": 9,
  "arcTitle": "El Reino Demoníaco",
  "kind": "Historia + combate",
  "level": 101,
  "scene": "demonio",
  "sceneName": "El Reino Demoníaco",
  "team": [
   {
    "cardId": "hero-ssj4",
    "level": 101
   },
   {
    "cardId": "daikon-purificado",
    "level": 99
   },
   {
    "cardId": "nasu",
    "level": 101
   },
   {
    "cardId": "glacier",
    "level": 101
   }
  ],
  "enemies": [
   {
    "cardId": "zuke-ssj",
    "level": 103,
    "boss": true
   },
   {
    "cardId": "korn-ssj",
    "level": 103,
    "boss": true
   }
  ],
  "rewardStones": 328,
  "rewardZeni": 59200,
  "grantCards": []
 },
 {
  "id": 108,
  "title": "Gomahra invade el exterior",
  "arc": 9,
  "arcTitle": "El Reino Demoníaco",
  "kind": "Historia + combate",
  "level": 102,
  "scene": "demonio",
  "sceneName": "El Reino Demoníaco",
  "team": [
   {
    "cardId": "hero-ssj4",
    "level": 103
   },
   {
    "cardId": "nailo-orange",
    "level": 103
   },
   {
    "cardId": "glorio",
    "level": 103
   },
   {
    "cardId": "lapis-super",
    "level": 103
   },
   {
    "cardId": "nasu-ssj",
    "level": 103
   },
   {
    "cardId": "daikon-purificado",
    "level": 101
   }
  ],
  "enemies": [
   {
    "cardId": "gomahra-tercer-ojo",
    "level": 100,
    "boss": true
   },
   {
    "cardId": "super-c17-gt",
    "level": 98
   },
   {
    "cardId": "eis-shenron",
    "level": 98
   },
   {
    "cardId": "cellion-perfecto",
    "level": 98
   }
  ],
  "rewardStones": 331,
  "rewardZeni": 59900,
  "grantCards": []
 },
 {
  "id": 109,
  "title": "El cielo se abre sobre el mundo exterior",
  "arc": 10,
  "arcTitle": "La guerra del mundo exterior",
  "kind": "Historia y combate de guerra",
  "level": 103,
  "scene": "ciudad",
  "sceneName": "La guerra del mundo exterior",
  "team": [
   {
    "cardId": "hero-ssj4",
    "level": 103
   },
   {
    "cardId": "nasu",
    "level": 103
   },
   {
    "cardId": "aka",
    "level": 103
   },
   {
    "cardId": "kameshi-100",
    "level": 103
   },
   {
    "cardId": "yuna",
    "level": 103
   },
   {
    "cardId": "lapis-super",
    "level": 103
   }
  ],
  "enemies": [
   {
    "cardId": "capitan-vorgath",
    "level": 104,
    "displayLabel": "Oleada de Vorgath"
   },
   {
    "cardId": "brukk",
    "level": 104,
    "displayLabel": "Oleada de Brukk"
   },
   {
    "cardId": "sylthara",
    "level": 104,
    "displayLabel": "Oleada de Sylthara"
   }
  ],
  "rewardStones": 334,
  "rewardZeni": 60600,
  "grantCards": []
 },
 {
  "id": 110,
  "title": "Alas y sombra",
  "arc": 10,
  "arcTitle": "La guerra del mundo exterior",
  "kind": "Combate por parejas",
  "level": 104,
  "scene": "ciudad",
  "sceneName": "La guerra del mundo exterior",
  "team": [
   {
    "cardId": "aka",
    "level": 104
   },
   {
    "cardId": "kameshi-100",
    "level": 104
   },
   {
    "cardId": "yuna",
    "level": 104
   },
   {
    "cardId": "kaito-kaioken",
    "level": 104
   },
   {
    "cardId": "lapis-super",
    "level": 104
   }
  ],
  "enemies": [
   {
    "cardId": "sylthara",
    "level": 106,
    "boss": true
   },
   {
    "cardId": "umbrak",
    "level": 106,
    "boss": true
   }
  ],
  "rewardStones": 337,
  "rewardZeni": 61300,
  "grantCards": []
 },
 {
  "id": 111,
  "title": "El ogro y las dos espadas",
  "arc": 10,
  "arcTitle": "La guerra del mundo exterior",
  "kind": "Combate por parejas",
  "level": 105,
  "scene": "ciudad",
  "sceneName": "La guerra del mundo exterior",
  "team": [
   {
    "cardId": "rudo-super",
    "level": 106
   },
   {
    "cardId": "yuna",
    "level": 106
   },
   {
    "cardId": "nasu",
    "level": 106
   },
   {
    "cardId": "nino-saito",
    "level": 106
   }
  ],
  "enemies": [
   {
    "cardId": "brukk",
    "level": 103,
    "boss": true
   },
   {
    "cardId": "pyraxis",
    "level": 103,
    "boss": true
   }
  ],
  "rewardStones": 340,
  "rewardZeni": 62000,
  "grantCards": []
 },
 {
  "id": 112,
  "title": "El Capitán Vorgath",
  "arc": 10,
  "arcTitle": "La guerra del mundo exterior",
  "kind": "Combate de jefe",
  "level": 106,
  "scene": "ciudad",
  "sceneName": "La guerra del mundo exterior",
  "team": [
   {
    "cardId": "hero-ssj4",
    "level": 107
   },
   {
    "cardId": "daikon-purificado",
    "level": 105
   }
  ],
  "enemies": [
   {
    "cardId": "capitan-vorgath",
    "level": 104,
    "boss": true
   }
  ],
  "rewardStones": 343,
  "rewardZeni": 62700,
  "grantCards": []
 },
 {
  "id": 113,
  "title": "Naraka, el hermano mayor",
  "arc": 10,
  "arcTitle": "La guerra del mundo exterior",
  "kind": "Combate e historia",
  "level": 107,
  "scene": "ciudad",
  "sceneName": "La guerra del mundo exterior",
  "team": [
   {
    "cardId": "nailo-potencial",
    "level": 107
   },
   {
    "cardId": "escaro",
    "level": 107
   }
  ],
  "enemies": [
   {
    "cardId": "naraka",
    "level": 109,
    "boss": true
   }
  ],
  "rewardStones": 346,
  "rewardZeni": 63400,
  "grantCards": []
 },
 {
  "id": 114,
  "title": "Zakuro, el Kaioshin que quiso ser dios",
  "arc": 10,
  "arcTitle": "La guerra del mundo exterior",
  "kind": "Combate de jefe",
  "level": 108,
  "scene": "ciudad",
  "sceneName": "La guerra del mundo exterior",
  "team": [
   {
    "cardId": "hero-ssj4",
    "level": 109
   },
   {
    "cardId": "kaito",
    "level": 109
   },
   {
    "cardId": "aka",
    "level": 109
   },
   {
    "cardId": "general-luno",
    "level": 109
   }
  ],
  "enemies": [
   {
    "cardId": "zakuro",
    "level": 106,
    "boss": true
   }
  ],
  "rewardStones": 349,
  "rewardZeni": 64100,
  "grantCards": []
 },
 {
  "id": 115,
  "title": "Los que no se arrodillan ni se redimen",
  "arc": 10,
  "arcTitle": "La guerra del mundo exterior",
  "kind": "Combate múltiple",
  "level": 109,
  "scene": "ciudad",
  "sceneName": "La guerra del mundo exterior",
  "team": [
   {
    "cardId": "hero-ssj4",
    "level": 109
   },
   {
    "cardId": "nasu-ssj",
    "level": 109
   },
   {
    "cardId": "daikon-purificado",
    "level": 107
   },
   {
    "cardId": "yuna",
    "level": 109
   }
  ],
  "enemies": [
   {
    "cardId": "cellion-perfecto",
    "level": 108
   },
   {
    "cardId": "zuke-ssj",
    "level": 108
   },
   {
    "cardId": "korn-ssj",
    "level": 108
   },
   {
    "cardId": "baby",
    "level": 107
   }
  ],
  "rewardStones": 352,
  "rewardZeni": 64800,
  "grantCards": []
 },
 {
  "id": 116,
  "title": "Hielo, acero y dos viejos conocidos",
  "arc": 10,
  "arcTitle": "La guerra del mundo exterior",
  "kind": "Combate de jefe y ayuda clave",
  "level": 110,
  "scene": "ciudad",
  "sceneName": "La guerra del mundo exterior",
  "team": [
   {
    "cardId": "glacier",
    "level": 111
   },
   {
    "cardId": "lapis-super",
    "level": 111
   },
   {
    "cardId": "rudo-super",
    "level": 111
   },
   {
    "cardId": "hero-ssj4",
    "level": 111
   },
   {
    "cardId": "aka-kaioken",
    "level": 111
   },
   {
    "cardId": "panzy",
    "level": 111
   }
  ],
  "enemies": [
   {
    "cardId": "super-c17-gt",
    "level": 108,
    "boss": true
   },
   {
    "cardId": "darko",
    "level": 106,
    "displayLabel": "Guardia de la grieta"
   }
  ],
  "rewardStones": 355,
  "rewardZeni": 65500,
  "grantCards": []
 },
 {
  "id": 117,
  "title": "Gomahra domina el cielo",
  "arc": 10,
  "arcTitle": "La guerra del mundo exterior",
  "kind": "Combate de jefe y flashbacks",
  "level": 111,
  "scene": "ciudad",
  "sceneName": "La guerra del mundo exterior",
  "team": [
   {
    "cardId": "hero-ssj4",
    "level": 112
   },
   {
    "cardId": "daikon-purificado",
    "level": 110
   },
   {
    "cardId": "yuna",
    "level": 112
   },
   {
    "cardId": "aka-kaioken",
    "level": 112
   },
   {
    "cardId": "nailo-orange",
    "level": 112
   },
   {
    "cardId": "escaro",
    "level": 112
   }
  ],
  "enemies": [
   {
    "cardId": "gomahra-tercer-ojo",
    "level": 109,
    "boss": true
   },
   {
    "cardId": "eis-shenron",
    "level": 107
   },
   {
    "cardId": "oceanus-shenron",
    "level": 107,
    "displayLabel": "Dragón maligno"
   }
  ],
  "rewardStones": 358,
  "rewardZeni": 66200,
  "grantCards": []
 },
 {
  "id": 118,
  "title": "Limit Breaker",
  "arc": 10,
  "arcTitle": "La guerra del mundo exterior",
  "kind": "Historia y combate de jefe",
  "level": 112,
  "scene": "vacio",
  "sceneName": "La guerra del mundo exterior",
  "team": [
   {
    "cardId": "hero-ssj4",
    "level": 113
   },
   {
    "cardId": "yuna",
    "level": 113
   },
   {
    "cardId": "daikon-purificado",
    "level": 111
   },
   {
    "cardId": "nasu-ssj",
    "level": 113
   },
   {
    "cardId": "aka-kaioken",
    "level": 113
   },
   {
    "cardId": "lapis-super",
    "level": 113
   }
  ],
  "enemies": [
   {
    "cardId": "gomahra-tercer-ojo",
    "level": 110,
    "boss": true
   },
   {
    "cardId": "eis-shenron",
    "level": 108
   },
   {
    "cardId": "oceanus-shenron",
    "level": 108,
    "displayLabel": "Dragón maligno"
   }
  ],
  "rewardStones": 361,
  "rewardZeni": 66900,
  "grantCards": [
   "hero-ssj4-lb"
  ]
 },
 {
  "id": 119,
  "title": "El ojo arrancado",
  "arc": 10,
  "arcTitle": "La guerra del mundo exterior",
  "kind": "Combate final de contención",
  "level": 114,
  "scene": "vacio",
  "sceneName": "La guerra del mundo exterior",
  "team": [
   {
    "cardId": "hero-ssj4-lb",
    "level": 114
   },
   {
    "cardId": "yuna",
    "level": 114
   },
   {
    "cardId": "nailo-orange",
    "level": 114
   },
   {
    "cardId": "escaro",
    "level": 114
   },
   {
    "cardId": "naraka",
    "level": 114
   },
   {
    "cardId": "zakuro",
    "level": 114
   }
  ],
  "enemies": [
   {
    "cardId": "gomahra-tercer-ojo",
    "level": 112,
    "boss": true
   },
   {
    "cardId": "tamagami-1",
    "level": 115,
    "boss": true,
    "displayLabel": "Tamagami forzado"
   }
  ],
  "rewardStones": 364,
  "rewardZeni": 67600,
  "grantCards": []
 },
 {
  "id": 120,
  "title": "Generaciones",
  "arc": 10,
  "arcTitle": "La guerra del mundo exterior",
  "kind": "Historia y epílogo",
  "level": 115,
  "scene": "capital",
  "sceneName": "La guerra del mundo exterior",
  "team": [],
  "enemies": [],
  "rewardStones": 327,
  "rewardZeni": 68300,
  "grantCards": [],
  "noBattle": true
 }
];

export const SAGA2_DIALOGUE: Record<number, StoryScene[]> = {
 "61": [
  {
   "title": "Escena 1 — Un desayuno sin sirenas",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "La casa junto al río no es un refugio. Tiene ventanas sin tapar, una cocina que huele a pan y un jardín que Nailo riega como si cada tomate fuera un tratado de paz. Nadie mira el cielo cada cinco minutos. Casi nadie.",
     "arts": [
      "nailo"
     ]
    },
    {
     "speaker": "Rudo",
     "text": "Hoy hay huevos, arroz, fruta y pan de verdad. Repito: pan de verdad. Que conste en acta.",
     "note": "poniendo platos",
     "art": "rudo"
    },
    {
     "speaker": "Lapis",
     "text": "Consta. También consta que has dicho «de verdad» cuatro veces.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "Porque durante meses comimos cosas que Kai llamaba infusión y Aka llamaba castigo.",
     "art": "rudo"
    },
    {
     "speaker": "Kai",
     "text": "Mis infusiones eran medicinales.",
     "note": "humano, con su mechón rubio y una taza enorme",
     "art": "kaito"
    },
    {
     "speaker": "Aka",
     "text": "Eran agua con hierbas y tristeza, Kai.",
     "art": "aka"
    },
    {
     "speaker": "Kai",
     "text": "La tristeza era vuestra. Yo solo ponía las hierbas.",
     "art": "kaito"
    },
    {
     "speaker": "{hero}",
     "text": "Hoy no ha sonado ninguna alarma.",
     "note": "mirando por la ventana, {distraido}",
     "art": "hero-base"
    },
    {
     "speaker": "Nailo",
     "text": "Tampoco sonó ayer. Ni anteayer.",
     "art": "nailo"
    },
    {
     "speaker": "{hero}",
     "text": "Ya. Es raro.",
     "art": "hero-base"
    },
    {
     "speaker": "Aka",
     "text": "Es paz, {hero}. Se supone que es así de aburrida.",
     "art": "aka"
    },
    {
     "speaker": "{hero}",
     "text": "No digo que sea mala. Digo que mi cuerpo no se la cree. Me despierto a las cinco, entreno, miro el cielo... y luego no pasa nada.",
     "art": "hero-base"
    },
    {
     "speaker": "Daikon",
     "text": "Eso no es un defecto. Es un guerrero buscando una guerra que ya terminó. Dale tiempo. Y dale desayuno, que con el estómago vacío todo parece una amenaza.",
     "note": "entrando con leña, sereno, con la cola enroscada a la cintura",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Rudo",
     "text": "El mentor ha hablado. Come.",
     "art": "rudo"
    },
    {
     "speaker": "{hero}",
     "text": "¿Y tú, Daikon? ¿También te despiertas a las cinco?",
     "note": "casi sonríe",
     "art": "hero-base"
    },
    {
     "speaker": "Daikon",
     "text": "Yo me despierto antes. La diferencia es que ya no me enfado con el silencio. Lo saludo.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Kai",
     "text": "Yo duermo como un tronco. Ser humano otra vez tiene ventajas: hambre normal, sueño normal, y nadie me pide que escuche el ki de tres galaxias antes del café.",
     "art": "kaito"
    },
    {
     "speaker": "Aka",
     "text": "Echas de menos las antenas.",
     "art": "aka"
    },
    {
     "speaker": "Kai",
     "text": "Echo de menos no tener que usar la puerta. Las antenas, no. Bueno... un poco sí.",
     "art": "kaito"
    },
    {
     "speaker": "Narración",
     "text": "Kai se lleva una mano a la frente, donde antes nacían las antenas, y se queda quieto un instante, como quien escucha una habitación que ya no existe. Solo oye la tetera.",
     "arts": [
      "kaito"
     ]
    },
    {
     "speaker": "{hero}",
     "text": "¿Todavía intentas oírle?",
     "art": "hero-base"
    },
    {
     "speaker": "Kai",
     "text": "A veces. Kaito era el nombre que usábamos cuando Kaio y yo compartíamos cuerpo, ki y manías. Al separarnos tras la guerra contra Morgana, cada uno recuperó lo suyo... y pagó lo suyo. Yo me quedé humano, con mi mechón, mi hambre normal y una parte de mi ki perdida por el camino. Sin antenas y sin percepción divina. Kaio volvió a su planeta, entero y aparte, con sus chistes malos y su orgullo intacto. No es Shin el Kaioshin, no es una voz en mi cabeza y no es una forma a la que pueda volver cuando me convenga.",
     "art": "kaito"
    },
    {
     "speaker": "Aka",
     "text": "¿Y si un día lo necesitas?",
     "art": "aka"
    },
    {
     "speaker": "Kai",
     "text": "Le escribo. O le grito al cielo, como todo el mundo. Soy Kai. Solo Kai. Me costó una guerra entender que eso no es ser menos.",
     "art": "kaito"
    },
    {
     "speaker": "Daikon",
     "text": "Nadie aquí es menos por no tener un origen claro. Tú, {hero}, tampoco. Yo no sé de dónde vienes, y no soy tu abuelo de sangre: soy tu abuelo de elección, porque te elegí y me elegiste. Eso basta. Lo demás es ruido de archivo.",
     "art": "daikon-purificado"
    }
   ]
  },
  {
   "title": "Escena 2 — El anuncio",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "La televisión, encendida solo para oír el tiempo, cambia de repente a una fanfarria. Un estadio enorme. Fuegos artificiales. Y una capa que todo el planeta reconoce."
    },
    {
     "speaker": "Presentadora",
     "text": "¡Damas y caballeros! ¡Tras años de espera, vuelve el acontecimiento que une a la Tierra entera! ¡El Torneo de Artes Marciales abre sus puertas a luchadores de todo el mundo!",
     "note": "en pantalla, con la voz de siempre"
    },
    {
     "speaker": "Satán Jr.",
     "text": "¡Ja, ja, ja! ¡Que vengan los valientes! ¡El campeón honorario estará allí para saludar a la nueva generación! ¡Y que nadie se preocupe: si algún monstruo aparece, ya sabéis que mi abuelo, el gran Mr. Satan, lo habría mirado muy fijamente! ¡Yo heredé el título y la capa, no sus hazañas!",
     "note": "en pantalla, puño en alto"
    },
    {
     "speaker": "Aka",
     "text": "Este hombre se atribuiría hasta la salida del sol.",
     "art": "aka"
    },
    {
     "speaker": "Rudo",
     "text": "Pero la gente lo quiere. Y, ojo, nunca se esconde cuando hay cámaras. Eso también es una clase de valor.",
     "art": "rudo"
    },
    {
     "speaker": "Presentadora",
     "text": "¡Inscripciones abiertas! ¡Combates por eliminatorias, reglas clásicas, ring de piedra y gloria eterna para quien se alce con el título!"
    },
    {
     "speaker": "{hero}",
     "text": "Un torneo...",
     "note": "sin apartar la vista",
     "art": "hero-base"
    },
    {
     "speaker": "Lapis",
     "text": "Tu ritmo cardíaco ha subido un doce por ciento.",
     "art": "lapis"
    },
    {
     "speaker": "{hero}",
     "text": "No es miedo.",
     "art": "hero-base"
    },
    {
     "speaker": "Lapis",
     "text": "No he dicho que lo sea.",
     "art": "lapis"
    },
    {
     "speaker": "Nailo",
     "text": "Has peleado por sobrevivir, por vengar, por sellar a Morgana. Nunca has peleado porque sí. Porque te apetecía medirte con alguien y luego estrecharle la mano.",
     "art": "nailo"
    },
    {
     "speaker": "{hero}",
     "text": "¿Y si me reconocen? ¿Y si alguien pregunta quién soy?",
     "art": "hero-base"
    },
    {
     "speaker": "Daikon",
     "text": "Dirás tu nombre. El que elegiste tú. Y pelearás como {art} {saiyan} que eres, sin esconder el aura ni pedir perdón por existir. Alguien de tu época no tiene por qué vivir como un secreto, aunque queden otros saiyans como Daikon o los compañeros de Hatchi.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Aka",
     "text": "Un momento. ¿Estamos hablando en serio? ¿{hero}, en televisión, delante de medio planeta?",
     "art": "aka"
    },
    {
     "speaker": "Kai",
     "text": "Aka...",
     "art": "kaito"
    },
    {
     "speaker": "Aka",
     "text": "No, dejadme. Hemos pasado años escondiéndonos de Glacier, de Morgana, de todo. ¿Y ahora vamos a poner a {hero} en un ring con focos?",
     "art": "aka"
    },
    {
     "speaker": "Narración",
     "text": "En la pantalla, un comunicado frío del imperio de Glacier confirma que la caza de saiyans sigue revocada. Nadie brinda por ello.",
     "arts": [
      "glacier"
     ]
    },
    {
     "speaker": "Aka",
     "text": "Su firma no resucita a nadie.",
     "note": "sin mirar la pantalla",
     "art": "aka"
    },
    {
     "speaker": "{hero}",
     "text": "Aka. No quiero esconderme más. No porque no tenga miedo. Porque quiero saber cómo se siente pelear y que al final solo haya un aplauso. Sin muertos. Sin sellos. Sin fin del mundo.",
     "art": "hero-base"
    },
    {
     "speaker": "Aka",
     "text": "...Vale. Pero me inscribo yo también. Si alguien va a darte una paliza en televisión, que sea alguien de confianza.",
     "note": "tras una pausa larga",
     "art": "aka"
    },
    {
     "speaker": "Rudo",
     "text": "¡Esa es la actitud! Yo también. Y Lapis.",
     "art": "rudo"
    },
    {
     "speaker": "Lapis",
     "text": "Yo no he dicho nada.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "Tu silencio era un sí con datos.",
     "art": "rudo"
    },
    {
     "speaker": "Kai",
     "text": "Yo iré de público y de botiquín emocional. Y de catador oficial de puestos de comida.",
     "art": "kaito"
    },
    {
     "speaker": "Nailo",
     "text": "Yo observaré. Alguien tiene que recordar a este grupo que meditar también es entrenar.",
     "art": "nailo"
    },
    {
     "speaker": "Daikon",
     "text": "Y yo estaré en la grada, como mentor. Que es una forma elegante de decir que voy a sufrir con cada golpe que recibas.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "{hero}",
     "text": "Pues nos inscribimos. Todos.",
     "note": "sonríe de verdad, por primera vez en días",
     "art": "hero-base"
    }
   ]
  },
  {
   "title": "Escena 3 — Un eco en el estadio vacío",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Esa noche, {hero} vuela hasta el estadio aún en obras y se sienta en lo alto de la grada. El ring de piedra espera, blanco bajo la luna. En los relatos de otro universo que Kai les ha contado, en un torneo como este otros saiyans rieron, comieron hasta reventar y se midieron sin odio.",
     "arts": [
      "hero-base"
     ]
    }
   ]
  },
  {
   "title": "Escena 3 — Un eco en el estadio vacío",
   "flashback": true,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Un estadio antiguo, un presentador más joven, un luchador de pelo imposible pidiendo la carta de un restaurante entero y otro, de frente orgullosa y brazos cruzados, fingiendo que no le importaba el sorteo."
    },
    {
     "speaker": "Narración",
     "text": "Goku (eco, alegre): ¡Qué bien! ¡Si gano, comemos todos! ¡Y si pierdo... también comemos todos, que para eso hemos venido!",
     "arts": [
      "goku"
     ]
    },
    {
     "speaker": "Narración",
     "text": "Vegeta (eco, seco): Kakarot, algún día tu estómago nos meterá en una guerra.",
     "arts": [
      "vegeta"
     ]
    },
    {
     "speaker": "Narración",
     "text": "Goku: ¡Pero hoy no! ¡Hoy toca pelear y divertirse!",
     "arts": [
      "goku"
     ]
    }
   ]
  },
  {
   "title": "Escena 3 — Un eco en el estadio vacío",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "El eco se apaga. {hero} no los conoció; son leyenda de otro tiempo y de otro cielo. Pero la idea se le queda pegada al pecho como una semilla: pelear y divertirse. Qué concepto tan escandaloso.",
     "arts": [
      "hero-base"
     ]
    },
    {
     "speaker": "{hero}",
     "text": "Vale. Probemos.",
     "note": "en voz baja, al ring vacío",
     "art": "hero-base"
    }
   ]
  }
 ],
 "62": [
  {
   "title": "Escena 1 — Caparazones en la arena",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Amanecer. La playa está vacía salvo por un hombre que carga un caparazón de entrenamiento enorme, corre sobre la arena mojada y luego se pone a hacer flexiones con dos dedos, canturreando. Su gi es de un azul verdoso de mar en calma, con ribetes blancos como espuma, y en el pecho lleva bordada una tortuga nadando sobre tres olas.",
     "arts": [
      "kameshi"
     ]
    },
    {
     "speaker": "Kameshi",
     "text": "¡Noventa y ocho! ¡Noventa y nueve! ¡Cien! ¡Y ahora, a desayunar como un campeón... cuando encuentre dónde dejé la mochila!",
     "art": "kameshi"
    },
    {
     "speaker": "{hero}",
     "text": "Perdona. ¿Ese símbolo...?",
     "note": "aterrizando a unos metros",
     "art": "hero-base"
    },
    {
     "speaker": "Kameshi",
     "text": "¿La tortuga? Escuela Tortuga, {amigo}. Resurgida. O en proceso de resurgir, que suena menos épico pero es más verdad. Soy Kameshi, maestro y alumno único, de momento. ¿Y tú eres...? Espera. Ese ki. Tú eres {hero}, ¿verdad? ¡La persona del sello de Morgana! ¡Te vi en las noticias!",
     "note": "incorporándose, sonriente",
     "art": "kameshi"
    },
    {
     "speaker": "{hero}",
     "text": "Prefiero que me conozcan por el torneo, si puede ser.",
     "art": "hero-base"
    },
    {
     "speaker": "Kameshi",
     "text": "Hecho. Aquí eres alguien que madruga para entrenar. Eso ya dice mucho. La Escuela Tortuga siempre ha creído en tres cosas: entrenar, descansar y comer bien. En ese orden... bueno, el maestro Roshi a veces cambiaba el orden.",
     "art": "kameshi"
    },
    {
     "speaker": "Aka",
     "text": "¿Roshi? ¿El Duende Tortuga?",
     "note": "llegando con Kai y Rudo",
     "art": "aka"
    },
    {
     "speaker": "Kameshi",
     "text": "El mismo. No lo conocí en persona; murió hace mucho. De él llegaron hasta este mundo, como relatos de otro universo, cartas copiadas y ejercicios escritos en servilletas. Levanté mi casa junto al mar siguiendo aquellas descripciones, tabla a tabla. Cada tabla me enseñó algo. La mayoría, a usar el martillo sin golpearme el dedo.",
     "art": "kameshi"
    },
    {
     "speaker": "Kai",
     "text": "¿Y el gi? No es el naranja clásico.",
     "art": "kaito"
    },
    {
     "speaker": "Kameshi",
     "text": "Es mío. La tortuga de siempre, pero sobre olas: porque la escuela ya no vive solo en una islita, vive donde haya alguien dispuesto a aprender despacio. Roshi decía que copiar el traje sin copiar el corazón es disfrazarse. Yo prefiero heredar el corazón y coserme mi propio traje.",
     "art": "kameshi"
    },
    {
     "speaker": "Rudo",
     "text": "Me gusta este hombre. Habla como un cocinero: despacio y con fundamento.",
     "art": "rudo"
    }
   ]
  },
  {
   "title": "Escena 2 — Lo que dejó el maestro — Flashback",
   "flashback": true,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Una casita rosa junto al mar, hace generaciones. La arena guarda huellas de entrenamientos antiguos y, en el eco de la marea, aún se oye la voz del maestro, con una seriedad repentina."
    },
    {
     "speaker": "Narración",
     "text": "Roshi (eco): Escuchadme bien, porque esto no viene en ningún libro. Se entrena para vivir mejor, no para vivir peleando. El que solo sabe golpear, un día se queda sin nada que proteger. Moveos bien, comed bien, descansad bien... y cuando toque pelear, pelead con todo el corazón. Esa es la Escuela Tortuga."
    },
    {
     "speaker": "Narración",
     "text": "Goku (eco, jovencísimo, con la boca llena): ¡Sí, maestro! ¿Puedo repetir arroz?",
     "arts": [
      "goku"
     ]
    },
    {
     "speaker": "Narración",
     "text": "Roshi: ...Ese es mi alumno. Por desgracia y por orgullo."
    }
   ]
  },
  {
   "title": "Escena 2 — Lo que dejó el maestro",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "El eco se disuelve en el sonido de las olas. Kameshi mira el mar como quien mira una foto de familia.",
     "arts": [
      "kameshi"
     ]
    },
    {
     "speaker": "Kameshi",
     "text": "Esa frase está pintada en la pared del dojo. «Se entrena para vivir mejor». Cuando la leí, supe que tenía que reabrir la escuela. Aunque al principio solo viniera yo. Y un cangrejo. El cangrejo ya no viene, creo que se apuntó a otra cosa.",
     "art": "kameshi"
    },
    {
     "speaker": "{hero}",
     "text": "¿Y por qué el torneo?",
     "art": "hero-base"
    },
    {
     "speaker": "Kameshi",
     "text": "Porque una escuela que nadie ve es solo un hombre haciendo flexiones en una playa. Quiero que los chavales vean que se puede ser fuerte sin ser un monstruo. Y, no te voy a mentir, quiero medirme con los mejores. Contigo, por ejemplo.",
     "art": "kameshi"
    },
    {
     "speaker": "Aka",
     "text": "Directo. Me cae bien y me preocupa a partes iguales.",
     "art": "aka"
    },
    {
     "speaker": "Kameshi",
     "text": "Un asalto de entrenamiento, {hero}. Sin transformaciones, sin volar, solo técnica. Si me ganas, te invito a desayunar. Si te gano yo... también te invito, que la Escuela Tortuga no deja a nadie con hambre.",
     "art": "kameshi"
    },
    {
     "speaker": "Daikon",
     "text": "Acepta, {hero}. Hay maestros que enseñan golpeando y maestros que enseñan esperando. Este parece de los segundos. Esos son los peligrosos.",
     "note": "llegando, observando el gi con respeto",
     "art": "daikon-purificado"
    }
   ]
  },
  {
   "title": "Escena 3 — Paso de la marea",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "El asalto es una conversación con los puños. {hero} ataca rápido y Kameshi no está donde debería estar: se mueve como el agua que se retira, cede, gira, y de pronto la ola vuelve. Un barrido. Una palma abierta que frena el puño de {hero} sin temblar. Técnica pura, sin una gota de ki desperdiciada.",
     "arts": [
      "hero-base",
      "kameshi"
     ]
    },
    {
     "speaker": "Kameshi",
     "text": "¡Eso es! ¡Fuerte, pero llegas anunciándote! ¡Tu hombro avisa antes que tu puño!",
     "art": "kameshi"
    },
    {
     "speaker": "{hero}",
     "text": "¿Cómo haces eso sin transformarte?",
     "note": "esquivando por poco",
     "art": "hero-base"
    },
    {
     "speaker": "Kameshi",
     "text": "Años de caparazón, {amigo}. Y de mirar el mar. Que conste: no te estoy igualando en poder bruto; si soltaras tu ki, este asalto duraría un parpadeo. Te estoy igualando en técnica porque tú te contienes a nivel humano y yo llevo toda la vida puliendo este nivel. La marea no empuja siempre: espera, y cuando vuelve, vuelve entera. ¡Otra vez!",
     "art": "kameshi"
    },
    {
     "speaker": "{hero}",
     "text": "Vale... ¡ahí voy!",
     "art": "hero-base"
    },
    {
     "speaker": "Narración",
     "text": "{hero} finta, baja el hombro sin avisar y por fin roza la manga de Kameshi. Kameshi ríe, gira sobre la arena y le toca el pecho con dos dedos, justo en el centro. Punto limpio. Los dos se quedan quietos un segundo... y se echan a reír.",
     "arts": [
      "hero-base",
      "kameshi"
     ]
    },
    {
     "speaker": "Kameshi",
     "text": "Empate técnico con ventaja moral para mí, que he madrugado más.",
     "art": "kameshi"
    },
    {
     "speaker": "{hero}",
     "text": "No he perdido así en mi vida. Y no me importa nada. Es... divertido.",
     "art": "hero-base"
    },
    {
     "speaker": "Kameshi",
     "text": "Esa es la lección número uno de la escuela. Si un día vienes al dojo, te la cobro en flexiones.",
     "art": "kameshi"
    },
    {
     "speaker": "Aka",
     "text": "Apuntado: Kameshi, peligroso, simpático y probablemente nuestro rival en el torneo.",
     "art": "aka"
    },
    {
     "speaker": "Rudo",
     "text": "Y ahora desayuno. Lo ha prometido él, pero cocino yo, que no me fío de un hombre que pierde la mochila en una playa vacía.",
     "art": "rudo"
    },
    {
     "speaker": "Kameshi",
     "text": "¡La mochila! ¡Sigue sin aparecer! ¡Ese cangrejo me la ha robado, lo sabía!",
     "art": "kameshi"
    }
   ]
  }
 ],
 "63": [
  {
   "title": "Escena 1 — El estadio a reventar",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "El estadio ruge. Banderas, niños con capas de Satán Jr., puestos de comida y un ring de piedra pulido por generaciones de pies descalzos. La presentadora, micrófono en mano y gafas de sol, parece haber nacido para este momento."
    },
    {
     "speaker": "Presentadora",
     "text": "¡Bienvenidos al Torneo de Artes Marciales! ¡Reglas clásicas, y ojo, que este año vienen escritas en piedra y en los medidores del ring! ¡Gana quien saque a su rival del ring, quien le deje sin poder seguir o quien le obligue a rendirse! ¡Prohibido matar, prohibido usar armas y prohibido, por favor, destruir la Luna otra vez! ¡Y las tres normas que lo cambian todo para nuestros invitados con ki de leyenda: nada de volar para evitar la salida, nada de ki desbordado ni ataques de ki a distancia, y contención a nivel humano durante todo el combate! ¡Los medidores lo registran: si el aura supera el umbral humano, descalificación inmediata! ¡Aquí gana el ring, la técnica y la cabeza, no el planeta que cada uno pueda romper fuera!"
    },
    {
     "speaker": "Satán Jr.",
     "text": "¡Ja, ja! ¡Qué ambiente! ¡Esto me recuerda a las grandes victorias de mi abuelo, que conste que fueron suyas! ¡Que empiece el espectáculo, que el heredero está mirando!",
     "note": "saludando desde el palco"
    },
    {
     "speaker": "Kai",
     "text": "He venido por el deporte. Y por esto. Sobre todo por esto.",
     "note": "con tres brochetas",
     "art": "kaito"
    },
    {
     "speaker": "Lapis",
     "text": "Has comprado en seis puestos distintos.",
     "art": "lapis"
    },
    {
     "speaker": "Kai",
     "text": "Investigación de mercado. Soy un hombre nuevo.",
     "art": "kaito"
    },
    {
     "speaker": "Nailo",
     "text": "Aka sale en el tercer combate. Está tranquila. Demasiado tranquila.",
     "art": "nailo"
    },
    {
     "speaker": "Rudo",
     "text": "Cuando Aka está tranquila es que ya ha planeado doce formas de ganar y dos de perder con dignidad.",
     "art": "rudo"
    },
    {
     "speaker": "{hero}",
     "text": "¿Y contra quién va?",
     "art": "hero-base"
    },
    {
     "speaker": "Lapis",
     "text": "{conyuge}. Luchadora profesional. Veintiséis victorias, una derrota, cero combates aburridos. Pelo suelto, guardia alta, especialidad: contraataque y patadas giratorias.",
     "art": "lapis"
    },
    {
     "speaker": "{hero}",
     "text": "¿La conoces?",
     "art": "hero-base"
    },
    {
     "speaker": "Lapis",
     "text": "La he buscado. Es mi forma de animar.",
     "art": "lapis"
    }
   ]
  },
  {
   "title": "Escena 2 — Yuna contra Aka",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Aka sube al ring con su chaqueta de siempre y la calma de quien ha sobrevivido a cosas peores que un torneo. {conyuge} entra con el pelo suelto cayéndole por la espalda, vendas en las manos y una sonrisa que no promete nada bueno. El público la conoce. El público la adora.",
     "arts": [
      "aka",
      "yuna"
     ]
    },
    {
     "speaker": "{conyuge}",
     "text": "Aka, ¿verdad? He visto lo tuyo contra el ejército de Glacier en los resúmenes. Peleas como quien protege una puerta.",
     "art": "yuna"
    },
    {
     "speaker": "Aka",
     "text": "Y tú peleas como quien la derriba.",
     "art": "aka"
    },
    {
     "speaker": "{conyuge}",
     "text": "Solo si me dejan. ¿Me vas a dejar?",
     "art": "yuna"
    },
    {
     "speaker": "Aka",
     "text": "Ven y compruébalo.",
     "art": "aka"
    },
    {
     "speaker": "Aka",
     "text": "Ki sellado a nivel humano, pies en el ring y nada de volar. Si gano, gano como luchadora. Si pierdo, pierdo igual. Sin excusas de guerra.",
     "note": "tocándose la muñequera medidora, en voz baja",
     "art": "aka"
    },
    {
     "speaker": "{conyuge}",
     "text": "Eso quería oír. Nada de contenerse a medias para luego decir que no era en serio.",
     "art": "yuna"
    },
    {
     "speaker": "Presentadora",
     "text": "¡Comienza el combate!"
    },
    {
     "speaker": "Narración",
     "text": "Aka ataca primero, precisa, sin desperdiciar un paso. {conyuge} cede terreno bailando, pelo y fintas, hasta que el ring se le acaba... y entonces gira. La patada giratoria pasa a un dedo de la cara de Aka. La segunda, Aka la bloquea. La tercera no es una patada: es un amago, y {conyuge} ya está dentro, golpeando el costado, saliendo antes de que Aka pueda agarrar a {conyuge}.",
     "arts": [
      "aka",
      "yuna"
     ]
    },
    {
     "speaker": "Aka",
     "text": "Vale. Eres buena de verdad.",
     "note": "respirando fuerte, casi contenta",
     "art": "aka"
    },
    {
     "speaker": "{conyuge}",
     "text": "Tú también. Por eso no voy a aflojar.",
     "art": "yuna"
    },
    {
     "speaker": "Narración",
     "text": "El intercambio final es de los que se repiten en televisión durante años. Aka acorrala a {conyuge} contra el borde, {conyuge} salta, se apoya en el hombro de Aka como en un escalón y aterriza detrás. Un barrido, un empujón medido, y Aka sale del ring de pie, en la hierba, sin caer. Derrota limpia. {conyuge} le tiende la mano desde el ring.",
     "arts": [
      "aka",
      "yuna"
     ]
    },
    {
     "speaker": "Presentadora",
     "text": "¡{conyuge} gana por salida del ring! ¡Qué combate, señoras y señores, qué combate!"
    },
    {
     "speaker": "Aka",
     "text": "La próxima vez te gano.",
     "note": "aceptando la mano, subiendo de nuevo",
     "art": "aka"
    },
    {
     "speaker": "{conyuge}",
     "text": "La próxima vez te espero. Y trae a {hero}, que quiero medirme con {pron} en serio.",
     "art": "yuna"
    },
    {
     "speaker": "Aka",
     "text": "Cuidado con lo que deseas. {pron} es {terco} como una puerta blindada.",
     "art": "aka"
    },
    {
     "speaker": "{conyuge}",
     "text": "Perfecto. Las puertas blindadas son mi especialidad.",
     "art": "yuna"
    }
   ]
  },
  {
   "title": "Escena 3 — Un asalto que no estaba en el programa",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "{hero} baja a felicitar a Aka y {conyuge} ya está ahí, con una botella de agua y la mirada de quien ha encontrado exactamente lo que buscaba.",
     "arts": [
      "hero-base",
      "aka",
      "yuna"
     ]
    },
    {
     "speaker": "{conyuge}",
     "text": "{hero}. He oído que salvaste el mundo. Enhorabuena. Ahora dime una cosa: ¿sabes pelear cuando nadie se está muriendo?",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "Estoy... aprendiendo.",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "Pues aprende conmigo. Un asalto, aquí, en la zona de calentamiento. Con las reglas del torneo: sin volar, sin ki desbordado y con contención a nivel humano. Quiero ver tus pies, no tu aura.",
     "art": "yuna"
    },
    {
     "speaker": "Kai",
     "text": "Esto es amor a primera vista o una emboscada. En artes marciales a veces es lo mismo.",
     "art": "kaito"
    },
    {
     "speaker": "{hero}",
     "text": "Vale. Pero si te gano, me enseñas esa patada giratoria.",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "Y si te gano yo, me debes una cena. Y no vale huir volando.",
     "art": "yuna"
    },
    {
     "speaker": "Narración",
     "text": "El asalto es breve e intenso. {conyuge} es rápida de una forma distinta a todo lo que {hero} conoce: sin ki desbordado, solo años de ring. {hero} mantiene la contención a nivel humano que exigen las reglas; por eso el asalto se decide por un palmo y no por una diferencia de poder que fuera del tatami sería absurda. {hero} gana por un palmo, frenando el puño a un dedo de su cara. {conyuge} no retrocede. Sonríe.",
     "arts": [
      "yuna",
      "hero-base"
     ]
    },
    {
     "speaker": "{conyuge}",
     "text": "Bien. No has aflojado por ser yo, ni has apretado por ser tú. Eso es respeto. Me gusta.",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "Tú casi me sacas del tatami dos veces.",
     "note": "con las mejillas encendidas",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "Casi. En el torneo no habrá «casi». Nos vemos en el cuadro, {hero}. Y no pierdas antes de llegar a mí, que me enfado.",
     "art": "yuna"
    },
    {
     "speaker": "Aka",
     "text": "Tienes las mejillas encendidas.",
     "note": "mirando a {hero}, divertida",
     "art": "aka"
    },
    {
     "speaker": "{hero}",
     "text": "Es el calor del estadio.",
     "art": "hero-base"
    },
    {
     "speaker": "Aka",
     "text": "Claro. El calor. {conyuge} se llama el calor ahora.",
     "art": "aka"
    }
   ]
  }
 ],
 "64": [
  {
   "title": "Escena 1 — Antenas en la grada",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Luno no parece un general. Parece un músico cansado con uniforme impecable: alto, veluniano, antenas largas que se mueven solas, como si buscaran una emisora lejana. Cada vez que el estadio ruge, sus antenas se encogen.",
     "arts": [
      "general-luno"
     ]
    },
    {
     "speaker": "Luno",
     "text": "Perdonad el ruido. Digo... perdonad que lo oiga todo. Soy el General Luno. Patrulla Galáctica, división de fronteras. Fui compañero de Merus antes de que su camino lo llevara a servir junto a un dios destructor.",
     "art": "general-luno"
    },
    {
     "speaker": "Aka",
     "text": "¿Y vienes a un torneo a ver combates o a detener a alguien?",
     "art": "aka"
    },
    {
     "speaker": "Luno",
     "text": "A escuchar. Mis antenas perciben desgarros entre mundos. Una grieta grande grita. Una pequeña... susurra. Y llevo semanas oyendo un susurro que no debería existir.",
     "art": "general-luno"
    },
    {
     "speaker": "{hero}",
     "text": "¿Morgana?",
     "art": "hero-base"
    },
    {
     "speaker": "Luno",
     "text": "No. Morgana era un tambor. Esto es una uña en un cristal. Viene de abajo, de muy abajo. Del lado demoníaco de la realidad.",
     "art": "general-luno"
    },
    {
     "speaker": "Kai",
     "text": "Abajo, abajo... ¿Reino Demoníaco?",
     "art": "kaito"
    },
    {
     "speaker": "Luno",
     "text": "El mismo que, según los archivos de otro universo, una vez se abrió en la historia antigua de aquel mundo. Los archivos de la Patrulla guardan nombres de aquella época: Shin, el Kaioshin que vigilaba el equilibrio; Glorio, un demonio que acabó peleando junto a los héroes; Panzy, una niña demonio con más valor que muchos generales que conozco.",
     "art": "general-luno"
    },
    {
     "speaker": "Nailo",
     "text": "¿Demonios aliados de los héroes?",
     "art": "nailo"
    },
    {
     "speaker": "Luno",
     "text": "El Reino Demoníaco no es un solo bando, y conviene recordarlo. Tiene reyes, pueblos, niños y traidores, como cualquier mundo. Por eso un susurro desde allí no significa invasión. Significa que alguien, o algo, está tocando la puerta.",
     "art": "general-luno"
    }
   ]
  },
  {
   "title": "Escena 2 — Mini, pero saiyans — Flashback",
   "flashback": true,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Un mundo de cielos extraños y mares imposibles, en la época Daima. Dos saiyans adultos en cuerpos de niños discuten en medio de una calle demoníaca, mientras Shin intenta poner orden y una niña demonio, Panzy, los mira sin miedo. Glorio, serio, vigila la esquina con la mano cerca de su arma.",
     "arts": [
      "shin-adulto",
      "panzy",
      "glorio"
     ]
    },
    {
     "speaker": "Narración",
     "text": "Goku mini (eco, alegre, con su bastón): ¡Eh, Vegeta! ¡Siendo pequeño salto más alto! ¡Mira, mira!",
     "arts": [
      "goku",
      "vegeta"
     ]
    },
    {
     "speaker": "Narración",
     "text": "Vegeta mini (eco, furioso y diminuto): ¡Kakarot, deja de hacer el idiota! ¡Nos han robado el cuerpo, no la dignidad!",
     "arts": [
      "vegeta"
     ]
    },
    {
     "speaker": "Narración",
     "text": "Shin (eco, nervioso): Por favor, bajad la voz... Este reino no perdona a los que llaman la atención.",
     "arts": [
      "shin-adulto"
     ]
    },
    {
     "speaker": "Narración",
     "text": "Panzy (eco, práctica): Pues van a tener que perdonarnos mucho, porque estos dos no saben ni comprar sin pelearse.",
     "arts": [
      "panzy"
     ]
    },
    {
     "speaker": "Narración",
     "text": "Glorio (eco, seco): Que se peleen entre ellos. Mientras no se peleen con todo el barrio, me vale.",
     "arts": [
      "glorio"
     ]
    }
   ]
  },
  {
   "title": "Escena 2 — Mini, pero saiyans",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "El eco se apaga. Luno parpadea: sus antenas han vibrado con el recuerdo ajeno, como cuerdas.",
     "arts": [
      "general-luno"
     ]
    },
    {
     "speaker": "Luno",
     "text": "Eso que habéis sentido es un eco de archivo. La realidad guarda esas escenas cuando una grieta roza el mismo lugar dos veces. Goku y Vegeta, reducidos a niños por una conspiración demoníaca, cruzaron ese reino y volvieron. Si la puerta se está moviendo otra vez, conviene recordar cómo se cruza... y cómo se vuelve.",
     "art": "general-luno"
    },
    {
     "speaker": "Daikon",
     "text": "¿Y qué quieres de nosotros, general?",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Luno",
     "text": "Que sigáis con vuestro torneo. Que la Tierra celebre. Y que, si el susurro se convierte en voz, me dejéis estar cerca. Merus me enseñó que vigilar no es lo mismo que intervenir: un ángel puede advertir y entrenar, pero no puede resolver una guerra por los mortales sin perder su sitio. Estoy aprendiendo la diferencia. A golpes, a veces.",
     "art": "general-luno"
    }
   ]
  },
  {
   "title": "Escena 3 — Prueba de contención",
   "flashback": false,
   "lines": [
    {
     "speaker": "Aka",
     "text": "Pues aprende esto: aquí nadie se fía de un uniforme que aparece sin avisar. Prueba rápida. {hero} y yo atacamos; tú solo contienes. Si nos haces daño, se acabó la conversación.",
     "art": "aka"
    },
    {
     "speaker": "Luno",
     "text": "Justo. En Veluna, la confianza también se firma peleando despacio.",
     "art": "general-luno"
    },
    {
     "speaker": "Narración",
     "text": "Luno no golpea: desvía, gira, usa las antenas para anticipar cada ataque una fracción antes de que nazca. Aka lo acorrala; {hero} finta; Luno respira, cede un paso y los dos puños se cruzan en el aire vacío. Empate limpio.",
     "arts": [
      "general-luno",
      "aka",
      "hero-base"
     ]
    },
    {
     "speaker": "{hero}",
     "text": "Podías haberme tocado.",
     "art": "hero-base"
    },
    {
     "speaker": "Luno",
     "text": "Podía. Y tú podías transformarte. Los dos hemos elegido no hacerlo. Eso, en mi oficio, se llama paz con buena puntería.",
     "art": "general-luno"
    },
    {
     "speaker": "Aka",
     "text": "Vale, general. Puedes quedarte. Pero si tus antenas oyen algo con nombre, nos lo dices. Sin informes de cuarenta páginas.",
     "art": "aka"
    },
    {
     "speaker": "Luno",
     "text": "Trato hecho. Aunque Merus decía que mis informes eran poesía.",
     "note": "casi sonríe",
     "art": "general-luno"
    },
    {
     "speaker": "Kai",
     "text": "Merus decía eso de todo el mundo. Era su forma de no decir que sí.",
     "art": "kaito"
    }
   ]
  }
 ],
 "65": [
  {
   "title": "Escena 1 — El Atalaya sin alarma",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "El Atalaya flota sobre las nubes, blanco y silencioso. Escaro espera con una regadera, porque ser Dios de la Tierra también es acordarse de las macetas. Nailo se inclina con respeto namekiano; Escaro le devuelve el gesto sin solemnidad excesiva. Junto a {hero} han subido también {conyuge}, Kameshi y Daikon, invitados por Escaro.",
     "arts": [
      "escaro",
      "nailo"
     ]
    },
    {
     "speaker": "Escaro",
     "text": "Bienvenidos. Perdonad el desorden: desde que Morgana está sellada, el Atalaya recibe visitas de pájaros. Es la mejor clase de invasión.",
     "art": "escaro"
    },
    {
     "speaker": "Nailo",
     "text": "Dios Escaro, es un honor.",
     "art": "nailo"
    },
    {
     "speaker": "Escaro",
     "text": "El honor es mío, heredero. Y llámame Escaro. Los títulos pesan, y yo ya cargo con un planeta.",
     "art": "escaro"
    },
    {
     "speaker": "{hero}",
     "text": "¿Nos has llamado por las grietas? Luno dice que se oye algo.",
     "art": "hero-base"
    },
    {
     "speaker": "Escaro",
     "text": "Luno oye bien. Pero hoy no os he llamado por eso. Os he llamado porque ganasteis una guerra y nadie os ha enseñado a estar en paz. Eso también es trabajo de un dios: recordar a los héroes que coman, duerman y miren el cielo sin buscar enemigos.",
     "art": "escaro"
    },
    {
     "speaker": "{conyuge}",
     "text": "Yo solo venía porque Kameshi dijo que aquí arriba el té es legendario.",
     "note": "mirando las nubes, pelo al viento",
     "art": "yuna"
    },
    {
     "speaker": "Kameshi",
     "text": "Y porque querías ver si a {hero} le tiembla la taza en sitios sagrados.",
     "art": "kameshi"
    },
    {
     "speaker": "{conyuge}",
     "text": "Eso también. Le tiembla. Apuntado.",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "No me tiembla.",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "Estás agarrando la taza como si fuera un escudo.",
     "art": "yuna"
    },
    {
     "speaker": "Escaro",
     "text": "En el Reino Demoníaco hay quien dice que un dios es solo un vigilante con buena vista. En los archivos de otro universo, Shin, el Kaioshin de aquel mundo, dejó escrito algo parecido: que mirar el mundo no basta, hay que quererlo en sus días aburridos. Tenía razón. Los días aburridos son el premio.",
     "note": "sirviendo té",
     "art": "escaro"
    }
   ]
  },
  {
   "title": "Escena 2 — Lo que guarda el archivo del Atalaya",
   "flashback": false,
   "lines": [
    {
     "speaker": "Daikon",
     "text": "Escaro. Sé honesto conmigo. El susurro que oye Luno, ¿es el Reino Demoníaco de la época de Gomah y su corte, o es otra cosa?",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Escaro",
     "text": "Es un roce, Daikon. Como cuando una rama toca una ventana. En mis archivos quedan nombres de aquel cruce: Glorio, que cambió de bando por lealtad; Panzy, que ayudó a héroes que ni siquiera eran de su mundo; Shin, que pagó precios que no salen en las canciones. Si un día hay que cruzar, no se cruzará a ciegas ni con odio. Se cruzará sabiendo que al otro lado también vive gente.",
     "art": "escaro"
    },
    {
     "speaker": "{hero}",
     "text": "¿Y si al otro lado nos espera algo peor que Morgana?",
     "art": "hero-base"
    },
    {
     "speaker": "Escaro",
     "text": "Entonces lo afrontaremos. Pero no hoy. Hoy tu única misión es terminarte el té y no entrenar hasta caer. {art} {saiyan} que solo sabe ser arma acaba rompiéndose en tiempos de paz. Tú eres más que eso, {hero}. Tu origen sigue siendo un misterio incluso para mí, y no necesitas resolverlo para merecer una vida. Eres una persona joven con derecho a un torneo.",
     "art": "escaro"
    },
    {
     "speaker": "Kameshi",
     "text": "El maestro Roshi habría firmado eso. Y luego habría pedido más té.",
     "art": "kameshi"
    },
    {
     "speaker": "{conyuge}",
     "text": "Y yo firmo lo del torneo. Mañana te toca ganar tu combate, {hero}. No me dejes sin final.",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "¿Tanto quieres pelear conmigo?",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "Quiero pelear contigo en el ring, con público y reglas. Lo demás ya lo iremos viendo.",
     "art": "yuna"
    }
   ]
  },
  {
   "title": "Escena 3 — Percepción en calma",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Escaro propone un ejercicio ridículo y perfecto: cerrar los ojos y contar los ki del estadio dormido, sin buscar amenazas. {hero} respira. Al principio solo oye peligro. Luego oye niños soñando, cocineros madrugando, a Rudo roncando como un motor honesto.",
     "arts": [
      "escaro",
      "hero-base",
      "rudo"
     ]
    },
    {
     "speaker": "{hero}",
     "text": "Es... mucho. Y no da miedo.",
     "art": "hero-base"
    },
    {
     "speaker": "Escaro",
     "text": "Esa es la Tierra, {hero}. Mucha gente viviendo. Protegerla no es solo golpear lo que viene de fuera. Es no olvidar por qué merece la pena.",
     "art": "escaro"
    },
    {
     "speaker": "Nailo",
     "text": "En Namek diríamos que has regado una planta interior.",
     "art": "nailo"
    },
    {
     "speaker": "{hero}",
     "text": "Pues que crezca. Mañana, torneo.",
     "note": "sonríe",
     "art": "hero-base"
    }
   ]
  }
 ],
 "66": [
  {
   "title": "Escena 1 — Reencuentro de patrulla",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Merus llega sin estruendo, como llegan los ángeles bien educados: de pronto ya estaba ahí, con su bastón, su calma y esa sonrisa que parece saber el final de la conversación. A su lado viene Biru, el dios destructor joven de este universo al que Merus guía, mirando los puestos de comida como si fueran un tesoro. Luno se cuadra por reflejo y luego, avergonzado, baja los hombros.",
     "arts": [
      "merus",
      "general-luno"
     ]
    },
    {
     "speaker": "Luno",
     "text": "Merus.",
     "art": "general-luno"
    },
    {
     "speaker": "Merus",
     "text": "Luno. Sigues oyendo demasiado y durmiendo demasiado poco.",
     "art": "merus"
    },
    {
     "speaker": "Luno",
     "text": "Y tú sigues apareciendo sin avisar. ¿Cuánto llevas vigilando?",
     "art": "general-luno"
    },
    {
     "speaker": "Merus",
     "text": "Desde que el sello de Morgana se cerró. Y sí, ya sé lo que vais a preguntar: cómo vuelvo a ser ángel después de haberlo perdido.",
     "art": "merus"
    },
    {
     "speaker": "Kai",
     "text": "Pues sí. La última vez que te vimos en los archivos, eras mortal y patrullero, no guía de nadie.",
     "art": "kaito"
    },
    {
     "speaker": "Merus",
     "text": "Exacto. Perdí mi condición de ángel por intervenir directamente para proteger a los mortales, y viví como mortal en la Patrulla Galáctica. El Gran Sacerdote me restituyó solo tras años de servicio sin poderes divinos y con una condición que no admite letra pequeña: neutralidad. Puedo advertir, guiar y entrenar. No puedo pelear vuestra guerra, cerrar vuestra grieta ni decidir por vosotros. Si vuelvo a intervenir como combatiente, pierdo el sitio para siempre.",
     "art": "merus"
    },
    {
     "speaker": "Luno",
     "text": "¿Y Whis?",
     "art": "general-luno"
    },
    {
     "speaker": "Merus",
     "text": "Whis vigilaba a Biru mientras yo era mortal. Biru es el dios destructor joven de este universo, el vuestro; no es Bills, que destruye en otro universo, el de Goku y Vegeta. Cuando el Gran Sacerdote me restituyó, Whis me pasó el encargo de Biru y una tarea: vigilar sin robarle a la Tierra su victoria. Un ángel que interviene en todo convierte a los héroes en niños. Y vosotros ya habéis crecido.",
     "art": "merus"
    },
    {
     "speaker": "Aka",
     "text": "¿Y ahora por qué apareces?",
     "art": "aka"
    },
    {
     "speaker": "Merus",
     "text": "Porque el susurro de las grietas ha cambiado de tono. Y porque Biru lleva tres días pidiendo lo mismo.",
     "art": "merus"
    },
    {
     "speaker": "Biru",
     "text": "¡Quiero inscribirme! ¡Soy un dios destructor joven, sí, pero también soy público objetivo! ¡He visto los puestos de comida, Merus! ¡Hay brochetas con forma de dragón!",
     "note": "apareciendo detrás, juguetón y chulesco, con una gorra del torneo",
     "art": "biru"
    },
    {
     "speaker": "Kai",
     "text": "Biru, si te inscribes, el torneo dura cuatro segundos.",
     "art": "kaito"
    },
    {
     "speaker": "Biru",
     "text": "¡Me contengo! ¡Puedo contenerme! A veces. Cuando hay brochetas de por medio, mucho.",
     "art": "biru"
    },
    {
     "speaker": "Daikon",
     "text": "Un dios en el ring rompería el equilibrio del torneo y la confianza de la gente. Pero una exhibición contenida contra {hero}, fuera de cuadro, podría ser otra cosa.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Biru",
     "text": "¡Exhibición! ¡Me vale! ¡{hero}, a ver ese Super Saiyan 4 dominado del que tanto presume tu mentor!",
     "art": "biru"
    }
   ]
  },
  {
   "title": "Escena 2 — SSJ4 sin perder el control",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "En un descampado lejos del estadio, {hero} respira y se transforma. El pelo crece, la cola saiyan aparece solo en esta forma, el pelaje rojo cubre el torso y los ojos se vuelven serenos. No hay rugido descontrolado. Hay dominio: el SSJ4 de {hero} ya no es una tormenta, es una herramienta que {pron} elige usar.",
     "arts": [
      "hero-base"
     ]
    },
    {
     "speaker": "Biru",
     "text": "¡Eso es! ¡Eso es lo que quería ver! ¡En los archivos antiguos hay un Goku de otra época, la época GT, que alcanzó esa misma forma a base de corazón y cola y terquedad! ¡Te pareces a ese eco, {hero}!",
     "art": "biru"
    },
    {
     "speaker": "Daikon",
     "text": "Y a mí, cuando era joven y mi Super Saiyan se mezclaba con el ōzaru. La diferencia es que tú lo dominas sin perderte. Yo tardé una vida y una purificación en entenderlo. Tú eres mi espejo mejorado, {hero}. No mi copia: mi respuesta.",
     "note": "en voz baja",
     "art": "daikon-purificado"
    },
    {
     "speaker": "{hero}",
     "text": "No voy a usarlo para aplastar a nadie en un torneo, Biru. Si peleo, peleo a la altura del rival. Eso también es dominarlo.",
     "note": "en SSJ4, con la voz serena",
     "art": "hero-base"
    },
    {
     "speaker": "Biru",
     "text": "¡Ja! ¡Eso ha sonado a maestro! ¡Vale, exhibición suave! ¡Pero si me aburro, pido brochetas!",
     "art": "biru"
    },
    {
     "speaker": "Narración",
     "text": "Intercambian golpes medidos, sin ki divino por parte de {hero} y sin destrucción por parte de Biru. Es un baile entre un dios joven y {ultimo} {saiyan}, y termina con los dos riendo y el descampado intacto.",
     "arts": [
      "hero-base",
      "biru"
     ]
    },
    {
     "speaker": "Merus",
     "text": "Bien. Esto era lo que necesitaba ver: poder con freno. Cuando la grieta se abra más, si se abre, hará falta exactamente eso.",
     "art": "merus"
    },
    {
     "speaker": "Luno",
     "text": "¿«Si se abre», Merus?",
     "art": "general-luno"
    },
    {
     "speaker": "Merus",
     "text": "Digamos «cuando toque mirarla de cerca». De momento, que siga el torneo. La paz también se defiende celebrándola.",
     "art": "merus"
    }
   ]
  },
  {
   "title": "Escena 3 — Una promesa pequeña",
   "flashback": false,
   "lines": [
    {
     "speaker": "Biru",
     "text": "{hero}, si llegas a la final, te guardo una brocheta de dragón. Si pierdes, también, pero me la como delante de ti despacio.",
     "art": "biru"
    },
    {
     "speaker": "{hero}",
     "text": "Trato hecho.",
     "art": "hero-base"
    },
    {
     "speaker": "Aka",
     "text": "Merus. Una cosa. Si un día cruzamos al Reino Demoníaco, ¿vendrás?",
     "art": "aka"
    },
    {
     "speaker": "Merus",
     "text": "Un ángel guía, no sustituye. Puedo advertiros de la grieta, entrenar a Biru y deciros dónde pisa el peligro. No puedo cruzar por vosotros ni resolver la guerra que venga. Esa es la frontera de mi restitución, y la respeto aunque me duela. Pero Luno conoce las fronteras, Escaro conoce la Tierra y vosotros conocéis el corazón de este grupo. Con eso, y con los nombres antiguos bien recordados, se puede cruzar cualquier puerta.",
     "art": "merus"
    },
    {
     "speaker": "Kai",
     "text": "Suena a que ya estás preparando el viaje.",
     "art": "kaito"
    },
    {
     "speaker": "Merus",
     "text": "Suena a que confío en vosotros. Es distinto. Casi.",
     "note": "sonríe apenas",
     "art": "merus"
    }
   ]
  }
 ],
 "67": [
  {
   "title": "Escena 1 — El sorteo que todos querían",
   "flashback": false,
   "lines": [
    {
     "speaker": "Presentadora",
     "text": "¡Cuartos de final! ¡{hero}, {art} {saiyan} que selló a Morgana, contra Kameshi, maestro de la resurgida Escuela Tortuga! ¡La fuerza contra la marea, señoras y señores!"
    },
    {
     "speaker": "Satán Jr.",
     "text": "¡Yo a ese Kameshi lo conozco! ¡Es de los míos! ¡Bueno, no lo conozco, pero tiene pinta de campeón! ¡Como mi abuelo!",
     "note": "desde el palco, con prismáticos al revés"
    },
    {
     "speaker": "{conyuge}",
     "text": "Si {hero} se transforma a lo bestia, le dejo de hablar.",
     "note": "en la grada, junto a Aka",
     "art": "yuna"
    },
    {
     "speaker": "Aka",
     "text": "No lo hará. Ha prometido pelear a la altura del rival.",
     "art": "aka"
    },
    {
     "speaker": "{conyuge}",
     "text": "Por eso me gusta. Digo... por eso lo respeto. Profesionalmente.",
     "art": "yuna"
    },
    {
     "speaker": "Aka",
     "text": "Claro. Profesionalmente.",
     "art": "aka"
    },
    {
     "speaker": "Kameshi",
     "text": "{hero}. En la playa empatamos. Hoy no hay empate que valga. ¿Me das tu palabra de que no te contendrás por lástima?",
     "note": "en el ring, soltando el caparazón, que agrieta una baldosa",
     "art": "kameshi"
    },
    {
     "speaker": "{hero}",
     "text": "Te doy mi palabra de pelear en serio. A tu altura, pero en serio.",
     "art": "hero-base"
    },
    {
     "speaker": "Kameshi",
     "text": "Eso quería oír. Escuela Tortuga... ¡al cien por cien!",
     "art": "kameshi"
    }
   ]
  },
  {
   "title": "Escena 2 — Músculo y marea",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Kameshi respira, se concentra y su cuerpo cambia como cambiaba el de Roshi en las leyendas: los músculos se hinchan hasta parecer tallados en piedra, las venas marcan el esfuerzo y el gi de tortuga sobre olas se tensa sin romperse. No es una transformación saiyan ni un truco: es el 100 por cien de un humano que ha entrenado toda su vida. El estadio entero se pone en pie.",
     "arts": [
      "kameshi"
     ]
    }
   ]
  },
  {
   "title": "Escena 2 — Músculo y marea — Flashback",
   "flashback": true,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Un ring antiguo de los relatos de otro universo. Roshi, disfrazado y con peluca, infla su cuerpo al máximo ante un público que no entiende nada, y sus alumnos miran con la boca abierta."
    },
    {
     "speaker": "Narración",
     "text": "Roshi (eco): Esto, muchachos, no es vanidad. Es guardar la fuerza hasta que hace falta. La tortuga parece lenta... hasta que muerde."
    },
    {
     "speaker": "Kameshi",
     "text": "¡Ahí voy, {hero}! ¡Paso de la marea, versión tormenta!",
     "art": "kameshi"
    },
    {
     "speaker": "Narración",
     "text": "El combate es parejo y hermoso porque las reglas lo hacen parejo: los medidores mantienen a {hero} con contención a nivel humano, sin volar y sin ki desbordado, y el cien por cien de Kameshi es justo el techo humano que el torneo permite. Kameshi no está al nivel de un saiyan desatado; está al nivel máximo de un humano que ha entrenado toda su vida, y dentro del ring eso basta para empujar a {hero} un paso atrás con cada puño. {hero} responde en estado base, luego con un destello breve de Super Saiyan igualmente contenido para igualar la velocidad, sin pasar el umbral. El ring tiembla. El público olvida respirar.",
     "arts": [
      "hero-base",
      "kameshi"
     ]
    },
    {
     "speaker": "{hero}",
     "text": "¡Eres más fuerte que en la playa!",
     "art": "hero-base"
    },
    {
     "speaker": "Kameshi",
     "text": "¡En la playa era un maestro! ¡Hoy soy un luchador! ¡No me regales nada!",
     "art": "kameshi"
    },
    {
     "speaker": "Rudo",
     "text": "¡Eso, Kameshi! ¡Y tú, {hero}, la guardia! ¡La guardia, que te he criado mejor!",
     "note": "gritando",
     "art": "rudo"
    },
    {
     "speaker": "Daikon",
     "text": "Mira eso, Roshi, dondequiera que estés. Tu escuela sigue viva. Y {hero}, a quien elegí como familia y que me eligió como abuelo sin una gota de sangre de por medio, pelea sin odio. No sé cuál de las dos cosas me emociona más.",
     "note": "en voz baja, orgulloso",
     "art": "daikon-purificado"
    }
   ]
  },
  {
   "title": "Escena 3 — Un palmo de ring",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "El final llega por técnica, no por poder. Kameshi carga su golpe definitivo, {hero} lo lee por el hombro —la lección de la playa— y gira con el paso de la marea que el propio Kameshi le enseñó. Un empujón limpio, medido, y Kameshi sale del ring de pie, riendo antes de tocar el suelo.",
     "arts": [
      "kameshi",
      "hero-base"
     ]
    },
    {
     "speaker": "Presentadora",
     "text": "¡{hero} gana por salida del ring! ¡Qué combate! ¡La Escuela Tortuga ha vuelto, y ha vuelto para quedarse!"
    },
    {
     "speaker": "Kameshi",
     "text": "Me has ganado con mi propia lección. Eso, en mi escuela, se llama graduarse.",
     "note": "subiendo de nuevo, tendiendo la mano, ya en su cuerpo normal",
     "art": "kameshi"
    },
    {
     "speaker": "{hero}",
     "text": "Me has obligado a darlo todo sin transformarme a lo bestia. Gracias.",
     "art": "hero-base"
    },
    {
     "speaker": "Kameshi",
     "text": "De nada. Y ahora gana el torneo, que si pierdes contra otro, mi derrota vale menos. Es egoísmo de maestro, no me lo tengas en cuenta.",
     "art": "kameshi"
    },
    {
     "speaker": "{conyuge}",
     "text": "Bien peleado, {hero}. Sigue así y a lo mejor llegas a mí.",
     "note": "desde la grada, aplaudiendo",
     "art": "yuna"
    }
   ]
  }
 ],
 "68": [
  {
   "title": "Escena 1 — La semifinal de {hero}",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "El rival de {hero}, presentado por megafonía al salir al ring, es un veterano enorme, campeón de tres torneos regionales, que pelea con honor y sin trucos. Dura lo que tiene que durar: {hero} lo supera en velocidad, lo saca del ring con cuidado y le ayuda a levantarse. El público aplaude a los dos.",
     "arts": [
      "hero-base"
     ]
    },
    {
     "speaker": "Presentadora",
     "text": "¡{hero} a la final! ¡Y ahora, la otra semifinal! ¡{conyuge}, profesional de pelo revuelto, contra Lapis, el androide de la mirada imposible!"
    },
    {
     "speaker": "Rudo",
     "text": "Lapis, hermano, si pierdes, que sea con dignidad. Si ganas, también. Y si empatas, me desmayo yo por ti.",
     "art": "rudo"
    },
    {
     "speaker": "Lapis",
     "text": "No voy a empatar. He calculado catorce escenarios. En nueve gano yo. Y antes de que lo preguntes: mi contención a nivel humano está activa y registrada por los medidores, igual que la de Aka. Sin volar, sin ki desbordado y sin fuerza de androide desatada. Si me ganas, me ganas en el ring, no porque yo me haya dejado.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "Mi hermano, perdiendo o ganando, con el limitador puesto y la dignidad intacta.",
     "art": "rudo"
    },
    {
     "speaker": "{conyuge}",
     "text": "¿Y en los otros cinco?",
     "note": "subiendo al ring",
     "art": "yuna"
    },
    {
     "speaker": "Lapis",
     "text": "En los otros cinco, tú haces algo que no está en mis datos.",
     "art": "lapis"
    },
    {
     "speaker": "{conyuge}",
     "text": "Pues prepárate, porque vivo de eso.",
     "art": "yuna"
    }
   ]
  },
  {
   "title": "Escena 2 — Datos contra corazón",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Lapis es perfecto: cada bloqueo llega a tiempo, cada contraataque mide el centímetro. {conyuge} pierde el primer minuto entero. Luego empieza a pelear mal a propósito: pasos torpes, fintas exageradas, un ritmo roto que ningún cálculo anticipa. El pelo suelto le tapa la cara un instante... y ese instante es suyo.",
     "arts": [
      "lapis",
      "yuna"
     ]
    },
    {
     "speaker": "Kai",
     "text": "Está peleando como si improvisara una canción.",
     "art": "kaito"
    },
    {
     "speaker": "Nailo",
     "text": "Está peleando como el agua de Escaro. Sin forma fija.",
     "art": "nailo"
    },
    {
     "speaker": "Aka",
     "text": "Está peleando como {hero} cuando deja de pensar. Mira, {hero}. Mira bien a tu finalista.",
     "art": "aka"
    },
    {
     "speaker": "{hero}",
     "text": "La estoy mirando.",
     "art": "hero-base"
    },
    {
     "speaker": "Aka",
     "text": "Ya. Desde hace rato.",
     "art": "aka"
    },
    {
     "speaker": "Narración",
     "text": "La patada giratoria final no busca a Lapis: busca el espacio donde Lapis va a estar. El androide sale del ring con elegancia mecánica, aterriza de pie y asiente, como quien acaba de aprender algo que no cabía en su memoria.",
     "arts": [
      "lapis"
     ]
    },
    {
     "speaker": "Presentadora",
     "text": "¡{conyuge} gana! ¡{conyuge} a la final! ¡{conyuge} contra {ultimo} {saiyan}! ¡Mañana, señoras y señores, mañana se escribe historia!"
    },
    {
     "speaker": "Lapis",
     "text": "Escenario número quince. No estaba en mis datos. Gracias, {conyuge}.",
     "art": "lapis"
    },
    {
     "speaker": "{conyuge}",
     "text": "De nada. Y gracias a ti por no aflojar. Odio que me regalen combates.",
     "art": "yuna"
    },
    {
     "speaker": "Rudo",
     "text": "¡Mi hermano ha perdido como un campeón y yo estoy llorando como un cocinero sentimental! ¡Que alguien me traiga un pañuelo y una brocheta!",
     "art": "rudo"
    }
   ]
  },
  {
   "title": "Escena 3 — La noche antes de la final",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Esa noche, {conyuge} encuentra a {hero} en las gradas vacías, mirando el ring iluminado por una sola luz de trabajo.",
     "arts": [
      "yuna",
      "hero-base"
     ]
    },
    {
     "speaker": "{conyuge}",
     "text": "Mañana no me contengas por no ser saiyan, ¿vale? Si te gano, quiero ganarte de verdad. Y si me ganas, quiero saber que he perdido contra todo lo que eres.",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "¿Todo lo que soy incluye el SSJ4?",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "Incluye lo que tú decidas usar con cabeza, dentro de las reglas: sin volar para salvarte, sin ki desbordado y con contención a nivel humano aunque te transformes. No quiero un monstruo ni una figura de cartón. Quiero a {hero} de verdad.",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "Entonces mañana peleo de verdad. A tu altura, pero de verdad.",
     "note": "tras una pausa",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "Eso es todo lo que pido. Bueno, eso y la cena si gano yo.",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "¿Y si gano yo?",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "Entonces invito yo. Pero no te acostumbres a ganarme, que pienso quedarme por aquí.",
     "note": "sonríe, marchándose",
     "art": "yuna"
    }
   ]
  }
 ],
 "69": [
  {
   "title": "Escena 1 — Un espectador perfecto",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Cellion está sentado en la última fila, inmóvil, con esa elegancia inquietante de quien puede replicar cualquier técnica sin fallos. Aka lo detecta antes de verlo. Luno, a su lado, no se inmuta: sus antenas ya lo habían oído llegar.",
     "arts": [
      "cellion",
      "aka",
      "general-luno"
     ]
    },
    {
     "speaker": "Aka",
     "text": "Cellion. Si vienes a por {hero}, tendrás que pasar por mí. Y por el general. Y por Daikon, que está de un humor protector insoportable.",
     "art": "aka"
    },
    {
     "speaker": "Cellion",
     "text": "No vengo a por nadie. Vengo a mirar. Llevo días observando el torneo desde lejos. He copiado en mi mente cada combate. El de Kameshi. El de {conyuge}. Los tuyos, {hero}. Y hay algo que no consigo replicar.",
     "art": "cellion"
    },
    {
     "speaker": "{hero}",
     "text": "¿El qué?",
     "art": "hero-base"
    },
    {
     "speaker": "Cellion",
     "text": "La contención. Puedo copiar tu puño y tu velocidad. Tu transformación, no gratis: la última vez que intenté copiar una forma saiyan alta, mi cuerpo la sostuvo unos segundos y luego se cobró el precio en células quemadas, regeneración lenta y recuerdos que se me borraron como tiza. Copiar una herencia es aún peor: no hay plantilla que copiar. Tu origen es desconocido, Daikon es tu abuelo de elección y no de sangre, y y, según los archivos de otro universo que Morgana me obligó a estudiar, Shallot y Giblet son de ese otro universo, sin descendientes en este. No puedo robar una familia elegida ni un pasado que ni tú conoces. Y tampoco copio el momento en que decides no golpear más fuerte. Eso no es una técnica. Es... una elección. Yo nací de copias. Quiero saber si una elección puede hacerme alguien.",
     "art": "cellion"
    },
    {
     "speaker": "Daikon",
     "text": "Esa es la pregunta más honesta que he oído en este estadio, y eso que Kameshi habla mucho.",
     "art": "daikon-purificado"
    }
   ]
  },
  {
   "title": "Escena 2 — El espejo GT — Flashback",
   "flashback": true,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Una época GT, otro cielo. Goku, adulto otra vez tras ser niño, domina por fin la forma del pelaje rojo y la cola: el Super Saiyan 4 nacido del ōzaru controlado por el corazón. A su lado, una niña de su familia le grita que recuerde quién es, y el monstruo se convierte en persona.",
     "arts": [
      "goku"
     ]
    },
    {
     "speaker": "Narración",
     "text": "Goku SSJ4 (eco, sereno tras la tormenta): Ya está. Soy yo. El poder no me ha cambiado. Me ha devuelto a mí mismo.",
     "arts": [
      "goku"
     ]
    },
    {
     "speaker": "Daikon",
     "text": "Escucha, Cellion, y escucha tú también, {hero}. En la época GT, Goku alcanzó el SSJ4 dominando al ōzaru con el corazón, no con rabia. Yo, en mi universo, perdí ese control y mi Super Saiyan se mezcló con la bestia: nació el Maligno. {hero} es mi espejo y el de aquel Goku sin compartir sangre con ninguno de los dos: misma forma alcanzada por caminos distintos, distinta elección. Su origen sigue sin conocerse, y no lo necesita para ser quien es. Dominó el SSJ4 porque decidió quién quería ser antes de transformarse.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Cellion",
     "text": "Entonces la identidad no se copia. Se decide.",
     "art": "cellion"
    },
    {
     "speaker": "{hero}",
     "text": "Y se practica. Como un torneo. Cada día un asalto.",
     "art": "hero-base"
    },
    {
     "speaker": "Cellion",
     "text": "Quiero probarlo. Un duelo breve, {hero}. Copiaré tu estilo exacto. Si me ganas, será por lo que no puedo copiar.",
     "art": "cellion"
    }
   ]
  },
  {
   "title": "Escena 3 — Duelo de espejos",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Pelean en el ring vacío, sin público, y es como ver a {hero} contra {hero}. Cellion replica cada finta, cada paso de marea aprendido de Kameshi, cada guardia. A mitad del duelo intenta copiar el destello del Super Saiyan 4: el pelaje rojo le brota en un brazo, la piel se le agrieta como porcelana y el brazo le tiembla hasta que renuncia y lo deja caer, respirando con dificultad. El coste es visible y no lo paga dos veces. Hasta que {hero} hace lo único incopiable: se detiene en mitad de un golpe, sonríe y cambia de ritmo por pura alegría de pelear. Cellion, un instante tarde, recibe el toque limpio en el pecho.",
     "arts": [
      "hero-base",
      "cellion",
      "kameshi"
     ]
    },
    {
     "speaker": "Cellion",
     "text": "Ahí está. Y esto otro también: copiar tu forma me quema por dentro. No es un atajo. Es una deuda. Eso no estaba en ningún dato. Has cambiado porque te apetecía.",
     "note": "quieto, tocándose el pecho y mirándose el brazo agrietado",
     "art": "cellion"
    },
    {
     "speaker": "{hero}",
     "text": "Se llama divertirse. Me lo está enseñando un torneo entero.",
     "art": "hero-base"
    },
    {
     "speaker": "Cellion",
     "text": "Entonces aún tengo algo que aprender que no se roba. Bien. Escuchadme, porque os debo una pista por la lección: las grietas que oye Luno no suenan a Morgana ni a Gomahra. Suenan a alguien que espera. Como yo esperaba ser alguien. Tened cuidado con quien espera demasiado tiempo al otro lado de una puerta.",
     "art": "cellion"
    },
    {
     "speaker": "Luno",
     "text": "¿Un nombre, Cellion?",
     "art": "general-luno"
    },
    {
     "speaker": "Cellion",
     "text": "No. Solo una paciencia muy antigua. Y eso, viniendo de mí, debería preocuparos.",
     "art": "cellion"
    }
   ]
  }
 ],
 "70": [
  {
   "title": "Escena 1 — Chulería con cola",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "El aparcamiento del estadio, de noche. Zuke aparece sobre un coche, con la cola saiyan moviéndose como un látigo impaciente y una sonrisa de quien se parece demasiado a Goku y lo sabe. Korn está a su lado, serio, honorable, con la cola enroscada y la mirada de quien cumple una deuda aunque le pese.",
     "arts": [
      "zuke",
      "goku",
      "korn"
     ]
    },
    {
     "speaker": "Zuke",
     "text": "Vaya, vaya. {ultimo} {saiyan}, finalista de un torneo de humanos. ¿Te has ablandado, {hero}? ¿Ahora peleas por aplausos?",
     "art": "zuke"
    },
    {
     "speaker": "{hero}",
     "text": "Peleo porque quiero. Prueba alguna vez, sienta bien.",
     "art": "hero-base"
    },
    {
     "speaker": "Zuke",
     "text": "Yo peleo porque soy el mejor. Aunque haya quien me compare con cierto saiyan de pelo imposible. ¡Yo no soy la copia de nadie!",
     "art": "zuke"
    },
    {
     "speaker": "Aka",
     "text": "Nadie ha dicho eso.",
     "art": "aka"
    },
    {
     "speaker": "Zuke",
     "text": "¡Lo estáis pensando muy fuerte!",
     "art": "zuke"
    },
    {
     "speaker": "Korn",
     "text": "Zuke. No hemos venido a discutir. Hemos venido a comprobar si {hero} sigue siendo una amenaza o un aliado posible. Órdenes de quien nos paga... y dudas mías, si soy honesto.",
     "art": "korn"
    },
    {
     "speaker": "Nailo",
     "text": "La honestidad de un enemigo es un regalo raro. Aceptémoslo con guardia alta.",
     "art": "nailo"
    }
   ]
  },
  {
   "title": "Escena 2 — Tres contra dos, y una tercera cola",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "El combate estalla entre coches y farolas. Zuke es rápido y presumido, ataca anunciándose y aun así casi acierta siempre. Korn es un muro honorable: no golpea por la espalda, no ataca a quien cae, y eso lo hace más peligroso, no menos. Aka y Nailo cubren a {hero}, que se contiene para no destrozar el aparcamiento ni la víspera de la final.",
     "arts": [
      "zuke",
      "korn",
      "aka",
      "nailo"
     ]
    },
    {
     "speaker": "Zuke",
     "text": "¡Transforma, {hero}! ¡Quiero ver ese SSJ4 del que hablan todos! ¡Quiero ver si eres tan especial!",
     "art": "zuke"
    },
    {
     "speaker": "{hero}",
     "text": "No. Mañana tengo una final y hoy no eres mi rival, eres mi interrupción.",
     "art": "hero-base"
    },
    {
     "speaker": "Zuke",
     "text": "¡Eso ha dolido más que un puñetazo!",
     "art": "zuke"
    },
    {
     "speaker": "Korn",
     "text": "Levántate. No peleo contra quien está en el suelo.",
     "note": "frenando su propio golpe ante Nailo caído",
     "art": "korn"
    },
    {
     "speaker": "Nailo",
     "text": "Tu honor te honra, Korn. Y te expone.",
     "art": "nailo"
    },
    {
     "speaker": "Korn",
     "text": "Lo sé. Es el precio de seguir siendo yo.",
     "art": "korn"
    },
    {
     "speaker": "Narración",
     "text": "Zuke, frustrado, carga un ataque demasiado grande para un aparcamiento. Y entonces una tercera cola corta el aire: Nasu se interpone, bloquea la esfera con ambas manos y la desvía al cielo, donde estalla como un fuego artificial solitario.",
     "arts": [
      "zuke",
      "nasu"
     ]
    },
    {
     "speaker": "Nasu",
     "text": "¡Basta, Zuke! ¡Esto no es lo que acordamos! Medir, no destrozar. Y Korn, tú lo sabes.",
     "art": "nasu"
    },
    {
     "speaker": "Zuke",
     "text": "¿Ahora defiendes a {hero}? ¿A alguien de nuestra gente que juega a torneos con humanos?",
     "art": "zuke"
    },
    {
     "speaker": "Nasu",
     "text": "Defiendo que los saiyans seamos libres. Libres de Hatchi, libres de Morgana y libres de tu necesidad de demostrar que no eres el Goku de los relatos de otro universo. {hero} ha elegido pelear en paz. Eso no es blandura, Zuke. Es la primera elección libre que veo en alguien de nuestra especie en años.",
     "art": "nasu"
    }
   ]
  },
  {
   "title": "Escena 3 — Una deuda y un susurro",
   "flashback": false,
   "lines": [
    {
     "speaker": "Korn",
     "text": "Nasu tiene razón en lo esencial. Retirada, Zuke. Hemos medido lo que veníamos a medir: {hero} se contiene incluso provocado. Eso no es debilidad. Es disciplina.",
     "note": "bajando los puños",
     "art": "korn"
    },
    {
     "speaker": "Zuke",
     "text": "¡Esto no ha acabado! ¡En el próximo cruce te gano, {hero}, y sin público que te aplauda!",
     "art": "zuke"
    },
    {
     "speaker": "{hero}",
     "text": "Cuando quieras. Pero sin destrozar coches de gente que ha venido a ver un torneo.",
     "art": "hero-base"
    },
    {
     "speaker": "Nasu",
     "text": "Una cosa más. En los sitios donde dormimos, cerca de una grieta pequeña, a veces se oyen nombres al otro lado. No los entiendo bien. Suenan como... Zakuro. Y Naraka. No sé si son personas, lugares o amenazas. Solo sé que cuando suenan, hasta Zuke se calla.",
     "note": "antes de marcharse, en voz baja, solo para {hero}",
     "art": "nasu"
    },
    {
     "speaker": "Daikon",
     "text": "Nombres que suenan a sombra. Los guardaremos sin convertirlos en miedo todavía. Mañana, {hero}, tu final. Lo demás, después.",
     "note": "llegando, serio",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Aka",
     "text": "¿Y si después es tarde?",
     "art": "aka"
    },
    {
     "speaker": "Daikon",
     "text": "Entonces pelearemos como siempre. Pero esta noche, que la paz duerma tranquila una vez más.",
     "art": "daikon-purificado"
    }
   ]
  }
 ],
 "71": [
  {
   "title": "Escena 1 — El estadio entero en pie",
   "flashback": false,
   "lines": [
    {
     "speaker": "Presentadora",
     "text": "¡La final del Torneo de Artes Marciales! ¡{conyuge}, profesional que ha derribado cada pronóstico, contra {hero}, {saiyan} y {heroe} del sello de Morgana! ¡Que gane quien mejor pelee, y que nos haga llorar de emoción!"
    },
    {
     "speaker": "Satán Jr.",
     "text": "¡Yo ya estoy llorando! ¡Es el polen! ¡Los campeones también tenemos alergia!"
    },
    {
     "speaker": "Rudo",
     "text": "¡{hero}, la guardia! ¡{conyuge}, el pelo, que no te tape los ojos! ¡Apoyo a los dos y me va a dar algo!",
     "art": "rudo"
    },
    {
     "speaker": "Lapis",
     "text": "Tu apoyo simultáneo es estadísticamente inútil y humanamente admirable.",
     "art": "lapis"
    },
    {
     "speaker": "Kai",
     "text": "He comprado brochetas para celebrar gane quien gane. Es mi estrategia emocional.",
     "art": "kaito"
    },
    {
     "speaker": "{conyuge}",
     "text": "{hero}. De verdad, ¿eh?",
     "note": "en el ring, pelo revuelto, vendas apretadas",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "De verdad, {conyuge}. A tu altura... y con todo lo que soy.",
     "art": "hero-base"
    }
   ]
  },
  {
   "title": "Escena 2 — Todo lo que {hero} es",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "El combate es una obra de arte. {conyuge} baila, finta, rompe el ritmo; {hero} responde con el paso de la marea de Kameshi y la paciencia de Escaro. Cuando {conyuge} acorrala a {hero} contra el borde con una combinación perfecta, {hero} respira... y se transforma. SSJ4 dominado: pelaje rojo, cola, ojos serenos. Pero los medidores del ring no se disparan: {hero} contiene el ki a nivel humano, sin volar y sin un solo ataque a distancia. La forma es respeto y verdad, no ventaja de poder; {conyuge} sigue peleando contra la misma fuerza contenida de antes, solo que ahora ve de verdad a la persona que tiene enfrente. El estadio contiene el aliento. No hay monstruo. Hay una persona eligiendo su forma más alta sin perder la cabeza ni romper las reglas.",
     "arts": [
      "yuna",
      "hero-base",
      "kameshi",
      "escaro"
     ]
    },
    {
     "speaker": "Kameshi",
     "text": "¡Eso es dominio! ¡Roshi estaría aplaudiendo con el caparazón puesto!",
     "note": "en pie",
     "art": "kameshi"
    },
    {
     "speaker": "Daikon",
     "text": "Mira eso, Cellion, estés donde estés. Eso no se copia: se elige.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "{conyuge}",
     "text": "Ahí estás. De verdad, y dentro de las reglas. Pues ven, {hero}, que yo también peleo de verdad.",
     "note": "sin retroceder ni un paso, sonriendo",
     "art": "yuna"
    },
    {
     "speaker": "Narración",
     "text": "{conyuge} no intenta ganar en fuerza, porque no puede. Gana en ring. Atrae a {hero} al borde con una finta suicida, se deja caer de espaldas fuera de la trayectoria del golpe contenido de {hero}, se agarra al borde con una mano y usa el propio impulso de {pron} —ese palmo de más que {hero} no quiso convertir en daño— para salir {conyugePron} del camino. {hero} podría volar y salvarse, pero las reglas lo prohíben y elige no volar ni romperlas ni contenerse a medias: frena en seco para no golpear a {conyuge} en el aire... y ese freno deja a {hero} un paso fuera del ring. De pie. En la hierba. Como Aka en el primer día.",
     "arts": [
      "yuna",
      "hero-base",
      "aka"
     ]
    },
    {
     "speaker": "Presentadora",
     "text": "¡¡{conyuge} gana por salida del ring!! ¡¡{conyuge} es la campeona del Torneo de Artes Marciales!!"
    },
    {
     "speaker": "Satán Jr.",
     "text": "¡Increíble! ¡Me recuerda a lo mejor de mi abuelo...! ¡No, qué digo! ¡Esto es mejor, y es de {conyuge} y de {hero}! ¡Que conste que lo he dicho yo, el heredero!"
    }
   ]
  },
  {
   "title": "Escena 3 — La mano tendida",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Silencio de un segundo. Luego, el estadio explota. {hero} se destransforma, mira la hierba bajo sus pies y se echa a reír con una alegría que no le cabía en el pecho desde hacía años. {conyuge} baja del ring y le tiende la mano, como se la tendió a Aka.",
     "arts": [
      "hero-base",
      "yuna",
      "aka"
     ]
    },
    {
     "speaker": "{conyuge}",
     "text": "Te he ganado porque te has contenido en el último palmo. ¿Te arrepientes?",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "Ni un poco. Si te hubiera golpeado para ganar, habría perdido lo importante.",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "Eso es lo que quería oír. Y lo que quería ver. Campeona yo, cena tú. Y no vale huir volando, que te conozco.",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "No pienso huir. De la cena ni de... bueno. De nada.",
     "art": "hero-base"
    },
    {
     "speaker": "Aka",
     "text": "Has perdido una final y estás radiante. La paz te está sentando de maravilla, {hero}.",
     "note": "abrazando a {hero} por los hombros",
     "art": "aka"
    },
    {
     "speaker": "Nailo",
     "text": "En Namek diríamos que has ganado el combate interior.",
     "art": "nailo"
    },
    {
     "speaker": "Rudo",
     "text": "¡Y yo digo que celebramos todos! ¡Cocino yo! ¡{conyuge}, campeona, tú eliges el menú!",
     "art": "rudo"
    },
    {
     "speaker": "{conyuge}",
     "text": "Todo. Quiero probarlo todo. Y que {hero} se siente a mi lado, que tengo que vigilar que no se escape.",
     "art": "yuna"
    },
    {
     "speaker": "Kai",
     "text": "Esto ya no es un torneo. Esto es una historia que empieza.",
     "art": "kaito"
    }
   ]
  }
 ],
 "72": [
  {
   "title": "Escena 1 — La fiesta de la tortuga",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "La playa de Kameshi al atardecer. Mesas largas, comida de Rudo, brochetas de dragón que Biru reparte como un rey generoso y Satán Jr. firmando autógrafos en caparazones de entrenamiento. {conyuge} lleva el trofeo de campeona bajo el brazo como quien lleva una barra de pan: sin solemnidad, con orgullo tranquilo.",
     "arts": [
      "kameshi",
      "rudo",
      "biru",
      "yuna"
     ]
    },
    {
     "speaker": "Kameshi",
     "text": "¡Brindo por la campeona, por {hero}, {subcampeon} del torneo, y por la Escuela Tortuga, que hoy tiene más alumnos en lista de espera que cangrejos la playa! ¡El cangrejo ladrón de mochilas, por cierto, ha devuelto la mochila! ¡Hay esperanza para todos!",
     "art": "kameshi"
    },
    {
     "speaker": "Satán Jr.",
     "text": "¡Y yo brindo por mí, que he sabido reconocer a una campeona! ¡Ja, ja! ¡{conyuge}, si algún día quieres un combate de exhibición contra el campeón honorario, mi agenda está llena, pero haré un hueco!"
    },
    {
     "speaker": "{conyuge}",
     "text": "Gracias, Satán Jr. Cuando quieras perder con dignidad, me llamas.",
     "art": "yuna"
    },
    {
     "speaker": "Satán Jr.",
     "text": "¡Ja! ¡Me encanta {conyuge}! ¡Tiene mi estilo!"
    },
    {
     "speaker": "Biru",
     "text": "{hero}, tu brocheta de dragón. Has perdido, así que me la como delante de ti despacio... Es broma. Toma. Te la has ganado perdiendo con más dignidad que muchos campeones, que es lo más raro que he visto en un dios destructor en formación. Digo, en alguien de tu especie.",
     "art": "biru"
    },
    {
     "speaker": "Kai",
     "text": "Brindo por dormir sin alarmas, comer sin prisa y no escuchar galaxias antes del café.",
     "art": "kaito"
    },
    {
     "speaker": "Lapis",
     "text": "Brindo con datos: hoy nadie ha intentado destruir el planeta. Es el mejor día en meses.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "¡Y mañana cocino otra vez! ¡La paz tiene hambre y yo tengo cucharón!",
     "art": "rudo"
    }
   ]
  },
  {
   "title": "Escena 2 — Tres que oyen lo mismo",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "La risa sigue, la música sigue, el mar sigue. Pero en tres puntos de la playa, tres cabezas se giran a la vez hacia el mismo sitio vacío del aire. Luno, con las antenas enhiestas. Escaro, con la regadera olvidada en la mano. Merus, con la sonrisa apagada por primera vez en toda la celebración.",
     "arts": [
      "general-luno",
      "escaro",
      "merus"
     ]
    },
    {
     "speaker": "Luno",
     "text": "Ahí. ¿Lo habéis oído?",
     "art": "general-luno"
    },
    {
     "speaker": "Escaro",
     "text": "Una uña en el cristal. Leve. Real.",
     "art": "escaro"
    },
    {
     "speaker": "Merus",
     "text": "La grieta demoníaca ha tocado desde el otro lado. No se ha abierto. Ha llamado. Puedo advertíroslo y entrenar a Biru para lo que venga; no puedo cerrarla por vosotros. Mi neutralidad no es indiferencia, es el precio de seguir siendo ángel.",
     "art": "merus"
    },
    {
     "speaker": "{hero}",
     "text": "Yo también lo siento ahora. Como un paso al otro lado de una puerta. ¿Es Morgana?",
     "note": "acercándose, sin alarma, con la percepción que Escaro le enseñó",
     "art": "hero-base"
    },
    {
     "speaker": "Merus",
     "text": "No. Es más antiguo y más paciente. Cellion tenía razón. Y los nombres que oyó Nasu —Zakuro, Naraka— ya no suenan a rumor: suenan a sombra con paciencia.",
     "art": "merus"
    },
    {
     "speaker": "Daikon",
     "text": "¿Qué hacemos, Merus? ¿Y tú, Escaro?",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Escaro",
     "text": "Hoy, terminar la fiesta. Mañana, reunir lo que sabemos: los archivos de Shin, los nombres de Glorio y Panzy, el cruce de Goku y Vegeta mini en la época Daima, y todo lo que Luno oiga. Si hay que cruzar al Reino Demoníaco, se cruzará preparados y sin odio.",
     "art": "escaro"
    },
    {
     "speaker": "{conyuge}",
     "text": "Pues que sepan al otro lado que aquí hay una campeona. Y {hero}, {subcampeon} que se contiene en el último palmo. Si llaman otra vez, abriremos nosotros. A nuestra manera.",
     "note": "poniéndose junto a {hero}, trofeo en una mano y la otra libre",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "A nuestra manera. Con la guardia alta... y la mesa puesta, por si vienen a hablar.",
     "art": "hero-base"
    },
    {
     "speaker": "Aka",
     "text": "Esa frase es muy tuya ya, {hero}. La paz te ha cambiado.",
     "art": "aka"
    },
    {
     "speaker": "{hero}",
     "text": "La paz me ha dejado ser yo. Que es distinto.",
     "art": "hero-base"
    }
   ]
  },
  {
   "title": "Escena 3 — La última luz del arco",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "La fiesta continúa hasta que las estrellas salen. {hero} mira el mar, a {conyuge} riendo con Kameshi, a Daikon enseñando a Biru a pelar fruta sin destruirla. En el aire, donde nadie mira, una grieta finísima brilla un instante como una línea de plata... y se apaga. No es una invasión. Es una promesa de historia.",
     "arts": [
      "hero-base",
      "yuna",
      "kameshi",
      "daikon-purificado"
     ]
    },
    {
     "speaker": "Narración",
     "text": "{hero} está {cansado} de una forma nueva: no de pelear por sobrevivir, sino de reír, comer y perder una final. Y por primera vez no se siente {solo} ni siquiera en silencio, {rodeado} de los suyos.",
     "arts": [
      "hero-base"
     ]
    },
    {
     "speaker": "{hero}",
     "text": "Vale, puerta. Cuando toque, cruzamos. Pero esta noche, que la Tierra duerma tranquila. Se lo ha ganado.",
     "note": "en voz baja, para sí",
     "art": "hero-base"
    },
    {
     "speaker": "Narración",
     "text": "Y la Tierra duerme. Por ahora. Porque al otro lado del cristal, algo paciente acaba de sonreír."
    },
    {
     "speaker": "Narración",
     "text": "# Dragon Ball: La Última Leyenda — Saga 2"
    },
    {
     "speaker": "Narración",
     "text": "# ARCO 2 — La familia que vuelve (capítulos 73-84)"
    },
    {
     "speaker": "Narración",
     "text": "## Nota de guion para este arco"
    },
    {
     "speaker": "Narración",
     "text": "- Género con tokens, sin barras, solo para {hero}. `{hero}` es el nombre elegido; `{art}`, `{pron}`, `{ultimo}`, `{padre}` —papá si {hero} es chico, mami si es chica, distinto de {conyuge} como figura parental— y adjetivos como `{solo}`, `{cansado}`, `{furioso}` y `{orgulloso}` se refieren únicamente a {hero}. Todos los demás personajes tienen género fijo y se escriben en literal: {conyuge}, Aka y Nasu en femenino; Daikon, Saito, Cellion, Zuke, Korn, Glacier, Kai, Nailo, Escaro, Kameshi, Vegeta y Gomah en masculino. Nunca se aplica un token de {hero} a un tercero. En pantalla aparece siempre la palabra pertinente, nunca una barra.",
     "arts": [
      "hero-base",
      "yuna",
      "aka",
      "nasu"
     ]
    },
    {
     "speaker": "Narración",
     "text": "- Origen de {hero} desconocido. Nadie sabe quiénes fueron sus padres, de dónde vino su cápsula ni por qué llegó a la Tierra; ni {hero}, ni Daikon, ni Aka tienen una respuesta probada. La manta de la cápsula prueba que llegó, no de quién desciende. Daikon no es su abuelo de sangre y no lo llama nieto ni nieta: lo llama por su nombre. Si alguna vez usa una palabra familiar con {hero}, tendrá que decir expresamente que es de elección y no de sangre.",
     "arts": [
      "hero-base",
      "daikon-purificado",
      "aka"
     ]
    },
    {
     "speaker": "Narración",
     "text": "- Paz después del torneo. Este arco respira. La relación entre {hero} y {conyuge} es adulta, respetuosa y elegida por los dos: se conocen, se escuchan, ponen límites y construyen una vida antes de que la guerra vuelva a llamar a la puerta.",
     "arts": [
      "hero-base",
      "yuna"
     ]
    },
    {
     "speaker": "Narración",
     "text": "- {conyuge}, escala declarada. {conyuge} es una profesional humana de nivel 68 en la escala del juego por técnica, lectura del rival, piernas, guardia y un ki básico defensivo que entrena con Kai: sentir presión, endurecer la guardia un instante y desviar escombros, sin volar ni lanzar ondas. Ese nivel no significa potencia bruta saiyan. Cuando sparrea con {hero} o Aka, ellos contienen velocidad y fuerza a reglas de gimnasio; en combate real su peso propio es decidir, evacuar, cubrir salidas, marcar rutas y proteger a Saito, no intercambiar golpes con jefes de nivel 77-80.",
     "arts": [
      "yuna",
      "kaito",
      "hero-base",
      "aka"
     ]
    },
    {
     "speaker": "Narración",
     "text": "- Saito, solo Niño y cronología clara. Saito, hijo híbrido humano y saiyan de {hero} y {conyuge}, nace en el capítulo 76; tiene 3 años en el 77, 4 en el 78 y el 79, está camino de los 5 en el 80, cumple 5 antes del 81, entra con 5 en la Sala del Espacio-Tiempo en el 82, sale con 6 en el 83 y sigue siendo un niño de 6 años en el 84. En todo el arco es Saito, con pecas: no hay etapa de joven luchador ni salto a adolescente. Su Super Saiyan 1 solo aparece dentro de la Sala en el capítulo 83, con control imperfecto la primera vez; fuera de la Sala no se transforma a voluntad ni sostiene el SSJ; como mucho, más adelante, un destello breve e involuntario al proteger a alguien, que se apaga en segundos. No existe Super Saiyan 2 para él en esta saga.",
     "arts": [
      "hero-base",
      "yuna",
      "nino-saito"
     ]
    },
    {
     "speaker": "Narración",
     "text": "- Daikon, abuelo de elección. Daikon es mentor de todos y abuelo de Saito solo porque Saito lo elige y él acepta, con permiso de {conyuge} y de {hero}. No hay sangre entre Daikon y Saito ni entre Daikon y {hero}. «Bisabuelo» solo podría salir si Saito lo eligiera aclarando en la misma frase que no es de sangre; en este arco Saito elige «abuelo Daikon» y así se queda.",
     "arts": [
      "daikon-purificado",
      "nino-saito",
      "yuna",
      "hero-base"
     ]
    },
    {
     "speaker": "Narración",
     "text": "- Glacier, nada doméstico. Glacier sigue siendo un antagonista frío y peligroso, no un aliado de casa: no entra en el hogar, no se sienta a cenar, no recibe confianza ni perdón. Si ayuda en un flanco es por cálculo y circunstancia, cobra un precio concreto —rutas, datos o daños que otros pagan— y se va sin despedirse.",
     "arts": [
      "glacier"
     ]
    },
    {
     "speaker": "Narración",
     "text": "- Antagonistas y aliada de momentos. Cellion, Zuke y Korn son antagonistas en este arco aunque tengan dudas, honor o motivos comprensibles; cada aparición suya cobra un precio a los héroes. Nasu no se integra en el equipo: ayuda como aliada solo en momentos concretos que ella elige y se marcha sin prometer el siguiente.",
     "arts": [
      "cellion",
      "zuke",
      "korn",
      "nasu"
     ]
    },
    {
     "speaker": "Narración",
     "text": "- Menores. Ningún adulto normaliza someter a Saito a presión de ki para «probarlo». Si un antagonista lo intenta, los adultos lo paran de inmediato, retiran al niño, asumen el coste y hay consecuencia: miedo, revisión, cambio de normas y pérdida de acceso del antagonista.",
     "arts": [
      "nino-saito"
     ]
    },
    {
     "speaker": "Narración",
     "text": "- Poder. {hero} no recibe ki divino en este arco. Su techo sigue siendo el Super Saiyan 4. El Limit Breaker solo se insinúa una vez, como un intento que falla y deja claro que todavía no es su momento.",
     "arts": [
      "hero-base"
     ]
    },
    {
     "speaker": "Narración",
     "text": "- Sala del Espacio-Tiempo. Un día fuera equivale a un año dentro. Hay gravedad creciente al alejarse de la entrada —hasta diez veces la terrestre en la zona lejana—, aire fino, cambios de temperatura, camas, baño y un almacén finito de comida y agua calculado para las personas que entran: si se come de más, el año se acorta. El límite vital es de dos años dentro por persona; superarlo cierra la puerta para siempre, así que cada entrada consume un recurso que no vuelve."
    },
    {
     "speaker": "Narración",
     "text": "- Niveles parejos. Enemigos normales al nivel recomendado o uno o dos niveles por encima o por debajo. Jefes como máximo dos o tres niveles por encima, siempre con compensación: aliado de apoyo, objetivo de supervivencia, debilidad explotable o transformación desbloqueada en ese capítulo."
    }
   ]
  }
 ],
 "73": [
  {
   "title": "Escena 1 — El gimnasio a las seis",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "El gimnasio de {conyuge} huele a madera, a magnesio y a café de verdad. Fuera, la ciudad despierta sin sirenas. Dentro, {conyuge} se venda las manos con la calma de quien ha hecho eso diez mil veces y {hero}, que ha peleado contra dioses corruptos y ejércitos enteros, mira los guantes como si fueran un examen.",
     "arts": [
      "yuna",
      "hero-base"
     ]
    },
    {
     "speaker": "{conyuge}",
     "text": "Te quedan grandes.",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "Son los tuyos.",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "Por eso te quedan grandes. En mi gimnasio mando yo.",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "En el torneo también mandabas tú. Casi me echas del tatami en el primer asalto.",
     "note": "sonríe",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "Casi. Luego frenaste el puño a un dedo de mi cara y me ganaste el asalto por un palmo. Todavía estoy enfadada.",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "¿Enfadada de verdad?",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "Enfadada de deportista. Que es peor, porque entreno hasta que se me pasa. ¿Reglas?",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "Sin transformaciones. Sin volar. Sin romper el suelo.",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "Y sin contenerse como si yo fuera de cristal, pero con la contención pactada: tú bajas velocidad y fuerza a reglas de gimnasio y yo pongo técnica, piernas y el ki básico que estoy entrenando con Kai. Sentir presión y endurecer la guardia, nada de volar ni de ondas. {hero}, escúchame. No quiero un guardaespaldas. Quiero un {companero} de entrenamiento que me respete lo bastante para pelear en serio dentro de las reglas.",
     "arts": ["yuna", "hero-base"]
    },
    {
     "speaker": "{hero}",
     "text": "Vale. En serio, entonces.",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "En serio. Y si te gano, pagas el desayuno.",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "¿Y si gano yo?",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "Pagas el desayuno igualmente. Eres saiyan. Comes por tres. Es justicia poética.",
     "art": "yuna"
    },
    {
     "speaker": "Narración",
     "text": "Pelean tres asaltos limpios, rápidos, sin ki desatado. {hero} pelea {contenido} de verdad —sin aura, sin vuelo y sin su velocidad real— y aun así {conyuge} le lee el hombro antes de cada entrada, le gana el primer asalto por puntos con el jab y las piernas, pierde el segundo por una llave suave que {hero} suelta en cuanto ella toca el suelo y empata el tercero porque los dos se echan a reír al chocar los guantes. Su nivel 68 es eso: oficio profesional y una guardia de ki fina como un guante, no fuerza para partir montañas. No hay aura dorada. Hay sudor, respiración y una normalidad que a {hero} le parece casi un milagro.",
     "arts": [
      "hero-base",
      "yuna"
     ]
    },
    {
     "speaker": "{conyuge}",
     "text": "Así sí.",
     "note": "quitándose los guantes",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "¿Así cómo?",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "Sin miedo a romperme. Sin miedo a romperte tú. Solo dos personas adultas que saben lo que hacen.",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "Me gusta.",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "A mí también. Por eso te he invitado a desayunar tres veces esta semana, por si no te habías dado cuenta.",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "Me había dado cuenta. Aka me hizo un gráfico.",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "¿Un gráfico?",
     "art": "yuna"
    },
    {
     "speaker": "{conyuge}",
     "text": "Me cae bien Aka.",
     "note": "ríe",
     "art": "yuna"
    }
   ]
  },
  {
   "title": "Escena 2 — La escuela de Kameshi",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "A mediodía, Kameshi inaugura el patio nuevo de su Escuela Tortuga resurgida. Hay niños con gi demasiado grande, padres con cámaras y un cartel pintado a mano. Kai, ya humano otra vez y maestro antes que guardián, ayuda a colocar las colchonetas. Escaro y Nailo miran desde la sombra: dos namekianos, uno sanador y guardián de las bolas terrestres, el otro guerrero y heredero, aprendiendo a compartir un planeta sin pisarse.",
     "arts": [
      "kameshi",
      "kaito",
      "escaro",
      "nailo"
     ]
    },
    {
     "speaker": "Kameshi",
     "text": "¡Bienvenidos a la Escuela Tortuga! Aquí se aprende a caer, a levantarse y a no presumir. El que presuma, barre el patio.",
     "art": "kameshi"
    },
    {
     "speaker": "{hero}",
     "text": "Kameshi, ¿seguro que quieres que haga la exhibición con {conyuge} delante de los niños?",
     "arts": ["hero-base", "yuna"]
    },
    {
     "speaker": "Kameshi",
     "text": "Segurísimo. Que vean que los fuertes también juegan limpio. Y que una humana profesional puede poner en aprietos a {hero}, leyenda saiyan del planeta, sin despeinarse.",
     "arts": ["kameshi", "yuna", "hero-base"]
    },
    {
     "speaker": "Narración",
     "text": "La exhibición es breve y preciosa: bloqueos, barridos, una caída controlada que hace aplaudir a los niños. Kameshi entra al final al cien por cien un instante, sin camiseta y con la musculatura de la técnica antigua, solo para levantar una viga que dos alumnos no podían mover. Luego vuelve a su forma normal, se pone la ropa y barre él mismo el primer rincón, para dar ejemplo.",
     "arts": [
      "kameshi"
     ]
    },
    {
     "speaker": "Escaro",
     "text": "En Namek, un guardián no se exhibe. Pero entiendo esto. La gente necesita ver que la fuerza puede ser amable.",
     "art": "escaro"
    },
    {
     "speaker": "Nailo",
     "text": "Y los niños necesitan ver que no todo guerrero nace saiyan ni namekiano. {conyuge} y Kameshi les dan eso.",
     "arts": ["nailo", "yuna", "kameshi"]
    },
    {
     "speaker": "Kai",
     "text": "La paz también se entrena. Si solo sabemos pelear en guerra, la paz nos deja sin oficio.",
     "art": "kaito"
    },
    {
     "speaker": "Aka",
     "text": "Hablando de oficios, {hero} tiene uno nuevo: pareja. Todavía estoy evaluando si lo hace bien.",
     "note": "llegando con una caja de zumos",
     "art": "aka"
    },
    {
     "speaker": "{conyuge}",
     "text": "Se le da bien. Escucha, pregunta y no decide por mí. Con tu leyenda a cuestas, es un progreso enorme.",
     "arts": ["yuna", "aka"]
    },
    {
     "speaker": "Aka",
     "text": "Vale. Eso era lo que quería oír. Pero si le haces daño, {conyuge}, te busco.",
     "note": "mirando a {conyuge}, y al final asiente",
     "arts": ["aka", "yuna"]
    },
    {
     "speaker": "{conyuge}",
     "text": "Si le hago daño, me buscaré yo primero. Y lo mismo espero de {pron}.",
     "arts": ["yuna", "hero-base"]
    },
    {
     "speaker": "{hero}",
     "text": "Trato hecho. Los dos.",
     "art": "hero-base"
    }
   ]
  },
  {
   "title": "Escena 3 — Un aviso que no estropea la mañana",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Al atardecer, en la terraza del refugio convertido en casa, Luno llama desde la Patrulla Galáctica. Sus antenas de veluniano captan grietas entre mundos como otros captan tormentas. Su imagen parpadea sobre la mesa, entre platos vacíos.",
     "arts": [
      "general-luno"
     ]
    },
    {
     "speaker": "Luno",
     "text": "Buenas tardes, héroes. Informe breve, porque sé que estáis en modo paz y no quiero ser el aguafiestas oficial de la galaxia.",
     "art": "general-luno"
    },
    {
     "speaker": "Aka",
     "text": "Demasiado tarde, Luno. Habla.",
     "art": "aka"
    },
    {
     "speaker": "Luno",
     "text": "Grietas pequeñas. Tres esta semana, en órbita alta y sobre el océano. Se abren, respiran un aire que no es de aquí y se cierran solas. Nada ha cruzado. Todavía.",
     "art": "general-luno"
    },
    {
     "speaker": "Nailo",
     "text": "¿Aire de dónde?",
     "art": "nailo"
    },
    {
     "speaker": "Luno",
     "text": "Mis antenas dicen «abajo». No sé explicarlo mejor. Un abajo que no es el infierno ni el Otro Mundo. Un abajo con puertas.",
     "art": "general-luno"
    },
    {
     "speaker": "Escaro",
     "text": "El Reino Demoníaco tiene puertas. Y llaves. Y memoria.",
     "art": "escaro"
    },
    {
     "speaker": "Kai",
     "text": "¿Gomahra?",
     "art": "kaito"
    },
    {
     "speaker": "Luno",
     "text": "No lo sé. No hay firma suya. Solo grietas, como si alguien probara los cerrojos de una casa vacía.",
     "art": "general-luno"
    },
    {
     "speaker": "{hero}",
     "text": "¿Qué necesitas de nosotros?",
     "art": "hero-base"
    },
    {
     "speaker": "Luno",
     "text": "Que sigáis en paz, pero con los ojos abiertos. Yo vigilo las grietas. Si una se queda abierta, os llamo antes de que parpadee.",
     "art": "general-luno"
    },
    {
     "speaker": "{conyuge}",
     "text": "Gracias por avisar sin dramatizar.",
     "arts": ["yuna", "general-luno"]
    },
    {
     "speaker": "Narración",
     "text": "La llamada se corta. Nadie dice nada durante un rato. Luego {conyuge} sirve más té, Kameshi pide repetir postre y la vida sigue, que es exactamente lo que la paz significa: seguir, sabiendo.",
     "arts": [
      "yuna",
      "kameshi"
     ]
    }
   ]
  }
 ],
 "74": [
  {
   "title": "Escena 1 — El barrio",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "{conyuge} lleva a {hero} a su barrio de infancia. No hay monstruos ni naves: hay una panadería, un portal con la pintura gastada y un gimnasio con el rótulo torcido desde hace veinte años. Para {hero}, que creció escondiéndose, una calle normal sigue siendo un país extranjero.",
     "arts": [
      "yuna",
      "hero-base"
     ]
    },
    {
     "speaker": "{conyuge}",
     "text": "Ahí vivíamos. Tercer piso, sin ascensor. Mi madre llegaba del hospital a las siete de la mañana y dormía con tapones. Yo aprendí a hacer el desayuno sin hacer ruido.",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "¿Y tu padre?",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "Se fue cuando yo tenía nueve años. No murió, no desapareció en una guerra. Se fue. Tardé años en entender que eso también es una respuesta, aunque duela.",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "Lo siento.",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "No lo sientas por mí como si fuera una herida abierta. Es parte de mi historia, no mi jaula. Te lo cuento porque quiero que me conozcas de verdad, no porque necesite que me rescates.",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "Vale. Te escucho de verdad.",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "Eso. Eso es lo que me gusta de ti. La mayoría de la gente, al oír «padre que se fue», empieza a dar consejos. Tú te callas y te quedas.",
     "note": "mira a {hero} un momento",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "Aprendí tarde a quedarme. Antes solo sabía pelear o esconderme.",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "Pues ahora sabes tres cosas. Progreso.",
     "art": "yuna"
    },
    {
     "speaker": "Narración",
     "text": "Entran en el gimnasio viejo. El dueño, un anciano con las manos como raíces, reconoce a {conyuge} y finge no emocionarse.",
     "arts": [
      "yuna"
     ]
    },
    {
     "speaker": "Anciano del gimnasio",
     "text": "La cinta roja de siempre. Campeona profesional y todavía viene a barrer mi suelo."
    },
    {
     "speaker": "{conyuge}",
     "text": "Vengo a que me corrijas la guardia, maestro. {hero}, este hombre me recogió cuando yo era una cría enfadada que pegaba a las paredes.",
     "art": "yuna"
    },
    {
     "speaker": "Anciano",
     "text": "Pegaba a las paredes porque no le dejaban pegar a quien quería. Aquí le enseñé a pegar a un saco y a pensar antes de pegar a nadie."
    },
    {
     "speaker": "{hero}",
     "text": "Gracias por cuidarla.",
     "art": "hero-base"
    },
    {
     "speaker": "Anciano",
     "text": "No me des las gracias a mí. Se cuidó en solitario. Yo solo le di un sitio donde hacerlo sin romperse las manos."
    }
   ]
  },
  {
   "title": "Escena 2 — La lesión",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "En el vestuario vacío, {conyuge} se sienta en un banco y se toca la rodilla derecha con dos dedos, un gesto automático.",
     "arts": [
      "yuna"
     ]
    },
    {
     "speaker": "{conyuge}",
     "text": "A los diecinueve me rompí esto en una semifinal. Ligamento, menisco, todo el paquete. El médico dijo «quizá vuelvas a andar sin cojear». No dijo «volverás a competir». Eso lo tuve que decir yo.",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "¿Cuánto tardaste?",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "Dos años. Rehabilitación, llanto, rabia, más rehabilitación. Vi a mis rivales ganar títulos en la tele del hospital. Cuando volví, ya no era la promesa joven. Era veterana y había vuelto. Y gané igual.",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "Por eso no te asustan los saiyans.",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "Me asustan las cosas que no puedo entrenar. Lo demás, se entrena. Tú incluido.",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "¿Me estás entrenando?",
     "note": "ríe",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "Te estoy conociendo. Que es más lento y más importante. {hero}, yo no quiero una vida de espera mientras tú salvas el mundo. Si esto sigue, quiero mi gimnasio, mis alumnas, mis decisiones. Y quiero que tú tengas tu vida también, no solo misiones.",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "Quiero eso. Una vida. Contigo, si tú quieres.",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "Quiero. Pero a mi ritmo y al tuyo. Sin que nadie nos empuje, ni Aka con sus gráficos.",
     "art": "yuna"
    }
   ]
  },
  {
   "title": "Escena 3 — Aka pone a prueba a Yuna",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "De vuelta en el gimnasio nuevo, Aka espera con guantes puestos, con Kai y Daikon mirando desde la puerta. No es una amenaza: es su manera de decir «quiero conocerte de verdad».",
     "arts": [
      "aka"
     ]
    },
    {
     "speaker": "Aka",
     "text": "Tres asaltos. Yo contengo fuerza y velocidad, sin ki ofensivo y sin trucos; tú puedes usar tu ki básico para sentir y cubrirte, que para eso lo entrenas con Kai. Si aguantas, te invito a cenar y dejo de mirarte como a una sospechosa.",
     "art": "aka"
    },
    {
     "speaker": "{conyuge}",
     "text": "¿Y si te gano?",
     "art": "yuna"
    },
    {
     "speaker": "Aka",
     "text": "Entonces te invito a cenar dos veces y te pido consejo.",
     "art": "aka"
    },
    {
     "speaker": "{hero}",
     "text": "Aka, no hace falta…",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "Sí hace falta. Para ella y para mí. No intervengas, {hero}. Confía.",
     "art": "yuna"
    },
    {
     "speaker": "Narración",
     "text": "Aka, aun contenida a reglas de gimnasio, es más fuerte y más rápida; {conyuge} conoce el suelo, la distancia y su propio cuerpo como un mapa, y su ki básico le avisa un instante antes de cada entrada para cerrar la guardia sin romperse las manos. Aguanta el primer asalto perdiendo por poco, el segundo empatando a base de piernas y paciencia, y en el tercero marca dos puntos limpios que hacen silbar a Kai desde la puerta. Aka se quita los guantes y le tiende la mano.",
     "arts": [
      "aka",
      "yuna",
      "kaito"
     ]
    },
    {
     "speaker": "Aka",
     "text": "Vale. No eres de cristal. Eres de las nuestras, si quieres serlo.",
     "art": "aka"
    },
    {
     "speaker": "{conyuge}",
     "text": "Quiero. Pero a mi manera.",
     "art": "yuna"
    },
    {
     "speaker": "Aka",
     "text": "A tu manera. — (a {hero}) — Y tú, no la estropees. Es mejor que tú en lo de pensar antes de pegar.",
     "art": "aka"
    },
    {
     "speaker": "{hero}",
     "text": "Lo sé. Por eso me quedo cerca, a ver si se me pega.",
     "art": "hero-base"
    },
    {
     "speaker": "Kai",
     "text": "La mejor técnica de todas: rodearse de gente mejor que uno.",
     "art": "kaito"
    },
    {
     "speaker": "Daikon",
     "text": "Eso lo aprendí yo con unos cuantos siglos de retraso. Vosotros vais bien de tiempo.",
     "note": "desde la puerta, sereno",
     "art": "daikon-purificado"
    },
    {
     "speaker": "{conyuge}",
     "text": "Daikon. ¿Vienes a entrenar o a vigilar?",
     "art": "yuna"
    },
    {
     "speaker": "Daikon",
     "text": "A mirar cómo una familia se forma sin que nadie la obligue. Es un espectáculo raro para un saiyan de mi época. Me gusta.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "{hero}",
     "text": "¿Te quedas a cenar?",
     "art": "hero-base"
    },
    {
     "speaker": "Daikon",
     "text": "Si Aka cocina, sí. Si cocinas tú, {hero}, prefiero ayunar con dignidad.",
     "art": "daikon-purificado"
    }
   ]
  },
  {
   "title": "Escena 4 — Una pluma negra",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Esa noche, sobre el tejado del gimnasio, el aire se rasga un palmo, sin ruido. Sale un olor a azufre y una pluma negra enorme, de ala que no es de pájaro terrestre. La grieta se cierra antes de que {hero} llegue al tejado. Solo queda la pluma, tibia, sobre las tejas.",
     "arts": [
      "hero-base"
     ]
    },
    {
     "speaker": "{hero}",
     "text": "Luno tenía razón. Alguien prueba los cerrojos.",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "¿Lo guardamos?",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "Se lo mando a Luno. Y a Escaro. Que lo estudien.",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "¿Y nosotros?",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "Nosotros cenamos. Y mañana entrenamos. No voy a dejar que una pluma nos quite la vida que estamos haciendo.",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "Bien dicho. Pero con los ojos abiertos.",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "Con los ojos abiertos. Los dos.",
     "art": "hero-base"
    }
   ]
  }
 ],
 "75": [
  {
   "title": "Escena 1 — La mañana de la boda",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Amanece despejado, que ya es una forma de suerte. En una casa pequeña cerca del refugio, {hero} se mira en el espejo con la ropa de ceremonia y las manos quietas por primera vez en años. Aka entra con una caja y cara de no haber dormido.",
     "arts": [
      "hero-base",
      "aka"
     ]
    },
    {
     "speaker": "Aka",
     "text": "No te muevas. Tienes el cuello torcido.",
     "art": "aka"
    },
    {
     "speaker": "{hero}",
     "text": "No lo tengo torcido.",
     "art": "hero-base"
    },
    {
     "speaker": "Aka",
     "text": "Lo tienes torcido de nervios. Déjame. — (le arregla el cuello con cuidado brusco) — Ya. Ahora pareces una persona adulta que se casa por voluntad propia.",
     "art": "aka"
    },
    {
     "speaker": "{hero}",
     "text": "Soy una persona adulta que se casa por voluntad propia.",
     "art": "hero-base"
    },
    {
     "speaker": "Aka",
     "text": "Lo sé. Por eso estoy así. — (respira) — {hero}, cuando te conocí eras {ultimo} {saiyan} que se escondía en una montaña. Yo no sabía de dónde venías, y sigo sin saberlo. Hoy te casas con tu {conyugeTitulo}, que te ha elegido sabiendo quién eres. No sé si estoy orgullosa o aterrada.",
     "art": "aka"
    },
    {
     "speaker": "{hero}",
     "text": "Las dos cosas, conociéndote.",
     "art": "hero-base"
    },
    {
     "speaker": "Aka",
     "text": "Las dos cosas. Toma. — (abre la caja: dentro hay una manta pequeña, remendada, con un borde chamuscado) — La guardé. La manta de tu cápsula. Pensé que hoy debía estar aquí. No como tristeza y no como pista de tu origen, porque no dice quién te envió ni de quién desciendes. Como prueba de que llegaste.",
     "art": "aka"
    },
    {
     "speaker": "{hero}",
     "text": "Gracias, Aka.",
     "note": "toca la manta en silencio",
     "art": "hero-base"
    },
    {
     "speaker": "Aka",
     "text": "No llores, que se te torcerá otra vez el cuello.",
     "art": "aka"
    },
    {
     "speaker": "{hero}",
     "text": "No estoy llorando.",
     "art": "hero-base"
    },
    {
     "speaker": "Aka",
     "text": "Yo tampoco. Somos dos personas que no lloran con los ojos mojados. Es una técnica secreta.",
     "art": "aka"
    }
   ]
  },
  {
   "title": "Escena 2 — Yuna decide",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "En el gimnasio, {conyuge} se prepara con sus alumnas. Lleva el pelo suelto, como siempre, y un traje sencillo que le deja moverse.",
     "arts": [
      "yuna"
     ]
    },
    {
     "speaker": "Madre de {conyuge}",
     "text": "¿Nervios?"
    },
    {
     "speaker": "{conyuge}",
     "text": "Un poco. Pero de la buena. Como antes de una final que he entrenado bien.",
     "art": "yuna"
    },
    {
     "speaker": "Madre de {conyuge}",
     "text": "Tu padre no viene. Me lo ha confirmado por mensaje."
    },
    {
     "speaker": "{conyuge}",
     "text": "Ya lo sabía. Y estoy bien, mamá. No le guardo la silla a quien se fue. Hoy se sienta quien se quedó.",
     "art": "yuna"
    },
    {
     "speaker": "Madre de {conyuge}",
     "text": "Ese saiyan se queda."
    },
    {
     "speaker": "{conyuge}",
     "text": "Se queda. Y yo me quedo. Los dos elegimos. Eso es lo que celebramos.",
     "art": "yuna"
    }
   ]
  },
  {
   "title": "Escena 3 — La ceremonia",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "La ceremonia es pequeña: un jardín, sillas desparejadas, comida de Rudo, flores que Escaro ha hecho crecer con paciencia namekiana y un cielo sin naves. Nailo medita en un rincón y sonríe sin abrir los ojos. Lapis graba todo con tres cámaras y niega estar emocionado. Luno llega tarde, en uniforme de gala de la Patrulla, con las antenas peinadas.",
     "arts": [
      "rudo",
      "escaro",
      "nailo",
      "lapis"
     ]
    },
    {
     "speaker": "Kai",
     "text": "Estamos aquí porque dos personas adultas han decidido quedarse. No porque el destino lo mande, ni porque una profecía lo exija. Porque quieren. Y eso, en este planeta, es casi un superpoder.",
     "art": "kaito"
    },
    {
     "speaker": "{hero}",
     "text": "{conyuge}. Yo no tuve familia durante mucho tiempo. Tuve una manta quemada y una montaña. Luego tuve amigos que se convirtieron en familia. Y luego llegaste tú, que no me pediste que fuera una leyenda. Me pediste que escuchara, que entrenara limpio y que pagara el desayuno. Te prometo una vida, no solo protección. Te prometo quedarme, escuchar y volver a casa.",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "{hero}. Yo no necesito que me rescates. Necesito lo que ya haces: respetarme, confiar en mi fuerza y reírte cuando te gano un asalto. Te prometo lo mismo. Quedarme, escuchar y volver a casa. Y si un día la guerra llama, la miramos de frente, juntos, sin que ninguno decida por el otro.",
     "art": "yuna"
    },
    {
     "speaker": "Daikon",
     "text": "Esto era de mi época. No es una cadena ni una orden. Los saiyans antiguos lo daban a quien elegían como familia. Yo tardé siglos en entender que la familia se elige y se cuida. Hoy lo entrego sin exigir nada. {conyuge}, ya eres familia. {hero}, hazlo bien. Te llamo por tu nombre porque es el tuyo; ningún parentesco de sangre nos ata y no pienso inventarlo.",
     "note": "se acerca con un brazalete saiyan antiguo, sencillo",
     "art": "daikon-purificado"
    },
    {
     "speaker": "{conyuge}",
     "text": "Lo llevaré como lo que es: una elección. Gracias, Daikon.",
     "note": "se pone el brazalete",
     "art": "yuna"
    },
    {
     "speaker": "Kai",
     "text": "Pues con la autoridad que me dan ser maestro y amigo… os declaro matrimonio. Podéis besaros, que los niños de la escuela están contando los segundos.",
     "art": "kaito"
    },
    {
     "speaker": "Narración",
     "text": "Se besan entre aplausos. Aka llora abiertamente y dice que es alergia al polen. Rudo sirve el banquete como un general en campaña. Kameshi hace una exhibición breve con {conyuge}, ya con otra ropa, y los niños gritan como si fuera la final del torneo.",
     "arts": [
      "aka",
      "rudo",
      "kameshi",
      "yuna"
     ]
    },
    {
     "speaker": "Luno",
     "text": "Mensaje de Biru y Merus. Lo leo tal cual: «Felicidades, mortales. Merus dice que el amor es una forma de equilibrio. Yo digo que guardéis tarta. Firmado, Biru, dios destructor, y Merus, su ángel, que por fin manda en esta casa».",
     "art": "general-luno"
    },
    {
     "speaker": "Nailo",
     "text": "Whis ya no vigila a Biru, entonces.",
     "art": "nailo"
    },
    {
     "speaker": "Luno",
     "text": "Whis lo vigiló en la guerra contra Morgana. Ahora Merus es su ángel asignado y se hace cargo. Biru protesta, pero obedece. Casi siempre.",
     "art": "general-luno"
    },
    {
     "speaker": "Escaro",
     "text": "Que un dios destructor aprenda a obedecer a su ángel es buena señal para todos.",
     "art": "escaro"
    }
   ]
  }
 ],
 "76": [
  {
   "title": "Escena 1 — Dos años en una página",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Dos años pasan como pasan los años buenos: deprisa al recordarlos y despacio al vivirlos. {conyuge} gana un título y luego decide competir menos para enseñar más. {hero} aprende a cocinar tres platos sin quemar ninguno, a reparar el tejado y a dormir sin escuchar enemigos en cada ruido. La Escuela Tortuga de Kameshi llena el patio. Escaro guarda las bolas terrestres en un templo tranquilo. Nailo entrena con Daikon al amanecer. Luno manda informes de grietas pequeñas que se cierran. La paz no es perfecta. Es suficiente, y eso ya es enorme.",
     "arts": [
      "yuna",
      "hero-base",
      "kameshi",
      "escaro"
     ]
    },
    {
     "speaker": "{conyuge}",
     "text": "He pensado en lo del bebé.",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "¿En serio?",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "En serio. No por la leyenda, ni por repoblar nada, ni porque Aka haga gráficos de cunas. Porque quiero una familia contigo. Si tú quieres.",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "Quiero. Me da miedo, pero quiero.",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "A mí también me da miedo. Bien. Los dos con miedo y los dos decidiendo. Así se hacen las cosas importantes.",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "¿Y si hereda mi sangre y todo lo que trae? Ni siquiera sé de quién la heredé yo, {conyuge}. No sé de dónde vengo. No quiero pasarle un misterio como si fuera una sentencia.",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "Heredará tu sangre y la mía, y tu origen seguirá siendo desconocido hasta que haya pruebas, no cuentos. No le inventaremos abuelos de sangre para tapar el hueco. Y nos tendrá a nosotros para enseñarle qué hacer con ella. No será un arma, {hero}. Será una persona.",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "Serás tía, Aka. Si quieres.",
     "art": "hero-base"
    },
    {
     "speaker": "Aka",
     "text": "¿Tía?",
     "note": "se queda quieta",
     "art": "aka"
    },
    {
     "speaker": "{conyuge}",
     "text": "Tía Aka. La que enseña a no bajar la guardia y a llorar diciendo que es polen.",
     "art": "yuna"
    },
    {
     "speaker": "Aka",
     "text": "Acepto. Pero conste que no estoy llorando.",
     "art": "aka"
    },
    {
     "speaker": "{hero}",
     "text": "Es polen.",
     "art": "hero-base"
    },
    {
     "speaker": "Aka",
     "text": "Exacto. Polen de tía.",
     "art": "aka"
    }
   ]
  },
  {
   "title": "Escena 2 — Flashback marcado: niños otra vez",
   "flashback": true,
   "lines": [
    {
     "speaker": "Narración",
     "text": "OTRO UNIVERSO, HISTORIA CONTADA POR KAI. No es el pasado de este mundo: es un relato que Kaio del Norte guardaba de otro universo, donde un rey demoníaco llamado Gomah, ayudado por Arinsu y Degesu, usó las bolas de dragón del Reino Demoníaco para convertir en niños a Goku, Vegeta y los demás guerreros. Kai lo cuenta una noche, con {conyuge} embarazada y los pies en alto, porque la historia habla de volver a casa siendo pequeño.",
     "arts": [
      "kaito",
      "gomah",
      "arinsu",
      "degesu"
     ]
    },
    {
     "speaker": "Kai",
     "text": "Imaginad a Goku con cuerpo de niño y hambre de adulto. Y a Vegeta, príncipe saiyan, mirándose las manos pequeñas como si le hubieran robado el reino otra vez.",
     "art": "kaito"
    },
    {
     "speaker": "Goku",
     "text": "¡Vegeta, mira! ¡Puedo meterme en sitios estrechos otra vez! ¡Y el bastón pesa menos!",
     "note": "en el flashback, niño, alegre",
     "art": "goku"
    },
    {
     "speaker": "Vegeta",
     "text": "¡Cállate, Kakarot! ¡Esto es una humillación! ¡Cuando recupere mi cuerpo, Gomah pagará por cada centímetro!",
     "note": "en el flashback, niño, furioso y orgulloso",
     "art": "vegeta"
    },
    {
     "speaker": "Goku",
     "text": "Pero si así también puedes pelear. Solo hay que acostumbrarse. ¿Quieres comer algo antes?",
     "art": "goku"
    },
    {
     "speaker": "Vegeta",
     "text": "¡No quiero comer! ¡Quiero mi altura, mi fuerza y que dejes de sonreír como si esto fuera un juego!",
     "art": "vegeta"
    },
    {
     "speaker": "Goku",
     "text": "Es que un poco sí es un juego. Nuevo cuerpo, nuevas reglas. Como entrenar.",
     "art": "goku"
    },
    {
     "speaker": "Vegeta",
     "text": "Para ti todo es entrenar. Incluso ser un crío.",
     "art": "vegeta"
    },
    {
     "speaker": "Goku",
     "text": "Es que ser un crío no es tan malo si tienes amigos cerca. Lo malo sería estar solo.",
     "art": "goku"
    },
    {
     "speaker": "Narración",
     "text": "El flashback cambia de lugar: una casa en las montañas de ese otro universo. Chichi pone la mesa con energía de general doméstica y Gohan, ya adulto, mira una foto de su padre niño con una mezcla de risa y preocupación."
    },
    {
     "speaker": "Chichi",
     "text": "Gohan, tu padre convertido en niño otra vez. Otra vez. Ese hombre no sabe estarse quieto ni con el cuerpo cambiado.",
     "note": "en el flashback"
    },
    {
     "speaker": "Gohan",
     "text": "Mamá, papá volverá. Siempre vuelve. Y Vegeta va con él, aunque proteste todo el camino.",
     "note": "en el flashback, amable",
     "art": "gohan-base"
    },
    {
     "speaker": "Chichi",
     "text": "Vegeta protestando es señal de que están vivos. Si un día no protesta, me preocupo."
    },
    {
     "speaker": "Gohan",
     "text": "Cuando yo era niño, papá me enseñó que ser pequeño no significa ser débil. Significa que todavía estás creciendo.",
     "art": "gohan-base"
    },
    {
     "speaker": "Chichi",
     "text": "Y yo te enseñé a estudiar, que también es crecer, aunque tu padre lo olvide cada dos por tres."
    },
    {
     "speaker": "Gohan",
     "text": "Las dos cosas me salvaron, mamá.",
     "note": "sonríe",
     "art": "gohan-base"
    }
   ]
  },
  {
   "title": "Escena 2 — Flashback marcado: niños otra vez",
   "flashback": false,
   "lines": [
    {
     "speaker": "{conyuge}",
     "text": "Me gusta ese Gohan. Y esa Chichi. Gente que espera sin quedarse quieta.",
     "art": "yuna"
    },
    {
     "speaker": "Kai",
     "text": "Por eso os lo cuento. Un niño saiyan e híbrido no necesita solo fuerza. Necesita una casa a la que volver y alguien que ponga la mesa y los límites.",
     "art": "kaito"
    },
    {
     "speaker": "{hero}",
     "text": "Nosotros seremos eso.",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "Nosotros seremos eso. Y Aka pondrá los gráficos.",
     "art": "yuna"
    }
   ]
  },
  {
   "title": "Escena 3 — Nace Saito",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Saito nace una madrugada de lluvia suave. El hospital es normal, con enfermeras normales y una luz que parpadea cuando el bebé llora por primera vez y su ki, diminuto y enorme a la vez, hace vibrar los cristales. Escaro, desde la puerta, pone una mano en el marco y la vibración se calma, como si el templo y el hospital se dieran la mano.",
     "arts": [
      "nino-saito",
      "escaro"
     ]
    },
    {
     "speaker": "Enfermera",
     "text": "Es un niño sano. Fuerte. Muy fuerte, si me permiten decirlo."
    },
    {
     "speaker": "{conyuge}",
     "text": "Saito. Se llama Saito.",
     "note": "con Saito en brazos, radiante",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "Hola, Saito. Soy tu {padre}. No sé hacer esto todavía, pero voy a aprender. Te lo prometo.",
     "note": "con el bebé en brazos, sin atreverse a respirar fuerte",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "Y yo soy tu mamá. La que te va a enseñar a caer y a levantarte. Y a comer verduras, aunque heredes el hambre saiyan. Y para que nunca nos confundas: yo soy mamá y {hero} es tu {padre}. Dos nombres, dos abrazos distintos.",
     "art": "yuna"
    },
    {
     "speaker": "Aka",
     "text": "Traigo la manta. La de la cápsula. Pensé que debía envolverlo la primera noche. Para que sepa que viene de gente que llegó y se quedó.",
     "note": "en la puerta, con la manta remendada",
     "art": "aka"
    },
    {
     "speaker": "{hero}",
     "text": "Gracias, tía Aka.",
     "art": "hero-base"
    },
    {
     "speaker": "Aka",
     "text": "No llores.",
     "art": "aka"
    },
    {
     "speaker": "{hero}",
     "text": "Es polen.",
     "art": "hero-base"
    },
    {
     "speaker": "Aka",
     "text": "En un hospital. Claro. Polen hospitalario.",
     "art": "aka"
    },
    {
     "speaker": "Daikon",
     "text": "Tiene tu ki, {hero}, sea cual sea el origen que ninguno conocemos. Y algo de {conyuge}, firme como una guardia bien puesta. No es una llave ni una profecía. Es un niño.",
     "note": "mirando al bebé desde lejos, sin acercarse hasta que {conyuge} asiente",
     "art": "daikon-purificado"
    },
    {
     "speaker": "{conyuge}",
     "text": "Acércate, Daikon. Conócelo.",
     "art": "yuna"
    },
    {
     "speaker": "Daikon",
     "text": "Ah. Ya manda él.",
     "note": "se acerca y el bebé le agarra un dedo",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Kai",
     "text": "Los saiyans empiezan pronto.",
     "art": "kaito"
    },
    {
     "speaker": "Nailo",
     "text": "Y los híbridos, antes. Que duerma. El mundo puede esperar una noche.",
     "art": "nailo"
    }
   ]
  }
 ],
 "77": [
  {
   "title": "Escena 1 — La infancia con pecas",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Saito tiene tres años, pecas en la nariz, el pelo revuelto y una capacidad asombrosa para dormirse en brazos de cualquiera menos en su cama. Come como un saiyan, ríe como {conyuge} y, cuando se enfada, las cucharas de la cocina tiemblan un poco. Nadie le grita ni lo somete a presión para «enseñarle»: retiran lo que puede romperse, lo abrazan y le enseñan a respirar a su ritmo de niño de 3 años.",
     "arts": [
      "nino-saito",
      "yuna"
     ]
    },
    {
     "speaker": "Saito",
     "text": "¡{padre}! ¡Mira! ¡Salto alto!",
     "art": "nino-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Alto y con cuidado. Si rompes la mesa, la arreglas conmigo.",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "Y después, papilla de verduras.",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "¡No verduras! ¡Carne!",
     "art": "nino-saito"
    },
    {
     "speaker": "{conyuge}",
     "text": "Carne y verduras. Como los campeones.",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "¿Los campeones comen verduras?",
     "art": "nino-saito"
    },
    {
     "speaker": "Kameshi",
     "text": "Los campeones de la Escuela Tortuga comen verduras, barren el patio y luego presumen un poco. En ese orden.",
     "art": "kameshi"
    },
    {
     "speaker": "Aka",
     "text": "Tía Aka dice que si comes verduras, te enseño a bloquear sin cerrar los ojos.",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "¡Vale! ¡Verduras rápidas!",
     "art": "nino-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Kai, tú serás su maestro cuando toque. No solo de pelea. De respirar, de estudiar, de ser persona.",
     "art": "hero-base"
    },
    {
     "speaker": "Kai",
     "text": "Acepto. Maestro Kai, a su servicio. Con deberes y todo, Saito.",
     "art": "kaito"
    }
   ]
  },
  {
   "title": "Escena 2 — Relato antiguo: Glind y namekianos",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Una tarde en el templo de Escaro, Nailo pregunta por un símbolo tallado que no conoce. Escaro pasa la mano sobre la piedra y cuenta lo que los guardianes se transmiten en voz baja. Es un relato antiguo, marcado como tal, con ecos de otro universo y de este.",
     "arts": [
      "escaro",
      "nailo"
     ]
    },
    {
     "speaker": "Escaro",
     "text": "Antes de que hubiera reyes demoníacos con coronas, hubo un pueblo que miraba las estrellas y plantaba árboles que daban vida. Los Glind. De ellos salieron los Kaioshin que vigilan los universos y también ramas que se quedaron en el Reino Demoníaco.",
     "art": "escaro"
    },
    {
     "speaker": "Nailo",
     "text": "¿Y los namekianos?",
     "art": "nailo"
    },
    {
     "speaker": "Escaro",
     "text": "Parientes lejanos, según el relato. Neva, el namekiano más antiguo que recuerda la historia demoníaca, conocía las bolas de dragón del Reino Demoníaco y los secretos de crear y guardar. Los namekianos aprendimos a cuidar mundos. Algunos Glind aprendieron a gobernarlos. Otros, a codiciarlos.",
     "art": "escaro"
    },
    {
     "speaker": "{hero}",
     "text": "Gomah.",
     "art": "hero-base"
    },
    {
     "speaker": "Escaro",
     "text": "Gomah, rey supremo demoníaco en su época, pequeño de cuerpo y enorme de orgullo. Arinsu, Glind brillante y ambiciosa, que quería el trono y hacía experimentos con majin. Degesu, su hermano, consejero y traidor según le conviniera. Tres maneras de torcer una raíz antigua: el orgullo, la ambición y la envidia.",
     "art": "escaro"
    },
    {
     "speaker": "{conyuge}",
     "text": "¿Y Zakuro? Nasu oyó ese nombre junto a una grieta. ¿Un Glind del Reino Demoníaco?",
     "art": "yuna"
    },
    {
     "speaker": "Escaro",
     "text": "Zakuro es un nombre que los guardianes no dicen en voz alta sin motivo. Dicen que escucha donde no debería y que colecciona puertas. Si Luno lo ha oído, es que Zakuro quiere que lo oigamos.",
     "note": "se queda quieto",
     "art": "escaro"
    },
    {
     "speaker": "Nailo",
     "text": "¿Y Naraka?",
     "art": "nailo"
    },
    {
     "speaker": "Escaro",
     "text": "Naraka es namekiano, hermano mayor tuyo en sangre de clan, Nailo, aunque nunca te lo contaron. Se fue al Reino Demoníaco buscando fuerza sin límites. Si Zakuro colecciona puertas, Naraka puede ser la mano que las empuja.",
     "art": "escaro"
    },
    {
     "speaker": "Nailo",
     "text": "Hermano mayor. Y yo sin saberlo.",
     "note": "en voz baja",
     "art": "nailo"
    },
    {
     "speaker": "{hero}",
     "text": "Lo siento, Nailo.",
     "art": "hero-base"
    },
    {
     "speaker": "Nailo",
     "text": "No lo sientas. Prepárate conmigo. Si mi hermano viene, quiero mirarlo a los ojos sabiendo quién soy yo.",
     "art": "nailo"
    }
   ]
  },
  {
   "title": "Escena 2 — Relato antiguo: Glind y namekianos — Flashback",
   "flashback": true,
   "lines": [
    {
     "speaker": "Narración",
     "text": "REINO DEMONÍACO DE OTRO UNIVERSO. Gomah, pequeño y furioso, golpea un trono demasiado grande. Arinsu sonríe con educación helada. Degesu mira hacia otro lado, calculando. Neva, anciano namekiano, observa en silencio, como quien ya ha visto caer reyes.",
     "arts": [
      "gomah",
      "arinsu",
      "degesu"
     ]
    },
    {
     "speaker": "Gomah",
     "text": "¡El mundo exterior se ríe de nosotros! ¡Convertiré a esos saiyans en niños y luego nadie se reirá del Rey Supremo!",
     "note": "en el flashback",
     "art": "gomah"
    },
    {
     "speaker": "Arinsu",
     "text": "Majestad, un plan tan brillante merece ejecutores leales. Yo misma me ofrezco a supervisar cada detalle.",
     "note": "en el flashback, suave",
     "art": "arinsu"
    },
    {
     "speaker": "Degesu",
     "text": "Hermana, quizá convenga no prometer tanto delante de la corte.",
     "note": "en el flashback, nervioso",
     "art": "degesu"
    },
    {
     "speaker": "Arinsu",
     "text": "Degesu, tú siempre tan prudente cuando no te conviene ser valiente.",
     "art": "arinsu"
    },
    {
     "speaker": "Neva",
     "text": "Las bolas de dragón no hacen reyes. Solo muestran lo que cada uno ya era. Recordadlo cuando pidáis deseos.",
     "note": "en el flashback, anciano y sereno"
    },
    {
     "speaker": "Gomah",
     "text": "¡Silencio, viejo! ¡El Reino Demoníaco volverá a mandar!",
     "art": "gomah"
    }
   ]
  },
  {
   "title": "Escena 2 — Relato antiguo: Glind y namekianos",
   "flashback": false,
   "lines": [
    {
     "speaker": "Escaro",
     "text": "Dejemos los nombres antiguos para cuando Saito crezca un poco más.",
     "art": "escaro"
    },
    {
     "speaker": "{conyuge}",
     "text": "Pero no para siempre.",
     "art": "yuna"
    },
    {
     "speaker": "Escaro",
     "text": "No para siempre. Por eso vigilamos.",
     "art": "escaro"
    }
   ]
  },
  {
   "title": "Escena 3 — Control sin apagar",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Al día siguiente, en el patio de la escuela, Nailo y Escaro entrenan con {hero} una técnica nueva: proteger una zona marcada sin romper ni una baldosa. Saito mira desde una colchoneta, con Aka al lado, aplaudiendo cada bloqueo.",
     "arts": [
      "nailo",
      "escaro",
      "hero-base",
      "nino-saito"
     ]
    },
    {
     "speaker": "Nailo",
     "text": "Tu ki quiere salir en línea recta, {hero}. Proteger es curvarlo.",
     "art": "nailo"
    },
    {
     "speaker": "Escaro",
     "text": "Como una mano abierta, no como un puño.",
     "art": "escaro"
    },
    {
     "speaker": "{hero}",
     "text": "Llevo años peleando. Esto de cuidar sin golpear es más difícil.",
     "art": "hero-base"
    },
    {
     "speaker": "Kai",
     "text": "Por eso es entrenamiento de verdad. Saito aprenderá de verte fallar y corregir, no de verte perfecto.",
     "art": "kaito"
    },
    {
     "speaker": "Saito",
     "text": "¡{padre} puede! ¡{padre} cuida!",
     "art": "nino-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Eso es. Cuidar también es fuerza.",
     "note": "sonríe y el manto de ki se estabiliza",
     "art": "hero-base"
    }
   ]
  }
 ],
 "78": [
  {
   "title": "Escena 1 — Abuelo Daikon",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Saito tiene cuatro años y una lógica aplastante. Si Aka es tía sin ser hermana de nadie, Daikon puede ser abuelo aunque los libros digan otra cosa. Lo decide en el desayuno, con la boca llena.",
     "arts": [
      "nino-saito",
      "aka",
      "daikon-purificado"
     ]
    },
    {
     "speaker": "Saito",
     "text": "Abuelo Daikon, ¿me pasas el pan?",
     "art": "nino-saito"
    },
    {
     "speaker": "Narración",
     "text": "Silencio. Daikon se queda con la jarra en la mano, como si le hubieran lanzado una técnica nueva.",
     "arts": [
      "daikon-purificado"
     ]
    },
    {
     "speaker": "Daikon",
     "text": "¿Abuelo?",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Saito",
     "text": "Sí. Eres viejo, sabes mucho y me enseñas cosas. Abuelo.",
     "art": "nino-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Saito, Daikon no es tu abuelo de sangre. Yo no sé de dónde vengo, y él tampoco. Es tu abuelo porque os habéis elegido, y eso vale porque se gana cada día.",
     "art": "hero-base"
    },
    {
     "speaker": "Saito",
     "text": "¿Y bisabuelo? No. Eso suena a sangre y tú no eres mi abuelo de sangre. Te elijo abuelo, abuelo Daikon. ¿Puedo?",
     "art": "nino-saito"
    },
    {
     "speaker": "Daikon",
     "text": "Puedes. Si tu madre y tu {padre} están de acuerdo.",
     "note": "muy serio, y luego con una sonrisa pequeña",
     "arts": ["daikon-purificado", "yuna", "hero-base"]
    },
    {
     "speaker": "{conyuge}",
     "text": "Estamos de acuerdo si tú lo estás, Daikon. Sin obligación. Familia elegida, como todo en esta casa.",
     "art": "yuna"
    },
    {
     "speaker": "Daikon",
     "text": "Entonces acepto. Y me lo ganaré. Los nombres importantes se ganan, Saito. Recuérdalo.",
     "art": "daikon-purificado"
    }
   ]
  },
  {
   "title": "Escena 2 — Flashback marcado: Piccolo y Gohan",
   "flashback": true,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Esa tarde, Kai cuenta otro relato marcado de otro universo, porque Daikon ha preguntado, sin preguntar, cómo se entrena a un niño sin romperlo. OTRO UNIVERSO. Un páramo, un niño híbrido con miedo y un namekiano alto de capa blanca que finge no tener corazón.",
     "arts": [
      "kaito",
      "daikon-purificado"
     ]
    },
    {
     "speaker": "Piccolo",
     "text": "Deja de llorar, Gohan. El enemigo no esperará a que crezcas.",
     "note": "en el flashback, seco",
     "art": "piccolo"
    },
    {
     "speaker": "Gohan niño",
     "text": "Señor Piccolo, tengo hambre. Y miedo. Y echo de menos a mi madre.",
     "note": "en el flashback"
    },
    {
     "speaker": "Piccolo",
     "text": "El miedo no se va porque lo nombres. Se atraviesa. Come lo que encuentres, duerme donde puedas y mañana entrenamos.",
     "art": "piccolo"
    },
    {
     "speaker": "Gohan niño",
     "text": "¿Por qué me ayuda, si dice que soy débil?"
    },
    {
     "speaker": "Piccolo",
     "text": "Porque tienes un poder que ni tú entiendes. Y porque… alguien tiene que enseñarte a no desperdiciarlo. No me hagas repetirlo.",
     "note": "tras una pausa",
     "art": "piccolo"
    },
    {
     "speaker": "Gohan niño",
     "text": "Gracias, señor Piccolo."
    },
    {
     "speaker": "Piccolo",
     "text": "No me des las gracias. Sobrevive. Eso basta.",
     "art": "piccolo"
    }
   ]
  },
  {
   "title": "Escena 2 — Flashback marcado: Piccolo y Gohan",
   "flashback": false,
   "lines": [
    {
     "speaker": "Daikon",
     "text": "Piccolo fingía dureza para proteger. Yo fui duro de verdad y otros me usaron como arma. No quiero repetir ninguna de las dos cosas.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Kai",
     "text": "Entonces sé abuelo a tu manera. Firme sin crueldad. Presente sin exigir.",
     "art": "kaito"
    },
    {
     "speaker": "{hero}",
     "text": "Y si fallas, pides perdón. Saito lo entiende mejor de lo que crees.",
     "art": "hero-base"
    },
    {
     "speaker": "Daikon",
     "text": "Pedir perdón a un niño de cuatro años. Los saiyans de mi época se reirían.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "{conyuge}",
     "text": "Los saiyans de tu época están muertos, Daikon. Tú estás aquí, pasando el pan. Elige estar aquí.",
     "art": "yuna"
    }
   ]
  },
  {
   "title": "Escena 3 — La prueba del abuelo",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Daikon propone una prueba amistosa para {hero}, no para Saito: aguantar su presión contenida protegiendo un círculo de tiza donde Saito deja su muñeco favorito. Kai arbitra. {conyuge} mira con los brazos cruzados. Aka graba para el archivo familiar.",
     "arts": [
      "daikon-purificado",
      "hero-base",
      "nino-saito",
      "kaito"
     ]
    },
    {
     "speaker": "Daikon",
     "text": "No quiero verte ganar, {hero}. Quiero verte cuidar sin perder la calma. Si sales del círculo, pierdes. Si me golpeas con rabia, pierdes. Si proteges y respiras, aprendes.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "{hero}",
     "text": "Vale, Daikon.",
     "art": "hero-base"
    },
    {
     "speaker": "Daikon",
     "text": "Y no me llames abuelo a mí: ese nombre me lo ha dado Saito por elección, no es un título de sangre sobre ti. En combate me desconcentra.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Saito",
     "text": "¡Abuelo, a por {padre} sin hacer daño!",
     "art": "nino-saito"
    },
    {
     "speaker": "Daikon",
     "text": "Escuchado, general Saito.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Narración",
     "text": "Daikon presiona con golpes medidos, nivel de jefe amistoso contenido. {hero} bloquea, curva el ki como le enseñaron Escaro y Nailo y no sale del círculo. Al final, Daikon baja la mano y asiente, orgulloso y sorprendido de estarlo.",
     "arts": [
      "daikon-purificado",
      "hero-base",
      "escaro",
      "nailo"
     ]
    },
    {
     "speaker": "Daikon",
     "text": "Bien. Has aprendido lo que yo tardé siglos: la fuerza que protege no necesita gritar.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "{hero}",
     "text": "Tengo buenos maestros. Y un hijo que me mira.",
     "art": "hero-base"
    },
    {
     "speaker": "Saito",
     "text": "¡{padre} ha cuidado al muñeco! ¡Y abuelo no ha roto nada!",
     "art": "nino-saito"
    }
   ]
  },
  {
   "title": "Escena 4 — Una sombra con nombre de hermano",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "De noche, Nailo medita en el templo de Escaro. En la superficie del agua de un cuenco, por un instante, ve un rostro namekiano parecido al suyo, más duro, con una sonrisa que no es sonrisa. La imagen se rompe. Escaro, en la puerta, no pregunta. Solo dice un nombre.",
     "arts": [
      "nailo",
      "escaro"
     ]
    },
    {
     "speaker": "Escaro",
     "text": "Naraka.",
     "art": "escaro"
    },
    {
     "speaker": "Nailo",
     "text": "Me está mirando desde el otro lado de una puerta.",
     "art": "nailo"
    },
    {
     "speaker": "Escaro",
     "text": "Entonces Zakuro ya tiene la puerta entreabierta. Y Naraka quiere que sepas que viene.",
     "art": "escaro"
    },
    {
     "speaker": "Nailo",
     "text": "Que venga. Aquí hay una familia que se eligió. No pienso dejar que la rompa.",
     "art": "nailo"
    }
   ]
  }
 ],
 "79": [
  {
   "title": "Escena 1 — Flashback marcado: Pan y Giru",
   "flashback": true,
   "lines": [
    {
     "speaker": "Narración",
     "text": "OTRO UNIVERSO, ÉPOCA GT. Una nave pequeña, una niña saiyan con pañuelo y carácter, un robotito redondo que repite su nombre y un Goku niño que come como si el universo fuera una despensa. Kai lo cuenta porque Saito ha preguntado si los saiyans pequeños pueden viajar lejos.",
     "arts": [
      "goku",
      "kaito",
      "nino-saito"
     ]
    },
    {
     "speaker": "Pan",
     "text": "¡Abuelo, no te comas las raciones de emergencia! ¡Son para cuando no haya comida!",
     "note": "en el flashback, decidida",
     "art": "pan"
    },
    {
     "speaker": "Goku niño GT",
     "text": "Pero Pan, si me las como ahora, ya no serán emergencia. Es lógica.",
     "note": "en el flashback, con la boca llena"
    },
    {
     "speaker": "Giru",
     "text": "¡Giru, Giru! ¡Detectada lógica dudosa! ¡Giru guarda una ración para Pan!",
     "note": "en el flashback, alegre"
    },
    {
     "speaker": "Pan",
     "text": "Gracias, Giru. Tú sí que eres familia. El abuelo es un agujero con patas.",
     "art": "pan"
    },
    {
     "speaker": "Goku niño GT",
     "text": "Pan, cuando seas mayor entenderás que comer también es entrenar."
    },
    {
     "speaker": "Pan",
     "text": "Cuando sea mayor, esconderé la comida mejor. Y seguiré viajando. Los saiyans no nos quedamos quietos si hay alguien a quien ayudar.",
     "art": "pan"
    },
    {
     "speaker": "Giru",
     "text": "¡Giru, Giru! ¡Familia saiyan detectada! ¡Discuten, comen y se cuidan! ¡Giru se queda!"
    }
   ]
  },
  {
   "title": "Escena 1 — Flashback marcado: Pan y Giru",
   "flashback": false,
   "lines": [
    {
     "speaker": "Saito",
     "text": "¿Yo también viajaré lejos, {padre}?",
     "art": "nino-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Cuando crezcas y si quieres. Y volverás a casa, como Pan.",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "Y comerás verduras en la nave. Como una familia saiyan civilizada.",
     "art": "yuna"
    }
   ]
  },
  {
   "title": "Escena 2 — Cellion en el patio",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "La risa se corta cuando el aire del patio se queda quieto. Cellion desciende sin hacer ruido, perfecto y extraño, con la cola recogida y las manos visibles. No viene en postura de ataque. Eso, en Cellion, es casi educación. {conyuge}, sin esperar a oírle, mete a Saito dentro de casa con Kai y cierra la puerta: primero el niño fuera de alcance, luego la conversación. Aun así, Saito se asoma a la ventana entreabierta, porque tiene 4 años y curiosidad.",
     "arts": [
      "cellion",
      "yuna",
      "nino-saito",
      "kaito"
     ]
    },
    {
     "speaker": "Cellion",
     "text": "Buenas tardes. No vengo a matar a nadie. Hoy.",
     "art": "cellion"
    },
    {
     "speaker": "Aka",
     "text": "Qué tranquilizador. ¿Quieres que te aplauda?",
     "art": "aka"
    },
    {
     "speaker": "Cellion",
     "text": "Quiero mirar al niño. He oído que el híbrido de {hero} y {conyuge} tiene un ki que no se parece a ningún patrón que yo haya copiado.",
     "art": "cellion"
    },
    {
     "speaker": "{hero}",
     "text": "Desde ahí. Y habla claro. ¿Qué buscas, Cellion?",
     "note": "poniéndose entre Cellion y la casa, sin transformarse",
     "art": "hero-base"
    },
    {
     "speaker": "Cellion",
     "text": "Busco saber si soy alguien o solo la copia de todos. Morgana me hizo para analizar y replicar sin fallos. Elegí no matar y quedé libre, pero libre no es lo mismo que ser. Tu hijo, {hero}, es sangre mezclada y, sin embargo, parece entero. Quiero entenderlo.",
     "art": "cellion"
    },
    {
     "speaker": "{conyuge}",
     "text": "Saito no es un experimento para tu crisis de identidad. Tiene 4 años. No se le mira como se mira una muestra.",
     "note": "saliendo y cerrando la puerta tras de sí",
     "art": "yuna"
    },
    {
     "speaker": "Cellion",
     "text": "Lo sé. Por eso pido permiso a mi manera. Una prueba breve. Sin tocarlo. Solo presión de ki, para ver si responde como arma o como niño.",
     "art": "cellion"
    },
    {
     "speaker": "{conyuge}",
     "text": "No.",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "No. Ni breve ni medida. No se somete a un niño a presión de ki para responder preguntas de adultos.",
     "art": "hero-base"
    },
    {
     "speaker": "Daikon",
     "text": "Y si lo intentas sin permiso, te paro yo y te vas de este patio para siempre.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Cellion",
     "text": "Abuelo Daikon. Qué nombre tan nuevo para una leyenda tan vieja.",
     "art": "cellion"
    },
    {
     "speaker": "Daikon",
     "text": "Nuevo, elegido por Saito y sin sangre de por medio. No lo manches usándolo para negociar con un niño.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Saito",
     "text": "¿Eres malo?",
     "note": "desde la ventana, con Kai agarrándolo suave del hombro",
     "art": "nino-saito"
    },
    {
     "speaker": "Cellion",
     "text": "Fui hecho para serlo. Estoy decidiendo.",
     "note": "tras una pausa larga",
     "art": "cellion"
    },
    {
     "speaker": "Saito",
     "text": "Pues decide bien. Mamá dice que decidir bien es entrenar por dentro.",
     "art": "nino-saito"
    }
   ]
  },
  {
   "title": "Escena 3 — Los adultos paran la prueba",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Cellion decide mal. Sin avisar, deja caer un instante de presión de ki hacia la ventana, fina como una aguja, buscando la respuesta del niño. No llega a ser una «prueba»: {conyuge} se mueve antes de que Saito entienda qué pasa, Kai lo aparta de la ventana y lo abraza dentro, {hero} corta la presión con su propio aura en manto y Daikon golpea el suelo entre Cellion y la casa, levantando una cortina de tierra y ki antiguo. Aka le pone a Cellion una hoja de ki al cuello. Una sombra de Darko, pegada a Cellion, se deshace contra la cortina de Daikon. Todo dura dos segundos. Para Saito, de 4 años, es una eternidad: se le tapan los oídos, le sangra un poco la nariz, vomita del susto en la camisa de Kai y llora agarrado a su muñeco.",
     "arts": [
      "cellion",
      "yuna",
      "nino-saito",
      "kaito"
     ]
    },
    {
     "speaker": "{conyuge}",
     "text": "¡Dentro, Kai! ¡Que no lo oiga ni lo vea!",
     "art": "yuna"
    },
    {
     "speaker": "Kai",
     "text": "Ya está conmigo. Respira conmigo, Saito. Ya pasó. Nadie te va a probar nada.",
     "note": "desde dentro, calmado y firme",
     "art": "kaito"
    },
    {
     "speaker": "{hero}",
     "text": "Te han dicho que no, Cellion. Dos veces.",
     "art": "hero-base"
    },
    {
     "speaker": "Cellion",
     "text": "Ha respondido. No ataca. No huye. Se queda junto a quien lo cuida. Eso no lo copié de ningún saiyan.",
     "art": "cellion"
    },
    {
     "speaker": "Daikon",
     "text": "No ha «respondido»: ha tenido miedo, que es lo que hace un niño de 4 años cuando un antagonista lo presiona. No conviertas su susto en tu dato.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Cellion",
     "text": "Y sin embargo, dato es. Su patrón de ki, su manera de ordenarse junto a su familia… me lo llevo. Es el precio de haberme dejado hablar en vuestro patio.",
     "art": "cellion"
    },
    {
     "speaker": "Aka",
     "text": "¿Precio? Te vas ahora o te corto la cola y te la llevas de recuerdo.",
     "art": "aka"
    },
    {
     "speaker": "{conyuge}",
     "text": "Se va. Y escúchame bien, Cellion: no vuelves a acercarte a Saito. Ni a mirarlo, ni a medirlo, ni a «entenderlo». Si quieres saber quién eres, hazlo lejos de mi hijo.",
     "art": "yuna"
    },
    {
     "speaker": "Cellion",
     "text": "¿Sabéis algo de las grietas? Yo sí. Zakuro colecciona puertas y Naraka empuja desde el otro lado. He oído dos nombres más al otro lado: Vorgath, que prepara soldados, y Sylthara, a quien atribuyen la pluma que apareció en vuestro tejado. No soy vuestro aliado. Pero tampoco soy suyo. Os doy eso porque hoy me habéis parado como se para a alguien que importa, no como a una herramienta.",
     "art": "cellion"
    },
    {
     "speaker": "Daikon",
     "text": "Entonces eres un peligro con dudas. Mejor que un peligro sin dudas, y aun así, fuera.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Cellion",
     "text": "Cuidad al niño. Si el Reino Demoníaco lo mira como arma, querrá usarlo. Yo sé lo que es eso. Y ahora sé también cómo suena su ki cuando tiene miedo. Eso, héroes, ya no podéis deshacerlo.",
     "art": "cellion"
    },
    {
     "speaker": "Narración",
     "text": "Cellion se retira con la lectura parcial en la memoria y una marca de ki de Daikon en el antebrazo, para que cualquier guardián lo reconozca si vuelve a acercarse. Dentro, Escaro —recién llegado tras sentir el golpe de ki y avisado por Kai— revisa a Saito: nariz, oídos y pulso bien, susto grande. Esa noche Saito duerme con {conyuge} y con {hero}, se despierta dos veces y pregunta si el señor de la cola volverá. La familia asume su parte: no debieron dejar ni una ventana entreabierta. Desde ese día, ningún antagonista habla en el patio con Saito en casa; primero se traslada al niño con Kai y luego, si acaso, se escucha. Nadie felicita a Saito por «aguantar» nada: le dicen que hizo bien en llorar, en pedir ayuda y en decir que no le gustó.",
     "arts": [
      "cellion",
      "daikon-purificado",
      "escaro",
      "nino-saito"
     ]
    },
    {
     "speaker": "Saito",
     "text": "No me ha gustado. No quiero pruebas.",
     "note": "ya en la cama, con la manta remendada",
     "art": "nino-saito"
    },
    {
     "speaker": "{conyuge}",
     "text": "No habrá pruebas, Saito. Tu «no» basta.",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "Y si alguien no lo escucha, nos escucha a nosotros. Para eso estamos.",
     "art": "hero-base"
    }
   ]
  }
 ],
 "80": [
  {
   "title": "Escena 1 — Dos saiyans en la puerta",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Zuke y Korn llegan al atardecer, sin nave y sin ejército, con las colas saiyanas visibles como en todas sus fases, herencia de los compañeros de Hatchi. Zuke sonríe como Goku en una foto y habla como quien quiere que lo miren. Korn, serio y honorable, se queda un paso atrás.",
     "arts": [
      "zuke",
      "korn",
      "goku"
     ]
    },
    {
     "speaker": "Zuke",
     "text": "¡Eh, {hero}! He oído que ahora eres {padre} de familia y vives en paz. ¿Te queda algo de saiyan o ya solo haces de {padre} a tiempo completo?",
     "art": "zuke"
    },
    {
     "speaker": "{hero}",
     "text": "Me queda bastante. ¿Vienes a pelear o a pedir trabajo, Zuke?",
     "art": "hero-base"
    },
    {
     "speaker": "Zuke",
     "text": "Vengo a demostrar que no soy una copia de Goku con otro nombre. Todo el mundo me mira y ve a otro. Pues hoy me miran a mí.",
     "art": "zuke"
    },
    {
     "speaker": "Korn",
     "text": "Zuke. No hemos venido a esto.",
     "art": "korn"
    },
    {
     "speaker": "Zuke",
     "text": "Tú has venido a pagar deudas invisibles, Korn. Yo he venido a existir.",
     "art": "zuke"
    },
    {
     "speaker": "Aka",
     "text": "Existir en mi puerta a la hora de cenar es mala educación en cualquier universo.",
     "art": "aka"
    },
    {
     "speaker": "Korn",
     "text": "Aka. Daikon. No buscamos al niño. Lo juro por mi honor.",
     "art": "korn"
    },
    {
     "speaker": "Daikon",
     "text": "Tu honor, Korn, es lo único que te queda de Hatchi. Cuídalo mejor que a tu orgullo.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Saito",
     "text": "¡Tienen cola! ¡{padre}, tienen cola de verdad!",
     "note": "desde dentro, con {conyuge}, sin acercarse a la ventana",
     "art": "nino-saito"
    },
    {
     "speaker": "{conyuge}",
     "text": "Saito, conmigo y lejos de la puerta, como quedamos desde lo de Cellion. Y no señales, que es de mala educación.",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "Pero yo no tengo cola. ¿Soy menos saiyan?",
     "art": "nino-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Eres Saito. Eso basta. La cola no hace a nadie familia.",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "Yo me quedo con Saito y cierro la casa. Si peleáis, lejos, y si alguien se acerca a esta puerta, lo paro con lo que tengo y llamo a Kai. Esa es mi parte y la elijo yo.",
     "note": "desde la puerta, sin salir al campo",
     "art": "yuna"
    },
    {
     "speaker": "Zuke",
     "text": "Escucha a {art} modelo de familia. Antes peleabas {solo} y ahora das lecciones.",
     "art": "zuke"
    },
    {
     "speaker": "{hero}",
     "text": "Antes estaba {solo}. Ahora sé lo que protejo. Si quieres pelear, peleamos lejos de la casa. Si quieres hablar, hablamos. Elige, Zuke, pero elige tú, no tu miedo a ser nadie.",
     "art": "hero-base"
    }
   ]
  },
  {
   "title": "Escena 2 — Nasu llega por el otro lado",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Nasu aparece entre los árboles, también con cola, sin armadura de Morgana y con las manos abiertas. No viene como enemiga. Tampoco como aliada segura. Viene como Nasu: dudando en voz alta.",
     "arts": [
      "nasu"
     ]
    },
    {
     "speaker": "Nasu",
     "text": "No peleéis por orgullo delante de un niño. Ya hicimos bastante de eso para Morgana.",
     "art": "nasu"
    },
    {
     "speaker": "Zuke",
     "text": "Nasu. La que se fue con los héroes y volvió sin bando.",
     "art": "zuke"
    },
    {
     "speaker": "Nasu",
     "text": "No me fui con nadie. Me negué a ser un arma. Quiero saiyans libres, Zuke. Libres de Hatchi, de Morgana y de compararnos con fantasmas.",
     "art": "nasu"
    },
    {
     "speaker": "Korn",
     "text": "Hatchi nos dio un propósito cuando no teníamos mundo.",
     "art": "korn"
    },
    {
     "speaker": "Nasu",
     "text": "Hatchi nos dio odio con uniforme. Él odia a los saiyans, Korn. A nosotros también. Nos usaba porque le convenía.",
     "art": "nasu"
    },
    {
     "speaker": "Korn",
     "text": "Lo sé. Y aun así, le debo la vida.",
     "note": "en voz baja",
     "art": "korn"
    },
    {
     "speaker": "Daikon",
     "text": "Una deuda con quien te odia no es honor. Es una cadena con buen nombre.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Korn",
     "text": "¿Y qué hago con ella, Daikon? ¿La rompo y me quedo sin nada?",
     "art": "korn"
    },
    {
     "speaker": "Kai",
     "text": "Te quedas contigo. Es un principio. Luego buscas a quién proteger por elección, no por deuda.",
     "art": "kaito"
    },
    {
     "speaker": "Zuke",
     "text": "Muy bonito. ¿Y yo? ¿Me quedo conmigo y con mi cara de Goku?",
     "art": "zuke"
    },
    {
     "speaker": "{hero}",
     "text": "Tu cara es tuya, Zuke. Tu pelea también. Si peleas hoy, que sea porque tú quieres, no porque necesites que te miren.",
     "art": "hero-base"
    }
   ]
  },
  {
   "title": "Escena 3 — Pelea con honor y sin casa rota",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Zuke ataca igual, porque hay lecciones que solo entran peleando. La lucha se mueve al campo vacío, lejos de la casa. Zuke nivel parejo, rápido y chulesco; Korn entra para cubrirlo, honorable y pesado; Nasu se pone del lado de {hero} y Aka en este momento, sin prometer más. Nadie ataca a {conyuge} ni a Saito. Korn se detiene una vez, con el puño a un palmo de Aka, porque ella queda sin guardia por proteger el camino a la casa.",
     "arts": [
      "zuke",
      "korn",
      "nasu",
      "hero-base"
     ]
    },
    {
     "speaker": "Korn",
     "text": "No. Así no.",
     "art": "korn"
    },
    {
     "speaker": "Aka",
     "text": "¿Me perdonas la vida, Korn?",
     "art": "aka"
    },
    {
     "speaker": "Korn",
     "text": "Te respeto la guardia. Es distinto.",
     "art": "korn"
    },
    {
     "speaker": "Zuke",
     "text": "¡Korn, estamos perdiendo!",
     "art": "zuke"
    },
    {
     "speaker": "Korn",
     "text": "Estamos aprendiendo. Es más lento.",
     "art": "korn"
    },
    {
     "speaker": "Nasu",
     "text": "Zuke, baja la guardia del orgullo y sube la de verdad. Peleas mejor cuando no actúas.",
     "art": "nasu"
    },
    {
     "speaker": "Zuke",
     "text": "Vale. Sin actuar. A ver qué sale.",
     "note": "respira y pelea limpio por primera vez",
     "art": "zuke"
    },
    {
     "speaker": "Narración",
     "text": "Sale un empate honroso y caro. En el último intercambio Zuke, ya peleando limpio, lee la guardia de {hero} y le marca el costado; Korn cubre su retirada y su onda contenida rompe el depósito de agua de la escuela e inunda el campo. Aka bloquea la última acometida con el hombro y se lo lesiona: semanas de cabestrillo y de no entrenar. Zuke cae sentado, riendo sin ganas, pero se va sabiendo cómo se mueve {hero} cuando protege una casa. Korn ayuda a Aka a levantarse, avergonzado del destrozo. Nasu mira la casa iluminada y se aparta antes de que nadie le ofrezca quedarse: ayudó en este momento, no se suma a la familia ni al equipo.",
     "arts": [
      "zuke",
      "hero-base",
      "korn",
      "aka"
     ]
    },
    {
     "speaker": "Nasu",
     "text": "Hoy he ayudado. No prometo mañana. Si el Reino Demoníaco viene, quizá vuelva. O quizá no. Necesito ser libre incluso para elegir bien.",
     "art": "nasu"
    },
    {
     "speaker": "{hero}",
     "text": "Gracias por hoy, Nasu.",
     "art": "hero-base"
    },
    {
     "speaker": "Zuke",
     "text": "Yo no doy las gracias. Pero… no ha estado mal pelear sin que me comparen.",
     "art": "zuke"
    },
    {
     "speaker": "Korn",
     "text": "Me voy con una deuda menos clara y una pregunta más. Y con vuestro depósito roto a mi cuenta: lo siento, y aun así me voy con Zuke. Es progreso, supongo, pero no es reparación.",
     "art": "korn"
    }
   ]
  }
 ],
 "81": [
  {
   "title": "Escena 1 — La grieta que no se cierra",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Luno llama de madrugada, sin bromas. Sobre el océano, una grieta lleva abierta once minutos. Sus antenas captan un abajo con puertas y, esta vez, pasos.",
     "arts": [
      "general-luno"
     ]
    },
    {
     "speaker": "Luno",
     "text": "Héroes, se acabó el modo paz con ojos abiertos. Grieta estable, sombras cruzando. No son soldados completos: son avanzadilla, como dedos probando una cerradura.",
     "art": "general-luno"
    },
    {
     "speaker": "Aka",
     "text": "¿Dónde?",
     "art": "aka"
    },
    {
     "speaker": "Luno",
     "text": "Costa norte. Nailo y Escaro ya van. {hero}, Daikon, Aka, os necesito allí. {conyuge}, Saito —5 años recién cumplidos— queda contigo y con Kai, lejos de la costa.",
     "art": "general-luno"
    },
    {
     "speaker": "{conyuge}",
     "text": "Entendido. {hero}, vuelve a casa.",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "Vuelvo. Con los ojos abiertos.",
     "art": "hero-base"
    },
    {
     "speaker": "Saito",
     "text": "¿{padre} va a cuidar?",
     "note": "medio dormido",
     "art": "nino-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Voy a cuidar. Tú duerme y cuida a mamá.",
     "art": "hero-base"
    },
    {
     "speaker": "Saito",
     "text": "Vale. Yo cuido. Soy fuerte con pecas.",
     "art": "nino-saito"
    },
    {
     "speaker": "Narración",
     "text": "En la costa, las sombras tienen forma casi humana y ojos sin luz. Nailo pelea con técnica namekiana, Escaro levanta un manto guardián sobre el pueblo pesquero y Daikon contiene la grieta con ki antiguo. Entonces el mar se congela en una franja perfecta y una voz fría y administrativa baja del cielo.",
     "arts": [
      "nailo",
      "escaro",
      "daikon-purificado"
     ]
    }
   ]
  },
  {
   "title": "Escena 2 — Glacier, aliado repentino",
   "flashback": false,
   "lines": [
    {
     "speaker": "Glacier",
     "text": "Qué desorden. Sombras demoníacas usando rutas de mi antigua flota como si fueran un pasillo público. Inaceptable.",
     "art": "glacier"
    },
    {
     "speaker": "Aka",
     "text": "Glacier. El exterminador viene a quejarse del tráfico.",
     "art": "aka"
    },
    {
     "speaker": "Glacier",
     "text": "Aka. Sigues viva y rencorosa. Es casi reconfortante.",
     "art": "glacier"
    },
    {
     "speaker": "{hero}",
     "text": "¿Vienes a pelear contra nosotros o contra ellos?",
     "art": "hero-base"
    },
    {
     "speaker": "Glacier",
     "text": "Contra ellos, por circunstancia. El Reino Demoníaco quiere mis rutas, mis mapas y mi silencio. No vendo silencio a demonios. Y si caéis vosotros, luego vendrán a por lo mío con más calma. Prefiero pelear ahora, a mi manera.",
     "art": "glacier"
    },
    {
     "speaker": "Daikon",
     "text": "Nadie te ha perdonado, Glacier.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Glacier",
     "text": "No pido perdón. Pido que no me estorbéis mientras congelo a estas sombras. La confianza es un lujo que no necesitamos para no morir hoy.",
     "art": "glacier"
    },
    {
     "speaker": "Aka",
     "text": "Si apuntas a uno de los nuestros, te mato aunque caiga el cielo.",
     "art": "aka"
    },
    {
     "speaker": "Glacier",
     "text": "Anotado. Tu puntería emocional sigue siendo excelente.",
     "art": "glacier"
    },
    {
     "speaker": "Narración",
     "text": "Glacier pelea en su flanco por circunstancia, no como aliado de la casa: hielo preciso, órdenes cortas, cero heroísmo y cero cercanía. {hero} pelea a su lado sin darle la espalda ni un segundo. Luno marca desde órbita el punto débil de la grieta, un nudo de sombra donde Umbrak, encapuchado y sin capa, sostiene la puerta desde el otro lado.",
     "arts": [
      "glacier",
      "hero-base",
      "general-luno",
      "umbrak"
     ]
    },
    {
     "speaker": "Luno",
     "text": "¡El nudo, a la izquierda de la grieta! ¡Si lo rompéis, la puerta se cierra!",
     "art": "general-luno"
    },
    {
     "speaker": "Nailo",
     "text": "¡Escaro, manto sobre el pueblo! ¡{hero}, conmigo!",
     "art": "nailo"
    },
    {
     "speaker": "Glacier",
     "text": "Yo congelo al capitán sombra. Vosotros haced vuestra parte sentimental de proteger gente.",
     "art": "glacier"
    },
    {
     "speaker": "Aka",
     "text": "Nuestra parte sentimental te está salvando el territorio, Glacier.",
     "art": "aka"
    },
    {
     "speaker": "Glacier",
     "text": "Precisamente por eso la tolero.",
     "art": "glacier"
    },
    {
     "speaker": "Narración",
     "text": "El capitán sombra cae congelado y se rompe en humo azul. {hero} y Nailo rompen el nudo. La grieta se cierra con un sonido de puerta lejana. Al otro lado, por un instante, se ve a Umbrak bajar la cabeza encapuchada y a una figura Glind, Zakuro, sonreír como quien ha aprendido el camino.",
     "arts": [
      "hero-base",
      "nailo",
      "umbrak",
      "zakuro"
     ]
    }
   ]
  },
  {
   "title": "Escena 3 — Aviso sin confianza",
   "flashback": false,
   "lines": [
    {
     "speaker": "Glacier",
     "text": "Zakuro no quería cruzar hoy. Quería medir vuestra respuesta y la mía. Umbrak sostiene puertas. Naraka empuja. Vorgath prepara soldados. Sylthara observa desde el aire. Brukk, Pyraxis y los demás esperan su turno. El Reino Demoníaco prepara una invasión, no una visita.",
     "art": "glacier"
    },
    {
     "speaker": "{hero}",
     "text": "¿Por qué nos avisas?",
     "art": "hero-base"
    },
    {
     "speaker": "Glacier",
     "text": "Porque si ellos ganan, yo pierdo. Porque mi padre Freezer temía a los saiyans y yo los exterminé por orgullo, y aun así hoy prefiero a {hero} con vida y odiándome que a un demonio usándome. No es bondad. Es cálculo. Y el cálculo se cobra: Luno, tus datos de rutas de esta noche son míos. Quiero saber qué caminos me están robando.",
     "art": "glacier"
    },
    {
     "speaker": "Aka",
     "text": "¿Datos a cambio de no dejarnos morir? Ahí está el Glacier de siempre.",
     "art": "aka"
    },
    {
     "speaker": "Glacier",
     "text": "Exactamente. Y mi hielo ha cerrado vuestro puerto: barcos atrapados, redes rotas, una lonja inundada al deshelar. No pienso repararlo. Si queréis mi flanco otra vez, ese es el tipo de precio que se paga.",
     "art": "glacier"
    },
    {
     "speaker": "{hero}",
     "text": "Luno, dale solo las rutas de esta noche. Ni una más. Y que conste que no te debemos confianza, Glacier: te debemos una factura que ya has cobrado.",
     "art": "hero-base"
    },
    {
     "speaker": "Glacier",
     "text": "La honestidad es eficiente. Cuidad al niño híbrido. Zakuro colecciona puertas y los niños con sangre mezclada, según los relatos antiguos, a veces son llaves sin saberlo.",
     "art": "glacier"
    },
    {
     "speaker": "Daikon",
     "text": "Saito no es una llave.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Glacier",
     "text": "Para vosotros es un niño. Para Zakuro puede ser una herramienta. Esa diferencia es vuestro problema y, por circunstancia, también el mío. Si vuelvo a ayudar, será porque me conviene y cobraré otra vez. No me esperéis con flores, ni con cena, ni con una silla en vuestra casa: no soy doméstico ni pienso serlo.",
     "art": "glacier"
    },
    {
     "speaker": "{hero}",
     "text": "No te esperaremos. Pero si peleas contra ellos, no te dispararemos por la espalda.",
     "art": "hero-base"
    },
    {
     "speaker": "Glacier",
     "text": "Trato aceptable. Tregua tensa, como siempre.",
     "art": "glacier"
    },
    {
     "speaker": "Narración",
     "text": "Glacier se va sobre el mar helado que se derrite tras él, con los datos de Luno y sin mirar atrás. Aka mira la costa a salvo, el puerto bloqueado y los barcos atrapados, y aprieta los puños: la costa está viva y, aun así, Glacier ha cobrado.",
     "arts": [
      "glacier",
      "general-luno",
      "aka"
     ]
    }
   ]
  }
 ],
 "82": [
  {
   "title": "Escena 1 — Reglas de Yuna",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "En el templo de Escaro, la puerta de la Sala del Espacio-Tiempo espera cerrada. Dentro, un año. Fuera, un día. Saito tiene 5 años, una mochila pequeña —los bocadillos de verdad ya están contados dentro— y la seriedad de quien va de excursión a otro planeta.",
     "arts": [
      "escaro",
      "nino-saito"
     ]
    },
    {
     "speaker": "{conyuge}",
     "text": "Reglas. Una: Saito duerme, come y estudia dentro, no solo pelea. Dos: si llora de verdad o quiere salir, salís, aunque se pierda el año. Tres: nada de forzar transformaciones por orgullo y nada de Super Saiyan fuera de la Sala cuando volváis: dentro, si llega, se aprende; fuera, no se usa. Cuatro: {hero}, tú también duermes.",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "Yo duermo.",
     "art": "hero-base"
    },
    {
     "speaker": "Aka",
     "text": "Mentira detectada por la tía. Duerme, {hero}, o entro yo a vigilaros.",
     "art": "aka"
    },
    {
     "speaker": "Kai",
     "text": "Yo preparé el plan de estudios. Lectura, cuentas, respiración y técnica básica. Un maestro no solo enseña a pegar.",
     "art": "kaito"
    },
    {
     "speaker": "Saito",
     "text": "¿Y dibujos?",
     "art": "nino-saito"
    },
    {
     "speaker": "Kai",
     "text": "Dibujos incluidos. Un guerrero que no dibuja se vuelve aburrido y peligroso.",
     "art": "kaito"
    },
    {
     "speaker": "Daikon",
     "text": "Yo guardaré la puerta con Escaro y Nailo. Si Zakuro intenta mirar por una grieta, me encontrará mirando de vuelta.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Escaro",
     "text": "La Sala no es un atajo para robar infancia. Es un año prestado y hay que devolverlo en forma de cuidado. Escuchad sus condiciones, porque no negocia: junto a la entrada hay camas, baño y un almacén finito de comida y agua para dos personas durante un año; si coméis de más —y un saiyan adulto y un niño híbrido comen mucho— el año se acorta y tendréis que salir antes. Al alejarse de la entrada la gravedad crece hasta diez veces la de la Tierra, el aire se afina y la temperatura castiga. Saito no cruzará la marca segura hasta adaptarse poco a poco y siempre con {hero} al lado.",
     "art": "escaro"
    },
    {
     "speaker": "Kai",
     "text": "Y el límite: cada persona puede pasar como máximo dos años dentro en toda su vida. Si se supera, la puerta desaparece para siempre. Saito consume un año de los dos; tú también, {hero}. No es un recurso para repetir por capricho ni para huir de cada guerra.",
     "art": "kaito"
    },
    {
     "speaker": "Nailo",
     "text": "Saito, entras con 5 años y dentro cumplirás 6. Fuera, tu madre te esperará un día. Cuando salgas, abrázala primero y presume después.",
     "art": "nailo"
    },
    {
     "speaker": "Saito",
     "text": "Vale. Primero abrazo, luego presumo. Como los campeones con verduras.",
     "art": "nino-saito"
    }
   ]
  },
  {
   "title": "Escena 2 — El intento que falla",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Antes de entrar, Daikon pide a {hero} una última prueba en el patio del templo: mostrar su techo real sin mentirse. {hero} se transforma en Super Saiyan 4, con cola y pelaje, sin ki divino, solo sangre saiyan antigua y control ganado a pulso. Luego intenta empujar más allá, buscando ese Limit Breaker del que hablan los ecos de otros universos.",
     "arts": [
      "daikon-purificado",
      "hero-base"
     ]
    },
    {
     "speaker": "Daikon",
     "text": "Ahí está tu techo hoy. Super Saiyan 4. Fuerte, tuyo, sin dioses prestados.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "{hero}",
     "text": "Puedo más. Si Zakuro viene a por Saito, necesito más.",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "{hero}. No por miedo.",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "Solo un intento. Controlado.",
     "art": "hero-base"
    },
    {
     "speaker": "Narración",
     "text": "El aura del Super Saiyan 4 se aprieta, una chispa distinta parpadea en el borde, como una puerta que se insinúa y se cierra. El cuerpo de {hero} protesta, la respiración se rompe y cae de rodillas, de vuelta en base, {cansado} y {furioso} consigo mismo. El Limit Breaker no llega. Solo deja claro que forzarlo ahora sería romperse.",
     "arts": [
      "hero-base"
     ]
    },
    {
     "speaker": "Kai",
     "text": "Eso ha sido un fallo, no una transformación. Apúntalo bien: insinuado y fallido.",
     "art": "kaito"
    },
    {
     "speaker": "Daikon",
     "text": "Bien. Ahora sabes dónde no estás. Un guerrero que conoce su techo no se estrella contra él delante de su hijo.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "{hero}",
     "text": "Quería ser más para protegerlo.",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "Eres su {padre}. Eso ya es más que una forma nueva. Dentro de la Sala, enséñale a ser él. Lo demás llegará cuando toque, si toca.",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "Toma, {padre}. Cuando me caigo, mamá me da agua.",
     "note": "acercándose con un vaso de agua",
     "art": "nino-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Gracias, campeón.",
     "note": "bebe y sonríe, todavía de rodillas",
     "art": "hero-base"
    }
   ]
  },
  {
   "title": "Escena 3 — Entrar de la mano",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Escaro abre la puerta. Dentro se ve una blancura infinita y un suelo que no termina. Saito se agarra a la mano de {hero} y aprieta su mochila con la otra.",
     "arts": [
      "escaro",
      "nino-saito",
      "hero-base"
     ]
    },
    {
     "speaker": "Saito",
     "text": "¿Dentro hay monstruos?",
     "art": "nino-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Dentro hay tiempo, gravedad que aprieta al alejarnos, comida contada para un año y entrenamiento a tu ritmo. Si algo da miedo, lo miramos juntos y decidimos. Y si hay que salir antes, salimos.",
     "art": "hero-base"
    },
    {
     "speaker": "Saito",
     "text": "¿Y si me da miedo?",
     "art": "nino-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Me lo dices. No tienes que fingir ser mayor. Dentro crecerás, pero sigues siendo mi hijo.",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "Saito, escúchame. No entras para convertirte en un arma. Entras para aprender a cuidarte y a cuidar. Si un día no quieres pelear, también valdrás igual. ¿Entendido?",
     "note": "agachándose a su altura",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "Entendido, mamá. Primero abrazo al salir.",
     "art": "nino-saito"
    },
    {
     "speaker": "{conyuge}",
     "text": "Primero abrazo al salir.",
     "art": "yuna"
    },
    {
     "speaker": "Daikon",
     "text": "Puerta guardada. Familia en marcha. Zakuro, si miras, mira esto: un niño querido no es una llave.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Narración",
     "text": "La puerta se cierra. Fuera empieza un día larguísimo. Dentro empieza un año."
    }
   ]
  }
 ],
 "83": [
  {
   "title": "Escena 1 — Un año dentro",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Dentro de la Sala, el tiempo se estira como un patio infinito. Los primeros meses viven junto a la entrada, donde la gravedad aprieta menos; Saito avanza por marcas pintadas en el suelo solo cuando su cuerpo de 5 años lo tolera, y nunca hasta la zona lejana de gravedad diez veces mayor. La comida del almacén se raciona con la lista de {conyuge}: arroz, verduras secas, carne contada y agua medida, porque el hambre saiyan de los dos podría acortar el año. Saito aprende a leer en voz alta, a contar sin usar los dedos, a dibujar a su familia con cabezas enormes y a caer sin hacerse daño. {hero} aprende a enseñar sin gritar, a cocinar arroz decente y a dormir cuando el niño duerme, porque {conyuge} lo sabrá de alguna manera. A mitad del año interior, Saito cumple 6 años con una vela sobre el arroz y un dibujo para {conyuge}.",
     "arts": [
      "nino-saito",
      "yuna",
      "hero-base"
     ]
    },
    {
     "speaker": "Saito",
     "text": "{padre}, hoy he hecho las cuentas bien y he bloqueado sin cerrar los ojos.",
     "art": "nino-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Día completo, entonces.",
     "art": "hero-base"
    },
    {
     "speaker": "Saito",
     "text": "¿Puedo intentar lo del pelo dorado?",
     "art": "nino-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Puedes intentarlo sin forzarlo. Como respirar fuerte. Si no sale, no pasa nada.",
     "art": "hero-base"
    },
    {
     "speaker": "Saito",
     "text": "No sale.",
     "note": "aprieta los puños, se pone rojo y no sale nada: ni aura, ni destello, ni pelo dorado",
     "art": "nino-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Sale lo que tiene que salir hoy. A comer.",
     "art": "hero-base"
    }
   ]
  },
  {
   "title": "Escena 2 — La prueba de quedarse",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "En el último tramo del año interior, {hero} prepara la prueba final con Kai en mente: no rabia, no pérdida, solo elección. Simula una presión de ki contenida, nivel de jefe amistoso, y finge que una onda lo derriba y lo deja sin poder levantarse. Saito corre, se pone delante y abre los brazos como le enseñaron Escaro y Nailo: mano abierta, no puño.",
     "arts": [
      "hero-base",
      "kaito",
      "nino-saito",
      "escaro"
     ]
    },
    {
     "speaker": "{hero}",
     "text": "Saito… sal de la zona. Corre.",
     "note": "en el suelo, actuando y vigilando",
     "art": "hero-base"
    },
    {
     "speaker": "Saito",
     "text": "¡No! ¡No te dejo!",
     "art": "nino-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Es una orden de entrenamiento.",
     "art": "hero-base"
    },
    {
     "speaker": "Saito",
     "text": "¡Pues desobedezco! ¡Mamá dice que cuidar es quedarse! ¡Abuelo dice que los nombres se ganan! ¡Tía Aka dice que no baje la guardia! ¡Yo me quedo!",
     "art": "nino-saito"
    },
    {
     "speaker": "Narración",
     "text": "El ki de Saito se ordena primero y explota después, demasiado: la onda agrieta las baldosas junto a la entrada, le quema las suelas y lo deja temblando dentro de un aura que no sabe regular. El pelo se le levanta dorado, los ojos se le aclaran y las pecas siguen ahí, en medio del aura, como una firma. Saito Super Saiyan 1, solo dentro de la Sala, sin rabia ciega: con lágrimas, miedo, decisión y un control imperfecto que le pasa factura al instante.",
     "arts": [
      "nino-saito-ssj"
     ]
    },
    {
     "speaker": "Saito",
     "text": "¡{padre}, mírame! ¡Estoy dorado y no me caigo!",
     "art": "nino-saito-ssj"
    },
    {
     "speaker": "{hero}",
     "text": "Te miro, Saito. Respira. Dentro, fuera. No lo fuerces. Déjalo estar.",
     "note": "levantándose, ya sin fingir",
     "art": "hero-base"
    },
    {
     "speaker": "Saito",
     "text": "Dentro… fuera… ¡Me pesa todo! ¡No sé bajarlo, {padre}!",
     "art": "nino-saito-ssj"
    },
    {
     "speaker": "{hero}",
     "text": "Mírame. No lo empujes. Suelta el aire despacio y piensa en la manta, en mamá, en estar en casa. Yo te sujeto. Ser fuerte incluye saber parar, y parar también se aprende con ayuda.",
     "art": "hero-base"
    },
    {
     "speaker": "Narración",
     "text": "Tarda varios minutos en bajar el aura, con {hero} agarrándolo de los hombros y contando respiraciones. Cuando vuelve a base está cansado, hambriento y con las piernas flojas; se come doble ración —que sale del almacén finito y acorta un poco el margen del año— y duerme doce horas seguidas. En los días siguientes, siempre dentro de la Sala, practica encender y apagar con resultados irregulares: a veces tarda, a veces se pasa de fuerza y rompe una baldosa. Nadie lo llama control perfecto.",
     "arts": [
      "hero-base"
     ]
    },
    {
     "speaker": "Saito",
     "text": "Lo he parado… con ayuda. ¿Lo has visto?",
     "note": "ya en base, cansado y feliz",
     "art": "nino-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Lo he visto. Estoy {orgulloso} de ti, hijo. No por el pelo dorado. Por quedarte. Y escucha: esto solo dentro de la Sala. Fuera no lo usas hasta que seas mayor y lo controles de verdad, porque hoy casi te pasa por encima.",
     "art": "hero-base"
    },
    {
     "speaker": "Saito",
     "text": "¿Eso es ser Super Saiyan?",
     "art": "nino-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Eso es ser Saito. Lo otro es solo el pelo.",
     "art": "hero-base"
    }
   ]
  },
  {
   "title": "Escena 3 — Salir y abrazar primero",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "La puerta se abre fuera, donde solo ha pasado un día. {conyuge} espera con Aka, Kai, Daikon y Escaro. Saito sale con 6 años, un año mayor por dentro, con las pecas intactas y la mochila vacía. Recuerda la norma y corre directo a su madre, en base, sin aura dorada.",
     "arts": [
      "nino-saito",
      "yuna",
      "aka",
      "kaito",
      "daikon-purificado",
      "escaro"
     ]
    },
    {
     "speaker": "Saito",
     "text": "¡Mamá! ¡Primero abrazo!",
     "art": "nino-saito"
    },
    {
     "speaker": "{conyuge}",
     "text": "Primero abrazo. Luego me cuentas todo. ¿Has comido verduras?",
     "note": "abrazándolo fuerte",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "Sí. Y he leído. Y he dibujado. Y me he puesto dorado protegiendo a {padre}.",
     "art": "nino-saito"
    },
    {
     "speaker": "Aka",
     "text": "¿Dorado? ¿Super Saiyan con pecas?",
     "art": "aka"
    },
    {
     "speaker": "Kai",
     "text": "¿Controlado?",
     "art": "kaito"
    },
    {
     "speaker": "{hero}",
     "text": "Imperfecto. La primera vez se pasó de fuerza, no supo bajar el aura y durmió doce horas. Dentro lo practicó con ayuda y aun así rompe baldosas. Por eso fuera de la Sala no se transforma a voluntad ni fuerza «un poquito»: si un destello involuntario se le escapa protegiendo a alguien, se apaga y los adultos cubren el hueco.",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "Bien. Niño de 6 años, no arma dorada. Que lo oiga todo el mundo.",
     "art": "yuna"
    },
    {
     "speaker": "Daikon",
     "text": "Abuelo orgulloso. Lo digo sin desconcentrarme.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Escaro",
     "text": "La Sala devuelve lo que se le confía con cuidado. Bienvenido, Saito.",
     "art": "escaro"
    },
    {
     "speaker": "{hero}",
     "text": "{conyuge}, ha sido por quedarse, no por rabia.",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "Entonces lo hemos hecho bien. Los tres.",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "¿Puedo presumir ahora?",
     "art": "nino-saito"
    },
    {
     "speaker": "{conyuge}",
     "text": "Ahora sí. Un poco.",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "¡Soy Saito, dentro de la Sala me puse dorado una vez y como verduras!",
     "art": "nino-saito"
    }
   ]
  }
 ],
 "84": [
  {
   "title": "Escena 1 — Niño de 6 años, sin atajos",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "El tiempo, fuera de la Sala, vuelve a su ritmo: unas semanas, no años. Saito sigue siendo el niño de la mochila, ahora con 6 años, las pecas intactas y una guardia en base que mezcla el gimnasio de {conyuge} y la sangre saiyan de {hero}. Kai le da clase por las mañanas. Kameshi lo hace barrer el patio antes de presumir. Daikon, su abuelo de elección, lo llama por su nombre y, solo a veces, campeón. Nadie lo trata como a un luchador hecho: duerme sus horas, va a clase y tiene prohibido transformarse fuera de la Sala.",
     "arts": [
      "nino-saito",
      "yuna",
      "hero-base",
      "kaito"
     ]
    },
    {
     "speaker": "Kai",
     "text": "Examen de hoy, Saito. ¿Qué hace un guerrero antes de pelear?",
     "art": "kaito"
    },
    {
     "speaker": "Saito",
     "text": "Mira quién puede salir herido. Respira. Decide si hace falta pelear.",
     "art": "nino-saito"
    },
    {
     "speaker": "Kai",
     "text": "¿Y si hace falta?",
     "art": "kaito"
    },
    {
     "speaker": "Saito",
     "text": "Protege primero, golpea después y para cuando el otro ya no es una amenaza.",
     "art": "nino-saito"
    },
    {
     "speaker": "{conyuge}",
     "text": "Saito, la camiseta te queda bien. Las botas también.",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "Son como las tuyas, mamá. Y las mangas y el pantalón, como los de {padre}. Soy mitad y mitad, pero entero.",
     "art": "nino-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Entero. Eso es lo importante.",
     "art": "hero-base"
    },
    {
     "speaker": "Aka",
     "text": "Tía Aka confirma: entero, con pecas y hambre de saiyan, y con el hombro mío todavía en cabestrillo por Zuke y Korn. A desayunar antes de que Luno llame con otra grieta.",
     "art": "aka"
    },
    {
     "speaker": "Narración",
     "text": "Luno llama antes del desayuno, como si hubiera oído su nombre en el guion del universo.",
     "arts": [
      "general-luno"
     ]
    },
    {
     "speaker": "Luno",
     "text": "Héroes. Grieta grande sobre la ciudad. No pequeña, no de prueba. Grande, estable y con soldados. Vorgath al mando. Sylthara en el aire. Brukk y Pyraxis en tierra. Umbrak sostiene la puerta. Zakuro mira. Naraka empuja.",
     "art": "general-luno"
    },
    {
     "speaker": "Nailo",
     "text": "Mi hermano viene a empujar la puerta de mi casa.",
     "art": "nailo"
    },
    {
     "speaker": "Escaro",
     "text": "Entonces la guardamos juntos, Nailo. Templo, ciudad y familia.",
     "art": "escaro"
    },
    {
     "speaker": "Daikon",
     "text": "Saito, hoy ayudas con nosotros, no delante de nosotros, y en base. Nada de pelo dorado fuera de la Sala. ¿Entendido?",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Saito",
     "text": "Entendido, abuelo. Protejo primero y no me transformo.",
     "art": "nino-saito"
    },
    {
     "speaker": "{conyuge}",
     "text": "Y vuelves a casa. Todos volvemos a casa.",
     "art": "yuna"
    }
   ]
  },
  {
   "title": "Escena 2 — La avanzadilla",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "La grieta grande cuelga sobre la ciudad como una herida en el cielo. De ella bajan soldados demoníacos en formación. Capitán Vorgath, subordinado y orgulloso de serlo, da órdenes con voz de tambor. Sylthara, alada, deja caer plumas negras como la del tejado. Brukk, ogro delgado y fuerte, golpea el suelo y abre una calle. Pyraxis, macho espadachín flaco y ágil, cruza entre coches con dos espadas pequeñas, sin fuego y sin hechicería, solo filo y velocidad.",
     "arts": [
      "capitan-vorgath",
      "sylthara",
      "brukk",
      "pyraxis"
     ]
    },
    {
     "speaker": "Capitán Vorgath",
     "text": "¡Avanzadilla del Reino Demoníaco! ¡Tomad la plaza, marcad las rutas y no toquéis al híbrido sin orden de Zakuro!",
     "art": "capitan-vorgath"
    },
    {
     "speaker": "Sylthara",
     "text": "El niño de las pecas está abajo. Lo veo, junto a {conyuge}.",
     "art": "sylthara"
    },
    {
     "speaker": "Brukk",
     "text": "Brukk rompe suelo. Brukk hace sitio para ejército.",
     "art": "brukk"
    },
    {
     "speaker": "Pyraxis",
     "text": "Menos ruido, Brukk. Cortar bien es más rápido que romper mucho.",
     "art": "pyraxis"
    },
    {
     "speaker": "{hero}",
     "text": "Aka, con Kameshi, evacuad la plaza. Nailo y Escaro, manto sobre la gente. Daikon, conmigo al centro. {conyuge}, Saito, flanco izquierdo, proteged la salida del metro sin buscar pelea con los jefes.",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "Entendido, y lo decido yo también: yo marco la ruta de evacuación, cubro escombros con mi ki básico y Saito guía a la gente en base. Si Pyraxis viene a por nosotros, no le planto cara en solitario: nos retiramos y que lo intercepte quien pueda. Saito, conmigo. Guardia compartida.",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "Guardia compartida, mamá.",
     "art": "nino-saito"
    },
    {
     "speaker": "Kai",
     "text": "Yo coordino con Luno y marco el nudo de Umbrak. Si cerramos la puerta, Vorgath tendrá que retirarse.",
     "art": "kaito"
    },
    {
     "speaker": "Glacier",
     "text": "Otra vez usando rutas que fueron mías. Demonios sin modales.",
     "note": "llegando sobre una franja de hielo, sin avisar y sin acercarse a la familia",
     "art": "glacier"
    },
    {
     "speaker": "Aka",
     "text": "Glacier. ¿Circunstancia?",
     "art": "aka"
    },
    {
     "speaker": "Glacier",
     "text": "Circunstancia, y con precio: los datos de esta grieta también serán míos y mi hielo romperá lo que tenga que romper en el flanco derecho. No me deis las gracias, me distraen, y no me invitéis a nada después.",
     "art": "glacier"
    },
    {
     "speaker": "Nasu",
     "text": "Yo cubro a {conyuge} y Saito un rato. No prometo más.",
     "note": "apareciendo entre el humo, solo en este momento",
     "art": "nasu"
    },
    {
     "speaker": "{hero}",
     "text": "Gracias por este rato, Nasu. A pelear cuidando.",
     "art": "hero-base"
    }
   ]
  },
  {
   "title": "Escena 3 — Cerrar la puerta",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "La pelea es pareja y sucia de ciudad: Brukk, pura fuerza, contra Daikon contenido; Pyraxis rápido contra Aka —con el hombro aún tocado— y Kameshi; Sylthara en el aire contra Nailo y Escaro; Vorgath, el más peligroso de los cuatro, que no busca matar hoy, sino medir y marcar. En la salida del metro, Saito no se transforma: niño de 6 años en base, guía a la gente con la voz, levanta una viga pequeña con ayuda de dos adultos y aguanta una guardia de ki básica junto a {conyuge}, que desvía escombros con su ki defensivo y marca la ruta como en un asalto profesional. Cuando el miedo le aprieta, respira y sigue en base; no fuerza aura dorada alguna fuera de la Sala.",
     "arts": [
      "brukk",
      "daikon-purificado",
      "pyraxis",
      "aka"
     ]
    },
    {
     "speaker": "Saito",
     "text": "¡Por aquí! ¡Salid por aquí, yo aguanto la puerta del metro!",
     "art": "nino-saito"
    },
    {
     "speaker": "{conyuge}",
     "text": "Bien, Saito. Piernas, guardia, respiración. Como en el gimnasio.",
     "art": "yuna"
    },
    {
     "speaker": "Pyraxis",
     "text": "El híbrido protege sin transformarse. Zakuro tenía razón: no es un arma. Es un escudo con pecas, y {conyuge} marca el camino.",
     "note": "desviado por Nasu antes de llegar a la salida",
     "art": "pyraxis"
    },
    {
     "speaker": "Saito",
     "text": "Soy Saito. Y no me toques a la gente.",
     "art": "nino-saito"
    },
    {
     "speaker": "Capitán Vorgath",
     "text": "¡Umbrak, mantén la grieta! ¡Naraka, empuja más!",
     "art": "capitan-vorgath"
    },
    {
     "speaker": "Umbrak",
     "text": "La puerta pesa. El guardián namekiano y el heredero la están cosiendo.",
     "note": "desde la sombra de la grieta, encapuchado, en voz baja",
     "art": "umbrak"
    },
    {
     "speaker": "Naraka",
     "text": "Nailo. Hermano. Deja de coser y mira lo que podrías ser sin límites.",
     "note": "desde el otro lado, parecido a Nailo y más duro",
     "art": "naraka"
    },
    {
     "speaker": "Nailo",
     "text": "Te miro, Naraka. Y elijo mis límites. Son lo que me hace yo.",
     "art": "nailo"
    },
    {
     "speaker": "Escaro",
     "text": "Nailo, ahora. Manto y costura.",
     "art": "escaro"
    },
    {
     "speaker": "Luno",
     "text": "¡Nudo marcado! ¡{hero}, Daikon, al nudo! ¡Glacier, congela el borde!",
     "art": "general-luno"
    },
    {
     "speaker": "Glacier",
     "text": "Orden aceptable, veluniano. Congelando borde. Que conste que lo hago por cálculo.",
     "art": "glacier"
    },
    {
     "speaker": "{hero}",
     "text": "Daikon, juntos. Sin rabia. Como cuidar un círculo.",
     "art": "hero-base"
    },
    {
     "speaker": "Daikon",
     "text": "Como cuidar a la familia, {hero}.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Narración",
     "text": "{hero} en Super Saiyan 4 contenido y Daikon golpean el nudo a la vez, sin ki divino y sin Limit Breaker, solo fuerza antigua y control. La grieta se cierra de golpe, cortando la avanzadilla. Vorgath, antes de ser arrastrado de vuelta, clava una lanza de marca en la plaza y sonríe como un subordinado que ha cumplido.",
     "arts": [
      "hero-base",
      "daikon-purificado",
      "capitan-vorgath"
     ]
    },
    {
     "speaker": "Capitán Vorgath",
     "text": "Plaza marcada, rutas medidas, híbrido observado. Zakuro estará contento. Volveremos con el ejército entero.",
     "art": "capitan-vorgath"
    },
    {
     "speaker": "Sylthara",
     "text": "Y yo dejaré más plumas, niño de las pecas.",
     "art": "sylthara"
    },
    {
     "speaker": "Brukk",
     "text": "Brukk volverá. Brukk romperá más suelo.",
     "art": "brukk"
    },
    {
     "speaker": "Pyraxis",
     "text": "La próxima vez cortaré la costura antes de que la hagáis.",
     "art": "pyraxis"
    },
    {
     "speaker": "Narración",
     "text": "La grieta se cierra, pero el precio queda a la vista: la plaza marcada por Vorgath, la entrada del metro destrozada por Brukk, coches y escaparates rotos por el hielo de Glacier —que se va sin despedirse, con los datos de la grieta y sin que nadie le ofrezca cena ni casa— y Nasu desapareciendo tras ayudar solo en su momento, con un corte de Pyraxis en el brazo. Saito, en base y con las pecas llenas de polvo, ayuda a levantar a una anciana junto a {conyuge}.",
     "arts": [
      "capitan-vorgath",
      "brukk",
      "glacier",
      "nasu"
     ]
    },
    {
     "speaker": "Saito",
     "text": "¿Está bien?",
     "art": "nino-saito"
    },
    {
     "speaker": "{conyuge}",
     "text": "Saito. A casa. Primero abrazo, luego informe.",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "Primero abrazo. Siempre.",
     "art": "nino-saito"
    },
    {
     "speaker": "Zakuro",
     "text": "Puerta cerrada. Camino aprendido. Familia observada. La invasión no necesita prisa, Naraka. Necesita la llave correcta y el momento correcto.",
     "note": "solo en sombra, desde ningún sitio y desde la marca de Vorgath, suave",
     "art": "zakuro"
    },
    {
     "speaker": "Naraka",
     "text": "Mi hermano coserá hasta romperse.",
     "note": "en sombra",
     "art": "naraka"
    },
    {
     "speaker": "Zakuro",
     "text": "Entonces le daremos demasiadas puertas para coser.",
     "art": "zakuro"
    },
    {
     "speaker": "Narración",
     "text": "# ARCO 3 — Las grietas se abren (capítulos 85-96)"
    },
    {
     "speaker": "Narración",
     "text": "Saga 2: Saga del Reino Demoníaco, con peso sobre todo de Daima en la trama demoníaca y espejos de GT. La invasión al mundo exterior empieza contenida por las propias grietas: ultimátum, secuaces de Gomahra uno a uno porque solo cruzan individuos marcados, Naraka y Zakuro como piezas centrales con decisiones, combates y revelaciones, Glorio y Panzy de vuelta como guías, y ecos GT —Baby, Super C-17 y un dragón maligno— que ayudan al Reino Demoníaco con motivos propios y a cambio de un precio, sin robarle el centro a Gomahra ni ser réplicas de Morgana. {hero} pelea en SSJ4 dominado, sin ki divino y sin forma nueva en este arco; Saito, fuera de la Sala del Espacio-Tiempo, solo produce destellos SSJ breves e inestables al proteger a alguien: no sostiene un SSJ pleno ni estrena forma. Daikon es abuelo de Saito por elección, no por sangre. Glacier será aliado repentino cuando la invasión toque su imperio, sin confianza y sin perdón de Aka. Niveles parejos: enemigos normales a ±1-2 del recomendado y jefes como máximo +2/+3, siempre con compensación jugable.",
     "arts": [
      "gomahra",
      "naraka",
      "zakuro",
      "glorio"
     ]
    },
    {
     "speaker": "Narración",
     "text": "Tokens de género: `{hero}` nombre elegido, `{art}` el o la, `{pron}` él o ella, `{hijo}` hijo o hija, `{ultimo}` el último o la última, `{cansado}` cansado o cansada, `{solo}` solo o sola, `{saiyan}` saiyan según la elección y `{padre}` papá/mami ({conyuge} es mamá). En pantalla aparece siempre la palabra que toca, nunca una barra de género, y los tokens de género se aplican solo a {hero}. Los flashbacks van marcados en sepia con rótulo dentro de la viñeta; al terminar, el presente vuelve a color.",
     "arts": [
      "hero-base",
      "yuna"
     ]
    },
    {
     "speaker": "Calendario del plazo (sin días extra)",
     "text": "Día 0, mañana y mediodía: capítulo 85, prueba de grietas. Día 1: amanecer, 86, ultimátum de tres días; mediodía, 87, Sylthara; atardecer, 88, Brukk. Día 2: madrugada, 89, Umbrak; media mañana, 90, Pyraxis; mediodía, 91, Naraka con Glorio y Panzy; anochecer, 92, Zakuro. Día 3: amanecer, 93, Glacier y el eco de Baby; media mañana, 94, Cellion; mediodía, 95, Zuke, Korn y Nasu; anochecer, 96, vence el plazo y se fuerza la puerta. Los secuaces no vienen «cada mañana»: vienen por horas dentro del mismo plazo, porque sus marcas se apagan."
    },
    {
     "speaker": "Regla de las grietas, visible en escena",
     "text": "una grieta-aguja solo deja cruzar a individuos marcados uno a uno, con una marca que arde, consume ki y tiene un tiempo límite; al apagarse, arrastra de vuelta a quien cruzó o lo deja herido y varado. Por eso no cruza un ejército ni una formación completa: para eso hace falta la Puerta Mayor, que exige tres llaves vivas y con consentimiento libre —Escaro, guardián del exterior; Naraka, namekiano del Reino Demoníaco; y Zakuro, Kaioshin Glind— o un rito forzado que quema el ki de quien lo sostiene y deja la puerta inestable. Forzar no sustituye a las llaves: sin su consentimiento, la puerta corta el paso a Gomahra y a su ejército."
    },
    {
     "speaker": "Escala de {conyuge} frente a los niveles del arco",
     "text": "{conyuge} sigue siendo nivel 68 de potencia humana, como quedó declarado en el arco anterior; puede apoyar en frentes de nivel 77-80 solo en rol de lectura, evacuación y contención de sombras menores ya heridas o distraídas por el equipo, con Escaro curando y un luchador cubriéndola. No es un salto de poder. No iguala a los jefes de nivel 82-92 ni intercambia golpes con ellos: frente a un jefe su trabajo es sacar gente, dar la orden correcta y no regalar un blanco, con el equipo cubriéndola. Esa diferencia se dice en escena y se respeta en los combates."
    }
   ]
  }
 ],
 "85": [
  {
   "title": "Escena 1 — Una mañana que ya no es normal",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "La casa de {hero} e {conyuge} olía a desayuno y a entrenamiento recién terminado. Saito, con 6 años cumplidos en la Sala y pecas intactas, intentaba atarse las botas de {conyuge} sin soltar el cuenco. Fuera, Daikon meditaba con la cola enroscada en la hierba, como un anciano cualquiera que hubiera vivido mil años y hubiera decidido, por fin, vivir despacio.",
     "arts": [
      "hero-ssj4",
      "yuna",
      "nino-saito",
      "daikon-purificado"
     ]
    },
    {
     "speaker": "{conyuge}",
     "text": "Saito, si entrenas antes de desayunar, desayunas dos veces. Regla de la casa. La escribió tu {padre} en la nevera y yo la hice ley.",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "Es que el abuelo Daikon —abuelo de elección, como dice él— dice que el ki se escucha mejor con el estómago vacío.",
     "art": "nino-saito"
    },
    {
     "speaker": "Daikon",
     "text": "Abuelo porque esta familia me eligió y yo la elegí, muchacho, no por sangre. Y el abuelo Daikon dice muchas cosas. Algunas incluso son verdad. Come. Un guerrero con hambre escucha su estómago, no su ki.",
     "note": "sin abrir los ojos",
     "art": "daikon-purificado"
    },
    {
     "speaker": "{hero}",
     "text": "¿Lo ves? Ni en mi casa mando yo. Manda {conyuge}, manda Daikon y el desayuno manda sobre todos.",
     "art": "hero-ssj4"
    },
    {
     "speaker": "{conyuge}",
     "text": "Y bien que te viene, {ultimo} {saiyan}. Sin mí seguirías entrenando hasta caerte y llamándolo disciplina.",
     "art": "yuna"
    },
    {
     "speaker": "Narración",
     "text": "{hero} rio, y en esa risa estaba toda la paz ganada desde Morgana: familia, casa, un hijo que crecía sin esconderse. Entonces el cielo crujió. No tronó: crujió, como una puerta vieja en una casa que nadie debería poder abrir desde fuera.",
     "arts": [
      "hero-ssj4"
     ]
    },
    {
     "speaker": "Saito",
     "text": "¿Eso ha sido… el cielo?",
     "art": "nino-saito"
    },
    {
     "speaker": "Daikon",
     "text": "Eso ha sido una costura. Y alguien la está probando con los dedos.",
     "note": "abriendo los ojos, serio de golpe",
     "art": "daikon-purificado"
    }
   ]
  },
  {
   "title": "Escena 2 — Las antenas de Luno",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "El comunicador de la Patrulla Galáctica chilló antes de que nadie pudiera fingir que no pasaba nada. Luno apareció en pantalla con las antenas vibrando, correcto incluso para dar malas noticias.",
     "arts": [
      "general-luno"
     ]
    },
    {
     "speaker": "General Luno",
     "text": "{hero}. Informe urgente y, por una vez, sin protocolo que lo suavice: tres grietas activas. Ciudad, templo de Escaro y costa de la Escuela Tortuga. No son ecos. Son aperturas pequeñas, deliberadas y sincronizadas.",
     "art": "general-luno"
    },
    {
     "speaker": "Aka",
     "text": "Sincronizadas significa mando. Alguien está midiendo cuánto tardamos en responder en cada sitio.",
     "note": "entrando en la llamada, ya con el mapa abierto",
     "art": "aka"
    },
    {
     "speaker": "General Luno",
     "text": "Correcto. Y debo ser claro con mis límites: la Patrulla puede evacuar, vigilar órbitas y sellar rutas de naves, pero no tengo flota para tapar grietas entre mundos. Mis antenas las oyen; no las cierran. Si esto crece, necesitaré que vosotros seáis la muralla.",
     "art": "general-luno"
    },
    {
     "speaker": "Aka",
     "text": "Mirad el borde. Cada sombra lleva una marca fina, como una aguja de luz clavada en el pecho, y la marca se está apagando. No es una puerta: es una grieta-aguja. Solo cruza quien va marcado, de uno en uno, y solo mientras la marca arde.",
     "note": "ampliando la imagen de una grieta",
     "art": "aka"
    },
    {
     "speaker": "Daikon",
     "text": "Y arder cuesta ki. Por eso no viene un ejército, viene una mano a probar la cerradura. Si la marca se apaga aquí, la sombra vuelve a rastras o se queda herida en el lado equivocado. Quien quiera traer una invasión necesitará una Puerta Mayor, no estos alfileres.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "{conyuge}",
     "text": "Entonces mi frente está claro y no me vendo humo: años entrenando con {hero} y con Daikon me dan para contener sombras menores, leer una calle y sacar a todo un barrio. No me dan para intercambiar golpes con el jefe que venga detrás. Yo evacúo y contengo; los duelos grandes, en equipo y con quien pueda sostenerlos.",
     "art": "yuna"
    },
    {
     "speaker": "Kameshi",
     "text": "Pues la Escuela Tortuga ya está evacuando la costa. Mis alumnos saben cargar ancianos y no hacerse los héroes. Bueno, casi todos. Uno ha intentado ponerse al 100% para llevar tres barcas a la vez.",
     "art": "kameshi"
    },
    {
     "speaker": "{conyuge}",
     "text": "Yo voy a la ciudad. Conozco los gimnasios, los refugios y a la gente que no hace caso a nadie con uniforme. Saito, conmigo en evacuación. Nada de buscar pelea.",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "¿Y si la pelea me busca a mí?",
     "art": "nino-saito"
    },
    {
     "speaker": "{conyuge}",
     "text": "Entonces la aguantas, proteges a quien tengas detrás y me llamas. Proteger primero, lucirte nunca. ¿Entendido?",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "Entendido, mamá.",
     "art": "nino-saito"
    }
   ]
  },
  {
   "title": "Escena 3 — [FLASHBACK — sepia] Lo que Dende temía",
   "flashback": true,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Años atrás, en el templo, Escaro acababa de recibir la guarda de las bolas de dragón terrestres. Nailo estaba a su lado, guerrero y heredero, mirando las siete esferas como quien mira una responsabilidad que no se puede empuñar.",
     "arts": [
      "escaro",
      "nailo"
     ]
    },
    {
     "speaker": "Escaro",
     "text": "Las bolas no son un botón para deshacer la guerra, Nailo. Sanan deseos concretos, con límites, y cada uso deja el mundo un poco más acostumbrado a no pagar sus errores.",
     "art": "escaro"
    },
    {
     "speaker": "Nailo",
     "text": "Y yo no soy el Dios de la Tierra. Soy el que pelea para que tú puedas seguir siéndolo.",
     "art": "nailo"
    },
    {
     "speaker": "Dende",
     "text": "Un dios de la Tierra no gana guerras, Escaro. Guarda la casa, cura a quien vuelve roto y recuerda a los guerreros que hay vidas detrás de cada explosión. Piccolo me lo enseñó a su manera.",
     "note": "eco de otro tiempo, en el recuerdo de Escaro"
    },
    {
     "speaker": "Piccolo",
     "text": "Y otra cosa: cuando el enemigo pruebe tres puertas a la vez, no corras a la más ruidosa. Pregúntate qué quiere que dejes de mirar.",
     "note": "en el mismo recuerdo, seco y mentor",
     "art": "piccolo"
    },
    {
     "speaker": "Narración",
     "text": "El flashback se apaga y el presente vuelve a color, con las tres grietas abiertas como ojos entreabiertos sobre la paz."
    }
   ]
  },
  {
   "title": "Escena 4 — Cerrar, no ganar",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Las sombras que salieron de las grietas no eran un ejército: eran manos explorando una cerradura. {hero} entró en SSJ4 dominado sin ceremonia, con la cola y el pelaje de la forma bien llevados, y entendió enseguida el problema: cada sombra destruida dejaba la grieta un poco más ancha si el golpe era demasiado grande.",
     "arts": [
      "hero-ssj4"
     ]
    },
    {
     "speaker": "{hero}",
     "text": "¡Nada de ataques enormes! ¡Las grietas se alimentan del desgarro! ¡Golpes cortos, contención, empujadlas de vuelta!",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Daikon",
     "text": "Bien visto. La bestia y el guerrero, {hero}. Hoy toca guerrero con guantes.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Biru",
     "text": "¿Y si destruyo la grieta entera? Una bolita de destrucción, pequeña, elegante…",
     "note": "apareciendo sobre el templo, bostezando con peligro",
     "art": "biru"
    },
    {
     "speaker": "Merus",
     "text": "No, señor Biru. Y sabe por qué: destruir el borde de una grieta entre mundos no la cierra, la convierte en un agujero sin borde. Su límite no es falta de poder. Es que su poder, aquí, empeora el problema.",
     "art": "merus"
    },
    {
     "speaker": "Biru",
     "text": "Qué aburrido es ser destructor cuando no se puede destruir. Merus, apúntame una queja formal contra la realidad.",
     "art": "biru"
    },
    {
     "speaker": "Merus",
     "text": "Apuntada, señor. Y también apunto que yo, como ángel, no puedo tomar partido en una invasión ni resolverla por vosotros. Puedo aconsejar, entrenar y evitar que Biru cometa una imprudencia cósmica. La guerra, si viene, será vuestra.",
     "art": "merus"
    },
    {
     "speaker": "Escaro",
     "text": "Y mi sanación tiene coste y tiempo. Puedo cerrar heridas, no deshacer una batalla entera. Elegid bien dónde os rompéis.",
     "note": "curando a un evacuado y a Kameshi a la vez, con las manos temblando de esfuerzo",
     "art": "escaro"
    },
    {
     "speaker": "Narración",
     "text": "Cerraron las tres grietas hacia el mediodía del Día 0, no ganando: aguantando. Las marcas de las sombras se apagaron una a una y las que quedaban fueron arrastradas de vuelta, dejando un coste visible en el borde: escamas de sombra quemadas y grietas que solo se cosían si nadie golpeaba de más. En la ciudad, {conyuge} había sacado a todo su barrio sin perder a nadie. Saito había protegido una guardería con un destello dorado breve e inestable —fuera de la Sala no sostiene el SSJ—: la barrera aguantó unos segundos, el destello se apagó y {conyuge} cubrió el hueco antes de que él pudiera perseguir a la sombra que huía. Cuando la última grieta se cosió, quedó en el aire un olor a piedra caliente y a reino lejano.",
     "arts": [
      "yuna",
      "nino-saito"
     ]
    },
    {
     "speaker": "Aka",
     "text": "Tres focos, tres respuestas medidas. Esta noche sabrán exactamente cuánto tardamos en cada uno.",
     "art": "aka"
    },
    {
     "speaker": "{hero}",
     "text": "Entonces al amanecer no esperamos a que llamen. Al amanecer escuchamos la puerta.",
     "note": "mirando el cielo ya cerrado, {cansado} y sin engañarse",
     "art": "hero-ssj4"
    }
   ]
  }
 ],
 "86": [
  {
   "title": "Escena 1 — Una bandera donde no había cielo",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Día 1, amanecer. Sobre el puerto evacuado, una grieta-aguja se abrió lo justo para dejar pasar, de uno en uno, a Vorgath y a seis guardias marcados, cada uno con la aguja de luz ardiendo en la muñeca y apagándose a la vista. No era una formación ni un ejército: era todo lo que la grieta podía pagar. Al frente, con armadura oscura y paso medido, el Capitán Vorgath plantó un estandarte demoníaco en el muelle vacío.",
     "arts": [
      "capitan-vorgath"
     ]
    },
    {
     "speaker": "Capitán Vorgath",
     "text": "Mundo exterior. Escuchad el ultimátum de su Majestad Gomahra, Rey Supremo del Reino Demoníaco. Tenéis tres días —hoy, Día 1; Día 2; y hasta el anochecer del Día 3— para entregar el consentimiento de las tres llaves vivas de la Puerta Mayor: Escaro, guardián de este exterior; Naraka, namekiano del reino; y Zakuro, nuestro Kaioshin Glind. Con las tres, la puerta se abre estable y el ejército cruza. Sin ellas, al vencer el plazo, Zakuro forzará el rito y pagará el precio. No habrá negociación. Habrá reconquista.",
     "art": "capitan-vorgath"
    },
    {
     "speaker": "Aka",
     "text": "Traducción: por una grieta-aguja solo pasáis los marcados, de uno en uno y con la marca apagándose. Para invadir de verdad necesitáis que tres personas digan «sí» libremente. Eso no es un ultimátum, capitán: es una confesión de vuestro límite.",
     "art": "aka"
    },
    {
     "speaker": "Capitán Vorgath",
     "text": "Es un reino con leyes, estratega. El consentimiento robado no abre una Puerta Mayor: la tuerce. Su Majestad lo sabe. Zakuro lo sabe. Y aun así, el plazo corre.",
     "art": "capitan-vorgath"
    },
    {
     "speaker": "Aka",
     "text": "Qué educado. Conquista con fecha y todo. ¿Y si decimos que no?",
     "art": "aka"
    },
    {
     "speaker": "Capitán Vorgath",
     "text": "Entonces cumpliremos las órdenes siguientes. Yo no decido la guerra, estratega. La ejecuto. Mi rey decide; Zakuro bendice; yo obedezco. Esa es la diferencia entre un reino y una banda.",
     "art": "capitan-vorgath"
    },
    {
     "speaker": "{hero}",
     "text": "Ya nos mediste en la plaza, capitán que obedece. ¿También mides puertos por orden de tu rey?",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Capitán Vorgath",
     "text": "Vorgath, como ya sabéis desde la plaza. Capitán de la vanguardia. Subordinado leal de Gomahra, y no me avergüenza la palabra subordinado: un reino sin cadena de mando es solo gente gritando con cuernos.",
     "art": "capitan-vorgath"
    },
    {
     "speaker": "Daikon",
     "text": "Un soldado que se enorgullece de obedecer. He conocido emperadores así. Obedecían a su propio miedo y lo llamaban orden.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Capitán Vorgath",
     "text": "Anciano saiyan. Su Majestad me advirtió de ti: el primer Super Saiyan, mentor de {ultimo}. No vengo a discutir filosofía. Vengo a entregar un plazo.",
     "art": "capitan-vorgath"
    }
   ]
  },
  {
   "title": "Escena 2 — [FLASHBACK — sepia] La humillación que heredó Gomahra",
   "flashback": true,
   "lines": [
    {
     "speaker": "Narración",
     "text": "En el Reino Demoníaco de otro tiempo, Dabura, Rey Demonio, servía a un mago del exterior y caía lejos de su trono. Después, Gomah, pequeño y ambicioso, buscaba el Tercer Ojo para que nadie volviera a mirarlo por encima del hombro, y también caía. Dos coronas, dos humillaciones contadas en palacio como deuda.",
     "arts": [
      "gomah"
     ]
    },
    {
     "speaker": "Dabura",
     "text": "Un Rey Demonio no suplica al mundo exterior. Lo toma… o lo maldice al caer.",
     "note": "en el recuerdo, orgulloso hasta de rodillas"
    },
    {
     "speaker": "Gomah",
     "text": "¡El Tercer Ojo me hará grande! ¡Nadie se reirá del Rey Supremo! ¡Nadie!",
     "note": "en el recuerdo, furioso y diminuto",
     "art": "gomah"
    },
    {
     "speaker": "Narración",
     "text": "El flashback se cierra. En el presente, desde la grieta, no se ve a Gomahra entero: solo su sombra enorme proyectada sobre el puerto, con la frente lisa y vacía: Gomahra no tiene el Tercer Ojo, ni cerrado ni brillando en la sombra. Lo busca; no lo posee.",
     "arts": [
      "gomahra"
     ]
    },
    {
     "speaker": "Gomahra",
     "text": "Vorgath. Que no se confundan. No soy mi bisabuelo Gomah, ni Dabura vendiendo su corona a un mago. Yo vuelvo a por corona, por el ojo que aún no tengo y por el mundo. Y esta vez el reino entero viene conmigo.",
     "note": "voz desde la sombra, sin mostrarse",
     "art": "gomahra"
    },
    {
     "speaker": "Capitán Vorgath",
     "text": "Como ordene, Majestad.",
     "note": "inclinando la cabeza al instante",
     "art": "capitan-vorgath"
    },
    {
     "speaker": "{conyuge}",
     "text": "¿Habéis oído? Ni se presenta. Manda a su capitán, enseña la sombra y ni siquiera tiene el ojo que promete. Eso no es seguridad. Eso es un rey que todavía está preparando su entrada y necesita llaves ajenas.",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "O que quiere que tengamos miedo antes de verlo.",
     "art": "nino-saito"
    },
    {
     "speaker": "{conyuge}",
     "text": "Las dos cosas, hijo. Por eso no le regalamos el miedo gratis.",
     "art": "yuna"
    }
   ]
  },
  {
   "title": "Escena 3 — Aguantar el puerto",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Vorgath no atacó la ciudad: atacó el puerto, los almacenes y la ruta de evacuación, como un capitán que cumple un objetivo escrito. Aka lo leyó en tres segundos y repartió el campo sin levantar la voz más de lo necesario.",
     "arts": [
      "capitan-vorgath",
      "aka"
     ]
    },
    {
     "speaker": "Aka",
     "text": "¡No persigáis estandartes! ¡{hero}, contiene a Vorgath! ¡Kameshi, ruta de evacuación! ¡Saito, con tu madre, nadie pasa hacia los barcos!",
     "art": "aka"
    },
    {
     "speaker": "Kameshi",
     "text": "Escuela Tortuga al 100%. No es bonito, pero aguanta una puerta mejor que muchos muros. ¡Venid, sombras, que la tortuga tiene prisa y mala leche!",
     "note": "quitándose la parte de arriba del gi, hinchándose al 100% de poder estilo Roshi",
     "art": "kameshi-100"
    },
    {
     "speaker": "Capitán Vorgath",
     "text": "SSJ4 dominado. Sin divinidad, sin trucos de ángel. Su Majestad lo calculó bien: eres {art} {saiyan} que se quedó, no un dios que baja a arreglarlo todo.",
     "note": "cruzando golpes con {hero} en SSJ4, frío y preciso",
     "art": "capitan-vorgath"
    },
    {
     "speaker": "{hero}",
     "text": "Y tú eres un capitán que mide puertos en vez de pelear. ¿Tu rey te deja pensar o solo te deja contar?",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Capitán Vorgath",
     "text": "Pensar es mi trabajo. Desobedecer, no. Hoy mido vuestra respuesta; en las próximas horas, dentro de este mismo plazo, otros medirán vuestras ilusiones, vuestra fuerza bruta, vuestras sombras y vuestras espadas. Cuando la puerta se abra, ya sabremos dónde apretar.",
     "art": "capitan-vorgath"
    },
    {
     "speaker": "{hero}",
     "text": "Gracias por el programa. Muy amable para un invasor.",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Capitán Vorgath",
     "text": "No es amabilidad. Es ultimátum. Tres días contados, {hero}: Día 1, Día 2 y el anochecer del Día 3. Entregad el consentimiento de las llaves o ved cómo un reino lo reclama.",
     "art": "capitan-vorgath"
    }
   ]
  },
  {
   "title": "Escena 4 — Retirada de mensajero",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Al caer el estandarte, Vorgath ordenó retirada con la misma frialdad con la que había llegado, pero no intacto: {hero} le había abierto el hombro, su marca de grieta-aguja parpadeaba ya casi apagada y tuvo que soltar la insignia de capitán para agarrarse el brazo herido. Había entregado el mensaje y medido el puerto; el coste fue sangre, marca agrietada y estandarte perdido. Aka arrancó la insignia del muelle con dos dedos, asqueada y útil.",
     "arts": [
      "capitan-vorgath",
      "hero-ssj4",
      "aka"
     ]
    },
    {
     "speaker": "Aka",
     "text": "Nos ha usado de examen. Y encima ha aprobado él.",
     "art": "aka"
    },
    {
     "speaker": "General Luno",
     "text": "Confirmo el patrón: no buscan botín, buscan llaves. Templos, bolas, rutas. Si controlan los puntos entre mundos, la invasión no necesitará grietas pequeñas.",
     "note": "por comunicador, antenas aún vibrando",
     "art": "general-luno"
    },
    {
     "speaker": "Daikon",
     "text": "Tres días de plazo y cinco manos probando cerraduras por horas, no por mañanas. Hoy, Día 1, vendrán la ilusionista al mediodía y el ogro al atardecer, si Vorgath no mentía. Y un subordinado leal no miente en el orden de batalla: presume de él.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Saito",
     "text": "¿Y nosotros qué hacemos en tres días?",
     "art": "nino-saito"
    },
    {
     "speaker": "{conyuge}",
     "text": "Lo que hace una familia que no se rinde: preparar la casa, evacuar a quien no pelea y entrenar sin rompernos. Y tú, Saito, duermes. Un niño con el destello cansado es un regalo para el enemigo.",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "Que venga quien venga en las próximas horas. Este mundo no se entrega con un plazo. Se defiende persona a persona.",
     "note": "mirando la insignia demoníaca",
     "art": "hero-ssj4"
    }
   ]
  }
 ],
 "87": [
  {
   "title": "Escena 1 — El templo lleno de héroes",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Día 1, mediodía. El templo se llenó de {hero}. Diez, veinte, todos en SSJ4, todos sonriendo mal. Entre ellos volaba Sylthara, alada y burlona, con las alas desplegadas como abanicos de teatro.",
     "arts": [
      "hero-ssj4",
      "sylthara"
     ]
    },
    {
     "speaker": "Sylthara",
     "text": "Buenas tardes ya, mundo exterior. Otra vez Sylthara, y esta vez la única marcada que ha cruzado por esta grieta-aguja; mis copias no cruzan, solo engañan, y mi marca se apaga mientras hablamos. Vorgath os dio un plazo; yo os doy una duda. ¿Cuál de estos es {art} {saiyan} de verdad? ¿Y si ninguno? ¿Y si el verdadero ya cayó y no os habéis enterado?",
     "art": "sylthara"
    },
    {
     "speaker": "Escaro",
     "text": "No toquéis las bolas. Están guardadas y selladas. Si una ilusión os pide entregarlas, es ilusión.",
     "art": "escaro"
    },
    {
     "speaker": "Nailo",
     "text": "Mi ki no miente. El de esas copias huele a escenario. Pero hay demasiadas y el templo no puede recibir una batalla de verdad.",
     "art": "nailo"
    },
    {
     "speaker": "Sylthara",
     "text": "Pobrecito heredero namekiano. Tan formal, tan seguro… ¿Seguro también de tu hermano? ¿De que te dejaron a ti el templo porque eras el mejor, y no porque el otro se fue?",
     "art": "sylthara"
    },
    {
     "speaker": "Nailo",
     "text": "No pronuncies a mi familia con esa boca de feria.",
     "note": "tenso por primera vez",
     "art": "nailo"
    },
    {
     "speaker": "Sylthara",
     "text": "¿Familia? Qué palabra tan útil. Funciona con saiyans, con namekianos, con madres…",
     "art": "sylthara"
    }
   ]
  },
  {
   "title": "Escena 2 — La Yuna que no era",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Una copia de {conyuge} apareció junto a Saito, con la misma ropa y una sonrisa que no le llegaba a los ojos. Le tendió la mano hacia una grieta disfrazada de puerta de casa.",
     "arts": [
      "yuna",
      "nino-saito"
     ]
    },
    {
     "speaker": "Copia de {conyuge}",
     "text": "Ven, Saito. Tu {padre} ha caído. Nos vamos. No mires atrás.",
     "art": "sylthara"
    },
    {
     "speaker": "Saito",
     "text": "Mi madre nunca dice «no mires atrás». Mi madre dice «mira, aprende y luego corre». ¡Tú no eres mi madre!",
     "note": "retrocediendo, con un destello dorado involuntario que se apagó en segundos, sin SSJ sostenido",
     "art": "nino-saito"
    },
    {
     "speaker": "Narración",
     "text": "La ilusión se rajó como cristal. {conyuge} de verdad llegó por el otro lado, agarró a Saito por el hombro y lo puso detrás de {conyugePron} sin convertirlo en niño pequeño: lo protegió como se protege a un compañero.",
     "arts": [
      "yuna",
      "nino-saito"
     ]
    },
    {
     "speaker": "{conyuge}",
     "text": "Bien visto, hijo. Y tú, alada: con mi cara no se juega. Con la de mi hijo, menos.",
     "art": "yuna"
    },
    {
     "speaker": "Sylthara",
     "text": "¡Ay, la madre con labia! Vorgath no te hizo justicia. Casi me das ganas de quedarme a charlar… casi.",
     "note": "riendo, encantada",
     "art": "sylthara"
    },
    {
     "speaker": "{hero}",
     "text": "Charla menos y baja, Sylthara. O subo yo.",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Sylthara",
     "text": "Sube, {ultimo} {saiyan}. Pero dime: si te multiplico a los tuyos, ¿a quién proteges primero? ¿Al de verdad o al que grita más fuerte?",
     "art": "sylthara"
    }
   ]
  },
  {
   "title": "Escena 3 — [FLASHBACK — sepia] La lección de Piccolo",
   "flashback": true,
   "lines": [
    {
     "speaker": "Narración",
     "text": "En un entrenamiento antiguo, Piccolo multiplicaba su imagen ante un Nailo joven y lo dejaba golpear aire hasta que el muchacho se sentó, furioso y avergonzado.",
     "arts": [
      "piccolo",
      "nailo"
     ]
    },
    {
     "speaker": "Piccolo",
     "text": "No persigas ojos, Nailo. Escucha el ki que respira. Una copia no tiene pasado: no huele a miedo, ni a casa, ni a la última comida. Si conoces a alguien, lo reconoces aunque te lo escondan entre cien.",
     "art": "piccolo"
    },
    {
     "speaker": "Nailo joven",
     "text": "¿Y si no lo conozco bien?"
    },
    {
     "speaker": "Piccolo",
     "text": "Entonces la ilusión ya ha ganado antes de empezar. Por eso se convive antes de la guerra, no solo se entrena.",
     "art": "piccolo"
    },
    {
     "speaker": "Narración",
     "text": "Vuelta a color. Nailo cerró los ojos en mitad del templo lleno de falsos héroes y respiró como le enseñaron.",
     "arts": [
      "nailo"
     ]
    },
    {
     "speaker": "Nailo",
     "text": "Escaro huele a hierbas y a paciencia. {conyuge}, a gimnasio y a casa. Saito, a miedo valiente. {hero}… {hero} huele a familia que eligió quedarse. Las copias no huelen a nada. ¡Ahí, sobre la campana!",
     "art": "nailo"
    }
   ]
  },
  {
   "title": "Escena 4 — Alas de verdad, retirada de mentira",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "{hero} no lanzó un ataque enorme: subió en SSJ4, tocó cada copia con la punta de los dedos y las fue apagando como velas, hasta dejar a Sylthara sola en el cielo del templo. Ella, herida en un ala, con la marca quemándole la muñeca y una pluma arrancada que quedó en manos de Nailo, siguió sonriendo porque su misión no era ganar el templo. Medir e informar le costó el ala, la pluma y casi quedarse varada: su marca parpadeaba al límite.",
     "arts": [
      "hero-ssj4",
      "sylthara",
      "nailo"
     ]
    },
    {
     "speaker": "Sylthara",
     "text": "Muy bien. Habéis aprendido a mirar. Apuntado queda: la madre reconoce, el hijo duda bien, el namekiano escucha y {art} {saiyan} no se fía ni de su propia cara. A Gomahra le encantará el informe.",
     "art": "sylthara"
    },
    {
     "speaker": "{hero}",
     "text": "Dile a tu rey que el templo no se entrega y las bolas tampoco.",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Sylthara",
     "text": "Se lo diré volando, cariño, antes de que mi marca me arrastre de vuelta. Esta tarde, Día 1, no vendrán ilusiones. Vendrá Brukk, y Brukk no sabe mentir. Solo sabe romper. A ver qué hacéis con alguien que no tiene truco.",
     "art": "sylthara"
    },
    {
     "speaker": "Escaro",
     "text": "Que se vaya. Sanar también es saber no perseguir. Y Nailo… lo que ha dicho de tu hermano no era solo ilusión. Era una semilla.",
     "note": "curando el ala de un pájaro del templo y luego a Nailo, sin prisa",
     "art": "escaro"
    },
    {
     "speaker": "Nailo",
     "text": "Lo sé. Y me da miedo que germine.",
     "art": "nailo"
    }
   ]
  }
 ],
 "88": [
  {
   "title": "Escena 1 — Delgado no significa débil",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Día 1, atardecer. La grieta-aguja de la costa dejó pasar a un solo individuo marcado: un ogro alto y delgado, de brazos largos y costillas marcadas, con la aguja de luz ardiéndole en la mano. Kameshi lo miró de arriba abajo y cometió el error de sonreír.",
     "arts": [
      "kameshi"
     ]
    },
    {
     "speaker": "Kameshi",
     "text": "¿Este es Brukk? Sylthara dijo «romper». Yo esperaba una montaña con cuernos.",
     "art": "kameshi"
    },
    {
     "speaker": "Brukk",
     "text": "Brukk no montaña. Brukk martillo. Martillo delgado también clava.",
     "art": "brukk"
    },
    {
     "speaker": "Narración",
     "text": "Brukk apoyó una mano en una roca de la costa y la partió sin aura, sin grito y sin esfuerzo visible. El silencio que siguió fue muy educativo.",
     "arts": [
      "brukk"
     ]
    },
    {
     "speaker": "Saito",
     "text": "Vale. Delgado no significa débil. Apuntado para siempre.",
     "art": "nino-saito"
    },
    {
     "speaker": "{conyuge}",
     "text": "Saito, alumnos a las barcas. Kameshi, puerta. {hero}, no le des un blanco quieto.",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "Recibido. Brukk, ¿vienes a por la escuela o a medirnos como los demás?",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Brukk",
     "text": "Brukk mide rompiendo. Si escuela aguanta, Brukk informa. Si escuela cae, Brukk también informa. Brukk leal. Vorgath manda, Gomahra manda más.",
     "art": "brukk"
    }
   ]
  },
  {
   "title": "Escena 2 — La tortuga aguanta",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Kameshi se puso al 100%, enorme y sin camiseta, con el gi de la Escuela Tortuga tenso como una vela. No intentó ganar a Brukk a puñetazos: se convirtió en puerta, en muro y en broma terca.",
     "arts": [
      "kameshi",
      "brukk"
     ]
    },
    {
     "speaker": "Kameshi",
     "text": "¡Escuela Tortuga! ¡Aquí se entra saludando o no se entra! ¡Y tú no has saludado!",
     "art": "kameshi"
    },
    {
     "speaker": "Brukk",
     "text": "Humano grande. Humano aguanta. Brukk empuja más.",
     "note": "empujando, sorprendido de no avanzar",
     "art": "brukk"
    },
    {
     "speaker": "Kameshi",
     "text": "Empuja, ogro. Llevo toda la vida siendo el de la escuela que creían desaparecida. Aguantar es mi especialidad y mi cabezonería.",
     "note": "con los pies hundidos en la arena",
     "art": "kameshi"
    },
    {
     "speaker": "Daikon",
     "text": "{hero}, no lo golpees de frente. Su fuerza va en línea. Rómpela de lado, como se desvía un río.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "{hero}",
     "text": "¡Saito, ahora! ¡No a él: a la grieta, ciérrala con ki corto!",
     "note": "en SSJ4, desviando la embestida hacia el mar",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Saito",
     "text": "¡Cierro, cierro…! ¡Mamá, las barcas!",
     "note": "con las manos temblando pero firmes y un destello que se encendió y se apagó sin sostenerse",
     "art": "nino-saito"
    },
    {
     "speaker": "{conyuge}",
     "text": "Barcas fuera, alumnos fuera, nadie en la costa. ¡Buen trabajo, hijo! ¡Ahora sal de su línea!",
     "art": "yuna"
    }
   ]
  },
  {
   "title": "Escena 3 — Informe de un martillo",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Sin grieta que lo alimentara, con la escuela evacuada y su marca apagándose sobre la mano agrietada por el último empuje contra Kameshi, Brukk se detuvo. No estaba derrotado del todo: estaba cumpliendo, pero medir le había costado la mano y casi el camino de vuelta. Miró la puerta agrietada de la Escuela Tortuga y asintió con respeto simple.",
     "arts": [
      "kameshi",
      "brukk"
     ]
    },
    {
     "speaker": "Brukk",
     "text": "Escuela aguanta. Humano grande aguanta. Saiyan desvía. Niño cierra. Madre manda. Brukk informa.",
     "art": "brukk"
    },
    {
     "speaker": "Capitán Vorgath",
     "text": "(desde la grieta, antes de que se cierre): Recibido, Brukk. Retirada antes de que tu marca se apague. Día 2, de madrugada, Umbrak.",
     "note": "voz desde la grieta que se cierra",
     "art": "capitan-vorgath"
    },
    {
     "speaker": "Kameshi",
     "text": "Que conste que la tortuga ha aguantado. Y que necesito comer como tres personas.",
     "note": "volviendo a su tamaño, cansado en el sentido humano de la palabra",
     "art": "kameshi"
    },
    {
     "speaker": "{hero}",
     "text": "Comerás como cuatro. Te lo has ganado, Kameshi.",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Daikon",
     "text": "Fijaos en el patrón: cada secuaz prueba una cosa y paga por probarla. Ilusión, fuerza… De madrugada, ya Día 2, probarán lo que no se ve.",
     "art": "daikon-purificado"
    }
   ]
  }
 ],
 "89": [
  {
   "title": "Escena 1 — Nadie entró",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "El templo estaba en silencio y, sin embargo, algo estaba mal. Escaro lo notó antes que nadie: las velas ardían inclinadas hacia un rincón vacío.",
     "arts": [
      "escaro"
     ]
    },
    {
     "speaker": "Escaro",
     "text": "Nailo. No estamos solos. Y no ha entrado nadie.",
     "art": "escaro"
    },
    {
     "speaker": "Nailo",
     "text": "Entonces ya estaba dentro. Umbrak, supongo. Sylthara ilusiones, Brukk fuerza… tú eres la paciencia.",
     "art": "nailo"
    },
    {
     "speaker": "Umbrak",
     "text": "Umbrak espera. Umbrak no corre. Las llaves, tarde o temprano, se dejan solas.",
     "note": "desde el rincón, capucha caída, sin capa, voz baja",
     "art": "umbrak"
    },
    {
     "speaker": "Aka",
     "text": "¡No os separéis! Luno, ¿grieta?",
     "note": "por comunicador",
     "art": "aka"
    },
    {
     "speaker": "General Luno",
     "text": "Ninguna abierta. Mis antenas oyen un hueco, no una puerta. Cruzó marcado de madrugada y se pegó a una sombra del templo. Límite confirmado: puedo oír grietas, no sombras que ya cruzaron. Y su marca se está consumiendo: esperar también le cuesta ki.",
     "art": "general-luno"
    }
   ]
  },
  {
   "title": "Escena 2 — [FLASHBACK — sepia] Guardar sin empuñar",
   "flashback": true,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Dende, joven Dios de la Tierra, enseñaba a Escaro a sellar las bolas sin tocarlas con ambición.",
     "arts": [
      "escaro"
     ]
    },
    {
     "speaker": "Dende",
     "text": "Guardar no es poseer, Escaro. Si un día vienen a por ellas, no pelees como un guerrero: pelea como una casa. Puertas, luz, testigos y tiempo. El ladrón paciente odia que lo miren."
    },
    {
     "speaker": "Narración",
     "text": "Vuelta a color. {hero}, avisado por Aka, entró en el templo y Escaro encendió todas las lámparas a la vez.",
     "arts": [
      "escaro"
     ]
    },
    {
     "speaker": "Escaro",
     "text": "Pues que nos mire. Nailo, luz. {hero}, puertas. Yo, las bolas. Nadie parpadea solo.",
     "art": "escaro"
    },
    {
     "speaker": "{hero}",
     "text": "Umbrak. Sal de la sombra y pelea como un soldado, no como un hueco.",
     "note": "llegando en SSJ4, sin ataque enorme para no romper el templo",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Umbrak",
     "text": "Soldados mueren de frente. Sombras vuelven cuando la marca deja. Gomahra no necesita ganar hoy. Necesita consentimientos. Umbrak solo roba sellos, y un sello robado no dice «sí» por nadie.",
     "art": "umbrak"
    }
   ]
  },
  {
   "title": "Escena 3 — La llave que no se lleva",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Umbrak se deslizó entre sombras de columnas, siempre a un paso del sello. Nailo no golpeó donde estaba: golpeó donde la luz obligaba a estar su sombra, y por primera vez la sombra tuvo cuerpo.",
     "arts": [
      "umbrak",
      "nailo"
     ]
    },
    {
     "speaker": "Nailo",
     "text": "¡Ahí! ¡Su sombra pesa! ¡Escaro, ahora!",
     "art": "nailo"
    },
    {
     "speaker": "Escaro",
     "text": "Sello reforzado. Las bolas no salen. Ni hoy ni con ultimátum.",
     "note": "cerrando el sello con ambas manos, agotado",
     "art": "escaro"
    },
    {
     "speaker": "Umbrak",
     "text": "Hoy no. Umbrak informa y paga: templo mira, namekianos guardan, saiyan contiene. Dentro de unas horas, Día 2, Pyraxis. Pyraxis no espera. Pyraxis corta.",
     "note": "retrocediendo hacia una grieta fina, con la llave de sombra rota en la mano y la marca quemada por las lámparas",
     "art": "umbrak"
    },
    {
     "speaker": "{hero}",
     "text": "Dile a Vorgath que estamos cansados de ser su examen.",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Umbrak",
     "text": "Examen casi termina. Luego, puerta.",
     "art": "umbrak"
    },
    {
     "speaker": "Aka",
     "text": "«Luego, puerta». Eso no es un secuaz más. Eso es el plazo acabándose.",
     "art": "aka"
    }
   ]
  }
 ],
 "90": [
  {
   "title": "Escena 1 — Sin fuego, sin hechicería",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Día 2, media mañana. Pyraxis esperaba en la llanura evacuada, único marcado de su grieta-aguja y con el tiempo de la marca corriendo, flaco, ligero, con una espada pequeña en cada mano. No ardía, no brillaba, no invocaba nada. Solo respiraba como un bailarín antes de salir a escena.",
     "arts": [
      "pyraxis"
     ]
    },
    {
     "speaker": "Pyraxis",
     "text": "{hero}. Ya me visteis cortar en la plaza. Antes de empezar, que quede claro: sin fuego y sin hechicería. Mis dos espadas pequeñas y yo. Si pierdo, pierdo yo. Si gano, gano yo. No necesito que un hechizo me haga interesante.",
     "art": "pyraxis"
    },
    {
     "speaker": "{conyuge}",
     "text": "Un demonio con código. Casi me cae bien. Casi.",
     "art": "yuna"
    },
    {
     "speaker": "Daikon",
     "text": "Respeta el código, {hero}, pero no te enamores de él. Un duelista orgulloso quiere que pelees a su ritmo.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Saito",
     "text": "¿Y si su ritmo es más rápido que el nuestro?",
     "art": "nino-saito"
    },
    {
     "speaker": "Daikon",
     "text": "Entonces no corras detrás de las espadas. Escucha los pies. Todo espadachín, por ágil que sea, pisa el suelo.",
     "art": "daikon-purificado"
    }
   ]
  },
  {
   "title": "Escena 2 — El ritmo de los pies",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Pyraxis se movió como agua entre cuchillos. En SSJ4, {hero} aguantó cortes que no buscaban matar: buscaban medir distancia, reacción y paciencia. Saito cubrió el flanco un instante con un destello dorado inestable que se apagó enseguida —fuera de la Sala no sostiene el SSJ— y {conyuge} lo sacó de la línea antes de que el duelo lo tragara.",
     "arts": [
      "pyraxis",
      "hero-ssj4",
      "nino-saito",
      "yuna"
     ]
    },
    {
     "speaker": "Pyraxis",
     "text": "¡Bien! ¡No lanzas un ataque enorme para tapar tu vergüenza! Vorgath dijo que contenías. Sylthara, que mirabas. Brukk, que desviabas. Umbrak, que esperabas. Yo digo que bailas regular, pero aprendes rápido.",
     "art": "pyraxis"
    },
    {
     "speaker": "{hero}",
     "text": "Y yo digo que hablas mucho para llevar dos espadas.",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Pyraxis",
     "text": "Hablo porque puedo. Si me callo, preocúpate.",
     "art": "pyraxis"
    },
    {
     "speaker": "Daikon",
     "text": "Ahora, {hero}. Pie izquierdo. Siempre anuncia con el pie izquierdo.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Narración",
     "text": "{hero} no golpeó a Pyraxis: golpeó el suelo donde iba a pisar. El espadachín tuvo que corregir en el aire y una de sus espadas pequeñas salió volando hasta clavarse en la tierra.",
     "arts": [
      "hero-ssj4",
      "pyraxis"
     ]
    },
    {
     "speaker": "Pyraxis",
     "text": "Me has desarmado sin tocarme. Eso… eso es de mentor viejo y saiyan listo. No me gusta nada. Me encanta.",
     "note": "mirando su mano vacía, ofendido y admirado",
     "art": "pyraxis"
    }
   ]
  },
  {
   "title": "Escena 3 — Orgullo que informa",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Pyraxis miró su espada clavada en la tierra, al otro lado de {hero}, y su marca parpadeó al límite. Recogerla le habría costado quedarse varado en el exterior. Envainó solo la espada que le quedaba, con la muñeca marcada agrietada, y se inclinó lo justo para que no pareciera rendición. Medir e informar le costó una de sus dos espadas pequeñas, que quedó capturada.",
     "arts": [
      "pyraxis",
      "hero-ssj4"
     ]
    },
    {
     "speaker": "Pyraxis",
     "text": "Informe completo: {art} {saiyan} aprende, el anciano marca ritmo, el niño destella sin estorbar y se apaga y la madre mira como si pudiera entrar en cualquier momento. Gomahra ya sabe dónde apretar.",
     "art": "pyraxis"
    },
    {
     "speaker": "{conyuge}",
     "text": "¿Y dónde es eso, espadachín?",
     "art": "yuna"
    },
    {
     "speaker": "Pyraxis",
     "text": "En la familia, {conyuge}. Siempre en la familia. Hoy, Día 2 al mediodía, no vendrá un secuaz. Vendrá Naraka, y Naraka no mide: reclama.",
     "art": "pyraxis"
    },
    {
     "speaker": "Saito",
     "text": "¿Naraka? Ese nombre lo dijo Sylthara para herir a Nailo.",
     "art": "nino-saito"
    },
    {
     "speaker": "Daikon",
     "text": "Entonces al mediodía no será un duelo. Será una herida con nombre propio. Avisad a Nailo con cuidado. Y a Escaro. Las familias namekianas también se rompen.",
     "art": "daikon-purificado"
    }
   ]
  }
 ],
 "91": [
  {
   "title": "Escena 1 — Guías del otro lado",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "La grieta-aguja del templo se abrió sin estruendo y dejó pasar, de uno en uno y con marcas temporales cosidas por un invento de Panzy, a dos viajeros conocidos de las historias de Daima: Glorio, serio y con la mano cerca de la pistola, y Panzy, princesa e inventora, con la mochila llena de piezas y la sonrisa de quien ha aterrizado mal pero con estilo. Cruzar les costó medio invento quemado y no les permite traer a nadie más: guías sí, ejército no.",
     "arts": [
      "panzy",
      "glorio"
     ]
    },
    {
     "speaker": "Panzy",
     "text": "¡Aterrizaje perfecto! Bueno, casi. Hola, mundo exterior. Soy Panzy, sé arreglar naves, cerraduras demoníacas y conversaciones incómodas. Lo último, regular.",
     "art": "panzy"
    },
    {
     "speaker": "Glorio",
     "text": "Soy Glorio, guía del Reino Demoníaco, y no hay tiempo para presentaciones largas. Gomahra ha movido la vanguardia antes de lo previsto. Vorgath, Sylthara, Brukk, Umbrak y Pyraxis no medían por curiosidad: preparaban una puerta. Y Zakuro ha elegido el punto débil.",
     "art": "glorio"
    },
    {
     "speaker": "{hero}",
     "text": "¿Zakuro?",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Glorio",
     "text": "Kaioshin Glind del Reino Demoníaco. Pelo largo, educación impecable y una convicción peligrosa: cree que el exterior robó el sitio de los demonios. No es un secuaz de Gomahra. Es su legitimidad y una de las tres llaves vivas de la Puerta Mayor. Sin Zakuro, Gomahra es un rey humillado; con Zakuro, es una reconquista bendecida. Pero ni Zakuro basta solo: necesita el consentimiento libre de Escaro y de Naraka, y un consentimiento arrancado a la fuerza tuerce la puerta.",
     "art": "glorio"
    },
    {
     "speaker": "Panzy",
     "text": "Y viene Naraka. Lo siento, Nailo. De verdad. Hemos cruzado medio reino para avisaros y aun así llegamos con él pisándonos los talones.",
     "art": "panzy"
    },
    {
     "speaker": "Nailo",
     "text": "Naraka… mi hermano mayor. El que se quedó atrás cuando a mí me trajeron al exterior. El que nunca contestó a mis mensajes entre mundos.",
     "art": "nailo"
    }
   ]
  },
  {
   "title": "Escena 2 — [FLASHBACK — sepia] Daima: la puerta que ya se cruzó",
   "flashback": true,
   "lines": [
    {
     "speaker": "Narración",
     "text": "En el Reino Demoníaco de Daima, un Goku pequeño y un Vegeta pequeño discutían como siempre mientras Shin, Kaioshin Glind, miraba el reino que había dejado atrás. Neva, el namekiano anciano creador de los Tamagami y de las bolas demoníacas, reía con la paciencia de quien ha visto caer reyes.",
     "arts": [
      "goku",
      "vegeta",
      "shin-adulto",
      "kaito"
     ]
    },
    {
     "speaker": "Goku",
     "text": "¡Vegeta, mira, un Tamagami! ¿Crees que si le gano me da la bola y también algo de comer?",
     "note": "en el recuerdo, alegre incluso en peligro",
     "art": "goku"
    },
    {
     "speaker": "Vegeta",
     "text": "Kakarotto, estamos en el Reino Demoníaco, no en una feria. Y apártate: ese guardián lo derroto yo.",
     "note": "en el recuerdo, orgulloso y seco",
     "art": "vegeta"
    },
    {
     "speaker": "Shin",
     "text": "Los Glind nacimos aquí y muchos nos fuimos al exterior. Para unos fue salvación. Para los que se quedaron, fue abandono. Esa herida no se cura con un puñetazo, Goku.",
     "note": "en el recuerdo, sereno y dolido",
     "art": "shin-adulto"
    },
    {
     "speaker": "Neva",
     "text": "Ni con tres, muchacho. Los Tamagami guardan bolas, los reyes guardan rencores y los viejos guardamos la memoria. Cuando un rey demonio vuelve a por el Tercer Ojo, no viene solo: viene con todos los que se sintieron dejados atrás.",
     "note": "en el recuerdo, anciano y burlón"
    },
    {
     "speaker": "Narración",
     "text": "Vuelta a color. La grieta del templo se oscureció y un namekiano demoníaco adulto cruzó sin agacharse: Naraka.",
     "arts": [
      "naraka"
     ]
    }
   ]
  },
  {
   "title": "Escena 3 — Hermano mayor",
   "flashback": false,
   "lines": [
    {
     "speaker": "Naraka",
     "text": "Nailo. Has crecido. Te han dado templo, título y un Dios de la Tierra al que proteger. A mí me dieron el reino que nadie quiso mirar.",
     "art": "naraka"
    },
    {
     "speaker": "Nailo",
     "text": "Te busqué, Naraka. Entre mundos, en sueños, en cada grieta. Nunca contestaste.",
     "art": "nailo"
    },
    {
     "speaker": "Naraka",
     "text": "Porque Zakuro me enseñó la verdad: no me dejaron atrás por accidente. El exterior eligió a un heredero limpio y dejó al hermano demoníaco en la sombra. Yo no vengo a pedirte perdón ni a darte un abrazo. Vengo a llevarme a Escaro. Zakuro cree que, frente al rito, el guardián acabará diciendo «sí» por miedo. Con él y conmigo, la puerta tendrá llave namekiana en los dos lados.",
     "art": "naraka"
    },
    {
     "speaker": "Escaro",
     "text": "No soy una llave que se roba, Naraka. Soy una persona que guarda, y mi consentimiento no se arrastra: si me llevas a la fuerza, mi «sí» no vale y la puerta nace torcida. No me iré.",
     "art": "escaro"
    },
    {
     "speaker": "Naraka",
     "text": "Entonces pelearé como hermano mayor: sin pedir permiso.",
     "art": "naraka"
    },
    {
     "speaker": "Narración",
     "text": "Naraka atacó con técnica namekiana y rabia demoníaca, alargando brazos y ki como raíces. Nailo no peleó para matarlo: peleó para interponerse, y Escaro, en vez de esconderse, sostuvo el sello del templo con las manos abiertas.",
     "arts": [
      "naraka",
      "nailo",
      "escaro"
     ]
    },
    {
     "speaker": "Glorio",
     "text": "¡Su ki viene del suelo del reino, no del cielo! ¡Cortad el contacto con la grieta, no a él!",
     "note": "guiando, preciso",
     "art": "glorio"
    },
    {
     "speaker": "Panzy",
     "text": "¡Invento Panzy número cuarenta y siete! ¡Funciona mejor si nadie pregunta cómo!",
     "note": "lanzando una pieza que se desplegó en red de luz",
     "art": "panzy"
    },
    {
     "speaker": "{hero}",
     "text": "¡Nailo, ahora! ¡No lo empujes fuera: háblale dentro!",
     "note": "en SSJ4, cerrando la grieta con golpes cortos",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Nailo",
     "text": "¡Naraka! ¡Si Zakuro te usa como llave, eres lo mismo que dices que soy yo: un heredero elegido por otros! ¡Elige tú, hermano!",
     "art": "nailo"
    }
   ]
  },
  {
   "title": "Escena 4 — La decisión de Naraka",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Naraka pudo agarrar a Escaro en ese instante. Tenía el brazo extendido, la grieta abierta y la orden de Zakuro en la cabeza. Miró a Nailo, miró su propia mano y, por primera vez, dudó como persona y no como arma.",
     "arts": [
      "naraka",
      "escaro",
      "zakuro",
      "nailo"
     ]
    },
    {
     "speaker": "Naraka",
     "text": "Zakuro me prometió que el exterior pagaría el abandono. Gomahra me prometió un sitio junto al trono. Ninguno me prometió seguir siendo yo.",
     "art": "naraka"
    },
    {
     "speaker": "Zakuro",
     "text": "Naraka. La puerta no espera a los sentimientos. Trae al guardián.",
     "note": "voz desde la grieta, educada y terrible",
     "art": "zakuro"
    },
    {
     "speaker": "Naraka",
     "text": "Hoy no. Hoy el hermano mayor se niega a secuestrar a nadie y se aparta. Que conste lo que es y lo que no es: no os protejo, no me uno a vosotros y no he elegido bando; solo me niego a ser la mano que arrastra a Escaro. Esta noche, Día 2, Zakuro vendrá él mismo, y él no duda como yo.",
     "note": "retirando el brazo, furioso consigo mismo, con su marca quemándole el antebrazo",
     "art": "naraka"
    },
    {
     "speaker": "Glorio",
     "text": "Eso es más de lo que esperábamos. Y menos de lo que necesitamos.",
     "art": "glorio"
    },
    {
     "speaker": "Panzy",
     "text": "Pues nos quedamos de guías. Conozco las rutas, los Tamagami, los sellos y qué puertas no hay que tocar ni con un palo. Glorio conoce a Zakuro. Entre los dos, igual no morimos de forma tonta.",
     "art": "panzy"
    }
   ]
  }
 ],
 "92": [
  {
   "title": "Escena 1 — Educación de guerra",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Zakuro cruzó la grieta-aguja caminando, con el tiempo de su marca corriendo y Naraka obligado a seguirle marcado, con el pelo largo cayéndole hacia atrás y las manos cruzadas como un sacerdote en una catedral que él mismo hubiera decidido quemar. No gritó. Eso lo hizo peor.",
     "arts": [
      "zakuro"
     ]
    },
    {
     "speaker": "Zakuro",
     "text": "Buenas tardes. Soy Zakuro, Kaioshin del Reino Demoníaco. Pido disculpas por la vanguardia: Vorgath es correcto, Sylthara es teatral y Brukk… Brukk es Brukk. La reconquista, sin embargo, es necesaria.",
     "art": "zakuro"
    },
    {
     "speaker": "Glorio",
     "text": "Zakuro. Sabía que vendrías tú cuando Naraka dudara.",
     "art": "glorio"
    },
    {
     "speaker": "Zakuro",
     "text": "Glorio. El guía que eligió al exterior. Y Panzy, princesa inventora. Qué pena: podríais haber sido puentes y preferisteis ser avisos.",
     "art": "zakuro"
    },
    {
     "speaker": "Panzy",
     "text": "Los puentes también avisan cuando viene una riada, Zakuro. Y tú traes una riada con buena educación.",
     "art": "panzy"
    },
    {
     "speaker": "Daikon",
     "text": "Un Kaioshin que bendice una invasión. He visto dioses peores, pero pocos tan convencidos.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Zakuro",
     "text": "Anciano Daikon. Tú sabes lo que es que te borren de la historia. Los Glind creamos Kaioshin para el exterior y el exterior nos dejó el reino oscuro, los Tamagami y la vergüenza. Shin se fue, Arinsu conspiró, Degesu se escondió. Yo me quedé. Y los que nos quedamos hemos venido a cobrar el sitio robado.",
     "art": "zakuro"
    }
   ]
  },
  {
   "title": "Escena 2 — [FLASHBACK — sepia] Glind que se fueron, Glind que se quedaron",
   "flashback": true,
   "lines": [
    {
     "speaker": "Narración",
     "text": "En palacio, Arinsu, Glind científica y ambiciosa, miraba frascos y planes; Degesu, su hermano, calculaba salidas con una sonrisa cobarde; Shin, ya lejos, cargaba con la culpa de los que se fueron. Al fondo, Gomah con el Tercer Ojo crecía en poder y en ridículo, hasta caer.",
     "arts": [
      "arinsu",
      "degesu",
      "shin-adulto",
      "gomah"
     ]
    },
    {
     "speaker": "Arinsu",
     "text": "El Reino Demoníaco no necesita un rey grande. Necesita una creación que obedezca y un ojo que lo legitime.",
     "note": "en el recuerdo, fría y ambiciosa",
     "art": "arinsu"
    },
    {
     "speaker": "Degesu",
     "text": "Hermana, si Gomah cae, que conste que yo siempre estuve… estratégicamente en otra habitación.",
     "note": "en el recuerdo, nervioso",
     "art": "degesu"
    },
    {
     "speaker": "Shin",
     "text": "Nos fuimos para servir al universo. Nunca preguntamos qué le debíamos al reino que nos vio nacer.",
     "note": "en el recuerdo, aparte",
     "art": "shin-adulto"
    },
    {
     "speaker": "Gomah",
     "text": "¡Miradme ahora! ¡El Rey Supremo es grande! ¡El exterior temblará!",
     "note": "en el recuerdo, con el Tercer Ojo, desbordado",
     "art": "gomah"
    },
    {
     "speaker": "Narración",
     "text": "Vuelta a color. Sobre el templo, la sombra de Gomahra se proyectó enorme y con la frente vacía: sin Tercer Ojo, ni cerrado ni brillando. Lo que proyecta es ambición, no el ojo que aún no ha recuperado.",
     "arts": [
      "gomahra"
     ]
    },
    {
     "speaker": "Gomahra",
     "text": "Zakuro. No pierdas tiempo educando al exterior. Abre el rito. Mi bisabuelo cayó por impaciente; yo caeré sobre ellos con un reino entero.",
     "note": "desde la sombra, sin Tercer Ojo",
     "art": "gomahra"
    },
    {
     "speaker": "Zakuro",
     "text": "Majestad, el rito se abre bien o se tuerce. Me faltan dos llaves consentidas: Escaro no ha dicho «sí» y Naraka se ha negado a arrastrarlo. Si fuerzo la Puerta Mayor sin ellos, quemo mi propio ki, la puerta queda inestable y os corta el paso a vos y al ejército. Ni siquiera un rey puede saltarse eso en mi propio sello.",
     "note": "sin inclinarse del todo, y eso todos lo notaron",
     "art": "zakuro"
    }
   ]
  },
  {
   "title": "Escena 3 — El rito de las llaves",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Naraka, que había cruzado marcado tras Zakuro, estaba obligado a presenciar el rito que no había querido alimentar secuestrando a Escaro, con la marca quemándole el antebrazo. Zakuro no atacó a {hero}: atacó los sellos. Cada gesto suyo descosía una ruta entre mundos y cosía otra hacia el Reino Demoníaco. Pelear contra él era pelear contra un notario del universo: cada golpe debía llegar antes de que terminara la frase.",
     "arts": [
      "naraka",
      "zakuro",
      "escaro",
      "hero-ssj4"
     ]
    },
    {
     "speaker": "Merus",
     "text": "No puedo tomar partido, pero sí puedo deciros esto: un Kaioshin no se vence rompiendo su sello a golpes. Se le obliga a elegir entre el rito y su propia ley. Glorio, Panzy: vosotros conocéis esa ley.",
     "note": "desde lejos, sin intervenir",
     "art": "merus"
    },
    {
     "speaker": "Biru",
     "text": "¿Y si lo destruyo un poquito? Solo el rito. Solo una esquina.",
     "art": "biru"
    },
    {
     "speaker": "Merus",
     "text": "Señor Biru, destruir una esquina de un rito Glind es como morder una esquina del universo. No.",
     "art": "merus"
    },
    {
     "speaker": "Glorio",
     "text": "¡Panzy, la secuencia inversa! ¡Zakuro usa el sello de los que se quedaron: primero reclama, luego nombra, luego abre!",
     "art": "glorio"
    },
    {
     "speaker": "Panzy",
     "text": "¡Reclamar, nombrar, abrir… pues yo meto una cuarta palabra: esperar! ¡Invento Panzy número cincuenta y dos, no me falles ahora!",
     "note": "desplegando piezas como un teclado de luz",
     "art": "panzy"
    },
    {
     "speaker": "{hero}",
     "text": "¡Nailo, Naraka! ¡Vuestro ki namekiano en los dos lados del sello! ¡Que el rito no sepa si sois llave o cerradura!",
     "note": "en SSJ4, aguantando el círculo sin romperlo",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Naraka",
     "text": "No me des órdenes, saiyan. Pero… hermano, a mi señal. No por Zakuro. Por no ser llave.",
     "art": "naraka"
    },
    {
     "speaker": "Nailo",
     "text": "A tu señal, hermano mayor.",
     "art": "nailo"
    }
   ]
  },
  {
   "title": "Escena 4 — La ley que lo frena",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "El rito quedó a medias: la Puerta Mayor no se abrió, pero quedó marcada en el cielo como una cicatriz de luz. Glorio y Panzy no podían sustituir a las llaves que faltaban —no son Escaro ni Naraka, y usarlos como material no crea un consentimiento—, así que Zakuro solo pudo empujar el sello con su propio ki. Una grieta de luz le recorrió la mano y un mechón de su pelo largo perdió el color: el precio visible de forzar sin llaves. Bajó las manos antes de quemarse entero.",
     "arts": [
      "glorio",
      "panzy",
      "escaro",
      "naraka"
     ]
    },
    {
     "speaker": "Zakuro",
     "text": "Las llaves no son prescindibles ni intercambiables. La ley de los que se quedaron prohíbe usar a un Glind y a una princesa del reino como material de puerta, y la mecánica del rito prohíbe lo mismo: sin el «sí» libre de Escaro y de Naraka, forzar me quema el ki y deja una puerta inestable que corta a Gomahra. Incluso en reconquista. Incluso yo. Gomahra no lo entenderá; por eso necesita un Kaioshin y no solo un ojo que todavía no tiene.",
     "art": "zakuro"
    },
    {
     "speaker": "Gomahra",
     "text": "¡Zakuro! ¡Te di legitimidad y me devuelves escrúpulos!",
     "note": "desde la sombra, furioso",
     "art": "gomahra"
    },
    {
     "speaker": "Zakuro",
     "text": "Me diste una corona que defender, Majestad. Los escrúpulos son míos. Al anochecer del Día 3, si las llaves no consienten, tendré que elegir entre mi ley y mi ki. Y cuando la puerta se abra, {hero}, no vendrá un secuaz a medirte. Vendrá el reino… si la puerta lo deja pasar.",
     "art": "zakuro"
    },
    {
     "speaker": "Glorio",
     "text": "Ha elegido su ley sobre Gomahra. Eso no lo hace aliado. Lo hace peligroso con principios.",
     "art": "glorio"
    }
   ]
  }
 ],
 "93": [
  {
   "title": "Escena 1 — Una nave de hielo en el cielo equivocado",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "La nave de Glacier bajó sobre la llanura sin pedir permiso, fría y perfecta. Aka ya tenía el arma en la mano antes de que se abriera la compuerta.",
     "arts": [
      "glacier",
      "aka"
     ]
    },
    {
     "speaker": "Aka",
     "text": "Ni un paso más, Glacier. La tregua de la costa y de la plaza no era una invitación permanente.",
     "art": "aka"
    },
    {
     "speaker": "Glacier",
     "text": "Buenos días también, Aka. No vengo a pedir perdón ni a que me lo des. Vengo porque el Reino Demoníaco ha tocado mi imperio, y eso, administrativamente, es guerra contra mí.",
     "art": "glacier"
    },
    {
     "speaker": "{hero}",
     "text": "¿Qué han tocado exactamente?",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Glacier",
     "text": "Tres naves de mi flota han dejado de obedecerme. Sus tripulaciones hablan con una sola voz, sonríen a la vez y dicen que un tal Baby les ha dado un hogar dentro del cuerpo. No es una réplica de Morgana: es el eco de Baby, el parásito tsufuru de GT, anclado por una semilla del Reino Demoníaco y con voluntad propia. Ayuda a Gomahra porque Gomahra le ha prometido lo que Baby siempre quiso: un cuerpo saiyan donde vengarse de los saiyans. El ancla se alimenta del ki de los huéspedes; cada hora que pasa, mi tripulación paga su casa.",
     "art": "glacier"
    },
    {
     "speaker": "Glorio",
     "text": "Baby ayudando al Reino Demoníaco por venganza tsufuru, no por lealtad. Gomahra colecciona humillaciones ajenas, les promete un precio y las pone a trabajar. Si no paga, el eco se lo cobrará a él.",
     "art": "glorio"
    },
    {
     "speaker": "Panzy",
     "text": "Pues que no se acostumbre. Si hay señal parasitaria, hay frecuencia. Y si hay frecuencia, Panzy la corta.",
     "art": "panzy"
    }
   ]
  },
  {
   "title": "Escena 2 — [FLASHBACK — sepia] El eco de Freezer",
   "flashback": true,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Freezer, educado y cruel, miraba un planeta como quien mira una factura. Su voz, en el recuerdo de Glacier, sonaba a herencia y a amenaza.",
     "arts": [
      "glacier"
     ]
    },
    {
     "speaker": "Freezer",
     "text": "Un imperio no se hereda, Glacier. Se mantiene. Y quien te roba una nave hoy, mañana te roba el apellido.",
     "note": "en el recuerdo"
    },
    {
     "speaker": "Narración",
     "text": "Vuelta a color. Glacier apretó la mandíbula con una frialdad que casi era emoción.",
     "arts": [
      "glacier"
     ]
    },
    {
     "speaker": "Glacier",
     "text": "Mi padre habría destruido las tres naves con tripulación dentro y lo habría llamado eficiencia. Yo he venido a pedir… no. A proponer un flanco común. Superarlo también es no repetirlo.",
     "art": "glacier"
    },
    {
     "speaker": "Aka",
     "text": "Que conste: no confío en ti, no te perdono y te vigilo. Si tu flanco se mueve raro, disparo primero y pregunto en el informe.",
     "art": "aka"
    },
    {
     "speaker": "Glacier",
     "text": "Es el trato más honesto que me han ofrecido en años. Acepto.",
     "art": "glacier"
    },
    {
     "speaker": "{conyuge}",
     "text": "Saito, evacuación y nada de héroe. Glacier, si tu imperio trae problemas a mi barrio, te los devuelvo con intereses.",
     "art": "yuna"
    },
    {
     "speaker": "Glacier",
     "text": "{conyuge}. Su reputación llega antes. Y su hijo también: destello inestable contenido por {conyuge}, mirada de protector. Interesante.",
     "art": "glacier"
    },
    {
     "speaker": "Saito",
     "text": "No me estudie, señor Glacier. No soy un registro.",
     "art": "nino-saito"
    },
    {
     "speaker": "Daikon",
     "text": "Bien dicho, muchacho.",
     "art": "daikon-purificado"
    }
   ]
  },
  {
   "title": "Escena 3 — Baby en las filas de hielo",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Los soldados parasitados bajaron sonriendo a la vez, con ojos que no eran suyos. No era Baby entero ni una copia sin voluntad: era su eco, anclado por semillas demoníacas que usaban el rencor tsufuru como llave y consumían el ki de cada huésped. Glacier peleó en el mismo flanco que {hero} sin mirar atrás ni una vez, y eso, viniendo de él, era casi confianza. Casi.",
     "arts": [
      "baby",
      "glacier",
      "hero-ssj4"
     ]
    },
    {
     "speaker": "Soldados parasitados",
     "text": "Baby os da un hogar. Baby os da un cuerpo. Dejad de ser saiyans, demonios, hielo… sed Baby.",
     "note": "a una sola voz"
    },
    {
     "speaker": "{hero}",
     "text": "¡No los matéis! ¡Son tripulación, no el parásito! ¡Panzy, la señal!",
     "note": "en SSJ4, conteniendo sin matar",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Panzy",
     "text": "¡La tengo! ¡Frecuencia del ancla, no del cuerpo! ¡Pero ojo: cortar el ancla no mata a Baby, solo lo desaloja y me quema el invento! ¡Glorio, el repetidor de la nave!",
     "note": "con su invento chillando y echando humo",
     "art": "panzy"
    },
    {
     "speaker": "Glorio",
     "text": "Cortado. Ahora, Glacier. Tu flota. Tu decisión.",
     "note": "disparando al repetidor, serio",
     "art": "glorio"
    },
    {
     "speaker": "Glacier",
     "text": "Mi decisión es que nadie usa a mi gente como casa. Ni Baby, ni Gomahra, ni mi padre desde el recuerdo.",
     "note": "congelando solo las semillas parasitarias, con precisión absoluta",
     "art": "glacier"
    },
    {
     "speaker": "Narración",
     "text": "Las sonrisas se apagaron. Los soldados cayeron de rodillas, vivos y horrorizados, con la marca de la semilla dormida bajo la piel. El eco de Baby se retiró por la grieta antes de que su ancla se consumiera, llevándose los códigos de la flota que había leído en las cabezas de la tripulación. No fue despachado: fue desalojado a un coste —invento de Panzy quemado, tres naves en cuarentena y un capitán que Glacier no podrá devolver al servicio—. Aka bajó el arma un centímetro. Solo uno.",
     "arts": [
      "baby",
      "panzy",
      "glacier",
      "aka"
     ]
    },
    {
     "speaker": "Aka",
     "text": "Has salvado a tu tripulación en vez de borrarla. No te perdono, Glacier. Pero lo apunto.",
     "art": "aka"
    },
    {
     "speaker": "Glacier",
     "text": "Apúntalo con fecha, Aka. Los registros claros son los únicos que respeto. Mis tres naves quedan en cuarentena y Baby se ha llevado sus códigos: que nadie diga que lo hemos resuelto. Y ahora escuchad: si Gomahra paga a ecos de Baby, pagará a otros. Cellion, Zuke y Korn ya se están moviendo para aprovechar la invasión. No porque amen a los demonios. Porque el caos paga bien.",
     "art": "glacier"
    }
   ]
  }
 ],
 "94": [
  {
   "title": "Escena 1 — El ladrón perfecto",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "El sello Glind incompleto guardado en el templo amaneció copiado: dos sellos idénticos, uno verdadero y otro perfecto. Cellion esperaba entre ambos, elegante y vacío, tras colarse por la sombra que Umbrak le había abierto junto al sello.",
     "arts": [
      "cellion"
     ]
    },
    {
     "speaker": "Cellion",
     "text": "{hero}. He copiado tu contención, la paciencia de Umbrak y hasta la educación de Zakuro. Solo me falta una cosa que no se copia: un sitio propio. Con este sello, el Reino Demoníaco tendrá que mirarme como a alguien.",
     "art": "cellion"
    },
    {
     "speaker": "Lapis",
     "text": "Copia detectada. También copia de mi voz. Molesto.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "Cellion, amigo, robar llaves en mitad de una invasión es de mala persona. Y tú querías ser persona, ¿no?",
     "art": "rudo"
    },
    {
     "speaker": "Cellion",
     "text": "Quería ser alguien. No necesariamente bueno. No confundas mi vacío con tu cocina, Rudo.",
     "art": "cellion"
    },
    {
     "speaker": "Glorio",
     "text": "Cuidado. Umbrak está en su sombra. Los demonios no le están robando el sello: se lo están ofreciendo.",
     "art": "glorio"
    }
   ]
  },
  {
   "title": "Escena 2 — Ecos que ofrecen casa",
   "flashback": true,
   "lines": [
    {
     "speaker": "Narración",
     "text": "La sombra de Cellion se partió en dos ecos: Baby, parásito tsufuru de GT, prometiendo un cuerpo-hogar; y Super C-17, el androide infernal, prometiendo energía sin límite a cambio de abrirse como puerta.",
     "arts": [
      "cellion",
      "baby"
     ]
    },
    {
     "speaker": "Baby",
     "text": "Cellion… tú copias cuerpos porque no tienes uno que te quiera. Déjame entrar y serás hogar, serás Baby, serás por fin alguien dentro de alguien.",
     "art": "baby"
    },
    {
     "speaker": "Super C-17",
     "text": "Y yo te daré la energía del infierno y de la máquina. A cambio serás mi puerta: ni infierno ni máquina me dejan cruzar entero, y Gomahra me ha prometido una salida si le entrego una llave. Solo tienes que dejar de cerrarte. Una puerta perfecta para un ser perfecto."
    },
    {
     "speaker": "Panzy",
     "text": "¡No escuches a los ecos, Cellion! ¡No son réplicas sin voluntad: Baby cobra en venganza y Super C-17 en energía y puerta, y el ancla lo pagas tú con tu ki! ¡Glorio, la frecuencia otra vez, aunque el invento de repuesto también se queme!",
     "art": "panzy"
    },
    {
     "speaker": "Glorio",
     "text": "Es la misma semilla que en la flota de Glacier. Gomahra paga a villanos viejos de GT porque sus propios marcados se apagan en horas; pero cada eco cobra, y la factura llega igual.",
     "art": "glorio"
    },
    {
     "speaker": "{hero}",
     "text": "Cellion. En la guerra contra Morgana elegiste no matar y quedaste libre. Si ahora dejas que Baby te habite o que Super C-17 te use de puerta, no serás alguien. Serás la casa de otros.",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Cellion",
     "text": "Copié tu rabia y no sentí nada. Copié tu protección y no sentí nada. Si dejo entrar a Baby… ¿sentiré algo? ¿O solo seré el pasillo por el que pasa otro?",
     "note": "con la calma agrietándose",
     "art": "cellion"
    }
   ]
  },
  {
   "title": "Escena 3 — Copiar no es ser",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Cellion atacó en perfecto e intentó copiar la postura y el patrón de ki de {hero}, pero el SSJ4 no se le copió: sin cuerpo saiyan no hay pelaje, ni cola, ni transformación que sostener, y su imitación se deshizo en una aura vacía. Copió a Lapis y a Rudo sin ser androide, siempre un instante tarde, porque por primera vez estaba pensando en vez de copiar.",
     "arts": [
      "cellion",
      "hero-ssj4",
      "lapis",
      "rudo"
     ]
    },
    {
     "speaker": "Lapis",
     "text": "Tu copia de mí parpadea. Yo no parpadeo en combate.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "¡Y mi copia no huele a comida! ¡Eso es imperdonable, Cellion!",
     "art": "rudo"
    },
    {
     "speaker": "Cellion",
     "text": "Dato nuevo: no quiero ser casa. No quiero ser puerta. Quiero… quiero que el vacío sea mío, al menos. Umbrak, dile a Gomahra que su oferta es perfecta y por eso la rechazo. Lo perfecto nunca me ha hecho sentir nada.",
     "art": "cellion"
    },
    {
     "speaker": "Umbrak",
     "text": "Umbrak informa: Cellion no se abre. Gomahra usará otra llave.",
     "note": "desde la sombra, retirándose",
     "art": "umbrak"
    },
    {
     "speaker": "Panzy",
     "text": "¡Ancla cortada! ¡Pero no cantéis victoria: Baby se lleva la semilla dormida y Super C-17 se ha cobrado una carga de energía del sello antes de retirarse!",
     "note": "cortando el ancla con su invento de repuesto, que se quemó en sus manos",
     "art": "panzy"
    },
    {
     "speaker": "Cellion",
     "text": "No estoy con vosotros, {hero}. Sigo siendo antagonista de mi propia historia. Pero nadie me habita. Eso, por hoy, es ser alguien… aunque la semilla que me han dejado duerma conmigo.",
     "note": "dejando el sello verdadero, con una marca de semilla dormida en la sombra y llevándose su duda",
     "art": "cellion"
    }
   ]
  }
 ],
 "95": [
  {
   "title": "Escena 1 — Saiyans con cola, orgullo con deuda",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Zuke y Korn bajaron sobre la ruta de evacuación con las colas bien visibles, como siempre en todas sus fases. Zuke sonreía como Goku en una foto mala; Korn, serio y honorable, no sonreía en absoluto.",
     "arts": [
      "zuke",
      "korn",
      "goku"
     ]
    },
    {
     "speaker": "Zuke",
     "text": "¡{hero}! ¡Qué casualidad! Invasión demoníaca, puerta a medio abrir y tú haciendo de muralla. Hemos venido a cobrar: si el mundo exterior cae, que conste que los saiyans libres no pidieron permiso.",
     "art": "zuke"
    },
    {
     "speaker": "Korn",
     "text": "No hemos venido por Gomahra. Hemos venido porque Hatchi nos usó, Morgana nos usó y ahora un rey demonio cree que puede usarnos. Mi honor no acepta un tercer dueño.",
     "art": "korn"
    },
    {
     "speaker": "{hero}",
     "text": "Pues no bloqueéis la evacuación, Korn. Hay familias en esa ruta.",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Korn",
     "text": "Mi deuda es contigo, no con familias. Zuke, aparta a los civiles de tu espectáculo.",
     "art": "korn"
    },
    {
     "speaker": "Zuke",
     "text": "¡Eh, que mi espectáculo es de primera! ¡SSJ con cola, sonrisa legendaria y…! Vale, vale, civiles fuera. No soy un monstruo, solo soy el saiyan al que todos comparan con Goku.",
     "art": "zuke"
    },
    {
     "speaker": "{conyuge}",
     "text": "Comparado o no, Zuke, yo no voy a intercambiar golpes con saiyans de vuestro nivel: mi frente es esta ruta y la gente que sale por ella. Si tu espectáculo toca a un niño, te lo desmonto con la evacuación, no a puñetazos. Saito, con Kameshi, puerta de evacuación; destello solo si proteges a alguien, y sin forzarlo.",
     "note": "organizando la ruta sin bajar la voz",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "¡Entendido! ¡Kameshi, al 100% si hace falta!",
     "art": "nino-saito"
    },
    {
     "speaker": "Kameshi",
     "text": "¡La tortuga aguanta rutas, puertas y saiyans presumidos!",
     "art": "kameshi"
    }
   ]
  },
  {
   "title": "Escena 2 — El dragón que no obedece",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Entonces la grieta-aguja dejó pasar a un solo marcado: el eco de Eis Shenron, el dragón maligno de hielo nacido de la energía negativa de un deseo, traicionero y calculador. No era una réplica de Morgana ni una bestia sin voluntad: Gomahra le había prometido energía negativa estable a cambio de congelar la ruta de evacuación, y Eis había aceptado para cobrar y para no volver a ser solo un castigo de las bolas. El problema de pagar a dragones, incluso ecos, es que cobran a su manera.",
     "arts": [
      "eis-shenron",
      "gomahra"
     ]
    },
    {
     "speaker": "Glorio",
     "text": "¡Eis Shenron, solo hielo, nada de fuego! ¡Gomahra lo paga como ariete, pero Eis negocia consigo mismo antes que obedecer!",
     "art": "glorio"
    },
    {
     "speaker": "Panzy",
     "text": "¡Hielo que se alimenta de energía negativa! ¡Mis inventos están quemados de cortar anclas, así que hoy guío con la cabeza: no le deis rabia ni ataques enormes, que eso es lo que cobra!",
     "art": "panzy"
    },
    {
     "speaker": "Zuke",
     "text": "¡Eh, dragón! ¡El espectáculo era mío! ¡No me robes el público ni me congeles la ruta!",
     "note": "en SSJ, apartando a un civil del hielo",
     "art": "zuke"
    },
    {
     "speaker": "Korn",
     "text": "Esto no es honor. Esto es un rey usando bestias viejas porque no se fía de sus soldados. {hero}, flanco izquierdo. No por ti: por la ruta.",
     "note": "en SSJ, conteniendo el hielo con el cuerpo",
     "art": "korn"
    },
    {
     "speaker": "{hero}",
     "text": "¡Aceptado, Korn! ¡Zuke, el flanco! ¡Que Eis se muerda su propia cola sin cobrar la ruta!",
     "note": "en SSJ4, desviando el hielo hacia el cielo",
     "art": "hero-ssj4"
    }
   ]
  },
  {
   "title": "Escena 3 — Nasu, en el momento exacto",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Cuando Eis Shenron abrió la boca hacia la evacuación, Nasu cayó del cielo en SSJ, con la cola enroscada y la mirada firme de quien duda pero elige. No llegó como refuerzo permanente: llegó como aliada de un momento, que es su manera de ser libre.",
     "arts": [
      "eis-shenron",
      "nasu"
     ]
    },
    {
     "speaker": "Nasu",
     "text": "¡Saiyans libres, conmigo! ¡No por Gomahra, no por Hatchi, no por Morgana! ¡Por la gente de esa ruta!",
     "art": "nasu"
    },
    {
     "speaker": "Zuke",
     "text": "¡Nasu! ¿Vienes a salvarnos o a regañarnos?",
     "art": "zuke"
    },
    {
     "speaker": "Nasu",
     "text": "Las dos cosas, Zuke. Korn, tu honor vale más cuando protege. {hero}, ahora: el eco se alimenta de energía negativa, no le des rabia, dale un blanco vacío.",
     "art": "nasu"
    },
    {
     "speaker": "Narración",
     "text": "Entre {hero} en SSJ4, Nasu, Zuke y Korn, Eis Shenron calculó el precio: su marca de grieta-aguja se apagaba, Korn le había agrietado una escama y seguir peleando le costaba más energía negativa de la que Gomahra le había prometido. Se retiró por la grieta llevándose una escama cargada y dejando la ruta medio congelada y a Korn con el brazo entumecido por el hielo. No fue derrotado ni deshecho: cobró una parte, perdió otra y quedó como amenaza para cuando la puerta se abra. La ruta quedó a salvo. Zuke y Korn no se quedaron a celebrar.",
     "arts": [
      "hero-ssj4",
      "nasu",
      "zuke",
      "korn"
     ]
    },
    {
     "speaker": "Korn",
     "text": "Deuda aplazada, {hero}. No cancelada. Y que Gomahra sepa que los saiyans de Hatchi no son sus llaves. Eis quiso cobrar su hielo y Gomahra quiso usarlo como ariete: los horrores viejos acaban igual, usados por alguien con corona.",
     "art": "korn"
    },
    {
     "speaker": "Zuke",
     "text": "Y yo sigo sin ser Goku, por si alguien apuntaba. Soy Zuke. Que conste en el informe de Vorgath.",
     "art": "zuke"
    },
    {
     "speaker": "Nasu",
     "text": "Si la puerta se abre, llamadme con esto. No prometo quedarme. Prometo venir cuando importe. Es mi manera.",
     "note": "dejando una señal de ki en la ruta, antes de irse",
     "art": "nasu"
    },
    {
     "speaker": "{conyuge}",
     "text": "Es una buena manera, Nasu. Gracias.",
     "art": "yuna"
    }
   ]
  }
 ],
 "96": [
  {
   "title": "Escena 1 — Se cumple el plazo",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Día 3, anochecer. El cielo sobre el templo se marcó con el sello de Zakuro y los secuaces cruzaron de uno en uno por grietas-aguja, cada uno con su marca ardiendo y el coste de los días anteriores encima: Vorgath con el hombro vendado y sin estandarte, Sylthara con el ala herida, Brukk con la mano agrietada, Umbrak con la marca ya débil y Pyraxis con una sola espada pequeña. No descendió un ejército: descendió todo lo que las marcas podían pagar.",
     "arts": [
      "zakuro",
      "capitan-vorgath",
      "sylthara",
      "brukk"
     ]
    },
    {
     "speaker": "Capitán Vorgath",
     "text": "Plazo cumplido, mundo exterior: Día 1, Día 2 y este anochecer del Día 3. No entregasteis el consentimiento de las llaves. La reconquista empieza con lo que las marcas aguanten. Subordinado leal, sin odio personal: cumplid vosotros también vuestro papel y defended.",
     "art": "capitan-vorgath"
    },
    {
     "speaker": "Aka",
     "text": "Papel aceptado, capitán. Glacier, flanco izquierdo. Te vigilo.",
     "art": "aka"
    },
    {
     "speaker": "Glacier",
     "text": "Flanco izquierdo, vigilancia aceptada. Mi imperio no se entrega a un rey sin ojo y con prisa.",
     "art": "glacier"
    },
    {
     "speaker": "General Luno",
     "text": "Todas las grietas cantan a la vez. Mis antenas no dan para más: a partir de aquí, oigo la puerta, no cada sombra. Patrulla evacuando órbita. El suelo es vuestro.",
     "note": "por comunicador, antenas al límite",
     "art": "general-luno"
    },
    {
     "speaker": "Merus",
     "text": "Y el cielo tampoco puede resolverlo. Biru y yo evitaremos que esto se convierta en un agujero sin borde. Lo demás, como siempre, es vuestro.",
     "art": "merus"
    },
    {
     "speaker": "Biru",
     "text": "Qué rabia no poder destruir la puerta. Merus, apúntame otra queja contra la realidad. Y una comida para después.",
     "art": "biru"
    }
   ]
  },
  {
   "title": "Escena 2 — [FLASHBACK — sepia] Neva y el Tamagami",
   "flashback": true,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Neva, anciano namekiano del Reino Demoníaco, acariciaba la esfera de un Tamagami guardián mientras Arinsu y Degesu discutían planes de palacio.",
     "arts": [
      "tamagami-1",
      "arinsu",
      "degesu"
     ]
    },
    {
     "speaker": "Neva",
     "text": "Un Tamagami guarda una bola porque alguien le pidió que guardara, no porque la bola sea suya. Los reyes confunden guardar con poseer. Por eso caen, Gomah, Gomahra, todos con G y con prisa.",
     "note": "en el recuerdo"
    },
    {
     "speaker": "Arinsu",
     "text": "Viejo Neva, el reino necesita más que memoria. Necesita una creación y un ojo.",
     "note": "en el recuerdo",
     "art": "arinsu"
    },
    {
     "speaker": "Degesu",
     "text": "Y una salida discreta, por si la creación y el ojo salen mal. Yo siempre pienso en todo.",
     "note": "en el recuerdo",
     "art": "degesu"
    },
    {
     "speaker": "Narración",
     "text": "Vuelta a color. En el presente, un eco de Tamagami se alzó junto a la puerta, no como enemigo, sino como guardián que reconoce una llave mal usada.",
     "arts": [
      "tamagami-1"
     ]
    },
    {
     "speaker": "Panzy",
     "text": "¡Un Tamagami! ¡No ataca: está juzgando el rito! ¡Glorio, si el guardián no reconoce a Gomahra, el sello tiene una grieta legal!",
     "art": "panzy"
    },
    {
     "speaker": "Glorio",
     "text": "Zakuro lo sabe. Por eso necesita el «sí» libre de las tres llaves: Escaro por el exterior, Naraka por el reino namekiano y él mismo como Kaioshin Glind. Sin dos de esos consentimientos, cualquier puerta que fuerce nace inestable.",
     "art": "glorio"
    }
   ]
  },
  {
   "title": "Escena 3 — Naraka sostiene, Zakuro se quema",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "La pelea por el umbral fue breve y sucia: Vorgath, Sylthara, Brukk, Umbrak y Pyraxis aguantaron lo que sus marcas les dejaban aguantar, y cuando las marcas empezaron a apagarse retrocedieron hacia la puerta torcida, dejando el rito en manos de Zakuro."
    },
    {
     "speaker": "Zakuro",
     "text": "Naraka. Hermano mayor de Nailo, hijo del reino que se quedó. Pon la mano en el rito y di «sí» como llave del reino. Escaro, guardián, di «sí» como llave del exterior. Con vuestros dos consentimientos y el mío, la Puerta Mayor se abre estable. Sin ellos, lo que haga hoy me quemará el ki y aun así no dejará pasar a Gomahra.",
     "art": "zakuro"
    },
    {
     "speaker": "Escaro",
     "text": "Guardar no es poseer, Zakuro. Neva lo sabía, Dende lo sabía. Mi consentimiento no es para una reconquista: no reconozco tu puerta. Reconozco a personas que huyen por esa ruta.",
     "art": "escaro"
    },
    {
     "speaker": "Naraka",
     "text": "En el Día 2 me negué a secuestrar a Escaro y me aparté. Eso fue negarme. Hoy no me aparto.",
     "art": "naraka"
    },
    {
     "speaker": "Narración",
     "text": "El rito forzado empezó a torcerse y una lengua de luz oscura cayó hacia la ruta de evacuación, justo donde Nailo cubría a Escaro. Naraka no retiró la mano esta vez: se interpuso, puso la palma en el sello al revés y consintió una sola cosa, en voz alta para que el rito no pudiera torcerla: contener, no abrir.",
     "arts": [
      "nailo",
      "escaro",
      "naraka"
     ]
    },
    {
     "speaker": "Naraka",
     "text": "¡Escuchadme, rito y reino! ¡Consiento ser cerradura para que esta puerta no se coma la ruta! ¡No consiento abrirla para Gomahra ni para su ejército! ¡Nailo, saca a Escaro de aquí! ¡Esto lo pago yo, que para eso soy el hermano mayor!",
     "note": "con la marca quemándole el antebrazo hasta el codo",
     "art": "naraka"
    },
    {
     "speaker": "Nailo",
     "text": "¡Naraka! ¡Tu brazo…!",
     "art": "nailo"
    },
    {
     "speaker": "Naraka",
     "text": "¡Mi brazo, mi elección! ¡Por una vez no soy la llave que Zakuro gira: soy la mano que se quema para que mi hermano viva!",
     "art": "naraka"
    },
    {
     "speaker": "Zakuro",
     "text": "Entonces lo fuerzo yo. Que conste el precio y que conste la causa: sin las tres llaves consentidas, mi ki paga la diferencia y la puerta nace inestable. Nadie es material de puerta; el Kaioshin es el combustible. Gomahra: no eres mi dueño. Eres mi rey, y hoy mi rey se queda al otro lado.",
     "note": "con el pelo largo perdiendo color mechón a mechón y grietas de luz subiéndole por las manos",
     "art": "zakuro"
    },
    {
     "speaker": "Narración",
     "text": "La Puerta Mayor se abrió torcida, pulsando como un corazón enfermo. La sombra enorme de Gomahra avanzó hacia el umbral —frente vacía, sin Tercer Ojo que brillara ni se entreabriera, porque todavía no lo tiene— y la puerta lo cortó: el borde inestable le cercenó la sombra por la mitad y lo arrojó de vuelta al Reino Demoníaco. Detrás de él, el ejército no pudo ni acercarse; solo los secuaces ya marcados aguantaban en el exterior, con sus marcas apagándose.",
     "arts": [
      "gomahra"
     ]
    },
    {
     "speaker": "Gomahra",
     "text": "¡Zakuro! ¡Me has abierto una puerta que me rechaza! ¡Naraka, traidor! ¡Vorgath, aguantad el umbral!",
     "note": "desde el otro lado, furioso y cortado por su propia puerta",
     "art": "gomahra"
    },
    {
     "speaker": "Zakuro",
     "text": "Os he abierto lo único que se puede abrir sin llaves consentidas, Majestad: una herida. Las llaves no eran prescindibles. Eran la diferencia entre una puerta y esto.",
     "note": "de rodillas, con las manos agrietadas y el ki quemado a la vista",
     "art": "zakuro"
    }
   ]
  },
  {
   "title": "Escena 4 — Aguantar la puerta",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "La puerta demoníaca quedó abierta como una boca de piedra y luz oscura, inestable y pulsando por ventanas cortas. No entró un ejército entero ni Gomahra: aguantaron los secuaces marcados, el viento del reino y la certeza de que ya no había vuelta a la paz de antes. Los héroes no cerraron la puerta; aguantaron la evacuación y leyeron sus pulsos, que era la victoria posible.",
     "arts": [
      "gomahra"
     ]
    },
    {
     "speaker": "{hero}",
     "text": "¡En equipo, por frentes! ¡{conyuge}, ruta! ¡Saito, con tu madre y Kameshi! ¡Nailo, Escaro, sello parcial! ¡Glacier, hielo en el borde! ¡Glorio, Panzy, guiadnos por los pulsos de la puerta!",
     "note": "en SSJ4 dominado, sin divinidad, con Daikon a un lado",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Daikon",
     "text": "Bien, {hero}. Yo soy abuelo de Saito por elección, no por sangre, y esto es lo que la elección significa: gente a la que no dejas atrás. Ni siquiera a un hermano demoníaco que hoy se quema por el suyo.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "{conyuge}",
     "text": "¡Ruta libre! ¡Saito, cabeza fría: destello solo para proteger y sin forzarlo, que fuera de la Sala no se sostiene! ¡Proteger primero! ¡Y yo a la ruta, que mi frente es la gente, no el jefe de la puerta!",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "¡Protejo, mamá! ¡{padre}, la puerta no se cierra!",
     "note": "con un destello breve e inestable que aguantó una barrera pequeña unos segundos y se apagó, mientras Kameshi cubría el hueco",
     "art": "nino-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Lo sé, hijo. Hoy no se cierra. Hoy se aguanta, y en la próxima ventana estable cruzamos nosotros, guiados por Glorio y Panzy.",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Nasu",
     "text": "Señal recibida, {hero}. Cuando crucéis, llamadme. Vendré cuando importe.",
     "note": "voz a través de su señal de ki, desde lejos",
     "art": "nasu"
    },
    {
     "speaker": "Capitán Vorgath",
     "text": "Puerta inestable abierta, Majestad, y vos cortado al otro lado. Los marcados aguantamos lo que duren las marcas. Mundo exterior: la reconquista ha empezado mal y aun así ha empezado. Defendedla bien; un reino entero espera una puerta de verdad.",
     "note": "desde el umbral, con el hombro vendado e inclinando la cabeza con respeto de soldado",
     "art": "capitan-vorgath"
    },
    {
     "speaker": "Narración",
     "text": "Narración final del arco: La puerta quedó abierta e inestable sobre el templo, pulsando por ventanas cortas, con Gomahra cortado al otro lado y todavía sin Tercer Ojo. Zakuro pagaba el rito forzado con el ki quemado, las manos agrietadas y el pelo blanqueado; Naraka, con el antebrazo marcado hasta el codo, quedaba entre dos mundos habiendo protegido activamente a su hermano; Glacier aguantaba un flanco sin perdón; Glorio y Panzy ya trazaban la ruta de vuelta por los pulsos; y {hero}, en SSJ4 y sin ki divino, miraba el umbral con su familia detrás. El Reino Demoníaco no había podido meter a su ejército ni a su rey. Y la respuesta sería entrar nosotros.",
     "arts": [
      "gomahra",
      "zakuro",
      "naraka",
      "glacier"
     ]
    },
    {
     "speaker": "Narración",
     "text": "# Dragon Ball: La Última Leyenda — Saga 2"
    },
    {
     "speaker": "Narración",
     "text": "## ARCO 4 — El Reino Demoníaco (capítulos 97-108)"
    },
    {
     "speaker": "Niveles recomendados",
     "text": "91-102, uno por capítulo. Dificultad: niveles parejos siempre; enemigos normales al nivel recomendado o ±1-2, jefes como máximo +2/+3 y con compensación (aliado de apoyo, objetivo de supervivencia, debilidad explotable o transformación desbloqueada en ese capítulo). Nunca enemigos cinco o diez niveles por encima."
    },
    {
     "speaker": "Tokens de género (solo para {hero})",
     "text": "`{hero}` nombre elegido; `{art}` el o la; `{pron}` él o ella; `{hijo}` hijo o hija; `{ultimo}` el último o la última; `{cansado}`, `{solo}`, `{preparado}`, `{mismo}`, `{padre}` papá/mami según la elección de {hero} ({conyuge} es mamá). Nunca se aplican a terceros (Gomah, Gomahra, Daikon, Umbrak, Vegeta, Saito u otros llevan su género fijo o una fórmula neutra) ni implican parentesco biológico. En pantalla nunca aparece una barra de género: aparece la palabra que toca."
    },
    {
     "speaker": "Geografía fija de los tres mundos",
     "text": "Primer Mundo (arriba): palacio y capital de Gomahra, canales de palacio y aduana principal de Warp-sama. Segundo Mundo (en medio): aldeas y ciudad namekianas demoníacas y templo Glind. Tercer Mundo (abajo): Tamagami de guardia y cripta del Tercer Ojo. Cada cambio de mundo se nombra en escena (grieta, Warp-sama o compuerta de canales) y tiene un coste visible: sellar la vuelta, quemar una ruta, alertar una aduana, dañar la nave/invento o cerrar el paso tras el grupo; nadie aparece en otro mundo sin viaje."
    },
    {
     "speaker": "Marca de Neva, ley de firma Glind y puerta que sostiene",
     "text": "Neva dejó su marca en los Tamagami y en las puertas mayores para que no respondieran a un rey ni a una sangre, sino a quien las sostiene y asume el coste. La ley de firma Glind exige que un Glind del Reino firme/sostenga la puerta con su ki; la firma es personal, no transferible, y si se fuerza consume y petrifica a quien firma. Shin nació Glind como Nahare, pero al marcharse y ser Kaioshin del exterior dejó de ser Glind del Reino a efectos de esa ley: su firma ya no vale aquí y no puede firmar en lugar de Zakuro (sembrado en el cap. 98; la frase plena puede llegar en el Arco 5). Una «marca elegida» nace cuando alguien se interpone y sostiene una puerta por otros; la puerta responde a ese acto de sostener, no a la genética."
    },
    {
     "speaker": "Centro Daima, espejo GT",
     "text": "este arco se apoya sobre todo en Dragon Ball Daima y su Reino Demoníaco —los tres mundos demoníacos, Warp-sama como transporte entre ellos, los Tamagami y las bolas de dragón demoníacas de Neva —guardianes, no creadores de los dragones malignos de GT, que nacen de la energía negativa acumulada en las bolas del exterior—, el origen Glind de Shin/Nahare, Arinsu y Degesu, y el Tercer Ojo de Gomah como precedente del de Gomahra— y usa GT como espejo: el SSJ4 de Goku y su Limit Breaker, y villanos de otro universo (Baby, Super 17 y los dragones malignos) como fuerzas aliadas de Gomahra con motivos propios, no como cameos. Glorio y Panzy vuelven para ayudar como guías de los mundos demoníacos. Zakuro y Naraka tienen arcos propios de peso: el Glind que se quedó y el namekiano que se quedó, dos caras del mismo abandono."
    }
   ]
  }
 ],
 "97": [
  {
   "title": "Escena 1 — La grieta que respira",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "La grieta colgaba sobre el valle como una herida cosida con luz violeta. Cada pocos segundos se abría un poco más, y de dentro salía un viento que olía a azufre y a lluvia vieja. Las antenas de Luno vibraban sin parar.",
     "arts": [
      "general-luno"
     ]
    },
    {
     "speaker": "Luno",
     "text": "No es una rotura natural. Alguien la está sujetando desde el otro lado, como quien mantiene una puerta abierta con el pie. Si no la cerramos desde dentro, en dos días cabrá una flota.",
     "art": "general-luno"
    },
    {
     "speaker": "Kameshi",
     "text": "¿Y cerrarla desde aquí, a puñetazos, como hace la Escuela Tortuga con todo?",
     "art": "kameshi"
    },
    {
     "speaker": "Escaro",
     "text": "Las bolas de la Tierra no responden a este cielo, Kameshi. Lo que hay al otro lado no es otro planeta: es otro reino. Mi sanación servirá allí, pero mi autoridad como Dios de la Tierra, no.",
     "art": "escaro"
    },
    {
     "speaker": "Aka",
     "text": "Entonces entramos, encontramos a quien sujeta la puerta y le rompemos el pie. Plan sencillo. Me gusta.",
     "art": "aka"
    },
    {
     "speaker": "{conyuge}",
     "text": "Voy.",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "{conyuge}…",
     "art": "hero-ssj4"
    },
    {
     "speaker": "{conyuge}",
     "text": "No me mires así. No soy la pareja que se queda mirando el cielo con una taza en la mano. Soy luchadora profesional, he peleado en torneos contra gente que respiraba fuego, y ese demonio de la semana pasada casi se lleva a mi hijo. Voy.",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "Yo también.",
     "art": "nino-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Tú no.",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Saito",
     "text": "¡{padre}!",
     "art": "nino-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Escúchame. No es que no confíe en ti. Es que si algo sale mal al otro lado, necesito saber que tú estás a salvo.",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Saito",
     "text": "Eso es lo que decís siempre los adultos cuando queréis pelear solos. Mamá me enseñó a caer sin romperme y tú me enseñaste el Super Saiyan en la Sala del Espacio y el Tiempo. ¿Para qué, si luego me dejáis en casa?",
     "art": "nino-saito"
    },
    {
     "speaker": "Daikon",
     "text": "El muchacho tiene razón en una cosa, {hero}. Entrenar a alguien y luego esconderlo es enseñarle que su fuerza es un adorno.",
     "note": "sereno",
     "art": "daikon-purificado"
    },
    {
     "speaker": "{hero}",
     "text": "Daikon, es mi hijo.",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Daikon",
     "text": "Y mi {nieto} de elección. Y {art} {saiyan}. Los saiyans no se quedan mirando la puerta por la que se va su familia. Se les enseña a cruzarla con cabeza, que es distinto.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "{conyuge}",
     "text": "Con cabeza, ¿oído? Nada de lanzarte el primero. Nada de héroe de torneo.",
     "note": "a Saito",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "Vale. Con cabeza.",
     "art": "nino-saito"
    },
    {
     "speaker": "Aka",
     "text": "Precioso. Familia unida. Ahora, el elefante frío de la sala: Glacier.",
     "art": "aka"
    },
    {
     "speaker": "Glacier",
     "text": "He conquistado mundos con puertas peores. Conozco cómo piensa un rey que quiere salir de su reino, porque yo quise salir del mío a base de listas. Si Gomahra ensancha la grieta, tendrá aduanas, patrullas y un capitán esperando. Puedo leer ese mapa.",
     "art": "glacier"
    },
    {
     "speaker": "Lapis",
     "text": "Lo vigilo yo. Si se desvía un metro de la formación, lo registro. Si se desvía dos, lo detengo.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "Y yo vigilo a Lapis, que a veces se le olvida que vigilar no es lo mismo que disparar.",
     "art": "rudo"
    },
    {
     "speaker": "Aka",
     "text": "Que conste que no confío en ti, Glacier.",
     "art": "aka"
    },
    {
     "speaker": "Glacier",
     "text": "Constará. Lapis lo apunta todo, según tengo entendido.",
     "art": "glacier"
    }
   ]
  },
  {
   "title": "Escena 2 — Merus y Biru no cruzan",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Antes del cruce, el cielo se partió de otra manera, limpia y silenciosa, y bajaron Merus y Biru. Biru miró la grieta como un niño mira un charco: con ganas de saltar dentro.",
     "arts": [
      "merus",
      "biru"
     ]
    },
    {
     "speaker": "Biru",
     "text": "¡Eso huele a demonio! ¿Puedo destruirlo? Un toquecito. Nadie lo echaría de menos.",
     "art": "biru"
    },
    {
     "speaker": "Merus",
     "text": "No, señor Biru.",
     "art": "merus"
    },
    {
     "speaker": "Biru",
     "text": "¡Merus! Whis me dejaba mirar al menos.",
     "art": "biru"
    },
    {
     "speaker": "Merus",
     "text": "Whis le vigilaba entonces y me encargó hacerme cargo de usted. Mi encargo incluye que no destruya un reino entero porque le aburre la tarde. El Reino Demoníaco está fuera de su jurisdicción y, si un dios destructor interviene, el equilibrio que mantiene cerradas las demás puertas se rompe. Habría más grietas, no menos.",
     "art": "merus"
    },
    {
     "speaker": "{hero}",
     "text": "¿Entonces no podéis ayudarnos?",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Merus",
     "text": "Puedo advertiros, {hero}. Y puedo deciros esto: lo que Gomahra busca no es solo salir. Es recuperar algo que su bisabuelo perdió. Cuando lo tenga, no peleéis contra su fuerza: peleéis contra su prisa. Los reyes con prisa cometen errores.",
     "art": "merus"
    },
    {
     "speaker": "Biru",
     "text": "Bah. Pues no tardéis. Si os matan, me aburriré muchísimo y eso sí que es un problema cósmico.",
     "note": "chulesco, cruzado de brazos",
     "art": "biru"
    },
    {
     "speaker": "Kai",
     "text": "Qué bonito. Un dios destructor nos desea suerte a su manera.",
     "art": "kaito"
    },
    {
     "speaker": "Kameshi",
     "text": "A mí me ha llegado al alma. Casi lloro. Casi.",
     "art": "kameshi"
    }
   ]
  },
  {
   "title": "Escena 3 — La aduana de Vorgath",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Cruzaron en fila de la Tierra al Tercer Mundo Demoníaco, con Luno marcando el ritmo de la grieta y Escaro cerrando la marcha con las manos listas para sanar. Al otro lado no había cielo: había un techo de nubes rojas, islas flotantes unidas por puentes de hueso, la silueta lejana de un Tamagami de guardia junto a la cripta del Tercer Ojo y un puesto de control con estandartes negros. El Capitán Vorgath, subordinado de Gomahra, les esperaba con una patrulla y una sonrisa de funcionario.",
     "arts": [
      "general-luno",
      "escaro",
      "tamagami-1",
      "capitan-vorgath"
     ]
    },
    {
     "speaker": "Capitán Vorgath",
     "text": "Alto. Nombre, reino de origen y motivo de la visita. El Reino Demoníaco agradece vuestra cooperación antes de arrestaros.",
     "art": "capitan-vorgath"
    },
    {
     "speaker": "Aka",
     "text": "Motivo: cerrar vuestra puerta.",
     "art": "aka"
    },
    {
     "speaker": "Capitán Vorgath",
     "text": "Entonces sois contrabando. — (desenvaina) — Sylthara, avisa a palacio en el Primer Mundo. Que Warp-sama cierre su aduana. Tenemos visitas del exterior. Y traen al saiyan.",
     "art": "capitan-vorgath"
    },
    {
     "speaker": "Sylthara",
     "text": "Ya voy, capitán. Subo a palacio por Warp-sama, que conste el viaje y el coste. No los rompas todos antes de que vuelva.",
     "note": "voz desde lo alto, alas desplegadas, cruzando por la grieta-aguja marcada hacia la aduana de Warp-sama para subir Tercer Mundo → Primer Mundo; la marca le quema el ala y le pone tiempo límite",
     "art": "sylthara"
    },
    {
     "speaker": "Glacier",
     "text": "Patrulla en abanico, capitán al centro, arqueros en las islas. Es una aduana, no un ejército. Quieren medirnos.",
     "note": "en voz baja",
     "art": "glacier"
    },
    {
     "speaker": "{hero}",
     "text": "Pues que midan. ¡Todos, formación! Saito, con tu madre. Nailo, Escaro, cubrid a Luno: si perdemos las antenas, perdemos el camino de vuelta.",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Nailo",
     "text": "Entendido. Escaro, a mi izquierda. Tu ki sanador es un faro aquí dentro; no te alejes.",
     "art": "nailo"
    },
    {
     "speaker": "Escaro",
     "text": "No pensaba hacerlo. Este lugar me pone la piel verde de gallina, y ya la tengo verde.",
     "art": "escaro"
    },
    {
     "speaker": "Capitán Vorgath",
     "text": "¡Por el Rey Supremo Gomahra! ¡Que nadie vuelva a cruzar esa puerta!",
     "art": "capitan-vorgath"
    }
   ]
  },
  {
   "title": "Escena 4 — Dentro",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "La patrulla de Vorgath no pudo con ellos: Brukk y Sylthara cubrieron la retirada de su capitán y la grieta se los tragó antes de cerrarse. La grieta se cerró tras ellos con un sonido de cristal roto al revés. La Tierra quedó al otro lado, inalcanzable hasta encontrar otra puerta. El Reino Demoníaco se desplegó ante el grupo: tres mundos apilados —abajo el Tercer Mundo, donde estaban, con su Tamagami y la cripta del Ojo; en medio el Segundo, de aldeas namekianas y templo Glind; arriba el Primer Mundo, con palacio, canales y aduana de Warp-sama— y, muy lejos sobre ellos, la capital coronada por un ojo de piedra.",
     "arts": [
      "tamagami-1"
     ]
    },
    {
     "speaker": "Luno",
     "text": "Puerta sellada. Respirad. Ahora viene lo difícil: encontrar la puerta de Gomahra antes de que él encuentre la suya.",
     "art": "general-luno"
    },
    {
     "speaker": "{conyuge}",
     "text": "Ese ojo de piedra… nos está mirando, ¿verdad?",
     "note": "mirando hacia arriba, a la capital del Primer Mundo",
     "art": "yuna"
    },
    {
     "speaker": "Daikon",
     "text": "Nos está recordando. Este reino recuerda a todos los que entran. Y cobra por salir.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Voz joven",
     "text": "¡Eh! ¡Vosotros! ¡Los del exterior! ¡No os quedéis ahí parados, que Vorgath tiene más patrullas!",
     "note": "desde un pez volador enorme que desciende entre las islas"
    },
    {
     "speaker": "Narración",
     "text": "El pez se posó con un chapoteo imposible y de él bajaron dos figuras ya conocidas del grupo: Glorio, piloto y pistolero de pocas palabras, y Panzy, la joven majin inventora, con su gorra y una caja de herramientas más grande que ella. Habían ayudado una vez a Goku y a los suyos cuando Gomah quiso hacerse con el Tercer Ojo. Ahora volvían a ayudar, porque Gomahra estaba repitiendo la historia de su bisabuelo con peores modales.",
     "arts": [
      "glorio",
      "panzy",
      "goku",
      "gomahra"
     ]
    },
    {
     "speaker": "Panzy",
     "text": "¡Hola otra vez! Soy Panzy, vuestra guía, y él es Glorio. ¿Habéis cerrado la grieta tras vosotros? ¡Qué bien! Gomahra lleva meses abriendo puertas como quien abre ventanas.",
     "art": "panzy"
    },
    {
     "speaker": "Glorio",
     "text": "Subid. Warp-sama ya no responde a cualquiera: Gomahra ha puesto aduanas en cada mundo. Estáis en el Tercer Mundo, el de abajo, el del Tamagami y la cripta del Ojo. El viaje que toca es Tercer Mundo → Segundo Mundo, y tiene coste: Warp-sama nos dejará pasar porque me reconoce, pero la aduana registrará el paso y Gomahra sabrá que subimos. Sin guía, no salís de aquí.",
     "art": "glorio"
    },
    {
     "speaker": "Kameshi",
     "text": "¿Warp-sama? ¿Es un señor? ¿Se le saluda? ¿Se le da propina?",
     "art": "kameshi"
    },
    {
     "speaker": "Panzy",
     "text": "Warp-sama es el pez gigante que lleva a la gente entre los mundos demoníacos. Antes bastaba con pedirlo. Ahora hay que convencerle… o conocer los atajos. Yo conozco los atajos. ¡Y tengo inventos!",
     "note": "riendo",
     "art": "panzy"
    },
    {
     "speaker": "Aka",
     "text": "¿Por qué seguís ayudándonos ahora que ya estamos dentro?",
     "art": "aka"
    },
    {
     "speaker": "Glorio",
     "text": "Ya os avisé en el templo de lo que preparaba Gomahra, y la historia se está repitiendo como cuando Goku cruzó estos mundos contra Gomah. Esta vez quiero estar en el lado correcto hasta el final.",
     "art": "glorio"
    },
    {
     "speaker": "{hero}",
     "text": "Entonces guíanos, Glorio. Y gracias.",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Panzy",
     "text": "¡De nada! Primera parada: el Segundo Mundo, el de las aldeas namekianas y el templo Glind. Agarraos: Warp-sama cobra el viaje en susto y en que ya no podremos bajar sin que la aduana nos vea. Pero ojo, que entre mundo y mundo hay cosas peores que patrullas. Gomahra ha traído… invitados. De un universo donde los saiyans tienen cola y los dragones se vuelven malos.",
     "art": "panzy"
    }
   ]
  }
 ],
 "98": [
  {
   "title": "Escena 1 — Símbolos que no deberían estar aquí",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Warp-sama los dejó en el Segundo Mundo y se alejó antes de que la patrulla de la aduana llegara a contarlos: ese fue el coste del viaje, quedar registrados y sin bajada discreta al Tercer Mundo. El templo Glind seguía en pie, pero torcido, como si dos mundos hubieran tirado de él. En las paredes había espirales namekianas, cuencos para agua y el relieve de una estatua sin cabeza con las manos en posición de sanar. Escaro tocó la piedra y se le escapó el aire.",
     "arts": [
      "escaro"
     ]
    },
    {
     "speaker": "Panzy",
     "text": "¡Mirad el relieve! Es un Tamagami. Neva, el namekiano más viejo del Reino Demoníaco, creó a los Tamagami para guardar las bolas de dragón demoníacas y dejó en ellos su marca. Solo quien vencía al Tamagami podía pedir un deseo. Gomahra los ha despertado otra vez, pero no para guardar las bolas: para guardar las puertas. Y ojo: la marca de Neva no reconoce sangre ni coronas; reconoce a quien sostiene la puerta y paga el coste.",
     "note": "señalando un relieve de un dragón dormido",
     "art": "panzy"
    },
    {
     "speaker": "Escaro",
     "text": "Esto es nuestro. Esto es… de antes de Namek. Los cuencos, la espiral de las tres lunas… En la Atalaya hay un dibujo así, en un muro que nadie sabe leer.",
     "art": "escaro"
    },
    {
     "speaker": "Nailo",
     "text": "Mi abuelo decía que los namekianos no nacimos en Namek: llegamos a Namek. Yo pensaba que era una metáfora de anciano.",
     "art": "nailo"
    },
    {
     "speaker": "Luno",
     "text": "No lo era. La Patrulla Galáctica tiene registros sellados: el éxodo namekiano fue en una era remotísima, mucho antes de la generación de Shin. Salieron del Reino Demoníaco huyendo de los reyes demoníacos y se llevaron el arte de crear bolas de dragón. Los que se quedaron aquí… cambiaron. O les cambiaron. No mezclemos eras: este templo guarda capas de tiempos distintos.",
     "art": "general-luno"
    },
    {
     "speaker": "Kai",
     "text": "¿Y los Kaioshin? ¿También?",
     "art": "kaito"
    },
    {
     "speaker": "Daikon",
     "text": "Los Glind nacen en este reino, de los árboles glind. De ahí salen los que luego son Kaioshin en el exterior. Shin, Kibito… empezaron aquí dentro, sí, pero en su propia generación, no en la del éxodo namekiano. Y al marcharse dejaron de contar como Glind del Reino para la ley de firma: por eso Shin ya no puede firmar una puerta de aquí, aunque naciera Glind.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Aka",
     "text": "Espera. ¿Los dioses que vigilan el universo nacen en el Reino Demoníaco?",
     "art": "aka"
    },
    {
     "speaker": "Kameshi",
     "text": "Eso explica muchas cosas de la burocracia celestial, la verdad.",
     "art": "kameshi"
    }
   ]
  },
  {
   "title": "Escena 2 — [FLASHBACK] Shin y Kibito",
   "flashback": true,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Nahare, al que fuera llamarán Shin, mira un árbol glind cargado de frutos dorados junto al templo del Segundo Mundo. En el eco se oyen Kibito y un anciano Glind: algunos frutos dan Kaioshin y los elegidos deberán marcharse al exterior para siempre, a vigilar universos que no son el suyo, perdiendo con ello su firma de Glind del Reino.",
     "arts": [
      "shin-adulto"
     ]
    },
    {
     "speaker": "Kibito joven",
     "text": "¿Y si no quiero marcharme? Este es mi hogar."
    },
    {
     "speaker": "Anciano Glind",
     "text": "El exterior necesita guardianes, Kibito. Es un honor."
    },
    {
     "speaker": "Shin joven",
     "text": "¿Un honor que no se puede rechazar no es una orden con flores?"
    },
    {
     "speaker": "Anciano Glind",
     "text": "Cuidado, Nahare. Los Glind que preguntan demasiado acaban… quedándose. Y los que se quedan, sirven a los reyes demoníacos y conservan la firma que las puertas exigen. Los que se van serán dioses fuera, pero aquí su firma caducará."
    },
    {
     "speaker": "Kibito joven",
     "text": "Entonces serviremos fuera. Al menos fuera nos llamarán dioses.",
     "note": "en voz baja"
    },
    {
     "speaker": "Shin joven",
     "text": "Nos llamarán dioses y nos pedirán que no toquemos nada. Ya lo verás, Kibito. Seremos guardianes de una casa en la que no podemos vivir."
    },
    {
     "speaker": "Arinsu joven",
     "text": "Qué dramático eres, Nahare. Ah, perdón: aquí dentro todavía eres Nahare, ¿no? Fuera te llamarán Shin, Kaioshin del Universo 7. Suena importante. Casi compensa no poder volver.",
     "note": "apareciendo entre los árboles, elegante y ambiciosa ya entonces"
    },
    {
     "speaker": "Shin joven",
     "text": "Arinsu. Tú y Degesu también sois Glind. ¿No os da rabia que nos repartan como semillas?"
    },
    {
     "speaker": "Degesu joven",
     "text": "A mí me da igual servir aquí o allí, hermano. Lo importante es estar cerca del poder. Algún rey demoníaco acabará ofreciéndome un puesto en su corte, sea quien sea el que se siente en el trono. ¿Para qué quiero un universo si puedo tener un despacho?",
     "note": "encogiéndose de hombros, servil"
    },
    {
     "speaker": "Arinsu joven",
     "text": "Yo quiero más que un despacho, Degesu. Quiero que los Glind dejemos de ser la servidumbre de los dioses y de los reyes. Si para eso hay que usar a un rey demoníaco, se usa al rey que toque. Y si algún día hay que crear un majin nuevo, se creará. Todavía no: primero, paciencia."
    },
    {
     "speaker": "Kibito joven",
     "text": "Eso suena a traición, Arinsu."
    },
    {
     "speaker": "Arinsu joven",
     "text": "Suena a ambición, Kibito. La traición es lo que dirán los que pierdan.",
     "note": "sonriendo"
    }
   ]
  },
  {
   "title": "Escena 2 — [FLASHBACK] Shin y Kibito",
   "flashback": false,
   "lines": [
    {
     "speaker": "Nailo",
     "text": "Así que mi pueblo huyó y el de Shin fue enviado. Y los que se quedaron…",
     "art": "nailo"
    },
    {
     "speaker": "Zakuro",
     "text": "Los que nos quedamos aprendimos a servir a reyes para no morir. Buenas tardes, herederos de los que se fueron.",
     "note": "voz, desde la sombra del templo, sin mostrarse",
     "art": "zakuro"
    }
   ]
  },
  {
   "title": "Escena 3 — La voz de Zakuro",
   "flashback": false,
   "lines": [
    {
     "speaker": "{hero}",
     "text": "Zakuro. Muéstrate.",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Zakuro",
     "text": "Zakuro, Kaioshin Glind del Reino Demoníaco, como ya sabéis. Un título precioso para decir «el Glind que no fue elegido». Nahare y Kibito se marcharon a ser dioses; fuera él es Shin y ya no puede firmar aquí, porque dejó de ser Glind del Reino. Yo me quedé, conservé la firma… y a ser útil. Gomahra me prometió que cuando el Reino Demoníaco reclame el exterior, los Glind dejaremos de ser sirvientes de reyes y de universos ajenos. Seremos libres.",
     "note": "voz",
     "art": "zakuro"
    },
    {
     "speaker": "Escaro",
     "text": "¿Libres conquistando la Tierra? Eso no es libertad, Zakuro. Es cambiar de amo.",
     "art": "escaro"
    },
    {
     "speaker": "Zakuro",
     "text": "Tú eres Dios de la Tierra, ¿verdad, Escaro? Un namekiano cuidando un planeta que no es el suyo, sanando a saiyans y humanos, guardando bolas que otros usan. Dime, ¿alguna vez te han preguntado si querías ese puesto? ¿O te lo dieron como a Kibito, con flores?",
     "note": "voz, con una calma que duele",
     "art": "zakuro"
    },
    {
     "speaker": "Escaro",
     "text": "Me lo dieron. Y lo acepté. Hay una diferencia, aunque a veces me cueste verla.",
     "note": "tras una pausa",
     "art": "escaro"
    },
    {
     "speaker": "Zakuro",
     "text": "Esa diferencia es mi vida entera, sanador. No me juzgues hasta haber vivido desde aquella generación mirando la puerta por la que se fueron los tuyos.",
     "note": "voz",
     "art": "zakuro"
    },
    {
     "speaker": "Daikon",
     "text": "Zakuro. Gomahra no libera a nadie. Los reyes demoníacos usan a los Glind como llaves y luego las tiran.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Zakuro",
     "text": "Puede. Pero es la primera llave que me ofrecen desde que Nahare y Kibito se fueron, Daikon. Y tú, que fuiste usado por Morgana, deberías entender lo que se siente cuando por fin alguien te dice «ven, tú importas», aunque mienta.",
     "note": "voz",
     "art": "zakuro"
    },
    {
     "speaker": "Narración",
     "text": "Silencio. Daikon no responde. La voz se retira como se retira la marea.",
     "arts": [
      "daikon-purificado"
     ]
    }
   ]
  },
  {
   "title": "Escena 4 — El mapa de Luno",
   "flashback": false,
   "lines": [
    {
     "speaker": "Luno",
     "text": "Tengo el mapa del Segundo Mundo, donde estamos: templo Glind aquí, aldeas y ciudad namekiana cerca. La capital y el palacio están arriba, en el Primer Mundo, tras la aduana de Warp-sama y los canales de palacio. Antes de subir hay una firma de ki que se parece a la tuya, Nailo. Mucho.",
     "art": "general-luno"
    },
    {
     "speaker": "Nailo",
     "text": "¿A la mía?",
     "art": "nailo"
    },
    {
     "speaker": "Luno",
     "text": "Como un eco. O como un hermano.",
     "art": "general-luno"
    }
   ]
  }
 ],
 "99": [
  {
   "title": "Escena 1 — La ciudad que Namek olvidó",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "La ciudad namekiana demoníaca tenía casas de cúpula como las de Namek, pero de piedra negra, y canales de agua violeta donde los niños pescaban peces con tres ojos. Los habitantes miraron a Nailo y a Escaro como se mira a un espejo que devuelve la imagen equivocada.",
     "arts": [
      "nailo",
      "escaro"
     ]
    },
    {
     "speaker": "Kameshi",
     "text": "Esto es Namek con la luz apagada.",
     "art": "kameshi"
    },
    {
     "speaker": "Escaro",
     "text": "Es Namek antes de Namek, Kameshi. Y me da miedo lo mucho que se parece a casa.",
     "art": "escaro"
    },
    {
     "speaker": "Naraka",
     "text": "Porque es casa, sanador. La vuestra es la copia que huyó. — (mirando a Nailo) — Tú. Tienes la cara de nuestro patriarca y el ki de la aldea que nos parió en huevos; los namekianos no tenemos madre, y tú lo sabes. Eres Nailo.",
     "note": "saliendo de la casa mayor, alto, de piel verde oscura y marcas demoníacas",
     "art": "naraka"
    },
    {
     "speaker": "Nailo",
     "text": "Naraka. Después de la puerta, ¿vuelves a fingir que no me conoces?",
     "art": "nailo"
    },
    {
     "speaker": "Naraka",
     "text": "Porque soy tu hermano mayor, Nailo, y ni quemarme el brazo por ti en la puerta borra lo que heredé aquí. No viví el éxodo de los antepasados, Nailo: heredé esta guardia de los que se quedaron en el Segundo Mundo, como tú heredaste tu título fuera. Llevo toda mi vida guardando esta ciudad para que, cuando volvierais, hubiera algo a lo que volver. Y volvéis con saiyans y androides, a pelear contra el rey que nos dejó vivir.",
     "art": "naraka"
    },
    {
     "speaker": "Glorio",
     "text": "Naraka desciende de la línea de Neva, el creador de los Tamagami. Por eso Gomahra le teme y le paga a la vez: si Naraka apela a la marca de Neva y el Tamagami que Gomahra ha traído a vigilar la ciudad recuerda para qué fue creado, ni su ojo le salva.",
     "note": "en voz baja",
     "art": "glorio"
    },
    {
     "speaker": "Naraka",
     "text": "Neva creó a los Tamagami y les dejó su marca para que nadie abusara de las bolas ni de las puertas: responden a quien sostiene, no a quien manda. Yo heredé esa tarea sin pedirla, como tú heredaste tu título, Nailo. La diferencia es que a ti te aplauden por ello y a mí me llaman demonio.",
     "art": "naraka"
    },
    {
     "speaker": "Nailo",
     "text": "Gomahra quiere conquistar el exterior, Naraka. Quiere usar a los namekianos como antes.",
     "art": "nailo"
    },
    {
     "speaker": "Naraka",
     "text": "¡Gomahra nos dio murallas, agua y un nombre en su corte! ¿Qué nos dio el exterior? Olvido. Tu Dios Namekiano ni siquiera recuerda que existimos. Pregúntale a Escaro, que guarda bolas para la Tierra: ¿alguna vez le hablaron de nosotros?",
     "art": "naraka"
    },
    {
     "speaker": "Escaro",
     "text": "No. Nunca.",
     "note": "en voz baja",
     "art": "escaro"
    },
    {
     "speaker": "Naraka",
     "text": "Ahí lo tienes, hermano. No somos demonios por maldad. Somos los que se quedaron cuando los buenos se fueron.",
     "art": "naraka"
    }
   ]
  },
  {
   "title": "Escena 2 — Resistir, no vencer",
   "flashback": false,
   "lines": [
    {
     "speaker": "Aka",
     "text": "Nailo, si hay que pelear, peleamos.",
     "art": "aka"
    },
    {
     "speaker": "Nailo",
     "text": "No. Si peleamos para ganar, le damos la razón. Pelearemos para que nos escuche.",
     "art": "nailo"
    },
    {
     "speaker": "Naraka",
     "text": "Qué bonito. El heredero del Dios Namekiano viene a darme lecciones. — (su ki se despliega, enorme y contenido) — Demuéstrame que el exterior te ha hecho algo más que un título, hermanito.",
     "art": "naraka"
    },
    {
     "speaker": "Naraka",
     "text": "…Podrías haber usado esa energía contra mí.",
     "note": "mirando a Escaro sanar al niño",
     "art": "naraka"
    },
    {
     "speaker": "Escaro",
     "text": "Podría. Pero soy sanador antes que Dios de la Tierra, y él es un niño antes que un demonio. Eso también es lo que el exterior me enseñó, Naraka.",
     "art": "escaro"
    },
    {
     "speaker": "Naraka",
     "text": "Tu hermano tiene buenos amigos, Nailo. — (baja los brazos) — No os dejaré pasar a la capital por mi ciudad. Pero tampoco os entregaré a Gomahra. Es todo lo que puedo daros hoy.",
     "art": "naraka"
    },
    {
     "speaker": "Nailo",
     "text": "Es más de lo que esperaba, hermano. Cuando esto acabe, volveré. No a rescatarte: a hablar.",
     "art": "nailo"
    },
    {
     "speaker": "Naraka",
     "text": "Cuando esto acabe, uno de los dos estará muerto o el reino habrá cambiado. Habla con Gomahra de eso, si te deja.",
     "art": "naraka"
    }
   ]
  },
  {
   "title": "Escena 3 — Lo que Naraka no dice",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Al marcharse, Rudo se quedó mirando las murallas. Había algo en ellas que no encajaba: marcas recientes, de obra nueva, y estandartes de Gomahra todavía sin estrenar.",
     "arts": [
      "rudo",
      "gomahra"
     ]
    },
    {
     "speaker": "Rudo",
     "text": "Lapis. Las murallas son nuevas. Y los estandartes, también. Como si Gomahra hubiera pagado esta ciudad hace poco.",
     "art": "rudo"
    },
    {
     "speaker": "Lapis",
     "text": "Registrado. Hipótesis: la lealtad de Naraka fue comprada hace poco, no heredada. O fue amenazada hace poco.",
     "art": "lapis"
    },
    {
     "speaker": "Daikon",
     "text": "Los reyes demoníacos no regalan murallas, muchachos. Las prestan. Y cobran con intereses.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "{hero}",
     "text": "Entonces Naraka no es nuestro enemigo. Es un rehén con título de guardián.",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Nailo",
     "text": "Como Zakuro. Como todos aquí dentro. Gomahra colecciona gente a la que el exterior abandonó y les cobra el rescate en obediencia.",
     "art": "nailo"
    }
   ]
  }
 ],
 "100": [
  {
   "title": "Escena 1 — La corte sin corona",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Gomahra recibió a Zakuro en una sala sin trono. Desde que la puerta torcida lo cortó y lo arrojó de vuelta sin dejarle cruzar, el Rey Supremo gobernaba de pie, como quien no se permite descansar hasta recuperar lo perdido.",
     "arts": [
      "gomahra",
      "zakuro"
     ]
    },
    {
     "speaker": "Gomahra",
     "text": "Zakuro. Mi Kaioshin. ¿Los visitantes siguen vivos?",
     "art": "gomahra"
    },
    {
     "speaker": "Zakuro",
     "text": "Siguen vivos, majestad. Naraka no los entregó. Y el saiyan trae a su familia, como un idiota sentimental.",
     "art": "zakuro"
    },
    {
     "speaker": "Gomahra",
     "text": "Mejor. La familia es una correa. Cuando tenga el Tercer Ojo, abriré las puertas del exterior y los Glind seréis libres de servir a reyes y a universos.",
     "art": "gomahra"
    },
    {
     "speaker": "Zakuro",
     "text": "¿Libres cómo, majestad? Necesito oírlo otra vez. Con detalle.",
     "art": "zakuro"
    },
    {
     "speaker": "Gomahra",
     "text": "Seréis las llaves, Zakuro. Cada Glind sostendrá una puerta con su propio ki. Es un honor eterno.",
     "note": "sonriendo",
     "art": "gomahra"
    },
    {
     "speaker": "Zakuro",
     "text": "Eso es la ley de firma Glind, majestad: solo un Glind del Reino puede firmar una puerta mayor, la firma no se transfiere —Shin ya no puede firmar, aunque naciera Nahare— y sostenerla con el propio ki consume al que la sostiene. Lo he visto en el templo Glind del Segundo Mundo. Quedan estatuas. Glind convertidos en piedra, con las manos en la puerta.",
     "note": "tras una pausa larga",
     "art": "zakuro"
    },
    {
     "speaker": "Gomahra",
     "text": "Quedan monumentos. No seas sentimental, Kaioshin. Tú mismo dijiste que preferías ser útil a ser olvidado.",
     "art": "gomahra"
    },
    {
     "speaker": "Zakuro",
     "text": "Dije que prefería ser libre.",
     "art": "zakuro"
    },
    {
     "speaker": "Gomahra",
     "text": "Y lo serás. Libre de elegir qué puerta sostienes. — (se gira) — Tráeme al saiyan cuando el ojo despierte. Su ki me resulta familiar y la grieta respondió cuando se interpuso a sostenerla: quiero esa marca elegida bajo mi control, y quiero a su familia lejos de él, porque a solas se rompe. No sé de dónde viene y no me importa; me importa que la puerta lo reconoció sosteniendo.",
     "art": "gomahra"
    }
   ]
  },
  {
   "title": "Escena 2 — Emboscada de sombra y acero",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "En el Segundo Mundo, en el puente de hueso hacia la aduana de Warp-sama que sube al Primer Mundo, la sombra de Kameshi se movió antes que Kameshi. Umbrak, la sombra de capucha caída y tonos azules, salió de ella sin capa y sin ruido. Pyraxis, flaco y ágil, desenvainó dos espadas pequeñas sin fuego ni hechicería: solo acero y velocidad.",
     "arts": [
      "kameshi",
      "umbrak",
      "pyraxis"
     ]
    },
    {
     "speaker": "Umbrak",
     "text": "Luno, el de las antenas. Gomahra quiere tus mapas. Y tus antenas, si se tercia.",
     "art": "umbrak"
    },
    {
     "speaker": "Luno",
     "text": "Mis antenas no se tercian. ¡Kai, Kameshi, cubridme mientras termino el trazado!",
     "art": "general-luno"
    },
    {
     "speaker": "Kai",
     "text": "¡Kameshi, a tu izquierda!",
     "art": "kaito"
    },
    {
     "speaker": "Kameshi",
     "text": "¡Este es rápido! ¡Y no usa trucos! ¡Me cae bien y me está cortando, las dos cosas!",
     "note": "bloqueando a Pyraxis con el antebrazo, ya en forma 100% estilo Roshi",
     "art": "kameshi-100"
    },
    {
     "speaker": "Pyraxis",
     "text": "Escuela Tortuga. Mi abuelo peleó contra uno de los vuestros y perdió un brazo. Yo no pienso perder nada.",
     "art": "pyraxis"
    },
    {
     "speaker": "Aka",
     "text": "Glacier, ¡el flanco!",
     "art": "aka"
    },
    {
     "speaker": "Glacier",
     "text": "Ya está. Y que conste que he salvado al patrullero, no a ti, Aka.",
     "note": "congelando el puente bajo los pies de Umbrak sin tocar a Luno",
     "art": "glacier"
    },
    {
     "speaker": "Aka",
     "text": "Que conste que no te he dado las gracias. Otra vez.",
     "art": "aka"
    },
    {
     "speaker": "Nasu",
     "text": "¡{hero}! Crucé por una ventana inestable de la puerta siguiendo vuestra señal. ¡No sigáis por el puente principal! ¡Zuke y Korn han aceptado el trato de Gomahra y os esperan en la aduana del Primer Mundo, junto a los canales de palacio! ¡Subid con Warp-sama por la ruta vieja y entrad por los canales, no por la puerta principal!",
     "note": "voz desde una isla flotante, sin mostrarse del todo",
     "art": "nasu"
    },
    {
     "speaker": "{hero}",
     "text": "¿Nasu? ¡Nasu, baja y pelea con nosotros!",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Nasu",
     "text": "No puedo. Todavía no. Pero no voy a dejar que os maten por orgullo saiyan. Eso ya lo hacen Zuke y Korn de sobra.",
     "note": "voz, alejándose",
     "art": "nasu"
    }
   ]
  },
  {
   "title": "Escena 3 — Zakuro a solas",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Zakuro se quedó solo ante el árbol glind de la corte, un árbol raquítico en una maceta de oro. Tocó una hoja y la hoja se marchitó al instante, como todo lo que tocaba en palacio.",
     "arts": [
      "zakuro"
     ]
    },
    {
     "speaker": "Zakuro",
     "text": "Estatuas con las manos en la puerta. Eso es lo que me ofrece. Y aun así… ¿a dónde voy a ir, si rompo con él? ¿Al exterior, a pedirle a Shin que me perdone por existir? Ni siquiera podría firmar por mí: ya no es Glind del Reino. Arinsu quiso usar a Gomah y acabó creando majins para no sentirse sirvienta. Degesu se vendió por un despacho. Yo… yo solo quiero que los Glind seamos libres sin convertirnos en estatuas. — (ríe sin alegría) — Llevo desde aquella generación siendo el que se quedó. No sé ser otra cosa. Todavía.",
     "note": "para sí",
     "art": "zakuro"
    }
   ]
  }
 ],
 "101": [
  {
   "title": "Escena 1 — La ruta de Panzy",
   "flashback": false,
   "lines": [
    {
     "speaker": "Panzy",
     "text": "¡Por aquí! Viaje Segundo Mundo → Primer Mundo: Warp-sama por la ruta vieja hasta la aduana, y de ahí a pie por los canales de palacio. Coste, que conste: la aduana nos registrará y esta ruta no servirá dos veces. Glorio, ¿Warp-sama te reconoce todavía?",
     "art": "panzy"
    },
    {
     "speaker": "Glorio",
     "text": "Warp-sama no tiene llave. Tiene memoria. Y se acuerda de quién le trató bien. — (silba; un pez colosal asoma entre las nubes rojas y los sube del Segundo al Primer Mundo) — Nos lleva hasta la aduana y los canales de palacio, pero no hasta palacio. Gomahra ha puesto guardias y un Tamagami despierto vigilando el acceso a la capital.",
     "art": "glorio"
    },
    {
     "speaker": "Kameshi",
     "text": "¿Un guardián gigante de Neva? ¿Se le puede retar a piedra, papel o tijera como en las leyendas?",
     "art": "kameshi"
    },
    {
     "speaker": "Panzy",
     "text": "Los Tamagami de antes aceptaban duelos justos. Los de Gomahra solo aceptan órdenes. ¡Es una vergüenza para la memoria de Neva!",
     "art": "panzy"
    },
    {
     "speaker": "{conyuge}",
     "text": "Entonces no vamos por la puerta. Vamos por donde no miran los reyes: por las cocinas, los canales y los tejados. Como en los torneos, cuando el favorito tiene todo el estadio a su favor.",
     "art": "yuna"
    }
   ]
  },
  {
   "title": "Escena 2 — [ECO] Goku y Vegeta contra Gomah",
   "flashback": true,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Sobre la plaza de la capital, el aire proyecta una batalla antigua: Goku, adulto y en Super Saiyan 4 de la era Daima, con el pelaje rojo y la cola, peleando contra un Gomah gigantesco con el Tercer Ojo; Vegeta, en Super Saiyan 3, furioso y orgulloso, negándose a quedarse atrás.",
     "arts": [
      "goku",
      "gomah",
      "vegeta"
     ]
    },
    {
     "speaker": "Goku",
     "text": "¡Vegeta! ¡Este Gomah es durísimo! ¡Pero si le quitamos el ojo, se acabó!",
     "note": "riendo incluso en plena pelea",
     "art": "goku-daima-ssj4"
    },
    {
     "speaker": "Vegeta",
     "text": "¡No me des lecciones, Kakarotto! ¡Yo también puedo con él! ¡Un príncipe saiyan no necesita que le rescaten!",
     "art": "vegeta-daima-ssj3"
    },
    {
     "speaker": "Goku",
     "text": "Ya lo sé. Por eso peleamos juntos, ¿no?",
     "art": "goku-daima-ssj4"
    },
    {
     "speaker": "Vegeta",
     "text": "…Cállate y golpea.",
     "note": "gruñendo, pero cubriéndole el flanco",
     "art": "vegeta-daima-ssj3"
    }
   ]
  },
  {
   "title": "Escena 2 — [ECO] Goku y Vegeta contra Gomah",
   "flashback": false,
   "lines": [
    {
     "speaker": "Daikon",
     "text": "¿Lo has visto? Goku no ganó solo ni siquiera siendo Goku. Vegeta le cubrió el flanco refunfuñando. Esa es la historia que este reino recuerda.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "{hero}",
     "text": "Nosotros también somos un equipo, Daikon.",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Daikon",
     "text": "Lo sois. La pregunta es si tú te lo crees cuando la pelea se pone fea.",
     "art": "daikon-purificado"
    }
   ]
  },
  {
   "title": "Escena 3 — El ojo de Gomahra",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "En el palacio del Primer Mundo, Zakuro sostenía la caja del Tercer Ojo con las manos temblando. Había llegado esa misma mañana por el único transporte que la cripta permite: un Tamagami la subió Tercer Mundo → Segundo Mundo → Primer Mundo por las aduanas de Warp-sama, bajo sello de Neva, y el Tamagami de la puerta de palacio —el mismo que ahora vigila el acceso— la escoltó el último tramo y quedó forzado en su puesto. Sin ese viaje nombrado y pagado en aduanas, ni caja ni Tamagami estarían en el Primer Mundo. Gomahra se arrodilló, no por humildad, sino como quien se deja coronar por la historia.",
     "arts": [
      "zakuro",
      "tamagami-1",
      "gomahra-tercer-ojo"
     ]
    },
    {
     "speaker": "Gomahra",
     "text": "Mi bisabuelo Gomah tuvo este ojo y lo perdió por confiar en majins y en niños. Yo no confiaré en nadie. Pónmelo, Zakuro.",
     "art": "gomahra-tercer-ojo"
    },
    {
     "speaker": "Zakuro",
     "text": "Majestad, el ojo elige también. Si os rechaza…",
     "art": "zakuro"
    },
    {
     "speaker": "Gomahra",
     "text": "No me rechazará. Soy el Rey Supremo. Soy la venganza de mi casa.",
     "art": "gomahra-tercer-ojo"
    },
    {
     "speaker": "Narración",
     "text": "El ojo se incrustó en su frente, blanco y rojo, sin corona. Gomahra se transformó: menos robusto que su bisabuelo, más afilado, con pantalones enteros, botas y cinturón de oro, y una forma aún más demoníaca y poderosa que la del Tercer Ojo original. El Tamagami de la puerta se inclinó, forzado. Una voz anciana, la memoria de Neva en el guardián, murmuró: «Esto no es lo que creé».",
     "arts": [
      "gomahra-tercer-ojo",
      "tamagami-1"
     ]
    },
    {
     "speaker": "Capitán Vorgath",
     "text": "¡El Rey Supremo ha evolucionado! —(al ver irrumpir en la plaza a {hero} y Daikon, guiados por Glorio y Panzy, con {conyuge} y Saito cubriendo el canal)— ¡Brukk, Sylthara, que nadie interrumpa el ritual!",
     "art": "capitan-vorgath"
    },
    {
     "speaker": "Brukk",
     "text": "Brukk rompe a los que interrumpen.",
     "note": "ogro delgado y fortísimo, avanzando",
     "art": "brukk"
    },
    {
     "speaker": "Sylthara",
     "text": "Y yo corto las alas de los que vuelan. Aunque no tengáis alas. Es una metáfora, cariños.",
     "note": "desde el aire",
     "art": "sylthara"
    },
    {
     "speaker": "{hero}",
     "text": "¡Glorio, Panzy, sacad a {conyuge} y a Saito de la plaza! ¡Daikon, conmigo! ¡El ojo ya está puesto: hay que retrasar las puertas y sobrevivir!",
     "art": "hero-ssj4"
    },
    {
     "speaker": "{conyuge}",
     "text": "¡Ni hablar! ¡Saito y yo cubrimos el canal!",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "¡Eso! ¡Familia que pelea junta!",
     "art": "nino-saito"
    }
   ]
  },
  {
   "title": "Escena 4 — La prisa del rey",
   "flashback": false,
   "lines": [
    {
     "speaker": "Gomahra",
     "text": "Ese ki familiar otra vez… No sé quién eres ni de dónde vienes, y Daikon tampoco va a decírmelo. Pero la puerta respondió cuando la sostuviste por los tuyos. Con esa marca elegida, una firma Glind y un Tamagami abriré el exterior. Zakuro, prepara las puertas. Y traed a mis invitados del universo de la cola: Baby, Super 17 y los dragones. Quiero que los saiyans vean lo que les espera.",
     "note": "con el ojo abierto, mirando a {hero}",
     "art": "gomahra-tercer-ojo"
    }
   ]
  }
 ],
 "102": [
  {
   "title": "Escena 1 — Los invitados de Gomahra",
   "flashback": false,
   "lines": [
    {
     "speaker": "Baby",
     "text": "Saiyans. Siempre saiyans. Gomahra me prometió un cuerpo saiyan de ki familiar y venganza contra vuestra raza. Tú, {hero}, serás mi casa. Y tu hijo, mi heredero.",
     "note": "en un cuerpo prestado, con odio tsufuru en cada palabra",
     "art": "baby"
    },
    {
     "speaker": "{hero}",
     "text": "Ni lo sueñes, parásito.",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Super 17",
     "text": "Yo no quiero cuerpos. Quiero una puerta. Gomahra abre reinos; yo abro el infierno. Cuando las dos puertas se toquen, la Tierra será un pasillo.",
     "note": "frío, eléctrico",
     "art": "super-c17-gt"
    },
    {
     "speaker": "Eis Shenron",
     "text": "Y nosotros queremos energía negativa pura. Que quede claro: Neva no nos creó; creó a los Tamagami. Nosotros, los dragones malignos, nacimos de la energía negativa acumulada por los deseos en las bolas del exterior. Gomahra nos deja alimentarnos de lo que somos.",
     "art": "eis-shenron"
    },
    {
     "speaker": "Nuova Shenron",
     "text": "Habla por ti, Eis. Yo solo quiero que dejen de usarnos como castigo. Si Gomahra cumple, los dragones dejaremos de ser la deuda de nadie.",
     "note": "más sereno, incómodo",
     "art": "nuova-shenron"
    },
    {
     "speaker": "Gomahra",
     "text": "¿Lo veis, héroes? No he traído secuaces. He traído agraviados. Como Zakuro. Como Naraka. El exterior crea monstruos y luego se sorprende de que llamen a mi puerta.",
     "art": "gomahra-tercer-ojo"
    }
   ]
  },
  {
   "title": "Escena 2 — La trampa de los antagonistas",
   "flashback": false,
   "lines": [
    {
     "speaker": "Zuke",
     "text": "¡Eh, {hero}! Gomahra paga mejor que Morgana y encima nos deja pelear sin sermones. ¿Te acuerdas de mí? El que se parece a Goku. Pues hoy te gano yo, no el parecido.",
     "note": "apareciendo con Korn y Cellion, chulesco",
     "art": "zuke"
    },
    {
     "speaker": "Korn",
     "text": "No es personal. Es una deuda. Gomahra nos ofrece un mundo donde los saiyans no sirvan a hechiceras ni a reyes del exterior. Solo a nosotros mismos.",
     "note": "serio",
     "art": "korn"
    },
    {
     "speaker": "Cellion",
     "text": "Y a mí me ofrece datos. Vuestra familia entera, peleando junta. Quiero analizar qué sois cuando perdéis. Eso también es identidad.",
     "art": "cellion"
    },
    {
     "speaker": "Aka",
     "text": "Glacier, si vas a traicionarnos, hazlo ahora y ahórranos la sorpresa.",
     "art": "aka"
    },
    {
     "speaker": "Glacier",
     "text": "No voy a traicionaros. — (se coloca entre Aka y Eis Shenron) — Y no porque me hayáis perdonado. Porque Gomahra colecciona agraviados y yo ya fui coleccionado una vez por mi propio orgullo. No repito.",
     "art": "glacier"
    }
   ]
  },
  {
   "title": "Escena 3 — La gota de Yuna",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Los héroes habían perdido aquella pelea: {conyuge} sostuvo la compuerta de palacio para que los demás cruzaran en retirada y la compuerta se cerró tras ellos, con la gota de sangre quedando del otro lado. Ya en el Segundo Mundo, Escaro curó en el acto el corte que la compuerta había abierto en la palma de {conyuge} al sostenerla: una sola herida, cerrada en esta escena, que no se convertirá en el motor repetido de los capítulos siguientes. {conyuge} se levantó por su propio pie y ayudó a contar a los evacuados. Lo que nadie vio fue a Baby, en la plaza del Primer Mundo, recoger en un frasco una gota de sangre de {conyuge} caída sobre el sello de la compuerta. La compuerta había brillado bajo su mano: no por su sangre, sangre humana y corriente, sino porque {conyuge} la había sostenido por otros. Marca elegida, no llave biológica. Gomahra guardó el frasco sin entender del todo qué guardaba.",
     "arts": [
      "escaro",
      "yuna",
      "baby",
      "gomahra-tercer-ojo"
     ]
    },
    {
     "speaker": "Saito",
     "text": "Mamá, ¿estás bien?",
     "art": "nino-saito"
    },
    {
     "speaker": "Escaro",
     "text": "Corte cerrado, Saito. Ya está. {conyuge} no necesita que le carguen; necesita que le escuchen.",
     "art": "escaro"
    },
    {
     "speaker": "{conyuge}",
     "text": "Estoy bien, campeón, y sigo en la pelea. Baby no me ha tocado: he sostenido una puerta y la puerta me ha devuelto el favor brillando. Panzy, apúntalo, que eso no es normal.",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "Gomahra y Baby quieren usar a mi familia. No como llave de sangre: como palanca. Separarnos para que nadie sostenga a nadie.",
     "note": "con los puños cerrados",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Daikon",
     "text": "Entonces deja de pelear como una llave que se esconde, {hero}. Y empieza a pelear como una familia que se defiende. Hay diferencia.",
     "art": "daikon-purificado"
    }
   ]
  }
 ],
 "103": [
  {
   "title": "Escena 1 — El refugio",
   "flashback": false,
   "lines": [
    {
     "speaker": "Panzy",
     "text": "¡He reforzado la compuerta con un invento mío! Si Baby entra, sonará como una orquesta cayendo por las escaleras.",
     "art": "panzy"
    },
    {
     "speaker": "Glorio",
     "text": "Panzy, tus inventos suenan así siempre.",
     "art": "glorio"
    },
    {
     "speaker": "{conyuge}",
     "text": "Ven aquí. — (le ajusta la camiseta, la suya, que él lleva con las mangas y el pantalón saiyan de su {padre}) — Cuando tengas miedo, acuérdate de esto: no eres el hijo de una leyenda. Eres mi hijo. Y eso ya es mucho. Tú te quedas con los evacuados; pelear, peleamos los adultos.",
     "note": "de pie, organizando la evacuación del refugio, a Saito",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "Mamá, si Baby vuelve…",
     "art": "nino-saito"
    },
    {
     "speaker": "{conyuge}",
     "text": "Si vuelve, peleamos. Tú, yo y tu {padre}. En ese orden de gritos, probablemente.",
     "art": "yuna"
    }
   ]
  },
  {
   "title": "Escena 2 — [ECO] Gohan",
   "flashback": true,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Gohan, niño, llora y se enfada a la vez, no por ser el más fuerte, sino porque no quiere que nadie más muera delante de él. Es un espejo de intención, no una forma que Saito vaya a repetir: Saito es más pequeño, está en otro mundo y no va a cargar esta pelea.",
     "arts": [
      "nino-saito"
     ]
    },
    {
     "speaker": "Gohan",
     "text": "¡No quiero pelear! ¡No me gusta! ¡Pero no voy a dejar que sigas haciendo daño a los que quiero!",
     "art": "gohan-base"
    }
   ]
  },
  {
   "title": "Escena 3 — Un destello, no una forma",
   "flashback": false,
   "lines": [
    {
     "speaker": "Baby",
     "text": "—(la alarma de Panzy estalla cuando Baby se cuela por una grieta menor tras los evacuados)— Pequeño híbrido. Tu potencial es un escándalo. Gohan, Goten, Trunks… los hijos de saiyan y humano siempre esconden un monstruo amable. Déjame entrar y serás perfecto.",
     "art": "baby"
    },
    {
     "speaker": "Saito",
     "text": "No toques a mi madre.",
     "art": "nino-saito"
    },
    {
     "speaker": "Baby",
     "text": "¿O qué? ¿Llorarás en Super Saiyan?",
     "art": "baby"
    },
    {
     "speaker": "Saito",
     "text": "O te echo de mi casa. ¡Esta es mi familia! ¡No eres bienvenido!",
     "note": "se interpone ante los evacuados; un destello dorado breve e inestable de Super Saiyan, sin rayos, sin SSJ2 y sin forma nueva, que se apaga temblando",
     "art": "nino-saito"
    },
    {
     "speaker": "Narración",
     "text": "El destello no es una transformación dominada ni un despertar: es un niño asustado poniéndose delante de los suyos y quedándose sin fuelle al instante. {conyuge} lo aparta tras la barricada, {hero} y Daikon se ponen delante de él y Aka y Escaro cierran el cerco: los adultos protegen al niño, no al revés.",
     "arts": [
      "yuna",
      "hero-ssj4",
      "daikon-purificado",
      "aka"
     ]
    },
    {
     "speaker": "Daikon",
     "text": "Bien hecho por interponerte, Saito. Y ahora detrás de nosotros. Protegerte es nuestro trabajo, no el tuyo.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "{hero}",
     "text": "¡Saito, no pelees solo! ¡Estoy aquí, y no te dejo esta pelea!",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Saito",
     "text": "¡Lo sé, {padre}! ¡Por eso puedo!",
     "art": "nino-saito"
    },
    {
     "speaker": "Narración",
     "text": "Combate de supervivencia: los adultos aguantan protegiendo a Saito y a los evacuados —{conyuge} dirige la evacuación y pelea en la barricada— hasta que Daikon y Escaro rompen el cerco de guardias de Baby. Saito no gana ni despierta forma alguna. Baby no muere: se retira prometiendo volver cuando Saito duerma. El precio es que Gomahra sabe cuánto quiere Baby al niño, y por eso hay que protegerlo, no usarlo.",
     "arts": [
      "nino-saito",
      "yuna",
      "daikon-purificado",
      "escaro"
     ]
    },
    {
     "speaker": "Aka",
     "text": "Has estado increíble, enano.",
     "note": "mirando a Saito, ya en base y temblando",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "No soy un enano. Y… tengo hambre. Mucha hambre.",
     "art": "nino-saito"
    },
    {
     "speaker": "{conyuge}",
     "text": "Eso sí que es de familia saiyan.",
     "note": "riendo y llorando a la vez",
     "art": "yuna"
    }
   ]
  }
 ],
 "104": [
  {
   "title": "Escena 1 — La decisión equivocada",
   "flashback": false,
   "lines": [
    {
     "speaker": "{hero}",
     "text": "Esta noche subo del Segundo Mundo a la capital del Primer Mundo. Voy {solo}. Si Gomahra quiere mi marca y separarme de vosotros, que me tenga a mí primero. Vosotros quedaos en el refugio.",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Aka",
     "text": "Esa es la peor idea que has tenido desde que te conozco, y te conozco desde que entrenabas a las cinco de la mañana.",
     "art": "aka"
    },
    {
     "speaker": "Kai",
     "text": "{hero}, pelear {solo} no es proteger. Es decidir por los demás qué riesgos pueden correr. Eso lo hacía Glacier con su lista.",
     "art": "kaito"
    },
    {
     "speaker": "Glacier",
     "text": "Tiene razón el humano. Y me molesta darle la razón.",
     "note": "desde la sombra",
     "art": "glacier"
    },
    {
     "speaker": "{conyuge}",
     "text": "Si te vas {solo}, no me estás protegiendo. Me estás dejando fuera de una decisión que también es mía y a Saito sin {padre}. No te lo permito. Y no necesito que me cuiden: necesito que me escuchen.",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "¡Es que si os pasa algo por mi culpa…!",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Daikon",
     "text": "Ahí está tu error, {hero}. Crees que lo que llevas dentro —sea lo que sea, venga de donde venga— es una culpa que se paga a solas. Yo creí lo mismo y acabé siendo el Saiyan Maligno de Morgana.",
     "art": "daikon-purificado"
    }
   ]
  },
  {
   "title": "Escena 2 — [ECO] El Limit Breaker de Goku",
   "flashback": true,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Goku en Super Saiyan 4 rompe su límite con el aura roja y dorada del Limit Breaker, no porque esté solo, sino porque detrás de él están Vegeta, Gohan, Goten, Trunks y Pan, dándole su ki y su confianza. Vegeta, orgulloso hasta el final, se lo entrega refunfuñando.",
     "arts": [
      "goku-gt-ssj4",
      "vegeta-gt-ssj4",
      "gohan-gt",
      "goten-gt",
      "trunks-gt",
      "pan"
     ]
    },
    {
     "speaker": "Vegeta",
     "text": "¡Toma mi energía, Kakarotto! ¡Y no se te ocurra perder con ella, que es de un príncipe!",
     "art": "vegeta-gt-ssj4"
    },
    {
     "speaker": "Goku",
     "text": "¡Gracias, Vegeta! ¡Con todos vosotros, no hay límite que valga!",
     "art": "goku-gt-ssj4"
    }
   ]
  },
  {
   "title": "Escena 3 — La ruptura",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "{hero} subió de todos modos del Segundo Mundo al Primer Mundo por la aduana de Warp-sama, dejando a los demás atrás con una nota que {conyuge} rompió en cuanto la leyó. Coste del viaje a solas: la aduana lo registró y Gomahra lo esperaba en los canales de palacio, flanqueado por Zuke y Super 17, y lo siguió hasta la plaza. En la plaza, en SSJ4, cargó su ki hasta que el aura cambió: rojo más profundo, filos dorados, la cola erizada. El Limit Breaker asomó sin una gota de ki divino y sin que ninguna sangre lo explicara: era el SSJ4 llevado más allá del límite por pura voluntad.",
     "arts": [
      "hero-ssj4",
      "yuna",
      "gomahra-tercer-ojo"
     ]
    },
    {
     "speaker": "Gomahra",
     "text": "Impresionante. El Limit Breaker. Sin dioses, sin rituales. — (el ojo se abre) — Pero has venido a solas, {hero}, separado de quienes te sostienen. Y lo que se carga a solas se rompe a solas.",
     "art": "gomahra-tercer-ojo"
    },
    {
     "speaker": "Zuke",
     "text": "¡Eh! ¡Esa forma es mía también por derecho saiyan! ¡Enséñamela peleando!",
     "art": "zuke"
    },
    {
     "speaker": "Super 17",
     "text": "Su energía fluctúa. Puedo absorber la mitad antes de que se estabilice.",
     "art": "super-c17-gt"
    },
    {
     "speaker": "Narración",
     "text": "Super 17 absorbió, Zuke golpeó el flanco y Gomahra empujó con el ojo. El Limit Breaker de {hero} se quebró como cristal: no por falta de poder, sino porque {hero} intentaba sostener a la vez la forma, el miedo por {conyuge}, la culpa por Saito y un origen que ni siquiera conoce. Nadie puede cargar una familia entera como si fuera un peso muerto. Hay que cargarla como se carga a un compañero herido: entre varios.",
     "arts": [
      "super-c17-gt",
      "zuke",
      "gomahra-tercer-ojo",
      "hero-ssj4"
     ]
    },
    {
     "speaker": "{hero}",
     "text": "No… no aguanta…",
     "note": "cayendo, de nuevo en SSJ4 y luego en base",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Daikon",
     "text": "No aguanta porque lo has intentado a solas y con miedo. Levántate. Tu familia ha venido a buscarte y a sacarte de aquí: hoy el objetivo era sobrevivir, no vencer. Aprende la diferencia.",
     "note": "llegando con {conyuge} y Saito a buscar a {hero}, tras subir por la ruta de canales que Panzy fuerza a costa de su mejor invento",
     "art": "daikon-purificado",
     "arts": [
      "hero-ssj4",
      "yuna",
      "nino-saito",
      "daikon-purificado"
     ]
    }
   ]
  }
 ],
 "105": [
  {
   "title": "Escena 1 — [FLASHBACK] Los hijos de Daikon",
   "flashback": true,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Shallot y Giblet jóvenes entrenan y se pican como hermanos; Daikon los mira sin intervenir hasta que Shallot cae y Giblet, en vez de reírse, le tiende la mano.",
     "arts": [
      "daikon-purificado"
     ]
    },
    {
     "speaker": "Giblet",
     "text": "Levanta, Shallot. Si te gana el suelo, qué vergüenza para la familia.",
     "art": "giblet"
    },
    {
     "speaker": "Shallot",
     "text": "¡Me has empujado tú!",
     "art": "shallot"
    },
    {
     "speaker": "Daikon",
     "text": "Y te ha levantado él. Eso es ser saiyan, hijos: caer, que te levanten y levantar tú después. El que pelea solo por orgullo acaba peleando contra todos, incluido él mismo.",
     "art": "daikon-purificado"
    }
   ]
  },
  {
   "title": "Escena 2 — Origen desconocido y familia elegida",
   "flashback": false,
   "lines": [
    {
     "speaker": "Daikon",
     "text": "Escúchame bien, {hero}, porque no voy a mentirte para consolarte: no sé de dónde vienes. Y no voy a inventármelo. Tu ki me resulta familiar, sí, como les resulta familiar a Morgana y a Gomahra, pero un ki familiar no es un apellido y no voy a afirmar que seas hijo de Shallot ni nieto mío. Si un día se sabe, se sabrá; hoy no es eso lo que te sostiene. Esto es lo que te sostiene. — (señala a {conyuge} de guardia con Aka, a Saito dormido a salvo, a Escaro sanando a un evacuado, a Panzy reparando su invento) — Una familia que elegiste y que te eligió. Yo soy tu familia porque te elijo y me eliges, no porque una sangre lo ordene. El Limit Breaker no se carga con culpa ni con linaje. Se carga con manos.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "{hero}",
     "text": "¿Y si al compartir mi ki os pongo en peligro?",
     "art": "hero-ssj4"
    },
    {
     "speaker": "{conyuge}",
     "text": "Ya estamos en peligro, cariño. La diferencia es si lo afrontamos juntos o si nos dejas mirando.",
     "art": "yuna"
    },
    {
     "speaker": "Kai",
     "text": "La Escuela Tortuga lo dice de otra manera, Kameshi, ¿no?",
     "art": "kaito"
    },
    {
     "speaker": "Kameshi",
     "text": "«Mueve el cuerpo, aprende, come, descansa y juega». Y también: nadie llega lejos solo, ni siquiera el más fuerte. Roshi lo sabía y por eso tenía alumnos, no estatuas.",
     "art": "kameshi"
    },
    {
     "speaker": "Aka",
     "text": "Pues entrenamos el ki compartido. Todos. Incluso Glacier, si se atreve.",
     "art": "aka"
    },
    {
     "speaker": "Glacier",
     "text": "Me atrevo. Y que conste que lo hago por estrategia.",
     "art": "glacier"
    },
    {
     "speaker": "Aka",
     "text": "Que conste que nadie te cree.",
     "art": "aka"
    }
   ]
  },
  {
   "title": "Escena 3 — Dos mensajes",
   "flashback": false,
   "lines": [
    {
     "speaker": "Luno",
     "text": "Dos mensajes por las grietas menores. Uno de Naraka: «Gomahra ha traído un Tamagami despierto sobre mi ciudad del Segundo Mundo y lo ha puesto a guardarla como cárcel. Si me niego, lo usará contra mi gente. No vengáis a rescatarme; venid a por la puerta». Otro de Zakuro: «Los Glind seremos llaves vivas en tres días. Arinsu lo intentó con majins, Degesu se vendió, yo me quedé. No quiero ser estatua. Ayudadme a no serlo, si podéis perdonar a un sirviente».",
     "note": "con las antenas vibrando",
     "art": "general-luno"
    },
    {
     "speaker": "Nailo",
     "text": "Naraka y Zakuro. El namekiano que se quedó y el Glind que se quedó. Los dos pidiendo ayuda sin pedirla.",
     "art": "nailo"
    },
    {
     "speaker": "Escaro",
     "text": "Entonces no son secuaces. Son rehenes con título, como dijiste, Nailo. Y hay que sacarlos de ahí sin convertirlos en trofeos.",
     "art": "escaro"
    },
    {
     "speaker": "Glorio",
     "text": "Tres días. Para volver Segundo Mundo → Primer Mundo habrá que forzar la aduana de Warp-sama y entrar por los canales de palacio; costará el paso y nos dejará sin bajada limpia. Panzy, prepara algo que no explote. O que explote solo hacia fuera.",
     "art": "glorio"
    },
    {
     "speaker": "Panzy",
     "text": "¡Yo convenzo a cualquiera con un buen invento y una sonrisa! ¡Y si no, con dos inventos!",
     "art": "panzy"
    }
   ]
  }
 ],
 "106": [
  {
   "title": "Escena 1 — El análisis perfecto",
   "flashback": false,
   "lines": [
    {
     "speaker": "Cellion",
     "text": "—(tras seguir el ki de {hero} hasta el refugio y plantarse ante {hero}, Daikon, Lapis y Rudo sin que nadie lo hubiera invitado)— {hero}. SSJ4, Limit Breaker incompleto, ki sin divinidad. Saito: híbrido niño, potencial inestable, sin forma fuera de la Sala. {conyuge}: humana, sin ki saiyan, y sin embargo sois más fuertes con ella cerca. Eso no encaja en ningún modelo.",
     "art": "cellion-perfecto"
    },
    {
     "speaker": "Lapis",
     "text": "Es porque no todo es energía, Cellion. Nosotros, los androides, lo aprendimos fusionándonos: la identidad no se suma, se comparte.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "Y duele, hermano. Pero merece la pena.",
     "art": "rudo"
    },
    {
     "speaker": "Cellion",
     "text": "Yo soy la copia de todos y no soy nadie. Gomahra me ofrece datos de tres mundos y de los dragones malignos. Con eso seré perfecto. Con vosotros sería… un aliado más. Un nombre en vuestra lista.",
     "art": "cellion-perfecto"
    },
    {
     "speaker": "{hero}",
     "text": "Serías Cellion. Sin copia. Sin amo. Como Nasu, que duda y aun así viene a avisar.",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Cellion",
     "text": "Nasu duda porque es saiyan y los saiyans dudan en voz alta. Yo no dudo. Yo calculo. Y mi cálculo dice que en el bando de Gomahra seré alguien, aunque sea el monstruo de alguien.",
     "art": "cellion-perfecto"
    }
   ]
  },
  {
   "title": "Escena 2 — Lo que no se puede copiar",
   "flashback": false,
   "lines": [
    {
     "speaker": "Cellion",
     "text": "No puedo copiaros. Puedo copiar vuestros puños, vuestras auras, vuestros rayos. No puedo copiar que Saito pelee mejor porque {conyuge} le mira. Eso no es un dato. Es… una casa.",
     "note": "deteniéndose, con la mano temblando",
     "art": "cellion-perfecto"
    },
    {
     "speaker": "Saito",
     "text": "Pues ven a casa, Cellion.",
     "art": "nino-saito"
    },
    {
     "speaker": "Cellion",
     "text": "No. — (baja la mano y se aparta de la puerta) — No voy a mataros hoy, porque mataros sería obedecer a Gomahra y quiero que mi primera decisión propia sea mía. Pero tampoco voy a unirme a vosotros. Elijo seguir siendo vuestro antagonista, {hero}, hasta saber quién soy sin copiar a nadie. Si me buscáis en la invasión, me encontraréis enfrente. Y pelearé en serio.",
     "note": "tras una pausa larga",
     "art": "cellion-perfecto"
    },
    {
     "speaker": "Daikon",
     "text": "Es una elección honesta, Cellion. Peligrosa, pero honesta. Ojalá la próxima también lo sea.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Gomahra",
     "text": "Cellion, vuelve. Baby quiere tu análisis del muchacho.",
     "note": "voz por la grieta",
     "art": "gomahra-tercer-ojo"
    },
    {
     "speaker": "Cellion",
     "text": "Voy. — (a {hero}, en voz baja) — Datos corregidos: la puerta mayor no se abre con sangre legendaria, porque eso no existe como llave. Se abre con la firma de un Glind del Reino, un Tamagami que reconozca la marca de Neva y alguien que sostenga la marca elegida. Gomahra cree tener las tres cosas. No dejéis que las junte. Eso no es ayuda. Es… equilibrio de datos.",
     "art": "cellion-perfecto"
    }
   ]
  }
 ],
 "107": [
  {
   "title": "Escena 1 — La aduana saiyan",
   "flashback": false,
   "lines": [
    {
     "speaker": "Zuke",
     "text": "¡Por fin! {hero}, Daikon, y hasta Glacier haciendo de bueno. Gomahra nos ha dado un mundo entero para los saiyans si cerramos esta aduana. Sin hechiceras, sin tsufurus, sin listas de exterminio.",
     "art": "zuke-ssj"
    },
    {
     "speaker": "Glacier",
     "text": "Zuke. Gomahra colecciona agraviados. A ti te ha coleccionado con halagos.",
     "art": "glacier"
    },
    {
     "speaker": "Zuke",
     "text": "¡Cállate, hijo de Freezer! ¡Tú exterminaste saiyans! ¡Yo solo quiero que me reconozcan sin decir «se parece a Goku»!",
     "art": "zuke-ssj"
    },
    {
     "speaker": "Korn",
     "text": "Zuke. Respira. — (a {hero}) — Mi deuda es con los saiyans que murieron sirviendo a otros. Gomahra promete que no serviremos a nadie. Sé que miente. Pero es la primera mentira que nos trata como pueblo y no como armas.",
     "art": "korn-ssj"
    },
    {
     "speaker": "Daikon",
     "text": "Korn, un pueblo no se funda cerrando una aduana para un rey demoníaco. Se funda protegiendo a los que no pueden pelear. Eso lo aprendí tarde y mal.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Nasu",
     "text": "—(que ha venido a avisar a los héroes y se ha quedado a pelear a su lado)— ¡Basta! Zuke, Korn, escuchadme. Yo también quiero saiyans libres. Por eso no puedo dejar que se los vendáis a Gomahra. Hoy peleo contra vosotros. Mañana, si queréis, hablamos de libertad de verdad.",
     "note": "apareciendo entre los dos bandos, con la cola erizada",
     "art": "nasu"
    }
   ]
  },
  {
   "title": "Escena 2 — [ECO] El orgullo de Vegeta",
   "flashback": true,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Vegeta mira a Goku pelear y aprieta los puños, no por envidia simple, sino por el orgullo de quien tardó años en entender que proteger a los suyos no le hacía menos príncipe.",
     "arts": [
      "vegeta",
      "goku"
     ]
    },
    {
     "speaker": "Vegeta",
     "text": "Soy el príncipe de los saiyans. Y un príncipe no se mide por a quién se parece, sino por a quién protege cuando nadie le aplaude.",
     "art": "vegeta"
    }
   ]
  },
  {
   "title": "Escena 2 — [ECO] El orgullo de Vegeta",
   "flashback": false,
   "lines": [
    {
     "speaker": "Zuke",
     "text": "…Yo no soy Goku. Y no soy un príncipe. Soy Zuke. Y hoy, Zuke cierra esta aduana. ¡Venid a abrirla si podéis!",
     "art": "zuke-ssj"
    },
    {
     "speaker": "Narración",
     "text": "La aduana quedó abierta: Zuke y Korn, rechazados en la pelea, se retiraron sin cerrar el paso."
    },
    {
     "speaker": "Korn",
     "text": "Cuando Gomahra nos traicione, Nasu, te buscaré. No para pelear. Para que me digas «te lo dije» y luego me ayudes a arreglarlo.",
     "note": "retirándose, a Nasu",
     "art": "korn-ssj"
    },
    {
     "speaker": "Nasu",
     "text": "Trato hecho, Korn. Y Zuke… eres alguien. Aunque hoy hayas elegido mal.",
     "art": "nasu"
    },
    {
     "speaker": "Zuke",
     "text": "¡No me des sermones, Nasu! — (en voz baja) — …Gracias.",
     "art": "zuke-ssj"
    }
   ]
  }
 ],
 "108": [
  {
   "title": "Escena 1 — Las tres llaves",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Los héroes bajaron del Primer Mundo al Segundo Mundo por la última compuerta de canales, que Panzy quemó tras ellos para que la patrulla de palacio no los siguiera: sin bajada ni subida limpia ya. Sobre la ciudad namekiana demoníaca del Segundo Mundo, el Tamagami abrió los ojos forzado por el Tercer Ojo de Gomahra. Zakuro, encadenado por un círculo de ki, firmó y sostuvo la puerta con las manos mientras su piel empezaba a volverse piedra por los dedos. Baby, sonriendo en su cuerpo prestado, dejó caer sobre el sello la gota de sangre de {conyuge} recogida en el cap. 102, cuando ella sostuvo la compuerta de palacio por los demás.",
     "arts": [
      "panzy",
      "tamagami-1",
      "gomahra-tercer-ojo",
      "zakuro"
     ]
    },
    {
     "speaker": "Zakuro",
     "text": "Gomahra… dijiste que elegiría mi puerta. Esta no es mi elección.",
     "art": "zakuro"
    },
    {
     "speaker": "Gomahra",
     "text": "Es tu función, Kaioshin. Los Glind del Reino firman puertas —Shin ya no puede, así que firmas tú—. Los namekianos guardan ciudades. Y esta gota… esta marca de {conyuge}, que sostuvo mi compuerta abrirá el camino. Cada uno en su sitio, como en los tiempos de Gomah, pero mejor: conmigo.",
     "art": "gomahra-tercer-ojo"
    },
    {
     "speaker": "Zakuro",
     "text": "No entiendes ni tu propia puerta, majestad. La gota no abre nada: es sangre humana y corriente. Lo que responde es que {conyugePron} sostuvo, y que ahora sostengo yo a la fuerza. La marca de Neva reconoce a quien sostiene, no a quien manda ni a quien sangra. Por eso la puerta se está torciendo hacia su familia y no hacia tu capital.",
     "note": "con los dedos ya de piedra",
     "art": "zakuro"
    },
    {
     "speaker": "Naraka",
     "text": "¡Neva no creó a los Tamagami para esto ni les dejó su marca para obedecer a un rey! ¡Yo no heredé esta ciudad para verla usada como llave! ¡Tamagami, escúchame: soy de la línea que guarda la marca de Neva y te pido que recuerdes para qué fuiste creado: para responder a quien sostiene, no a quien fuerza!",
     "note": "plantándose ante el Tamagami",
     "art": "naraka"
    },
    {
     "speaker": "Narración",
     "text": "El Tamagami dudó. Solo un instante, pero bastó para que la puerta se abriera torcida: no sobre la capital del exterior, sino sobre el valle de la Tierra donde todo empezó, y para que Zakuro no se convirtiera del todo en estatua.",
     "arts": [
      "tamagami-1",
      "zakuro"
     ]
    },
    {
     "speaker": "Nailo",
     "text": "¡Naraka! ¡Hermano!",
     "art": "nailo"
    },
    {
     "speaker": "Naraka",
     "text": "¡Evacuad mi ciudad, Nailo! ¡Escaro, sana a los míos como sanaste a aquel niño! ¡Hoy los que se quedaron y los que se fueron pelean en el mismo lado!",
     "art": "naraka"
    },
    {
     "speaker": "Escaro",
     "text": "¡En ello! ¡Kameshi, Kai, conmigo! ¡Lapis, Rudo, guiad a los niños a los canales!",
     "art": "escaro"
    },
    {
     "speaker": "Kameshi",
     "text": "¡Escuela Tortuga, modo evacuación! ¡Mover el cuerpo también es salvar gente!",
     "art": "kameshi"
    }
   ]
  },
  {
   "title": "Escena 2 — La invasión",
   "flashback": false,
   "lines": [
    {
     "speaker": "Super 17",
     "text": "La puerta está abierta. Mi puerta del infierno la seguirá. La Tierra será un pasillo entre reinos.",
     "art": "super-c17-gt"
    },
    {
     "speaker": "Eis Shenron",
     "text": "¡Energía negativa del exterior! ¡Por fin!",
     "art": "eis-shenron"
    },
    {
     "speaker": "Nuova Shenron",
     "text": "Eis, no. Esto no es libertad para los dragones. Es otra deuda. — (se aparta de la puerta) — Yo no cruzo para conquistar. Que Gomahra lo apunte en su lista.",
     "note": "mirando a los niños namekianos evacuados",
     "art": "nuova-shenron"
    },
    {
     "speaker": "Cellion",
     "text": "Yo cruzo. Como antagonista, {hero}. Recuérdalo.",
     "art": "cellion"
    },
    {
     "speaker": "Zuke",
     "text": "¡Y yo! ¡Un mundo para los saiyans, aunque sea a la fuerza!",
     "art": "zuke-ssj"
    },
    {
     "speaker": "Korn",
     "text": "Zuke, si Gomahra nos traiciona al otro lado, pelearemos contra él. Que conste.",
     "art": "korn-ssj"
    },
    {
     "speaker": "Nasu",
     "text": "Consta, Korn. Y yo cruzo con los héroes esta vez. Solo esta vez. O las que hagan falta.",
     "art": "nasu"
    }
   ]
  },
  {
   "title": "Escena 3 — Al otro lado",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "En el exterior, sobre el valle, el cielo se abrió como una herida violeta. Merus, el ángel supervisor de este universo, contuvo a Biru, su Dios de la Destrucción, con una mano en el hombro mientras las primeras naves demoníacas cruzaban; ambos habían acudido al detectar la ruptura entre mundos.",
     "arts": [
      "merus",
      "biru"
     ]
    },
    {
     "speaker": "Biru",
     "text": "¡Merus, están invadiendo! ¡Ahora sí puedo destruir algo!",
     "art": "biru"
    },
    {
     "speaker": "Merus",
     "text": "Puede mirar, señor Biru. Y puede aprender lo que hacen los mortales cuando nadie les resuelve la guerra. {hero} viene detrás. Su familia viene con {pron}. Esta vez no pelea {solo}.",
     "art": "merus"
    },
    {
     "speaker": "{hero}",
     "text": "Gomahra quiere el exterior. Pues que se prepare, porque el exterior también tiene familia. ¡Todos, conmigo! ¡Esta vez, juntos!",
     "note": "cruzando la puerta con {conyuge}, Saito, Daikon y todos los demás, Zakuro semipetrificado a hombros de Nailo y Naraka cerrando la marcha",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Daikon",
     "text": "Así se habla, {hero}. Familia elegida, puerta sostenida entre todos. Ahora sí: que tiemble el Rey Supremo.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Narración",
     "text": "# ARCO 5 — La guerra del mundo exterior (capítulos 109-120)"
    },
    {
     "speaker": "Narración",
     "text": "## Cierre de la Saga 2"
    },
    {
     "speaker": "Narración",
     "text": "El Reino Demoníaco deja de infiltrarse y declara la guerra al mundo exterior. Gomahra, sin corona desde su derrota, vuelve con el Tercer Ojo Demoníaco y con sus secuaces Vorgath, Sylthara, Brukk, Umbrak y Pyraxis, además de Zakuro y Naraka. Los héroes ya no son un refugio escondido: son una familia con generaciones que proteger. {hero} y {conyuge} han formado una familia, Saito crece como hijo de ambos entre lo saiyano y lo humano, y el origen de {hero} sigue siendo desconocido: nadie ha probado un linaje de sangre para {hero}, y su familia es la elegida y construida, con Daikon como mentor elegido, no como pariente demostrado, Nasu es aliada y Glacier sigue siendo un aliado incómodo, sin perdón. Cellion, Zuke y Korn siguen siendo antagonistas: nadie les regala una redención.",
     "arts": [
      "gomahra-tercer-ojo",
      "capitan-vorgath",
      "sylthara",
      "brukk"
     ]
    },
    {
     "speaker": "Tokens de género",
     "text": "solo se aplican a {hero}. `{hero}` es el nombre elegido; `{art}`, `{pron}`, `{hijo}`, `{nieto}`, `{ultimo}`, `{cansado}`, `{solo}`, `{listo}` y `{seguro}` se resuelven con la palabra pertinente según la elección de chico o chica y siempre describen a {hero}, nunca a otro personaje; `{saiyan}` se lee igual en ambas; `{padre}` es la palabra pertinente cuando se habla de {hero} como progenitor de Saito. En pantalla nunca aparece una barra de género: aparece la palabra que toca."
    },
    {
     "speaker": "Daima y GT",
     "text": "la Saga 2 bebe sobre todo de Daima —el Reino Demoníaco como mundo con leyes, Glind, namekianos demoníacos, Tamagami y el Tercer Ojo de Gomah— y de GT en el SSJ4, el Limit Breaker y la familia que viaja y pelea junta, con Pan y Giru como espejo. Goku y Vegeta aparecen en ecos Daima fieles: Goku alegre y glotón fuera de combate, serio al pelear, con su SSJ4 de Daima; Vegeta orgulloso y seco, con su SSJ3 de Daima. Glorio, Panzy, Shin, Arinsu, Neva y los Tamagami entran cuando son pertinentes, con su personalidad: Glorio serio y leal, Panzy ingeniera alegre y valiente, Shin sereno y preocupado por el orden, Arinsu científica ambiciosa que ayuda por interés, Neva anciano namekiano que conoce los sellos antiguos. Zakuro y Naraka no son cameos: sin la ley Glind de Zakuro y sin la sangre namekiana demoníaca de Naraka, el Ojo no puede arrancarse ni Gomahra puede ser destronado y exiliado."
    }
   ]
  }
 ],
 "109": [
  {
   "title": "Escena 1 — Todas las alarmas a la vez",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "No fue un portal. Fueron decenas. Sobre puertos, desiertos, capitales y pueblos pequeños, el cielo se rajó con luz morada y olor a azufre. El Reino Demoníaco llevaba meses infiltrándose en silencio; aquella mañana dejó de fingir."
    },
    {
     "speaker": "Luno",
     "text": "Patrulla Galáctica, aquí el General Luno. Confirmadas aperturas simultáneas en el mundo exterior. No es una incursión: es una invasión. Repito, invasión. Quien pueda evacuar, que evacue. Quien pueda pelear, que elija frente y no se mueva de él.",
     "note": "con las antenas vibrando, ante una pantalla llena de grietas",
     "art": "general-luno"
    },
    {
     "speaker": "Aka",
     "text": "Por fin alguien que da órdenes como es debido. Escuchadme: tres frentes. Ciudad puerto, {conyuge} y Kameshi con los civiles. Meseta, Lapis y Rudo con la artillería. Capital, {hero}, Nasu y yo. Nailo y Escaro en el hospital de campaña. Kai, enlace y evacuación. Daikon…",
     "art": "aka"
    },
    {
     "speaker": "Daikon",
     "text": "Yo me quedo con Saito y con los que no pueden pelear. Un mentor también sabe dónde hace falta su espalda.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Saito",
     "text": "¡Pero yo puedo pelear! Entrené en la Sala del Espacio y el Tiempo, desperté el Super Saiyan en la Sala, no soy un crío.",
     "art": "nino-saito"
    },
    {
     "speaker": "{conyuge}",
     "text": "Nadie dice que seas un crío. Decimos que tu puesto hoy es que ningún niño se quede atrás en la evacuación. Eso también es pelear, Saito. Pregúntale a tu {padre} qué aprendió primero.",
     "note": "poniéndole una mano en el hombro, con firmeza y cariño",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "A pelear por alguien. {conyuge} tiene razón, como casi siempre. — (mirando a {conyuge}) — Cuídate en el puerto.",
     "art": "hero-ssj4"
    },
    {
     "speaker": "{conyuge}",
     "text": "Cuídate tú en la capital. Y vuelve a cenar. Es una orden de familia, no de guerra.",
     "art": "yuna"
    }
   ]
  },
  {
   "title": "Escena 2 — La voz de Vorgath",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Todas las pantallas del planeta parpadearon a la vez. Un demonio de armadura oscura, capitán de la guardia de Gomahra, miró al mundo exterior como quien lee una sentencia ya firmada.",
     "arts": [
      "gomahra-tercer-ojo"
     ]
    },
    {
     "speaker": "Capitán Vorgath",
     "text": "Mundo exterior. Soy el Capitán Vorgath, brazo de Gomahra, Rey Supremo del Reino Demoníaco. Durante generaciones nos encerrasteis tras sellos y nos llamasteis monstruos de cuento. Hoy los cuentos salen a la calle. Rendid vuestras ciudades y quizá el Rey os deje vivir en ellas… como súbditos.",
     "note": "en transmisión",
     "art": "capitan-vorgath"
    },
    {
     "speaker": "{hero}",
     "text": "Vorgath. Dile a Gomahra que la última vez volvió a su reino sin corona. Si quiere perder también el orgullo, que venga en persona.",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Vorgath",
     "text": "{hero}. {art} {saiyan} que se cree leyenda. El Rey tiene ahora el Tercer Ojo. Cuando lo abra sobre vuestro cielo, ni tu Super Saiyan 4 ni tu familia de juguete servirán de nada.",
     "art": "capitan-vorgath"
    },
    {
     "speaker": "Narración",
     "text": "Merus y Biru no aparecieron por capricho: la Patrulla Galáctica les pasó las lecturas de las grietas en cuanto Luno confirmó que no eran portales mortales normales, y Merus llegó como ángel supervisor de este universo, con Biru, su Dios de la Destrucción, a regañadientes.",
     "arts": [
      "merus",
      "biru",
      "general-luno"
     ]
    },
    {
     "speaker": "Biru",
     "text": "Eh, capitán. Amenazar planetas es mi trabajo y ni siquiera me dejan hacerlo sin papeleo. Merus, ¿puedo destruir un portal o dos?",
     "note": "aterrizando junto a Merus, chulesco, pero serio por una vez",
     "art": "biru"
    },
    {
     "speaker": "Merus",
     "text": "No, señor Biru. Y conviene que todos lo oigan: yo, como ángel, no peleo guerras mortales ni elijo vencedores; observo, registro y evito que una ruptura entre mundos se convierta en colapso del universo. Usted, como destructor de este universo, tampoco puede ponerse de un bando y borrar al ejército de Gomahra por simpatía. Puede contener grietas que amenacen el equilibrio cósmico, nada más. La guerra, mortales, es vuestra.",
     "note": "sereno, con las manos a la espalda",
     "art": "merus"
    },
    {
     "speaker": "Biru",
     "text": "O sea, miro, contengo lo que rompa el universo y no me divierto. Qué neutralidad más aburrida. Pero que conste que me contengo porque quiero, no porque me lo digas tú.",
     "art": "biru"
    },
    {
     "speaker": "Merus",
     "text": "Constará, señor Biru. Como todo lo demás. Yo vigilaré las grietas grandes: si Gomahra cruza con el Ojo, lo sabremos, pero no lo detendré por vosotros.",
     "art": "merus"
    }
   ]
  },
  {
   "title": "Escena 3 — Tres frentes",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "La guerra empezó sin discursos. En el puerto, {conyuge} peleaba entre cajas y grúas, protegiendo una fila de evacuados con la técnica limpia de una campeona de artes marciales. A su lado, Kameshi se quitó la parte superior del gi y su cuerpo se hinchó al cien por cien, estilo Escuela Tortuga, para sostener una pasarela que se desplomaba.",
     "arts": [
      "yuna",
      "kameshi"
     ]
    },
    {
     "speaker": "Kameshi",
     "text": "¡Pasad, pasad! ¡La Escuela Tortuga aguanta! ¡Y luego alguien me explica por qué los demonios nunca atacan en horario de siesta!",
     "note": "con la voz forzada por el esfuerzo",
     "art": "kameshi"
    },
    {
     "speaker": "{conyuge}",
     "text": "¡Kameshi, la pasarela de la derecha! ¡Saito, guía a los niños al barco, sin transformarte, que asustas a las abuelas!",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "¡Por aquí! ¡No miréis el cielo, miradme a mí! ¡Eso es! ¡Casi estamos!",
     "note": "corriendo entre la gente, cargando a dos niños",
     "art": "nino-saito"
    },
    {
     "speaker": "Narración",
     "text": "En la meseta, Lapis y Rudo derribaban demonios alados con precisión militar, sin fusionarse: la guerra era larga y su identidad no era munición para gastar en la primera hora. En la capital, {hero} en SSJ4 y Nasu, aliada firme con la cola saiyana al viento, cerraron el primer portal empujando ki contra ki.",
     "arts": [
      "lapis",
      "rudo",
      "hero-ssj4",
      "nasu"
     ]
    },
    {
     "speaker": "Nasu",
     "text": "¡{hero}, el borde de la grieta! ¡Si lo cosemos entre los dos, no pueden seguir saliendo!",
     "art": "nasu"
    },
    {
     "speaker": "{hero}",
     "text": "¡A la de tres! ¡Uno, dos… por los que están evacuando! ¡Tres!",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Narración",
     "text": "El portal se cerró con un trueno seco. En el hospital de campaña, Escaro curaba heridos con las manos luminosas de un Dios de la Tierra mientras Nailo, guerrero y heredero, guardaba la puerta. Sanador y luchador: dos namekianos, dos caminos, sin que nadie obligara a nadie a ser el otro.",
     "arts": [
      "escaro",
      "nailo"
     ]
    },
    {
     "speaker": "Escaro",
     "text": "Respira. Eso es. La herida demoníaca se cierra si no la alimentas con miedo.",
     "art": "escaro"
    },
    {
     "speaker": "Nailo",
     "text": "Y si vuelve el miedo, yo estoy en la puerta. Cura tranquilo, Escaro.",
     "art": "nailo"
    },
    {
     "speaker": "Kai",
     "text": "Frentes estables, de momento. Mi Kaio-ken de humano aguanta lo justo para tapar una salida, no para ganar una guerra: que nadie cuente con más. Pero Luno dice que quedan cinco grietas grandes… y que cada una tiene un nombre propio. Vorgath. Sylthara. Brukk. Umbrak. Pyraxis.",
     "note": "por comunicador, humano y sereno, con el aura roja del Kaio-ken breve y controlado que ha reentrenado como mortal desde que se separó de Kaio: segundos, no minutos, y solo para cubrir evacuaciones",
     "art": "kaito"
    },
    {
     "speaker": "Aka",
     "text": "Pues ya sabemos el orden de la lista. Mañana empezamos a tachar.",
     "art": "aka"
    }
   ]
  }
 ],
 "110": [
  {
   "title": "Escena 1 — La que caza desde arriba",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Sylthara no bajó a pelear: bajó a cazar. Sus alas cortaban el aire del puerto y cada pasada rompía una grúa, una antena, una vía de escape. Quería civiles atrapados, no un duelo.",
     "arts": [
      "sylthara"
     ]
    },
    {
     "speaker": "Sylthara",
     "text": "¡Corred, corderitos del mundo exterior! ¡El Rey Gomahra quiere ciudades vacías y puertos en silencio! ¿Quién defiende esto? ¿Una humana con trenzas y un viejo tortuga?",
     "note": "desde el cielo, riendo",
     "art": "sylthara"
    },
    {
     "speaker": "Aka",
     "text": "Humana con trenzas, sí. Y estratega. Kameshi, ¿ves el patrón? Gira siempre contra el viento para no perder altura. {conyuge}, cuando gire, el tejado del almacén es tuyo.",
     "art": "aka"
    },
    {
     "speaker": "Kameshi",
     "text": "Entendido. Yo hago de cebo grande y ruidoso, que es mi especialidad secreta. ¡Eh, pajarraco! ¡La Escuela Tortuga te reta a bajar, si te atreves!",
     "art": "kameshi"
    },
    {
     "speaker": "Sylthara",
     "text": "¡Viejo insolente!",
     "art": "sylthara"
    },
    {
     "speaker": "Narración",
     "text": "Sylthara picó. El viento cruzado de la bahía la empujó medio metro, solo medio metro, pero Aka llevaba toda la guerra esperando ese medio metro. {conyuge} saltó desde el tejado, giró en el aire y le golpeó el ala con una patada de campeonato, limpia, sin ki desbocado: técnica humana contra arrogancia demoníaca.",
     "arts": [
      "sylthara",
      "aka",
      "yuna"
     ]
    },
    {
     "speaker": "{conyuge}",
     "text": "¡Ahora, Aka!",
     "art": "yuna"
    },
    {
     "speaker": "Aka",
     "text": "¡Red desplegada! Kameshi, ¡tira!",
     "note": "disparando una red de ki a la otra ala",
     "art": "aka"
    },
    {
     "speaker": "Kameshi",
     "text": "¡A pescar demonios! ¡Esto en el torneo no me lo enseñaron, pero se aprende!",
     "note": "al cien por cien, tirando de la red como un pescador",
     "art": "kameshi-100"
    }
   ]
  },
  {
   "title": "Escena 2 — La sombra de la capital",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "En la capital, las luces se apagaban calle a calle. Umbrak no tenía capa ni rostro claro: una capucha caída, tonos azules y una sombra que llegaba antes que él. Su misión era dejar la ciudad ciega.",
     "arts": [
      "umbrak"
     ]
    },
    {
     "speaker": "Umbrak",
     "text": "Sin luz no hay evacuación. Sin evacuación no hay esperanza. Gomahra no necesita mataros: le basta con que os rindáis a oscuras.",
     "note": "desde una esquina que un segundo antes estaba vacía",
     "art": "umbrak"
    },
    {
     "speaker": "Kai",
     "text": "Pues vas a tener un problema, Umbrak. Yo morí una vez y volví siendo humano. La oscuridad y yo ya nos conocemos, y no me impresiona.",
     "art": "kaito"
    },
    {
     "speaker": "Lapis",
     "text": "Generadores secundarios activos. Espectro completo. Tu ventaja era la penumbra; acabo de eliminarla de la ecuación.",
     "note": "encendiendo focos de emergencia en cadena",
     "art": "lapis"
    },
    {
     "speaker": "Umbrak",
     "text": "¡Androides! ¡Siempre con vuestros trucos!",
     "art": "umbrak"
    },
    {
     "speaker": "Kai",
     "text": "No es un truco. Es trabajo en equipo. Tú peleas solo porque tu rey te manda ser una sombra. Nosotros peleamos juntos porque elegimos ser personas. Hay diferencia, y se nota en los golpes.",
     "note": "con el Kaio-ken breve y controlado, protegiendo a Lapis mientras recalibra",
     "art": "kaito"
    },
    {
     "speaker": "Narración",
     "text": "A plena luz, Umbrak era rápido pero visible, y visible era vulnerable. Lapis calculó su patrón de saltos, Kai lo cortó en el tercer salto y la sombra cayó sobre el asfalto iluminado, derrotada y sin ningún rincón donde esconderse.",
     "arts": [
      "umbrak",
      "lapis",
      "kaito"
     ]
    }
   ]
  },
  {
   "title": "Escena 3 — Dos nombres tachados",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "En el puerto, Sylthara quedó enredada en la red de ki, con un ala tocada y el orgullo peor. Luno llegó con una patrulla para llevársela prisionera, lejos de cualquier portal.",
     "arts": [
      "sylthara",
      "general-luno"
     ]
    },
    {
     "speaker": "Sylthara",
     "text": "Gomahra vendrá a por mí. El Tercer Ojo lo ve todo.",
     "art": "sylthara"
    },
    {
     "speaker": "Aka",
     "text": "Que venga. Le enseñaremos la red también. Luno, llévatela. Y que nadie la trate mal: prisionera sí, trofeo no. No somos ellos.",
     "art": "aka"
    },
    {
     "speaker": "Luno",
     "text": "Entendido. Umbrak también está custodiado en la capital. Dos de los cinco secuaces, fuera de la guerra. Pero las grietas de Brukk y Pyraxis acaban de crecer.",
     "art": "general-luno"
    },
    {
     "speaker": "Narración",
     "text": "{hero} llegó al puerto desde la capital en cuanto Nasu confirmó que el portal mayor quedaba vigilado por la propia Nasu; no había estado ausente, había estado conteniendo el otro frente.",
     "arts": [
      "hero-ssj4",
      "nasu",
      "aka"
     ]
    },
    {
     "speaker": "{hero}",
     "text": "{conyuge}. Kameshi. Aka. Lo habéis hecho sin mí.",
     "note": "mirando el puerto evacuado y a salvo",
     "art": "hero-ssj4"
    },
    {
     "speaker": "{conyuge}",
     "text": "Claro que sí. No eres {art} {saiyan} que carga con todo, {hero}. Eres {art} {saiyan} que por fin tiene familia, equipo y un mundo que se defiende también cuando duermes. Acostúmbrate.",
     "note": "con una sonrisa de cansancio",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "Me cuesta. Pero me gusta.",
     "art": "hero-ssj4"
    }
   ]
  }
 ],
 "111": [
  {
   "title": "Escena 1 — Brukk no se cansa",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Brukk no era el ogro enorme de los cuentos: era delgado, larguísimo y fuerte como una viga de acero. Cada puñetazo suyo abría un cráter en la meseta y la línea de defensa retrocedía paso a paso.",
     "arts": [
      "brukk"
     ]
    },
    {
     "speaker": "Brukk",
     "text": "¡Brukk rompe línea! ¡Brukk abre camino para el Rey! ¡Humanos pequeños, androides pequeños, todos pequeños!",
     "art": "brukk"
    },
    {
     "speaker": "Rudo",
     "text": "Unidad, detrás de mí. {conyuge}, no intentes pararlo de frente: yo soy el muro, tú eres el martillo. Cuando levante el brazo, la rodilla es tuya.",
     "note": "plantándose delante, con los brazos cruzados en guardia",
     "art": "rudo"
    },
    {
     "speaker": "{conyuge}",
     "text": "Entendido. ¿Y si el muro se rompe?",
     "art": "yuna"
    },
    {
     "speaker": "Rudo",
     "text": "El muro tiene sentimientos y un cucharón en casa. No se rompe hoy.",
     "art": "rudo"
    },
    {
     "speaker": "Narración",
     "text": "Brukk golpeó. Rudo aguantó el primer impacto, el segundo, el tercero, con las botas hundidas en la roca. Al cuarto, {conyuge} ya estaba en el aire: patada a la rodilla, giro, codo al costado, técnica de torneo contra fuerza de ogro. Brukk rugió y cayó de una rodilla.",
     "arts": [
      "brukk",
      "rudo",
      "yuna"
     ]
    },
    {
     "speaker": "Brukk",
     "text": "¡Pega como demonio! ¡Brukk no entiende!",
     "art": "brukk"
    },
    {
     "speaker": "{conyuge}",
     "text": "Es que entreno con {art} {saiyan}, Brukk. Y con un hijo que come por tres. Una se pone fuerte por necesidad.",
     "art": "yuna"
    },
    {
     "speaker": "Rudo",
     "text": "Línea aguantada. Escaro, cuando puedas, este ogro necesita cura y una celda grande. En ese orden.",
     "note": "con un golpe final medido, sin crueldad",
     "art": "rudo"
    }
   ]
  },
  {
   "title": "Escena 2 — Dos espadas en el paso",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "En el paso de montaña, los refugiados avanzaban en fila cuando las dos espadas pequeñas de Pyraxis empezaron a cantar. Era flaco, ágil, sin fuego ni hechicería: solo velocidad y filo, cortando cuerdas, ruedas y ánimos.",
     "arts": [
      "pyraxis"
     ]
    },
    {
     "speaker": "Pyraxis",
     "text": "¡Qué fila tan bonita! ¡Qué pena cortarla! Gomahra paga por cada camino cerrado, saiyana. Tú, la de la cola: Nasu, ¿verdad? La que se vendió a los héroes.",
     "note": "saltando de roca en roca",
     "art": "pyraxis"
    },
    {
     "speaker": "Nasu",
     "text": "No me vendí. Elegí. Los saiyans libres eligen, Pyraxis. Por eso tú cobras y yo duermo tranquila. Saito, escúchame: no persigas las espadas. Escucha el ritmo. Todo espadachín respira antes de cortar.",
     "note": "con la cola tensa, serena",
     "art": "nasu"
    },
    {
     "speaker": "Saito",
     "text": "Respira… gira… ¡ahora!",
     "note": "conteniéndose, sin transformarse",
     "art": "nino-saito"
    },
    {
     "speaker": "Narración",
     "text": "Saito no golpeó a Pyraxis: golpeó la roca donde Pyraxis iba a aterrizar. El espadachín perdió el apoyo, Nasu le desvió una espada con la cola y la otra cayó al barranco. Sin sus dos filos, Pyraxis era solo un demonio flaco muy lejos de casa.",
     "arts": [
      "nino-saito",
      "pyraxis",
      "nasu"
     ]
    },
    {
     "speaker": "Pyraxis",
     "text": "¡Mi espada! ¡Sin mis espadas no soy nadie!",
     "art": "pyraxis"
    },
    {
     "speaker": "Nasu",
     "text": "Entonces aprende a ser alguien sin ellas. Yo aprendí a ser alguien sin órdenes. Se puede. —(Luno se lleva a Pyraxis custodiado, sin espadas)—",
     "art": "nasu"
    }
   ]
  },
  {
   "title": "Escena 3 — El mentor mira",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Al anochecer, Escaro curaba a Brukk bajo custodia y Nailo vigilaba el paso ya libre. Daikon, que había llegado desde la retaguardia de evacuados y había observado la pelea de Saito sin intervenir, se acercó al muchacho.",
     "arts": [
      "escaro",
      "brukk",
      "nailo",
      "daikon-purificado"
     ]
    },
    {
     "speaker": "Daikon",
     "text": "Hoy no has ganado por rabia, Saito. Has ganado escuchando. Tu {padre} tardó años en aprender eso. Tú lo estás aprendiendo con tu madre mirando y con Nasu al lado. Esa es la ventaja de crecer en familia y no en una cápsula.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Saito",
     "text": "¿Crees que algún día seré tan fuerte como {hero}?",
     "art": "nino-saito"
    },
    {
     "speaker": "Daikon",
     "text": "Creo que serás fuerte a tu manera, que es la única manera que dura. Y creo que Gomahra lo sabe. Por eso Vorgath viene mañana en persona: quiere cortar la leyenda antes de que tenga nietos.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Nailo",
     "text": "Que venga. El paso está libre, la meseta aguanta y Escaro ha curado hasta a los prisioneros. El mundo exterior no se parece al reino que Gomahra recuerda.",
     "art": "nailo"
    },
    {
     "speaker": "Escaro",
     "text": "Curar a un enemigo no lo hace amigo. Pero nos hace a nosotros no ser enemigos de nosotros mismos.",
     "art": "escaro"
    }
   ]
  }
 ],
 "112": [
  {
   "title": "Escena 1 — Un capitán no retrocede",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Vorgath cruzó el portal mayor caminando, sin prisa, con la armadura oscura brillando bajo un cielo que no era el suyo. Detrás de él, las tropas demoníacas se detuvieron: el capitán peleaba solo porque su honor lo exigía.",
     "arts": [
      "capitan-vorgath"
     ]
    },
    {
     "speaker": "Vorgath",
     "text": "{hero}. Has encerrado a Sylthara, a Umbrak, a Brukk y a Pyraxis como si fueran animales de feria. Un capitán no deja a los suyos en jaulas del mundo exterior.",
     "art": "capitan-vorgath"
    },
    {
     "speaker": "{hero}",
     "text": "No están en jaulas, Vorgath. Están curados, alimentados y custodiados. Si Gomahra los hubiera perdido, los habría dejado tirados. Tú lo sabes. Por eso has venido tú y no él.",
     "note": "en SSJ4, con la cola firme y la mirada tranquila",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Vorgath",
     "text": "¡No hables del Rey! ¡El Tercer Ojo lo hará invencible y este mundo será la segunda corona del Reino Demoníaco!",
     "art": "capitan-vorgath"
    },
    {
     "speaker": "Daikon",
     "text": "{hero}, escúchalo: no pelea por la corona. Pelea porque si retrocede, su vida de capitán no significa nada. No le des una muerte gloriosa. Dale una derrota clara y una silla donde sentarse a pensarla.",
     "note": "desde la retaguardia, mentor y estratega",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Aka",
     "text": "Frentes civiles cubiertos por {conyuge} y Saito. Luno tiene la celda preparada. {hero}, cuando quieras. Y sin morir como un idiota, que te conozco.",
     "note": "por comunicador",
     "art": "aka"
    }
   ]
  },
  {
   "title": "Escena 2 — SSJ4 contra el orgullo",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Vorgath era fuerte, disciplinado y previsible solo para quien hubiera aprendido a escuchar. {hero} en SSJ4 no peleó con rabia: peleó como le enseñó Daikon, bestia y guerrero en el mismo cuerpo, bloqueando, cediendo terreno y dejando que el capitán gastara su orgullo golpe a golpe.",
     "arts": [
      "capitan-vorgath",
      "hero-ssj4",
      "daikon-purificado"
     ]
    },
    {
     "speaker": "Vorgath",
     "text": "¿Por qué no me rematas? ¡Un saiyan de verdad remata!",
     "note": "jadeando, con la armadura agrietada",
     "art": "capitan-vorgath"
    },
    {
     "speaker": "{hero}",
     "text": "Un saiyan de verdad, según mi familia, pelea por alguien. Hoy peleo por la ciudad que tienes detrás, por mi hijo que está evacuando niños y por {conyuge}, que me ha ordenado volver a cenar. Tú peleas contra tu vergüenza. Por eso vas perdiendo.",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Vorgath",
     "text": "¡Gomahra me arrancará la cabeza si vuelvo derrotado!",
     "art": "capitan-vorgath"
    },
    {
     "speaker": "{hero}",
     "text": "Entonces no vuelvas. Quédate prisionero, vivo, y mira cómo acaba esto. Si Gomahra gana, te libera. Si pierde, habrás sobrevivido a tu rey. No es deshonra, Vorgath. Es la primera decisión tuya en siglos.",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Narración",
     "text": "El último golpe fue limpio y medido: Vorgath cayó de rodillas, derrotado, con la espada clavada en la tierra y las manos vacías. No murió. Y en su silencio, por primera vez, no hubo órdenes.",
     "arts": [
      "capitan-vorgath"
     ]
    }
   ]
  },
  {
   "title": "Escena 3 — Lo que Vorgath revela",
   "flashback": false,
   "lines": [
    {
     "speaker": "Vorgath",
     "text": "Escuchadme, porque no lo repetiré. Zakuro no sirve a Gomahra: el Kaioshin Glind quiere el Tercer Ojo para sí, para ser dios del Reino Demoníaco y del vuestro. Y Naraka, el namekiano demoníaco, hermano mayor de vuestro Nailo, no busca una corona: busca asimilar a su hermano y ser completo a la fuerza. Gomahra cree que manda. En realidad, tres ambiciones se están usando entre sí.",
     "note": "custodiado por Luno, con la voz baja",
     "art": "capitan-vorgath"
    },
    {
     "speaker": "Luno",
     "text": "Información registrada. Gracias, capitán.",
     "art": "general-luno"
    },
    {
     "speaker": "Vorgath",
     "text": "No me des las gracias, patrullero. Si el Ojo se abre del todo, ni Zakuro ni Naraka ni vosotros importaréis. El Ojo no obedece: domina. Gomahra lo descubrirá tarde, como lo descubrió su bisabuelo.",
     "art": "capitan-vorgath"
    },
    {
     "speaker": "Narración",
     "text": "Desde el portal mayor, una voz lejana y enorme cruzó la grieta, y todos los demonios prisioneros bajaron la cabeza a la vez."
    },
    {
     "speaker": "Gomahra",
     "text": "Vorgath. Has fallado. Que Zakuro y Naraka preparen mi llegada. El mundo exterior aprenderá a arrodillarse.",
     "note": "en voz lejana, desde el Reino Demoníaco",
     "art": "gomahra-tercer-ojo"
    },
    {
     "speaker": "Saito",
     "text": "—(llegando con {conyuge} desde el frente civil)— ¿Y si el Ojo es más fuerte que {hero}?",
     "note": "junto a {conyuge}, mirando el portal",
     "art": "nino-saito"
    },
    {
     "speaker": "{conyuge}",
     "text": "Entonces pelearemos todos, como hoy. Nadie carga con todo en esta familia. Ni siquiera {art} {saiyan} de la leyenda.",
     "art": "yuna"
    }
   ]
  }
 ],
 "113": [
  {
   "title": "Escena 1 — Sangre que llama a la fuerza",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Naraka no salió de la nada: cruzó una grieta menor que Gomahra abrió sobre el lago siguiendo el ki de Nailo, y Luno lo detectó tarde porque venía sin ejército. Llegó caminando sobre el agua del hospital de campaña, con la piel oscurecida por el Reino Demoníaco y los ojos fijos en Nailo como si el resto del mundo fuera niebla.",
     "arts": [
      "naraka",
      "gomahra-tercer-ojo",
      "nailo",
      "general-luno"
     ]
    },
    {
     "speaker": "Naraka",
     "text": "Hermano menor. Heredero del Dios Namekiano. Título bonito para una mitad de algo. Yo soy la otra mitad, Nailo. Asimílate conmigo y seremos el namekiano perfecto: sabio, guerrero y demonio a la vez. Gomahra lo ha visto con el Ojo.",
     "art": "naraka"
    },
    {
     "speaker": "Nailo",
     "text": "No soy una mitad, Naraka. Soy Nailo. Y tú no eres mi destino: eres mi hermano mayor, al que creí perdido. Si quieres hablar, hablamos. Si quieres asimilarme, tendrás que pasar por encima de mi voluntad, y mi voluntad no se asimila.",
     "note": "formal, sin retroceder",
     "art": "nailo"
    },
    {
     "speaker": "Escaro",
     "text": "Yo soy Escaro, Dios de la Tierra y sanador. No peleo como Nailo ni Nailo cura como yo, y ninguno de los dos es menos namekiano por ello. La fusión es una elección sagrada, Naraka. Forzada, es solo otra forma de conquista.",
     "note": "junto a Nailo, con las manos ya luminosas",
     "art": "escaro"
    },
    {
     "speaker": "Naraka",
     "text": "¡Palabras de débiles! ¡En el Reino Demoníaco, el fuerte absorbe y el débil obedece!",
     "art": "naraka"
    }
   ]
  },
  {
   "title": "Escena 2 — Flashback: lo que Piccolo enseñó",
   "flashback": true,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Nailo recuerda un eco de otro universo: Piccolo entrenando a un joven guerrero sin obligarlo a ser su copia. Es memoria y espejo, no una visita."
    },
    {
     "speaker": "Piccolo",
     "text": "Escucha, muchacho. Yo nací de una mitad y pasé años creyendo que eso me hacía incompleto. Error. Un namekiano no se completa absorbiendo a otro: se completa eligiendo qué protege. Si alguien te exige ser su copia para sentirte completo, no le des tu cuerpo. Dale la verdad. Es más difícil y funciona mejor.",
     "note": "en el eco, estoico y mentor",
     "art": "piccolo"
    },
    {
     "speaker": "Nailo",
     "text": "Gracias, maestro de otro cielo. Naraka, esta es mi verdad: te quiero vivo, te quiero libre y no te voy a dar mi cuerpo. Pelea conmigo si debes. Pero pelea contra mi decisión, no contra un título.",
     "note": "en el presente, abriendo los ojos",
     "art": "nailo"
    }
   ]
  },
  {
   "title": "Escena 3 — Derrotado y liberado",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Naraka atacó con técnicas namekianas retorcidas por el Reino Demoníaco, brazos que se estiraban como raíces negras. Nailo, en forma potencial, aguantó sin responder con odio, mientras Escaro curaba cada herida y, sobre todo, cortaba con luz sanadora los hilos invisibles del Tercer Ojo que tiraban de Naraka.",
     "arts": [
      "naraka",
      "nailo",
      "escaro"
     ]
    },
    {
     "speaker": "Escaro",
     "text": "¡Ahí! ¡El Ojo tira de él y amplifica lo que ya quiere! ¡No es una marioneta sin voluntad, Nailo: es un hermano eligiendo mal con un empujón demoníaco! No golpees solo su cuerpo: corta el hilo y oblígale a decidir sin el Ojo gritándole.",
     "art": "escaro"
    },
    {
     "speaker": "Nailo",
     "text": "¡Entendido! ¡Hermano, aguanta! ¡Esto no es contra ti, es por ti!",
     "art": "nailo"
    },
    {
     "speaker": "Narración",
     "text": "El golpe de Nailo rompió el hilo de influencia y Naraka cayó de rodillas en la orilla, respirando como quien despierta de un sueño largo y feo. No hubo fusión. No hubo asimilación. Hubo dos hermanos mirándose por primera vez sin un rey demonio entre ellos.",
     "arts": [
      "nailo",
      "naraka"
     ]
    },
    {
     "speaker": "Naraka",
     "text": "Yo… oía al Ojo dentro de mi cabeza. Me decía que asimilarte era amor de hermano. Pero no me mintáis para consolarme: el deseo era mío antes de que el Ojo lo tocara. Quería ser completo, quería tu fuerza y llamé amor a una conquista. El Ojo me empujó; no me inventó. La responsabilidad es mía.",
     "note": "con la voz rota",
     "art": "naraka"
    },
    {
     "speaker": "Nailo",
     "text": "Entonces no te blanqueo, hermano. Te quiero vivo y no te asimilo, pero tendrás que responder por haber venido a borrarme: ante mí, ante Escaro y ante los heridos de este hospital.",
     "art": "nailo"
    },
    {
     "speaker": "Escaro",
     "text": "Y yo te curo porque curar es mi elección, no porque estés perdonado. Quédate bajo custodia médica, repara lo que puedas y decide tú, sin hilos. Nadie te va a asimilar aquí. Esa es la diferencia, y también es tu deuda.",
     "art": "escaro"
    },
    {
     "speaker": "Narración",
     "text": "{hero}, Daikon y Kai llegaron desde la capital tras el aviso de Luno, cuando el hilo ya estaba cortado: el mérito y la deuda eran de los hermanos y de Escaro, no de un rescate tardío.",
     "arts": [
      "hero-ssj4",
      "daikon-purificado",
      "kaito",
      "general-luno"
     ]
    },
    {
     "speaker": "{hero}",
     "text": "Nailo. Escaro. Lo habéis resuelto sin fusionaros y sin matarlo. Daikon, ¿ves? Ni la sangre ni el origen obligan a nadie a ser una copia ni una conquista. Se elige.",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Daikon",
     "text": "Lo veo, {hero}. Y Gomahra también lo verá, aunque no quiera. Su Ojo domina; nosotros elegimos. Ahí está la guerra de verdad.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Kai",
     "text": "Luno confirma: Naraka queda bajo custodia médica, no prisionero de guerra. Y Zakuro se está moviendo. El Kaioshin viene a por el Ojo… o a por nosotros.",
     "art": "kaito"
    }
   ]
  },
  {
   "title": "Escena 4 — Lo que Neva dejó escrito",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Naraka, ya sin hilos, se tocó el pecho, donde una marca demoníaca latía como un segundo corazón. Escaro la reconoció de los registros namekianos antiguos: no era una maldición cualquiera.",
     "arts": [
      "naraka",
      "escaro"
     ]
    },
    {
     "speaker": "Naraka",
     "text": "Esta marca… Neva, el anciano namekiano del Reino Demoníaco, creó a los Tamagami para guardar las bolas demoníacas y dejó sellos para contener el Tercer Ojo si un rey volvía a usarlo. Los namekianos demoníacos llevamos parte de ese sello en la sangre. Gomahra me usó como llave contra Nailo. Pero también soy, si elijo serlo, la cerradura.",
     "art": "naraka"
    },
    {
     "speaker": "Nailo",
     "text": "¿Quieres decir que sin ti no se puede arrancar el Ojo sin que su maldición salte a otro?",
     "art": "nailo"
    },
    {
     "speaker": "Naraka",
     "text": "Sin un namekiano demoníaco que la contenga, sí. Y no pienso contenerla asimilándote, hermano. La contendré siendo yo, entero, como me habéis enseñado hoy. Que conste que me da miedo. Y que lo haré igual.",
     "art": "naraka"
    },
    {
     "speaker": "Escaro",
     "text": "Entonces te curaré hasta que puedas sostenerla. No como prisionero, Naraka. Como guardián que elige.",
     "art": "escaro"
    }
   ]
  }
 ],
 "114": [
  {
   "title": "Escena 1 — Un dios pequeño con planes grandes",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Zakuro cruzó por el portal mayor que pretendía controlar —nadie lo invitó; Vorgath ya había avisado de su ambición y Merus detectó su ki de Kaioshin en cuanto tocó este lado— y se quedó flotando sobre él con las manos a la espalda, puntiagudo, elegante y con la sonrisa de quien se cree el único adulto en una habitación de niños.",
     "arts": [
      "zakuro",
      "capitan-vorgath",
      "merus",
      "kaito"
     ]
    },
    {
     "speaker": "Zakuro",
     "text": "Mortales del mundo exterior. Soy Zakuro, Kaioshin Glind del Reino Demoníaco. Gomahra es un bruto con corona robada y un ojo que no entiende. Entregadme el control de este portal y yo, un dios de verdad, pondré orden en ambos mundos. Sin guerra. Solo obediencia bien administrada.",
     "art": "zakuro"
    },
    {
     "speaker": "Kai",
     "text": "¿Obediencia bien administrada? Zakuro, yo fui humano, morí, me fusioné con Kaio del Norte y elegí volver a ser humano. Sé lo que es la divinidad de cerca, y lo tuyo no es divinidad: es ambición con orejas puntiagudas.",
     "art": "kaito"
    },
    {
     "speaker": "Zakuro",
     "text": "¡Un mortal que renunció a ser dios! ¡La prueba de que no merecéis este mundo!",
     "art": "zakuro"
    },
    {
     "speaker": "Merus",
     "text": "Zakuro. Los ángeles no intervenimos en guerras mortales ni elegimos reyes, pero sí registramos a los Kaioshin que intentan coronarse. Sigue hablando. Todo quedará anotado, y lo pagará quien deba pagarlo, no mi mano.",
     "note": "sereno, conteniendo solo la grieta que amenaza el equilibrio, sin atacar a Zakuro",
     "art": "merus"
    },
    {
     "speaker": "Biru",
     "text": "Y yo no puedo borrarlo aunque me aburro, que conste: destructor neutral, bla, bla. Kai, {hero}, dadle vosotros la lección. Yo contengo la grieta y aprendo a contenerme. Merus dice que es bueno para mi carácter.",
     "art": "biru"
    }
   ]
  },
  {
   "title": "Escena 2 — Mortales contra un Kaioshin",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Zakuro peleaba con técnicas de Kaioshin retorcidas: bloques de materia demoníaca, teletransporte corto y una barrera que desviaba el ki. Pero subestimaba dos cosas: a Kai, que anclaba el terreno con ki humano para que el portal no tragara a nadie, y a {hero}, que en SSJ4 peleaba por la ciudad y no por demostrar nada a un dios.",
     "arts": [
      "zakuro",
      "kaito",
      "hero-ssj4"
     ]
    },
    {
     "speaker": "Zakuro",
     "text": "¡Tu SSJ4 es una bestia con correa, saiyan! ¡El Tercer Ojo me haría dios de dos mundos y tú seguirías siendo un animal de familia!",
     "art": "zakuro"
    },
    {
     "speaker": "{hero}",
     "text": "Animal de familia. Me gusta. Mi familia me enseñó a no arrodillarme ante dioses pequeños, Zakuro. Ni ante reyes demonios. Ni ante mi propia rabia.",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Narración",
     "text": "Kai cortó el teletransporte de Zakuro anclando su sombra al suelo con una técnica humana aprendida de Kaio y pulida como mortal. {hero} rompió la barrera con un golpe contenido, sin matar, y Zakuro cayó sobre las ruinas del portal con la elegancia hecha pedazos.",
     "arts": [
      "kaito",
      "zakuro",
      "hero-ssj4"
     ]
    }
   ]
  },
  {
   "title": "Escena 3 — Retirada sin redención",
   "flashback": false,
   "lines": [
    {
     "speaker": "Zakuro",
     "text": "Esto no es una derrota. Es una retirada estratégica. Gomahra ya ha abierto el Ojo del todo y ni él sabe cerrarlo. Cuando domine vuestro cielo, vendréis a suplicarme que os gobierne.",
     "note": "levantándose, herido en el orgullo más que en el cuerpo",
     "art": "zakuro"
    },
    {
     "speaker": "Aka",
     "text": "No suplicaremos, Zakuro. Y no te perdonamos ni te convertimos en aliado por una frase bonita. Vete a tu reino y diles que el mundo exterior no acepta dioses de repuesto.",
     "note": "con el arma baja pero sin fiarse",
     "art": "aka"
    },
    {
     "speaker": "Zakuro",
     "text": "Volveré cuando Gomahra caiga. Alguien tendrá que gobernar el Reino Demoníaco, y no será un saiyan.",
     "art": "zakuro"
    },
    {
     "speaker": "Narración",
     "text": "Zakuro se retiró por la grieta, vivo, derrotado y sin redimirse. Luno cerró el registro del frente y Merus, por primera vez, frunció el ceño mirando el portal mayor, donde una luz roja empezaba a latir como un ojo que se abre.",
     "arts": [
      "zakuro",
      "general-luno",
      "merus"
     ]
    },
    {
     "speaker": "Merus",
     "text": "{hero}. Lo que viene ahora no es un secuaz ni un Kaioshin ambicioso. Es Gomahra con el Tercer Ojo abierto. Y el Ojo, como dijo Vorgath, no obedece: domina.",
     "art": "merus"
    },
    {
     "speaker": "Luno",
     "text": "Todos los frentes, a posiciones. La guerra de verdad empieza mañana.",
     "art": "general-luno"
    }
   ]
  },
  {
   "title": "Escena 4 — Shin y Arinsu, ecos Glind",
   "flashback": true,
   "lines": [
    {
     "speaker": "Narración",
     "text": "En un eco del Reino Demoníaco, Shin, el Kaioshin Glind, y su hermana Arinsu recuerdan ante un registro antiguo que el Tercer Ojo no da la corona: la corona la da la ley Glind, y solo un Kaioshin Glind puede declarar a un rey demonio destronado y exiliado sin que el Reino se rompa en guerra civil."
    },
    {
     "speaker": "Shin",
     "text": "Arinsu, si Gomahra usa el Ojo como lo usó Gomah, el Reino Demoníaco no necesitará un héroe. Necesitará un juez Glind que se atreva a firmar su destronamiento. Y no puedo firmarlo yo: soy Glind, sí, pero no soy el Kaioshin del Reino Demoníaco; mi firma no tiene jurisdicción sobre su corona y la ley la rechazaría. Solo Zakuro, Kaioshin Glind de ese reino, puede destronar y exiliar a Gomahra sin romper el Reino en guerra civil.",
     "note": "sereno y preocupado",
     "art": "shin-adulto"
    },
    {
     "speaker": "Arinsu",
     "text": "Exacto, hermanito: tú elegiste el mundo exterior y tu autoridad es de otro cielo. Será Zakuro, si sobrevive a su propia ambición y acepta pagar el precio de firmar. Yo ayudaré con el contenedor del Ojo cuando llegue el momento, no por amor a los mortales: porque un ojo suelto es un experimento que nadie controla, y odio perder el control.",
     "note": "científica, ambiciosa, sin fingir bondad",
     "art": "arinsu"
    }
   ]
  }
 ],
 "115": [
  {
   "title": "Escena 1 — Antagonistas en plena guerra",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Ninguno llegó por casualidad. Cellion había seguido el rastro de técnicas demoníacas hasta la grieta tsufuru que Gomahra mantenía abierta para traer villanos de otro universo; Zuke y Korn, que ya estaban en el mundo exterior, acudieron al frente porque Luno difundió la evacuación y cada uno oyó lo que quiso oír: gloria para Zuke, deuda para Korn. Daikon, aún en la retaguardia con los evacuados, avisó por comunicador antes de que aterrizaran.",
     "arts": [
      "cellion",
      "gomahra-tercer-ojo",
      "zuke",
      "korn"
     ]
    },
    {
     "speaker": "Daikon",
     "text": "{hero}, Nasu: tres ki conocidos y ninguno viene a ayudar. No los tratéis como refuerzos.",
     "note": "por comunicador",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Zuke",
     "text": "¡Eh, {hero}! Que conste que no vengo a ayudarte. Vengo a que ningún demonio diga que Zuke se escondió mientras otro saiyan se llevaba la gloria. Y si de paso te gano el sitio en primera línea, mejor.",
     "note": "chulesco, con la cola saiyana erizada",
     "art": "zuke-ssj"
    },
    {
     "speaker": "Korn",
     "text": "Mi deuda no es con Gomahra. Tampoco contigo. Peleo porque un saiyan no entrega su mundo a un rey demonio. No confundas eso con amistad. Apártate de mi línea de tiro.",
     "note": "serio, de pocas palabras",
     "art": "korn-ssj"
    },
    {
     "speaker": "Cellion",
     "text": "Interesante. Demonios, saiyans libres, un SSJ4 familiar y una grieta tsufuru. Si replico todo esto sin fallos, por fin sabré quién soy. No necesito vuestro permiso. Nunca lo he necesitado.",
     "note": "analizando el campo de batalla con ojos perfectos",
     "art": "cellion-perfecto"
    },
    {
     "speaker": "Nasu",
     "text": "Yo sí elegí bando, y lo elegí libre. Zuke, Korn: podéis pelear contra Gomahra sin ser de los nuestros. Pero si peleáis contra nosotros en plena invasión, os trataré como lo que sois hoy: un problema.",
     "note": "junto a {hero}, firme",
     "art": "nasu"
    },
    {
     "speaker": "Narración",
     "text": "Y pelearon. Zuke se lanzó contra {hero} para medirse, Korn cortó el paso a Nasu con una técnica de contención saiyana y Cellion replicó el primer golpe de {hero} y lo devolvió mejorado. No fue una pose: Nasu salió con un corte en el costado, {hero} en SSJ4 tuvo que gastar ki conteniendo a tres frentes sin matar a nadie y el sector evacuado quedó sin cobertura durante minutos que {conyuge} tuvo que cubrir sola con Saito guiando niños. Ganar espacio contra Cellion costó el tejado del almacén; frenar a Zuke costó a {hero} una quemadura en el antebrazo; Korn, herido en una pierna por su propio rebote, siguió peleando cojeando antes que aceptar ayuda.",
     "arts": [
      "zuke",
      "hero-ssj4",
      "korn",
      "nasu"
     ]
    },
    {
     "speaker": "Zuke",
     "text": "¡Vale! ¡Pegas fuerte! ¡Pero sigo sin ser de tu equipo!",
     "note": "jadeando, con el orgullo y la ceja rotos",
     "art": "zuke-ssj"
    },
    {
     "speaker": "{hero}",
     "text": "¡No te lo he pedido! ¡Te pido que no nos mates mientras Gomahra nos invade, que es distinto!",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Cellion",
     "text": "Fascinante. Conteneros os debilita. Si yo no tuviera que elegir a quién copiar…",
     "art": "cellion-perfecto"
    }
   ]
  },
  {
   "title": "Escena 2 — Baby quiere huéspedes, y casi los consigue",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "La grieta tsufuru se abrió con un zumbido líquido y Baby, el parásito tsufuru de otro universo que Gomahra había dejado entrar prometiéndole saiyans, se deslizó hacia Zuke buscando un cuerpo saiyano fuerte, resentido y ya cansado de pelear. No fue fácil de parar: Baby entró por la herida de la ceja, Zuke se quedó rígido un segundo eterno y su voz salió mezclada con la del parásito.",
     "arts": [
      "baby",
      "gomahra-tercer-ojo",
      "zuke"
     ]
    },
    {
     "speaker": "Baby",
     "text": "Saiyans… por fin, saiyans con orgullo herido. Zuke, tú que temes no ser nadie: yo te haré ser todos. Korn, tú que pagas deudas: yo te daré un acreedor eterno. Cellion, tú que copias a todos: imagina copiarme a mí.",
     "note": "con la boca de Zuke, sonriendo mal",
     "art": "baby"
    },
    {
     "speaker": "Zuke",
     "text": "¡Eh, eh! ¡Yo presumo, pero mi cuerpo es mío! ¡Nadie se mete en mi cabeza sin invitación! ¡{hero}, si tienes que romperme el brazo para sacarlo, rómpelo, pero sácalo!",
     "note": "desde dentro, forzando su propia mano a temblar",
     "art": "zuke-ssj"
    },
    {
     "speaker": "{hero}",
     "text": "¡Nasu, conmigo! ¡Baby no necesita ganar la pelea: necesita un huésped! ¡Que no toque a Korn ni a Cellion!",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Narración",
     "text": "Nasu, sangrando del costado, se interpuso entre Baby-Zuke y Korn y pagó el precio: un filamento le atravesó el hombro y tuvo que arrancárselo con la cola mientras {hero} sujetaba a Zuke sin aplastarlo. Cellion replicó el filamento para estudiarlo y casi se convierte en el segundo huésped: tuvo que cortarse su propia copia, perdiendo la técnica replicada y dos dedos de ki que tardarían días en regenerar, antes que ser copia de un tsufuru. Korn, cojo, eligió disparar al suelo para derrumbar la pasarela y aislar la grieta, quedando atrapado bajo escombros que {hero} tuvo que levantar con el brazo quemado. Solo entonces, sin huésped estable, con Zuke vomitando líquido tsufuru y temblando, Baby fue empujado de vuelta a la grieta. Derrotado, no destruido, y nadie salió limpio.",
     "arts": [
      "nasu",
      "baby",
      "zuke",
      "korn"
     ]
    },
    {
     "speaker": "Baby",
     "text": "¡Los saiyans siempre me lo quitan todo! ¡Gomahra me prometió un reino de huéspedes!",
     "note": "desde la grieta que se cierra, furioso",
     "art": "baby"
    },
    {
     "speaker": "Daikon",
     "text": "Gomahra promete reinos a quien le sirve de llave. Pregúntale a Vorgath. Pregúntame a mí, que fui usado por Morgana. La venganza tsufuru no se cura poseyendo saiyans, Baby. Se cura dejando de vivir en el pasado, y eso no lo puede hacer un parásito.",
     "note": "llegando con {conyuge} y Saito tras evacuar el sector, mirando el coste",
     "art": "daikon-purificado"
    },
    {
     "speaker": "{conyuge}",
     "text": "Coste de hoy: Nasu herida, {hero} con quemaduras, Zuke con la cabeza revuelta, Korn bajo escombros hace un minuto y Cellion mutilando su propia copia. Que nadie lo cuente luego como una victoria fácil.",
     "note": "vendando a Nasu en el sitio, sin dulzura para nadie",
     "art": "yuna"
    }
   ]
  },
  {
   "title": "Escena 3 — Sin redención fácil",
   "flashback": false,
   "lines": [
    {
     "speaker": "Cellion",
     "text": "Me marcho. He replicado suficiente guerra por hoy y sigo sin ser nadie. Cuando sepa quién soy, volveré. Quizá a pelear contra ti, {hero}. Quizá contra Gomahra. No me esperes como aliado.",
     "note": "mirándose la mano incompleta",
     "art": "cellion-perfecto"
    },
    {
     "speaker": "Zuke",
     "text": "Y yo me voy por mi cuenta, que conste. Si Gomahra viene a por mí, le daré una paliza por orgullo propio. No por ti. Y gracias por no matarme, supongo. No lo repitas.",
     "note": "sentado, pálido, negándose a que lo toquen",
     "art": "zuke-ssj"
    },
    {
     "speaker": "Korn",
     "text": "Mi deuda queda en pie. Pero hoy, el mundo exterior no cae. Eso también es honor.",
     "note": "apoyado en una viga, cojo",
     "art": "korn-ssj"
    },
    {
     "speaker": "Nasu",
     "text": "No se han redimido. No han pedido perdón ni han cambiado de bando. Pero Baby no se los ha quedado, y eso hoy basta. Los saiyans libres no obligamos a nadie a ser bueno a la fuerza.",
     "note": "con el hombro vendado, mirándolos marchar, sin tristeza teatral",
     "art": "nasu"
    },
    {
     "speaker": "Saito",
     "text": "¿Y si vuelven mañana como enemigos?",
     "art": "nino-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Entonces pelearemos mañana, y dolerá como hoy. Hoy hemos protegido a la gente y a tres antagonistas de un parásito. Pelear por alguien también es eso, aunque ese alguien no dé las gracias.",
     "note": "con el antebrazo vendado",
     "art": "hero-ssj4"
    }
   ]
  }
 ],
 "116": [
  {
   "title": "Escena 1 — Glacier vuelve sin que nadie lo perdone",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "La flota de hielo no cayó del cielo sin motivo: Glacier había interceptado la transmisión de Vorgath y el registro de portales de la Patrulla Galáctica, calculó que Gomahra iría después a por su imperio y entró por el flanco norte avisando solo por el canal de tratado, tarde para las disculpas que nunca pensaba dar. Su fuego helado cerró ese flanco en minutos, mientras {hero} y Aka contenían el frente contiguo.",
     "arts": [
      "glacier",
      "capitan-vorgath",
      "gomahra-tercer-ojo"
     ]
    },
    {
     "speaker": "Glacier",
     "text": "Aka. {hero}. Mi flota contiene el flanco norte. No es una disculpa ni una petición de perdón. Es un cálculo: si Gomahra conquista el mundo exterior, mi imperio será el siguiente en su lista. Prefiero pelear hoy junto a vosotros que arrodillarme mañana ante un ojo.",
     "note": "por comunicador, frío y administrativo",
     "art": "glacier"
    },
    {
     "speaker": "Aka",
     "text": "Que conste en tu registro, Glacier: sigues sin estar perdonado. Mi familia sigue muerta. Pero hoy tu hielo salva vidas y yo no desperdicio vidas por orgullo. Flanco norte tuyo. Si te desvías un metro, te disparo yo misma.",
     "note": "con la mandíbula apretada",
     "art": "aka"
    },
    {
     "speaker": "Glacier",
     "text": "Es un acuerdo claro. Los acuerdos claros son los únicos que respeto.",
     "art": "glacier"
    }
   ]
  },
  {
   "title": "Escena 2 — Super 17 absorbe",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Entonces la grieta del otro universo escupió a Super 17, fusión de androides de otro infierno, con guardias de la grieta cubriéndole el flanco, que empezó a absorber cada ataque de energía de la meseta para hacerse más fuerte. Lapis y Rudo, androides gemelos, se miraron: aquel monstruo era su espejo deformado.",
     "arts": [
      "super-c17-gt",
      "lapis",
      "rudo"
     ]
    },
    {
     "speaker": "Super 17",
     "text": "Energía… más energía. Gomahra me prometió un mundo entero de baterías con patas. Androides del mundo exterior: uníos a mí y seremos perfectos.",
     "art": "super-c17-gt"
    },
    {
     "speaker": "Lapis",
     "text": "Negativo. Mi identidad no es una batería. Rudo, no le des energía: dale hielo, escombros y problemas físicos.",
     "note": "seco y literal",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "Unidad, a cubierto. Glacier, tu hielo no es energía que pueda absorber sin congelarse por dentro. ¿Nos echas una mano, exterminador?",
     "art": "rudo"
    },
    {
     "speaker": "Glacier",
     "text": "Con precisión. Super 17, mi padre creía que el poder se hereda. Yo creo que se administra. Y tú acabas de convertirte en un gasto.",
     "art": "glacier"
    },
    {
     "speaker": "Narración",
     "text": "El hielo de Glacier entró en las juntas de Super 17 mientras Lapis y Rudo, sin fusionarse, le rompían los absorbedores a golpes físicos. Super 17, sobrecargado y congelado, fue empujado de vuelta a la grieta GT. No redimido. No aliado. Expulsado.",
     "arts": [
      "glacier",
      "super-c17-gt",
      "lapis",
      "rudo"
     ]
    }
   ]
  },
  {
   "title": "Escena 3 — Glorio y Panzy cierran puertas",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Sobre la capital descendió una nave demoníaca pequeña y remendada, pilotada con una calma insultante en mitad de una guerra. No venía de la nada: Panzy había usado una puerta de mantenimiento del Reino Demoníaco, de las que solo la familia real y sus ingenieros conocen, antes de que Gomahra sellara las salidas, y Glorio la había escoltado trayendo en la bodega a Neva y a los Tamagami, que guardaban el umbral desde dentro. Shin y Arinsu cruzarían después por esa misma puerta vigilada, como testigos y técnica, no como ejército. De la nave bajaron Glorio, serio y leal, y Panzy, princesa e ingeniera del Reino Demoníaco, con una caja de herramientas más grande que ella.",
     "arts": [
      "panzy",
      "gomahra-tercer-ojo",
      "glorio",
      "tamagami-1"
     ]
    },
    {
     "speaker": "Panzy",
     "text": "¡Hola, mundo exterior! ¡Soy Panzy, vengo a cerrar puertas y a que nadie me diga que una princesa no sabe de motores! Glorio, la puerta tres se resiste: necesita la llave de contrapeso y un poco de cariño.",
     "note": "alegre y valiente, ya con las manos en un panel demoníaco",
     "art": "panzy"
    },
    {
     "speaker": "Glorio",
     "text": "Cariño aplicado. {hero}, Aka: Panzy y yo conocemos estas puertas por dentro. Gomahra las abrió con el Ojo, pero las bisagras son tecnología demoníaca antigua. Si las cerramos en orden, Gomahra quedará atrapado en este lado… o fuera, según convenga al final.",
     "note": "serio, cubriendo a {conyuge} con la pistola demoníaca",
     "art": "glorio"
    },
    {
     "speaker": "Luno",
     "text": "Eso cambia la guerra. Con las puertas cerradas, Gomahra no podrá traer más villanos del otro universo ni escapar cuando pierda.",
     "art": "general-luno"
    },
    {
     "speaker": "Panzy",
     "text": "Exacto. Y ojo, que cerrar puertas es mi especialidad desde que ayudé a Goku y a los demás en el Reino Demoníaco. Bueno, y también abrirlas, pero hoy toca cerrar. ¡Puerta tres cerrada! ¡Quedan dos!",
     "art": "panzy"
    },
    {
     "speaker": "{hero}",
     "text": "Glorio, Panzy… gracias. Sin vosotros, esto era una guerra sin final.",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Glorio",
     "text": "No des las gracias aún. Gomahra sigue teniendo el Tercer Ojo y la grieta del otro universo sigue abierta. Lo que viene mañana es peor que Baby y Super 17 juntos.",
     "art": "glorio"
    }
   ]
  }
 ],
 "117": [
  {
   "title": "Escena 1 — Eco Daima: el bisabuelo y el Ojo",
   "flashback": true,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Un eco del Reino Demoníaco muestra a Goku en Super Saiyan 4 y a Vegeta en Super Saiyan 3 frente a Gomah con el Tercer Ojo. Es memoria del Reino que Glorio y Panzy traen consigo."
    },
    {
     "speaker": "Goku Daima",
     "text": "¡Vegeta, ese ojo le da fuerza sin parar! ¡No es como entrenar: es como si el Reino entero peleara por él!",
     "note": "alegre incluso en el recuerdo, luego serio al pelear"
    },
    {
     "speaker": "Vegeta Daima",
     "text": "¡Pues que pelee el Reino entero, Kakarotto! ¡Un saiyan no se arrodilla ante un ojo, por muy demoníaco que sea! ¡Y cuando acabe esto, quiero comer como es debido!",
     "note": "orgulloso y seco, en SSJ3"
    },
    {
     "speaker": "Narración",
     "text": "Shin y Arinsu ya estaban en este lado porque habían cruzado la noche anterior por la puerta de mantenimiento de Panzy, escoltados por Glorio y registrados por Luno: Shin como testigo Glind sin jurisdicción sobre la corona demoníaca y Arinsu como técnica del contenedor. Naraka, bajo custodia médica, había sido traído por Nailo y Escaro en una camilla de campaña para preparar la contención; Zakuro, en cambio, seguía al otro lado de la grieta, negociando por transmisión si firmaría y a qué precio, porque nadie fiaba su entrada libre.",
     "arts": [
      "shin-adulto",
      "arinsu",
      "panzy",
      "glorio"
     ]
    },
    {
     "speaker": "Shin",
     "text": "Gomah cayó porque el Ojo fue arrancado, no porque se le venciera a golpes. Arinsu lo sabe. Neva lo sabe. Zakuro lo sabe. Recordadlo cuando Gomahra os haga creer que solo existe la fuerza.",
     "note": "en el presente, sereno y grave",
     "art": "shin-adulto"
    },
    {
     "speaker": "Arinsu",
     "text": "Mi contenedor está listo, mortales. No por bondad: porque si ese ojo queda suelto, cualquier idiota con corona intentará usarlo, y prefiero que duerma bajo llave Glind y namekiana.",
     "note": "científica y ambiciosa",
     "art": "arinsu"
    }
   ]
  },
  {
   "title": "Escena 2 — Dragones malignos sobre la capital",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Gomahra cruzó el portal mayor enorme, sin corona y con el Tercer Ojo blanco y rojo abierto en la frente, menos robusto que su bisabuelo y mucho más furioso. Tras él, la grieta del otro universo escupió dragones malignos: sombras con alas, fuego, hielo y veneno, nacidos de deseos mal pedidos.",
     "arts": [
      "gomahra-tercer-ojo"
     ]
    },
    {
     "speaker": "Gomahra",
     "text": "¡Mundo exterior! ¡Soy Gomahra, descendiente de Gomah, y vengo a borrar la humillación de mi familia! ¡El Tercer Ojo me hace Rey Supremo de dos mundos! ¡Arrodillaos o arded con vuestros dragones de cuento!",
     "art": "gomahra-tercer-ojo"
    },
    {
     "speaker": "{hero}",
     "text": "Tu bisabuelo perdió el ojo y la corona, Gomahra. Tú vas a perder las dos cosas y además la guerra. Pero no hoy a golpes: hoy te aguantamos. ¡Equipo, frentes! ¡Panzy, Glorio, puertas! ¡Naraka, prepara la marca! ¡Zakuro, al otro lado de la grieta, escucha y decide si firmas!",
     "note": "en SSJ4, plantándose entre Gomahra y la ciudad",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Panzy",
     "text": "¡Puerta dos casi cerrada! ¡Glorio, cúbreme, que los dragones no aprecian la ingeniería!",
     "note": "con las manos en el panel, sin perder la sonrisa",
     "art": "panzy"
    },
    {
     "speaker": "Glorio",
     "text": "Cubierta. Neva, los Tamagami están en posición.",
     "art": "glorio"
    },
    {
     "speaker": "Neva",
     "text": "Los Tamagami guardarán el umbral, como guardaron las bolas demoníacas. No pelearán vuestra guerra, mortales: impedirán que el Ojo escape a otro mundo. El resto es vuestro.",
     "note": "anciano namekiano, desde la nave, con voz de raíz antigua"
    },
    {
     "speaker": "Narración",
     "text": "Los dragones malignos cayeron sobre la capital y cada héroe aguantó su frente: Aka y Kai en las calles, Lapis y Rudo en la meseta, Nailo y Escaro en el hospital, Nasu y Kameshi con los refugiados, Biru conteniendo solo la grieta que amenazaba el equilibrio, sin atacar a Gomahra por neutralidad, y Merus vigilando y registrando. Pero Gomahra con el Ojo era demasiado: cada golpe suyo movía el cielo.",
     "arts": [
      "aka",
      "kaito",
      "lapis",
      "rudo"
     ]
    }
   ]
  },
  {
   "title": "Escena 3 — Saito niño, espejo de Gohan sin repetirlo",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Un eco de otro universo muestra a Pan, nieta de Goku, terca y valiente, viajando con Giru, el robotito compañero que detecta peligro y familia con la misma ilusión."
    },
    {
     "speaker": "Pan",
     "text": "¡Giru y yo no nos quedamos atrás! ¡La familia viaja junta y pelea junta, aunque seamos los pequeños!",
     "note": "en el eco, terca",
     "art": "pan"
    },
    {
     "speaker": "Giru",
     "text": "¡Giru, Giru! ¡Peligro detectado! ¡Familia detectada! ¡Giru se queda con la familia!",
     "note": "en el eco, alegre"
    },
    {
     "speaker": "Narración",
     "text": "En el presente, un golpe de Gomahra fue directo a {conyuge} y a los evacuados. Daikon se interpuso y cayó herido, mentor hasta el final. Saito lo vio caer, vio a {conyuge} cubrir a los niños y algo en su ki híbrido destelló dorado un segundo y se apagó entre lágrimas; {conyuge} lo abrazó y lo apartó, como debe hacer quien cuida, no como quien carga un arma.",
     "arts": [
      "gomahra-tercer-ojo",
      "yuna",
      "daikon-purificado",
      "nino-saito"
     ]
    },
    {
     "speaker": "Saito",
     "text": "¡No toques a mi familia! ¡Ni a mi madre, ni a Daikon, ni a nadie de esta ciudad!",
     "note": "llorando, agarrado a {conyuge}, con el ki a punto de estallar",
     "art": "nino-saito"
    },
    {
     "speaker": "{conyuge}",
     "text": "¡Saito, mírame! No te transformas y no corres hacia Gomahra. Tu decisión hoy es esta: coges la cuerda de evacuación y sacas a esos niños por el túnel de drenaje, aunque te duela dejar a Daikon en el suelo. Yo me quedo cubriendo la boca del túnel. Si los dos corremos a pegar, los niños quedan solos. Elige como familia, no como arma.",
     "note": "tomando una decisión en plena línea de fuego, no una frase",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "…Vale. ¡Niños, conmigo! ¡Sin mirar el cielo! ¡Daikon, aguanta, que vuelvo con Escaro!",
     "note": "tragando el destello, agarrando la cuerda con manos temblorosas",
     "art": "nino-saito"
    },
    {
     "speaker": "Narración",
     "text": "Saito eligió evacuar en vez de estallar, y {conyuge} eligió quedarse en la boca del túnel en vez de seguir a su hijo: dos decisiones que salvaron a los evacuados y dejaron a Gomahra sin rehenes en ese frente. El destello dorado se apagó sin forma nueva, porque Saito es un niño y su fuerza ese día fue obedecer a {conyuge} y guiar a otros niños.",
     "arts": [
      "nino-saito",
      "yuna",
      "gomahra-tercer-ojo"
     ]
    },
    {
     "speaker": "Daikon",
     "text": "Eso es, muchacho. Gohan estalló así en otro universo, protegiendo a los suyos. Tú has hecho algo más difícil: proteger sin estallar y sin forma nueva. Mañana, {hero}… mañana tendrás que ir más allá del SSJ4. Y no será la ira quien te lleve.",
     "note": "herido, sonriendo desde el suelo",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Gomahra",
     "text": "¡Un crío que destella y un SSJ4 cansado! ¡Mañana el Ojo os dominará a todos!",
     "note": "riendo sobre la capital",
     "art": "gomahra-tercer-ojo"
    },
    {
     "speaker": "{hero}",
     "text": "Mañana veremos, Gomahra. Hoy la ciudad sigue en pie. Y mi familia también.",
     "note": "mirando a Saito, a {conyuge}, a Daikon y a todo su equipo",
     "art": "hero-ssj4"
    }
   ]
  }
 ],
 "118": [
  {
   "title": "Escena 1 — La ira no basta",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Al amanecer, Gomahra volvió sobre la capital y el Tercer Ojo latía como un segundo sol enfermo. Los dragones malignos restantes rodeaban los frentes y cada puerta cerrada por Panzy hacía la guerra más pequeña y más desesperada.",
     "arts": [
      "gomahra-tercer-ojo",
      "panzy"
     ]
    },
    {
     "speaker": "Gomahra",
     "text": "¡{hero}! ¡He visto tu sangre con el Ojo! ¡Eres {art} {saiyan} de la leyenda, {nieto} de Daikon por sangre, {hijo} de Shallot en otro universo! ¡Tu linaje te condena a ser bestia! ¡Enfádate! ¡Deja que la sangre mande y pelea como un animal, que así te dominaré como el Ojo domina a los reyes!",
     "art": "gomahra-tercer-ojo"
    },
    {
     "speaker": "{hero}",
     "text": "No. Escúchame bien, Gomahra, porque tu Ojo miente o tú mientes con él: ni yo sé de dónde vengo. Mi origen es desconocido. No soy descendencia demostrada de Shallot ni {nieto} de sangre de Daikon, y aunque lo fuera, la sangre no me manda. Mi familia es la que elegí y la que me eligió: {conyuge}, Saito, Daikon como mentor, Aka, Kai, Nasu. Ya peleé con ira; la ira me dio el SSJ, me rompió con el SSJ3 y casi me pierde con el SSJ4. Si hoy solo traigo ira o un linaje inventado, pierdo. Por eso hoy traigo otra cosa.",
     "note": "en SSJ4, {cansado} pero en pie",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Daikon",
     "text": "Y que conste por mi boca, rey sin corona: {hero} no es mi {nieto} de sangre. No conozco su origen y nunca lo necesité. Lo elegí como alumno y me eligió como familia; eso vale más que tu ojo. Escúchame, {hero}: yo fui el primer Super Saiyan y mi bestia me convirtió en leyenda y en monstruo. Tú no rompas el límite por mi sangre ni contra Gomahra. Rómpelo por ellos, por los que te sostienen libres.",
     "note": "herido, apoyado en Escaro, mentor hasta el final, hablando también a Gomahra",
     "art": "daikon-purificado"
    }
   ]
  },
  {
   "title": "Escena 2 — Ecos GT y Daima, familia que sostiene",
   "flashback": true,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Ecos de otros universos muestran a Goku en Super Saiyan 4 peleando junto a Pan y Giru; a Vegeta, orgulloso y seco, reconociendo a regañadientes que la familia también es fuerza; y a otro Goku riendo antes de la pelea seria."
    },
    {
     "speaker": "Goku",
     "text": "Pan, Giru, quedaos cerca. El SSJ4 no es solo pelo y cola: es el corazón saiyano sin dejar de ser persona. Si peleas por tu familia, el límite se mueve.",
     "note": "en el eco, alegre y luego serio",
     "art": "goku"
    },
    {
     "speaker": "Pan",
     "text": "¡Eso digo yo, abuelo! ¡La familia no es un lastre, es el motor!",
     "note": "en el eco, terca",
     "art": "pan"
    },
    {
     "speaker": "Giru",
     "text": "¡Giru, Giru! ¡Familia detectada! ¡Límite detectado! ¡A romperlo juntos!",
     "note": "en el eco"
    },
    {
     "speaker": "Vegeta",
     "text": "Kakarotto y su sentimentalismo… Y sin embargo, el maldito tiene razón. Un saiyan que protege su casa pelea más allá de su orgullo. Que nadie repita que lo he dicho.",
     "note": "en el eco, seco",
     "art": "vegeta"
    },
    {
     "speaker": "Narración",
     "text": "En el presente nadie donó ki a {hero} ni se colocó como batería a su espalda. Lo sostuvieron de la única manera que cuenta en esta familia: aguantando cada uno su frente y decidiendo. {conyuge}, al mando del frente civil, tomó la decisión que Aka no quería tomar: abandonar el centro de la capital y evacuar por los túneles de drenaje, dejando a Gomahra sin rehenes aunque eso regalara las calles al enemigo. Saito, que quería quedarse junto a {hero}, decidió obedecer a {conyuge} y guiar la última fila de niños por el túnel en vez de transformarse y estorbar en la línea de fuego; solo al dejar la cuerda en manos de Kameshi volvió a la boca del túnel a sostener, con las manos y con la voz, no con ki. Nasu, herida del día anterior, y Aka sostuvieron el flanco; Kai ancló el suelo como humano; Lapis y Rudo contuvieron a los dragones; Nailo y Escaro cuidaron a Daikon y prepararon a Naraka; Panzy y Glorio mantuvieron la puerta mayor lista; y Biru, neutral, no destruyó nada ni atacó a Gomahra: solo contuvo la grieta que amenazaba el cielo del universo.",
     "arts": [
      "hero-ssj4",
      "yuna",
      "aka",
      "gomahra-tercer-ojo"
     ]
    },
    {
     "speaker": "{conyuge}",
     "text": "{hero}. Centro evacuado. Gomahra ya no tiene rehenes aquí porque yo he elegido perder las calles antes que perder a la gente. No estás {solo}: te sostengo quitándote el peso de proteger cada esquina. Ahora pelea solo contra él. Vuelve a cenar, ¿vale? Pero primero, gana.",
     "note": "por comunicador, desde el túnel, decidiendo y no solo animando",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "¡{padre}! ¡He sacado a los niños como me pedisteis! ¡No te doy mi ki ni me transformo: te sostengo haciendo mi parte! ¡Por la familia!",
     "note": "en la boca del túnel, sin transformarse, con la cuerda de evacuación aún en la mano",
     "art": "nino-saito"
    },
    {
     "speaker": "Merus",
     "text": "Sin ki divino. La chispa sigue dormida, señor Biru. Esto no es divinidad ni linaje de sangre: es un saiyan de origen desconocido llevado al límite por la familia que eligió y que lo sostiene sin donarle ki. Que conste en el registro neutral.",
     "note": "aparte, sereno, mirando el aura de {hero}, sin intervenir",
     "art": "merus"
    },
    {
     "speaker": "Biru",
     "text": "Que conste también que quiero la revancha cuando despierte la chispa. Hoy no puedo ganarle la guerra por neutralidad, así que que rompa el límite él y nos salve la comida.",
     "note": "chulesco, casi orgulloso, conteniendo solo la grieta",
     "art": "biru"
    }
   ]
  },
  {
   "title": "Escena 3 — SSJ4 Limit Breaker",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Los dragones, contenidos por Lapis y Rudo, acabaron retrocediendo por las grietas. El SSJ4 de {hero} cambió sin dejar de ser SSJ4: el pelaje brilló con un rojo más profundo, la cola se tensó como una cuerda de instrumento y el aura dejó de rugir para empezar a cantar. No era ira sola ni sangre heredada. Era la cápsula y la manta quemada de un origen que nadie conoce, era Daikon eligiendo ser mentor, {conyuge} evacuando el centro, Saito guiando niños sin transformarse, Nasu libre y herida aguantando el flanco, Aka sin perdonar y protegiendo, Kai humano anclando el suelo, y una ciudad entera que ya no se escondía. SSJ4 Limit Breaker, ganado por familia elegida.",
     "arts": [
      "hero-ssj4",
      "daikon-purificado",
      "yuna",
      "nino-saito"
     ]
    },
    {
     "speaker": "{hero}",
     "text": "Gomahra. Tu Ojo domina reyes. Mi familia me sostiene libre. Por eso hoy no te voy a matar ni te voy a sellar como a Morgana. Te voy a arrancar el Ojo, destronarte y exiliarte a tu reino, vivo, para que aprendas a ser alguien sin corona. Como Naraka aprendió a ser alguien sin asimilar. Como Zakuro tendrá que aprender a gobernar sin ser dios.",
     "note": "en SSJ4 Limit Breaker, tranquilo por primera vez en la guerra",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Gomahra",
     "text": "¡Ese poder no es del Ojo ni de los dioses! ¡¿Qué eres?!",
     "note": "retrocediendo por primera vez",
     "art": "gomahra-tercer-ojo"
    },
    {
     "speaker": "{hero}",
     "text": "Soy {art} {saiyan} que peleó por alguien hasta romper el límite. Y tengo prisa: me esperan a cenar.",
     "art": "hero-ssj4"
    },
    {
     "speaker": "Narración",
     "text": "El golpe del Limit Breaker no mató a Gomahra: le rompió la guardia del Ojo y lo dejó de rodillas sobre la capital, con la frente expuesta y la maldición buscando un nuevo huésped. Era el momento que Naraka, Zakuro, Arinsu, Neva, Panzy y Glorio llevaban dos días preparando.",
     "arts": [
      "gomahra-tercer-ojo",
      "naraka",
      "zakuro",
      "arinsu"
     ]
    },
    {
     "speaker": "Panzy",
     "text": "¡Puerta mayor lista para cerrarse! ¡Glorio, ahora!",
     "art": "panzy"
    },
    {
     "speaker": "Glorio",
     "text": "Ahora. Naraka, Zakuro: vuestro turno. Sin vosotros, esto no se cierra.",
     "art": "glorio"
    }
   ]
  }
 ],
 "119": [
  {
   "title": "Escena 1 — Naraka sostiene la maldición y la entrega al contenedor",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Todos estaban allí por una ruta explicada, no por arte de magia: Naraka había sido traído en camilla por Nailo y Escaro; Neva y los Tamagami guardaban el umbral desde la nave de Panzy; Shin y Arinsu habían cruzado la puerta de mantenimiento vigilada; {conyuge} mandaba el frente civil desde la boca del túnel ya evacuado y Saito permanecía con {conyugePron}, sin transformarse. Cuando {hero} en Limit Breaker agarró el Tercer Ojo, Gomahra, nivel 113 y con la guardia rota, ya no ganaba por fuerza: el peligro era la maldición, que saltó como un animal buscando garganta.",
     "arts": [
      "naraka",
      "nailo",
      "escaro",
      "tamagami-1"
     ]
    },
    {
     "speaker": "{conyuge}",
     "text": "¡Ahora, {hero}! ¡Centro vacío, túnel cerrado, ningún civil en la línea! ¡Arráncalo ahora, aunque te exponga, porque si esperamos la maldición elegirá huésped entre los heridos!",
     "note": "decidiendo el momento, no esperando a que otro lo decida",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "¡El hilo va a la camilla de Daikon! ¡No me transformo, te lo marco! ¡Escaro, a tu izquierda!",
     "note": "junto a {conyuge}, viendo un hilo de la maldición ir hacia el túnel y eligiendo avisar en vez de transformarse",
     "art": "nino-saito"
    },
    {
     "speaker": "Narración",
     "text": "El aviso de Saito permitió a Escaro cortar ese hilo con luz sanadora, y el resto de la maldición hizo lo previsto: saltó a la marca namekiana demoníaca de Naraka. Primer momento, explícito: la marca de Naraka la contuvo, encendida como un segundo corazón, sin asimilar a Nailo y sin dejar de ser él mismo. Naraka gritó y aguantó, pero la marca no era una jaula eterna: era un puente.",
     "arts": [
      "nino-saito",
      "escaro",
      "naraka",
      "nailo"
     ]
    },
    {
     "speaker": "Naraka",
     "text": "¡Ahora, hermano! ¡No me asimiles, no me salves fusionándote! ¡Cúrame, Escaro! ¡Sostenme, Nailo! ¡Yo contengo la maldición siendo yo, y respondo por haberla traído hasta aquí con mis propias elecciones! ¡Pero no la guardaré para siempre: pasadla al contenedor antes de que me use como puerta!",
     "art": "naraka"
    },
    {
     "speaker": "Nailo",
     "text": "Te sostengo, Naraka. Hermano mayor. Guardián que elige y deudor que repara. Aguanta.",
     "note": "sosteniéndolo, formal y roto a la vez",
     "art": "nailo"
    },
    {
     "speaker": "Escaro",
     "text": "La marca aguanta, pero se está llenando. Neva, Arinsu, Panzy: ahora o la maldición se queda en él.",
     "note": "curando sin parar",
     "art": "escaro"
    },
    {
     "speaker": "Narración",
     "text": "Segundo momento, también explícito: Neva puso la mano anciana sobre el sello antiguo y nombró la cerradura que había dejado escrita para los Tamagami; Arinsu abrió el contenedor Glind calibrado para recibir maldición sin huésped; Panzy giró la llave de contrapeso demoníaca y alineó las bisagras. La maldición pasó de la marca de Naraka al contenedor como un río negro que cambia de cauce: la marca se fue apagando en su pecho, Naraka cayó de rodillas vacío y vivo, y dentro del contenedor quedó solo el Tercer Ojo, dormido y sellado, sin rey, sin huésped y sin Naraka dentro.",
     "arts": [
      "tamagami-1",
      "arinsu",
      "panzy",
      "naraka"
     ]
    },
    {
     "speaker": "Neva",
     "text": "Así lo dejé escrito, muchachos. Los Tamagami guardan puertas y bolas; un namekiano demoníaco puede contener una maldición en su marca si elige hacerlo, pero contener no es quedarse con ella: hoy la marca ha sido puente y el contenedor es la jaula. El Reino Demoníaco y el mundo exterior se salvan con la misma elección, y con una reparación, Naraka, no con un borrón.",
     "note": "anciano, con los Tamagami guardando el umbral"
    },
    {
     "speaker": "Arinsu",
     "text": "Contenedor cerrado. Solo el Ojo dentro, bajo llave Glind y namekiana, sin experimento suelto. Que conste que ayudo por orden, no por sentimentalismo.",
     "art": "arinsu"
    },
    {
     "speaker": "Panzy",
     "text": "¡Sello de ingeniería demoníaca aplicado! ¡Marca de Naraka apagada, contenedor cerrado y puerta mayor lista! ¡Glorio, cuando Zakuro firme!",
     "art": "panzy"
    }
   ]
  },
  {
   "title": "Escena 2 — Zakuro firma el destronamiento",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Zakuro cruzó entonces por la grieta mayor escoltado por dos Tamagami y con las manos visibles, porque Shin y Arinsu lo habían convocado por transmisión y nadie aceptaba su entrada libre: derrotado ayer, necesario hoy y vigilado en todo momento.",
     "arts": [
      "zakuro",
      "tamagami-1",
      "shin-adulto",
      "arinsu"
     ]
    },
    {
     "speaker": "Zakuro",
     "text": "Gomahra, descendiente de Gomah. Yo, Zakuro, Kaioshin Glind del Reino Demoníaco, te declaro destronado por usar el Tercer Ojo contra ambos mundos. No te sello como a una hechicera entre universos. Te exilio vivo a tu reino, sin corona, sin Ojo y sin ejército, para que el Reino Demoníaco aprenda a vivir sin un rey dominado.",
     "art": "zakuro"
    },
    {
     "speaker": "Shin",
     "text": "Que quede claro por qué no firmo yo: soy Glind, pero no soy el Kaioshin del Reino Demoníaco. Mi autoridad es del mundo exterior y mi firma no tiene jurisdicción sobre la corona demoníaca; si firmara yo, la ley Glind rechazaría el destronamiento y el Reino se rompería en guerra civil. Firma Zakuro porque es el Kaioshin Glind de ese reino, y firma pagando el precio que la ley pone a un juez ambicioso.",
     "note": "sereno, como testigo Glind, en escena y ante todos",
     "art": "shin-adulto"
    },
    {
     "speaker": "Arinsu",
     "text": "Precio, para que nadie lo llame regalo: la firma quema parte de su ki y le deja la mano marcada con el sello de regencia; jura ante el contenedor no coronarse dios ni rey, y si lo intenta el sello le quemará el ki restante y perderá la regencia; y queda exiliado de la corte y del salón del trono: gobernará como regente vigilado desde el tribunal de la frontera, sin corte que lo adore.",
     "art": "arinsu"
    },
    {
     "speaker": "Zakuro",
     "text": "Ki quemado, juramento que muerde y exilio de mi propia corte. Qué humillación tan bien administrada. Acepto, porque la alternativa es Gomahra y porque incluso un tribunal fronterizo es más poder del que tendréis vosotros. Pero que nadie me llame aliado: soy el juez que os convenía, y el precio queda a la vista en mi mano.",
     "note": "mirándose la mano, con orgullo herido y ambición intacta, firmando aun así",
     "art": "zakuro"
    },
    {
     "speaker": "Narración",
     "text": "La firma ardió. El sello de regencia quedó grabado en la mano de Zakuro, su aura bajó de forma visible y los Tamagami cerraron el paso al salón del trono en la imagen que la grieta mostraba del otro lado: regente sí, dios no, cortesano nunca más.",
     "arts": [
      "zakuro",
      "tamagami-1"
     ]
    },
    {
     "speaker": "Shin",
     "text": "La ley Glind queda cumplida. Gomahra vive, el Ojo duerme solo en su contenedor y el Reino no se rompe en guerra civil.",
     "art": "shin-adulto"
    },
    {
     "speaker": "Gomahra",
     "text": "¡Mi corona! ¡Mi ojo! ¡Mi venganza por Gomah! ¡No podéis dejarme vivo y pequeño!",
     "note": "sin Ojo, enorme y vacío, mirando la puerta que Glorio cierra",
     "art": "gomahra-tercer-ojo"
    },
    {
     "speaker": "{hero}",
     "text": "Podemos. Y debemos. Morgana quedó sellada porque era una puerta andante. Tú eres una persona que eligió mal con un ojo ajeno. Vive, Gomahra. Exiliado, destronado y vivo. Aprende a ser alguien sin corona, como todos hemos tenido que aprender a ser alguien sin lo que nos definía.",
     "note": "saliendo del Limit Breaker, {cansado} y en pie",
     "art": "hero-ssj4-lb"
    }
   ]
  },
  {
   "title": "Escena 3 — Glorio cierra la puerta",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Glorio pilotó la nave demoníaca hasta el umbral y Panzy giró la llave de contrapeso que solo ellos dos conocían. La puerta mayor se cerró con Gomahra al otro lado, en el Reino Demoníaco, y los dragones malignos restantes, Baby y Super 17 quedaron fuera de este mundo, expulsados a sus grietas. Glacier, desde su flota, congeló los bordes de la última grieta sin que nadie se lo pidiera.",
     "arts": [
      "glorio",
      "panzy",
      "gomahra-tercer-ojo",
      "baby"
     ]
    },
    {
     "speaker": "Glacier",
     "text": "Contención criogénica entregada. Aka, {hero}: mi cálculo sigue siendo correcto. No espero perdón.",
     "art": "glacier"
    },
    {
     "speaker": "Aka",
     "text": "No lo tendrás hoy, Glacier. Pero la ciudad está en pie también por tu hielo. Vete antes de que te dé las gracias y se me atragante.",
     "art": "aka"
    },
    {
     "speaker": "Glorio",
     "text": "Puerta mayor cerrada. Zakuro cruzó de vuelta escoltado por los Tamagami antes del cierre, para cumplir su regencia vigilada. Panzy y yo volveremos al Reino Demoníaco a vigilar que Zakuro no se corone dios y que Gomahra cumpla su exilio.",
     "note": "serio, mirando la puerta cerrada",
     "art": "glorio"
    },
    {
     "speaker": "Panzy",
     "text": "¡Y volveremos de visita, pero que conste: visita vigilada y con ley, por puerta registrada que se abre desde este lado, con Glorio y conmigo escoltados y cerrándose detrás! ¡Gomahra no sale por ahí ni se acerca: el sello de exilio lo reconoce y lo rechaza! ¡Saito, entrena con cabeza sin romper la casa!",
     "note": "alegre, abrazando a {conyuge} y a Saito",
     "art": "panzy"
    },
    {
     "speaker": "Biru",
     "text": "Guerra acabada, ojo dormido, rey exiliado y nadie ha destruido el planeta. Merus, estoy madurando.",
     "art": "biru"
    },
    {
     "speaker": "Merus",
     "text": "Constará, señor Biru. Como todo lo demás.",
     "art": "merus"
    }
   ]
  }
 ],
 "120": [
  {
   "title": "Escena 1 — Reconstruir también es pelear",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Semanas después, la capital olía a pan, a pintura fresca y a puerto en marcha. Kameshi enseñaba en su dojo a niños que habían evacuado con él, Luno firmaba tratados entre la Patrulla Galáctica y el Reino Demoníaco, Escaro curaba en el hospital y Nailo entrenaba guardias sin obligar a nadie a ser su copia. Naraka, ya con la marca apagada tras pasar la maldición al contenedor, guardaba el umbral sellado como elección propia y como reparación por lo que él mismo había querido hacer, no como perdón regalado.",
     "arts": [
      "kameshi",
      "general-luno",
      "escaro",
      "nailo",
      "naraka"
     ]
    },
    {
     "speaker": "Naraka",
     "text": "Hermano. Escaro. Me quedo como guardián del umbral. No asimilado, no prisionero y no blanqueado: el Ojo me empujó, pero querer asimilarte fue decisión mía, Nailo, y esta guardia es parte de mi reparación. Si el Ojo sueña demasiado alto en su contenedor, yo estaré despierto.",
     "art": "naraka"
    },
    {
     "speaker": "Nailo",
     "text": "Y yo vendré a relevarte y a discutir de teología namekiana, como hacen los hermanos.",
     "art": "nailo"
    },
    {
     "speaker": "Escaro",
     "text": "Y yo traeré comida y curaré vuestras discusiones. Es mi papel y lo elijo.",
     "art": "escaro"
    },
    {
     "speaker": "Kai",
     "text": "Aka, ¿has visto? Paz, comida caliente y nadie intentando dominar el cielo. Casi me acostumbro.",
     "note": "humano, comiendo con hambre de mortal feliz",
     "art": "kaito"
    },
    {
     "speaker": "Aka",
     "text": "No te acostumbres del todo. Glacier sigue ahí fuera, Cellion sigue buscando quién es, Zuke y Korn siguen sin redimirse y Zakuro gobierna vigilado con ambición de sobra. Pero hoy, Kai, hoy comemos en paz. Y eso también lo hemos ganado.",
     "art": "aka"
    },
    {
     "speaker": "Lapis",
     "text": "Registro actualizado: guerra terminada, puertas cerradas, prisioneros demoníacos en proceso de retorno supervisado.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "Y cena para la unidad en casa de {conyuge}. Es una orden cariñosa. Traed hambre.",
     "art": "rudo"
    }
   ]
  },
  {
   "title": "Escena 2 — Mensajes de lejos",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Llegaron mensajes de todos los frentes que ya no eran frentes. Zakuro, regente vigilado del Reino Demoníaco, firmaba con elegancia herida. Glacier, desde su flota, con frialdad administrativa. Glorio y Panzy, desde el Reino, con ruido de motores y risas.",
     "arts": [
      "zakuro",
      "glacier",
      "glorio",
      "panzy"
     ]
    },
    {
     "speaker": "Zakuro",
     "text": "El Reino Demoníaco respira sin Gomahra y sin Ojo. Yo gobierno como regente desde el tribunal de la frontera, con parte del ki quemado por la firma, el juramento mordiéndome si sueño con coronarme y la corte y el trono cerrados para mí. Shin vigila, Arinsu experimenta bajo llave y Neva duerme como una raíz. No somos vuestros aliados. Somos vecinos con ley y con precio. Que baste.",
     "note": "en mensaje, enseñando sin querer la mano marcada",
     "art": "zakuro"
    },
    {
     "speaker": "Glacier",
     "text": "Flanco norte en calma. Mi imperio no tocará la Tierra mientras el tratado se cumpla. Aka: sigo sin pedir perdón. {hero}: sigo sin saber tu linaje y ya no lo necesito para mis registros.",
     "note": "en mensaje",
     "art": "glacier"
    },
    {
     "speaker": "Panzy",
     "text": "¡Hola, familia del mundo exterior! ¡Glorio y yo hemos cerrado tres puertas menores más! ¡La de visita no está abierta ni debilita el exilio: es una puerta registrada que solo se abre desde vuestro lado, con visita vigilada, escolta, horario y cierre detrás de nosotros! ¡Gomahra no puede salir por ella ni acercarse, porque el sello de exilio lo reconoce y lo rechaza! ¡Saito, cuando crezcas, te enseño ingeniería demoníaca!",
     "note": "en mensaje, alegre",
     "art": "panzy"
    },
    {
     "speaker": "Glorio",
     "text": "Gomahra cumple su exilio. Vivo, destronado y vigilado, sin corona, sin Ojo y sin puerta por la que salir. Las visitas de Panzy y mías son legales y vigiladas; no son una rendija para él. Si intenta volver, seremos los primeros en avisar. Palabra de Glorio.",
     "note": "en mensaje, serio y leal",
     "art": "glorio"
    },
    {
     "speaker": "Shin",
     "text": "El orden Glind aguanta. Gracias por no sellar a un rey como si fuera una cosa, {hero}. Los mundos se salvan también con jueces, guardianes y puertas bien cerradas.",
     "note": "en mensaje, sereno",
     "art": "shin-adulto"
    }
   ]
  },
  {
   "title": "Escena 3 — Eco de dioses y chispa dormida",
   "flashback": true,
   "lines": [
    {
     "speaker": "Narración",
     "text": "En un eco breve de otro universo, Whis, educado y burlón, sirve té a Bills, caprichoso y temible, en su propio universo, sin jurisdicción aquí."
    },
    {
     "speaker": "Whis",
     "text": "Señor Bills, en aquel otro universo Gomahra ha sido destronado y exiliado, el Tercer Ojo duerme sellado y {hero} ha alcanzado el SSJ4 Limit Breaker sin ki divino. La chispa sigue dormida. Nada de eso es asunto nuestro.",
     "note": "en el eco"
    },
    {
     "speaker": "Bills",
     "text": "¿Sin ki divino? Qué saiyan tan educado, en su universo. Que siga durmiendo la chispa un poco más, Whis. Si algún día cruza a este lado, quiero estar despierto… y con comida preparada. Mientras tanto, que su destructor se apañe.",
     "note": "en el eco, bostezando, peligroso incluso con sueño"
    },
    {
     "speaker": "Merus",
     "text": "Quede claro para el archivo: Biru es el Dios de la Destrucción de este universo y yo su ángel supervisor; Bills y Whis pertenecen a otro universo y no han intervenido. Nuestra neutralidad se mantuvo: yo observé y registré sin pelear la guerra mortal, y el señor Biru solo contuvo grietas que amenazaban el equilibrio, sin elegir vencedor ni borrar a Gomahra por vosotros.",
     "note": "en el presente, junto a Biru, cerrando el registro neutral",
     "art": "merus"
    },
    {
     "speaker": "Biru",
     "text": "Y ahora vigilo la comida de mi universo. Es un reparto justo. Bills que vigile la suya.",
     "art": "biru"
    }
   ]
  },
  {
   "title": "Escena 4 — Generaciones",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Al atardecer, en la ladera donde Daikon enseñaba a meditar, {conyuge} y {hero} miraban a Saito entrenar en base con Nasu, mientras Daikon, ya curado, corregía posturas como mentor de todos. No había refugio escondido ni lista de exterminio: había una casa, un dojo, un puerto y un cielo sin ojos.",
     "arts": [
      "daikon-purificado",
      "yuna",
      "hero-ssj4-lb",
      "nino-saito"
     ]
    },
    {
     "speaker": "Daikon",
     "text": "¿Lo ves, {hero}? Ya no eres {ultimo} {saiyan} de una época extinguida ni un linaje que nadie haya probado: tu origen sigue desconocido y no te hace falta. Eres {padre} de Saito, pareja de {conyuge}, {nieto} {elegido} —{elegido}, no de sangre— de un anciano terco y {amigo} de medio mundo. La raza saiyana no vuelve como ejército ni por sangre mandona: vuelve como generaciones que eligen.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "{conyuge}",
     "text": "Generaciones que comen mucho, entrenan fuerte y vuelven a cenar. Que conste en la leyenda.",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "¡Cuando crezca, seré más fuerte que vosotros dos! ¡Y protegeré la casa, el puerto y hasta el Reino Demoníaco si Panzy me deja!",
     "note": "riendo, en base",
     "art": "nino-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Cuando crezcas, Saito, serás tú. Eso basta. Y si el límite vuelve a moverse, lo moveremos en familia.",
     "note": "mirando a Saito, con una sonrisa que no necesita palabras de género para entenderse",
     "art": "hero-ssj4-lb"
    },
    {
     "speaker": "Narración",
     "text": "Narración final: Nadie vio al Saito adulto aquella tarde, porque aún no existía: solo se insinuó en la postura del muchacho, en su risa sin rabia y en la promesa de una casa que ya no se escondía. La guerra terminó con Gomahra exiliado y vivo, el Ojo dormido, Zakuro vigilado, Naraka guardián, Glorio y Panzy cerrando puertas desde el otro lado, Glacier sin perdón y en calma, Cellion, Zuke y Korn lejos y sin redimir, Nasu libre y aliada, y una familia saiyana y humana mirando el atardecer. La última leyenda ya no era el último saiyan. Eran las generaciones que venían.",
     "arts": [
      "nino-saito",
      "gomahra-tercer-ojo",
      "zakuro",
      "naraka"
     ]
    },
    {
     "speaker": "Narración",
     "text": "SAGA 3\nContinuará..."
    }
   ]
  }
 ]
};
