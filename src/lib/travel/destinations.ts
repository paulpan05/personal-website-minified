import type { SourcePack } from './source-packs'

/**
 * Destination registry: the seed mirror for migration 0014
 * (travel_destinations + travel_prep_items). The DB is the prod
 * source of truth; this registry is the dev fallback and a test
 * keeps ids in sync with the migration.
 *
 * Trip-prep, not trip tracking (owner correction Dec 26, 2026):
 * destinations around the world, prepped before going. Every
 * factual field carries provenance via source/checkedOn/recheck;
 * gaps are explicit research TODOs, never invented facts.
 */

export type DestinationStatus =
  | 'wishlist'
  | 'researching'
  | 'prepped'
  | 'visited'

/**
 * How a destination entered the registry. The first 9 were
 * prompt-seeded from owner context (Dec 25-26, 2026) and are
 * retained, labeled, as the owner-interest subset — they are
 * NOT the objective set. Objective-registry entries are derived
 * from SELECTION_CRITERIA below (owner correction Dec 26, 2026:
 * "you hard steered to only the cities I prompted you on, it
 * should be objective"). Criteria first, cities derived.
 */
export type DestinationOrigin = 'owner-interest' | 'objective-registry'

export const SELECTION_CRITERIA: { title: string; detail: string }[] = [
  {
    title: 'Geographic coverage',
    detail:
      'Every inhabited continent and its major regions represented at least once; no region silently omitted (exclusions documented with reasons).',
  },
  {
    title: 'Source-ecosystem diversity',
    detail:
      'Places where Google/standard search/social are NOT the ecosystem are deliberately included: China (Amap/Baidu/Dianping/Xiaohongshu), Korea (Naver/Kakao), Japan (Tabelog), Russia/CIS (Yandex/2GIS), plus local super-app ecosystems (Grab/Gojek/GCash/M-Pesa/UPI).',
  },
  {
    title: 'Prep-complexity diversity',
    detail:
      'Spread across visa difficulty, payment systems, connectivity restrictions, language/script families, and transit models — easy and hard prep both represented.',
  },
  {
    title: 'Global significance / visitor volume',
    detail:
      'Major world cities and top visitor destinations anchor each region so prep knowledge transfers to likely trips.',
  },
  {
    title: 'Safety / accessibility spread',
    detail:
      'Range from low-friction to flagged destinations; flagged entries (active conflict, sanctions, volatile security) are labeled in their rationale, never silently dropped or silently recommended.',
  },
  {
    title: 'Climate / season diversity',
    detail:
      'Tropical, desert, Mediterranean, continental, subpolar, high-altitude, monsoon, and southern-hemisphere seasons all represented.',
  },
]

export const REGISTRY_EXCLUSIONS: string[] = [
  'Antarctica: no permanent population or independent prep ecosystem; expedition-operator logistics are a different product.',
  'Active war zones (e.g. Kyiv, Gaza, Khartoum at time of writing): excluded from the prep registry while travel is not reasonably possible; revisit when conditions change. Moscow and Jerusalem are included but flagged in their rationale because ecosystem coverage matters and conditions must be verified before any prep.',
  'Small island states beyond Bali/Singapore/Manila: deferred — Oceania and maritime Southeast Asia anchors cover the prep patterns; add by criteria, not by prompt.',
]

export interface Phrase {
  local: string
  romanization: string
  meaning: string
}

export interface Destination {
  id: string
  name: string
  localName: string
  country: string
  countryCode: string
  region: string
  status: DestinationStatus
  origin: DestinationOrigin
  rationale: string
  packId: string
  lat: number | null
  lng: number | null
  datum: 'wgs84' | 'gcj02' | 'bd09'
  languages: string[]
  summary: string
  whyGo: string
  bestSeason: string
  entryVisa: string
  moneyPayment: string
  connectivity: string
  gettingAround: string
  stayAreas: string
  safety: string
  budgetNotes: string
  phrases: Phrase[]
  researchTodos: string[]
  source: string
  checkedOn: string
  recheck: boolean
}

export interface Place {
  id: string
  destinationId: string
  name: string
  localName: string
  kind: 'food' | 'sight' | 'stay-area' | 'airport' | 'other'
  area: string
  note: string
  lat: number | null
  lng: number | null
  datum: 'wgs84' | 'gcj02' | 'bd09'
  source: string
  checkedOn: string
  recheck: boolean
}

export interface PrepItem {
  id: string
  destinationId: string
  label: string
  category: string
  done: boolean
  sortOrder: number
}

const TODO = 'Research TODO — not yet verified.'


/**
 * Objective-registry skeleton: structure only. Every factual
 * field is an explicit research TODO; rationale states which
 * selection criteria the entry satisfies.
 */
function objectiveDestination(input: {
  id: string
  name: string
  localName: string
  country: string
  countryCode: string
  region: string
  packId: string
  lat: number
  lng: number
  languages: string[]
  rationale: string
  phrases: Phrase[]
}): Destination {
  return {
    ...input,
    status: 'wishlist',
    origin: 'objective-registry',
    datum: 'wgs84',
    summary:
      'Objective-registry skeleton — structure only, content not yet researched.',
    whyGo: TODO,
    bestSeason: TODO,
    entryVisa: TODO,
    moneyPayment: TODO,
    connectivity: TODO,
    gettingAround: TODO,
    stayAreas: TODO,
    safety: TODO,
    budgetNotes: TODO,
    researchTodos: [
      ...(input.id === 'moscow' || input.id === 'jerusalem'
        ? ['FLAGGED: legality/security verification before any other prep']
        : []),
      'Entry/visa rules for US passport, dated, primary source',
      'Best season / weather window',
      'Money/payment + connectivity reality, dated',
      'Stay areas + airport transport',
      'Food shortlist from local sources in local language',
      'Safety check, current and dated',
    ],
    source:
      'Objective registry seed Dec 26, 2026 (selection criteria in docs/travel.md); no researched entries yet',
    checkedOn: '',
    recheck: true,
  }
}

