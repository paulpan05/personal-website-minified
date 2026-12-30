import type { SourcePack } from './source-packs'
import { DESTINATION_CONTENT } from './content'

/**
 * Destination registry: the seed mirror for migrations
 * 0014/0015/0018 (travel_destinations + travel_prep_items).
 * The DB is the prod source of truth; this registry is the dev
 * fallback and a test keeps ids in sync with the migrations.
 * The list was derived blind (Dec 28, 2026) by an external
 * agent given only the generic product description and the
 * selection criteria below — no personal context, no prior
 * list; rationale per destination is that derivation's.
 *
 * Trip-prep, not trip tracking:
 * destinations around the world, prepped before going. Every
 * factual field carries provenance via source/checkedOn/recheck;
 * gaps are explicit research TODOs, never invented facts.
 */

export type DestinationStatus =
  | 'wishlist'
  | 'researching'
  | 'prepped'

/**
 * Every destination is in the registry on objective criteria
 * alone (SELECTION_CRITERIA below); there is no personal-
 * interest category. Rationale records the criterion met.
 */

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
  'Active war zones: excluded from the prep registry while travel is not reasonably possible; revisit when conditions change. Destinations where safety or access restrictions are a defining prep consideration are included but flagged in their rationale, never silently recommended.',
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

/** Destinations flagged at registry derivation: safety/access
 * restrictions are a defining prep consideration. */
const FLAGGED_IDS = new Set(['havana', 'moscow', 'tehran', 'lagos', 'addis-ababa', 'pyongyang'])


/**
 * Registry skeleton: structure only. Every factual
 * field is an explicit research TODO; rationale states which
 * selection criteria the entry satisfies.
 */
