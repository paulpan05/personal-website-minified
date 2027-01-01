/**
 * Artwork image registry. No image ships without a complete,
 * machine-checked rights record: allowlisted license, the rights
 * flag exactly as fetched from the holding institution's API,
 * attribution rendered verbatim, alt text + long description, and
 * the six non-copyright protocol screens. CC0 never overrides a
 * screen hit — a flagged screen needs a recorded resolution, and
 * `describe-and-link` records are never hosted.
 *
 * Derivatives are pre-generated into private R2 under
 * `art/images/<id>/<kind>.webp` (plus a JPEG at display size,
 * `display.jpg`) and served by /api/art-image;
 * runtime hotlinking of the source URL is deliberately not done.
 * A record whose derivatives are not yet uploaded renders a
 * graceful fallback (caption, credit, link to the object record).
 */

import { ART_IMAGE_RECORDS_DATA } from './image-records'

export const ART_IMAGE_LICENSE_ALLOWLIST = [
  'CC0',
  'Public Domain Mark',
  'CC BY',
] as const

export type ArtImageLicense = (typeof ART_IMAGE_LICENSE_ALLOWLIST)[number]

export type ArtScreenStatus = 'clear' | 'flag' | 'unknown'

export interface ArtProtocolScreen {
  status: ArtScreenStatus
  note: string
  /** Required when status is `flag`: how the hit is resolved. */
  resolution?: 'show-with-context' | 'describe-and-link' | 'substitute'
}

export const ART_SCREEN_KEYS = [
  'sacred',
  'indigenous',
  'remains',
  'person',
  'trademark',
  'provenance',
] as const

export type ArtScreenKey = (typeof ART_SCREEN_KEYS)[number]

export type ArtImageDerivativeKind = 'thumb' | 'display' | 'zoom'

export interface ArtImageDerivative {
  kind: ArtImageDerivativeKind
  r2Key: string
  bytes?: number
  sha256?: string
  width?: number
}

export interface ArtImageRecord {
  id: string
  unitIds: string[]
  role: 'hero' | 'detail' | 'comparison' | 'card' | 'quiz' | 'slide'
  work: {
    maker: string
    title: string
    date: string
    medium: string
    dimensions: string
    culture: string
    institution: string
    accession: string | null
    objectUrl: string
  }
  rights: {
    program: string
    license: string
    rightsFlagEvidence: {
      field: string
      value: unknown
      /** LOC records: fetched access flag; must be false to ship. */
      access_restricted?: boolean
    }
    licenseUrl: string
    checkedAt: string
    attributionLine: string
    modifications: string
  }
  file: {
    /** Pipeline fetch source; never hotlinked at runtime. */
    sourceUrl: string
    derivatives: ArtImageDerivative[]
  }
  text: {
    caption: string
    altText: string
    longDescription: string
    /** True when alt text would give away a quiz/card answer. */
    answerLeak: boolean
  }
  screens: Record<ArtScreenKey, ArtProtocolScreen>
}

/**
 * Rights-cleared records (119: Wave A 56 in sections 1, 2, 3, 4,
 * 10; Wave B+C 63 in sections 5, 6, 8, 9, 11, 12, 13). Generated
 * data lives in ./image-records so this module's
 * client-imported helpers stay small; the records themselves are
 * only reached through the functions below on the server and in
 * tests. Derivatives are uploaded to R2 before records land here
 * (manifest last), so a listed record's thumb/display/zoom serve
 * real objects; the component fallback covers transient failures.
 */
export const ART_IMAGE_RECORDS: ArtImageRecord[] = ART_IMAGE_RECORDS_DATA

export function artImagesForUnit(unitId: string): ArtImageRecord[] {
  return ART_IMAGE_RECORDS.filter((r) => r.unitIds.includes(unitId))
}

export function artImageById(id: string): ArtImageRecord | undefined {
  return ART_IMAGE_RECORDS.find((r) => r.id === id)
}

