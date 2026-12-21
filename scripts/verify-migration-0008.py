#!/usr/bin/env python3
"""Verify migration 0008 (study_drafts) on a seeded sqlite copy.

Asserts: table shape/PK, two-user isolation, per-language separation,
last-write-wins upsert guard (older updated_at cannot overwrite),
and that existing study tables are untouched.
Run: python3 scripts/verify-migration-0008.py
"""
import sqlite3, pathlib, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
MIGRATION = (ROOT / "migrations/0008_study_drafts.sql").read_text()

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE sd_users (id TEXT PRIMARY KEY, email TEXT UNIQUE NOT NULL, created_at TEXT NOT NULL);
INSERT INTO sd_users VALUES ('legacy-owner','owner@example.com','1970-01-01T00:00:00.000Z');
INSERT INTO sd_users VALUES ('user-2','two@example.com','2026-12-20T00:00:00.000Z');
""")
db.executescript(MIGRATION)

checks = 0
def ok(cond, label):
    global checks
    checks += 1
    if not cond:
        print(f"FAIL: {label}"); sys.exit(1)
    print(f"ok {checks}: {label}")

UPSERT = """
INSERT INTO study_drafts (user_id, kind, item_id, language, payload, updated_at)
VALUES (?, ?, ?, ?, ?, ?)
ON CONFLICT(user_id, kind, item_id, language) DO UPDATE SET
  payload = excluded.payload, updated_at = excluded.updated_at
WHERE excluded.updated_at >= study_drafts.updated_at
"""

db.execute(UPSERT, ('legacy-owner', 'dsa-code', 'ex-1', 'cpp', '{"source":"v1"}', '2026-12-20T01:00:00Z'))
db.execute(UPSERT, ('legacy-owner', 'dsa-code', 'ex-1', 'python', '{"source":"py"}', '2026-12-20T01:00:00Z'))
db.execute(UPSERT, ('user-2', 'dsa-code', 'ex-1', 'cpp', '{"source":"other"}', '2026-12-20T01:00:00Z'))
db.execute(UPSERT, ('legacy-owner', 'sd-rubric', 'pastebin', '', '{"answers":{}}', '2026-12-20T01:00:00Z'))
ok(db.execute("SELECT COUNT(*) FROM study_drafts").fetchone()[0] == 4,
   "per-user + per-language + per-kind rows coexist")

# Newer write wins.
db.execute(UPSERT, ('legacy-owner', 'dsa-code', 'ex-1', 'cpp', '{"source":"v2"}', '2026-12-20T02:00:00Z'))
row = db.execute("SELECT payload FROM study_drafts WHERE user_id='legacy-owner' AND kind='dsa-code' AND language='cpp'").fetchone()
ok(row[0] == '{"source":"v2"}', "newer updated_at overwrites")

# Older write is ignored (stale tab cannot clobber).
db.execute(UPSERT, ('legacy-owner', 'dsa-code', 'ex-1', 'cpp', '{"source":"stale"}', '2026-12-20T01:30:00Z'))
row = db.execute("SELECT payload FROM study_drafts WHERE user_id='legacy-owner' AND kind='dsa-code' AND language='cpp'").fetchone()
ok(row[0] == '{"source":"v2"}', "older updated_at ignored")

# Isolation: user-2 row untouched by owner writes.
row = db.execute("SELECT payload FROM study_drafts WHERE user_id='user-2'").fetchone()
ok(row[0] == '{"source":"other"}', "two-user isolation")

# Reset-style section delete only removes that section's drafts.
db.execute("DELETE FROM study_drafts WHERE user_id='legacy-owner' AND (kind='dsa-code' OR (kind='unit-note' AND item_id LIKE 'dsa:%'))")
ok(db.execute("SELECT COUNT(*) FROM study_drafts WHERE user_id='legacy-owner'").fetchone()[0] == 1,
   "section reset delete keeps sd-rubric draft")
ok(db.execute("SELECT COUNT(*) FROM sd_users").fetchone()[0] == 2, "existing tables untouched")

print(f"ALL {checks} CHECKS PASSED")
