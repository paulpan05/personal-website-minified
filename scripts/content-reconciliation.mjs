#!/usr/bin/env node
/**
 * Content reconciliation gate: exact unit/reading/diagram/card/quiz/
 * source counts per surface at two git refs; any decrease fails.
 * Run:
 *   node scripts/content-reconciliation.mjs [--before fa6ebef] [--after HEAD]
 *   node scripts/content-reconciliation.mjs --self-test
 *
 * Why: owner directive 2027-01-02 — any content loss in the UI
 * convergence is unacceptable; no merge/deploy until the
 * before/after reconciliation passes on all surfaces. The UI work
 * must not drop content, so the corpora are counted at the
 * pre-convergence base (fa6ebef) and at HEAD under one definition
 * and compared surface by surface, category by category.
 *
 * Definitions (same as the 2027-01-02 leg-A count,
 * ~/workspace/ui-convergence-fix/content-counts.md; schemas differ
 * per surface, so counts are for delta detection under one
 * definition, not cross-surface comparison):
 *   scope    public/*-content/*.json + public/life-data/*.json,
 *            supplementary src/data/** and src/lib/**\/*.json.
 *            Cooking recipes are DB-backed and Travel/apex content
 *            is TypeScript, so they have no JSON corpus to count;
 *            the file-identity check below covers src/lib/**.
 *   units    root-level items under units/UNITS/modules/lessons/
 *            pieces (nested reference lists excluded), plus
 *            faithtech top-level unit lists.
 *   readings items under readingSections/sections/study/blocks
 *            anywhere in the corpus, plus apologetics root
 *            `entry` reading keys, plus per-unit `reading` strings
 *            (study/economics).
 *   diagrams items under diagrams/visuals/maps, plus diagram/map/
 *            figure objects, plus diagram-type reading blocks.
 *   cards    items under cards/CARDS anywhere.
 *   quiz     items under quiz/QUIZ anywhere.
 *   sources  items under sources/SOURCES anywhere (source entries;
 *            per-unit lists repeat sources, registry included).
 * Double-count exclusions: etch quiz-pool.json (duplicates the
 * track lessons/quiz), sourcesByKey (keyed duplicate of sources),
 * reference lists (sourceRefs, cardIds, ...). Excluded files are
 * still covered by the file-identity check.
 *
 * Also reports SHA-256 file identity over public/**, src/data/**
 * and src/lib/** between the refs (changed/removed/added), so a
 * same-count content edit is visible even though only a count
 * decrease fails the gate.
 */
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'

const CATEGORIES = ['units', 'readings', 'diagrams', 'cards', 'quiz', 'sources']

function git(args, maxBuffer = 256 * 1024 * 1024) {
  return execFileSync('git', args, { maxBuffer })
}

function listFiles(ref, pathspecs) {
  const out = git(['ls-tree', '-r', '--name-only', ref, '--', ...pathspecs])
    .toString('utf8')
    .trim()
  return out ? out.split('\n') : []
}

function readFile(ref, path) {
  return git(['show', `${ref}:${path}`])
}

/** Surface id for a corpus path, or null when out of scope. */
function surfaceOf(path) {
  let m = path.match(/^public\/([a-z-]+)-content\/[^/]+\.json$/)
  if (m) return m[1]
  if (/^public\/life-data\/[^/]+\.json$/.test(path)) return 'life'
  if (path.startsWith('src/data/')) return 'src/data'
  if (/^src\/lib\/.*\.json$/.test(path)) return 'src/lib-json'
  return null
}

const emptyCounts = () => Object.fromEntries(CATEGORIES.map((c) => [c, 0]))

