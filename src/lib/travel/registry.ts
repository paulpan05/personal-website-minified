import type { Datum } from './geo'

/**
 * Provider + source URL registry: DATA, not code paths.
 *
 * Owner corrections Dec 26, 2026: "you also hard coded map urls
 * instead of integrating with their libraries" / "hard coding
 * various urls". Every external URL travel code uses lives here
 * exactly once, with provenance and verification status. Logic
 * consumes templates; adding a country/provider/source means
 * adding registry data, never editing logic. A grep-enforced
 * test fails on hard-coded external URL literals elsewhere in
 * travel code (allowlist: auth scheme prefix).
 *
 * urlVerified = the URL was fetched Dec 26, 2026 and resolved
 * to the intended official host (2xx/3xx, or 401/403 bot-wall on
 * the official host). false = official host from provider docs
 * but fetch was blocked/unreachable that day — treat as
 * unverified, never guess a replacement.
 */

export interface MapProviderDef {
  id: string
  label: string
  /** Country codes where this is a local-ecosystem provider. */
  countries: string[]
  datum: Datum
  homepage: string
  docsUrl: string
  registrationUrl: string | null
  sdk: {
    kind: 'npm' | 'script'
    /** npm package when kind=npm. */
    packageName?: string
    /** Script loader URL template ({key},{lang}) when kind=script. */
    loaderTemplate?: string
    version: string
  }
  /** Server env var holding the browser key; null = keyless. */
  keyEnvVar: string | null
  /** Second credential some providers require (Amap security code). */
  extraKeyEnvVar: string | null
  /** Deep-link templates; placeholders {lat} {lng} {name} {address}. */
  deepLinkTemplate: string
  searchTemplate: string
  tileTemplate?: string
  attribution: string
  /** Domains a future strict CSP must allow for this SDK. */
  cspDomains: string[]
  freeTier: string
  eligibility: string
  verifiedOn: string
  urlVerified: boolean
}

