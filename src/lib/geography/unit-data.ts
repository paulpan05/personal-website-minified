import { loadContentObject, loadContentSection } from '../content-store'
import {
  GEOGRAPHY_SECTIONS,
  geographySection,
  geographyUnitSummary,
} from './content'
import { GEOGRAPHY_CONTENT_PIN } from './meta'
import { normalizeGeographySection } from './normalize'
import type { GeographyMapData, GeographyUnit } from './types'

/**
 * Full Geography unit content, loaded server-side one section
 * at a time from public/geography-content/ through the Workers
 * static-assets binding (see src/lib/content-store.ts), NOT
 * imported: importing the ~7.9 MB corpus + basemap bundles it
 * into the Worker script and broke the 65,536 KiB upload
 * limit. Metadata stays synchronous in content.ts (meta.ts);
 * the content pin there is generated with the section files.
 * `run_worker_first` in wrangler.jsonc plus the scoped
 * middleware in src/middleware.ts (and the
 * /geography-content/[...path] route) keep the raw corpus from
 * being served publicly; the ASSETS binding fetch still
 * reaches the files. A pinned section that fails to load
 * throws ContentUnavailableError — never render an empty unit.
 * Never import this from a client component.
 */

async function loadSectionUnits(sectionSlug: string): Promise<GeographyUnit[]> {
  const meta = geographySection(sectionSlug)
  if (!meta || !GEOGRAPHY_CONTENT_PIN.sections[sectionSlug]) return []
  const raw = await loadContentSection<unknown>(
    GEOGRAPHY_CONTENT_PIN,
    sectionSlug,
  )
  return normalizeGeographySection(raw, meta.order - 1).units
}

export async function loadGeographyUnit(
  sectionSlug: string,
  unitId: string,
): Promise<GeographyUnit | null> {
  if (!geographyUnitSummary(sectionSlug, unitId)) return null
  const units = await loadSectionUnits(sectionSlug)
  return units.find((u) => u.id === unitId) ?? null
}

/** Map pool object (basemap/contested/aliases/points), passed
 * to MapFigure as props. Loaded once per isolate/process. */
export function loadGeographyMapData(): Promise<GeographyMapData> {
  return loadContentObject<GeographyMapData>(
    GEOGRAPHY_CONTENT_PIN,
    'map-data.json',
  )
}

/** All full units in registry order — gates/tests only. */
export async function loadAllGeographyUnits(): Promise<GeographyUnit[]> {
  const perSection = await Promise.all(
    GEOGRAPHY_SECTIONS.map((s) => loadSectionUnits(s.slug)),
  )
  return perSection.flat()
}
