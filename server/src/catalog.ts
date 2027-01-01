// Catálogo de cartas, ataques y reglas base. Datos puros: lo usan cliente y servidor.
// Saga 1 nueva: 36 personajes aprobados 1 a 1. Diseño y sistema antiguos.
export type Rarity = "N" | "R" | "SR" | "SSR" | "UR" | "LR" | "DIVINA";
export type CardType = "STR" | "AGL" | "TEQ" | "INT" | "PHY";
export type Archetype = "fisico" | "ki" | "equilibrado" | "tanque" | "veloz" | "apoyo";

export interface CardDef {
  id: string; name: string; form: string; rarity: Rarity; type: CardType;
  art: string; power: number; archetype: Archetype;
  signature: string; ultimate: string;
  /** Linaje de formas (qué carta es la forma siguiente): solo datos de
   *  colección/narrativa. En combate no transforma a nadie: cada forma es
   *  una carta aparte. */
  transformTo?: string; obtain: "gacha" | "story" | "starter";
  origin: "original" | "real";
}

/** Nombre canónico del protagonista: Shion si es chico, Shara si es chica.
 *  Ya no se elige nombre; las partidas antiguas se migran a este. */
export function heroNameFor(gender: "chico" | "chica"): string {
  return "Shion";
}

export type HeroGender = "chico" | "chica";
/** Contraparte que ya eres tú: Shara si elegiste chica, Shion si chico.
 *  Sus cartas no conviven con hero-* (sería la misma persona dos veces);
 *  la contraparte opuesta sí queda invocable en sus 13 formas. */
export function chosenCounterpartPrefix(gender: HeroGender): "shion" | "shara" {
  return gender === "chica" ? "shara" : "shion";
}
export function oppositeCounterpartPrefix(gender: HeroGender): "shion" | "shara" {
  return gender === "chica" ? "shion" : "shara";
}
export function isChosenCounterpartCard(_cardId: string, _gender: HeroGender): boolean { return false; }
export function isCardVisibleForGender(cardId: string, gender: HeroGender): boolean {
  return !isChosenCounterpartCard(cardId, gender);
}
/** Id canónico en tu colección: la contraparte elegida se funde en hero-*. */
export function canonicalCardIdForGender(cardId: string, _gender: HeroGender): string { return cardId; }
export interface OwnedCardProgress {
  cardId: string; level: number; xp: number; dupes: number;
  rarityXp: number; rarityTier: number;
  equipped: string[]; forgotten: string[]; pendingLearn: string[];
}
/** Fusiona hero-* con la contraparte elegida de la misma forma tomando el
 *  máximo de nivel/XP/dupes/rareza y uniendo ataques sin perder ninguno. */
export function mergeChosenCounterpartOwned<T extends OwnedCardProgress>(
  rows: T[], gender: HeroGender,
): T[] {
  const byId = new Map<string, T>();
  const chosenPrefix = `${chosenCounterpartPrefix(gender)}-`;
  const mapMove = (id: string) => id.startsWith(chosenPrefix)
    ? `hero-${id.slice(chosenPrefix.length)}` : id;
  for (const row of rows) {
    const cardId = canonicalCardIdForGender(row.cardId, gender);
    const next = {
      ...row, cardId,
      equipped: row.equipped.map(mapMove),
      forgotten: row.forgotten.map(mapMove),
      pendingLearn: row.pendingLearn.map(mapMove),
    } as T;
    const prev = byId.get(cardId);
    if (!prev) { byId.set(cardId, next); continue; }
    const stronger = next.level > prev.level ? next : prev;
    const weaker = stronger === next ? prev : next;
    const equipped = [...new Set([...stronger.equipped, ...weaker.equipped])].slice(0, 4);
    byId.set(cardId, {
      ...stronger,
      level: Math.max(prev.level, next.level),
      xp: Math.max(prev.xp, next.xp),
      dupes: Math.max(prev.dupes, next.dupes),
      rarityXp: Math.max(prev.rarityXp, next.rarityXp),
      rarityTier: Math.max(prev.rarityTier, next.rarityTier),
      equipped,
      forgotten: [...new Set([...prev.forgotten, ...next.forgotten, ...weaker.equipped])]
        .filter((id) => !equipped.includes(id)),
      pendingLearn: [...new Set([...prev.pendingLearn, ...next.pendingLearn])]
        .filter((id) => !equipped.includes(id)),
    } as T);
  }
  return [...byId.values()];
}
export function canonicalTeamForGender(team: string[], gender: HeroGender): string[] {
  return [...new Set(team.map((id) => canonicalCardIdForGender(id, gender)))].slice(0, 6);
}

