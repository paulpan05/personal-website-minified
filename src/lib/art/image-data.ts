import { loadContentObject } from '../content-store'
import { ART_CONTENT_PIN } from './index-data'
import type { ArtImageDerivativeKind, ArtImageRecord } from './images'

/**
 * Rights-cleared Art image records (119), externalized to
 * `public/art-content/image-records.json` and loaded server-side
 * via the static-assets binding (see src/lib/content-store.ts) —
 * never imported, Worker bundle limit. Types, the URL helper, and
 * record validation stay in ./images (client-safe); only this
 * module touches the corpus. Derivatives are uploaded to R2
 * before records land (manifest last), so a listed record's
 * thumb/display/zoom serve real objects; the component fallback
 * covers transient failures. Never import from a client
 * component.
 */
export async function loadArtImageRecords(): Promise<ArtImageRecord[]> {
  const { records } = await loadContentObject<{ records: ArtImageRecord[] }>(
    ART_CONTENT_PIN,
    'image-records.json',
  )
  return records
}

export async function artImagesForUnit(
  unitId: string,
): Promise<ArtImageRecord[]> {
  const records = await loadArtImageRecords()
  return records.filter((r) => r.unitIds.includes(unitId))
}

export async function artImageById(
  id: string,
): Promise<ArtImageRecord | undefined> {
  const records = await loadArtImageRecords()
  return records.find((r) => r.id === id)
}

/** Derivative kinds the /api/art-image route may serve for a record. */
export async function parseArtImageKey(
  id: string,
  kind: string,
): Promise<{ key: string; contentType: string } | null> {
  const record = await artImageById(id)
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

export type { ArtImageDerivativeKind }
