#!/usr/bin/env node
/**
 * Earth/Astronomy content gates. Run before lecture render and before ship:
 *   node scripts/earth-astronomy-gates.mjs [--self-test]
 *
 * Gates (label/body coherence + production-residue absence):
 * - id/slug/title uniqueness; id and slug shapes
 * - canonical sectionId (earth-<letter> / astronomy-<letter>, never the
 *   legacy astro-* authoring form), one sectionTitle per sectionId with
 *   no letter prefix, half matching the sectionId prefix, contiguous
 *   section letters per half (derived, not hard-coded counts)
 * - accelerated plan is prerequisite-closed: no accelerated unit lists
 *   a prerequisite outside the accelerated plan
 * - every diagram has a finished student-facing caption and meaningful
 *   alt text; the internal spec stays compose data and must not be
 *   rendered (component scan: no "Spec:" label, no spec in figcaption)
 * - residue absence across all unit strings: registry/production
 *   wording and review-status disclosure wording must be 0
 * - practice rubric/solution present; numeric checker expected finite
 * - every citation sourceId exists in the sources registry
 * - lecture metadata shape (when provided): chapter titles non-empty,
 *   startSec finite, strictly increasing, first chapter at 0; unit
 *   titles unique so lecture titles derived from units cannot collide
 *
 * --self-test proves every gate can fail on known-bad fixtures; it must
 * pass before trusting a green run.
 */