export const CARDS: CardDef[] = [
  {
    "id": "shion",
    "name": "Shion",
    "form": "Base",
    "rarity": "SSR",
    "type": "STR",
    "art": "saga1/shion",
    "power": 132,
    "archetype": "equilibrado",
    "signature": "Puño de supervivencia",
    "ultimate": "Onda Saiyan",
    "obtain": "starter",
    "origin": "original",
    "transformTo": "legendario"
  },
  {
    "id": "shara",
    "name": "Shara",
    "form": "Base",
    "rarity": "SSR",
    "type": "AGL",
    "art": "saga1/shara",
    "power": 130,
    "archetype": "veloz",
    "signature": "Golpe preciso",
    "ultimate": "Onda de Ren",
    "obtain": "gacha",
    "origin": "original"
  },
  {
    "id": "glacier",
    "name": "Glacier",
    "form": "Emperador",
    "rarity": "DIVINA",
    "type": "INT",
    "art": "saga1/glacier",
    "power": 215,
    "archetype": "ki",
    "signature": "Rayo imperial",
    "ultimate": "Exterminio Glacial",
    "obtain": "gacha",
    "origin": "original"
  },
  {
    "id": "daikon",
    "name": "Daikon",
    "form": "General saiyan",
    "rarity": "UR",
    "type": "PHY",
    "art": "saga1/daikon",
    "power": 168,
    "archetype": "fisico",
    "signature": "Embate del General",
    "ultimate": "Onda Conquistadora",
    "obtain": "gacha",
    "origin": "original"
  },
  {
    "id": "daikon-vagabundo",
    "name": "Daikon vagabundo",
    "form": "Prisionero",
    "rarity": "SR",
    "type": "PHY",
    "art": "saga1/daikon-vagabundo",
    "power": 105,
    "archetype": "apoyo",
    "signature": "Golpe débil",
    "ultimate": "Último aliento",
    "obtain": "gacha",
    "origin": "original"
  },
  {
    "id": "ren",
    "name": "Maestro Ren",
    "form": "Maestro",
    "rarity": "SSR",
    "type": "TEQ",
    "art": "saga1/ren",
    "power": 145,
    "archetype": "equilibrado",
    "signature": "Palma del dojo",
    "ultimate": "Técnica de Ren",
    "obtain": "gacha",
    "origin": "original"
  },
  {
    "id": "ryo",
    "name": "Ryo",
    "form": "Aprendiz",
    "rarity": "SR",
    "type": "STR",
    "art": "saga1/ryo",
    "power": 118,
    "archetype": "fisico",
    "signature": "Patada competitiva",
    "ultimate": "Serie de Ryo",
    "obtain": "gacha",
    "origin": "original"
  },
  {
    "id": "akira",
    "name": "Akira",
    "form": "Aprendiz",
    "rarity": "SR",
    "type": "AGL",
    "art": "saga1/akira",
    "power": 118,
    "archetype": "veloz",
    "signature": "Golpe de Akira",
    "ultimate": "Serie de Akira",
    "obtain": "gacha",
    "origin": "original"
  },
  {
    "id": "genbu",
    "name": "Maestro Genbu",
    "form": "Escuela Tortuga",
    "rarity": "LR",
    "type": "TEQ",
    "art": "saga1/genbu",
    "power": 172,
    "archetype": "tanque",
    "signature": "Palma Tortuga",
    "ultimate": "Onda Tortuga",
    "obtain": "gacha",
    "origin": "original"
  },
  {
    "id": "zargon",
    "name": "Zargon",
    "form": "Líder del escuadrón",
    "rarity": "LR",
    "type": "INT",
    "art": "saga1/zargon",
    "power": 170,
    "archetype": "ki",
    "signature": "Corte elegante",
    "ultimate": "Orden de exterminio",
    "obtain": "gacha",
    "origin": "original"
  },
  {
    "id": "bruk",
    "name": "Bruk",
    "form": "Escuadrón de Glacier",
    "rarity": "UR",
    "type": "PHY",
    "art": "saga1/bruk",
    "power": 176,
    "archetype": "tanque",
    "signature": "Puñetazo de roca",
    "ultimate": "Avalancha Bruk",
    "obtain": "gacha",
    "origin": "original"
  },
  {
    "id": "vex",
    "name": "Vex",
    "form": "Escuadrón de Glacier",
    "rarity": "SSR",
    "type": "AGL",
    "art": "saga1/vex",
    "power": 148,
    "archetype": "veloz",
    "signature": "Cuchillas de ki",
    "ultimate": "Danza de Vex",
    "obtain": "gacha",
    "origin": "original"
  },
  {
    "id": "mira",
    "name": "Mira",
    "form": "Escuadrón de Glacier",
    "rarity": "SSR",
    "type": "INT",
    "art": "saga1/mira",
    "power": 146,
    "archetype": "apoyo",
    "signature": "Pulso psíquico",
    "ultimate": "Lectura total",
    "obtain": "gacha",
    "origin": "original"
  },
  {
    "id": "explorador1",
    "name": "Soldado Explorador 1",
    "form": "Explorador imperial",
    "rarity": "R",
    "type": "TEQ",
    "art": "saga1/explorador1",
    "power": 92,
    "archetype": "veloz",
    "signature": "Ráfaga rastreadora",
    "ultimate": "Señal imperial",
    "obtain": "gacha",
    "origin": "original"
  },
  {
    "id": "explorador2",
    "name": "Soldado Explorador 2",
    "form": "Explorador imperial",
    "rarity": "R",
    "type": "PHY",
    "art": "saga1/explorador2",
    "power": 98,
    "archetype": "fisico",
    "signature": "Puño cargado",
    "ultimate": "Embate imperial",
    "obtain": "gacha",
    "origin": "original"
  },
  {
    "id": "legendario",
    "name": "Shion Super Saiyan Legendario",
    "form": "Super Saiyan Legendario",
    "rarity": "DIVINA",
    "type": "STR",
    "art": "saga1/legendario",
    "power": 238,
    "archetype": "fisico",
    "signature": "Puño Legendario",
    "ultimate": "Furia Legendaria",
    "obtain": "story",
    "origin": "original"
  },
  {
    "id": "soldado-imperial-1",
    "name": "Soldado Imperial 1",
    "form": "Imperio",
    "rarity": "R",
    "type": "AGL",
    "art": "saga1/soldado-imperial-1",
    "power": 88,
    "archetype": "tanque",
    "signature": "Ráfaga imperial",
    "ultimate": "Fuego de cobertura",
    "obtain": "gacha",
    "origin": "original"
  },
  {
    "id": "soldado-imperial-2",
    "name": "Soldado Imperial 2",
    "form": "Imperio",
    "rarity": "SR",
    "type": "TEQ",
    "art": "saga1/soldado-imperial-2",
    "power": 95,
    "archetype": "apoyo",
    "signature": "Ráfaga imperial",
    "ultimate": "Fuego de cobertura",
    "obtain": "gacha",
    "origin": "original"
  },
  {
    "id": "soldado-imperial-3",
    "name": "Soldado Imperial 3",
    "form": "Imperio",
    "rarity": "N",
    "type": "INT",
    "art": "saga1/soldado-imperial-3",
    "power": 102,
    "archetype": "fisico",
    "signature": "Golpe múltiple",
    "ultimate": "Fuego de cobertura",
    "obtain": "gacha",
    "origin": "original"
  },
  {
    "id": "guardia-glacier-1",
    "name": "Guardia Glacier 1",
    "form": "Guardia de Glacier",
    "rarity": "R",
    "type": "PHY",
    "art": "saga1/guardia-glacier-1",
    "power": 109,
    "archetype": "veloz",
    "signature": "Lanza de cristal",
    "ultimate": "Guardia imperial",
    "obtain": "gacha",
    "origin": "original"
  },
  {
    "id": "guardia-glacier-2",
    "name": "Guardia Glacier 2",
    "form": "Guardia de Glacier",
    "rarity": "SR",
    "type": "STR",
    "art": "saga1/guardia-glacier-2",
    "power": 116,
    "archetype": "equilibrado",
    "signature": "Golpe de guardia",
    "ultimate": "Guardia imperial",
    "obtain": "gacha",
    "origin": "original"
  },
  {
    "id": "monstruo-herido",
    "name": "Monstruo Herido",
    "form": "Bestia herida",
    "rarity": "N",
    "type": "AGL",
    "art": "saga1/monstruo-herido",
    "power": 75,
    "archetype": "ki",
    "signature": "Zarpa salvaje",
    "ultimate": "Embestida",
    "obtain": "gacha",
    "origin": "original"
  },
  {
    "id": "luchador-tramposo",
    "name": "Luchador Tramposo",
    "form": "Torneo local",
    "rarity": "R",
    "type": "TEQ",
    "art": "saga1/luchador-tramposo",
    "power": 82,
    "archetype": "tanque",
    "signature": "Polvo en la faja",
    "ultimate": "Trampa sucia",
    "obtain": "gacha",
    "origin": "original"
  },
  {
    "id": "aldeano-pueblo",
    "name": "Aldeano",
    "form": "Pueblo",
    "rarity": "SR",
    "type": "INT",
    "art": "saga1/aldeano-pueblo",
    "power": 89,
    "archetype": "apoyo",
    "signature": "Golpe asustado",
    "ultimate": "Grito de ayuda",
    "obtain": "gacha",
    "origin": "original"
  },
  {
    "id": "luchador-local-1",
    "name": "Luchador Local 1",
    "form": "Torneo local",
    "rarity": "N",
    "type": "PHY",
    "art": "saga1/luchador-local-1",
    "power": 96,
    "archetype": "fisico",
    "signature": "Agarre local",
    "ultimate": "Embate local",
    "obtain": "gacha",
    "origin": "original"
  },
  {
    "id": "luchador-local-2",
    "name": "Luchador Local 2",
    "form": "Torneo local",
    "rarity": "R",
    "type": "STR",
    "art": "saga1/luchador-local-2",
    "power": 103,
    "archetype": "veloz",
    "signature": "Patada rápida",
    "ultimate": "Serie local",
    "obtain": "gacha",
    "origin": "original"
  },
  {
    "id": "bandido-1",
    "name": "Bandido 1",
    "form": "Bandido",
    "rarity": "SR",
    "type": "AGL",
    "art": "saga1/bandido-1",
    "power": 110,
    "archetype": "equilibrado",
    "signature": "Disparo de contrabando",
    "ultimate": "Ráfaga del desierto",
    "obtain": "gacha",
    "origin": "original"
  },
  {
    "id": "bandido-2",
    "name": "Bandido 2",
    "form": "Bandido",
    "rarity": "N",
    "type": "TEQ",
    "art": "saga1/bandido-2",
    "power": 117,
    "archetype": "ki",
    "signature": "Golpe bandido",
    "ultimate": "Ráfaga del desierto",
    "obtain": "gacha",
    "origin": "original"
  },
  {
    "id": "anciana-carta",
    "name": "Anciana",
    "form": "Carta y ruta",
    "rarity": "R",
    "type": "INT",
    "art": "saga1/anciana-carta",
    "power": 76,
    "archetype": "tanque",
    "signature": "Bastón",
    "ultimate": "Consejo certero",
    "obtain": "gacha",
    "origin": "original"
  },
  {
    "id": "hijo-anciana",
    "name": "Hijo de la Anciana",
    "form": "Ciudad",
    "rarity": "SR",
    "type": "PHY",
    "art": "saga1/hijo-anciana",
    "power": 83,
    "archetype": "apoyo",
    "signature": "Golpe torpe",
    "ultimate": "Ayuda vecinal",
    "obtain": "gacha",
    "origin": "original"
  },
  {
    "id": "humano-ciudad-1",
    "name": "Humano Ciudad 1",
    "form": "Ciudad",
    "rarity": "N",
    "type": "STR",
    "art": "saga1/humano-ciudad-1",
    "power": 90,
    "archetype": "fisico",
    "signature": "Empujón",
    "ultimate": "Grito del mercado",
    "obtain": "gacha",
    "origin": "original"
  },
  {
    "id": "humano-ciudad-2",
    "name": "Humano Ciudad 2",
    "form": "Ciudad",
    "rarity": "R",
    "type": "AGL",
    "art": "saga1/humano-ciudad-2",
    "power": 97,
    "archetype": "veloz",
    "signature": "Empujón",
    "ultimate": "Grito del mercado",
    "obtain": "gacha",
    "origin": "original"
  },
  {
    "id": "luchador-torneo-1",
    "name": "Luchador Torneo 1",
    "form": "Torneo grande",
    "rarity": "SR",
    "type": "TEQ",
    "art": "saga1/luchador-torneo-1",
    "power": 104,
    "archetype": "equilibrado",
    "signature": "Golpe de torneo",
    "ultimate": "Serie del torneo",
    "obtain": "gacha",
    "origin": "original"
  },
  {
    "id": "luchador-torneo-2",
    "name": "Luchador Torneo 2",
    "form": "Torneo grande",
    "rarity": "N",
    "type": "INT",
    "art": "saga1/luchador-torneo-2",
    "power": 111,
    "archetype": "ki",
    "signature": "Técnica veterana",
    "ultimate": "Serie del torneo",
    "obtain": "gacha",
    "origin": "original"
  },
  {
    "id": "luchador-torneo-3",
    "name": "Luchador Torneo 3",
    "form": "Torneo grande",
    "rarity": "R",
    "type": "PHY",
    "art": "saga1/luchador-torneo-3",
    "power": 118,
    "archetype": "tanque",
    "signature": "Patada de torneo",
    "ultimate": "Serie del torneo",
    "obtain": "gacha",
    "origin": "original"
  },
  {
    "id": "publico-torneo",
    "name": "Público Torneo",
    "form": "Público",
    "rarity": "SR",
    "type": "STR",
    "art": "saga1/publico-torneo",
    "power": 77,
    "archetype": "apoyo",
    "signature": "Ánimo",
    "ultimate": "Ovación",
    "obtain": "gacha",
    "origin": "original"
  }
];
export const CARD_MAP = new Map(CARDS.map((c) => [c.id, c]));
export function getCard(id: string): CardDef { const c = CARD_MAP.get(id); if (!c) throw new Error(`Carta desconocida: ${id}`); return c; }
export const SAGA2_CARD_IDS: ReadonlySet<string> = new Set();
export const SAGA3_CARD_IDS: ReadonlySet<string> = new Set();
export const SAGA4_CARD_IDS: ReadonlySet<string> = new Set();
export const SAGA5_CARD_IDS: ReadonlySet<string> = new Set();
export const SAGA6_CARD_IDS: ReadonlySet<string> = new Set();
export const RARITY_ORDER: Rarity[] = ["N", "R", "SR", "SSR", "UR", "LR", "DIVINA"];

