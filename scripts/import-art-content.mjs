/**
 * Import Art content packs into typed data under src/lib/art/.
 *
 * Source packs (section-<n>.json + sources-<n>.json for n=1..13)
 * live outside the repo during the build phase; point
 * ART_CONTENT_DIR at them. Generated files are committed, so the
 * site builds without the packs:
 *   src/lib/art/index-data.ts   metadata index + content pin
 *   public/art-content/section-<nn>.json  full units, one file/section
 *   public/art-content/sources.json       deduped source registry
 *   public/art-content/rubrics.json       PromptRubric[] for /api/state
 * Full payloads ship as static assets loaded server-side via the
 * ASSETS binding (src/lib/content-store.ts), never imported —
 * bundling the corpus broke the 65,536 KiB Worker upload limit.
 * public/art-content/image-records.json is written by the image
 * registry pipeline; this import pins it (rerun after registry
 * updates so the pin in index-data.ts stays exact).
 *
 * Normalizations at import (packs were authored in parallel):
 * - prerequisites: unit slugs kept; "5.4" -> that unit; "A09"/"B03"
 *   codes -> that unit; "F" -> sections 1-2, "H" -> sections 3-4,
 *   "S2"/"section-2" -> whole-section prerequisite `section-<n>`.
 * - sources: deduped by id across packs (prefer the record with a
 *   URL, then the longest edition note); citing sections unioned.
 * - reader text: production build notes are stripped from visual
 *   spec/captionDraft/altDraft at import (same rules as
 *   src/components/Art/readerText.ts, which also cleans records
 *   arriving through other pipelines at render), so regenerated
 *   unit data never carries candidate/verify/hosting wording.
 */
import { createHash } from 'node:crypto'
import {
  existsSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '..')
const contentDir =
  process.env.ART_CONTENT_DIR ?? join(repoRoot, '..', 'content')

const sections = []
for (let n = 1; n <= 13; n++) {
  const pack = JSON.parse(
    readFileSync(join(contentDir, `section-${n}.json`), 'utf8'),
  )
  const sources = JSON.parse(
    readFileSync(join(contentDir, `sources-${n}.json`), 'utf8'),
  )
  sections.push({ n, title: pack.title, units: pack.units, sources: sources.sources })
}

const allUnits = sections.flatMap((s) => s.units)
const unitIds = new Set(allUnits.map((u) => u.id))
if (unitIds.size !== allUnits.length) throw new Error('duplicate unit ids')
const codeToId = new Map(
  allUnits.filter((u) => u.code).map((u) => [u.code, u.id]),
)

function normalizePrerequisites(unit) {
  const out = []
  for (const raw of unit.prerequisites ?? []) {
    if (unitIds.has(raw)) out.push(raw)
    else if (codeToId.has(raw)) out.push(codeToId.get(raw))
    else if (/^\d+\.\d+$/.test(raw)) {
      const [sec, idx] = raw.split('.').map(Number)
      const target = sections[sec - 1]?.units[idx - 1]
      if (!target) throw new Error(`${unit.id}: bad prerequisite ${raw}`)
      out.push(target.id)
    } else if (raw === 'F') out.push('section-1', 'section-2')
    else if (raw === 'H') out.push('section-3', 'section-4')
    else if (/^S\d+$/.test(raw)) out.push(`section-${raw.slice(1)}`)
    else if (/^section-\d+$/.test(raw)) out.push(raw)
    else throw new Error(`${unit.id}: unknown prerequisite ${raw}`)
  }
  return [...new Set(out)]
}

// Mirror of readerText() in src/components/Art/readerText.ts:
// excise inline production phrases, drop pure-instruction clauses,
// leave clean text untouched. Keep the two in sync; the gate in
// scripts/art-production-wording-gate.mjs bans the phrases from
// reader-facing source copy.
const PRODUCTION_HINT =
  /synthesis:|candidate|verify|at build|production defect|spec partial|not in pool|IIIF|host only|describe[ -]and[ -]link|protocol screen|restrictive terms|stated in caption|caption required|no sacred|no restricted|sacred-flagged|not given in API|cleared substitute|held for .* review/i
