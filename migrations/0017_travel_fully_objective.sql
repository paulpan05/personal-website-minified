-- Travel portal fully objective registry (owner directive
-- Dec 28, 2026: "objective please, I told you twice already").
--
-- Removes the personal-interest category entirely: labeling
-- prompt-steered entries was not fixing the steering. Every
-- remaining destination is in the registry on the documented
-- selection criteria alone (docs/travel.md), rationale records
-- the criterion met. Destinations failing the criteria on a
-- blind re-derivation are removed with their prep items:
-- Guangzhou (third China city; Beijing/Shanghai cover the
-- ecosystem) and Merida (second Mexico city; Mexico City
-- covers the country). Source packs cn/mx remain for the
-- remaining destinations in those countries.

DELETE FROM travel_prep_items WHERE destination_id IN ('guangzhou', 'merida');

DELETE FROM travel_places WHERE destination_id IN ('guangzhou', 'merida');

UPDATE travel_knowledge SET destination_id = NULL
  WHERE destination_id IN ('guangzhou', 'merida');

DELETE FROM travel_destinations WHERE id IN ('guangzhou', 'merida');

UPDATE travel_destinations SET
  status = 'wishlist',
  rationale = 'Coverage: East Asia hub; ecosystem diversity: Cantonese, Octopus/transit-card and local review platforms; significance: major global city (criteria 1, 2, 4).',
  summary = 'East Asia hub; Cantonese/English bilingual prep, distinct payment/transit ecosystem.',
  why_go = 'Research TODO — not yet verified.',
  safety = 'Research TODO — not yet verified.',
  source = 'Registry skeleton — content not yet researched',
  checked_on = ''
  WHERE id = 'hong-kong';

UPDATE travel_destinations SET
  status = 'wishlist',
  rationale = 'Coverage: East Asia; significance: largest metro economy, top visitor volume; ecosystem: Tabelog/NAVITIME, Japanese script (criteria 1, 2, 4).',
  summary = 'East Asia megacity; Japanese-language prep, Tabelog/NAVITIME ecosystem.',
  source = 'Registry skeleton — content not yet researched',
  checked_on = ''
  WHERE id = 'tokyo';

UPDATE travel_destinations SET
  status = 'wishlist',
  rationale = 'Coverage: East Asia; ecosystem: Naver/Kakao where Google Maps is limited; prep: Hangul, transit cards (criteria 1, 2, 3).',
  summary = 'East Asia capital; Korean-language prep, Naver/Kakao ecosystem.',
  source = 'Registry skeleton — content not yet researched',
  checked_on = ''
  WHERE id = 'seoul';

UPDATE travel_destinations SET
  status = 'wishlist',
  rationale = 'Coverage: Western Iberia; prep diversity: Portuguese, Atlantic/Mediterranean climate, EU entry rules (criteria 1, 3, 6).',
  summary = 'Western Iberia capital; Portuguese-language prep, Atlantic climate.',
  why_go = 'Research TODO — not yet verified.',
  safety = 'Research TODO — not yet verified.',
  source = 'Registry skeleton — content not yet researched',
  checked_on = ''
  WHERE id = 'lisbon';

UPDATE travel_destinations SET
  status = 'wishlist',
  rationale = 'Coverage: Central Asia capital; climate diversity: extreme continental winter; ecosystem: Kaspi/Yandex, Kazakh/Russian (criteria 1, 2, 6).',
  summary = 'Central Asia capital; Kazakh/Russian prep, extreme continental climate.',
  why_go = 'Research TODO — not yet verified.',
  safety = 'Research TODO — not yet verified.',
  source = 'Registry skeleton — content not yet researched',
  checked_on = ''
  WHERE id = 'astana';

UPDATE travel_destinations SET
  rationale = 'Coverage: North America west coast; significance: major global city and aviation hub (criteria 1, 4).'
  WHERE id = 'los-angeles';

UPDATE travel_destinations SET
  rationale = 'Coverage: North America east coast; significance: major global city and aviation hub (criteria 1, 4).'
  WHERE id = 'new-york';

ALTER TABLE travel_destinations DROP COLUMN origin;
