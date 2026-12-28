ALTER TABLE profiles ADD COLUMN last_daily TEXT NOT NULL DEFAULT '';
--> statement-breakpoint
ALTER TABLE profiles ADD COLUMN summon_pity INTEGER NOT NULL DEFAULT 0;
--> statement-breakpoint
ALTER TABLE profiles ADD COLUMN achievements TEXT NOT NULL DEFAULT '[]';