export const DESTINATIONS: Destination[] = [
  {
    id: 'hong-kong',
    name: 'Hong Kong',
    localName: '香港',
    country: 'Hong Kong',
    countryCode: 'HK',
    region: 'East Asia',
    status: 'researching',
    origin: 'owner-interest',
    rationale:
      'Prompt-seeded Dec 25-26, 2026 (owner context); retained as the owner-interest subset, not the objective set.',
    packId: 'hk',
    lat: 22.3193,
    lng: 114.1694,
    datum: 'wgs84',
    languages: ['zh-HK', 'en'],
    summary: 'Remote-work candidate; HK cafe research already done (Dec 12, 2026).',
    whyGo: 'Remote-work candidate from the one-week trip exploration; food scene researched.',
    bestSeason: TODO,
    entryVisa: TODO,
    moneyPayment: TODO,
    connectivity: TODO,
    gettingAround: TODO,
    stayAreas: TODO,
    safety: 'Safety is the top criterion for the remote-work trip; verify current conditions before booking.',
    budgetNotes: TODO,
    phrases: [
      { local: '你好', romanization: 'nei5 hou2', meaning: 'hello' },
      { local: '唔該', romanization: 'm4 goi1', meaning: 'please / thank you (for service)' },
    ],
    researchTodos: [
      'Entry/visa rules for US passport, dated',
      'Best season + typhoon season timing',
      'Stay areas for a work week (wifi, quiet, transit)',
      'Re-verify HK cafe shortlist prices/hours',
    ],
    source: 'Owner remote-work exploration + HK cafe research, Dec 2026',
    checkedOn: '2026-12-12',
    recheck: true,
  },
  {
    id: 'guangzhou',
    name: 'Guangzhou',
    localName: '广州',
    country: 'China',
    countryCode: 'CN',
    region: 'East Asia',
    status: 'researching',
    origin: 'owner-interest',
    rationale:
      'Prompt-seeded Dec 25-26, 2026 (owner context); retained as the owner-interest subset, not the objective set.',
    packId: 'cn',
    lat: 23.1291,
    lng: 113.2644,
    datum: 'wgs84',
    languages: ['zh-CN'],
    summary: 'China-pack specimen city; Baidu local search verified working logged-out Dec 24, 2026.',
    whyGo: 'Specimen for the China source pack (Amap/Dianping/Xiaohongshu workflow); Cantonese food.',
    bestSeason: TODO,
    entryVisa: TODO,
    moneyPayment: 'Alipay/WeChat Pay foreign-card binding before arrival (China pack practicality).',
    connectivity: 'eSIM/VPN reality to verify per trip, dated (China pack practicality).',
    gettingAround: 'Amap primary navigation; GCJ-02 conversion mandatory. Metro app per city.',
    stayAreas: TODO,
    safety: TODO,
    budgetNotes: TODO,
    phrases: [
      { local: '你好', romanization: 'nǐ hǎo', meaning: 'hello' },
      { local: '谢谢', romanization: 'xièxie', meaning: 'thank you' },
      { local: '早茶', romanization: 'zǎo chá', meaning: 'morning tea (dim sum)' },
    ],
    researchTodos: [
      '早茶 shortlist via Baidu/Dianping in Chinese, cross-checked',
      'Visa/entry path for US passport, dated',
      'Stay areas + metro lines',
    ],
    source: 'Baidu cloud-browser verification Dec 24, 2026; China pack',
    checkedOn: '2026-12-24',
    recheck: true,
  },
  {
    id: 'tokyo',
    name: 'Tokyo',
    localName: '東京',
    country: 'Japan',
    countryCode: 'JP',
    region: 'East Asia',
    status: 'wishlist',
    origin: 'owner-interest',
    rationale:
      'Prompt-seeded Dec 25-26, 2026 (owner context); retained as the owner-interest subset, not the objective set.',
    packId: 'jp',
    lat: 35.6762,
    lng: 139.6503,
    datum: 'wgs84',
    languages: ['ja'],
    summary: 'Japan pack structure seeded (Tabelog/NAVITIME/Jalan); content not yet researched.',
    whyGo: TODO,
    bestSeason: TODO,
    entryVisa: TODO,
    moneyPayment: TODO,
    connectivity: TODO,
    gettingAround: TODO,
    stayAreas: TODO,
    safety: TODO,
    budgetNotes: TODO,
    phrases: [
      { local: 'こんにちは', romanization: 'konnichiwa', meaning: 'hello' },
      { local: 'ありがとう', romanization: 'arigatō', meaning: 'thank you' },
    ],
    researchTodos: [
      'Tabelog food shortlist in Japanese',
      'NAVITIME transit workflow + IC card',
      'Entry/visa + best season, dated',
    ],
    source: 'Structure seed only — no researched entries yet',
    checkedOn: '',
    recheck: true,
  },
  {
    id: 'seoul',
    name: 'Seoul',
    localName: '서울',
    country: 'South Korea',
    countryCode: 'KR',
    region: 'East Asia',
    status: 'wishlist',
    origin: 'owner-interest',
    rationale:
      'Prompt-seeded Dec 25-26, 2026 (owner context); retained as the owner-interest subset, not the objective set.',
    packId: 'kr',
    lat: 37.5665,
    lng: 126.978,
    datum: 'wgs84',
    languages: ['ko'],
    summary: 'Korea pack structure seeded (Naver/KakaoMap/CatchTable); content not yet researched.',
    whyGo: TODO,
    bestSeason: TODO,
    entryVisa: TODO,
    moneyPayment: TODO,
    connectivity: TODO,
    gettingAround: 'Naver Map / KakaoMap for navigation (Google Maps limited in Korea — verify).',
    stayAreas: TODO,
    safety: TODO,
    budgetNotes: TODO,
    phrases: [
      { local: '안녕하세요', romanization: 'annyeonghaseyo', meaning: 'hello' },
      { local: '감사합니다', romanization: 'gamsahamnida', meaning: 'thank you' },
    ],
    researchTodos: [
      'CatchTable/Naver food shortlist in Korean',
      'Entry/visa + best season, dated',
      'Stay areas',
    ],
    source: 'Structure seed only — no researched entries yet',
    checkedOn: '',
    recheck: true,
  },
  {
    id: 'lisbon',
    name: 'Lisbon',
    localName: 'Lisboa',
    country: 'Portugal',
    countryCode: 'PT',
    region: 'Europe',
    status: 'researching',
    origin: 'owner-interest',
    rationale:
      'Prompt-seeded Dec 25-26, 2026 (owner context); retained as the owner-interest subset, not the objective set.',
    packId: 'pt',
    lat: 38.7223,
    lng: -9.1393,
    datum: 'wgs84',
    languages: ['pt'],
    summary: 'Remote-work candidate from the one-week trip exploration.',
    whyGo: 'Remote-work candidate; work-hours overlap and safety were the deciding criteria.',
    bestSeason: TODO,
    entryVisa: TODO,
    moneyPayment: TODO,
    connectivity: TODO,
    gettingAround: TODO,
    stayAreas: TODO,
    safety: 'Safety is the top criterion for the remote-work trip; verify current conditions before booking.',
    budgetNotes: TODO,
    phrases: [
      { local: 'Olá', romanization: 'oh-LAH', meaning: 'hello' },
      { local: 'Obrigado', romanization: 'oh-bree-GAH-doo', meaning: 'thank you' },
    ],
    researchTodos: [
      'Entry rules (Schengen/ETIAS status), dated',
      'Stay areas for a work week',
      'Best season',
    ],
    source: 'Owner remote-work exploration, Nov–Dec 2026',
    checkedOn: '2026-11-30',
    recheck: true,
  },
  {
    id: 'merida',
    name: 'Mérida',
    localName: 'Mérida',
    country: 'Mexico',
    countryCode: 'MX',
    region: 'North America',
    status: 'researching',
    origin: 'owner-interest',
    rationale:
      'Prompt-seeded Dec 25-26, 2026 (owner context); retained as the owner-interest subset, not the objective set.',
    packId: 'mx',
    lat: 20.9674,
    lng: -89.5926,
    datum: 'wgs84',
    languages: ['es'],
    summary: 'Remote-work candidate from the one-week trip exploration.',
    whyGo: 'Remote-work candidate; safety was the deciding criterion.',
    bestSeason: TODO,
    entryVisa: TODO,
    moneyPayment: TODO,
    connectivity: TODO,
    gettingAround: TODO,
    stayAreas: TODO,
    safety: 'Safety is the top criterion — verify current Yucatán conditions before any booking; do not rely on old analysis.',
    budgetNotes: TODO,
    phrases: [
      { local: 'Hola', romanization: 'OH-lah', meaning: 'hello' },
      { local: 'Gracias', romanization: 'GRAH-see-ahs', meaning: 'thank you' },
    ],
    researchTodos: [
      'Current safety verification, dated, primary sources',
      'Entry rules, dated',
      'Heat/hurricane season timing',
    ],
    source: 'Owner remote-work exploration, Nov–Dec 2026',
    checkedOn: '2026-11-30',
    recheck: true,
  },
  {
    id: 'astana',
    name: 'Astana',
    localName: 'Астана',
    country: 'Kazakhstan',
    countryCode: 'KZ',
    region: 'Central Asia',
    status: 'researching',
    origin: 'owner-interest',
    rationale:
      'Prompt-seeded Dec 25-26, 2026 (owner context); retained as the owner-interest subset, not the objective set.',
    packId: 'kz',
    lat: 51.1694,
    lng: 71.4491,
    datum: 'wgs84',
    languages: ['kk', 'ru'],
    summary: 'Remote-work candidate from the one-week trip exploration.',
    whyGo: 'Remote-work candidate; safety and work-hours overlap were the deciding criteria.',
    bestSeason: TODO,
    entryVisa: TODO,
    moneyPayment: TODO,
    connectivity: TODO,
    gettingAround: TODO,
    stayAreas: TODO,
    safety: 'Safety is the top criterion for the remote-work trip; verify current conditions before booking.',
    budgetNotes: TODO,
    phrases: [
      { local: 'Сәлем', romanization: 'sälem', meaning: 'hello (Kazakh)' },
      { local: 'Рақмет', romanization: 'raqmet', meaning: 'thank you (Kazakh)' },
    ],
    researchTodos: [
      'Entry/visa rules, dated',
      'Winter severity / best season',
      'Payment reality (Kaspi etc.), verified',
    ],
    source: 'Owner remote-work exploration, Nov–Dec 2026',
    checkedOn: '2026-11-30',
    recheck: true,
  },
  {
    id: 'los-angeles',
    name: 'Los Angeles',
    localName: 'Los Angeles',
    country: 'United States',
    countryCode: 'US',
    region: 'North America',
    status: 'visited',
    origin: 'owner-interest',
    rationale:
      'Prompt-seeded Dec 25-26, 2026 (owner context); retained as the owner-interest subset, not the objective set.',
    packId: 'us',
    lat: 34.0522,
    lng: -118.2437,
    datum: 'wgs84',
    languages: ['en'],
    summary: 'Destination prep entry (visited Dec 2026–Jan 2027); reusable knowledge, not a trip record.',
    whyGo: 'Family in California; repeat-visit prep.',
    bestSeason: TODO,
    entryVisa: 'Domestic (US).',
    moneyPayment: 'Cards widely accepted; cash rarely needed.',
    connectivity: 'Domestic carrier coverage; verify dead zones per area.',
    gettingAround: TODO,
    stayAreas: TODO,
    safety: TODO,
    budgetNotes: TODO,
    phrases: [],
    researchTodos: [
      'LAX terminal/food notes from Dec 2026 visit, dated',
      'Stay areas + driving vs transit notes',
    ],
    source: 'Owner visit Dec 2026; structure seed',
    checkedOn: '2026-12-25',
    recheck: true,
  },
  {
    id: 'new-york',
    name: 'New York',
    localName: 'New York',
    country: 'United States',
    countryCode: 'US',
    region: 'North America',
    status: 'visited',
    origin: 'owner-interest',
    rationale:
      'Prompt-seeded Dec 25-26, 2026 (owner context); retained as the owner-interest subset, not the objective set.',
    packId: 'us',
    lat: 40.7128,
    lng: -74.006,
    datum: 'wgs84',
    languages: ['en'],
    summary: 'Home-base prep: JFK terminal knowledge lives here.',
    whyGo: 'Home base; airport prep for every departure.',
    bestSeason: 'n/a — home base.',
    entryVisa: 'Domestic (US).',
    moneyPayment: 'Cards widely accepted.',
    connectivity: 'Domestic.',
    gettingAround: 'Airport transport rule: Uber from home, LIRR + AirTrain from office.',
    stayAreas: 'Home (Great Neck).',
    safety: TODO,
    budgetNotes: TODO,
    phrases: [],
    researchTodos: ['Recheck JFK terminal food hours before morning departures'],
    source: 'JFK food research Dec 24, 2026; owner transport rule',
    checkedOn: '2026-12-24',
    recheck: true,
  },
  objectiveDestination({
    id: "toronto", name: "Toronto", localName: "Toronto", country: "Canada", countryCode: "CA",
    region: "North America", packId: "ca", lat: 43.6532, lng: -79.3832, languages: ["en", "fr"],
    rationale: "Coverage: Canada / Great Lakes; prep contrast: easy entry, winter climate, bilingual signage.",
    phrases: [{ local: "Hello", romanization: "", meaning: "hello" }, { local: "Thank you", romanization: "", meaning: "thank you" }],
  }),
  objectiveDestination({
    id: "mexico-city", name: "Mexico City", localName: "Ciudad de México", country: "Mexico", countryCode: "MX",
    region: "North America", packId: "mx", lat: 19.4326, lng: -99.1332, languages: ["es"],
    rationale: "Coverage: Mexico capital (vs Mérida); significance: one of the world's largest metros; prep: altitude, Spanish, transit scale.",
    phrases: [{ local: "Hola", romanization: "OH-lah", meaning: "hello" }, { local: "Gracias", romanization: "GRAH-see-ahs", meaning: "thank you" }],
  }),
  objectiveDestination({
    id: "bogota", name: "Bogotá", localName: "Bogotá", country: "Colombia", countryCode: "CO",
    region: "South America", packId: "co", lat: 4.7109, lng: -74.0721, languages: ["es"],
    rationale: "Coverage: northern Andes; prep: high altitude, Spanish, safety verification spread.",
    phrases: [{ local: "Hola", romanization: "OH-lah", meaning: "hello" }, { local: "Gracias", romanization: "GRAH-see-ahs", meaning: "thank you" }],
  }),
  objectiveDestination({
    id: "lima", name: "Lima", localName: "Lima", country: "Peru", countryCode: "PE",
    region: "South America", packId: "pe", lat: -12.0464, lng: -77.0428, languages: ["es"],
    rationale: "Coverage: Pacific South America; significance: food capital; prep: Spanish, coastal desert climate.",
    phrases: [{ local: "Hola", romanization: "OH-lah", meaning: "hello" }, { local: "Gracias", romanization: "GRAH-see-ahs", meaning: "thank you" }],
  }),
  objectiveDestination({
    id: "buenos-aires", name: "Buenos Aires", localName: "Buenos Aires", country: "Argentina", countryCode: "AR",
    region: "South America", packId: "ar", lat: -34.6037, lng: -58.3816, languages: ["es"],
    rationale: "Coverage: Southern Cone; prep: Spanish, currency/payment volatility to verify, southern-hemisphere seasons.",
    phrases: [{ local: "Hola", romanization: "OH-lah", meaning: "hello" }, { local: "Gracias", romanization: "GRAH-see-ahs", meaning: "thank you" }],
  }),
  objectiveDestination({
    id: "santiago", name: "Santiago", localName: "Santiago", country: "Chile", countryCode: "CL",
    region: "South America", packId: "cl", lat: -33.4489, lng: -70.6693, languages: ["es"],
    rationale: "Coverage: Andean Pacific; prep: Spanish, earthquake awareness, gateway to Patagonia/Atacama.",
    phrases: [{ local: "Hola", romanization: "OH-lah", meaning: "hello" }, { local: "Gracias", romanization: "GRAH-see-ahs", meaning: "thank you" }],
  }),
  objectiveDestination({
    id: "london", name: "London", localName: "London", country: "United Kingdom", countryCode: "GB",
    region: "Europe", packId: "gb", lat: 51.5074, lng: -0.1278, languages: ["en"],
    rationale: "Coverage: Western Europe Anglophone hub; significance: top global visitor volume; prep: ETA/entry changes to verify.",
    phrases: [{ local: "Hello", romanization: "", meaning: "hello" }, { local: "Thank you", romanization: "", meaning: "thank you" }],
  }),
  objectiveDestination({
    id: "paris", name: "Paris", localName: "Paris", country: "France", countryCode: "FR",
    region: "Europe", packId: "fr", lat: 48.8566, lng: 2.3522, languages: ["fr"],
    rationale: "Coverage: Western Europe; significance: top global visitor volume; prep: French, transit strikes/pass systems.",
    phrases: [{ local: "Bonjour", romanization: "bon-ZHOOR", meaning: "hello" }, { local: "Merci", romanization: "mair-SEE", meaning: "thank you" }],
  }),
  objectiveDestination({
    id: "berlin", name: "Berlin", localName: "Berlin", country: "Germany", countryCode: "DE",
    region: "Europe", packId: "de", lat: 52.52, lng: 13.405, languages: ["de"],
    rationale: "Coverage: Central Europe; prep: German, cash/card mix to verify, history density.",
    phrases: [{ local: "Hallo", romanization: "HAH-loh", meaning: "hello" }, { local: "Danke", romanization: "DAHN-keh", meaning: "thank you" }],
  }),
  objectiveDestination({
    id: "rome", name: "Rome", localName: "Roma", country: "Italy", countryCode: "IT",
    region: "Europe", packId: "it", lat: 41.9028, lng: 12.4964, languages: ["it"],
    rationale: "Coverage: Southern Europe; significance: antiquity + Vatican; prep: Italian, summer heat/crowds.",
    phrases: [{ local: "Ciao", romanization: "chow", meaning: "hello" }, { local: "Grazie", romanization: "GRAHT-see-eh", meaning: "thank you" }],
  }),
  objectiveDestination({
    id: "barcelona", name: "Barcelona", localName: "Barcelona", country: "Spain", countryCode: "ES",
    region: "Europe", packId: "es", lat: 41.3874, lng: 2.1686, languages: ["es", "ca"],
    rationale: "Coverage: Iberia Mediterranean; prep: Spanish/Catalan bilingual signage, overtourism rules to verify.",
    phrases: [{ local: "Hola", romanization: "OH-lah", meaning: "hello" }, { local: "Gracias", romanization: "GRAH-see-ahs", meaning: "thank you" }],
  }),
  objectiveDestination({
    id: "amsterdam", name: "Amsterdam", localName: "Amsterdam", country: "Netherlands", countryCode: "NL",
    region: "Europe", packId: "nl", lat: 52.3676, lng: 4.9041, languages: ["nl", "en"],
    rationale: "Coverage: Low Countries; prep: cycling-first transport, English prevalence to verify.",
    phrases: [{ local: "Hallo", romanization: "HAH-loh", meaning: "hello" }, { local: "Dank je", romanization: "dahnk yuh", meaning: "thank you" }],
  }),
  objectiveDestination({
    id: "reykjavik", name: "Reykjavik", localName: "Reykjavík", country: "Iceland", countryCode: "IS",
    region: "Europe", packId: "is", lat: 64.1466, lng: -21.9426, languages: ["is", "en"],
    rationale: "Coverage: North Atlantic / Arctic edge; climate diversity: subpolar, aurora/midnight sun; prep: weather volatility, high cost.",
    phrases: [{ local: "Halló", romanization: "HAH-loh", meaning: "hello" }, { local: "Takk", romanization: "tahk", meaning: "thank you" }],
  }),
  objectiveDestination({
    id: "athens", name: "Athens", localName: "Αθήνα", country: "Greece", countryCode: "GR",
    region: "Europe", packId: "gr", lat: 37.9838, lng: 23.7275, languages: ["el"],
    rationale: "Coverage: Southeast Europe; script diversity: Greek alphabet; prep: summer heat, island ferries.",
    phrases: [{ local: "Γεια σας", romanization: "YAH sahs", meaning: "hello" }, { local: "Ευχαριστώ", romanization: "ef-hah-ree-STOH", meaning: "thank you" }],
  }),
  objectiveDestination({
    id: "prague", name: "Prague", localName: "Praha", country: "Czechia", countryCode: "CZ",
    region: "Europe", packId: "cz", lat: 50.0755, lng: 14.4378, languages: ["cs"],
    rationale: "Coverage: Central/Eastern Europe; prep: Czech, non-euro currency, preserved old town.",
    phrases: [{ local: "Dobrý den", romanization: "DOH-bree den", meaning: "hello" }, { local: "Děkuji", romanization: "DYEH-koo-yee", meaning: "thank you" }],
  }),
  objectiveDestination({
    id: "istanbul", name: "Istanbul", localName: "İstanbul", country: "Türkiye", countryCode: "TR",
    region: "Europe", packId: "tr", lat: 41.0082, lng: 28.9784, languages: ["tr"],
    rationale: "Coverage: Europe–Asia transcontinental; prep: Turkish, currency volatility, mosque etiquette.",
    phrases: [{ local: "Merhaba", romanization: "MAIR-hah-bah", meaning: "hello" }, { local: "Teşekkürler", romanization: "teh-sheh-KOOR-lehr", meaning: "thank you" }],
  }),
  objectiveDestination({
    id: "moscow", name: "Moscow", localName: "Москва", country: "Russia", countryCode: "RU",
    region: "Europe", packId: "ru", lat: 55.7558, lng: 37.6173, languages: ["ru"],
    rationale: "Source-ecosystem diversity: Yandex/2GIS/VK ecosystem, Cyrillic; FLAGGED: entry legality, sanctions/payment, and safety must be verified before any prep — included for ecosystem coverage, not as a recommendation.",
    phrases: [{ local: "Здравствуйте", romanization: "ZDRAH-stvooy-tyeh", meaning: "hello" }, { local: "Спасибо", romanization: "spah-SEE-bah", meaning: "thank you" }],
  }),
  objectiveDestination({
    id: "dubai", name: "Dubai", localName: "دبي", country: "United Arab Emirates", countryCode: "AE",
    region: "Middle East", packId: "ae", lat: 25.2048, lng: 55.2708, languages: ["ar", "en"],
    rationale: "Coverage: Gulf; significance: global aviation hub; prep: extreme heat, local laws/etiquette, Arabic script.",
    phrases: [{ local: "مرحبا", romanization: "mar-HAH-bah", meaning: "hello" }, { local: "شكرا", romanization: "SHOOK-ran", meaning: "thank you" }],
  }),
  objectiveDestination({
    id: "jerusalem", name: "Jerusalem", localName: "ירושלים", country: "Israel", countryCode: "IL",
    region: "Middle East", packId: "il", lat: 31.7683, lng: 35.2137, languages: ["he", "ar", "en"],
    rationale: "Coverage: Levant; significance: religious/historical density; FLAGGED: security conditions volatile — dated verification gating.",
    phrases: [{ local: "שלום", romanization: "shah-LOHM", meaning: "hello" }, { local: "תודה", romanization: "toh-DAH", meaning: "thank you" }],
  }),
  objectiveDestination({
    id: "cairo", name: "Cairo", localName: "القاهرة", country: "Egypt", countryCode: "EG",
    region: "Africa", packId: "eg", lat: 30.0444, lng: 31.2357, languages: ["ar"],
    rationale: "Coverage: North Africa; significance: antiquity; prep: Arabic script, visa-on-arrival rules to verify, heat.",
    phrases: [{ local: "مرحبا", romanization: "mar-HAH-bah", meaning: "hello" }, { local: "شكرا", romanization: "SHOOK-ran", meaning: "thank you" }],
  }),
  objectiveDestination({
    id: "marrakech", name: "Marrakech", localName: "مراكش", country: "Morocco", countryCode: "MA",
    region: "Africa", packId: "ma", lat: 31.6295, lng: -7.9811, languages: ["ar", "fr"],
    rationale: "Coverage: Maghreb; prep: Arabic/French, medina navigation, bargaining norms.",
    phrases: [{ local: "مرحبا", romanization: "mar-HAH-bah", meaning: "hello" }, { local: "شكرا", romanization: "SHOOK-ran", meaning: "thank you" }],
  }),
  objectiveDestination({
    id: "nairobi", name: "Nairobi", localName: "Nairobi", country: "Kenya", countryCode: "KE",
    region: "Africa", packId: "ke", lat: -1.2921, lng: 36.8219, languages: ["en", "sw"],
    rationale: "Coverage: East Africa; prep: safari gateway logistics, mobile-money (M-Pesa) ecosystem to verify, altitude.",
    phrases: [{ local: "Jambo", romanization: "JAHM-boh", meaning: "hello" }, { local: "Asante", romanization: "ah-SAHN-teh", meaning: "thank you" }],
  }),
  objectiveDestination({
    id: "cape-town", name: "Cape Town", localName: "Cape Town", country: "South Africa", countryCode: "ZA",
    region: "Africa", packId: "za", lat: -33.9249, lng: 18.4241, languages: ["en", "af", "xh"],
    rationale: "Coverage: Southern Africa; climate: Mediterranean/southern seasons; prep: safety spread within city, load-shedding to verify.",
    phrases: [{ local: "Hello", romanization: "", meaning: "hello" }, { local: "Thank you", romanization: "", meaning: "thank you" }],
  }),
  objectiveDestination({
    id: "delhi", name: "Delhi", localName: "दिल्ली", country: "India", countryCode: "IN",
    region: "South Asia", packId: "in", lat: 28.7041, lng: 77.1025, languages: ["hi", "en"],
    rationale: "Coverage: South Asia capital; significance: population scale; prep: e-visa, air quality/season, Devanagari script, UPI payments to verify.",
    phrases: [{ local: "नमस्ते", romanization: "nah-mah-STEH", meaning: "hello" }, { local: "धन्यवाद", romanization: "dhahn-yah-VAHD", meaning: "thank you" }],
  }),
  objectiveDestination({
    id: "kathmandu", name: "Kathmandu", localName: "काठमाडौं", country: "Nepal", countryCode: "NP",
    region: "South Asia", packId: "np", lat: 27.7172, lng: 85.324, languages: ["ne"],
    rationale: "Coverage: Himalaya gateway; prep: altitude/trekking permits, visa rules, Devanagari script.",
    phrases: [{ local: "नमस्ते", romanization: "nah-mah-STEH", meaning: "hello" }, { local: "धन्यवाद", romanization: "dhahn-yah-VAHD", meaning: "thank you" }],
  }),
  objectiveDestination({
    id: "bangkok", name: "Bangkok", localName: "กรุงเทพมหานคร", country: "Thailand", countryCode: "TH",
    region: "Southeast Asia", packId: "th", lat: 13.7563, lng: 100.5018, languages: ["th"],
    rationale: "Coverage: mainland SE Asia; significance: top visitor volume; prep: Thai script, heat/monsoon, transit cards.",
    phrases: [{ local: "สวัสดี", romanization: "sah-wah-DEE", meaning: "hello" }, { local: "ขอบคุณ", romanization: "khop-KHOON", meaning: "thank you" }],
  }),
  objectiveDestination({
    id: "singapore", name: "Singapore", localName: "Singapore", country: "Singapore", countryCode: "SG",
    region: "Southeast Asia", packId: "sg", lat: 1.3521, lng: 103.8198, languages: ["en", "zh", "ms", "ta"],
    rationale: "Coverage: SE Asia city-state hub; prep contrast: high order/cost, strict laws, equatorial climate.",
    phrases: [{ local: "Hello", romanization: "", meaning: "hello" }, { local: "Thank you", romanization: "", meaning: "thank you" }],
  }),
  objectiveDestination({
    id: "bali", name: "Bali", localName: "Bali", country: "Indonesia", countryCode: "ID",
    region: "Southeast Asia", packId: "id", lat: -8.4095, lng: 115.1889, languages: ["id"],
    rationale: "Coverage: maritime SE Asia island; prep: visa/levy rules to verify, scooter transport norms, temple etiquette.",
    phrases: [{ local: "Halo", romanization: "HAH-loh", meaning: "hello" }, { local: "Terima kasih", romanization: "teh-REE-mah KAH-seeh", meaning: "thank you" }],
  }),
  objectiveDestination({
    id: "hanoi", name: "Hanoi", localName: "Hà Nội", country: "Vietnam", countryCode: "VN",
    region: "Southeast Asia", packId: "vn", lat: 21.0278, lng: 105.8342, languages: ["vi"],
    rationale: "Coverage: Vietnam north; prep: e-visa, Vietnamese tones/diacritics, motorbike traffic norms.",
    phrases: [{ local: "Xin chào", romanization: "sin chow", meaning: "hello" }, { local: "Cảm ơn", romanization: "gahm uhn", meaning: "thank you" }],
  }),
  objectiveDestination({
    id: "kuala-lumpur", name: "Kuala Lumpur", localName: "Kuala Lumpur", country: "Malaysia", countryCode: "MY",
    region: "Southeast Asia", packId: "my", lat: 3.139, lng: 101.6869, languages: ["ms", "en"],
    rationale: "Coverage: Malay Peninsula; prep: Malay/English, monsoon, e-wallet ecosystem to verify.",
    phrases: [{ local: "Halo", romanization: "HAH-loh", meaning: "hello" }, { local: "Terima kasih", romanization: "teh-REE-mah KAH-seeh", meaning: "thank you" }],
  }),
  objectiveDestination({
    id: "manila", name: "Manila", localName: "Maynila", country: "Philippines", countryCode: "PH",
    region: "Southeast Asia", packId: "ph", lat: 14.5995, lng: 120.9842, languages: ["tl", "en"],
    rationale: "Coverage: Philippines archipelago; prep: English prevalence, typhoon season, GCash ecosystem to verify.",
    phrases: [{ local: "Kamusta", romanization: "kah-moos-TAH", meaning: "hello" }, { local: "Salamat", romanization: "sah-LAH-maht", meaning: "thank you" }],
  }),
  objectiveDestination({
    id: "taipei", name: "Taipei", localName: "臺北", country: "Taiwan", countryCode: "TW",
    region: "East Asia", packId: "tw", lat: 25.033, lng: 121.5654, languages: ["zh-TW"],
    rationale: "Coverage: Taiwan; prep: traditional characters, EasyCard transit, night-market food research in Chinese.",
    phrases: [{ local: "你好", romanization: "nǐ hǎo", meaning: "hello" }, { local: "謝謝", romanization: "xièxie", meaning: "thank you" }],
  }),
  objectiveDestination({
    id: "beijing", name: "Beijing", localName: "北京", country: "China", countryCode: "CN",
    region: "East Asia", packId: "cn", lat: 39.9042, lng: 116.4074, languages: ["zh-CN"],
    rationale: "Coverage: China capital (vs Guangzhou specimen); source ecosystem: Amap/Baidu/Dianping, GCJ-02; prep: visa, real-name ticketing.",
    phrases: [{ local: "你好", romanization: "nǐ hǎo", meaning: "hello" }, { local: "谢谢", romanization: "xièxie", meaning: "thank you" }],
  }),
  objectiveDestination({
    id: "shanghai", name: "Shanghai", localName: "上海", country: "China", countryCode: "CN",
    region: "East Asia", packId: "cn", lat: 31.2304, lng: 121.4737, languages: ["zh-CN"],
    rationale: "Coverage: China coastal megacity; source ecosystem as Beijing with different transit/payment details to verify.",
    phrases: [{ local: "你好", romanization: "nǐ hǎo", meaning: "hello" }, { local: "谢谢", romanization: "xièxie", meaning: "thank you" }],
  }),
  objectiveDestination({
    id: "tashkent", name: "Tashkent", localName: "Toshkent", country: "Uzbekistan", countryCode: "UZ",
    region: "Central Asia", packId: "uz", lat: 41.2995, lng: 69.2401, languages: ["uz", "ru"],
    rationale: "Coverage: Silk Road Central Asia (vs Astana); prep: Uzbek/Russian, Yandex ecosystem, visa-free rules to verify.",
    phrases: [{ local: "Salom", romanization: "sah-LOHM", meaning: "hello" }, { local: "Rahmat", romanization: "rah-MAHT", meaning: "thank you" }],
  }),
  objectiveDestination({
    id: "sydney", name: "Sydney", localName: "Sydney", country: "Australia", countryCode: "AU",
    region: "Oceania", packId: "au", lat: -33.8688, lng: 151.2093, languages: ["en"],
    rationale: "Coverage: Oceania / Australia; prep: ETA visa, southern seasons, long-haul logistics.",
    phrases: [{ local: "Hello", romanization: "", meaning: "hello" }, { local: "Thank you", romanization: "", meaning: "thank you" }],
  }),
  objectiveDestination({
    id: "auckland", name: "Auckland", localName: "Tāmaki Makaurau", country: "New Zealand", countryCode: "NZ",
    region: "Oceania", packId: "nz", lat: -36.8485, lng: 174.7633, languages: ["en", "mi"],
    rationale: "Coverage: New Zealand; prep: NZeTA/biosecurity strictness, Māori place names, driving side.",
    phrases: [{ local: "Kia ora", romanization: "KEE-ah OH-rah", meaning: "hello" }, { local: "Thank you", romanization: "", meaning: "thank you" }],
  }),
]

