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
 * Embedded maps use each ecosystem's real JS library (MapLibre
 * GL keyless default; Amap/Baidu/Tencent/Kakao/Naver/Yandex SDKs
 * key-gated via env, MapLibre fallback when a key is absent).
 * All provider URLs/templates live in registry.ts as data —
 * no hard-coded external URLs in logic (owner correction
 * Dec 26, 2026). Deep links are a secondary action only.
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
/* Map providers: registry data + datum conversion at the edge        */
/* ------------------------------------------------------------------ */

import {
  MAP_PROVIDER_REGISTRY,
  fillTemplate,
  mapProviderDef,
  mapProvidersForCountry,
  type MapProviderDef,
} from './registry'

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
  def: MapProviderDef
  /** Secondary action: open the place in the provider's app/site. */
  deepLink(place: MapPlace): string
}

function providerFromDef(def: MapProviderDef): MapProvider {
  return {
    id: def.id,
    label: def.label,
    datum: def.datum,
    def,
    deepLink(place) {
      if (!place.point) {
        return fillTemplate(def.searchTemplate, {
          name: place.name,
          address: place.localAddress ?? place.name,
        })
      }
      const converted = convertDatum(place.point, 'wgs84', def.datum)
      return fillTemplate(def.deepLinkTemplate, {
        lat: converted.lat,
        lng: converted.lng,
        name: place.name,
        address: place.localAddress ?? place.name,
      })
    },
  }
}

export const MAP_PROVIDERS: Record<string, MapProvider> = Object.fromEntries(
  MAP_PROVIDER_REGISTRY.map((def) => [def.id, providerFromDef(def)]),
)

export const osmProvider = MAP_PROVIDERS.osm
export const amapProvider = MAP_PROVIDERS.amap
export const baiduProvider = MAP_PROVIDERS.baidu
export const naverProvider = MAP_PROVIDERS.naver
export const kakaoProvider = MAP_PROVIDERS.kakao
export const tencentProvider = MAP_PROVIDERS.tencent
export const yandexProvider = MAP_PROVIDERS.yandex

/** Primary local-ecosystem provider per country; MapLibre/OSM else. */
export function mapProviderForCountry(countryCode: string): MapProvider {
  return MAP_PROVIDERS[mapProvidersForCountry(countryCode)[0].id]
}

export function mapProviderById(id: string): MapProvider {
  return MAP_PROVIDERS[mapProviderDef(id)?.id ?? 'osm']
}

export interface MapPlan {
  /** Provider whose SDK should render (fallback applied). */
  render: MapProviderDef
  /** Local-ecosystem provider the destination belongs to. */
  local: MapProviderDef
  /** True when local SDK is key-gated and no key is configured. */
  keyMissing: boolean
  keyEnvVar: string | null
}

/**
 * Resolve what renders for a destination given configured keys.
 * Keyless MapLibre always renders; a local SDK renders only when
 * its env key exists, otherwise MapLibre fallback + explicit
 * key-not-configured state. Pure — unit-tested with mocked env.
 */
export function resolveMapPlan(
  countryCode: string,
  preferredProviderId: string | null,
  configuredEnvVars: ReadonlySet<string>,
): MapPlan {
  const candidates = mapProvidersForCountry(countryCode)
  const local =
    candidates.find((c) => c.id === preferredProviderId) ?? candidates[0]
  const keyMissing =
    local.keyEnvVar !== null && !configuredEnvVars.has(local.keyEnvVar)
  return {
    render: keyMissing ? (mapProviderDef('osm') as MapProviderDef) : local,
    local,
    keyMissing,
    keyEnvVar: local.keyEnvVar,
  }
}
