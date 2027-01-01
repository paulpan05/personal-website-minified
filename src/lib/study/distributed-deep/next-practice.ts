import { practiceRoute } from '@/lib/study/sections'
import type {
  ExercisePublic,
  PracticePrompt,
  StudyUnit,
} from '@/lib/study/types'

/**
 * Today next-practice for the mixed Distributed Deep section (P3): code
 * and rubric items interleaved by unit order — walk units in
 * sequence, within a unit its exercises then its prompts, and
 * surface the first item not yet accepted (code) / attempted
 * (rubric). When everything is done, revisit the first item.
 */
export interface DistributedPracticeProgress {
  submissions: Array<{ verdict: string; exercise_id: string }>
  rubricAttempts: Array<{ prompt_id: string }>
}

export function nextDistributedPractice(
  state: DistributedPracticeProgress,
  content: {
    units: StudyUnit[]
    exercises: ExercisePublic[]
    practice: PracticePrompt[]
  },
): { label: string; href: string } | null {
  const accepted = new Set(
    state.submissions
      .filter((s) => s.verdict === 'accepted')
      .map((s) => s.exercise_id),
  )
  const attempted = new Set(state.rubricAttempts.map((a) => a.prompt_id))
  type Item = { kind: 'exercise' | 'prompt'; id: string; title: string; done: boolean }
  const items: Item[] = []
  for (const unit of content.units) {
    for (const exercise of content.exercises.filter((e) => e.unitId === unit.id)) {
      items.push({
        kind: 'exercise',
        id: exercise.id,
        title: exercise.title,
        done: accepted.has(exercise.id),
      })
    }
    for (const prompt of content.practice.filter((p) => p.unitId === unit.id)) {
      items.push({
        kind: 'prompt',
        id: prompt.id,
        title: prompt.title,
        done: attempted.has(prompt.id),
      })
    }
  }
  const next = items.find((item) => !item.done) ?? items[0]
  if (!next) return null
  const verb = next.done ? 'Revisit' : 'Next'
  return {
    label: `${verb} ${next.kind}: ${next.title}`,
    href: practiceRoute('distributed-deep', next.id),
  }
}
