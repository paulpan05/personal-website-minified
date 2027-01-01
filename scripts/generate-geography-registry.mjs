#!/usr/bin/env node
/**
 * Generate src/lib/geography/meta.ts (metadata registry +
 * content pin) from the section corpus in
 * public/geography-content/.
 *
 * The corpus ships as static assets and is loaded server-side
 * through the Workers ASSETS binding (src/lib/content-store.ts),
 * never imported: importing ~7.9 MB of section JSON + basemap
 * bundles it into the single Worker script and broke the
 * 65,536 KiB upload limit (Physics PR #206 / Biology PR #215
 * pattern). Only metadata summaries + the pin stay bundled.
 *
 * Normalization is imported from src/lib/geography/normalize.ts
 * (the same code the runtime loader uses), so derived counts
 * cannot drift from what the site renders. Run after any
 * corpus change (scripts/geography-sync-content.mjs runs it);
 * scripts/geography-gates.mjs verifies pin hashes against the
 * files and fails on drift.
 */
import { createHash } from 'node:crypto'
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { register } from 'node:module'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const CONTENT_DIR = join(ROOT, 'public/geography-content')

// Resolve extensionless relative imports to .ts so plain Node
// can import normalize.ts (same mechanism as
// scripts/generate-rubric-scoring.mjs).
register(
  'data:text/javascript,' +
    encodeURIComponent(`
      import { existsSync } from 'node:fs'
      import { pathToFileURL } from 'node:url'
      export async function resolve(specifier, context, next) {
        if (specifier.startsWith('.') && context.parentURL?.startsWith('file:')) {
          const candidate = new URL(specifier, context.parentURL).pathname
          for (const path of [candidate, candidate + '.ts', candidate + '.tsx']) {
            if (existsSync(path)) return { url: pathToFileURL(path).href, shortCircuit: true }
          }
        }
        return next(specifier, context)
      }
    `),
)

const { normalizeGeographySection } = await import(
  pathToFileURL(join(ROOT, 'src/lib/geography/normalize.ts')).href
)

const sha256 = (buf) => createHash('sha256').update(buf).digest('hex')

const files = readdirSync(CONTENT_DIR)
  .filter((f) => f.endsWith('.json') && f !== 'map-data.json')
  .sort()
if (files.length === 0) throw new Error(`no section JSON in ${CONTENT_DIR}`)

const pinSections = {}
const sectionMeta = []
const seenIds = new Set()
files.forEach((file, index) => {
  const bytes = readFileSync(join(CONTENT_DIR, file))
  const section = normalizeGeographySection(JSON.parse(bytes.toString('utf8')), index)
  const slug = file.replace(/\.json$/, '')
  if (section.slug !== slug) {
    throw new Error(`${file}: section slug ${section.slug} != filename ${slug}`)
  }
  if (section.units.length === 0) return
  for (const unit of section.units) {
    if (seenIds.has(unit.id)) throw new Error(`duplicate geography unit id: ${unit.id}`)
    seenIds.add(unit.id)
  }
  pinSections[slug] = { sha256: sha256(bytes), bytes: bytes.length, units: section.units.length }
  sectionMeta.push({
    slug: section.slug,
    title: section.title,
    order: section.order,
    ...(section.block ? { block: section.block } : {}),
    summary: section.summary,
    units: section.units.map((unit) => ({
      id: unit.id,
      title: unit.title,
      section: unit.section,
      order: unit.order,
      accelerated: unit.accelerated,
      hoursNormal: unit.hoursNormal,
      hoursAccelerated: unit.hoursAccelerated,
      entryLead: unit.entry.split('. ')[0],
      cards: unit.cards.length,
      quiz: unit.quiz.length,
      practice: unit.practice.length,
      maps: unit.maps.length,
    })),
  })
})
sectionMeta.sort((a, b) => a.order - b.order)

// Map pool object is pinned alongside the sections (units: 0).
const mapBytes = readFileSync(join(CONTENT_DIR, 'map-data.json'))
pinSections['map-data'] = { sha256: sha256(mapBytes), bytes: mapBytes.length, units: 0 }

const units = sectionMeta.flatMap((s) => s.units)
const round1 = (n) => Math.round(n * 10) / 10
const totals = {
  sections: sectionMeta.length,
  units: units.length,
  acceleratedUnits: units.filter((u) => u.accelerated).length,
  cards: units.reduce((n, u) => n + u.cards, 0),
  quiz: units.reduce((n, u) => n + u.quiz, 0),
  practice: units.reduce((n, u) => n + u.practice, 0),
  maps: units.reduce((n, u) => n + u.maps, 0),
  hoursNormal: round1(units.reduce((n, u) => n + u.hoursNormal, 0)),
  hoursAccelerated: round1(
    units.filter((u) => u.accelerated).reduce((n, u) => n + u.hoursAccelerated, 0),
  ),
}

const manifest = Object.keys(pinSections)
  .sort()
  .map((slug) => `${slug}:${pinSections[slug].sha256}:${pinSections[slug].bytes}`)
  .join('\n')
const pin = {
  surface: 'geography',
  version: sha256(Buffer.from(manifest)).slice(0, 16),
  counts: {
    sections: totals.sections,
    units: totals.units,
    cards: totals.cards,
    quiz: totals.quiz,
  },
  sections: pinSections,
}

const out = `// GENERATED by scripts/generate-geography-registry.mjs — do not edit.
// Metadata registry + content pin for the Geography corpus in
// public/geography-content/ (static assets, loaded server-side
// via src/lib/content-store.ts; never imported — Worker bundle
// limit). Regenerate after corpus changes; gates verify the pin.
import type { ContentPin } from '../content-store'
import type { GeographySectionMeta } from './types'

export const GEOGRAPHY_CONTENT_PIN: ContentPin = ${JSON.stringify(pin, null, 1)}

export const GEOGRAPHY_TOTALS = ${JSON.stringify(totals, null, 1)}

export const GEOGRAPHY_SECTION_META: GeographySectionMeta[] = ${JSON.stringify(sectionMeta, null, 1)}
`
writeFileSync(join(ROOT, 'src/lib/geography/meta.ts'), out)
console.log(
  `geography registry: ${totals.sections} sections, ${totals.units} units, ${totals.cards} cards, ${totals.quiz} quiz, ${totals.maps} maps; pin ${pin.version}`,
)
