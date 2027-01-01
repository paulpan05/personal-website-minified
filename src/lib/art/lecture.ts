import type { ArtUnit } from './types'
import type { ArtImageRecord } from './images'
import { ART_LECTURE_MANIFEST_DATA } from './lecture-manifest'

/**
 * Art slide lectures: short + deep tiers per unit (Study parity),
 * objects in the private R2 bucket `study-lectures` under
 * `art/<section-slug>/<unit-id>/<tier>.{mp4,vtt}` plus
 * `<tier>-transcript.md`, served via /api/art-lecture with the
 * signed expiring media token scoped to the unit directory.
 *
 * The manifest is the whitelist for both the route and the player:
 * a unit with no manifest entry renders an explicit empty lecture
 * slot (never a placeholder player). Entries are added by the
 * render pipeline with measured duration/bytes/chapters and the
 * source fingerprint below; tests/art.spec.ts recomputes the
 * fingerprint from current content and fails on drift, so slides,
 * transcript, and narration cannot silently lag source edits.
 * The fingerprint extends the Apologetics pattern to image-record
 * ids and alt/caption text, per the parity plan.
 */

export type ArtLectureTier = 'short' | 'deep'

export const ART_LECTURE_FILES = [
  'short.mp4',
  'short.vtt',
  'short-transcript.md',
  'deep.mp4',
  'deep.vtt',
  'deep-transcript.md',
] as const

export type ArtLectureFile = (typeof ART_LECTURE_FILES)[number]

const CONTENT_TYPES: Record<ArtLectureFile, string> = {
  'short.mp4': 'video/mp4',
  'short.vtt': 'text/vtt',
  'short-transcript.md': 'text/markdown; charset=utf-8',
  'deep.mp4': 'video/mp4',
  'deep.vtt': 'text/vtt',
  'deep-transcript.md': 'text/markdown; charset=utf-8',
}

export interface ArtLectureTierEntry {
  durationSec: number
  bytes: number
  slides: number
  words: number
  chapters: { title: string; startSec: number }[]
}

export interface ArtLectureEntry {
  unitId: string
  sectionSlug: string
  /** Fingerprint of source text + image records this lecture was rendered from. */
  sourceHash: string
  tiers: Partial<Record<ArtLectureTier, ArtLectureTierEntry>>
}

/**
 * Rendered lectures (120 units, sections 1, 2, 3, 4, 5, 6, 7,
 * 10, short+deep). Generated data lives in ./lecture-manifest so
 * this module's client-imported helpers stay small. Entries land
 * only with their R2 objects uploaded and size-verified,
 * manifest last — an entry without its objects would 404 in
 * the player. Units without an entry keep the explicit empty
 * lecture slot.
 */
export const ART_LECTURE_MANIFEST: ArtLectureEntry[] =
  ART_LECTURE_MANIFEST_DATA

export function artLectureFor(unitId: string): ArtLectureEntry | undefined {
  return ART_LECTURE_MANIFEST.find((e) => e.unitId === unitId)
}

/**
 * Generator slide-order token, part of the fingerprint input:
 * bump whenever the lecture script generator changes slide order
 * or structure without changing unit text, so already-rendered
 * lectures go stale in the gate instead of keeping the old order.
 */
export const ART_LECTURE_GENERATOR_ORDER_TOKEN = 'art-entry-study-visuals-v1'

/**
 * Source fingerprint: hash of the unit text the lecture derives
 * from (entry, study, visuals, practice, lecture beats) plus the
 * image records shown for the unit (ids, attribution, alt and
 * caption text, derivative keys) plus the generator-order token.
 * Pure JS hash (cyrb53 pair, same as Apologetics) so browser,
 * generator, and tests share it.
 */
export function artLectureSourceFingerprint(
  unit: ArtUnit,
  unitImages: ArtImageRecord[],
): string {
  const images = unitImages.map((r) => [
    r.id,
    r.rights.attributionLine,
    r.text.caption,
    r.text.altText,
    r.text.longDescription,
    r.file.derivatives.map((d) => d.r2Key),
  ])
  const canonical = JSON.stringify([
    ART_LECTURE_GENERATOR_ORDER_TOKEN,
    unit.id,
    unit.title,
    unit.outcome,
    unit.entry,
    unit.study,
    unit.visuals,
    unit.practice,
    unit.lecture,
    images,
  ])
  const hash = (seed: number) => {
    let h1 = 0xdeadbeef ^ seed
    let h2 = 0x41c6ce57 ^ seed
    for (let i = 0; i < canonical.length; i++) {
      const ch = canonical.charCodeAt(i)
      h1 = Math.imul(h1 ^ ch, 2654435761)
      h2 = Math.imul(h2 ^ ch, 1597334677)
    }
    h1 =
      Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^
      Math.imul(h2 ^ (h2 >>> 13), 3266489909)
    h2 =
      Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^
      Math.imul(h1 ^ (h1 >>> 13), 3266489909)
    return (
      (h2 >>> 0).toString(16).padStart(8, '0') +
      (h1 >>> 0).toString(16).padStart(8, '0')
    )
  }
  return hash(0) + hash(1)
}

/** R2 key prefix (media-token scope) for one unit's lectures. */
export function artLectureScope(sectionSlug: string, unitId: string): string {
  return `art/${sectionSlug}/${unitId}`
}

export interface ArtLectureKey {
  sectionSlug: string
  unitId: string
  file: ArtLectureFile
  key: string
  contentType: string
}

/**
 * Whitelist validation for /api/art-lecture/[section]/[unit]/[file]:
 * manifest units only, and only tiers the manifest says exist.
 */
export function parseArtLectureKey(
  sectionSlug: string,
  unitId: string,
  file: string,
): ArtLectureKey | null {
  if (!(ART_LECTURE_FILES as readonly string[]).includes(file)) return null
  const f = file as ArtLectureFile
  const entry = artLectureFor(unitId)
  if (!entry || entry.sectionSlug !== sectionSlug) return null
  const tier: ArtLectureTier = f.startsWith('short') ? 'short' : 'deep'
  if (!entry.tiers[tier]) return null
  return {
    sectionSlug,
    unitId,
    file: f,
    key: `${artLectureScope(sectionSlug, unitId)}/${f}`,
    contentType: CONTENT_TYPES[f],
  }
}

export function artLectureFileUrl(
  sectionSlug: string,
  unitId: string,
  file: ArtLectureFile,
): string {
  return `/api/art-lecture/${sectionSlug}/${unitId}/${file}`
}

/** Chapter timestamp m:ss; rounds total seconds first so :60 never renders. */
export function formatArtLectureTimestamp(sec: number): string {
  const total = Math.max(0, Math.round(sec))
  const m = Math.floor(total / 60)
  const s = total % 60
  return `${m}:${String(s).padStart(2, '0')}`
}
