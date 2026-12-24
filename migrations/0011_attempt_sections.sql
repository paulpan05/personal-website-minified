-- Platform generalization (Dec 23 2026): section-scope the two
-- attempt tables so any registered section can own rubric attempts
-- and judge submissions, not just System Design / DSA.
--
-- judge_submissions rows are all DSA today; study_rubric_attempts
-- rows are all System Design. The column defaults carry that
-- attribution, the UPDATEs backfill it explicitly, and the defaults
-- also keep old-code inserts (which do not name the column)
-- correctly attributed during rollout.
--
-- Rollout contract: forgiving order. The generalized code probes
-- for the column (PRAGMA table_info) and runs section-scoped when
-- present, legacy-shaped when absent, so deploy-before-migration
-- and migration-before-deploy are both safe. Existing sections
-- behave identically either way; a future section's attempt writes
-- are refused/deferred until this migration lands rather than
-- stored unscoped. Apply with:
--   npx wrangler d1 migrations apply DB --remote
-- or paste this file into the D1 console. Verify afterwards:
--   PRAGMA table_info(judge_submissions);
--   PRAGMA table_info(study_rubric_attempts);
-- (each must list a `section` column).

ALTER TABLE judge_submissions
  ADD COLUMN section TEXT NOT NULL DEFAULT 'dsa';
UPDATE judge_submissions SET section = 'dsa' WHERE section IS NULL OR section = '';
CREATE INDEX idx_judge_submissions_user_section
  ON judge_submissions (user_id, section, id DESC);

ALTER TABLE study_rubric_attempts
  ADD COLUMN section TEXT NOT NULL DEFAULT 'system-design';
UPDATE study_rubric_attempts SET section = 'system-design' WHERE section IS NULL OR section = '';
CREATE INDEX idx_study_rubric_attempts_user_section
  ON study_rubric_attempts (user_id, section, id DESC);
