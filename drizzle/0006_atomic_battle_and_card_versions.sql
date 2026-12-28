ALTER TABLE pve_battles ADD COLUMN version INTEGER NOT NULL DEFAULT 0;
--> statement-breakpoint
ALTER TABLE pvp_battles ADD COLUMN version INTEGER NOT NULL DEFAULT 0;
--> statement-breakpoint
ALTER TABLE owned_cards ADD COLUMN version INTEGER NOT NULL DEFAULT 0;
--> statement-breakpoint
CREATE UNIQUE INDEX pve_battles_one_active_per_profile ON pve_battles (profile_id) WHERE status = 'active';
