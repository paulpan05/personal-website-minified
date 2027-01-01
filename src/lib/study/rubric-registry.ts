import type { StudySection } from '@/lib/study/sections'
import type { PromptRubric } from '@/lib/study/types'
import { SYSTEM_DESIGN_RUBRICS } from '@/lib/study/system-design/rubrics'
import { LEADERSHIP_RUBRICS } from '@/lib/study/leadership/rubrics'
import { GPU_RUBRICS } from '@/lib/study/gpu/rubrics'
import { AI_RUBRICS } from '@/lib/study/ai-engineering/rubrics'
import { MOBILE_RUBRICS } from '@/lib/study/mobile/rubrics'
import { RELIABILITY_RUBRICS } from '@/lib/study/reliability/rubrics'
import { DISTRIBUTED_RUBRICS } from '@/lib/study/distributed-deep/rubrics'
import { AGENTIC_RUBRICS } from '@/lib/study/agentic-engineering/content'
import { PLATFORM_RUBRICS } from '@/lib/study/agentic-platforms/content'
import { APOLOGETICS_RUBRICS } from '@/lib/apologetics/content'
import { HISTORY_RUBRICS } from '@/lib/history/content'
import { LITERATURE_RUBRICS } from '@/lib/literature/content'
import { ART_RUBRICS } from '@/lib/art/rubrics'
import { PHYSICS_RUBRICS } from '@/lib/physics/rubrics'

/**
 * Rubrics per section, client-safe (the practice UI renders criteria
 * and model answers; scoring is recomputed server-side from the
 * same data). Record<StudySection, …> so adding a registry section
 * fails compilation until its rubrics (possibly none) are wired.
 * Apologetics is an assessment section, not a StudySection (own
 * hosts, absent from Study nav/hub), but its conversation practice
 * uses the same rubric engine, so it is wired here too.
 */
export const RUBRICS_BY_SECTION: Record<StudySection, PromptRubric[]> & {
  apologetics: PromptRubric[]
  history: PromptRubric[]
  literature: PromptRubric[]
  art: PromptRubric[]
  physics: PromptRubric[]
} = {
  'system-design': SYSTEM_DESIGN_RUBRICS,
  dsa: [],
  leadership: LEADERSHIP_RUBRICS,
  'ai-engineering': AI_RUBRICS,
  gpu: GPU_RUBRICS,
  mobile: MOBILE_RUBRICS,
  reliability: RELIABILITY_RUBRICS,
  'distributed-deep': DISTRIBUTED_RUBRICS,
  'agentic-engineering': AGENTIC_RUBRICS,
  'agentic-platforms': PLATFORM_RUBRICS,
  apologetics: APOLOGETICS_RUBRICS,
  history: HISTORY_RUBRICS,
  literature: LITERATURE_RUBRICS,
  art: ART_RUBRICS,
  physics: PHYSICS_RUBRICS,
}

/** Sections whose practice is rubric-judged (Study + apologetics). */
export function sectionHasRubrics(section: string): boolean {
  return (RUBRICS_BY_SECTION[section as keyof typeof RUBRICS_BY_SECTION]?.length ?? 0) > 0
}

export function rubricForPrompt(
  section: string,
  promptId: string,
): PromptRubric | undefined {
  return RUBRICS_BY_SECTION[section as keyof typeof RUBRICS_BY_SECTION]?.find(
    (r) => r.promptId === promptId,
  )
}