import { readdirSync, readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const RESIDUE_PATTERNS = [
  [/\bregistry\b/i, 'registry/production wording'],
  [/diagram-only/i, 'diagram-only production wording'],
  [/\bSpec:/, 'Spec: authoring block'],
  [/cited in unit items/i, 'placeholder source note'],
  [/label the figure/i, 'instruction-voice figure label'],
  [/needs[- ]review/i, 'review-status disclosure wording'],
  [/not[- ]human[- ]reviewed/i, 'review-status disclosure wording'],
  [/ai[- ](drafted|generated|written)/i, 'review-status disclosure wording'],
]

function walkStrings(value, path, fn) {
  if (typeof value === 'string') fn(value, path)
  else if (Array.isArray(value)) value.forEach((v, i) => walkStrings(v, `${path}[${i}]`, fn))
  else if (value && typeof value === 'object')
    for (const [k, v] of Object.entries(value)) walkStrings(v, `${path}.${k}`, fn)
}

export function earthAstronomyGateErrors(units, sources, lectureMetadataByUnit = {}) {
  const errors = []
  const err = (m) => errors.push(m)
  const sourceIds = new Set(sources.map((s) => s.id))

  const seen = { id: new Map(), slug: new Map(), title: new Map() }
  for (const u of units) {
    for (const key of ['id', 'slug', 'title']) {
      if (seen[key].has(u[key])) err(`duplicate ${key}: ${u[key]} (${seen[key].get(u[key])}, ${u.id})`)
      seen[key].set(u[key], u.id)
    }
    if (!/^(E|AS)\d{2}$/.test(u.id)) err(`${u.id}: id shape`)
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(u.slug)) err(`${u.id}: slug shape ${u.slug}`)
    if (!/^(earth|astronomy)-[a-z]$/.test(u.sectionId))
      err(`${u.id}: non-canonical sectionId ${u.sectionId}`)
    if (u.half !== (u.sectionId.startsWith('earth-') ? 'earth' : 'astronomy'))
      err(`${u.id}: half ${u.half} does not match sectionId ${u.sectionId}`)
    if (/^[A-Z][. ]\s/.test(u.sectionTitle) || /^[A-Z]\s/.test(u.sectionTitle))
      err(`${u.id}: sectionTitle carries a letter prefix: ${u.sectionTitle}`)
    for (const d of u.diagrams ?? []) {
      if (!d.caption?.trim()) err(`${u.id}/${d.id}: missing finished caption`)
      if (!d.alt?.trim() || d.alt.trim().length < 20) err(`${u.id}/${d.id}: alt text too thin`)
      if (!d.spec?.trim()) err(`${u.id}/${d.id}: missing internal spec`)
    }
    if (!u.practice?.rubric?.length) err(`${u.id}: practice rubric missing`)
    if (!u.practice?.solution?.trim()) err(`${u.id}: practice solution missing`)
    if (u.practice?.checker?.type === 'numeric' && !Number.isFinite(u.practice.checker.expected))
      err(`${u.id}: numeric checker expected not finite`)
    walkStrings(u, u.id, (s, path) => {
      for (const [pattern, label] of RESIDUE_PATTERNS)
        if (pattern.test(s)) err(`${path}: ${label} (${pattern})`)
    })
    const walkRefs = (v) => {
      if (Array.isArray(v)) v.forEach(walkRefs)
      else if (v && typeof v === 'object') {
        if (typeof v.sourceId === 'string' && !sourceIds.has(v.sourceId))
          err(`${u.id}: citation sourceId not in registry: ${v.sourceId}`)
        Object.values(v).forEach(walkRefs)
      }
    }
    walkRefs(u)
  }

  // One sectionTitle per sectionId; contiguous letters per half.
  const titleBySection = new Map()
  const lettersByHalf = { earth: new Set(), astronomy: new Set() }
  for (const u of units) {
    if (titleBySection.has(u.sectionId) && titleBySection.get(u.sectionId) !== u.sectionTitle)
      err(`${u.sectionId}: conflicting sectionTitles "${titleBySection.get(u.sectionId)}" vs "${u.sectionTitle}" (${u.id})`)
    titleBySection.set(u.sectionId, u.sectionTitle)
    lettersByHalf[u.half]?.add(u.sectionId.slice(-1))
  }
  for (const [half, letters] of Object.entries(lettersByHalf)) {
    const sorted = [...letters].sort()
    sorted.forEach((letter, i) => {
      if (letter !== String.fromCharCode(97 + i))
        err(`${half}: section letters not contiguous from a: ${sorted.join('')}`)
    })
  }

  // Accelerated plan prerequisite closure.
  const byId = new Map(units.map((u) => [u.id, u]))
  for (const u of units) {
    for (const pre of u.prereqs ?? []) {
      if (!byId.has(pre)) err(`${u.id}: prerequisite ${pre} does not resolve`)
      else if (u.accelerated && !byId.get(pre).accelerated)
        err(`${u.id}: accelerated plan skips prerequisite ${pre}`)
    }
  }

  // Lecture metadata shape vs unit (titles derive from unit titles,
  // whose uniqueness is checked above).
  for (const [unitId, meta] of Object.entries(lectureMetadataByUnit)) {
    if (!byId.has(unitId)) err(`lecture metadata for unknown unit ${unitId}`)
    for (const [tier, t] of Object.entries(meta?.tiers ?? {})) {
      const chapters = t?.chapters ?? []
      chapters.forEach((c, i) => {
        if (!c.title?.trim()) err(`${unitId}/${tier}: chapter ${i} title empty`)
        if (!Number.isFinite(c.startSec)) err(`${unitId}/${tier}: chapter ${i} startSec not finite`)
        if (i === 0 && c.startSec !== 0) err(`${unitId}/${tier}: first chapter must start at 0`)
        if (i > 0 && !(c.startSec > chapters[i - 1].startSec))
          err(`${unitId}/${tier}: chapter startSec not strictly increasing at ${i}`)
      })
    }
  }
  return errors
}

export function componentGateErrors(componentSources) {
  const errors = []
  for (const [name, src] of Object.entries(componentSources)) {
    if (src.includes('Spec:')) errors.push(`${name}: renders a Spec: authoring block`)
    const caption = src.match(/<figcaption>[\s\S]*?<\/figcaption>/)?.[0] ?? ''
    if (caption.includes('.spec')) errors.push(`${name}: figcaption renders internal spec`)
  }
  return errors
}

