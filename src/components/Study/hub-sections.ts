import { CARDS, PRACTICE, UNITS as SYSTEM_DESIGN_UNITS } from '../../../content/study/system-design/content'
import { DSA_EXERCISES, DSA_FLASHCARDS, DSA_UNITS } from '../../../content/dsa/content'
import {
  CARDS as LEADERSHIP_CARDS,
  PRACTICE as LEADERSHIP_PRACTICE,
  UNITS as LEADERSHIP_UNITS,
} from '../../../content/study/leadership/content'
import {
  CARDS as GPU_CARDS,
  GPU_EXERCISES,
  PRACTICE as GPU_PRACTICE,
  UNITS as GPU_UNITS,
} from '../../../content/study/gpu/content'
import {
  AI_EXERCISES,
  CARDS as AI_CARDS,
  PRACTICE as AI_PRACTICE,
  UNITS as AI_UNITS,
} from '../../../content/study/ai-engineering/content'
import {
  CARDS as MOBILE_CARDS,
  MOBILE_EXERCISES,
  PRACTICE as MOBILE_PRACTICE,
  UNITS as MOBILE_UNITS,
} from '../../../content/study/mobile/content'
import {
  CARDS as RELIABILITY_CARDS,
  PRACTICE as RELIABILITY_PRACTICE,
  UNITS as RELIABILITY_UNITS,
} from '../../../content/study/reliability/content'
import {
  CARDS as DISTRIBUTED_CARDS,
  DISTRIBUTED_EXERCISES,
  PRACTICE as DISTRIBUTED_PRACTICE,
  UNITS as DISTRIBUTED_UNITS,
} from '../../../content/study/distributed-deep/content'
import {
  CARDS as AGENTIC_CARDS,
  PRACTICE as AGENTIC_PRACTICE,
  UNITS as AGENTIC_UNITS,
} from '../../../content/study/agentic-engineering/content'
import {
  CARDS as PLATFORM_CARDS,
  PRACTICE as PLATFORM_PRACTICE,
  UNITS as PLATFORM_UNITS,
} from '../../../content/study/agentic-platforms/content'
import type { StudySection } from '@/lib/study/sections'

/**
 * Per-section content wiring for the hub: unit/card totals, the
 * practice detail line, and draft continue-target titles.
 * Record<StudySection, …> so adding a registry section fails
 * compilation until its hub wiring exists; StudyHub itself stays
 * registry-driven with no per-section branches.
 */
export interface HubSectionContent {
  unitCount: number
  cardCount: number
  exerciseCount: number
  hasRubric: boolean
  /** Detail line from the section state payload (or local state). */
  detail: (body: Record<string, unknown>) => string
  /** Practice item title for draft continue targets, by practice kind. */
  practiceTitle: Partial<
    Record<'rubric' | 'code', (itemId: string) => string | undefined>
  >
}

