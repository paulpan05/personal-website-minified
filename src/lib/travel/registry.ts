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
 * guess a URL to fill the gap. Verified Dec 26-30, 2026 by fetch
 * unless urlVerified=false (official host, fetch blocked).
 */
export interface SourceLink {
  url: string
  urlVerified: boolean
}

export const SOURCE_LINKS: Record<string, Record<string, SourceLink>> = {
  "ae": {
    "RTA Dubai": {
      "url": "https://www.rta.ae",
      "urlVerified": true
    },
    "Careem": {
      "url": "https://www.careem.com",
      "urlVerified": false
    },
    "Talabat": {
      "url": "https://www.talabat.com",
      "urlVerified": true
    },
    "noon": {
      "url": "https://www.noon.com",
      "urlVerified": false
    },
    "Dubizzle": {
      "url": "https://www.dubizzle.com",
      "urlVerified": true
    },
    "Emirates": {
      "url": "https://www.emirates.com",
      "urlVerified": false
    }
  },
  "ar": {
    "Google Maps": {
      "url": "https://www.google.com/maps",
      "urlVerified": true
    },
    "Mercado Pago Argentina": {
      "url": "https://www.mercadopago.com.ar",
      "urlVerified": true
    },
    "PedidosYa Argentina": {
      "url": "https://www.pedidosya.com.ar",
      "urlVerified": true
    },
    "Guia Oleo": {
      "url": "https://www.guiaoleo.com.ar",
      "urlVerified": true
    },
    "SUBE": {
      "url": "https://www.argentina.gob.ar/sube",
      "urlVerified": true
    },
    "Cabify Argentina": {
      "url": "https://cabify.com",
      "urlVerified": true
    }
  },
  "au": {
    "Transport for NSW Trip Planner": {
      "url": "https://transportnsw.info/",
      "urlVerified": true
    },
    "Broadsheet Sydney": {
      "url": "https://www.broadsheet.com.au/sydney",
      "urlVerified": true
    },
    "Sydney.com": {
      "url": "https://www.sydney.com/",
      "urlVerified": true
    },
    "Bureau of Meteorology": {
      "url": "https://www.bom.gov.au/",
      "urlVerified": true
    },
    "PayID": {
      "url": "https://www.payid.com.au/",
      "urlVerified": true
    },
    "Qantas": {
      "url": "https://www.qantas.com/",
      "urlVerified": true
    }
  },
  "bd": {
    "bKash": {
      "url": "https://www.bkash.com",
      "urlVerified": true
    },
    "Pathao Bangladesh": {
      "url": "https://www.pathao.com",
      "urlVerified": true
    },
    "Foodpanda Bangladesh": {
      "url": "https://www.foodpanda.com.bd",
      "urlVerified": true
    },
    "Daraz Bangladesh": {
      "url": "https://www.daraz.com.bd",
      "urlVerified": true
    },
    "Shohoz": {
      "url": "https://www.shohoz.com",
      "urlVerified": true
    },
    "Bangladesh Railway E-Ticket": {
      "url": "https://eticket.railway.gov.bd",
      "urlVerified": true
    }
  },
  "br": {
    "Google Maps": {
      "url": "https://www.google.com/maps",
      "urlVerified": true
    },
    "Waze": {
      "url": "https://www.waze.com",
      "urlVerified": true
    },
    "iFood": {
      "url": "https://www.ifood.com.br",
      "urlVerified": false
    },
    "99": {
      "url": "https://99app.com",
      "urlVerified": false
    },
    "Banco Central do Brasil": {
      "url": "https://www.bcb.gov.br",
      "urlVerified": true
    },
    "RioCard Mais": {
      "url": "https://www.riocardmais.com.br",
      "urlVerified": true
    }
  },
  "ca": {
    "Google Maps": {
      "url": "https://www.google.com/maps",
      "urlVerified": true
    },
    "TransLink": {
      "url": "https://www.translink.ca",
      "urlVerified": true
    },
    "Compass Card": {
      "url": "https://www.compasscard.ca",
      "urlVerified": true
    },
    "Yelp Canada": {
      "url": "https://www.yelp.ca",
      "urlVerified": true
    },
    "Interac": {
      "url": "https://www.interac.ca",
      "urlVerified": true
    },
    "SkipTheDishes": {
      "url": "https://www.skipthedishes.com",
      "urlVerified": true
    }
  },
  "cl": {
    "Google Maps": {
      "url": "https://www.google.com/maps",
      "urlVerified": true
    },
    "Metro de Santiago": {
      "url": "https://www.metro.cl",
      "urlVerified": true
    },
    "Red Movilidad": {
      "url": "https://www.red.cl",
      "urlVerified": true
    },
    "Mercado Pago Chile": {
      "url": "https://www.mercadopago.cl",
      "urlVerified": true
    },
    "PedidosYa Chile": {
      "url": "https://www.pedidosya.cl",
      "urlVerified": true
    },
    "Cabify Chile": {
      "url": "https://cabify.com",
      "urlVerified": true
    }
  },
  "cn": {
    "Amap": {
      "url": "https://www.amap.com/",
      "urlVerified": true
    },
    "Baidu Maps": {
      "url": "https://www.baidu.com/",
      "urlVerified": true
    },
    "Dianping": {
      "url": "https://www.dianping.com/",
      "urlVerified": true
    },
    "Xiaohongshu": {
      "url": "https://www.xiaohongshu.com/",
      "urlVerified": true
    },
    "Alipay": {
      "url": "https://www.alipay.com/",
      "urlVerified": true
    },
    "12306": {
      "url": "https://www.12306.cn/",
      "urlVerified": true
    },
    "Ctrip": {
      "url": "https://www.ctrip.com/",
      "urlVerified": true
    }
  },
  "co": {
    "Google Maps": {
      "url": "https://www.google.com/maps",
      "urlVerified": true
    },
    "Waze": {
      "url": "https://www.waze.com",
      "urlVerified": true
    },
    "Rappi Colombia": {
      "url": "https://www.rappi.com.co",
      "urlVerified": true
    },
    "Nequi": {
      "url": "https://www.nequi.com.co",
      "urlVerified": true
    },
    "Daviplata": {
      "url": "https://www.daviplata.com",
      "urlVerified": true
    },
    "TransMilenio": {
      "url": "https://www.transmilenio.gov.co",
      "urlVerified": true
    }
  },
  "cr": {
    "Waze": {
      "url": "https://www.waze.com",
      "urlVerified": true
    },
    "Google Maps": {
      "url": "https://www.google.com/maps",
      "urlVerified": true
    },
    "Uber Costa Rica": {
      "url": "https://www.uber.com",
      "urlVerified": false
    },
    "DiDi Costa Rica": {
      "url": "https://www.didiglobal.com",
      "urlVerified": true
    },
    "Banco Central de Costa Rica": {
      "url": "https://www.bccr.fi.cr",
      "urlVerified": true
    },
    "Visit Costa Rica": {
      "url": "https://www.visitcostarica.com",
      "urlVerified": true
    }
  },
  "cu": {
    "ETECSA": {
      "url": "https://www.etecsa.cu",
      "urlVerified": true
    },
    "Cuba Travel": {
      "url": "https://www.cuba.travel",
      "urlVerified": true
    },
    "eVisaCuba": {
      "url": "https://evisacuba.cu",
      "urlVerified": false
    },
    "OsmAnd": {
      "url": "https://osmand.net",
      "urlVerified": true
    },
    "Revolico": {
      "url": "https://www.revolico.com",
      "urlVerified": true
    }
  },
  "eg": {
    "Talabat Egypt": {
      "url": "https://www.talabat.com/egypt",
      "urlVerified": true
    },
    "Careem Egypt": {
      "url": "https://www.careem.com/en-eg/",
      "urlVerified": true
    },
    "Egyptian National Railways": {
      "url": "https://enr.gov.eg/",
      "urlVerified": true
    },
    "InstaPay Egypt": {
      "url": "https://www.instapay.eg/",
      "urlVerified": true
    },
    "Elmenus": {
      "url": "https://www.elmenus.com/",
      "urlVerified": true
    }
  },
  "et": {
    "RIDE Ethiopia": {
      "url": "https://ride8294.com/",
      "urlVerified": true
    },
    "Feres Ethiopia": {
      "url": "https://feres.et/",
      "urlVerified": false
    },
    "Ethio telecom telebirr": {
      "url": "https://www.ethiotelecom.et/",
      "urlVerified": false
    },
    "Ethiopian Airlines": {
      "url": "https://www.ethiopianairlines.com/",
      "urlVerified": true
    },
    "Ethiopian Railways Corporation": {
      "url": "https://erc.gov.et/",
      "urlVerified": false
    }
  },
  "fj": {
    "Tourism Fiji": {
      "url": "https://www.tourismfiji.com/",
      "urlVerified": true
    },
    "Fiji Airways": {
      "url": "https://www.fijiairways.com/",
      "urlVerified": true
    },
    "Pacific Transport": {
      "url": "https://www.pacifictransport.com.fj/",
      "urlVerified": true
    },
    "Sunbeam Transport": {
      "url": "https://www.sunbeamfiji.com/",
      "urlVerified": true
    },
    "Digicel Pacific": {
      "url": "https://www.digicelpacific.com/",
      "urlVerified": true
    },
    "Fiji Immigration Department": {
      "url": "https://www.immigration.gov.fj/",
      "urlVerified": true
    }
  },
  "fr": {
    "SNCF Connect": {
      "url": "https://www.sncf-connect.com",
      "urlVerified": true
    },
    "RATP": {
      "url": "https://www.ratp.fr",
      "urlVerified": true
    },
    "TheFork France": {
      "url": "https://www.thefork.fr",
      "urlVerified": true
    },
    "BlaBlaCar": {
      "url": "https://www.blablacar.fr",
      "urlVerified": true
    },
    "Leboncoin": {
      "url": "https://www.leboncoin.fr",
      "urlVerified": true
    }
  },
  "gb": {
    "Transport for London": {
      "url": "https://tfl.gov.uk",
      "urlVerified": true
    },
    "National Rail": {
      "url": "https://www.nationalrail.co.uk",
      "urlVerified": true
    },
    "Trainline": {
      "url": "https://www.thetrainline.com",
      "urlVerified": true
    },
    "Deliveroo": {
      "url": "https://deliveroo.co.uk",
      "urlVerified": true
    },
    "Citymapper": {
      "url": "https://citymapper.com",
      "urlVerified": true
    },
    "OpenTable UK": {
      "url": "https://www.opentable.co.uk",
      "urlVerified": true
    }
  },
  "gh": {
    "Yango Ghana": {
      "url": "https://yango.com/en_gh/",
      "urlVerified": true
    },
    "MTN Ghana MoMo": {
      "url": "https://mtn.com.gh/",
      "urlVerified": true
    },
    "Glovo Ghana": {
      "url": "https://glovoapp.com/",
      "urlVerified": true
    },
    "Jumia Ghana": {
      "url": "https://www.jumia.com.gh/",
      "urlVerified": true
    },
    "Ghana Railway Development Authority": {
      "url": "https://grda.gov.gh/",
      "urlVerified": true
    },
    "Tonaton": {
      "url": "https://tonaton.com/",
      "urlVerified": false
    }
  },
  "id": {
    "Gojek": {
      "url": "https://www.gojek.com",
      "urlVerified": true
    },
    "Grab Indonesia": {
      "url": "https://www.grab.com/id",
      "urlVerified": true
    },
    "OVO": {
      "url": "https://www.ovo.id",
      "urlVerified": true
    },
    "DANA": {
      "url": "https://dana.id",
      "urlVerified": true
    },
    "Tokopedia": {
      "url": "https://tokopedia.com",
      "urlVerified": true
    },
    "Traveloka": {
      "url": "https://www.traveloka.com",
      "urlVerified": true
    },
    "KAI (Kereta Api Indonesia)": {
      "url": "https://www.kai.id",
      "urlVerified": true
    }
  },
  "in": {
    "IRCTC": {
      "url": "https://www.irctc.co.in",
      "urlVerified": true
    },
    "Zomato": {
      "url": "https://www.zomato.com/india",
      "urlVerified": true
    },
    "Swiggy": {
      "url": "https://www.swiggy.com",
      "urlVerified": true
    },
    "MakeMyTrip": {
      "url": "https://www.makemytrip.com",
      "urlVerified": true
    },
    "PhonePe": {
      "url": "https://www.phonepe.com",
      "urlVerified": true
    },
    "redBus": {
      "url": "https://www.redbus.in",
      "urlVerified": true
    },
    "Ola": {
      "url": "https://www.olacabs.com",
      "urlVerified": true
    }
  },
  "ir": {
    "Snapp": {
      "url": "https://snapp.ir",
      "urlVerified": true
    },
    "Divar": {
      "url": "https://divar.ir",
      "urlVerified": true
    },
    "Digikala": {
      "url": "https://www.digikala.com",
      "urlVerified": true
    },
    "Aparat": {
      "url": "https://www.aparat.com",
      "urlVerified": true
    },
    "Iran Air": {
      "url": "https://www.iranair.com",
      "urlVerified": false
    },
    "RAJA Rail": {
      "url": "https://www.raja.ir",
      "urlVerified": true
    }
  },
  "is": {
    "Strætó": {
      "url": "https://www.straeto.is",
      "urlVerified": true
    },
    "Road.is": {
      "url": "https://www.road.is",
      "urlVerified": true
    },
    "SafeTravel.is": {
      "url": "https://safetravel.is",
      "urlVerified": true
    },
    "Guide to Iceland": {
      "url": "https://guidetoiceland.is",
      "urlVerified": true
    },
    "Wolt": {
      "url": "https://wolt.com",
      "urlVerified": true
    }
  },
  "it": {
    "Trenitalia": {
      "url": "https://www.trenitalia.com",
      "urlVerified": true
    },
    "Italo": {
      "url": "https://www.italotreno.com",
      "urlVerified": true
    },
    "ATAC Roma": {
      "url": "https://www.atac.roma.it",
      "urlVerified": true
    },
    "TheFork Italia": {
      "url": "https://www.thefork.it",
      "urlVerified": true
    },
    "Glovo": {
      "url": "https://glovoapp.com",
      "urlVerified": true
    }
  },
  "jp": {
    "NAVITIME": {
      "url": "https://www.navitime.co.jp/",
      "urlVerified": true
    },
    "Tabelog": {
      "url": "https://tabelog.com/",
      "urlVerified": true
    },
    "Yahoo! JAPAN": {
      "url": "https://www.yahoo.co.jp/",
      "urlVerified": true
    },
    "LINE": {
      "url": "https://line.me/en/",
      "urlVerified": true
    },
    "SmartEX": {
      "url": "https://smart-ex.jp/en/",
      "urlVerified": true
    },
    "PayPay": {
      "url": "https://paypay.ne.jp/",
      "urlVerified": true
    },
    "Jalan": {
      "url": "https://www.jalan.net/",
      "urlVerified": true
    }
  },
  "ke": {
    "Safaricom M-PESA": {
      "url": "https://www.safaricom.co.ke/",
      "urlVerified": true
    },
    "Bolt Kenya": {
      "url": "https://bolt.eu/",
      "urlVerified": true
    },
    "Little Cab": {
      "url": "https://little.africa/",
      "urlVerified": true
    },
    "Jumia Kenya": {
      "url": "https://www.jumia.co.ke/",
      "urlVerified": true
    },
    "Kenya Railways": {
      "url": "https://krc.co.ke/",
      "urlVerified": true
    },
    "Uber Eats Kenya": {
      "url": "https://www.ubereats.com/",
      "urlVerified": true
    }
  },
  "kg": {
    "2GIS": {
      "url": "https://2gis.kg/",
      "urlVerified": true
    },
    "Yandex Go": {
      "url": "https://go.yandex.com/",
      "urlVerified": true
    },
    "Namba": {
      "url": "https://namba.kg/",
      "urlVerified": true
    },
    "MBank": {
      "url": "https://mbank.kg/",
      "urlVerified": false
    },
    "O!Dengi": {
      "url": "https://odengi.kg/",
      "urlVerified": false
    },
    "Glovo Kyrgyzstan": {
      "url": "https://glovoapp.com/",
      "urlVerified": true
    },
    "Lalafo": {
      "url": "https://lalafo.kg/",
      "urlVerified": true
    }
  },
  "kp": {
    "Naenara": {
      "url": "https://www.naenara.com.kp/",
      "urlVerified": false
    },
    "KCNA (Korean Central News Agency)": {
      "url": "https://www.kcna.kp/",
      "urlVerified": false
    },
    "Air Koryo": {
      "url": "https://www.airkoryo.com.kp/",
      "urlVerified": false
    },
    "Koryo Tours": {
      "url": "https://koryotours.com/",
      "urlVerified": true
    },
    "Young Pioneer Tours": {
      "url": "https://www.youngpioneertours.com/",
      "urlVerified": true
    }
  },
  "kr": {
    "Naver Map": {
      "url": "https://map.naver.com/",
      "urlVerified": true
    },
    "KakaoMap": {
      "url": "https://map.kakao.com/",
      "urlVerified": true
    },
    "Naver": {
      "url": "https://www.naver.com/",
      "urlVerified": true
    },
    "Kakao T": {
      "url": "https://www.kakaomobility.com/",
      "urlVerified": true
    },
    "Korail (Let's Korail)": {
      "url": "https://www.letskorail.com/",
      "urlVerified": true
    },
    "Baemin (Baedal Minjok)": {
      "url": "https://www.baemin.com/",
      "urlVerified": true
    },
    "T-money": {
      "url": "https://www.t-money.co.kr/",
      "urlVerified": false
    },
    "CatchTable": {
      "url": "https://www.catchtable.co.kr",
      "urlVerified": false
    }
  },
  "kz": {
    "2GIS": {
      "url": "https://2gis.kz/",
      "urlVerified": true
    },
    "Kaspi.kz": {
      "url": "https://kaspi.kz/",
      "urlVerified": false
    },
    "Yandex Go": {
      "url": "https://go.yandex.com/",
      "urlVerified": true
    },
    "KTZ (Kazakhstan Temir Zholy) tickets": {
      "url": "https://bilet.railways.kz/",
      "urlVerified": false
    },
    "Wolt Kazakhstan": {
      "url": "https://wolt.com/en/kaz/almaty",
      "urlVerified": true
    },
    "Chocotravel": {
      "url": "https://chocotravel.com/",
      "urlVerified": true
    },
    "eGov.kz": {
      "url": "https://egov.kz/",
      "urlVerified": true
    }
  },
  "lk": {
    "PickMe": {
      "url": "https://pickme.lk",
      "urlVerified": true
    },
    "Daraz Sri Lanka": {
      "url": "https://www.daraz.lk",
      "urlVerified": true
    },
    "ikman.lk": {
      "url": "https://ikman.lk",
      "urlVerified": true
    },
    "Kapruka": {
      "url": "https://www.kapruka.com",
      "urlVerified": true
    },
    "Sri Lanka Tourism": {
      "url": "https://www.srilanka.travel",
      "urlVerified": true
    },
    "Sri Lanka Railways": {
      "url": "https://www.railway.gov.lk",
      "urlVerified": false
    }
  },
  "ma": {
    "Glovo Morocco": {
      "url": "https://glovoapp.com/",
      "urlVerified": true
    },
    "ONCF": {
      "url": "https://www.oncf.ma/",
      "urlVerified": false
    },
    "inDrive Morocco": {
      "url": "https://indrive.com/",
      "urlVerified": true
    },
    "Avito.ma": {
      "url": "https://www.avito.ma/",
      "urlVerified": true
    },
    "Jumia Morocco": {
      "url": "https://www.jumia.ma/",
      "urlVerified": true
    }
  },
  "mn": {
    "UBCab": {
      "url": "https://ubcab.mn/",
      "urlVerified": true
    },
    "QPay": {
      "url": "https://qpay.mn/",
      "urlVerified": true
    },
    "SocialPay": {
      "url": "https://www.socialpay.mn/",
      "urlVerified": false
    },
    "Khan Bank": {
      "url": "https://www.khanbank.com/",
      "urlVerified": false
    },
    "e-Mongolia": {
      "url": "https://e-mongolia.mn/",
      "urlVerified": true
    },
    "Mongolian Railways (MTZ)": {
      "url": "https://mtz.mn/",
      "urlVerified": true
    },
    "Tapatrip": {
      "url": "https://tapatrip.com/",
      "urlVerified": true
    }
  },
  "mx": {
    "Google Maps": {
      "url": "https://www.google.com/maps",
      "urlVerified": true
    },
    "Waze": {
      "url": "https://www.waze.com",
      "urlVerified": true
    },
    "Uber Mexico": {
      "url": "https://www.uber.com",
      "urlVerified": false
    },
    "DiDi Mexico": {
      "url": "https://www.didiglobal.com",
      "urlVerified": true
    },
    "Rappi Mexico": {
      "url": "https://www.rappi.com.mx",
      "urlVerified": true
    },
    "OpenTable Mexico": {
      "url": "https://www.opentable.com.mx",
      "urlVerified": true
    }
  },
  "ng": {
    "Chowdeck": {
      "url": "https://chowdeck.com/",
      "urlVerified": true
    },
    "OPay Nigeria": {
      "url": "https://www.opayweb.com/ng/",
      "urlVerified": true
    },
    "Bolt Nigeria": {
      "url": "https://bolt.eu/",
      "urlVerified": true
    },
    "inDrive Nigeria": {
      "url": "https://indrive.com/",
      "urlVerified": true
    },
    "Jumia Nigeria": {
      "url": "https://www.jumia.com.ng/",
      "urlVerified": true
    },
    "Nigerian Railway Corporation": {
      "url": "https://nrc.gov.ng/",
      "urlVerified": true
    }
  },
  "np": {
    "eSewa": {
      "url": "https://esewa.com.np",
      "urlVerified": true
    },
    "Khalti": {
      "url": "https://khalti.com",
      "urlVerified": true
    },
    "Pathao Nepal": {
      "url": "https://pathao.com",
      "urlVerified": true
    },
    "Foodmandu": {
      "url": "https://foodmandu.com",
      "urlVerified": true
    },
    "Daraz Nepal": {
      "url": "https://www.daraz.com.np",
      "urlVerified": true
    },
    "Buddha Air": {
      "url": "https://www.buddhaair.com",
      "urlVerified": true
    },
    "Yeti Airlines": {
      "url": "https://www.yetiairlines.com",
      "urlVerified": true
    }
  },
  "nz": {
    "Auckland Transport": {
      "url": "https://at.govt.nz/",
      "urlVerified": true
    },
    "Bookme": {
      "url": "https://www.bookme.co.nz/",
      "urlVerified": true
    },
    "First Table": {
      "url": "https://www.firsttable.co.nz/",
      "urlVerified": true
    },
    "Great Journeys New Zealand": {
      "url": "https://www.greatjourneysnz.com/",
      "urlVerified": true
    },
    "Neighbourly": {
      "url": "https://www.neighbourly.co.nz/",
      "urlVerified": true
    },
    "EFTPOS NZ": {
      "url": "https://www.eftpos.co.nz/",
      "urlVerified": true
    },
    "Aucklandnz.com": {
      "url": "https://www.aucklandnz.com/",
      "urlVerified": true
    }
  },
  "om": {
    "Mwasalat": {
      "url": "https://mwasalat.om",
      "urlVerified": false
    },
    "Oman Air": {
      "url": "https://www.omanair.com",
      "urlVerified": true
    },
    "Talabat Oman": {
      "url": "https://www.talabat.com/oman",
      "urlVerified": true
    },
    "OpenSooq Oman": {
      "url": "https://om.opensooq.com",
      "urlVerified": true
    },
    "Thawani": {
      "url": "https://thawani.om",
      "urlVerified": true
    }
  },
  "pa": {
    "Google Maps": {
      "url": "https://www.google.com/maps",
      "urlVerified": true
    },
    "Waze": {
      "url": "https://www.waze.com",
      "urlVerified": true
    },
    "Metro de Panama": {
      "url": "https://www.elmetrodepanama.com",
      "urlVerified": true
    },
    "MiBus": {
      "url": "https://www.mibus.com.pa",
      "urlVerified": false
    },
    "Yappy": {
      "url": "https://www.yappy.com.pa",
      "urlVerified": true
    },
    "Visit Panama": {
      "url": "https://www.visitpanama.com",
      "urlVerified": true
    }
  },
  "pe": {
    "Google Maps": {
      "url": "https://www.google.com/maps",
      "urlVerified": true
    },
    "Waze": {
      "url": "https://www.waze.com",
      "urlVerified": true
    },
    "Rappi Peru": {
      "url": "https://www.rappi.com",
      "urlVerified": true
    },
    "PedidosYa Peru": {
      "url": "https://www.pedidosya.com.pe",
      "urlVerified": true
    },
    "Yape": {
      "url": "https://www.yape.com.pe",
      "urlVerified": true
    },
    "Plin": {
      "url": "https://www.plin.pe",
      "urlVerified": false
    }
  },
  "ph": {
    "GCash": {
      "url": "https://www.gcash.com",
      "urlVerified": true
    },
    "Maya": {
      "url": "https://www.maya.ph",
      "urlVerified": true
    },
    "Grab Philippines": {
      "url": "https://www.grab.com/ph",
      "urlVerified": true
    },
    "Angkas": {
      "url": "https://www.angkas.com",
      "urlVerified": true
    },
    "Shopee Philippines": {
      "url": "https://shopee.ph",
      "urlVerified": true
    },
    "Foodpanda Philippines": {
      "url": "https://www.foodpanda.ph",
      "urlVerified": true
    }
  },
  "ru": {
    "Yandex Maps": {
      "url": "https://yandex.com/maps",
      "urlVerified": true
    },
    "Yandex Go": {
      "url": "https://go.yandex.com",
      "urlVerified": true
    },
    "Russian Railways (RZD)": {
      "url": "https://www.rzd.ru",
      "urlVerified": false
    },
    "Avito": {
      "url": "https://www.avito.ru",
      "urlVerified": true
    },
    "VK": {
      "url": "https://vk.com",
      "urlVerified": true
    },
    "Sberbank": {
      "url": "https://www.sberbank.ru",
      "urlVerified": false
    }
  },
  "sa": {
    "Saudi Arabia Railways": {
      "url": "https://www.sar.com.sa",
      "urlVerified": true
    },
    "Royal Commission for Riyadh City": {
      "url": "https://www.rcrc.gov.sa",
      "urlVerified": true
    },
    "HungerStation": {
      "url": "https://hungerstation.com",
      "urlVerified": true
    },
    "Jahez": {
      "url": "https://www.jahez.net",
      "urlVerified": true
    },
    "STC Pay": {
      "url": "https://www.stcpay.com.sa",
      "urlVerified": false
    },
    "Haraj": {
      "url": "https://haraj.com.sa",
      "urlVerified": true
    }
  },
  "sg": {
    "Grab Singapore": {
      "url": "https://www.grab.com/sg",
      "urlVerified": true
    },
    "EZ-Link": {
      "url": "https://www.ezlink.com.sg",
      "urlVerified": true
    },
    "DBS Bank (PayNow)": {
      "url": "https://www.dbs.com.sg",
      "urlVerified": true
    },
    "Burpple": {
      "url": "https://www.burpple.com",
      "urlVerified": true
    },
    "Carousell Singapore": {
      "url": "https://www.carousell.com.sg",
      "urlVerified": true
    },
    "SISTIC": {
      "url": "https://www.sistic.com.sg",
      "urlVerified": true
    }
  },
  "th": {
    "Grab Thailand": {
      "url": "https://www.grab.com/th",
      "urlVerified": true
    },
    "Wongnai": {
      "url": "https://www.wongnai.com",
      "urlVerified": true
    },
    "Bank of Thailand (PromptPay)": {
      "url": "https://www.bot.or.th",
      "urlVerified": true
    },
    "Agoda": {
      "url": "https://www.agoda.com",
      "urlVerified": true
    },
    "12Go": {
      "url": "https://12go.asia",
      "urlVerified": true
    },
    "BTS Skytrain": {
      "url": "https://www.bts.co.th",
      "urlVerified": false
    }
  },
  "tr": {
    "Turkish Airlines": {
      "url": "https://www.turkishairlines.com",
      "urlVerified": true
    },
    "TCDD Taşımacılık": {
      "url": "https://www.tcddtasimacilik.gov.tr",
      "urlVerified": true
    },
    "İETT": {
      "url": "https://www.iett.istanbul",
      "urlVerified": true
    },
    "Yemeksepeti": {
      "url": "https://www.yemeksepeti.com",
      "urlVerified": true
    },
    "Getir": {
      "url": "https://getir.com",
      "urlVerified": true
    },
    "Sahibinden": {
      "url": "https://www.sahibinden.com",
      "urlVerified": true
    }
  },
  "tw": {
    "Taipei Metro": {
      "url": "https://www.metro.taipei/",
      "urlVerified": true
    },
    "Taiwan High Speed Rail (THSR)": {
      "url": "https://www.thsrc.com.tw/",
      "urlVerified": true
    },
    "Taiwan Railways": {
      "url": "https://www.railway.gov.tw/",
      "urlVerified": true
    },
    "EasyCard": {
      "url": "https://www.easycard.com.tw/",
      "urlVerified": true
    },
    "Dcard": {
      "url": "https://www.dcard.tw/",
      "urlVerified": true
    },
    "PTT": {
      "url": "https://www.ptt.cc/",
      "urlVerified": true
    },
    "foodpanda Taiwan": {
      "url": "https://www.foodpanda.com.tw/",
      "urlVerified": true
    }
  },
  "us": {
    "Google Maps": {
      "url": "https://www.google.com/maps",
      "urlVerified": true
    },
    "Yelp": {
      "url": "https://www.yelp.com",
      "urlVerified": true
    },
    "Resy": {
      "url": "https://resy.com",
      "urlVerified": true
    },
    "MTA": {
      "url": "https://www.mta.info",
      "urlVerified": true
    },
    "Venmo": {
      "url": "https://venmo.com",
      "urlVerified": true
    },
    "Reddit": {
      "url": "https://www.reddit.com",
      "urlVerified": true
    }
  },
  "uz": {
    "Yandex Maps": {
      "url": "https://yandex.com/maps/",
      "urlVerified": true
    },
    "Yandex Go": {
      "url": "https://go.yandex.com/",
      "urlVerified": true
    },
    "Telegram": {
      "url": "https://telegram.org/",
      "urlVerified": true
    },
    "Click": {
      "url": "https://click.uz/",
      "urlVerified": true
    },
    "Payme": {
      "url": "https://payme.uz/",
      "urlVerified": true
    },
    "Uzbekistan Railways": {
      "url": "https://railway.uz/en/",
      "urlVerified": true
    },
    "Uzum": {
      "url": "https://uzum.uz/en",
      "urlVerified": true
    }
  },
  "vn": {
    "Grab Vietnam": {
      "url": "https://www.grab.com/vn",
      "urlVerified": true
    },
    "MoMo": {
      "url": "https://momo.vn",
      "urlVerified": true
    },
    "Zalo": {
      "url": "https://zalo.me",
      "urlVerified": false
    },
    "Shopee Vietnam": {
      "url": "https://shopee.vn",
      "urlVerified": true
    },
    "VeXeRe": {
      "url": "https://vexere.com",
      "urlVerified": true
    },
    "Foody": {
      "url": "https://www.foody.vn",
      "urlVerified": true
    }
  },
  "za": {
    "Mr D": {
      "url": "https://www.mrd.com/",
      "urlVerified": false
    },
    "Gautrain": {
      "url": "https://www.gautrain.co.za/",
      "urlVerified": true
    },
    "Takealot": {
      "url": "https://www.takealot.com/",
      "urlVerified": true
    },
    "SnapScan": {
      "url": "https://www.snapscan.co.za/",
      "urlVerified": true
    },
    "Bolt South Africa": {
      "url": "https://bolt.eu/",
      "urlVerified": true
    },
    "Uber Eats South Africa": {
      "url": "https://www.ubereats.com/za",
      "urlVerified": true
    }
  }
}

export function sourceLink(packId: string, sourceName: string): SourceLink | null {
  return SOURCE_LINKS[packId]?.[sourceName] ?? null
}
