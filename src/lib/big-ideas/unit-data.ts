import { loadContentObject, loadContentSection } from '../content-store'
import { ETCH_CONTENT_PIN } from './meta'
import type { VisualLesson, VisualQuizItem, VisualTrack } from './types'

/**
 * Full Etch lesson content, loaded server-side one track at a
 * time from `public/etch-content/` through the Workers
 * static-assets binding (see src/lib/content-store.ts), NOT
 * imported. Metadata stays synchronous in tracks.ts/meta.ts;
 * the content pin there is generated with the track files.
 * `run_worker_first` in wrangler.jsonc plus the scoped
 * middleware in src/middleware.ts (and the
 * /etch-content/[...path] route) keep the raw corpus from being
 * served publicly; the ASSETS binding fetch still reaches the
 * files. A pinned track that fails to load throws
 * ContentUnavailableError — never render an empty lesson.
 * Never import this from a client component; pages pass content
 * as props.
 */
export async function loadEtchTrack(
  trackId: string,
): Promise<VisualTrack | null> {
  if (!ETCH_CONTENT_PIN.sections[trackId]) return null
  return loadContentSection<VisualTrack>(ETCH_CONTENT_PIN, trackId)
}

export async function loadEtchLesson(
  trackId: string,
  lessonId: string,
): Promise<VisualLesson | null> {
  const track = await loadEtchTrack(trackId)
  return track?.lessons.find((l) => l.id === lessonId) ?? null
}

/** Quiz-pool lesson: only what the quiz renders. */
export interface EtchQuizLesson {
  id: string
  title: string
  trackId: string
  topic: string
  summary: string
  quiz: VisualQuizItem[]
}

export async function loadEtchQuizPool(): Promise<EtchQuizLesson[]> {
  const data = await loadContentObject<{ lessons: EtchQuizLesson[] }>(
    ETCH_CONTENT_PIN,
    'quiz-pool.json',
  )
  return data.lessons
}