/** Count one parsed corpus document into `counts` (mutates). */
export function countDocument(surface, path, doc, counts) {
  if (path.endsWith('etch-content/quiz-pool.json')) return
  // Units: root-level only, plus faithtech top-level lists.
  if (Array.isArray(doc)) {
    if (surface === 'faithtech') counts.units += doc.length
  } else if (doc && typeof doc === 'object') {
    for (const key of ['units', 'UNITS', 'modules', 'lessons', 'pieces']) {
      if (Array.isArray(doc[key])) counts.units += doc[key].length
    }
    // Apologetics entry readings: one keyed reading per unit.
    if (surface === 'apologetics' && doc.entry && typeof doc.entry === 'object') {
      counts.readings += Object.keys(doc.entry).length
    }
  }
  const walk = (node) => {
    if (Array.isArray(node)) {
      for (const item of node) walk(item)
      return
    }
    if (!node || typeof node !== 'object') return
    for (const [key, value] of Object.entries(node)) {
      if (Array.isArray(value)) {
        if (['readingSections', 'sections', 'study', 'blocks'].includes(key)) {
          counts.readings += value.length
          if (key === 'blocks') {
            counts.diagrams += value.filter(
              (b) => b && typeof b === 'object' && (b.type === 'diagram' || b.kind === 'diagram'),
            ).length
          }
        } else if (['diagrams', 'visuals', 'maps'].includes(key)) {
          counts.diagrams += value.length
        } else if (key === 'cards' || key === 'CARDS') {
          counts.cards += value.length
        } else if (key === 'quiz' || key === 'QUIZ') {
          counts.quiz += value.length
        } else if (key === 'sources' || key === 'SOURCES') {
          counts.sources += value.length
        }
      } else if (value && typeof value === 'object') {
        if (['diagram', 'map', 'figure'].includes(key)) counts.diagrams += 1
      } else if (key === 'reading' && typeof value === 'string') {
        counts.readings += 1
      }
      walk(value)
    }
  }
  walk(doc)
}

/** Count every surface corpus at a git ref. Returns Map surface -> counts (+files/bytes). */
export function countRef(ref) {
  const surfaces = new Map()
  const paths = listFiles(ref, ['public', 'src/data', 'src/lib'])
  for (const path of paths) {
    const surface = surfaceOf(path)
    if (!surface) continue
    if (!surfaces.has(surface)) {
      surfaces.set(surface, { ...emptyCounts(), files: 0, bytes: 0 })
    }
    const entry = surfaces.get(surface)
    const body = readFile(ref, path)
    entry.files += 1
    entry.bytes += body.length
    if (path.endsWith('.json')) {
      countDocument(surface, path, JSON.parse(body.toString('utf8')), entry)
    }
  }
  return surfaces
}

/** SHA-256 identity over the content paths between two refs. */
export function fileIdentity(beforeRef, afterRef) {
  const hashAt = (ref) => {
    const map = new Map()
    for (const path of listFiles(ref, ['public', 'src/data', 'src/lib'])) {
      map.set(path, createHash('sha256').update(readFile(ref, path)).digest('hex'))
    }
    return map
  }
  const before = hashAt(beforeRef)
  const after = hashAt(afterRef)
  const changed = []
  const removed = []
  const added = []
  for (const [path, hash] of before) {
    if (!after.has(path)) removed.push(path)
    else if (after.get(path) !== hash) changed.push(path)
  }
  for (const path of after.keys()) {
    if (!before.has(path)) added.push(path)
  }
  return { changed, removed, added }
}

/** Loss list: every surface/category where after < before. */
export function losses(before, after) {
  const out = []
  const surfaces = new Set([...before.keys(), ...after.keys()])
  for (const surface of [...surfaces].sort()) {
    const b = before.get(surface) ?? { ...emptyCounts(), files: 0, bytes: 0 }
    const a = after.get(surface) ?? { ...emptyCounts(), files: 0, bytes: 0 }
    for (const key of [...CATEGORIES, 'files', 'bytes']) {
      if (a[key] < b[key]) out.push(`${surface}/${key} ${a[key]} < before ${b[key]}`)
    }
  }
  return out
}

