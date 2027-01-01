#!/usr/bin/env node
/**
 * Convert Economics & Finance staging content (one JSON per section,
 * schema in the content repo's SCHEMA.md) into typed repo data under
 * src/lib/economics/: one content module + one rubrics module per
 * section, plus a counts manifest for the hub.
 *
 * Usage:
 *   node scripts/convert-economics-content.mjs \
 *     [--content-dir ~/workspace/economics-finance/content] \
 *     [--sections 1,2,11,16]
 *
 * The staging JSON is the source of truth for content; generated
 * modules are committed so builds never depend on the staging tree.
 * Re-run after content edits and commit the regenerated modules.
 * Counts in the manifest are derived here, never hand-typed in copy.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { homedir } from 'node:os'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '..')
const args = process.argv.slice(2)
function argValue(name, fallback) {
  const i = args.indexOf(name)
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback
}
const contentDir = argValue(
  '--content-dir',
  join(homedir(), 'workspace/economics-finance/content'),
).replace(/^~/, homedir())
const sectionNumbers = argValue('--sections', '1,2,11,16')
  .split(',')
  .map((n) => Number(n.trim()))

const DISCLOSURE_RE =
  /needs-review|not-human-reviewed|not-yet-owner-reviewed|ai-generated|ai-drafted/i

// Staging source kinds -> allowed registry kinds (src/lib/study/types.ts).
const KIND_MAP = {
  textbook: 'textbook',
  'open-access textbook': 'textbook',
  'open-textbook': 'textbook',
  'official-primary': 'official-doc',
  'official-data-directory': 'official-data',
  'official-data': 'official-data',
  paper: 'paper',
  'peer-reviewed-paper': 'paper',
  // Central-bank research publications (e.g. NY Fed Current Issues):
  // research papers, not policy docs — labeled paper, with the
  // own-program conflict stated in the source record.
  'central-bank-research': 'paper',
  preprint: 'preprint',
  university: 'university',
  'practitioner-book': 'practitioner-book',
  'academic-book': 'academic-book',
}

function fail(message) {
  console.error(`convert-economics-content: ${message}`)
  process.exit(1)
}

function shortLabel(source) {
  const title = source.title.split(':')[0].trim()
  if (title.length <= 44) return title
  return `${title.slice(0, 43).trimEnd()}…`
}

function cited(item) {
  if (Array.isArray(item.sourceRefs) && item.sourceRefs.length > 0) {
    return {
      sourceRefs: item.sourceRefs.map((ref) => ({
        sourceId: ref.source,
        locator: ref.locator,
      })),
    }
  }
  if (typeof item.synthesis === 'string' && item.synthesis.trim()) {
    return { synthesis: { justification: item.synthesis.trim() } }
  }
  fail(`item without sourceRefs or synthesis: ${JSON.stringify(item).slice(0, 120)}`)
}

const manifest = {}

for (const number of sectionNumbers) {
  const nn = String(number).padStart(2, '0')
  const raw = readFileSync(join(contentDir, `section-${nn}.json`), 'utf8')
  if (DISCLOSURE_RE.test(raw)) {
    fail(`section-${nn}.json contains disclosure wording; refusing to convert`)
  }
  const data = JSON.parse(raw)
  const sources = data.sources.map((source) => {
    const kind = KIND_MAP[source.kind]
    if (!kind) fail(`section ${number}: unmapped source kind "${source.kind}" (${source.id})`)
    return {
      id: source.id,
      kind,
      title: source.title,
      shortLabel: shortLabel(source),
      authors: Array.isArray(source.authors)
        ? source.authors.join(', ')
        : (source.authors ?? ''),
      edition: source.edition ?? null,
      year: source.year ?? null,
      publisher: source.publisher ?? null,
      url: source.url ?? null,
      provenance: source.provenance ?? '',
      conflict: source.conflict ?? '',
    }
  })
  const sourceById = new Map(sources.map((s) => [s.id, s]))

  const units = []
  const cards = []
  const quiz = []
  const practice = []
  const rubrics = []
  let cumulativeHours = 0

  for (const unit of data.units) {
    const readingSections = unit.reading.map((section) => ({
      heading: section.heading,
      bullets: section.bullets.map((bullet) => ({
        text: bullet.text,
        ...cited(bullet),
      })),
    }))
    const notes = readingSections.flatMap((section) => section.bullets)
    const citedIds = new Set()
    for (const bullet of notes) {
      for (const ref of bullet.sourceRefs ?? []) citedIds.add(ref.sourceId)
    }
    for (const item of [...unit.cards, ...unit.quiz, ...unit.tradeoffs, ...unit.pitfalls]) {
      for (const ref of item.sourceRefs ?? []) citedIds.add(ref.source)
    }
    for (const id of citedIds) {
      if (!sourceById.has(id)) fail(`section ${number} unit ${unit.id}: unknown source "${id}"`)
    }
    const unitSources = [...citedIds]
      .map((id) => sourceById.get(id))
      .filter((source) => source.url)
      .map((source) => ({
        title: source.title,
        url: source.url,
        kind: source.kind,
      }))
    const readingLabels = [
      ...new Set(
        notes.flatMap((bullet) =>
          (bullet.sourceRefs ?? []).map(
            (ref) => sourceById.get(ref.sourceId)?.shortLabel,
          ),
        ),
      ),
    ].filter(Boolean)

    const normalWeek = Math.floor(cumulativeHours / 6) + 1
    cumulativeHours += unit.hours

    units.push({
      id: unit.id,
      code: unit.code,
      title: unit.title,
      module: data.section.title,
      reading: readingLabels.length
        ? `Cited reading for this unit: ${readingLabels.join('; ')}. Locators ride on each key point below.`
        : 'See the cited sources on each key point below.',
      hours: unit.hours,
      normalWeek,
      accelerated: Boolean(unit.accelerated),
      entry: unit.entry,
      readingSections,
      notes,
      // Staging tradeoffs/pitfalls are plain strings: original
      // synthesis of the unit's cited reading, marked as such.
      tradeoffs: unit.tradeoffs.map((bullet) =>
        typeof bullet === 'string'
          ? {
              text: bullet,
              synthesis: {
                justification: `Original synthesis of the trade-offs in unit ${unit.code} (${unit.title}), drawn from its cited reading.`,
              },
            }
          : { text: bullet.text, ...cited(bullet) },
      ),
      pitfalls: unit.pitfalls.map((bullet) =>
        typeof bullet === 'string'
          ? {
              text: bullet,
              synthesis: {
                justification: `Original synthesis of the pitfalls in unit ${unit.code} (${unit.title}), drawn from its cited reading.`,
              },
            }
          : { text: bullet.text, ...cited(bullet) },
      ),
      formulas: unit.formulas ?? [],
      figure: unit.figure ?? null,
      workedExample: unit.workedExample,
      datedFacts: unit.datedFacts ?? [],
      // Staging assessedBy may be a string or a list (audit fixes
      // made §§11/16 lists); the shared unit type is one string
      // per entry, so expand lists into one entry per item.
      coverage: (unit.coverage ?? []).flatMap((entry) =>
        Array.isArray(entry.assessedBy)
          ? entry.assessedBy.map((assessedBy) => ({
              claim: entry.claim,
              assessedBy,
            }))
          : [entry],
      ),
      prerequisites: unit.prerequisites ?? [],
      mathTier: unit.mathTier,
      jel: unit.jel ?? [],
      sources: unitSources,
    })

    for (const card of unit.cards) {
      cards.push({
        id: `${unit.id}-${card.id}`,
        unitId: unit.id,
        front: card.front,
        back: card.back,
        ...cited(card),
      })
    }
    for (const question of unit.quiz) {
      if (
        !Array.isArray(question.options) ||
        question.options.length !== 4 ||
        !(question.answerIndex >= 0 && question.answerIndex < 4)
      ) {
        fail(`section ${number} unit ${unit.id} quiz ${question.id}: bad options/answerIndex`)
      }
      quiz.push({
        id: `${unit.id}-${question.id}`,
        unitId: unit.id,
        question: question.question,
        options: question.options,
        correct: question.answerIndex,
        explanation: question.explanation,
        ...cited(question),
      })
    }
    unit.practice.forEach((item, index) => {
      const promptId = `${unit.id}-${item.id}`
      practice.push({
        id: promptId,
        title: `${unit.code} ${unit.title} — practice ${index + 1} (${item.kind})`,
        kind: item.kind,
        difficulty: item.kind,
        clarifying: [],
        outline: item.rubric,
        sources: unitSources,
        unitId: unit.id,
        ...(item.starter ? { starterCode: item.starter } : {}),
        answerSections: [
          {
            id: 'answer',
            label:
              item.kind === 'code'
                ? 'Your code and explanation'
                : 'Your answer',
            placeholder:
              item.kind === 'calculation'
                ? 'Show the computation step by step, then state the result with units.'
                : 'Write your answer, then self-judge it against the rubric.',
          },
        ],
        // Practice prompts are original problems applying the unit;
        // their criteria trace to the unit's cited reading.
        synthesis: {
          justification: `Original ${item.kind} practice problem applying unit ${unit.code} (${unit.title}); rubric criteria trace to the unit's cited reading.`,
        },
        promptText: item.prompt,
      })
      const criteriaCount = item.rubric.length
      const base = Math.floor(100 / criteriaCount)
      rubrics.push({
        promptId,
        totalPoints: 100,
        criteria: item.rubric.map((criterion, i) => ({
          id: `${promptId}-c${i + 1}`,
          section: 'answer',
          criterion,
          points: i === 0 ? 100 - base * (criteriaCount - 1) : base,
          guidance: criterion,
        })),
        modelAnswer: { answer: item.solutionOutline },
        sources: unitSources,
      })
    })
  }

  const header = `// GENERATED by scripts/convert-economics-content.mjs from staging
// section-${nn}.json — do not hand-edit; re-run the converter.
`
  const contentModule = `${header}import type {
  Flashcard,
  PracticePrompt,
  QuizQuestion,
  StudyUnit,
} from '@/lib/study/types'
import type { EconomicsSource } from './types'

export const SOURCES: EconomicsSource[] = ${JSON.stringify(sources, null, 1)}

export const UNITS: StudyUnit[] = ${JSON.stringify(units, null, 1)}

export const CARDS: Flashcard[] = ${JSON.stringify(cards, null, 1)}

export const QUIZ: QuizQuestion[] = ${JSON.stringify(quiz, null, 1)}

export const PRACTICE: PracticePrompt[] = ${JSON.stringify(practice, null, 1)}
`
  const rubricsModule = `${header}import type { PromptRubric } from '@/lib/study/types'

export const RUBRICS: PromptRubric[] = ${JSON.stringify(rubrics, null, 1)}
`
  const outDir = join(repoRoot, 'src/lib/economics')
  mkdirSync(outDir, { recursive: true })
  writeFileSync(join(outDir, `section-${nn}.ts`), contentModule)
  writeFileSync(join(outDir, `section-${nn}-rubrics.ts`), rubricsModule)

  manifest[number] = {
    units: units.length,
    acceleratedUnits: units.filter((u) => u.accelerated).length,
    cards: cards.length,
    quiz: quiz.length,
    practice: practice.length,
    sources: sources.length,
    hours: Math.round(units.reduce((sum, u) => sum + u.hours, 0) * 10) / 10,
  }
  console.log(
    `section ${number}: ${units.length} units, ${cards.length} cards, ${quiz.length} quiz, ${practice.length} practice, ${sources.length} sources`,
  )
}

const manifestModule = `// GENERATED by scripts/convert-economics-content.mjs — derived
// counts per converted section, for hub copy. Do not hand-edit;
// re-run the converter (with every live section) after content edits.

export interface EconomicsSectionCounts {
  units: number
  acceleratedUnits: number
  cards: number
  quiz: number
  practice: number
  sources: number
  hours: number
}

export const ECONOMICS_COUNTS: Record<number, EconomicsSectionCounts> = ${JSON.stringify(manifest, null, 1)}
`
writeFileSync(join(repoRoot, 'src/lib/economics/manifest.ts'), manifestModule)
console.log('manifest written for sections', Object.keys(manifest).join(', '))
