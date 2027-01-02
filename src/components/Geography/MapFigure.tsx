import type {
  GeographyMapData,
  GeographyMapSpec,
} from '@/lib/geography/types'

/**
 * Static SVG map rendered at build/request time from the
 * Natural Earth 110m basemap (public domain; see
 * scripts/geography-build-basemap.mjs), passed in as props
 * from the externalized map pool object
 * (public/geography-content/map-data.json, loaded server-side
 * via src/lib/geography/unit-data.ts — never imported, Worker
 * bundle limit). No tiles, no keys, no runtime provider.
 *
 * Projection honesty: the renderer implements the projection
 * named in the map spec where it can — Equal Earth (equal-area,
 * incl. the 10°E and Pacific 180° centres writers specify),
 * Natural Earth, regional Albers equal-area conic (standard
 * parallels and central meridian derived from the highlighted
 * extent and stated in the caption), polar azimuthal
 * equidistant / equal-area, and spherical transverse Mercator.
 * Schematic/diagram specs get no invented projection: their
 * highlights, if any, render as an Equal Earth locator inset
 * and the caption says so. Every caption states spec and
 * rendered projection side by side so any remaining gap is
 * visible, never laundered.
 *
 * Names: highlightRegions/pointMarkers are join keys against
 * the basemap; displayNames (or the built-in current-name
 * table, e.g. Turkey -> Türkiye) supplies the reader-facing
 * label. Small states — explicit pointMarkers, places absent
 * from 110m polygons, and highlighted polygons under ~10px —
 * render as a labelled point marker (amber disc, teal ring,
 * direct text label, leader line when the label is displaced
 * to avoid collision) and are listed in the caption, so
 * identification never rests on colour alone. A highlight or
 * point marker that resolves to nothing throws, failing the
 * build instead of silently dropping the place (the gates in
 * scripts/geography-gates.mjs enforce the same rule on the
 * content files before sync).
 *
 * Boundaries (build/boundary-spec.md): the 110m basemap is a
 * Natural Earth de facto depiction; no United Nations map
 * geometry is used and no United Nations presentation is
 * claimed. The contested overlay in map-data.json adds dashed outline +
 * hatching on contested-status polygons (Western Sahara,
 * Somaliland, Northern Cyprus, Palestine, Taiwan, Kosovo;
 * Somaliland/Northern Cyprus highlights follow Somalia/Cyprus,
 * the others never inherit but may be directly highlighted with
 * hatching retained), a dash-dot schematic Kashmir Line of
 * Control (a line of control, not a claim line), dashed schematic
 * claim lines (Crimea/Donbas inside recognised boundaries),
 * and a schematic Crimea fill override (Crimea lies in the
 * basemap Russia polygon; the override gives it Ukraine's fill,
 * never Russia's). Overlay geometry is original, drawn for this
 * course. Antarctic claim sectors are not drawn. Every caption
 * states what is drawn in frame vs not; positions are
 * attributed in unit prose.
 *
 * Thematic honesty: choropleth shading, flow arcs and
 * proportional symbols render only from values/endpoints that
 * actually join in the spec (chartData labels resolving to
 * basemap places, "A -> B" flow labels). Where the spec names
 * a dataset but carries no joinable values, nothing is
 * fabricated: highlights stay locator-only and the caption
 * says so. Small-state point markers get a true enlarged
 * inset (same projection, refitted, labelled not-to-scale).
 */

type BasemapCountry = GeographyMapData['basemap']['countries'][number]
type ContestedData = GeographyMapData['contested']

/**
 * Derived lookup structures for one map pool object, cached by
 * object identity (the loader returns one cached object per
 * isolate/process, so derivation happens once).
 */
interface MapDataContext {
  countries: BasemapCountry[]
  aliases: Record<string, string>
  points: Record<string, [number, number] | string>
  contested: ContestedData
  contestedByName: Map<string, ContestedData['polygons'][number]>
  countryBbox: Map<string, [number, number, number, number]>
}

const contextCache = new WeakMap<GeographyMapData, MapDataContext>()

function mapDataContext(data: GeographyMapData): MapDataContext {
  let ctx = contextCache.get(data)
  if (ctx) return ctx
  const countries = data.basemap.countries
  ctx = {
    countries,
    aliases: data.aliases,
    points: data.points,
    contested: data.contested,
    contestedByName: new Map(
      data.contested.polygons.map((entry) => [entry.basemapName, entry]),
    ),
    // Lon/lat bbox per country, for inset culling.
    countryBbox: new Map(
      countries.map((country) => {
        let minLon = 180
        let maxLon = -180
        let minLat = 90
        let maxLat = -90
        for (const poly of country.polygons) {
          for (const ring of poly) {
            for (const [lon, lat] of ring) {
              if (lon < minLon) minLon = lon
              if (lon > maxLon) maxLon = lon
              if (lat < minLat) minLat = lat
              if (lat > maxLat) maxLat = lat
            }
          }
        }
        return [country.name, [minLon, minLat, maxLon, maxLat]] as [
          string,
          [number, number, number, number],
        ]
      }),
    ),
  }
  contextCache.set(data, ctx)
  return ctx
}

/**
 * Current reader-facing names for basemap join keys whose
 * 110m name is dated. Content displayNames override this.
 */
const CURRENT_NAMES: Record<string, string> = {
  Turkey: 'Türkiye',
  'Ivory Coast': 'Côte d’Ivoire',
  'Dem. Rep. Congo': 'Democratic Republic of the Congo',
  'Central African Rep.': 'Central African Republic',
  'Dominican Rep.': 'Dominican Republic',
  'Bosnia and Herz.': 'Bosnia and Herzegovina',
  'Eq. Guinea': 'Equatorial Guinea',
  'Marshall Is.': 'Marshall Islands',
  'Solomon Is.': 'Solomon Islands',
  'Falkland Is.': 'Falkland Islands',
  'Fr. Polynesia': 'French Polynesia',
  'Antigua and Barb.': 'Antigua and Barbuda',
  'S. Sudan': 'South Sudan',
  'W. Sahara': 'Western Sahara',
  'N. Cyprus': 'Northern Cyprus',
}

const W = 960
const H = 500
const DEG = Math.PI / 180

type RawProject = (lon: number, lat: number) => [number, number]