export const HUB_SECTIONS: Record<StudySection, HubSectionContent> = {
  'system-design': {
    unitCount: SYSTEM_DESIGN_UNITS.length,
    cardCount: CARDS.length,
    exerciseCount: 0,
    hasRubric: true,
    detail: (body) => {
      const attempts = (body.rubricAttempts as unknown[]) ?? []
      return attempts.length
        ? `${attempts.length} self-judged rubric attempt${attempts.length === 1 ? '' : 's'}`
        : 'No rubric attempts yet'
    },
    practiceTitle: {
      rubric: (id) => PRACTICE.find((p) => p.id === id)?.title,
    },
  },
  dsa: {
    unitCount: DSA_UNITS.length,
    cardCount: DSA_FLASHCARDS.length,
    exerciseCount: DSA_EXERCISES.length,
    hasRubric: false,
    detail: (body) => {
      const subs =
        (body.submissions as Array<{
          verdict: string
          exercise_id: string
        }>) ?? []
      const solved = new Set(
        subs.filter((s) => s.verdict === 'accepted').map((s) => s.exercise_id),
      )
      return `${solved.size}/${DSA_EXERCISES.length} exercises accepted`
    },
    practiceTitle: {
      code: (id) => DSA_EXERCISES.find((e) => e.id === id)?.title,
    },
  },
  leadership: {
    unitCount: LEADERSHIP_UNITS.length,
    cardCount: LEADERSHIP_CARDS.length,
    exerciseCount: 0,
    hasRubric: true,
    detail: (body) => {
      const attempts = (body.rubricAttempts as unknown[]) ?? []
      return attempts.length
        ? `${attempts.length} self-judged rubric attempt${attempts.length === 1 ? '' : 's'}`
        : 'No rubric attempts yet'
    },
    practiceTitle: {
      rubric: (id) => LEADERSHIP_PRACTICE.find((p) => p.id === id)?.title,
    },
  },
  'ai-engineering': {
    unitCount: AI_UNITS.length,
    cardCount: AI_CARDS.length,
    exerciseCount: AI_EXERCISES.length,
    hasRubric: true,
    detail: (body) => {
      const subs =
        (body.submissions as Array<{
          verdict: string
          exercise_id: string
        }>) ?? []
      const solved = new Set(
        subs.filter((x) => x.verdict === 'accepted').map((x) => x.exercise_id),
      )
      const attempts = (body.rubricAttempts as unknown[]) ?? []
      return `${solved.size}/${AI_EXERCISES.length} exercises accepted · ${attempts.length} rubric attempt${attempts.length === 1 ? '' : 's'}`
    },
    practiceTitle: {
      code: (id) => AI_EXERCISES.find((e) => e.id === id)?.title,
      rubric: (id) => AI_PRACTICE.find((p) => p.id === id)?.title,
    },
  },
  gpu: {
    unitCount: GPU_UNITS.length,
    cardCount: GPU_CARDS.length,
    exerciseCount: GPU_EXERCISES.length,
    hasRubric: true,
    detail: (body) => {
      const subs =
        (body.submissions as Array<{
          verdict: string
          exercise_id: string
        }>) ?? []
      const solved = new Set(
        subs.filter((x) => x.verdict === 'accepted').map((x) => x.exercise_id),
      )
      const attempts = (body.rubricAttempts as unknown[]) ?? []
      return `${solved.size}/${GPU_EXERCISES.length} exercises accepted · ${attempts.length} rubric attempt${attempts.length === 1 ? '' : 's'}`
    },
    practiceTitle: {
      code: (id) => GPU_EXERCISES.find((e) => e.id === id)?.title,
      rubric: (id) => GPU_PRACTICE.find((p) => p.id === id)?.title,
    },
  },
  mobile: {
    unitCount: MOBILE_UNITS.length,
    cardCount: MOBILE_CARDS.length,
    exerciseCount: MOBILE_EXERCISES.length,
    hasRubric: true,
    detail: (body) => {
      const subs =
        (body.submissions as Array<{
          verdict: string
          exercise_id: string
        }>) ?? []
      const solved = new Set(
        subs.filter((x) => x.verdict === 'accepted').map((x) => x.exercise_id),
      )
      const attempts = (body.rubricAttempts as unknown[]) ?? []
      return `${solved.size}/${MOBILE_EXERCISES.length} exercises accepted · ${attempts.length} rubric attempt${attempts.length === 1 ? '' : 's'}`
    },
    practiceTitle: {
      code: (id) => MOBILE_EXERCISES.find((e) => e.id === id)?.title,
      rubric: (id) => MOBILE_PRACTICE.find((p) => p.id === id)?.title,
    },
  },  reliability: {
    unitCount: RELIABILITY_UNITS.length,
    cardCount: RELIABILITY_CARDS.length,
    exerciseCount: 0,
    hasRubric: true,
    detail: (body) => {
      const attempts = (body.rubricAttempts as unknown[]) ?? []
      return attempts.length
        ? `${attempts.length} self-judged rubric attempt${attempts.length === 1 ? '' : 's'}`
        : 'No rubric attempts yet'
    },
    practiceTitle: {
      rubric: (id) => RELIABILITY_PRACTICE.find((p) => p.id === id)?.title,
    },
  },
  'agentic-engineering': {
    unitCount: AGENTIC_UNITS.length,
    cardCount: AGENTIC_CARDS.length,
    exerciseCount: 0,
    hasRubric: true,
    detail: (body) => {
      const attempts = (body.rubricAttempts as unknown[]) ?? []
      return attempts.length
        ? `${attempts.length} self-judged rubric attempt${attempts.length === 1 ? '' : 's'}`
        : 'No rubric attempts yet'
    },
    practiceTitle: {
      rubric: (id) => AGENTIC_PRACTICE.find((p) => p.id === id)?.title,
    },
  },
  'agentic-platforms': {
    unitCount: PLATFORM_UNITS.length,
    cardCount: PLATFORM_CARDS.length,
    exerciseCount: 0,
    hasRubric: true,
    detail: (body) => {
      const attempts = (body.rubricAttempts as unknown[]) ?? []
      return attempts.length
        ? `${attempts.length} self-judged rubric attempt${attempts.length === 1 ? '' : 's'}`
        : 'No rubric attempts yet'
    },
    practiceTitle: {
      rubric: (id) => PLATFORM_PRACTICE.find((p) => p.id === id)?.title,
    },
  },
  'distributed-deep': {
    unitCount: DISTRIBUTED_UNITS.length,
    cardCount: DISTRIBUTED_CARDS.length,
    exerciseCount: DISTRIBUTED_EXERCISES.length,
    hasRubric: true,
    detail: (body) => {
      const subs =
        (body.submissions as Array<{
          verdict: string
          exercise_id: string
        }>) ?? []
      const solved = new Set(
        subs.filter((x) => x.verdict === 'accepted').map((x) => x.exercise_id),
      )
      const attempts = (body.rubricAttempts as unknown[]) ?? []
      return `${solved.size}/${DISTRIBUTED_EXERCISES.length} exercises accepted · ${attempts.length} rubric attempt${attempts.length === 1 ? '' : 's'}`
    },
    practiceTitle: {
      code: (id) => DISTRIBUTED_EXERCISES.find((e) => e.id === id)?.title,
      rubric: (id) => DISTRIBUTED_PRACTICE.find((p) => p.id === id)?.title,
    },
  },
}