const EXCISE = [
  /^\s*Synthesis:\s*/i,
  /\s+Host only if\b.*$/i,
  /,?\s*so describe and link\b.*$/i,
  /,?\s*describe-and-link\b[^,;.]*/i,
  /\([^)]*\b(?:spec partial|IIIF|not in pool)\b[^)]*\)/i,
  /\(not given in API record\)/i,
  /,?\s*\b(?:CC0\/PD\/CC BY|CC0\/PD|CC0|CC|PD|museum|library\/museum|library|public domain|rights-checked)\s+candidate(?:\s+only)?(?:\s+with\s+(?:licence|license|panorama|restrictive terms)[^,;.]*)?/i,
  /,?\s*\bcandidate only\b(?:\s+with\s+(?:licence|license)[^,;.]*)?/i,
  /\bCC0\/PD candidate:\s*/i,
  /,?\s*(?:and\s+)?(?:[\w-]+-use\s+)?protocol screen\b[^,;.]*/i,
  /,\s*no (?:sacred|restricted|human remains|identifiable children)\b[^;.]*/i,
  /,?\s*verify (?:per[- ]\w+|license|licence)\b[^,;.]*/i,
  /\s+and is not a cleared substitute\b/i,
  /,?\s*\bat build\b/i,
]
const CLAUSE_DROP = [
  /^host only if\b.*$/i,
  /^otherwise describe and link\b.*$/i,
  /^verify\b.*$/i,
  /^.*\bproduction defect\b.*$/i,
  /^.*\bspec partial\b.*$/i,
  /^.*\bnot in pool\b.*$/i,
  /^.*\bheld for\b.*\breview\b.*$/i,
  /^.*\bdescribe and link\b.*$/i,
  /^.*\brestrictive terms\b.*$/i,
  /^.*\bCC0 alone insufficient\b.*$/i,
  /^.*\bstated in caption\b.*$/i,
  /^.*\bcaption required\b.*$/i,
  /^no (?:sacred|restricted|human remains|identifiable children)\b.*$/i,
  /^avoid works\b.*$/i,
  /^.*\bsacred-flagged\b.*$/i,
  /^.*\bcandidate verified\b.*$/i,
  /^.*\bprotocol screen\b.*$/i,
]
function readerText(text) {
  if (!text || !PRODUCTION_HINT.test(text)) return text
  const sentences = []
  for (const sentence of text
    .replace(/\s+/g, ' ')
    .trim()
    .split(/(?<=[.!?])\s+/)) {
    const kept = []
    for (const clause of sentence.split(';')) {
      let core = clause.trim().replace(/\.$/, '')
      for (const pattern of EXCISE) core = core.replace(pattern, '')
      core = core
        .replace(/\s+/g, ' ')
        .replace(/\s+([,.;])/g, '$1')
        .replace(/,\s*,/g, ',')
        .replace(/^[\s,]+|[\s,]+$/g, '')
      if (!core) continue
      if (CLAUSE_DROP.some((pattern) => pattern.test(core))) continue
      kept.push(core)
    }
    if (kept.length > 0) {
      let joined = kept.join('; ')
      if (/[.!?]$/.test(sentence.trim())) joined += '.'
      sentences.push(joined)
    }
  }
  const result = sentences.join(' ')
  return result ? result[0].toUpperCase() + result.slice(1) : result
}