/** Derivative kinds the /api/art-image route may serve for a record. */
export function parseArtImageKey(
  id: string,
  kind: string,
): { key: string; contentType: string } | null {
  const record = artImageById(id)
  if (!record) return null
  const candidates = record.file.derivatives.filter((d) => d.kind === kind)
  if (candidates.length === 0) return null
  // Display ships as JPEG + WebP; serve the JPEG (the route's
  // long-standing display contract). Thumb/zoom are WebP-only.
  const derivative =
    candidates.find((d) => d.r2Key.endsWith('.jpg')) ?? candidates[0]
  const contentType = derivative.r2Key.endsWith('.webp')
    ? 'image/webp'
    : 'image/jpeg'
  return { key: derivative.r2Key, contentType }
}

export function artImageUrl(id: string, kind: ArtImageDerivativeKind): string {
  return `/api/art-image/${id}/${kind}`
}

/**
 * Rights/protocol/text validation for one record. Returns error
 * strings; empty means the record may ship. Proven able to fail by
 * known-bad fixtures in tests/art.spec.ts.
 */
export function validateArtImageRecord(record: ArtImageRecord): string[] {
  const errors: string[] = []
  const at = record.id || '(no id)'
  if (!record.id) errors.push('image record without id')
  if (record.unitIds.length === 0) errors.push(`${at}: no unitIds`)
  if (
    !(ART_IMAGE_LICENSE_ALLOWLIST as readonly string[]).includes(
      record.rights.license,
    )
  ) {
    errors.push(
      `${at}: license "${record.rights.license}" is not on the allowlist (${ART_IMAGE_LICENSE_ALLOWLIST.join(', ')})`,
    )
  }
  const evidence = record.rights.rightsFlagEvidence
  if (!evidence?.field || evidence.value === undefined || evidence.value === false) {
    errors.push(`${at}: missing or negative rights-flag evidence`)
  }
  if (evidence?.access_restricted) {
    errors.push(`${at}: rights-flag evidence says access_restricted`)
  }
  if (!record.rights.checkedAt) errors.push(`${at}: no checkedAt`)
  if (!record.rights.attributionLine.trim()) {
    errors.push(`${at}: no attribution line`)
  }
  if (!record.work.objectUrl) errors.push(`${at}: no object URL`)
  const altWords = record.text.altText.trim().split(/\s+/).filter(Boolean)
  if (altWords.length < 5 || altWords.length > 40) {
    errors.push(`${at}: alt text is ${altWords.length} words (want 5–40)`)
  }
  if (/^\s*(image|picture|photo) of\b/i.test(record.text.altText)) {
    errors.push(`${at}: alt text starts with "image of"`)
  }
  if (record.text.altText.trim() === record.text.caption.trim()) {
    errors.push(`${at}: alt text repeats the caption verbatim`)
  }
  if (record.text.longDescription.trim().length < 120) {
    errors.push(`${at}: long description missing or too short`)
  }
  if (
    (record.role === 'quiz' || record.role === 'card') &&
    record.text.answerLeak
  ) {
    errors.push(`${at}: quiz/card image alt text leaks the answer`)
  }
  for (const key of ART_SCREEN_KEYS) {
    const screen = record.screens?.[key]
    if (!screen) {
      errors.push(`${at}: protocol screen "${key}" missing`)
      continue
    }
    if (!screen.note?.trim()) {
      errors.push(`${at}: protocol screen "${key}" has no note`)
    }
    if (screen.status === 'flag' && !screen.resolution) {
      errors.push(
        `${at}: protocol screen "${key}" is flagged with no recorded resolution`,
      )
    }
    if (
      screen.status === 'flag' &&
      screen.resolution === 'describe-and-link' &&
      record.file.derivatives.length > 0
    ) {
      errors.push(
        `${at}: describe-and-link record must not host derivatives ("${key}")`,
      )
    }
  }
  for (const derivative of record.file.derivatives) {
    if (!derivative.r2Key.startsWith(`art/images/${record.id}/`)) {
      errors.push(`${at}: derivative key outside its prefix: ${derivative.r2Key}`)
    }
  }
  return errors
}
