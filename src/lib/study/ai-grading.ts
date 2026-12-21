import type { PromptRubric, RubricSection } from '@/lib/study/types'

/**
 * Optional AI grading seam for System Design rubric attempts.
 *
 * Deliberately NOT wired to any provider: no API keys, no paid calls.
 * Rubric self-scoring (state-handler saveRubricAttempt) is the judge
 * today and works fully without AI. When a provider is chosen, implement
 * AiGrader against this interface: it receives the rubric (criteria +
 * guidance + model answer) and the user's structured answers, and must
 * return per-criterion verdicts with citations to rubric guidance —
 * the rubric stays the source of truth, the model only applies it.
 * Persist results into study_rubric_attempts.ai_feedback.
 */

export interface AiGradeRequest {
  rubric: PromptRubric
  answers: Partial<Record<RubricSection, string>>
}

export interface AiGradeResult {
  configured: boolean
  /** Criterion ids the grader judged satisfied (empty if unconfigured). */
  satisfiedCriterionIds: string[]
  feedback: string
}

export interface AiGrader {
  grade(request: AiGradeRequest): Promise<AiGradeResult>
}

export const aiGrader: AiGrader = {
  async grade() {
    return {
      configured: false,
      satisfiedCriterionIds: [],
      feedback:
        'AI grading is not configured. Self-score against the rubric guidance and model answer.',
    }
  },
}
