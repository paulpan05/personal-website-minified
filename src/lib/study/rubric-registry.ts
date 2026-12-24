import type { StudySection } from '@/lib/study/sections'
import type { PromptRubric } from '@/lib/study/types'
import { SYSTEM_DESIGN_RUBRICS } from '@/lib/study/system-design/rubrics'
import { LEADERSHIP_RUBRICS } from '@/lib/study/leadership/rubrics'
import { GPU_RUBRICS } from '@/lib/study/gpu/rubrics'

/**
 * Rubrics per section, client-safe (the practice UI renders criteria
 * and model answers; scoring is recomputed server-side from the
 * same data). Record<StudySection, …> so adding a registry section
 * fails compilation until its rubrics (possibly none) are wired.
 */
export const RUBRICS_BY_SECTION: Record<StudySection, PromptRubric[]> = {
  'system-design': SYSTEM_DESIGN_RUBRICS,
  dsa: [],
  leadership: LEADERSHIP_RUBRICS,
  gpu: GPU_RUBRICS,
}

export function rubricForPrompt(
  section: StudySection,
  promptId: string,
): PromptRubric | undefined {
  return RUBRICS_BY_SECTION[section].find((r) => r.promptId === promptId)
}
