/**
 * Physics lecture media layout (client-safe half).
 *
 * Objects live in the private R2 bucket `study-lectures` under
 * `physics/<section-id>/<unit-id>/`: short/deep mp4 + vtt +
 * transcript, plus a `metadata.json` sidecar in the same shape as
 * Study lectures (tiers with durationSec/chapters). The player
 * fetches the sidecar first; a 404 means that unit's lectures are
 * not uploaded yet and renders an explicit empty state, never a
 * broken player. Serving + token scope mirror Study/Apologetics:
 * signed expiring token scoped to the unit directory, issued by
 * /api/media-token?scope=physics:<section>:<unit>.
 */

export const PHYSICS_LECTURE_FILES = [
  'short.mp4',
  'deep.mp4',
  'short.vtt',
  'deep.vtt',
  'short-transcript.md',
  'deep-transcript.md',
  'metadata.json',
] as const

export type PhysicsLectureFile = (typeof PHYSICS_LECTURE_FILES)[number]

export function physicsLectureDir(sectionId: string, unitId: string): string {
  return `physics/${sectionId}/${unitId}`
}

export function physicsLectureScope(sectionId: string, unitId: string): string {
  return `physics:${sectionId}:${unitId}`
}

export function physicsLectureFileUrl(
  sectionId: string,
  unitId: string,
  file: string,
): string {
  return `/api/physics-lecture/${sectionId}/${unitId}/${file}`
}