const wrapLon = (lon: number, centre: number): number => {
  let d = (lon - centre) % 360
  if (d > 180) d -= 360
  if (d < -180) d += 360
  return d
}

/** Equal Earth (Šavrič, Patterson & Jenny 2019), equal-area. */
function equalEarth(centreLon: number): RawProject {
  const A1 = 1.340264
  const A2 = -0.081106
  const A3 = 0.000893
  const A4 = 0.003796
  const M = Math.sqrt(3) / 2
  return (lon, lat) => {
    const phi = Math.max(-90, Math.min(90, lat)) * DEG
    const lambda = wrapLon(lon, centreLon) * DEG
    const theta = Math.asin(M * Math.sin(phi))
    const t2 = theta * theta
    const t6 = t2 * t2 * t2
    const x =
      (2 * Math.sqrt(3) * lambda * Math.cos(theta)) /
      (3 * (A1 + 3 * A2 * t2 + t6 * (7 * A3 + 9 * A4 * t2)))
    const y = theta * (A1 + A2 * t2 + t6 * (A3 + A4 * t2))
    return [x, y]
  }
}

/** Natural Earth compromise projection (Šavrič et al.). */
function naturalEarth(centreLon: number): RawProject {
  return (lon, lat) => {
    const phi = Math.max(-84, Math.min(84, lat)) * DEG
    const lambda = wrapLon(lon, centreLon) * DEG
    const p2 = phi * phi
    const p4 = p2 * p2
    const x =
      lambda *
      (0.8707 - 0.131979 * p2 - 0.013791 * p4 + 0.003971 * p4 * p4 * p2 -
        0.001529 * p4 * p4 * p4)
    const y =
      phi *
      (1.007226 + 0.015085 * p2 - 0.044475 * p4 + 0.028874 * p4 * p2 -
        0.005916 * p4 * p4)
    return [x, y]
  }
}

/** Spherical Albers equal-area conic. */
function albers(
  centreLon: number,
  centreLat: number,
  parallel1: number,
  parallel2: number,
): RawProject {
  const phi0 = centreLat * DEG
  const phi1 = parallel1 * DEG
  const phi2 = parallel2 * DEG
  const n =
    Math.abs(phi1 - phi2) < 1e-9
      ? Math.sin(phi1)
      : (Math.sin(phi1) + Math.sin(phi2)) / 2
  const thetaScale = n === 0 ? 1e-9 : n
  const c = Math.cos(phi1) ** 2 + 2 * n * Math.sin(phi1)
  const rho0 = Math.sqrt(Math.max(0, c - 2 * n * Math.sin(phi0))) / thetaScale
  return (lon, lat) => {
    const phi = Math.max(-89, Math.min(89, lat)) * DEG
    const theta = n * wrapLon(lon, centreLon) * DEG
    const rho =
      Math.sqrt(Math.max(0, c - 2 * n * Math.sin(phi))) / thetaScale
    return [rho * Math.sin(theta), rho0 - rho * Math.cos(theta)]
  }
}

/** Polar azimuthal: equidistant or Lambert equal-area. */
function polarAzimuthal(
  pole: 'north' | 'south',
  equalArea: boolean,
): RawProject {
  return (lon, lat) => {
    const phi = Math.max(-90, Math.min(90, lat)) * DEG
    const lambda = lon * DEG
    // Angular distance from the pole.
    const c = pole === 'north' ? Math.PI / 2 - phi : Math.PI / 2 + phi
    const r = equalArea ? 2 * Math.sin(c / 2) : c
    const sign = pole === 'north' ? 1 : -1
    return [r * Math.sin(lambda), -sign * r * Math.cos(lambda)]
  }
}

/** Spherical transverse Mercator. */
function transverseMercator(centreLon: number): RawProject {
  return (lon, lat) => {
    const phi = Math.max(-84, Math.min(84, lat)) * DEG
    const lambda = wrapLon(lon, centreLon) * DEG
    const b = Math.cos(phi) * Math.sin(lambda)
    const x = 0.5 * Math.log((1 + b) / Math.max(1e-9, 1 - b))
    const y = Math.atan2(Math.tan(phi), Math.cos(lambda))
    return [x, y]
  }
}

interface Resolution {
  region: string
  countries: BasemapCountry[]
  point?: [number, number]
}

function resolveRegion(ctx: MapDataContext, region: string): Resolution {
  const wanted = ctx.aliases[region] ?? region
  const countries = ctx.countries.filter(
    (country) =>
      country.name === wanted ||
      country.long === wanted ||
      country.iso === wanted ||
      country.continent === wanted ||
      country.region === wanted ||
      country.subregion === wanted,
  )
  const point = ctx.points[wanted] ?? ctx.points[region]
  return {
    region,
    countries,
    point: Array.isArray(point) ? point : undefined,
  }
}

export function resolveHighlightRegions(
  data: GeographyMapData,
  regions: string[],
): {
  matched: Set<string>
  points: { name: string; lon: number; lat: number }[]
  unmatched: string[]
} {
  const matched = new Set<string>()
  const points: { name: string; lon: number; lat: number }[] = []
  const unmatched: string[] = []
  for (const region of regions) {
    const { countries, point } = resolveRegion(mapDataContext(data), region)
    if (countries.length > 0) {
      for (const country of countries) matched.add(country.name)
    } else if (point) {
      points.push({ name: region, lon: point[0], lat: point[1] })
    } else {
      unmatched.push(region)
    }
  }
  return { matched, points, unmatched }
}

/** Centre (circular-mean lon, mean lat) of a country's largest ring. */
function largestRingCentre(country: BasemapCountry): [number, number] {
  let best: number[][] = []
  for (const poly of country.polygons) {
    for (const ring of poly) {
      if (ring.length > best.length) best = ring
    }
  }
  if (best.length === 0) return [0, 0]
  let sx = 0
  let sy = 0
  let lat = 0
  for (const [lon, la] of best) {
    sx += Math.cos(lon * DEG)
    sy += Math.sin(lon * DEG)
    lat += la
  }
  return [Math.atan2(sy, sx) / DEG, lat / best.length]
}

function formatLon(lon: number): string {
  const rounded = Math.round(lon)
  if (rounded === 0) return '0°'
  return `${Math.abs(rounded)}°${rounded > 0 ? 'E' : 'W'}`
}

