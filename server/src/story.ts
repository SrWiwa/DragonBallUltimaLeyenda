import type { StoryBattleEvent } from "./engine";
export type SceneId = "ciudad" | "paramo" | "namek" | "torneo" | "laboratorio" | "demonio" | "bills" | "vacio" | "casa" | "playa" | "atalaya" | "sala" | "dojo" | "templo" | "capital" | "torneo-noche";
export interface StoryFighter { cardId: string; level: number; boss?: boolean; displayLabel?: string }
export interface Chapter { id: number; title: string; arc: number; arcTitle: string; kind: string; level: number; scene: SceneId; sceneName: string; team: StoryFighter[]; enemies: StoryFighter[]; rewardStones: number; rewardZeni: number; grantCards: string[]; noBattle?: boolean; measurementTurns?: number; originalId?: number }
export const STORY_ARCS = [{ arc: 1, title: "Saga 1 · El último saiyan", from: 1, to: 22 }];
export const CHAPTERS: Chapter[] = [
  {
    "id": 1,
    "title": "Flashback: el exterminio",
    "arc": 1,
    "arcTitle": "Saga 1 · El último saiyan",
    "kind": "Historia",
    "level": 6,
    "scene": "vacio",
    "sceneName": "Planeta saiyan",
    "team": [],
    "enemies": [],
    "rewardStones": 34,
    "rewardZeni": 2950,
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
    "rewardStones": 38,
    "rewardZeni": 3400,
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
    "rewardStones": 42,
    "rewardZeni": 3850,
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
        "level": 12
      }
    ],
    "enemies": [
      {
        "cardId": "soldado-imperial-1",
        "level": 9,
        "boss": false
      },
      {
        "cardId": "soldado-imperial-2",
        "level": 9,
        "boss": false
      },
      {
        "cardId": "soldado-imperial-3",
        "level": 9,
        "boss": false
      }
    ],
    "rewardStones": 46,
    "rewardZeni": 4300,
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
    "rewardStones": 50,
    "rewardZeni": 4750,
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
        "level": 13,
        "boss": false
      },
      {
        "cardId": "explorador2",
        "level": 13,
        "boss": false
      }
    ],
    "rewardStones": 54,
    "rewardZeni": 5200,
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
    "rewardStones": 58,
    "rewardZeni": 5650,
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
    "scene": "capital",
    "sceneName": "Ciudad",
    "team": [],
    "enemies": [],
    "rewardStones": 62,
    "rewardZeni": 6100,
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
    "rewardStones": 66,
    "rewardZeni": 6550,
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
    "sceneName": "Camino al torneo",
    "team": [],
    "enemies": [],
    "rewardStones": 70,
    "rewardZeni": 7000,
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
        "level": 23,
        "boss": false
      }
    ],
    "rewardStones": 74,
    "rewardZeni": 7450,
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
    "rewardStones": 78,
    "rewardZeni": 7900,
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
        "level": 27,
        "boss": false
      },
      {
        "cardId": "bandido-2",
        "level": 27,
        "boss": false
      }
    ],
    "rewardStones": 82,
    "rewardZeni": 8350,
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
    "scene": "capital",
    "sceneName": "Ciudad",
    "team": [],
    "enemies": [],
    "rewardStones": 86,
    "rewardZeni": 8800,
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
    "rewardStones": 90,
    "rewardZeni": 9250,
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
    "rewardStones": 94,
    "rewardZeni": 9700,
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
        "level": 19,
        "boss": true
      },
      {
        "cardId": "bruk",
        "level": 19,
        "boss": false
      },
      {
        "cardId": "vex",
        "level": 19,
        "boss": false
      },
      {
        "cardId": "mira",
        "level": 19,
        "boss": false
      }
    ],
    "rewardStones": 98,
    "rewardZeni": 10150,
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
    "scene": "templo",
    "sceneName": "Isla de Genbu",
    "team": [],
    "enemies": [],
    "rewardStones": 102,
    "rewardZeni": 10600,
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
    "scene": "capital",
    "sceneName": "Ciudad",
    "team": [],
    "enemies": [],
    "rewardStones": 106,
    "rewardZeni": 11050,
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
        "level": 44,
        "boss": true
      }
    ],
    "rewardStones": 110,
    "rewardZeni": 11500,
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
        "level": 52
      }
    ],
    "enemies": [
      {
        "cardId": "glacier",
        "level": 36,
        "boss": true
      }
    ],
    "rewardStones": 114,
    "rewardZeni": 11950,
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
    "rewardStones": 118,
    "rewardZeni": 12400,
    "grantCards": [
      "daikon-vagabundo"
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