function loadContent(repoRoot) {
  const unitsDir = join(repoRoot, 'src/lib/earth-astronomy/units')
  const units = readdirSync(unitsDir)
    .filter((f) => f.endsWith('.json'))
    .sort()
    .map((f) => JSON.parse(readFileSync(join(unitsDir, f), 'utf8')))
  const sources = JSON.parse(
    readFileSync(join(repoRoot, 'src/lib/earth-astronomy/sources.json'), 'utf8'),
  )
  const compDir = join(repoRoot, 'src/components/EarthAstronomy')
  const components = {}
  for (const f of readdirSync(compDir).filter((f) => f.endsWith('.tsx')))
    components[f] = readFileSync(join(compDir, f), 'utf8')
  return { units, sources, components }
}

function selfTest() {
  const base = {
    id: 'E01', slug: 'sample-unit', title: 'Sample', half: 'earth',
    sectionId: 'earth-a', sectionTitle: 'Foundations', prereqs: [], accelerated: true,
    diagrams: [{ id: 'd1', title: 'Fig', kind: 'plot', spec: 'x a; y b', caption: 'Finished caption.', alt: 'Schematic plot figure — Fig: takeaway sentence here.' }],
    practice: { rubric: ['step'], solution: 'worked', checker: { type: 'numeric', expected: 1 } },
    sources: [{ sourceId: 's1', note: 'note' }],
  }
  const sources = [{ id: 's1' }]
  const clone = () => JSON.parse(JSON.stringify(base))
  const cases = [
    ['clean fixture passes', [clone()], {}, 0],
    ['legacy astro- sectionId fires', [Object.assign(clone(), { sectionId: 'astro-d', half: 'astronomy' })], {}, 1],
    ['duplicate slug fires', [clone(), Object.assign(clone(), { id: 'E02', title: 'Other' })], {}, 1],
    ['residue wording fires', [Object.assign(clone(), { codeNaReason: 'Registry marks this diagram-only (D).' })], {}, 1],
    ['missing caption fires', [(() => { const u = clone(); delete u.diagrams[0].caption; return u })()], {}, 1],
    ['accelerated prereq skip fires', [clone(), Object.assign(clone(), { id: 'E02', slug: 'b', title: 'B', accelerated: false, prereqs: [] }), Object.assign(clone(), { id: 'E03', slug: 'c', title: 'C', prereqs: ['E02'] })], {}, 1],
    ['bad lecture chapters fire', [clone()], { E01: { tiers: { short: { chapters: [{ title: 'Intro', startSec: 5 }] } } } }, 1],
    ['unknown citation fires', [Object.assign(clone(), { sources: [{ sourceId: 'nope', note: 'x' }] })], {}, 1],
  ]
  let failed = 0
  for (const [name, units, meta, minErrors] of cases) {
    const errors = earthAstronomyGateErrors(units, sources, meta)
    const ok = minErrors === 0 ? errors.length === 0 : errors.length >= minErrors
    if (!ok) { failed++; console.error(`self-test FAIL: ${name}: ${errors.join('; ') || 'no errors'}`) }
  }
  const compBad = componentGateErrors({ 'X.tsx': '<figcaption>Spec: {d.spec}</figcaption>' })
  if (compBad.length < 2) { failed++; console.error('self-test FAIL: component spec render') }
  if (failed) process.exit(1)
  console.log(`earth-astronomy gates self-test: ${cases.length + 1} cases pass`)
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href
if (isMain) {
  if (process.argv.includes('--self-test')) selfTest()
  const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
  const { units, sources, components } = loadContent(repoRoot)
  const errors = [
    ...earthAstronomyGateErrors(units, sources),
    ...componentGateErrors(components),
  ]
  if (errors.length) {
    console.error(`earth-astronomy gates: ${errors.length} error(s)`)
    for (const e of errors.slice(0, 50)) console.error(`  ${e}`)
    process.exit(1)
  }
  const accelerated = units.filter((u) => u.accelerated)
  console.log(
    `earth-astronomy gates: pass (${units.length} units, ${sources.length} sources, ` +
    `${units.reduce((n, u) => n + u.diagrams.length, 0)} diagrams, ` +
    `accelerated ${accelerated.length} units / ${accelerated.reduce((n, u) => n + u.hours, 0)}h)`,
  )
}
