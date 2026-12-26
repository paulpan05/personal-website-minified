-- Travel portal (travel.paulpan.net / travel.panpaul.com).
-- Owner-only, hidden from main nav, noindex. Identity behind the
-- provider abstraction in src/lib/travel/auth.ts (Cloudflare
-- Access first, swappable); data keyed by stable internal
-- travel_users.id, provider subjects only in
-- travel_identity_links. No payment/passport/loyalty storage.
--
-- PRIVACY: this repo is public, so NO trip seed lives here.
-- Trips/legs/knowledge seed rows are applied to production D1
-- directly (docs/travel.md) after the fail-closed gate is
-- verified live. Only generic source packs + the owner row seed.
--
-- ROLLOUT: additive only; code answers explicit 503 until tables
-- exist, and 403 until Access AUD/team vars are configured.
-- Rollback: DROP the travel_* tables (portal data lost; study /
-- cooking / auth untouched).

CREATE TABLE IF NOT EXISTS travel_users (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  role TEXT NOT NULL DEFAULT 'owner',
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS travel_identity_links (
  provider TEXT NOT NULL,
  subject TEXT NOT NULL,
  user_id TEXT NOT NULL REFERENCES travel_users(id),
  email_at_link TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL,
  PRIMARY KEY (provider, subject)
);
CREATE INDEX IF NOT EXISTS idx_travel_identity_links_user
  ON travel_identity_links (user_id);

CREATE TABLE IF NOT EXISTS travel_trips (
  id TEXT PRIMARY KEY,
  owner_id TEXT NOT NULL REFERENCES travel_users(id),
  title TEXT NOT NULL,
  destination TEXT NOT NULL DEFAULT '',
  country_code TEXT NOT NULL DEFAULT '',
  starts_on TEXT NOT NULL,
  ends_on TEXT NOT NULL,
  purpose TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'planning',
  notes TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_travel_trips_owner
  ON travel_trips (owner_id, starts_on DESC);

CREATE TABLE IF NOT EXISTS travel_flight_legs (
  id TEXT PRIMARY KEY,
  owner_id TEXT NOT NULL REFERENCES travel_users(id),
  trip_id TEXT NOT NULL REFERENCES travel_trips(id),
  airline TEXT NOT NULL DEFAULT '',
  flight_number TEXT NOT NULL DEFAULT '',
  from_code TEXT NOT NULL DEFAULT '',
  from_terminal TEXT NOT NULL DEFAULT '',
  to_code TEXT NOT NULL DEFAULT '',
  to_terminal TEXT NOT NULL DEFAULT '',
  departs_at TEXT NOT NULL,
  departs_tz TEXT NOT NULL DEFAULT 'UTC',
  arrives_at TEXT NOT NULL,
  arrives_tz TEXT NOT NULL DEFAULT 'UTC',
  seat TEXT NOT NULL DEFAULT '',
  cabin TEXT NOT NULL DEFAULT '',
  confirmation TEXT NOT NULL DEFAULT '',
  checkin_status TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'scheduled',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_travel_legs_trip
  ON travel_flight_legs (owner_id, trip_id, departs_at);

CREATE TABLE IF NOT EXISTS travel_stays (
  id TEXT PRIMARY KEY,
  owner_id TEXT NOT NULL REFERENCES travel_users(id),
  trip_id TEXT NOT NULL REFERENCES travel_trips(id),
  name TEXT NOT NULL DEFAULT '',
  area TEXT NOT NULL DEFAULT '',
  checkin_on TEXT NOT NULL DEFAULT '',
  checkout_on TEXT NOT NULL DEFAULT '',
  details TEXT NOT NULL DEFAULT '',
  -- Canonical WGS-84; datum records what the capture used.
  lat REAL,
  lng REAL,
  datum TEXT NOT NULL DEFAULT 'wgs84',
  local_address TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_travel_stays_trip
  ON travel_stays (owner_id, trip_id);

CREATE TABLE IF NOT EXISTS travel_ground_transport (
  id TEXT PRIMARY KEY,
  owner_id TEXT NOT NULL REFERENCES travel_users(id),
  trip_id TEXT NOT NULL REFERENCES travel_trips(id),
  mode TEXT NOT NULL DEFAULT '',
  route TEXT NOT NULL DEFAULT '',
  timing TEXT NOT NULL DEFAULT '',
  cost_notes TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_travel_ground_trip
  ON travel_ground_transport (owner_id, trip_id, sort_order);

CREATE TABLE IF NOT EXISTS travel_decisions (
  id TEXT PRIMARY KEY,
  owner_id TEXT NOT NULL REFERENCES travel_users(id),
  trip_id TEXT NOT NULL REFERENCES travel_trips(id),
  decided_on TEXT NOT NULL,
  title TEXT NOT NULL,
  decision TEXT NOT NULL DEFAULT '',
  estimates TEXT NOT NULL DEFAULT '',
  alternatives TEXT NOT NULL DEFAULT '',
  outcome TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_travel_decisions_trip
  ON travel_decisions (owner_id, trip_id, decided_on);

CREATE TABLE IF NOT EXISTS travel_packing_items (
  id TEXT PRIMARY KEY,
  owner_id TEXT NOT NULL REFERENCES travel_users(id),
  trip_id TEXT NOT NULL REFERENCES travel_trips(id),
  label TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'general',
  packed INTEGER NOT NULL DEFAULT 0,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_travel_packing_trip
  ON travel_packing_items (owner_id, trip_id, category, sort_order);

CREATE TABLE IF NOT EXISTS travel_knowledge (
  id TEXT PRIMARY KEY,
  owner_id TEXT NOT NULL REFERENCES travel_users(id),
  title TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'general',
  body TEXT NOT NULL DEFAULT '',
  source TEXT NOT NULL DEFAULT '',
  language TEXT NOT NULL DEFAULT 'en',
  checked_on TEXT NOT NULL DEFAULT '',
  access_method TEXT NOT NULL DEFAULT '',
  recheck INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_travel_knowledge_owner
  ON travel_knowledge (owner_id, category, title);

CREATE TABLE IF NOT EXISTS travel_source_packs (
  id TEXT PRIMARY KEY,
  country_code TEXT NOT NULL,
  country TEXT NOT NULL,
  languages TEXT NOT NULL DEFAULT '[]',
  map_provider_id TEXT NOT NULL DEFAULT 'osm',
  datum TEXT NOT NULL DEFAULT 'wgs84',
  sources TEXT NOT NULL DEFAULT '[]',
  practicalities TEXT NOT NULL DEFAULT '[]',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

INSERT OR IGNORE INTO travel_users (id, email, role, created_at)
VALUES ('owner', 'personal@panpaul.com', 'owner', '2026-12-25T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES
  ('us', 'US', 'United States', '["en"]', 'osm', 'wgs84',
   '[{"name":"OpenStreetMap / MapLibre","kind":"maps","language":"en","note":"Keyless default embed + deep links; WGS-84 native."},{"name":"Airline / airport official pages","kind":"booking","language":"en","note":"Primary source for terminals, check-in, status; aggregators are leads."},{"name":"Local transit agency","kind":"transit","language":"en","note":"Per-city (e.g. MTA for LIRR + AirTrain); check service alerts day-of."}]',
   '["Airport transport rule: Uber from home, LIRR + AirTrain from office.","Recheck terminal food hours before relying — morning departures rule out late-opening options."]',
   '2026-12-25T00:00:00.000Z', '2026-12-25T00:00:00.000Z'),
  ('cn', 'CN', 'China', '["zh-CN"]', 'amap', 'gcj02',
   '[{"name":"Amap","localName":"高德地图","kind":"maps","language":"zh-CN","note":"Primary map/navigation; GCJ-02 coordinates — convert from canonical WGS-84, never plot raw."},{"name":"Baidu Maps","localName":"百度地图","kind":"maps","language":"zh-CN","note":"Alternative map; BD-09 datum (offset again from GCJ-02). Developer signup expects Chinese mobile/company verification."},{"name":"Dianping","localName":"大众点评","kind":"food","language":"zh-CN","note":"Restaurant reviews/queues; login wall possible — owner logs in himself if auth blocks research."},{"name":"Xiaohongshu","localName":"小红书","kind":"social","language":"zh-CN","note":"Local discovery/social proof. Leads only — cross-check hours/prices against primary listings, date everything."},{"name":"Ctrip","localName":"携程","kind":"booking","language":"zh-CN","note":"Domestic flights/hotels/trains."},{"name":"Fliggy","localName":"飞猪","kind":"booking","language":"zh-CN","note":"Domestic flights/hotels, Alibaba ecosystem."},{"name":"12306","kind":"rail","language":"zh-CN","note":"Official rail booking; real-name ticketing."},{"name":"Baidu search","localName":"百度","kind":"search","language":"zh-CN","note":"Local-language search via cloud browser (verified working logged-out Dec 24, 2026)."},{"name":"WeChat / Alipay mini-programs","localName":"微信 / 支付宝","kind":"payments","language":"zh-CN","note":"Tickets, queues, transit codes; foreign-card binding for Alipay/WeChat Pay."}]',
   '["Google Maps/search unusable; plan on Amap + Baidu, GCJ-02/BD-09 conversion mandatory.","Payment: bind foreign card in Alipay/WeChat Pay before arrival; cash increasingly awkward.","eSIM/VPN reality and real-name ticketing (rail, attractions) — verify per trip, dated.","Metro apps are per-city; addresses kept in local script + romanization for taxi drivers.","Research in Chinese via cloud browser; owner logs into his own accounts if a login wall blocks."]',
   '2026-12-25T00:00:00.000Z', '2026-12-25T00:00:00.000Z');
