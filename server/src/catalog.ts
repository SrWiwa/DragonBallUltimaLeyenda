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
  // Shion es la carta canónica: ids antiguos hero-m<nivel> se normalizan a
  // shion-m<nivel>. Nunca al revés: hero-* no existe en el catálogo y esos
  // ids se veían tal cual como nombre de ataque (hero-M1, hero-M5).
  const mapMove = (id: string) => id.startsWith("hero-")
    ? `shion-${id.slice("hero-".length)}` : id;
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
    "ultimate": "Corazón Saiyan: Onda Final",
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
    "signature": "Palma precisa de Ren",
    "ultimate": "Danza Final de Shara",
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
    "signature": "Rayo imperial de Glacier",
    "ultimate": "Supernova del Emperador Glacier",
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
    "ultimate": "Juicio del General Saiyan",
    "obtain": "gacha",
    "origin": "original"
  },
  {
    "id": "daikon-vagabundo",
    "name": "Daikon",
    "form": "Prisionero",
    "rarity": "SR",
    "type": "PHY",
    "art": "saga1/daikon-vagabundo",
    "power": 105,
    "archetype": "apoyo",
    "signature": "Golpe débil del prisionero",
    "ultimate": "Último Aliento por Shion",
    "obtain": "gacha",
    "origin": "original"
  },
  {
    "id": "ren",
    "name": "Ren",
    "form": "Maestro",
    "rarity": "SSR",
    "type": "TEQ",
    "art": "saga1/ren",
    "power": 145,
    "archetype": "equilibrado",
    "signature": "Palma del dojo de Ren",
    "ultimate": "Lección Final del Maestro Ren",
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
    "signature": "Patada competitiva de Ryo",
    "ultimate": "Asalto Orgulloso de Ryo",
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
    "signature": "Golpe cruzado de Akira",
    "ultimate": "Torbellino de Akira",
    "obtain": "gacha",
    "origin": "original"
  },
  {
    "id": "genbu",
    "name": "Genbu",
    "form": "Maestro · Escuela Tortuga",
    "rarity": "LR",
    "type": "TEQ",
    "art": "saga1/genbu",
    "power": 172,
    "archetype": "tanque",
    "signature": "Palma Tortuga de Genbu",
    "ultimate": "Onda Tortuga Ancestral",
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
    "signature": "Corte elegante de Zargon",
    "ultimate": "Sentencia del Estratega Zargon",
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
    "signature": "Puñetazo de roca de Bruk",
    "ultimate": "Avalancha Viviente de Bruk",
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
    "signature": "Cuchillas de ki de Vex",
    "ultimate": "Mil Cortes de Vex",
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
    "signature": "Pulso psíquico de Mira",
    "ultimate": "Mente que Todo lo Ve",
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
    "ultimate": "Señal de Exterminio Imperial",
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
    "signature": "Puño cargado del explorador",
    "ultimate": "Impacto del Explorador Imperial",
    "obtain": "gacha",
    "origin": "original"
  },
  {
    "id": "legendario",
    "name": "Shion",
    "form": "Super Saiyan Legendario",
    "rarity": "DIVINA",
    "type": "STR",
    "art": "saga1/legendario",
    "power": 238,
    "archetype": "fisico",
    "signature": "Puño Legendario",
    "ultimate": "Furia del Super Saiyan Legendario",
    "transformTo": "shion-ssjl-controlado",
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
    "signature": "Ráfaga de vanguardia",
    "ultimate": "Asalto de Vanguardia Imperial",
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
    "signature": "Mordida reptiliana",
    "ultimate": "Caza Reptiliana Imperial",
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
    "signature": "Golpe cuádruple insectoide",
    "ultimate": "Tormenta de Cuatro Brazos",
    "obtain": "gacha",
    "origin": "original"
  },
  {
    "id": "guardia-glacier-1",
    "name": "Guardia Glacier 1",
    "form": "Imperio de Glacier",
    "rarity": "R",
    "type": "PHY",
    "art": "saga1/guardia-glacier-1",
    "power": 109,
    "archetype": "veloz",
    "signature": "Lanza de cristal",
    "ultimate": "Juicio de la Guardia de Cristal",
    "obtain": "gacha",
    "origin": "original"
  },
  {
    "id": "guardia-glacier-2",
    "name": "Guardia Glacier 2",
    "form": "Imperio de Glacier",
    "rarity": "SR",
    "type": "STR",
    "art": "saga1/guardia-glacier-2",
    "power": 116,
    "archetype": "equilibrado",
    "signature": "Garra helada de guardia",
    "ultimate": "Defensa Absoluta de la Base de Glacier",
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
    "signature": "Zarpa salvaje herida",
    "ultimate": "Furia de la Bestia Herida",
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
    "signature": "Polvo cegador de la faja",
    "ultimate": "Trampa Sucia del Torneo Local",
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
    "signature": "Golpe asustado del aldeano",
    "ultimate": "El Pueblo se Defiende",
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
    "signature": "Agarre local corpulento",
    "ultimate": "Abrazo del Campeón Local",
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
    "signature": "Patada rápida local",
    "ultimate": "Torbellino del Luchador Local",
    "obtain": "gacha",
    "origin": "original"
  },
  {
    "id": "bandido-1",
    "name": "Bandido 1",
    "form": "Desierto",
    "rarity": "SR",
    "type": "AGL",
    "art": "saga1/bandido-1",
    "power": 110,
    "archetype": "equilibrado",
    "signature": "Disparo de contrabando",
    "ultimate": "Emboscada del Desierto",
    "obtain": "gacha",
    "origin": "original"
  },
  {
    "id": "bandido-2",
    "name": "Bandido 2",
    "form": "Desierto",
    "rarity": "N",
    "type": "TEQ",
    "art": "saga1/bandido-2",
    "power": 117,
    "archetype": "ki",
    "signature": "Golpe del pañuelo rojo",
    "ultimate": "Asalto del Pañuelo Rojo",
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
    "signature": "Bastón certero de la anciana",
    "ultimate": "Sabiduría de la Anciana de la Carta",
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
    "signature": "Golpe torpe del hijo",
    "ultimate": "Todos los Vecinos a Una",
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
    "signature": "Empujón de mercado",
    "ultimate": "Avalancha del Mercado",
    "obtain": "gacha",
    "origin": "original"
  },
  {
    "id": "humano-ciudad-2",
    "name": "Humana Ciudad 2",
    "form": "Ciudad",
    "rarity": "R",
    "type": "AGL",
    "art": "saga1/humano-ciudad-2",
    "power": 97,
    "archetype": "veloz",
    "signature": "Golpe de vendedora",
    "ultimate": "Furia de la Vendedora del Mercado",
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
    "signature": "Golpe del Torneo Grande",
    "ultimate": "Puño del Torneo Grande",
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
    "signature": "Técnica veterana de torneo",
    "ultimate": "Lección del Veterano del Torneo",
    "obtain": "gacha",
    "origin": "original"
  },
  {
    "id": "luchador-torneo-3",
    "name": "Luchadora Torneo 3",
    "form": "Torneo grande",
    "rarity": "R",
    "type": "PHY",
    "art": "saga1/luchador-torneo-3",
    "power": 118,
    "archetype": "tanque",
    "signature": "Patada de la luchadora",
    "ultimate": "Danza Final de la Luchadora",
    "obtain": "gacha",
    "origin": "original"
  },
  {
    "id": "publico-torneo",
    "name": "Público Torneo",
    "form": "Torneo grande",
    "rarity": "SR",
    "type": "STR",
    "art": "saga1/publico-torneo",
    "power": 77,
    "archetype": "apoyo",
    "signature": "Empujón de grada",
    "ultimate": "La Grada Entera Ruge",
    "obtain": "gacha",
    "origin": "original"
  },
{
  "id": "daikon-libre",
  "name": "Daikon",
  "form": "Libre",
  "rarity": "UR",
  "type": "STR",
  "art": "saga2/daikon-libre",
  "power": 170,
  "archetype": "fisico",
  "signature": "Puño del general libre",
  "ultimate": "Última orden de Daikon: Onda por Shion",
  "obtain": "story",
  "origin": "original",
  "transformTo": "daikon-rejuvenecido"
},
{
  "id": "daikon-rejuvenecido",
  "name": "Daikon",
  "form": "Rejuvenecido",
  "rarity": "LR",
  "type": "STR",
  "art": "saga2/daikon-rejuvenecido",
  "power": 210,
  "archetype": "equilibrado",
  "signature": "Embate rejuvenecido",
  "ultimate": "Juicio del General Rejuvenecido",
  "obtain": "story",
  "origin": "original"
},
{
  "id": "rey-carmesi",
  "name": "Rey Carmesí",
  "form": "Ejército Carmesí",
  "rarity": "UR",
  "type": "INT",
  "art": "saga2/rey-carmesi",
  "power": 175,
  "archetype": "ki",
  "signature": "Decreto carmesí",
  "ultimate": "Deseo del Rey: Dominio Carmesí sobre la Tierra",
  "obtain": "gacha",
  "origin": "original"
},
{
  "id": "coronel-escarlata",
  "name": "Coronel Escarlata",
  "form": "Ejército Carmesí",
  "rarity": "SSR",
  "type": "STR",
  "art": "saga2/coronel-escarlata",
  "power": 160,
  "archetype": "fisico",
  "signature": "Ráfaga escarlata",
  "ultimate": "Asalto Final del Coronel Escarlata",
  "obtain": "gacha",
  "origin": "original"
},
{
  "id": "capitana-rubi",
  "name": "Capitana Rubí",
  "form": "Ejército Carmesí",
  "rarity": "SSR",
  "type": "AGL",
  "art": "saga2/capitana-rubi",
  "power": 158,
  "archetype": "veloz",
  "signature": "Onda rubí",
  "ultimate": "Duelo Limpio de la Capitana Rubí",
  "obtain": "gacha",
  "origin": "original"
},
{
  "id": "teniente-granate",
  "name": "Teniente Granate",
  "form": "Ejército Carmesí",
  "rarity": "SR",
  "type": "PHY",
  "art": "saga2/teniente-granate",
  "power": 140,
  "archetype": "tanque",
  "signature": "Puño granate",
  "ultimate": "Emboscada del Teniente Granate",
  "obtain": "gacha",
  "origin": "original"
},
{
  "id": "sargento-carmin",
  "name": "Sargento Carmín",
  "form": "Ejército Carmesí",
  "rarity": "SR",
  "type": "AGL",
  "art": "saga2/sargento-carmin",
  "power": 135,
  "archetype": "veloz",
  "signature": "Serie del sargento",
  "ultimate": "Carga del Sargento Carmín",
  "obtain": "gacha",
  "origin": "original"
},
{
  "id": "doctor-oxido",
  "name": "Doctor Óxido",
  "form": "Científico",
  "rarity": "SSR",
  "type": "INT",
  "art": "saga2/doctor-oxido",
  "power": 150,
  "archetype": "ki",
  "signature": "Esfera corrosiva",
  "ultimate": "Proyecto Cero del Doctor Óxido",
  "obtain": "gacha",
  "origin": "original"
},
{
  "id": "naril",
  "name": "Naril",
  "form": "Dios namekiano",
  "rarity": "LR",
  "type": "TEQ",
  "art": "saga2/naril",
  "power": 220,
  "archetype": "apoyo",
  "signature": "Onda de Naril",
  "ultimate": "Juicio Sereno de Naril, Creador de las Bolas",
  "obtain": "story",
  "origin": "original"
},
{
  "id": "androide-a7",
  "name": "Androide A-7",
  "form": "Serie A",
  "rarity": "UR",
  "type": "AGL",
  "art": "saga2/androide-a7",
  "power": 185,
  "archetype": "veloz",
  "signature": "Rayo silencioso",
  "ultimate": "Ejecución Silenciosa de A-7",
  "obtain": "gacha",
  "origin": "original"
},
{
  "id": "androide-a8",
  "name": "Androide A-8",
  "form": "Serie A",
  "rarity": "UR",
  "type": "TEQ",
  "art": "saga2/androide-a8",
  "power": 188,
  "archetype": "equilibrado",
  "signature": "Onda del abrigo carmesí",
  "ultimate": "Danza Fría de A-8",
  "obtain": "gacha",
  "origin": "original"
},
{
  "id": "androide-a9",
  "name": "Androide A-9",
  "form": "Serie A",
  "rarity": "UR",
  "type": "PHY",
  "art": "saga2/androide-a9",
  "power": 190,
  "archetype": "tanque",
  "signature": "Puño de demolición",
  "ultimate": "Aplastamiento Total de A-9",
  "obtain": "gacha",
  "origin": "original"
},
{
  "id": "androide-cero",
  "name": "Androide Cero",
  "form": "Androide perfecto",
  "rarity": "DIVINA",
  "type": "INT",
  "art": "saga2/androide-cero",
  "power": 245,
  "archetype": "equilibrado",
  "signature": "Esfera Cero",
  "ultimate": "Disparo Final del Androide Cero",
  "obtain": "story",
  "origin": "original"
},
{
  "id": "shenron",
  "name": "Shenron",
  "form": "Dragón de las Bolas",
  "rarity": "DIVINA",
  "type": "TEQ",
  "art": "saga2/shenron",
  "power": 240,
  "archetype": "ki",
  "signature": "Aliento de Shenron",
  "ultimate": "Deseo Concedido: Furia de Shenron",
  "obtain": "story",
  "origin": "original"
},
{
  "id": "shion-ssjl-controlado",
  "name": "Shion",
  "form": "SSJL Controlado",
  "rarity": "DIVINA",
  "type": "STR",
  "art": "saga2/shion-ssjl-controlado",
  "power": 255,
  "archetype": "equilibrado",
  "signature": "Esfera verde dominada",
  "ultimate": "Super Saiyan Legendario Controlado: Onda por Ryo y Akira",
  "obtain": "story",
  "origin": "original"
},
{
  "id": "patron-de-barco",
  "name": "Patrón de barco",
  "form": "Pueblo pesquero",
  "rarity": "R",
  "type": "PHY",
  "art": "saga2/patron-de-barco",
  "power": 90,
  "archetype": "apoyo",
  "signature": "Cuerda de amarre látigo",
  "ultimate": "Tormenta del Patrón de Barco",
  "obtain": "gacha",
  "origin": "original"
},
{
  "id": "monje-guardian",
  "name": "Monje Guardián",
  "form": "Templo de la montaña",
  "rarity": "SR",
  "type": "TEQ",
  "art": "saga2/monje-guardian",
  "power": 130,
  "archetype": "equilibrado",
  "signature": "Palma del templo",
  "ultimate": "Puño Sagrado del Monje Guardián",
  "obtain": "gacha",
  "origin": "original"
},
{
  "id": "soldado-carmesi",
  "name": "Soldado Carmesí",
  "form": "Ejército Carmesí",
  "rarity": "R",
  "type": "STR",
  "art": "saga2/soldado-carmesi",
  "power": 105,
  "archetype": "fisico",
  "signature": "Ráfaga carmesí",
  "ultimate": "Oleada del Soldado Carmesí",
  "obtain": "gacha",
  "origin": "original"
},
{
  "id": "militar-carmesi",
  "name": "Militar Carmesí",
  "form": "Ejército Carmesí",
  "rarity": "SR",
  "type": "INT",
  "art": "saga2/militar-carmesi",
  "power": 145,
  "archetype": "equilibrado",
  "signature": "Cañón de mando",
  "ultimate": "Orden Final del Militar Carmesí",
  "obtain": "gacha",
  "origin": "original"
},
{
  "id": "shion-adulto",
  "name": "Shion",
  "form": "Adulto",
  "rarity": "UR",
  "type": "STR",
  "art": "saga3/shion-adulto",
  "power": 230,
  "archetype": "equilibrado",
  "signature": "Puño de la Escuela Tortuga Saiyan",
  "ultimate": "Corazón Adulto: Onda de la Escuela",
  "obtain": "story",
  "origin": "original",
  "transformTo": "shion-ssjl1-adulto"
},
{
  "id": "shara-adulta",
  "name": "Shara",
  "form": "Adulta",
  "rarity": "UR",
  "type": "AGL",
  "art": "saga3/shara-adulta",
  "power": 228,
  "archetype": "veloz",
  "signature": "Palma precisa adulta",
  "ultimate": "Danza Adulta de Shara",
  "obtain": "story",
  "origin": "original",
  "transformTo": "shara-ssj"
},
{
  "id": "ryo-adulto",
  "name": "Ryo",
  "form": "Adulto",
  "rarity": "SSR",
  "type": "STR",
  "art": "saga3/ryo-adulto",
  "power": 205,
  "archetype": "fisico",
  "signature": "Paso de la Tortuga: primer paso",
  "ultimate": "Paso de la Tortuga: caparazón roto",
  "obtain": "story",
  "origin": "original"
},
{
  "id": "akira-adulto",
  "name": "Akira",
  "form": "Adulto",
  "rarity": "SSR",
  "type": "AGL",
  "art": "saga3/akira-adulto",
  "power": 205,
  "archetype": "veloz",
  "signature": "Paso de la Tortuga: giro",
  "ultimate": "Paso de la Tortuga: segundo corazón",
  "obtain": "story",
  "origin": "original"
},
{
  "id": "daikon-maestro",
  "name": "Daikon",
  "form": "Maestro · Escuela Tortuga Saiyan",
  "rarity": "LR",
  "type": "STR",
  "art": "saga3/daikon-maestro",
  "power": 245,
  "archetype": "equilibrado",
  "signature": "Puño del maestro Daikon",
  "ultimate": "Lección del Maestro de la Tortuga Saiyan",
  "obtain": "story",
  "origin": "original",
  "transformTo": "daikon-ssj"
},
{
  "id": "ren-anciano",
  "name": "Ren",
  "form": "Anciano",
  "rarity": "SR",
  "type": "TEQ",
  "art": "saga3/ren-anciano",
  "power": 150,
  "archetype": "apoyo",
  "signature": "Palma sentada de Ren",
  "ultimate": "Última Lección del Anciano Ren",
  "obtain": "gacha",
  "origin": "original"
},
{
  "id": "genbu-retirado",
  "name": "Genbu",
  "form": "Retirado",
  "rarity": "SR",
  "type": "TEQ",
  "art": "saga3/genbu-retirado",
  "power": 165,
  "archetype": "tanque",
  "signature": "Palma del retirado",
  "ultimate": "Hamaca Final de Genbu",
  "obtain": "gacha",
  "origin": "original"
},
{
  "id": "shion-ssjl1-adulto",
  "name": "Shion",
  "form": "SSJ Legendario 1",
  "rarity": "DIVINA",
  "type": "STR",
  "art": "saga3/shion-ssjl1-adulto",
  "power": 285,
  "archetype": "equilibrado",
  "signature": "Esfera verde adulta",
  "ultimate": "Legendario Adulto: Onda que se queda",
  "obtain": "story",
  "origin": "original",
  "transformTo": "shion-ssjl2"
},
{
  "id": "shion-ssjl2",
  "name": "Shion",
  "form": "SSJ Legendario 2",
  "rarity": "DIVINA",
  "type": "STR",
  "art": "saga3/shion-ssjl2",
  "power": 320,
  "archetype": "equilibrado",
  "signature": "Puño del Super Saiyan Verde",
  "ultimate": "Super Saiyan Verde: Lo que no se absorbe",
  "obtain": "story",
  "transformTo": "shion-ssjl3",
  "origin": "original"
},
{
  "id": "shara-ssj",
  "name": "Shara",
  "form": "Super Saiyan",
  "rarity": "LR",
  "type": "AGL",
  "art": "saga3/shara-ssj",
  "power": 275,
  "archetype": "veloz",
  "signature": "Palma dorada de Shara",
  "ultimate": "Super Saiyan de Shara: Ira que protege",
  "obtain": "story",
  "transformTo": "shara-ssj2",
  "origin": "original"
},
{
  "id": "daikon-ssj",
  "name": "Daikon",
  "form": "Super Saiyan",
  "rarity": "LR",
  "type": "STR",
  "art": "saga3/daikon-ssj",
  "power": 280,
  "archetype": "equilibrado",
  "signature": "Puño dorado del maestro",
  "ultimate": "Super Saiyan Daikon: A nadie de mi escuela",
  "obtain": "story",
  "origin": "original"
},
{
  "id": "kanzen",
  "name": "Kanzen",
  "form": "Bioandroide perfecto",
  "rarity": "DIVINA",
  "type": "INT",
  "art": "saga3/kanzen",
  "power": 310,
  "archetype": "equilibrado",
  "signature": "Palma que absorbe",
  "ultimate": "Perfección Incompleta de Kanzen",
  "obtain": "story",
  "origin": "original"
},
{
  "id": "yomichi",
  "name": "Maestro Yomichi",
  "form": "Del más allá",
  "rarity": "LR",
  "type": "TEQ",
  "art": "saga3/yomichi",
  "power": 240,
  "archetype": "apoyo",
  "signature": "Bastón de cascabeles",
  "ultimate": "Lección del Más Allá de Yomichi",
  "obtain": "story",
  "origin": "original"
},
{
  "id": "mina",
  "name": "Mina",
  "form": "Alumna · Escuela Tortuga Saiyan",
  "rarity": "SR",
  "type": "AGL",
  "art": "saga3/mina",
  "power": 155,
  "archetype": "veloz",
  "signature": "Puntos de presión de Mina",
  "ultimate": "Aguja de Ki de Mina",
  "obtain": "story",
  "origin": "original"
},
{
  "id": "bruno",
  "name": "Bruno",
  "form": "Alumno · Escuela Tortuga Saiyan",
  "rarity": "SR",
  "type": "PHY",
  "art": "saga3/bruno",
  "power": 160,
  "archetype": "tanque",
  "signature": "Piedra con paciencia",
  "ultimate": "Montaña Paciente de Bruno",
  "obtain": "story",
  "origin": "original"
},
{
  "id": "vasco",
  "name": "Vasco",
  "form": "Ex-carmesí",
  "rarity": "SSR",
  "type": "STR",
  "art": "saga3/vasco",
  "power": 185,
  "archetype": "fisico",
  "signature": "Llave de cuartel de Vasco",
  "ultimate": "Mercenario Vasco: Precio en Sangre",
  "obtain": "gacha",
  "origin": "original"
},
{
  "id": "lira",
  "name": "Lira",
  "form": "Ex-carmesí",
  "rarity": "SSR",
  "type": "AGL",
  "art": "saga3/lira",
  "power": 182,
  "archetype": "veloz",
  "signature": "Aguja oculta de Lira",
  "ultimate": "Manos Limpias de Lira",
  "obtain": "gacha",
  "origin": "original"
},
{
  "id": "roque",
  "name": "Roque",
  "form": "Ex-carmesí",
  "rarity": "SR",
  "type": "PHY",
  "art": "saga3/roque",
  "power": 178,
  "archetype": "tanque",
  "signature": "Carga de Roque",
  "ultimate": "Montaña Callada de Roque",
  "obtain": "gacha",
  "origin": "original"
},
{
  "id": "rouke",
  "name": "Rouke",
  "form": "El Carmesí",
  "rarity": "UR",
  "type": "INT",
  "art": "saga3/rouke",
  "power": 225,
  "archetype": "equilibrado",
  "signature": "Hoja carmesí de Rouke",
  "ultimate": "Guardián Carmesí: Contrato de Sangre",
  "obtain": "gacha",
  "origin": "original"
},
{
  "id": "anciana-brisa",
  "name": "Anciana Alba",
  "form": "Brisa Baja",
  "rarity": "R",
  "type": "TEQ",
  "art": "saga3/anciana-brisa",
  "power": 80,
  "archetype": "apoyo",
  "signature": "Bastón de la anciana",
  "ultimate": "Ventana Abierta de Brisa Baja",
  "obtain": "gacha",
  "origin": "original"
},
{
  "id": "tobias",
  "name": "Alcalde Tobías",
  "form": "Vado Seco",
  "rarity": "R",
  "type": "INT",
  "art": "saga3/tobias",
  "power": 85,
  "archetype": "apoyo",
  "signature": "Sello del alcalde",
  "ultimate": "Molino Sin Viento de Tobías",
  "obtain": "gacha",
  "origin": "original"
},
{
  "id": "lina",
  "name": "Lina",
  "form": "Cantera",
  "rarity": "R",
  "type": "PHY",
  "art": "saga3/lina",
  "power": 95,
  "archetype": "fisico",
  "signature": "Pico de cantera de Lina",
  "ultimate": "Sombra en el Polvo de Lina",
  "obtain": "gacha",
  "origin": "original"
},
{
  "id": "iker",
  "name": "Pastor Iker",
  "form": "Loma del Viento",
  "rarity": "R",
  "type": "TEQ",
  "art": "saga3/iker",
  "power": 90,
  "archetype": "apoyo",
  "signature": "Bastón entero de Iker",
  "ultimate": "Rebaño Dormido de Iker",
  "obtain": "gacha",
  "origin": "original"
},
{
  "id": "kion",
  "name": "Kion",
  "form": "Hijo de Shion y Shara",
  "rarity": "SR",
  "type": "AGL",
  "art": "saga4/kion",
  "power": 175,
  "archetype": "veloz",
  "signature": "Patada del torneito",
  "ultimate": "Kion: El primer torneito",
  "obtain": "story",
  "origin": "original"
},
{
  "id": "vael",
  "name": "El Kaio Vael",
  "form": "Glind juez",
  "rarity": "DIVINA",
  "type": "INT",
  "art": "saga4/vael",
  "power": 345,
  "archetype": "equilibrado",
  "signature": "Sello del juicio",
  "ultimate": "La Cuenta de Vael: Juicio sin sangre",
  "obtain": "story",
  "origin": "original"
},
{
  "id": "nailo",
  "name": "Nailo",
  "form": "Dios sanador",
  "rarity": "LR",
  "type": "TEQ",
  "art": "saga4/nailo",
  "power": 260,
  "archetype": "apoyo",
  "signature": "Palma que sana",
  "ultimate": "Nailo: La mano que cura",
  "obtain": "story",
  "origin": "original"
},
{
  "id": "kail",
  "name": "Kail",
  "form": "Guerrero namekiano",
  "rarity": "LR",
  "type": "STR",
  "art": "saga4/kail",
  "power": 275,
  "archetype": "fisico",
  "signature": "Puño de Kail",
  "ultimate": "Kail: El puño que protege",
  "obtain": "story",
  "origin": "original"
},
{
  "id": "shion-ssjl3",
  "name": "Shion",
  "form": "SSJ Legendario 3",
  "rarity": "DIVINA",
  "type": "STR",
  "art": "saga4/shion-ssjl3",
  "power": 365,
  "archetype": "equilibrado",
  "signature": "Puño del precio del tres",
  "ultimate": "SSJ Legendario 3: Romper la cuenta",
  "obtain": "story",
  "origin": "original"
},
{
  "id": "shara-ssj2",
  "name": "Shara",
  "form": "Super Saiyan 2",
  "rarity": "LR",
  "type": "AGL",
  "art": "saga4/shara-ssj2",
  "power": 310,
  "archetype": "veloz",
  "signature": "Palma erizada de Shara",
  "ultimate": "Super Saiyan 2 de Shara: Nadie toca a Kion",
  "obtain": "story",
  "origin": "original"
},
{
  "id": "akyo",
  "name": "Akyo",
  "form": "Fusión de Ryo y Akira",
  "rarity": "LR",
  "type": "STR",
  "art": "saga4/akyo",
  "power": 305,
  "archetype": "equilibrado",
  "signature": "Puño de la danza",
  "ultimate": "Akyo: Treinta minutos perfectos",
  "obtain": "story",
  "origin": "original"
},
{
  "id": "bardo",
  "name": "Bardo",
  "form": "El Saqueador",
  "rarity": "SSR",
  "type": "STR",
  "art": "saga4/bardo",
  "power": 200,
  "archetype": "fisico",
  "signature": "Llave del saqueador",
  "ultimate": "Bardo: Todo tiene precio",
  "obtain": "gacha",
  "origin": "original"
},
{
  "id": "vela",
  "name": "Madame Vela",
  "form": "La Madame",
  "rarity": "SSR",
  "type": "INT",
  "art": "saga4/vela",
  "power": 195,
  "archetype": "equilibrado",
  "signature": "Abanico de Madame Vela",
  "ultimate": "Madame Vela: La última función",
  "obtain": "gacha",
  "origin": "original"
},
{
  "id": "torga",
  "name": "Torga",
  "form": "De la cantera",
  "rarity": "SR",
  "type": "PHY",
  "art": "saga4/torga",
  "power": 180,
  "archetype": "tanque",
  "signature": "Carga de Torga",
  "ultimate": "Torga: Hombro de cantera",
  "obtain": "gacha",
  "origin": "original"
},
{
  "id": "pina",
  "name": "Pina",
  "form": "Alumna del torneito",
  "rarity": "R",
  "type": "AGL",
  "art": "saga4/pina",
  "power": 115,
  "archetype": "veloz",
  "signature": "Palma rápida de Pina",
  "ultimate": "Pina: La guardia alta",
  "obtain": "gacha",
  "origin": "original"
}
];
export const CARD_MAP = new Map(CARDS.map((c) => [c.id, c]));
export function getCard(id: string): CardDef { const c = CARD_MAP.get(id); if (!c) throw new Error(`Carta desconocida: ${id}`); return c; }
export const SAGA2_CARD_IDS: ReadonlySet<string> = new Set(["daikon-libre", "daikon-rejuvenecido", "rey-carmesi", "coronel-escarlata", "capitana-rubi", "teniente-granate", "sargento-carmin", "doctor-oxido", "naril", "androide-a7", "androide-a8", "androide-a9", "androide-cero", "shenron", "shion-ssjl-controlado", "patron-de-barco", "monje-guardian", "soldado-carmesi", "militar-carmesi"]);
export const SAGA3_CARD_IDS: ReadonlySet<string> = new Set(["shion-adulto", "shara-adulta", "ryo-adulto", "akira-adulto", "daikon-maestro", "ren-anciano", "genbu-retirado", "shion-ssjl1-adulto", "shion-ssjl2", "shara-ssj", "daikon-ssj", "kanzen", "yomichi", "mina", "bruno", "vasco", "lira", "roque", "rouke", "anciana-brisa", "tobias", "lina", "iker"]);
export const SAGA4_CARD_IDS: ReadonlySet<string> = new Set(["kion", "vael", "nailo", "kail", "shion-ssjl3", "shara-ssj2", "akyo", "bardo", "vela", "torga", "pina"]);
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
    hp: Math.round(p * 12 * w.hp),
    atk: Math.round(p * 1.55 * w.atk),
    def: Math.round(p * 1.35 * w.def),
    kiAtk: Math.round(p * 1.55 * w.kiAtk),
    kiDef: Math.round(p * 1.35 * w.kiDef),
    spd: Math.round(p * 1.15 * w.spd),
    kiMax: Math.round(60 + p * 0.55 * w.kiMax),
  };
}
export function xpForLevel(level: number): number {
  return Math.round(50 * Math.pow(level, 1.3));
}

