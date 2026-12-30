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
   "joven-saito",
   "joven-saito-ssj"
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
  "scene": "casa",
  "sceneName": "Casa de Saito",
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
  "scene": "playa",
  "sceneName": "Costa de Aka",
  "team": [
   {
    "cardId": "joven-saito",
    "level": 115
   }
  ],
  "enemies": [
   {
    "cardId": "aka",
    "level": 116,
    "boss": true,
    "displayLabel": "Aka, entrenamiento (conteniéndose)"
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
  "kind": "Combate de entrenamiento",
  "level": 116,
  "scene": "dojo",
  "sceneName": "Dojo de Kai",
  "team": [
   {
    "cardId": "joven-saito",
    "level": 116
   }
  ],
  "enemies": [
   {
    "cardId": "kaito",
    "level": 118,
    "boss": true,
    "displayLabel": "Kai, entrenamiento"
   }
  ],
  "rewardStones": 176,
  "rewardZeni": 44700,
  "grantCards": []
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
  "scene": "casa",
  "sceneName": "Casa de Saito",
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
  "scene": "dojo",
  "sceneName": "Gimnasio de la capital",
  "team": [
   {
    "cardId": "joven-saito",
    "level": 117
   }
  ],
  "enemies": [
   {
    "cardId": "c17",
    "level": 117,
    "boss": true,
    "displayLabel": "C-17, medición amistosa (conteniéndose)"
   }
  ],
  "rewardStones": 222,
  "rewardZeni": 47400,
  "measurementTurns": 5,
  "grantCards": []
 },
 {
  "id": 128,
  "title": "Un rumor en la costa",
  "arc": 12,
  "arcTitle": "Buscando al más fuerte",
  "kind": "Historia",
  "level": 117,
  "scene": "ciudad",
  "sceneName": "Pueblo costero",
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
  "kind": "Historia",
  "level": 118,
  "scene": "capital",
  "sceneName": "Oficina de la Patrulla",
  "team": [],
  "enemies": [],
  "rewardStones": 228,
  "rewardZeni": 50100,
  "grantCards": [],
  "noBattle": true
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
  "kind": "Historia",
  "level": 119,
  "scene": "paramo",
  "sceneName": "Valle de Kael",
  "team": [],
  "enemies": [],
  "rewardStones": 236,
  "rewardZeni": 53700,
  "grantCards": [],
  "noBattle": true
 },
 {
  "id": 135,
  "title": "Aka reconoce una mirada",
  "arc": 13,
  "arcTitle": "La sombra de Kael",
  "kind": "Historia",
  "level": 119,
  "scene": "paramo",
  "sceneName": "Valle de Kael",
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
    "cardId": "aka-kaioken",
    "level": 120
   },
   {
    "cardId": "kaito-kaioken",
    "level": 120
   }
  ],
  "enemies": [
   {
    "cardId": "nailo-orange",
    "level": 120,
    "displayLabel": "Nailo Orange, entrenamiento"
   },
   {
    "cardId": "lapis-super",
    "level": 120,
    "displayLabel": "Lapis Súper, entrenamiento"
   },
   {
    "cardId": "rudo-super",
    "level": 121,
    "displayLabel": "Rudo Súper, entrenamiento"
   }
  ],
  "rewardStones": 244,
  "rewardZeni": 57300,
  "grantCards": []
 },
 {
  "id": 139,
  "title": "La Tierra también entrena",
  "arc": 14,
  "arcTitle": "El legado de Jiren",
  "kind": "Historia",
  "level": 121,
  "scene": "paramo",
  "sceneName": "Colina de entrenamiento",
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
  "sceneName": "Valle de Kael",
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
  "sceneName": "Valle de Kael",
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
    "boss": true,
    "displayLabel": "Zakuro, prueba vigilada (ki quemado)"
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
  "kind": "Combate de medición",
  "level": 123,
  "scene": "paramo",
  "sceneName": "Valle de Kael",
  "team": [
   {
    "cardId": "joven-saito",
    "level": 123
   }
  ],
  "enemies": [
   {
    "cardId": "kael",
    "level": 125,
    "boss": true,
    "displayLabel": "Kael, medición (conteniéndose)"
   }
  ],
  "rewardStones": 260,
  "rewardZeni": 64500,
  "measurementTurns": 6,
  "grantCards": []
 },
 {
  "id": 147,
  "title": "Super Saiyan 2",
  "arc": 15,
  "arcTitle": "La grieta",
  "kind": "Combate de medición",
  "level": 123,
  "scene": "paramo",
  "sceneName": "Valle de Kael",
  "team": [
   {
    "cardId": "joven-saito-ssj",
    "level": 123
   }
  ],
  "enemies": [
   {
    "cardId": "kael",
    "level": 126,
    "boss": true,
    "displayLabel": "Kael, medición (conteniéndose)"
   }
  ],
  "rewardStones": 262,
  "rewardZeni": 65400,
  "measurementTurns": 6,
  "grantCards": [
   "joven-saito-ssj2"
  ]
 },
 {
  "id": 148,
  "title": "Legado Terrícola",
  "arc": 15,
  "arcTitle": "La grieta",
  "kind": "Medición final",
  "level": 124,
  "scene": "paramo",
  "sceneName": "Valle de Kael",
  "team": [
   {
    "cardId": "joven-saito-ssj2",
    "level": 124
   }
  ],
  "enemies": [
   {
    "cardId": "kael",
    "level": 127,
    "boss": true,
    "displayLabel": "Kael, medición final (conteniéndose)"
   }
  ],
  "rewardStones": 264,
  "rewardZeni": 66300,
  "measurementTurns": 6,
  "grantCards": []
 },
 {
  "id": 149,
  "title": "Respeto sin bandera",
  "arc": 15,
  "arcTitle": "La grieta",
  "kind": "Historia",
  "level": 124,
  "scene": "paramo",
  "sceneName": "Valle de Kael",
  "team": [],
  "enemies": [],
  "rewardStones": 226,
  "rewardZeni": 67200,
  "grantCards": [],
  "noBattle": true
 },
 {
  "id": 150,
  "title": "La grieta",
  "arc": 15,
  "arcTitle": "La grieta",
  "kind": "Historia",
  "level": 124,
  "scene": "casa",
  "sceneName": "Casa de Saito",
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
   "title": "Escena 1 — Años después",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Han pasado años desde la caída de Gomahra en el Reino Demoníaco. La Tierra ha tenido tiempo de curar tejados, sembrar campos y aprender otra vez el sonido de una mañana sin alarmas."
    },
    {
     "speaker": "Narración",
     "text": "Saito, el niño que se escondía tras las piernas de su familia durante la guerra contra el Reino Demoníaco, ya es un joven alto, inquieto y con hambre de mundo."
    },
    {
     "speaker": "{conyuge}",
     "text": "Saito, si sigues mirando por la ventana, se te enfrían las tostadas. Y no pienso calentarlas dos veces.",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "Es que no suena nada. Ni sirenas, ni naves, ni un gigante pidiendo pelea en la plaza.",
     "art": "joven-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Eso se llama normalidad. Llevamos años practicándola y aún te pilla por sorpresa.",
     "art": "hero-base"
    },
    {
     "speaker": "Saito",
     "text": "{padre}, entreno, ayudo en el gimnasio, patrullo con Aka... ¿Y si me estoy oxidando?",
     "art": "joven-saito"
    },
    {
     "speaker": "{conyuge}",
     "text": "Ayer moviste un autobús averiado sin despeinarte. Oxidado no es la palabra.",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "Vale, igual estoy aburrido. Un poco. Solo un poco enorme.",
     "art": "joven-saito"
    },
    {
     "speaker": "{hero}",
     "text": "La paz no es un castigo, Saito. Es lo que peleamos para que pudieras tener.",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "Hoy: gimnasio por la mañana, recados después y nada de buscar invasores antes de comer.",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "Trato. Pero si aparece algo gordo, me avisáis antes de que acabe de barrer.",
     "art": "joven-saito"
    }
   ]
  },
  {
   "title": "Escena 2 — Cómo aprendió el Super Saiyan — FLASHBACK",
   "flashback": true,
   "lines": [
    {
     "speaker": "Narración",
     "text": "FLASHBACK. Años atrás, en los años de calma que siguieron: Saito aún era un niño y su ki dorado aparecía solo cuando se enfadaba o se asustaba."
    },
    {
     "speaker": "Saito",
     "text": "¡No puedo pararlo! ¡Quiero parar y no puedo!",
     "art": "nino-saito-ssj"
    },
    {
     "speaker": "{hero}",
     "text": "Mírame, Saito. No pelees contra tu propia fuerza. Respira conmigo, despacio.",
     "art": "hero-base"
    },
    {
     "speaker": "Aka",
     "text": "Y baja los hombros, renacuajo. Pareces una tetera a punto de pitar.",
     "art": "aka"
    },
    {
     "speaker": "Daikon",
     "text": "El crío tiene sangre saiyan y corazón terrícola. Buena mezcla, si aprende a mandar él.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Saito",
     "text": "Abuelo Daikon, ¿tú también te enfadabas así de pequeño?",
     "art": "nino-saito"
    },
    {
     "speaker": "Daikon",
     "text": "Yo fui el primer Super Saiyan de mi época y aun así tuve que aprender. Nadie nace sabiendo contenerse.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "{hero}",
     "text": "Daikon no es tu bisabuelo por la sangre de este universo, Saito. Es familia porque nos elegimos y porque se quedó a enseñarte.",
     "art": "hero-base"
    },
    {
     "speaker": "Daikon",
     "text": "Mentor, abuelo por elección o viejo gruñón: elige título luego. Ahora escucha tu ki.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Aka",
     "text": "Piensa en casa. En la cena. En quien tienes detrás. No en ganarme, que eso hoy no toca.",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "En casa... En vosotros... ¡Ya no quema! ¡Puedo encenderlo y apagarlo!",
     "art": "nino-saito-ssj"
    },
    {
     "speaker": "{hero}",
     "text": "Eso es el Super Saiyan de verdad, hijo: no un estallido, una decisión.",
     "art": "hero-base"
    }
   ]
  },
  {
   "title": "Escena 3 — Cada uno a lo suyo",
   "flashback": false,
   "lines": [
    {
     "speaker": "Aka",
     "text": "Llegas tarde a la costa, Saito. Las olas no patrullan solas.",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "Son casi las once, Aka. Hasta un invasor habría desayunado ya.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kai",
     "text": "Yo ya he dado dos clases. Mis peques del dojo tienen más energía que tú y menos quejas.",
     "art": "kaito"
    },
    {
     "speaker": "Nailo",
     "text": "Escucha el viento, Saito. Hoy viene limpio desde el mar; tu ki, en cambio, viene con prisa.",
     "art": "nailo"
    },
    {
     "speaker": "Lapis",
     "text": "He reparado tres máquinas del puerto. Rudo ha repartido cajas por media ciudad.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "Y nadie me ha dado las gracias. La vida de héroe retirado es durísima.",
     "art": "rudo"
    },
    {
     "speaker": "Saito",
     "text": "¿Veis? Todos tenéis un sitio. Yo sigo esperando a que pase algo.",
     "art": "joven-saito"
    },
    {
     "speaker": "Aka",
     "text": "Pues deja de esperar como un faro apagado. Si la Tierra está tranquila, cuídala tranquila.",
     "art": "aka"
    },
    {
     "speaker": "Kameshi",
     "text": "En mi escuela ya no caben alumnos. La paz trae más gente que la guerra, muchacho.",
     "art": "kameshi"
    },
    {
     "speaker": "Escaro",
     "text": "Y, sin embargo, hay una calma rara. Como cuando el mar se retira antes de volver.",
     "art": "escaro"
    },
    {
     "speaker": "Saito",
     "text": "¿Eso es una amenaza, Escaro? Puedo salir volando ahora mismo.",
     "art": "joven-saito"
    },
    {
     "speaker": "Escaro",
     "text": "No. Es una sensación. Alguien, en algún sitio, lleva años conteniendo la respiración. Cuando suelte el aire, lo oiremos todos.",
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
     "speaker": "Narración",
     "text": "Casa de Saito, a media mañana. Merus llega sin nave ni ruido; Biru, a su lado, mira la cocina antes que a nadie."
    },
    {
     "speaker": "Biru",
     "text": "Merus, si me has traído a la Tierra, espero comida decente. Y mucha.",
     "art": "biru"
    },
    {
     "speaker": "Merus",
     "text": "La habrá, señor Biru. Antes, un asunto con Saito y su familia.",
     "art": "merus"
    },
    {
     "speaker": "Biru",
     "text": "Que conste: vine porque Merus me enseñó la lectura de ese ki breve de los sensores de la Patrulla, y también me despertó a mí. Quiero saber si es una amenaza o solo un terrícola con mal genio.",
     "art": "biru"
    },
    {
     "speaker": "Saito",
     "text": "Cuando un ángel y un dios destructor dicen «asunto», suele acabar en pelea o en papeleo galáctico.",
     "art": "joven-saito"
    },
    {
     "speaker": "{conyuge}",
     "text": "Pues que espere a que recoja la mesa. En esta casa ni un dios se salta las normas.",
     "art": "yuna"
    },
    {
     "speaker": "Biru",
     "text": "Me gusta el carácter de esta casa. Tiene más genio que media galaxia.",
     "art": "biru"
    },
    {
     "speaker": "{hero}",
     "text": "Merus, dime claro: ¿es Morgana? ¿El sello aguanta?",
     "art": "hero-base"
    },
    {
     "speaker": "Merus",
     "text": "El sello aguanta. Esto es una pregunta antigua de la Patrulla Galáctica, no una alarma.",
     "art": "merus"
    },
    {
     "speaker": "General Luno",
     "text": "Perdonad el retraso. Soy el General Luno, de la Patrulla Galáctica; mi nave tiene más años que yo y peor humor, pero Merus y yo venimos en son de paz.",
     "art": "general-luno"
    },
    {
     "speaker": "Saito",
     "text": "General Luno, usted con Merus siempre trae noticias raras.",
     "art": "joven-saito"
    },
    {
     "speaker": "General Luno",
     "text": "Y tú siempre preguntas antes de pegar. Por eso estamos aquí.",
     "art": "general-luno"
    },
    {
     "speaker": "Biru",
     "text": "Yo me quedo a comer y luego vuelvo a mi planeta. Si ese terrícola resulta ser un problema, me avisáis. Si no, dejadlo en paz: los que se esconden suelen tener motivos. Y no me llaméis por un rumor.",
     "art": "biru"
    }
   ]
  },
  {
   "title": "Escena 2 — El terrícola más fuerte",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Aka, Kai, Nailo, Lapis y Rudo llegan a la casa esa misma tarde, llamados por Saito. Nadie se sienta: la noticia no invita a ponerse cómodo."
    },
    {
     "speaker": "General Luno",
     "text": "Durante años, la Patrulla ha detectado muy de vez en cuando un ki nacido en la Tierra. Breve, enorme... y luego nada.",
     "art": "general-luno"
    },
    {
     "speaker": "Lapis",
     "text": "¿Breve cuánto? ¿Segundos, minutos? Necesito números, General.",
     "art": "lapis"
    },
    {
     "speaker": "General Luno",
     "text": "Segundos. Lo bastante para asustar a un sensor y demasiado poco para medirlo.",
     "art": "general-luno"
    },
    {
     "speaker": "Saito",
     "text": "¿Más fuerte que {hero}? ¿Que {conyuge}? ¿Que yo?",
     "art": "joven-saito"
    },
    {
     "speaker": "Merus",
     "text": "No lo sabemos. Nunca se queda quieto para responder a esa pregunta.",
     "art": "merus"
    },
    {
     "speaker": "{conyuge}",
     "text": "¿Y por qué mi hijo y no un ejército de patrulleros con trajes brillantes?",
     "art": "yuna"
    },
    {
     "speaker": "General Luno",
     "text": "Porque si esa persona se esconde, no confiará en uniformes. Quizá confíe en alguien de su propio mundo.",
     "art": "general-luno"
    },
    {
     "speaker": "{hero}",
     "text": "Saito conoce la Tierra y sabe escuchar cuando se lo propone.",
     "art": "hero-base"
    },
    {
     "speaker": "Saito",
     "text": "Oye, eso ha sonado a cumplido con trampa.",
     "art": "joven-saito"
    },
    {
     "speaker": "Merus",
     "text": "Queremos que encuentres al terrícola más fuerte. Sin cazarlo y sin provocarlo.",
     "art": "merus"
    },
    {
     "speaker": "Aka",
     "text": "Buscar a alguien que no quiere ser encontrado. Pan comido, vamos.",
     "art": "aka"
    }
   ]
  },
  {
   "title": "Escena 3 — Aceptar sin saber",
   "flashback": false,
   "lines": [
    {
     "speaker": "Kai",
     "text": "Puede ser alguien que lleva años cuidando su rincón sin pedir aplausos.",
     "art": "kaito"
    },
    {
     "speaker": "Nailo",
     "text": "Si aparece y se apaga en segundos, no está presumiendo. Está tapando una gotera y volviendo a su rincón.",
     "art": "nailo"
    },
    {
     "speaker": "Lapis",
     "text": "Revisaré torneos, gimnasios, puertos y partes de accidentes imposibles.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "Yo pregunto por ahí. La gente me cuenta cosas porque parezco inofensivo.",
     "art": "rudo"
    },
    {
     "speaker": "Aka",
     "text": "Pareces un armario con sonrisa, Rudo. Inofensivo no es la palabra.",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "Vale, lo busco. Pero si no quiere hablar, no lo arrastro hasta aquí.",
     "art": "joven-saito"
    },
    {
     "speaker": "Merus",
     "text": "Esa es exactamente la condición.",
     "art": "merus"
    },
    {
     "speaker": "General Luno",
     "text": "Empieza por la Tierra que conoces. Quien echa una mano sin firmar deja huellas. Pregunta por las huellas, no por el nombre.",
     "art": "general-luno"
    },
    {
     "speaker": "{conyuge}",
     "text": "Y vuelve a cenar, Saito. Buscar leyendas no te exime de poner la mesa.",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "Recibido. Misión aceptada, mesa incluida.",
     "art": "joven-saito"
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
     "text": "Arriba. Si vas a buscar al más fuerte, primero deja de pelear con prisa.",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "¡Si ni ha salido el sol, Aka!",
     "art": "joven-saito"
    },
    {
     "speaker": "Aka",
     "text": "El sol no hace de niñera. Yo tampoco. Atácame sin transformarte.",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "Llevo años con el Super Saiyan controlado. Sé lo que hago.",
     "art": "joven-saito"
    },
    {
     "speaker": "Aka",
     "text": "Sabes encenderlo. Controlarte sin él es otra historia.",
     "art": "aka"
    },
    {
     "speaker": "Kai",
     "text": "Hazle caso. Aka te gana media hora cada mañana y ni suda.",
     "art": "kaito"
    },
    {
     "speaker": "Saito",
     "text": "Gracias por el apoyo, Kai.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kai",
     "text": "De nada. Mi especialidad es decir verdades incómodas con sonrisa.",
     "art": "kaito"
    },
    {
     "speaker": "Lapis",
     "text": "Registro de hoy: Saito carga el hombro antes de moverse. Otra vez.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "¡Yo apuesto por Saito! Bueno, apuesto un bocadillo. No nos pasemos.",
     "art": "rudo"
    },
    {
     "speaker": "Aka",
     "text": "Ven. Sin destello dorado. Solo pies, ojos y cabeza.",
     "art": "aka"
    }
   ]
  },
  {
   "title": "Escena 2 — Puños con cabeza",
   "flashback": false,
   "lines": [
    {
     "speaker": "Aka",
     "text": "Otra vez. Te he visto venir desde ayer.",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "Si no cargo el golpe, no te hago ni cosquillas.",
     "art": "joven-saito"
    },
    {
     "speaker": "Aka",
     "text": "No necesitas hacerme daño. Necesitas llegar. Precisión.",
     "art": "aka"
    },
    {
     "speaker": "Nailo",
     "text": "Respira antes de moverte. El suelo también avisa.",
     "art": "nailo"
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
    },
    {
     "speaker": "Kai",
     "text": "Ese giro es de mi dojo. Te lo voy a cobrar en derechos de autor.",
     "art": "kaito"
    },
    {
     "speaker": "Saito",
     "text": "Págale con un bocadillo, Rudo.",
     "art": "joven-saito"
    },
    {
     "speaker": "Rudo",
     "text": "¡Eh! Mi bocadillo no financia vuestras artes marciales.",
     "art": "rudo"
    },
    {
     "speaker": "Lapis",
     "text": "Mejora del dieciocho por ciento en llegada limpia. Anotado.",
     "art": "lapis"
    },
    {
     "speaker": "Aka",
     "text": "No te crezcas, Saito. Mañana te corrijo otra cosa.",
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
     "text": "Aquí la gente pesca, trabaja y vuelve a casa. Alguien mira el horizonte para que otros duerman.",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "Perdiste a tu familia por el ejército de Glacier. ¿No te cansa mirar el mar esperando lo peor?",
     "art": "joven-saito"
    },
    {
     "speaker": "Aka",
     "text": "Me cansaría más no mirar. Esta costa es mi casa ahora.",
     "art": "aka"
    },
    {
     "speaker": "Nailo",
     "text": "Conozco estas mareas de memoria. Por eso sé cuándo el mar viene raro.",
     "art": "nailo"
    },
    {
     "speaker": "Saito",
     "text": "¿Y si el terrícola que buscamos hace lo mismo en otro sitio?",
     "art": "joven-saito"
    },
    {
     "speaker": "Aka",
     "text": "Entonces no saldrá en un cartel de torneo. Saldrá donde la gente duerme tranquila sin saber por qué, como aquí.",
     "art": "aka"
    },
    {
     "speaker": "Kai",
     "text": "Eso ha sonado casi bonito, Aka.",
     "art": "kaito"
    },
    {
     "speaker": "Aka",
     "text": "No te acostumbres, Kai.",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "¿Crees que puedo encontrarlo sin meter la pata?",
     "art": "joven-saito"
    },
    {
     "speaker": "Aka",
     "text": "Creo que puedes aprender. Ya es más de lo que creía cuando eras un renacuajo.",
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
     "text": "Soy Kai, humano a secas. Llevo años cayéndome y levantándome.",
     "art": "kaito"
    },
    {
     "speaker": "Saito",
     "text": "Pero una vez fuiste Kaito, fusionado con Kaio del Norte.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kai",
     "text": "Kaito quedó atrás cuando nos separamos. Fue una etapa, no mi nombre de ahora.",
     "art": "kaito"
    },
    {
     "speaker": "Nailo",
     "text": "Kaito era un nombre prestado. Kai te queda mejor: suena a ti.",
     "art": "nailo"
    },
    {
     "speaker": "Saito",
     "text": "Has peleado contra cosas que podrían borrar una ciudad.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kai",
     "text": "Por eso enseño a cubrirse, a huir y a pedir ayuda. No todo es plantar cara.",
     "art": "kaito"
    },
    {
     "speaker": "{conyuge}",
     "text": "En el gimnasio digo lo mismo: valiente no es quien se queda, es quien vuelve a casa.",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "Vale, dos profesores contra mí. Me rindo... hasta el asalto.",
     "art": "joven-saito"
    }
   ]
  },
  {
   "title": "Escena 2 — Técnica contra fuerza",
   "flashback": false,
   "lines": [
    {
     "speaker": "Saito",
     "text": "Venga, Kai. Un asalto. Sin transformarme, como manda Aka.",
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
     "text": "No he parado tu puño. He cambiado su camino. Sale más barato.",
     "art": "kaito"
    },
    {
     "speaker": "Aka",
     "text": "Eso quiero que aprendas: no todo se resuelve empujando más fuerte.",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "Si el terrícola más fuerte es una persona normal, podría pelear así.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kai",
     "text": "Podría. La fuerza bruta se mide fácil; la maestría se esconde en detalles.",
     "art": "kaito"
    },
    {
     "speaker": "Lapis",
     "text": "Tu palanca ha reducido su impacto un cuarenta por ciento, Kai.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "Traducción: Kai hace trampas legales.",
     "art": "rudo"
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
     "speaker": "Narración",
     "text": "Al caer la tarde, Lapis y Rudo se pasan por el dojo con una carpeta de registros y cara de no haber dormido."
    },
    {
     "speaker": "Lapis",
     "text": "He revisado torneos de diez años. Kai aparece, {conyuge} aparece... y luego hay huecos raros.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "¿Huecos de gente que gana y se va sin foto?",
     "art": "rudo"
    },
    {
     "speaker": "Kai",
     "text": "En pueblos pequeños pasa: alguien ayuda, cobra en comida y desaparece.",
     "art": "kaito"
    },
    {
     "speaker": "Saito",
     "text": "¿Crees que vive así nuestro misterioso terrícola?",
     "art": "joven-saito"
    },
    {
     "speaker": "Kai",
     "text": "Si quisiera fama, ya la tendría. Busca a quien ayuda sin quedarse al aplauso.",
     "art": "kaito"
    },
    {
     "speaker": "Aka",
     "text": "Puertos, escuelas, gimnasios de barrio. Nada de estadios.",
     "art": "aka"
    },
    {
     "speaker": "Lapis",
     "text": "Cruzaré fechas con accidentes evitados. Dame una noche y tres cafés.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "Yo llevo los cafés. Y pregunto en el mercado, que allí se sabe todo.",
     "art": "rudo"
    },
    {
     "speaker": "Saito",
     "text": "Mañana empezamos donde la gente entrena sin cámaras.",
     "art": "joven-saito"
    }
   ]
  }
 ],
 "125": [
  {
   "title": "Escena 1 — El umbral",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Umbral guardado, lejos de la Tierra. Nailo ha traído a Saito, Aka y Lapis a ver a su hermano; Naraka los recibe sin apartarse de la puerta."
    },
    {
     "speaker": "Nailo",
     "text": "Siéntate, Saito. El ki que buscas no se encuentra corriendo.",
     "art": "nailo"
    },
    {
     "speaker": "Saito",
     "text": "Llevo diez minutos sentado y solo oigo pájaros.",
     "art": "joven-saito"
    },
    {
     "speaker": "Nailo",
     "text": "Entonces ya oyes más que ayer.",
     "art": "nailo"
    },
    {
     "speaker": "Naraka",
     "text": "Sigues enseñando paciencia, hermano menor. Qué desperdicio de talento.",
     "art": "naraka"
    },
    {
     "speaker": "Nailo",
     "text": "Naraka. Perdona por venir sin avisar hasta tu puerta.",
     "art": "nailo"
    },
    {
     "speaker": "Saito",
     "text": "¿Qué umbral? ¿Y por qué suena a puerta que nadie quiere abrir?",
     "art": "joven-saito"
    },
    {
     "speaker": "Naraka",
     "text": "Porque lo es. Soy su guardián. El Tercer Ojo que se arrancó a Gomahra quedó sellado aparte, en un contenedor separado de mí.",
     "art": "naraka"
    },
    {
     "speaker": "Lapis",
     "text": "El Ojo no está suelto, entonces. Está en ese contenedor, no dentro de ti.",
     "art": "lapis"
    },
    {
     "speaker": "Naraka",
     "text": "Sellado, dormido y vigilado desde fuera. Mi marca está apagada y seguirá así. Que nadie toque el contenedor ni lo nombre a la ligera.",
     "art": "naraka"
    },
    {
     "speaker": "Nailo",
     "text": "Naraka no heredó este puesto. Lo pidió él, con esa cara de «si no lo hago yo, lo hace un idiota».",
     "art": "nailo"
    }
   ]
  },
  {
   "title": "Escena 2 — Guardián del umbral — FLASHBACK",
   "flashback": true,
   "lines": [
    {
     "speaker": "Narración",
     "text": "FLASHBACK, contado en presente junto al umbral, con Saito escuchando. Tras la derrota de Gomahra, el Tercer Ojo quedó sellado aparte. Hacía falta alguien capaz de vigilar el umbral y el contenedor separado sin usarlo jamás."
    },
    {
     "speaker": "Naraka",
     "text": "Yo vengo del Reino Demoníaco. Sé cómo suena una cerradura cuando algo fuerza desde dentro.",
     "art": "naraka"
    },
    {
     "speaker": "Merus",
     "text": "Naraka, guardar el umbral y vigilar el contenedor te atará a este sitio. Podrías negarte.",
     "art": "merus"
    },
    {
     "speaker": "Naraka",
     "text": "Podría. Pero si otro lo guarda mal, pagará gente que no debe nada.",
     "art": "naraka"
    },
    {
     "speaker": "Nailo",
     "text": "No te conozco de niño, hermano. Te conocí ya hecho a tu manera, y aun así confío en tu palabra.",
     "art": "nailo"
    },
    {
     "speaker": "Naraka",
     "text": "No busco confianza. Busco que la puerta siga cerrada.",
     "art": "naraka"
    },
    {
     "speaker": "Saito",
     "text": "¿Eso es pagar una deuda?",
     "art": "joven-saito"
    },
    {
     "speaker": "Naraka",
     "text": "Llámalo turno de noche largo. Muy largo.",
     "art": "naraka"
    },
    {
     "speaker": "Nailo",
     "text": "Aun así nos recibes cuando venimos a verte. Eso también cuenta.",
     "art": "nailo"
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
     "text": "Hace años. Costa o montañas, la memoria de un guardián mezcla mapas.",
     "art": "naraka"
    },
    {
     "speaker": "Nailo",
     "text": "¿Te acercaste?",
     "art": "nailo"
    },
    {
     "speaker": "Naraka",
     "text": "No hizo falta. Lo que amenazaba aquel sitio dejó de amenazar y el ki se retiró.",
     "art": "naraka"
    },
    {
     "speaker": "Saito",
     "text": "¿Alguien tan fuerte retirándose sin decir nada?",
     "art": "joven-saito"
    },
    {
     "speaker": "Naraka",
     "text": "Alguien que no necesita público. Hay personas que se cierran si las acorralas.",
     "art": "naraka"
    },
    {
     "speaker": "Aka",
     "text": "Lo buscaremos hablando, no acorralando.",
     "art": "aka"
    },
    {
     "speaker": "Naraka",
     "text": "Bien. Ya hay bastante presión al otro lado de mi puerta.",
     "art": "naraka"
    },
    {
     "speaker": "Nailo",
     "text": "¿El contenedor se mueve, hermano?",
     "art": "nailo"
    },
    {
     "speaker": "Naraka",
     "text": "El Ojo duerme dentro de su contenedor. Pero últimamente duerme más ligero.",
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
     "text": "Candidatos: {conyuge}, Kai, Kameshi, Aka si cuenta, Nailo si cuenta...",
     "art": "rudo"
    },
    {
     "speaker": "Lapis",
     "text": "Terrícola es nacido en la Tierra, Rudo. No cueles a medio universo.",
     "art": "lapis"
    },
    {
     "speaker": "Aka",
     "text": "Yo no nací aquí, pero esta costa es mi casa. Aun así, ese ki no era mío.",
     "art": "aka"
    },
    {
     "speaker": "Kai",
     "text": "{conyuge} es de lo más fuerte que conocemos en un gimnasio. Pero el registro es anterior a esa fama.",
     "art": "kaito"
    },
    {
     "speaker": "{conyuge}",
     "text": "Gracias por el «que conocemos», Kai. Muy diplomático.",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "¿Y si soy yo? Nací aquí y ya controlo el Super Saiyan.",
     "art": "joven-saito"
    },
    {
     "speaker": "General Luno",
     "text": "Tu ki lo conocemos desde niño, Saito. El otro aparece desde antes de que pudieras andar.",
     "art": "general-luno"
    },
    {
     "speaker": "Saito",
     "text": "Vale, descartado. Golpe directo a mi ego.",
     "art": "joven-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Tu ego sobrevivirá. Tiene entrenamiento de sobra.",
     "art": "hero-base"
    },
    {
     "speaker": "Merus",
     "text": "Descartar también es avanzar.",
     "art": "merus"
    }
   ]
  },
  {
   "title": "Escena 2 — Registros incompletos",
   "flashback": false,
   "lines": [
    {
     "speaker": "Escaro",
     "text": "La Tierra recuerda tormentas que se apartaron e incendios que se apagaron solos.",
     "art": "escaro"
    },
    {
     "speaker": "Lapis",
     "text": "Eso no sale en ningún parte oficial.",
     "art": "lapis"
    },
    {
     "speaker": "Escaro",
     "text": "Precisamente. Alguien actúa y la historia lo llama suerte.",
     "art": "escaro"
    },
    {
     "speaker": "General Luno",
     "text": "La Patrulla tiene tres lecturas en veinte años. Tres. Ninguna con imagen.",
     "art": "general-luno"
    },
    {
     "speaker": "Merus",
     "text": "Quien sea, conoce el valor de no ser visto.",
     "art": "merus"
    },
    {
     "speaker": "Saito",
     "text": "O cuida algo que saldría perdiendo si lo vieran.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kai",
     "text": "Eso cambia la búsqueda: no es un campeón de cartel.",
     "art": "kaito"
    },
    {
     "speaker": "Aka",
     "text": "Es alguien con un sitio que defender.",
     "art": "aka"
    },
    {
     "speaker": "Nailo",
     "text": "Como Naraka con su puerta, pero sin puerta: solo un sitio y la costumbre de volver a él.",
     "art": "nailo"
    },
    {
     "speaker": "Rudo",
     "text": "Vale, buscamos a un guardián discreto. ¿Lleva capa? Espero que lleve capa.",
     "art": "rudo"
    }
   ]
  },
  {
   "title": "Escena 3 — Cambiar el plan",
   "flashback": false,
   "lines": [
    {
     "speaker": "Saito",
     "text": "Nada de retos públicos ni de gritar en una plaza.",
     "art": "joven-saito"
    },
    {
     "speaker": "Rudo",
     "text": "Mi plan favorito, cancelado.",
     "art": "rudo"
    },
    {
     "speaker": "{conyuge}",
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
     "text": "Cruzo fechas: lecturas de ki, accidentes evitados y torneos sin ganador claro.",
     "art": "lapis"
    },
    {
     "speaker": "General Luno",
     "text": "Bien. Esto no es una cacería, es una investigación. Merus y yo os cubrimos desde la Patrulla.",
     "art": "general-luno"
    },
    {
     "speaker": "Merus",
     "text": "Si encontráis un nombre, tratadlo como a una persona, no como a un expediente.",
     "art": "merus"
    },
    {
     "speaker": "Saito",
     "text": "Primero hablamos. Lo prometí.",
     "art": "joven-saito"
    },
    {
     "speaker": "Aka",
     "text": "Y si se enfada, Kai pone la sonrisa y Rudo las manos en alto, que se le da de maravilla.",
     "art": "aka"
    },
    {
     "speaker": "Kai",
     "text": "Plan sólido. Lo firmo.",
     "art": "kaito"
    }
   ]
  }
 ],
 "127": [
  {
   "title": "Escena 1 — El gimnasio de casa",
   "flashback": false,
   "lines": [
    {
     "speaker": "{conyuge}",
     "text": "Aquí entrena gente normal, Saito: madres, bomberos, chavales que quieren dejar de tener miedo.",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "¿Y ninguno levanta un camión cuando nadie mira?",
     "art": "joven-saito"
    },
    {
     "speaker": "{conyuge}",
     "text": "Que yo sepa, no. Y si lo hiciera, pagaría la cuota igual.",
     "art": "yuna"
    },
    {
     "speaker": "Kai",
     "text": "Los récords de la pared son de hace años. ¿Quién dejó esa marca sin nombre?",
     "art": "kaito"
    },
    {
     "speaker": "{conyuge}",
     "text": "No es un récord. Es la broma de los veteranos: «el día que la barra se levantó sola».",
     "art": "yuna"
    },
    {
     "speaker": "Lapis",
     "text": "¿Sola cómo? Define «sola», por favor.",
     "art": "lapis"
    },
    {
     "speaker": "{conyuge}",
     "text": "Hubo un accidente con una grúa fuera. Alguien sujetó la carga... y cuando miramos, ya no estaba.",
     "art": "yuna"
    },
    {
     "speaker": "Rudo",
     "text": "¿Y nadie vio la cara?",
     "art": "rudo"
    },
    {
     "speaker": "{conyuge}",
     "text": "Solo una espalda alejándose hacia la costa. Sin prisa, como si no hubiera hecho nada.",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "Eso encaja demasiado bien.",
     "art": "joven-saito"
    }
   ]
  },
  {
   "title": "Escena 2 — Medición amistosa",
   "flashback": false,
   "lines": [
    {
     "speaker": "C-17",
     "text": "Si vais a hablar de mí, al menos invitadme a entrenar.",
     "art": "c17"
    },
    {
     "speaker": "Saito",
     "text": "¡C-17! ¿Tú por el gimnasio?",
     "art": "joven-saito"
    },
    {
     "speaker": "C-17",
     "text": "Vigilo una isla de fauna protegida a dos horas de vuelo. Bajé porque en el gimnasio me pidieron revisar la grúa nueva —no la de aquel accidente de hace años— y porque oí que buscabais a alguien que no quiere ser encontrado. Eso me suena.",
     "art": "c17"
    },
    {
     "speaker": "Kai",
     "text": "Un asalto amistoso, Saito. Sin transformarte y sin romper el suelo. —C-17 asiente y se remanga—.",
     "art": "kaito"
    },
    {
     "speaker": "Kameshi",
     "text": "He venido de visita al gimnasio y ya aviso: el suelo lo pagáis vosotros, que conste.",
     "art": "kameshi"
    },
    {
     "speaker": "C-17",
     "text": "Pegas bien, chico. Pero buscas aprobación en cada golpe.",
     "art": "c17"
    },
    {
     "speaker": "Saito",
     "text": "¿Eso se nota?",
     "art": "joven-saito"
    },
    {
     "speaker": "C-17",
     "text": "Se nota. Quien tiene un sitio que guardar no necesita público. Creedme, sé de lo que hablo.",
     "art": "c17"
    },
    {
     "speaker": "Aka",
     "text": "Ahí tienes una pista de actitud, Saito.",
     "art": "aka"
    },
    {
     "speaker": "Lapis",
     "text": "C-17 no encaja con las fechas del registro. Descartado, pero útil.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "Descartado y aun así nos ha ganado en estilo.",
     "art": "rudo"
    },
    {
     "speaker": "C-17",
     "text": "Cuando lo encontréis, no lo acorraléis. Si se parece a mí, os dirá que no y seguirá a lo suyo. Y tendrá derecho.",
     "art": "c17"
    }
   ]
  },
  {
   "title": "Escena 3 — Un recuerdo de la costa",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Esa noche, en casa, {conyuge} cuenta por fin lo que oyó años atrás en la costa."
    },
    {
     "speaker": "{conyuge}",
     "text": "Lo de la grúa no fue lo único. Cuando yo aún competía, oí una historia en la costa.",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "¿Qué historia?",
     "art": "joven-saito"
    },
    {
     "speaker": "{conyuge}",
     "text": "Un pueblo que ya no sale en los mapas y alguien que no quiso que lo llamaran héroe.",
     "art": "yuna"
    },
    {
     "speaker": "Kai",
     "text": "¿Nombre?",
     "art": "kaito"
    },
    {
     "speaker": "{conyuge}",
     "text": "Un nombre susurrado, como si decirlo alto trajera mala suerte. Mañana os llevo con quien me lo contó.",
     "art": "yuna"
    },
    {
     "speaker": "Lapis",
     "text": "¿Fecha aproximada? ¿Lugar? ¿Testigos?",
     "art": "lapis"
    },
    {
     "speaker": "{conyuge}",
     "text": "Lapis, respira. La memoria de la gente no viene con tabla de datos.",
     "art": "yuna"
    },
    {
     "speaker": "Aka",
     "text": "La costa otra vez. Mi costa sabe guardar secretos.",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "Pues mañana oímos ese susurro en persona.",
     "art": "joven-saito"
    }
   ]
  }
 ],
 "128": [
  {
   "title": "Escena 1 — El susurro tiene nombre",
   "flashback": false,
   "lines": [
    {
     "speaker": "{conyuge}",
     "text": "Era mi primer año compitiendo. Viajábamos de pueblo en pueblo y en la costa nadie celebraba nada.",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "¿Por qué?",
     "art": "joven-saito"
    },
    {
     "speaker": "{conyuge}",
     "text": "Años atrás, algo cayó del cielo sobre un pueblo cercano. Quedó muy poca gente para contarlo.",
     "art": "yuna"
    },
    {
     "speaker": "Aka",
     "text": "La época de Freezer y de Glacier dejó cicatrices por media galaxia. Eso ya pasó, pero la gente lo recuerda.",
     "art": "aka"
    },
    {
     "speaker": "{conyuge}",
     "text": "No hablaban de invasores. Hablaban de un chico que sobrevivió y volvió distinto.",
     "art": "yuna"
    },
    {
     "speaker": "Kai",
     "text": "¿Distinto cómo?",
     "art": "kaito"
    },
    {
     "speaker": "{conyuge}",
     "text": "Fuerte. Callado. Y con un nombre que solo decían bajito: Kael.",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "Kael. Ya tenemos nombre.",
     "art": "joven-saito"
    },
    {
     "speaker": "Nailo",
     "text": "Kael. Dicho bajito, como se dicen los nombres que pesan. No lo grites por la costa, Saito.",
     "art": "nailo"
    },
    {
     "speaker": "Saito",
     "text": "No lo haré. Pero ya no buscamos a ciegas.",
     "art": "joven-saito"
    }
   ]
  },
  {
   "title": "Escena 2 — Rumor, no trofeo",
   "flashback": false,
   "lines": [
    {
     "speaker": "{conyuge}",
     "text": "Ojo, Saito: es un rumor de hace años. Nadie me enseñó una foto ni una dirección.",
     "art": "yuna"
    },
    {
     "speaker": "Aka",
     "text": "Un superviviente que se esconde encaja con un ki que aparece y se retira.",
     "art": "aka"
    },
    {
     "speaker": "Nailo",
     "text": "Y con ayudar sin quedarse al aplauso.",
     "art": "nailo"
    },
    {
     "speaker": "Saito",
     "text": "¿Crees que Kael es el terrícola más fuerte?",
     "art": "joven-saito"
    },
    {
     "speaker": "{conyuge}",
     "text": "Creo que es una pista seria, no una respuesta cerrada.",
     "art": "yuna"
    },
    {
     "speaker": "Kai",
     "text": "Ni un culpable ni un trofeo, Saito.",
     "art": "kaito"
    },
    {
     "speaker": "Saito",
     "text": "Vale. Persona primero, leyenda después. Si quiere.",
     "art": "joven-saito"
    },
    {
     "speaker": "Lapis",
     "text": "Buscaré «Kael» en partes viejos, registros de costa y accidentes evitados.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "Yo pregunto en el mercado. Si Kael compra pan, alguien lo sabe.",
     "art": "rudo"
    },
    {
     "speaker": "Aka",
     "text": "Y yo recorro la costa. Si Kael protege un sitio, habrá gente durmiendo tranquila cerca.",
     "art": "aka"
    }
   ]
  },
  {
   "title": "Escena 3 — Un nombre en un parte viejo",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "De vuelta en casa, el General Luno y Merus traen en persona lo poco que la Patrulla guardaba sobre Kael."
    },
    {
     "speaker": "General Luno",
     "text": "He buscado en los partes antiguos de la Patrulla. «Kael» aparece una vez.",
     "art": "general-luno"
    },
    {
     "speaker": "Lapis",
     "text": "¿Con foto, dirección, algo útil?",
     "art": "lapis"
    },
    {
     "speaker": "General Luno",
     "text": "Con una nota: «No molestar. La zona se protege sola».",
     "art": "general-luno"
    },
    {
     "speaker": "Merus",
     "text": "Alguien decidió mirar hacia otro lado para no exponerlo.",
     "art": "merus"
    },
    {
     "speaker": "Saito",
     "text": "¿Quién firmó la nota, General?",
     "art": "joven-saito"
    },
    {
     "speaker": "General Luno",
     "text": "La firma está borrada. O nunca existió. En cualquier caso, respetaremos esa nota. Firmada o no, alguien ya hizo este trabajo antes que nosotros.",
     "art": "general-luno"
    },
    {
     "speaker": "Aka",
     "text": "Entonces vamos a la costa sabiendo a quién buscamos.",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "Kael, si existes, solo queremos hablar.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kai",
     "text": "Y si no quiere, nos volvemos. Sin dramas.",
     "art": "kaito"
    },
    {
     "speaker": "General Luno",
     "text": "Así se hace. Informadme a mí o a Merus de lo que halléis.",
     "art": "general-luno"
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
     "text": "Informes, sellos, rutas... La galaxia se mantiene con papeles y café frío.",
     "art": "general-luno"
    },
    {
     "speaker": "Saito",
     "text": "¿Duerme usted alguna vez, General?",
     "art": "joven-saito"
    },
    {
     "speaker": "General Luno",
     "text": "Cuando la nave me deja. Y la nave ronca como un motor viejo.",
     "art": "general-luno"
    },
    {
     "speaker": "Merus",
     "text": "Luno lleva décadas sin un descanso de verdad. Es aliado terco, pero aliado.",
     "art": "merus"
    },
    {
     "speaker": "General Luno",
     "text": "Alguien cierra los expedientes que otros dejan abiertos, Merus.",
     "art": "general-luno"
    },
    {
     "speaker": "Saito",
     "text": "¿Como el de Kael?",
     "art": "joven-saito"
    },
    {
     "speaker": "General Luno",
     "text": "Como ese. Y quiero cerrarlo bien: con respeto, no con una red.",
     "art": "general-luno"
    },
    {
     "speaker": "Lapis",
     "text": "He ordenado sus archivos por fecha. Tardé tres horas.",
     "art": "lapis"
    },
    {
     "speaker": "General Luno",
     "text": "Tres horas. Yo tardé veinte años en desordenarlos.",
     "art": "general-luno"
    },
    {
     "speaker": "Rudo",
     "text": "General, eso es casi un superpoder.",
     "art": "rudo"
    }
   ]
  },
  {
   "title": "Escena 2 — Lo que aprendió patrullando — FLASHBACK",
   "flashback": true,
   "lines": [
    {
     "speaker": "Narración",
     "text": "FLASHBACK, contado en presente a Saito. Un General Luno joven, con Merus a su lado, perseguía cualquier ki grande como si fuera una amenaza."
    },
    {
     "speaker": "General Luno",
     "text": "De joven creía que todo ki enorme era un peligro con patas.",
     "art": "general-luno"
    },
    {
     "speaker": "Merus",
     "text": "Y yo te repetía que primero se pregunta.",
     "art": "merus"
    },
    {
     "speaker": "General Luno",
     "text": "Una vez perseguí al guardián de un planeta pequeño. Casi provoco la guerra que quería evitar.",
     "art": "general-luno"
    },
    {
     "speaker": "Saito",
     "text": "¿Qué pasó?",
     "art": "joven-saito"
    },
    {
     "speaker": "General Luno",
     "text": "Que el supuesto monstruo protegía a su gente de nosotros. Aprendí a bajar el arma y subir la voz.",
     "art": "general-luno"
    },
    {
     "speaker": "Merus",
     "text": "Por eso el encargo es tuyo y no de una patrulla armada, Saito. La Patrulla ya cometió ese error una vez; no lo repetirá conmigo delante.",
     "art": "merus"
    },
    {
     "speaker": "General Luno",
     "text": "Estoy cansado, sí. No tanto como para dejar de aprender.",
     "art": "general-luno"
    },
    {
     "speaker": "Aka",
     "text": "Un general que aprende. La galaxia aún tiene arreglo.",
     "art": "aka"
    }
   ]
  },
  {
   "title": "Escena 3 — Confianza prestada",
   "flashback": false,
   "lines": [
    {
     "speaker": "Saito",
     "text": "¿Por qué confía en mí, General? Kael puede ni querer vernos.",
     "art": "joven-saito"
    },
    {
     "speaker": "General Luno",
     "text": "Porque tu primera pregunta no fue «¿puedo ganarle?». Fue «¿y si no quiere?».",
     "art": "general-luno"
    },
    {
     "speaker": "{conyuge}",
     "text": "Eso lo ha aprendido en casa, que conste.",
     "art": "yuna"
    },
    {
     "speaker": "General Luno",
     "text": "Pues enhorabuena a esta familia. Habéis criado a alguien que escucha.",
     "art": "general-luno"
    },
    {
     "speaker": "{hero}",
     "text": "Escucha... cuando no está buscando pelea antes de desayunar.",
     "art": "hero-base"
    },
    {
     "speaker": "Saito",
     "text": "¡Eh! Eso ha sido golpe bajo.",
     "art": "joven-saito"
    },
    {
     "speaker": "Merus",
     "text": "Descansa esta noche, Luno. Es una orden, aunque suene a consejo.",
     "art": "merus"
    },
    {
     "speaker": "General Luno",
     "text": "Vale. Pero si mi nave ronca, que conste que avisé.",
     "art": "general-luno"
    },
    {
     "speaker": "Saito",
     "text": "No se retire todavía, General. Aún nos queda Kael por conocer.",
     "art": "joven-saito"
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
     "text": "Señal en el borde del sistema. Grande, fría y muy educada.",
     "art": "lapis"
    },
    {
     "speaker": "Aka",
     "text": "Glacier.",
     "art": "aka"
    },
    {
     "speaker": "General Luno",
     "text": "Su flota pasa de largo. Merus y yo lo hemos confirmado: no viene a la Tierra.",
     "art": "general-luno"
    },
    {
     "speaker": "Saito",
     "text": "¿Seguro, General?",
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
     "text": "¿Le mandamos un mensaje? «Hola, sigue tu camino, gracias».",
     "art": "rudo"
    },
    {
     "speaker": "General Luno",
     "text": "Mejor silencio diplomático. Y vigilancia, que para eso estamos Merus y yo.",
     "art": "general-luno"
    },
    {
     "speaker": "Nailo",
     "text": "La tregua es un hilo tenso. No tiremos de él por gusto.",
     "art": "nailo"
    },
    {
     "speaker": "Saito",
     "text": "Vale. Ojos abiertos y manos quietas.",
     "art": "joven-saito"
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
     "text": "Esos saqueadores que han entrado en mi ruta usan un escudo viejo de Freezer, de cuando él mandaba. Y que conste: tampoco son míos los restos de mi antigua garra que aún vagan sin órdenes. Ya no manda nadie por mí.",
     "art": "glacier"
    },
    {
     "speaker": "Glacier",
     "text": "Expulsadlos de mi ruta. Sin tocar la Tierra. Sin dar motivos a sus guardianes.",
     "art": "glacier"
    },
    {
     "speaker": "Glacier",
     "text": "Esa Tierra tiene memoria... y gente que la defiende.",
     "art": "glacier"
    },
    {
     "speaker": "Glacier",
     "text": "Seguid rumbo. Hay mundos que aún entienden lo que significa obedecer.",
     "art": "glacier"
    },
    {
     "speaker": "Narración",
     "text": "La flota gira lejos de la Tierra. Glacier no mira atrás: su tregua es cálculo, no arrepentimiento."
    }
   ]
  },
  {
   "title": "Escena 3 — Lectura en la costa",
   "flashback": false,
   "lines": [
    {
     "speaker": "Aka",
     "text": "No pide perdón. Ni lo pedirá.",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "¿Y eso te enfada más que si lo pidiera, Aka?",
     "art": "joven-saito"
    },
    {
     "speaker": "Aka",
     "text": "Me enfada que el universo siga girando con él dentro.",
     "art": "aka"
    },
    {
     "speaker": "Nailo",
     "text": "Gira también con nosotros. Eso es lo que cuidamos.",
     "art": "nailo"
    },
    {
     "speaker": "Kai",
     "text": "Y quizá con Kael cuidando su rincón sin que nadie lo sepa.",
     "art": "kaito"
    },
    {
     "speaker": "Lapis",
     "text": "Hablando de Kael: lectura breve en la costa. Muy breve. Muy grande.",
     "art": "lapis"
    },
    {
     "speaker": "Saito",
     "text": "¿Ahora?",
     "art": "joven-saito"
    },
    {
     "speaker": "General Luno",
     "text": "Ahora, Saito. Y recuerda: primero se pregunta. Lo aprendí a golpes, no lo desperdicies.",
     "art": "general-luno"
    },
    {
     "speaker": "Merus",
     "text": "Id con calma. Si es Kael, que os vea llegar sin amenazas.",
     "art": "merus"
    },
    {
     "speaker": "Saito",
     "text": "Vamos a conocer a Kael... hablando primero.",
     "art": "joven-saito"
    }
   ]
  }
 ],
 "131": [
  {
   "title": "Escena 1 — El valle antes del hielo — FLASHBACK",
   "flashback": true,
   "lines": [
    {
     "speaker": "Narración",
     "text": "FLASHBACK. Años atrás, en un valle terrícola de casas bajas y campos verdes, un joven Kael cargaba agua y miraba el cielo como si el cielo le debiera una respuesta."
    },
    {
     "speaker": "Kael",
     "text": "Madre, he terminado antes. Si me dejas, subo a la colina a entrenar hasta que anochezca.",
     "art": "kael-nino"
    },
    {
     "speaker": "Lira",
     "text": "Entrenarás después de cenar. Y nada de mirar las estrellas como enemigas, Kael.",
     "art": "madre-de-kael"
    },
    {
     "speaker": "Kael",
     "text": "No son enemigas. Es que siento que algo se acerca y nadie más lo nota.",
     "art": "kael-nino"
    },
    {
     "speaker": "Doran",
     "text": "Tienes buen oído para el peligro, hijo. Úsalo para estar pendiente de los tuyos, no para vivir con miedo.",
     "art": "padre-de-kael"
    },
    {
     "speaker": "Kael",
     "text": "Eso haré. Este pueblo es mi casa. Nadie lo tocará mientras yo respire.",
     "art": "kael-nino"
    },
    {
     "speaker": "Lira",
     "text": "Primero cena, defensor del valle. Con el estómago vacío no se salva a nadie.",
     "art": "madre-de-kael"
    },
    {
     "speaker": "Kael",
     "text": "Vale. Pero mañana entreno el doble.",
     "art": "kael-nino"
    },
    {
     "speaker": "Lira",
     "text": "Mañana, si ayudas con el huerto y no miras al cielo con cara de tormenta.",
     "art": "madre-de-kael"
    }
   ]
  },
  {
   "title": "Escena 2 — La orden y el hielo — FLASHBACK",
   "flashback": true,
   "lines": [
    {
     "speaker": "Narración",
     "text": "FLASHBACK. Las naves bajaron sin avisar. Buscaban recursos, un punto en un mapa y silencio. Era la época en que Freezer mandaba y Glacier, su hijo, ejecutaba."
    },
    {
     "speaker": "Vexal",
     "text": "Soldado, marca el sector y retira a quien se resista. Sin teatro: Glacier quiere resultados, no una pose de la garra.",
     "art": "vexal"
    },
    {
     "speaker": "Bront",
     "text": "Y si el pueblo protesta, que proteste bajito. Yo me encargo de los que griten.",
     "art": "bront"
    },
    {
     "speaker": "Soldado de Glacier",
     "text": "Sector marcado, oficial Vexal. Glacier quiere el valle vacío antes del amanecer.",
     "art": "soldado-raso-glacier"
    },
    {
     "speaker": "Kael",
     "text": "¡Fuera de mi pueblo! ¡No os hemos hecho nada!",
     "art": "kael-nino"
    },
    {
     "speaker": "Doran",
     "text": "¡Kael, corre a la cueva! ¡Protege a tu madre y no mires atrás!",
     "art": "padre-de-kael"
    },
    {
     "speaker": "Kael",
     "text": "¡No! ¡Puedo pelear! ¡He entrenado para esto!",
     "art": "kael-nino"
    },
    {
     "speaker": "Lira",
     "text": "Vive, Kael. Si hoy caemos, que quede alguien que recuerde cómo éramos.",
     "art": "madre-de-kael"
    },
    {
     "speaker": "Narración",
     "text": "El hielo cubrió los tejados antes que el fuego. Cuando el ruido cesó, el valle seguía en el mapa, pero el pueblo ya no estaba."
    },
    {
     "speaker": "Kael",
     "text": "¡Madre! ¡Padre! ¡Contestádme!",
     "art": "kael-nino"
    }
   ]
  },
  {
   "title": "Escena 3 — Lo que quedó — FLASHBACK",
   "flashback": true,
   "lines": [
    {
     "speaker": "Narración",
     "text": "FLASHBACK. Cuando el ruido cesó, Kael despertó entre ceniza fría, con los puños cerrados y la garganta rota de gritar nombres que ya no contestaban."
    },
    {
     "speaker": "Kael",
     "text": "¡Madre! ¡Padre! ¡Contestádme!",
     "art": "kael-nino"
    },
    {
     "speaker": "Narración",
     "text": "Nadie contestó. El valle seguía en los mapas, pero el pueblo ya no estaba: solo tejados hundidos, hielo sucio y un silencio que pesaba más que el humo."
    },
    {
     "speaker": "Kael",
     "text": "Glacier... Os encontraré. Aunque tarde toda la vida, os encontraré.",
     "art": "kael-nino"
    },
    {
     "speaker": "Narración",
     "text": "El joven se quedó de pie entre las ruinas hasta que se le durmieron las piernas. No lloró más. Algo en él se cerró como una puerta, y tardaría años en volver a abrirse."
    }
   ]
  }
 ],
 "132": [
  {
   "title": "Escena 1 — Tribunal de la frontera",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Tribunal fronterizo del Reino Demoníaco, lejos de la Tierra. Zakuro, Kaioshin que quiso reinar, ejerce una regencia vigilada: cada decreto se revisa y nadie le deja mandar a solas."
    },
    {
     "speaker": "Zakuro",
     "text": "Qué honor. Un Kaioshin con niñera, escribano y público.",
     "art": "zakuro"
    },
    {
     "speaker": "Glorio",
     "text": "Firma y deja el teatro, Zakuro. Yo vigilo tus manos.",
     "art": "glorio"
    },
    {
     "speaker": "Panzy",
     "text": "Y yo reviso cada sello. Si escondes una cláusula, la encuentro.",
     "art": "panzy"
    },
    {
     "speaker": "Merus",
     "text": "Glorio y Panzy son tus vigilantes, Zakuro. Como acordó el tribunal. Yo solo traigo el informe de la Patrulla.",
     "art": "merus"
    },
    {
     "speaker": "Zakuro",
     "text": "Quise una corona una vez. Ahora administro papeles con la mano marcada.",
     "art": "zakuro"
    },
    {
     "speaker": "Merus",
     "text": "Explícalo para el informe, Zakuro. Que conste con tus palabras.",
     "art": "merus"
    },
    {
     "speaker": "Zakuro",
     "text": "Mi ki quedó quemado tras mi caída, y esta marca me recuerda el juramento: nada de corona, nada de trono, nada de reinar.",
     "art": "zakuro"
    },
    {
     "speaker": "Glorio",
     "text": "Juramento anti-corona. Si lo rompes, el tribunal actúa.",
     "art": "glorio"
    },
    {
     "speaker": "Zakuro",
     "text": "Lo sé, Glorio. Por eso firmo... con la otra mano.",
     "art": "zakuro"
    }
   ]
  },
  {
   "title": "Escena 2 — Firmar con la otra mano",
   "flashback": false,
   "lines": [
    {
     "speaker": "Glorio",
     "text": "Has tardado mucho en escribir tres líneas, Zakuro.",
     "art": "glorio"
    },
    {
     "speaker": "Zakuro",
     "text": "La mano marcada tiembla cuando fuerzo el ki. La otra tiene mejor caligrafía.",
     "art": "zakuro"
    },
    {
     "speaker": "Panzy",
     "text": "O estabas pensando en otra cosa mientras firmabas.",
     "art": "panzy"
    },
    {
     "speaker": "Zakuro",
     "text": "Pienso en muchas cosas, Panzy. Ninguna que puedas probar.",
     "art": "zakuro"
    },
    {
     "speaker": "Panzy",
     "text": "Rutas seguras, impuestos justos, sin cláusulas escondidas. Lo he leído dos veces.",
     "art": "panzy"
    },
    {
     "speaker": "Glorio",
     "text": "Decreto válido. Regencia vigilada, un día más.",
     "art": "glorio"
    },
    {
     "speaker": "Merus",
     "text": "Si preparas algo, Zakuro, el tribunal lo sabrá antes que nadie.",
     "art": "merus"
    },
    {
     "speaker": "Zakuro",
     "text": "Tranquilo, Merus. Mis planes, si existen, no caben en un decreto.",
     "art": "zakuro"
    },
    {
     "speaker": "Merus",
     "text": "Esa frase queda registrada.",
     "art": "merus"
    },
    {
     "speaker": "Zakuro",
     "text": "Registradla con buena letra, por favor.",
     "art": "zakuro"
    }
   ]
  },
  {
   "title": "Escena 3 — Con precio y sin corona",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Corte a la Tierra, esa noche. Merus informa en casa de Saito; el tribunal queda muy lejos y Zakuro, de momento, solo en un informe."
    },
    {
     "speaker": "Nailo",
     "text": "¿Por qué no encerrarlo y acabar con esto?",
     "art": "nailo"
    },
    {
     "speaker": "Merus",
     "text": "Porque el tribunal lo mantiene en regencia vigilada: útil, limitado y observado por Glorio y Panzy. Y porque ya pagó un precio: ki quemado, mano marcada y un juramento que lo ata.",
     "art": "merus"
    },
    {
     "speaker": "Saito",
     "text": "¿Un precio de verdad o una multa de mentira?",
     "art": "joven-saito"
    },
    {
     "speaker": "Merus",
     "text": "De verdad. Zakuro no saldrá de esta regencia siendo quien era. Eso no lo hace inocente; lo hace vigilable.",
     "art": "merus"
    },
    {
     "speaker": "Lapis",
     "text": "Su ki quemado no llega ni a la mitad de lo que fue. Lo mido cada semana en los informes.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "¿Y si un día se le cura la mano?",
     "art": "rudo"
    },
    {
     "speaker": "Aka",
     "text": "Entonces Glorio y Panzy estarán encima antes de que parpadee. Con precio y sin corona, Rudo. Así se queda.",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "Pues que siga atado. Y nosotros, a lo nuestro: Kael.",
     "art": "joven-saito"
    }
   ]
  }
 ],
 "133": [
  {
   "title": "Escena 1 — El contenedor separado",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Umbral guardado, días después. El grupo ha vuelto a ver a Naraka con comida y herramientas; nadie toca el contenedor sellado."
    },
    {
     "speaker": "Naraka",
     "text": "No toquéis ese contenedor. El Ojo duerme dentro de él, separado de mí, y no pienso despertarlo por curiosidad.",
     "art": "naraka"
    },
    {
     "speaker": "Nailo",
     "text": "Hermano, solo queremos comprobar que estás bien.",
     "art": "nailo"
    },
    {
     "speaker": "Naraka",
     "text": "Estoy entero. Guardián del umbral y vigilante del contenedor: dos trabajos, ningún descanso. El Ojo no está en mí.",
     "art": "naraka"
    },
    {
     "speaker": "Lapis",
     "text": "Tu marca sigue apagada y el contenedor no emite nada. ¿Pesa igual?",
     "art": "lapis"
    },
    {
     "speaker": "Naraka",
     "text": "Pesa el puesto. Como llevar una puerta a la espalda sin ser la cerradura.",
     "art": "naraka"
    },
    {
     "speaker": "Saito",
     "text": "¿Puedes soltarlo algún día?",
     "art": "joven-saito"
    },
    {
     "speaker": "Naraka",
     "text": "Si aparece un guardián mejor para el umbral y el contenedor. Hasta entonces, no.",
     "art": "naraka"
    },
    {
     "speaker": "Aka",
     "text": "Nadie te pide que lo uses, Naraka.",
     "art": "aka"
    },
    {
     "speaker": "Naraka",
     "text": "Bien. Usarlo sería abrir lo que Gomahra perdió. Y yo no abro puertas que no debo.",
     "art": "naraka"
    }
   ]
  },
  {
   "title": "Escena 2 — Hermanos sin infancia compartida",
   "flashback": false,
   "lines": [
    {
     "speaker": "Nailo",
     "text": "No crecimos juntos, Naraka. Te conocí ya guardián, con tus normas y tu mal genio.",
     "art": "nailo"
    },
    {
     "speaker": "Naraka",
     "text": "Y tú llegaste con tu calma de heredero namekiano. Casi me duermo.",
     "art": "naraka"
    },
    {
     "speaker": "Nailo",
     "text": "Aun así eres mi hermano mayor. Lo elegí sabiendo cómo eres.",
     "art": "nailo"
    },
    {
     "speaker": "Naraka",
     "text": "Familia por elección y por guerra. Aceptable.",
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
     "speaker": "Aka",
     "text": "Naraka, si el Ojo pesa más, ¿nos avisarás?",
     "art": "aka"
    },
    {
     "speaker": "Naraka",
     "text": "A Nailo primero. Luego, si hace falta, a vosotros.",
     "art": "naraka"
    },
    {
     "speaker": "Nailo",
     "text": "Eso, viniendo de ti, es casi un abrazo.",
     "art": "nailo"
    }
   ]
  },
  {
   "title": "Escena 3 — Ayudar sin invadir",
   "flashback": false,
   "lines": [
    {
     "speaker": "Rudo",
     "text": "He traído comida y una manta. Sin marcas, sin rastreadores, sin sermones.",
     "art": "rudo"
    },
    {
     "speaker": "Naraka",
     "text": "¿Por qué haces esto por un guardián, Rudo?",
     "art": "naraka"
    },
    {
     "speaker": "Rudo",
     "text": "Porque Nailo te quiere entero. Y porque sé lo que es que te quieran cambiar.",
     "art": "rudo"
    },
    {
     "speaker": "Lapis",
     "text": "Puedo reforzar el marco del contenedor desde fuera. Sin tocar el Ojo ni tu marca.",
     "art": "lapis"
    },
    {
     "speaker": "Naraka",
     "text": "Desde fuera. Esa es la condición.",
     "art": "naraka"
    },
    {
     "speaker": "Saito",
     "text": "Tú decides el ritmo, Naraka. Nosotros sujetamos la luz.",
     "art": "joven-saito"
    },
    {
     "speaker": "Naraka",
     "text": "Eso puedo aceptarlo. Sujetadla sin temblar.",
     "art": "naraka"
    },
    {
     "speaker": "Nailo",
     "text": "Puerta y contenedor, hermano. Dos pesos y un solo par de hombros: deja que te eche una mano con el marco, al menos.",
     "art": "nailo"
    },
    {
     "speaker": "Naraka",
     "text": "No lo digas muy alto, hermano. El contenedor podría creérselo.",
     "art": "naraka"
    }
   ]
  }
 ],
 "134": [
  {
   "title": "Escena 1 — Kael, por fin",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Valle terrícola entre montañas: una cabaña, un huerto, piedras de entrenamiento marcadas por años de puños y un camino que baja a un pueblo nuevo."
    },
    {
     "speaker": "General Luno",
     "text": "Este es el lugar de las lecturas, Saito. Merus y yo os esperamos aquí; entrad hablando.",
     "art": "general-luno"
    },
    {
     "speaker": "Saito",
     "text": "Kael, sabemos tu nombre desde la costa. No venimos a cazarte.",
     "art": "joven-saito"
    },
    {
     "speaker": "Aka",
     "text": "Hay alguien sentado en la escalinata de la cabaña. Ni se ha movido.",
     "art": "aka"
    },
    {
     "speaker": "Kael",
     "text": "Largaos.",
     "art": "kael"
    },
    {
     "speaker": "Kai",
     "text": "Presentación breve. Me gusta, aunque me da un poco de miedo.",
     "art": "kaito"
    },
    {
     "speaker": "Saito",
     "text": "Soy Saito. Ellos son Aka, Kai, Nailo, Lapis y Rudo.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "Ya sé quiénes sois. En el pueblo de abajo se habla de vosotros desde que empezasteis a preguntar por la costa.",
     "art": "kael"
    },
    {
     "speaker": "Nailo",
     "text": "Entonces sabes que venimos a hablar, no a pelear. Se nos nota en las manos vacías.",
     "art": "nailo"
    },
    {
     "speaker": "Aka",
     "text": "Ruido no, Kael. Visita. Hay diferencia.",
     "art": "aka"
    }
   ]
  },
  {
   "title": "Escena 2 — Hielo en el valle",
   "flashback": false,
   "lines": [
    {
     "speaker": "Capitán Escarcha",
     "text": "¡Exploradores de Hielo! Ventisca, Bruma, Granizo, Helada: este valle queda requisado. ¡Con pose, equipo, con pose!",
     "art": "capitan-escarcha"
    },
    {
     "speaker": "Ventisca",
     "text": "¡Pose de requisa! ¡La mejor de la garra!",
     "art": "ventisca"
    },
    {
     "speaker": "Bruma",
     "text": "Capitán... hay un ki raro junto a la cabaña. Muy quieto. No me gusta.",
     "art": "bruma"
    },
    {
     "speaker": "Aka",
     "text": "Capitán Escarcha. Creía que Glacier os había retirado con la tregua.",
     "art": "aka"
    },
    {
     "speaker": "Capitán Escarcha",
     "text": "¡Glacier no nos manda ya! La tregua nos dejó sin sitio y sin sueldo. ¡La garra se busca la vida por su cuenta!",
     "art": "capitan-escarcha"
    },
    {
     "speaker": "Granizo",
     "text": "Este valle tiene agua, huertos y nadie que lo defienda. Era perfecto.",
     "art": "granizo"
    },
    {
     "speaker": "Helada",
     "text": "Mis sensores dicen que el pueblo de abajo ni saldría en un parte. Botín fácil, capitán.",
     "art": "helada"
    },
    {
     "speaker": "General Luno",
     "text": "Confirmado por la Patrulla, Saito: no hay orden de Glacier. Son el resto de la unidad, actuando por su cuenta, como los saqueadores de su ruta. Cubrid el pueblo; yo evacúo el camino.",
     "art": "general-luno"
    },
    {
     "speaker": "Saito",
     "text": "¡Kael, detrás de ti!",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "Ya lo he visto.",
     "art": "kael"
    },
    {
     "speaker": "Nailo",
     "text": "Ha detenido el hielo con la palma. Sin levantarse del escalón.",
     "art": "nailo"
    },
    {
     "speaker": "Lapis",
     "text": "Lectura imposible. Y aun así, real.",
     "art": "lapis"
    },
    {
     "speaker": "Kael",
     "text": "Este sitio no es vuestro.",
     "art": "kael"
    },
    {
     "speaker": "Bruma",
     "text": "¡Capitán, ese ki no es normal! ¡Retirada, retirada!",
     "art": "bruma"
    },
    {
     "speaker": "Capitán Escarcha",
     "text": "¡Retirada táctica! ¡La garra volverá... cuando no esté él!",
     "art": "capitan-escarcha"
    },
    {
     "speaker": "Rudo",
     "text": "Kael acaba de echar a los Exploradores de Hielo sin despeinarse. Y sin que Glacier tuviera nada que ver.",
     "art": "rudo"
    }
   ]
  },
  {
   "title": "Escena 3 — Primer encuentro",
   "flashback": false,
   "lines": [
    {
     "speaker": "Aka",
     "text": "Gracias, Kael. Aunque digas que no era por nosotros.",
     "art": "aka"
    },
    {
     "speaker": "Kael",
     "text": "No era por vosotros.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "¿Vives aquí? ¿Entrenas aquí?",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "Nací aquí. Vivo aquí.",
     "art": "kael"
    },
    {
     "speaker": "Kai",
     "text": "Terrícola de verdad, entonces. Nada de planeta lejano.",
     "art": "kaito"
    },
    {
     "speaker": "Kai",
     "text": "Y con un bloqueo que ni he visto venir. El misterio es otro, y no es el planeta.",
     "art": "kaito"
    },
    {
     "speaker": "Lapis",
     "text": "Tu energía no encaja con ningún registro.",
     "art": "lapis"
    },
    {
     "speaker": "Saito",
     "text": "Queremos hablar contigo. Sin prisa y sin público.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "Mañana. Traed pan. Y menos ruido.",
     "art": "kael"
    }
   ]
  }
 ],
 "135": [
  {
   "title": "Escena 1 — De vuelta del valle",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Camino de vuelta desde las montañas, con el sol cayendo. Nadie habla hasta que el pueblo queda atrás."
    },
    {
     "speaker": "Kai",
     "text": "Kael. Dos palabras por visita y aun así impone más que un ejército.",
     "art": "kaito"
    },
    {
     "speaker": "Aka",
     "text": "No es lo que dice. Es su mirada.",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "¿Lo conocías de antes, Aka?",
     "art": "joven-saito"
    },
    {
     "speaker": "Aka",
     "text": "No a él. Esa forma de mirar sí: quien ya perdió y decidió no perder más.",
     "art": "aka"
    },
    {
     "speaker": "Nailo",
     "text": "No parpadeó ni con el hielo encima. Eso no es calma de nacimiento; es entrenamiento del duro.",
     "art": "nailo"
    },
    {
     "speaker": "Lapis",
     "text": "Su pulso ni se alteró con los Exploradores. Ni un latido de más.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "O es entrenamiento del de verdad, del que te cambia por dentro.",
     "art": "rudo"
    },
    {
     "speaker": "General Luno",
     "text": "Merus y yo hemos dejado sus montañas fuera de los mapas de patrulla. Kael merece su calma.",
     "art": "general-luno"
    },
    {
     "speaker": "Saito",
     "text": "Gracias, General. Eso es ayudar sin invadir.",
     "art": "joven-saito"
    }
   ]
  },
  {
   "title": "Escena 2 — Lo que Aka sabe",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Ya en casa de Saito, con la cena a medias y la visita todavía en la cabeza de todos."
    },
    {
     "speaker": "Saito",
     "text": "¿Crees que Kael es un enemigo, Aka? Dilo claro.",
     "art": "joven-saito"
    },
    {
     "speaker": "Aka",
     "text": "Creo que es orgulloso, herido y muy capaz de decir que no.",
     "art": "aka"
    },
    {
     "speaker": "Kai",
     "text": "Tipo C-17: a su bola, protege su sitio y no firma autógrafos.",
     "art": "kaito"
    },
    {
     "speaker": "Aka",
     "text": "Algo así, pero con una herida más vieja.",
     "art": "aka"
    },
    {
     "speaker": "Kai",
     "text": "Oye, que yo también tengo traumas con estilo.",
     "art": "kaito"
    },
    {
     "speaker": "Nailo",
     "text": "Si quisiera hacernos daño, lo habría hecho en sus montañas.",
     "art": "nailo"
    },
    {
     "speaker": "Aka",
     "text": "Se plantó entre el hielo y el pueblo de abajo. Eso dice más que sus tres frases.",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "Dice que no está de nuestro lado. Solo del suyo.",
     "art": "joven-saito"
    },
    {
     "speaker": "Rudo",
     "text": "Su lado incluye un huerto, una cabaña y un pueblo. No está mal como lado.",
     "art": "rudo"
    }
   ]
  },
  {
   "title": "Escena 3 — El lugar de entrenamiento",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "En el taller de Lapis y Rudo, Lapis vuelca las lecturas del día en una pantalla llena de huecos."
    },
    {
     "speaker": "Lapis",
     "text": "Las piedras de sus montañas tienen marcas de entrenamiento terrícola: años de golpes medidos, no de guerra.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "¿Kael entrena solo entre huertos? Qué vida tan... suya.",
     "art": "rudo"
    },
    {
     "speaker": "Aka",
     "text": "Quizá se lo encargó alguien. Alguien que le enseñó a no moverse de ahí.",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "¿Un maestro?",
     "art": "joven-saito"
    },
    {
     "speaker": "Aka",
     "text": "O alguien que le enseñó cuándo intervenir y cuándo callar.",
     "art": "aka"
    },
    {
     "speaker": "Kai",
     "text": "Sea quien sea, debe de ser un hueso duro de roer.",
     "art": "kaito"
    },
    {
     "speaker": "Nailo",
     "text": "No saquemos conclusiones. Observemos, como hace él.",
     "art": "nailo"
    },
    {
     "speaker": "Saito",
     "text": "Mañana llevamos pan. Y preguntas mejores.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kai",
     "text": "Yo llevo el pan. Las preguntas buenas las dejo a Aka.",
     "art": "kaito"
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
     "speaker": "Narración",
     "text": "Kael acepta una cena breve en casa de Saito, con {hero}, {conyuge}, Aka, Nailo, Lapis y Rudo. Llega puntual; Saito deja sobre la mesa el pan que Kael había pedido y Kael se sienta cerca de la puerta."
    },
    {
     "speaker": "Kai",
     "text": "Vale, Kael, terrícola confirmado, pero pregunta rápida: ¿seguro que no hay truco? ¿Naciste aquí y ya está?",
     "art": "kaito"
    },
    {
     "speaker": "Kael",
     "text": "De este. Nací aquí.",
     "art": "kael"
    },
    {
     "speaker": "Kai",
     "text": "¿Y tu maestro? ¿Es fuerte? ¿Más que Saito?",
     "art": "kaito"
    },
    {
     "speaker": "Kael",
     "text": "Preguntas mal, Kai.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "Kai, déjalo cenar. No ha venido a un interrogatorio.",
     "art": "joven-saito"
    },
    {
     "speaker": "{conyuge}",
     "text": "En esta casa se come primero y se pregunta después. Norma de la casa.",
     "art": "yuna"
    },
    {
     "speaker": "Kai",
     "text": "Solo quiero saber si podemos fiarnos de ti.",
     "art": "kaito"
    },
    {
     "speaker": "Kael",
     "text": "No soy de los vuestros. Fiaros de eso.",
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
     "text": "¿Qué cuidas exactamente en ese valle, Kael?",
     "art": "aka"
    },
    {
     "speaker": "Kael",
     "text": "La cabaña. El huerto. El camino.",
     "art": "kael"
    },
    {
     "speaker": "Aka",
     "text": "¿Y por qué eso?",
     "art": "aka"
    },
    {
     "speaker": "Kael",
     "text": "Porque ahí aprendí a seguir vivo.",
     "art": "kael"
    },
    {
     "speaker": "Nailo",
     "text": "Eso, dicho por ti, es casi un discurso, Kael.",
     "art": "nailo"
    },
    {
     "speaker": "Kai",
     "text": "Vale, esa pregunta era mejor que las mías. Lo admito.",
     "art": "kaito"
    },
    {
     "speaker": "{hero}",
     "text": "Comer en silencio también vale, Kael. No tienes que ganarte la cena hablando.",
     "art": "hero-base"
    },
    {
     "speaker": "Kael",
     "text": "Gracias.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "¿Ves, Kai? Pregunta buena, respuesta breve.",
     "art": "joven-saito"
    }
   ]
  },
  {
   "title": "Escena 3 — Orgullo",
   "flashback": false,
   "lines": [
    {
     "speaker": "Lapis",
     "text": "¿Necesitas suministros para tu cabaña? Puedo dejar herramientas.",
     "art": "lapis"
    },
    {
     "speaker": "Kael",
     "text": "No.",
     "art": "kael"
    },
    {
     "speaker": "Rudo",
     "text": "Ese «no» te ha salido entrenado, ¿eh?",
     "art": "rudo"
    },
    {
     "speaker": "Kael",
     "text": "Deber favores cuesta más.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "No todo favor es una cadena, Kael.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "Para mí, sí.",
     "art": "kael"
    },
    {
     "speaker": "{conyuge}",
     "text": "Llévate comida para el camino. No es un favor, es sobra de cena.",
     "art": "yuna"
    },
    {
     "speaker": "Kael",
     "text": "...Eso acepto.",
     "art": "kael"
    },
    {
     "speaker": "Aka",
     "text": "Progreso: Kael ha cenado, ha hablado y se lleva un táper.",
     "art": "aka"
    },
    {
     "speaker": "Kai",
     "text": "La diplomacia terrícola funciona.",
     "art": "kaito"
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
     "speaker": "Narración",
     "text": "Taller de Lapis y Rudo. Kael ha aceptado pasar un rato con Saito, Aka y Kai, de pie junto a la puerta, como en todas partes."
    },
    {
     "speaker": "Lapis",
     "text": "Kael, tu energía sube y baja sin patrón. Como si la contuvieras a propósito.",
     "art": "lapis"
    },
    {
     "speaker": "Kael",
     "text": "La contengo.",
     "art": "kael"
    },
    {
     "speaker": "Lapis",
     "text": "Contener tanto cansa. Lo sé por experiencia de androide.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "Lapis mide números. Yo mido otra cosa.",
     "art": "rudo"
    },
    {
     "speaker": "Kael",
     "text": "¿Qué mides tú, Rudo?",
     "art": "kael"
    },
    {
     "speaker": "Rudo",
     "text": "Cuándo alguien se queda en un sitio porque se lo debe a quien ya no está.",
     "art": "rudo"
    },
    {
     "speaker": "Kael",
     "text": "Ten cuidado con lo que entiendes en voz alta.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "Rudo, baja el volumen de la verdad, por favor.",
     "art": "joven-saito"
    },
    {
     "speaker": "Rudo",
     "text": "Perdón. Es que el taller me pone filosófico.",
     "art": "rudo"
    }
   ]
  },
  {
   "title": "Escena 2 — El pueblo perdido",
   "flashback": false,
   "lines": [
    {
     "speaker": "Saito",
     "text": "Kael, ¿Glacier tuvo que ver con tu pueblo?",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "Freezer dio la orden en su época. Glacier la cumplió.",
     "art": "kael"
    },
    {
     "speaker": "Aka",
     "text": "Lo siento, Kael. De verdad.",
     "art": "aka"
    },
    {
     "speaker": "Kael",
     "text": "Podría matar a Glacier si quisiera. Lo sé.",
     "art": "kael"
    },
    {
     "speaker": "Kai",
     "text": "¿Y por qué no lo haces? ¡Sería lo justo!",
     "art": "kaito"
    },
    {
     "speaker": "Kael",
     "text": "Porque no me entrenaron para eso.",
     "art": "kael"
    },
    {
     "speaker": "Nailo",
     "text": "Eso no lo dice un maestro cualquiera. Lo dice alguien que te conoce el fondo.",
     "art": "nailo"
    },
    {
     "speaker": "Kael",
     "text": "No hables de mi maestro, Nailo.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "Vale. Tema cerrado hasta que tú lo abras.",
     "art": "joven-saito"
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
     "speaker": "Rudo",
     "text": "Kael no contesta, pero tampoco nos odia. Lo apunto como victoria diplomática.",
     "art": "rudo"
    },
    {
     "speaker": "Lapis",
     "text": "Apagaré el sensor cuando pase cerca de tus montañas. Palabra.",
     "art": "lapis"
    },
    {
     "speaker": "Kael",
     "text": "Eso es decente.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "Si un día tu gente te necesita y no puedes solo, llámanos.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "No llamaré.",
     "art": "kael"
    },
    {
     "speaker": "Aka",
     "text": "Pero has oído la oferta. Con eso basta por hoy.",
     "art": "aka"
    },
    {
     "speaker": "Kael",
     "text": "...",
     "art": "kael"
    },
    {
     "speaker": "Kai",
     "text": "¡Ha dado las gracias! Que conste en acta, Lapis.",
     "art": "kaito"
    },
    {
     "speaker": "Lapis",
     "text": "Consta. Con fecha y hora.",
     "art": "lapis"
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
     "speaker": "Narración",
     "text": "En las montañas de Kael, a media mañana. Saito ha subido con Aka, Kai y Nailo; Kael escucha desde la escalinata."
    },
    {
     "speaker": "Saito",
     "text": "Kael, quiero medirme contigo. Un combate limpio, lejos de tu casa.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "No.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "¿Solo «no»? Ni lo has pensado.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "Lo pensé antes de que terminaras.",
     "art": "kael"
    },
    {
     "speaker": "Kai",
     "text": "Venga, un asalto. Todos queremos verlo.",
     "art": "kaito"
    },
    {
     "speaker": "Kael",
     "text": "Queréis espectáculo.",
     "art": "kael"
    },
    {
     "speaker": "Aka",
     "text": "Saito, te ha dado su respuesta. Acéptala.",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "Me frustra no saber dónde estoy.",
     "art": "joven-saito"
    },
    {
     "speaker": "Nailo",
     "text": "Si Kael te dice que no, Saito, es que no. Ni tu ki ni tu orgullo cambian eso.",
     "art": "nailo"
    }
   ]
  },
  {
   "title": "Escena 2 — Entrenamiento en el dojo",
   "flashback": false,
   "lines": [
    {
     "speaker": "Kameshi",
     "text": "Ya en el dojo, y con Lapis y Rudo recién llegados: ya que Kael no viene, entrenáis entre vosotros, y en serio. Saito en Super Saiyan, con Aka y Kai en Kaio-ken, contra Nailo en Orange y Lapis y Rudo en Súper.",
     "art": "kameshi"
    },
    {
     "speaker": "Saito",
     "text": "¡Super Saiyan y a por todas!",
     "art": "joven-saito-ssj"
    },
    {
     "speaker": "Aka",
     "text": "Control, Saito. Como de niño: tú mandas en el dorado, no al revés.",
     "art": "aka"
    },
    {
     "speaker": "Lapis",
     "text": "Tu ki dorado es estable. Mejor que el mes pasado.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "¡Nailo, cúbreme, que Saito viene con rayos en los ojos!",
     "art": "rudo"
    },
    {
     "speaker": "Nailo",
     "text": "No son rayos, Rudo. Es prisa. Y la prisa se esquiva.",
     "art": "nailo"
    },
    {
     "speaker": "Kai",
     "text": "¡Eso! Mira mejor, pega después.",
     "art": "kaito"
    },
    {
     "speaker": "Saito",
     "text": "Vale, vale. Respiro, miro... ¡ahora!",
     "art": "joven-saito"
    },
    {
     "speaker": "Kameshi",
     "text": "Eso ya parece un luchador y no una tetera.",
     "art": "kameshi"
    }
   ]
  },
  {
   "title": "Escena 3 — Respeto",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Al día siguiente, de nuevo en las montañas de Kael, tras el entrenamiento que Kameshi paró sin vencedor. La respuesta de ayer sigue en pie y Saito ha venido a aceptarla en persona, con Lapis acompañándole."
    },
    {
     "speaker": "Kael",
     "text": "Si mi gente peligra de verdad, pelearé.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "¿Solo entonces, Kael?",
     "art": "joven-saito"
    },
    {
     "speaker": "Aka",
     "text": "Lo respetamos. Aunque nos cueste.",
     "art": "aka"
    },
    {
     "speaker": "Kai",
     "text": "Vale, sin combate. Pero un día me enseñas ese bloqueo.",
     "art": "kaito"
    },
    {
     "speaker": "Kael",
     "text": "No.",
     "art": "kael"
    },
    {
     "speaker": "Kai",
     "text": "Pregunta mala otra vez. Estoy aprendiendo.",
     "art": "kaito"
    },
    {
     "speaker": "Lapis",
     "text": "Hoy Kael ha hablado más que en toda la semana.",
     "art": "lapis"
    },
    {
     "speaker": "Saito",
     "text": "Entonces mañana pregunto mejor. Y entreno más.",
     "art": "joven-saito"
    }
   ]
  }
 ],
 "139": [
  {
   "title": "Escena 1 — La Tierra también entrena",
   "flashback": false,
   "lines": [
    {
     "speaker": "{conyuge}",
     "text": "¡Saito, baja de la colina! La cena no se calienta sola.",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "¡Un minuto más! Estoy probando una guardia nueva.",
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
     "text": "Peor. Lloraba, se caía y volvía a subir. Como ahora, pero más bajito.",
     "art": "kameshi"
    },
    {
     "speaker": "Kai",
     "text": "Eso me consuela mucho, maestro.",
     "art": "kaito"
    },
    {
     "speaker": "Nailo",
     "text": "La Tierra entrena a su manera: comiendo, riendo y repitiendo.",
     "art": "nailo"
    },
    {
     "speaker": "Daikon",
     "text": "Y con un viejo saiyan mirando desde la sombra del árbol, por si acaso.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "Saito",
     "text": "¡Abuelo Daikon! ¿Has venido a vernos entrenar?",
     "art": "joven-saito"
    },
    {
     "speaker": "Daikon",
     "text": "Mentor y abuelo por elección, crío. Vengo a ver si mi alumno ya manda en su ki.",
     "art": "daikon-purificado"
    }
   ]
  },
  {
   "title": "Escena 2 — Lo que queda por entrenar",
   "flashback": false,
   "lines": [
    {
     "speaker": "Lapis",
     "text": "Progreso general: doce por ciento desde que empezó la búsqueda de Kael.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "¿Y el resto, Lapis?",
     "art": "rudo"
    },
    {
     "speaker": "Lapis",
     "text": "Lo que aún nos falta si Glacier rompe la tregua.",
     "art": "lapis"
    },
    {
     "speaker": "Saito",
     "text": "Pues a entrenar ese resto. Sin prisa, pero sin pausa.",
     "art": "joven-saito"
    },
    {
     "speaker": "Aka",
     "text": "Entrenamos para estar listos, no para presumir ante Kael.",
     "art": "aka"
    },
    {
     "speaker": "Kai",
     "text": "Aunque un poquito de presumir tampoco mata.",
     "art": "kaito"
    },
    {
     "speaker": "Daikon",
     "text": "Presumir no mata, Kai. Distraerse sí. A la colina, todos.",
     "art": "daikon-purificado"
    },
    {
     "speaker": "{hero}",
     "text": "Daikon tiene razón. Y luego cena en casa, que {conyuge} ya ha avisado dos veces.",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "Tres veces. La tercera va con cucharón.",
     "art": "yuna"
    }
   ]
  },
  {
   "title": "Escena 3 — Señales lejanas",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Esa noche, en casa, entran tres comunicaciones en directo casi a la vez: una de Merus, otra breve y seca de Naraka y otra del General Luno."
    },
    {
     "speaker": "Merus",
     "text": "Saito, Zakuro ha firmado tres decretos más bajo vigilancia de Glorio y Panzy. Todos correctos.",
     "art": "merus"
    },
    {
     "speaker": "Saito",
     "text": "¿Eso te tranquiliza o te preocupa, Merus?",
     "art": "joven-saito"
    },
    {
     "speaker": "Merus",
     "text": "Ambas cosas. Un Zakuro correcto es un Zakuro que espera.",
     "art": "merus"
    },
    {
     "speaker": "Naraka",
     "text": "El umbral aguanta y el contenedor sigue sellado aparte. El Ojo duerme ligero, pero duerme.",
     "art": "naraka"
    },
    {
     "speaker": "Nailo",
     "text": "Eso es, hermano. Sin prisa.",
     "art": "nailo"
    },
    {
     "speaker": "Aka",
     "text": "Y Kael sigue en su rincón, a lo suyo.",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "Que siga así. Nosotros, a lo nuestro.",
     "art": "joven-saito"
    },
    {
     "speaker": "General Luno",
     "text": "La Patrulla sigue de guardia. Descansad vosotros, que para eso estamos los viejos.",
     "art": "general-luno"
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
     "speaker": "Lapis",
     "text": "La flota de Glacier sigue en el borde. Ni entra ni se va del todo.",
     "art": "lapis"
    },
    {
     "speaker": "General Luno",
     "text": "Merus y yo lo vigilamos desde la Patrulla. No hay orden de ataque.",
     "art": "general-luno"
    },
    {
     "speaker": "Saito",
     "text": "¿Glacier espera algo?",
     "art": "joven-saito"
    },
    {
     "speaker": "Merus",
     "text": "Espera a que la tregua parezca suya. Es su forma de mandar sin moverse.",
     "art": "merus"
    },
    {
     "speaker": "Aka",
     "text": "Pues que espere lejos. Aquí no se le ha perdonado nada.",
     "art": "aka"
    },
    {
     "speaker": "Kai",
     "text": "Tregua no es perdón. Es tiempo para prepararnos.",
     "art": "kaito"
    },
    {
     "speaker": "Nailo",
     "text": "Y para cenar caliente y dormir sin sirenas, Kai. También para eso.",
     "art": "nailo"
    },
    {
     "speaker": "Rudo",
     "text": "Como Kael en su rincón. Todos en su sitio, mirando de reojo.",
     "art": "rudo"
    },
    {
     "speaker": "Saito",
     "text": "Nosotros no solo miramos. Entrenamos y estamos pendientes.",
     "art": "joven-saito"
    }
   ]
  },
  {
   "title": "Escena 2 — Glacier, lejos de la Tierra",
   "flashback": false,
   "lines": [
    {
     "speaker": "Glacier",
     "text": "Freezer cayó hace tiempo. Morgana cayó. Y aun así pronuncian mi nombre con miedo.",
     "art": "glacier"
    },
    {
     "speaker": "Glacier",
     "text": "Que lo pronuncien. El miedo también ordena.",
     "art": "glacier"
    },
    {
     "speaker": "Glacier",
     "text": "No cruzaré el sector de la Tierra. No por bondad: por cálculo.",
     "art": "glacier"
    },
    {
     "speaker": "Glacier",
     "text": "Los informes antiguos de Vexal y Bront hablaban de un niño que sobrevivió en ese valle. Y los sensores de mi antigua garra acaban de confirmar que creció: tiene un guardián que podría venir a por mí. Y elige no hacerlo.",
     "art": "glacier"
    },
    {
     "speaker": "Glacier",
     "text": "Un hombre que elige no matar es más difícil de prever que un ejército.",
     "art": "glacier"
    },
    {
     "speaker": "Glacier",
     "text": "Mantened la ruta. Sin provocaciones. Sin nostalgia.",
     "art": "glacier"
    },
    {
     "speaker": "Narración",
     "text": "En el puente de mando, nadie aplaude. El imperio de Glacier sigue frío, ordenado y lejos de la Tierra."
    }
   ]
  },
  {
   "title": "Escena 3 — Lo que viene",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Corte a las montañas de Kael, al día siguiente. Saito y los suyos han subido con Merus y el General Luno a contarle lo de la flota; Kael escucha desde la escalinata, como siempre."
    },
    {
     "speaker": "Saito",
     "text": "Glacier no ha venido a pedir perdón.",
     "art": "joven-saito"
    },
    {
     "speaker": "Aka",
     "text": "Ni vendrá. Su tregua es fría y calculada.",
     "art": "aka"
    },
    {
     "speaker": "Kai",
     "text": "Pues que se quede en el borde. Aquí cenamos caliente.",
     "art": "kaito"
    },
    {
     "speaker": "Lapis",
     "text": "Sus naves no cargan armas. Pero tampoco apagan motores.",
     "art": "lapis"
    },
    {
     "speaker": "Kael",
     "text": "Lo he oído desde mi cabaña. Su ki no se acerca.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "¿Te preocupa Glacier, Kael?",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "Me ocupo si viene. Antes, no.",
     "art": "kael"
    },
    {
     "speaker": "Merus",
     "text": "Esa calma es exactamente lo que la Patrulla quiere preservar.",
     "art": "merus"
    },
    {
     "speaker": "General Luno",
     "text": "Y lo que la Patrulla protegerá con papeles, sensores y paciencia. Sobre todo paciencia.",
     "art": "general-luno"
    }
   ]
  }
 ],
 "141": [
  {
   "title": "Escena 1 — Un nombre que pesa",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "En las montañas de Kael, tras varios días de visitas cortas. Hoy, por fin, Kael parece dispuesto a contar algo más."
    },
    {
     "speaker": "Saito",
     "text": "Kael, llevamos días yendo a tu rincón y aún no sé quién te enseñó a pelear así.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "No era asunto vuestro.",
     "art": "kael"
    },
    {
     "speaker": "Aka",
     "text": "Pues suéltalo ya, que Saito se pone insoportable con la intriga.",
     "art": "aka"
    },
    {
     "speaker": "Kael",
     "text": "Mi maestro se llama Jiren.",
     "art": "kael"
    },
    {
     "speaker": "Kai",
     "text": "¿Jiren? ¿El Jiren del Universo 11? ¿El de verdad?",
     "art": "kaito"
    },
    {
     "speaker": "Kael",
     "text": "El mismo. Sigue vivo.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "¿Un terrícola entrenado por Jiren? Eso explica que ni sudes.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "No me buscó por mi fuerza.",
     "art": "kael"
    },
    {
     "speaker": "Nailo",
     "text": "Gracias por contarlo, Kael.",
     "art": "nailo"
    },
    {
     "speaker": "Kael",
     "text": "No lo repitáis en plazas.",
     "art": "kael"
    }
   ]
  },
  {
   "title": "Escena 2 — Años de entrenamiento — FLASHBACK",
   "flashback": true,
   "lines": [
    {
     "speaker": "Narración",
     "text": "FLASHBACK. Años después de perder su pueblo, Kael ya no era un niño: era un joven alto y cerrado que entrenaba cada amanecer entre las piedras marcadas de su tierra, bajo la mirada de Jiren.",
     "arts": [
      "kael",
      "jiren"
     ]
    },
    {
     "speaker": "Jiren",
     "text": "Otra vez. Tu golpe busca castigar, no defender. Por eso llega tarde.",
     "art": "jiren"
    },
    {
     "speaker": "Kael",
     "text": "¡Quiero que paguen por lo que hicieron!",
     "art": "kael"
    },
    {
     "speaker": "Jiren",
     "text": "Y yo quiero que vivas. La venganza da un día y roba todos los demás.",
     "art": "jiren"
    },
    {
     "speaker": "Kael",
     "text": "¿Entonces olvido a mi pueblo?",
     "art": "kael"
    },
    {
     "speaker": "Jiren",
     "text": "Nunca. Lo honras estando en pie donde nadie estuvo por vosotros. Este sitio, su gente de ahora, tu disciplina: eso es tu legado. No una tumba con puños.",
     "art": "jiren"
    },
    {
     "speaker": "Kael",
     "text": "Estar en pie. No vengar.",
     "art": "kael"
    },
    {
     "speaker": "Jiren",
     "text": "Repítelo hasta que te salga solo. Y cuando te salga solo, seguiré viniendo a comprobarlo.",
     "art": "jiren"
    },
    {
     "speaker": "Narración",
     "text": "Jiren volvió durante años, cada vez con menos palabras y más exigencia. El día que Kael defendió el camino sin rabia y sin testigos, el maestro asintió una sola vez y se marchó. Kael se quedó. Era su sitio.",
     "arts": [
      "kael",
      "jiren"
     ]
    }
   ]
  },
  {
   "title": "Escena 3 — Lo que Kael no cuenta",
   "flashback": false,
   "lines": [
    {
     "speaker": "Lapis",
     "text": "Jiren se vio en ti. Por eso se quedó años, ¿verdad?",
     "art": "lapis"
    },
    {
     "speaker": "Kael",
     "text": "Me dio disciplina. Y un sitio.",
     "art": "kael"
    },
    {
     "speaker": "Rudo",
     "text": "Vale. ¿Y por qué te quedas lejos de todo el mundo?",
     "art": "rudo"
    },
    {
     "speaker": "Kael",
     "text": "No me escondo. Vivo donde entrené.",
     "art": "kael"
    },
    {
     "speaker": "Nailo",
     "text": "¿Jiren te confió algo más, Kael?",
     "art": "nailo"
    },
    {
     "speaker": "Kael",
     "text": "Hay algo que guardo. No es de la Patrulla, ni de sellos, ni de vuestras guerras. Es mío y de Jiren, y aún no toca.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "¿No puedes o no quieres?",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "Cuando toque, lo sabrás. Antes, no preguntes.",
     "art": "kael"
    },
    {
     "speaker": "Aka",
     "text": "Secreto guardado, entonces. Sin preguntas hasta que tú lo abras.",
     "art": "aka"
    },
    {
     "speaker": "Kael",
     "text": "Bien.",
     "art": "kael"
    }
   ]
  }
 ],
 "142": [
  {
   "title": "Escena 1 — La pregunta de Saito",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "En las montañas de Kael, al día siguiente. La pregunta que Saito lleva días guardando sale por fin."
    },
    {
     "speaker": "Saito",
     "text": "Si Glacier destruyó tu pueblo, ¿por qué no vas a por él? Con tu fuerza podrías.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "Podría encontrarlo. Podría matarlo.",
     "art": "kael"
    },
    {
     "speaker": "Aka",
     "text": "¿Y qué te frena? Yo, en tu lugar, ya estaría volando.",
     "art": "aka"
    },
    {
     "speaker": "Kael",
     "text": "Lo que Jiren me enseñó cada día durante años.",
     "art": "kael"
    },
    {
     "speaker": "Kai",
     "text": "¿Que la venganza no devuelve a los muertos?",
     "art": "kaito"
    },
    {
     "speaker": "Kael",
     "text": "Que un puño guiado por venganza acaba golpeando a quien no debe.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "Pero Glacier sigue libre. ¿Eso es justicia?",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "No. Es una herida abierta. Y no viviré solo para cerrarla con sangre.",
     "art": "kael"
    },
    {
     "speaker": "Nailo",
     "text": "Proteger, no vengar. Ahora suena a camino, no a frase.",
     "art": "nailo"
    }
   ]
  },
  {
   "title": "Escena 2 — Si Glacier viene",
   "flashback": false,
   "lines": [
    {
     "speaker": "Lapis",
     "text": "Glacier sigue lejos, Kael. Su flota no ha cambiado de ruta y los saqueadores de su sector ya fueron expulsados.",
     "art": "lapis"
    },
    {
     "speaker": "Kael",
     "text": "Si un día viene, me encontrará delante.",
     "art": "kael"
    },
    {
     "speaker": "Rudo",
     "text": "¿Por tu pueblo?",
     "art": "rudo"
    },
    {
     "speaker": "Kael",
     "text": "Por la gente que vive ahora.",
     "art": "kael"
    },
    {
     "speaker": "Aka",
     "text": "Eso es lo que Jiren te dejó, ¿verdad? No un arma: una norma.",
     "art": "aka"
    },
    {
     "speaker": "Kael",
     "text": "Una forma de estar en pie.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "Yo aún quiero pegarle a Glacier cuando pienso en tu pueblo.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "Querer no es hacerlo, Saito. Aprende la diferencia.",
     "art": "kael"
    }
   ]
  },
  {
   "title": "Escena 3 — Corte a la flota de Glacier",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Corte al borde del sistema, muy lejos de las montañas de Kael. En el puente de mando de Glacier, los informes llegan fríos y puntuales."
    },
    {
     "speaker": "Glacier",
     "text": "Que la Tierra duerma. Mi ruta no la toca hoy.",
     "art": "glacier"
    },
    {
     "speaker": "Glacier",
     "text": "Los saqueadores están fuera de mi sector. Y el resto de mi antigua garra, que se busque la vida sin mi nombre: no di orden alguna sobre ese valle terrícola.",
     "art": "glacier"
    },
    {
     "speaker": "Glacier",
     "text": "Ese guardián podría venir a por mí y elige no hacerlo; lo sé por Vexal, por Bront y por el silencio de mi garra retirada. Que siga eligiendo. Seguid rumbo.",
     "art": "glacier"
    }
   ]
  },
  {
   "title": "Escena 4 — Lo que queda en pie",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "De vuelta en las montañas, al atardecer. Kael riega el huerto como si la conversación sobre Glacier hubiera sido sobre el tiempo."
    },
    {
     "speaker": "Saito",
     "text": "Ahora entiendo tu rincón, Kael. Cada piedra es una lección.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "Cada piedra es un día que no me rendí.",
     "art": "kael"
    },
    {
     "speaker": "Nailo",
     "text": "Y el huerto, ¿también es una lección?",
     "art": "nailo"
    },
    {
     "speaker": "Kael",
     "text": "El huerto es cena. No todo es una lección, Nailo.",
     "art": "kael"
    },
    {
     "speaker": "Aka",
     "text": "¡Ha hecho un chiste! Pequeño, seco y sin sonreír, pero chiste.",
     "art": "aka"
    },
    {
     "speaker": "Kael",
     "text": "No te acostumbres.",
     "art": "kael"
    }
   ]
  }
 ],
 "143": [
  {
   "title": "Escena 1 — El Kaioshin paciente",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Tribunal fronterizo del Reino Demoníaco. Merus ha traído a Saito, Nailo y Naraka como testigos de la revisión de Zakuro; el viaje ha sido largo y nadie está de humor para teatro."
    },
    {
     "speaker": "Zakuro",
     "text": "Una corona sin trono sigue siendo una corona si todos aprenden a inclinarse.",
     "art": "zakuro"
    },
    {
     "speaker": "Glorio",
     "text": "Juramento anti-corona, Zakuro. Recuérdalo antes de soñar en voz alta.",
     "art": "glorio"
    },
    {
     "speaker": "Panzy",
     "text": "Mano marcada a la vista. Ki quemado bajo control. Sigue firmando.",
     "art": "panzy"
    },
    {
     "speaker": "Zakuro",
     "text": "Los Kaioshin observan y esperan. Yo nací para algo más que esperar.",
     "art": "zakuro"
    },
    {
     "speaker": "Merus",
     "text": "Zakuro lleva tiempo moviendo favores y promesas sin mostrar la mano.",
     "art": "merus"
    },
    {
     "speaker": "General Luno",
     "text": "Un Kaioshin que quiso reinar y aprendió a sonreír. Merus y yo lo vigilamos con el tribunal.",
     "art": "general-luno"
    },
    {
     "speaker": "Zakuro",
     "text": "Vigilad, sí. La paciencia también manda.",
     "art": "zakuro"
    },
    {
     "speaker": "Saito",
     "text": "Tu paciencia no te da corona, Zakuro.",
     "art": "joven-saito"
    },
    {
     "speaker": "Zakuro",
     "text": "Hoy no, Saito. Hoy firmo decretos.",
     "art": "zakuro"
    }
   ]
  },
  {
   "title": "Escena 2 — Prueba vigilada",
   "flashback": false,
   "lines": [
    {
     "speaker": "Glorio",
     "text": "Prueba de control: Naraka, Nailo en Orange y Saito contra Zakuro. Sin corona, sin trucos.",
     "art": "glorio"
    },
    {
     "speaker": "Panzy",
     "text": "Si tu ki quemado se descontrola, paro la prueba. Y lo apunto todo.",
     "art": "panzy"
    },
    {
     "speaker": "Zakuro",
     "text": "Qué público tan cariñoso tengo.",
     "art": "zakuro"
    },
    {
     "speaker": "Naraka",
     "text": "No uses el Ojo sellado aparte como excusa, Zakuro. Ni mires hacia el contenedor.",
     "art": "naraka"
    },
    {
     "speaker": "Zakuro",
     "text": "Ese Ojo dormido en su contenedor no me interesa hoy, guardián.",
     "art": "zakuro"
    },
    {
     "speaker": "Nailo",
     "text": "Pelea limpio o no pelees.",
     "art": "nailo"
    },
    {
     "speaker": "Saito",
     "text": "¡Vamos! Sin pasarnos, pero sin regalarle nada.",
     "art": "joven-saito"
    },
    {
     "speaker": "Zakuro",
     "text": "Así me gusta: héroes educados y un Kaioshin limitado.",
     "art": "zakuro"
    },
    {
     "speaker": "Glorio",
     "text": "Basta. Control suficiente. Regencia vigilada, un día más.",
     "art": "glorio"
    }
   ]
  },
  {
   "title": "Escena 3 — Aviso entre amigos",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Corte a la Tierra, ya de vuelta. En casa de Saito, Merus y el General Luno resumen la visita sin adornarla."
    },
    {
     "speaker": "Merus",
     "text": "Saito, no vengo a hablaros de Kael. Vengo a hablaros de Zakuro.",
     "art": "merus"
    },
    {
     "speaker": "Saito",
     "text": "¿El Kaioshin que quería reinar? Pensaba que el tribunal lo tenía atado.",
     "art": "joven-saito"
    },
    {
     "speaker": "General Luno",
     "text": "Atado y vigilado por Glorio y Panzy, con su precio pagado y su juramento encima. Aun así, quien quiso una corona no la olvida.",
     "art": "general-luno"
    },
    {
     "speaker": "Aka",
     "text": "Genial. Otro que sonríe mientras espera.",
     "art": "aka"
    },
    {
     "speaker": "Nailo",
     "text": "Si Zakuro mira hacia alguna puerta, Naraka debe saberlo. Se lo diré yo mismo en el umbral.",
     "art": "nailo"
    },
    {
     "speaker": "Merus",
     "text": "Avisadle sin alarmar. Aún no sabemos qué planea, y un plan sin pruebas no es un plan: es una sospecha.",
     "art": "merus"
    },
    {
     "speaker": "General Luno",
     "text": "Sospecha registrada, que es lo que hacemos los viejos: registrar y vigilar.",
     "art": "general-luno"
    },
    {
     "speaker": "Saito",
     "text": "Kael, Zakuro, Naraka... La Tierra está en paz, pero todo el mundo guarda algo.",
     "art": "joven-saito"
    }
   ]
  }
 ],
 "144": [
  {
   "title": "Escena 1 — El guardián",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Umbral guardado, al caer la tarde. Saito, Nailo, Lapis, Aka, Kai y Rudo han venido a ver a Naraka; el viaje se nota en las caras y en el silencio."
    },
    {
     "speaker": "Naraka",
     "text": "Nadie cruza este umbral sin mi permiso. Ni dioses, ni reyes, ni curiosos.",
     "art": "naraka"
    },
    {
     "speaker": "Nailo",
     "text": "Hermano, soy yo. ¿También pido permiso para traerte comida?",
     "art": "nailo"
    },
    {
     "speaker": "Naraka",
     "text": "Tú pasas, Nailo. Casi nunca traes problemas.",
     "art": "naraka"
    },
    {
     "speaker": "Saito",
     "text": "Naraka, Merus cree que Zakuro espera algo y puede mirar hacia aquí.",
     "art": "joven-saito"
    },
    {
     "speaker": "Naraka",
     "text": "Que mire. Mirar no abre puertas. Y el Ojo sigue sellado en su contenedor, separado de mí, con mi marca apagada.",
     "art": "naraka"
    },
    {
     "speaker": "Lapis",
     "text": "¿El contenedor pesa más que la semana pasada?",
     "art": "lapis"
    },
    {
     "speaker": "Naraka",
     "text": "Pesa igual. Yo aguanto igual.",
     "art": "naraka"
    },
    {
     "speaker": "Aka",
     "text": "Alguien se queda cuando los demás celebran. Ese eres tú.",
     "art": "aka"
    },
    {
     "speaker": "Naraka",
     "text": "Por elección. Que conste.",
     "art": "naraka"
    }
   ]
  },
  {
   "title": "Escena 2 — Hermanos elegidos",
   "flashback": false,
   "lines": [
    {
     "speaker": "Nailo",
     "text": "No compartimos infancia, Naraka. Compartimos guerra, umbral y esta manía tuya de no pedir ayuda.",
     "art": "nailo"
    },
    {
     "speaker": "Naraka",
     "text": "Y tu manía de traer comida como si eso arreglara el universo.",
     "art": "naraka"
    },
    {
     "speaker": "Nailo",
     "text": "A veces lo arregla un rato.",
     "art": "nailo"
    },
    {
     "speaker": "Naraka",
     "text": "...Trae más la próxima vez.",
     "art": "naraka"
    },
    {
     "speaker": "Rudo",
     "text": "¡Eso es! Hasta el guardián más serio se ablanda con comida de casa.",
     "art": "rudo"
    },
    {
     "speaker": "Naraka",
     "text": "No te pases, Rudo. La puerta sigue cerrada.",
     "art": "naraka"
    },
    {
     "speaker": "Saito",
     "text": "Si algo pasa, avísanos. No cargues solo.",
     "art": "joven-saito"
    },
    {
     "speaker": "Naraka",
     "text": "Avisaré a Nailo. Y él os traerá corriendo, como siempre.",
     "art": "naraka"
    },
    {
     "speaker": "Nailo",
     "text": "Trato hecho, hermano mayor.",
     "art": "nailo"
    }
   ]
  },
  {
   "title": "Escena 3 — Un crujido lejano",
   "flashback": false,
   "lines": [
    {
     "speaker": "Naraka",
     "text": "Esperad. ¿Habéis oído eso?",
     "art": "naraka"
    },
    {
     "speaker": "Kai",
     "text": "¿El qué? Solo oigo viento y a Rudo respirando como un fuelle.",
     "art": "kaito"
    },
    {
     "speaker": "Naraka",
     "text": "Un crujido. Lejano, como hielo que se parte donde no se ve.",
     "art": "naraka"
    },
    {
     "speaker": "Saito",
     "text": "¿Tu puerta? ¿El sello del contenedor separado?",
     "art": "joven-saito"
    },
    {
     "speaker": "Naraka",
     "text": "La puerta está firme y el contenedor sigue sellado. Lo que cruje está más lejos, y no es mío.",
     "art": "naraka"
    },
    {
     "speaker": "Nailo",
     "text": "Eso te gusta aún menos, ¿verdad, hermano?",
     "art": "nailo"
    },
    {
     "speaker": "Naraka",
     "text": "Mucho menos. Avisaré si se repite. Y ese Kael vuestro, en sus montañas, seguro que también lo ha sentido.",
     "art": "naraka"
    },
    {
     "speaker": "Saito",
     "text": "¿Kael? ¿Desde tan lejos?",
     "art": "joven-saito"
    },
    {
     "speaker": "Naraka",
     "text": "Quien lleva años escuchando un sitio oye cuando el mundo cambia de tono. Pregúntale mañana, si te deja.",
     "art": "naraka"
    }
   ]
  }
 ],
 "145": [
  {
   "title": "Escena 1 — En casa",
   "flashback": false,
   "lines": [
    {
     "speaker": "{conyuge}",
     "text": "Siéntate un rato, {hero}. Llevas todo el día con la cabeza en otra parte.",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "Saito quiere medirse con Kael y Kael aún no ha dicho que sí. No dejo de darle vueltas.",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "Saito ya no es un niño. Ha crecido entre tu entrenamiento y mi gimnasio.",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "Lo sé. Verle crecer tan deprisa me deja sin palabras a veces.",
     "art": "hero-base"
    },
    {
     "speaker": "Saito",
     "text": "Estoy aquí, ¿eh, {padre}? Joven, alto y con hambre. Y esta noche subo a preguntarle a Kael en persona.",
     "art": "joven-saito"
    },
    {
     "speaker": "{conyuge}",
     "text": "Come primero. A pedir una medición no se va con el estómago vacío.",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "En esta casa, mi {conyugeTitulo} pone las normas y yo pongo la cara de preocupación.",
     "art": "hero-base"
    },
    {
     "speaker": "Saito",
     "text": "Y si dice que sí, mañana pongo el ojo morado, probablemente.",
     "art": "joven-saito"
    },
    {
     "speaker": "{conyuge}",
     "text": "Si vuelves con un ojo morado, te curo y te regaño. En ese orden.",
     "art": "yuna"
    }
   ]
  },
  {
   "title": "Escena 2 — Los amigos, sin prisa",
   "flashback": false,
   "lines": [
    {
     "speaker": "Aka",
     "text": "Esta noche Saito sube a pedirle a Kael que se mida con él. ¿Alguien apuesta la cena a que dice que no?",
     "art": "aka"
    },
    {
     "speaker": "Kai",
     "text": "No apuesto contra un alumno de Jiren ni aunque me pagues. Ni a favor, que Kael es imprevisible.",
     "art": "kaito"
    },
    {
     "speaker": "Lapis",
     "text": "No es pelear por ganar. Saito quiere saber dónde está, y Kael lo sabe. Por eso quizá acepte.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "Pues que acepte rápido, que quiero verlo sin dormirme.",
     "art": "rudo"
    },
    {
     "speaker": "Nailo",
     "text": "Naraka guardará el umbral y vigilará el contenedor separado. Zakuro sigue vigilado por Glorio y Panzy. Cada uno en su puesto, Saito: tú, a pedirlo bien.",
     "art": "nailo"
    },
    {
     "speaker": "Saito",
     "text": "Gracias por estar, chicos. Si acepta, puedo caer, pero no sin aprender.",
     "art": "joven-saito"
    },
    {
     "speaker": "Aka",
     "text": "Si caes, te recogemos. Para eso estamos.",
     "art": "aka"
    },
    {
     "speaker": "Kai",
     "text": "Y yo pongo la sonrisa de apoyo moral.",
     "art": "kaito"
    },
    {
     "speaker": "Rudo",
     "text": "Yo pongo la cena de después. Cada uno protege a su manera.",
     "art": "rudo"
    }
   ]
  },
  {
   "title": "Escena 3 — Kael acepta",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Al anochecer, en las montañas de Kael. Saito llega solo, sin público y sin prisa, como le enseñaron. Kael lo espera en la escalinata, mirando el cielo."
    },
    {
     "speaker": "Saito",
     "text": "Kael. Vengo a pedírtelo bien: mídete conmigo. No por espectáculo. Quiero saber dónde estoy antes de que pase algo de verdad.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "Ayer oí un crujido que no era de este sitio. Tú también lo notaste, o no estarías aquí.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "Naraka lo oyó en el umbral. Dice que quien escucha su sitio nota cuando el mundo cambia de tono.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "...Mañana. Al amanecer. Aquí, lejos del pueblo y sin público grande.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "¿Aceptas? ¿Así, sin más?",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "Acepto medirte, no pelear contigo. Sin odio, sin humillarte y parando antes de hacer daño. Si buscas ganarme, no vengas.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "Busco aprender dónde estoy. Y estar listo para los míos.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "Entonces duerme bien. Mañana no te daré nada gratis.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "Ni lo quiero gratis, Kael. Al amanecer.",
     "art": "joven-saito"
    }
   ]
  }
 ],
 "146": [
  {
   "title": "Escena 1 — Al amanecer",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Al amanecer en las montañas de Kael, lejos del pueblo. Aka, Kai, Nailo, Lapis y Rudo miran desde el camino, con Merus y el General Luno; la medición es solo de Saito y Kael."
    },
    {
     "speaker": "General Luno",
     "text": "Recordad: medición, no guerra. Vigilamos desde el camino, Merus y yo, y paramos esto si se tuerce.",
     "art": "general-luno"
    },
    {
     "speaker": "Merus",
     "text": "Saito, Kael, cuando queráis. Con los vuestros lejos, en el camino, y sin prisa: así lo acordasteis.",
     "art": "merus"
    },
    {
     "speaker": "Saito",
     "text": "¡Allá voy, Kael! ¡No parpadees!",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "Te he visto venir desde que despegaste.",
     "art": "kael"
    },
    {
     "speaker": "Aka",
     "text": "¡Lo ha esquivado sin mover casi los pies!",
     "art": "aka"
    },
    {
     "speaker": "Kai",
     "text": "No persigue a Saito. Lee, espera y deja que se canse solo.",
     "art": "kaito"
    },
    {
     "speaker": "Saito",
     "text": "¡No me subestimes! ¡Esto acaba de empezar!",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "Usa esa rabia para moverte mejor.",
     "art": "kael"
    },
    {
     "speaker": "Nailo",
     "text": "Kael no se burla. Enseña en mitad del combate.",
     "art": "nailo"
    }
   ]
  },
  {
   "title": "Escena 2 — El puño invisible",
   "flashback": false,
   "lines": [
    {
     "speaker": "Saito",
     "text": "¿Qué ha sido eso? ¡No he visto el golpe y ya estoy en el suelo!",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "Puño Invisible.",
     "art": "kael"
    },
    {
     "speaker": "Lapis",
     "text": "El aire se mueve antes que su brazo. Por eso no se ve venir.",
     "art": "lapis"
    },
    {
     "speaker": "Rudo",
     "text": "¡Saito, levanta! ¡Aún no hemos desayunado y ya vas perdiendo!",
     "art": "rudo"
    },
    {
     "speaker": "Saito",
     "text": "Estoy bien. Solo necesito un segundo y una idea mejor.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "Tómate el segundo.",
     "art": "kael"
    },
    {
     "speaker": "Aka",
     "text": "Respira, Saito. Como de niño: tú mandas, no el dorado.",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "Decisión. Vale. Otra vez, Kael.",
     "art": "joven-saito"
    }
   ]
  },
  {
   "title": "Escena 3 — Super Saiyan",
   "flashback": false,
   "lines": [
    {
     "speaker": "Saito",
     "text": "Sin contenerme, como dijimos. ¡HAAAA!",
     "art": "joven-saito-ssj"
    },
    {
     "speaker": "Aka",
     "text": "¡Super Saiyan controlado! Ahora sí.",
     "art": "aka"
    },
    {
     "speaker": "Kael",
     "text": "Mejor. Tu ki ya no tiembla.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "¡Por los míos no retrocedo ni un paso!",
     "art": "joven-saito-ssj"
    },
    {
     "speaker": "Kael",
     "text": "Pero saber cuándo tu fuerza no basta también cuenta.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "¿Que no basta? ¡Todavía me queda mucho!",
     "art": "joven-saito-ssj"
    },
    {
     "speaker": "Kael",
     "text": "Dámelo todo.",
     "art": "kael"
    },
    {
     "speaker": "Merus",
     "text": "Kael lo empuja a propósito. Busca algo en Saito.",
     "art": "merus"
    },
    {
     "speaker": "General Luno",
     "text": "O le muestra el camino a la fuerza. Con Kael, nunca es espectáculo.",
     "art": "general-luno"
    }
   ]
  }
 ],
 "147": [
  {
   "title": "Escena 1 — El límite se rompe protegiendo",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "La medición sigue entre las piedras marcadas. Un golpe desviado de Saito parte la ladera y una lluvia de rocas cae hacia el camino, justo donde Aka y Rudo miran desde abajo."
    },
    {
     "speaker": "Rudo",
     "text": "¡Eh! ¡Que eso viene hacia aquí!",
     "art": "rudo"
    },
    {
     "speaker": "Aka",
     "text": "¡Saito, el camino!",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "¡No! ¡A ellos no!",
     "art": "joven-saito"
    },
    {
     "speaker": "Narración",
     "text": "Saito se interpone entre las rocas y los suyos con el cuerpo, sin pensar en ganar ni en Kael. Su ki dorado se afila, los rayos lo rodean, el suelo cruje bajo sus pies y las rocas se parten contra su ki antes de llegar al camino."
    },
    {
     "speaker": "Kai",
     "text": "Super Saiyan 2. Saito acaba de romper su límite... protegiendo, no atacando.",
     "art": "kaito"
    },
    {
     "speaker": "Lapis",
     "text": "Su ki es más afilado, más serio. Y sigue siendo él.",
     "art": "lapis"
    },
    {
     "speaker": "Kael",
     "text": "Ahí estás. Eso era lo que había que medir.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "Kael... ahora sí puedo seguirte el ritmo. Y a los míos no los toca ni una piedra.",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Kael",
     "text": "Enhorabuena. Ahora contrólalo.",
     "art": "kael"
    },
    {
     "speaker": "Nailo",
     "text": "No es rabia suelta. Es Saito entero, de pie entre el peligro y su gente.",
     "art": "nailo"
    }
   ]
  },
  {
   "title": "Escena 2 — Rayos contra calma",
   "flashback": false,
   "lines": [
    {
     "speaker": "Saito",
     "text": "¡Te tengo! ¡Esta vez no te escapas!",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Kael",
     "text": "Casi.",
     "art": "kael"
    },
    {
     "speaker": "Rudo",
     "text": "¡Le ha rozado! ¡Por primera vez le ha rozado!",
     "art": "rudo"
    },
    {
     "speaker": "Nailo",
     "text": "Y Kael ni se ha inmutado.",
     "art": "nailo"
    },
    {
     "speaker": "Saito",
     "text": "¿Cómo puedes estar tan calmado con todo este poder delante?",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Kael",
     "text": "Jiren me enseñó a no desperdiciar ni un latido. Llevo años practicando.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "Pues yo no bajo el ritmo.",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Aka",
     "text": "¡Eso, Saito! Rayos con cabeza, no rayos a lo loco!",
     "art": "aka"
    }
   ]
  },
  {
   "title": "Escena 3 — La diferencia",
   "flashback": false,
   "lines": [
    {
     "speaker": "Merus",
     "text": "Saito ha desbloqueado el Super Saiyan 2 y Kael no ha cambiado ni la postura.",
     "art": "merus"
    },
    {
     "speaker": "General Luno",
     "text": "Eso es dominar el poder, Merus. Años de valle y de Jiren.",
     "art": "general-luno"
    },
    {
     "speaker": "Saito",
     "text": "¡Impacto total! ¡Con todo lo que tengo!",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Kael",
     "text": "Impacto de Poder.",
     "art": "kael"
    },
    {
     "speaker": "Aka",
     "text": "¡Lo ha parado con una mano! ¡Con una mano!",
     "art": "aka"
    },
    {
     "speaker": "Saito",
     "text": "Ni con el Super Saiyan 2 consigo moverte.",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Kael",
     "text": "Hoy has ganado una forma nueva. Yo te muestro el camino que queda.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "Pues muéstramelo entero, Kael.",
     "art": "joven-saito"
    }
   ]
  }
 ],
 "148": [
  {
   "title": "Escena 1 — Lo que Jiren dejó en Kael",
   "flashback": false,
   "lines": [
    {
     "speaker": "Kael",
     "text": "¿Quieres verlo entero? Mira bien.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "Estoy listo. Ven con todo.",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Kael",
     "text": "Esto es lo que Jiren dejó en mí.",
     "art": "kael"
    },
    {
     "speaker": "Kai",
     "text": "Su ki no explota, se ordena. Como una sola decisión.",
     "art": "kaito"
    },
    {
     "speaker": "Kael",
     "text": "¡Legado Terrícola!",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "¡No puedo frenarlo! ¡Es demasiado!",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Lapis",
     "text": "¡Saito, aguanta!",
     "art": "lapis"
    },
    {
     "speaker": "Kael",
     "text": "Ya está. No hace falta más.",
     "art": "kael"
    },
    {
     "speaker": "Aka",
     "text": "Kael ha parado antes de hacer daño. Eso también es fuerza.",
     "art": "aka"
    }
   ]
  },
  {
   "title": "Escena 2 — Kael gana",
   "flashback": false,
   "lines": [
    {
     "speaker": "Saito",
     "text": "He perdido. Y ni siquiera ha sido igualado.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "Has perdido hoy. Has ganado el Super Saiyan 2.",
     "art": "kael"
    },
    {
     "speaker": "Aka",
     "text": "Kael gana fácilmente y lo dice como si nada.",
     "art": "aka"
    },
    {
     "speaker": "Rudo",
     "text": "Saito, te has levantado contra eso. Yo me habría quedado en el suelo a vivir.",
     "art": "rudo"
    },
    {
     "speaker": "Saito",
     "text": "Kael, ¿algún día cuidaré a los míos como tú cuidas tu rincón?",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "Ya empezaste hoy.",
     "art": "kael"
    },
    {
     "speaker": "Nailo",
     "text": "Estar en pie por los tuyos, sin odio. Ahora lo entiendo de verdad.",
     "art": "nailo"
    },
    {
     "speaker": "Kael",
     "text": "Entonces Jiren también os ha enseñado algo.",
     "art": "kael"
    }
   ]
  },
  {
   "title": "Escena 3 — La mano tendida",
   "flashback": false,
   "lines": [
    {
     "speaker": "Kael",
     "text": "Levántate, Saito.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "Gracias por no contenerme y por no humillarme.",
     "art": "joven-saito"
    },
    {
     "speaker": "Merus",
     "text": "Confirmado, General: Kael es el terrícola más fuerte de la Tierra.",
     "art": "merus"
    },
    {
     "speaker": "General Luno",
     "text": "Y Saito ha dado un salto enorme. Buen día para la Tierra, Merus.",
     "art": "general-luno"
    },
    {
     "speaker": "Saito",
     "text": "La próxima vez te obligaré a sudar, Kael.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "Entrena tu calma tanto como tus rayos.",
     "art": "kael"
    },
    {
     "speaker": "Aka",
     "text": "Se acabó la medición. A comer, que la cena de Rudo sigue en pie.",
     "art": "aka"
    },
    {
     "speaker": "Rudo",
     "text": "¡Eh! Dije cena, no banquete. Que conste.",
     "art": "rudo"
    }
   ]
  }
 ],
 "149": [
  {
   "title": "Escena 1 — La invitación",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "En las montañas de Kael, poco después de la medición. Merus y el General Luno han bajado del camino; el resto escucha sin interrumpir."
    },
    {
     "speaker": "Merus",
     "text": "Kael, la Tierra te necesita. Únete a nosotros y nadie tendrá que buscarte cuando haya peligro.",
     "art": "merus"
    },
    {
     "speaker": "General Luno",
     "text": "Tendrías recursos e información de la Patrulla. Piénsalo.",
     "art": "general-luno"
    },
    {
     "speaker": "Kael",
     "text": "No.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "¿No? Después de todo esto, ¿ni siquiera eso?",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "No llevo bandera de nadie, Saito.",
     "art": "kael"
    },
    {
     "speaker": "Lapis",
     "text": "Respeto sin bandera. Muy Kael.",
     "art": "lapis"
    },
    {
     "speaker": "Kael",
     "text": "Si algo amenaza este valle o a su gente, me encontraréis delante.",
     "art": "kael"
    },
    {
     "speaker": "Aka",
     "text": "Sin que nadie te llame. Ya lo hemos visto.",
     "art": "aka"
    },
    {
     "speaker": "Merus",
     "text": "La Patrulla respetará tu rincón, Kael. Palabra de ángel y de general.",
     "art": "merus"
    }
   ]
  },
  {
   "title": "Escena 2 — Cada uno a su sitio",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Corte breve al umbral: Naraka manda su parte por mensaje, sin abandonar su puesto. De vuelta en las montañas, C-17 —avisado por Saito— llega a pie por el camino, con las manos en los bolsillos, a tiempo de oír lo de no llevar bandera.",
     "art": "c17"
    },
    {
     "speaker": "Naraka",
     "text": "Yo seguiré en el umbral, vigilando el contenedor separado. Que nadie me traiga flores; traed comida.",
     "art": "naraka"
    },
    {
     "speaker": "Kai",
     "text": "Y Zakuro seguirá firmando decretos vigilado por Glorio y Panzy, con su precio pagado.",
     "art": "kaito"
    },
    {
     "speaker": "Merus",
     "text": "Sus planes son de futuro. Lo vigilaremos, como vigilamos a Glacier en su ruta y a los restos de su garra sin órdenes.",
     "art": "merus"
    },
    {
     "speaker": "General Luno",
     "text": "Y Biru ya volvió a su planeta tras aquella comida; Merus le ha informado de Kael y Biru está convencido de que no es una amenaza. Palabra de dios destructor, que no es poca cosa.",
     "art": "general-luno"
    },
    {
     "speaker": "C-17",
     "text": "He venido a despedirme en persona. Yo vuelvo a mi isla. Kael, si un día te cansas de no llevar bandera, en mi reserva tampoco la llevamos.",
     "art": "c17"
    },
    {
     "speaker": "Kael",
     "text": "Lo tendré en cuenta.",
     "art": "kael"
    },
    {
     "speaker": "Aka",
     "text": "Pues que el futuro llegue. Aquí estaremos, con Saito soltando rayos.",
     "art": "aka"
    },
    {
     "speaker": "Rudo",
     "text": "Y con cena. Cada uno a su manera.",
     "art": "rudo"
    },
    {
     "speaker": "Saito",
     "text": "Kael, gracias por la lección.",
     "art": "joven-saito"
    },
    {
     "speaker": "Kael",
     "text": "Recuerda: lo que guardo sigue guardado, y no tiene que ver con vuestros sellos. Cuando toque, lo sabrás.",
     "art": "kael"
    },
    {
     "speaker": "Saito",
     "text": "Cuando toque, estaré listo para oírlo.",
     "art": "joven-saito"
    }
   ]
  },
  {
   "title": "Escena 3 — En casa, otra vez",
   "flashback": false,
   "lines": [
    {
     "speaker": "{conyuge}",
     "text": "Un ojo morado, como predije. Siéntate, Saito.",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "He desbloqueado el Super Saiyan 2 y aun así Kael me ha ganado fácilmente.",
     "art": "joven-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Eso no es una derrota. Es el primer día de algo más grande.",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "En esta familia estamos por los nuestros y volvemos a cenar. Las dos cosas.",
     "art": "yuna"
    },
    {
     "speaker": "{hero}",
     "text": "{conyuge} tiene razón. Come, descansa y mañana entrenas la calma.",
     "art": "hero-base"
    },
    {
     "speaker": "Saito",
     "text": "Kael y Jiren dicen lo mismo que vosotros, a su manera.",
     "art": "joven-saito"
    },
    {
     "speaker": "{conyuge}",
     "text": "Pues a comer. La paz también se defiende en casa, con la mesa puesta.",
     "art": "yuna"
    },
    {
     "speaker": "Saito",
     "text": "Vale, {padre}. Pero mañana quiero revancha... de entrenamiento, no de cena.",
     "art": "joven-saito"
    }
   ]
  }
 ],
 "150": [
  {
   "title": "Escena 1 — Calma en la Tierra",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Casa de Saito, unos días después de la medición. La Tierra sigue tranquila y el gimnasio de la familia, por una vez, sin rayos."
    },
    {
     "speaker": "Saito",
     "text": "Super Saiyan 2 controlado, o casi. Hoy no me han explotado los rayos en la cara.",
     "art": "joven-saito-ssj2"
    },
    {
     "speaker": "Aka",
     "text": "Progreso. Ayer casi nos dejas sin cejas.",
     "art": "aka"
    },
    {
     "speaker": "Lapis",
     "text": "Kael en su rincón, Naraka en su umbral, Zakuro vigilado, Glacier lejos. Todo en su sitio.",
     "art": "lapis"
    },
    {
     "speaker": "Kai",
     "text": "Demasiado tranquilo. Cuando todo encaja, algo se mueve por debajo.",
     "art": "kaito"
    },
    {
     "speaker": "Rudo",
     "text": "Kai, disfruta un día sin catástrofes. Solo uno, te lo pido.",
     "art": "rudo"
    },
    {
     "speaker": "Escaro",
     "text": "—desde la puerta, recién llegado— ¿Recordáis mi sensación de hace semanas, la de alguien conteniendo la respiración? Ya no contiene. Está soltando el aire, muy despacio.",
     "art": "escaro"
    },
    {
     "speaker": "Saito",
     "text": "Escaro... eso no suena a celebración.",
     "art": "joven-saito"
    },
    {
     "speaker": "{conyuge}",
     "text": "Celebrar sí. Romper el gimnasio con rayos, no. Y Escaro, si vas a decir cosas así, siéntate y come algo primero.",
     "art": "yuna"
    }
   ]
  },
  {
   "title": "Escena 2 — Corte al umbral de Naraka",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Corte al umbral guardado, lejos de la Tierra. Naraka se pone en pie de golpe, con una mano en el marco del sello."
    },
    {
     "speaker": "Naraka",
     "text": "Otra vez ese crujido. Más cerca que antes.",
     "art": "naraka"
    },
    {
     "speaker": "Nailo",
     "text": "Hermano, he venido en cuanto me llamaste. ¿La puerta? ¿El Ojo?",
     "art": "nailo"
    },
    {
     "speaker": "Naraka",
     "text": "La puerta aguanta, el contenedor sigue sellado aparte y mi marca sigue apagada. Lo que cruje no es mío, Nailo. Es más viejo y está más lejos.",
     "art": "naraka"
    }
   ]
  },
  {
   "title": "Escena 3 — Corte a las montañas de Kael",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Corte a la cabaña de Kael, al anochecer. Kael deja de regar el huerto y mira un cielo que no ha cambiado... todavía."
    },
    {
     "speaker": "Kael",
     "text": "Otra vez. No es un ki cualquiera.",
     "art": "kael"
    },
    {
     "speaker": "Kael",
     "text": "Y no es lo que guardo. Esto no lo conocía.",
     "art": "kael"
    }
   ]
  },
  {
   "title": "Escena 4 — Corte al tribunal de Zakuro",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Corte al tribunal fronterizo del Reino Demoníaco. Zakuro levanta la cabeza de sus decretos y sonríe como quien oye una puerta lejana."
    },
    {
     "speaker": "Zakuro",
     "text": "Ah... ahí está. Una grieta ajena es una oportunidad para quien sabe esperar.",
     "art": "zakuro"
    },
    {
     "speaker": "Glorio",
     "text": "Zakuro, manos a la vista. Tú no has causado nada y no vas a aprovecharte de nada.",
     "art": "glorio"
    },
    {
     "speaker": "Panzy",
     "text": "Registrado: Zakuro sonríe. Sospechoso, pero no es un decreto. Y tu juramento sigue encima, con su precio.",
     "art": "panzy"
    }
   ]
  },
  {
   "title": "Escena 5 — Corte a la Patrulla",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "Corte a la oficina de la Patrulla Galáctica. Los sensores parpadean y Merus, por una vez, no encuentra la frase tranquila."
    },
    {
     "speaker": "Merus",
     "text": "General, los sensores marcan una fluctuación en el sello. Pequeña, pero real.",
     "art": "merus"
    },
    {
     "speaker": "General Luno",
     "text": "Mis antenas han vibrado antes que tus sensores, Merus. Lo he oído: un crujido donde no debería haber sonido.",
     "art": "general-luno"
    },
    {
     "speaker": "General Luno",
     "text": "¿El sello de Morgana, Merus? Dime que es un error de mi nave vieja.",
     "art": "general-luno"
    },
    {
     "speaker": "Merus",
     "text": "Ojalá pudiera. La lectura se repite y crece, muy despacio. Kael solo lo ha sentido desde su rincón; Zakuro solo espera aprovecharlo. Nadie aquí ha abierto esa grieta.",
     "art": "merus"
    },
    {
     "speaker": "General Luno",
     "text": "Patrulla en alerta, Merus. Sin pánico y sin bajar la guardia.",
     "art": "general-luno"
    }
   ]
  },
  {
   "title": "Escena 6 — El sello se agrieta",
   "flashback": false,
   "lines": [
    {
     "speaker": "Narración",
     "text": "De vuelta en casa de Saito, esa misma noche. El cielo, sobre el tejado, hace un sonido que no debería hacer."
    },
    {
     "speaker": "Saito",
     "text": "¿Habéis sentido eso? Como si el cielo acabara de resquebrajarse.",
     "art": "joven-saito"
    },
    {
     "speaker": "{hero}",
     "text": "Esa presencia... La conozco. No puede ser, no otra vez.",
     "art": "hero-base"
    },
    {
     "speaker": "{conyuge}",
     "text": "{hero}, quédate cerca de Saito. Y que nadie se lance solo.",
     "art": "yuna"
    },
    {
     "speaker": "Kameshi",
     "text": "—que ha venido al oír el crujido— Muchacho, mañana entrenamos la calma. Hoy, quédate con los tuyos y escucha.",
     "art": "kameshi"
    },
    {
     "speaker": "Morgana",
     "text": "¿Lo oís, pequeños héroes? El sello se agrieta... y yo sigo aquí.",
     "art": "morgana"
    },
    {
     "speaker": "Narración",
     "text": "Continuará."
    }
   ]
  }
 ]
};
