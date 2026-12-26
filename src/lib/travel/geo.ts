/**
 * Coordinate datums + map provider abstraction.
 *
 * Canonical stored coordinates are WGS-84. China map providers use
 * GCJ-02 (Amap/Tencent) or BD-09 (Baidu, offset again from GCJ-02);
 * plotting WGS-84 directly on those maps lands hundreds of meters
 * off, and plotting GCJ-02 on a WGS-84 map does the same. Every
 * provider adapter converts from canonical WGS-84 at the edge;
 * stored rows keep `lat`/`lng` (WGS-84) plus the datum they were
 * captured in, never a silently-mixed pair.
 *
 * No paid keys anywhere: default embedded map is MapLibre/OSM
 * (keyless, attribution), China/Korea/Japan handoff is deep links
 * into the local map apps. Amap JS API embedding stays behind this
 * interface until a free-tier key path is verified (plan §5).
 */

export interface LatLng {
  lat: number
  lng: number
}

export type Datum = 'wgs84' | 'gcj02' | 'bd09'

const PI = Math.PI
const A = 6378245.0 // Krasovsky ellipsoid semi-major axis
const EE = 0.00669342162296594323 // eccentricity squared

function outOfChina({ lat, lng }: LatLng): boolean {
  return lng < 72.004 || lng > 137.8347 || lat < 0.8293 || lat > 55.8271
}

function transformLat(x: number, y: number): number {
  let ret =
    -100 + 2 * x + 3 * y + 0.2 * y * y + 0.1 * x * y + 0.2 * Math.sqrt(Math.abs(x))
  ret += ((20 * Math.sin(6 * x * PI) + 20 * Math.sin(2 * x * PI)) * 2) / 3
  ret += ((20 * Math.sin(y * PI) + 40 * Math.sin((y / 3) * PI)) * 2) / 3
  ret += ((160 * Math.sin((y / 12) * PI) + 320 * Math.sin((y * PI) / 30)) * 2) / 3
  return ret
}

function transformLng(x: number, y: number): number {
  let ret =
    300 + x + 2 * y + 0.1 * x * x + 0.1 * x * y + 0.1 * Math.sqrt(Math.abs(x))
  ret += ((20 * Math.sin(6 * x * PI) + 20 * Math.sin(2 * x * PI)) * 2) / 3
  ret += ((20 * Math.sin(x * PI) + 40 * Math.sin((x / 3) * PI)) * 2) / 3
  ret +=
    ((150 * Math.sin((x / 12) * PI) + 300 * Math.sin((x / 30) * PI)) * 2) / 3
  return ret
}

/** WGS-84 -> GCJ-02 (identity outside China). */
export function wgs84ToGcj02(point: LatLng): LatLng {
  if (outOfChina(point)) return { ...point }
  let dLat = transformLat(point.lng - 105, point.lat - 35)
  let dLng = transformLng(point.lng - 105, point.lat - 35)
  const radLat = (point.lat / 180) * PI
  let magic = Math.sin(radLat)
  magic = 1 - EE * magic * magic
  const sqrtMagic = Math.sqrt(magic)
  dLat = (dLat * 180) / (((A * (1 - EE)) / (magic * sqrtMagic)) * PI)
  dLng = (dLng * 180) / ((A / sqrtMagic) * Math.cos(radLat) * PI)
  return { lat: point.lat + dLat, lng: point.lng + dLng }
}

/** GCJ-02 -> WGS-84 (iterative inverse, ~1e-9 convergence). */
export function gcj02ToWgs84(point: LatLng): LatLng {
  if (outOfChina(point)) return { ...point }
  let guess = { ...point }
  for (let i = 0; i < 8; i++) {
    const converted = wgs84ToGcj02(guess)
    const dLat = point.lat - converted.lat
    const dLng = point.lng - converted.lng
    guess = { lat: guess.lat + dLat, lng: guess.lng + dLng }
    if (Math.abs(dLat) < 1e-9 && Math.abs(dLng) < 1e-9) break
  }
  return guess
}

/** GCJ-02 -> BD-09 (Baidu's additional polar offset). */
export function gcj02ToBd09(point: LatLng): LatLng {
  const x = point.lng
  const y = point.lat
  const z = Math.sqrt(x * x + y * y) + 0.00002 * Math.sin(y * PI * 3000 / 180)
  const theta = Math.atan2(y, x) + 0.000003 * Math.cos(x * PI * 3000 / 180)
  return {
    lng: z * Math.cos(theta) + 0.0065,
    lat: z * Math.sin(theta) + 0.006,
  }
}

/** BD-09 -> GCJ-02. */
export function bd09ToGcj02(point: LatLng): LatLng {
  const x = point.lng - 0.0065
  const y = point.lat - 0.006
  const z = Math.sqrt(x * x + y * y) - 0.00002 * Math.sin(y * PI * 3000 / 180)
  const theta = Math.atan2(y, x) - 0.000003 * Math.cos(x * PI * 3000 / 180)
  return { lng: z * Math.cos(theta), lat: z * Math.sin(theta) }
}

