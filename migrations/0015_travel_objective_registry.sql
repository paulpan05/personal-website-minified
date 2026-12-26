-- Travel portal objective registry expansion (owner correction
-- Dec 26, 2026: "you hard steered to only the cities I prompted
-- you on, it should be objective").
--
-- Adds origin + rationale columns (existing 9 = owner-interest
-- subset, retained and labeled; new set derived from documented
-- selection criteria in docs/travel.md), seeds the objective
-- world registry (wishlist skeletons, research TODOs, nothing
-- invented) + per-country source packs (structure only,
-- unverified where noted) + prep checklist templates.
-- Generated seed rows mirror src/lib/travel/destinations.ts +
-- source-packs.ts; tests keep ids in sync.


ALTER TABLE travel_destinations ADD COLUMN origin TEXT NOT NULL DEFAULT 'owner-interest';

ALTER TABLE travel_destinations ADD COLUMN rationale TEXT NOT NULL DEFAULT '';

UPDATE travel_destinations SET origin = 'owner-interest', rationale = 'Prompt-seeded Dec 25-26, 2026 (owner context); retained as the owner-interest subset, not the objective set.' WHERE origin = 'owner-interest';

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('ca', 'CA', 'Canada', '["en", "fr"]', 'osm', 'wgs84',
  '[{"name": "TTC / local transit agency", "kind": "transit", "language": "en", "note": "Per-city official transit; verify fares/service primary. Unverified structure seed — confirm current local standard before relying."}, {"name": "Official tourism + parks", "kind": "search", "language": "en", "note": "Primary source for entry/park rules; aggregators are leads. Unverified structure seed — confirm current local standard before relying."}]',
  '["Structure seed — practicalities are research TODOs, verify dated.", "Research in en, fr via cloud browser; social = leads, cross-check primary listings."]',
  '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('co', 'CO', 'Colombia', '["es"]', 'osm', 'wgs84',
  '[{"name": "TransMilenio / local transit", "kind": "transit", "language": "es", "note": "Bogotá transit; verify cards/routes primary. Unverified structure seed — confirm current local standard before relying."}, {"name": "Official tourism (ProColombia)", "kind": "search", "language": "es", "note": "Primary entry/safety guidance; verify dated. Unverified structure seed — confirm current local standard before relying."}]',
  '["Structure seed — practicalities are research TODOs, verify dated.", "Research in es via cloud browser; social = leads, cross-check primary listings."]',
  '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('pe', 'PE', 'Peru', '["es"]', 'osm', 'wgs84',
  '[{"name": "Metropolitano / local transit", "kind": "transit", "language": "es", "note": "Lima transit; verify primary. Unverified structure seed — confirm current local standard before relying."}, {"name": "Official tourism (PromPerú)", "kind": "search", "language": "es", "note": "Primary guidance; verify dated. Unverified structure seed — confirm current local standard before relying."}]',
  '["Structure seed — practicalities are research TODOs, verify dated.", "Research in es via cloud browser; social = leads, cross-check primary listings."]',
  '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('ar', 'AR', 'Argentina', '["es"]', 'osm', 'wgs84',
  '[{"name": "SUBE / local transit", "kind": "transit", "language": "es", "note": "Transit card system; verify foreigner purchase dated. Unverified structure seed — confirm current local standard before relying."}, {"name": "Official tourism", "kind": "search", "language": "es", "note": "Primary guidance; currency rules change — verify dated. Unverified structure seed — confirm current local standard before relying."}]',
  '["Structure seed — practicalities are research TODOs, verify dated.", "Research in es via cloud browser; social = leads, cross-check primary listings."]',
  '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('cl', 'CL', 'Chile', '["es"]', 'osm', 'wgs84',
  '[{"name": "Metro de Santiago / Red", "kind": "transit", "language": "es", "note": "Metro/bus; verify bip! card rules primary. Unverified structure seed — confirm current local standard before relying."}, {"name": "Official tourism (Sernatur)", "kind": "search", "language": "es", "note": "Primary guidance; verify dated. Unverified structure seed — confirm current local standard before relying."}]',
  '["Structure seed — practicalities are research TODOs, verify dated.", "Research in es via cloud browser; social = leads, cross-check primary listings."]',
  '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('gb', 'GB', 'United Kingdom', '["en"]', 'osm', 'wgs84',
  '[{"name": "TfL", "kind": "transit", "language": "en", "note": "London transit; verify contactless caps primary. Unverified structure seed — confirm current local standard before relying."}, {"name": "GOV.UK", "kind": "search", "language": "en", "note": "Primary entry/ETA rules; verify dated. Unverified structure seed — confirm current local standard before relying."}]',
  '["Structure seed — practicalities are research TODOs, verify dated.", "Research in en via cloud browser; social = leads, cross-check primary listings."]',
  '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('fr', 'FR', 'France', '["fr"]', 'osm', 'wgs84',
  '[{"name": "RATP / Île-de-France Mobilités", "kind": "transit", "language": "fr", "note": "Paris transit passes; verify primary in French. Unverified structure seed — confirm current local standard before relying."}, {"name": "SNCF Connect", "kind": "rail", "language": "fr", "note": "National rail booking; verify primary. Unverified structure seed — confirm current local standard before relying."}]',
  '["Structure seed — practicalities are research TODOs, verify dated.", "Research in fr via cloud browser; social = leads, cross-check primary listings."]',
  '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('de', 'DE', 'Germany', '["de"]', 'osm', 'wgs84',
  '[{"name": "BVG / local Verkehrsverbund", "kind": "transit", "language": "de", "note": "City transit; verify Deutschlandticket rules dated. Unverified structure seed — confirm current local standard before relying."}, {"name": "Deutsche Bahn", "kind": "rail", "language": "de", "note": "National rail; verify primary. Unverified structure seed — confirm current local standard before relying."}]',
  '["Structure seed — practicalities are research TODOs, verify dated.", "Research in de via cloud browser; social = leads, cross-check primary listings."]',
  '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('it', 'IT', 'Italy', '["it"]', 'osm', 'wgs84',
  '[{"name": "ATAC / local transit", "kind": "transit", "language": "it", "note": "Rome transit; verify primary in Italian. Unverified structure seed — confirm current local standard before relying."}, {"name": "Trenitalia / Italo", "kind": "rail", "language": "it", "note": "Rail booking; verify primary. Unverified structure seed — confirm current local standard before relying."}]',
  '["Structure seed — practicalities are research TODOs, verify dated.", "Research in it via cloud browser; social = leads, cross-check primary listings."]',
  '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('es', 'ES', 'Spain', '["es", "ca"]', 'osm', 'wgs84',
  '[{"name": "TMB", "kind": "transit", "language": "ca", "note": "Barcelona transit; verify passes primary. Unverified structure seed — confirm current local standard before relying."}, {"name": "Renfe", "kind": "rail", "language": "es", "note": "National rail; verify primary. Unverified structure seed — confirm current local standard before relying."}]',
  '["Structure seed — practicalities are research TODOs, verify dated.", "Research in es, ca via cloud browser; social = leads, cross-check primary listings."]',
  '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('nl', 'NL', 'Netherlands', '["nl", "en"]', 'osm', 'wgs84',
  '[{"name": "GVB / NS", "kind": "transit", "language": "nl", "note": "Amsterdam transit + national rail; OV-chipkaart/OVpay verify dated. Unverified structure seed — confirm current local standard before relying."}, {"name": "Official tourism", "kind": "search", "language": "en", "note": "Primary guidance; verify dated. Unverified structure seed — confirm current local standard before relying."}]',
  '["Structure seed — practicalities are research TODOs, verify dated.", "Research in nl, en via cloud browser; social = leads, cross-check primary listings."]',
  '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('is', 'IS', 'Iceland', '["is", "en"]', 'osm', 'wgs84',
  '[{"name": "Strætó", "kind": "transit", "language": "is", "note": "Bus network; verify primary. Unverified structure seed — confirm current local standard before relying."}, {"name": "Road.is / SafeTravel", "kind": "search", "language": "en", "note": "Official road/weather safety; check before driving. Unverified structure seed — confirm current local standard before relying."}]',
  '["Structure seed — practicalities are research TODOs, verify dated.", "Research in is, en via cloud browser; social = leads, cross-check primary listings."]',
  '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('gr', 'GR', 'Greece', '["el"]', 'osm', 'wgs84',
  '[{"name": "OASA / STASY", "kind": "transit", "language": "el", "note": "Athens transit; verify primary in Greek. Unverified structure seed — confirm current local standard before relying."}, {"name": "Ferry operators (official)", "kind": "booking", "language": "el", "note": "Island ferries; verify schedules primary, dated. Unverified structure seed — confirm current local standard before relying."}]',
  '["Structure seed — practicalities are research TODOs, verify dated.", "Research in el via cloud browser; social = leads, cross-check primary listings."]',
  '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('cz', 'CZ', 'Czechia', '["cs"]', 'osm', 'wgs84',
  '[{"name": "DPP / PID", "kind": "transit", "language": "cs", "note": "Prague transit; verify passes primary. Unverified structure seed — confirm current local standard before relying."}, {"name": "České dráhy", "kind": "rail", "language": "cs", "note": "National rail; verify primary. Unverified structure seed — confirm current local standard before relying."}]',
  '["Structure seed — practicalities are research TODOs, verify dated.", "Research in cs via cloud browser; social = leads, cross-check primary listings."]',
  '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('tr', 'TR', 'Türkiye', '["tr"]', 'osm', 'wgs84',
  '[{"name": "Istanbulkart / Metro İstanbul", "kind": "transit", "language": "tr", "note": "Transit card; verify foreigner pricing dated. Unverified structure seed — confirm current local standard before relying."}, {"name": "TCDD", "kind": "rail", "language": "tr", "note": "National rail; verify primary. Unverified structure seed — confirm current local standard before relying."}]',
  '["Structure seed — practicalities are research TODOs, verify dated.", "Research in tr via cloud browser; social = leads, cross-check primary listings."]',
  '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('ae', 'AE', 'United Arab Emirates', '["ar", "en"]', 'osm', 'wgs84',
  '[{"name": "RTA Dubai", "kind": "transit", "language": "ar", "note": "Metro/tram/Nol card; verify primary. Unverified structure seed — confirm current local standard before relying."}, {"name": "Official tourism (Visit Dubai)", "kind": "search", "language": "en", "note": "Primary rules/etiquette; verify dated. Unverified structure seed — confirm current local standard before relying."}]',
  '["Structure seed — practicalities are research TODOs, verify dated.", "Research in ar, en via cloud browser; social = leads, cross-check primary listings."]',
  '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('il', 'IL', 'Israel', '["he", "ar", "en"]', 'osm', 'wgs84',
  '[{"name": "Rav-Kav / Moovit", "kind": "transit", "language": "he", "note": "Transit card + routing; verify current status dated — conditions volatile. Unverified structure seed — confirm current local standard before relying."}, {"name": "Official travel guidance", "kind": "search", "language": "en", "note": "FLAGGED: verify security/entry conditions current and primary before any prep. Unverified structure seed — confirm current local standard before relying."}]',
  '["Structure seed — practicalities are research TODOs, verify dated.", "Research in he, ar, en via cloud browser; social = leads, cross-check primary listings."]',
  '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('eg', 'EG', 'Egypt', '["ar"]', 'osm', 'wgs84',
  '[{"name": "Cairo Metro", "kind": "transit", "language": "ar", "note": "Metro lines/tickets; verify primary. Unverified structure seed — confirm current local standard before relying."}, {"name": "Official e-visa portal", "kind": "booking", "language": "en", "note": "Primary visa channel; verify exact official domain before paying. Unverified structure seed — confirm current local standard before relying."}]',
  '["Structure seed — practicalities are research TODOs, verify dated.", "Research in ar via cloud browser; social = leads, cross-check primary listings."]',
  '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('ma', 'MA', 'Morocco', '["ar", "fr"]', 'osm', 'wgs84',
  '[{"name": "ONCF", "kind": "rail", "language": "fr", "note": "National rail; verify primary in French. Unverified structure seed — confirm current local standard before relying."}, {"name": "Local transit / grand taxi norms", "kind": "transit", "language": "ar", "note": "Verify current norms locally; structure seed only. Unverified structure seed — confirm current local standard before relying."}]',
  '["Structure seed — practicalities are research TODOs, verify dated.", "Research in ar, fr via cloud browser; social = leads, cross-check primary listings."]',
  '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('ke', 'KE', 'Kenya', '["en", "sw"]', 'osm', 'wgs84',
  '[{"name": "M-Pesa", "kind": "payments", "language": "en", "note": "Mobile money ecosystem; verify foreigner access dated. Unverified structure seed — confirm current local standard before relying."}, {"name": "Official eTA portal", "kind": "booking", "language": "en", "note": "Primary entry channel; verify exact official domain. Unverified structure seed — confirm current local standard before relying."}]',
  '["Structure seed — practicalities are research TODOs, verify dated.", "Research in en, sw via cloud browser; social = leads, cross-check primary listings."]',
  '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('za', 'ZA', 'South Africa', '["en"]', 'osm', 'wgs84',
  '[{"name": "MyCiTi", "kind": "transit", "language": "en", "note": "Cape Town bus rapid transit; verify primary. Unverified structure seed — confirm current local standard before relying."}, {"name": "Official tourism", "kind": "search", "language": "en", "note": "Primary guidance; safety dated. Unverified structure seed — confirm current local standard before relying."}]',
  '["Structure seed — practicalities are research TODOs, verify dated.", "Research in en via cloud browser; social = leads, cross-check primary listings."]',
  '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('in', 'IN', 'India', '["hi", "en"]', 'osm', 'wgs84',
  '[{"name": "IRCTC", "kind": "rail", "language": "en", "note": "Official rail booking; foreigner quota/payment verify dated. Unverified structure seed — confirm current local standard before relying."}, {"name": "UPI apps", "kind": "payments", "language": "en", "note": "Payment ecosystem; verify foreigner access dated. Unverified structure seed — confirm current local standard before relying."}, {"name": "Official e-visa portal", "kind": "booking", "language": "en", "note": "Primary visa channel; verify exact official domain. Unverified structure seed — confirm current local standard before relying."}]',
  '["Structure seed — practicalities are research TODOs, verify dated.", "Research in hi, en via cloud browser; social = leads, cross-check primary listings."]',
  '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('np', 'NP', 'Nepal', '["ne"]', 'osm', 'wgs84',
  '[{"name": "Official immigration / visa on arrival", "kind": "booking", "language": "en", "note": "Primary entry rules; verify dated. Unverified structure seed — confirm current local standard before relying."}, {"name": "Trekking permit authorities", "kind": "search", "language": "en", "note": "TIMS/permits; verify current rules primary. Unverified structure seed — confirm current local standard before relying."}]',
  '["Structure seed — practicalities are research TODOs, verify dated.", "Research in ne via cloud browser; social = leads, cross-check primary listings."]',
  '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('th', 'TH', 'Thailand', '["th"]', 'osm', 'wgs84',
  '[{"name": "BTS / MRT", "kind": "transit", "language": "th", "note": "Bangkok rail transit cards; verify primary. Unverified structure seed — confirm current local standard before relying."}, {"name": "Grab", "kind": "transit", "language": "th", "note": "Ride/food ecosystem; verify current status. Unverified structure seed — confirm current local standard before relying."}, {"name": "Wongnai", "kind": "food", "language": "th", "note": "Local restaurant reviews in Thai; leads, cross-check. Unverified structure seed — confirm current local standard before relying."}]',
  '["Structure seed — practicalities are research TODOs, verify dated.", "Research in th via cloud browser; social = leads, cross-check primary listings."]',
  '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('sg', 'SG', 'Singapore', '["en"]', 'osm', 'wgs84',
  '[{"name": "LTA / SimplyGo", "kind": "transit", "language": "en", "note": "Transit payment; verify primary. Unverified structure seed — confirm current local standard before relying."}, {"name": "Official tourism (Visit Singapore)", "kind": "search", "language": "en", "note": "Primary rules; verify dated. Unverified structure seed — confirm current local standard before relying."}]',
  '["Structure seed — practicalities are research TODOs, verify dated.", "Research in en via cloud browser; social = leads, cross-check primary listings."]',
  '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('id', 'ID', 'Indonesia', '["id"]', 'osm', 'wgs84',
  '[{"name": "Gojek / Grab", "kind": "transit", "language": "id", "note": "Ride/food ecosystems; verify Bali coverage/status. Unverified structure seed — confirm current local standard before relying."}, {"name": "Official immigration", "kind": "booking", "language": "id", "note": "Visa/levy rules; verify exact official domain, dated. Unverified structure seed — confirm current local standard before relying."}]',
  '["Structure seed — practicalities are research TODOs, verify dated.", "Research in id via cloud browser; social = leads, cross-check primary listings."]',
  '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('vn', 'VN', 'Vietnam', '["vi"]', 'osm', 'wgs84',
  '[{"name": "Grab", "kind": "transit", "language": "vi", "note": "Ride/food ecosystem; verify status. Unverified structure seed — confirm current local standard before relying."}, {"name": "Official e-visa portal", "kind": "booking", "language": "en", "note": "Primary visa channel; verify exact official domain. Unverified structure seed — confirm current local standard before relying."}, {"name": "Foody / local food search", "kind": "food", "language": "vi", "note": "Local reviews in Vietnamese; leads, cross-check. Unverified structure seed — confirm current local standard before relying."}]',
  '["Structure seed — practicalities are research TODOs, verify dated.", "Research in vi via cloud browser; social = leads, cross-check primary listings."]',
  '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('my', 'MY', 'Malaysia', '["ms", "en"]', 'osm', 'wgs84',
  '[{"name": "Touch ''n Go / RapidKL", "kind": "transit", "language": "ms", "note": "Transit payment; verify primary. Unverified structure seed — confirm current local standard before relying."}, {"name": "Grab", "kind": "transit", "language": "ms", "note": "Ride/food ecosystem; verify status. Unverified structure seed — confirm current local standard before relying."}]',
  '["Structure seed — practicalities are research TODOs, verify dated.", "Research in ms, en via cloud browser; social = leads, cross-check primary listings."]',
  '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('ph', 'PH', 'Philippines', '["tl", "en"]', 'osm', 'wgs84',
  '[{"name": "GCash", "kind": "payments", "language": "en", "note": "E-wallet ecosystem; verify foreigner access dated. Unverified structure seed — confirm current local standard before relying."}, {"name": "Grab", "kind": "transit", "language": "en", "note": "Ride/food ecosystem; verify status. Unverified structure seed — confirm current local standard before relying."}]',
  '["Structure seed — practicalities are research TODOs, verify dated.", "Research in tl, en via cloud browser; social = leads, cross-check primary listings."]',
  '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('tw', 'TW', 'Taiwan', '["zh-TW"]', 'osm', 'wgs84',
  '[{"name": "EasyCard", "kind": "payments", "language": "zh-TW", "note": "Transit/payment card; verify tourist options dated. Unverified structure seed — confirm current local standard before relying."}, {"name": "Taiwan Railways / THSR", "kind": "rail", "language": "zh-TW", "note": "Rail booking; verify primary in Chinese. Unverified structure seed — confirm current local standard before relying."}, {"name": "iPeen / local food search", "kind": "food", "language": "zh-TW", "note": "Local reviews in Chinese; leads, cross-check. Unverified structure seed — confirm current local standard before relying."}]',
  '["Structure seed — practicalities are research TODOs, verify dated.", "Research in zh-TW via cloud browser; social = leads, cross-check primary listings."]',
  '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('uz', 'UZ', 'Uzbekistan', '["uz", "ru"]', 'osm', 'wgs84',
  '[{"name": "Yandex Go / Yandex Maps", "kind": "maps", "language": "ru", "note": "Local ecosystem apps; verify coverage/status dated. Unverified structure seed — confirm current local standard before relying."}, {"name": "Uzbekistan Railways", "kind": "rail", "language": "uz", "note": "Rail booking; verify primary. Unverified structure seed — confirm current local standard before relying."}]',
  '["Structure seed — practicalities are research TODOs, verify dated.", "Research in uz, ru via cloud browser; social = leads, cross-check primary listings."]',
  '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('au', 'AU', 'Australia', '["en"]', 'osm', 'wgs84',
  '[{"name": "Opal / local transit", "kind": "transit", "language": "en", "note": "Sydney transit payment; verify primary. Unverified structure seed — confirm current local standard before relying."}, {"name": "Home Affairs (ETA)", "kind": "booking", "language": "en", "note": "Primary entry rules; verify dated. Unverified structure seed — confirm current local standard before relying."}]',
  '["Structure seed — practicalities are research TODOs, verify dated.", "Research in en via cloud browser; social = leads, cross-check primary listings."]',
  '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('nz', 'NZ', 'New Zealand', '["en", "mi"]', 'osm', 'wgs84',
  '[{"name": "AT HOP / local transit", "kind": "transit", "language": "en", "note": "Auckland transit; verify primary. Unverified structure seed — confirm current local standard before relying."}, {"name": "Immigration NZ (NZeTA)", "kind": "booking", "language": "en", "note": "Primary entry + biosecurity rules; verify dated. Unverified structure seed — confirm current local standard before relying."}]',
  '["Structure seed — practicalities are research TODOs, verify dated.", "Research in en, mi via cloud browser; social = leads, cross-check primary listings."]',
  '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('ru', 'RU', 'Russia', '["ru"]', 'yandex', 'wgs84',
  '[{"name": "Yandex Maps", "kind": "maps", "language": "ru", "note": "Primary local map ecosystem; SDK/key eligibility in map PR docs. Unverified structure seed — confirm current local standard before relying."}, {"name": "Yandex search", "kind": "search", "language": "ru", "note": "Local-language search; Google ecosystem not assumed. Unverified structure seed — confirm current local standard before relying."}, {"name": "2GIS", "kind": "maps", "language": "ru", "note": "Local maps/navigation; verify coverage. Unverified structure seed — confirm current local standard before relying."}]',
  '["Structure seed — practicalities are research TODOs, verify dated.", "Research in ru via cloud browser; social = leads, cross-check primary listings.", "FLAGGED: entry legality, sanctions/payment, and safety verification gating — ecosystem coverage only, not a recommendation."]',
  '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, origin, rationale, created_at, updated_at)
VALUES ('toronto', 'owner', 'Toronto', 'Toronto', 'Canada', 'CA', 'North America', 'wishlist', 'ca', 43.6532, -79.3832, 'wgs84', '["en", "fr"]', 'Objective-registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "Hello", "romanization": "", "meaning": "hello"}, {"local": "Thank you", "romanization": "", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Objective registry seed Dec 26, 2026 (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'objective-registry', 'Coverage: Canada / Great Lakes; prep contrast: easy entry, winter climate, bilingual signage.', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('toronto-prep-1', 'owner', 'toronto', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('toronto-prep-2', 'owner', 'toronto', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('toronto-prep-3', 'owner', 'toronto', 'Money + payment method ready', 'money', 0, 3, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('toronto-prep-4', 'owner', 'toronto', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('toronto-prep-5', 'owner', 'toronto', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('toronto-prep-6', 'owner', 'toronto', 'Stay area chosen', 'stay', 0, 6, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('toronto-prep-7', 'owner', 'toronto', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('toronto-prep-8', 'owner', 'toronto', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('toronto-prep-9', 'owner', 'toronto', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('toronto-prep-10', 'owner', 'toronto', 'Phrases in local script saved', 'language', 0, 10, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('toronto-prep-11', 'owner', 'toronto', 'Budget estimate noted', 'budget', 0, 11, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('toronto-prep-12', 'owner', 'toronto', 'TTC / local transit agency account/app ready', 'transport', 0, 12, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, origin, rationale, created_at, updated_at)
VALUES ('mexico-city', 'owner', 'Mexico City', 'Ciudad de México', 'Mexico', 'MX', 'North America', 'wishlist', 'mx', 19.4326, -99.1332, 'wgs84', '["es"]', 'Objective-registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "Hola", "romanization": "OH-lah", "meaning": "hello"}, {"local": "Gracias", "romanization": "GRAH-see-ahs", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Objective registry seed Dec 26, 2026 (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'objective-registry', 'Coverage: Mexico capital (vs Mérida); significance: one of the world''s largest metros; prep: altitude, Spanish, transit scale.', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('mexico-city-prep-1', 'owner', 'mexico-city', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('mexico-city-prep-2', 'owner', 'mexico-city', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('mexico-city-prep-3', 'owner', 'mexico-city', 'Money + payment method ready', 'money', 0, 3, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('mexico-city-prep-4', 'owner', 'mexico-city', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('mexico-city-prep-5', 'owner', 'mexico-city', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('mexico-city-prep-6', 'owner', 'mexico-city', 'Stay area chosen', 'stay', 0, 6, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('mexico-city-prep-7', 'owner', 'mexico-city', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('mexico-city-prep-8', 'owner', 'mexico-city', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('mexico-city-prep-9', 'owner', 'mexico-city', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('mexico-city-prep-10', 'owner', 'mexico-city', 'Phrases in local script saved', 'language', 0, 10, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('mexico-city-prep-11', 'owner', 'mexico-city', 'Budget estimate noted', 'budget', 0, 11, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('mexico-city-prep-12', 'owner', 'mexico-city', 'Local transit / ADO account/app ready', 'transport', 0, 12, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, origin, rationale, created_at, updated_at)
VALUES ('bogota', 'owner', 'Bogotá', 'Bogotá', 'Colombia', 'CO', 'South America', 'wishlist', 'co', 4.7109, -74.0721, 'wgs84', '["es"]', 'Objective-registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "Hola", "romanization": "OH-lah", "meaning": "hello"}, {"local": "Gracias", "romanization": "GRAH-see-ahs", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Objective registry seed Dec 26, 2026 (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'objective-registry', 'Coverage: northern Andes; prep: high altitude, Spanish, safety verification spread.', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bogota-prep-1', 'owner', 'bogota', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bogota-prep-2', 'owner', 'bogota', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bogota-prep-3', 'owner', 'bogota', 'Money + payment method ready', 'money', 0, 3, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bogota-prep-4', 'owner', 'bogota', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bogota-prep-5', 'owner', 'bogota', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bogota-prep-6', 'owner', 'bogota', 'Stay area chosen', 'stay', 0, 6, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bogota-prep-7', 'owner', 'bogota', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bogota-prep-8', 'owner', 'bogota', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bogota-prep-9', 'owner', 'bogota', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bogota-prep-10', 'owner', 'bogota', 'Phrases in local script saved', 'language', 0, 10, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bogota-prep-11', 'owner', 'bogota', 'Budget estimate noted', 'budget', 0, 11, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bogota-prep-12', 'owner', 'bogota', 'TransMilenio / local transit account/app ready', 'transport', 0, 12, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, origin, rationale, created_at, updated_at)
VALUES ('lima', 'owner', 'Lima', 'Lima', 'Peru', 'PE', 'South America', 'wishlist', 'pe', -12.0464, -77.0428, 'wgs84', '["es"]', 'Objective-registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "Hola", "romanization": "OH-lah", "meaning": "hello"}, {"local": "Gracias", "romanization": "GRAH-see-ahs", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Objective registry seed Dec 26, 2026 (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'objective-registry', 'Coverage: Pacific South America; significance: food capital; prep: Spanish, coastal desert climate.', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('lima-prep-1', 'owner', 'lima', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('lima-prep-2', 'owner', 'lima', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('lima-prep-3', 'owner', 'lima', 'Money + payment method ready', 'money', 0, 3, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('lima-prep-4', 'owner', 'lima', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('lima-prep-5', 'owner', 'lima', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('lima-prep-6', 'owner', 'lima', 'Stay area chosen', 'stay', 0, 6, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('lima-prep-7', 'owner', 'lima', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('lima-prep-8', 'owner', 'lima', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('lima-prep-9', 'owner', 'lima', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('lima-prep-10', 'owner', 'lima', 'Phrases in local script saved', 'language', 0, 10, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('lima-prep-11', 'owner', 'lima', 'Budget estimate noted', 'budget', 0, 11, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('lima-prep-12', 'owner', 'lima', 'Metropolitano / local transit account/app ready', 'transport', 0, 12, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, origin, rationale, created_at, updated_at)
VALUES ('buenos-aires', 'owner', 'Buenos Aires', 'Buenos Aires', 'Argentina', 'AR', 'South America', 'wishlist', 'ar', -34.6037, -58.3816, 'wgs84', '["es"]', 'Objective-registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "Hola", "romanization": "OH-lah", "meaning": "hello"}, {"local": "Gracias", "romanization": "GRAH-see-ahs", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Objective registry seed Dec 26, 2026 (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'objective-registry', 'Coverage: Southern Cone; prep: Spanish, currency/payment volatility to verify, southern-hemisphere seasons.', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('buenos-aires-prep-1', 'owner', 'buenos-aires', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('buenos-aires-prep-2', 'owner', 'buenos-aires', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('buenos-aires-prep-3', 'owner', 'buenos-aires', 'Money + payment method ready', 'money', 0, 3, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('buenos-aires-prep-4', 'owner', 'buenos-aires', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('buenos-aires-prep-5', 'owner', 'buenos-aires', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('buenos-aires-prep-6', 'owner', 'buenos-aires', 'Stay area chosen', 'stay', 0, 6, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('buenos-aires-prep-7', 'owner', 'buenos-aires', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('buenos-aires-prep-8', 'owner', 'buenos-aires', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('buenos-aires-prep-9', 'owner', 'buenos-aires', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('buenos-aires-prep-10', 'owner', 'buenos-aires', 'Phrases in local script saved', 'language', 0, 10, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('buenos-aires-prep-11', 'owner', 'buenos-aires', 'Budget estimate noted', 'budget', 0, 11, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('buenos-aires-prep-12', 'owner', 'buenos-aires', 'SUBE / local transit account/app ready', 'transport', 0, 12, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, origin, rationale, created_at, updated_at)
VALUES ('santiago', 'owner', 'Santiago', 'Santiago', 'Chile', 'CL', 'South America', 'wishlist', 'cl', -33.4489, -70.6693, 'wgs84', '["es"]', 'Objective-registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "Hola", "romanization": "OH-lah", "meaning": "hello"}, {"local": "Gracias", "romanization": "GRAH-see-ahs", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Objective registry seed Dec 26, 2026 (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'objective-registry', 'Coverage: Andean Pacific; prep: Spanish, earthquake awareness, gateway to Patagonia/Atacama.', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('santiago-prep-1', 'owner', 'santiago', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('santiago-prep-2', 'owner', 'santiago', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('santiago-prep-3', 'owner', 'santiago', 'Money + payment method ready', 'money', 0, 3, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('santiago-prep-4', 'owner', 'santiago', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('santiago-prep-5', 'owner', 'santiago', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('santiago-prep-6', 'owner', 'santiago', 'Stay area chosen', 'stay', 0, 6, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('santiago-prep-7', 'owner', 'santiago', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('santiago-prep-8', 'owner', 'santiago', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('santiago-prep-9', 'owner', 'santiago', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('santiago-prep-10', 'owner', 'santiago', 'Phrases in local script saved', 'language', 0, 10, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('santiago-prep-11', 'owner', 'santiago', 'Budget estimate noted', 'budget', 0, 11, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('santiago-prep-12', 'owner', 'santiago', 'Metro de Santiago / Red account/app ready', 'transport', 0, 12, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, origin, rationale, created_at, updated_at)
VALUES ('london', 'owner', 'London', 'London', 'United Kingdom', 'GB', 'Europe', 'wishlist', 'gb', 51.5074, -0.1278, 'wgs84', '["en"]', 'Objective-registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "Hello", "romanization": "", "meaning": "hello"}, {"local": "Thank you", "romanization": "", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Objective registry seed Dec 26, 2026 (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'objective-registry', 'Coverage: Western Europe Anglophone hub; significance: top global visitor volume; prep: ETA/entry changes to verify.', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('london-prep-1', 'owner', 'london', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('london-prep-2', 'owner', 'london', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('london-prep-3', 'owner', 'london', 'Money + payment method ready', 'money', 0, 3, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('london-prep-4', 'owner', 'london', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('london-prep-5', 'owner', 'london', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('london-prep-6', 'owner', 'london', 'Stay area chosen', 'stay', 0, 6, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('london-prep-7', 'owner', 'london', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('london-prep-8', 'owner', 'london', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('london-prep-9', 'owner', 'london', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('london-prep-10', 'owner', 'london', 'Phrases in local script saved', 'language', 0, 10, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('london-prep-11', 'owner', 'london', 'Budget estimate noted', 'budget', 0, 11, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('london-prep-12', 'owner', 'london', 'TfL account/app ready', 'transport', 0, 12, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, origin, rationale, created_at, updated_at)
VALUES ('paris', 'owner', 'Paris', 'Paris', 'France', 'FR', 'Europe', 'wishlist', 'fr', 48.8566, 2.3522, 'wgs84', '["fr"]', 'Objective-registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "Bonjour", "romanization": "bon-ZHOOR", "meaning": "hello"}, {"local": "Merci", "romanization": "mair-SEE", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Objective registry seed Dec 26, 2026 (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'objective-registry', 'Coverage: Western Europe; significance: top global visitor volume; prep: French, transit strikes/pass systems.', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('paris-prep-1', 'owner', 'paris', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('paris-prep-2', 'owner', 'paris', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('paris-prep-3', 'owner', 'paris', 'Money + payment method ready', 'money', 0, 3, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('paris-prep-4', 'owner', 'paris', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('paris-prep-5', 'owner', 'paris', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('paris-prep-6', 'owner', 'paris', 'Stay area chosen', 'stay', 0, 6, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('paris-prep-7', 'owner', 'paris', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('paris-prep-8', 'owner', 'paris', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('paris-prep-9', 'owner', 'paris', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('paris-prep-10', 'owner', 'paris', 'Phrases in local script saved', 'language', 0, 10, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('paris-prep-11', 'owner', 'paris', 'Budget estimate noted', 'budget', 0, 11, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('paris-prep-12', 'owner', 'paris', 'RATP / Île-de-France Mobilités account/app ready', 'transport', 0, 12, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('paris-prep-13', 'owner', 'paris', 'SNCF Connect account/app ready', 'transport', 0, 13, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, origin, rationale, created_at, updated_at)
VALUES ('berlin', 'owner', 'Berlin', 'Berlin', 'Germany', 'DE', 'Europe', 'wishlist', 'de', 52.52, 13.405, 'wgs84', '["de"]', 'Objective-registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "Hallo", "romanization": "HAH-loh", "meaning": "hello"}, {"local": "Danke", "romanization": "DAHN-keh", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Objective registry seed Dec 26, 2026 (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'objective-registry', 'Coverage: Central Europe; prep: German, cash/card mix to verify, history density.', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('berlin-prep-1', 'owner', 'berlin', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('berlin-prep-2', 'owner', 'berlin', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('berlin-prep-3', 'owner', 'berlin', 'Money + payment method ready', 'money', 0, 3, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('berlin-prep-4', 'owner', 'berlin', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('berlin-prep-5', 'owner', 'berlin', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('berlin-prep-6', 'owner', 'berlin', 'Stay area chosen', 'stay', 0, 6, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('berlin-prep-7', 'owner', 'berlin', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('berlin-prep-8', 'owner', 'berlin', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('berlin-prep-9', 'owner', 'berlin', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('berlin-prep-10', 'owner', 'berlin', 'Phrases in local script saved', 'language', 0, 10, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('berlin-prep-11', 'owner', 'berlin', 'Budget estimate noted', 'budget', 0, 11, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('berlin-prep-12', 'owner', 'berlin', 'BVG / local Verkehrsverbund account/app ready', 'transport', 0, 12, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('berlin-prep-13', 'owner', 'berlin', 'Deutsche Bahn account/app ready', 'transport', 0, 13, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, origin, rationale, created_at, updated_at)
VALUES ('rome', 'owner', 'Rome', 'Roma', 'Italy', 'IT', 'Europe', 'wishlist', 'it', 41.9028, 12.4964, 'wgs84', '["it"]', 'Objective-registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "Ciao", "romanization": "chow", "meaning": "hello"}, {"local": "Grazie", "romanization": "GRAHT-see-eh", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Objective registry seed Dec 26, 2026 (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'objective-registry', 'Coverage: Southern Europe; significance: antiquity + Vatican; prep: Italian, summer heat/crowds.', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('rome-prep-1', 'owner', 'rome', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('rome-prep-2', 'owner', 'rome', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('rome-prep-3', 'owner', 'rome', 'Money + payment method ready', 'money', 0, 3, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('rome-prep-4', 'owner', 'rome', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('rome-prep-5', 'owner', 'rome', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('rome-prep-6', 'owner', 'rome', 'Stay area chosen', 'stay', 0, 6, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('rome-prep-7', 'owner', 'rome', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('rome-prep-8', 'owner', 'rome', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('rome-prep-9', 'owner', 'rome', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('rome-prep-10', 'owner', 'rome', 'Phrases in local script saved', 'language', 0, 10, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('rome-prep-11', 'owner', 'rome', 'Budget estimate noted', 'budget', 0, 11, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('rome-prep-12', 'owner', 'rome', 'ATAC / local transit account/app ready', 'transport', 0, 12, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('rome-prep-13', 'owner', 'rome', 'Trenitalia / Italo account/app ready', 'transport', 0, 13, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, origin, rationale, created_at, updated_at)
VALUES ('barcelona', 'owner', 'Barcelona', 'Barcelona', 'Spain', 'ES', 'Europe', 'wishlist', 'es', 41.3874, 2.1686, 'wgs84', '["es", "ca"]', 'Objective-registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "Hola", "romanization": "OH-lah", "meaning": "hello"}, {"local": "Gracias", "romanization": "GRAH-see-ahs", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Objective registry seed Dec 26, 2026 (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'objective-registry', 'Coverage: Iberia Mediterranean; prep: Spanish/Catalan bilingual signage, overtourism rules to verify.', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('barcelona-prep-1', 'owner', 'barcelona', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('barcelona-prep-2', 'owner', 'barcelona', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('barcelona-prep-3', 'owner', 'barcelona', 'Money + payment method ready', 'money', 0, 3, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('barcelona-prep-4', 'owner', 'barcelona', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('barcelona-prep-5', 'owner', 'barcelona', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('barcelona-prep-6', 'owner', 'barcelona', 'Stay area chosen', 'stay', 0, 6, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('barcelona-prep-7', 'owner', 'barcelona', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('barcelona-prep-8', 'owner', 'barcelona', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('barcelona-prep-9', 'owner', 'barcelona', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('barcelona-prep-10', 'owner', 'barcelona', 'Phrases in local script saved', 'language', 0, 10, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('barcelona-prep-11', 'owner', 'barcelona', 'Budget estimate noted', 'budget', 0, 11, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('barcelona-prep-12', 'owner', 'barcelona', 'TMB account/app ready', 'transport', 0, 12, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('barcelona-prep-13', 'owner', 'barcelona', 'Renfe account/app ready', 'transport', 0, 13, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, origin, rationale, created_at, updated_at)
VALUES ('amsterdam', 'owner', 'Amsterdam', 'Amsterdam', 'Netherlands', 'NL', 'Europe', 'wishlist', 'nl', 52.3676, 4.9041, 'wgs84', '["nl", "en"]', 'Objective-registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "Hallo", "romanization": "HAH-loh", "meaning": "hello"}, {"local": "Dank je", "romanization": "dahnk yuh", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Objective registry seed Dec 26, 2026 (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'objective-registry', 'Coverage: Low Countries; prep: cycling-first transport, English prevalence to verify.', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('amsterdam-prep-1', 'owner', 'amsterdam', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('amsterdam-prep-2', 'owner', 'amsterdam', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('amsterdam-prep-3', 'owner', 'amsterdam', 'Money + payment method ready', 'money', 0, 3, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('amsterdam-prep-4', 'owner', 'amsterdam', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('amsterdam-prep-5', 'owner', 'amsterdam', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('amsterdam-prep-6', 'owner', 'amsterdam', 'Stay area chosen', 'stay', 0, 6, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('amsterdam-prep-7', 'owner', 'amsterdam', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('amsterdam-prep-8', 'owner', 'amsterdam', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('amsterdam-prep-9', 'owner', 'amsterdam', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('amsterdam-prep-10', 'owner', 'amsterdam', 'Phrases in local script saved', 'language', 0, 10, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('amsterdam-prep-11', 'owner', 'amsterdam', 'Budget estimate noted', 'budget', 0, 11, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('amsterdam-prep-12', 'owner', 'amsterdam', 'GVB / NS account/app ready', 'transport', 0, 12, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, origin, rationale, created_at, updated_at)
VALUES ('reykjavik', 'owner', 'Reykjavik', 'Reykjavík', 'Iceland', 'IS', 'Europe', 'wishlist', 'is', 64.1466, -21.9426, 'wgs84', '["is", "en"]', 'Objective-registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "Halló", "romanization": "HAH-loh", "meaning": "hello"}, {"local": "Takk", "romanization": "tahk", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Objective registry seed Dec 26, 2026 (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'objective-registry', 'Coverage: North Atlantic / Arctic edge; climate diversity: subpolar, aurora/midnight sun; prep: weather volatility, high cost.', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('reykjavik-prep-1', 'owner', 'reykjavik', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('reykjavik-prep-2', 'owner', 'reykjavik', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('reykjavik-prep-3', 'owner', 'reykjavik', 'Money + payment method ready', 'money', 0, 3, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('reykjavik-prep-4', 'owner', 'reykjavik', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('reykjavik-prep-5', 'owner', 'reykjavik', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('reykjavik-prep-6', 'owner', 'reykjavik', 'Stay area chosen', 'stay', 0, 6, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('reykjavik-prep-7', 'owner', 'reykjavik', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('reykjavik-prep-8', 'owner', 'reykjavik', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('reykjavik-prep-9', 'owner', 'reykjavik', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('reykjavik-prep-10', 'owner', 'reykjavik', 'Phrases in local script saved', 'language', 0, 10, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('reykjavik-prep-11', 'owner', 'reykjavik', 'Budget estimate noted', 'budget', 0, 11, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('reykjavik-prep-12', 'owner', 'reykjavik', 'Strætó account/app ready', 'transport', 0, 12, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, origin, rationale, created_at, updated_at)
VALUES ('athens', 'owner', 'Athens', 'Αθήνα', 'Greece', 'GR', 'Europe', 'wishlist', 'gr', 37.9838, 23.7275, 'wgs84', '["el"]', 'Objective-registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "Γεια σας", "romanization": "YAH sahs", "meaning": "hello"}, {"local": "Ευχαριστώ", "romanization": "ef-hah-ree-STOH", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Objective registry seed Dec 26, 2026 (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'objective-registry', 'Coverage: Southeast Europe; script diversity: Greek alphabet; prep: summer heat, island ferries.', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('athens-prep-1', 'owner', 'athens', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('athens-prep-2', 'owner', 'athens', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('athens-prep-3', 'owner', 'athens', 'Money + payment method ready', 'money', 0, 3, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('athens-prep-4', 'owner', 'athens', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('athens-prep-5', 'owner', 'athens', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('athens-prep-6', 'owner', 'athens', 'Stay area chosen', 'stay', 0, 6, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('athens-prep-7', 'owner', 'athens', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('athens-prep-8', 'owner', 'athens', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('athens-prep-9', 'owner', 'athens', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('athens-prep-10', 'owner', 'athens', 'Phrases in local script saved', 'language', 0, 10, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('athens-prep-11', 'owner', 'athens', 'Budget estimate noted', 'budget', 0, 11, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('athens-prep-12', 'owner', 'athens', 'OASA / STASY account/app ready', 'transport', 0, 12, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, origin, rationale, created_at, updated_at)
VALUES ('prague', 'owner', 'Prague', 'Praha', 'Czechia', 'CZ', 'Europe', 'wishlist', 'cz', 50.0755, 14.4378, 'wgs84', '["cs"]', 'Objective-registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "Dobrý den", "romanization": "DOH-bree den", "meaning": "hello"}, {"local": "Děkuji", "romanization": "DYEH-koo-yee", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Objective registry seed Dec 26, 2026 (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'objective-registry', 'Coverage: Central/Eastern Europe; prep: Czech, non-euro currency, preserved old town.', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('prague-prep-1', 'owner', 'prague', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('prague-prep-2', 'owner', 'prague', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('prague-prep-3', 'owner', 'prague', 'Money + payment method ready', 'money', 0, 3, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('prague-prep-4', 'owner', 'prague', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('prague-prep-5', 'owner', 'prague', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('prague-prep-6', 'owner', 'prague', 'Stay area chosen', 'stay', 0, 6, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('prague-prep-7', 'owner', 'prague', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('prague-prep-8', 'owner', 'prague', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('prague-prep-9', 'owner', 'prague', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('prague-prep-10', 'owner', 'prague', 'Phrases in local script saved', 'language', 0, 10, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('prague-prep-11', 'owner', 'prague', 'Budget estimate noted', 'budget', 0, 11, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('prague-prep-12', 'owner', 'prague', 'DPP / PID account/app ready', 'transport', 0, 12, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('prague-prep-13', 'owner', 'prague', 'České dráhy account/app ready', 'transport', 0, 13, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, origin, rationale, created_at, updated_at)
VALUES ('istanbul', 'owner', 'Istanbul', 'İstanbul', 'Türkiye', 'TR', 'Europe', 'wishlist', 'tr', 41.0082, 28.9784, 'wgs84', '["tr"]', 'Objective-registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "Merhaba", "romanization": "MAIR-hah-bah", "meaning": "hello"}, {"local": "Teşekkürler", "romanization": "teh-sheh-KOOR-lehr", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Objective registry seed Dec 26, 2026 (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'objective-registry', 'Coverage: Europe–Asia transcontinental; prep: Turkish, currency volatility, mosque etiquette.', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('istanbul-prep-1', 'owner', 'istanbul', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('istanbul-prep-2', 'owner', 'istanbul', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('istanbul-prep-3', 'owner', 'istanbul', 'Money + payment method ready', 'money', 0, 3, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('istanbul-prep-4', 'owner', 'istanbul', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('istanbul-prep-5', 'owner', 'istanbul', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('istanbul-prep-6', 'owner', 'istanbul', 'Stay area chosen', 'stay', 0, 6, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('istanbul-prep-7', 'owner', 'istanbul', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('istanbul-prep-8', 'owner', 'istanbul', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('istanbul-prep-9', 'owner', 'istanbul', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('istanbul-prep-10', 'owner', 'istanbul', 'Phrases in local script saved', 'language', 0, 10, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('istanbul-prep-11', 'owner', 'istanbul', 'Budget estimate noted', 'budget', 0, 11, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('istanbul-prep-12', 'owner', 'istanbul', 'Istanbulkart / Metro İstanbul account/app ready', 'transport', 0, 12, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('istanbul-prep-13', 'owner', 'istanbul', 'TCDD account/app ready', 'transport', 0, 13, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, origin, rationale, created_at, updated_at)
VALUES ('moscow', 'owner', 'Moscow', 'Москва', 'Russia', 'RU', 'Europe', 'wishlist', 'ru', 55.7558, 37.6173, 'wgs84', '["ru"]', 'Objective-registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "Здравствуйте", "romanization": "ZDRAH-stvooy-tyeh", "meaning": "hello"}, {"local": "Спасибо", "romanization": "spah-SEE-bah", "meaning": "thank you"}]', '["FLAGGED: legality/security verification before any other prep", "Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Objective registry seed Dec 26, 2026 (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'objective-registry', 'Source-ecosystem diversity: Yandex/2GIS/VK ecosystem, Cyrillic; FLAGGED: entry legality, sanctions/payment, and safety must be verified before any prep — included for ecosystem coverage, not as a recommendation.', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('moscow-prep-1', 'owner', 'moscow', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('moscow-prep-2', 'owner', 'moscow', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('moscow-prep-3', 'owner', 'moscow', 'Money + payment method ready', 'money', 0, 3, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('moscow-prep-4', 'owner', 'moscow', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('moscow-prep-5', 'owner', 'moscow', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('moscow-prep-6', 'owner', 'moscow', 'Stay area chosen', 'stay', 0, 6, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('moscow-prep-7', 'owner', 'moscow', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('moscow-prep-8', 'owner', 'moscow', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('moscow-prep-9', 'owner', 'moscow', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('moscow-prep-10', 'owner', 'moscow', 'Phrases in local script saved', 'language', 0, 10, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('moscow-prep-11', 'owner', 'moscow', 'Budget estimate noted', 'budget', 0, 11, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, origin, rationale, created_at, updated_at)
VALUES ('dubai', 'owner', 'Dubai', 'دبي', 'United Arab Emirates', 'AE', 'Middle East', 'wishlist', 'ae', 25.2048, 55.2708, 'wgs84', '["ar", "en"]', 'Objective-registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "مرحبا", "romanization": "mar-HAH-bah", "meaning": "hello"}, {"local": "شكرا", "romanization": "SHOOK-ran", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Objective registry seed Dec 26, 2026 (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'objective-registry', 'Coverage: Gulf; significance: global aviation hub; prep: extreme heat, local laws/etiquette, Arabic script.', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('dubai-prep-1', 'owner', 'dubai', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('dubai-prep-2', 'owner', 'dubai', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('dubai-prep-3', 'owner', 'dubai', 'Money + payment method ready', 'money', 0, 3, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('dubai-prep-4', 'owner', 'dubai', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('dubai-prep-5', 'owner', 'dubai', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('dubai-prep-6', 'owner', 'dubai', 'Stay area chosen', 'stay', 0, 6, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('dubai-prep-7', 'owner', 'dubai', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('dubai-prep-8', 'owner', 'dubai', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('dubai-prep-9', 'owner', 'dubai', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('dubai-prep-10', 'owner', 'dubai', 'Phrases in local script saved', 'language', 0, 10, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('dubai-prep-11', 'owner', 'dubai', 'Budget estimate noted', 'budget', 0, 11, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('dubai-prep-12', 'owner', 'dubai', 'RTA Dubai account/app ready', 'transport', 0, 12, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, origin, rationale, created_at, updated_at)
VALUES ('jerusalem', 'owner', 'Jerusalem', 'ירושלים', 'Israel', 'IL', 'Middle East', 'wishlist', 'il', 31.7683, 35.2137, 'wgs84', '["he", "ar", "en"]', 'Objective-registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "שלום", "romanization": "shah-LOHM", "meaning": "hello"}, {"local": "תודה", "romanization": "toh-DAH", "meaning": "thank you"}]', '["FLAGGED: legality/security verification before any other prep", "Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Objective registry seed Dec 26, 2026 (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'objective-registry', 'Coverage: Levant; significance: religious/historical density; FLAGGED: security conditions volatile — dated verification gating.', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('jerusalem-prep-1', 'owner', 'jerusalem', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('jerusalem-prep-2', 'owner', 'jerusalem', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('jerusalem-prep-3', 'owner', 'jerusalem', 'Money + payment method ready', 'money', 0, 3, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('jerusalem-prep-4', 'owner', 'jerusalem', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('jerusalem-prep-5', 'owner', 'jerusalem', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('jerusalem-prep-6', 'owner', 'jerusalem', 'Stay area chosen', 'stay', 0, 6, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('jerusalem-prep-7', 'owner', 'jerusalem', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('jerusalem-prep-8', 'owner', 'jerusalem', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('jerusalem-prep-9', 'owner', 'jerusalem', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('jerusalem-prep-10', 'owner', 'jerusalem', 'Phrases in local script saved', 'language', 0, 10, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('jerusalem-prep-11', 'owner', 'jerusalem', 'Budget estimate noted', 'budget', 0, 11, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('jerusalem-prep-12', 'owner', 'jerusalem', 'Rav-Kav / Moovit account/app ready', 'transport', 0, 12, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, origin, rationale, created_at, updated_at)
VALUES ('cairo', 'owner', 'Cairo', 'القاهرة', 'Egypt', 'EG', 'Africa', 'wishlist', 'eg', 30.0444, 31.2357, 'wgs84', '["ar"]', 'Objective-registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "مرحبا", "romanization": "mar-HAH-bah", "meaning": "hello"}, {"local": "شكرا", "romanization": "SHOOK-ran", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Objective registry seed Dec 26, 2026 (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'objective-registry', 'Coverage: North Africa; significance: antiquity; prep: Arabic script, visa-on-arrival rules to verify, heat.', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('cairo-prep-1', 'owner', 'cairo', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('cairo-prep-2', 'owner', 'cairo', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('cairo-prep-3', 'owner', 'cairo', 'Money + payment method ready', 'money', 0, 3, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('cairo-prep-4', 'owner', 'cairo', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('cairo-prep-5', 'owner', 'cairo', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('cairo-prep-6', 'owner', 'cairo', 'Stay area chosen', 'stay', 0, 6, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('cairo-prep-7', 'owner', 'cairo', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('cairo-prep-8', 'owner', 'cairo', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('cairo-prep-9', 'owner', 'cairo', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('cairo-prep-10', 'owner', 'cairo', 'Phrases in local script saved', 'language', 0, 10, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('cairo-prep-11', 'owner', 'cairo', 'Budget estimate noted', 'budget', 0, 11, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('cairo-prep-12', 'owner', 'cairo', 'Cairo Metro account/app ready', 'transport', 0, 12, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, origin, rationale, created_at, updated_at)
VALUES ('marrakech', 'owner', 'Marrakech', 'مراكش', 'Morocco', 'MA', 'Africa', 'wishlist', 'ma', 31.6295, -7.9811, 'wgs84', '["ar", "fr"]', 'Objective-registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "مرحبا", "romanization": "mar-HAH-bah", "meaning": "hello"}, {"local": "شكرا", "romanization": "SHOOK-ran", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Objective registry seed Dec 26, 2026 (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'objective-registry', 'Coverage: Maghreb; prep: Arabic/French, medina navigation, bargaining norms.', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('marrakech-prep-1', 'owner', 'marrakech', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('marrakech-prep-2', 'owner', 'marrakech', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('marrakech-prep-3', 'owner', 'marrakech', 'Money + payment method ready', 'money', 0, 3, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('marrakech-prep-4', 'owner', 'marrakech', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('marrakech-prep-5', 'owner', 'marrakech', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('marrakech-prep-6', 'owner', 'marrakech', 'Stay area chosen', 'stay', 0, 6, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('marrakech-prep-7', 'owner', 'marrakech', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('marrakech-prep-8', 'owner', 'marrakech', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('marrakech-prep-9', 'owner', 'marrakech', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('marrakech-prep-10', 'owner', 'marrakech', 'Phrases in local script saved', 'language', 0, 10, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('marrakech-prep-11', 'owner', 'marrakech', 'Budget estimate noted', 'budget', 0, 11, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('marrakech-prep-12', 'owner', 'marrakech', 'ONCF account/app ready', 'transport', 0, 12, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('marrakech-prep-13', 'owner', 'marrakech', 'Local transit / grand taxi norms account/app ready', 'transport', 0, 13, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, origin, rationale, created_at, updated_at)
VALUES ('nairobi', 'owner', 'Nairobi', 'Nairobi', 'Kenya', 'KE', 'Africa', 'wishlist', 'ke', -1.2921, 36.8219, 'wgs84', '["en", "sw"]', 'Objective-registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "Jambo", "romanization": "JAHM-boh", "meaning": "hello"}, {"local": "Asante", "romanization": "ah-SAHN-teh", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Objective registry seed Dec 26, 2026 (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'objective-registry', 'Coverage: East Africa; prep: safari gateway logistics, mobile-money (M-Pesa) ecosystem to verify, altitude.', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('nairobi-prep-1', 'owner', 'nairobi', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('nairobi-prep-2', 'owner', 'nairobi', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('nairobi-prep-3', 'owner', 'nairobi', 'Money + payment method ready', 'money', 0, 3, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('nairobi-prep-4', 'owner', 'nairobi', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('nairobi-prep-5', 'owner', 'nairobi', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('nairobi-prep-6', 'owner', 'nairobi', 'Stay area chosen', 'stay', 0, 6, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('nairobi-prep-7', 'owner', 'nairobi', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('nairobi-prep-8', 'owner', 'nairobi', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('nairobi-prep-9', 'owner', 'nairobi', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('nairobi-prep-10', 'owner', 'nairobi', 'Phrases in local script saved', 'language', 0, 10, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('nairobi-prep-11', 'owner', 'nairobi', 'Budget estimate noted', 'budget', 0, 11, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('nairobi-prep-12', 'owner', 'nairobi', 'M-Pesa set up before arrival', 'money', 0, 12, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, origin, rationale, created_at, updated_at)
VALUES ('cape-town', 'owner', 'Cape Town', 'Cape Town', 'South Africa', 'ZA', 'Africa', 'wishlist', 'za', -33.9249, 18.4241, 'wgs84', '["en", "af", "xh"]', 'Objective-registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "Hello", "romanization": "", "meaning": "hello"}, {"local": "Thank you", "romanization": "", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Objective registry seed Dec 26, 2026 (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'objective-registry', 'Coverage: Southern Africa; climate: Mediterranean/southern seasons; prep: safety spread within city, load-shedding to verify.', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('cape-town-prep-1', 'owner', 'cape-town', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('cape-town-prep-2', 'owner', 'cape-town', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('cape-town-prep-3', 'owner', 'cape-town', 'Money + payment method ready', 'money', 0, 3, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('cape-town-prep-4', 'owner', 'cape-town', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('cape-town-prep-5', 'owner', 'cape-town', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('cape-town-prep-6', 'owner', 'cape-town', 'Stay area chosen', 'stay', 0, 6, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('cape-town-prep-7', 'owner', 'cape-town', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('cape-town-prep-8', 'owner', 'cape-town', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('cape-town-prep-9', 'owner', 'cape-town', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('cape-town-prep-10', 'owner', 'cape-town', 'Phrases in local script saved', 'language', 0, 10, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('cape-town-prep-11', 'owner', 'cape-town', 'Budget estimate noted', 'budget', 0, 11, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('cape-town-prep-12', 'owner', 'cape-town', 'MyCiTi account/app ready', 'transport', 0, 12, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, origin, rationale, created_at, updated_at)
VALUES ('delhi', 'owner', 'Delhi', 'दिल्ली', 'India', 'IN', 'South Asia', 'wishlist', 'in', 28.7041, 77.1025, 'wgs84', '["hi", "en"]', 'Objective-registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "नमस्ते", "romanization": "nah-mah-STEH", "meaning": "hello"}, {"local": "धन्यवाद", "romanization": "dhahn-yah-VAHD", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Objective registry seed Dec 26, 2026 (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'objective-registry', 'Coverage: South Asia capital; significance: population scale; prep: e-visa, air quality/season, Devanagari script, UPI payments to verify.', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('delhi-prep-1', 'owner', 'delhi', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('delhi-prep-2', 'owner', 'delhi', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('delhi-prep-3', 'owner', 'delhi', 'Money + payment method ready', 'money', 0, 3, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('delhi-prep-4', 'owner', 'delhi', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('delhi-prep-5', 'owner', 'delhi', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('delhi-prep-6', 'owner', 'delhi', 'Stay area chosen', 'stay', 0, 6, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('delhi-prep-7', 'owner', 'delhi', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('delhi-prep-8', 'owner', 'delhi', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('delhi-prep-9', 'owner', 'delhi', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('delhi-prep-10', 'owner', 'delhi', 'Phrases in local script saved', 'language', 0, 10, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('delhi-prep-11', 'owner', 'delhi', 'Budget estimate noted', 'budget', 0, 11, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('delhi-prep-12', 'owner', 'delhi', 'IRCTC account/app ready', 'transport', 0, 12, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('delhi-prep-13', 'owner', 'delhi', 'UPI apps set up before arrival', 'money', 0, 13, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, origin, rationale, created_at, updated_at)
VALUES ('kathmandu', 'owner', 'Kathmandu', 'काठमाडौं', 'Nepal', 'NP', 'South Asia', 'wishlist', 'np', 27.7172, 85.324, 'wgs84', '["ne"]', 'Objective-registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "नमस्ते", "romanization": "nah-mah-STEH", "meaning": "hello"}, {"local": "धन्यवाद", "romanization": "dhahn-yah-VAHD", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Objective registry seed Dec 26, 2026 (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'objective-registry', 'Coverage: Himalaya gateway; prep: altitude/trekking permits, visa rules, Devanagari script.', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('kathmandu-prep-1', 'owner', 'kathmandu', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('kathmandu-prep-2', 'owner', 'kathmandu', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('kathmandu-prep-3', 'owner', 'kathmandu', 'Money + payment method ready', 'money', 0, 3, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('kathmandu-prep-4', 'owner', 'kathmandu', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('kathmandu-prep-5', 'owner', 'kathmandu', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('kathmandu-prep-6', 'owner', 'kathmandu', 'Stay area chosen', 'stay', 0, 6, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('kathmandu-prep-7', 'owner', 'kathmandu', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('kathmandu-prep-8', 'owner', 'kathmandu', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('kathmandu-prep-9', 'owner', 'kathmandu', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('kathmandu-prep-10', 'owner', 'kathmandu', 'Phrases in local script saved', 'language', 0, 10, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('kathmandu-prep-11', 'owner', 'kathmandu', 'Budget estimate noted', 'budget', 0, 11, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, origin, rationale, created_at, updated_at)
VALUES ('bangkok', 'owner', 'Bangkok', 'กรุงเทพมหานคร', 'Thailand', 'TH', 'Southeast Asia', 'wishlist', 'th', 13.7563, 100.5018, 'wgs84', '["th"]', 'Objective-registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "สวัสดี", "romanization": "sah-wah-DEE", "meaning": "hello"}, {"local": "ขอบคุณ", "romanization": "khop-KHOON", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Objective registry seed Dec 26, 2026 (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'objective-registry', 'Coverage: mainland SE Asia; significance: top visitor volume; prep: Thai script, heat/monsoon, transit cards.', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bangkok-prep-1', 'owner', 'bangkok', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bangkok-prep-2', 'owner', 'bangkok', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bangkok-prep-3', 'owner', 'bangkok', 'Money + payment method ready', 'money', 0, 3, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bangkok-prep-4', 'owner', 'bangkok', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bangkok-prep-5', 'owner', 'bangkok', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bangkok-prep-6', 'owner', 'bangkok', 'Stay area chosen', 'stay', 0, 6, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bangkok-prep-7', 'owner', 'bangkok', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bangkok-prep-8', 'owner', 'bangkok', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bangkok-prep-9', 'owner', 'bangkok', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bangkok-prep-10', 'owner', 'bangkok', 'Phrases in local script saved', 'language', 0, 10, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bangkok-prep-11', 'owner', 'bangkok', 'Budget estimate noted', 'budget', 0, 11, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bangkok-prep-12', 'owner', 'bangkok', 'BTS / MRT account/app ready', 'transport', 0, 12, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bangkok-prep-13', 'owner', 'bangkok', 'Grab account/app ready', 'transport', 0, 13, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, origin, rationale, created_at, updated_at)
VALUES ('singapore', 'owner', 'Singapore', 'Singapore', 'Singapore', 'SG', 'Southeast Asia', 'wishlist', 'sg', 1.3521, 103.8198, 'wgs84', '["en", "zh", "ms", "ta"]', 'Objective-registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "Hello", "romanization": "", "meaning": "hello"}, {"local": "Thank you", "romanization": "", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Objective registry seed Dec 26, 2026 (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'objective-registry', 'Coverage: SE Asia city-state hub; prep contrast: high order/cost, strict laws, equatorial climate.', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('singapore-prep-1', 'owner', 'singapore', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('singapore-prep-2', 'owner', 'singapore', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('singapore-prep-3', 'owner', 'singapore', 'Money + payment method ready', 'money', 0, 3, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('singapore-prep-4', 'owner', 'singapore', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('singapore-prep-5', 'owner', 'singapore', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('singapore-prep-6', 'owner', 'singapore', 'Stay area chosen', 'stay', 0, 6, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('singapore-prep-7', 'owner', 'singapore', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('singapore-prep-8', 'owner', 'singapore', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('singapore-prep-9', 'owner', 'singapore', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('singapore-prep-10', 'owner', 'singapore', 'Phrases in local script saved', 'language', 0, 10, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('singapore-prep-11', 'owner', 'singapore', 'Budget estimate noted', 'budget', 0, 11, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('singapore-prep-12', 'owner', 'singapore', 'LTA / SimplyGo account/app ready', 'transport', 0, 12, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, origin, rationale, created_at, updated_at)
VALUES ('bali', 'owner', 'Bali', 'Bali', 'Indonesia', 'ID', 'Southeast Asia', 'wishlist', 'id', -8.4095, 115.1889, 'wgs84', '["id"]', 'Objective-registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "Halo", "romanization": "HAH-loh", "meaning": "hello"}, {"local": "Terima kasih", "romanization": "teh-REE-mah KAH-seeh", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Objective registry seed Dec 26, 2026 (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'objective-registry', 'Coverage: maritime SE Asia island; prep: visa/levy rules to verify, scooter transport norms, temple etiquette.', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bali-prep-1', 'owner', 'bali', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bali-prep-2', 'owner', 'bali', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bali-prep-3', 'owner', 'bali', 'Money + payment method ready', 'money', 0, 3, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bali-prep-4', 'owner', 'bali', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bali-prep-5', 'owner', 'bali', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bali-prep-6', 'owner', 'bali', 'Stay area chosen', 'stay', 0, 6, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bali-prep-7', 'owner', 'bali', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bali-prep-8', 'owner', 'bali', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bali-prep-9', 'owner', 'bali', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bali-prep-10', 'owner', 'bali', 'Phrases in local script saved', 'language', 0, 10, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bali-prep-11', 'owner', 'bali', 'Budget estimate noted', 'budget', 0, 11, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bali-prep-12', 'owner', 'bali', 'Gojek / Grab account/app ready', 'transport', 0, 12, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, origin, rationale, created_at, updated_at)
VALUES ('hanoi', 'owner', 'Hanoi', 'Hà Nội', 'Vietnam', 'VN', 'Southeast Asia', 'wishlist', 'vn', 21.0278, 105.8342, 'wgs84', '["vi"]', 'Objective-registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "Xin chào", "romanization": "sin chow", "meaning": "hello"}, {"local": "Cảm ơn", "romanization": "gahm uhn", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Objective registry seed Dec 26, 2026 (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'objective-registry', 'Coverage: Vietnam north; prep: e-visa, Vietnamese tones/diacritics, motorbike traffic norms.', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('hanoi-prep-1', 'owner', 'hanoi', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('hanoi-prep-2', 'owner', 'hanoi', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('hanoi-prep-3', 'owner', 'hanoi', 'Money + payment method ready', 'money', 0, 3, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('hanoi-prep-4', 'owner', 'hanoi', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('hanoi-prep-5', 'owner', 'hanoi', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('hanoi-prep-6', 'owner', 'hanoi', 'Stay area chosen', 'stay', 0, 6, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('hanoi-prep-7', 'owner', 'hanoi', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('hanoi-prep-8', 'owner', 'hanoi', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('hanoi-prep-9', 'owner', 'hanoi', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('hanoi-prep-10', 'owner', 'hanoi', 'Phrases in local script saved', 'language', 0, 10, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('hanoi-prep-11', 'owner', 'hanoi', 'Budget estimate noted', 'budget', 0, 11, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('hanoi-prep-12', 'owner', 'hanoi', 'Grab account/app ready', 'transport', 0, 12, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, origin, rationale, created_at, updated_at)
VALUES ('kuala-lumpur', 'owner', 'Kuala Lumpur', 'Kuala Lumpur', 'Malaysia', 'MY', 'Southeast Asia', 'wishlist', 'my', 3.139, 101.6869, 'wgs84', '["ms", "en"]', 'Objective-registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "Halo", "romanization": "HAH-loh", "meaning": "hello"}, {"local": "Terima kasih", "romanization": "teh-REE-mah KAH-seeh", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Objective registry seed Dec 26, 2026 (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'objective-registry', 'Coverage: Malay Peninsula; prep: Malay/English, monsoon, e-wallet ecosystem to verify.', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('kuala-lumpur-prep-1', 'owner', 'kuala-lumpur', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('kuala-lumpur-prep-2', 'owner', 'kuala-lumpur', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('kuala-lumpur-prep-3', 'owner', 'kuala-lumpur', 'Money + payment method ready', 'money', 0, 3, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('kuala-lumpur-prep-4', 'owner', 'kuala-lumpur', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('kuala-lumpur-prep-5', 'owner', 'kuala-lumpur', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('kuala-lumpur-prep-6', 'owner', 'kuala-lumpur', 'Stay area chosen', 'stay', 0, 6, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('kuala-lumpur-prep-7', 'owner', 'kuala-lumpur', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('kuala-lumpur-prep-8', 'owner', 'kuala-lumpur', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('kuala-lumpur-prep-9', 'owner', 'kuala-lumpur', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('kuala-lumpur-prep-10', 'owner', 'kuala-lumpur', 'Phrases in local script saved', 'language', 0, 10, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('kuala-lumpur-prep-11', 'owner', 'kuala-lumpur', 'Budget estimate noted', 'budget', 0, 11, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('kuala-lumpur-prep-12', 'owner', 'kuala-lumpur', 'Touch ''n Go / RapidKL account/app ready', 'transport', 0, 12, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('kuala-lumpur-prep-13', 'owner', 'kuala-lumpur', 'Grab account/app ready', 'transport', 0, 13, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, origin, rationale, created_at, updated_at)
VALUES ('manila', 'owner', 'Manila', 'Maynila', 'Philippines', 'PH', 'Southeast Asia', 'wishlist', 'ph', 14.5995, 120.9842, 'wgs84', '["tl", "en"]', 'Objective-registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "Kamusta", "romanization": "kah-moos-TAH", "meaning": "hello"}, {"local": "Salamat", "romanization": "sah-LAH-maht", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Objective registry seed Dec 26, 2026 (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'objective-registry', 'Coverage: Philippines archipelago; prep: English prevalence, typhoon season, GCash ecosystem to verify.', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('manila-prep-1', 'owner', 'manila', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('manila-prep-2', 'owner', 'manila', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('manila-prep-3', 'owner', 'manila', 'Money + payment method ready', 'money', 0, 3, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('manila-prep-4', 'owner', 'manila', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('manila-prep-5', 'owner', 'manila', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('manila-prep-6', 'owner', 'manila', 'Stay area chosen', 'stay', 0, 6, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('manila-prep-7', 'owner', 'manila', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('manila-prep-8', 'owner', 'manila', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('manila-prep-9', 'owner', 'manila', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('manila-prep-10', 'owner', 'manila', 'Phrases in local script saved', 'language', 0, 10, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('manila-prep-11', 'owner', 'manila', 'Budget estimate noted', 'budget', 0, 11, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('manila-prep-12', 'owner', 'manila', 'GCash set up before arrival', 'money', 0, 12, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('manila-prep-13', 'owner', 'manila', 'Grab account/app ready', 'transport', 0, 13, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, origin, rationale, created_at, updated_at)
VALUES ('taipei', 'owner', 'Taipei', '臺北', 'Taiwan', 'TW', 'East Asia', 'wishlist', 'tw', 25.033, 121.5654, 'wgs84', '["zh-TW"]', 'Objective-registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "你好", "romanization": "nǐ hǎo", "meaning": "hello"}, {"local": "謝謝", "romanization": "xièxie", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Objective registry seed Dec 26, 2026 (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'objective-registry', 'Coverage: Taiwan; prep: traditional characters, EasyCard transit, night-market food research in Chinese.', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('taipei-prep-1', 'owner', 'taipei', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('taipei-prep-2', 'owner', 'taipei', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('taipei-prep-3', 'owner', 'taipei', 'Money + payment method ready', 'money', 0, 3, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('taipei-prep-4', 'owner', 'taipei', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('taipei-prep-5', 'owner', 'taipei', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('taipei-prep-6', 'owner', 'taipei', 'Stay area chosen', 'stay', 0, 6, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('taipei-prep-7', 'owner', 'taipei', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('taipei-prep-8', 'owner', 'taipei', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('taipei-prep-9', 'owner', 'taipei', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('taipei-prep-10', 'owner', 'taipei', 'Phrases in local script saved', 'language', 0, 10, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('taipei-prep-11', 'owner', 'taipei', 'Budget estimate noted', 'budget', 0, 11, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('taipei-prep-12', 'owner', 'taipei', 'EasyCard set up before arrival', 'money', 0, 12, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('taipei-prep-13', 'owner', 'taipei', 'Taiwan Railways / THSR account/app ready', 'transport', 0, 13, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, origin, rationale, created_at, updated_at)
VALUES ('beijing', 'owner', 'Beijing', '北京', 'China', 'CN', 'East Asia', 'wishlist', 'cn', 39.9042, 116.4074, 'wgs84', '["zh-CN"]', 'Objective-registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "你好", "romanization": "nǐ hǎo", "meaning": "hello"}, {"local": "谢谢", "romanization": "xièxie", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Objective registry seed Dec 26, 2026 (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'objective-registry', 'Coverage: China capital (vs Guangzhou specimen); source ecosystem: Amap/Baidu/Dianping, GCJ-02; prep: visa, real-name ticketing.', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('beijing-prep-1', 'owner', 'beijing', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('beijing-prep-2', 'owner', 'beijing', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('beijing-prep-3', 'owner', 'beijing', 'Money + payment method ready', 'money', 0, 3, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('beijing-prep-4', 'owner', 'beijing', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('beijing-prep-5', 'owner', 'beijing', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('beijing-prep-6', 'owner', 'beijing', 'Stay area chosen', 'stay', 0, 6, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('beijing-prep-7', 'owner', 'beijing', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('beijing-prep-8', 'owner', 'beijing', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('beijing-prep-9', 'owner', 'beijing', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('beijing-prep-10', 'owner', 'beijing', 'Phrases in local script saved', 'language', 0, 10, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('beijing-prep-11', 'owner', 'beijing', 'Budget estimate noted', 'budget', 0, 11, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('beijing-prep-12', 'owner', 'beijing', 'Map datum handled (GCJ02 conversion, local map app installed)', 'maps', 0, 12, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('beijing-prep-13', 'owner', 'beijing', '12306 account/app ready', 'transport', 0, 13, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('beijing-prep-14', 'owner', 'beijing', 'WeChat / Alipay mini-programs set up before arrival', 'money', 0, 14, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, origin, rationale, created_at, updated_at)
VALUES ('shanghai', 'owner', 'Shanghai', '上海', 'China', 'CN', 'East Asia', 'wishlist', 'cn', 31.2304, 121.4737, 'wgs84', '["zh-CN"]', 'Objective-registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "你好", "romanization": "nǐ hǎo", "meaning": "hello"}, {"local": "谢谢", "romanization": "xièxie", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Objective registry seed Dec 26, 2026 (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'objective-registry', 'Coverage: China coastal megacity; source ecosystem as Beijing with different transit/payment details to verify.', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('shanghai-prep-1', 'owner', 'shanghai', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('shanghai-prep-2', 'owner', 'shanghai', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('shanghai-prep-3', 'owner', 'shanghai', 'Money + payment method ready', 'money', 0, 3, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('shanghai-prep-4', 'owner', 'shanghai', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('shanghai-prep-5', 'owner', 'shanghai', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('shanghai-prep-6', 'owner', 'shanghai', 'Stay area chosen', 'stay', 0, 6, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('shanghai-prep-7', 'owner', 'shanghai', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('shanghai-prep-8', 'owner', 'shanghai', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('shanghai-prep-9', 'owner', 'shanghai', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('shanghai-prep-10', 'owner', 'shanghai', 'Phrases in local script saved', 'language', 0, 10, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('shanghai-prep-11', 'owner', 'shanghai', 'Budget estimate noted', 'budget', 0, 11, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('shanghai-prep-12', 'owner', 'shanghai', 'Map datum handled (GCJ02 conversion, local map app installed)', 'maps', 0, 12, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('shanghai-prep-13', 'owner', 'shanghai', '12306 account/app ready', 'transport', 0, 13, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('shanghai-prep-14', 'owner', 'shanghai', 'WeChat / Alipay mini-programs set up before arrival', 'money', 0, 14, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, origin, rationale, created_at, updated_at)
VALUES ('tashkent', 'owner', 'Tashkent', 'Toshkent', 'Uzbekistan', 'UZ', 'Central Asia', 'wishlist', 'uz', 41.2995, 69.2401, 'wgs84', '["uz", "ru"]', 'Objective-registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "Salom", "romanization": "sah-LOHM", "meaning": "hello"}, {"local": "Rahmat", "romanization": "rah-MAHT", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Objective registry seed Dec 26, 2026 (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'objective-registry', 'Coverage: Silk Road Central Asia (vs Astana); prep: Uzbek/Russian, Yandex ecosystem, visa-free rules to verify.', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('tashkent-prep-1', 'owner', 'tashkent', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('tashkent-prep-2', 'owner', 'tashkent', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('tashkent-prep-3', 'owner', 'tashkent', 'Money + payment method ready', 'money', 0, 3, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('tashkent-prep-4', 'owner', 'tashkent', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('tashkent-prep-5', 'owner', 'tashkent', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('tashkent-prep-6', 'owner', 'tashkent', 'Stay area chosen', 'stay', 0, 6, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('tashkent-prep-7', 'owner', 'tashkent', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('tashkent-prep-8', 'owner', 'tashkent', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('tashkent-prep-9', 'owner', 'tashkent', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('tashkent-prep-10', 'owner', 'tashkent', 'Phrases in local script saved', 'language', 0, 10, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('tashkent-prep-11', 'owner', 'tashkent', 'Budget estimate noted', 'budget', 0, 11, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('tashkent-prep-12', 'owner', 'tashkent', 'Uzbekistan Railways account/app ready', 'transport', 0, 12, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, origin, rationale, created_at, updated_at)
VALUES ('sydney', 'owner', 'Sydney', 'Sydney', 'Australia', 'AU', 'Oceania', 'wishlist', 'au', -33.8688, 151.2093, 'wgs84', '["en"]', 'Objective-registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "Hello", "romanization": "", "meaning": "hello"}, {"local": "Thank you", "romanization": "", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Objective registry seed Dec 26, 2026 (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'objective-registry', 'Coverage: Oceania / Australia; prep: ETA visa, southern seasons, long-haul logistics.', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('sydney-prep-1', 'owner', 'sydney', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('sydney-prep-2', 'owner', 'sydney', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('sydney-prep-3', 'owner', 'sydney', 'Money + payment method ready', 'money', 0, 3, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('sydney-prep-4', 'owner', 'sydney', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('sydney-prep-5', 'owner', 'sydney', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('sydney-prep-6', 'owner', 'sydney', 'Stay area chosen', 'stay', 0, 6, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('sydney-prep-7', 'owner', 'sydney', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('sydney-prep-8', 'owner', 'sydney', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('sydney-prep-9', 'owner', 'sydney', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('sydney-prep-10', 'owner', 'sydney', 'Phrases in local script saved', 'language', 0, 10, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('sydney-prep-11', 'owner', 'sydney', 'Budget estimate noted', 'budget', 0, 11, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('sydney-prep-12', 'owner', 'sydney', 'Opal / local transit account/app ready', 'transport', 0, 12, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, origin, rationale, created_at, updated_at)
VALUES ('auckland', 'owner', 'Auckland', 'Tāmaki Makaurau', 'New Zealand', 'NZ', 'Oceania', 'wishlist', 'nz', -36.8485, 174.7633, 'wgs84', '["en", "mi"]', 'Objective-registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "Kia ora", "romanization": "KEE-ah OH-rah", "meaning": "hello"}, {"local": "Thank you", "romanization": "", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Objective registry seed Dec 26, 2026 (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'objective-registry', 'Coverage: New Zealand; prep: NZeTA/biosecurity strictness, Māori place names, driving side.', '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('auckland-prep-1', 'owner', 'auckland', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('auckland-prep-2', 'owner', 'auckland', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('auckland-prep-3', 'owner', 'auckland', 'Money + payment method ready', 'money', 0, 3, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('auckland-prep-4', 'owner', 'auckland', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('auckland-prep-5', 'owner', 'auckland', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('auckland-prep-6', 'owner', 'auckland', 'Stay area chosen', 'stay', 0, 6, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('auckland-prep-7', 'owner', 'auckland', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('auckland-prep-8', 'owner', 'auckland', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('auckland-prep-9', 'owner', 'auckland', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('auckland-prep-10', 'owner', 'auckland', 'Phrases in local script saved', 'language', 0, 10, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('auckland-prep-11', 'owner', 'auckland', 'Budget estimate noted', 'budget', 0, 11, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('auckland-prep-12', 'owner', 'auckland', 'AT HOP / local transit account/app ready', 'transport', 0, 12, '2026-12-26T00:00:00.000Z', '2026-12-26T00:00:00.000Z');
