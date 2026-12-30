import { PACK_CONTENT } from './content'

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


/**
 * Objective-registry structure pack: local sources named from
 * the country ecosystem, explicitly unverified until researched
 * in the local language. Practicalities are research TODOs.
 */
function structurePack(input: {
  id: string
  countryCode: string
  country: string
  languages: string[]
  mapProviderId: string
  sources: PackSource[]
}): SourcePack {
  return {
    ...input,
    datum: 'wgs84',
    practicalities: [
      'Structure seed — practicalities are research TODOs, verify dated.',
      `Research in ${input.languages.join(', ')} via cloud browser; social = leads, cross-check primary listings.`,
      ...(['ru', 'ir', 'kp'].includes(input.id)
        ? [
            'FLAGGED: entry legality, sanctions/payment, and safety verification gating — ecosystem coverage only, not a recommendation.',
          ]
        : []),
    ],
  }
}

const REGISTRY_PACKS: SourcePack[] = [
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
      'JFK airport access: LIRR + AirTrain, subway + AirTrain, taxi/rideshare — compare per arrival point.',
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
  structurePack({
    id: "ca", countryCode: "CA", country: "Canada", languages: ["en", "fr"], mapProviderId: "osm",
    sources: [
      { name: "Local transit agency", kind: "transit", language: "en", note: "Per-city official transit; verify fares/service primary. Unverified structure seed — confirm current local standard before relying." },
      { name: "Official tourism + parks", kind: "search", language: "en", note: "Primary source for entry/park rules; aggregators are leads. Unverified structure seed — confirm current local standard before relying." },
    ],
  }),
  structurePack({
    id: "co", countryCode: "CO", country: "Colombia", languages: ["es"], mapProviderId: "osm",
    sources: [
      { name: "TransMilenio / local transit", kind: "transit", language: "es", note: "Bogotá transit; verify cards/routes primary. Unverified structure seed — confirm current local standard before relying." },
      { name: "Official tourism (ProColombia)", kind: "search", language: "es", note: "Primary entry/safety guidance; verify dated. Unverified structure seed — confirm current local standard before relying." },
    ],
  }),
  structurePack({
    id: "pe", countryCode: "PE", country: "Peru", languages: ["es"], mapProviderId: "osm",
    sources: [
      { name: "Metropolitano / local transit", kind: "transit", language: "es", note: "Lima transit; verify primary. Unverified structure seed — confirm current local standard before relying." },
      { name: "Official tourism (PromPerú)", kind: "search", language: "es", note: "Primary guidance; verify dated. Unverified structure seed — confirm current local standard before relying." },
    ],
  }),
  structurePack({
    id: "ar", countryCode: "AR", country: "Argentina", languages: ["es"], mapProviderId: "osm",
    sources: [
      { name: "SUBE / local transit", kind: "transit", language: "es", note: "Transit card system; verify foreigner purchase dated. Unverified structure seed — confirm current local standard before relying." },
      { name: "Official tourism", kind: "search", language: "es", note: "Primary guidance; currency rules change — verify dated. Unverified structure seed — confirm current local standard before relying." },
    ],
  }),
  structurePack({
    id: "cl", countryCode: "CL", country: "Chile", languages: ["es"], mapProviderId: "osm",
    sources: [
      { name: "Metro de Santiago / Red", kind: "transit", language: "es", note: "Metro/bus; verify bip! card rules primary. Unverified structure seed — confirm current local standard before relying." },
      { name: "Official tourism (Sernatur)", kind: "search", language: "es", note: "Primary guidance; verify dated. Unverified structure seed — confirm current local standard before relying." },
    ],
  }),
  structurePack({
    id: "gb", countryCode: "GB", country: "United Kingdom", languages: ["en"], mapProviderId: "osm",
    sources: [
      { name: "TfL", kind: "transit", language: "en", note: "London transit; verify contactless caps primary. Unverified structure seed — confirm current local standard before relying." },
      { name: "GOV.UK", kind: "search", language: "en", note: "Primary entry/ETA rules; verify dated. Unverified structure seed — confirm current local standard before relying." },
    ],
  }),
  structurePack({
    id: "fr", countryCode: "FR", country: "France", languages: ["fr"], mapProviderId: "osm",
    sources: [
      { name: "RATP / Île-de-France Mobilités", kind: "transit", language: "fr", note: "Paris transit passes; verify primary in French. Unverified structure seed — confirm current local standard before relying." },
      { name: "SNCF Connect", kind: "rail", language: "fr", note: "National rail booking; verify primary. Unverified structure seed — confirm current local standard before relying." },
    ],
  }),
  structurePack({
    id: "it", countryCode: "IT", country: "Italy", languages: ["it"], mapProviderId: "osm",
    sources: [
      { name: "ATAC / local transit", kind: "transit", language: "it", note: "Rome transit; verify primary in Italian. Unverified structure seed — confirm current local standard before relying." },
      { name: "Trenitalia / Italo", kind: "rail", language: "it", note: "Rail booking; verify primary. Unverified structure seed — confirm current local standard before relying." },
    ],
  }),
  structurePack({
    id: "is", countryCode: "IS", country: "Iceland", languages: ["is", "en"], mapProviderId: "osm",
    sources: [
      { name: "Strætó", kind: "transit", language: "is", note: "Bus network; verify primary. Unverified structure seed — confirm current local standard before relying." },
      { name: "Road.is / SafeTravel", kind: "search", language: "en", note: "Official road/weather safety; check before driving. Unverified structure seed — confirm current local standard before relying." },
    ],
  }),
  structurePack({
    id: "tr", countryCode: "TR", country: "Türkiye", languages: ["tr"], mapProviderId: "osm",
    sources: [
      { name: "Istanbulkart / Metro İstanbul", kind: "transit", language: "tr", note: "Transit card; verify foreigner pricing dated. Unverified structure seed — confirm current local standard before relying." },
      { name: "TCDD", kind: "rail", language: "tr", note: "National rail; verify primary. Unverified structure seed — confirm current local standard before relying." },
    ],
  }),
  structurePack({
    id: "ae", countryCode: "AE", country: "United Arab Emirates", languages: ["ar", "en"], mapProviderId: "osm",
    sources: [
      { name: "RTA Dubai", kind: "transit", language: "ar", note: "Metro/tram/Nol card; verify primary. Unverified structure seed — confirm current local standard before relying." },
      { name: "Official tourism (Visit Dubai)", kind: "search", language: "en", note: "Primary rules/etiquette; verify dated. Unverified structure seed — confirm current local standard before relying." },
    ],
  }),
  structurePack({
    id: "eg", countryCode: "EG", country: "Egypt", languages: ["ar"], mapProviderId: "osm",
    sources: [
      { name: "Cairo Metro", kind: "transit", language: "ar", note: "Metro lines/tickets; verify primary. Unverified structure seed — confirm current local standard before relying." },
      { name: "Official e-visa portal", kind: "booking", language: "en", note: "Primary visa channel; verify exact official domain before paying. Unverified structure seed — confirm current local standard before relying." },
    ],
  }),
  structurePack({
    id: "ma", countryCode: "MA", country: "Morocco", languages: ["ar", "fr"], mapProviderId: "osm",
    sources: [
      { name: "ONCF", kind: "rail", language: "fr", note: "National rail; verify primary in French. Unverified structure seed — confirm current local standard before relying." },
      { name: "Local transit / grand taxi norms", kind: "transit", language: "ar", note: "Verify current norms locally; structure seed only. Unverified structure seed — confirm current local standard before relying." },
    ],
  }),
  structurePack({
    id: "ke", countryCode: "KE", country: "Kenya", languages: ["en", "sw"], mapProviderId: "osm",
    sources: [
      { name: "M-Pesa", kind: "payments", language: "en", note: "Mobile money ecosystem; verify foreigner access dated. Unverified structure seed — confirm current local standard before relying." },
      { name: "Official eTA portal", kind: "booking", language: "en", note: "Primary entry channel; verify exact official domain. Unverified structure seed — confirm current local standard before relying." },
    ],
  }),
  structurePack({
    id: "za", countryCode: "ZA", country: "South Africa", languages: ["en"], mapProviderId: "osm",
    sources: [
      { name: "MyCiTi", kind: "transit", language: "en", note: "Cape Town bus rapid transit; verify primary. Unverified structure seed — confirm current local standard before relying." },
      { name: "Official tourism", kind: "search", language: "en", note: "Primary guidance; safety dated. Unverified structure seed — confirm current local standard before relying." },
    ],
  }),
  structurePack({
    id: "in", countryCode: "IN", country: "India", languages: ["hi", "en"], mapProviderId: "osm",
    sources: [
      { name: "IRCTC", kind: "rail", language: "en", note: "Official rail booking; foreigner quota/payment verify dated. Unverified structure seed — confirm current local standard before relying." },
      { name: "UPI apps", kind: "payments", language: "en", note: "Payment ecosystem; verify foreigner access dated. Unverified structure seed — confirm current local standard before relying." },
      { name: "Official e-visa portal", kind: "booking", language: "en", note: "Primary visa channel; verify exact official domain. Unverified structure seed — confirm current local standard before relying." },
    ],
  }),
  structurePack({
    id: "np", countryCode: "NP", country: "Nepal", languages: ["ne"], mapProviderId: "osm",
    sources: [
      { name: "Official immigration / visa on arrival", kind: "booking", language: "en", note: "Primary entry rules; verify dated. Unverified structure seed — confirm current local standard before relying." },
      { name: "Trekking permit authorities", kind: "search", language: "en", note: "TIMS/permits; verify current rules primary. Unverified structure seed — confirm current local standard before relying." },
    ],
  }),
  structurePack({
    id: "th", countryCode: "TH", country: "Thailand", languages: ["th"], mapProviderId: "osm",
    sources: [
      { name: "BTS / MRT", kind: "transit", language: "th", note: "Bangkok rail transit cards; verify primary. Unverified structure seed — confirm current local standard before relying." },
      { name: "Grab", kind: "transit", language: "th", note: "Ride/food ecosystem; verify current status. Unverified structure seed — confirm current local standard before relying." },
      { name: "Wongnai", kind: "food", language: "th", note: "Local restaurant reviews in Thai; leads, cross-check. Unverified structure seed — confirm current local standard before relying." },
    ],
  }),
  structurePack({
    id: "sg", countryCode: "SG", country: "Singapore", languages: ["en"], mapProviderId: "osm",
    sources: [
      { name: "LTA / SimplyGo", kind: "transit", language: "en", note: "Transit payment; verify primary. Unverified structure seed — confirm current local standard before relying." },
      { name: "Official tourism (Visit Singapore)", kind: "search", language: "en", note: "Primary rules; verify dated. Unverified structure seed — confirm current local standard before relying." },
    ],
  }),
  structurePack({
    id: "id", countryCode: "ID", country: "Indonesia", languages: ["id"], mapProviderId: "osm",
    sources: [
      { name: "Gojek / Grab", kind: "transit", language: "id", note: "Ride/food ecosystems; verify coverage/status. Unverified structure seed — confirm current local standard before relying." },
      { name: "Official immigration", kind: "booking", language: "id", note: "Visa/levy rules; verify exact official domain, dated. Unverified structure seed — confirm current local standard before relying." },
    ],
  }),
  structurePack({
    id: "vn", countryCode: "VN", country: "Vietnam", languages: ["vi"], mapProviderId: "osm",
    sources: [
      { name: "Grab", kind: "transit", language: "vi", note: "Ride/food ecosystem; verify status. Unverified structure seed — confirm current local standard before relying." },
      { name: "Official e-visa portal", kind: "booking", language: "en", note: "Primary visa channel; verify exact official domain. Unverified structure seed — confirm current local standard before relying." },
      { name: "Foody / local food search", kind: "food", language: "vi", note: "Local reviews in Vietnamese; leads, cross-check. Unverified structure seed — confirm current local standard before relying." },
    ],
  }),
  structurePack({
    id: "ph", countryCode: "PH", country: "Philippines", languages: ["tl", "en"], mapProviderId: "osm",
    sources: [
      { name: "GCash", kind: "payments", language: "en", note: "E-wallet ecosystem; verify foreigner access dated. Unverified structure seed — confirm current local standard before relying." },
      { name: "Grab", kind: "transit", language: "en", note: "Ride/food ecosystem; verify status. Unverified structure seed — confirm current local standard before relying." },
    ],
  }),
  structurePack({
    id: "tw", countryCode: "TW", country: "Taiwan", languages: ["zh-TW"], mapProviderId: "osm",
    sources: [
      { name: "EasyCard", kind: "payments", language: "zh-TW", note: "Transit/payment card; verify tourist options dated. Unverified structure seed — confirm current local standard before relying." },
      { name: "Taiwan Railways / THSR", kind: "rail", language: "zh-TW", note: "Rail booking; verify primary in Chinese. Unverified structure seed — confirm current local standard before relying." },
      { name: "iPeen / local food search", kind: "food", language: "zh-TW", note: "Local reviews in Chinese; leads, cross-check. Unverified structure seed — confirm current local standard before relying." },
    ],
  }),
  structurePack({
    id: "uz", countryCode: "UZ", country: "Uzbekistan", languages: ["uz", "ru"], mapProviderId: "osm",
    sources: [
      { name: "Yandex Go / Yandex Maps", kind: "maps", language: "ru", note: "Local ecosystem apps; verify coverage/status dated. Unverified structure seed — confirm current local standard before relying." },
      { name: "Uzbekistan Railways", kind: "rail", language: "uz", note: "Rail booking; verify primary. Unverified structure seed — confirm current local standard before relying." },
    ],
  }),
  structurePack({
    id: "au", countryCode: "AU", country: "Australia", languages: ["en"], mapProviderId: "osm",
    sources: [
      { name: "Opal / local transit", kind: "transit", language: "en", note: "Sydney transit payment; verify primary. Unverified structure seed — confirm current local standard before relying." },
      { name: "Home Affairs (ETA)", kind: "booking", language: "en", note: "Primary entry rules; verify dated. Unverified structure seed — confirm current local standard before relying." },
    ],
  }),
  structurePack({
    id: "nz", countryCode: "NZ", country: "New Zealand", languages: ["en", "mi"], mapProviderId: "osm",
    sources: [
      { name: "AT HOP / local transit", kind: "transit", language: "en", note: "Auckland transit; verify primary. Unverified structure seed — confirm current local standard before relying." },
      { name: "Immigration NZ (NZeTA)", kind: "booking", language: "en", note: "Primary entry + biosecurity rules; verify dated. Unverified structure seed — confirm current local standard before relying." },
    ],
  }),
  structurePack({
    id: "ru", countryCode: "RU", country: "Russia", languages: ["ru"], mapProviderId: "yandex",
    sources: [
      { name: "Yandex Maps", kind: "maps", language: "ru", note: "Primary local map ecosystem; SDK/key eligibility in map PR docs. Unverified structure seed — confirm current local standard before relying." },
      { name: "Yandex search", kind: "search", language: "ru", note: "Local-language search; Google ecosystem not assumed. Unverified structure seed — confirm current local standard before relying." },
      { name: "2GIS", kind: "maps", language: "ru", note: "Local maps/navigation; verify coverage. Unverified structure seed — confirm current local standard before relying." },
    ],
  }),
  structurePack({
    id: "cu", countryCode: "CU", country: "Cuba", languages: ["es"], mapProviderId: "osm",
    sources: [
      { name: "Official immigration / entry guidance", kind: "search", language: "es", note: "Primary entry rules for Cuba; verify exact official channel, dated. Unverified structure seed — confirm current local standard before relying." },
      { name: "Local transit / transport norms", kind: "transit", language: "es", note: "City transport systems and payment norms; verify primary, dated. Unverified structure seed — confirm current local standard before relying." },
    ],
  }),
  structurePack({
    id: "cr", countryCode: "CR", country: "Costa Rica", languages: ["es"], mapProviderId: "osm",
    sources: [
      { name: "Official immigration / entry guidance", kind: "search", language: "es", note: "Primary entry rules for Costa Rica; verify exact official channel, dated. Unverified structure seed — confirm current local standard before relying." },
      { name: "Local transit / transport norms", kind: "transit", language: "es", note: "City transport systems and payment norms; verify primary, dated. Unverified structure seed — confirm current local standard before relying." },
    ],
  }),
  structurePack({
    id: "pa", countryCode: "PA", country: "Panama", languages: ["es"], mapProviderId: "osm",
    sources: [
      { name: "Official immigration / entry guidance", kind: "search", language: "es", note: "Primary entry rules for Panama; verify exact official channel, dated. Unverified structure seed — confirm current local standard before relying." },
      { name: "Local transit / transport norms", kind: "transit", language: "es", note: "City transport systems and payment norms; verify primary, dated. Unverified structure seed — confirm current local standard before relying." },
    ],
  }),
  structurePack({
    id: "br", countryCode: "BR", country: "Brazil", languages: ["pt"], mapProviderId: "osm",
    sources: [
      { name: "Official immigration / entry guidance", kind: "search", language: "pt", note: "Primary entry rules for Brazil; verify exact official channel, dated. Unverified structure seed — confirm current local standard before relying." },
      { name: "Local transit / transport norms", kind: "transit", language: "pt", note: "City transport systems and payment norms; verify primary, dated. Unverified structure seed — confirm current local standard before relying." },
    ],
  }),
  structurePack({
    id: "sa", countryCode: "SA", country: "Saudi Arabia", languages: ["ar"], mapProviderId: "osm",
    sources: [
      { name: "Official immigration / entry guidance", kind: "search", language: "ar", note: "Primary entry rules for Saudi Arabia; verify exact official channel, dated. Unverified structure seed — confirm current local standard before relying." },
      { name: "Local transit / transport norms", kind: "transit", language: "ar", note: "City transport systems and payment norms; verify primary, dated. Unverified structure seed — confirm current local standard before relying." },
    ],
  }),
  structurePack({
    id: "om", countryCode: "OM", country: "Oman", languages: ["ar"], mapProviderId: "osm",
    sources: [
      { name: "Official immigration / entry guidance", kind: "search", language: "ar", note: "Primary entry rules for Oman; verify exact official channel, dated. Unverified structure seed — confirm current local standard before relying." },
      { name: "Local transit / transport norms", kind: "transit", language: "ar", note: "City transport systems and payment norms; verify primary, dated. Unverified structure seed — confirm current local standard before relying." },
    ],
  }),
  structurePack({
    id: "ir", countryCode: "IR", country: "Iran", languages: ["fa"], mapProviderId: "osm",
    sources: [
      { name: "Official immigration / entry guidance", kind: "search", language: "fa", note: "Primary entry rules for Iran; verify exact official channel, dated. Unverified structure seed — confirm current local standard before relying." },
      { name: "Local transit / transport norms", kind: "transit", language: "fa", note: "City transport systems and payment norms; verify primary, dated. Unverified structure seed — confirm current local standard before relying." },
    ],
  }),
  structurePack({
    id: "ng", countryCode: "NG", country: "Nigeria", languages: ["en"], mapProviderId: "osm",
    sources: [
      { name: "Official immigration / entry guidance", kind: "search", language: "en", note: "Primary entry rules for Nigeria; verify exact official channel, dated. Unverified structure seed — confirm current local standard before relying." },
      { name: "Local transit / transport norms", kind: "transit", language: "en", note: "City transport systems and payment norms; verify primary, dated. Unverified structure seed — confirm current local standard before relying." },
    ],
  }),
  structurePack({
    id: "gh", countryCode: "GH", country: "Ghana", languages: ["en"], mapProviderId: "osm",
    sources: [
      { name: "Official immigration / entry guidance", kind: "search", language: "en", note: "Primary entry rules for Ghana; verify exact official channel, dated. Unverified structure seed — confirm current local standard before relying." },
      { name: "Local transit / transport norms", kind: "transit", language: "en", note: "City transport systems and payment norms; verify primary, dated. Unverified structure seed — confirm current local standard before relying." },
    ],
  }),
  structurePack({
    id: "et", countryCode: "ET", country: "Ethiopia", languages: ["am"], mapProviderId: "osm",
    sources: [
      { name: "Official immigration / entry guidance", kind: "search", language: "am", note: "Primary entry rules for Ethiopia; verify exact official channel, dated. Unverified structure seed — confirm current local standard before relying." },
      { name: "Local transit / transport norms", kind: "transit", language: "am", note: "City transport systems and payment norms; verify primary, dated. Unverified structure seed — confirm current local standard before relying." },
    ],
  }),
  structurePack({
    id: "lk", countryCode: "LK", country: "Sri Lanka", languages: ["si", "ta"], mapProviderId: "osm",
    sources: [
      { name: "Official immigration / entry guidance", kind: "search", language: "si", note: "Primary entry rules for Sri Lanka; verify exact official channel, dated. Unverified structure seed — confirm current local standard before relying." },
      { name: "Local transit / transport norms", kind: "transit", language: "si", note: "City transport systems and payment norms; verify primary, dated. Unverified structure seed — confirm current local standard before relying." },
    ],
  }),
  structurePack({
    id: "bd", countryCode: "BD", country: "Bangladesh", languages: ["bn"], mapProviderId: "osm",
    sources: [
      { name: "Official immigration / entry guidance", kind: "search", language: "bn", note: "Primary entry rules for Bangladesh; verify exact official channel, dated. Unverified structure seed — confirm current local standard before relying." },
      { name: "Local transit / transport norms", kind: "transit", language: "bn", note: "City transport systems and payment norms; verify primary, dated. Unverified structure seed — confirm current local standard before relying." },
    ],
  }),
  structurePack({
    id: "mn", countryCode: "MN", country: "Mongolia", languages: ["mn"], mapProviderId: "osm",
    sources: [
      { name: "Official immigration / entry guidance", kind: "search", language: "mn", note: "Primary entry rules for Mongolia; verify exact official channel, dated. Unverified structure seed — confirm current local standard before relying." },
      { name: "Local transit / transport norms", kind: "transit", language: "mn", note: "City transport systems and payment norms; verify primary, dated. Unverified structure seed — confirm current local standard before relying." },
    ],
  }),
  structurePack({
    id: "kp", countryCode: "KP", country: "North Korea", languages: ["ko"], mapProviderId: "osm",
    sources: [
      { name: "Official immigration / entry guidance", kind: "search", language: "ko", note: "Primary entry rules for North Korea; verify exact official channel, dated. Unverified structure seed — confirm current local standard before relying." },
      { name: "Local transit / transport norms", kind: "transit", language: "ko", note: "City transport systems and payment norms; verify primary, dated. Unverified structure seed — confirm current local standard before relying." },
    ],
  }),
  structurePack({
    id: "kg", countryCode: "KG", country: "Kyrgyzstan", languages: ["ky", "ru"], mapProviderId: "osm",
    sources: [
      { name: "Official immigration / entry guidance", kind: "search", language: "ky", note: "Primary entry rules for Kyrgyzstan; verify exact official channel, dated. Unverified structure seed — confirm current local standard before relying." },
      { name: "Local transit / transport norms", kind: "transit", language: "ky", note: "City transport systems and payment norms; verify primary, dated. Unverified structure seed — confirm current local standard before relying." },
    ],
  }),
  structurePack({
    id: "fj", countryCode: "FJ", country: "Fiji", languages: ["en", "fj"], mapProviderId: "osm",
    sources: [
      { name: "Official immigration / entry guidance", kind: "search", language: "en", note: "Primary entry rules for Fiji; verify exact official channel, dated. Unverified structure seed — confirm current local standard before relying." },
      { name: "Local transit / transport norms", kind: "transit", language: "en", note: "City transport systems and payment norms; verify primary, dated. Unverified structure seed — confirm current local standard before relying." },
    ],
  }),
]

/** Pack identity merged with completed local sources
 * (content.ts, migration 0019). */
export const SOURCE_PACKS: SourcePack[] = REGISTRY_PACKS.map(
  (pack) => ({ ...pack, ...PACK_CONTENT[pack.id] }),
)

export function sourcePackById(id: string): SourcePack | null {
  return SOURCE_PACKS.find((pack) => pack.id === id) ?? null
}
