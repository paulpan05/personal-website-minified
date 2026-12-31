import type { Flashcard, PracticePrompt, PromptRubric, QuizQuestion, StudyUnit } from '@/lib/study/types'
import { CARDS_A, PRACTICE_A, QUIZ_A, RUBRICS_A, UNITS_A } from './units-a'
import { CARDS_B, PRACTICE_B, QUIZ_B, RUBRICS_B, UNITS_B } from './units-b'
import { CARDS_C, PRACTICE_C, QUIZ_C, RUBRICS_C, UNITS_C } from './units-c'
import { CARDS_D, PRACTICE_D, QUIZ_D, RUBRICS_D, UNITS_D } from './units-d'
import { CARDS_E, PRACTICE_E, QUIZ_E, RUBRICS_E, UNITS_E } from './units-e'
import { CARDS_F, PRACTICE_F, QUIZ_F, RUBRICS_F, UNITS_F } from './units-f'

export { AGENTIC_SOURCES } from './shared'

/**
 * Agentic Engineering section (owner-approved plan+pool 2026-12-31):
 * how human work changes when AI agents do a large share of execution,
 * broader than software engineering. Evidence-strength labels
 * ([RCT]/[Field]/[Survey]/[Taxonomy]/[Spec]/[Benchmark]/[Synthesis])
 * ride on quantitative claims; vendor sources support mechanisms/specs
 * only. Owner practice is not included in v1. Counts are
 * coverage-derived from the checklists in units-a..f.ts.
 */
export const UNITS: StudyUnit[] = [...UNITS_A, ...UNITS_B, ...UNITS_C, ...UNITS_D, ...UNITS_E, ...UNITS_F]
export const CARDS: Flashcard[] = [...CARDS_A, ...CARDS_B, ...CARDS_C, ...CARDS_D, ...CARDS_E, ...CARDS_F]
export const QUIZ: QuizQuestion[] = [...QUIZ_A, ...QUIZ_B, ...QUIZ_C, ...QUIZ_D, ...QUIZ_E, ...QUIZ_F]
export const PRACTICE: PracticePrompt[] = [...PRACTICE_A, ...PRACTICE_B, ...PRACTICE_C, ...PRACTICE_D, ...PRACTICE_E, ...PRACTICE_F]
export const AGENTIC_RUBRICS: PromptRubric[] = [...RUBRICS_A, ...RUBRICS_B, ...RUBRICS_C, ...RUBRICS_D, ...RUBRICS_E, ...RUBRICS_F]
