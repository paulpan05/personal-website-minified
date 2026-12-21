-- Study hub: generalize the System Design study tables to sections
-- (system-design + dsa) and add judging tables.
--
-- Existing rows are all System Design: the section column defaults to
-- 'system-design', so owner progress/settings/activity survive exactly.
-- sd_users, sd_settings (keys namespaced per section by the client:
-- legacy unprefixed keys are System Design, 'dsa.*' keys are DSA), and
-- sd_activity (shared streak across sections) are untouched.
--
-- Rollout contract (see docs/system-design-study.md):
--   1. Apply this migration to production D1.
--   2. Deploy the new code immediately after.
-- Between 1 and 2 the old code still serves reads (its unscoped SELECTs
-- return the owner's System Design rows; no DSA rows can exist yet) and
-- append-only inserts (quiz/practice) land with the section default.
-- Old upserts (ON CONFLICT(user_id, topic_id) etc.) fail in that window
-- because the conflict target is now the three-column key — writes
-- answer 503, nothing is lost, window is minutes. Same inherent brief
-- write pause as migration 0006.
--
-- No foreign keys, same rationale as 0006. user_id/section are only
-- ever written by server code after identity resolution + validation.

-- Table rebuilds (SQLite cannot alter a primary key in place).

CREATE TABLE sd_topic_progress_new (
  user_id TEXT NOT NULL DEFAULT 'legacy-owner',
  section TEXT NOT NULL DEFAULT 'system-design',
  topic_id TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'not-started',
  confidence INTEGER NOT NULL DEFAULT 0,
  bookmark INTEGER NOT NULL DEFAULT 0,
  note TEXT NOT NULL DEFAULT '',
  updated_at TEXT NOT NULL,
  PRIMARY KEY (user_id, section, topic_id)
);
INSERT INTO sd_topic_progress_new
  (user_id, section, topic_id, status, confidence, bookmark, note, updated_at)
SELECT user_id, 'system-design', topic_id, status, confidence, bookmark, note, updated_at
FROM sd_topic_progress;
DROP TABLE sd_topic_progress;
ALTER TABLE sd_topic_progress_new RENAME TO sd_topic_progress;

CREATE TABLE sd_card_state_new (
  user_id TEXT NOT NULL DEFAULT 'legacy-owner',
  section TEXT NOT NULL DEFAULT 'system-design',
  card_id TEXT NOT NULL,
  ease REAL NOT NULL DEFAULT 2.5,
  interval_days REAL NOT NULL DEFAULT 0,
  repetitions INTEGER NOT NULL DEFAULT 0,
  due_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (user_id, section, card_id)
);
INSERT INTO sd_card_state_new
  (user_id, section, card_id, ease, interval_days, repetitions, due_at, updated_at)
SELECT user_id, 'system-design', card_id, ease, interval_days, repetitions, due_at, updated_at
FROM sd_card_state;
DROP TABLE sd_card_state;
ALTER TABLE sd_card_state_new RENAME TO sd_card_state;

CREATE TABLE sd_quiz_attempts_new (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT NOT NULL DEFAULT 'legacy-owner',
  section TEXT NOT NULL DEFAULT 'system-design',
  scope TEXT NOT NULL,
  score INTEGER NOT NULL,
  total INTEGER NOT NULL,
  created_at TEXT NOT NULL
);
INSERT INTO sd_quiz_attempts_new (id, user_id, section, scope, score, total, created_at)
SELECT id, user_id, 'system-design', scope, score, total, created_at
FROM sd_quiz_attempts;
DROP TABLE sd_quiz_attempts;
ALTER TABLE sd_quiz_attempts_new RENAME TO sd_quiz_attempts;
CREATE INDEX idx_sd_quiz_attempts_user
  ON sd_quiz_attempts (user_id, section, id DESC);

CREATE TABLE sd_practice_sessions_new (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT NOT NULL DEFAULT 'legacy-owner',
  section TEXT NOT NULL DEFAULT 'system-design',
  question_id TEXT NOT NULL,
  notes TEXT NOT NULL DEFAULT '',
  rating INTEGER NOT NULL DEFAULT 0,
  duration_sec INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL
);
INSERT INTO sd_practice_sessions_new
  (id, user_id, section, question_id, notes, rating, duration_sec, created_at)
SELECT id, user_id, 'system-design', question_id, notes, rating, duration_sec, created_at
FROM sd_practice_sessions;
DROP TABLE sd_practice_sessions;
ALTER TABLE sd_practice_sessions_new RENAME TO sd_practice_sessions;
CREATE INDEX idx_sd_practice_sessions_user
  ON sd_practice_sessions (user_id, section, id DESC);

-- DSA code-judge submissions. Source is stored so the user can revisit
-- attempts; verdicts come from the judge container, never the client.
CREATE TABLE judge_submissions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT NOT NULL,
  exercise_id TEXT NOT NULL,
  language TEXT NOT NULL,
  source TEXT NOT NULL,
  verdict TEXT NOT NULL,
  tests_passed INTEGER NOT NULL DEFAULT 0,
  tests_total INTEGER NOT NULL DEFAULT 0,
  runtime_ms INTEGER NOT NULL DEFAULT 0,
  detail TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL
);
CREATE INDEX idx_judge_submissions_user
  ON judge_submissions (user_id, id DESC);
CREATE INDEX idx_judge_submissions_user_exercise
  ON judge_submissions (user_id, exercise_id, id DESC);

-- System Design rubric attempts: structured answers + self-scored
-- criterion ids; score is recomputed server-side from rubric data.
-- ai_feedback stays empty until an AI grading provider is configured
-- (seam in src/lib/study/ai-grading.ts; self-scoring works without it).
CREATE TABLE sd_rubric_attempts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT NOT NULL,
  prompt_id TEXT NOT NULL,
  answers TEXT NOT NULL DEFAULT '{}',
  checked_criteria TEXT NOT NULL DEFAULT '[]',
  score INTEGER NOT NULL DEFAULT 0,
  total_points INTEGER NOT NULL DEFAULT 0,
  duration_sec INTEGER NOT NULL DEFAULT 0,
  ai_feedback TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL
);
CREATE INDEX idx_sd_rubric_attempts_user
  ON sd_rubric_attempts (user_id, id DESC);