for (const unit of allUnits) {
  unit.prerequisites = normalizePrerequisites(unit)
  for (const visual of unit.visuals) {
    visual.spec = readerText(visual.spec)
    visual.captionDraft = readerText(visual.captionDraft)
    visual.altDraft = readerText(visual.altDraft)
    visual.role = readerText(visual.role)
  }
  // Some packs author modelAnswer as paragraph list; normalize to prose.
  if (Array.isArray(unit.practice.modelAnswer)) {
    unit.practice.modelAnswer = unit.practice.modelAnswer.join('\n\n')
  }
  // Lecture script variants (§5-7): segments under deepBeats /
  // shortSegments, narration-join strings under *Script, numeric
  // beat. Canonical: beats are strings, scripts are segments.
  const lec = unit.lecture
  if (Array.isArray(lec.deepBeats) && typeof lec.deepBeats[0] === 'object') {
    lec.deepScript = lec.deepBeats
    lec.deepBeats = lec.deepScript.map((seg) => seg.slideTitle ?? String(seg.beat))
  }
  if (lec.shortSegments) {
    lec.shortScript = lec.shortSegments
    delete lec.shortSegments
  }
  for (const key of ['shortScript', 'deepScript']) {
    if (typeof lec[key] === 'string') delete lec[key]
    if (Array.isArray(lec[key])) {
      for (const seg of lec[key]) seg.beat = String(seg.beat)
    }
  }
}

// Sources: dedupe by id.
const sourceById = new Map()
for (const { n, sources } of sections) {
  for (const source of sources) {
    const existing = sourceById.get(source.id)
    if (!existing) {
      sourceById.set(source.id, { ...source, sections: [n] })
      continue
    }
    existing.sections = [...new Set([...existing.sections, n])].sort(
      (a, b) => a - b,
    )
    const better =
      (source.url && !existing.url) ||
      (Boolean(source.url) === Boolean(existing.url) &&
        (source.edition?.length ?? 0) > (existing.edition?.length ?? 0))
    if (better) {
      const keepSections = existing.sections
      Object.assign(existing, source, { sections: keepSections })
    }
  }
}
// Prune registry rows nothing cites (bullets/cards/quiz/lecture
// segments) so the pool never inflates with dead sources.
const citedIds = new Set()
for (const unit of allUnits) {
  const items = [
    ...unit.study.flatMap((sec) => sec.bullets),
    ...unit.cards,
    ...unit.quiz,
    ...(unit.lecture.shortScript ?? []),
    ...(unit.lecture.deepScript ?? []),
  ]
  for (const item of items) {
    for (const ref of item.sourceRefs ?? []) citedIds.add(ref.source)
  }
}
const pruned = [...sourceById.keys()].filter((id) => !citedIds.has(id))
if (pruned.length) console.log('pruned uncited sources:', pruned.join(', '))
const sources = [...sourceById.values()]
  .filter((source) => citedIds.has(source.id))
  .sort((a, b) => a.id.localeCompare(b.id))

const header = (what) =>
  `// GENERATED by scripts/import-art-content.mjs from the Art content\n// packs — do not edit by hand; re-run the import instead.\n// ${what}\n`

function emit(path, content) {
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, content)
  console.log(path, content.length)
}

// Metadata index.
const meta = allUnits.map((u) => ({
  id: u.id,
  ...(u.code ? { code: u.code } : {}),
  section: u.section,
  title: u.title,
  hours: u.hours,
  accelerated: u.accelerated,
  prerequisites: u.prerequisites,
  outcome: u.outcome,
  cardCount: u.cards.length,
  quizCount: u.quiz.length,
  visualCount: u.visuals.length,
  diagramCount: u.visuals.filter((v) => v.kind === 'diagram').length,
  imageCount: u.visuals.filter((v) => v.kind === 'image').length,
}))

