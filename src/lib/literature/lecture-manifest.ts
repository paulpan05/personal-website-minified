import type { LitLectureEntry } from './lecture'

/**
 * Measured lecture manifest. Generated at render time from actual
 * R2 objects (durations/bytes/chapters measured, source fingerprint
 * per module) — do not hand-edit. Empty until the first wave is
 * rendered, verified in R2, and published here last.
 */
export const LECTURE_MANIFEST: LitLectureEntry[] = []
