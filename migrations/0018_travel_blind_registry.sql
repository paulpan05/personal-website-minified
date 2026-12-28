-- Travel portal blind registry (owner directive Dec 28, 2026:
-- "you should use an unbiased agent to create the list again
-- without my memory").
--
-- The destination list was re-derived by an external agent in
-- an empty directory, given only the generic product
-- description and the documented selection criteria — no
-- personal context, no prior list, no example cities. That
-- list is the registry: destinations not on it are removed
-- with prep/places, new ones added as wishlist skeletons
-- with the derivation's rationale, kept ones' rationale
-- replaced by the derivation's. Orphaned country packs are
-- removed; new countries get generic structure packs
-- (unverified, nothing invented).


DELETE FROM travel_prep_items WHERE destination_id IN ('hong-kong', 'lisbon', 'astana', 'los-angeles', 'toronto', 'berlin', 'barcelona', 'amsterdam', 'athens', 'prague', 'jerusalem', 'bali', 'kuala-lumpur');

DELETE FROM travel_places WHERE destination_id IN ('hong-kong', 'lisbon', 'astana', 'los-angeles', 'toronto', 'berlin', 'barcelona', 'amsterdam', 'athens', 'prague', 'jerusalem', 'bali', 'kuala-lumpur');

UPDATE travel_knowledge SET destination_id = NULL WHERE destination_id IN ('hong-kong', 'lisbon', 'astana', 'los-angeles', 'toronto', 'berlin', 'barcelona', 'amsterdam', 'athens', 'prague', 'jerusalem', 'bali', 'kuala-lumpur');

DELETE FROM travel_destinations WHERE id IN ('hong-kong', 'lisbon', 'astana', 'los-angeles', 'toronto', 'berlin', 'barcelona', 'amsterdam', 'athens', 'prague', 'jerusalem', 'bali', 'kuala-lumpur');

DELETE FROM travel_source_packs WHERE id IN ('hk', 'pt', 'de', 'es', 'nl', 'gr', 'cz', 'il', 'my');

UPDATE travel_source_packs SET sources = REPLACE(sources, 'TTC / local transit agency', 'Local transit agency') WHERE id = 'ca';

UPDATE travel_source_packs SET sources = REPLACE(sources, 'verify Bali coverage/status', 'verify coverage/status') WHERE id = 'id';

UPDATE travel_destinations SET rationale = 'A major global visitor destination with extensive public transport and distinct seasonal conditions.', name = 'New York City', local_name = 'New York City' WHERE id = 'new-york';

UPDATE travel_destinations SET rationale = 'A major cultural destination whose altitude, urban transport, and neighborhood safety considerations add preparation diversity.' WHERE id = 'mexico-city';

UPDATE travel_destinations SET rationale = 'A major cultural destination that adds Southern Hemisphere seasons and payment and currency considerations.' WHERE id = 'buenos-aires';

UPDATE travel_destinations SET rationale = 'A major Pacific gateway for Andean travel, with transport, altitude, and seasonal planning for onward trips.' WHERE id = 'lima';

UPDATE travel_destinations SET rationale = 'A major Andean city that adds high-altitude conditions and urban safety considerations.' WHERE id = 'bogota';

UPDATE travel_destinations SET rationale = 'A Southern Hemisphere gateway with Mediterranean seasons and access to the Andes.' WHERE id = 'santiago';

UPDATE travel_destinations SET rationale = 'A major global visitor destination with extensive transport options and relatively straightforward preparation.' WHERE id = 'london';

UPDATE travel_destinations SET rationale = 'A high-volume global destination that adds continental European transport and seasonal diversity.' WHERE id = 'paris';

UPDATE travel_destinations SET rationale = 'A major heritage destination where summer heat and seasonal visitor demand affect preparation.' WHERE id = 'rome';

UPDATE travel_destinations SET rationale = 'An accessible northern destination with pronounced seasonal daylight, weather, and driving considerations.' WHERE id = 'reykjavik';

UPDATE travel_destinations SET rationale = 'A major international crossroads with a complex urban transport network and cultural and linguistic diversity.' WHERE id = 'istanbul';

UPDATE travel_destinations SET rationale = 'FLAGGED: Local search, maps, and payment services add source-ecosystem diversity, while travel restrictions and financial access are defining preparation considerations.' WHERE id = 'moscow';

UPDATE travel_destinations SET rationale = 'A major international hub that adds desert heat and a comparatively straightforward transport and visitor infrastructure.' WHERE id = 'dubai';

UPDATE travel_destinations SET rationale = 'A major global heritage destination with desert heat, a large urban transport system, and substantial visitor volume.' WHERE id = 'cairo';

UPDATE travel_destinations SET rationale = 'A major North African visitor destination that adds seasonal heat, language, and local transport considerations.' WHERE id = 'marrakech';

UPDATE travel_destinations SET rationale = 'An East African gateway where mobile money, regional transport, and seasonal wildlife travel add preparation diversity.' WHERE id = 'nairobi';

UPDATE travel_destinations SET rationale = 'A major visitor destination that adds Southern Hemisphere seasons and urban safety planning.' WHERE id = 'cape-town';

UPDATE travel_destinations SET rationale = 'A major global gateway with substantial transport, language, air-quality, and seasonal heat considerations.' WHERE id = 'delhi';

UPDATE travel_destinations SET rationale = 'A Himalayan gateway where altitude, trekking seasons, transport, and permits add preparation complexity.' WHERE id = 'kathmandu';

UPDATE travel_destinations SET rationale = 'A high-volume international destination with extensive visitor infrastructure and tropical wet and dry seasons.' WHERE id = 'bangkok';

UPDATE travel_destinations SET rationale = 'A major global hub with accessible public transport and relatively low preparation complexity.' WHERE id = 'singapore';

UPDATE travel_destinations SET rationale = 'A major regional destination where language, local transport, and seasonal weather add preparation diversity.' WHERE id = 'hanoi';

UPDATE travel_destinations SET rationale = 'A major island-nation gateway where urban transport and typhoon-season planning add complexity.' WHERE id = 'manila';

UPDATE travel_destinations SET rationale = 'A major global destination with extensive public transport, distinctive local services, and pronounced seasons.' WHERE id = 'tokyo';

UPDATE travel_destinations SET rationale = 'A major visitor destination where prominent local maps and search platforms add source-ecosystem diversity.' WHERE id = 'seoul';

UPDATE travel_destinations SET rationale = 'A globally significant destination where restricted global services and dominant local maps, search, booking, and payment apps require substantial preparation.' WHERE id = 'beijing';

UPDATE travel_destinations SET rationale = 'A major international city that adds a distinct local digital and payment ecosystem and a complex urban transport network.' WHERE id = 'shanghai';

UPDATE travel_destinations SET rationale = 'An accessible East Asian destination with extensive public transport and seasonal typhoon considerations.' WHERE id = 'taipei';

UPDATE travel_destinations SET rationale = 'A Central Asian gateway where language, regional rail, and seasonal heat add preparation diversity.' WHERE id = 'tashkent';

UPDATE travel_destinations SET rationale = 'A major international destination with relatively accessible transport and Southern Hemisphere seasons.' WHERE id = 'sydney';

UPDATE travel_destinations SET rationale = 'A Pacific gateway that adds temperate maritime weather and seasonal outdoor travel.' WHERE id = 'auckland';

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('cu', 'CU', 'Cuba', '["es"]', 'osm', 'wgs84', '[{"name": "Official immigration / entry guidance", "kind": "search", "language": "es", "note": "Primary entry rules for Cuba; verify exact official channel, dated. Unverified structure seed — confirm current local standard before relying."}, {"name": "Local transit / transport norms", "kind": "transit", "language": "es", "note": "City transport systems and payment norms; verify primary, dated. Unverified structure seed — confirm current local standard before relying."}]', '["Structure seed — practicalities are research TODOs, verify dated.", "Research in es via cloud browser; social = leads, cross-check primary listings."]', '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('cr', 'CR', 'Costa Rica', '["es"]', 'osm', 'wgs84', '[{"name": "Official immigration / entry guidance", "kind": "search", "language": "es", "note": "Primary entry rules for Costa Rica; verify exact official channel, dated. Unverified structure seed — confirm current local standard before relying."}, {"name": "Local transit / transport norms", "kind": "transit", "language": "es", "note": "City transport systems and payment norms; verify primary, dated. Unverified structure seed — confirm current local standard before relying."}]', '["Structure seed — practicalities are research TODOs, verify dated.", "Research in es via cloud browser; social = leads, cross-check primary listings."]', '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('pa', 'PA', 'Panama', '["es"]', 'osm', 'wgs84', '[{"name": "Official immigration / entry guidance", "kind": "search", "language": "es", "note": "Primary entry rules for Panama; verify exact official channel, dated. Unverified structure seed — confirm current local standard before relying."}, {"name": "Local transit / transport norms", "kind": "transit", "language": "es", "note": "City transport systems and payment norms; verify primary, dated. Unverified structure seed — confirm current local standard before relying."}]', '["Structure seed — practicalities are research TODOs, verify dated.", "Research in es via cloud browser; social = leads, cross-check primary listings."]', '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('br', 'BR', 'Brazil', '["pt"]', 'osm', 'wgs84', '[{"name": "Official immigration / entry guidance", "kind": "search", "language": "pt", "note": "Primary entry rules for Brazil; verify exact official channel, dated. Unverified structure seed — confirm current local standard before relying."}, {"name": "Local transit / transport norms", "kind": "transit", "language": "pt", "note": "City transport systems and payment norms; verify primary, dated. Unverified structure seed — confirm current local standard before relying."}]', '["Structure seed — practicalities are research TODOs, verify dated.", "Research in pt via cloud browser; social = leads, cross-check primary listings."]', '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('sa', 'SA', 'Saudi Arabia', '["ar"]', 'osm', 'wgs84', '[{"name": "Official immigration / entry guidance", "kind": "search", "language": "ar", "note": "Primary entry rules for Saudi Arabia; verify exact official channel, dated. Unverified structure seed — confirm current local standard before relying."}, {"name": "Local transit / transport norms", "kind": "transit", "language": "ar", "note": "City transport systems and payment norms; verify primary, dated. Unverified structure seed — confirm current local standard before relying."}]', '["Structure seed — practicalities are research TODOs, verify dated.", "Research in ar via cloud browser; social = leads, cross-check primary listings."]', '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('om', 'OM', 'Oman', '["ar"]', 'osm', 'wgs84', '[{"name": "Official immigration / entry guidance", "kind": "search", "language": "ar", "note": "Primary entry rules for Oman; verify exact official channel, dated. Unverified structure seed — confirm current local standard before relying."}, {"name": "Local transit / transport norms", "kind": "transit", "language": "ar", "note": "City transport systems and payment norms; verify primary, dated. Unverified structure seed — confirm current local standard before relying."}]', '["Structure seed — practicalities are research TODOs, verify dated.", "Research in ar via cloud browser; social = leads, cross-check primary listings."]', '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('ir', 'IR', 'Iran', '["fa"]', 'osm', 'wgs84', '[{"name": "Official immigration / entry guidance", "kind": "search", "language": "fa", "note": "Primary entry rules for Iran; verify exact official channel, dated. Unverified structure seed — confirm current local standard before relying."}, {"name": "Local transit / transport norms", "kind": "transit", "language": "fa", "note": "City transport systems and payment norms; verify primary, dated. Unverified structure seed — confirm current local standard before relying."}]', '["Structure seed — practicalities are research TODOs, verify dated.", "Research in fa via cloud browser; social = leads, cross-check primary listings.", "FLAGGED: entry legality, sanctions/payment, and safety verification gating — ecosystem coverage only, not a recommendation."]', '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('ng', 'NG', 'Nigeria', '["en"]', 'osm', 'wgs84', '[{"name": "Official immigration / entry guidance", "kind": "search", "language": "en", "note": "Primary entry rules for Nigeria; verify exact official channel, dated. Unverified structure seed — confirm current local standard before relying."}, {"name": "Local transit / transport norms", "kind": "transit", "language": "en", "note": "City transport systems and payment norms; verify primary, dated. Unverified structure seed — confirm current local standard before relying."}]', '["Structure seed — practicalities are research TODOs, verify dated.", "Research in en via cloud browser; social = leads, cross-check primary listings."]', '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('gh', 'GH', 'Ghana', '["en"]', 'osm', 'wgs84', '[{"name": "Official immigration / entry guidance", "kind": "search", "language": "en", "note": "Primary entry rules for Ghana; verify exact official channel, dated. Unverified structure seed — confirm current local standard before relying."}, {"name": "Local transit / transport norms", "kind": "transit", "language": "en", "note": "City transport systems and payment norms; verify primary, dated. Unverified structure seed — confirm current local standard before relying."}]', '["Structure seed — practicalities are research TODOs, verify dated.", "Research in en via cloud browser; social = leads, cross-check primary listings."]', '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('et', 'ET', 'Ethiopia', '["am"]', 'osm', 'wgs84', '[{"name": "Official immigration / entry guidance", "kind": "search", "language": "am", "note": "Primary entry rules for Ethiopia; verify exact official channel, dated. Unverified structure seed — confirm current local standard before relying."}, {"name": "Local transit / transport norms", "kind": "transit", "language": "am", "note": "City transport systems and payment norms; verify primary, dated. Unverified structure seed — confirm current local standard before relying."}]', '["Structure seed — practicalities are research TODOs, verify dated.", "Research in am via cloud browser; social = leads, cross-check primary listings."]', '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('lk', 'LK', 'Sri Lanka', '["si", "ta"]', 'osm', 'wgs84', '[{"name": "Official immigration / entry guidance", "kind": "search", "language": "si", "note": "Primary entry rules for Sri Lanka; verify exact official channel, dated. Unverified structure seed — confirm current local standard before relying."}, {"name": "Local transit / transport norms", "kind": "transit", "language": "si", "note": "City transport systems and payment norms; verify primary, dated. Unverified structure seed — confirm current local standard before relying."}]', '["Structure seed — practicalities are research TODOs, verify dated.", "Research in si, ta via cloud browser; social = leads, cross-check primary listings."]', '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('bd', 'BD', 'Bangladesh', '["bn"]', 'osm', 'wgs84', '[{"name": "Official immigration / entry guidance", "kind": "search", "language": "bn", "note": "Primary entry rules for Bangladesh; verify exact official channel, dated. Unverified structure seed — confirm current local standard before relying."}, {"name": "Local transit / transport norms", "kind": "transit", "language": "bn", "note": "City transport systems and payment norms; verify primary, dated. Unverified structure seed — confirm current local standard before relying."}]', '["Structure seed — practicalities are research TODOs, verify dated.", "Research in bn via cloud browser; social = leads, cross-check primary listings."]', '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('mn', 'MN', 'Mongolia', '["mn"]', 'osm', 'wgs84', '[{"name": "Official immigration / entry guidance", "kind": "search", "language": "mn", "note": "Primary entry rules for Mongolia; verify exact official channel, dated. Unverified structure seed — confirm current local standard before relying."}, {"name": "Local transit / transport norms", "kind": "transit", "language": "mn", "note": "City transport systems and payment norms; verify primary, dated. Unverified structure seed — confirm current local standard before relying."}]', '["Structure seed — practicalities are research TODOs, verify dated.", "Research in mn via cloud browser; social = leads, cross-check primary listings."]', '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('kp', 'KP', 'North Korea', '["ko"]', 'osm', 'wgs84', '[{"name": "Official immigration / entry guidance", "kind": "search", "language": "ko", "note": "Primary entry rules for North Korea; verify exact official channel, dated. Unverified structure seed — confirm current local standard before relying."}, {"name": "Local transit / transport norms", "kind": "transit", "language": "ko", "note": "City transport systems and payment norms; verify primary, dated. Unverified structure seed — confirm current local standard before relying."}]', '["Structure seed — practicalities are research TODOs, verify dated.", "Research in ko via cloud browser; social = leads, cross-check primary listings.", "FLAGGED: entry legality, sanctions/payment, and safety verification gating — ecosystem coverage only, not a recommendation."]', '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('kg', 'KG', 'Kyrgyzstan', '["ky", "ru"]', 'osm', 'wgs84', '[{"name": "Official immigration / entry guidance", "kind": "search", "language": "ky", "note": "Primary entry rules for Kyrgyzstan; verify exact official channel, dated. Unverified structure seed — confirm current local standard before relying."}, {"name": "Local transit / transport norms", "kind": "transit", "language": "ky", "note": "City transport systems and payment norms; verify primary, dated. Unverified structure seed — confirm current local standard before relying."}]', '["Structure seed — practicalities are research TODOs, verify dated.", "Research in ky, ru via cloud browser; social = leads, cross-check primary listings."]', '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_source_packs
  (id, country_code, country, languages, map_provider_id, datum, sources, practicalities, created_at, updated_at)
VALUES ('fj', 'FJ', 'Fiji', '["en", "fj"]', 'osm', 'wgs84', '[{"name": "Official immigration / entry guidance", "kind": "search", "language": "en", "note": "Primary entry rules for Fiji; verify exact official channel, dated. Unverified structure seed — confirm current local standard before relying."}, {"name": "Local transit / transport norms", "kind": "transit", "language": "en", "note": "City transport systems and payment norms; verify primary, dated. Unverified structure seed — confirm current local standard before relying."}]', '["Structure seed — practicalities are research TODOs, verify dated.", "Research in en, fj via cloud browser; social = leads, cross-check primary listings."]', '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, rationale, created_at, updated_at)
VALUES ('vancouver', 'owner', 'Vancouver', 'Vancouver', 'Canada', 'CA', 'North America', 'wishlist', 'ca', 49.2827, -123.1207, 'wgs84', '["en", "fr"]', 'Registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "Hello", "romanization": "", "meaning": "hello"}, {"local": "Thank you", "romanization": "", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Registry skeleton (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'An accessible Pacific gateway that adds temperate coastal weather and seasonal mountain travel.', '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('vancouver-prep-1', 'owner', 'vancouver', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('vancouver-prep-2', 'owner', 'vancouver', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('vancouver-prep-3', 'owner', 'vancouver', 'Money + payment method ready', 'money', 0, 3, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('vancouver-prep-4', 'owner', 'vancouver', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('vancouver-prep-5', 'owner', 'vancouver', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('vancouver-prep-6', 'owner', 'vancouver', 'Stay area chosen', 'stay', 0, 6, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('vancouver-prep-7', 'owner', 'vancouver', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('vancouver-prep-8', 'owner', 'vancouver', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('vancouver-prep-9', 'owner', 'vancouver', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('vancouver-prep-10', 'owner', 'vancouver', 'Phrases in local script saved', 'language', 0, 10, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('vancouver-prep-11', 'owner', 'vancouver', 'Budget estimate noted', 'budget', 0, 11, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('vancouver-prep-12', 'owner', 'vancouver', 'Local transit agency account/app ready', 'transport', 0, 12, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, rationale, created_at, updated_at)
VALUES ('havana', 'owner', 'Havana', 'La Habana', 'Cuba', 'CU', 'North America', 'wishlist', 'cu', 23.1136, -82.3666, 'wgs84', '["es"]', 'Registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "Hola", "romanization": "OH-lah", "meaning": "hello"}, {"local": "Gracias", "romanization": "GRAH-see-ahs", "meaning": "thank you"}]', '["FLAGGED: legality/security verification before any other prep", "Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Registry skeleton (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'FLAGGED: Payment limitations, connectivity, and entry requirements make access and practical preparation defining considerations.', '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('havana-prep-1', 'owner', 'havana', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('havana-prep-2', 'owner', 'havana', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('havana-prep-3', 'owner', 'havana', 'Money + payment method ready', 'money', 0, 3, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('havana-prep-4', 'owner', 'havana', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('havana-prep-5', 'owner', 'havana', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('havana-prep-6', 'owner', 'havana', 'Stay area chosen', 'stay', 0, 6, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('havana-prep-7', 'owner', 'havana', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('havana-prep-8', 'owner', 'havana', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('havana-prep-9', 'owner', 'havana', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('havana-prep-10', 'owner', 'havana', 'Phrases in local script saved', 'language', 0, 10, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('havana-prep-11', 'owner', 'havana', 'Budget estimate noted', 'budget', 0, 11, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('havana-prep-12', 'owner', 'havana', 'Local transit / transport norms account/app ready', 'transport', 0, 12, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, rationale, created_at, updated_at)
VALUES ('san-jose', 'owner', 'San José', 'San José', 'Costa Rica', 'CR', 'North America', 'wishlist', 'cr', 9.9281, -84.0907, 'wgs84', '["es"]', 'Registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "Hola", "romanization": "OH-lah", "meaning": "hello"}, {"local": "Gracias", "romanization": "GRAH-see-ahs", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Registry skeleton (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'A Central American gateway that adds tropical wet and dry seasons and access to nature destinations.', '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('san-jose-prep-1', 'owner', 'san-jose', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('san-jose-prep-2', 'owner', 'san-jose', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('san-jose-prep-3', 'owner', 'san-jose', 'Money + payment method ready', 'money', 0, 3, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('san-jose-prep-4', 'owner', 'san-jose', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('san-jose-prep-5', 'owner', 'san-jose', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('san-jose-prep-6', 'owner', 'san-jose', 'Stay area chosen', 'stay', 0, 6, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('san-jose-prep-7', 'owner', 'san-jose', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('san-jose-prep-8', 'owner', 'san-jose', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('san-jose-prep-9', 'owner', 'san-jose', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('san-jose-prep-10', 'owner', 'san-jose', 'Phrases in local script saved', 'language', 0, 10, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('san-jose-prep-11', 'owner', 'san-jose', 'Budget estimate noted', 'budget', 0, 11, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('san-jose-prep-12', 'owner', 'san-jose', 'Local transit / transport norms account/app ready', 'transport', 0, 12, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, rationale, created_at, updated_at)
VALUES ('panama-city', 'owner', 'Panama City', 'Ciudad de Panamá', 'Panama', 'PA', 'North America', 'wishlist', 'pa', 8.9824, -79.5199, 'wgs84', '["es"]', 'Registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "Hola", "romanization": "OH-lah", "meaning": "hello"}, {"local": "Gracias", "romanization": "GRAH-see-ahs", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Registry skeleton (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'A major transport hub that adds Central American coverage and a tropical climate.', '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('panama-city-prep-1', 'owner', 'panama-city', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('panama-city-prep-2', 'owner', 'panama-city', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('panama-city-prep-3', 'owner', 'panama-city', 'Money + payment method ready', 'money', 0, 3, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('panama-city-prep-4', 'owner', 'panama-city', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('panama-city-prep-5', 'owner', 'panama-city', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('panama-city-prep-6', 'owner', 'panama-city', 'Stay area chosen', 'stay', 0, 6, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('panama-city-prep-7', 'owner', 'panama-city', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('panama-city-prep-8', 'owner', 'panama-city', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('panama-city-prep-9', 'owner', 'panama-city', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('panama-city-prep-10', 'owner', 'panama-city', 'Phrases in local script saved', 'language', 0, 10, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('panama-city-prep-11', 'owner', 'panama-city', 'Budget estimate noted', 'budget', 0, 11, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('panama-city-prep-12', 'owner', 'panama-city', 'Local transit / transport norms account/app ready', 'transport', 0, 12, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, rationale, created_at, updated_at)
VALUES ('rio-de-janeiro', 'owner', 'Rio de Janeiro', 'Rio de Janeiro', 'Brazil', 'BR', 'South America', 'wishlist', 'br', -22.9068, -43.1729, 'wgs84', '["pt"]', 'Registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "Olá", "romanization": "oh-LAH", "meaning": "hello"}, {"local": "Obrigado", "romanization": "oh-bree-GAH-doo", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Registry skeleton (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'A globally significant visitor destination with a tropical coastal climate and notable urban safety planning.', '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('rio-de-janeiro-prep-1', 'owner', 'rio-de-janeiro', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('rio-de-janeiro-prep-2', 'owner', 'rio-de-janeiro', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('rio-de-janeiro-prep-3', 'owner', 'rio-de-janeiro', 'Money + payment method ready', 'money', 0, 3, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('rio-de-janeiro-prep-4', 'owner', 'rio-de-janeiro', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('rio-de-janeiro-prep-5', 'owner', 'rio-de-janeiro', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('rio-de-janeiro-prep-6', 'owner', 'rio-de-janeiro', 'Stay area chosen', 'stay', 0, 6, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('rio-de-janeiro-prep-7', 'owner', 'rio-de-janeiro', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('rio-de-janeiro-prep-8', 'owner', 'rio-de-janeiro', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('rio-de-janeiro-prep-9', 'owner', 'rio-de-janeiro', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('rio-de-janeiro-prep-10', 'owner', 'rio-de-janeiro', 'Phrases in local script saved', 'language', 0, 10, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('rio-de-janeiro-prep-11', 'owner', 'rio-de-janeiro', 'Budget estimate noted', 'budget', 0, 11, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('rio-de-janeiro-prep-12', 'owner', 'rio-de-janeiro', 'Local transit / transport norms account/app ready', 'transport', 0, 12, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, rationale, created_at, updated_at)
VALUES ('riyadh', 'owner', 'Riyadh', 'الرياض', 'Saudi Arabia', 'SA', 'Middle East', 'wishlist', 'sa', 24.7136, 46.6753, 'wgs84', '["ar"]', 'Registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "مرحبا", "romanization": "mar-HAH-bah", "meaning": "hello"}, {"local": "شكرا", "romanization": "SHOOK-ran", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Registry skeleton (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'An important regional center where entry rules, local customs, transport, and extreme heat add preparation complexity.', '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('riyadh-prep-1', 'owner', 'riyadh', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('riyadh-prep-2', 'owner', 'riyadh', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('riyadh-prep-3', 'owner', 'riyadh', 'Money + payment method ready', 'money', 0, 3, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('riyadh-prep-4', 'owner', 'riyadh', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('riyadh-prep-5', 'owner', 'riyadh', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('riyadh-prep-6', 'owner', 'riyadh', 'Stay area chosen', 'stay', 0, 6, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('riyadh-prep-7', 'owner', 'riyadh', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('riyadh-prep-8', 'owner', 'riyadh', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('riyadh-prep-9', 'owner', 'riyadh', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('riyadh-prep-10', 'owner', 'riyadh', 'Phrases in local script saved', 'language', 0, 10, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('riyadh-prep-11', 'owner', 'riyadh', 'Budget estimate noted', 'budget', 0, 11, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('riyadh-prep-12', 'owner', 'riyadh', 'Local transit / transport norms account/app ready', 'transport', 0, 12, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, rationale, created_at, updated_at)
VALUES ('muscat', 'owner', 'Muscat', 'مسقط', 'Oman', 'OM', 'Middle East', 'wishlist', 'om', 23.588, 58.3829, 'wgs84', '["ar"]', 'Registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "مرحبا", "romanization": "mar-HAH-bah", "meaning": "hello"}, {"local": "شكرا", "romanization": "SHOOK-ran", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Registry skeleton (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'Adds Arabian Peninsula coverage and seasonal desert and coastal travel conditions.', '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('muscat-prep-1', 'owner', 'muscat', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('muscat-prep-2', 'owner', 'muscat', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('muscat-prep-3', 'owner', 'muscat', 'Money + payment method ready', 'money', 0, 3, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('muscat-prep-4', 'owner', 'muscat', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('muscat-prep-5', 'owner', 'muscat', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('muscat-prep-6', 'owner', 'muscat', 'Stay area chosen', 'stay', 0, 6, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('muscat-prep-7', 'owner', 'muscat', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('muscat-prep-8', 'owner', 'muscat', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('muscat-prep-9', 'owner', 'muscat', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('muscat-prep-10', 'owner', 'muscat', 'Phrases in local script saved', 'language', 0, 10, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('muscat-prep-11', 'owner', 'muscat', 'Budget estimate noted', 'budget', 0, 11, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('muscat-prep-12', 'owner', 'muscat', 'Local transit / transport norms account/app ready', 'transport', 0, 12, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, rationale, created_at, updated_at)
VALUES ('tehran', 'owner', 'Tehran', 'تهران', 'Iran', 'IR', 'Middle East', 'wishlist', 'ir', 35.6892, 51.389, 'wgs84', '["fa"]', 'Registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "سلام", "romanization": "sah-LAHM", "meaning": "hello"}, {"local": "متشکرم", "romanization": "moh-teh-SHAH-keh-rahm", "meaning": "thank you"}]', '["FLAGGED: legality/security verification before any other prep", "Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Registry skeleton (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'FLAGGED: Entry restrictions, payment limitations, connectivity, and safety conditions are defining preparation considerations; local digital services also add ecosystem diversity.', '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('tehran-prep-1', 'owner', 'tehran', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('tehran-prep-2', 'owner', 'tehran', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('tehran-prep-3', 'owner', 'tehran', 'Money + payment method ready', 'money', 0, 3, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('tehran-prep-4', 'owner', 'tehran', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('tehran-prep-5', 'owner', 'tehran', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('tehran-prep-6', 'owner', 'tehran', 'Stay area chosen', 'stay', 0, 6, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('tehran-prep-7', 'owner', 'tehran', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('tehran-prep-8', 'owner', 'tehran', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('tehran-prep-9', 'owner', 'tehran', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('tehran-prep-10', 'owner', 'tehran', 'Phrases in local script saved', 'language', 0, 10, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('tehran-prep-11', 'owner', 'tehran', 'Budget estimate noted', 'budget', 0, 11, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('tehran-prep-12', 'owner', 'tehran', 'Local transit / transport norms account/app ready', 'transport', 0, 12, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, rationale, created_at, updated_at)
VALUES ('lagos', 'owner', 'Lagos', 'Lagos', 'Nigeria', 'NG', 'Africa', 'wishlist', 'ng', 6.5244, 3.3792, 'wgs84', '["en"]', 'Registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "Hello", "romanization": "", "meaning": "hello"}, {"local": "Thank you", "romanization": "", "meaning": "thank you"}]', '["FLAGGED: legality/security verification before any other prep", "Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Registry skeleton (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'FLAGGED: A globally significant African metropolis where entry requirements, transport, and safety conditions require substantial preparation.', '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('lagos-prep-1', 'owner', 'lagos', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('lagos-prep-2', 'owner', 'lagos', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('lagos-prep-3', 'owner', 'lagos', 'Money + payment method ready', 'money', 0, 3, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('lagos-prep-4', 'owner', 'lagos', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('lagos-prep-5', 'owner', 'lagos', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('lagos-prep-6', 'owner', 'lagos', 'Stay area chosen', 'stay', 0, 6, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('lagos-prep-7', 'owner', 'lagos', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('lagos-prep-8', 'owner', 'lagos', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('lagos-prep-9', 'owner', 'lagos', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('lagos-prep-10', 'owner', 'lagos', 'Phrases in local script saved', 'language', 0, 10, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('lagos-prep-11', 'owner', 'lagos', 'Budget estimate noted', 'budget', 0, 11, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('lagos-prep-12', 'owner', 'lagos', 'Local transit / transport norms account/app ready', 'transport', 0, 12, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, rationale, created_at, updated_at)
VALUES ('accra', 'owner', 'Accra', 'Accra', 'Ghana', 'GH', 'Africa', 'wishlist', 'gh', 5.6037, -0.187, 'wgs84', '["en"]', 'Registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "Hello", "romanization": "", "meaning": "hello"}, {"local": "Thank you", "romanization": "", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Registry skeleton (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'Adds West African coverage, tropical seasons, and entry and health preparation considerations.', '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('accra-prep-1', 'owner', 'accra', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('accra-prep-2', 'owner', 'accra', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('accra-prep-3', 'owner', 'accra', 'Money + payment method ready', 'money', 0, 3, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('accra-prep-4', 'owner', 'accra', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('accra-prep-5', 'owner', 'accra', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('accra-prep-6', 'owner', 'accra', 'Stay area chosen', 'stay', 0, 6, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('accra-prep-7', 'owner', 'accra', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('accra-prep-8', 'owner', 'accra', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('accra-prep-9', 'owner', 'accra', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('accra-prep-10', 'owner', 'accra', 'Phrases in local script saved', 'language', 0, 10, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('accra-prep-11', 'owner', 'accra', 'Budget estimate noted', 'budget', 0, 11, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('accra-prep-12', 'owner', 'accra', 'Local transit / transport norms account/app ready', 'transport', 0, 12, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, rationale, created_at, updated_at)
VALUES ('addis-ababa', 'owner', 'Addis Ababa', 'አዲስ አበባ', 'Ethiopia', 'ET', 'Africa', 'wishlist', 'et', 8.9806, 38.7578, 'wgs84', '["am"]', 'Registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "ሰላም", "romanization": "seh-LAHM", "meaning": "hello"}, {"local": "አመሰግናለሁ", "romanization": "ah-meh-seh-geh-NAH-leh-hoo", "meaning": "thank you"}]', '["FLAGGED: legality/security verification before any other prep", "Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Registry skeleton (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'FLAGGED: A major African aviation hub with high-altitude conditions and access and security considerations for onward travel.', '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('addis-ababa-prep-1', 'owner', 'addis-ababa', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('addis-ababa-prep-2', 'owner', 'addis-ababa', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('addis-ababa-prep-3', 'owner', 'addis-ababa', 'Money + payment method ready', 'money', 0, 3, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('addis-ababa-prep-4', 'owner', 'addis-ababa', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('addis-ababa-prep-5', 'owner', 'addis-ababa', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('addis-ababa-prep-6', 'owner', 'addis-ababa', 'Stay area chosen', 'stay', 0, 6, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('addis-ababa-prep-7', 'owner', 'addis-ababa', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('addis-ababa-prep-8', 'owner', 'addis-ababa', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('addis-ababa-prep-9', 'owner', 'addis-ababa', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('addis-ababa-prep-10', 'owner', 'addis-ababa', 'Phrases in local script saved', 'language', 0, 10, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('addis-ababa-prep-11', 'owner', 'addis-ababa', 'Budget estimate noted', 'budget', 0, 11, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('addis-ababa-prep-12', 'owner', 'addis-ababa', 'Local transit / transport norms account/app ready', 'transport', 0, 12, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, rationale, created_at, updated_at)
VALUES ('mumbai', 'owner', 'Mumbai', 'मुंबई', 'India', 'IN', 'South Asia', 'wishlist', 'in', 19.076, 72.8777, 'wgs84', '["hi", "en"]', 'Registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "नमस्ते", "romanization": "nah-mah-STEH", "meaning": "hello"}, {"local": "धन्यवाद", "romanization": "dhahn-yah-VAHD", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Registry skeleton (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'A globally significant city that adds monsoon conditions and a diverse local booking, transport, and payment ecosystem.', '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('mumbai-prep-1', 'owner', 'mumbai', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('mumbai-prep-2', 'owner', 'mumbai', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('mumbai-prep-3', 'owner', 'mumbai', 'Money + payment method ready', 'money', 0, 3, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('mumbai-prep-4', 'owner', 'mumbai', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('mumbai-prep-5', 'owner', 'mumbai', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('mumbai-prep-6', 'owner', 'mumbai', 'Stay area chosen', 'stay', 0, 6, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('mumbai-prep-7', 'owner', 'mumbai', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('mumbai-prep-8', 'owner', 'mumbai', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('mumbai-prep-9', 'owner', 'mumbai', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('mumbai-prep-10', 'owner', 'mumbai', 'Phrases in local script saved', 'language', 0, 10, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('mumbai-prep-11', 'owner', 'mumbai', 'Budget estimate noted', 'budget', 0, 11, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('mumbai-prep-12', 'owner', 'mumbai', 'IRCTC account/app ready', 'transport', 0, 12, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('mumbai-prep-13', 'owner', 'mumbai', 'UPI apps set up before arrival', 'money', 0, 13, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, rationale, created_at, updated_at)
VALUES ('colombo', 'owner', 'Colombo', 'කොළඹ', 'Sri Lanka', 'LK', 'South Asia', 'wishlist', 'lk', 6.9271, 79.8612, 'wgs84', '["si", "ta"]', 'Registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "ආයුබෝවන්", "romanization": "ah-yoo-BOH-wahn", "meaning": "hello"}, {"local": "ස්තූතියි", "romanization": "stoo-tee-yee", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Registry skeleton (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'An Indian Ocean gateway that adds tropical monsoon patterns and regional transport planning.', '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('colombo-prep-1', 'owner', 'colombo', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('colombo-prep-2', 'owner', 'colombo', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('colombo-prep-3', 'owner', 'colombo', 'Money + payment method ready', 'money', 0, 3, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('colombo-prep-4', 'owner', 'colombo', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('colombo-prep-5', 'owner', 'colombo', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('colombo-prep-6', 'owner', 'colombo', 'Stay area chosen', 'stay', 0, 6, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('colombo-prep-7', 'owner', 'colombo', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('colombo-prep-8', 'owner', 'colombo', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('colombo-prep-9', 'owner', 'colombo', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('colombo-prep-10', 'owner', 'colombo', 'Phrases in local script saved', 'language', 0, 10, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('colombo-prep-11', 'owner', 'colombo', 'Budget estimate noted', 'budget', 0, 11, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('colombo-prep-12', 'owner', 'colombo', 'Local transit / transport norms account/app ready', 'transport', 0, 12, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, rationale, created_at, updated_at)
VALUES ('dhaka', 'owner', 'Dhaka', 'ঢাকা', 'Bangladesh', 'BD', 'South Asia', 'wishlist', 'bd', 23.8103, 90.4125, 'wgs84', '["bn"]', 'Registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "হ্যালো", "romanization": "HAH-loh", "meaning": "hello"}, {"local": "ধন্যবাদ", "romanization": "dhon-noh-BAHD", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Registry skeleton (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'A major South Asian metropolis that adds monsoon conditions and substantial language, transport, and connectivity preparation.', '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('dhaka-prep-1', 'owner', 'dhaka', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('dhaka-prep-2', 'owner', 'dhaka', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('dhaka-prep-3', 'owner', 'dhaka', 'Money + payment method ready', 'money', 0, 3, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('dhaka-prep-4', 'owner', 'dhaka', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('dhaka-prep-5', 'owner', 'dhaka', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('dhaka-prep-6', 'owner', 'dhaka', 'Stay area chosen', 'stay', 0, 6, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('dhaka-prep-7', 'owner', 'dhaka', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('dhaka-prep-8', 'owner', 'dhaka', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('dhaka-prep-9', 'owner', 'dhaka', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('dhaka-prep-10', 'owner', 'dhaka', 'Phrases in local script saved', 'language', 0, 10, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('dhaka-prep-11', 'owner', 'dhaka', 'Budget estimate noted', 'budget', 0, 11, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('dhaka-prep-12', 'owner', 'dhaka', 'Local transit / transport norms account/app ready', 'transport', 0, 12, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, rationale, created_at, updated_at)
VALUES ('jakarta', 'owner', 'Jakarta', 'Jakarta', 'Indonesia', 'ID', 'Southeast Asia', 'wishlist', 'id', -6.2088, 106.8456, 'wgs84', '["id"]', 'Registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "Halo", "romanization": "HAH-loh", "meaning": "hello"}, {"local": "Terima kasih", "romanization": "teh-REE-mah KAH-seeh", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Registry skeleton (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'A major Southeast Asian metropolis where local ride-hailing and payment apps, traffic, and tropical weather shape preparation.', '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('jakarta-prep-1', 'owner', 'jakarta', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('jakarta-prep-2', 'owner', 'jakarta', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('jakarta-prep-3', 'owner', 'jakarta', 'Money + payment method ready', 'money', 0, 3, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('jakarta-prep-4', 'owner', 'jakarta', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('jakarta-prep-5', 'owner', 'jakarta', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('jakarta-prep-6', 'owner', 'jakarta', 'Stay area chosen', 'stay', 0, 6, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('jakarta-prep-7', 'owner', 'jakarta', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('jakarta-prep-8', 'owner', 'jakarta', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('jakarta-prep-9', 'owner', 'jakarta', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('jakarta-prep-10', 'owner', 'jakarta', 'Phrases in local script saved', 'language', 0, 10, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('jakarta-prep-11', 'owner', 'jakarta', 'Budget estimate noted', 'budget', 0, 11, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('jakarta-prep-12', 'owner', 'jakarta', 'Gojek / Grab account/app ready', 'transport', 0, 12, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, rationale, created_at, updated_at)
VALUES ('ulaanbaatar', 'owner', 'Ulaanbaatar', 'Улаанбаатар', 'Mongolia', 'MN', 'East Asia', 'wishlist', 'mn', 47.8864, 106.9057, 'wgs84', '["mn"]', 'Registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "Сайн байна уу", "romanization": "sine BY-nah oo", "meaning": "hello"}, {"local": "Баярлалаа", "romanization": "bah-yahr-lah-LAH", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Registry skeleton (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'Adds a continental climate with extreme winters and substantial transport planning for travel beyond the city.', '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('ulaanbaatar-prep-1', 'owner', 'ulaanbaatar', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('ulaanbaatar-prep-2', 'owner', 'ulaanbaatar', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('ulaanbaatar-prep-3', 'owner', 'ulaanbaatar', 'Money + payment method ready', 'money', 0, 3, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('ulaanbaatar-prep-4', 'owner', 'ulaanbaatar', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('ulaanbaatar-prep-5', 'owner', 'ulaanbaatar', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('ulaanbaatar-prep-6', 'owner', 'ulaanbaatar', 'Stay area chosen', 'stay', 0, 6, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('ulaanbaatar-prep-7', 'owner', 'ulaanbaatar', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('ulaanbaatar-prep-8', 'owner', 'ulaanbaatar', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('ulaanbaatar-prep-9', 'owner', 'ulaanbaatar', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('ulaanbaatar-prep-10', 'owner', 'ulaanbaatar', 'Phrases in local script saved', 'language', 0, 10, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('ulaanbaatar-prep-11', 'owner', 'ulaanbaatar', 'Budget estimate noted', 'budget', 0, 11, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('ulaanbaatar-prep-12', 'owner', 'ulaanbaatar', 'Local transit / transport norms account/app ready', 'transport', 0, 12, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, rationale, created_at, updated_at)
VALUES ('pyongyang', 'owner', 'Pyongyang', '평양', 'North Korea', 'KP', 'East Asia', 'wishlist', 'kp', 39.0392, 125.7625, 'wgs84', '["ko"]', 'Registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "안녕하세요", "romanization": "annyeonghaseyo", "meaning": "hello"}, {"local": "감사합니다", "romanization": "gamsahamnida", "meaning": "thank you"}]', '["FLAGGED: legality/security verification before any other prep", "Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Registry skeleton (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'FLAGGED: Severe entry restrictions, limited independent movement, and tightly constrained connectivity make access a defining preparation consideration.', '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('pyongyang-prep-1', 'owner', 'pyongyang', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('pyongyang-prep-2', 'owner', 'pyongyang', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('pyongyang-prep-3', 'owner', 'pyongyang', 'Money + payment method ready', 'money', 0, 3, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('pyongyang-prep-4', 'owner', 'pyongyang', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('pyongyang-prep-5', 'owner', 'pyongyang', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('pyongyang-prep-6', 'owner', 'pyongyang', 'Stay area chosen', 'stay', 0, 6, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('pyongyang-prep-7', 'owner', 'pyongyang', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('pyongyang-prep-8', 'owner', 'pyongyang', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('pyongyang-prep-9', 'owner', 'pyongyang', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('pyongyang-prep-10', 'owner', 'pyongyang', 'Phrases in local script saved', 'language', 0, 10, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('pyongyang-prep-11', 'owner', 'pyongyang', 'Budget estimate noted', 'budget', 0, 11, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('pyongyang-prep-12', 'owner', 'pyongyang', 'Local transit / transport norms account/app ready', 'transport', 0, 12, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, rationale, created_at, updated_at)
VALUES ('almaty', 'owner', 'Almaty', 'Алматы', 'Kazakhstan', 'KZ', 'Central Asia', 'wishlist', 'kz', 43.222, 76.8512, 'wgs84', '["kk", "ru"]', 'Registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "Сәлем", "romanization": "sälem", "meaning": "hello (Kazakh)"}, {"local": "Рақмет", "romanization": "raqmet", "meaning": "thank you (Kazakh)"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Registry skeleton (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'Adds Central Asian coverage, continental seasons, mountain access, and a mix of local and regional digital services.', '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('almaty-prep-1', 'owner', 'almaty', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('almaty-prep-2', 'owner', 'almaty', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('almaty-prep-3', 'owner', 'almaty', 'Money + payment method ready', 'money', 0, 3, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('almaty-prep-4', 'owner', 'almaty', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('almaty-prep-5', 'owner', 'almaty', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('almaty-prep-6', 'owner', 'almaty', 'Stay area chosen', 'stay', 0, 6, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('almaty-prep-7', 'owner', 'almaty', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('almaty-prep-8', 'owner', 'almaty', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('almaty-prep-9', 'owner', 'almaty', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('almaty-prep-10', 'owner', 'almaty', 'Phrases in local script saved', 'language', 0, 10, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('almaty-prep-11', 'owner', 'almaty', 'Budget estimate noted', 'budget', 0, 11, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('almaty-prep-12', 'owner', 'almaty', 'Kaspi set up before arrival', 'money', 0, 12, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, rationale, created_at, updated_at)
VALUES ('bishkek', 'owner', 'Bishkek', 'Бишкек', 'Kyrgyzstan', 'KG', 'Central Asia', 'wishlist', 'kg', 42.8746, 74.5698, 'wgs84', '["ky", "ru"]', 'Registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "Салам", "romanization": "sah-LAHM", "meaning": "hello"}, {"local": "Рахмат", "romanization": "rah-MAHT", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Registry skeleton (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'Adds mountain travel, continental seasons, and transport planning beyond major urban routes.', '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bishkek-prep-1', 'owner', 'bishkek', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bishkek-prep-2', 'owner', 'bishkek', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bishkek-prep-3', 'owner', 'bishkek', 'Money + payment method ready', 'money', 0, 3, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bishkek-prep-4', 'owner', 'bishkek', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bishkek-prep-5', 'owner', 'bishkek', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bishkek-prep-6', 'owner', 'bishkek', 'Stay area chosen', 'stay', 0, 6, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bishkek-prep-7', 'owner', 'bishkek', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bishkek-prep-8', 'owner', 'bishkek', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bishkek-prep-9', 'owner', 'bishkek', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bishkek-prep-10', 'owner', 'bishkek', 'Phrases in local script saved', 'language', 0, 10, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bishkek-prep-11', 'owner', 'bishkek', 'Budget estimate noted', 'budget', 0, 11, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('bishkek-prep-12', 'owner', 'bishkek', 'Local transit / transport norms account/app ready', 'transport', 0, 12, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_destinations
  (id, owner_id, name, local_name, country, country_code, region, status, pack_id, lat, lng, datum, languages, summary, why_go, best_season, entry_visa, money_payment, connectivity, getting_around, stay_areas, safety, budget_notes, phrases, research_todos, source, checked_on, recheck, rationale, created_at, updated_at)
VALUES ('suva', 'owner', 'Suva', 'Suva', 'Fiji', 'FJ', 'Oceania', 'wishlist', 'fj', -18.1248, 178.4501, 'wgs84', '["en", "fj"]', 'Registry skeleton — structure only, content not yet researched.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', 'Research TODO — not yet verified.', '[{"local": "Bula", "romanization": "BOO-lah", "meaning": "hello"}, {"local": "Vinaka", "romanization": "vee-NAH-kah", "meaning": "thank you"}]', '["Entry/visa rules for US passport, dated, primary source", "Best season / weather window", "Money/payment + connectivity reality, dated", "Stay areas + airport transport", "Food shortlist from local sources in local language", "Safety check, current and dated"]', 'Registry skeleton (selection criteria in docs/travel.md); no researched entries yet', '', 1, 'Adds Pacific island coverage, tropical cyclone-season considerations, and inter-island transport planning.', '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('suva-prep-1', 'owner', 'suva', 'Entry/visa rules verified (dated, primary source)', 'entry', 0, 1, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('suva-prep-2', 'owner', 'suva', 'Best season / weather window checked', 'timing', 0, 2, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('suva-prep-3', 'owner', 'suva', 'Money + payment method ready', 'money', 0, 3, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('suva-prep-4', 'owner', 'suva', 'Connectivity plan (eSIM/roaming/VPN if needed)', 'connectivity', 0, 4, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('suva-prep-5', 'owner', 'suva', 'Offline maps downloaded', 'maps', 0, 5, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('suva-prep-6', 'owner', 'suva', 'Stay area chosen', 'stay', 0, 6, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('suva-prep-7', 'owner', 'suva', 'Airport → stay transport planned', 'transport', 0, 7, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('suva-prep-8', 'owner', 'suva', 'Food shortlist from local sources', 'food', 0, 8, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('suva-prep-9', 'owner', 'suva', 'Safety check (current, dated)', 'safety', 0, 9, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('suva-prep-10', 'owner', 'suva', 'Phrases in local script saved', 'language', 0, 10, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('suva-prep-11', 'owner', 'suva', 'Budget estimate noted', 'budget', 0, 11, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');

INSERT OR IGNORE INTO travel_prep_items (id, owner_id, destination_id, label, category, done, sort_order, created_at, updated_at) VALUES ('suva-prep-12', 'owner', 'suva', 'Local transit / transport norms account/app ready', 'transport', 0, 12, '2026-12-28T00:00:00.000Z', '2026-12-28T00:00:00.000Z');
