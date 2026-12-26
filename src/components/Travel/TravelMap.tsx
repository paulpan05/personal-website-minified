'use client'

import { useEffect, useRef, useState } from 'react'
import { convertDatum, resolveMapPlan, type LatLng } from '@/lib/travel/geo'
import {
  fillTemplate,
  mapProvidersForCountry,
  type MapProviderDef,
} from '@/lib/travel/registry'

/**
 * Embedded interactive map: one component, per-ecosystem SDK
 * adapters (owner Dec 24, 2026: "embed each country's maps" +
 * "incorporate sources and libraries from other countries";
 * Dec 26: integrate the libraries, not hard-coded map URLs).
 *
 * MapLibre GL + OSM renders keyless everywhere. Local SDKs
 * (Amap JS API v2 via @amap/amap-jsapi-loader, Baidu BMapGL,
 * Tencent TMap GL, Kakao Maps, Naver Web Dynamic Map, Yandex
 * JS API 3.0) render when their env key is configured server-
 * side and passed in; otherwise MapLibre fallback + explicit
 * "key not configured" state. Provider URLs/templates come
 * from registry.ts data. Coordinates are canonical WGS-84 and
 * converted to the provider datum at this edge.
 */

export interface MapMarker {
  name: string
  point: LatLng
}

export interface MapKeys {
  /** providerId -> browser key (only configured ones present) */
  keys: Record<string, string>
  /** providerId -> secondary credential (Amap security code) */
  extraKeys: Record<string, string>
}

// SDK globals are untyped third-party namespaces.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyWindow = Window & Record<string, any>

const scriptPromises = new Map<string, Promise<void>>()

function loadScript(src: string): Promise<void> {
  const existing = scriptPromises.get(src)
  if (existing) return existing
  const promise = new Promise<void>((resolve, reject) => {
    const script = document.createElement('script')
    script.src = src
    script.async = true
    script.onload = () => resolve()
    script.onerror = () => reject(new Error(`SDK load failed: ${src}`))
    document.head.appendChild(script)
  })
  scriptPromises.set(src, promise)
  return promise
}

async function renderMapLibre(
  container: HTMLElement,
  def: MapProviderDef,
  center: LatLng,
  markers: MapMarker[],
): Promise<() => void> {
  const maplibre = await import('maplibre-gl')
  await import('maplibre-gl/dist/maplibre-gl.css')
  const map = new maplibre.Map({
    container,
    style: {
      version: 8,
      sources: {
        osm: {
          type: 'raster',
          tiles: [def.tileTemplate as string],
          tileSize: 256,
          attribution: def.attribution,
        },
      },
      layers: [{ id: 'osm', type: 'raster', source: 'osm' }],
    },
    center: [center.lng, center.lat],
    zoom: 11,
  })
  map.addControl(new maplibre.NavigationControl(), 'top-right')
  for (const marker of markers) {
    new maplibre.Marker()
      .setLngLat([marker.point.lng, marker.point.lat])
      .setPopup(new maplibre.Popup().setText(marker.name))
      .addTo(map)
  }
  return () => map.remove()
}

async function renderAmap(
  container: HTMLElement,
  def: MapProviderDef,
  center: LatLng,
  markers: MapMarker[],
  keys: MapKeys,
): Promise<() => void> {
  const w = window as AnyWindow
  if (keys.extraKeys[def.id]) {
    w._AMapSecurityConfig = { securityJsCode: keys.extraKeys[def.id] }
  }
  const loader = (await import('@amap/amap-jsapi-loader')).default
  const AMap = await loader.load({ key: keys.keys[def.id], version: '2.0' })
  const gcj = convertDatum(center, 'wgs84', def.datum)
  const map = new AMap.Map(container, {
    center: [gcj.lng, gcj.lat],
    zoom: 11,
  })
  for (const marker of markers) {
    const p = convertDatum(marker.point, 'wgs84', def.datum)
    map.add(
      new AMap.Marker({
        position: [p.lng, p.lat],
        title: marker.name,
      }),
    )
  }
  return () => map.destroy()
}

