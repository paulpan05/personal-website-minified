#!/usr/bin/env node
/**
 * Generate the externalized Study + DSA corpus.
 *
 * Authoring source stays typed TypeScript under content/study/ +
 * content/dsa/ (never imported by src/ runtime code). This script
 * emits the committed serving artifacts, Physics PR #206 /
 * Biology PR #215 pattern:
 *   public/study-content/<section>.json — one file per Study
 *     section (units/cards/quiz/practice/full rubrics/public
 *     exercises/sources), plus library.json + gpu-platforms.json
 *     (reference tables + assessment). Loaded server-side via the
 *     static-assets binding (src/lib/content-store.ts), never
 *     imported: importing the corpus bundles it into the single
 *     Worker script (65,536 KiB upload limit) and inflates
 *     sourcemaps past Cloudflare's 60 MiB limit (code 10021).
 *   src/lib/study/content-meta.ts — content pin (version +
 *     per-file sha256/bytes + derived counts) and hub metadata
 *     (counts + practice/unit titles) so the hub renders without
 *     loading any section corpus.
 *
 * Server-only payloads are NOT emitted here: hidden judge tests +
 * reference solutions (src/lib/dsa/exercises-server.ts and the
 * per-section exercises-server.ts) and the rubric scoring
 * projection (src/lib/study/rubric-scoring.ts) stay in the Worker
 * behind /api/judge + /api/state, never in static assets.
 *
 * Regenerate after any authoring edit:
 *   node scripts/generate-study-content.mjs
 * tests/study-externalize.spec.ts fails on pin/hash/count drift.
 */
import { createHash } from 'node:crypto'
import { mkdirSync, writeFileSync } from 'node:fs'
import { register } from 'node:module'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')

// Resolve the app's "@/..." alias and extensionless relative
// imports so plain Node can import the authoring modules (same
// mechanism as scripts/citation-coverage.mjs).
register(
  'data:text/javascript,' +
    encodeURIComponent(`
      import { existsSync } from 'node:fs'
      import { join } from 'node:path'
      import { pathToFileURL } from 'node:url'
      const ROOT = ${JSON.stringify(ROOT)}
      export async function resolve(specifier, context, next) {
        let candidate = null
        if (specifier.startsWith('@/')) candidate = join(ROOT, 'src', specifier.slice(2))
        else if (specifier.startsWith('.') && context.parentURL?.startsWith('file:')) {
          candidate = new URL(specifier, context.parentURL).pathname
        }
        if (candidate) {
          for (const path of [candidate, candidate + '.ts', candidate + '.tsx']) {
            if (existsSync(path)) return { url: pathToFileURL(path).href, shortCircuit: true }
          }
        }
        return next(specifier, context)
      }
    `),
)

const load = (rel) => import(pathToFileURL(join(ROOT, rel)).href)
const sha256 = (text) => createHash('sha256').update(text).digest('hex')

/** Section id -> authoring modules + export names. */
const SECTIONS = [
  {
    id: 'system-design',
    content: 'content/study/system-design/content.ts',
    rubrics: ['content/study/system-design/rubrics.ts', 'SYSTEM_DESIGN_RUBRICS'],
  },
  { id: 'dsa', dsa: true },
  {
    id: 'leadership',
    content: 'content/study/leadership/content.ts',
    rubrics: ['content/study/leadership/rubrics.ts', 'LEADERSHIP_RUBRICS'],
    sourcesKey: 'LEADERSHIP_SOURCES',
    reference: ['content/study/leadership/reference.ts', 'LEADERSHIP_REFERENCE'],
  },
  {
    id: 'ai-engineering',
    content: 'content/study/ai-engineering/content.ts',
    rubrics: ['content/study/ai-engineering/rubrics.ts', 'AI_RUBRICS'],
    exercisesKey: 'AI_EXERCISES',
    sourcesKey: 'AI_SOURCES',
  },
  {
    id: 'gpu',
    content: 'content/study/gpu/content.ts',
    rubrics: ['content/study/gpu/rubrics.ts', 'GPU_RUBRICS'],
    exercisesKey: 'GPU_EXERCISES',
    sourcesKey: 'GPU_SOURCES',
  },
  {
    id: 'mobile',
    content: 'content/study/mobile/content.ts',
    rubrics: ['content/study/mobile/rubrics.ts', 'MOBILE_RUBRICS'],
    exercisesKey: 'MOBILE_EXERCISES',
    sourcesKey: 'MOBILE_SOURCES',
  },
  {
    id: 'reliability',
    content: 'content/study/reliability/content.ts',
    rubrics: ['content/study/reliability/rubrics.ts', 'RELIABILITY_RUBRICS'],
    sourcesKey: 'RELIABILITY_SOURCES',
  },
  {
    id: 'agentic-engineering',
    content: 'content/study/agentic-engineering/content.ts',
    rubricsInContent: 'AGENTIC_RUBRICS',
    sourcesKey: 'AGENTIC_SOURCES',
  },
  {
    id: 'agentic-platforms',
    content: 'content/study/agentic-platforms/content.ts',
    rubricsInContent: 'PLATFORM_RUBRICS',
    sourcesKey: 'PLATFORM_SOURCES',
  },
  {
    id: 'distributed-deep',
    content: 'content/study/distributed-deep/content.ts',
    rubrics: ['content/study/distributed-deep/rubrics.ts', 'DISTRIBUTED_RUBRICS'],
    exercisesKey: 'DISTRIBUTED_EXERCISES',
    sourcesKey: 'DISTRIBUTED_SOURCES',
  },
]