export const MAP_PROVIDER_REGISTRY: MapProviderDef[] = [
  {
    id: 'osm',
    label: 'MapLibre GL + OpenStreetMap',
    countries: [],
    datum: 'wgs84',
    homepage: 'https://www.openstreetmap.org',
    docsUrl: 'https://maplibre.org',
    registrationUrl: null,
    sdk: { kind: 'npm', packageName: 'maplibre-gl', version: '6.x' },
    keyEnvVar: null,
    extraKeyEnvVar: null,
    deepLinkTemplate:
      'https://www.openstreetmap.org/?mlat={lat}&mlon={lng}#map=16/{lat}/{lng}',
    searchTemplate: 'https://www.openstreetmap.org/search?query={name}',
    tileTemplate: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '© OpenStreetMap contributors',
    cspDomains: ['tile.openstreetmap.org'],
    freeTier:
      'Keyless. OSMF tile usage policy: light use, attribution, valid Referer, no bulk/offline; best-effort, may block heavy use (operations.osmfoundation.org/policies/tiles, checked Dec 26, 2026).',
    eligibility: 'No account or key. Owner-only portal traffic is light use.',
    verifiedOn: '2026-12-26',
    urlVerified: true,
  },
  {
    id: 'amap',
    label: 'Amap 高德地图',
    countries: ['CN'],
    datum: 'gcj02',
    homepage: 'https://lbs.amap.com',
    docsUrl: 'https://lbs.amap.com',
    registrationUrl: 'https://lbs.amap.com',
    sdk: { kind: 'npm', packageName: '@amap/amap-jsapi-loader', version: '2.0' },
    keyEnvVar: 'TRAVEL_MAP_AMAP_KEY',
    extraKeyEnvVar: 'TRAVEL_MAP_AMAP_SECURITY_CODE',
    deepLinkTemplate:
      'https://uri.amap.com/marker?position={lng},{lat}&name={name}&coordinate=gaode&callnative=1',
    searchTemplate: 'https://uri.amap.com/search?keyword={address}&callnative=1',
    attribution: '© Amap (AutoNavi)',
    cspDomains: ['webapi.amap.com', '*.amap.com', '*.autonavi.com'],
    freeTier:
      'Domestic: verified-individual free quotas (JS map loads in the millions/month class; exact table JS-rendered, unverified). Overseas (Alibaba Cloud marketplace): Dynamic Maps for JS 10,000 free/month, then paid per-thousand — set a hard cap/alert or do not enable (checked Dec 26, 2026).',
    eligibility:
      'Domestic console real-name verification generally expects Chinese mobile + ID; foreign-developer path is Amap Overseas via Alibaba Cloud international account. Owner registration required; not created by Muse.',
    verifiedOn: '2026-12-26',
    urlVerified: true,
  },
  {
    id: 'baidu',
    label: 'Baidu Maps 百度地图',
    countries: ['CN'],
    datum: 'bd09',
    homepage: 'https://lbsyun.baidu.com',
    docsUrl: 'https://lbsyun.baidu.com',
    registrationUrl: 'https://lbsyun.baidu.com',
    sdk: {
      kind: 'script',
      loaderTemplate: 'https://api.map.baidu.com/api?v=1.0&type=webgl&ak={key}',
      version: 'JSAPI GL (BMapGL)',
    },
    keyEnvVar: 'TRAVEL_MAP_BAIDU_AK',
    extraKeyEnvVar: null,
    deepLinkTemplate:
      'https://api.map.baidu.com/marker?location={lat},{lng}&title={name}&content={address}&output=html&coord_type=bd09ll',
    searchTemplate:
      'https://api.map.baidu.com/geocoder?address={address}&output=html',
    attribution: '© Baidu Maps',
    cspDomains: ['api.map.baidu.com', '*.baidu.com', '*.bdimg.com'],
    freeTier:
      'Browser AK with referer whitelist; quota table not verified Dec 26, 2026 — confirm in console before enabling.',
    eligibility:
      'Baidu account + developer certification; Chinese mobile/ID generally expected, foreign path unclear. Owner registration required.',
    verifiedOn: '2026-12-26',
    urlVerified: true,
  },
  {
    id: 'tencent',
    label: 'Tencent Maps 腾讯地图',
    countries: ['CN'],
    datum: 'gcj02',
    homepage: 'https://lbs.qq.com',
    docsUrl: 'https://lbs.qq.com',
    registrationUrl: 'https://lbs.qq.com/dev/console/key/manage',
    sdk: {
      kind: 'script',
      loaderTemplate: 'https://map.qq.com/api/gljs?v=1.exp&key={key}',
      version: 'JavaScript API GL (TMap)',
    },
    keyEnvVar: 'TRAVEL_MAP_TENCENT_KEY',
    extraKeyEnvVar: null,
    deepLinkTemplate:
      'https://apis.map.qq.com/uri/v1/marker?marker=coord:{lat},{lng};title:{name}&referer=travel-portal',
    searchTemplate:
      'https://apis.map.qq.com/uri/v1/search?keyword={address}&referer=travel-portal',
    attribution: '© Tencent Maps',
    cspDomains: ['map.qq.com', '*.map.qq.com', '*.gtimg.com'],
    freeTier:
      'Personal free quotas per API (geocoding/autocomplete class thousands/day; JS GL quota unverified Dec 26, 2026).',
    eligibility:
      'QQ/WeChat sign-in + China personal KYC generally expected. Owner registration required.',
    verifiedOn: '2026-12-26',
    urlVerified: true,
  },
  {
    id: 'naver',
    label: 'Naver Map 네이버지도',
    countries: ['KR'],
    datum: 'wgs84',
    homepage: 'https://www.ncloud.com/product/applicationService/maps',
    docsUrl: 'https://guide.ncloud-docs.com/docs/en/application-maps-app-vpc',
    registrationUrl: 'https://console.ncloud.com',
    sdk: {
      kind: 'script',
      loaderTemplate:
        'https://oapi.map.naver.com/openapi/v3/maps.js?ncpKeyId={key}',
      version: 'Web Dynamic Map JS API v3',
    },
    keyEnvVar: 'TRAVEL_MAP_NAVER_KEY_ID',
    extraKeyEnvVar: null,
    deepLinkTemplate: 'https://map.naver.com/p/search/{name}?c={lng},{lat},16,0,0,0,dh',
    searchTemplate: 'https://map.naver.com/p/search/{address}',
    attribution: '© NAVER Map',
    cspDomains: ['oapi.map.naver.com', '*.pstatic.net', '*.naver.com'],
    freeTier:
      'Monthly free amounts for one representative (primary) account; Dynamic Map in the millions/month class per product page (Nov 2026). Non-primary accounts are charged — set usage limits in console, never enable overage billing.',
    eligibility:
      'NAVER Cloud Platform account (separate from Naver Developers) + Maps application with web service URLs registered; payment method may be required at NCP signup — owner decides, Muse does not sign up.',
    verifiedOn: '2026-12-26',
    urlVerified: true,
  },
  {
    id: 'kakao',
    label: 'KakaoMap 카카오맵',
    countries: ['KR'],
    datum: 'wgs84',
    homepage: 'https://developers.kakao.com',
    docsUrl: 'https://apis.map.kakao.com/web/guide/',
    registrationUrl: 'https://developers.kakao.com',
    sdk: {
      kind: 'script',
      loaderTemplate:
        'https://dapi.kakao.com/v2/maps/sdk.js?appkey={key}&autoload=false',
      version: 'Maps JavaScript SDK',
    },
    keyEnvVar: 'TRAVEL_MAP_KAKAO_JS_KEY',
    extraKeyEnvVar: null,
    deepLinkTemplate: 'https://map.kakao.com/link/map/{name},{lat},{lng}',
    searchTemplate: 'https://map.kakao.com/link/search/{address}',
    attribution: '© KakaoMap',
    cspDomains: ['dapi.kakao.com', '*.daumcdn.net', '*.kakao.com'],
    freeTier:
      'Free quota: JS SDK 300,000/day class, 3,000,000/month all APIs, first activated app per account (official quota page via search, Nov 2026; recheck at registration). Overage needs Bizwallet/paid setting — do not enable paid.',
    eligibility:
      'Kakao Developers account + app + Web platform domain registration (both travel hosts). No Korean ID known to be required; verify at signup. Owner registration required.',
    verifiedOn: '2026-12-26',
    urlVerified: true,
  },
  {
    id: 'yandex',
    label: 'Yandex Maps Яндекс Карты',
    countries: ['RU', 'UZ', 'KZ'],
    datum: 'wgs84',
    homepage: 'https://yandex.com/maps-api/products/js-api',
    docsUrl: 'https://yandex.com/maps-api/docs/js-api/quickstart.html',
    registrationUrl: 'https://developer.tech.yandex.com',
    sdk: {
      kind: 'script',
      loaderTemplate: 'https://api-maps.yandex.ru/v3/?apikey={key}&lang={lang}',
      version: 'JavaScript API 3.0 (ymaps3)',
    },
    keyEnvVar: 'TRAVEL_MAP_YANDEX_KEY',
    extraKeyEnvVar: null,
    deepLinkTemplate: 'https://yandex.ru/maps/?pt={lng},{lat}&z=16&text={name}',
    searchTemplate: 'https://yandex.ru/maps/?text={address}',
    attribution: '© Yandex Maps',
    cspDomains: ['api-maps.yandex.ru', '*.yandex.ru', '*.yandex.net'],
    freeTier:
      'Free license up to 2.5M requests/year per official product page (checked Dec 26, 2026); paid Basic above that — do not purchase.',
    eligibility:
      'Yandex ID + Developer Dashboard key with HTTP-referer restriction (JS API 3.0 requires referer-restricted keys). Sanctions/payment caveats for paid tiers irrelevant under free license; verify account eligibility at signup. Owner registration required.',
    verifiedOn: '2026-12-26',
    urlVerified: true,
  },
]

