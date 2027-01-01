import type { PromptRubric } from '@/lib/study/types'
import type { PhysicsUnit } from './types'
import { loadAllPhysicsUnits } from './unit-data'
import { physicsCitationLabel, physicsSource } from './sources'
import { physicsPracticeId, physicsRubricCriteria } from './types'

/**
 * Physics practice rubrics for the shared rubric engine: each
 * practice item's semicolon-separated rubric string becomes
 * criteria (1 point each, ids c1..cn in order), the worked
 * solution is the model answer, and citations resolve through the
 * physics source registry. Server-side scoring recomputes from
 * this data; the client receives the same criteria as props.
 */
export function buildPhysicsRubrics(units: PhysicsUnit[]): PromptRubric[] {
  return units.flatMap((unit) =>
  unit.practice.map((item, i) => {
    const criteria = physicsRubricCriteria(item.rubric)
    return {
      promptId: physicsPracticeId(unit.id, i),
      totalPoints: criteria.length,
      criteria: criteria.map((criterion, j) => ({
        id: `c${j + 1}`,
        section: 'answer',
        criterion,
        points: 1,
        guidance: criterion,
      })),
      modelAnswer: { answer: item.solution },
      sources: item.sourceRefs.map((ref) => ({
        title: physicsCitationLabel(ref),
        url: '/physics/sources',
        kind: physicsSource(ref.id)?.kind ?? 'textbook',
      })),
    }
  }),
)
}

export async function loadPhysicsRubrics(): Promise<PromptRubric[]> {
  return buildPhysicsRubrics(await loadAllPhysicsUnits())
}
