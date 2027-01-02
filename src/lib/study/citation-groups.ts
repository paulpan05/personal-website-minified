import { CARDS, PRACTICE, QUIZ, UNITS } from '../../../content/study/system-design/content'
import {
  DSA_EXERCISES,
  DSA_FLASHCARDS,
  DSA_QUIZ,
  DSA_UNITS,
} from '../../../content/dsa/content'
import { LIBRARY_CARDS, LIBRARY_QUIZ } from '../../../content/study/library-assessment'
import {
  CARDS as LEADERSHIP_CARDS,
  PRACTICE as LEADERSHIP_PRACTICE,
  QUIZ as LEADERSHIP_QUIZ,
  UNITS as LEADERSHIP_UNITS,
} from '../../../content/study/leadership/content'
import {
  CARDS as GPU_CARDS,
  PRACTICE as GPU_PRACTICE,
  QUIZ as GPU_QUIZ,
  UNITS as GPU_UNITS,
  GPU_EXERCISES,
} from '../../../content/study/gpu/content'
import {
  GPU_PLATFORM_CARDS,
  GPU_PLATFORM_QUIZ,
} from '../../../content/study/gpu/platform-assessment'
import {
  AI_EXERCISES,
  CARDS as AI_CARDS,
  PRACTICE as AI_PRACTICE,
  QUIZ as AI_QUIZ,
  UNITS as AI_UNITS,
} from '../../../content/study/ai-engineering/content'
import {
  CARDS as MOBILE_CARDS,
  MOBILE_EXERCISES,
  PRACTICE as MOBILE_PRACTICE,
  QUIZ as MOBILE_QUIZ,
  UNITS as MOBILE_UNITS,
} from '../../../content/study/mobile/content'
import {
  CARDS as RELIABILITY_CARDS,
  PRACTICE as RELIABILITY_PRACTICE,
  QUIZ as RELIABILITY_QUIZ,
  UNITS as RELIABILITY_UNITS,
} from '../../../content/study/reliability/content'
import {
  CARDS as DISTRIBUTED_CARDS,
  DISTRIBUTED_EXERCISES,
  PRACTICE as DISTRIBUTED_PRACTICE,
  QUIZ as DISTRIBUTED_QUIZ,
  UNITS as DISTRIBUTED_UNITS,
} from '../../../content/study/distributed-deep/content'
import {
  CARDS as AGENTIC_CARDS,
  PRACTICE as AGENTIC_PRACTICE,
  QUIZ as AGENTIC_QUIZ,
  UNITS as AGENTIC_UNITS,
} from '../../../content/study/agentic-engineering/content'
import {
  CARDS as PLATFORM_CARDS,
  PRACTICE as PLATFORM_PRACTICE,
  QUIZ as PLATFORM_QUIZ,
  UNITS as PLATFORM_UNITS,
} from '../../../content/study/agentic-platforms/content'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { BIG_IDEAS_TRACKS } from '@/lib/big-ideas/tracks'
import type { VisualLesson } from '@/lib/big-ideas/types'

// Etch corpus ships as static assets; this module is imported
// only by tests/scripts, so read the track files directly.
const BIG_IDEAS_LESSONS: VisualLesson[] = BIG_IDEAS_TRACKS.flatMap(
  (track) =>
    JSON.parse(
      readFileSync(
        join(process.cwd(), 'public/etch-content', `${track.id}.json`),
        'utf8',
      ),
    ).lessons,
)
import { assembleApologeticsUnit } from '@/lib/apologetics/content'
import type { ApologeticsUnit, UnitEntry } from '@/lib/apologetics/types'

// Apologetics corpus ships as static assets; this module is
// imported only by tests/scripts, so read track files directly.
const APOLOGETICS_UNITS: ApologeticsUnit[] = [
  'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j',
].flatMap((track) => {
  const data = JSON.parse(
    readFileSync(
      join(process.cwd(), 'public/apologetics-content', `track-${track}.json`),
      'utf8',
    ),
  ) as { units: ApologeticsUnit[]; entry: Record<string, UnitEntry> }
  return data.units.map((unit) =>
    assembleApologeticsUnit(unit, data.entry[unit.id]),
  )
})
import type { HistoryUnit } from '@/lib/history/types'
import type { CitationGroup, CitationItem } from '@/lib/study/citations'
import type { CitationFields, StudyUnit } from '@/lib/study/types'