/** Sin cartas con arte pendiente: c17-super, buu-flaco y baby verificadas
 *  correctas en juego y jugables. Mecanismo vacío por si una futura carta
 *  necesitara retirarse de superficies jugables. */
export const ART_PENDING_IDS: ReadonlySet<string> = new Set();
export function isArtPending(cardId: string): boolean { return ART_PENDING_IDS.has(cardId); }
export const TYPE_BEATS: Record<CardType, CardType> = {
  STR: "PHY", PHY: "INT", INT: "TEQ", TEQ: "AGL", AGL: "STR",
};
// Ventaja de tipo decisiva y visible: cambiar de luchador por tipo importa.
export function typeMultiplier(atk: CardType, def: CardType): number {
  if (TYPE_BEATS[atk] === def) return 1.65;
  if (TYPE_BEATS[def] === atk) return 0.6;
  return 1;
}

// ---- Stats (7): Vida, Ataque, Defensa, Ataque Ki, Defensa Ki, Velocidad, Ki máximo
export interface Stats { hp: number; atk: number; def: number; kiAtk: number; kiDef: number; spd: number; kiMax: number }
const WEIGHTS: Record<Archetype, Stats> = {
  fisico:     { hp: 1.05, atk: 1.35, def: 1.05, kiAtk: 0.7,  kiDef: 0.85, spd: 1.0,  kiMax: 0.9 },
  ki:         { hp: 0.95, atk: 0.7,  def: 0.85, kiAtk: 1.4,  kiDef: 1.05, spd: 0.95, kiMax: 1.25 },
  equilibrado:{ hp: 1.05, atk: 1.1,  def: 1.0,  kiAtk: 1.1,  kiDef: 1.0,  spd: 1.05, kiMax: 1.05 },
  tanque:     { hp: 1.45, atk: 0.95, def: 1.35, kiAtk: 0.8,  kiDef: 1.3,  spd: 0.7,  kiMax: 0.95 },
  veloz:      { hp: 0.9,  atk: 1.15, def: 0.85, kiAtk: 1.0,  kiDef: 0.85, spd: 1.5,  kiMax: 1.0 },
  apoyo:      { hp: 1.1,  atk: 0.8,  def: 1.05, kiAtk: 1.05, kiDef: 1.15, spd: 1.0,  kiMax: 1.2 },
};
// ---- Rareza mejorable con duplicados (rama distinta al nivel/ataques):
// cada duplicado da XP de rareza; al subir de tier, la rareza efectiva sube
// un escalón (hasta Divina) y las stats mejoran un 9% por tier.
export const RARITY_XP_PER_DUPE = 50;
export const RARITY_TIER_XP = [100, 250, 450, 700, 1000, 1350]; // XP acumulada para tier 1..6
export function rarityTierForXp(xp: number): number {
  let tier = 0;
  for (const need of RARITY_TIER_XP) if (xp >= need) tier += 1;
  return tier;
}
export function effectiveRarity(card: CardDef, rarityTier = 0): Rarity {
  const idx = Math.min(RARITY_ORDER.length - 1, RARITY_ORDER.indexOf(card.rarity) + Math.max(0, rarityTier));
  return RARITY_ORDER[idx] ?? card.rarity;
}
export function maxRarityTier(card: CardDef): number {
  return RARITY_ORDER.length - 1 - RARITY_ORDER.indexOf(card.rarity);
}

