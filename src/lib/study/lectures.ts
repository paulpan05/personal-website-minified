import { SECTION_REGISTRY, STUDY_SECTIONS } from '@/lib/study/sections'
import { ECONOMICS_SECTIONS } from '@/lib/economics/sections'
import type { LectureTier } from '@/lib/study/lecture-logic'

/**
 * Server-side video metadata: types, normalization, selectors, and
 * the client fetch for GET /api/video-metadata.
 *
 * Durations/chapters/sizes are NOT committed to this repo. Each
 * generated unit registers itself with a sidecar JSON object in the
 * private R2 bucket `study-lectures`, next to its media:
 *
 *   lectures/<lectureSectionId>/<unit-id>/metadata.json
 *   library/<family>/<language>/metadata.json
 *   gpu-platforms/<family>/<platform>/metadata.json
 *
 *   { "version": 1, "kind": "lecture", "section": "dsa",
 *     "unitId": "hash-tables", "title": "…", "updatedAt": "…Z",
 *     "tiers": { "short": { "durationSec": 527, "sizeBytes": …,
 *       "chapters": [{ "atSec": 0, "title": "…" }],
 *       "video": "short.mp4", "captions": "short.vtt",
 *       "transcript": "short-transcript.md", "updatedAt": "…Z" },
 *                "deep": { … } } }
 *
 * Library sidecars use "kind": "library" with "family"/"language"
 * instead of "section"/"unitId"; GPU Platforms sidecars use
 * "kind": "gpu-platform" with "family"/"platform". The API route aggregates every
 * sidecar server-side (see video-metadata-handler.ts); components
 * fetch that aggregate via useVideoMetadata(). A unit with no
 * sidecar (or a tier with no positive duration) is simply absent
 * from the aggregate and renders the explicit empty state — never
 * a placeholder player. Registering/refreshing a unit after
 * generation+upload = upload its metadata.json (see
 * scripts/backfill-video-metadata.mjs and docs/study.md); no repo
 * commit or deploy is involved.
 */

export interface LectureChapter {
  atSec: number
  title: string
}

export interface LectureTierInfo {
  durationSec: number
  sizeBytes?: number
  chapters?: LectureChapter[]
  /** Media file names inside the unit's R2 prefix. */
  video?: string
  captions?: string
  transcript?: string
  updatedAt?: string
}

export type UnitLectures = Partial<Record<LectureTier, LectureTierInfo>>

/** Aggregated metadata served by GET /api/video-metadata. */
export interface VideoMetadata {
  version: 1
  /** ISO time the aggregate was built server-side; null when empty/unavailable. */
  generatedAt: string | null
  /** Keyed by section id (Study sections + other surfaces' sections
   * reusing the player, e.g. Economics & Finance). */
  lectures: Record<string, Record<string, UnitLectures>>
  library: Record<string, Partial<Record<string, UnitLectures>>>
  gpuPlatforms: Record<string, Partial<Record<string, UnitLectures>>>
}

function emptyLectures(): Record<string, Record<string, UnitLectures>> {
  return Object.fromEntries(
    [
      ...STUDY_SECTIONS,
      ...ECONOMICS_SECTIONS.filter((section) => section.live).map(
        (section) => section.id,
      ),
    ].map((section) => [section, {}]),
  )
}

export const EMPTY_VIDEO_METADATA: VideoMetadata = {
  version: 1,
  generatedAt: null,
  lectures: emptyLectures(),
  library: {},
  gpuPlatforms: {},
}

