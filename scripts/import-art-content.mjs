/**
 * Import Art content packs into typed data under src/lib/art/.
 *
 * Source packs (section-<n>.json + sources-<n>.json for n=1..13)
 * live outside the repo during the build phase; point
 * ART_CONTENT_DIR at them. Generated files are committed, so the
 * site builds without the packs:
 *   src/lib/art/index-data.ts   metadata index (hub/section pages)
 *   src/lib/art/sources.ts      deduped source registry
 *   src/lib/art/units/section-<nn>.ts  full units, one file/section
 *   src/lib/art/rubrics.ts      PromptRubric[] for /api/state scoring
 *
 * Normalizations at import (packs were authored in parallel):
 * - prerequisites: unit slugs kept; "5.4" -> that unit; "A09"/"B03"
 *   codes -> that unit; "F" -> sections 1-2, "H" -> sections 3-4,
 *   "S2"/"section-2" -> whole-section prerequisite `section-<n>`.
 * - sources: deduped by id across packs (prefer the record with a
 *   URL, then the longest edition note); citing sections unioned.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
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

for (const unit of allUnits) {
  unit.prerequisites = normalizePrerequisites(unit)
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
emit(
  join(repoRoot, 'src/lib/art/index-data.ts'),
  `${header('Metadata index: hub/section pages import this, never full unit bodies.')}
import type { ArtUnitMeta } from './types'

export const ART_UNIT_INDEX: ArtUnitMeta[] = ${JSON.stringify(meta, null, 1)}
`,
)

emit(
  join(repoRoot, 'src/lib/art/sources.ts'),
  `${header('Deduped source registry; citation ids resolve here.')}
import type { ArtSource } from './types'

export const ART_SOURCES: ArtSource[] = ${JSON.stringify(sources, null, 1)}

export const ART_SOURCE_BY_ID: ReadonlyMap<string, ArtSource> = new Map(
  ART_SOURCES.map((s) => [s.id, s]),
)
`,
)

for (const { n, units } of sections) {
  const nn = String(n).padStart(2, '0')
  emit(
    join(repoRoot, `src/lib/art/units/section-${nn}.ts`),
    `${header(`Full units for section ${n}; loaded per-section, server-side.`)}
import type { ArtUnit } from '../types'

export const SECTION_${nn}_UNITS: ArtUnit[] = ${JSON.stringify(units, null, 1)}
`,
  )
}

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
emit(
  join(repoRoot, 'src/lib/art/rubrics.ts'),
  `${header('Rubric practice scoring data for /api/state (section key "art").')}
import type { PromptRubric } from '@/lib/study/types'

export const ART_RUBRICS: PromptRubric[] = ${JSON.stringify(rubrics, null, 1)}
`,
)

console.log(
  `units=${allUnits.length} sources=${sources.length} accelerated=${allUnits.filter((u) => u.accelerated).length} hours=${allUnits.reduce((a, u) => a + u.hours, 0)}`,
)