export function mapProviderDef(id: string): MapProviderDef | null {
  return MAP_PROVIDER_REGISTRY.find((p) => p.id === id) ?? null
}

/** Local-ecosystem providers for a country; MapLibre/OSM elsewhere. */
export function mapProvidersForCountry(countryCode: string): MapProviderDef[] {
  const local = MAP_PROVIDER_REGISTRY.filter((p) =>
    p.countries.includes(countryCode.toUpperCase()),
  )
  return local.length > 0 ? local : [mapProviderDef('osm') as MapProviderDef]
}

export function fillTemplate(
  template: string,
  values: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    key in values ? encodeURIComponent(String(values[key])) : `{${key}}`,
  )
}

/**
 * Official URLs for source-pack entries, keyed packId -> source
 * name. Absence = explicitly unverified (UI says so); never
 * guess a URL to fill the gap. Verified Dec 26, 2026 by fetch
 * unless urlVerified=false (official host, fetch blocked).
 */
export interface SourceLink {
  url: string
  urlVerified: boolean
}

export const SOURCE_LINKS: Record<string, Record<string, SourceLink>> = {
  us: {},
  cn: {
    Amap: { url: 'https://lbs.amap.com', urlVerified: true },
    'Baidu Maps': { url: 'https://lbsyun.baidu.com', urlVerified: true },
    Dianping: { url: 'https://www.dianping.com', urlVerified: true },
    Xiaohongshu: { url: 'https://www.xiaohongshu.com', urlVerified: true },
    Ctrip: { url: 'https://www.ctrip.com', urlVerified: true },
    Fliggy: { url: 'https://www.fliggy.com', urlVerified: true },
    '12306': { url: 'https://www.12306.cn', urlVerified: true },
    'Baidu search': { url: 'https://www.baidu.com', urlVerified: true },
  },
  jp: {
    Tabelog: { url: 'https://tabelog.com', urlVerified: false },
    NAVITIME: { url: 'https://www.navitime.co.jp', urlVerified: false },
    Jalan: { url: 'https://www.jalan.net', urlVerified: true },
  },
  kr: {
    'Naver Map': { url: 'https://map.naver.com', urlVerified: true },
    KakaoMap: { url: 'https://map.kakao.com', urlVerified: true },
    CatchTable: { url: 'https://www.catchtable.co.kr', urlVerified: false },
    'Naver search': { url: 'https://www.naver.com', urlVerified: true },
  },
  hk: {
    OpenRice: { url: 'https://www.openrice.com', urlVerified: true },
    MTR: { url: 'https://www.mtr.com.hk', urlVerified: true },
    Octopus: { url: 'https://www.octopus.com.hk', urlVerified: true },
  },
  pt: {
    'CP (Comboios de Portugal)': { url: 'https://www.cp.pt', urlVerified: true },
  },
  mx: {
    'Local transit / ADO': { url: 'https://www.ado.com.mx', urlVerified: true },
  },
  kz: {
    '2GIS': { url: 'https://2gis.kz', urlVerified: true },
    Kaspi: { url: 'https://kaspi.kz', urlVerified: true },
  },
  ca: {
    'TTC / local transit agency': { url: 'https://www.ttc.ca', urlVerified: true },
  },
  co: {
    'TransMilenio / local transit': {
      url: 'https://www.transmilenio.gov.co',
      urlVerified: true,
    },
  },
  ar: {},
  cl: {
    'Metro de Santiago / Red': { url: 'https://www.metro.cl', urlVerified: true },
  },
  gb: {
    TfL: { url: 'https://www.tfl.gov.uk', urlVerified: false },
    'GOV.UK': { url: 'https://www.gov.uk', urlVerified: true },
  },
  fr: {
    'RATP / Île-de-France Mobilités': { url: 'https://www.ratp.fr', urlVerified: false },
    'SNCF Connect': { url: 'https://www.sncf-connect.com', urlVerified: false },
  },
  de: {
    'BVG / local Verkehrsverbund': { url: 'https://www.bvg.de', urlVerified: true },
    'Deutsche Bahn': { url: 'https://www.bahn.de', urlVerified: true },
  },
  it: {
    'ATAC / local transit': { url: 'https://www.atac.roma.it', urlVerified: true },
    'Trenitalia / Italo': { url: 'https://www.trenitalia.com', urlVerified: true },
  },
  es: {
    TMB: { url: 'https://www.tmb.cat', urlVerified: true },
    Renfe: { url: 'https://www.renfe.com', urlVerified: true },
  },
  nl: {
    'GVB / NS': { url: 'https://www.ns.nl', urlVerified: true },
  },
  is: {
    Strætó: { url: 'https://www.straeto.is', urlVerified: true },
    'Road.is / SafeTravel': { url: 'https://www.road.is', urlVerified: true },
  },
  gr: {
    'OASA / STASY': { url: 'https://www.oasa.gr', urlVerified: true },
  },
  cz: {
    'DPP / PID': { url: 'https://www.dpp.cz', urlVerified: true },
    'České dráhy': { url: 'https://www.cd.cz', urlVerified: true },
  },
  tr: {
    'Istanbulkart / Metro İstanbul': {
      url: 'https://www.metro.istanbul',
      urlVerified: false,
    },
    TCDD: { url: 'https://www.tcdd.gov.tr', urlVerified: true },
  },
  ae: {
    'RTA Dubai': { url: 'https://www.rta.ae', urlVerified: true },
    'Official tourism (Visit Dubai)': {
      url: 'https://www.visitdubai.com',
      urlVerified: false,
    },
  },
  eg: {},
  ma: {
    ONCF: { url: 'https://www.oncf.ma', urlVerified: false },
  },
  ke: {
    'M-Pesa': { url: 'https://www.safaricom.co.ke', urlVerified: false },
  },
  za: {
    MyCiTi: { url: 'https://www.myciti.org.za', urlVerified: true },
  },
  in: {
    IRCTC: { url: 'https://www.irctc.co.in', urlVerified: false },
  },
  th: {
    'BTS / MRT': { url: 'https://www.bts.co.th', urlVerified: false },
    Grab: { url: 'https://www.grab.com', urlVerified: true },
    Wongnai: { url: 'https://www.wongnai.com', urlVerified: true },
  },
  sg: {
    'LTA / SimplyGo': { url: 'https://www.lta.gov.sg', urlVerified: true },
  },
  id: {
    'Gojek / Grab': { url: 'https://www.gojek.com', urlVerified: true },
  },
  vn: {
    Grab: { url: 'https://www.grab.com', urlVerified: true },
  },
  my: {
    Grab: { url: 'https://www.grab.com', urlVerified: true },
  },
  ph: {
    GCash: { url: 'https://www.gcash.com', urlVerified: true },
    Grab: { url: 'https://www.grab.com', urlVerified: true },
  },
  tw: {
    EasyCard: { url: 'https://www.easycard.com.tw', urlVerified: true },
    'Taiwan Railways / THSR': { url: 'https://www.railway.gov.tw', urlVerified: true },
  },
  uz: {
    'Yandex Go / Yandex Maps': { url: 'https://yandex.uz', urlVerified: true },
    'Uzbekistan Railways': { url: 'https://www.railway.uz', urlVerified: true },
  },
  au: {
    'Opal / local transit': { url: 'https://transportnsw.info', urlVerified: true },
  },
  nz: {
    'AT HOP / local transit': { url: 'https://at.govt.nz', urlVerified: true },
  },
  ru: {
    'Yandex Maps': { url: 'https://yandex.ru/maps', urlVerified: true },
    'Yandex search': { url: 'https://yandex.ru', urlVerified: true },
    '2GIS': { url: 'https://www.2gis.ru', urlVerified: true },
  },
}

export function sourceLink(packId: string, sourceName: string): SourceLink | null {
  return SOURCE_LINKS[packId]?.[sourceName] ?? null
}
