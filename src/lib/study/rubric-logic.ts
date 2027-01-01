import {
  promptAnswerSections,
  promptJudgedSections,
  type PracticePrompt,
  type PromptRubric,
} from '@/lib/study/types'

/**
 * Pure rubric validation + scoring, shared by tests and any section
 * wiring new prompts. A rubric is complete when: answer-section ids
 * are unique slugs with labels, criterion ids are unique, criteria
 * only key judged sections, every judged section has at least one
 * criterion and a non-empty model answer, no model answer keys an
 * unknown/unjudged section, and criterion points sum to the total.
 */

const SECTION_ID_RE = /^[a-z0-9][a-z0-9-]{0,63}$/

export function validateRubric(
  prompt: PracticePrompt,
  rubric: PromptRubric,
): string[] {
  const errors: string[] = []
  if (rubric.promptId !== prompt.id) {
    errors.push(
      `rubric promptId ${rubric.promptId} does not match prompt ${prompt.id}`,
    )
  }
  const sections = promptAnswerSections(prompt)
  const judged = promptJudgedSections(prompt)
  const judgedIds = new Set(judged.map((s) => s.id))
  const seenSections = new Set<string>()
  for (const section of sections) {
    if (!SECTION_ID_RE.test(section.id)) {
      errors.push(`${prompt.id}: answer section id "${section.id}" is not a slug`)
    }
    if (seenSections.has(section.id)) {
      errors.push(`${prompt.id}: duplicate answer section "${section.id}"`)
    }
    seenSections.add(section.id)
    if (!section.label.trim()) {
      errors.push(`${prompt.id}: answer section "${section.id}" has no label`)
    }
  }
  if (judged.length === 0) {
    errors.push(`${prompt.id}: no judged answer sections`)
  }
  const seenCriteria = new Set<string>()
  for (const criterion of rubric.criteria) {
    if (seenCriteria.has(criterion.id)) {
      errors.push(`${prompt.id}: duplicate criterion "${criterion.id}"`)
    }
    seenCriteria.add(criterion.id)
    if (!judgedIds.has(criterion.section)) {
      errors.push(
        `${prompt.id}: criterion "${criterion.id}" keys unjudged/unknown section "${criterion.section}"`,
      )
    }
    if (!(criterion.points > 0)) {
      errors.push(`${prompt.id}: criterion "${criterion.id}" has no points`)
    }
  }
  for (const section of judged) {
    if (!rubric.criteria.some((c) => c.section === section.id)) {
      errors.push(`${prompt.id}: no criterion in section "${section.id}"`)
    }
    if (!(rubric.modelAnswer[section.id] ?? '').trim()) {
      errors.push(`${prompt.id}: no model answer for section "${section.id}"`)
    }
  }
  for (const key of Object.keys(rubric.modelAnswer)) {
    if (!judgedIds.has(key)) {
      errors.push(`${prompt.id}: model answer keys unjudged/unknown section "${key}"`)
    }
  }
  const sum = rubric.criteria.reduce((acc, c) => acc + c.points, 0)
  if (sum !== rubric.totalPoints) {
    errors.push(
      `${prompt.id}: criteria sum ${sum} != totalPoints ${rubric.totalPoints}`,
    )
  }
  if (rubric.sources.length === 0) {
    errors.push(`${prompt.id}: rubric has no sources`)
  }
  return errors
}

/** Server-side score: only criteria that exist on the rubric count.
 * Structural parameter: /api/state passes the scoring-only
 * projection (rubric-scoring.ts), the UI passes full rubrics. */
export function scoreRubric(
  rubric: { criteria: ReadonlyArray<{ id: string; points: number }> },
  checkedCriteria: Iterable<string>,
): { score: number; validChecked: string[] } {
  const checked = new Set(checkedCriteria)
  const valid = rubric.criteria.filter((c) => checked.has(c.id))
  return {
    score: valid.reduce((sum, c) => sum + c.points, 0),
    validChecked: valid.map((c) => c.id),
  }
}

/**
 * Gate evaluation: a rubric may mark criteria `gate: true`; an
 * attempt with any gate criterion unchecked is failed regardless of
 * its points total. Rubrics without gate criteria never fail here.
 */
export function rubricGateStatus(
  rubric: { criteria: ReadonlyArray<{ id: string; gate?: boolean }> },
  checkedCriteria: Iterable<string>,
): { gateCriteria: string[]; unmetGateCriteria: string[]; failed: boolean } {
  const checked = new Set(checkedCriteria)
  const gateCriteria = rubric.criteria.filter((c) => c.gate).map((c) => c.id)
  const unmetGateCriteria = gateCriteria.filter((id) => !checked.has(id))
  return {
    gateCriteria,
    unmetGateCriteria,
    failed: unmetGateCriteria.length > 0,
  }
}