// Section payloads + sources + rubrics ship as static assets
// (runtime-loaded via the ASSETS binding through
// src/lib/content-store.ts), NOT imported TS: bundling the
// corpus into the Worker script broke the upload/sourcemap
// limits. The pin (version + per-file sha256/bytes + counts) is
// generated with the files and committed with them, so
// deploy/rollback is atomic; scripts/art-gates.mjs verifies
// pin vs files. image-records.json comes from the image
// registry pipeline and is pinned here as-is.
const rubrics = allUnits.map((u) => ({
  promptId: u.id,
  totalPoints: u.practice.rubric.length,
  criteria: u.practice.rubric.map((criterion, i) => ({
    id: `${u.id}-c${i + 1}`,
    section: 'response',
    criterion,
    points: 1,
    guidance: 'Check only if your written response does this observably.',
  })),
  modelAnswer: { response: u.practice.modelAnswer },
  sources: [],
}))

const contentOutDir = join(repoRoot, 'public/art-content')
mkdirSync(contentOutDir, { recursive: true })
const pinSections = {}
function emitContent(key, value, count) {
  const body = JSON.stringify(value, null, 1) + '\n'
  writeFileSync(join(contentOutDir, `${key}.json`), body)
  pinSections[key] = {
    sha256: createHash('sha256').update(body).digest('hex'),
    bytes: Buffer.byteLength(body),
    units: count,
  }
  console.log(join(contentOutDir, `${key}.json`), body.length)
}
for (const { n, units } of sections) {
  emitContent(`section-${String(n).padStart(2, '0')}`, { section: n, units }, units.length)
}
emitContent('sources', { sources }, sources.length)
emitContent('rubrics', { rubrics }, rubrics.length)
const imageRecordsPath = join(contentOutDir, 'image-records.json')
if (!existsSync(imageRecordsPath)) {
  throw new Error(
    'public/art-content/image-records.json missing — run the image registry pipeline first, then rerun this import to pin it',
  )
}
const imageRecordsBody = readFileSync(imageRecordsPath)
pinSections['image-records'] = {
  sha256: createHash('sha256').update(imageRecordsBody).digest('hex'),
  bytes: imageRecordsBody.length,
  units: JSON.parse(imageRecordsBody.toString('utf8')).records.length,
}
// Remove the pre-externalize bundled data modules so nothing can
// silently re-enter the Worker bundle.
rmSync(join(repoRoot, 'src/lib/art/units'), { recursive: true, force: true })
rmSync(join(repoRoot, 'src/lib/art/image-records.ts'), { force: true })

/** Stable stringify: object keys sorted, so the pin version
 * ignores key order (matches scripts/art-gates.mjs). */
function canonicalJson(value) {
  if (Array.isArray(value)) return `[${value.map(canonicalJson).join(',')}]`
  if (value && typeof value === 'object') {
    return `{${Object.keys(value)
      .sort()
      .map((k) => `${JSON.stringify(k)}:${canonicalJson(value[k])}`)
      .join(',')}}`
  }
  return JSON.stringify(value)
}
const pin = {
  surface: 'art',
  version: createHash('sha256')
    .update(canonicalJson(pinSections))
    .digest('hex')
    .slice(0, 16),
  counts: {
    sections: sections.length,
    units: allUnits.length,
    cards: allUnits.reduce((n, u) => n + u.cards.length, 0),
    quiz: allUnits.reduce((n, u) => n + u.quiz.length, 0),
  },
  sections: pinSections,
}
emit(
  join(repoRoot, 'src/lib/art/index-data.ts'),
  `${header('Metadata index + content pin: hub/section pages import this, never full unit bodies.')}\nimport type { ContentPin } from '../content-store'\nimport type { ArtUnitMeta } from './types'\n\nexport const ART_UNIT_INDEX: ArtUnitMeta[] = ${JSON.stringify(meta, null, 1)}\n\n/** Content pin for public/art-content/*.json (see content-store.ts). */\nexport const ART_CONTENT_PIN: ContentPin = ${JSON.stringify(pin, null, 1)}\n`,
)

console.log(
  `units=${allUnits.length} sources=${sources.length} accelerated=${allUnits.filter((u) => u.accelerated).length} hours=${allUnits.reduce((a, u) => a + u.hours, 0)} pin=${pin.version}`,
)