function selfTest() {
  let failures = 0
  const assert = (cond, msg) => {
    console.log(`SELF-TEST ${cond ? 'pass' : 'FAIL'} ${msg}`)
    if (!cond) failures++
  }
  const doc = {
    units: [
      {
        id: 'u1',
        reading: 'text',
        sections: [{ heading: 'a' }, { heading: 'b' }],
        diagrams: [{ id: 'd1' }],
        cards: [{ front: 'f', back: 'b' }],
        quiz: [{ question: 'q', options: ['a'] }],
        sources: [{ title: 's' }, { title: 't' }],
        blocks: [{ type: 'diagram' }, { type: 'para', text: 'x' }],
      },
    ],
    sources: [{ title: 'registry' }],
  }
  const counts = emptyCounts()
  countDocument('math', 'public/math-content/x.json', doc, counts)
  assert(counts.units === 1, `units ${counts.units} == 1`)
  assert(counts.readings === 5, `readings ${counts.readings} == 5 (2 sections + 2 blocks + reading string)`)
  assert(counts.diagrams === 2, `diagrams ${counts.diagrams} == 2 (diagrams item + diagram block)`)
  assert(counts.cards === 1 && counts.quiz === 1, 'cards/quiz counted')
  assert(counts.sources === 3, `sources ${counts.sources} == 3 (unit + registry)`)
  const pool = emptyCounts()
  countDocument('etch', 'public/etch-content/quiz-pool.json', { lessons: [1, 2] }, pool)
  assert(pool.units === 0, 'etch quiz-pool duplicate excluded')
  const before = new Map([['math', { ...counts, files: 1, bytes: 100 }]])
  const shrunk = new Map([['math', { ...counts, cards: 0, files: 1, bytes: 100 }]])
  assert(losses(before, shrunk).length === 1, 'seeded card loss fails')
  assert(losses(before, before).length === 0, 'identical counts pass')
  console.log(failures ? `SELF-TEST: ${failures} failure(s)` : 'SELF-TEST: PASS')
  return failures ? 1 : 0
}

const isMain = process.argv[1] && new URL(import.meta.url).pathname === process.argv[1]
if (isMain) {
  const args = process.argv.slice(2)
  if (args.includes('--self-test')) process.exit(selfTest())
  const argValue = (name, fallback) => {
    const i = args.indexOf(name)
    return i >= 0 ? args[i + 1] : fallback
  }
  const beforeRef = argValue('--before', 'fa6ebef')
  const afterRef = argValue('--after', 'HEAD')
  const before = countRef(beforeRef)
  const after = countRef(afterRef)
  const surfaces = [...new Set([...before.keys(), ...after.keys()])].sort()
  console.log(`Content reconciliation ${beforeRef} -> ${afterRef} (loss = fail)`)
  console.log('')
  console.log('| surface | files | units | readings | diagrams | cards | quiz | sources |')
  console.log('|---|---|---|---|---|---|---|---|')
  const totals = { before: emptyCounts(), after: emptyCounts() }
  for (const surface of surfaces) {
    const b = before.get(surface) ?? { ...emptyCounts(), files: 0, bytes: 0 }
    const a = after.get(surface) ?? { ...emptyCounts(), files: 0, bytes: 0 }
    const cell = (key) => (a[key] === b[key] ? `${a[key]}` : `${b[key]} -> ${a[key]}`)
    console.log(
      `| ${surface} | ${cell('files')} | ${cell('units')} | ${cell('readings')} | ` +
        `${cell('diagrams')} | ${cell('cards')} | ${cell('quiz')} | ${cell('sources')} |`,
    )
    if (!surface.startsWith('src/')) {
      for (const key of CATEGORIES) {
        totals.before[key] += b[key]
        totals.after[key] += a[key]
      }
    }
  }
  const t = (key) =>
    totals.after[key] === totals.before[key]
      ? `${totals.after[key]}`
      : `${totals.before[key]} -> ${totals.after[key]}`
  console.log(
    `| **TOTAL (public surfaces)** | | ${t('units')} | ${t('readings')} | ${t('diagrams')} | ` +
      `${t('cards')} | ${t('quiz')} | ${t('sources')} |`,
  )
  const identity = fileIdentity(beforeRef, afterRef)
  console.log('')
  console.log(
    `File identity (public/**, src/data/**, src/lib/**): ` +
      `${identity.changed.length} changed, ${identity.removed.length} removed, ` +
      `${identity.added.length} added`,
  )
  for (const path of identity.changed) console.log(`  changed: ${path}`)
  for (const path of identity.removed) console.log(`  removed: ${path}`)
  for (const path of identity.added) console.log(`  added: ${path}`)
  const found = losses(before, after)
  if (found.length) {
    console.log('')
    console.log('FAIL — content loss:')
    for (const loss of found) console.log(`  ${loss}`)
    process.exit(1)
  }
  console.log('')
  console.log('PASS — no unit/reading/diagram/card/quiz/source count decreases on any surface')
}
