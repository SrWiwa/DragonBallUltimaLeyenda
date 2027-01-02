import type { StoryBattleEvent } from "./engine";
export type SceneId = "ciudad" | "paramo" | "namek" | "torneo" | "laboratorio" | "demonio" | "bills" | "vacio" | "casa" | "playa" | "atalaya" | "sala" | "dojo" | "templo" | "capital" | "torneo-noche";
export interface StoryFighter { cardId: string; level: number; boss?: boolean; displayLabel?: string }
export interface Chapter { id: number; title: string; arc: number; arcTitle: string; kind: string; level: number; scene: SceneId; sceneName: string; team: StoryFighter[]; enemies: StoryFighter[]; rewardStones: number; rewardZeni: number; grantCards: string[]; noBattle?: boolean; measurementTurns?: number; originalId?: number }
export const STORY_ARCS = [{ arc: 1, title: "Saga 1 · El último saiyan", from: 1, to: 22 }, { arc: 2, title: "Saga 2 · El Ejército Carmesí", from: 23, to: 44 }, { arc: 3, title: "Saga 3 · Kanzen", from: 45, to: 66 }, { arc: 4, title: "Saga 4 · El Kaio Vael", from: 67, to: 88 }];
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
    "title": "Soy un Saiyan",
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
},
{
  "id": 45,
  "title": "Seis años después",
  "arc": 3,
  "arcTitle": "Saga 3 · Kanzen",
  "kind": "Historia",
  "level": 94,
  "scene": "playa",
  "sceneName": "Isla Tortuga, Escuela Tortuga Saiyan",
  "team": [],
  "enemies": [],
  "rewardStones": 50,
  "rewardZeni": 4020,
  "grantCards": [
    "shion-adulto",
    "shara-adulta",
    "ryo-adulto",
    "akira-adulto",
    "daikon-maestro",
    "mina",
    "bruno"
  ],
  "noBattle": true,
  "measurementTurns": null
},
{
  "id": 46,
  "title": "Los tres sin escuela",
  "arc": 3,
  "arcTitle": "Saga 3 · Kanzen",
  "kind": "Historia",
  "level": 96,
  "scene": "playa",
  "sceneName": "Muelle y patio de la Escuela Tortuga Saiyan",
  "team": [],
  "enemies": [],
  "rewardStones": 51,
  "rewardZeni": 4100,
  "grantCards": [
    "ren-anciano",
    "genbu-retirado"
  ],
  "noBattle": true,
  "measurementTurns": null
},
{
  "id": 47,
  "title": "Primera ronda",
  "arc": 3,
  "arcTitle": "Saga 3 · Kanzen",
  "kind": "Combate",
  "level": 98,
  "scene": "torneo",
  "sceneName": "Tatami de la Escuela Tortuga Saiyan",
  "team": [
    {
      "cardId": "bruno",
      "level": 98
    },
    {
      "cardId": "mina",
      "level": 98
    }
  ],
  "enemies": [
    {
      "cardId": "roque",
      "level": 96,
      "boss": false
    },
    {
      "cardId": "luchador-torneo-1",
      "level": 96,
      "boss": false
    },
    {
      "cardId": "luchador-torneo-2",
      "level": 96,
      "boss": false
    }
  ],
  "rewardStones": 52,
  "rewardZeni": 4180,
  "grantCards": [
    "roque"
  ],
  "noBattle": false,
  "measurementTurns": null
},
{
  "id": 48,
  "title": "Manos limpias",
  "arc": 3,
  "arcTitle": "Saga 3 · Kanzen",
  "kind": "Combate",
  "level": 100,
  "scene": "torneo",
  "sceneName": "Tatami y cocina de la Escuela Tortuga Saiyan",
  "team": [
    {
      "cardId": "mina",
      "level": 100
    },
    {
      "cardId": "bruno",
      "level": 100
    }
  ],
  "enemies": [
    {
      "cardId": "lira",
      "level": 98,
      "boss": false
    },
    {
      "cardId": "vasco",
      "level": 98,
      "boss": true
    }
  ],
  "rewardStones": 53,
  "rewardZeni": 4260,
  "grantCards": [
    "lira",
    "vasco"
  ],
  "noBattle": false,
  "measurementTurns": null
},
{
  "id": 49,
  "title": "Semifinales",
  "arc": 3,
  "arcTitle": "Saga 3 · Kanzen",
  "kind": "Combate",
  "level": 102,
  "scene": "torneo",
  "sceneName": "Tatami de la Escuela Tortuga Saiyan",
  "team": [
    {
      "cardId": "bruno",
      "level": 102
    },
    {
      "cardId": "mina",
      "level": 102
    },
    {
      "cardId": "ryo-adulto",
      "level": 102
    },
    {
      "cardId": "akira-adulto",
      "level": 102
    }
  ],
  "enemies": [
    {
      "cardId": "vasco",
      "level": 100,
      "boss": true
    },
    {
      "cardId": "lira",
      "level": 100,
      "boss": false
    }
  ],
  "rewardStones": 54,
  "rewardZeni": 4340,
  "grantCards": [],
  "noBattle": false,
  "measurementTurns": null
},
{
  "id": 50,
  "title": "El robo del premio",
  "arc": 3,
  "arcTitle": "Saga 3 · Kanzen",
  "kind": "Combate",
  "level": 104,
  "scene": "playa",
  "sceneName": "Casa grande, bosque y cueva de la Isla Tortuga",
  "team": [
    {
      "cardId": "shion-adulto",
      "level": 104
    },
    {
      "cardId": "shara-adulta",
      "level": 104
    },
    {
      "cardId": "ryo-adulto",
      "level": 104
    },
    {
      "cardId": "akira-adulto",
      "level": 104
    },
    {
      "cardId": "mina",
      "level": 104
    },
    {
      "cardId": "bruno",
      "level": 104
    }
  ],
  "enemies": [
    {
      "cardId": "vasco",
      "level": 102,
      "boss": true
    },
    {
      "cardId": "lira",
      "level": 102,
      "boss": false
    },
    {
      "cardId": "roque",
      "level": 102,
      "boss": false
    }
  ],
  "rewardStones": 55,
  "rewardZeni": 4420,
  "grantCards": [],
  "noBattle": false,
  "measurementTurns": null
},
{
  "id": 51,
  "title": "Ira controlada",
  "arc": 3,
  "arcTitle": "Saga 3 · Kanzen",
  "kind": "Combate",
  "level": 106,
  "scene": "playa",
  "sceneName": "Patio de la Escuela Tortuga Saiyan",
  "team": [
    {
      "cardId": "shara-ssj",
      "level": 106
    },
    {
      "cardId": "shion-adulto",
      "level": 106
    },
    {
      "cardId": "daikon-maestro",
      "level": 106
    },
    {
      "cardId": "mina",
      "level": 106
    },
    {
      "cardId": "bruno",
      "level": 106
    }
  ],
  "enemies": [
    {
      "cardId": "vasco",
      "level": 104,
      "boss": true
    },
    {
      "cardId": "roque",
      "level": 104,
      "boss": false
    },
    {
      "cardId": "lira",
      "level": 104,
      "boss": false
    }
  ],
  "rewardStones": 56,
  "rewardZeni": 4500,
  "grantCards": [
    "shara-ssj"
  ],
  "noBattle": false,
  "measurementTurns": null
},
{
  "id": 52,
  "title": "La apertura",
  "arc": 3,
  "arcTitle": "Saga 3 · Kanzen",
  "kind": "Historia",
  "level": 108,
  "scene": "torneo",
  "sceneName": "Tatami y muelle de la Isla Tortuga",
  "team": [],
  "enemies": [],
  "rewardStones": 57,
  "rewardZeni": 4580,
  "grantCards": [],
  "noBattle": true,
  "measurementTurns": null
},
{
  "id": 53,
  "title": "Donde el ki se apaga",
  "arc": 3,
  "arcTitle": "Saga 3 · Kanzen",
  "kind": "Historia",
  "level": 110,
  "scene": "playa",
  "sceneName": "Pueblo de Brisa Baja, costa sur",
  "team": [],
  "enemies": [],
  "rewardStones": 58,
  "rewardZeni": 4660,
  "grantCards": [
    "anciana-brisa"
  ],
  "noBattle": true,
  "measurementTurns": null
},
{
  "id": 54,
  "title": "Pueblo a pueblo",
  "arc": 3,
  "arcTitle": "Saga 3 · Kanzen",
  "kind": "Historia",
  "level": 112,
  "scene": "paramo",
  "sceneName": "Vado Seco, Piedra Alta y Loma del Viento",
  "team": [],
  "enemies": [],
  "rewardStones": 59,
  "rewardZeni": 4740,
  "grantCards": [
    "tobias",
    "lina",
    "iker"
  ],
  "noBattle": true,
  "measurementTurns": null
},
{
  "id": 55,
  "title": "La arena que respira",
  "arc": 3,
  "arcTitle": "Saga 3 · Kanzen",
  "kind": "Historia",
  "level": 114,
  "scene": "laboratorio",
  "sceneName": "Desierto de Ceniza, laboratorio enterrado de Óxido",
  "team": [],
  "enemies": [],
  "rewardStones": 60,
  "rewardZeni": 4820,
  "grantCards": [
    "rouke"
  ],
  "noBattle": true,
  "measurementTurns": null
},
{
  "id": 56,
  "title": "El guardián carmesí",
  "arc": 3,
  "arcTitle": "Saga 3 · Kanzen",
  "kind": "Combate",
  "level": 116,
  "scene": "laboratorio",
  "sceneName": "Sala del tanque, laboratorio de Óxido",
  "team": [
    {
      "cardId": "shion-adulto",
      "level": 116
    },
    {
      "cardId": "shara-adulta",
      "level": 116
    },
    {
      "cardId": "ryo-adulto",
      "level": 116
    },
    {
      "cardId": "akira-adulto",
      "level": 116
    },
    {
      "cardId": "daikon-ssj",
      "level": 116
    }
  ],
  "enemies": [
    {
      "cardId": "rouke",
      "level": 114,
      "boss": true
    }
  ],
  "rewardStones": 61,
  "rewardZeni": 4900,
  "grantCards": [
    "daikon-ssj"
  ],
  "noBattle": false,
  "measurementTurns": null
},
{
  "id": 57,
  "title": "El tanque vacío",
  "arc": 3,
  "arcTitle": "Saga 3 · Kanzen",
  "kind": "Historia",
  "level": 118,
  "scene": "laboratorio",
  "sceneName": "Archivo y sala del tanque, laboratorio de Óxido",
  "team": [],
  "enemies": [],
  "rewardStones": 62,
  "rewardZeni": 4980,
  "grantCards": [],
  "noBattle": true,
  "measurementTurns": null
},
{
  "id": 58,
  "title": "Paso de la Tortuga",
  "arc": 3,
  "arcTitle": "Saga 3 · Kanzen",
  "kind": "Combate",
  "level": 120,
  "scene": "paramo",
  "sceneName": "Salida del laboratorio y dunas del Desierto de Ceniza",
  "team": [
    {
      "cardId": "ryo-adulto",
      "level": 120
    },
    {
      "cardId": "akira-adulto",
      "level": 120
    }
  ],
  "enemies": [
    {
      "cardId": "rouke",
      "level": 118,
      "boss": true
    }
  ],
  "rewardStones": 63,
  "rewardZeni": 5060,
  "grantCards": [],
  "noBattle": false,
  "measurementTurns": null
},
{
  "id": 59,
  "title": "Lo que aprendimos muertos",
  "arc": 3,
  "arcTitle": "Saga 3 · Kanzen",
  "kind": "Historia",
  "level": 122,
  "scene": "paramo",
  "sceneName": "Campamento en las dunas; flashbacks al más allá",
  "team": [],
  "enemies": [],
  "rewardStones": 64,
  "rewardZeni": 5140,
  "grantCards": [
    "yomichi"
  ],
  "noBattle": true,
  "measurementTurns": null
},
{
  "id": 60,
  "title": "La perfección incompleta",
  "arc": 3,
  "arcTitle": "Saga 3 · Kanzen",
  "kind": "Combate",
  "level": 124,
  "scene": "paramo",
  "sceneName": "Llanura de salitre, cráter de Kanzen",
  "team": [
    {
      "cardId": "shion-adulto",
      "level": 124
    },
    {
      "cardId": "shara-ssj",
      "level": 124
    },
    {
      "cardId": "daikon-ssj",
      "level": 124
    },
    {
      "cardId": "ryo-adulto",
      "level": 124
    },
    {
      "cardId": "akira-adulto",
      "level": 124
    }
  ],
  "enemies": [
    {
      "cardId": "kanzen",
      "level": 122,
      "boss": true
    }
  ],
  "rewardStones": 65,
  "rewardZeni": 5220,
  "grantCards": [],
  "noBattle": false,
  "measurementTurns": null
},
{
  "id": 61,
  "title": "El ancla",
  "arc": 3,
  "arcTitle": "Saga 3 · Kanzen",
  "kind": "Combate",
  "level": 126,
  "scene": "paramo",
  "sceneName": "Llanura de salitre, anillo de óxido",
  "team": [
    {
      "cardId": "shion-ssjl1-adulto",
      "level": 126
    },
    {
      "cardId": "shara-ssj",
      "level": 126
    },
    {
      "cardId": "daikon-ssj",
      "level": 126
    },
    {
      "cardId": "ryo-adulto",
      "level": 126
    },
    {
      "cardId": "akira-adulto",
      "level": 126
    }
  ],
  "enemies": [
    {
      "cardId": "kanzen",
      "level": 124,
      "boss": true
    }
  ],
  "rewardStones": 66,
  "rewardZeni": 5300,
  "grantCards": [
    "shion-ssjl1-adulto"
  ],
  "noBattle": false,
  "measurementTurns": null
},
{
  "id": 62,
  "title": "Paso de la Tortuga",
  "arc": 3,
  "arcTitle": "Saga 3 · Kanzen",
  "kind": "Combate",
  "level": 128,
  "scene": "paramo",
  "sceneName": "El anillo de óxido",
  "team": [
    {
      "cardId": "shion-ssjl1-adulto",
      "level": 128
    },
    {
      "cardId": "shara-ssj",
      "level": 128
    },
    {
      "cardId": "daikon-ssj",
      "level": 128
    },
    {
      "cardId": "ryo-adulto",
      "level": 128
    },
    {
      "cardId": "akira-adulto",
      "level": 128
    }
  ],
  "enemies": [
    {
      "cardId": "kanzen",
      "level": 126,
      "boss": true
    }
  ],
  "rewardStones": 67,
  "rewardZeni": 5380,
  "grantCards": [],
  "noBattle": false,
  "measurementTurns": null
},
{
  "id": 63,
  "title": "Verde controlado",
  "arc": 3,
  "arcTitle": "Saga 3 · Kanzen",
  "kind": "Combate",
  "level": 130,
  "scene": "paramo",
  "sceneName": "El anillo de óxido cerrado",
  "team": [
    {
      "cardId": "shion-ssjl1-adulto",
      "level": 130
    },
    {
      "cardId": "shara-ssj",
      "level": 130
    },
    {
      "cardId": "daikon-ssj",
      "level": 130
    },
    {
      "cardId": "ryo-adulto",
      "level": 130
    },
    {
      "cardId": "akira-adulto",
      "level": 130
    }
  ],
  "enemies": [
    {
      "cardId": "kanzen",
      "level": 128,
      "boss": true
    }
  ],
  "rewardStones": 68,
  "rewardZeni": 5460,
  "grantCards": [],
  "noBattle": false,
  "measurementTurns": null
},
{
  "id": 64,
  "title": "Super Saiyan Verde",
  "arc": 3,
  "arcTitle": "Saga 3 · Kanzen",
  "kind": "Combate",
  "level": 132,
  "scene": "paramo",
  "sceneName": "El anillo de óxido cerrado",
  "team": [
    {
      "cardId": "shion-ssjl2",
      "level": 132
    },
    {
      "cardId": "shara-ssj",
      "level": 132
    },
    {
      "cardId": "daikon-ssj",
      "level": 132
    },
    {
      "cardId": "ryo-adulto",
      "level": 132
    },
    {
      "cardId": "akira-adulto",
      "level": 132
    }
  ],
  "enemies": [
    {
      "cardId": "kanzen",
      "level": 130,
      "boss": true
    }
  ],
  "rewardStones": 69,
  "rewardZeni": 5540,
  "grantCards": [
    "shion-ssjl2"
  ],
  "noBattle": false,
  "measurementTurns": null
},
{
  "id": 65,
  "title": "Lo que no se absorbe",
  "arc": 3,
  "arcTitle": "Saga 3 · Kanzen",
  "kind": "Combate",
  "level": 134,
  "scene": "paramo",
  "sceneName": "El anillo de óxido, amanecer",
  "team": [
    {
      "cardId": "shion-ssjl2",
      "level": 134
    },
    {
      "cardId": "shara-ssj",
      "level": 134
    },
    {
      "cardId": "daikon-ssj",
      "level": 134
    },
    {
      "cardId": "ryo-adulto",
      "level": 134
    },
    {
      "cardId": "akira-adulto",
      "level": 134
    }
  ],
  "enemies": [
    {
      "cardId": "kanzen",
      "level": 132,
      "boss": true
    }
  ],
  "rewardStones": 70,
  "rewardZeni": 5620,
  "grantCards": [
    "kanzen"
  ],
  "noBattle": false,
  "measurementTurns": null
},
{
  "id": 66,
  "title": "La escuela al amanecer",
  "arc": 3,
  "arcTitle": "Saga 3 · Kanzen",
  "kind": "Historia",
  "level": 136,
  "scene": "playa",
  "sceneName": "Escuela Tortuga Saiyan al amanecer",
  "team": [],
  "enemies": [],
  "rewardStones": 71,
  "rewardZeni": 5700,
  "grantCards": [],
  "noBattle": true,
  "measurementTurns": null
},
{
  "id": 67,
  "title": "El torneito",
  "arc": 4,
  "arcTitle": "Saga 4 · El Kaio Vael",
  "kind": "Combate",
  "level": 138,
  "scene": "torneo",
  "sceneName": "Tatami de la Escuela Tortuga Saiyan, torneito de pequeños",
  "team": [
    {
      "cardId": "kion",
      "level": 138
    }
  ],
  "enemies": [
    {
      "cardId": "pina",
      "level": 136,
      "boss": false
    }
  ],
  "rewardStones": 72,
  "rewardZeni": 5780,
  "grantCards": [
    "kion",
    "pina"
  ],
  "noBattle": false,
  "measurementTurns": null
},
{
  "id": 68,
  "title": "Cómo empezó todo",
  "arc": 4,
  "arcTitle": "Saga 4 · El Kaio Vael",
  "kind": "Historia",
  "level": 140,
  "scene": "playa",
  "sceneName": "Escuela Tortuga Saiyan; flashbacks de Shion y Shara",
  "team": [],
  "enemies": [],
  "rewardStones": 73,
  "rewardZeni": 5860,
  "grantCards": [],
  "noBattle": true,
  "measurementTurns": null
},
{
  "id": 69,
  "title": "El anciano y el mar",
  "arc": 4,
  "arcTitle": "Saga 4 · El Kaio Vael",
  "kind": "Historia",
  "level": 142,
  "scene": "playa",
  "sceneName": "Isla Tortuga, la hamaca de Genbu",
  "team": [],
  "enemies": [],
  "rewardStones": 74,
  "rewardZeni": 5940,
  "grantCards": [],
  "noBattle": true,
  "measurementTurns": null
},
{
  "id": 70,
  "title": "La casa de Ren",
  "arc": 4,
  "arcTitle": "Saga 4 · El Kaio Vael",
  "kind": "Historia",
  "level": 144,
  "scene": "dojo",
  "sceneName": "Dojo de Ren y su casa",
  "team": [],
  "enemies": [],
  "rewardStones": 75,
  "rewardZeni": 6020,
  "grantCards": [],
  "noBattle": true,
  "measurementTurns": null
},
{
  "id": 71,
  "title": "Dos cuerpos, un Dios",
  "arc": 4,
  "arcTitle": "Saga 4 · El Kaio Vael",
  "kind": "Historia",
  "level": 146,
  "scene": "atalaya",
  "sceneName": "La atalaya de Naril",
  "team": [],
  "enemies": [],
  "rewardStones": 76,
  "rewardZeni": 6100,
  "grantCards": [
    "nailo",
    "kail"
  ],
  "noBattle": true,
  "measurementTurns": null
},
{
  "id": 72,
  "title": "La danza",
  "arc": 4,
  "arcTitle": "Saga 4 · El Kaio Vael",
  "kind": "Historia",
  "level": 148,
  "scene": "vacio",
  "sceneName": "El más allá; flashback de la danza de la fusión",
  "team": [],
  "enemies": [],
  "rewardStones": 77,
  "rewardZeni": 6180,
  "grantCards": [],
  "noBattle": true,
  "measurementTurns": null
},
{
  "id": 73,
  "title": "El amigo del cielo",
  "arc": 4,
  "arcTitle": "Saga 4 · El Kaio Vael",
  "kind": "Historia",
  "level": 150,
  "scene": "playa",
  "sceneName": "Escuela Tortuga Saiyan, llegada de Vael",
  "team": [],
  "enemies": [],
  "rewardStones": 78,
  "rewardZeni": 6260,
  "grantCards": [],
  "noBattle": true,
  "measurementTurns": null
},
{
  "id": 74,
  "title": "Bardo el Saqueador",
  "arc": 4,
  "arcTitle": "Saga 4 · El Kaio Vael",
  "kind": "Combate",
  "level": 152,
  "scene": "ciudad",
  "sceneName": "Pueblo saqueado por Bardo",
  "team": [
    {
      "cardId": "mina",
      "level": 152
    },
    {
      "cardId": "bruno",
      "level": 152
    },
    {
      "cardId": "kail",
      "level": 152
    }
  ],
  "enemies": [
    {
      "cardId": "bardo",
      "level": 150,
      "boss": false
    }
  ],
  "rewardStones": 79,
  "rewardZeni": 6340,
  "grantCards": [
    "bardo"
  ],
  "noBattle": false,
  "measurementTurns": null
},
{
  "id": 75,
  "title": "Madame Vela",
  "arc": 4,
  "arcTitle": "Saga 4 · El Kaio Vael",
  "kind": "Combate",
  "level": 154,
  "scene": "capital",
  "sceneName": "Salón de Madame Vela",
  "team": [
    {
      "cardId": "shara-adulta",
      "level": 154
    },
    {
      "cardId": "mina",
      "level": 154
    }
  ],
  "enemies": [
    {
      "cardId": "vela",
      "level": 152,
      "boss": false
    }
  ],
  "rewardStones": 80,
  "rewardZeni": 6420,
  "grantCards": [
    "vela"
  ],
  "noBattle": false,
  "measurementTurns": null
},
{
  "id": 76,
  "title": "Torga de la cantera",
  "arc": 4,
  "arcTitle": "Saga 4 · El Kaio Vael",
  "kind": "Combate",
  "level": 156,
  "scene": "paramo",
  "sceneName": "La cantera de Torga",
  "team": [
    {
      "cardId": "bruno",
      "level": 156
    },
    {
      "cardId": "kail",
      "level": 156
    }
  ],
  "enemies": [
    {
      "cardId": "torga",
      "level": 154,
      "boss": false
    }
  ],
  "rewardStones": 81,
  "rewardZeni": 6500,
  "grantCards": [
    "torga"
  ],
  "noBattle": false,
  "measurementTurns": null
},
{
  "id": 77,
  "title": "La cuenta de Vael",
  "arc": 4,
  "arcTitle": "Saga 4 · El Kaio Vael",
  "kind": "Historia",
  "level": 158,
  "scene": "atalaya",
  "sceneName": "La atalaya, la cuenta de Vael",
  "team": [],
  "enemies": [],
  "rewardStones": 82,
  "rewardZeni": 6580,
  "grantCards": [],
  "noBattle": true,
  "measurementTurns": null
},
{
  "id": 78,
  "title": "El juicio empieza",
  "arc": 4,
  "arcTitle": "Saga 4 · El Kaio Vael",
  "kind": "Combate",
  "level": 160,
  "scene": "playa",
  "sceneName": "Escuela Tortuga Saiyan, el juicio empieza",
  "team": [
    {
      "cardId": "shion-adulto",
      "level": 160
    },
    {
      "cardId": "shara-ssj",
      "level": 160
    },
    {
      "cardId": "kail",
      "level": 160
    }
  ],
  "enemies": [
    {
      "cardId": "vael",
      "level": 158,
      "boss": true
    }
  ],
  "rewardStones": 83,
  "rewardZeni": 6660,
  "grantCards": [],
  "noBattle": false,
  "measurementTurns": null
},
{
  "id": 79,
  "title": "El pelo de oro de Shara",
  "arc": 4,
  "arcTitle": "Saga 4 · El Kaio Vael",
  "kind": "Combate",
  "level": 162,
  "scene": "playa",
  "sceneName": "Escuela Tortuga Saiyan",
  "team": [
    {
      "cardId": "shara-ssj2",
      "level": 162
    },
    {
      "cardId": "shion-adulto",
      "level": 162
    },
    {
      "cardId": "kail",
      "level": 162
    }
  ],
  "enemies": [
    {
      "cardId": "vael",
      "level": 160,
      "boss": true
    }
  ],
  "rewardStones": 84,
  "rewardZeni": 6740,
  "grantCards": [
    "shara-ssj2"
  ],
  "noBattle": false,
  "measurementTurns": null
},
{
  "id": 80,
  "title": "Akyo",
  "arc": 4,
  "arcTitle": "Saga 4 · El Kaio Vael",
  "kind": "Combate",
  "level": 164,
  "scene": "playa",
  "sceneName": "Escuela Tortuga Saiyan",
  "team": [
    {
      "cardId": "akyo",
      "level": 164
    },
    {
      "cardId": "kail",
      "level": 164
    },
    {
      "cardId": "mina",
      "level": 164
    },
    {
      "cardId": "bruno",
      "level": 164
    }
  ],
  "enemies": [
    {
      "cardId": "vael",
      "level": 162,
      "boss": true
    }
  ],
  "rewardStones": 85,
  "rewardZeni": 6820,
  "grantCards": [
    "akyo"
  ],
  "noBattle": false,
  "measurementTurns": null
},
{
  "id": 81,
  "title": "El abuelo y el juez",
  "arc": 4,
  "arcTitle": "Saga 4 · El Kaio Vael",
  "kind": "Historia",
  "level": 166,
  "scene": "playa",
  "sceneName": "Casa de Shion y Shara, Daikon y Kion",
  "team": [],
  "enemies": [],
  "rewardStones": 86,
  "rewardZeni": 6900,
  "grantCards": [],
  "noBattle": true,
  "measurementTurns": null
},
{
  "id": 82,
  "title": "La cuenta revisada",
  "arc": 4,
  "arcTitle": "Saga 4 · El Kaio Vael",
  "kind": "Historia",
  "level": 168,
  "scene": "atalaya",
  "sceneName": "La atalaya, la cuenta revisada",
  "team": [],
  "enemies": [],
  "rewardStones": 87,
  "rewardZeni": 6980,
  "grantCards": [],
  "noBattle": true,
  "measurementTurns": null
},
{
  "id": 83,
  "title": "La tormenta de sellos",
  "arc": 4,
  "arcTitle": "Saga 4 · El Kaio Vael",
  "kind": "Combate",
  "level": 170,
  "scene": "paramo",
  "sceneName": "Llanura de los sellos",
  "team": [
    {
      "cardId": "shion-adulto",
      "level": 170
    },
    {
      "cardId": "shara-ssj2",
      "level": 170
    },
    {
      "cardId": "akyo",
      "level": 170
    },
    {
      "cardId": "kail",
      "level": 170
    }
  ],
  "enemies": [
    {
      "cardId": "bardo",
      "level": 168,
      "boss": false
    },
    {
      "cardId": "vela",
      "level": 168,
      "boss": false
    },
    {
      "cardId": "torga",
      "level": 168,
      "boss": false
    }
  ],
  "rewardStones": 88,
  "rewardZeni": 7060,
  "grantCards": [],
  "noBattle": false,
  "measurementTurns": null
},
{
  "id": 84,
  "title": "Dentro de la cuenta",
  "arc": 4,
  "arcTitle": "Saga 4 · El Kaio Vael",
  "kind": "Combate",
  "level": 172,
  "scene": "vacio",
  "sceneName": "Dentro de la cuenta de Vael",
  "team": [
    {
      "cardId": "shion-ssjl2",
      "level": 172
    },
    {
      "cardId": "shara-ssj2",
      "level": 172
    },
    {
      "cardId": "akyo",
      "level": 172
    },
    {
      "cardId": "kail",
      "level": 172
    }
  ],
  "enemies": [
    {
      "cardId": "vael",
      "level": 170,
      "boss": true
    }
  ],
  "rewardStones": 89,
  "rewardZeni": 7140,
  "grantCards": [],
  "noBattle": false,
  "measurementTurns": null
},
{
  "id": 85,
  "title": "El precio del tres",
  "arc": 4,
  "arcTitle": "Saga 4 · El Kaio Vael",
  "kind": "Combate",
  "level": 174,
  "scene": "vacio",
  "sceneName": "Dentro de la cuenta, el precio del tres",
  "team": [
    {
      "cardId": "shion-ssjl3",
      "level": 174
    },
    {
      "cardId": "shara-ssj2",
      "level": 174
    },
    {
      "cardId": "akyo",
      "level": 174
    },
    {
      "cardId": "kail",
      "level": 174
    }
  ],
  "enemies": [
    {
      "cardId": "vael",
      "level": 172,
      "boss": true
    }
  ],
  "rewardStones": 90,
  "rewardZeni": 7220,
  "grantCards": [
    "shion-ssjl3"
  ],
  "noBattle": false,
  "measurementTurns": null
},
{
  "id": 86,
  "title": "El torneito de Vael",
  "arc": 4,
  "arcTitle": "Saga 4 · El Kaio Vael",
  "kind": "Combate",
  "level": 176,
  "scene": "torneo",
  "sceneName": "Tatami de la Escuela Tortuga Saiyan, torneito de Vael",
  "team": [
    {
      "cardId": "kion",
      "level": 176
    },
    {
      "cardId": "pina",
      "level": 176
    },
    {
      "cardId": "mina",
      "level": 176
    },
    {
      "cardId": "bruno",
      "level": 176
    }
  ],
  "enemies": [
    {
      "cardId": "bardo",
      "level": 174,
      "boss": false
    },
    {
      "cardId": "vela",
      "level": 174,
      "boss": false
    },
    {
      "cardId": "torga",
      "level": 174,
      "boss": false
    }
  ],
  "rewardStones": 91,
  "rewardZeni": 7300,
  "grantCards": [],
  "noBattle": false,
  "measurementTurns": null
},
{
  "id": 87,
  "title": "Los ciruelos de Ren",
  "arc": 4,
  "arcTitle": "Saga 4 · El Kaio Vael",
  "kind": "Historia",
  "level": 178,
  "scene": "casa",
  "sceneName": "La casa de Ren y sus ciruelos",
  "team": [],
  "enemies": [],
  "rewardStones": 92,
  "rewardZeni": 7380,
  "grantCards": [],
  "noBattle": true,
  "measurementTurns": null
},
{
  "id": 88,
  "title": "Epílogo Saga 4",
  "arc": 4,
  "arcTitle": "Saga 4 · El Kaio Vael",
  "kind": "Historia",
  "level": 180,
  "scene": "playa",
  "sceneName": "Escuela Tortuga Saiyan, epílogo",
  "team": [],
  "enemies": [],
  "rewardStones": 93,
  "rewardZeni": 7460,
  "grantCards": [
    "vael"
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
