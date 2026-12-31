import { STUDY_SECTIONS, type StudySection } from '@/lib/study/sections'
import type { ExerciseServer } from '@/lib/study/types'
import { DSA_EXERCISES_SERVER } from '@/lib/dsa/exercises-server'
import { GPU_EXERCISES_SERVER } from '@/lib/study/gpu/exercises-server'
import { AI_EXERCISES_SERVER } from '@/lib/study/ai-engineering/exercises-server'
import { MOBILE_EXERCISES_SERVER } from '@/lib/study/mobile/exercises-server'
import { DISTRIBUTED_EXERCISES_SERVER } from '@/lib/study/distributed-deep/exercises-server'

/**
 * Server-only judge exercises per section (hidden tests + reference
 * solutions). Imported exclusively by the judge API route; never by
 * client components. Record<StudySection, …> so adding a registry
 * section fails compilation until its exercises (possibly none)
 * are wired.
 */
export const EXERCISES_BY_SECTION: Record<StudySection, ExerciseServer[]> = {
  'system-design': [],
  dsa: DSA_EXERCISES_SERVER,
  leadership: [],
  'ai-engineering': AI_EXERCISES_SERVER,
  gpu: GPU_EXERCISES_SERVER,
  mobile: MOBILE_EXERCISES_SERVER,
  reliability: [],
  'distributed-deep': DISTRIBUTED_EXERCISES_SERVER,
  'agentic-engineering': [],
  'agentic-platforms': [],
}

export interface ResolvedExercise {
  section: StudySection
  exercise: ExerciseServer
}

/**
 * Resolve an exercise id across registered sections. With a section
 * hint, only that section is searched. Without one, ids must be
 * unique across sections: multiple matches return 'ambiguous' so
 * the caller can demand a section instead of guessing.
 */
export function resolveExercise(
  exerciseId: string,
  section?: StudySection,
): ResolvedExercise | 'ambiguous' | null {
  const sections = section ? [section] : STUDY_SECTIONS
  const matches: ResolvedExercise[] = []
  for (const sec of sections) {
    const exercise = EXERCISES_BY_SECTION[sec].find(
      (e) => e.id === exerciseId,
    )
    if (exercise) matches.push({ section: sec, exercise })
  }
  if (matches.length === 0) return null
  if (matches.length > 1) return 'ambiguous'
  return matches[0]
}
