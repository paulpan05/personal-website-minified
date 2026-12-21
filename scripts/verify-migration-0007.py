#!/usr/bin/env python3
"""Verify migration 0007 on a seeded sqlite copy of the production schema.

Seeds the post-0006 schema with the owner (legacy-owner) + a second user,
applies migrations/0007_study_hub_dsa.sql, and asserts: existing SD data
preserved exactly, section isolation, two-user isolation, new judging
tables, and old-code rollout-window behavior (reads + appends OK,
old upsert conflict target fails). Run: python3 scripts/verify-migration-0007.py
"""
import sqlite3, pathlib, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
MIGRATION = (ROOT / "migrations/0007_study_hub_dsa.sql").read_text()

PRE_SCHEMA = """
CREATE TABLE sd_users (id TEXT PRIMARY KEY, email TEXT UNIQUE NOT NULL, created_at TEXT NOT NULL);
CREATE TABLE sd_topic_progress (user_id TEXT NOT NULL DEFAULT 'legacy-owner', topic_id TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'not-started', confidence INTEGER NOT NULL DEFAULT 0,
  bookmark INTEGER NOT NULL DEFAULT 0, note TEXT NOT NULL DEFAULT '', updated_at TEXT NOT NULL,
  PRIMARY KEY (user_id, topic_id));
CREATE TABLE sd_card_state (user_id TEXT NOT NULL DEFAULT 'legacy-owner', card_id TEXT NOT NULL,
  ease REAL NOT NULL DEFAULT 2.5, interval_days REAL NOT NULL DEFAULT 0,
  repetitions INTEGER NOT NULL DEFAULT 0, due_at TEXT NOT NULL, updated_at TEXT NOT NULL,
  PRIMARY KEY (user_id, card_id));
CREATE TABLE sd_quiz_attempts (id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT NOT NULL DEFAULT 'legacy-owner', scope TEXT NOT NULL, score INTEGER NOT NULL,
  total INTEGER NOT NULL, created_at TEXT NOT NULL);
CREATE INDEX idx_sd_quiz_attempts_user ON sd_quiz_attempts (user_id, id DESC);
CREATE TABLE sd_practice_sessions (id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT NOT NULL DEFAULT 'legacy-owner', question_id TEXT NOT NULL,
  notes TEXT NOT NULL DEFAULT '', rating INTEGER NOT NULL DEFAULT 0,
  duration_sec INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL);
CREATE INDEX idx_sd_practice_sessions_user ON sd_practice_sessions (user_id, id DESC);
CREATE TABLE sd_settings (user_id TEXT NOT NULL DEFAULT 'legacy-owner', key TEXT NOT NULL,
  value TEXT NOT NULL, PRIMARY KEY (user_id, key));
CREATE TABLE sd_activity (user_id TEXT NOT NULL DEFAULT 'legacy-owner', day TEXT NOT NULL,
  count INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (user_id, day));
"""

checks = 0
def ok(cond, label):
    global checks
    checks += 1
    if not cond:
        print(f"FAIL: {label}"); sys.exit(1)
    print(f"ok {checks}: {label}")

db = sqlite3.connect(":memory:")
db.executescript(PRE_SCHEMA)
db.executescript("""
INSERT INTO sd_users VALUES ('legacy-owner','owner@example.com','1970-01-01T00:00:00.000Z');
INSERT INTO sd_users VALUES ('user-2','two@example.com','2026-12-20T00:00:00.000Z');
INSERT INTO sd_topic_progress VALUES ('legacy-owner','ddia-tradeoffs','done',4,1,'note','2026-12-20T01:00:00Z');
INSERT INTO sd_topic_progress VALUES ('user-2','ddia-tradeoffs','in-progress',2,0,'','2026-12-20T01:00:00Z');
INSERT INTO sd_card_state VALUES ('legacy-owner','card-1',2.6,6,2,'2026-12-26T00:00:00Z','2026-12-20T01:00:00Z');
INSERT INTO sd_quiz_attempts (user_id,scope,score,total,created_at) VALUES ('legacy-owner','all',40,51,'2026-12-20T01:00:00Z');
INSERT INTO sd_practice_sessions (user_id,question_id,notes,rating,duration_sec,created_at)
  VALUES ('legacy-owner','pastebin','n',3,1800,'2026-12-20T01:00:00Z');
INSERT INTO sd_settings VALUES ('legacy-owner','plan','normal');
INSERT INTO sd_activity VALUES ('legacy-owner','2026-12-20',3);
""")
db.executescript(MIGRATION)

