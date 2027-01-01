import type { PromptRubric } from '@/lib/study/types'
import { loadAllHistoryUnits } from './unit-data'

/**
 * History practice rubrics for the shared rubric engine,
 * loaded from the externalized corpus (unit-data.ts) — the
 * scoring projection in src/lib/study/rubric-scoring.ts is
 * generated from this by scripts/generate-rubric-scoring.mjs,
 * so /api/state never imports full content. Server-side only.
 */
export async function loadHistoryRubrics(): Promise<PromptRubric[]> {
  const units = await loadAllHistoryUnits()
  return units.flatMap((u) => u.rubrics)
}
