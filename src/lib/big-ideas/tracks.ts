import {
  BIG_IDEAS_TRACK_META,
  type EtchLessonMeta,
  type EtchTrackMeta,
} from './meta'

/**
 * Etch track registry (metadata only). Full lessons ship as
 * static assets in `public/etch-content/<track>.json`, loaded
 * server-side via unit-data.ts (see src/lib/content-store.ts),
 * never imported — importing the corpus bundles it into the
 * Worker script and broke the 65,536 KiB upload limit. Home,
 * track index, routes, and counts derive from this metadata;
 * lesson and quiz pages receive full content as server-loaded
 * props. Adding a track = add its JSON under
 * public/etch-content/, re-run scripts/generate-etch-meta.mjs,
 * register any new sources in src/lib/study/sources.ts. Lesson
 * ids must be unique across tracks (progress keys);
 * validateTracks enforces it over the full corpus in tests.
 */
export type { EtchLessonMeta, EtchTrackMeta }
export { ETCH_CONTENT_PIN } from './meta'

export const BIG_IDEAS_TRACKS: EtchTrackMeta[] = BIG_IDEAS_TRACK_META

/** Every lesson summary across every track, in registry order. */
export const BIG_IDEAS_LESSONS: EtchLessonMeta[] = BIG_IDEAS_TRACKS.flatMap(
  (track) => track.lessons,
)

export function findTrack(trackId: string): EtchTrackMeta | undefined {
  return BIG_IDEAS_TRACKS.find((track) => track.id === trackId)
}

export function findLesson(
  trackId: string,
  lessonId: string,
): EtchLessonMeta | undefined {
  return findTrack(trackId)?.lessons.find((lesson) => lesson.id === lessonId)
}

/** Canonical lesson route: /<track>/<lesson>. */
export function lessonPath(lesson: { trackId: string; id: string }): string {
  return `/${lesson.trackId}/${lesson.id}`
}
