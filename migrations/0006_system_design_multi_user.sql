-- System Design study tab: multi-user-ready data partitioning.
--
-- Every sd_* progress table gains a user_id so invite-only users (extra
-- emails on the Cloudflare Access policy) each get an isolated dataset,
-- and a future public-signup auth swap only has to replace the identity
-- resolver (src/lib/system-design/identity.ts), not the data layer.
--
-- Rollout contract (see docs/system-design-study.md):
--   1. Apply this migration to production D1.
--   2. Immediately run the one-line owner backfill from the doc (sets the
--      real owner email on the placeholder row below). The owner's email
--      is deliberately NOT committed to this public repo.
--   3. Deploy the new code right after.
-- Between 1 and 3 the old code still serves reads (unscoped SELECTs return
-- the owner's rows) and append-only inserts (quiz/practice) land on the
-- placeholder user via the DEFAULT below. Old upserts
-- (ON CONFLICT(topic_id) etc.) fail in that window because the conflict
-- target is now the composite key — writes answer 503, nothing is lost,
-- and the window is minutes if 1-3 run back to back. There is no schema
-- that keeps both the old single-column conflict target and per-user
-- rows, so a brief write pause is inherent to the migration.
--
-- sd_users.id is a stable opaque id (UUID for real users), never the
-- email: email changes and future OAuth subjects must not orphan data.
-- A future identities table (provider, subject, user_id) maps external
-- logins onto sd_users; email stays a unique contact/lookup key for now.
-- No foreign keys: D1/SQLite FK enforcement is pragma-dependent and a
-- missing parent row must never break the rollout window; user_id is
-- only ever written by the server-side resolver.

CREATE TABLE IF NOT EXISTS sd_users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  created_at TEXT NOT NULL
);

-- Placeholder owner: pre-migration rows and old-code inserts during the
-- rollout window belong to this row until the doc's backfill statement
-- replaces the placeholder email with the owner's real email. After the
-- backfill the identity resolver finds this row by email, so the owner
-- keeps the same id and all existing progress.
INSERT OR IGNORE INTO sd_users (id, email, created_at)
VALUES ('legacy-owner', 'legacy-owner@placeholder.invalid', '1970-01-01T00:00:00.000Z');

-- Table rebuilds (SQLite cannot alter a primary key in place).

CREATE TABLE sd_topic_progress_new (
  user_id TEXT NOT NULL DEFAULT 'legacy-owner',
  topic_id TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'not-started',
  confidence INTEGER NOT NULL DEFAULT 0,
  bookmark INTEGER NOT NULL DEFAULT 0,
  note TEXT NOT NULL DEFAULT '',
  updated_at TEXT NOT NULL,
  PRIMARY KEY (user_id, topic_id)
);
INSERT INTO sd_topic_progress_new
  (user_id, topic_id, status, confidence, bookmark, note, updated_at)
SELECT 'legacy-owner', topic_id, status, confidence, bookmark, note, updated_at
FROM sd_topic_progress;
DROP TABLE sd_topic_progress;
ALTER TABLE sd_topic_progress_new RENAME TO sd_topic_progress;

CREATE TABLE sd_card_state_new (
  user_id TEXT NOT NULL DEFAULT 'legacy-owner',
  card_id TEXT NOT NULL,
  ease REAL NOT NULL DEFAULT 2.5,
  interval_days REAL NOT NULL DEFAULT 0,
  repetitions INTEGER NOT NULL DEFAULT 0,
  due_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (user_id, card_id)
);
INSERT INTO sd_card_state_new
  (user_id, card_id, ease, interval_days, repetitions, due_at, updated_at)
SELECT 'legacy-owner', card_id, ease, interval_days, repetitions, due_at, updated_at
FROM sd_card_state;
DROP TABLE sd_card_state;
ALTER TABLE sd_card_state_new RENAME TO sd_card_state;

CREATE TABLE sd_quiz_attempts_new (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT NOT NULL DEFAULT 'legacy-owner',
  scope TEXT NOT NULL,
  score INTEGER NOT NULL,
  total INTEGER NOT NULL,
  created_at TEXT NOT NULL
);
INSERT INTO sd_quiz_attempts_new (id, user_id, scope, score, total, created_at)
SELECT id, 'legacy-owner', scope, score, total, created_at
FROM sd_quiz_attempts;
DROP TABLE sd_quiz_attempts;
ALTER TABLE sd_quiz_attempts_new RENAME TO sd_quiz_attempts;
CREATE INDEX idx_sd_quiz_attempts_user
  ON sd_quiz_attempts (user_id, id DESC);

CREATE TABLE sd_practice_sessions_new (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT NOT NULL DEFAULT 'legacy-owner',
  question_id TEXT NOT NULL,
  notes TEXT NOT NULL DEFAULT '',
  rating INTEGER NOT NULL DEFAULT 0,
  duration_sec INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL
);
INSERT INTO sd_practice_sessions_new
  (id, user_id, question_id, notes, rating, duration_sec, created_at)
SELECT id, 'legacy-owner', question_id, notes, rating, duration_sec, created_at
FROM sd_practice_sessions;
DROP TABLE sd_practice_sessions;
ALTER TABLE sd_practice_sessions_new RENAME TO sd_practice_sessions;
CREATE INDEX idx_sd_practice_sessions_user
  ON sd_practice_sessions (user_id, id DESC);

CREATE TABLE sd_settings_new (
  user_id TEXT NOT NULL DEFAULT 'legacy-owner',
  key TEXT NOT NULL,
  value TEXT NOT NULL,
  PRIMARY KEY (user_id, key)
);
INSERT INTO sd_settings_new (user_id, key, value)
SELECT 'legacy-owner', key, value FROM sd_settings;
DROP TABLE sd_settings;
ALTER TABLE sd_settings_new RENAME TO sd_settings;

CREATE TABLE sd_activity_new (
  user_id TEXT NOT NULL DEFAULT 'legacy-owner',
  day TEXT NOT NULL,
  count INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, day)
);
INSERT INTO sd_activity_new (user_id, day, count)
SELECT 'legacy-owner', day, count FROM sd_activity;
DROP TABLE sd_activity;
ALTER TABLE sd_activity_new RENAME TO sd_activity;
