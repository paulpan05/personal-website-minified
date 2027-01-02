import type { Flashcard, PracticePrompt, PromptRubric, QuizQuestion, StudyUnit } from '@/lib/study/types'
import { CARDS_A, PRACTICE_A, QUIZ_A, RUBRICS_A, UNITS_A } from './units-a'
import { CARDS_B, PRACTICE_B, QUIZ_B, RUBRICS_B, UNITS_B } from './units-b'
import { CARDS_C, PRACTICE_C, QUIZ_C, RUBRICS_C, UNITS_C } from './units-c'
import { CARDS_D, PRACTICE_D, QUIZ_D, RUBRICS_D, UNITS_D } from './units-d'
import { CARDS_E, PRACTICE_E, QUIZ_E, RUBRICS_E, UNITS_E } from './units-e'

export { PLATFORM_SOURCES } from './shared'

/**
 * Agentic Platforms section (owner-approved plan+pool 2026-12-31):
 * per-platform fluency — operate, configure, bound, debug and migrate
 * between real agent platforms across domains, not only coding.
 * Agentic Engineering keeps vendor-neutral concepts and evidence;
 * tool specifics, quotas and UI live here and are dated. Vendor docs
 * are specification for their own system only. Muse is included
 * with self-reference disclosed. Accelerated is one platform per
 * family plus the frameworks core (LangGraph, OpenAI Agents SDK,
 * Claude Agent SDK, Microsoft Agent Framework). Counts are
 * coverage-derived from the checklists in units-a..e.ts.
 */
export const UNITS: StudyUnit[] = [...UNITS_A, ...UNITS_B, ...UNITS_C, ...UNITS_D, ...UNITS_E]
export const CARDS: Flashcard[] = [...CARDS_A, ...CARDS_B, ...CARDS_C, ...CARDS_D, ...CARDS_E]
export const QUIZ: QuizQuestion[] = [...QUIZ_A, ...QUIZ_B, ...QUIZ_C, ...QUIZ_D, ...QUIZ_E]
export const PRACTICE: PracticePrompt[] = [...PRACTICE_A, ...PRACTICE_B, ...PRACTICE_C, ...PRACTICE_D, ...PRACTICE_E]
export const PLATFORM_RUBRICS: PromptRubric[] = [...RUBRICS_A, ...RUBRICS_B, ...RUBRICS_C, ...RUBRICS_D, ...RUBRICS_E]
