-- Study drafts: in-progress work autosaved per user (PR 1 of the
-- study UX fix sequence: routes + draft persistence).
--
-- One row per draft: DSA code (kind='dsa-code', item_id=exercise id,
-- language=judge language), SD rubric answers (kind='sd-rubric',
-- item_id=prompt id, language=''), unit notes (kind='unit-note',
-- item_id='<section>:<unit id>', language=''). payload is JSON owned
-- by the client component; the server validates kind/size only.
-- Last-write-wins on updated_at (client clock, ISO 8601); the client
-- also keeps a localStorage copy and restores whichever is newest.
--
-- Additive only. Rollout is forgiving: apply before or after deploy.
-- Until this table exists the drafts API answers 503 and the client
-- falls back to localStorage-only drafts with a visible indicator;
-- no other study API depends on this table.

CREATE TABLE study_drafts (
  user_id TEXT NOT NULL,
  kind TEXT NOT NULL,
  item_id TEXT NOT NULL,
  language TEXT NOT NULL DEFAULT '',
  payload TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (user_id, kind, item_id, language)
);