row = db.execute("SELECT section,status,confidence,bookmark,note FROM sd_topic_progress WHERE user_id='legacy-owner'").fetchone()
ok(row == ('system-design','done',4,1,'note'), "owner SD topic preserved with section")
ok(db.execute("SELECT COUNT(*) FROM sd_users").fetchone()[0] == 2, "users untouched")
ok(db.execute("SELECT value FROM sd_settings WHERE user_id='legacy-owner' AND key='plan'").fetchone()[0] == 'normal', "settings preserved")
ok(db.execute("SELECT count FROM sd_activity WHERE user_id='legacy-owner'").fetchone()[0] == 3, "activity preserved")
ok(db.execute("SELECT section,score,total FROM sd_quiz_attempts").fetchone() == ('system-design',40,51), "quiz preserved")
ok(db.execute("SELECT section,question_id,rating FROM sd_practice_sessions").fetchone() == ('system-design','pastebin',3), "practice preserved")
ok(db.execute("SELECT section,ease,interval_days FROM sd_card_state").fetchone() == ('system-design',2.6,6.0), "card preserved")

# Section + user isolation: same topic/card ids in dsa and for user-2 coexist
db.execute("INSERT INTO sd_topic_progress (user_id,section,topic_id,status,updated_at) VALUES ('legacy-owner','dsa','hash-tables','done','t')")
db.execute("INSERT INTO sd_topic_progress (user_id,section,topic_id,status,updated_at) VALUES ('user-2','dsa','hash-tables','in-progress','t')")
db.execute("INSERT INTO sd_card_state (user_id,section,card_id,due_at,updated_at) VALUES ('legacy-owner','dsa','card-1','t','t')")
ok(db.execute("SELECT COUNT(*) FROM sd_topic_progress WHERE section='dsa'").fetchone()[0] == 2, "dsa topics isolated by user")
ok(db.execute("SELECT COUNT(*) FROM sd_card_state WHERE card_id='card-1'").fetchone()[0] == 2, "same card id across sections")
# New-code upsert shape
db.execute("""INSERT INTO sd_topic_progress (user_id,section,topic_id,status,updated_at)
  VALUES ('legacy-owner','dsa','hash-tables','in-progress','t2')
  ON CONFLICT(user_id,section,topic_id) DO UPDATE SET status=excluded.status""")
ok(db.execute("SELECT status FROM sd_topic_progress WHERE user_id='legacy-owner' AND section='dsa'").fetchone()[0] == 'in-progress', "new upsert works")
ok(db.execute("SELECT status FROM sd_topic_progress WHERE user_id='legacy-owner' AND section='system-design'").fetchone()[0] == 'done', "SD row untouched by DSA upsert")

# Judging tables
db.execute("""INSERT INTO judge_submissions (user_id,exercise_id,language,source,verdict,tests_passed,tests_total,runtime_ms,created_at)
  VALUES ('legacy-owner','dsa-ex-1','cpp','int main(){}','accepted',8,8,42,'t')""")
db.execute("""INSERT INTO sd_rubric_attempts (user_id,prompt_id,answers,checked_criteria,score,total_points,created_at)
  VALUES ('legacy-owner','pastebin','{}','[]',55,100,'t')""")
ok(db.execute("SELECT verdict FROM judge_submissions").fetchone()[0] == 'accepted', "judge_submissions writable")
ok(db.execute("SELECT score FROM sd_rubric_attempts").fetchone()[0] == 55, "sd_rubric_attempts writable")
ok(db.execute("SELECT ai_feedback FROM sd_rubric_attempts").fetchone()[0] == '', "ai_feedback defaults empty")

# Rollout window: old-code read + append OK, old upsert fails (documented)
ok(len(db.execute("SELECT topic_id,status FROM sd_topic_progress WHERE user_id='legacy-owner'").fetchall()) >= 1, "old-code read OK in window")
db.execute("INSERT INTO sd_quiz_attempts (user_id,scope,score,total,created_at) VALUES ('legacy-owner','all',1,2,'t')")
ok(db.execute("SELECT section FROM sd_quiz_attempts ORDER BY id DESC LIMIT 1").fetchone()[0] == 'system-design', "old-code append defaults to system-design")
try:
    db.execute("""INSERT INTO sd_topic_progress (user_id,topic_id,status,updated_at)
      VALUES ('legacy-owner','ddia-tradeoffs','done','t')
      ON CONFLICT(user_id,topic_id) DO UPDATE SET status=excluded.status""")
    ok(False, "old upsert must fail in window")
except sqlite3.OperationalError:
    ok(True, "old upsert fails in window (documented 503, no data loss)")

# Section-scoped reset leaves other section + other user intact
db.execute("DELETE FROM sd_topic_progress WHERE user_id='legacy-owner' AND section='dsa'")
ok(db.execute("SELECT COUNT(*) FROM sd_topic_progress WHERE user_id='legacy-owner' AND section='system-design'").fetchone()[0] == 1, "section reset scoped")
ok(db.execute("SELECT COUNT(*) FROM sd_topic_progress WHERE user_id='user-2'").fetchone()[0] == 2, "other user untouched by reset")

print(f"\nAll {checks} migration-0007 checks passed.")