const ID_RE = /^[a-z0-9][a-z0-9-]{0,63}$/
const LIBRARY_LANGUAGES = ['cpp', 'java', 'python', 'go', 'javascript']
const GPU_PLATFORMS = ['cuda', 'metal', 'webgpu', 'hip', 'vulkan', 'directx', 'triton', 'opencl-sycl']

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function sanitizeChapters(
  value: unknown,
  durationSec: number,
): LectureChapter[] | undefined {
  if (!Array.isArray(value)) return undefined
  const chapters: LectureChapter[] = []
  for (const entry of value) {
    if (!isRecord(entry)) continue
    const atSec = entry.atSec
    const title = entry.title
    if (
      typeof atSec !== 'number' ||
      !Number.isFinite(atSec) ||
      atSec < 0 ||
      atSec >= durationSec ||
      typeof title !== 'string' ||
      title.trim() === ''
    ) {
      continue
    }
    chapters.push({ atSec: Math.floor(atSec), title: title.trim() })
  }
  chapters.sort((a, b) => a.atSec - b.atSec)
  return chapters.length > 0 ? chapters : undefined
}

function sanitizeFileName(value: unknown, fallback: string): string {
  return typeof value === 'string' && /^[a-z0-9][a-z0-9.-]{0,63}$/.test(value)
    ? value
    : fallback
}

/**
 * Validate one tier object from a sidecar / API payload. Returns
 * null when the tier has no usable (positive, finite) duration —
 * such a tier counts as not uploaded.
 */
export function sanitizeTierInfo(
  value: unknown,
  tier: LectureTier,
): LectureTierInfo | null {
  if (!isRecord(value)) return null
  const duration = value.durationSec
  if (
    typeof duration !== 'number' ||
    !Number.isFinite(duration) ||
    duration <= 0
  ) {
    return null
  }
  const durationSec = Math.round(duration)
  const info: LectureTierInfo = { durationSec }
  if (
    typeof value.sizeBytes === 'number' &&
    Number.isFinite(value.sizeBytes) &&
    value.sizeBytes >= 0
  ) {
    info.sizeBytes = Math.round(value.sizeBytes)
  }
  const chapters = sanitizeChapters(value.chapters, durationSec)
  if (chapters) info.chapters = chapters
  info.video = sanitizeFileName(value.video, `${tier}.mp4`)
  info.captions = sanitizeFileName(value.captions, `${tier}.vtt`)
  info.transcript = sanitizeFileName(
    value.transcript,
    `${tier}-transcript.md`,
  )
  if (typeof value.updatedAt === 'string' && value.updatedAt !== '') {
    info.updatedAt = value.updatedAt
  }
  return info
}

/** Validate a tiers map; null when neither tier is usable. */
export function sanitizeUnitLectures(value: unknown): UnitLectures | null {
  if (!isRecord(value)) return null
  const unit: UnitLectures = {}
  for (const tier of ['short', 'deep'] as LectureTier[]) {
    const info = sanitizeTierInfo(value[tier], tier)
    if (info) unit[tier] = info
  }
  return unit.short || unit.deep ? unit : null
}

export type MetadataSidecarKey =
  | { kind: 'lecture'; section: string; unitId: string; key: string }
  | { kind: 'library'; family: string; language: string; key: string }
  | { kind: 'gpu-platform'; family: string; platform: string; key: string }

/**
 * Parse an R2 key as a metadata sidecar location. Identity comes
 * from the key, never from the sidecar body, so a misplaced or
 * spoofed sidecar cannot register metadata for another unit.
 */
export function parseMetadataKey(key: string): MetadataSidecarKey | null {
  const parts = key.split('/')
  if (parts.length !== 4 || parts[3] !== 'metadata.json') return null
  const [root, a, b] = parts
  if (root === 'lectures') {
    // R2 segment is the registry lectureSectionId, mapped back to
    // the section id the aggregate is keyed by.
    const def =
      SECTION_REGISTRY.find((entry) => entry.lectureSectionId === a) ??
      ECONOMICS_SECTIONS.find(
        (entry) => entry.live && entry.lectureSectionId === a,
      )
    if (!def || !ID_RE.test(b)) return null
    return { kind: 'lecture', section: def.id, unitId: b, key }
  }
  if (root === 'library' && ID_RE.test(a) && LIBRARY_LANGUAGES.includes(b)) {
    return { kind: 'library', family: a, language: b, key }
  }
  if (root === 'gpu-platforms' && ID_RE.test(a) && GPU_PLATFORMS.includes(b)) {
    return { kind: 'gpu-platform', family: a, platform: b, key }
  }
  return null
}

