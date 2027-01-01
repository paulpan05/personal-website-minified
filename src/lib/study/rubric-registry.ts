import type { StudySection } from '@/lib/study/sections'
import { RUBRIC_SCORING, type ScoringRubric } from '@/lib/study/rubric-scoring'

/**
 * Scoring rubrics per section, for /api/state score recomputation
 * only. Data is the generated scoring-only projection
 * (scripts/generate-rubric-scoring.mjs): promptId, totalPoints,
 * criterion id/points/gate. Importing each surface's full content
 * module here dragged every unit/card/quiz into the state-handler
 * chunk (9.75 MB) on top of the page copies and pushed the Worker
 * over the 64 MiB bundle limit (Dec 31, 2026) — do not reintroduce
 * content imports. The practice UI renders criteria and model
 * answers from unit data passed as props, never from here.
 * Record<StudySection, …> so adding a registry section fails
 * compilation until its rubrics (possibly none) are wired in the
 * generator. Apologetics/history/literature/art are assessment
 * sections, not StudySections (own hosts, absent from Study
 * nav/hub), but their practice uses the same rubric engine.
 */
export const RUBRICS_BY_SECTION: Record<StudySection, ScoringRubric[]> & {
  apologetics: ScoringRubric[]
  history: ScoringRubric[]
  literature: ScoringRubric[]
  art: ScoringRubric[]
  physics: ScoringRubric[]
  'econ-micro-theory': ScoringRubric[]
  'econ-macroeconomics': ScoringRubric[]
  'econ-money-banking': ScoringRubric[]
  'econ-personal-finance': ScoringRubric[]
} = {
  'system-design': RUBRIC_SCORING['system-design'],
  dsa: [],
  leadership: RUBRIC_SCORING['leadership'],
  'ai-engineering': RUBRIC_SCORING['ai-engineering'],
  gpu: RUBRIC_SCORING['gpu'],
  mobile: RUBRIC_SCORING['mobile'],
  reliability: RUBRIC_SCORING['reliability'],
  'distributed-deep': RUBRIC_SCORING['distributed-deep'],
  'agentic-engineering': RUBRIC_SCORING['agentic-engineering'],
  'agentic-platforms': RUBRIC_SCORING['agentic-platforms'],
  apologetics: RUBRIC_SCORING['apologetics'],
  history: RUBRIC_SCORING['history'],
  literature: RUBRIC_SCORING['literature'],
  art: RUBRIC_SCORING['art'],
  physics: RUBRIC_SCORING['physics'],
  // Economics & Finance live sections (scoring-only
  // projection, like every surface above).
  'econ-micro-theory': RUBRIC_SCORING['econ-micro-theory'],
  'econ-macroeconomics': RUBRIC_SCORING['econ-macroeconomics'],
  'econ-money-banking': RUBRIC_SCORING['econ-money-banking'],
  'econ-personal-finance': RUBRIC_SCORING['econ-personal-finance'],
}

/** Sections whose practice is rubric-judged (Study + apologetics). */
export function sectionHasRubrics(section: string): boolean {
  return (RUBRICS_BY_SECTION[section as keyof typeof RUBRICS_BY_SECTION]?.length ?? 0) > 0
}

export function rubricForPrompt(
  section: string,
  promptId: string,
): ScoringRubric | undefined {
  return RUBRICS_BY_SECTION[section as keyof typeof RUBRICS_BY_SECTION]?.find(
    (r) => r.promptId === promptId,
  )
}
