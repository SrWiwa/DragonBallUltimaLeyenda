ALTER TABLE profiles ADD COLUMN dragon_balls INTEGER NOT NULL DEFAULT 0;
--> statement-breakpoint
ALTER TABLE profiles ADD COLUMN move_reminders INTEGER NOT NULL DEFAULT 0;
--> statement-breakpoint
ALTER TABLE owned_cards ADD COLUMN rarity_xp INTEGER NOT NULL DEFAULT 0;
--> statement-breakpoint
ALTER TABLE owned_cards ADD COLUMN rarity_tier INTEGER NOT NULL DEFAULT 0;
--> statement-breakpoint
ALTER TABLE owned_cards ADD COLUMN forgotten TEXT NOT NULL DEFAULT '[]';
--> statement-breakpoint
ALTER TABLE owned_cards ADD COLUMN pending_learn TEXT NOT NULL DEFAULT '[]';
--> statement-breakpoint
UPDATE owned_cards SET rarity_xp = dupes * 50,
  rarity_tier = CASE
    WHEN dupes * 50 >= 1350 THEN 6
    WHEN dupes * 50 >= 1000 THEN 5
    WHEN dupes * 50 >= 700 THEN 4
    WHEN dupes * 50 >= 450 THEN 3
    WHEN dupes * 50 >= 250 THEN 2
    WHEN dupes * 50 >= 100 THEN 1
    ELSE 0 END;