/** Serializable hub data computed on the server so the client hub
 * bundle carries counts/titles only, not every section's content
 * (F-32). Counts remain derived from the content arrays above. */
export interface HubSectionData {
  unitCount: number
  cardCount: number
  exerciseCount: number
  hasRubric: boolean
  practiceTitles: {
    rubric: Record<string, string>
    code: Record<string, string>
  }
}

export function hubSectionData(): Record<StudySection, HubSectionData> {
  const titles = (
    section: StudySection,
    kind: 'rubric' | 'code',
    items: Array<{ id: string; title: string }>,
  ) =>
    Object.fromEntries(
      items
        .filter((item) => HUB_SECTIONS[section].practiceTitle[kind]?.(item.id))
        .map((item) => [item.id, item.title]),
    )
  const allPractice: Record<StudySection, { rubric: Array<{id:string;title:string}>; code: Array<{id:string;title:string}> }> = {
    'system-design': { rubric: PRACTICE, code: [] },
    dsa: { rubric: [], code: DSA_EXERCISES },
    leadership: { rubric: LEADERSHIP_PRACTICE, code: [] },
    'ai-engineering': { rubric: AI_PRACTICE, code: AI_EXERCISES },
    gpu: { rubric: GPU_PRACTICE, code: GPU_EXERCISES },
    mobile: { rubric: MOBILE_PRACTICE, code: MOBILE_EXERCISES },
    reliability: { rubric: RELIABILITY_PRACTICE, code: [] },
    'distributed-deep': { rubric: DISTRIBUTED_PRACTICE, code: DISTRIBUTED_EXERCISES },
    'agentic-engineering': { rubric: AGENTIC_PRACTICE, code: [] },
    'agentic-platforms': { rubric: PLATFORM_PRACTICE, code: [] },
  }
  return Object.fromEntries(
    (Object.keys(HUB_SECTIONS) as StudySection[]).map((section) => {
      const content = HUB_SECTIONS[section]
      return [
        section,
        {
          unitCount: content.unitCount,
          cardCount: content.cardCount,
          exerciseCount: content.exerciseCount,
          hasRubric: content.hasRubric,
          practiceTitles: {
            rubric: titles(section, 'rubric', allPractice[section].rubric),
            code: titles(section, 'code', allPractice[section].code),
          },
        },
      ]
    }),
  ) as Record<StudySection, HubSectionData>
}