function formatLat(lat: number): string {
  const rounded = Math.round(lat)
  if (rounded === 0) return '0°'
  return `${Math.abs(rounded)}°${rounded > 0 ? 'N' : 'S'}`
}

/** Central meridian named in the spec, if any. */
function specCentreLon(projection: string): number | null {
  const p = projection.toLowerCase()
  if (p.includes('pacific-centred') || p.includes('pacific-centered')) {
    return 180
  }
  const centred = p.match(
    /cent(?:red|ered|ral meridian)[^0-9-]*(-?\d+(?:\.\d+)?)\s*°?\s*([ew])?/,
  )
  if (centred) {
    const value = Number(centred[1])
    return centred[2] === 'w' ? -value : value
  }
  const degreeCentre = p.match(/(-?\d+(?:\.\d+)?)\s*degree centre/)
  if (degreeCentre) return Number(degreeCentre[1])
  return null
}

interface ChosenProjection {
  raw: RawProject
  /** What was actually rendered, for the caption. */
  rendered: string
  /** Fit the frame to the highlighted extent instead of the world. */
  regional: boolean
  /** Draw Antarctica (polar view or explicitly highlighted). */
  includeAntarctica: boolean
}

function chooseProjection(
  map: GeographyMapSpec,
  resolutions: Resolution[],
): ChosenProjection {
  const spec = map.projection.toLowerCase()
  const centre = specCentreLon(map.projection)
  const antarcticaHighlighted = resolutions.some((r) =>
    r.countries.some((c) => c.name === 'Antarctica'),
  )

  if (spec.includes('azimuthal')) {
    const pole = spec.includes('south pole') ? 'south' : 'north'
    const equalArea = spec.includes('equal-area') || spec.includes('equal area')
    return {
      raw: polarAzimuthal(pole, equalArea),
      rendered: `${pole === 'north' ? 'North' : 'South'} Pole azimuthal ${
        equalArea ? 'equal-area (Lambert)' : 'equidistant'
      }`,
      regional: true,
      includeAntarctica: pole === 'south' || antarcticaHighlighted,
    }
  }

  if (spec.includes('transverse mercator')) {
    const centres = resolutions.flatMap((r) =>
      r.countries.map((c) => largestRingCentre(c)[0]),
    )
    const centreLon = centre ?? (centres.length > 0 ? centres[0] : 0)
    return {
      raw: transverseMercator(centreLon),
      rendered: `transverse Mercator (spherical, central meridian ${formatLon(
        centreLon,
      )} derived from the highlighted extent; any equal-area inset named in the spec is not rendered)`,
      regional: true,
      includeAntarctica: antarcticaHighlighted,
    }
  }

  if (spec.includes('albers')) {
    // Standard parallels at the sixth-points of the highlighted
    // latitude range, central meridian at its circular mean —
    // derived from the data, and stated in the caption, rather
    // than invented per region.
    const vertices = resolutions.flatMap((r) =>
      r.countries.flatMap((c) =>
        c.polygons.flatMap((poly) => poly.flatMap((ring) => ring)),
      ),
    )
    const markerPoints = resolutions
      .map((r) => r.point)
      .filter((p): p is [number, number] => p !== undefined)
    const lats = [
      ...vertices.map((v) => v[1]),
      ...markerPoints.map((p) => p[1]),
    ]
    const lons = [
      ...vertices.map((v) => v[0]),
      ...markerPoints.map((p) => p[0]),
    ]
    if (lats.length === 0) {
      return {
        raw: equalEarth(centre ?? 0),
        rendered: 'Equal Earth (equal-area) locator — no highlighted extent to derive Albers parameters from',
        regional: false,
        includeAntarctica: antarcticaHighlighted,
      }
    }
    const latMin = Math.min(...lats)
    const latMax = Math.max(...lats)
    const span = Math.max(4, latMax - latMin)
    const parallel1 = latMin + span / 6
    const parallel2 = latMax - span / 6
    const centreLat = (latMin + latMax) / 2
    const sx = lons.reduce((n, lon) => n + Math.cos(lon * DEG), 0)
    const sy = lons.reduce((n, lon) => n + Math.sin(lon * DEG), 0)
    const centreLon = centre ?? Math.atan2(sy, sx) / DEG
    return {
      raw: albers(centreLon, centreLat, parallel1, parallel2),
      rendered: `Albers equal-area conic (standard parallels ${formatLat(
        parallel1,
      )}, ${formatLat(parallel2)}; central meridian ${formatLon(
        centreLon,
      )} — derived from the highlighted extent)`,
      regional: true,
      includeAntarctica: antarcticaHighlighted,
    }
  }

  if (spec.includes('natural earth')) {
    const centreLon = centre ?? 0
    return {
      raw: naturalEarth(centreLon),
      rendered:
        centreLon === 0
          ? 'Natural Earth'
          : `Natural Earth, centred on ${formatLon(centreLon)}`,
      regional: false,
      includeAntarctica: antarcticaHighlighted,
    }
  }

  if (
    spec.includes('equal earth') ||
    spec.includes('equal-area') ||
    spec.includes('equal area') ||
    spec.includes('pacific-centred') ||
    spec.includes('pacific-centered')
  ) {
    const centreLon = centre ?? 0
    return {
      raw: equalEarth(centreLon),
      rendered:
        centreLon === 0
          ? 'Equal Earth (equal-area)'
          : `Equal Earth (equal-area), centred on ${formatLon(centreLon)}`,
      regional: false,
      includeAntarctica: antarcticaHighlighted,
    }
  }

  // Schematic / diagram / not-applicable specs: no projection is
  // claimed, so highlights render as a plain locator inset and
  // the caption says exactly that.
  return {
    raw: equalEarth(centre ?? 0),
    rendered:
      'Equal Earth (equal-area) locator inset — the spec is schematic, so no geographic projection is claimed for the diagram itself',
    regional: false,
    includeAntarctica: antarcticaHighlighted,
  }
}

interface Marker {
  name: string
  lon: number
  lat: number
}

