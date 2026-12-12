CREATE TABLE IF NOT EXISTS birthday_delivery (
 date TEXT PRIMARY KEY, status TEXT NOT NULL, greeting_index INTEGER, people INTEGER NOT NULL DEFAULT 0,
 message_id INTEGER, video_status TEXT NOT NULL DEFAULT 'pending', updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS birthday_used_greetings (
 greeting_index INTEGER PRIMARY KEY
);
