/**
 * Country source packs: the scalability core. A new country is a
 * new pack (sources locals actually use, language, map provider,
 * datum, payment/transport practicalities), not new code paths.
 * Rows also live in `travel_source_packs` (migration 0013 seeds
 * these two); the DB is the prod source of truth, this registry is
 * the dev fallback and the seed's mirror — a test keeps ids in
 * sync. Social discovery is leads, not vetted facts: provenance
 * (source/language/date/access) is recorded per knowledge entry.
 */

export interface PackSource {
  name: string
  localName?: string
  kind: 'maps' | 'food' | 'social' | 'booking' | 'rail' | 'search' | 'payments' | 'transit'
  language: string
  note: string
}

export interface SourcePack {
  id: string
  countryCode: string
  country: string
  languages: string[]
  mapProviderId: string
  datum: 'wgs84' | 'gcj02' | 'bd09'
  sources: PackSource[]
  practicalities: string[]
}

export const SOURCE_PACKS: SourcePack[] = [
  {
    id: 'us',
    countryCode: 'US',
    country: 'United States',
    languages: ['en'],
    mapProviderId: 'osm',
    datum: 'wgs84',
    sources: [
      {
        name: 'OpenStreetMap / MapLibre',
        kind: 'maps',
        language: 'en',
        note: 'Keyless default embed + deep links; WGS-84 native.',
      },
      {
        name: 'Airline / airport official pages',
        kind: 'booking',
        language: 'en',
        note: 'Primary source for terminals, check-in, status; aggregators are leads.',
      },
      {
        name: 'Local transit agency',
        kind: 'transit',
        language: 'en',
        note: 'Per-city (e.g. MTA for LIRR + AirTrain); check service alerts day-of.',
      },
    ],
    practicalities: [
      'Airport transport rule: Uber from home, LIRR + AirTrain from office.',
      'Recheck terminal food hours before relying — morning departures rule out late-opening options.',
    ],
  },
  {
    id: 'cn',
    countryCode: 'CN',
    country: 'China',
    languages: ['zh-CN'],
    mapProviderId: 'amap',
    datum: 'gcj02',
    sources: [
      {
        name: 'Amap',
        localName: '高德地图',
        kind: 'maps',
        language: 'zh-CN',
        note: 'Primary map/navigation; GCJ-02 coordinates — convert from canonical WGS-84, never plot raw.',
      },
      {
        name: 'Baidu Maps',
        localName: '百度地图',
        kind: 'maps',
        language: 'zh-CN',
        note: 'Alternative map; BD-09 datum (offset again from GCJ-02). Developer signup expects Chinese mobile/company verification.',
      },
      {
        name: 'Dianping',
        localName: '大众点评',
        kind: 'food',
        language: 'zh-CN',
        note: 'Restaurant reviews/queues; login wall possible — owner logs in himself if auth blocks research.',
      },
      {
        name: 'Xiaohongshu',
        localName: '小红书',
        kind: 'social',
        language: 'zh-CN',
        note: 'Local discovery/social proof. Leads only — cross-check hours/prices against primary listings, date everything.',
      },
      {
        name: 'Ctrip',
        localName: '携程',
        kind: 'booking',
        language: 'zh-CN',
        note: 'Domestic flights/hotels/trains.',
      },
      {
        name: 'Fliggy',
        localName: '飞猪',
        kind: 'booking',
        language: 'zh-CN',
        note: 'Domestic flights/hotels, Alibaba ecosystem.',
      },
      {
        name: '12306',
        kind: 'rail',
        language: 'zh-CN',
        note: 'Official rail booking; real-name ticketing.',
      },
      {
        name: 'Baidu search',
        localName: '百度',
        kind: 'search',
        language: 'zh-CN',
        note: 'Local-language search via cloud browser (verified working logged-out Dec 24, 2026).',
      },
      {
        name: 'WeChat / Alipay mini-programs',
        localName: '微信 / 支付宝',
        kind: 'payments',
        language: 'zh-CN',
        note: 'Tickets, queues, transit codes; foreign-card binding for Alipay/WeChat Pay.',
      },
    ],
    practicalities: [
      'Google Maps/search unusable; plan on Amap + Baidu, GCJ-02/BD-09 conversion mandatory.',
      'Payment: bind foreign card in Alipay/WeChat Pay before arrival; cash increasingly awkward.',
      'eSIM/VPN reality and real-name ticketing (rail, attractions) — verify per trip, dated.',
      'Metro apps are per-city; addresses kept in local script + romanization for taxi drivers.',
      'Research in Chinese via cloud browser; owner logs into his own accounts if a login wall blocks.',
    ],
  },
  {
    id: 'jp',
    countryCode: 'JP',
    country: 'Japan',
    languages: ['ja'],
    mapProviderId: 'osm',
    datum: 'wgs84',
    sources: [
      {
        name: 'Tabelog',
        localName: '食べログ',
        kind: 'food',
        language: 'ja',
        note: 'Restaurant rankings/reviews locals use; research in Japanese.',
      },
      {
        name: 'NAVITIME',
        kind: 'transit',
        language: 'ja',
        note: 'Transit routing; verify current app/plan before relying.',
      },
      {
        name: 'Jalan',
        localName: 'じゃらん',
        kind: 'booking',
        language: 'ja',
        note: 'Domestic hotels/ryokan and activities.',
      },
    ],
    practicalities: [
      'Structure seed — practicalities are research TODOs, verify dated.',
      'Research in Japanese via cloud browser; social = leads, cross-check primary listings.',
    ],
  },
  {
    id: 'kr',
    countryCode: 'KR',
    country: 'South Korea',
    languages: ['ko'],
    mapProviderId: 'naver',
    datum: 'wgs84',
    sources: [
      {
        name: 'Naver Map',
        localName: '네이버지도',
        kind: 'maps',
        language: 'ko',
        note: 'Primary navigation; Google Maps limited in Korea (verify).',
      },
      {
        name: 'KakaoMap',
        localName: '카카오맵',
        kind: 'maps',
        language: 'ko',
        note: 'Alternative navigation/transit.',
      },
      {
        name: 'CatchTable',
        localName: '캐치테이블',
        kind: 'food',
        language: 'ko',
        note: 'Restaurant reservations/queues.',
      },
      {
        name: 'Naver search',
        localName: '네이버',
        kind: 'search',
        language: 'ko',
        note: 'Local-language search via cloud browser.',
      },
    ],
    practicalities: [
      'Structure seed — practicalities are research TODOs, verify dated.',
      'Research in Korean via cloud browser; owner logs in himself if auth blocks.',
    ],
  },
  {
    id: 'hk',
    countryCode: 'HK',
    country: 'Hong Kong',
    languages: ['zh-HK', 'en'],
    mapProviderId: 'osm',
    datum: 'wgs84',
    sources: [
      {
        name: 'OpenRice',
        kind: 'food',
        language: 'zh-HK',
        note: 'Restaurant reviews; re-verify prices/hours (Dec 2026 shortlist).',
      },
      {
        name: 'MTR',
        localName: '港鐵',
        kind: 'transit',
        language: 'zh-HK',
        note: 'Metro network; verify fares/service before relying.',
      },
      {
        name: 'Octopus',
        localName: '八達通',
        kind: 'payments',
        language: 'zh-HK',
        note: 'Transit/payment card; verify tourist options dated.',
      },
    ],
    practicalities: [
      'HK cafe shortlist researched Dec 12, 2026 — recheck before relying.',
      'Entry/payment/connectivity practicalities are research TODOs.',
    ],
  },
  {
    id: 'pt',
    countryCode: 'PT',
    country: 'Portugal',
    languages: ['pt'],
    mapProviderId: 'osm',
    datum: 'wgs84',
    sources: [
      {
        name: 'CP (Comboios de Portugal)',
        kind: 'rail',
        language: 'pt',
        note: 'National rail; verify schedules/fares primary.',
      },
      {
        name: 'Local transit (Metro/Carris)',
        kind: 'transit',
        language: 'pt',
        note: 'Lisbon metro/bus/tram; verify passes dated.',
      },
    ],
    practicalities: ['Structure seed — practicalities are research TODOs, verify dated.'],
  },
  {
    id: 'mx',
    countryCode: 'MX',
    country: 'Mexico',
    languages: ['es'],
    mapProviderId: 'osm',
    datum: 'wgs84',
    sources: [
      {
        name: 'Local transit / ADO',
        kind: 'transit',
        language: 'es',
        note: 'Intercity bus + local transport; verify primary, dated.',
      },
    ],
    practicalities: [
      'Structure seed — safety verification is the gating research item, current and primary-sourced.',
    ],
  },
  {
    id: 'kz',
    countryCode: 'KZ',
    country: 'Kazakhstan',
    languages: ['kk', 'ru'],
    mapProviderId: 'osm',
    datum: 'wgs84',
    sources: [
      {
        name: '2GIS',
        kind: 'maps',
        language: 'ru',
        note: 'Local maps/navigation; verify coverage.',
      },
      {
        name: 'Kaspi',
        kind: 'payments',
        language: 'ru',
        note: 'Payments ecosystem; verify foreigner access dated.',
      },
    ],
    practicalities: ['Structure seed — practicalities are research TODOs, verify dated.'],
  },
]

export function sourcePackById(id: string): SourcePack | null {
  return SOURCE_PACKS.find((pack) => pack.id === id) ?? null
}