export default function MapFigure({
  map,
  mapData,
}: {
  map: GeographyMapSpec
  mapData: GeographyMapData
}) {
  const ctx = mapDataContext(mapData)
  const COUNTRIES = ctx.countries
  const ALIASES = ctx.aliases
  const CONTESTED = ctx.contested
  const CONTESTED_BY_NAME = ctx.contestedByName
  const COUNTRY_BBOX = ctx.countryBbox
  const highlightRegions = map.highlightRegions ?? []
  const pointMarkerNames = map.pointMarkers ?? []
  const displayNames = map.displayNames ?? {}
  const displayName = (region: string): string =>
    displayNames[region] ?? CURRENT_NAMES[region] ?? region

  const resolutions = highlightRegions.map((r) => resolveRegion(ctx, r))
  const markerResolutions = pointMarkerNames.map((r) => resolveRegion(ctx, r))

  // Unmatched highlights fail the build: a place the content
  // names must never vanish from the figure silently.
  const unmatched = [
    ...resolutions
      .filter((r) => r.countries.length === 0 && !r.point)
      .map((r) => r.region),
    ...markerResolutions
      .filter((r) => r.countries.length === 0 && !r.point)
      .map((r) => r.region),
  ]
  if (unmatched.length > 0) {
    throw new Error(
      `geography map ${map.id}: highlightRegion/pointMarker does not resolve in the basemap or point locators: ${unmatched.join(', ')}`,
    )
  }

  const matched = new Set<string>()
  for (const r of resolutions) {
    for (const country of r.countries) matched.add(country.name)
  }
  // Reader-facing label per matched basemap country, so map
  // tooltips also read Türkiye, not the join key.
  const countryLabel = new Map<string, string>()
  for (const r of [...resolutions, ...markerResolutions]) {
    for (const country of r.countries) {
      if (!countryLabel.has(country.name)) {
        countryLabel.set(country.name, displayName(r.region))
      }
    }
  }
  // displayNames may name a place that is labelled but not
  // highlighted; its tooltip still uses the display name.
  for (const region of Object.keys(displayNames)) {
    for (const country of resolveRegion(ctx, region).countries) {
      if (!countryLabel.has(country.name)) {
        countryLabel.set(country.name, displayName(region))
      }
    }
  }
  const labelForCountry = (country: BasemapCountry): string =>
    countryLabel.get(country.name) ??
    CURRENT_NAMES[country.name] ??
    country.name

  const hasMapPanel = highlightRegions.length > 0 || pointMarkerNames.length > 0
  const chosen = chooseProjection(map, [...resolutions, ...markerResolutions])

  // Fit raw projection coordinates into the SVG frame. Regional
  // specs frame the highlighted extent (with padding); world
  // specs frame the inhabited world grid.
  const boundsPoints: [number, number][] = []
  if (chosen.regional) {
    for (const r of [...resolutions, ...markerResolutions]) {
      for (const country of r.countries) {
        for (const poly of country.polygons) {
          for (const ring of poly) {
            for (const [lon, lat] of ring) {
              boundsPoints.push(chosen.raw(lon, lat))
            }
          }
        }
      }
      if (r.point) boundsPoints.push(chosen.raw(r.point[0], r.point[1]))
    }
  }
  if (boundsPoints.length === 0) {
    for (let lon = -180; lon <= 180; lon += 10) {
      for (let lat = -58; lat <= 84; lat += 10) {
        boundsPoints.push(chosen.raw(lon, lat))
      }
    }
  }
  let minX = Math.min(...boundsPoints.map((p) => p[0]))
  let maxX = Math.max(...boundsPoints.map((p) => p[0]))
  let minY = Math.min(...boundsPoints.map((p) => p[1]))
  let maxY = Math.max(...boundsPoints.map((p) => p[1]))
  if (chosen.regional) {
    const padX = Math.max(0.08, (maxX - minX) * 0.22)
    const padY = Math.max(0.08, (maxY - minY) * 0.22)
    minX -= padX
    maxX += padX
    minY -= padY
    maxY += padY
  }
  const scale = Math.min(W / (maxX - minX), H / (maxY - minY))
  const offsetX = (W - (maxX - minX) * scale) / 2
  const offsetY = (H - (maxY - minY) * scale) / 2
  const project = (lon: number, lat: number): [number, number] => {
    const [x, y] = chosen.raw(lon, lat)
    return [offsetX + (x - minX) * scale, offsetY + (maxY - y) * scale]
  }

  const ringPath = (ring: number[][]): string => {
    let d = ''
    let prevLon: number | null = null
    for (const [lon, lat] of ring) {
      const [x, y] = project(lon, lat)
      const cmd = prevLon === null || Math.abs(lon - prevLon) > 180 ? 'M' : 'L'
      d += `${cmd}${x.toFixed(1)},${y.toFixed(1)}`
      prevLon = lon
    }
    return d + 'Z'
  }
  const countryPath = (country: BasemapCountry): string =>
    country.polygons.flatMap((poly) => poly.map(ringPath)).join('')

  // Point markers: explicit pointMarkers, highlights with no
  // polygon, and single-country highlights whose largest polygon
  // renders under ~10px (too small to read as a shape).
  const markers: Marker[] = []
  const addMarker = (name: string, lon: number, lat: number) => {
    const label = displayName(name)
    if (!markers.some((m) => m.name === label)) {
      markers.push({ name: label, lon, lat })
    }
  }
  for (const r of resolutions) {
    if (r.countries.length === 0 && r.point) {
      addMarker(r.region, r.point[0], r.point[1])
    } else if (r.countries.length === 1) {
      const country = r.countries[0]
      let largest: { w: number; h: number } | null = null
      for (const poly of country.polygons) {
        const pts = poly.flatMap((ring) =>
          ring.map(([lon, lat]) => project(lon, lat)),
        )
        if (pts.length === 0) continue
        const w = Math.max(...pts.map((p) => p[0])) - Math.min(...pts.map((p) => p[0]))
        const h = Math.max(...pts.map((p) => p[1])) - Math.min(...pts.map((p) => p[1]))
        if (!largest || w * h > largest.w * largest.h) largest = { w, h }
      }
      if (largest && largest.w < 10 && largest.h < 10) {
        const [lon, lat] = r.point ?? largestRingCentre(country)
        addMarker(r.region, lon, lat)
      }
    }
  }
  for (const r of markerResolutions) {
    if (r.point) {
      addMarker(r.region, r.point[0], r.point[1])
    } else if (r.countries.length >= 1) {
      const [lon, lat] = largestRingCentre(r.countries[0])
      addMarker(r.region, lon, lat)
    }
  }

  // Label placement: flip at the right edge, stagger labels
  // that would collide, leader line when displaced.
  const placedMarkers = markers
    .map((marker) => {
      const [x, y] = project(marker.lon, marker.lat)
      return { ...marker, x, y, labelX: x, labelY: y + 4, anchorEnd: x > W - 180 }
    })
    .sort((a, b) => a.y - b.y)
  for (let i = 0; i < placedMarkers.length; i++) {
    const m = placedMarkers[i]
    m.labelX = m.anchorEnd ? m.x - 10 : m.x + 10
    for (let j = 0; j < i; j++) {
      const other = placedMarkers[j]
      if (
        Math.abs(m.labelX - other.labelX) < 200 &&
        Math.abs(m.labelY - other.labelY) < 18
      ) {
        m.labelY = other.labelY + 18
      }
    }
    m.labelY = Math.max(14, Math.min(H - 8, m.labelY))
  }


  // --- Boundary overlay (map-data.json; build/boundary-spec.md) ---
  // Somaliland/Northern Cyprus sit inside the recognised
  // Somalia/Cyprus boundary, so their highlight follows it;
  // Western Sahara/Kosovo/Taiwan/Palestine never inherit a
  // highlight (direct highlight is allowed, hatching retained).
  for (const entry of CONTESTED.polygons) {
    if (entry.inheritHighlightFrom && matched.has(entry.inheritHighlightFrom)) {
      matched.add(entry.basemapName)
    }
  }
  const inFrame = (x: number, y: number) => x >= -40 && x <= W + 40 && y >= -40 && y <= H + 40
  const countryInFrame = (country: BasemapCountry) =>
    country.polygons.some((poly) =>
      poly.some((ring) => ring.some(([lon, lat]) => inFrame(...project(lon, lat)))),
    )
  const visibleContested = hasMapPanel
    ? CONTESTED.polygons.filter((entry) => {
        const country = COUNTRIES.find((c) => c.name === entry.basemapName)
        return country !== undefined && countryInFrame(country)
      })
    : []
  const visibleClaimLines = hasMapPanel
    ? CONTESTED.claimLines.filter((line) =>
        line.points.some(([lon, lat]) => inFrame(...project(lon, lat))),
      )
    : []
  const visibleFillOverrides = hasMapPanel
    ? (CONTESTED.fillOverrides ?? []).filter((entry) =>
        entry.points.some(([lon, lat]) => inFrame(...project(lon, lat))),
      )
    : []
  const antarcticaHighlighted = matched.has('Antarctica')

  // --- Thematic rendering from joinable spec values only ---
  const chart = map.chartData ?? []
  const joinLabel = (label: string) => label.replace(/\s*\([^)]*\)\s*$/, '').trim()
  interface JoinedValue { label: string; value: number; unit?: string; country?: BasemapCountry; lon: number; lat: number }
  const joinedValues: JoinedValue[] = []
  for (const datum of chart) {
    const resolution = resolveRegion(ctx, joinLabel(datum.label))
    if (resolution.countries.length === 1) {
      const [lon, lat] = resolution.point ?? largestRingCentre(resolution.countries[0])
      joinedValues.push({ label: datum.label, value: datum.value, unit: datum.unit, country: resolution.countries[0], lon, lat })
    } else if (resolution.countries.length === 0 && resolution.point) {
      joinedValues.push({ label: datum.label, value: datum.value, unit: datum.unit, lon: resolution.point[0], lat: resolution.point[1] })
    }
  }
  const schematicChart =
    chart.length > 1 &&
    (chart.every((d) => d.value === 1) ||
      chart.every((d) => (d.unit ?? '').includes('schematic category')))
  const choroplethValues =
    map.kind === 'choropleth' && !schematicChart && joinedValues.filter((v) => v.country).length >= 2
      ? joinedValues.filter((v) => v.country)
      : []
  const choroplethByCountry = new Map(choroplethValues.map((v) => [v.country!.name, v]))
  const choroplethOpacity = (value: number): number => {
    const values = choroplethValues.map((v) => v.value)
    const min = Math.min(...values)
    const max = Math.max(...values)
    if (max <= min) return 0.55
    // Log scale when the joined range spans orders of magnitude
    // (specs state log classes for such variables); linear else.
    const t =
      min > 0 && max / min > 50
        ? (Math.log(value) - Math.log(min)) / (Math.log(max) - Math.log(min))
        : (value - min) / (max - min)
    return 0.15 + 0.75 * Math.max(0, Math.min(1, t))
  }
  interface FlowArc { label: string; value: number; unit?: string; from: [number, number]; to: [number, number] }
  const flowArcs: FlowArc[] = []
  for (const datum of chart) {
    const parts = datum.label.split(/\s*(?:→|->)\s*/)
    if (parts.length !== 2) continue
    const ends = parts.map((part) => {
      const resolution = resolveRegion(ctx, joinLabel(part))
      if (resolution.point) return resolution.point
      if (resolution.countries.length === 1) return largestRingCentre(resolution.countries[0])
      return null
    })
    if (ends[0] && ends[1]) {
      flowArcs.push({ label: datum.label, value: datum.value, unit: datum.unit, from: ends[0], to: ends[1] })
    }
  }
  const proportionalValues =
    map.kind === 'diagram' &&
    /cartogram|proportional/i.test(`${map.title} ${map.normalization}`) &&
    !schematicChart &&
    joinedValues.length >= 3
      ? joinedValues
      : []
  const valueList = (values: JoinedValue[]) =>
    values.map((v) => `${v.label} ${v.value}${v.unit ? ` ${v.unit}` : ''}`).join('; ')
  let thematicNote: string | null = null
  if (choroplethValues.length > 0) {
    const unshaded = highlightRegions.filter(
      (region) => !choroplethValues.some((v) => v.label === region || v.country?.name === (ALIASES[region] ?? region)),
    )
    thematicNote = `Choropleth shading is drawn only for the ${choroplethValues.length} places with values in the spec (${valueList(choroplethValues)}); darker means larger on the stated normalization. ${unshaded.length > 0 ? `Highlighted but unshaded (no value in the spec — no data, not zero): ${unshaded.join(', ')}. ` : ''}All other countries are unshaded because the spec carries no per-country dataset join.`
  } else if (map.kind === 'choropleth') {
    thematicNote = `Spec kind is choropleth, but the spec carries no per-region values that join to the basemap (${chart.length} chart value${chart.length === 1 ? '' : 's'}, ${joinedValues.length} joinable), so no shading is drawn and none is invented: highlights are locator-only and the dataset named in the spec still needs a data join.`
  } else if (flowArcs.length > 0) {
    thematicNote = `Flow arcs are drawn for the ${flowArcs.length} origin-destination pairs stated in the spec (${flowArcs.map((a) => `${a.label} ${a.value}${a.unit ? ` ${a.unit}` : ''}`).join('; ')}); arc width is schematic unless the spec states otherwise.`
  } else if (map.kind === 'flow') {
    thematicNote = `Spec kind is flow, but the spec states no origin-destination endpoints that join to the basemap, so no flow arcs are drawn and none are invented from prose: highlights are locator-only${chart.length > 0 ? ' and the chart values are stocks/totals as labelled, not corridor volumes' : ''}.`
  } else if (proportionalValues.length > 0) {
    thematicNote = `Proportional symbols (circle area proportional to value) are drawn for the ${proportionalValues.length} places with values in the spec (${valueList(proportionalValues)}). Territory is not rescaled: this is a proportional-symbol rendering of the cartogram spec, not a territory cartogram.`
  } else if (map.kind === 'diagram' && /cartogram/i.test(map.title)) {
    thematicNote = `Spec is a cartogram, but the spec carries no per-region values that join to the basemap, so no rescaling or proportional symbols are drawn and none are invented: highlights are locator-only.`
  }

  // --- True inset zoom around small-state point markers ---
  const inset =
    placedMarkers.length > 0 && hasMapPanel
      ? (() => {
          const lons = placedMarkers.map((m) => m.lon)
          const lats = placedMarkers.map((m) => m.lat)
          const spanLon = Math.max(14, (Math.max(...lons) - Math.min(...lons)) * 1.8)
          const spanLat = Math.max(10, (Math.max(...lats) - Math.min(...lats)) * 1.8)
          const centreLon = (Math.max(...lons) + Math.min(...lons)) / 2
          const centreLat = (Math.max(...lats) + Math.min(...lats)) / 2
          const rawPts: [number, number][] = []
          for (let i = 0; i <= 4; i++) {
            for (let j = 0; j <= 4; j++) {
              rawPts.push(chosen.raw(centreLon - spanLon / 2 + (spanLon * i) / 4, centreLat - spanLat / 2 + (spanLat * j) / 4))
            }
          }
          const iMinX = Math.min(...rawPts.map((pt) => pt[0]))
          const iMaxX = Math.max(...rawPts.map((pt) => pt[0]))
          const iMinY = Math.min(...rawPts.map((pt) => pt[1]))
          const iMaxY = Math.max(...rawPts.map((pt) => pt[1]))
          const boxW = 300
          const boxH = 190
          const iScale = Math.min(boxW / (iMaxX - iMinX), boxH / (iMaxY - iMinY))
          // Only a true zoom: skip when the main frame is already
          // at least as detailed (regional specs).
          if (iScale <= scale * 1.5) return null
          const iProject = (lon: number, lat: number): [number, number] => {
            const [x, y] = chosen.raw(lon, lat)
            return [(x - iMinX) * iScale, (iMaxY - y) * iScale]
          }
          return { boxW, boxH, project: iProject, centreLon, centreLat, spanLon, spanLat }
        })()
      : null
  const svgId = map.id.replace(/[^a-zA-Z0-9_-]/g, '-')

  const highlightedLabels = [
    ...highlightRegions.map(displayName),
    ...pointMarkerNames
      .map(displayName)
      .filter((label) => !highlightRegions.map(displayName).includes(label)),
  ]

  // Value-1 sets are schematic categories, not magnitudes:
  // equal bars would claim a measurement that does not exist.
  const schematicCategories =
    chart.length > 1 &&
    (chart.every((d) => d.value === 1) ||
      chart.every((d) => (d.unit ?? '').includes('schematic category')))
  const chartMax = Math.max(1, ...chart.map((d) => Math.abs(d.value)))
  const chartMin = Math.min(0, ...chart.map((d) => d.value))
  const chartRange = chartMax - chartMin || 1
  const zeroPct = ((0 - chartMin) / chartRange) * 100

  const generatedAlt = `${map.title}. Highlighted: ${
    highlightedLabels.join(', ') || 'none'
  }. ${map.claim}`
  const altText = map.altText ?? generatedAlt

  return (
    <figure className="geo-map" id={`map-${map.id}`}>
      <figcaption className="geo-map-title">{map.title}</figcaption>
      {hasMapPanel && (
        <svg
          className="geo-map-svg"
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label={altText}
        >
          <desc>{altText}</desc>
          <defs>
            <pattern
              id={`geo-hatch-${svgId}`}
              width="7"
              height="7"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <rect width="7" height="7" className="geo-map-hatch-bg" />
              <line x1="0" y1="0" x2="0" y2="7" className="geo-map-hatch-line" />
            </pattern>
            <marker
              id={`geo-arrow-${svgId}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M0,0L10,5L0,10z" className="geo-map-flow-head" />
            </marker>
            {inset && (
              <clipPath id={`geo-inset-${svgId}`}>
                <rect x="12" y={H - inset.boxH - 12} width={inset.boxW} height={inset.boxH} />
              </clipPath>
            )}
          </defs>
          {COUNTRIES.filter(
            (c) => chosen.includeAntarctica || c.name !== 'Antarctica',
          ).map((country) => {
            const choropleth = choroplethByCountry.get(country.name)
            return (
              <path
                key={country.name}
                d={countryPath(country)}
                className={
                  choropleth
                    ? 'geo-map-land geo-map-choropleth'
                    : matched.has(country.name)
                      ? 'geo-map-land geo-map-highlight'
                      : 'geo-map-land'
                }
                style={
                  choropleth
                    ? { fillOpacity: choroplethOpacity(choropleth.value) }
                    : undefined
                }
              >
                <title>
                  {choropleth
                    ? `${labelForCountry(country)}: ${choropleth.value}${choropleth.unit ? ` ${choropleth.unit}` : ''}`
                    : labelForCountry(country)}
                </title>
              </path>
            )
          })}
          {visibleFillOverrides.map((entry) => {
            // Crimea lies in the basemap Russia polygon; the
            // schematic override takes fillFrom's highlight or
            // choropleth shading, neutral land otherwise, and
            // never neverFrom's fill (boundary-spec.md §5.3).
            const fromChoropleth = choroplethByCountry.get(entry.fillFrom)
            const highlighted = matched.has(entry.fillFrom)
            return (
              <path
                key={entry.id}
                d={
                  entry.points
                    .map(([lon, lat], i) => {
                      const [x, y] = project(lon, lat)
                      return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`
                    })
                    .join('') + 'Z'
                }
                className={
                  fromChoropleth
                    ? 'geo-map-land geo-map-choropleth'
                    : highlighted
                      ? 'geo-map-land geo-map-highlight'
                      : 'geo-map-land'
                }
                style={
                  fromChoropleth
                    ? { fillOpacity: choroplethOpacity(fromChoropleth.value) }
                    : undefined
                }
              >
                <title>{`${entry.label} (schematic, drawn for this course): ${entry.note}`}</title>
              </path>
            )
          })}
          {visibleContested.map((entry) => {
            const country = COUNTRIES.find((c) => c.name === entry.basemapName)!
            return (
              <path
                key={entry.basemapName}
                d={countryPath(country)}
                className="geo-map-contested"
                fill={`url(#geo-hatch-${svgId})`}
              >
                <title>{`${entry.label} (contested status; dashed outline and hatching): ${entry.note}`}</title>
              </path>
            )
          })}
          {visibleClaimLines.map((line) => (
            <path
              key={line.id}
              d={line.points
                .map(([lon, lat], i) => {
                  const [x, y] = project(lon, lat)
                  return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`
                })
                .join('')}
              className={
                line.id === 'kashmir-loc'
                  ? 'geo-map-control-line'
                  : 'geo-map-claim-line'
              }
            >
              <title>
                {line.id === 'kashmir-loc'
                  ? `${line.label} (dash-dot, schematic; a line of control, not a claim line): ${line.note}`
                  : `${line.label} (dashed claim line, schematic): ${line.note}`}
              </title>
            </path>
          ))}
          {flowArcs.map((arc) => {
            const [x1, y1] = project(arc.from[0], arc.from[1])
            const [x2, y2] = project(arc.to[0], arc.to[1])
            const mx = (x1 + x2) / 2
            const my = (y1 + y2) / 2 - Math.hypot(x2 - x1, y2 - y1) * 0.18
            return (
              <path
                key={arc.label}
                d={`M${x1.toFixed(1)},${y1.toFixed(1)}Q${mx.toFixed(1)},${my.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`}
                className="geo-map-flow"
                markerEnd={`url(#geo-arrow-${svgId})`}
              >
                <title>{`${arc.label}: ${arc.value}${arc.unit ? ` ${arc.unit}` : ''}`}</title>
              </path>
            )
          })}
          {proportionalValues.map((v) => {
            const [x, y] = project(v.lon, v.lat)
            const max = Math.max(...proportionalValues.map((d) => Math.abs(d.value)))
            const r = 6 + 30 * Math.sqrt(Math.abs(v.value) / (max || 1))
            return (
              <g key={v.label} className="geo-map-proportional">
                <circle cx={x} cy={y} r={r} />
                <text x={x} y={y - r - 4} textAnchor="middle">
                  {`${v.label} ${v.value}`}
                </text>
                <title>{`${v.label}: ${v.value}${v.unit ? ` ${v.unit}` : ''} (circle area proportional to value)`}</title>
              </g>
            )
          })}
          {placedMarkers.map((marker) => (
            <g key={marker.name} className="geo-map-point">
              {Math.abs(marker.labelY - (marker.y + 4)) > 10 && (
                <line
                  x1={marker.x}
                  y1={marker.y}
                  x2={marker.labelX}
                  y2={marker.labelY - 4}
                  className="geo-map-point-leader"
                />
              )}
              <circle cx={marker.x} cy={marker.y} r={7} />
              <text
                x={marker.labelX}
                y={marker.labelY}
                textAnchor={marker.anchorEnd ? 'end' : 'start'}
              >
                {marker.name}
              </text>
              <title>{`${marker.name} (point marker; too small to read as a polygon at this scale)`}</title>
            </g>
          ))}
          {inset && (
            <g className="geo-map-inset">
              <rect x="12" y={H - inset.boxH - 12} width={inset.boxW} height={inset.boxH} className="geo-map-inset-bg" />
              <g clipPath={`url(#geo-inset-${svgId})`}>
                <g transform={`translate(12 ${H - inset.boxH - 12})`}>
                  {COUNTRIES.filter((c) => {
                    if (!chosen.includeAntarctica && c.name === 'Antarctica') return false
                    const bbox = COUNTRY_BBOX.get(c.name)
                    if (!bbox) return false
                    // Cull to the inset extent (antimeridian-wide
                    // bboxes like Fiji/Russia always pass).
                    if (bbox[2] - bbox[0] > 180) return true
                    return (
                      bbox[2] >= inset.centreLon - inset.spanLon / 2 &&
                      bbox[0] <= inset.centreLon + inset.spanLon / 2 &&
                      bbox[3] >= inset.centreLat - inset.spanLat / 2 &&
                      bbox[1] <= inset.centreLat + inset.spanLat / 2
                    )
                  }).map((country) => (
                    <path
                      key={country.name}
                      d={country.polygons
                        .flatMap((poly) =>
                          poly.map((ring) => {
                            let d = ''
                            let prevLon: number | null = null
                            for (const [lon, lat] of ring) {
                              const [x, y] = inset.project(lon, lat)
                              d += `${prevLon === null || Math.abs(lon - prevLon) > 180 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`
                              prevLon = lon
                            }
                            return d + 'Z'
                          }),
                        )
                        .join('')}
                      className={
                        matched.has(country.name)
                          ? 'geo-map-land geo-map-highlight'
                          : 'geo-map-land'
                      }
                    />
                  ))}
                  {placedMarkers.map((marker) => {
                    const [x, y] = inset.project(marker.lon, marker.lat)
                    return (
                      <g key={marker.name} className="geo-map-point">
                        <circle cx={x} cy={y} r={6} />
                        <text x={x + 9} y={y + 4}>
                          {marker.name}
                        </text>
                      </g>
                    )
                  })}
                </g>
              </g>
              <text x="20" y={H - inset.boxH + 8} className="geo-map-inset-label">
                Inset: enlarged, not to main scale
              </text>
            </g>
          )}
        </svg>
      )}
      {!hasMapPanel && map.altText && (
        <p className="geo-visually-hidden">{map.altText}</p>
      )}
      {schematicCategories ? (
        <div className="geo-categories">
          <p className="geo-categories-note">
            Schematic categories — listed, not measured; no magnitude is
            implied by their order or size.
          </p>
          <ul className="geo-category-list">
            {chart.map((d) => (
              <li key={d.label} className="geo-category">
                <span>{d.label}</span>
                {d.unit && !d.unit.includes('schematic category') && (
                  <span className="geo-category-unit">{d.unit}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      ) : chart.length === 1 ? (
        <p className="geo-chart-single">
          <span className="geo-chart-label">{chart[0].label}</span>{' '}
          <span className="geo-chart-value">
            {chart[0].value}
            {chart[0].unit ? ` ${chart[0].unit}` : ''}
          </span>
        </p>
      ) : chart.length > 1 ? (
        <div
          className="geo-chart"
          role="img"
          aria-label={`Bar chart: ${chart
            .map((d) => `${d.label} ${d.value}${d.unit ? ` ${d.unit}` : ''}`)
            .join('; ')}`}
        >
          {chart.map((d) => {
            const valuePct = ((d.value - chartMin) / chartRange) * 100
            const left = Math.min(zeroPct, valuePct)
            const width = Math.max(1.5, Math.abs(valuePct - zeroPct))
            return (
              <div className="geo-chart-row" key={d.label}>
                <span className="geo-chart-label">{d.label}</span>
                <span className="geo-chart-track">
                  <span
                    className="geo-chart-bar"
                    style={{ left: `${left}%`, width: `${width}%` }}
                  />
                </span>
                <span className="geo-chart-value">
                  {d.value}
                  {d.unit ? ` ${d.unit}` : ''}
                </span>
              </div>
            )
          })}
        </div>
      ) : null}
      {map.chartNote && <p className="geo-chart-note">{map.chartNote}</p>}
      <p className="geo-map-claim">{map.claim}</p>
      <dl className="geo-map-meta">
        {highlightedLabels.length > 0 && (
          <div>
            <dt>Highlighted</dt>
            <dd>{highlightedLabels.join(', ')}</dd>
          </div>
        )}
        {placedMarkers.length > 0 && (
          <div>
            <dt>Point markers</dt>
            <dd>
              {placedMarkers.map((m) => m.name).join(', ')} — labelled point
              markers mark places too small to read as polygons at this
              scale; the label, not colour alone, carries the
              identification.
            </dd>
          </div>
        )}
        <div>
          <dt>Data</dt>
          <dd>
            {map.dataSource} · {map.license}
          </dd>
        </div>
        <div>
          <dt>Attribution</dt>
          <dd>{map.attribution}</dd>
        </div>
        <div>
          <dt>Projection</dt>
          <dd>
            Spec: {map.projection} · Rendered: {chosen.rendered}
          </dd>
        </div>
        <div>
          <dt>Normalization</dt>
          <dd>{map.normalization}</dd>
        </div>
        <div>
          <dt>Class breaks</dt>
          <dd>{map.classBreaks}</dd>
        </div>
        {hasMapPanel && (
          <div>
            <dt>Rendered boundaries</dt>
            <dd>
              Basemap geometry is Natural Earth 110m Admin 0
              Countries (public domain; pinned to
              nvkelso/natural-earth-vector commit ca96624a of
              2 June 2022), a de facto depiction; no United Nations
              map geometry is used and no United Nations
              presentation is claimed. Dashed claim lines, the
              dash-dot line of control, hatching and the Crimea
              fill override are original schematic
              geometry drawn for this course. Presentation implies
              no opinion on legal status and positions are
              attributed in the unit prose.{' '}
              {visibleContested.length > 0
                ? `Dashed outline and hatching in frame mark contested status: ${visibleContested.map((e) => `${e.label} (${e.note})`).join('; ')}. `
                : 'No contested-status polygon is in frame. '}
              {visibleClaimLines.filter((l) => l.id !== 'kashmir-loc').length > 0
                ? `Dashed claim lines drawn in frame (schematic at this scale, not surveyed boundaries): ${visibleClaimLines.filter((l) => l.id !== 'kashmir-loc').map((l) => `${l.label} (${l.note})`).join('; ')}. `
                : 'No dashed claim line is in frame. '}
              {visibleClaimLines.some((l) => l.id === 'kashmir-loc')
                ? `Dash-dot line in frame (schematic at this scale, not a surveyed boundary): ${visibleClaimLines.filter((l) => l.id === 'kashmir-loc').map((l) => `${l.label}, a line of control, not a claim line (${l.note})`).join('; ')}. `
                : ''}
              {visibleFillOverrides.length > 0
                ? `Schematic fill override in frame: ${visibleFillOverrides.map((e) => `${e.label} (${e.note})`).join('; ')}. `
                : ''}
              {antarcticaHighlighted
                ? 'Antarctic territorial claim sectors are not drawn or coloured as ownership; claims are frozen under the Antarctic Treaty and attributed in prose.'
                : ''}
            </dd>
          </div>
        )}
        {thematicNote && (
          <div>
            <dt>Thematic rendering</dt>
            <dd>{thematicNote}</dd>
          </div>
        )}
        {inset && (
          <div>
            <dt>Inset</dt>
            <dd>
              The inset enlarges the point-marker area in the same
              projection; it is not to the main map scale.
            </dd>
          </div>
        )}
        {map.boundaryNote && (
          <div>
            <dt>Boundaries</dt>
            <dd>{map.boundaryNote}</dd>
          </div>
        )}
        {map.accessibility && (
          <div>
            <dt>Accessibility</dt>
            <dd>{map.accessibility}</dd>
          </div>
        )}
      </dl>
    </figure>
  )
}