async function renderScriptSdk(
  container: HTMLElement,
  def: MapProviderDef,
  center: LatLng,
  markers: MapMarker[],
  keys: MapKeys,
): Promise<() => void> {
  const w = window as AnyWindow
  const src = fillTemplate(def.sdk.loaderTemplate as string, {
    key: keys.keys[def.id],
    lang: 'en_US',
  })
  await loadScript(src)
  const c = convertDatum(center, 'wgs84', def.datum)
  const pts = markers.map((m) => ({
    name: m.name,
    p: convertDatum(m.point, 'wgs84', def.datum),
  }))

  switch (def.id) {
    case 'baidu': {
      const BMapGL = w.BMapGL
      const map = new BMapGL.Map(container)
      map.centerAndZoom(new BMapGL.Point(c.lng, c.lat), 11)
      map.enableScrollWheelZoom(true)
      for (const { name, p } of pts) {
        const marker = new BMapGL.Marker(new BMapGL.Point(p.lng, p.lat))
        marker.setTitle(name)
        map.addOverlay(marker)
      }
      return () => map.destroy?.()
    }
    case 'tencent': {
      const TMap = w.TMap
      const map = new TMap.Map(container, {
        center: new TMap.LatLng(c.lat, c.lng),
        zoom: 11,
      })
      new TMap.MultiMarker({
        map,
        geometries: pts.map(({ name, p }, i) => ({
          id: String(i),
          position: new TMap.LatLng(p.lat, p.lng),
          properties: { title: name },
        })),
      })
      return () => map.destroy()
    }
    case 'kakao': {
      await new Promise<void>((resolve) => w.kakao.maps.load(resolve))
      const kakao = w.kakao
      const map = new kakao.maps.Map(container, {
        center: new kakao.maps.LatLng(c.lat, c.lng),
        level: 7,
      })
      for (const { name, p } of pts) {
        new kakao.maps.Marker({
          map,
          position: new kakao.maps.LatLng(p.lat, p.lng),
          title: name,
        })
      }
      return () => {}
    }
    case 'naver': {
      const naver = w.naver
      const map = new naver.maps.Map(container, {
        center: new naver.maps.LatLng(c.lat, c.lng),
        zoom: 11,
      })
      for (const { name, p } of pts) {
        new naver.maps.Marker({
          map,
          position: new naver.maps.LatLng(p.lat, p.lng),
          title: name,
        })
      }
      return () => map.destroy?.()
    }
    case 'yandex': {
      await w.ymaps3.ready
      const { YMap, YMapDefaultSchemeLayer, YMapDefaultFeaturesLayer, YMapMarker } =
        w.ymaps3
      const map = new YMap(container, {
        location: { center: [c.lng, c.lat], zoom: 11 },
      })
      map.addChild(new YMapDefaultSchemeLayer())
      map.addChild(new YMapDefaultFeaturesLayer())
      for (const { name, p } of pts) {
        const el = document.createElement('div')
        el.className = 'travel-map-pin'
        el.title = name
        el.textContent = '📍'
        map.addChild(
          new YMapMarker({ coordinates: [p.lng, p.lat] }, el),
        )
      }
      return () => map.destroy()
    }
    default:
      throw new Error(`no SDK adapter for provider ${def.id}`)
  }
}

export function TravelMap({
  countryCode,
  center,
  markers,
  mapKeys,
}: {
  countryCode: string
  center: LatLng
  markers: MapMarker[]
  mapKeys: MapKeys
}) {
  const candidates = mapProvidersForCountry(countryCode)
  const [preferred, setPreferred] = useState(candidates[0].id)
  const [status, setStatus] = useState<'loading' | 'ready' | 'fallback'>(
    'loading',
  )
  const containerRef = useRef<HTMLDivElement>(null)
  const configured = new Set(
    Object.keys(mapKeys.keys)
      .map((id) => candidates.find((c) => c.id === id)?.keyEnvVar)
      .filter((v): v is string => Boolean(v)),
  )
  const plan = resolveMapPlan(countryCode, preferred, configured)

  useEffect(() => {
    let cleanup: (() => void) | undefined
    let cancelled = false
    const container = containerRef.current
    if (!container) return
    container.innerHTML = ''
    const render = async () => {
      try {
        if (plan.render.id === 'osm') {
          cleanup = await renderMapLibre(container, plan.render, center, markers)
        } else if (plan.render.sdk.kind === 'npm') {
          cleanup = await renderAmap(container, plan.render, center, markers, mapKeys)
        } else {
          cleanup = await renderScriptSdk(
            container,
            plan.render,
            center,
            markers,
            mapKeys,
          )
        }
        if (!cancelled) setStatus(plan.keyMissing ? 'fallback' : 'ready')
      } catch {
        // SDK failed (key invalid, network, quota): MapLibre fallback.
        try {
          container.innerHTML = ''
          const { mapProviderDef } = await import('@/lib/travel/registry')
          cleanup = await renderMapLibre(
            container,
            mapProviderDef('osm') as MapProviderDef,
            center,
            markers,
          )
        } catch {
          /* leave empty container + status text */
        }
        if (!cancelled) setStatus('fallback')
      }
    }
    void render()
    return () => {
      cancelled = true
      cleanup?.()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plan.render.id, plan.keyMissing, center.lat, center.lng])

  return (
    <div>
      {candidates.length > 1 ? (
        <div className="travel-map-switch" role="group" aria-label="Map provider">
          {candidates.map((candidate) => (
            <button
              key={candidate.id}
              type="button"
              aria-pressed={preferred === candidate.id}
              onClick={() => setPreferred(candidate.id)}
            >
              {candidate.label}
            </button>
          ))}
        </div>
      ) : null}
      <div
        ref={containerRef}
        className="travel-map"
        data-map-provider={plan.render.id}
        data-map-status={status}
        aria-label={`Map (${plan.render.label})`}
      />
      <p className="travel-meta">
        {plan.keyMissing ? (
          <>
            {plan.local.label} key not configured ({plan.keyEnvVar}) — showing
            MapLibre/OpenStreetMap fallback.{' '}
            {plan.local.registrationUrl ? (
              <a href={plan.local.registrationUrl} target="_blank" rel="noreferrer">
                Register a free key ↗
              </a>
            ) : null}
          </>
        ) : status === 'fallback' ? (
          <>
            {plan.local.label} SDK failed to load — showing
            MapLibre/OpenStreetMap fallback.
          </>
        ) : (
          <>
            {plan.render.label} · datum {plan.render.datum} · {plan.render.attribution}
          </>
        )}
      </p>
    </div>
  )
}
