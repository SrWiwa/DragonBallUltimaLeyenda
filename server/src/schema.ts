import { integer, primaryKey, sqliteTable, text, unique } from "drizzle-orm/sqlite-core";

export const profiles = sqliteTable("profiles", {
  id: text("id").primaryKey(),
  heroName: text("hero_name"),
  heroGender: text("hero_gender").notNull().default("chico"),
  displayName: text("display_name"),
  zeni: integer("zeni").notNull().default(0),
  stones: integer("stones").notNull().default(0),
  storyChapter: integer("story_chapter").notNull().default(0),
  towerFloor: integer("tower_floor").notNull().default(1),
  rankedPoints: integer("ranked_points").notNull().default(1000),
  season: text("season").notNull().default(""),
  dragonBalls: integer("dragon_balls").notNull().default(0),
  moveReminders: integer("move_reminders").notNull().default(0),
  wins: integer("wins").notNull().default(0),
  lastDaily: text("last_daily").notNull().default(""),
  summonPity: integer("summon_pity").notNull().default(0),
  achievements: text("achievements").notNull().default("[]"),
  losses: integer("losses").notNull().default(0),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date()),
});

export const ownedCards = sqliteTable("owned_cards", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  profileId: text("profile_id").notNull(),
  cardId: text("card_id").notNull(),
  level: integer("level").notNull().default(1),
  xp: integer("xp").notNull().default(0),
  dupes: integer("dupes").notNull().default(0),
  rarityXp: integer("rarity_xp").notNull().default(0),
  rarityTier: integer("rarity_tier").notNull().default(0),
  equipped: text("equipped").notNull().default("[]"),
  forgotten: text("forgotten").notNull().default("[]"),
  pendingLearn: text("pending_learn").notNull().default("[]"),
  version: integer("version").notNull().default(0),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date()),
}, (t) => [unique().on(t.profileId, t.cardId)]);

export const teamSlots = sqliteTable("team_slots", {
  profileId: text("profile_id").notNull(),
  slot: integer("slot").notNull(),
  cardId: text("card_id").notNull(),
}, (t) => [primaryKey({ columns: [t.profileId, t.slot] })]);

export const pveBattles = sqliteTable("pve_battles", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  profileId: text("profile_id").notNull(),
  mode: text("mode").notNull(),
  chapterId: integer("chapter_id"),
  difficulty: text("difficulty").notNull(),
  state: text("state").notNull(),
  status: text("status").notNull().default("active"),
  rewards: text("rewards"),
  team: text("team").notNull().default("[]"),
  version: integer("version").notNull().default(0),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date()),
});

// Reclamos de recompensa: cada operación que paga (recompensas PvE, ranked,
// summons, entrenamiento…) se aplica una sola vez y en una sola transacción
// (batch) guardada por su reclamo: pending -> spent -> done.
export const rewardClaims = sqliteTable("reward_claims", {
  id: text("id").primaryKey(),
  status: text("status").notNull().default("pending"),
  payload: text("payload"),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date()),
});

export const pvpQueue = sqliteTable("pvp_queue", {
  profileId: text("profile_id").primaryKey(),
  joinedAt: integer("joined_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date()),
});

export const pvpBattles = sqliteTable("pvp_battles", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  aProfile: text("a_profile").notNull(),
  bProfile: text("b_profile").notNull(),
  state: text("state").notNull(),
  moveA: text("move_a"),
  moveB: text("move_b"),
  status: text("status").notNull().default("active"),
  winnerProfile: text("winner_profile"),
  version: integer("version").notNull().default(0),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date()),
});
