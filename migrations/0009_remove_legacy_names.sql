-- Remove legacy system-design-era naming from the study schema
-- (user direction 2026-12-21: even the invisibles).
--
-- Renames: sd_* tables -> study_* (indexes idx_sd_* -> idx_study_*),
-- owner user_id 'legacy-owner' -> 'owner' everywhere, unprefixed
-- System Design settings keys -> 'system-design.*', draft kind
-- 'sd-rubric' -> 'system-design-rubric'. Table rebuilds also drop the
-- DEFAULT 'legacy-owner' column defaults left by migrations 0006/0007.
-- judge_submissions / study_drafts names are already current; only
-- their user_id / kind values are updated.
--
-- DEPLOY ORDER (breaking): apply this migration and deploy the matching
-- code back to back. Old code reads sd_* tables and unprefixed keys, so
-- between migration and deploy study APIs answer 503; no data is lost.
-- Apply: npx wrangler d1 migrations apply DB --remote
-- Verify before: SELECT id, email FROM sd_users;  -- expect one
-- 'legacy-owner' row with the owner's real email, and no 'owner' id.
-- Rollback: restore from D1 Time Travel to just before this migration
-- (npx wrangler d1 time-travel restore DB --remote --timestamp=<unix>)
-- and redeploy the previous code. There is no down migration.

-- Users table + owner id.
ALTER TABLE sd_users RENAME TO study_users;
UPDATE study_users SET id = 'owner' WHERE id = 'legacy-owner';

-- Rebuilds: new name, no legacy column defaults, owner id rewritten.
CREATE TABLE study_topic_progress (
  user_id TEXT NOT NULL,
  section TEXT NOT NULL DEFAULT 'system-design',
  topic_id TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'not-started',
  confidence INTEGER NOT NULL DEFAULT 0,
  bookmark INTEGER NOT NULL DEFAULT 0,
  note TEXT NOT NULL DEFAULT '',
  updated_at TEXT NOT NULL,
  PRIMARY KEY (user_id, section, topic_id)
);
INSERT INTO study_topic_progress
  (user_id, section, topic_id, status, confidence, bookmark, note, updated_at)
SELECT CASE user_id WHEN 'legacy-owner' THEN 'owner' ELSE user_id END,
  section, topic_id, status, confidence, bookmark, note, updated_at
FROM sd_topic_progress;
DROP TABLE sd_topic_progress;

CREATE TABLE study_card_state (
  user_id TEXT NOT NULL,
  section TEXT NOT NULL DEFAULT 'system-design',
  card_id TEXT NOT NULL,
  ease REAL NOT NULL DEFAULT 2.5,
  interval_days REAL NOT NULL DEFAULT 0,
  repetitions INTEGER NOT NULL DEFAULT 0,
  due_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (user_id, section, card_id)
);
INSERT INTO study_card_state
  (user_id, section, card_id, ease, interval_days, repetitions, due_at, updated_at)
SELECT CASE user_id WHEN 'legacy-owner' THEN 'owner' ELSE user_id END,
  section, card_id, ease, interval_days, repetitions, due_at, updated_at
FROM sd_card_state;
DROP TABLE sd_card_state;

CREATE TABLE study_quiz_attempts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT NOT NULL,
  section TEXT NOT NULL DEFAULT 'system-design',
  scope TEXT NOT NULL,
  score INTEGER NOT NULL,
  total INTEGER NOT NULL,
  created_at TEXT NOT NULL
);
INSERT INTO study_quiz_attempts (id, user_id, section, scope, score, total, created_at)
SELECT id, CASE user_id WHEN 'legacy-owner' THEN 'owner' ELSE user_id END,
  section, scope, score, total, created_at
FROM sd_quiz_attempts;
DROP TABLE sd_quiz_attempts;
CREATE INDEX idx_study_quiz_attempts_user
  ON study_quiz_attempts (user_id, section, id DESC);

CREATE TABLE study_practice_sessions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT NOT NULL,
  section TEXT NOT NULL DEFAULT 'system-design',
  question_id TEXT NOT NULL,
  notes TEXT NOT NULL DEFAULT '',
  rating INTEGER NOT NULL DEFAULT 0,
  duration_sec INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL
);
INSERT INTO study_practice_sessions
  (id, user_id, section, question_id, notes, rating, duration_sec, created_at)
SELECT id, CASE user_id WHEN 'legacy-owner' THEN 'owner' ELSE user_id END,
  section, question_id, notes, rating, duration_sec, created_at
FROM sd_practice_sessions;
DROP TABLE sd_practice_sessions;
CREATE INDEX idx_study_practice_sessions_user
  ON study_practice_sessions (user_id, section, id DESC);

-- Settings: prefixed keys copied first so they win conflicts; then
-- unprefixed System Design keys are prefixed and copied if absent.
CREATE TABLE study_settings (
  user_id TEXT NOT NULL,
  key TEXT NOT NULL,
  value TEXT NOT NULL,
  PRIMARY KEY (user_id, key)
);
INSERT INTO study_settings (user_id, key, value)
SELECT CASE user_id WHEN 'legacy-owner' THEN 'owner' ELSE user_id END, key, value
FROM sd_settings WHERE key LIKE '%.%';
INSERT OR IGNORE INTO study_settings (user_id, key, value)
SELECT CASE user_id WHEN 'legacy-owner' THEN 'owner' ELSE user_id END,
  'system-design.' || key, value
FROM sd_settings WHERE key NOT LIKE '%.%';
DROP TABLE sd_settings;

CREATE TABLE study_activity (
  user_id TEXT NOT NULL,
  day TEXT NOT NULL,
  count INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, day)
);
INSERT INTO study_activity (user_id, day, count)
SELECT CASE user_id WHEN 'legacy-owner' THEN 'owner' ELSE user_id END, day, count
FROM sd_activity;
DROP TABLE sd_activity;

-- Rubric attempts: rename only (no legacy defaults in its schema).
ALTER TABLE sd_rubric_attempts RENAME TO study_rubric_attempts;
DROP INDEX idx_sd_rubric_attempts_user;
CREATE INDEX idx_study_rubric_attempts_user
  ON study_rubric_attempts (user_id, id DESC);
UPDATE study_rubric_attempts SET user_id = 'owner' WHERE user_id = 'legacy-owner';

-- Already-current tables: value updates only.
UPDATE judge_submissions SET user_id = 'owner' WHERE user_id = 'legacy-owner';
UPDATE study_drafts SET user_id = 'owner' WHERE user_id = 'legacy-owner';
UPDATE study_drafts SET kind = 'system-design-rubric' WHERE kind = 'sd-rubric';