export function convertDatum(point: LatLng, from: Datum, to: Datum): LatLng {
  if (from === to) return { ...point }
  const wgs =
    from === 'wgs84'
      ? point
      : from === 'gcj02'
        ? gcj02ToWgs84(point)
        : gcj02ToWgs84(bd09ToGcj02(point))
  if (to === 'wgs84') return wgs
  const gcj = wgs84ToGcj02(wgs)
  return to === 'gcj02' ? gcj : gcj02ToBd09(gcj)
}

/* ------------------------------------------------------------------ */
/* Map providers: one interface, per-country adapter                  */
/* ------------------------------------------------------------------ */

export interface MapPlace {
  name: string
  /** Canonical WGS-84. */
  point?: LatLng
  /** Local-script address for taxi drivers / local apps. */
  localAddress?: string
}

export interface MapProvider {
  id: string
  label: string
  datum: Datum
  /** Deep link that opens the place in the provider's app/site. */
  deepLink(place: MapPlace): string
  /** Embeddable map URL, or null when deep-link-only (no key). */
  embedUrl(place: MapPlace): string | null
}

const q = (s: string) => encodeURIComponent(s)

export const osmProvider: MapProvider = {
  id: 'osm',
  label: 'OpenStreetMap',
  datum: 'wgs84',
  deepLink(place) {
    return place.point
      ? `https://www.openstreetmap.org/?mlat=${place.point.lat}&mlon=${place.point.lng}#map=16/${place.point.lat}/${place.point.lng}`
      : `https://www.openstreetmap.org/search?query=${q(place.name)}`
  },
  embedUrl(place) {
    if (!place.point) return null
    const { lat, lng } = place.point
    const d = 0.01
    return `https://www.openstreetmap.org/export/embed.html?bbox=${lng - d}%2C${lat - d}%2C${lng + d}%2C${lat + d}&layer=mapnik&marker=${lat}%2C${lng}`
  },
}

export const amapProvider: MapProvider = {
  id: 'amap',
  label: 'Amap 高德地图',
  datum: 'gcj02',
  deepLink(place) {
    if (place.point) {
      const gcj = convertDatum(place.point, 'wgs84', 'gcj02')
      return `https://uri.amap.com/marker?position=${gcj.lng},${gcj.lat}&name=${q(place.name)}&coordinate=gaode&callnative=1`
    }
    return `https://uri.amap.com/search?keyword=${q(place.localAddress ?? place.name)}&callnative=1`
  },
  // Embedded Amap JS API needs a developer key; deep-link only
  // until a free-tier path is verified. No added cost rule.
  embedUrl: () => null,
}

export const baiduProvider: MapProvider = {
  id: 'baidu',
  label: 'Baidu Maps 百度地图',
  datum: 'bd09',
  deepLink(place) {
    if (place.point) {
      const bd = convertDatum(place.point, 'wgs84', 'bd09')
      return `https://api.map.baidu.com/marker?location=${bd.lat},${bd.lng}&title=${q(place.name)}&content=${q(place.localAddress ?? place.name)}&output=html&coord_type=bd09ll`
    }
    return `https://api.map.baidu.com/geocoder?address=${q(place.localAddress ?? place.name)}&output=html`
  },
  embedUrl: () => null,
}

export const naverProvider: MapProvider = {
  id: 'naver',
  label: 'Naver Map 네이버지도',
  datum: 'wgs84',
  deepLink(place) {
    return place.point
      ? `https://map.naver.com/p/search/${q(place.name)}?c=${place.point.lng},${place.point.lat},16,0,0,0,dh`
      : `https://map.naver.com/p/search/${q(place.localAddress ?? place.name)}`
  },
  embedUrl: () => null,
}

export const kakaoProvider: MapProvider = {
  id: 'kakao',
  label: 'KakaoMap 카카오맵',
  datum: 'wgs84',
  deepLink(place) {
    return place.point
      ? `https://map.kakao.com/link/map/${q(place.name)},${place.point.lat},${place.point.lng}`
      : `https://map.kakao.com/link/search/${q(place.localAddress ?? place.name)}`
  },
  embedUrl: () => null,
}

export const MAP_PROVIDERS: Record<string, MapProvider> = {
  osm: osmProvider,
  amap: amapProvider,
  baidu: baiduProvider,
  naver: naverProvider,
  kakao: kakaoProvider,
}

/** Default provider per country code; OSM everywhere else. */
export function mapProviderForCountry(countryCode: string): MapProvider {
  switch (countryCode.toUpperCase()) {
    case 'CN':
      return amapProvider
    case 'KR':
      return naverProvider
    default:
      return osmProvider
  }
}
