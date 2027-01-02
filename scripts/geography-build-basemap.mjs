#!/usr/bin/env node
/**
 * Build the committed Geography basemap from Natural Earth 110m
 * Admin 0 Countries (public domain):
 *   node scripts/geography-build-basemap.mjs [--from <geojson>]
 * Without --from, fetches the GeoJSON from the Natural Earth
 * vector repository at the pinned commit ca96624a (2022-06-02;
 * committed geometry reproduced from that commit, wave 8). Simplifies rings (Douglas-Peucker, closed-
 * ring aware) and rounds coordinates, writing the `basemap`
 * key of public/geography-content/map-data.json (the
 * externalized map pool object) with attribution metadata.
 * Regenerate the registry afterwards
 * (node scripts/generate-geography-registry.mjs) so the
 * content pin matches.
 * The renderer (MapFigure) projects this with the Natural Earth
 * projection; no tiles or keyed providers anywhere.
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const SOURCE_URL =
  'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/ca96624a56bd078437bca8184e78163e5039ad19/geojson/ne_110m_admin_0_countries.geojson'

const fromArg = process.argv.indexOf('--from')
const raw =
  fromArg >= 0
    ? readFileSync(process.argv[fromArg + 1], 'utf8')
    : await (await fetch(SOURCE_URL)).text()
const src = JSON.parse(raw)
const r2 = (v) => Math.round(v * 100) / 100

function simplify(pts, tol) {
  pts = pts.slice(0, -1) // drop closing duplicate
  if (pts.length < 4) return pts
  let far = 0
  let fd = -1
  pts.forEach((p, i) => {
    const d = (p[0] - pts[0][0]) ** 2 + (p[1] - pts[0][1]) ** 2
    if (d > fd) {
      fd = d
      far = i
    }
  })
  const keep = new Array(pts.length).fill(false)
  keep[0] = keep[far] = true
  const stack = [
    [0, far],
    [far, pts.length],
  ]
  const P = (i) => pts[i % pts.length]
  while (stack.length) {
    const [a, b] = stack.pop()
    if (b - a < 2) continue
    let md = 0
    let mi = -1
    const [ax, ay] = P(a)
    const [bx, by] = P(b)
    const dx = bx - ax
    const dy = by - ay
    const L = Math.hypot(dx, dy) || 1e-9
    for (let i = a + 1; i < b; i++) {
      const p = P(i)
      const d = Math.abs(dy * p[0] - dx * p[1] + bx * ay - by * ax) / L
      if (d > md) {
        md = d
        mi = i
      }
    }
    if (md > tol && mi > 0) {
      keep[mi % pts.length] = true
      stack.push([a, mi], [mi, b])
    }
  }
  return pts.filter((_, i) => keep[i])
}

const countries = src.features
  .map((f) => {
    const p = f.properties
    const polys =
      f.geometry.type === 'Polygon'
        ? [f.geometry.coordinates]
        : f.geometry.coordinates
    return {
      name: p.NAME,
      long: p.NAME_LONG,
      iso: p.ISO_A3,
      continent: p.CONTINENT,
      region: p.REGION_UN,
      subregion: p.SUBREGION,
      polygons: polys
        .map((poly) =>
          poly
            .map((ring) =>
              simplify(
                ring.map(([x, y]) => [r2(x), r2(y)]),
                0.05,
              ),
            )
            .filter((r) => r.length > 2),
        )
        .filter((poly) => poly.length),
    }
  })
  .filter((c) => c.polygons.length)

const out = {
  source: 'Natural Earth 110m Admin 0 Countries (ne_110m_admin_0_countries)',
  license: 'Public domain',
  attribution: 'Made with Natural Earth (public domain).',
  fetchedFrom: SOURCE_URL,
  simplification: 'Douglas-Peucker 0.05 degrees, coordinates rounded to 2dp',
  countries,
}
const dest = join(ROOT, 'public/geography-content/map-data.json')
const mapData = JSON.parse(readFileSync(dest, 'utf8'))
mapData.basemap = out
writeFileSync(dest, JSON.stringify(mapData) + '\n')
console.log(
  `basemap: ${countries.length} countries, ${JSON.stringify(out).length} bytes -> ${dest}`,
)
