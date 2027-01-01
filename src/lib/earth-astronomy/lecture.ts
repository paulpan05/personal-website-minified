/**
 * Earth/Astronomy lecture media: short + deep narrated slide lectures
 * per unit in the private R2 bucket (`study-lectures`, binding
 * LECTURES) under `earth-astronomy/<unit-id>/`, served only via
 * /api/earth-astronomy-lecture/<unit>/<file> with a signed expiring
 * media token scoped to the unit directory (same semantics as Study
 * and Apologetics lectures). A `metadata.json` sidecar next to the
 * media declares which tiers exist (with durations/chapters); the
 * player shows only the tiers the sidecar lists and degrades to a
 * plain no-lecture note when the sidecar is absent.
 */

export const EARTH_ASTRONOMY_LECTURE_FILES = [
  'short.mp4',
  'deep.mp4',
  'short.vtt',
  'deep.vtt',
  'short-transcript.md',
  'deep-transcript.md',
  'metadata.json',
] as const

export type EarthAstronomyLectureFile =
  (typeof EARTH_ASTRONOMY_LECTURE_FILES)[number]

const CONTENT_TYPES: Record<EarthAstronomyLectureFile, string> = {
  'short.mp4': 'video/mp4',
  'deep.mp4': 'video/mp4',
  'short.vtt': 'text/vtt; charset=utf-8',
  'deep.vtt': 'text/vtt; charset=utf-8',
  'short-transcript.md': 'text/markdown; charset=utf-8',
  'deep-transcript.md': 'text/markdown; charset=utf-8',
  'metadata.json': 'application/json; charset=utf-8',
}

/** Unit ids are E<nn> (Earth) / AS<nn> (Astronomy) in the content. */
const UNIT_ID_RE = /^(?:E|AS)\d{2}$/

export function isEarthAstronomyUnitId(value: string): boolean {
  return UNIT_ID_RE.test(value)
}

export interface EarthAstronomyLectureKey {
  unitId: string
  file: EarthAstronomyLectureFile
  /** R2 object key. */
  key: string
  contentType: string
}

/**
 * Validate route params against the whitelist: file must be one of
 * the lecture file names and the unit id must match the content id
 * shape (traversal attempts never match). A well-formed id with no
 * uploaded media 404s at the R2 head check, like Study lectures.
 */
export function parseEarthAstronomyLectureKey(
  unitId: string,
  file: string,
): EarthAstronomyLectureKey | null {
  if (!isEarthAstronomyUnitId(unitId)) return null
  if (!(EARTH_ASTRONOMY_LECTURE_FILES as readonly string[]).includes(file)) {
    return null
  }
  const f = file as EarthAstronomyLectureFile
  return {
    unitId,
    file: f,
    key: `earth-astronomy/${unitId}/${f}`,
    contentType: CONTENT_TYPES[f],
  }
}

/** Media-token scope directory for a unit's lecture objects. */
export function earthAstronomyLectureScopeDir(unitId: string): string {
  return `earth-astronomy/${unitId}`
}

export function earthAstronomyLectureFileUrl(
  unitId: string,
  file: EarthAstronomyLectureFile,
): string {
  return `/api/earth-astronomy-lecture/${unitId}/${file}`
}

export type LectureTier = 'short' | 'deep'

export interface LectureTierMeta {
  durationSec?: number
  chapters: Array<{ title: string; startSec: number }>
}

export interface LectureMetadata {
  tiers: Partial<Record<LectureTier, LectureTierMeta>>
}

/**
 * Parse a metadata.json sidecar defensively. Accepted shapes:
 * `{ tiers: { short: {...}, deep: {...} } }`, `{ short: {...} }`,
 * or `{ tiers: ["short", "deep"] }`. Unknown/malformed input yields
 * no tiers (the player then shows its no-lecture state).
 */
export function parseLectureMetadata(raw: unknown): LectureMetadata {
  const tiers: LectureMetadata['tiers'] = {}
  if (!raw || typeof raw !== 'object') return { tiers }
  const root = raw as Record<string, unknown>
  const source =
    root.tiers && typeof root.tiers === 'object' ? root.tiers : root
  const readTier = (value: unknown): LectureTierMeta | null => {
    if (value === true) return { chapters: [] }
    if (!value || typeof value !== 'object') return null
    const v = value as Record<string, unknown>
    const chapters = Array.isArray(v.chapters)
      ? v.chapters.flatMap((c) => {
          if (!c || typeof c !== 'object') return []
          const ch = c as Record<string, unknown>
          const title = typeof ch.title === 'string' ? ch.title : ''
          const startSec =
            typeof ch.startSec === 'number'
              ? ch.startSec
              : typeof ch.start === 'number'
                ? ch.start
                : NaN
          return title && Number.isFinite(startSec)
            ? [{ title, startSec }]
            : []
        })
      : []
    const durationSec =
      typeof v.durationSec === 'number' && Number.isFinite(v.durationSec)
        ? v.durationSec
        : undefined
    return { durationSec, chapters }
  }
  if (Array.isArray(source)) {
    for (const name of source) {
      if (name === 'short' || name === 'deep')
        tiers[name as LectureTier] = { chapters: [] }
    }
    return { tiers }
  }
  const record = source as Record<string, unknown>
  for (const tier of ['short', 'deep'] as const) {
    const meta = readTier(record[tier])
    if (meta) tiers[tier] = meta
  }
  return { tiers }
}

/** Chapter timestamp m:ss; rounds total seconds first so :60 never renders. */
export function formatLectureTimestamp(sec: number): string {
  const total = Math.max(0, Math.round(sec))
  const m = Math.floor(total / 60)
  const s = total % 60
  return `${m}:${String(s).padStart(2, '0')}`
}