export function statsAt(card: CardDef, level: number, rarityTier = 0): Stats {
  const w = WEIGHTS[card.archetype];
  const lvl = 1 + (Math.min(200, Math.max(1, level)) - 1) * 0.042;
  const rarityBoost = 1 + Math.min(6, Math.max(0, rarityTier)) * 0.09;
  const p = card.power * lvl * rarityBoost;
  return {
    hp: Math.round(p * 16 * w.hp),
    atk: Math.round(p * 1.55 * w.atk),
    def: Math.round(p * 1.35 * w.def),
    kiAtk: Math.round(p * 1.55 * w.kiAtk),
    kiDef: Math.round(p * 1.35 * w.kiDef),
    spd: Math.round(p * 1.15 * w.spd),
    kiMax: Math.round(60 + p * 0.55 * w.kiMax),
  };
}
export function xpForLevel(level: number): number {
  return Math.round(80 * Math.pow(level, 1.55));
}

// ---- Ataques: aprende cada 5 niveles hasta 100, luego cada 10. Máx 200.
export type MoveKind = "fisico" | "ki" | "apoyo";
export interface MoveDef {
  id: string; name: string; kind: MoveKind; power: number;
  kiCost: number; accuracy: number; learnLevel: number;
  effect?: "curar" | "subirAtaque" | "subirDefensa" | "bajarDefensa" | "bajarVelocidad" | "cargarKi" | "aturdir" | "drenar";
}
export const LEARN_LEVELS = [1, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100, 110, 120, 130, 140, 150, 160, 170, 180, 190, 200];

