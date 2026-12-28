DROP TABLE IF EXISTS entries;
--> statement-breakpoint
DROP TABLE IF EXISTS entry_details;
--> statement-breakpoint
CREATE TABLE profiles (
  id TEXT PRIMARY KEY,
  hero_name TEXT,
  display_name TEXT,
  zeni INTEGER NOT NULL DEFAULT 0,
  stones INTEGER NOT NULL DEFAULT 0,
  story_chapter INTEGER NOT NULL DEFAULT 0,
  tower_floor INTEGER NOT NULL DEFAULT 1,
  ranked_points INTEGER NOT NULL DEFAULT 1000,
  season TEXT NOT NULL DEFAULT '',
  wins INTEGER NOT NULL DEFAULT 0,
  losses INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE owned_cards (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_id TEXT NOT NULL,
  card_id TEXT NOT NULL,
  level INTEGER NOT NULL DEFAULT 1,
  xp INTEGER NOT NULL DEFAULT 0,
  dupes INTEGER NOT NULL DEFAULT 0,
  equipped TEXT NOT NULL DEFAULT '[]',
  created_at INTEGER NOT NULL,
  UNIQUE(profile_id, card_id)
);
--> statement-breakpoint
CREATE TABLE team_slots (
  profile_id TEXT NOT NULL,
  slot INTEGER NOT NULL,
  card_id TEXT NOT NULL,
  PRIMARY KEY(profile_id, slot)
);
--> statement-breakpoint
CREATE TABLE pvp_queue (
  profile_id TEXT PRIMARY KEY,
  joined_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE pvp_battles (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  a_profile TEXT NOT NULL,
  b_profile TEXT NOT NULL,
  state TEXT NOT NULL,
  move_a TEXT,
  move_b TEXT,
  status TEXT NOT NULL DEFAULT 'active',
  winner_profile TEXT,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
