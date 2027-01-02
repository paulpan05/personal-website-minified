#!/usr/bin/env node
/**
 * Art diagram gate: every diagram renders labels extracted from
 * its own authored spec — never a generic stock drawing, never
 * alt text describing a drawing that is not shown.
 *
 * Fixture cases include the audit's known-bad examples (a
 * varnish/paint/ground/support cross-section shown for a looted
 * excavation pit; "Step 1-4" dots for the slow-looking worksheet).
 * With a content-packs directory argument, also validates every
 * diagram spec in the packs end to end (parser + readerText).
 *
 * Usage: node scripts/art-diagram-gate.mjs [--self-test] [packsDir]
 */
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { diagramAlt, diagramStructure } from '../src/lib/art/diagram-spec.ts'
import { readerText } from '../src/components/Art/readerText.ts'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
let failures = 0
const fail = (msg) => {
  failures++
  console.error(`FAIL ${msg}`)
}

// --- Fixtures -------------------------------------------------
const fixtures = [
  {
    name: 'slow-looking worksheet keeps its authored columns',
    spec: 'Original diagram: three-column worksheet (Observation | Inference | Judgment) with a 0-3 / 3-7 / 7-10 minute timeline bar above it; no artwork image.',
    layout: 'panels',
    items: ['Observation', 'Inference', 'Judgment'],
  },
  {
    name: 'stratigraphy keeps its authored layers',
    spec: 'Original stratigraphy cross-section: support, size, ground, underdrawing, paint, glaze, varnish, each labeled with function and one failure mode; drawn as stacked bands, not a photograph.',
    layout: 'panels',
    includes: ['support', 'ground', 'varnish'],
  },
  {
    name: 'staged studio sequence keeps its authored steps',
    spec: 'Staged step-sequence stills (numbered, original diagrams or photographs of hands, tool angle, and material state at each decision point): Clear and cover the table -> Place labeled materials within reach -> Compare versions and write one observation. Motion and pressure are inferred from the stages plus practice feedback; a missing intermediate stage is a production defect.',
    layout: 'sequence',
    includes: ['Clear and cover the table'],
  },
  {
    name: 'pictorial subject becomes a labelled description',
    spec: 'Original world map with dated early-image regions shown as ranges, no arrows implying spread',
    layout: 'description',
  },
]
for (const f of fixtures) {
  const s = diagramStructure(f.spec)
  if (s.layout !== f.layout) fail(`${f.name}: layout ${s.layout} != ${f.layout}`)
  if (f.items && JSON.stringify(s.items) !== JSON.stringify(f.items)) {
    fail(`${f.name}: items ${JSON.stringify(s.items)}`)
  }
  for (const want of f.includes ?? []) {
    if (!s.items.some((i) => i.includes(want))) {
      fail(`${f.name}: missing "${want}" in ${JSON.stringify(s.items)}`)
    }
  }
  if (/Step \d/.test(diagramAlt(s))) fail(`${f.name}: generic step alt`)
}

// Known-bad: labels must never appear unless the spec authors them.
const pit = diagramStructure(
  'Original diagram: excavation pit layers, spoil heap, and looters trench beside a surveyed grid',
)
if (/varnish/i.test(diagramAlt(pit))) fail('known-bad: varnish label invented')

// --- Source absence: generic drawings stay removed -------------
const unit = readFileSync(join(root, 'src/components/Art/ArtUnit.tsx'), 'utf8')
for (const banned of ["'Varnish', 'Paint'", 'Step ${', 'art-diagram-swatch']) {
  if (unit.includes(banned)) fail(`ArtUnit.tsx still contains ${banned}`)
}
if (!unit.includes('diagramStructure(visual.spec)')) {
  fail('ArtUnit.tsx does not render from diagramStructure(visual.spec)')
}

// --- Optional: every diagram in the content packs --------------
const packsDir = process.argv.slice(2).find((a) => !a.startsWith('--'))
if (packsDir) {
  if (!existsSync(packsDir)) fail(`packs dir not found: ${packsDir}`)
  let total = 0
  const layouts = {}
  for (const file of readdirSync(packsDir).filter((f) =>
    /^section-\d+\.json$/.test(f),
  )) {
    const data = JSON.parse(readFileSync(join(packsDir, file), 'utf8'))
    for (const unitData of data.units ?? data) {
      for (const visual of unitData.visuals ?? []) {
        if (visual.kind !== 'diagram') continue
        total++
        const s = diagramStructure(visual.spec)
        layouts[s.layout] = (layouts[s.layout] ?? 0) + 1
        const rendered = s.items.map(readerText).filter(Boolean)
        if (!rendered.length) {
          fail(`${unitData.id}: diagram renders no labels (${visual.spec})`)
        }
        const alt = diagramAlt({ layout: s.layout, items: rendered })
        if (/varnish/i.test(alt) && !/varnish/i.test(visual.spec)) {
          fail(`${unitData.id}: alt invents varnish label`)
        }
        if (/Step \d/.test(alt)) fail(`${unitData.id}: generic step alt`)
      }
    }
  }
  console.log(`packs: ${total} diagrams`, layouts)
  if (total === 0) fail('packs: no diagrams found')
}

if (failures) {
  console.error(`art-diagram-gate: ${failures} failure(s)`)
  process.exit(1)
}
console.log('art-diagram-gate: PASS')