// ---- Ataques: aprende cada 5 niveles hasta 100, luego cada 10. Máx 200.
export type MoveKind = "fisico" | "ki" | "apoyo";
export interface MoveDef {
  id: string; name: string; kind: MoveKind; power: number;
  kiCost: number; accuracy: number; learnLevel: number;
  effect?: "curar" | "subirAtaque" | "subirDefensa" | "bajarDefensa" | "bajarVelocidad" | "cargarKi" | "aturdir" | "drenar";
}
export const LEARN_LEVELS = [1, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100, 110, 120, 130, 140, 150, 160, 170, 180, 190, 200];

// Apoyo y daño: cada carta tiene técnicas propias con sentido según su
// lore/raza (FAMILIES + SUPPORT_FAMILIES) y ultimate especial único.
// SUPPORT solo queda como red de seguridad si faltara una carta.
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
const FAMILIES: [string, [string, MoveKind][]][] = [
  ["shion", [["Puño de supervivencia", "fisico"], ["Esfera saiyan salvaje", "ki"], ["Patada de huida", "fisico"], ["Onda instintiva", "ki"], ["Embate del último saiyan", "fisico"], ["Ráfaga de cola", "ki"]]],
  ["shara", [["Palma precisa de Ren", "fisico"], ["Paso del dojo", "fisico"], ["Onda serena de Shara", "ki"], ["Patada giratoria técnica", "fisico"], ["Golpe al punto débil", "fisico"], ["Esfera de la alumna de Ren", "ki"]]],
  ["glacier", [["Rayo imperial de Glacier", "ki"], ["Cola estranguladora", "fisico"], ["Esfera glacial", "ki"], ["Corte de hielo imperial", "ki"], ["Golpe del emperador", "fisico"], ["Supernova glacial", "ki"]]],
  ["daikon", [["Embate del General", "fisico"], ["Onda conquistadora", "ki"], ["Puño de asedio saiyan", "fisico"], ["Esfera de conquista", "ki"], ["Patada de campaña", "fisico"], ["Ráfaga de la flota saiyan", "ki"]]],
  ["daikon-vagabundo", [["Golpe débil del prisionero", "fisico"], ["Cadena rota", "fisico"], ["Empujón desesperado", "fisico"], ["Esfera tenue de Daikon", "ki"], ["Cabezazo de prisionero", "fisico"], ["Último puño por Shion", "fisico"]]],
  ["ren", [["Palma del dojo de Ren", "fisico"], ["Desvío del maestro", "fisico"], ["Patada baja de Ren", "fisico"], ["Onda serena del maestro", "ki"], ["Golpe a la muñeca", "fisico"], ["Serie del Maestro Ren", "fisico"]]],
  ["ryo", [["Patada competitiva de Ryo", "fisico"], ["Puño directo", "fisico"], ["Rodillazo orgulloso", "fisico"], ["Serie corta de Ryo", "fisico"], ["Esfera impaciente", "ki"], ["Carga frontal de Ryo", "fisico"]]],
  ["akira", [["Golpe cruzado de Akira", "fisico"], ["Paso lateral veloz", "fisico"], ["Patada en arco", "fisico"], ["Esfera rápida de Akira", "ki"], ["Serie veloz de Akira", "fisico"], ["Golpe al contraataque", "fisico"]]],
  ["genbu", [["Palma Tortuga de Genbu", "fisico"], ["Onda Tortuga", "ki"], ["Bastón giratorio", "fisico"], ["Esfera lenta de la isla", "ki"], ["Golpe de la Escuela Tortuga", "fisico"], ["Ráfaga ancestral de Genbu", "ki"]]],
  ["zargon", [["Corte elegante de Zargon", "ki"], ["Rayo calculado", "ki"], ["Paso del estratega", "fisico"], ["Esfera violeta imperial", "ki"], ["Trampa de ki de Zargon", "ki"], ["Estocada del líder", "fisico"]]],
  ["bruk", [["Puñetazo de roca de Bruk", "fisico"], ["Cabezazo sísmico", "fisico"], ["Agarre aplastante", "fisico"], ["Roca de ki", "ki"], ["Pisada brutal", "fisico"], ["Embate de montaña", "fisico"]]],
  ["vex", [["Cuchillas de ki de Vex", "ki"], ["Corte por la espalda", "fisico"], ["Danza burlona de Vex", "fisico"], ["Dagas de ki", "ki"], ["Patada burlona", "fisico"], ["Cruce relámpago de Vex", "ki"]]],
  ["mira", [["Pulso psíquico de Mira", "ki"], ["Orbe mental", "ki"], ["Presión cerebral", "ki"], ["Rayo de lectura", "ki"], ["Esfera psíquica", "ki"], ["Golpe anticipado de Mira", "fisico"]]],
  ["explorador1", [["Ráfaga rastreadora", "ki"], ["Disparo del rastreador", "ki"], ["Patada exploradora", "fisico"], ["Esfera de señal imperial", "ki"], ["Golpe bajo imperial", "fisico"], ["Rayo de aviso", "ki"]]],
  ["explorador2", [["Puño cargado del explorador", "fisico"], ["Embate imperial pesado", "fisico"], ["Cabezazo explorador", "fisico"], ["Esfera pesada imperial", "ki"], ["Agarre del explorador", "fisico"], ["Rodillazo brutal imperial", "fisico"]]],
  ["legendario", [["Puño Legendario", "fisico"], ["Esfera verde salvaje", "ki"], ["Agarre legendario", "fisico"], ["Onda furiosa legendaria", "ki"], ["Patada devastadora", "fisico"], ["Ráfaga del Legendario", "ki"]]],
  ["soldado-imperial-1", [["Ráfaga de vanguardia", "ki"], ["Cornada imperial", "fisico"], ["Disparo azul imperial", "ki"], ["Esfera de asalto", "ki"], ["Golpe de escudo imperial", "fisico"], ["Ráfaga cruzada imperial", "ki"]]],
  ["soldado-imperial-2", [["Mordida reptiliana", "fisico"], ["Cola látigo reptiliana", "fisico"], ["Disparo rastreador reptil", "ki"], ["Esfera escamosa", "ki"], ["Garra reptiliana", "fisico"], ["Ráfaga sigilosa imperial", "ki"]]],
  ["soldado-imperial-3", [["Golpe cuádruple insectoide", "fisico"], ["Serie de cuatro brazos", "fisico"], ["Antenas de ki", "ki"], ["Esfera insectoide", "ki"], ["Agarre múltiple", "fisico"], ["Ráfaga de cuatro brazos", "ki"]]],
  ["guardia-glacier-1", [["Lanza de cristal", "fisico"], ["Estocada glacial de guardia", "fisico"], ["Esquirlas de hielo", "ki"], ["Golpe de guardia imperial", "fisico"], ["Esfera de cristal", "ki"], ["Corte ceremonial de Glacier", "fisico"]]],
  ["guardia-glacier-2", [["Garra helada de guardia", "fisico"], ["Serie insectoide de base", "fisico"], ["Esfera lavanda helada", "ki"], ["Golpe de la base de Glacier", "fisico"], ["Antenas heladas", "ki"], ["Embate de guardia insectoide", "fisico"]]],
  ["monstruo-herido", [["Zarpa salvaje herida", "fisico"], ["Mordida desesperada", "fisico"], ["Embestida de la bestia herida", "fisico"], ["Rugido sísmico", "ki"], ["Cola aplastante", "fisico"], ["Zarpazo doble salvaje", "fisico"]]],
  ["luchador-tramposo", [["Polvo cegador de la faja", "fisico"], ["Golpe sucio tramposo", "fisico"], ["Patada traicionera", "fisico"], ["Arena a los ojos", "fisico"], ["Esfera de contrabando", "ki"], ["Cabezazo tramposo", "fisico"]]],
  ["aldeano-pueblo", [["Golpe asustado del aldeano", "fisico"], ["Bastón de aldeano", "fisico"], ["Empujón de pueblo", "fisico"], ["Piedra del camino lanzada", "fisico"], ["Patada de pánico", "fisico"], ["Cabezazo de aldeano", "fisico"]]],
  ["luchador-local-1", [["Agarre local corpulento", "fisico"], ["Abrazo aplastante local", "fisico"], ["Cabezazo de torneo local", "fisico"], ["Embate corpulento", "fisico"], ["Puño pesado local", "fisico"], ["Lanzamiento del luchador local", "fisico"]]],
  ["luchador-local-2", [["Patada rápida local", "fisico"], ["Serie del luchador flaco", "fisico"], ["Salto y golpe local", "fisico"], ["Puño relámpago local", "fisico"], ["Barrido bajo local", "fisico"], ["Esfera pequeña de torneo", "ki"]]],
  ["bandido-1", [["Disparo de contrabando", "ki"], ["Ráfaga del desierto", "ki"], ["Culatazo bandido", "fisico"], ["Granada de arena", "fisico"], ["Tiro a la pierna", "ki"], ["Emboscada bandida", "fisico"]]],
  ["bandido-2", [["Golpe del pañuelo rojo", "fisico"], ["Puñal del desierto", "fisico"], ["Patada larga bandida", "fisico"], ["Esfera robada de contrabando", "ki"], ["Serie del pañuelo rojo", "fisico"], ["Agarre de botín", "fisico"]]],
  ["anciana-carta", [["Bastón certero de la anciana", "fisico"], ["Golpe de anciana sabia", "fisico"], ["Piedra del camino de la anciana", "fisico"], ["Empujón sabio", "fisico"], ["Regaño de la anciana", "fisico"], ["Bastonazo a la espinilla", "fisico"]]],
  ["hijo-anciana", [["Golpe torpe del hijo", "fisico"], ["Empujón vecinal", "fisico"], ["Caja lanzada de la ciudad", "fisico"], ["Puño de barrio", "fisico"], ["Patada asustada vecinal", "fisico"], ["Cabezazo torpe", "fisico"]]],
  ["humano-ciudad-1", [["Empujón de mercado", "fisico"], ["Caja de mercancía lanzada", "fisico"], ["Golpe de comerciante", "fisico"], ["Monedas lanzadas del puesto", "fisico"], ["Barrido de puesto", "fisico"], ["Cabezazo de comerciante", "fisico"]]],
  ["humano-ciudad-2", [["Golpe de vendedora", "fisico"], ["Cesta giratoria del mercado", "fisico"], ["Empujón firme de vendedora", "fisico"], ["Pañuelo látigo", "fisico"], ["Patada de mercado", "fisico"], ["Serie de la vendedora", "fisico"]]],
  ["luchador-torneo-1", [["Golpe del Torneo Grande", "fisico"], ["Puño musculoso de torneo", "fisico"], ["Serie del gi blanco", "fisico"], ["Patada frontal de torneo", "fisico"], ["Esfera del Torneo Grande", "ki"], ["Agarre de luchador de torneo", "fisico"]]],
  ["luchador-torneo-2", [["Técnica veterana de torneo", "fisico"], ["Desvío del veterano", "fisico"], ["Palma sabia de torneo", "fisico"], ["Patada baja veterana", "fisico"], ["Esfera serena azul", "ki"], ["Golpe al equilibrio", "fisico"]]],
  ["luchador-torneo-3", [["Patada de la luchadora", "fisico"], ["Serie rosa de torneo", "fisico"], ["Golpe giratorio de luchadora", "fisico"], ["Esfera de la luchadora", "ki"], ["Patada alta de torneo", "fisico"], ["Embate elegante de luchadora", "fisico"]]],
  ["daikon-libre", [["Puño del general libre", "fisico"], ["Onda de la Tierra adoptiva", "ki"], ["Patada de campaña", "fisico"], ["Esfera del viejo saiyan", "ki"], ["Agarre de cola marrón", "fisico"], ["Ráfaga del prisionero liberado", "ki"]]],
  ["daikon-rejuvenecido", [["Embate rejuvenecido", "fisico"], ["Cañón del deseo cumplido", "ki"], ["Serie del general joven", "fisico"], ["Esfera saiyan renovada", "ki"], ["Patada giratoria de cola", "fisico"], ["Ráfaga de segunda juventud", "ki"]]],
  ["rey-carmesi", [["Decreto carmesí", "ki"], ["Puño del trono", "fisico"], ["Onda de la corona", "ki"], ["Patada real", "fisico"], ["Esfera del deseo del Rey", "ki"], ["Ráfaga de la capital", "ki"]]],
  ["coronel-escarlata", [["Puño del coronel", "fisico"], ["Ráfaga escarlata", "ki"], ["Serie militar de Escarlata", "fisico"], ["Esfera de asalto al cuartel", "ki"], ["Patada de honor militar", "fisico"], ["Cañón de la vieja escuela", "ki"]]],
  ["capitana-rubi", [["Patada de la capitana", "fisico"], ["Onda rubí", "ki"], ["Serie limpia de Rubí", "fisico"], ["Esfera del volcán", "ki"], ["Golpe al punto débil", "fisico"], ["Ráfaga de honor", "ki"]]],
  ["teniente-granate", [["Puño granate", "fisico"], ["Disparo de teniente", "ki"], ["Cabezazo militar", "fisico"], ["Esfera carmesí pesada", "ki"], ["Patada de patrulla", "fisico"], ["Ráfaga del desierto", "ki"]]],
  ["sargento-carmin", [["Serie del sargento", "fisico"], ["Esfera carmín", "ki"], ["Patada de instrucción", "fisico"], ["Ráfaga de reclutas", "ki"], ["Agarre militar", "fisico"], ["Golpe de pelo humano", "fisico"]]],
  ["doctor-oxido", [["Rayo de laboratorio", "ki"], ["Granada de óxido", "fisico"], ["Esfera corrosiva", "ki"], ["Trampa del Doctor", "fisico"], ["Descarga de circuitos", "ki"], ["Ráfaga de inventos", "ki"]]],
  ["naril", [["Palma del dios namekiano", "fisico"], ["Onda de Naril", "ki"], ["Bastón dorado giratorio", "fisico"], ["Esfera de las Bolas", "ki"], ["Golpe sereno divino", "fisico"], ["Ráfaga del templo", "ki"]]],
  ["androide-a7", [["Puño sin ki", "fisico"], ["Rayo silencioso", "ki"], ["Serie fría de A-7", "fisico"], ["Esfera sin señal", "ki"], ["Patada calculadora", "fisico"], ["Ráfaga de chaqueta roja", "ki"]]],
  ["androide-a8", [["Palma sin ki", "fisico"], ["Onda del abrigo carmesí", "ki"], ["Serie elegante de A-8", "fisico"], ["Esfera invisible al sentido", "ki"], ["Patada alta calculada", "fisico"], ["Ráfaga de ojos rojos", "ki"]]],
  ["androide-a9", [["Puño de demolición", "fisico"], ["Onda de fuerza bruta", "ki"], ["Agarre aplastante androide", "fisico"], ["Esfera pesada sin ki", "ki"], ["Cabezazo de A-9", "fisico"], ["Ráfaga del gigante rubio", "ki"]]],
  ["androide-cero", [["Palma perfecta", "fisico"], ["Rayo del androide perfecto", "ki"], ["Serie sin cansancio", "fisico"], ["Esfera Cero", "ki"], ["Patada superior", "fisico"], ["Ráfaga del pelo blanco", "ki"]]],
  ["shenron", [["Coletazo del dragón", "fisico"], ["Aliento de Shenron", "ki"], ["Garra de las Bolas", "fisico"], ["Onda del deseo", "ki"], ["Mordida de Shenron", "fisico"], ["Ráfaga de las siete Bolas", "ki"]]],
  ["shion-ssjl-controlado", [["Puño Legendario controlado", "fisico"], ["Esfera verde dominada", "ki"], ["Serie serena del Legendario", "fisico"], ["Onda amarillo-verdosa", "ki"], ["Patada con pupilas visibles", "fisico"], ["Ráfaga del control", "ki"]]],
  ["patron-de-barco", [["Puño de puerto", "fisico"], ["Cuerda de amarre látigo", "fisico"], ["Cabezazo de patrón", "fisico"], ["Caja de pescado lanzada", "fisico"], ["Patada de cubierta", "fisico"], ["Empujón de muelle", "fisico"]]],
  ["monje-guardian", [["Palma del templo", "fisico"], ["Onda de oración", "ki"], ["Serie de artes marciales del monje", "fisico"], ["Esfera serena de la montaña", "ki"], ["Patada giratoria del guardián", "fisico"], ["Golpe de cuentas de oración", "fisico"]]],
  ["soldado-carmesi", [["Ráfaga carmesí", "ki"], ["Puño de soldado", "fisico"], ["Disparo de patrulla", "ki"], ["Patada militar", "fisico"], ["Granada carmesí", "fisico"], ["Serie de guantes blancos", "fisico"]]],
  ["militar-carmesi", [["Puño del militar", "fisico"], ["Ráfaga de oficial", "ki"], ["Serie del abrigo largo", "fisico"], ["Esfera de la capital carmesí", "ki"], ["Patada de bota militar", "fisico"], ["Cañón de mando", "ki"]]],
  ["shion-adulto", [["Puño de la Escuela Tortuga Saiyan", "fisico"], ["Esfera del maestro joven", "ki"], ["Patada del tatami", "fisico"], ["Onda contenida adulta", "ki"], ["Embate protector", "fisico"], ["Ráfaga del juez de la isla", "ki"]]],
  ["shara-adulta", [["Palma precisa adulta", "fisico"], ["Paso de instructora", "fisico"], ["Onda serena adulta", "ki"], ["Patada de la cola libre", "fisico"], ["Golpe al punto exacto", "fisico"], ["Esfera de la escuela", "ki"]]],
  ["ryo-adulto", [["Paso de la Tortuga: primer paso", "fisico"], ["Puño de instructor", "fisico"], ["Esfera paciente", "ki"], ["Patada de piedra paciente", "fisico"], ["Serie del tatami", "fisico"], ["Onda del alumno mayor", "ki"]]],
  ["akira-adulto", [["Paso de la Tortuga: giro", "fisico"], ["Golpe cruzado adulto", "fisico"], ["Esfera burlona", "ki"], ["Patada de instructor", "fisico"], ["Serie sin soltar ki", "fisico"], ["Onda del segundo paso", "ki"]]],
  ["daikon-maestro", [["Puño del maestro Daikon", "fisico"], ["Onda del logo tortuga", "ki"], ["Patada de guardia alta", "fisico"], ["Esfera del fundador", "ki"], ["Agarre de maestro", "fisico"], ["Ráfaga de la escuela", "ki"]]],
  ["ren-anciano", [["Palma sentada de Ren", "fisico"], ["Bastón del dojo", "fisico"], ["Onda serena anciana", "ki"], ["Golpe de memoria", "fisico"], ["Serie despacio", "fisico"], ["Esfera del maestro viejo", "ki"]]],
  ["genbu-retirado", [["Palma del retirado", "fisico"], ["Bastón de paseo", "fisico"], ["Onda de la orilla", "ki"], ["Golpe de sombrero", "fisico"], ["Serie de la hamaca", "fisico"], ["Esfera tortuga dormida", "ki"]]],
  ["shion-ssjl1-adulto", [["Puño Legendario adulto", "fisico"], ["Esfera verde adulta", "ki"], ["Serie verde contenida", "fisico"], ["Onda amarillo-verdosa adulta", "ki"], ["Patada del ancla", "fisico"], ["Ráfaga Legendaria serena", "ki"]]],
  ["shion-ssjl2", [["Puño del Super Saiyan Verde", "fisico"], ["Esfera verde profunda", "ki"], ["Serie del mechón levantado", "fisico"], ["Onda que no se escapa", "ki"], ["Patada del bosque tras la lluvia", "fisico"], ["Ráfaga Legendaria 2", "ki"]]],
  ["shara-ssj", [["Palma dorada de Shara", "fisico"], ["Paso dorado", "fisico"], ["Onda amarilla precisa", "ki"], ["Patada Super Saiyan", "fisico"], ["Golpe que protege alumnos", "fisico"], ["Esfera dorada serena", "ki"]]],
  ["daikon-ssj", [["Puño dorado del maestro", "fisico"], ["Onda dorada de Daikon", "ki"], ["Patada del pelo erizado", "fisico"], ["Esfera de barba dorada", "ki"], ["Embate protector dorado", "fisico"], ["Ráfaga del maestro Super Saiyan", "ki"]]],
  ["kanzen", [["Palma que absorbe", "fisico"], ["Rayo sin ki detectable", "ki"], ["Serie de la coraza negra", "fisico"], ["Esfera de óxido vivo", "ki"], ["Cola flor de metal", "fisico"], ["Ráfaga del círculo partido", "ki"]]],
  ["yomichi", [["Bastón de cascabeles", "fisico"], ["Palma del más allá", "fisico"], ["Onda de cascabel", "ki"], ["Golpe sereno de Yomichi", "fisico"], ["Serie del ritmo interior", "fisico"], ["Esfera del maestro muerto", "ki"]]],
  ["mina", [["Puntos de presión de Mina", "fisico"], ["Paso preciso de alumna", "fisico"], ["Esfera enhebrada", "ki"], ["Patada limpia de Mina", "fisico"], ["Serie de manos limpias", "fisico"], ["Onda pequeña exacta", "ki"]]],
  ["bruno", [["Piedra con paciencia", "fisico"], ["Puño ancho de Bruno", "fisico"], ["Esfera terca", "ki"], ["Patada de puerta aguantada", "fisico"], ["Serie de doscientas repeticiones", "fisico"], ["Onda del alumno resistente", "ki"]]],
  ["vasco", [["Llave de cuartel de Vasco", "fisico"], ["Puño de ex-oficial", "fisico"], ["Ráfaga mercenaria", "ki"], ["Patada de botas de campaña", "fisico"], ["Serie sin saludar", "fisico"], ["Esfera de la cicatriz", "ki"]]],
  ["lira", [["Aguja oculta de Lira", "fisico"], ["Paso que cuenta salidas", "fisico"], ["Esfera de sonrisa fácil", "ki"], ["Patada de ojos claros", "fisico"], ["Serie de límites", "fisico"], ["Onda ex-carmesí", "ki"]]],
  ["roque", [["Carga de Roque", "fisico"], ["Puño vendado", "fisico"], ["Esfera pesada callada", "ki"], ["Patada de hombre enorme", "fisico"], ["Serie de nudillos vendados", "fisico"], ["Onda que devuelve el cofre", "ki"]]],
  ["rouke", [["Hoja carmesí de Rouke", "fisico"], ["Corte que mide", "fisico"], ["Ráfaga del guardián", "ki"], ["Patada de capa carmesí", "fisico"], ["Serie de la máscara partida", "fisico"], ["Esfera del mercenario", "ki"]]],
  ["anciana-brisa", [["Bastón de la anciana", "fisico"], ["Golpe de chal", "fisico"], ["Esfera de faro", "ki"], ["Patada de vecina valiente", "fisico"], ["Serie de la costa sur", "fisico"], ["Onda de alianza guardada", "ki"]]],
  ["tobias", [["Sello del alcalde", "fisico"], ["Golpe de banda municipal", "fisico"], ["Esfera del molino frío", "ki"], ["Patada nerviosa", "fisico"], ["Serie de Vado Seco", "fisico"], ["Onda de aviso vecinal", "ki"]]],
  ["lina", [["Pico de cantera de Lina", "fisico"], ["Puño de piedra alta", "fisico"], ["Esfera de polvo drenado", "ki"], ["Patada de trabajadora", "fisico"], ["Serie de pala clavada", "fisico"], ["Onda de cantera", "ki"]]],
  ["iker", [["Bastón entero de Iker", "fisico"], ["Golpe de pastor", "fisico"], ["Esfera de loma ventosa", "ki"], ["Patada de campo", "fisico"], ["Serie del superviviente", "fisico"], ["Onda de placa partida", "ki"]]],
  ["kion", [["Patada del torneito", "fisico"], ["Puño pequeño valiente", "fisico"], ["Esfera de niño saiyan", "ki"], ["Salto de la escuela", "fisico"], ["Serie de papá y mamá", "fisico"], ["Onda verde pequeña", "ki"]]],
  ["vael", [["Sello del juicio", "ki"], ["Palma que mide", "fisico"], ["Rayo de la cuenta", "ki"], ["Golpe del amigo del cielo", "fisico"], ["Tormenta de sellos", "ki"], ["Esfera del juez caído", "ki"]]],
  ["nailo", [["Palma que sana", "ki"], ["Bastón sereno de Nailo", "fisico"], ["Onda del Dios sanador", "ki"], ["Golpe que aparta", "fisico"], ["Serie de la atalaya", "fisico"], ["Esfera de agua clara", "ki"]]],
  ["kail", [["Puño de Kail", "fisico"], ["Serie namekiana", "fisico"], ["Esfera del guerrero", "ki"], ["Patada de la atalaya", "fisico"], ["Agarre que no suelta", "fisico"], ["Onda de Kail", "ki"]]],
  ["shion-ssjl3", [["Puño del precio del tres", "fisico"], ["Esfera verde inmensa", "ki"], ["Serie del pelo hasta la cintura", "fisico"], ["Onda Legendaria 3", "ki"], ["Patada que rompe sellos", "fisico"], ["Ráfaga amarillo-verdosa final", "ki"]]],
  ["shara-ssj2", [["Palma erizada de Shara", "fisico"], ["Paso dorado segundo", "fisico"], ["Onda amarilla erizada", "ki"], ["Patada Super Saiyan 2", "fisico"], ["Golpe de madre que protege", "fisico"], ["Esfera dorada furiosa", "ki"]]],
  ["akyo", [["Puño de la danza", "fisico"], ["Patada giratoria de Akyo", "fisico"], ["Esfera de la fusión", "ki"], ["Serie de dos ritmos", "fisico"], ["Golpe del chaleco", "fisico"], ["Onda de Akyo", "ki"]]],
  ["bardo", [["Llave del saqueador", "fisico"], ["Puño de bandido", "fisico"], ["Ráfaga de saqueo", "ki"], ["Patada de botas sucias", "fisico"], ["Serie sin pedir permiso", "fisico"], ["Esfera del botín", "ki"]]],
  ["vela", [["Abanico de Madame Vela", "fisico"], ["Corte de abanico", "fisico"], ["Esfera de terciopelo", "ki"], ["Patada de salón", "fisico"], ["Serie de la Madame", "fisico"], ["Onda de la función final", "ki"]]],
  ["torga", [["Carga de Torga", "fisico"], ["Puño de cantera", "fisico"], ["Esfera pesada de Torga", "ki"], ["Patada de obra", "fisico"], ["Serie de casco firme", "fisico"], ["Onda de polvo de cantera", "ki"]]],
  ["pina", [["Palma rápida de Pina", "fisico"], ["Paso de alumna pequeña", "fisico"], ["Esfera pequeña de Pina", "ki"], ["Patada del torneito", "fisico"], ["Serie de guardia alta", "fisico"], ["Onda de los sábados", "ki"]]],
  ["publico-torneo", [["Empujón de grada", "fisico"], ["Golpe asustado del público", "fisico"], ["Silbido de la grada", "fisico"], ["Bandera del torneo agitada", "fisico"], ["Patada de espectador", "fisico"], ["Cabezazo de grada", "fisico"]]],
];
const SUPPORT_FAMILIES: Record<string, [string, NonNullable<MoveDef["effect"]>][]> = {
  "shion": [["Respirar y seguir", "cargarKi"], ["Instinto saiyan", "subirAtaque"]],
  "shara": [["Postura de Ren", "subirDefensa"], ["Concentración del dojo", "cargarKi"]],
  "glacier": [["Aura glacial", "subirDefensa"], ["Frío absoluto", "bajarVelocidad"]],
  "daikon": [["Orden del General", "subirAtaque"], ["Armadura de campaña", "subirDefensa"]],
  "daikon-vagabundo": [["Aguantar en pie", "cargarKi"], ["Recuerdo de Shion", "subirAtaque"]],
  "ren": [["Respiración del dojo", "curar"], ["Postura firme de Ren", "subirDefensa"]],
  "ryo": [["Rivalidad de Ryo", "subirAtaque"], ["No rendirse", "cargarKi"]],
  "akira": [["Ritmo de Akira", "bajarVelocidad"], ["Concentración de Akira", "cargarKi"]],
  "genbu": [["Caparazón de Genbu", "subirDefensa"], ["Sabiduría de la tortuga", "curar"]],
  "zargon": [["Plan de Zargon", "bajarDefensa"], ["Orden fría", "subirAtaque"]],
  "bruk": [["Piel de roca", "subirDefensa"], ["Rugido de Bruk", "subirAtaque"]],
  "vex": [["Burla de Vex", "bajarVelocidad"], ["Desaparecer riendo", "subirDefensa"]],
  "mira": [["Lectura de ki", "bajarDefensa"], ["Calma psíquica", "cargarKi"]],
  "explorador1": [["Marcar objetivo", "bajarDefensa"], ["Transmitir la señal", "cargarKi"]],
  "explorador2": [["Cargar el puño", "subirAtaque"], ["Armadura exploradora", "subirDefensa"]],
  "legendario": [["Furia creciente", "subirAtaque"], ["Aura legendaria", "subirDefensa"]],
  "daikon-libre": [["Respirar aire libre", "cargarKi"], ["Voz del general", "subirAtaque"]],
  "daikon-rejuvenecido": [["Cuerpo nuevo", "subirAtaque"], ["Ki de juventud", "cargarKi"]],
  "rey-carmesi": [["Autoridad real", "subirAtaque"], ["Guardia de palacio", "subirDefensa"]],
  "coronel-escarlata": [["Orden del coronel", "subirAtaque"], ["Disciplina de hierro", "subirDefensa"]],
  "capitana-rubi": [["Honor de capitana", "subirDefensa"], ["Respiración del volcán", "cargarKi"]],
  "teniente-granate": [["Guantes blancos firmes", "subirDefensa"], ["Grito de patrulla", "bajarVelocidad"]],
  "sargento-carmin": [["Orden de sargento", "subirAtaque"], ["Paso ligero", "bajarVelocidad"]],
  "doctor-oxido": [["Suero de Óxido", "curar"], ["Campo de interferencia", "bajarDefensa"]],
  "naril": [["Bendición de Naril", "curar"], ["Aura del dios", "subirDefensa"]],
  "androide-a7": [["Núcleo frío", "cargarKi"], ["Análisis de combate", "bajarDefensa"]],
  "androide-a8": [["Calma androide", "subirDefensa"], ["Lectura perfecta", "bajarVelocidad"]],
  "androide-a9": [["Músculo sintético", "subirAtaque"], ["Blindaje humanoide", "subirDefensa"]],
  "androide-cero": [["Perfección fría", "subirAtaque"], ["Sin miedo ni ki", "subirDefensa"]],
  "shenron": [["Bendición del dragón", "curar"], ["Presencia de Shenron", "aturdir"]],
  "shion-ssjl-controlado": [["Respirar y dominarlo", "cargarKi"], ["Nombre de Ryo y Akira", "subirAtaque"]],
  "patron-de-barco": [["Brisa del mar", "curar"], ["Voz de patrón", "subirDefensa"]],
  "monje-guardian": [["Meditación del templo", "cargarKi"], ["Postura de oración", "subirDefensa"]],
  "soldado-carmesi": [["Formación carmesí", "subirDefensa"], ["Orden de avanzar", "subirAtaque"]],
  "militar-carmesi": [["Mando carmesí", "subirAtaque"], ["Presencia de oficial", "bajarVelocidad"]],
  "soldado-imperial-1": [["Formación imperial", "subirDefensa"], ["Avance de vanguardia", "subirAtaque"]],
  "soldado-imperial-2": [["Olfato reptiliano", "bajarDefensa"], ["Camuflaje escamoso", "subirDefensa"]],
  "soldado-imperial-3": [["Coordinación insectoide", "subirAtaque"], ["Exoesqueleto imperial", "subirDefensa"]],
  "guardia-glacier-1": [["Muro de cristal", "subirDefensa"], ["Guardia firme", "cargarKi"]],
  "guardia-glacier-2": [["Exoesqueleto helado", "subirDefensa"], ["Alerta de la base", "bajarVelocidad"]],
  "monstruo-herido": [["Lamerse las heridas", "curar"], ["Instinto de bestia herida", "subirAtaque"]],
  "luchador-tramposo": [["Polvo a traición", "aturdir"], ["Escurrirse del torneo", "subirDefensa"]],
  "aldeano-pueblo": [["Grito de ayuda del pueblo", "curar"], ["Esconderse tras la cerca", "subirDefensa"]],
  "luchador-local-1": [["Agarrarse bien", "subirAtaque"], ["Guardia corpulenta", "subirDefensa"]],
  "luchador-local-2": [["Pies ligeros locales", "bajarVelocidad"], ["Respirar entre asaltos", "cargarKi"]],
  "bandido-1": [["Cubrirse tras la duna", "subirDefensa"], ["Apuntar con calma", "bajarDefensa"]],
  "bandido-2": [["Huida bandida", "bajarVelocidad"], ["Contar el botín", "cargarKi"]],
  "anciana-carta": [["Consejo certero de la anciana", "curar"], ["Ruta segura a Genbu", "subirDefensa"]],
  "hijo-anciana": [["Ayuda vecinal", "curar"], ["Correr a casa", "bajarVelocidad"]],
  "humano-ciudad-1": [["Grito del mercado", "aturdir"], ["Cerrar el puesto", "subirDefensa"]],
  "humano-ciudad-2": [["Voz del mercado", "subirAtaque"], ["Ordenar el puesto", "curar"]],
  "luchador-torneo-1": [["Flexionar en el ring", "subirAtaque"], ["Guardia del Torneo Grande", "subirDefensa"]],
  "luchador-torneo-2": [["Experiencia veterana", "bajarDefensa"], ["Respiración veterana", "curar"]],
  "luchador-torneo-3": [["Ritmo de luchadora", "subirAtaque"], ["Paso elegante de torneo", "bajarVelocidad"]],
  "shion-adulto": [["Respirar como maestro", "cargarKi"], ["Mirada que ancla", "subirAtaque"]],
  "shara-adulta": [["Postura de instructora", "subirDefensa"], ["Concentración adulta", "cargarKi"]],
  "ryo-adulto": [["Latido de la Tortuga", "subirAtaque"], ["Paciencia de piedra", "subirDefensa"]],
  "akira-adulto": [["Ritmo interior", "bajarVelocidad"], ["Latido entrenado", "cargarKi"]],
  "daikon-maestro": [["Voz de maestro", "subirAtaque"], ["Guardia de la escuela", "subirDefensa"]],
  "ren-anciano": [["Consejo sentado", "curar"], ["Espalda recta", "subirDefensa"]],
  "genbu-retirado": [["Descanso cerca", "curar"], ["Caparazón retirado", "subirDefensa"]],
  "shion-ssjl1-adulto": [["Respirar el verde", "cargarKi"], ["Ancla de Shara", "subirAtaque"]],
  "shion-ssjl2": [["Fuerza que se queda", "subirAtaque"], ["Cuerpo que se cierra", "subirDefensa"]],
  "shara-ssj": [["Ira dirigida", "subirAtaque"], ["Aura dorada firme", "subirDefensa"]],
  "daikon-ssj": [["Proteger a los suyos", "subirAtaque"], ["Cola dorada firme", "subirDefensa"]],
  "kanzen": [["Retener todo el ki", "cargarKi"], ["Coraza que se cierra", "subirDefensa"]],
  "yomichi": [["Ritmo interior", "curar"], ["Broma seca serena", "bajarVelocidad"]],
  "mina": [["Control de aguja", "cargarKi"], ["Guardia precisa", "subirDefensa"]],
  "bruno": [["Aguantar el choque", "subirDefensa"], ["Contar repeticiones", "subirAtaque"]],
  "vasco": [["Disciplina mercenaria", "subirAtaque"], ["Mirada de soldado", "bajarVelocidad"]],
  "lira": [["Manos limpias", "bajarDefensa"], ["Sonrisa que mide", "bajarVelocidad"]],
  "roque": [["Manos vendadas firmes", "subirDefensa"], ["Silencio enorme", "subirAtaque"]],
  "rouke": [["Puño cerrado contenido", "subirDefensa"], ["Datos del Doctor", "bajarDefensa"]],
  "anciana-brisa": [["Esperar junto a la ventana", "curar"], ["Memoria del pueblo", "subirDefensa"]],
  "tobias": [["Aviso a los pueblos", "curar"], ["Orden municipal", "subirDefensa"]],
  "lina": [["Casco firme", "subirDefensa"], ["Conocer la piedra", "bajarDefensa"]],
  "iker": [["Mirada que avisa", "curar"], ["Rebaño tranquilo", "subirDefensa"]],
  "kion": [["Ánimo del abuelo", "subirAtaque"], ["Respirar como en clase", "cargarKi"]],
  "vael": [["Mirada que cuenta", "bajarDefensa"], ["Calma de Kaio", "subirDefensa"]],
  "nailo": [["Curación namekiana", "curar"], ["Sabiduría de Nailo", "subirDefensa"]],
  "kail": [["Guardia del guerrero", "subirDefensa"], ["Fuerza contenida", "subirAtaque"]],
  "shion-ssjl3": [["Cuerpo que paga el precio", "subirAtaque"], ["Ancla de su familia", "subirDefensa"]],
  "shara-ssj2": [["Ira de madre", "subirAtaque"], ["Aura erizada firme", "subirDefensa"]],
  "akyo": [["Dos corazones, un ritmo", "cargarKi"], ["Confianza de la danza", "subirAtaque"]],
  "bardo": [["Mirada de saqueador", "bajarVelocidad"], ["Fuerza bruta", "subirAtaque"]],
  "vela": [["Sonrisa de Madame", "bajarDefensa"], ["Elegancia fría", "subirDefensa"]],
  "torga": [["Casco de obra firme", "subirDefensa"], ["Aguantar la carga", "subirAtaque"]],
  "pina": [["Guardia alta", "subirDefensa"], ["Ánimo de alumna", "cargarKi"]],
  "publico-torneo": [["Ánimo del público", "subirAtaque"], ["Ovación de la grada", "curar"]],
};
const ULTIMATE_KIND: Record<string, MoveKind> = {
  "shion": "ki",
  "shara": "fisico",
  "glacier": "ki",
  "daikon": "ki",
  "daikon-vagabundo": "fisico",
  "ren": "fisico",
  "ryo": "fisico",
  "akira": "fisico",
  "genbu": "ki",
  "zargon": "ki",
  "bruk": "fisico",
  "vex": "ki",
  "mira": "ki",
  "explorador1": "ki",
  "explorador2": "fisico",
  "legendario": "ki",
  "soldado-imperial-1": "ki",
  "soldado-imperial-2": "fisico",
  "soldado-imperial-3": "fisico",
  "guardia-glacier-1": "fisico",
  "guardia-glacier-2": "fisico",
  "monstruo-herido": "fisico",
  "luchador-tramposo": "fisico",
  "aldeano-pueblo": "fisico",
  "luchador-local-1": "fisico",
  "luchador-local-2": "fisico",
  "bandido-1": "ki",
  "bandido-2": "fisico",
  "anciana-carta": "fisico",
  "hijo-anciana": "fisico",
  "humano-ciudad-1": "fisico",
  "humano-ciudad-2": "fisico",
  "luchador-torneo-1": "fisico",
  "luchador-torneo-2": "fisico",
  "luchador-torneo-3": "fisico",
  "shion-adulto": "ki",
  "shara-adulta": "fisico",
  "ryo-adulto": "fisico",
  "akira-adulto": "fisico",
  "daikon-maestro": "ki",
  "ren-anciano": "fisico",
  "genbu-retirado": "ki",
  "shion-ssjl1-adulto": "ki",
  "shion-ssjl2": "ki",
  "shara-ssj": "fisico",
  "daikon-ssj": "ki",
  "kanzen": "ki",
  "yomichi": "ki",
  "mina": "fisico",
  "bruno": "fisico",
  "vasco": "fisico",
  "lira": "fisico",
  "roque": "fisico",
  "rouke": "fisico",
  "anciana-brisa": "fisico",
  "tobias": "fisico",
  "lina": "fisico",
  "iker": "fisico",
  "kion": "fisico",
  "vael": "ki",
  "nailo": "ki",
  "kail": "fisico",
  "shion-ssjl3": "ki",
  "shara-ssj2": "fisico",
  "akyo": "ki",
  "bardo": "fisico",
  "vela": "ki",
  "torga": "fisico",
  "pina": "fisico",
  "publico-torneo": "fisico",
};
export function signatureFamily(card: CardDef): [string, MoveKind][] {
  const match = [...FAMILIES].sort((a, b) => b[0].length - a[0].length)
    .find(([prefix]) => card.id.startsWith(prefix));
  return match ? match[1] : [[card.signature, "fisico"]];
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
      const ownSupport = SUPPORT_FAMILIES[card.id] ?? SUPPORT;
      const [baseName, effect] = ownSupport[(h + i) % ownSupport.length] ?? ownSupport[0]!;
      const name = usedNames.has(baseName)
        ? progressedMoveName(baseName, 0, usedNames) : baseName;
      usedNames.add(name);
      return {
        id: `${card.id}-m${lvl}`, name, kind: "apoyo" as const, power: effect === "curar" ? 22 + tier : 0,
        kiCost: 8 + tier, accuracy: 100, learnLevel: lvl, effect,
      };
    }

    // Todo hueco de daño sale de las técnicas propias del personaje, en
    // orden; al agotarse la lista se repite con calificativo creciente
    // (perfeccionado -> definitivo -> supremo...). Sin pool genérico: un
    // personaje real nunca aprende un ataque inventado. El id sigue siendo
    // carta-m<nivel>, así que las partidas guardadas no se rompen.
    const [baseName, moveKind] = family[damageIdx % family.length] ?? [card.signature, "fisico" as MoveKind];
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
      id: `${card.id}-m${lvl}`, name, kind: moveKind,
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
    id: `${card.id}-ultimate`, name, kind: ULTIMATE_KIND[card.id] ?? (card.archetype === "fisico" ? "fisico" : "ki"),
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
// Banner único de summons (Jesus, 2027-01-01): todos los personajes
// invocables de la Saga 1 en un solo banner, sin pestañas ni bloqueo.
export const BANNERS: Banner[] = [
  { id: "saga1", name: "Sagas 1-4 · La Última Leyenda", desc: "Todos los personajes invocables de las Sagas 1, 2, 3 y 4 en un solo banner, incluidos Bardo el Saqueador, Madame Vela, Torga y Pina. Kion, El Kaio Vael, Nailo, Kail, Akyo y las formas SSJ Legendario 3 y Super Saiyan 2 se consiguen en la historia.", cost1: 10, cost10: 100, pool: (c) => c.obtain === "gacha", rates: BASE_RATES },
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
// Temporadas online (Jesus, 2027-01-01): duran 1 mes natural
// (Europe/Madrid). Al cambiar de mes la clasificación se resetea
// (todos a 1.000 puntos, victorias/derrotas de temporada a 0) y cada
// perfil recibe recompensa según el puesto en el que acabó la
// temporada anterior: cuanto mejor puesto, más gemas, más zeni y
// más Bolas de Dragón.
export function seasonKey(d = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Madrid", year: "numeric", month: "2-digit",
  }).formatToParts(d);
  const year = parts.find((x) => x.type === "year")?.value ?? String(d.getUTCFullYear());
  const month = parts.find((x) => x.type === "month")?.value
    ?? String(d.getUTCMonth() + 1).padStart(2, "0");
  return `${year}-${month}`;
}
const SEASON_MONTHS = ["enero", "febrero", "marzo", "abril", "mayo", "junio",
  "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
export function seasonLabel(key: string): string {
  const m = /^(\d{4})-(\d{2})$/.exec(key);
  if (!m) return key;
  return `${SEASON_MONTHS[Number(m[2]) - 1] ?? m[2]} ${m[1]}`;
}
/** Instante (ms) en que termina la temporada: día 1 del mes siguiente
 *  a las 00:00 Europe/Madrid. */
export function seasonEndMs(key: string): number {
  const m = /^(\d{4})-(\d{2})$/.exec(key);
  if (!m) return 0;
  let year = Number(m[1]); let month = Number(m[2]) + 1;
  if (month > 12) { month = 1; year += 1; }
  // Medianoche Madrid = 23:00 UTC en invierno / 22:00 UTC en verano;
  // se resuelve probando ambos desfases contra Intl.
  for (const offsetH of [1, 2]) {
    const t = Date.UTC(year, month - 1, 1, 0, 0, 0) - offsetH * 3600_000;
    const hh = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Madrid", hour: "2-digit", hourCycle: "h23",
    }).format(new Date(t));
    if (hh === "00") return t;
  }
  return Date.UTC(year, month - 1, 1);
}
export interface SeasonReward { gems: number; zeni: number; dragonBalls: number }
export const SEASON_REWARD_TIERS: { maxRank: number; label: string; reward: SeasonReward }[] = [
  { maxRank: 1, label: "1.º", reward: { gems: 500, zeni: 100_000, dragonBalls: 3 } },
  { maxRank: 2, label: "2.º", reward: { gems: 400, zeni: 80_000, dragonBalls: 2 } },
  { maxRank: 3, label: "3.º", reward: { gems: 300, zeni: 60_000, dragonBalls: 2 } },
  { maxRank: 10, label: "4.º–10.º", reward: { gems: 200, zeni: 40_000, dragonBalls: 1 } },
  { maxRank: 25, label: "11.º–25.º", reward: { gems: 120, zeni: 25_000, dragonBalls: 1 } },
  { maxRank: 50, label: "26.º–50.º", reward: { gems: 80, zeni: 15_000, dragonBalls: 0 } },
  { maxRank: 100, label: "51.º–100.º", reward: { gems: 50, zeni: 10_000, dragonBalls: 0 } },
  { maxRank: Number.POSITIVE_INFINITY, label: "101.º en adelante", reward: { gems: 30, zeni: 5_000, dragonBalls: 0 } },
];
export function seasonRewardForRank(rank: number): SeasonReward {
  const r = Math.max(1, Math.round(rank) || 1);
  return { ...(SEASON_REWARD_TIERS.find((t) => r <= t.maxRank) ?? SEASON_REWARD_TIERS.at(-1)!).reward };
}