function registryDestination(input: {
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
    datum: 'wgs84',
    summary:
      'Registry skeleton — structure only, content not yet researched.',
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
      ...(FLAGGED_IDS.has(input.id)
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
      'Registry skeleton (selection criteria in docs/travel.md); no researched entries yet',
    checkedOn: '',
    recheck: true,
  }
}

const REGISTRY_DESTINATIONS: Destination[] = [
  {
    id: 'tokyo',
    name: 'Tokyo',
    localName: '東京',
    country: 'Japan',
    countryCode: 'JP',
    region: 'East Asia',
    status: 'wishlist',
    rationale: "A major global destination with extensive public transport, distinctive local services, and pronounced seasons.",
    packId: 'jp',
    lat: 35.6762,
    lng: 139.6503,
    datum: 'wgs84',
    languages: ['ja'],
    summary: 'East Asia megacity; Japanese-language prep, Tabelog/NAVITIME ecosystem.',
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
    source: 'Registry skeleton — content not yet researched',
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
    rationale: "A major visitor destination where prominent local maps and search platforms add source-ecosystem diversity.",
    packId: 'kr',
    lat: 37.5665,
    lng: 126.978,
    datum: 'wgs84',
    languages: ['ko'],
    summary: 'East Asia capital; Korean-language prep, Naver/Kakao ecosystem.',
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
    source: 'Registry skeleton — content not yet researched',
    checkedOn: '',
    recheck: true,
  },
  {
    id: 'new-york',
    name: 'New York City',
    localName: 'New York City',
    country: 'United States',
    countryCode: 'US',
    region: 'North America',
    status: 'wishlist',
    rationale: "A major global visitor destination with extensive public transport and distinct seasonal conditions.",
    packId: 'us',
    lat: 40.7128,
    lng: -74.006,
    datum: 'wgs84',
    languages: ['en'],
    summary: 'Destination prep entry; JFK airport knowledge attached as prep content.',
    whyGo: TODO,
    bestSeason: TODO,
    entryVisa: 'Domestic (US).',
    moneyPayment: 'Cards widely accepted.',
    connectivity: 'Domestic.',
    gettingAround: 'JFK airport access options include LIRR + AirTrain, subway + AirTrain, taxi/rideshare — compare per arrival point.',
    stayAreas: TODO,
    safety: TODO,
    budgetNotes: TODO,
    phrases: [],
    researchTodos: ['Recheck JFK terminal food hours; morning options are limited'],
    source: 'JFK food research Dec 24, 2026',
    checkedOn: '2026-12-24',
    recheck: true,
  },
  registryDestination({
    id: "mexico-city", name: "Mexico City", localName: "Ciudad de México", country: "Mexico", countryCode: "MX",
    region: "North America", packId: "mx", lat: 19.4326, lng: -99.1332, languages: ["es"],
    rationale: "A major cultural destination whose altitude, urban transport, and neighborhood safety considerations add preparation diversity.",
    phrases: [{ local: "Hola", romanization: "OH-lah", meaning: "hello" }, { local: "Gracias", romanization: "GRAH-see-ahs", meaning: "thank you" }],
  }),
  registryDestination({
    id: "bogota", name: "Bogotá", localName: "Bogotá", country: "Colombia", countryCode: "CO",
    region: "South America", packId: "co", lat: 4.7109, lng: -74.0721, languages: ["es"],
    rationale: "A major Andean city that adds high-altitude conditions and urban safety considerations.",
    phrases: [{ local: "Hola", romanization: "OH-lah", meaning: "hello" }, { local: "Gracias", romanization: "GRAH-see-ahs", meaning: "thank you" }],
  }),
  registryDestination({
    id: "lima", name: "Lima", localName: "Lima", country: "Peru", countryCode: "PE",
    region: "South America", packId: "pe", lat: -12.0464, lng: -77.0428, languages: ["es"],
    rationale: "A major Pacific gateway for Andean travel, with transport, altitude, and seasonal planning for onward trips.",
    phrases: [{ local: "Hola", romanization: "OH-lah", meaning: "hello" }, { local: "Gracias", romanization: "GRAH-see-ahs", meaning: "thank you" }],
  }),
  registryDestination({
    id: "buenos-aires", name: "Buenos Aires", localName: "Buenos Aires", country: "Argentina", countryCode: "AR",
    region: "South America", packId: "ar", lat: -34.6037, lng: -58.3816, languages: ["es"],
    rationale: "A major cultural destination that adds Southern Hemisphere seasons and payment and currency considerations.",
    phrases: [{ local: "Hola", romanization: "OH-lah", meaning: "hello" }, { local: "Gracias", romanization: "GRAH-see-ahs", meaning: "thank you" }],
  }),
  registryDestination({
    id: "santiago", name: "Santiago", localName: "Santiago", country: "Chile", countryCode: "CL",
    region: "South America", packId: "cl", lat: -33.4489, lng: -70.6693, languages: ["es"],
    rationale: "A Southern Hemisphere gateway with Mediterranean seasons and access to the Andes.",
    phrases: [{ local: "Hola", romanization: "OH-lah", meaning: "hello" }, { local: "Gracias", romanization: "GRAH-see-ahs", meaning: "thank you" }],
  }),
  registryDestination({
    id: "london", name: "London", localName: "London", country: "United Kingdom", countryCode: "GB",
    region: "Europe", packId: "gb", lat: 51.5074, lng: -0.1278, languages: ["en"],
    rationale: "A major global visitor destination with extensive transport options and relatively straightforward preparation.",
    phrases: [{ local: "Hello", romanization: "", meaning: "hello" }, { local: "Thank you", romanization: "", meaning: "thank you" }],
  }),
  registryDestination({
    id: "paris", name: "Paris", localName: "Paris", country: "France", countryCode: "FR",
    region: "Europe", packId: "fr", lat: 48.8566, lng: 2.3522, languages: ["fr"],
    rationale: "A high-volume global destination that adds continental European transport and seasonal diversity.",
    phrases: [{ local: "Bonjour", romanization: "bon-ZHOOR", meaning: "hello" }, { local: "Merci", romanization: "mair-SEE", meaning: "thank you" }],
  }),
  registryDestination({
    id: "rome", name: "Rome", localName: "Roma", country: "Italy", countryCode: "IT",
    region: "Europe", packId: "it", lat: 41.9028, lng: 12.4964, languages: ["it"],
    rationale: "A major heritage destination where summer heat and seasonal visitor demand affect preparation.",
    phrases: [{ local: "Ciao", romanization: "chow", meaning: "hello" }, { local: "Grazie", romanization: "GRAHT-see-eh", meaning: "thank you" }],
  }),
  registryDestination({
    id: "reykjavik", name: "Reykjavik", localName: "Reykjavík", country: "Iceland", countryCode: "IS",
    region: "Europe", packId: "is", lat: 64.1466, lng: -21.9426, languages: ["is", "en"],
    rationale: "An accessible northern destination with pronounced seasonal daylight, weather, and driving considerations.",
    phrases: [{ local: "Halló", romanization: "HAH-loh", meaning: "hello" }, { local: "Takk", romanization: "tahk", meaning: "thank you" }],
  }),
  registryDestination({
    id: "istanbul", name: "Istanbul", localName: "İstanbul", country: "Türkiye", countryCode: "TR",
    region: "Europe", packId: "tr", lat: 41.0082, lng: 28.9784, languages: ["tr"],
    rationale: "A major international crossroads with a complex urban transport network and cultural and linguistic diversity.",
    phrases: [{ local: "Merhaba", romanization: "MAIR-hah-bah", meaning: "hello" }, { local: "Teşekkürler", romanization: "teh-sheh-KOOR-lehr", meaning: "thank you" }],
  }),
  registryDestination({
    id: "moscow", name: "Moscow", localName: "Москва", country: "Russia", countryCode: "RU",
    region: "Europe", packId: "ru", lat: 55.7558, lng: 37.6173, languages: ["ru"],
    rationale: "FLAGGED: Local search, maps, and payment services add source-ecosystem diversity, while travel restrictions and financial access are defining preparation considerations.",
    phrases: [{ local: "Здравствуйте", romanization: "ZDRAH-stvooy-tyeh", meaning: "hello" }, { local: "Спасибо", romanization: "spah-SEE-bah", meaning: "thank you" }],
  }),
  registryDestination({
    id: "dubai", name: "Dubai", localName: "دبي", country: "United Arab Emirates", countryCode: "AE",
    region: "Middle East", packId: "ae", lat: 25.2048, lng: 55.2708, languages: ["ar", "en"],
    rationale: "A major international hub that adds desert heat and a comparatively straightforward transport and visitor infrastructure.",
    phrases: [{ local: "مرحبا", romanization: "mar-HAH-bah", meaning: "hello" }, { local: "شكرا", romanization: "SHOOK-ran", meaning: "thank you" }],
  }),
  registryDestination({
    id: "cairo", name: "Cairo", localName: "القاهرة", country: "Egypt", countryCode: "EG",
    region: "Africa", packId: "eg", lat: 30.0444, lng: 31.2357, languages: ["ar"],
    rationale: "A major global heritage destination with desert heat, a large urban transport system, and substantial visitor volume.",
    phrases: [{ local: "مرحبا", romanization: "mar-HAH-bah", meaning: "hello" }, { local: "شكرا", romanization: "SHOOK-ran", meaning: "thank you" }],
  }),
  registryDestination({
    id: "marrakech", name: "Marrakech", localName: "مراكش", country: "Morocco", countryCode: "MA",
    region: "Africa", packId: "ma", lat: 31.6295, lng: -7.9811, languages: ["ar", "fr"],
    rationale: "A major North African visitor destination that adds seasonal heat, language, and local transport considerations.",
    phrases: [{ local: "مرحبا", romanization: "mar-HAH-bah", meaning: "hello" }, { local: "شكرا", romanization: "SHOOK-ran", meaning: "thank you" }],
  }),
  registryDestination({
    id: "nairobi", name: "Nairobi", localName: "Nairobi", country: "Kenya", countryCode: "KE",
    region: "Africa", packId: "ke", lat: -1.2921, lng: 36.8219, languages: ["en", "sw"],
    rationale: "An East African gateway where mobile money, regional transport, and seasonal wildlife travel add preparation diversity.",
    phrases: [{ local: "Jambo", romanization: "JAHM-boh", meaning: "hello" }, { local: "Asante", romanization: "ah-SAHN-teh", meaning: "thank you" }],
  }),
  registryDestination({
    id: "cape-town", name: "Cape Town", localName: "Cape Town", country: "South Africa", countryCode: "ZA",
    region: "Africa", packId: "za", lat: -33.9249, lng: 18.4241, languages: ["en", "af", "xh"],
    rationale: "A major visitor destination that adds Southern Hemisphere seasons and urban safety planning.",
    phrases: [{ local: "Hello", romanization: "", meaning: "hello" }, { local: "Thank you", romanization: "", meaning: "thank you" }],
  }),
  registryDestination({
    id: "delhi", name: "Delhi", localName: "दिल्ली", country: "India", countryCode: "IN",
    region: "South Asia", packId: "in", lat: 28.7041, lng: 77.1025, languages: ["hi", "en"],
    rationale: "A major global gateway with substantial transport, language, air-quality, and seasonal heat considerations.",
    phrases: [{ local: "नमस्ते", romanization: "nah-mah-STEH", meaning: "hello" }, { local: "धन्यवाद", romanization: "dhahn-yah-VAHD", meaning: "thank you" }],
  }),
  registryDestination({
    id: "kathmandu", name: "Kathmandu", localName: "काठमाडौं", country: "Nepal", countryCode: "NP",
    region: "South Asia", packId: "np", lat: 27.7172, lng: 85.324, languages: ["ne"],
    rationale: "A Himalayan gateway where altitude, trekking seasons, transport, and permits add preparation complexity.",
    phrases: [{ local: "नमस्ते", romanization: "nah-mah-STEH", meaning: "hello" }, { local: "धन्यवाद", romanization: "dhahn-yah-VAHD", meaning: "thank you" }],
  }),
  registryDestination({
    id: "bangkok", name: "Bangkok", localName: "กรุงเทพมหานคร", country: "Thailand", countryCode: "TH",
    region: "Southeast Asia", packId: "th", lat: 13.7563, lng: 100.5018, languages: ["th"],
    rationale: "A high-volume international destination with extensive visitor infrastructure and tropical wet and dry seasons.",
    phrases: [{ local: "สวัสดี", romanization: "sah-wah-DEE", meaning: "hello" }, { local: "ขอบคุณ", romanization: "khop-KHOON", meaning: "thank you" }],
  }),
  registryDestination({
    id: "singapore", name: "Singapore", localName: "Singapore", country: "Singapore", countryCode: "SG",
    region: "Southeast Asia", packId: "sg", lat: 1.3521, lng: 103.8198, languages: ["en", "zh", "ms", "ta"],
    rationale: "A major global hub with accessible public transport and relatively low preparation complexity.",
    phrases: [{ local: "Hello", romanization: "", meaning: "hello" }, { local: "Thank you", romanization: "", meaning: "thank you" }],
  }),
  registryDestination({
    id: "hanoi", name: "Hanoi", localName: "Hà Nội", country: "Vietnam", countryCode: "VN",
    region: "Southeast Asia", packId: "vn", lat: 21.0278, lng: 105.8342, languages: ["vi"],
    rationale: "A major regional destination where language, local transport, and seasonal weather add preparation diversity.",
    phrases: [{ local: "Xin chào", romanization: "sin chow", meaning: "hello" }, { local: "Cảm ơn", romanization: "gahm uhn", meaning: "thank you" }],
  }),
  registryDestination({
    id: "manila", name: "Manila", localName: "Maynila", country: "Philippines", countryCode: "PH",
    region: "Southeast Asia", packId: "ph", lat: 14.5995, lng: 120.9842, languages: ["tl", "en"],
    rationale: "A major island-nation gateway where urban transport and typhoon-season planning add complexity.",
    phrases: [{ local: "Kamusta", romanization: "kah-moos-TAH", meaning: "hello" }, { local: "Salamat", romanization: "sah-LAH-maht", meaning: "thank you" }],
  }),
  registryDestination({
    id: "taipei", name: "Taipei", localName: "臺北", country: "Taiwan", countryCode: "TW",
    region: "East Asia", packId: "tw", lat: 25.033, lng: 121.5654, languages: ["zh-TW"],
    rationale: "An accessible East Asian destination with extensive public transport and seasonal typhoon considerations.",
    phrases: [{ local: "你好", romanization: "nǐ hǎo", meaning: "hello" }, { local: "謝謝", romanization: "xièxie", meaning: "thank you" }],
  }),
  registryDestination({
    id: "beijing", name: "Beijing", localName: "北京", country: "China", countryCode: "CN",
    region: "East Asia", packId: "cn", lat: 39.9042, lng: 116.4074, languages: ["zh-CN"],
    rationale: "A globally significant destination where restricted global services and dominant local maps, search, booking, and payment apps require substantial preparation.",
    phrases: [{ local: "你好", romanization: "nǐ hǎo", meaning: "hello" }, { local: "谢谢", romanization: "xièxie", meaning: "thank you" }],
  }),
  registryDestination({
    id: "shanghai", name: "Shanghai", localName: "上海", country: "China", countryCode: "CN",
    region: "East Asia", packId: "cn", lat: 31.2304, lng: 121.4737, languages: ["zh-CN"],
    rationale: "A major international city that adds a distinct local digital and payment ecosystem and a complex urban transport network.",
    phrases: [{ local: "你好", romanization: "nǐ hǎo", meaning: "hello" }, { local: "谢谢", romanization: "xièxie", meaning: "thank you" }],
  }),
  registryDestination({
    id: "tashkent", name: "Tashkent", localName: "Toshkent", country: "Uzbekistan", countryCode: "UZ",
    region: "Central Asia", packId: "uz", lat: 41.2995, lng: 69.2401, languages: ["uz", "ru"],
    rationale: "A Central Asian gateway where language, regional rail, and seasonal heat add preparation diversity.",
    phrases: [{ local: "Salom", romanization: "sah-LOHM", meaning: "hello" }, { local: "Rahmat", romanization: "rah-MAHT", meaning: "thank you" }],
  }),
  registryDestination({
    id: "sydney", name: "Sydney", localName: "Sydney", country: "Australia", countryCode: "AU",
    region: "Oceania", packId: "au", lat: -33.8688, lng: 151.2093, languages: ["en"],
    rationale: "A major international destination with relatively accessible transport and Southern Hemisphere seasons.",
    phrases: [{ local: "Hello", romanization: "", meaning: "hello" }, { local: "Thank you", romanization: "", meaning: "thank you" }],
  }),
  registryDestination({
    id: "auckland", name: "Auckland", localName: "Tāmaki Makaurau", country: "New Zealand", countryCode: "NZ",
    region: "Oceania", packId: "nz", lat: -36.8485, lng: 174.7633, languages: ["en", "mi"],
    rationale: "A Pacific gateway that adds temperate maritime weather and seasonal outdoor travel.",
    phrases: [{ local: "Kia ora", romanization: "KEE-ah OH-rah", meaning: "hello" }, { local: "Thank you", romanization: "", meaning: "thank you" }],
  }),
  registryDestination({
    id: "vancouver", name: "Vancouver", localName: "Vancouver", country: "Canada", countryCode: "CA",
    region: "North America", packId: "ca", lat: 49.2827, lng: -123.1207, languages: ["en", "fr"],
    rationale: "An accessible Pacific gateway that adds temperate coastal weather and seasonal mountain travel.",
    phrases: [{ local: "Hello", romanization: "", meaning: "hello" }, { local: "Thank you", romanization: "", meaning: "thank you" }],
  }),
  registryDestination({
    id: "havana", name: "Havana", localName: "La Habana", country: "Cuba", countryCode: "CU",
    region: "North America", packId: "cu", lat: 23.1136, lng: -82.3666, languages: ["es"],
    rationale: "FLAGGED: Payment limitations, connectivity, and entry requirements make access and practical preparation defining considerations.",
    phrases: [{ local: "Hola", romanization: "OH-lah", meaning: "hello" }, { local: "Gracias", romanization: "GRAH-see-ahs", meaning: "thank you" }],
  }),
  registryDestination({
    id: "san-jose", name: "San José", localName: "San José", country: "Costa Rica", countryCode: "CR",
    region: "North America", packId: "cr", lat: 9.9281, lng: -84.0907, languages: ["es"],
    rationale: "A Central American gateway that adds tropical wet and dry seasons and access to nature destinations.",
    phrases: [{ local: "Hola", romanization: "OH-lah", meaning: "hello" }, { local: "Gracias", romanization: "GRAH-see-ahs", meaning: "thank you" }],
  }),
  registryDestination({
    id: "panama-city", name: "Panama City", localName: "Ciudad de Panamá", country: "Panama", countryCode: "PA",
    region: "North America", packId: "pa", lat: 8.9824, lng: -79.5199, languages: ["es"],
    rationale: "A major transport hub that adds Central American coverage and a tropical climate.",
    phrases: [{ local: "Hola", romanization: "OH-lah", meaning: "hello" }, { local: "Gracias", romanization: "GRAH-see-ahs", meaning: "thank you" }],
  }),
  registryDestination({
    id: "rio-de-janeiro", name: "Rio de Janeiro", localName: "Rio de Janeiro", country: "Brazil", countryCode: "BR",
    region: "South America", packId: "br", lat: -22.9068, lng: -43.1729, languages: ["pt"],
    rationale: "A globally significant visitor destination with a tropical coastal climate and notable urban safety planning.",
    phrases: [{ local: "Olá", romanization: "oh-LAH", meaning: "hello" }, { local: "Obrigado", romanization: "oh-bree-GAH-doo", meaning: "thank you" }],
  }),
  registryDestination({
    id: "riyadh", name: "Riyadh", localName: "الرياض", country: "Saudi Arabia", countryCode: "SA",
    region: "Middle East", packId: "sa", lat: 24.7136, lng: 46.6753, languages: ["ar"],
    rationale: "An important regional center where entry rules, local customs, transport, and extreme heat add preparation complexity.",
    phrases: [{ local: "مرحبا", romanization: "mar-HAH-bah", meaning: "hello" }, { local: "شكرا", romanization: "SHOOK-ran", meaning: "thank you" }],
  }),
  registryDestination({
    id: "muscat", name: "Muscat", localName: "مسقط", country: "Oman", countryCode: "OM",
    region: "Middle East", packId: "om", lat: 23.588, lng: 58.3829, languages: ["ar"],
    rationale: "Adds Arabian Peninsula coverage and seasonal desert and coastal travel conditions.",
    phrases: [{ local: "مرحبا", romanization: "mar-HAH-bah", meaning: "hello" }, { local: "شكرا", romanization: "SHOOK-ran", meaning: "thank you" }],
  }),
  registryDestination({
    id: "tehran", name: "Tehran", localName: "تهران", country: "Iran", countryCode: "IR",
    region: "Middle East", packId: "ir", lat: 35.6892, lng: 51.389, languages: ["fa"],
    rationale: "FLAGGED: Entry restrictions, payment limitations, connectivity, and safety conditions are defining preparation considerations; local digital services also add ecosystem diversity.",
    phrases: [{ local: "سلام", romanization: "sah-LAHM", meaning: "hello" }, { local: "متشکرم", romanization: "moh-teh-SHAH-keh-rahm", meaning: "thank you" }],
  }),
  registryDestination({
    id: "lagos", name: "Lagos", localName: "Lagos", country: "Nigeria", countryCode: "NG",
    region: "Africa", packId: "ng", lat: 6.5244, lng: 3.3792, languages: ["en"],
    rationale: "FLAGGED: A globally significant African metropolis where entry requirements, transport, and safety conditions require substantial preparation.",
    phrases: [{ local: "Hello", romanization: "", meaning: "hello" }, { local: "Thank you", romanization: "", meaning: "thank you" }],
  }),
  registryDestination({
    id: "accra", name: "Accra", localName: "Accra", country: "Ghana", countryCode: "GH",
    region: "Africa", packId: "gh", lat: 5.6037, lng: -0.187, languages: ["en"],
    rationale: "Adds West African coverage, tropical seasons, and entry and health preparation considerations.",
    phrases: [{ local: "Hello", romanization: "", meaning: "hello" }, { local: "Thank you", romanization: "", meaning: "thank you" }],
  }),
  registryDestination({
    id: "addis-ababa", name: "Addis Ababa", localName: "አዲስ አበባ", country: "Ethiopia", countryCode: "ET",
    region: "Africa", packId: "et", lat: 8.9806, lng: 38.7578, languages: ["am"],
    rationale: "FLAGGED: A major African aviation hub with high-altitude conditions and access and security considerations for onward travel.",
    phrases: [{ local: "ሰላም", romanization: "seh-LAHM", meaning: "hello" }, { local: "አመሰግናለሁ", romanization: "ah-meh-seh-geh-NAH-leh-hoo", meaning: "thank you" }],
  }),
  registryDestination({
    id: "mumbai", name: "Mumbai", localName: "मुंबई", country: "India", countryCode: "IN",
    region: "South Asia", packId: "in", lat: 19.076, lng: 72.8777, languages: ["hi", "en"],
    rationale: "A globally significant city that adds monsoon conditions and a diverse local booking, transport, and payment ecosystem.",
    phrases: [{ local: "नमस्ते", romanization: "nah-mah-STEH", meaning: "hello" }, { local: "धन्यवाद", romanization: "dhahn-yah-VAHD", meaning: "thank you" }],
  }),
  registryDestination({
    id: "colombo", name: "Colombo", localName: "කොළඹ", country: "Sri Lanka", countryCode: "LK",
    region: "South Asia", packId: "lk", lat: 6.9271, lng: 79.8612, languages: ["si", "ta"],
    rationale: "An Indian Ocean gateway that adds tropical monsoon patterns and regional transport planning.",
    phrases: [{ local: "ආයුබෝවන්", romanization: "ah-yoo-BOH-wahn", meaning: "hello" }, { local: "ස්තූතියි", romanization: "stoo-tee-yee", meaning: "thank you" }],
  }),
  registryDestination({
    id: "dhaka", name: "Dhaka", localName: "ঢাকা", country: "Bangladesh", countryCode: "BD",
    region: "South Asia", packId: "bd", lat: 23.8103, lng: 90.4125, languages: ["bn"],
    rationale: "A major South Asian metropolis that adds monsoon conditions and substantial language, transport, and connectivity preparation.",
    phrases: [{ local: "হ্যালো", romanization: "HAH-loh", meaning: "hello" }, { local: "ধন্যবাদ", romanization: "dhon-noh-BAHD", meaning: "thank you" }],
  }),
  registryDestination({
    id: "jakarta", name: "Jakarta", localName: "Jakarta", country: "Indonesia", countryCode: "ID",
    region: "Southeast Asia", packId: "id", lat: -6.2088, lng: 106.8456, languages: ["id"],
    rationale: "A major Southeast Asian metropolis where local ride-hailing and payment apps, traffic, and tropical weather shape preparation.",
    phrases: [{ local: "Halo", romanization: "HAH-loh", meaning: "hello" }, { local: "Terima kasih", romanization: "teh-REE-mah KAH-seeh", meaning: "thank you" }],
  }),
  registryDestination({
    id: "ulaanbaatar", name: "Ulaanbaatar", localName: "Улаанбаатар", country: "Mongolia", countryCode: "MN",
    region: "East Asia", packId: "mn", lat: 47.8864, lng: 106.9057, languages: ["mn"],
    rationale: "Adds a continental climate with extreme winters and substantial transport planning for travel beyond the city.",
    phrases: [{ local: "Сайн байна уу", romanization: "sine BY-nah oo", meaning: "hello" }, { local: "Баярлалаа", romanization: "bah-yahr-lah-LAH", meaning: "thank you" }],
  }),
  registryDestination({
    id: "pyongyang", name: "Pyongyang", localName: "평양", country: "North Korea", countryCode: "KP",
    region: "East Asia", packId: "kp", lat: 39.0392, lng: 125.7625, languages: ["ko"],
    rationale: "FLAGGED: Severe entry restrictions, limited independent movement, and tightly constrained connectivity make access a defining preparation consideration.",
    phrases: [{ local: "안녕하세요", romanization: "annyeonghaseyo", meaning: "hello" }, { local: "감사합니다", romanization: "gamsahamnida", meaning: "thank you" }],
  }),
  registryDestination({
    id: "almaty", name: "Almaty", localName: "Алматы", country: "Kazakhstan", countryCode: "KZ",
    region: "Central Asia", packId: "kz", lat: 43.222, lng: 76.8512, languages: ["kk", "ru"],
    rationale: "Adds Central Asian coverage, continental seasons, mountain access, and a mix of local and regional digital services.",
    phrases: [{ local: "Сәлем", romanization: "sälem", meaning: "hello (Kazakh)" }, { local: "Рақмет", romanization: "raqmet", meaning: "thank you (Kazakh)" }],
  }),
  registryDestination({
    id: "bishkek", name: "Bishkek", localName: "Бишкек", country: "Kyrgyzstan", countryCode: "KG",
    region: "Central Asia", packId: "kg", lat: 42.8746, lng: 74.5698, languages: ["ky", "ru"],
    rationale: "Adds mountain travel, continental seasons, and transport planning beyond major urban routes.",
    phrases: [{ local: "Салам", romanization: "sah-LAHM", meaning: "hello" }, { local: "Рахмат", romanization: "rah-MAHT", meaning: "thank you" }],
  }),
  registryDestination({
    id: "suva", name: "Suva", localName: "Suva", country: "Fiji", countryCode: "FJ",
    region: "Oceania", packId: "fj", lat: -18.1248, lng: 178.4501, languages: ["en", "fj"],
    rationale: "Adds Pacific island coverage, tropical cyclone-season considerations, and inter-island transport planning.",
    phrases: [{ local: "Bula", romanization: "BOO-lah", meaning: "hello" }, { local: "Vinaka", romanization: "vee-NAH-kah", meaning: "thank you" }],
  }),
]

/** Registry identity/rationale merged with researched content
 * (content.ts, migration 0019). */
export const DESTINATIONS: Destination[] = REGISTRY_DESTINATIONS.map(
  (d) => ({ ...d, ...DESTINATION_CONTENT[d.id] }),
)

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
    { label: 'Entry/visa rules verified for your passport (dated, primary source)', category: 'entry' },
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
}

export function filterDestinations(
  destinations: Destination[],
  filter: DestinationFilter,
): Destination[] {
  const q = filter.query.trim().toLowerCase()
  return destinations.filter((d) => {
    if (filter.region && d.region !== filter.region) return false
    if (filter.status && d.status !== filter.status) return false
    if (!q) return true
    return [d.name, d.localName, d.country, d.region, d.summary, d.rationale]
      .join(' ')
      .toLowerCase()
      .includes(q)
  })
}
