import type { StoryBattleEvent } from "./engine";
export type SceneId = "ciudad" | "paramo" | "namek" | "torneo" | "laboratorio" | "demonio" | "bills" | "vacio" | "casa" | "playa" | "atalaya" | "sala" | "dojo" | "templo" | "capital" | "torneo-noche";
export interface StoryFighter { cardId: string; level: number; boss?: boolean; displayLabel?: string }
export interface Chapter { id: number; title: string; arc: number; arcTitle: string; kind: string; level: number; scene: SceneId; sceneName: string; team: StoryFighter[]; enemies: StoryFighter[]; rewardStones: number; rewardZeni: number; grantCards: string[]; noBattle?: boolean; measurementTurns?: number; originalId?: number }
export const STORY_ARCS = [{ arc: 1, title: "Saga 1 · El último saiyan", from: 1, to: 22 }, { arc: 2, title: "Saga 2 · El Ejército Carmesí", from: 23, to: 44 }];
export const CHAPTERS: Chapter[] = [
  {
    "id": 1,
    "title": "El exterminio",
    "arc": 1,
    "arcTitle": "Saga 1 · El último saiyan",
    "kind": "Historia",
    "level": 6,
    "scene": "vacio",
    "sceneName": "Planeta saiyan",
    "team": [],
    "enemies": [],
    "rewardStones": 6,
    "rewardZeni": 500,
    "grantCards": [],
    "noBattle": true,
    "measurementTurns": null
  },
  {
    "id": 2,
    "title": "De planeta en planeta",
    "arc": 1,
    "arcTitle": "Saga 1 · El último saiyan",
    "kind": "Historia",
    "level": 8,
    "scene": "paramo",
    "sceneName": "Planetas remotos",
    "team": [],
    "enemies": [],
    "rewardStones": 7,
    "rewardZeni": 580,
    "grantCards": [],
    "noBattle": true,
    "measurementTurns": null
  },
  {
    "id": 3,
    "title": "La niña de la Tierra",
    "arc": 1,
    "arcTitle": "Saga 1 · El último saiyan",
    "kind": "Historia",
    "level": 10,
    "scene": "dojo",
    "sceneName": "Dojo de Ren",
    "team": [],
    "enemies": [],
    "rewardStones": 8,
    "rewardZeni": 660,
    "grantCards": [
      "shara",
      "ryo",
      "akira"
    ],
    "noBattle": true,
    "measurementTurns": null
  },
  {
    "id": 4,
    "title": "La emboscada",
    "arc": 1,
    "arcTitle": "Saga 1 · El último saiyan",
    "kind": "Combate",
    "level": 12,
    "scene": "paramo",
    "sceneName": "Planeta remoto",
    "team": [
      {
        "cardId": "daikon",
        "level": 14
      }
    ],
    "enemies": [
      {
        "cardId": "soldado-imperial-1",
        "level": 8,
        "boss": false
      },
      {
        "cardId": "soldado-imperial-2",
        "level": 8,
        "boss": false
      },
      {
        "cardId": "soldado-imperial-3",
        "level": 8,
        "boss": false
      }
    ],
    "rewardStones": 9,
    "rewardZeni": 740,
    "grantCards": [
      "daikon"
    ],
    "noBattle": false,
    "measurementTurns": null
  },
  {
    "id": 5,
    "title": "Caída en la Tierra",
    "arc": 1,
    "arcTitle": "Saga 1 · El último saiyan",
    "kind": "Historia",
    "level": 14,
    "scene": "casa",
    "sceneName": "Tierra",
    "team": [],
    "enemies": [],
    "rewardStones": 10,
    "rewardZeni": 820,
    "grantCards": [],
    "noBattle": true,
    "measurementTurns": null
  },
  {
    "id": 6,
    "title": "Soldado Explorador 1 y 2",
    "arc": 1,
    "arcTitle": "Saga 1 · El último saiyan",
    "kind": "Combate",
    "level": 16,
    "scene": "dojo",
    "sceneName": "Dojo de Ren",
    "team": [
      {
        "cardId": "shion",
        "level": 16
      },
      {
        "cardId": "shara",
        "level": 16
      }
    ],
    "enemies": [
      {
        "cardId": "explorador1",
        "level": 15,
        "boss": false
      },
      {
        "cardId": "explorador2",
        "level": 15,
        "boss": false
      }
    ],
    "rewardStones": 11,
    "rewardZeni": 900,
    "grantCards": [
      "ren"
    ],
    "noBattle": false,
    "measurementTurns": null
  },
  {
    "id": 7,
    "title": "El dojo",
    "arc": 1,
    "arcTitle": "Saga 1 · El último saiyan",
    "kind": "Historia",
    "level": 18,
    "scene": "dojo",
    "sceneName": "Dojo de Ren",
    "team": [],
    "enemies": [],
    "rewardStones": 12,
    "rewardZeni": 980,
    "grantCards": [],
    "noBattle": true,
    "measurementTurns": null
  },
  {
    "id": 8,
    "title": "El escuadrón de Glacier",
    "arc": 1,
    "arcTitle": "Saga 1 · El último saiyan",
    "kind": "Historia",
    "level": 20,
    "scene": "ciudad",
    "sceneName": "Ciudad",
    "team": [],
    "enemies": [],
    "rewardStones": 13,
    "rewardZeni": 1060,
    "grantCards": [],
    "noBattle": true,
    "measurementTurns": null
  },
  {
    "id": 9,
    "title": "Escapan gracias a Ren",
    "arc": 1,
    "arcTitle": "Saga 1 · El último saiyan",
    "kind": "Combate",
    "level": 22,
    "scene": "dojo",
    "sceneName": "Dojo de Ren",
    "team": [
      {
        "cardId": "shion",
        "level": 22
      },
      {
        "cardId": "shara",
        "level": 22
      },
      {
        "cardId": "ryo",
        "level": 22
      },
      {
        "cardId": "akira",
        "level": 22
      }
    ],
    "enemies": [
      {
        "cardId": "zargon",
        "level": 12,
        "boss": true
      },
      {
        "cardId": "bruk",
        "level": 12,
        "boss": false
      },
      {
        "cardId": "vex",
        "level": 12,
        "boss": false
      },
      {
        "cardId": "mira",
        "level": 12,
        "boss": false
      }
    ],
    "rewardStones": 14,
    "rewardZeni": 1140,
    "grantCards": [
      "zargon",
      "bruk",
      "vex",
      "mira"
    ],
    "noBattle": false,
    "measurementTurns": 4
  },
  {
    "id": 10,
    "title": "Maestro Genbu",
    "arc": 1,
    "arcTitle": "Saga 1 · El último saiyan",
    "kind": "Historia",
    "level": 24,
    "scene": "paramo",
    "sceneName": "Camino a la isla de Genbu",
    "team": [],
    "enemies": [],
    "rewardStones": 15,
    "rewardZeni": 1220,
    "grantCards": [],
    "noBattle": true,
    "measurementTurns": null
  },
  {
    "id": 11,
    "title": "Aventura: el pueblo y el monstruo",
    "arc": 1,
    "arcTitle": "Saga 1 · El último saiyan",
    "kind": "Combate",
    "level": 26,
    "scene": "paramo",
    "sceneName": "Pueblo",
    "team": [
      {
        "cardId": "shion",
        "level": 26
      },
      {
        "cardId": "shara",
        "level": 26
      },
      {
        "cardId": "ryo",
        "level": 26
      },
      {
        "cardId": "akira",
        "level": 26
      }
    ],
    "enemies": [
      {
        "cardId": "monstruo-herido",
        "level": 34,
        "boss": true
      }
    ],
    "rewardStones": 16,
    "rewardZeni": 1300,
    "grantCards": [],
    "noBattle": false,
    "measurementTurns": null
  },
  {
    "id": 12,
    "title": "Aventura: torneo local",
    "arc": 1,
    "arcTitle": "Saga 1 · El último saiyan",
    "kind": "Combate",
    "level": 28,
    "scene": "torneo",
    "sceneName": "Torneo local",
    "team": [
      {
        "cardId": "shion",
        "level": 28
      }
    ],
    "enemies": [
      {
        "cardId": "luchador-tramposo",
        "level": 25,
        "boss": false
      }
    ],
    "rewardStones": 17,
    "rewardZeni": 1380,
    "grantCards": [],
    "noBattle": false,
    "measurementTurns": null
  },
  {
    "id": 13,
    "title": "Aventura: desierto, bandidos y carta",
    "arc": 1,
    "arcTitle": "Saga 1 · El último saiyan",
    "kind": "Combate",
    "level": 30,
    "scene": "paramo",
    "sceneName": "Desierto",
    "team": [
      {
        "cardId": "shion",
        "level": 30
      },
      {
        "cardId": "shara",
        "level": 30
      },
      {
        "cardId": "ryo",
        "level": 30
      },
      {
        "cardId": "akira",
        "level": 30
      }
    ],
    "enemies": [
      {
        "cardId": "bandido-1",
        "level": 22,
        "boss": false
      },
      {
        "cardId": "bandido-2",
        "level": 22,
        "boss": false
      }
    ],
    "rewardStones": 18,
    "rewardZeni": 1460,
    "grantCards": [],
    "noBattle": false,
    "measurementTurns": null
  },
  {
    "id": 14,
    "title": "Isla Tortuga",
    "arc": 1,
    "arcTitle": "Saga 1 · El último saiyan",
    "kind": "Historia",
    "level": 32,
    "scene": "playa",
    "sceneName": "Isla Tortuga",
    "team": [],
    "enemies": [],
    "rewardStones": 19,
    "rewardZeni": 1540,
    "grantCards": [],
    "noBattle": true,
    "measurementTurns": null
  },
  {
    "id": 15,
    "title": "Torneo grande",
    "arc": 1,
    "arcTitle": "Saga 1 · El último saiyan",
    "kind": "Combate",
    "level": 34,
    "scene": "torneo",
    "sceneName": "Torneo",
    "team": [
      {
        "cardId": "shara",
        "level": 34
      }
    ],
    "enemies": [
      {
        "cardId": "shion",
        "level": 31,
        "boss": false
      }
    ],
    "rewardStones": 20,
    "rewardZeni": 1620,
    "grantCards": [],
    "noBattle": false,
    "measurementTurns": null
  },
  {
    "id": 16,
    "title": "Aventuras que llevan a Glacier",
    "arc": 1,
    "arcTitle": "Saga 1 · El último saiyan",
    "kind": "Historia",
    "level": 36,
    "scene": "torneo-noche",
    "sceneName": "Torneo de noche",
    "team": [],
    "enemies": [],
    "rewardStones": 21,
    "rewardZeni": 1700,
    "grantCards": [],
    "noBattle": true,
    "measurementTurns": null
  },
  {
    "id": 17,
    "title": "La señal",
    "arc": 1,
    "arcTitle": "Saga 1 · El último saiyan",
    "kind": "Combate",
    "level": 38,
    "scene": "paramo",
    "sceneName": "Camino a Genbu",
    "team": [
      {
        "cardId": "shion",
        "level": 38
      },
      {
        "cardId": "shara",
        "level": 38
      },
      {
        "cardId": "ryo",
        "level": 38
      },
      {
        "cardId": "akira",
        "level": 38
      }
    ],
    "enemies": [
      {
        "cardId": "zargon",
        "level": 15,
        "boss": true
      },
      {
        "cardId": "bruk",
        "level": 15,
        "boss": false
      },
      {
        "cardId": "vex",
        "level": 15,
        "boss": false
      },
      {
        "cardId": "mira",
        "level": 15,
        "boss": false
      }
    ],
    "rewardStones": 22,
    "rewardZeni": 1780,
    "grantCards": [],
    "noBattle": false,
    "measurementTurns": null
  },
  {
    "id": 18,
    "title": "Daikon prisionero",
    "arc": 1,
    "arcTitle": "Saga 1 · El último saiyan",
    "kind": "Historia",
    "level": 40,
    "scene": "laboratorio",
    "sceneName": "Base de Glacier",
    "team": [],
    "enemies": [],
    "rewardStones": 23,
    "rewardZeni": 1860,
    "grantCards": [
      "genbu"
    ],
    "noBattle": true,
    "measurementTurns": null
  },
  {
    "id": 19,
    "title": "Glacier se ríe",
    "arc": 1,
    "arcTitle": "Saga 1 · El último saiyan",
    "kind": "Historia",
    "level": 42,
    "scene": "laboratorio",
    "sceneName": "Base de Glacier",
    "team": [],
    "enemies": [],
    "rewardStones": 24,
    "rewardZeni": 1940,
    "grantCards": [],
    "noBattle": true,
    "measurementTurns": null
  },
  {
    "id": 20,
    "title": "Batalla final",
    "arc": 1,
    "arcTitle": "Saga 1 · El último saiyan",
    "kind": "Combate",
    "level": 44,
    "scene": "laboratorio",
    "sceneName": "Base de Glacier",
    "team": [
      {
        "cardId": "shion",
        "level": 44
      },
      {
        "cardId": "shara",
        "level": 44
      },
      {
        "cardId": "ryo",
        "level": 44
      },
      {
        "cardId": "akira",
        "level": 44
      }
    ],
    "enemies": [
      {
        "cardId": "glacier",
        "level": 40,
        "boss": true
      }
    ],
    "rewardStones": 25,
    "rewardZeni": 2020,
    "grantCards": [],
    "noBattle": false,
    "measurementTurns": 5
  },
  {
    "id": 21,
    "title": "Super Saiyan Legendario",
    "arc": 1,
    "arcTitle": "Saga 1 · El último saiyan",
    "kind": "Combate",
    "level": 46,
    "scene": "vacio",
    "sceneName": "Base de Glacier",
    "team": [
      {
        "cardId": "legendario",
        "level": 50
      }
    ],
    "enemies": [
      {
        "cardId": "glacier",
        "level": 40,
        "boss": true
      }
    ],
    "rewardStones": 26,
    "rewardZeni": 2100,
    "grantCards": [
      "legendario"
    ],
    "noBattle": false,
    "measurementTurns": null
  },
  {
    "id": 22,
    "title": "Epílogo Saga 1",
    "arc": 1,
    "arcTitle": "Saga 1 · El último saiyan",
    "kind": "Historia",
    "level": 48,
    "scene": "casa",
    "sceneName": "Tierra",
    "team": [],
    "enemies": [],
    "rewardStones": 27,
    "rewardZeni": 2180,
    "grantCards": [
      "daikon-vagabundo"
    ],
    "noBattle": true,
    "measurementTurns": null
  },
{
  "id": 23,
  "title": "El funeral",
  "arc": 2,
  "arcTitle": "Saga 2 · El Ejército Carmesí",
  "kind": "Historia",
  "level": 50,
  "scene": "dojo",
  "sceneName": "Dojo de Ren",
  "team": [],
  "enemies": [],
  "rewardStones": 28,
  "rewardZeni": 2260,
  "grantCards": [
    "daikon-libre"
  ],
  "noBattle": true,
  "measurementTurns": null
},
{
  "id": 24,
  "title": "La bola de Genbu",
  "arc": 2,
  "arcTitle": "Saga 2 · El Ejército Carmesí",
  "kind": "Historia",
  "level": 52,
  "scene": "dojo",
  "sceneName": "Dojo de Ren e Isla Tortuga (flashback)",
  "team": [],
  "enemies": [],
  "rewardStones": 29,
  "rewardZeni": 2340,
  "grantCards": [],
  "noBattle": true,
  "measurementTurns": null
},
{
  "id": 25,
  "title": "El pueblo cercado",
  "arc": 2,
  "arcTitle": "Saga 2 · El Ejército Carmesí",
  "kind": "Combate",
  "level": 54,
  "scene": "casa",
  "sceneName": "Pueblo de la Anciana de la carta",
  "team": [
    {
      "cardId": "shion",
      "level": 54
    },
    {
      "cardId": "shara",
      "level": 54
    },
    {
      "cardId": "daikon-libre",
      "level": 54
    }
  ],
  "enemies": [
    {
      "cardId": "soldado-carmesi",
      "level": 52,
      "boss": false
    },
    {
      "cardId": "soldado-carmesi",
      "level": 52,
      "boss": false
    },
    {
      "cardId": "soldado-carmesi",
      "level": 52,
      "boss": false
    },
    {
      "cardId": "militar-carmesi",
      "level": 52,
      "boss": true
    },
    {
      "cardId": "sargento-carmin",
      "level": 52,
      "boss": true
    }
  ],
  "rewardStones": 30,
  "rewardZeni": 2420,
  "grantCards": [
    "sargento-carmin",
    "soldado-carmesi"
  ],
  "noBattle": false,
  "measurementTurns": null
},
{
  "id": 26,
  "title": "Patrullas del desierto",
  "arc": 2,
  "arcTitle": "Saga 2 · El Ejército Carmesí",
  "kind": "Combate",
  "level": 56,
  "scene": "paramo",
  "sceneName": "Desierto del sur",
  "team": [
    {
      "cardId": "shion",
      "level": 56
    },
    {
      "cardId": "shara",
      "level": 56
    }
  ],
  "enemies": [
    {
      "cardId": "soldado-carmesi",
      "level": 54,
      "boss": false
    },
    {
      "cardId": "soldado-carmesi",
      "level": 54,
      "boss": false
    },
    {
      "cardId": "soldado-carmesi",
      "level": 54,
      "boss": false
    },
    {
      "cardId": "militar-carmesi",
      "level": 54,
      "boss": true
    }
  ],
  "rewardStones": 31,
  "rewardZeni": 2500,
  "grantCards": [],
  "noBattle": false,
  "measurementTurns": null
},
{
  "id": 27,
  "title": "La bola de la ciudad",
  "arc": 2,
  "arcTitle": "Saga 2 · El Ejército Carmesí",
  "kind": "Combate",
  "level": 58,
  "scene": "ciudad",
  "sceneName": "Ciudad del sur y almacén del Ejército Carmesí",
  "team": [
    {
      "cardId": "shion",
      "level": 58
    },
    {
      "cardId": "shara",
      "level": 58
    }
  ],
  "enemies": [
    {
      "cardId": "teniente-granate",
      "level": 56,
      "boss": true
    },
    {
      "cardId": "soldado-carmesi",
      "level": 56,
      "boss": false
    },
    {
      "cardId": "soldado-carmesi",
      "level": 56,
      "boss": false
    },
    {
      "cardId": "soldado-carmesi",
      "level": 56,
      "boss": false
    },
    {
      "cardId": "militar-carmesi",
      "level": 56,
      "boss": true
    }
  ],
  "rewardStones": 32,
  "rewardZeni": 2580,
  "grantCards": [
    "teniente-granate"
  ],
  "noBattle": false,
  "measurementTurns": null
},
{
  "id": 28,
  "title": "El laboratorio bajo la arena",
  "arc": 2,
  "arcTitle": "Saga 2 · El Ejército Carmesí",
  "kind": "Combate",
  "level": 60,
  "scene": "paramo",
  "sceneName": "Base carmesí bajo el desierto",
  "team": [
    {
      "cardId": "shion",
      "level": 60
    },
    {
      "cardId": "shara",
      "level": 60
    },
    {
      "cardId": "daikon-libre",
      "level": 60
    }
  ],
  "enemies": [
    {
      "cardId": "soldado-carmesi",
      "level": 58,
      "boss": false
    },
    {
      "cardId": "soldado-carmesi",
      "level": 58,
      "boss": false
    },
    {
      "cardId": "soldado-carmesi",
      "level": 58,
      "boss": false
    },
    {
      "cardId": "militar-carmesi",
      "level": 58,
      "boss": true
    }
  ],
  "rewardStones": 33,
  "rewardZeni": 2660,
  "grantCards": [],
  "noBattle": false,
  "measurementTurns": null
},
{
  "id": 29,
  "title": "La bola del fondo del mar",
  "arc": 2,
  "arcTitle": "Saga 2 · El Ejército Carmesí",
  "kind": "Combate",
  "level": 62,
  "scene": "casa",
  "sceneName": "Pueblo pesquero y pecio hundido frente a la costa",
  "team": [
    {
      "cardId": "shion",
      "level": 62
    },
    {
      "cardId": "shara",
      "level": 62
    }
  ],
  "enemies": [
    {
      "cardId": "soldado-carmesi",
      "level": 60,
      "boss": false
    },
    {
      "cardId": "soldado-carmesi",
      "level": 60,
      "boss": false
    },
    {
      "cardId": "soldado-carmesi",
      "level": 60,
      "boss": false
    }
  ],
  "rewardStones": 34,
  "rewardZeni": 2740,
  "grantCards": [
    "patron-de-barco"
  ],
  "noBattle": false,
  "measurementTurns": null
},
{
  "id": 30,
  "title": "La Capitana Rubí",
  "arc": 2,
  "arcTitle": "Saga 2 · El Ejército Carmesí",
  "kind": "Combate",
  "level": 64,
  "scene": "casa",
  "sceneName": "Camino de costa a la salida del pueblo pesquero",
  "team": [
    {
      "cardId": "shion",
      "level": 64
    },
    {
      "cardId": "shara",
      "level": 64
    }
  ],
  "enemies": [
    {
      "cardId": "capitana-rubi",
      "level": 62,
      "boss": true
    },
    {
      "cardId": "soldado-carmesi",
      "level": 62,
      "boss": false
    },
    {
      "cardId": "soldado-carmesi",
      "level": 62,
      "boss": false
    },
    {
      "cardId": "soldado-carmesi",
      "level": 62,
      "boss": false
    },
    {
      "cardId": "militar-carmesi",
      "level": 62,
      "boss": true
    }
  ],
  "rewardStones": 35,
  "rewardZeni": 2820,
  "grantCards": [
    "capitana-rubi"
  ],
  "noBattle": false,
  "measurementTurns": null
},
{
  "id": 31,
  "title": "Volver al dojo",
  "arc": 2,
  "arcTitle": "Saga 2 · El Ejército Carmesí",
  "kind": "Historia",
  "level": 66,
  "scene": "dojo",
  "sceneName": "Dojo del Maestro Ren",
  "team": [],
  "enemies": [],
  "rewardStones": 36,
  "rewardZeni": 2900,
  "grantCards": [],
  "noBattle": true,
  "measurementTurns": null
},
{
  "id": 32,
  "title": "El templo de la montaña",
  "arc": 2,
  "arcTitle": "Saga 2 · El Ejército Carmesí",
  "kind": "Combate",
  "level": 68,
  "scene": "templo",
  "sceneName": "Templo de los monjes en la montaña",
  "team": [
    {
      "cardId": "shion",
      "level": 68
    },
    {
      "cardId": "shara",
      "level": 68
    }
  ],
  "enemies": [
    {
      "cardId": "monje-guardian",
      "level": 66,
      "boss": true
    }
  ],
  "rewardStones": 37,
  "rewardZeni": 2980,
  "grantCards": [
    "monje-guardian"
  ],
  "noBattle": false,
  "measurementTurns": null
},
{
  "id": 33,
  "title": "El tren carmesí",
  "arc": 2,
  "arcTitle": "Saga 2 · El Ejército Carmesí",
  "kind": "Combate",
  "level": 70,
  "scene": "laboratorio",
  "sceneName": "Tren/base móvil carmesí en la llanura",
  "team": [
    {
      "cardId": "shion",
      "level": 70
    },
    {
      "cardId": "shara",
      "level": 70
    },
    {
      "cardId": "daikon-libre",
      "level": 70
    }
  ],
  "enemies": [
    {
      "cardId": "soldado-carmesi",
      "level": 68,
      "boss": false
    },
    {
      "cardId": "soldado-carmesi",
      "level": 68,
      "boss": false
    },
    {
      "cardId": "soldado-carmesi",
      "level": 68,
      "boss": false
    },
    {
      "cardId": "militar-carmesi",
      "level": 68,
      "boss": true
    },
    {
      "cardId": "sargento-carmin",
      "level": 68,
      "boss": true
    }
  ],
  "rewardStones": 38,
  "rewardZeni": 3060,
  "grantCards": [],
  "noBattle": false,
  "measurementTurns": null
},
{
  "id": 34,
  "title": "A-7",
  "arc": 2,
  "arcTitle": "Saga 2 · El Ejército Carmesí",
  "kind": "Combate",
  "level": 72,
  "scene": "dojo",
  "sceneName": "Bosque y claro junto al camino de vuelta al dojo",
  "team": [
    {
      "cardId": "shion",
      "level": 72
    },
    {
      "cardId": "shara",
      "level": 72
    }
  ],
  "enemies": [
    {
      "cardId": "androide-a7",
      "level": 70,
      "boss": true
    }
  ],
  "rewardStones": 39,
  "rewardZeni": 3140,
  "grantCards": [
    "androide-a7"
  ],
  "noBattle": false,
  "measurementTurns": null
},
{
  "id": 35,
  "title": "Entrenar sin sentirlos",
  "arc": 2,
  "arcTitle": "Saga 2 · El Ejército Carmesí",
  "kind": "Historia",
  "level": 74,
  "scene": "playa",
  "sceneName": "Isla Tortuga",
  "team": [],
  "enemies": [],
  "rewardStones": 40,
  "rewardZeni": 3220,
  "grantCards": [],
  "noBattle": true,
  "measurementTurns": null
},
{
  "id": 36,
  "title": "La capital carmesí",
  "arc": 2,
  "arcTitle": "Saga 2 · El Ejército Carmesí",
  "kind": "Combate",
  "level": 76,
  "scene": "capital",
  "sceneName": "Capital bajo control del Ejército Carmesí",
  "team": [
    {
      "cardId": "shion",
      "level": 76
    },
    {
      "cardId": "shara",
      "level": 76
    }
  ],
  "enemies": [
    {
      "cardId": "coronel-escarlata",
      "level": 74,
      "boss": true
    },
    {
      "cardId": "soldado-carmesi",
      "level": 74,
      "boss": false
    },
    {
      "cardId": "soldado-carmesi",
      "level": 74,
      "boss": false
    },
    {
      "cardId": "soldado-carmesi",
      "level": 74,
      "boss": false
    },
    {
      "cardId": "militar-carmesi",
      "level": 74,
      "boss": true
    }
  ],
  "rewardStones": 41,
  "rewardZeni": 3300,
  "grantCards": [
    "coronel-escarlata",
    "militar-carmesi"
  ],
  "noBattle": false,
  "measurementTurns": null
},
{
  "id": 37,
  "title": "El laboratorio del Doctor Óxido",
  "arc": 2,
  "arcTitle": "Saga 2 · El Ejército Carmesí",
  "kind": "Combate",
  "level": 78,
  "scene": "laboratorio",
  "sceneName": "Laboratorio secreto del Doctor Óxido",
  "team": [
    {
      "cardId": "shion",
      "level": 78
    },
    {
      "cardId": "shara",
      "level": 78
    },
    {
      "cardId": "daikon-libre",
      "level": 78
    }
  ],
  "enemies": [
    {
      "cardId": "androide-a8",
      "level": 76,
      "boss": true
    },
    {
      "cardId": "androide-a9",
      "level": 76,
      "boss": true
    }
  ],
  "rewardStones": 42,
  "rewardZeni": 3380,
  "grantCards": [
    "androide-a8",
    "androide-a9",
    "doctor-oxido"
  ],
  "noBattle": false,
  "measurementTurns": null
},
{
  "id": 38,
  "title": "La bola del volcán",
  "arc": 2,
  "arcTitle": "Saga 2 · El Ejército Carmesí",
  "kind": "Combate",
  "level": 80,
  "scene": "paramo",
  "sceneName": "Zona volcánica",
  "team": [
    {
      "cardId": "shion",
      "level": 80
    },
    {
      "cardId": "shara",
      "level": 80
    }
  ],
  "enemies": [
    {
      "cardId": "capitana-rubi",
      "level": 78,
      "boss": true
    },
    {
      "cardId": "soldado-carmesi",
      "level": 78,
      "boss": false
    },
    {
      "cardId": "soldado-carmesi",
      "level": 78,
      "boss": false
    },
    {
      "cardId": "soldado-carmesi",
      "level": 78,
      "boss": false
    },
    {
      "cardId": "militar-carmesi",
      "level": 78,
      "boss": true
    }
  ],
  "rewardStones": 43,
  "rewardZeni": 3460,
  "grantCards": [],
  "noBattle": false,
  "measurementTurns": null
},
{
  "id": 39,
  "title": "Asalto al cuartel",
  "arc": 2,
  "arcTitle": "Saga 2 · El Ejército Carmesí",
  "kind": "Combate",
  "level": 82,
  "scene": "capital",
  "sceneName": "Cuartel general del Ejército Carmesí",
  "team": [
    {
      "cardId": "shion",
      "level": 82
    },
    {
      "cardId": "shara",
      "level": 82
    },
    {
      "cardId": "daikon-libre",
      "level": 82
    }
  ],
  "enemies": [
    {
      "cardId": "coronel-escarlata",
      "level": 80,
      "boss": true
    },
    {
      "cardId": "soldado-carmesi",
      "level": 80,
      "boss": false
    },
    {
      "cardId": "soldado-carmesi",
      "level": 80,
      "boss": false
    },
    {
      "cardId": "soldado-carmesi",
      "level": 80,
      "boss": false
    },
    {
      "cardId": "militar-carmesi",
      "level": 80,
      "boss": true
    }
  ],
  "rewardStones": 44,
  "rewardZeni": 3540,
  "grantCards": [
    "rey-carmesi"
  ],
  "noBattle": false,
  "measurementTurns": null
},
{
  "id": 40,
  "title": "El deseo del Rey",
  "arc": 2,
  "arcTitle": "Saga 2 · El Ejército Carmesí",
  "kind": "Combate",
  "level": 84,
  "scene": "capital",
  "sceneName": "Explanada de la fortaleza carmesí, ante la capital",
  "team": [
    {
      "cardId": "shion",
      "level": 84
    },
    {
      "cardId": "shara",
      "level": 84
    },
    {
      "cardId": "daikon-libre",
      "level": 84
    }
  ],
  "enemies": [
    {
      "cardId": "soldado-carmesi",
      "level": 82,
      "boss": false
    },
    {
      "cardId": "soldado-carmesi",
      "level": 82,
      "boss": false
    },
    {
      "cardId": "soldado-carmesi",
      "level": 82,
      "boss": false
    },
    {
      "cardId": "militar-carmesi",
      "level": 82,
      "boss": true
    },
    {
      "cardId": "coronel-escarlata",
      "level": 82,
      "boss": true
    }
  ],
  "rewardStones": 45,
  "rewardZeni": 3620,
  "grantCards": [],
  "noBattle": false,
  "measurementTurns": null
},
{
  "id": 41,
  "title": "Androide Cero",
  "arc": 2,
  "arcTitle": "Saga 2 · El Ejército Carmesí",
  "kind": "Combate",
  "level": 86,
  "scene": "capital",
  "sceneName": "Explanada de la fortaleza carmesí, bajo el cielo oscurecido",
  "team": [
    {
      "cardId": "shion-ssjl-controlado",
      "level": 90
    },
    {
      "cardId": "shara",
      "level": 86
    },
    {
      "cardId": "daikon-libre",
      "level": 86
    }
  ],
  "enemies": [
    {
      "cardId": "androide-cero",
      "level": 84,
      "boss": true
    }
  ],
  "rewardStones": 46,
  "rewardZeni": 3700,
  "grantCards": [
    "androide-cero",
    "shion-ssjl-controlado"
  ],
  "noBattle": false,
  "measurementTurns": null
},
{
  "id": 42,
  "title": "El Naril",
  "arc": 2,
  "arcTitle": "Saga 2 · El Ejército Carmesí",
  "kind": "Historia",
  "level": 88,
  "scene": "capital",
  "sceneName": "Explanada de la fortaleza carmesí, ante el dragón y la multitud",
  "team": [],
  "enemies": [],
  "rewardStones": 47,
  "rewardZeni": 3780,
  "grantCards": [
    "naril",
    "shenron"
  ],
  "noBattle": true,
  "measurementTurns": null
},
{
  "id": 43,
  "title": "El deseo",
  "arc": 2,
  "arcTitle": "Saga 2 · El Ejército Carmesí",
  "kind": "Historia",
  "level": 90,
  "scene": "capital",
  "sceneName": "Círculo de piedra de la explanada, ante el dragón",
  "team": [],
  "enemies": [],
  "rewardStones": 48,
  "rewardZeni": 3860,
  "grantCards": [],
  "noBattle": true,
  "measurementTurns": null
},
{
  "id": 44,
  "title": "Epílogo Saga 2",
  "arc": 2,
  "arcTitle": "Saga 2 · El Ejército Carmesí",
  "kind": "Historia",
  "level": 92,
  "scene": "dojo",
  "sceneName": "El dojo, al atardecer",
  "team": [],
  "enemies": [],
  "rewardStones": 49,
  "rewardZeni": 3940,
  "grantCards": [
    "daikon-rejuvenecido"
  ],
  "noBattle": true,
  "measurementTurns": null
}
];
export const STORY_BATTLE_EVENTS: Record<number, StoryBattleEvent[]> = {};
export const STORY_TOTAL = CHAPTERS.length;
export function chapterById(id: number): Chapter | undefined { return CHAPTERS.find((c) => c.id === id); }
export const SPOUSE_BY_GENDER: Record<"chico" | "chica", { name: string; cardId: string }> = { chico: { name: "Shara", cardId: "shara" }, chica: { name: "Shara", cardId: "shara" } };
export function spouseCardId(_gender: "chico" | "chica"): string { return "shara"; }
export function swapSpouseCardId(id: string, _gender: "chico" | "chica"): string { return id; }
export function spouseFighters<T extends { cardId: string }>(fighters: T[], _gender: "chico" | "chica"): T[] { return fighters; }
export function renderSpouseText(text: string, _gender: "chico" | "chica"): string { return text; }
export function renderStoryText(text: string, _heroName: string | null, _gender: "chico" | "chica"): string { return text.replaceAll("{hero}", "Shion"); }