/**
 * Prep checklist template generated from the country pack: same
 * skeleton everywhere, pack-specific items appended. Seeded into
 * travel_prep_items by migration 0014; toggling persists.
 */
export function prepTemplateForPack(pack: SourcePack | null): {
  label: string
  category: string
}[] {
  const base = [
    { label: 'Entry/visa rules verified (dated, primary source)', category: 'entry' },
    { label: 'Best season / weather window checked', category: 'timing' },
    { label: 'Money + payment method ready', category: 'money' },
    { label: 'Connectivity plan (eSIM/roaming/VPN if needed)', category: 'connectivity' },
    { label: 'Offline maps downloaded', category: 'maps' },
    { label: 'Stay area chosen', category: 'stay' },
    { label: 'Airport → stay transport planned', category: 'transport' },
    { label: 'Food shortlist from local sources', category: 'food' },
    { label: 'Safety check (current, dated)', category: 'safety' },
    { label: 'Phrases in local script saved', category: 'language' },
    { label: 'Budget estimate noted', category: 'budget' },
  ]
  if (!pack) return base
  const extra: { label: string; category: string }[] = []
  if (pack.datum !== 'wgs84') {
    extra.push({
      label: `Map datum handled (${pack.datum.toUpperCase()} conversion, local map app installed)`,
      category: 'maps',
    })
  }
  for (const source of pack.sources) {
    if (source.kind === 'payments') {
      extra.push({
        label: `${source.name} set up before arrival`,
        category: 'money',
      })
    }
    if (source.kind === 'rail' || source.kind === 'transit') {
      extra.push({
        label: `${source.name} account/app ready`,
        category: 'transport',
      })
    }
  }
  return [...base, ...extra]
}

export function seedPrepItems(
  destination: Destination,
  pack: SourcePack | null,
): PrepItem[] {
  return prepTemplateForPack(pack).map((item, i) => ({
    id: `${destination.id}-prep-${i + 1}`,
    destinationId: destination.id,
    label: item.label,
    category: item.category,
    done: false,
    sortOrder: i + 1,
  }))
}

export interface DestinationFilter {
  query: string
  region: string
  status: string
  origin?: string
}

export function filterDestinations(
  destinations: Destination[],
  filter: DestinationFilter,
): Destination[] {
  const q = filter.query.trim().toLowerCase()
  return destinations.filter((d) => {
    if (filter.region && d.region !== filter.region) return false
    if (filter.status && d.status !== filter.status) return false
    if (filter.origin && d.origin !== filter.origin) return false
    if (!q) return true
    return [d.name, d.localName, d.country, d.region, d.summary, d.origin, d.rationale]
      .join(' ')
      .toLowerCase()
      .includes(q)
  })
}