// Apoyo: técnicas básicas canónicas de control del Ki (no nombres
// inventados por personaje). El resto de huecos de daño sale de la familia
// de técnicas propias de cada personaje (FAMILIES), nunca de un pool
// genérico compartido.
const SUPPORT: [string, NonNullable<MoveDef["effect"]>][] = [
  ["Cargar Ki", "cargarKi"], ["Barrera de Ki", "subirDefensa"], ["Aumento de Poder", "subirAtaque"],
  ["Curación", "curar"], ["Onda de Choque", "bajarDefensa"], ["Zanzoken", "bajarVelocidad"],
  ["Kiai", "aturdir"], ["Absorción de Energía", "drenar"],
];

// Técnicas originales de cada personaje (manga/anime/películas/juegos),
// con el nombre asentado en España: nombres propios japoneses cuando es
// así como se conocen aquí (Kamehameha, Genkidama, Makankosappo, Masenko,
// Kienzan, Taiyoken, Kikoho, Kaio-ken, Hakai) y traducción asentada en
// doblaje/juegos de España cuando existe (Cañón Galick, Ataque Big Bang,
// Destello Final, Ataque Ardiente, Rayo Mortal, Bola Mortal, Supernova,
// Cañón Borrador, Cañón Salvaje de Shallot/Giblet en Legends, etc.).
// Villanos reales igual: nada inventado para ellos. Solo los personajes
// inventados conservan algún ataque propio, mezclado con técnicas
// canónicas según raza/linaje. El learnset recorre esta lista en orden y
// al agotarla repite con calificativo (perfeccionado, definitivo...),
// así ningún hueco de daño cae en un nombre genérico inventado.
const FAMILIES: [string, string[]][] = [
  ["shion", ["Pu\u00f1o de supervivencia", "Onda Saiyan", "Onda de Ki", "Golpe de Ki", "Ráfaga de Ki"]],
  ["shara", ["Golpe preciso", "Onda de Ren", "Onda de Ki", "Golpe de Ki", "Ráfaga de Ki"]],
  ["glacier", ["Rayo imperial", "Exterminio Glacial", "Onda de Ki", "Golpe de Ki", "Ráfaga de Ki"]],
  ["daikon", ["Embate del General", "Onda Conquistadora", "Onda de Ki", "Golpe de Ki", "Ráfaga de Ki"]],
  ["daikon-vagabundo", ["Golpe d\u00e9bil", "\u00daltimo aliento", "Onda de Ki", "Golpe de Ki", "Ráfaga de Ki"]],
  ["ren", ["Palma del dojo", "T\u00e9cnica de Ren", "Onda de Ki", "Golpe de Ki", "Ráfaga de Ki"]],
  ["ryo", ["Patada competitiva", "Serie de Ryo", "Onda de Ki", "Golpe de Ki", "Ráfaga de Ki"]],
  ["akira", ["Golpe de Akira", "Serie de Akira", "Onda de Ki", "Golpe de Ki", "Ráfaga de Ki"]],
  ["genbu", ["Palma Tortuga", "Onda Tortuga", "Onda de Ki", "Golpe de Ki", "Ráfaga de Ki"]],
  ["zargon", ["Corte elegante", "Orden de exterminio", "Onda de Ki", "Golpe de Ki", "Ráfaga de Ki"]],
  ["bruk", ["Pu\u00f1etazo de roca", "Avalancha Bruk", "Onda de Ki", "Golpe de Ki", "Ráfaga de Ki"]],
  ["vex", ["Cuchillas de ki", "Danza de Vex", "Onda de Ki", "Golpe de Ki", "Ráfaga de Ki"]],
  ["mira", ["Pulso ps\u00edquico", "Lectura total", "Onda de Ki", "Golpe de Ki", "Ráfaga de Ki"]],
  ["explorador1", ["R\u00e1faga rastreadora", "Se\u00f1al imperial", "Onda de Ki", "Golpe de Ki", "Ráfaga de Ki"]],
  ["explorador2", ["Pu\u00f1o cargado", "Embate imperial", "Onda de Ki", "Golpe de Ki", "Ráfaga de Ki"]],
  ["legendario", ["Pu\u00f1o Legendario", "Furia Legendaria", "Onda de Ki", "Golpe de Ki", "Ráfaga de Ki"]],
  ["soldado-imperial-1", ["R\u00e1faga imperial", "Fuego de cobertura", "Onda de Ki", "Golpe de Ki", "Ráfaga de Ki"]],
  ["soldado-imperial-2", ["R\u00e1faga imperial", "Fuego de cobertura", "Onda de Ki", "Golpe de Ki", "Ráfaga de Ki"]],
  ["soldado-imperial-3", ["Golpe m\u00faltiple", "Fuego de cobertura", "Onda de Ki", "Golpe de Ki", "Ráfaga de Ki"]],
  ["guardia-glacier-1", ["Lanza de cristal", "Guardia imperial", "Onda de Ki", "Golpe de Ki", "Ráfaga de Ki"]],
  ["guardia-glacier-2", ["Golpe de guardia", "Guardia imperial", "Onda de Ki", "Golpe de Ki", "Ráfaga de Ki"]],
  ["monstruo-herido", ["Zarpa salvaje", "Embestida", "Onda de Ki", "Golpe de Ki", "Ráfaga de Ki"]],
  ["luchador-tramposo", ["Polvo en la faja", "Trampa sucia", "Onda de Ki", "Golpe de Ki", "Ráfaga de Ki"]],
  ["aldeano-pueblo", ["Golpe asustado", "Grito de ayuda", "Onda de Ki", "Golpe de Ki", "Ráfaga de Ki"]],
  ["luchador-local-1", ["Agarre local", "Embate local", "Onda de Ki", "Golpe de Ki", "Ráfaga de Ki"]],
  ["luchador-local-2", ["Patada r\u00e1pida", "Serie local", "Onda de Ki", "Golpe de Ki", "Ráfaga de Ki"]],
  ["bandido-1", ["Disparo de contrabando", "R\u00e1faga del desierto", "Onda de Ki", "Golpe de Ki", "Ráfaga de Ki"]],
  ["bandido-2", ["Golpe bandido", "R\u00e1faga del desierto", "Onda de Ki", "Golpe de Ki", "Ráfaga de Ki"]],
  ["anciana-carta", ["Bast\u00f3n", "Consejo certero", "Onda de Ki", "Golpe de Ki", "Ráfaga de Ki"]],
  ["hijo-anciana", ["Golpe torpe", "Ayuda vecinal", "Onda de Ki", "Golpe de Ki", "Ráfaga de Ki"]],
  ["humano-ciudad-1", ["Empuj\u00f3n", "Grito del mercado", "Onda de Ki", "Golpe de Ki", "Ráfaga de Ki"]],
  ["humano-ciudad-2", ["Empuj\u00f3n", "Grito del mercado", "Onda de Ki", "Golpe de Ki", "Ráfaga de Ki"]],
  ["luchador-torneo-1", ["Golpe de torneo", "Serie del torneo", "Onda de Ki", "Golpe de Ki", "Ráfaga de Ki"]],
  ["luchador-torneo-2", ["T\u00e9cnica veterana", "Serie del torneo", "Onda de Ki", "Golpe de Ki", "Ráfaga de Ki"]],
  ["luchador-torneo-3", ["Patada de torneo", "Serie del torneo", "Onda de Ki", "Golpe de Ki", "Ráfaga de Ki"]],
  ["publico-torneo", ["\u00c1nimo", "Ovaci\u00f3n", "Onda de Ki", "Golpe de Ki", "Ráfaga de Ki"]],
];
export function signatureFamily(card: CardDef): string[] {
  const match = [...FAMILIES].sort((a, b) => b[0].length - a[0].length)
    .find(([prefix]) => card.id.startsWith(prefix));
  return match ? match[1] : [card.signature];
}
const SIGNATURE_LEVELS = [5, 15, 25, 40, 50, 65, 80, 100, 130, 160, 200];

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return Math.abs(h);
}