/**
 * Fold one parsed sidecar body into an aggregate under the identity
 * from its key. Invalid bodies/tiers are dropped, not fatal.
 */
export function addSidecarToMetadata(
  metadata: VideoMetadata,
  location: MetadataSidecarKey,
  body: unknown,
): boolean {
  if (!isRecord(body)) return false
  const unit = sanitizeUnitLectures(body.tiers)
  if (!unit) return false
  if (location.kind === 'lecture') {
    metadata.lectures[location.section] ??= {}
    metadata.lectures[location.section][location.unitId] = unit
  } else if (location.kind === 'library') {
    metadata.library[location.family] ??= {}
    metadata.library[location.family][location.language] = unit
  } else {
    metadata.gpuPlatforms[location.family] ??= {}
    metadata.gpuPlatforms[location.family][location.platform] = unit
  }
  return true
}

/**
 * Normalize an untrusted aggregate payload (API response) into a
 * VideoMetadata, dropping anything malformed. Always succeeds:
 * garbage in, empty metadata out (graceful empty state).
 */
export function normalizeVideoMetadata(value: unknown): VideoMetadata {
  const metadata: VideoMetadata = {
    version: 1,
    generatedAt:
      isRecord(value) && typeof value.generatedAt === 'string'
        ? value.generatedAt
        : null,
    lectures: emptyLectures(),
    library: {},
    gpuPlatforms: {},
  }
  if (!isRecord(value)) return metadata
  if (isRecord(value.lectures)) {
    for (const section of Object.keys(metadata.lectures)) {
      const byUnit = value.lectures[section]
      if (!isRecord(byUnit)) continue
      for (const [unitId, tiers] of Object.entries(byUnit)) {
        if (!ID_RE.test(unitId)) continue
        const unit = sanitizeUnitLectures(tiers)
        if (unit) metadata.lectures[section][unitId] = unit
      }
    }
  }
  if (isRecord(value.library)) {
    for (const [family, byLanguage] of Object.entries(value.library)) {
      if (!ID_RE.test(family) || !isRecord(byLanguage)) continue
      for (const [language, tiers] of Object.entries(byLanguage)) {
        if (!LIBRARY_LANGUAGES.includes(language)) continue
        const unit = sanitizeUnitLectures(tiers)
        if (!unit) continue
        metadata.library[family] ??= {}
        metadata.library[family][language] = unit
      }
    }
  }
  if (isRecord(value.gpuPlatforms)) {
    for (const [family, byPlatform] of Object.entries(value.gpuPlatforms)) {
      if (!ID_RE.test(family) || !isRecord(byPlatform)) continue
      for (const [platform, tiers] of Object.entries(byPlatform)) {
        if (!GPU_PLATFORMS.includes(platform)) continue
        const unit = sanitizeUnitLectures(tiers)
        if (!unit) continue
        metadata.gpuPlatforms[family] ??= {}
        metadata.gpuPlatforms[family][platform] = unit
      }
    }
  }
  return metadata
}

/** Lectures for one unit from fetched metadata, or null if absent. */
export function lecturesFor(
  metadata: VideoMetadata | null | undefined,
  section: string,
  unitId: string,
): UnitLectures | null {
  const unit = metadata?.lectures[section]?.[unitId]
  return unit && (unit.short || unit.deep) ? unit : null
}

/** Lectures for one library family×language, or null if absent. */
export function libraryLecturesFor(
  metadata: VideoMetadata | null | undefined,
  familyId: string,
  language: string,
): UnitLectures | null {
  const unit = metadata?.library[familyId]?.[language]
  return unit && (unit.short || unit.deep) ? unit : null
}

/** Lectures for one GPU platform family×platform, or null if absent. */
export function gpuPlatformLecturesFor(
  metadata: VideoMetadata | null | undefined,
  familyId: string,
  platform: string,
): UnitLectures | null {
  const unit = metadata?.gpuPlatforms[familyId]?.[platform]
  return unit && (unit.short || unit.deep) ? unit : null
}

