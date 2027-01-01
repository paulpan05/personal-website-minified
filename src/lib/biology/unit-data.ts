import { loadContentSection } from '../content-store'
import { BIOLOGY_CONTENT_PIN } from './meta'
import { canonicalBiologySectionId } from './sections'
import type { BiologyUnitRecord } from './types'

/**
 * Full Biology unit content, loaded server-side one section at
 * a time from `public/biology-content/` through the Workers
 * static-assets binding (see src/lib/content-store.ts), NOT
 * imported: importing the ~5.5 MB corpus — statically or via
 * dynamic per-section imports — bundles it into the Worker
 * script and broke the 65,536 KiB upload limit. Metadata stays
 * synchronous in registry.ts (meta.ts); the content pin there
 * is generated with the section files. `run_worker_first` in
 * wrangler.jsonc plus the scoped middleware in
 * src/middleware.ts (and the /biology-content/[...path]
 * route) keep the raw corpus from being served publicly; the
 * ASSETS binding fetch still reaches the files. A pinned
 * section that fails to load throws ContentUnavailableError —
 * never render an empty unit. Never import this from a client
 * component.
 */
interface BiologySectionFile {
  sectionId: string
  units: BiologyUnitRecord[]
}

export async function loadBiologyUnit(
  sectionId: string,
  unitId: string,
): Promise<BiologyUnitRecord | null> {
  const canonical = canonicalBiologySectionId(sectionId)
  if (!BIOLOGY_CONTENT_PIN.sections[canonical]) return null
  const { units } = await loadContentSection<BiologySectionFile>(
    BIOLOGY_CONTENT_PIN,
    canonical,
  )
  return units.find((u) => u.id === unitId) ?? null
}