// Nombres únicos por carta: cuando una familia de ataques propios se agota,
// el siguiente nivel sube el calificativo (perfeccionado → definitivo →
// supremo…) en vez de repetir el mismo nombre o apilar «perfeccionado
// perfeccionado». Solo cambia el nombre: id, nivel, tipo, potencia, coste,
// precisión y efecto quedan como estaban.
const MOVE_QUALIFIERS: [string, string, string, string][] = [
  ["perfeccionado", "perfeccionada", "perfeccionados", "perfeccionadas"],
  ["definitivo", "definitiva", "definitivos", "definitivas"],
  ["supremo", "suprema", "supremos", "supremas"],
  ["legendario", "legendaria", "legendarios", "legendarias"],
  ["absoluto", "absoluta", "absolutos", "absolutas"],
  ["trascendido", "trascendida", "trascendidos", "trascendidas"],
  ["divino", "divina", "divinos", "divinas"],
  ["eterno", "eterna", "eternos", "eternas"],
  ["infinito", "infinita", "infinitos", "infinitas"],
  ["cósmico", "cósmica", "cósmicos", "cósmicas"],
  ["universal", "universal", "universales", "universales"],
  ["omnipotente", "omnipotente", "omnipotentes", "omnipotentes"],
];
// Solo estos calificativos se sustituyen al progresar; los que forman parte
// del nombre canónico (Hoja Divina, Borrado Universal, Blue Dark Absoluto,
// Destello Final) se conservan y el calificativo se añade detrás.
const QUALIFIER_PATTERN =
  "perfeccionad[oa]s?|perfect[oa]s?|definitiv[oa]s?|suprem[oa]s?|legendari[oa]s?"
  + "|trascendid[oa]s?";