export interface LectureTierCounts {
  /** Entries (units / family×language / family×platform) with any tier. */
  entries: number
  short: number
  deep: number
}

/**
 * Count uploaded lecture tiers in a metadata map (one section's
 * units, or a nested family map flattened by the caller). Hub copy
 * derives its lecture claims from this — never hardcode tier
 * availability, it changes as batches upload.
 */
export function lectureTierCounts(
  byEntry: Record<string, UnitLectures> | null | undefined,
): LectureTierCounts {
  const counts: LectureTierCounts = { entries: 0, short: 0, deep: 0 }
  for (const tiers of Object.values(byEntry ?? {})) {
    if (!tiers.short && !tiers.deep) continue
    counts.entries += 1
    if (tiers.short) counts.short += 1
    if (tiers.deep) counts.deep += 1
  }
  return counts
}

/** Flatten a nested family×variant metadata map for counting. */
export function flattenLectureMap(
  nested: Record<string, Partial<Record<string, UnitLectures>>> | null | undefined,
): Record<string, UnitLectures> {
  const flat: Record<string, UnitLectures> = {}
  for (const [family, byVariant] of Object.entries(nested ?? {})) {
    for (const [variant, tiers] of Object.entries(byVariant)) {
      if (tiers) flat[`${family}/${variant}`] = tiers
    }
  }
  return flat
}

/**
 * One-line hub summary of uploaded lectures, or null when metadata
 * has none (unavailable/empty renders nothing rather than claiming
 * no lectures exist).
 */
export function lectureCountsLine(counts: LectureTierCounts): string | null {
  if (counts.entries === 0) return null
  const tiers = [
    counts.short > 0 ? `${counts.short} short` : null,
    counts.deep > 0 ? `${counts.deep} deep-dive` : null,
  ].filter(Boolean)
  return `Lecture videos uploaded: ${tiers.join(' · ')}`
}

export interface VideoMetadataResult {
  metadata: VideoMetadata
  /** True when the fetch failed (network/HTTP) — distinct from a
   * successful fetch that simply has no lectures yet (F-30). */
  error: boolean
}

let cachedMetadata: Promise<VideoMetadataResult> | null = null

/**
 * Fetch the aggregated metadata once per page load (module-level
 * cache shared by every component). Failures resolve with
 * `error: true` and are NOT cached, so a retry can succeed;
 * callers must not report a fetch failure as "videos still
 * generating".
 */
export function fetchVideoMetadataResult(): Promise<VideoMetadataResult> {
  cachedMetadata ??= fetch('/api/video-metadata', {
    headers: { accept: 'application/json' },
  })
    .then(async (response) => {
      if (!response.ok) throw new Error(`video-metadata ${response.status}`)
      return {
        metadata: normalizeVideoMetadata(
          await response.json().catch(() => null),
        ),
        error: false,
      }
    })
    .catch(() => {
      cachedMetadata = null
      return { metadata: EMPTY_VIDEO_METADATA, error: true }
    })
  return cachedMetadata
}

export function fetchVideoMetadata(): Promise<VideoMetadata> {
  return fetchVideoMetadataResult().then((r) => r.metadata)
}

/** Same-origin API URL for a lecture file (signed-token gated). */
export function lectureFileUrl(
  section: string,
  unitId: string,
  file: string,
): string {
  return `/api/lecture/${section}/${unitId}/${file}`
}

/** 538 -> "8:58"; 3725 -> "1:02:05". */
export function formatLectureTime(totalSec: number): string {
  const sec = Math.max(0, Math.floor(totalSec))
  const h = Math.floor(sec / 3600)
  const m = Math.floor((sec % 3600) / 60)
  const s = sec % 60
  const mm = h > 0 ? String(m).padStart(2, '0') : String(m)
  return `${h > 0 ? `${h}:` : ''}${mm}:${String(s).padStart(2, '0')}`
}
