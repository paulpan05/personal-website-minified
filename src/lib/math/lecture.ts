import {
  LECTURE_FILES,
  type LectureFile,
} from '@/lib/study/lecture-logic'
import {
  sanitizeUnitLectures,
  type UnitLectures,
} from '@/lib/study/lectures'
import { findMathUnitSummary, isMathSectionId } from './registry'

/**
 * Math lecture serving (lecture-pipeline §9): objects live in the
 * private R2 bucket under math/<section>/<unit>/ with the same six
 * files as Study lectures; each unit registers a metadata.json
 * sidecar there, aggregated by GET /api/video-metadata on math
 * hosts. Media requires the signed unit-scoped token
 * (scope math:<section>:<unit>). Section/unit validate against the
 * Math registry, so only real units are addressable.
 */

export interface MathLectureKey {
  section: string
  unitId: string
  file: LectureFile
  key: string
  contentType: string
}

function lectureContentType(file: LectureFile): string {
  return file.endsWith('.mp4')
    ? 'video/mp4'
    : file.endsWith('.vtt')
      ? 'text/vtt; charset=utf-8'
      : 'text/markdown; charset=utf-8'
}

export function parseMathLectureKey(
  section: string,
  unitId: string,
  file: string,
): MathLectureKey | null {
  if (!isMathSectionId(section)) return null
  if (!findMathUnitSummary(section, unitId)) return null
  if (!(LECTURE_FILES as readonly string[]).includes(file)) return null
  const f = file as LectureFile
  return {
    section,
    unitId,
    file: f,
    key: `math/${section}/${unitId}/${f}`,
    contentType: lectureContentType(f),
  }
}

/** Media-token scope for one math unit. */
export function mathMediaScope(section: string, unitId: string): string {
  return `math:${section}:${unitId}`
}

export function mathLectureFileUrl(
  section: string,
  unitId: string,
  file: string,
): string {
  return `/api/math-lecture/${section}/${unitId}/${file}`
}

/**
 * Aggregated math lecture metadata served on math hosts:
 * section id -> unit id -> tiers. Units without a sidecar are
 * absent; the player renders only when a tier exists.
 */
export interface MathVideoMetadata {
  version: 1
  generatedAt: string | null
  math: Record<string, Record<string, UnitLectures>>
}

export const EMPTY_MATH_VIDEO_METADATA: MathVideoMetadata = {
  version: 1,
  generatedAt: null,
  math: {},
}

/** Parse an R2 key as a math metadata sidecar location. */
export function parseMathMetadataKey(
  key: string,
): { section: string; unitId: string; key: string } | null {
  const parts = key.split('/')
  if (parts.length !== 4 || parts[0] !== 'math' || parts[3] !== 'metadata.json') {
    return null
  }
  const [, section, unitId] = parts
  if (!findMathUnitSummary(section, unitId)) return null
  return { section, unitId, key }
}

/** Fold one sidecar body into the aggregate; invalid = dropped. */
export function addMathSidecar(
  metadata: MathVideoMetadata,
  location: { section: string; unitId: string },
  body: unknown,
): boolean {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    return false
  }
  const unit = sanitizeUnitLectures(
    (body as Record<string, unknown>).tiers,
  )
  if (!unit) return false
  metadata.math[location.section] ??= {}
  metadata.math[location.section][location.unitId] = unit
  return true
}

/** Normalize an untrusted aggregate payload; garbage in, empty out. */
export function normalizeMathVideoMetadata(
  value: unknown,
): MathVideoMetadata {
  const metadata: MathVideoMetadata = {
    version: 1,
    generatedAt:
      typeof value === 'object' &&
      value !== null &&
      typeof (value as Record<string, unknown>).generatedAt === 'string'
        ? ((value as Record<string, unknown>).generatedAt as string)
        : null,
    math: {},
  }
  if (typeof value !== 'object' || value === null) return metadata
  const math = (value as Record<string, unknown>).math
  if (typeof math !== 'object' || math === null) return metadata
  for (const [section, byUnit] of Object.entries(
    math as Record<string, unknown>,
  )) {
    if (!isMathSectionId(section)) continue
    if (typeof byUnit !== 'object' || byUnit === null) continue
    for (const [unitId, tiers] of Object.entries(
      byUnit as Record<string, unknown>,
    )) {
      if (!findMathUnitSummary(section, unitId)) continue
      const unit = sanitizeUnitLectures(tiers)
      if (!unit) continue
      metadata.math[section] ??= {}
      metadata.math[section][unitId] = unit
    }
  }
  return metadata
}

export function mathLecturesFor(
  metadata: MathVideoMetadata | null | undefined,
  section: string,
  unitId: string,
): UnitLectures | null {
  const unit = metadata?.math[section]?.[unitId]
  return unit && (unit.short || unit.deep) ? unit : null
}