function qualifierStage(word: string): number {
  const w = word.toLowerCase();
  if (w.startsWith("perfeccionad") || w.startsWith("perfect")) return 0;
  if (w.startsWith("definitiv") || w.startsWith("final")) return 1;
  if (w.startsWith("suprem")) return 2;
  if (w.startsWith("legendari")) return 3;
  if (w.startsWith("absolut")) return 4;
  if (w.startsWith("trascendid")) return 5;
  if (w.startsWith("divin")) return 6;
  if (w.startsWith("etern")) return 7;
  if (w.startsWith("infinit")) return 8;
  if (w.startsWith("cósmic")) return 9;
  if (w.startsWith("universal")) return 10;
  return 11;
}

/** Índice género/número para el calificativo: 0 masc. sing., 1 fem. sing.,
 *  2 masc. plural, 3 fem. plural. */
function qualifierIndex(core: string, qualifier?: string): number {
  const q = qualifier?.toLowerCase();
  if (q?.endsWith("as")) return 3;
  if (q?.endsWith("os")) return 2;
  if (q?.endsWith("a")) return 1;
  if (q?.endsWith("o")) return 0;
  const first = core.toLowerCase().split(/\s+/)[0] ?? "";
  if (["kamehameha", "planeta", "caos", "plan", "omega", "final", "ultra"].includes(first)) return 0;
  if (first.endsWith("as")) return 3;
  if (first.endsWith("os")) return 2;
  if (/(ción|sión|dad|tud)$/.test(first)) return 1;
  if (["luz", "orden", "goma", "venganza", "explosión", "destrucción", "supernova",
    "ráfaga", "onda", "barrera", "magia", "furia", "energía", "garra", "ayuda",
    "llama", "niebla", "voz", "raíz", "luz", "carrera", "retirada", "mirada", "carga", "presión", "congelación", "electricidad", "esfera", "bola", "alma",
    "artillería", "cúpula", "guadaña", "hoz", "jaula", "danza", "andanada",
    "jabalina", "catástrofe", "telequinesis", "granada", "prisión", "volea",
    "aura", "mirada", "genkidama"].includes(first)) return 1;
  if (first.endsWith("a")) return 1;
  return 0;
}

/** Nombre siguiente de la progresión a partir de `base`, sin repetir ninguno
 *  de `used`: sustituye el calificativo que ya traiga por el siguiente
 *  (nunca «perfeccionado perfeccionado») o lo añade si no trae. */
function progressedMoveName(base: string, steps: number, used: Set<string>): string {
  const middle = base.match(new RegExp(`^(.*) (${QUALIFIER_PATTERN}) ((?:de|del) .+)$`, "i"));
  const trailing = middle ? null : base.match(new RegExp(`^(.*) (${QUALIFIER_PATTERN})$`, "i"));
  // Sin calificativo previo, el complemento va tras el calificativo nuevo:
  // «Patada Giratoria definitiva de Yuna», nunca «...de Yuna definitiva».
  const possessive = !middle && !trailing ? base.match(/^(.+?) ((?:de|del) .+)$/i) : null;
  const core = middle?.[1] ?? trailing?.[1] ?? possessive?.[1] ?? base;
  const suffix = middle ? ` ${middle[3]}` : possessive ? ` ${possessive[2]}` : "";
  const existing = middle?.[2] ?? trailing?.[2];
  const startStage = (existing ? qualifierStage(existing) + 1 : 0) + steps;
  const gender = qualifierIndex(core, existing);
  for (let stage = startStage; ; stage++) {
    const qualifier = MOVE_QUALIFIERS[Math.min(stage, MOVE_QUALIFIERS.length - 1)]![gender]!;
    const candidate = `${core} ${qualifier}${suffix}`;
    if (!used.has(candidate)) return candidate;
    if (stage >= MOVE_QUALIFIERS.length - 1) return `${candidate} ${stage}`;
  }
}

