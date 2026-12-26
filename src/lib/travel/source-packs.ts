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
]

export function sourcePackById(id: string): SourcePack | null {
  return SOURCE_PACKS.find((pack) => pack.id === id) ?? null
}
