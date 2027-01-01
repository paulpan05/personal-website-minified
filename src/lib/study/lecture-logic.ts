/**
 * Pure lecture-serving logic: path whitelist + HTTP Range parsing.
 * Shared by the lecture API handler and tests. No I/O here.
 *
 * Objects live in the private R2 bucket `study-lectures` under
 * `lectures/<lectureSectionId>/<unit-id>/<file>` (registry); the API route is the only ingress and
 * identity is resolved before any of this runs.
 */

import { isStudySection, sectionDef } from '@/lib/study/sections'
import {
  economicsSectionDef,
  isEconomicsSection,
} from '@/lib/economics/sections'

export const LECTURE_FILES = [
  'short.mp4',
  'deep.mp4',
  'short.vtt',
  'deep.vtt',
  'short-transcript.md',
  'deep-transcript.md',
] as const

export type LectureFile = (typeof LECTURE_FILES)[number]

export type LectureTier = 'short' | 'deep'

const UNIT_ID_RE = /^[a-z0-9][a-z0-9-]{0,63}$/

function lectureContentType(file: LectureFile): string {
  return file.endsWith('.mp4')
    ? 'video/mp4'
    : file.endsWith('.vtt')
      ? 'text/vtt; charset=utf-8'
      : 'text/markdown; charset=utf-8'
}

export interface LectureKey {
  section: string
  unitId: string
  file: LectureFile
  /** R2 object key. */
  key: string
  contentType: string
}

/**
 * Validate route params against the whitelist. Returns null for
 * anything else — unknown section, malformed unit id (including any
 * path-traversal attempt: `.`, `/`, `%` never match), or a file name
 * outside the six allowed lecture files.
 */
export function parseLectureKey(
  section: string,
  unitId: string,
  file: string,
): LectureKey | null {
  const lectureSectionId = isStudySection(section)
    ? sectionDef(section).lectureSectionId
    : isEconomicsSection(section)
      ? economicsSectionDef(section)?.lectureSectionId
      : undefined
  if (!lectureSectionId) return null
  if (!UNIT_ID_RE.test(unitId)) return null
  if (!(LECTURE_FILES as readonly string[]).includes(file)) return null
  const f = file as LectureFile
  return {
    section,
    unitId,
    file: f,
    key: `lectures/${lectureSectionId}/${unitId}/${f}`,
    contentType: lectureContentType(f),
  }
}

export const LIBRARY_LANGUAGE_IDS = [
  'cpp',
  'java',
  'python',
  'go',
  'javascript',
] as const

export interface LibraryKey {
  familyId: string
  language: (typeof LIBRARY_LANGUAGE_IDS)[number]
  file: LectureFile
  /** R2 object key: library/<family>/<language>/<file>. */
  key: string
  contentType: string
}

/**
 * Validate library route params against the whitelist: family id
 * shape, one of the five judge languages, one of the six lecture
 * files. Anything else (including traversal attempts) returns null.
 */
export function parseLibraryKey(
  familyId: string,
  language: string,
  file: string,
): LibraryKey | null {
  if (!UNIT_ID_RE.test(familyId)) return null
  if (!(LIBRARY_LANGUAGE_IDS as readonly string[]).includes(language)) {
    return null
  }
  if (!(LECTURE_FILES as readonly string[]).includes(file)) return null
  const f = file as LectureFile
  const lang = language as LibraryKey['language']
  return {
    familyId,
    language: lang,
    file: f,
    key: `library/${familyId}/${lang}/${f}`,
    contentType: lectureContentType(f),
  }
}

export const GPU_PLATFORM_IDS = [
  'cuda',
  'metal',
  'webgpu',
  'hip',
  'vulkan',
  'directx',
  'triton',
  'opencl-sycl',
] as const

export interface GpuPlatformKey {
  familyId: string
  platform: (typeof GPU_PLATFORM_IDS)[number]
  file: LectureFile
  /** R2 object key: gpu-platforms/<family>/<platform>/<file>. */
  key: string
  contentType: string
}

/**
 * Validate GPU Platforms route params against the whitelist: family
 * id shape, one of the platform tracks, one of the six lecture
 * files. Anything else (including traversal attempts) returns null.
 */
export function parseGpuPlatformKey(
  familyId: string,
  platform: string,
  file: string,
): GpuPlatformKey | null {
  if (!UNIT_ID_RE.test(familyId)) return null
  if (!(GPU_PLATFORM_IDS as readonly string[]).includes(platform)) {
    return null
  }
  if (!(LECTURE_FILES as readonly string[]).includes(file)) return null
  const f = file as LectureFile
  const p = platform as GpuPlatformKey['platform']
  return {
    familyId,
    platform: p,
    file: f,
    key: `gpu-platforms/${familyId}/${p}/${f}`,
    contentType: lectureContentType(f),
  }
}

export type RangeResult =
  | { kind: 'range'; start: number; end: number } // inclusive end
  | { kind: 'unsatisfiable' }
  | { kind: 'ignore' } // absent/invalid/multi-range: serve full 200

/**
 * Parse a single-range `Range: bytes=...` header per RFC 9110 §14.
 * - `bytes=start-end`, `bytes=start-`, `bytes=-suffix` supported;
 *   end is clamped to size-1.
 * - Well-formed but outside the object -> 'unsatisfiable' (416).
 * - Absent, syntactically invalid, unknown unit, or multi-range ->
 *   'ignore' (RFC 9110: a server MAY ignore Range; we serve 200).
 */
export function parseRangeHeader(
  header: string | null,
  size: number,
): RangeResult {
  if (!header) return { kind: 'ignore' }
  const match = /^bytes=(\d*)-(\d*)$/.exec(header.trim())
  if (!match) return { kind: 'ignore' }
  const [, first, last] = match
  if (first === '' && last === '') return { kind: 'ignore' }
  if (size <= 0) return { kind: 'unsatisfiable' }
  if (first === '') {
    // Suffix range: last N bytes. N=0 is invalid per RFC 9110.
    const suffix = Number(last)
    if (suffix === 0) return { kind: 'ignore' }
    const start = Math.max(0, size - suffix)
    return { kind: 'range', start, end: size - 1 }
  }
  const start = Number(first)
  if (start >= size) return { kind: 'unsatisfiable' }
  if (last === '') return { kind: 'range', start, end: size - 1 }
  const end = Number(last)
  if (end < start) return { kind: 'ignore' } // invalid range-set
  return { kind: 'range', start, end: Math.min(end, size - 1) }
}

/** Weak ETag comparison for If-None-Match (RFC 9110 §13.1.2). */
export function etagMatches(
  ifNoneMatch: string | null,
  etag: string,
): boolean {
  if (!ifNoneMatch) return false
  const normalize = (value: string) =>
    value.trim().replace(/^W\//, '').replace(/^"|"$/g, '')
  const target = normalize(etag)
  return ifNoneMatch
    .split(',')
    .some((candidate) => {
      const c = candidate.trim()
      return c === '*' || normalize(c) === target
    })
}
