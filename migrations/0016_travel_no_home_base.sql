-- Owner correction Dec 26, 2026: "you should not assume new york
-- is my home base". New York and Los Angeles become ordinary
-- objective-registry destinations; all home-base/residence/
-- departure-origin/personal-context framing removed from rows.
-- JFK knowledge stays as airport prep content, origin-neutral.

UPDATE travel_destinations SET
  status = 'wishlist',
  origin = 'objective-registry',
  rationale = 'Global significance + North America east-coast coverage (criteria 1, 4); ordinary registry destination with no assumed personal context (owner correction Dec 26, 2026).',
  summary = 'Destination prep entry; JFK airport knowledge attached as prep content.',
  why_go = 'Research TODO — not yet verified.',
  best_season = 'Research TODO — not yet verified.',
  getting_around = 'JFK airport access options include LIRR + AirTrain, subway + AirTrain, taxi/rideshare — compare per arrival point.',
  stay_areas = 'Research TODO — not yet verified.',
  research_todos = '["Recheck JFK terminal food hours; morning options are limited"]',
  source = 'JFK food research Dec 24, 2026',
  updated_at = '2026-12-26T00:00:00.000Z'
WHERE id = 'new-york';

UPDATE travel_destinations SET
  status = 'wishlist',
  origin = 'objective-registry',
  rationale = 'Global significance + North America west-coast coverage (criteria 1, 4); ordinary registry destination, no personal-context framing.',
  summary = 'Destination prep entry; reusable knowledge, not a trip record.',
  why_go = 'Research TODO — not yet verified.',
  research_todos = '["LAX terminal/food notes, dated","Stay areas + driving vs transit notes"]',
  source = 'Structure seed; research TODO',
  checked_on = '',
  updated_at = '2026-12-26T00:00:00.000Z'
WHERE id = 'los-angeles';

UPDATE travel_source_packs SET
  practicalities = '["JFK airport access: LIRR + AirTrain, subway + AirTrain, taxi/rideshare — compare per arrival point.","Recheck terminal food hours before relying — morning departures rule out late-opening options."]',
  updated_at = '2026-12-26T00:00:00.000Z'
WHERE id = 'us';