/**
 * Every item the citation check covers, grouped for the coverage
 * report: bullets (unit key points/trade-offs/pitfalls), cards, and
 * quiz across System Design, DSA, and the Language Library, plus DSA
 * exercises and System Design practice prompts. Imported only by the
 * content test and scripts/citation-coverage.mjs, never by components.
 */

function bullets(prefix: string, units: StudyUnit[]): CitationItem[] {
  return units.flatMap((unit) =>
    (['notes', 'tradeoffs', 'pitfalls'] as const).flatMap((field) =>
      unit[field].map((bullet, i) => ({
        label: `${prefix} bullet ${unit.id}.${field}[${i}]`,
        sourceRefs: bullet.sourceRefs,
        synthesis: bullet.synthesis,
      })),
    ),
  )
}

function items(
  prefix: string,
  kind: string,
  list: Array<{ id: string } & CitationFields>,
): CitationItem[] {
  return list.map((item) => ({
    label: `${prefix} ${kind} ${item.id}`,
    sourceRefs: item.sourceRefs,
    synthesis: item.synthesis,
  }))
}

/** History units are externalized (public/history-content/);
 * callers that must cover them pass the loaded corpus
 * (loadAllHistoryUnits) so this module never imports it. */
export function citationGroups(historyUnits: HistoryUnit[] = []): CitationGroup[] {
  return [
    { name: 'system-design bullets', items: bullets('sd', UNITS) },
    { name: 'system-design cards', items: items('sd', 'card', CARDS) },
    { name: 'system-design quiz', items: items('sd', 'quiz', QUIZ) },
    { name: 'system-design prompts', items: items('sd', 'prompt', PRACTICE) },
    { name: 'dsa bullets', items: bullets('dsa', DSA_UNITS) },
    { name: 'dsa cards', items: items('dsa', 'card', DSA_FLASHCARDS) },
    { name: 'dsa quiz', items: items('dsa', 'quiz', DSA_QUIZ) },
    { name: 'dsa exercises', items: items('dsa', 'exercise', DSA_EXERCISES) },
    { name: 'leadership bullets', items: bullets('leadership', LEADERSHIP_UNITS) },
    { name: 'leadership cards', items: items('leadership', 'card', LEADERSHIP_CARDS) },
    { name: 'leadership quiz', items: items('leadership', 'quiz', LEADERSHIP_QUIZ) },
    { name: 'leadership prompts', items: items('leadership', 'prompt', LEADERSHIP_PRACTICE) },
    { name: 'ai-engineering bullets', items: bullets('ai', AI_UNITS) },
    { name: 'ai-engineering cards', items: items('ai', 'card', AI_CARDS) },
    { name: 'ai-engineering quiz', items: items('ai', 'quiz', AI_QUIZ) },
    { name: 'ai-engineering exercises', items: items('ai', 'exercise', AI_EXERCISES) },
    { name: 'ai-engineering prompts', items: items('ai', 'prompt', AI_PRACTICE) },
    { name: 'gpu bullets', items: bullets('gpu', GPU_UNITS) },
    { name: 'gpu cards', items: items('gpu', 'card', GPU_CARDS) },
    { name: 'gpu quiz', items: items('gpu', 'quiz', GPU_QUIZ) },
    { name: 'gpu exercises', items: items('gpu', 'exercise', GPU_EXERCISES) },
    { name: 'gpu prompts', items: items('gpu', 'prompt', GPU_PRACTICE) },
    { name: 'mobile bullets', items: bullets('mobile', MOBILE_UNITS) },
    { name: 'mobile cards', items: items('mobile', 'card', MOBILE_CARDS) },
    { name: 'mobile quiz', items: items('mobile', 'quiz', MOBILE_QUIZ) },
    { name: 'mobile exercises', items: items('mobile', 'exercise', MOBILE_EXERCISES) },
    { name: 'mobile prompts', items: items('mobile', 'prompt', MOBILE_PRACTICE) },
    { name: 'reliability bullets', items: bullets('reliability', RELIABILITY_UNITS) },
    { name: 'reliability cards', items: items('reliability', 'card', RELIABILITY_CARDS) },
    { name: 'reliability quiz', items: items('reliability', 'quiz', RELIABILITY_QUIZ) },
    { name: 'reliability prompts', items: items('reliability', 'prompt', RELIABILITY_PRACTICE) },
    { name: 'distributed-deep bullets', items: bullets('distributed-deep', DISTRIBUTED_UNITS) },
    { name: 'distributed-deep cards', items: items('distributed-deep', 'card', DISTRIBUTED_CARDS) },
    { name: 'distributed-deep quiz', items: items('distributed-deep', 'quiz', DISTRIBUTED_QUIZ) },
    { name: 'distributed-deep exercises', items: items('distributed-deep', 'exercise', DISTRIBUTED_EXERCISES) },
    { name: 'distributed-deep prompts', items: items('distributed-deep', 'prompt', DISTRIBUTED_PRACTICE) },
    { name: 'agentic-engineering bullets', items: bullets('agentic-engineering', AGENTIC_UNITS) },
    { name: 'agentic-engineering cards', items: items('agentic-engineering', 'card', AGENTIC_CARDS) },
    { name: 'agentic-engineering quiz', items: items('agentic-engineering', 'quiz', AGENTIC_QUIZ) },
    { name: 'agentic-engineering prompts', items: items('agentic-engineering', 'prompt', AGENTIC_PRACTICE) },
    { name: 'agentic-platforms bullets', items: bullets('agentic-platforms', PLATFORM_UNITS) },
    { name: 'agentic-platforms cards', items: items('agentic-platforms', 'card', PLATFORM_CARDS) },
    { name: 'agentic-platforms quiz', items: items('agentic-platforms', 'quiz', PLATFORM_QUIZ) },
    { name: 'agentic-platforms prompts', items: items('agentic-platforms', 'prompt', PLATFORM_PRACTICE) },
    { name: 'gpu-platform cards', items: items('gpu-platform', 'card', GPU_PLATFORM_CARDS) },
    { name: 'gpu-platform quiz', items: items('gpu-platform', 'quiz', GPU_PLATFORM_QUIZ) },
    { name: 'library cards', items: items('library', 'card', LIBRARY_CARDS) },
    { name: 'library quiz', items: items('library', 'quiz', LIBRARY_QUIZ) },
    {
      name: 'big-ideas cards',
      items: BIG_IDEAS_LESSONS.flatMap((lesson) =>
        items(`big-ideas ${lesson.id}`, 'card', lesson.cards),
      ),
    },
    {
      name: 'big-ideas quiz',
      items: BIG_IDEAS_LESSONS.flatMap((lesson) =>
        items(`big-ideas ${lesson.id}`, 'quiz', lesson.quiz),
      ),
    },
    {
      name: 'apologetics bullets',
      items: APOLOGETICS_UNITS.flatMap((unit) =>
        unit.sections.flatMap((section) =>
          section.bullets.map((bullet, i) => ({
            label: `apologetics bullet ${unit.id}.${section.id}[${i}]`,
            sourceRefs: bullet.sourceRefs,
            synthesis: bullet.synthesis,
          })),
        ),
      ),
    },
    {
      name: 'apologetics connections',
      items: APOLOGETICS_UNITS.flatMap((unit) =>
        (unit.connections ?? []).map((c, i) => ({
          label: `apologetics connection ${unit.id}[${i}]`,
          sourceRefs: c.sourceRefs,
          synthesis: c.synthesis,
        })),
      ),
    },
    {
      name: 'apologetics cards',
      items: APOLOGETICS_UNITS.flatMap((unit) =>
        items(`apologetics ${unit.id}`, 'card', unit.cards),
      ),
    },
    {
      name: 'apologetics quiz',
      items: APOLOGETICS_UNITS.flatMap((unit) =>
        items(`apologetics ${unit.id}`, 'quiz', unit.quiz),
      ),
    },
    {
      name: 'history bullets',
      items: historyUnits.flatMap((unit) =>
        unit.sections.flatMap((section) =>
          section.bullets.map((bullet, i) => ({
            label: `history bullet ${unit.id}.${section.id}[${i}]`,
            sourceRefs: bullet.sourceRefs,
            synthesis: bullet.synthesis,
          })),
        ),
      ),
    },
    {
      name: 'history cards',
      items: historyUnits.flatMap((unit) =>
        items(`history ${unit.id}`, 'card', unit.cards),
      ),
    },
    {
      name: 'history quiz',
      items: historyUnits.flatMap((unit) =>
        items(`history ${unit.id}`, 'quiz', unit.quiz),
      ),
    },
    {
      name: 'history prompts',
      items: historyUnits.flatMap((unit) =>
        items(`history ${unit.id}`, 'prompt', unit.prompts),
      ),
    },
    {
      name: 'apologetics prompts',
      items: APOLOGETICS_UNITS.flatMap((unit) =>
        items(`apologetics ${unit.id}`, 'prompt', unit.prompts),
      ),
    },
  ]
}
