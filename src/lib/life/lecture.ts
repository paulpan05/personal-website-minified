import { lifeSummary } from './content'

/**
 * Practical Life lecture media: private R2 prefix
 * practical-life/<unitId>/<tier>/, signed expiring token scoped to
 * that directory (existing pattern). Media renders only after the
 * content audits pass, so the manifest is empty until then and the
 * player shows the chapter outline with no dead tier toggle. When
 * lectures render, add entries here; fingerprint must match the
 * module content fingerprint or the gates script fails.
 */
export interface LifeLectureEntry {
  unitId: string
  tier: 'short' | 'deep'
  durationSec: number
  chapters: { title: string; startSec: number }[]
  fingerprint: string
}
export const LIFE_LECTURE_MANIFEST: LifeLectureEntry[] = []
export const LIFE_LECTURE_FILES = [
  'lecture.mp4',
  'lecture.vtt',
  'lecture-transcript.md',
] as const

export function lifeLecturesFor(unitId: string): LifeLectureEntry[] {
  return LIFE_LECTURE_MANIFEST.filter((e) => e.unitId === unitId)
}
export function parseLifeLectureKey(unit: string, tier: string, file: string) {
  if (tier !== 'short' && tier !== 'deep') return null
  if (!(LIFE_LECTURE_FILES as readonly string[]).includes(file)) return null
  if (!lifeSummary(unit)) return null
  const contentType = file.endsWith('.mp4')
    ? 'video/mp4'
    : file.endsWith('.vtt')
      ? 'text/vtt'
      : 'text/markdown'
  return { key: `practical-life/${unit}/${tier}/${file}`, contentType }
}
export const lifeLectureFileUrl = (unitId: string, tier: string, file: string) =>
  `/api/life-lecture/${unitId}/${tier}/${file}`
