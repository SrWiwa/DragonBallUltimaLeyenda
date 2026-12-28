CREATE TABLE reward_claims (
  id TEXT PRIMARY KEY,
  status TEXT NOT NULL DEFAULT 'pending',
  payload TEXT,
  created_at INTEGER NOT NULL
);
