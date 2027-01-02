#!/usr/bin/env node
/** Writing externalized-content gates: pin vs
 * public/writing-content/series.json, counts, cross-reference
 * resolution, raw-corpus 404 wiring, absence of bundled prose.
 * Mutation fixture proves the pin check can fail. */
import { readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { readPinned, verifyPin } from './content-store-lib.mjs'

const repo = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const meta = readFileSync(join(repo, 'src/lib/writing/meta.ts'), 'utf8')
const pin = JSON.parse(meta.match(/WRITING_CONTENT_PIN: ContentPin = (\{[\s\S]*?\n\})\n/)[1])
const errors = verifyPin(repo, pin)
const [{ data }] = readPinned(repo, pin)
const slugs = new Set(data.pieces.map((p) => p.slug))
if (data.pieces.length !== pin.counts.units) errors.push('writing: piece count drift')
for (const piece of data.pieces) {
  for (const slug of piece.relatedSlugs ?? []) {
    if (!slugs.has(slug)) errors.push(`writing: ${piece.slug} related ${slug} unresolved`)
  }
  for (const section of piece.sections) {
    for (const paragraph of section.paragraphs) {
      if (typeof paragraph === 'string') continue
      for (const segment of paragraph) {
        if (typeof segment !== 'string' && !slugs.has(segment.pieceSlug)) {
          errors.push(`writing: ${piece.slug} cross-ref ${segment.pieceSlug} unresolved`)
        }
      }
    }
  }
}
const tampered = structuredClone(pin)
tampered.sections.series.bytes += 1
if (verifyPin(repo, tampered).length === 0) errors.push('writing: tampered-pin fixture NOT rejected')
console.log(`writing gates: ${data.pieces.length} pieces, ${data.terms.length} terms, pin ${pin.version}, errors=${errors.length}`)
errors.forEach((e) => console.log(' ', e))
process.exit(errors.length ? 1 : 0)
