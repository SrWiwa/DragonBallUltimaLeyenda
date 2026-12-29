// Historia en construcción.
//
// La historia anterior (narración, diálogos, capítulos y viñetas) se ha
// borrado para escribir una nueva desde cero. Este módulo conserva solo el
// esqueleto mínimo que usan el cliente, el servidor y la web estática:
// los escenarios de combate y una lista de capítulos vacía. Cuando exista
// la historia nueva, sus capítulos se definirán aquí (o en módulos nuevos)
// sin tocar el resto del juego.
export type SceneId = "ciudad" | "paramo" | "namek" | "torneo" | "laboratorio" | "demonio" | "bills" | "vacio";

export interface StoryFighter {
  cardId: string; level: number; boss?: boolean; transformCap?: string;
  displayLabel?: string;
}

export interface Chapter {
  id: number; title: string; synopsis: string;
  scene: SceneId; sceneName: string;
  team: StoryFighter[];
  enemies: StoryFighter[];
  rewardStones: number; rewardZeni: number;
  grantCards: string[];
  noBattle?: boolean;
  originalId?: number;
}

/** Sin capítulos: la historia nueva aún no existe. */
export const CHAPTERS: Chapter[] = [];
