import { FAITHTECH_SUMMARIES } from './content'

/**
 * Faith Tech lecture media: private R2 prefix faithtech/<unitId>/<tier>/,
 * signed expiring token scoped to that directory (existing pattern).
 * Media is not yet rendered, so the manifest is empty and the player
 * degrades gracefully (chapter outline, no dead tier toggle). When
 * lectures render, add entries here; fingerprint must match the unit
 * content fingerprint or the gates script fails.
 */
export interface FaithTechLectureEntry {
  unitId: string; tier: 'short' | 'deep'; durationSec: number
  chapters: { title: string; startSec: number }[]; fingerprint: string
}
export const FAITHTECH_LECTURE_MANIFEST: FaithTechLectureEntry[] = []
export const FAITHTECH_LECTURE_FILES = ['lecture.mp4', 'lecture.vtt', 'lecture-transcript.md'] as const

export function faithtechLecturesFor(unitId: string): FaithTechLectureEntry[] {
  return FAITHTECH_LECTURE_MANIFEST.filter((e) => e.unitId === unitId)
}
export function parseFaithtechLectureKey(unit: string, tier: string, file: string) {
  if (tier !== 'short' && tier !== 'deep') return null
  if (!(FAITHTECH_LECTURE_FILES as readonly string[]).includes(file)) return null
  if (!FAITHTECH_SUMMARIES.some((u) => u.id === unit)) return null
  const contentType = file.endsWith('.mp4') ? 'video/mp4' : file.endsWith('.vtt') ? 'text/vtt' : 'text/markdown'
  return { key: `faithtech/${unit}/${tier}/${file}`, contentType }
}
export const faithtechLectureFileUrl = (unitId: string, tier: string, file: string) =>
  `/api/faithtech-lecture/${unitId}/${tier}/${file}`
