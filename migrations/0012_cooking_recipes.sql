-- Cooking recipes (cooking.paulpan.net / cooking.panpaul.com).
-- Public browse, owner-only writes (src/lib/cooking/recipes-server.ts);
-- same D1 database as study/auth. ingredients/steps/tips/tags are
-- JSON text: ingredient {name, amount|null, unit, note}, step
-- {title, body, minutes|null}. servings = base servings the
-- amounts are written for (the seed recipe is 2-3 人份, amounts
-- based on 2; the UI scaler adjusts from there).
--
-- ROLLOUT ORDER: apply this migration before or with the cooking
-- deploy. Code is safe either way: until the table exists the
-- cooking hub/API answer an explicit 503 unavailable state (never
-- a 500), and study/main hosts are unaffected. Apply with:
--   npx wrangler d1 migrations apply DB --remote
-- or paste this file into the D1 console for 'personal-website'
-- and record it in d1_migrations. Verify afterwards:
--   SELECT slug, title, servings FROM recipes;
-- (must list the seeded mapo-tofu row). The seed uses a fixed id
-- and INSERT OR IGNORE, so re-running this file is safe and never
-- overwrites owner edits. Rollback: DROP TABLE recipes; (recipes
-- are lost; study/auth data is untouched).

CREATE TABLE IF NOT EXISTS recipes (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  servings INTEGER NOT NULL,
  ingredients TEXT NOT NULL,
  steps TEXT NOT NULL,
  tips TEXT NOT NULL DEFAULT '[]',
  tags TEXT NOT NULL DEFAULT '[]',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_recipes_slug ON recipes (slug);
CREATE INDEX IF NOT EXISTS idx_recipes_updated_at ON recipes (updated_at DESC);

INSERT OR IGNORE INTO recipes
  (id, slug, title, description, servings, ingredients, steps, tips, tags, created_at, updated_at)
VALUES
  ('seed-mapo-tofu', 'mapo-tofu', '麻婆豆腐',
   '麻婆豆腐（2–3 人份；以下用量按 2 人份计，可用份量缩放调整）。',
   2,
   '[{"name": "嫩豆腐（南豆腐）", "amount": 400, "unit": "g", "note": "切约 2 cm 方块"}, {"name": "牛肉末或猪肉末", "amount": 90, "unit": "g", "note": "传统用牛肉末；80–100 g"}, {"name": "郫县豆瓣酱", "amount": 2, "unit": "勺", "note": "切碎"}, {"name": "豆豉", "amount": null, "unit": "", "note": "一小撮（可选，洗净切碎）"}, {"name": "姜蒜末", "amount": null, "unit": "", "note": ""}, {"name": "葱花或蒜苗叶", "amount": null, "unit": "", "note": ""}, {"name": "花椒粒", "amount": null, "unit": "", "note": "现磨花椒粉更香"}, {"name": "辣椒面", "amount": null, "unit": "", "note": ""}, {"name": "料酒", "amount": null, "unit": "", "note": "少许"}, {"name": "生抽", "amount": null, "unit": "", "note": "少许"}, {"name": "糖", "amount": null, "unit": "", "note": "少量，提鲜"}, {"name": "清水或高汤", "amount": 1, "unit": "碗", "note": ""}, {"name": "淀粉", "amount": null, "unit": "", "note": "加凉水调成水淀粉（分 2–3 次勾芡）"}, {"name": "食用油", "amount": null, "unit": "", "note": "喜欢更香可以加一点猪油"}, {"name": "盐", "amount": null, "unit": "", "note": "焯豆腐用少许；调味先尝味再加，豆瓣酱本身很咸"}]',
   '[{"title": "豆腐焯水", "body": "水里加少许盐，放入豆腐小火煮 1 分钟左右，去除豆腥味且不容易碎，捞出沥干，动作轻一点。", "minutes": 1}, {"title": "炒肉末", "body": "热锅放油，下肉末炒散、炒干水汽，盛出备用。", "minutes": null}, {"title": "炒红油（关键）", "body": "锅里再加油，小火下豆瓣酱、豆豉炒到油变红，再加姜蒜、辣椒面炒香，别炒糊发苦；淋料酒去腥。", "minutes": null}, {"title": "焖煮入味", "body": "倒入清水或高汤，放一点点生抽和糖调味，小心下入豆腐，轻轻推，不要大力翻搅；中小火焖 3–5 分钟让豆腐吸汤汁。", "minutes": 4}, {"title": "分次勾芡", "body": "保持微沸，分 2–3 次淋水淀粉，每淋一次轻轻推到汤汁裹住豆腐，红亮浓稠。", "minutes": null}, {"title": "收尾出锅", "body": "放肉末、蒜苗或葱花，关火，撒现磨花椒粉，趁热配米饭吃。", "minutes": null}]',
   '["“麻”来自新鲜花椒粉，最好出锅前放，久煮香味会变淡。", "盐要谨慎：豆瓣酱本身很咸，先尝味再加盐。", "推豆腐用锅铲背面或者轻轻晃锅，避免搅碎。"]',
   '["川菜", "豆腐"]',
   '2026-12-24T00:00:00.000Z', '2026-12-24T00:00:00.000Z');
