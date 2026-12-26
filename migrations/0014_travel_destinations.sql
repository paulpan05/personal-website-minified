-- Travel portal pivot: destination-first trip prep (owner
-- correction Dec 26, 2026: "shouldn't be about my current trips,
-- it should be a trip prep app for different locations around
-- the world"; owner then chose "remove the trip feature
-- entirely").
--
-- Adds destinations/places/prep-checklist tables, links knowledge
-- to destinations, seeds destination registry + prep templates +
-- Japan/Korea/HK/Portugal/Mexico/Kazakhstan source packs, and
-- DROPS the trip tables (trips, flight legs, stays, ground
-- transport, decisions, packing) including seeded LA trip rows.
-- Flight info lives in the owner's calendar/memory outside the
-- portal. Auth/identity/knowledge/source-pack tables stay.
--
-- Generated seed rows mirror src/lib/travel/destinations.ts +
-- source-packs.ts; tests keep ids in sync. Generic prep
-- structure only — no private trip data in this public repo.

CREATE TABLE IF NOT EXISTS travel_destinations (
  id TEXT PRIMARY KEY,
  owner_id TEXT NOT NULL REFERENCES travel_users(id),
  name TEXT NOT NULL,
  local_name TEXT NOT NULL DEFAULT '',
  country TEXT NOT NULL,
  country_code TEXT NOT NULL DEFAULT '',
  region TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'wishlist',
  pack_id TEXT NOT NULL DEFAULT '',
  lat REAL,
  lng REAL,
  datum TEXT NOT NULL DEFAULT 'wgs84',
  languages TEXT NOT NULL DEFAULT '[]',
  summary TEXT NOT NULL DEFAULT '',
  why_go TEXT NOT NULL DEFAULT '',
  best_season TEXT NOT NULL DEFAULT '',
  entry_visa TEXT NOT NULL DEFAULT '',
  money_payment TEXT NOT NULL DEFAULT '',
  connectivity TEXT NOT NULL DEFAULT '',
  getting_around TEXT NOT NULL DEFAULT '',
  stay_areas TEXT NOT NULL DEFAULT '',
  safety TEXT NOT NULL DEFAULT '',
  budget_notes TEXT NOT NULL DEFAULT '',
  phrases TEXT NOT NULL DEFAULT '[]',
  research_todos TEXT NOT NULL DEFAULT '[]',
  source TEXT NOT NULL DEFAULT '',
  checked_on TEXT NOT NULL DEFAULT '',
  recheck INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_travel_destinations_owner
  ON travel_destinations (owner_id, region, name);

CREATE TABLE IF NOT EXISTS travel_places (
  id TEXT PRIMARY KEY,
  owner_id TEXT NOT NULL REFERENCES travel_users(id),
  destination_id TEXT NOT NULL REFERENCES travel_destinations(id),
  name TEXT NOT NULL,
  local_name TEXT NOT NULL DEFAULT '',
  kind TEXT NOT NULL DEFAULT 'other',
  area TEXT NOT NULL DEFAULT '',
  note TEXT NOT NULL DEFAULT '',
  lat REAL,
  lng REAL,
  datum TEXT NOT NULL DEFAULT 'wgs84',
  source TEXT NOT NULL DEFAULT '',
  checked_on TEXT NOT NULL DEFAULT '',
  recheck INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_travel_places_destination
  ON travel_places (owner_id, destination_id, kind, name);

CREATE TABLE IF NOT EXISTS travel_prep_items (
  id TEXT PRIMARY KEY,
  owner_id TEXT NOT NULL REFERENCES travel_users(id),
  destination_id TEXT NOT NULL REFERENCES travel_destinations(id),
  label TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'general',
  done INTEGER NOT NULL DEFAULT 0,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_travel_prep_destination
  ON travel_prep_items (owner_id, destination_id, sort_order);

ALTER TABLE travel_knowledge ADD COLUMN destination_id TEXT;
CREATE INDEX IF NOT EXISTS idx_travel_knowledge_destination
  ON travel_knowledge (owner_id, destination_id, category, title);

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('jp', 'JP', 'Japan', '["ja"]', 'osm', 'wgs84',
  '[{"name":"Tabelog","localName":"食べログ","kind":"food","language":"ja","note":"Restaurant rankings/reviews locals use; research in Japanese."},{"name":"NAVITIME","kind":"transit","language":"ja","note":"Transit routing; verify current app/plan before relying."},{"name":"Jalan","localName":"じゃらん","kind":"booking","language":"ja","note":"Domestic hotels/ryokan and activities."}]',
  '["Structure seed — practicalities are research TODOs, verify dated.","Research in Japanese via cloud browser; social = leads, cross-check primary listings."]',
  '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('kr', 'KR', 'South Korea', '["ko"]', 'naver', 'wgs84',
  '[{"name":"Naver Map","localName":"네이버지도","kind":"maps","language":"ko","note":"Primary navigation; Google Maps limited in Korea (verify)."},{"name":"KakaoMap","localName":"카카오맵","kind":"maps","language":"ko","note":"Alternative navigation/transit."},{"name":"CatchTable","localName":"캐치테이블","kind":"food","language":"ko","note":"Restaurant reservations/queues."},{"name":"Naver search","localName":"네이버","kind":"search","language":"ko","note":"Local-language search via cloud browser."}]',
  '["Structure seed — practicalities are research TODOs, verify dated.","Research in Korean via cloud browser; owner logs in himself if auth blocks."]',
  '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('hk', 'HK', 'Hong Kong', '["zh-HK","en"]', 'osm', 'wgs84',
  '[{"name":"OpenRice","kind":"food","language":"zh-HK","note":"Restaurant reviews; re-verify prices/hours (Dec 2026 shortlist)."},{"name":"MTR","localName":"港鐵","kind":"transit","language":"zh-HK","note":"Metro network; verify fares/service before relying."},{"name":"Octopus","localName":"八達通","kind":"payments","language":"zh-HK","note":"Transit/payment card; verify tourist options dated."}]',
  '["HK cafe shortlist researched Dec 12, 2026 — recheck before relying.","Entry/payment/connectivity practicalities are research TODOs."]',
  '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('pt', 'PT', 'Portugal', '["pt"]', 'osm', 'wgs84',
  '[{"name":"CP (Comboios de Portugal)","kind":"rail","language":"pt","note":"National rail; verify schedules/fares primary."},{"name":"Local transit (Metro/Carris)","kind":"transit","language":"pt","note":"Lisbon metro/bus/tram; verify passes dated."}]',
  '["Structure seed — practicalities are research TODOs, verify dated."]',
  '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('mx', 'MX', 'Mexico', '["es"]', 'osm', 'wgs84',
  '[{"name":"Local transit / ADO","kind":"transit","language":"es","note":"Intercity bus + local transport; verify primary, dated."}]',
  '["Structure seed — safety verification is the gating research item, current and primary-sourced."]',
  '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('kz', 'KZ', 'Kazakhstan', '["kk","ru"]', 'osm', 'wgs84',
  '[{"name":"2GIS","kind":"maps","language":"ru","note":"Local maps/navigation; verify coverage."},{"name":"Kaspi","kind":"payments","language":"ru","note":"Payments ecosystem; verify foreigner access dated."}]',
  '["Structure seed — practicalities are research TODOs, verify dated."]',
  '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, created_at, updated_at)
VALUES ('hong-kong', 'owner', 'Hong Kong', '香港', 'Hong Kong', 'HK', 'East Asia', 'researching', 'hk', 22.3193, 114.1694, 'wgs84', '["zh-HK","en"]', 'Remote-work candidate; HK cafe research already done (Dec 12, 2026).', 'Remote-work candidate from the one-week trip exploration; food scene researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Safety is the top criterion for the remote-work trip; verify current conditions before booking.', 'Research TODO — not yet verified.', '[{"local":"你好","romanization":"nei5 hou2","meaning":"hello"},{"local":"唔該","romanization":"m4 goi1","meaning":"please / thank you (for service)"}]', '["Entry/visa rules for US passport, dated","Best season + typhoon season timing","Stay areas for a work week (wifi, quiet, transit)","Re-verify HK cafe shortlist prices/hours"]', 'Owner remote-work exploration + HK cafe research, Dec 2026', '2026-12-12', 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('hong-kong-prep-1', 'owner', 'hong-kong', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('hong-kong-prep-2', 'owner', 'hong-kong', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('hong-kong-prep-3', 'owner', 'hong-kong', 'Money + payment method ready', 'money', 0, 3, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('hong-kong-prep-4', 'owner', 'hong-kong', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('hong-kong-prep-5', 'owner', 'hong-kong', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('hong-kong-prep-6', 'owner', 'hong-kong', 'Stay area chosen', 'stay', 0, 6, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('hong-kong-prep-7', 'owner', 'hong-kong', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('hong-kong-prep-8', 'owner', 'hong-kong', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('hong-kong-prep-9', 'owner', 'hong-kong', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('hong-kong-prep-10', 'owner', 'hong-kong', 'Phrases in local script saved', 'language', 0, 10, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('hong-kong-prep-11', 'owner', 'hong-kong', 'Budget estimate noted', 'budget', 0, 11, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('hong-kong-prep-12', 'owner', 'hong-kong', 'MTR account/app ready', 'transport', 0, 12, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('hong-kong-prep-13', 'owner', 'hong-kong', 'Octopus set up before arrival', 'money', 0, 13, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, created_at, updated_at)
VALUES ('guangzhou', 'owner', 'Guangzhou', '广州', 'China', 'CN', 'East Asia', 'researching', 'cn', 23.1291, 113.2644, 'wgs84', '["zh-CN"]', 'China-pack specimen city; Baidu local search verified working logged-out Dec 24, 2026.', 'Specimen for the China source pack (Amap/Dianping/Xiaohongshu workflow); Cantonese food.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Alipay/WeChat Pay foreign-card binding before arrival (China pack practicality).', 'eSIM/VPN reality to verify per trip, dated (China pack practicality).', 'Amap primary navigation; GCJ-02 conversion mandatory. Metro app per city.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local":"你好","romanization":"nǐ hǎo","meaning":"hello"},{"local":"谢谢","romanization":"xièxie","meaning":"thank you"},{"local":"早茶","romanization":"zǎo chá","meaning":"morning tea (dim sum)"}]', '["早茶 shortlist via Baidu/Dianping in Chinese, cross-checked","Visa/entry path for US passport, dated","Stay areas + metro lines"]', 'Baidu cloud-browser verification Dec 24, 2026; China pack', '2026-12-24', 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('guangzhou-prep-1', 'owner', 'guangzhou', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('guangzhou-prep-2', 'owner', 'guangzhou', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('guangzhou-prep-3', 'owner', 'guangzhou', 'Money + payment method ready', 'money', 0, 3, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('guangzhou-prep-4', 'owner', 'guangzhou', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('guangzhou-prep-5', 'owner', 'guangzhou', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('guangzhou-prep-6', 'owner', 'guangzhou', 'Stay area chosen', 'stay', 0, 6, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('guangzhou-prep-7', 'owner', 'guangzhou', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('guangzhou-prep-8', 'owner', 'guangzhou', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('guangzhou-prep-9', 'owner', 'guangzhou', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('guangzhou-prep-10', 'owner', 'guangzhou', 'Phrases in local script saved', 'language', 0, 10, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('guangzhou-prep-11', 'owner', 'guangzhou', 'Budget estimate noted', 'budget', 0, 11, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('guangzhou-prep-12', 'owner', 'guangzhou', 'Map datum handled (GCJ02 conversion, local map app installed)', 'maps', 0, 12, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('guangzhou-prep-13', 'owner', 'guangzhou', '12306 account/app ready', 'transport', 0, 13, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('guangzhou-prep-14', 'owner', 'guangzhou', 'WeChat / Alipay mini-programs set up before arrival', 'money', 0, 14, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, created_at, updated_at)
VALUES ('tokyo', 'owner', 'Tokyo', '東京', 'Japan', 'JP', 'East Asia', 'wishlist', 'jp', 35.6762, 139.6503, 'wgs84', '["ja"]', 'Japan pack structure seeded (Tabelog/NAVITIME/Jalan); content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local":"こんにちは","romanization":"konnichiwa","meaning":"hello"},{"local":"ありがとう","romanization":"arigatō","meaning":"thank you"}]', '["Tabelog food shortlist in Japanese","NAVITIME transit workflow + IC card","Entry/visa + best season, dated"]', 'Structure seed only — no researched entries yet', '', 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('tokyo-prep-1', 'owner', 'tokyo', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('tokyo-prep-2', 'owner', 'tokyo', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('tokyo-prep-3', 'owner', 'tokyo', 'Money + payment method ready', 'money', 0, 3, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('tokyo-prep-4', 'owner', 'tokyo', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('tokyo-prep-5', 'owner', 'tokyo', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('tokyo-prep-6', 'owner', 'tokyo', 'Stay area chosen', 'stay', 0, 6, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('tokyo-prep-7', 'owner', 'tokyo', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('tokyo-prep-8', 'owner', 'tokyo', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('tokyo-prep-9', 'owner', 'tokyo', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('tokyo-prep-10', 'owner', 'tokyo', 'Phrases in local script saved', 'language', 0, 10, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('tokyo-prep-11', 'owner', 'tokyo', 'Budget estimate noted', 'budget', 0, 11, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('tokyo-prep-12', 'owner', 'tokyo', 'NAVITIME account/app ready', 'transport', 0, 12, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, created_at, updated_at)
VALUES ('seoul', 'owner', 'Seoul', '서울', 'South Korea', 'KR', 'East Asia', 'wishlist', 'kr', 37.5665, 126.978, 'wgs84', '["ko"]', 'Korea pack structure seeded (Naver/KakaoMap/CatchTable); content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Naver Map / KakaoMap for navigation (Google Maps limited in Korea — verify).', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local":"안녕하세요","romanization":"annyeonghaseyo","meaning":"hello"},{"local":"감사합니다","romanization":"gamsahamnida","meaning":"thank you"}]', '["CatchTable/Naver food shortlist in Korean","Entry/visa + best season, dated","Stay areas"]', 'Structure seed only — no researched entries yet', '', 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('seoul-prep-1', 'owner', 'seoul', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('seoul-prep-2', 'owner', 'seoul', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('seoul-prep-3', 'owner', 'seoul', 'Money + payment method ready', 'money', 0, 3, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('seoul-prep-4', 'owner', 'seoul', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('seoul-prep-5', 'owner', 'seoul', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('seoul-prep-6', 'owner', 'seoul', 'Stay area chosen', 'stay', 0, 6, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('seoul-prep-7', 'owner', 'seoul', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('seoul-prep-8', 'owner', 'seoul', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('seoul-prep-9', 'owner', 'seoul', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('seoul-prep-10', 'owner', 'seoul', 'Phrases in local script saved', 'language', 0, 10, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('seoul-prep-11', 'owner', 'seoul', 'Budget estimate noted', 'budget', 0, 11, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, created_at, updated_at)
VALUES ('lisbon', 'owner', 'Lisbon', 'Lisboa', 'Portugal', 'PT', 'Europe', 'researching', 'pt', 38.7223, -9.1393, 'wgs84', '["pt"]', 'Remote-work candidate from the one-week trip exploration.', 'Remote-work candidate; work-hours overlap and safety were the deciding criteria.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Safety is the top criterion for the remote-work trip; verify current conditions before booking.', 'Research TODO — not yet verified.', '[{"local":"Olá","romanization":"oh-LAH","meaning":"hello"},{"local":"Obrigado","romanization":"oh-bree-GAH-doo","meaning":"thank you"}]', '["Entry rules (Schengen/ETIAS status), dated","Stay areas for a work week","Best season"]', 'Owner remote-work exploration, Nov–Dec 2026', '2026-11-30', 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('lisbon-prep-1', 'owner', 'lisbon', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('lisbon-prep-2', 'owner', 'lisbon', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('lisbon-prep-3', 'owner', 'lisbon', 'Money + payment method ready', 'money', 0, 3, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('lisbon-prep-4', 'owner', 'lisbon', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('lisbon-prep-5', 'owner', 'lisbon', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('lisbon-prep-6', 'owner', 'lisbon', 'Stay area chosen', 'stay', 0, 6, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('lisbon-prep-7', 'owner', 'lisbon', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('lisbon-prep-8', 'owner', 'lisbon', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('lisbon-prep-9', 'owner', 'lisbon', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('lisbon-prep-10', 'owner', 'lisbon', 'Phrases in local script saved', 'language', 0, 10, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('lisbon-prep-11', 'owner', 'lisbon', 'Budget estimate noted', 'budget', 0, 11, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('lisbon-prep-12', 'owner', 'lisbon', 'CP (Comboios de Portugal) account/app ready', 'transport', 0, 12, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('lisbon-prep-13', 'owner', 'lisbon', 'Local transit (Metro/Carris) account/app ready', 'transport', 0, 13, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, created_at, updated_at)
VALUES ('merida', 'owner', 'Mérida', 'Mérida', 'Mexico', 'MX', 'North America', 'researching', 'mx', 20.9674, -89.5926, 'wgs84', '["es"]', 'Remote-work candidate from the one-week trip exploration.', 'Remote-work candidate; safety was the deciding criterion.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Safety is the top criterion — verify current Yucatán conditions before any booking; do not rely on old analysis.', 'Research TODO — not yet verified.', '[{"local":"Hola","romanization":"OH-lah","meaning":"hello"},{"local":"Gracias","romanization":"GRAH-see-ahs","meaning":"thank you"}]', '["Current safety verification, dated, primary sources","Entry rules, dated","Heat/hurricane season timing"]', 'Owner remote-work exploration, Nov–Dec 2026', '2026-11-30', 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('merida-prep-1', 'owner', 'merida', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('merida-prep-2', 'owner', 'merida', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('merida-prep-3', 'owner', 'merida', 'Money + payment method ready', 'money', 0, 3, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('merida-prep-4', 'owner', 'merida', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('merida-prep-5', 'owner', 'merida', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('merida-prep-6', 'owner', 'merida', 'Stay area chosen', 'stay', 0, 6, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('merida-prep-7', 'owner', 'merida', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('merida-prep-8', 'owner', 'merida', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('merida-prep-9', 'owner', 'merida', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('merida-prep-10', 'owner', 'merida', 'Phrases in local script saved', 'language', 0, 10, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('merida-prep-11', 'owner', 'merida', 'Budget estimate noted', 'budget', 0, 11, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('merida-prep-12', 'owner', 'merida', 'Local transit / ADO account/app ready', 'transport', 0, 12, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, created_at, updated_at)
VALUES ('astana', 'owner', 'Astana', 'Астана', 'Kazakhstan', 'KZ', 'Central Asia', 'researching', 'kz', 51.1694, 71.4491, 'wgs84', '["kk","ru"]', 'Remote-work candidate from the one-week trip exploration.', 'Remote-work candidate; safety and work-hours overlap were the deciding criteria.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Safety is the top criterion for the remote-work trip; verify current conditions before booking.', 'Research TODO — not yet verified.', '[{"local":"Сәлем","romanization":"sälem","meaning":"hello (Kazakh)"},{"local":"Рақмет","romanization":"raqmet","meaning":"thank you (Kazakh)"}]', '["Entry/visa rules, dated","Winter severity / best season","Payment reality (Kaspi etc.), verified"]', 'Owner remote-work exploration, Nov–Dec 2026', '2026-11-30', 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('astana-prep-1', 'owner', 'astana', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('astana-prep-2', 'owner', 'astana', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('astana-prep-3', 'owner', 'astana', 'Money + payment method ready', 'money', 0, 3, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('astana-prep-4', 'owner', 'astana', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('astana-prep-5', 'owner', 'astana', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('astana-prep-6', 'owner', 'astana', 'Stay area chosen', 'stay', 0, 6, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('astana-prep-7', 'owner', 'astana', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('astana-prep-8', 'owner', 'astana', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('astana-prep-9', 'owner', 'astana', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('astana-prep-10', 'owner', 'astana', 'Phrases in local script saved', 'language', 0, 10, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('astana-prep-11', 'owner', 'astana', 'Budget estimate noted', 'budget', 0, 11, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('astana-prep-12', 'owner', 'astana', 'Kaspi set up before arrival', 'money', 0, 12, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, created_at, updated_at)
VALUES ('los-angeles', 'owner', 'Los Angeles', 'Los Angeles', 'United States', 'US', 'North America', 'visited', 'us', 34.0522, -118.2437, 'wgs84', '["en"]', 'Destination prep entry (visited Dec 2026–Jan 2027); reusable knowledge, not a trip record.', 'Family in California; repeat-visit prep.', 'Research TODO — not yet verified.', 'Domestic (US).', 'Cards widely accepted; cash rarely needed.', 'Domestic carrier coverage; verify dead zones per area.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[]', '["LAX terminal/food notes from Dec 2026 visit, dated","Stay areas + driving vs transit notes"]', 'Owner visit Dec 2026; structure seed', '2026-12-25', 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('los-angeles-prep-1', 'owner', 'los-angeles', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('los-angeles-prep-2', 'owner', 'los-angeles', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('los-angeles-prep-3', 'owner', 'los-angeles', 'Money + payment method ready', 'money', 0, 3, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('los-angeles-prep-4', 'owner', 'los-angeles', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('los-angeles-prep-5', 'owner', 'los-angeles', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('los-angeles-prep-6', 'owner', 'los-angeles', 'Stay area chosen', 'stay', 0, 6, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('los-angeles-prep-7', 'owner', 'los-angeles', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('los-angeles-prep-8', 'owner', 'los-angeles', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('los-angeles-prep-9', 'owner', 'los-angeles', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('los-angeles-prep-10', 'owner', 'los-angeles', 'Phrases in local script saved', 'language', 0, 10, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('los-angeles-prep-11', 'owner', 'los-angeles', 'Budget estimate noted', 'budget', 0, 11, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('los-angeles-prep-12', 'owner', 'los-angeles', 'Local transit agency account/app ready', 'transport', 0, 12, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, created_at, updated_at)
VALUES ('new-york', 'owner', 'New York', 'New York', 'United States', 'US', 'North America', 'visited', 'us', 40.7128, -74.006, 'wgs84', '["en"]', 'Home-base prep: JFK terminal knowledge lives here.', 'Home base; airport prep for every departure.', 'n/a — home base.', 'Domestic (US).', 'Cards widely accepted.', 'Domestic.', 'Airport transport rule: Uber from home, LIRR + AirTrain from office.', 'Home (Great Neck).', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[]', '["Recheck JFK terminal food hours before morning departures"]', 'JFK food research Dec 24, 2026; owner transport rule', '2026-12-24', 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('new-york-prep-1', 'owner', 'new-york', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('new-york-prep-2', 'owner', 'new-york', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('new-york-prep-3', 'owner', 'new-york', 'Money + payment method ready', 'money', 0, 3, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('new-york-prep-4', 'owner', 'new-york', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('new-york-prep-5', 'owner', 'new-york', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('new-york-prep-6', 'owner', 'new-york', 'Stay area chosen', 'stay', 0, 6, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('new-york-prep-7', 'owner', 'new-york', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('new-york-prep-8', 'owner', 'new-york', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('new-york-prep-9', 'owner', 'new-york', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('new-york-prep-10', 'owner', 'new-york', 'Phrases in local script saved', 'language', 0, 10, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('new-york-prep-11', 'owner', 'new-york', 'Budget estimate noted', 'budget', 0, 11, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('new-york-prep-12', 'owner', 'new-york', 'Local transit agency account/app ready', 'transport', 0, 12, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

-- Trip feature removed entirely (owner decision Dec 26, 2026).
DROP TABLE IF EXISTS travel_packing_items;
DROP TABLE IF EXISTS travel_decisions;
DROP TABLE IF EXISTS travel_ground_transport;
DROP TABLE IF EXISTS travel_stays;
DROP TABLE IF EXISTS travel_flight_legs;
DROP TABLE IF EXISTS travel_trips;