const files = {} // file base -> payload
const hub = {}

for (const section of SECTIONS) {
  let payload
  if (section.dsa) {
    const mod = await load('content/dsa/content.ts')
    payload = {
      sectionId: 'dsa',
      units: mod.DSA_UNITS,
      cards: mod.DSA_FLASHCARDS,
      quiz: mod.DSA_QUIZ,
      practice: [],
      rubrics: [],
      exercises: mod.DSA_EXERCISES,
      sources: [],
      sourcesByKey: {},
      checklist: [],
      reference: {},
    }
  } else {
    const mod = await load(section.content)
    const rubrics = section.rubricsInContent
      ? mod[section.rubricsInContent]
      : (await load(section.rubrics[0]))[section.rubrics[1]]
    const sourcesByKey = section.sourcesKey ? mod[section.sourcesKey] : {}
    payload = {
      sectionId: section.id,
      units: mod.UNITS,
      cards: mod.CARDS,
      quiz: mod.QUIZ,
      practice: mod.PRACTICE,
      rubrics,
      exercises: section.exercisesKey ? mod[section.exercisesKey] : [],
      sources: Object.values(sourcesByKey),
      sourcesByKey,
      checklist: mod.CHECKLIST ?? [],
      reference: section.reference
        ? (await load(section.reference[0]))[section.reference[1]]
        : {},
    }
  }
  files[section.id] = payload
  hub[section.id] = {
    unitCount: payload.units.length,
    cardCount: payload.cards.length,
    exerciseCount: payload.exercises.length,
    hasRubric: payload.rubrics.length > 0,
    practiceTitles: {
      rubric: Object.fromEntries(payload.practice.map((p) => [p.id, p.title])),
      code: Object.fromEntries(payload.exercises.map((e) => [e.id, e.title])),
    },
    unitTitles: Object.fromEntries(payload.units.map((u) => [u.id, u.title])),
  }
}

const libraryTables = (await load('content/study/library-tables.ts')).LIBRARY_TABLES
const libraryAssessment = await load('content/study/library-assessment.ts')
files['library'] = {
  sectionId: 'library',
  tables: libraryTables,
  cards: libraryAssessment.LIBRARY_CARDS,
  quiz: libraryAssessment.LIBRARY_QUIZ,
}
const platformTables = (await load('content/study/gpu/platform-tables.ts'))
  .GPU_PLATFORM_TABLES
const platformAssessment = await load('content/study/gpu/platform-assessment.ts')
files['gpu-platforms'] = {
  sectionId: 'gpu-platforms',
  tables: platformTables,
  cards: platformAssessment.GPU_PLATFORM_CARDS,
  quiz: platformAssessment.GPU_PLATFORM_QUIZ,
}

mkdirSync(join(ROOT, 'public/study-content'), { recursive: true })
const pinSections = {}
let totalUnits = 0
let totalCards = 0
let totalQuiz = 0
for (const [name, payload] of Object.entries(files)) {
  const text = `${JSON.stringify(payload, null, 1)}\n`
  writeFileSync(join(ROOT, 'public/study-content', `${name}.json`), text)
  const units = payload.units?.length ?? 0
  pinSections[name] = {
    sha256: sha256(text),
    bytes: Buffer.byteLength(text),
    units,
  }
  totalUnits += units
  totalCards += payload.cards.length
  totalQuiz += payload.quiz.length
  console.log(name, pinSections[name].bytes, 'bytes', units, 'units')
}
const version = sha256(
  Object.entries(pinSections)
    .map(([name, s]) => `${name}:${s.sha256}`)
    .join('\n'),
).slice(0, 16)
const pin = {
  surface: 'study',
  version,
  counts: {
    sections: Object.keys(files).length,
    units: totalUnits,
    cards: totalCards,
    quiz: totalQuiz,
  },
  sections: pinSections,
}

const meta = `// GENERATED by scripts/generate-study-content.mjs — do not edit.
// Study + DSA content pin + hub metadata. Full section payloads
// live in public/study-content/<section>.json (static assets,
// loaded server-side via src/lib/study/content-data.ts — never
// imported, Worker bundle limit). Authoring source is typed
// TypeScript under content/study/ + content/dsa/; regenerate
// with \`node scripts/generate-study-content.mjs\` after edits.
// Hidden judge exercises + rubric scoring stay server-only in
// the Worker and are never emitted to static assets.
import type { ContentPin } from '../content-store'
import type { StudySection } from './sections'

export const STUDY_CONTENT_PIN: ContentPin = ${JSON.stringify(pin, null, 1)}

/** Hub metadata derived from the corpus: counts + titles only,
 * so the Study hub renders without loading any section file. */
export interface StudyHubMeta {
  unitCount: number
  cardCount: number
  exerciseCount: number
  hasRubric: boolean
  practiceTitles: {
    rubric: Record<string, string>
    code: Record<string, string>
  }
  unitTitles: Record<string, string>
}

export const STUDY_HUB_META: Record<StudySection, StudyHubMeta> = ${JSON.stringify(hub, null, 1)}
`
writeFileSync(join(ROOT, 'src/lib/study/content-meta.ts'), meta)
console.log('study content version', version, pin.counts)
