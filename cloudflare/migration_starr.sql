CREATE TABLE IF NOT EXISTS starr_claims (
 date TEXT NOT NULL, person_key TEXT NOT NULL, user_id TEXT NOT NULL,
 asset TEXT NOT NULL, rarity TEXT NOT NULL, title TEXT NOT NULL, reward TEXT NOT NULL,
 delivery INTEGER NOT NULL DEFAULT 0,
 PRIMARY KEY(date,person_key), UNIQUE(date,user_id)
);
