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

export const DESTINATIONS: Destination[] = [
  {
    id: 'hong-kong',
    name: 'Hong Kong',
    localName: '香港',
    country: 'Hong Kong',
    countryCode: 'HK',
    region: 'East Asia',
    status: 'researching',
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
    return [d.name, d.localName, d.country, d.region, d.summary]
      .join(' ')
      .toLowerCase()
      .includes(q)
  })
}
