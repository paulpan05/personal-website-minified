import { CARDS, PRACTICE, UNITS as SYSTEM_DESIGN_UNITS } from '@/lib/study/system-design/content'
import { DSA_EXERCISES, DSA_FLASHCARDS, DSA_UNITS } from '@/lib/dsa/content'
import {
  CARDS as LEADERSHIP_CARDS,
  PRACTICE as LEADERSHIP_PRACTICE,
  UNITS as LEADERSHIP_UNITS,
} from '@/lib/study/leadership/content'
import {
  CARDS as GPU_CARDS,
  GPU_EXERCISES,
  PRACTICE as GPU_PRACTICE,
  UNITS as GPU_UNITS,
} from '@/lib/study/gpu/content'
import {
  AI_EXERCISES,
  CARDS as AI_CARDS,
  PRACTICE as AI_PRACTICE,
  UNITS as AI_UNITS,
} from '@/lib/study/ai-engineering/content'
import {
  CARDS as MOBILE_CARDS,
  MOBILE_EXERCISES,
  PRACTICE as MOBILE_PRACTICE,
  UNITS as MOBILE_UNITS,
} from '@/lib/study/mobile/content'
import {
  CARDS as RELIABILITY_CARDS,
  PRACTICE as RELIABILITY_PRACTICE,
  UNITS as RELIABILITY_UNITS,
} from '@/lib/study/reliability/content'
import {
  CARDS as DISTRIBUTED_CARDS,
  DISTRIBUTED_EXERCISES,
  PRACTICE as DISTRIBUTED_PRACTICE,
  UNITS as DISTRIBUTED_UNITS,
} from '@/lib/study/distributed-deep/content'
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
  'distributed-deep': {
    unitCount: DISTRIBUTED_UNITS.length,
    cardCount: DISTRIBUTED_CARDS.length,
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