export function learnset(card: CardDef): MoveDef[] {
  const h = hash(card.id);
  const family = signatureFamily(card);
  const usedNames = new Set<string>();
  let damageIdx = 0;
  return LEARN_LEVELS.map((lvl, i) => {
    const tier = i; // 0..30
    const sigIdx = SIGNATURE_LEVELS.indexOf(lvl);
    const isSignature = sigIdx >= 0;
    const supportEvery = card.archetype === "apoyo" ? 3 : 5;
    if (!isSignature && i > 0 && i % supportEvery === supportEvery - 1) {
      const [baseName, effect] = SUPPORT[(h + i) % SUPPORT.length] ?? SUPPORT[0]!;
      const name = usedNames.has(baseName)
        ? progressedMoveName(baseName, 0, usedNames) : baseName;
      usedNames.add(name);
      return {
        id: `${card.id}-m${lvl}`, name, kind: "apoyo" as const, power: effect === "curar" ? 22 + tier : 0,
        kiCost: 8 + tier, accuracy: 100, learnLevel: lvl, effect,
      };
    }
    const kiKind = card.archetype === "ki" || (card.archetype !== "fisico" && (h + i) % 2 === 0);
    // Todo hueco de daño sale de las técnicas propias del personaje, en
    // orden; al agotarse la lista se repite con calificativo creciente
    // (perfeccionado -> definitivo -> supremo...). Sin pool genérico: un
    // personaje real nunca aprende un ataque inventado. El id sigue siendo
    // carta-m<nivel>, así que las partidas guardadas no se rompen.
    const baseName = family[damageIdx % family.length] ?? card.signature;
    const cycle = Math.floor(damageIdx / family.length);
    damageIdx += 1;
    let name: string;
    if (cycle === 0 && !usedNames.has(baseName)) {
      name = baseName;
    } else {
      name = progressedMoveName(baseName, Math.max(0, cycle - 1), usedNames);
    }
    usedNames.add(name);
    const power = Math.round((34 + tier * 7.5) * (isSignature ? 1.45 : 1));
    return {
      id: `${card.id}-m${lvl}`, name, kind: kiKind ? "ki" as const : "fisico" as const,
      power, kiCost: Math.round(6 + tier * 2.6 + (isSignature ? 14 : 0)),
      accuracy: isSignature ? 92 : 96, learnLevel: lvl,
    };
  });
}
export function learnedMoves(card: CardDef, level: number): MoveDef[] {
  return learnset(card).filter((m) => m.learnLevel <= level);
}
export function defaultEquipped(card: CardDef, level: number): string[] {
  const learned = learnedMoves(card, level);
  const dmg = learned.filter((m) => m.kind !== "apoyo").slice(-3);
  const sup = learned.filter((m) => m.kind === "apoyo").slice(-1);
  const picked = [...dmg, ...sup].map((m) => m.id);
  for (const m of [...learned].reverse()) {
    if (picked.length >= 4) break;
    if (!picked.includes(m.id)) picked.push(m.id);
  }
  return picked.slice(0, 4);
}
export function ultimateMove(card: CardDef): MoveDef {
  // Si el ultimate se llama igual que un ataque aprendido de la misma carta,
  // se distingue como su versión máxima para que ningún nombre se repita.
  const usedNames = new Set(learnset(card).map((m) => m.name));
  let name = card.ultimate;
  if (usedNames.has(name)) {
    const maximo = ["máximo", "máxima", "máximos", "máximas"][qualifierIndex(name)]!;
    const possessive = name.match(/^(.+?) ((?:de|del) .+)$/i);
    name = possessive ? `${possessive[1]} ${maximo} ${possessive[2]}` : `${name} ${maximo}`;
    if (usedNames.has(name)) name = progressedMoveName(name, 0, usedNames);
  }
  return {
    id: `${card.id}-ultimate`, name, kind: card.archetype === "fisico" ? "fisico" : "ki",
    power: 440, kiCost: 0, accuracy: 100, learnLevel: 1,
  };
}

// ---- Banners gacha
export interface Banner {
  id: string; name: string; desc: string; cost1: number; cost10: number;
  pool: (c: CardDef) => boolean; rates: [Rarity, number][];
  lockedUntilStory?: number; lockedUntilSaga?: 1 | 2 | 3 | 4 | 5 | 6;
}
export function isBannerLocked(banner: Banner, storyChapter: number): boolean {
  return !!banner.lockedUntilStory && storyChapter < banner.lockedUntilStory;
}
export function bannerLockProgress(banner: Banner, storyChapter: number): [number, number] {
  const total = banner.lockedUntilStory ?? 22;
  return [Math.min(storyChapter, total), total];
}
export function bannerDescription(banner: Banner, _storyChapter: number): string { return banner.desc; }
export function bannerLockMessage(banner: Banner, storyChapter: number): string {
  const [done, total] = bannerLockProgress(banner, storyChapter);
  return `El banner ${banner.name} está bloqueado: completa la Saga 1 entera para desbloquearlo. Llevas ${done}/${total} capítulos.`;
}
const BASE_RATES: [Rarity, number][] = [["N", 28], ["R", 30], ["SR", 24], ["SSR", 11], ["UR", 5], ["LR", 1.5], ["DIVINA", 0.5]];
export const BANNERS: Banner[] = [
  { id: "saga1", name: "Saga 1 · El último saiyan", desc: "Personajes de la Saga 1: Shara, Ryo, Akira, Ren, Genbu, el escuadrón de Glacier y todos los demás. Shion y su forma Legendaria se consiguen en la historia.", cost1: 10, cost10: 100, pool: (c) => c.obtain === "gacha", rates: BASE_RATES },
  { id: "escuadron", name: "Escuadrón de Glacier", desc: "Zargon, Bruk, Vex, Mira, exploradores y guardias del imperio de Glacier.", cost1: 10, cost10: 100, pool: (c) => ["zargon","bruk","vex","mira","explorador1","explorador2","soldado-imperial-1","soldado-imperial-2","soldado-imperial-3","guardia-glacier-1","guardia-glacier-2"].includes(c.id), rates: [["R", 35], ["SR", 35], ["SSR", 20], ["UR", 10]] },
  { id: "leyenda", name: "La Última Leyenda", desc: "Probabilidades altas de SSR, UR y DIVINA con los personajes principales y secundarios de la Saga 1. Se desbloquea al completar la Saga 1.", cost1: 10, cost10: 100, pool: (c) => c.obtain === "gacha" && ["SSR","UR","LR","DIVINA"].includes(c.rarity), rates: [["SSR", 62], ["UR", 30], ["DIVINA", 8]], lockedUntilStory: 22, lockedUntilSaga: 1 },
];
export function bannerPoolForGender(banner: Banner, _gender: HeroGender, _storyChapter = 0): CardDef[] {
  return CARDS.filter((c) => banner.pool(c));
}
export function leagueFor(points: number, _gender?: "chico" | "chica"): string {
  if (points >= 2600) return "Leyenda";
  if (points >= 2200) return "Diamante";
  if (points >= 1850) return "Platino";
  if (points >= 1550) return "Oro";
  if (points >= 1300) return "Plata";
  if (points >= 1100) return "Bronce";
  return "Novato";
}
export function seasonKey(d = new Date()): string {
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
}
