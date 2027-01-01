import type { PromptRubric } from '@/lib/study/types'
import { loadContentObject } from '../content-store'
import { ART_CONTENT_PIN } from './index-data'

/**
 * Art rubric practice scoring data (section key "art" for
 * /api/state), externalized to `public/art-content/rubrics.json`
 * and loaded server-side via the static-assets binding (see
 * src/lib/content-store.ts) — never imported, Worker bundle
 * limit. Server scoring reads the scoring-only projection in
 * src/lib/study/rubric-scoring.ts; this loader exists for gates
 * and regeneration. Never import from a client component.
 */
export async function loadArtRubrics(): Promise<PromptRubric[]> {
  const { rubrics } = await loadContentObject<{ rubrics: PromptRubric[] }>(
    ART_CONTENT_PIN,
    'rubrics.json',
  )
  return rubrics
}
