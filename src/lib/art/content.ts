import { loadContentObject } from '../content-store'
import { ART_CONTENT_PIN, ART_UNIT_INDEX } from './index-data'
import { ART_SECTIONS, artSectionByNumber } from './sections'
import type { ArtUnit, ArtUnitMeta } from './types'

/**
 * Art content access. The metadata index + content pin are imported
 * statically (hub, section pages, counts); full unit bodies live in
 * `public/art-content/section-<nn>.json` and are loaded server-side
 * through the Workers static-assets binding (see
 * src/lib/content-store.ts), NOT imported: importing the ~7 MB
 * corpus — statically or via dynamic per-section imports — bundles
 * it into the single Worker script and broke the 65,536 KiB upload
 * limit. `run_worker_first` in wrangler.jsonc plus the scoped
 * middleware in src/middleware.ts (and the
 * /art-content/[...path] route) keep the raw corpus from being
 * served publicly; the ASSETS binding fetch still reaches the
 * files. A pinned section that fails to load throws
 * ContentUnavailableError — never render an empty unit. Never
 * import the loaders from a client component.
 */

export { ART_CONTENT_PIN, ART_UNIT_INDEX }

const metaById = new Map(ART_UNIT_INDEX.map((u) => [u.id, u]))

export function artUnitMeta(unitId: string): ArtUnitMeta | undefined {
  return metaById.get(unitId)
}

export function artUnitsInSection(sectionNumber: number): ArtUnitMeta[] {
  return ART_UNIT_INDEX.filter((u) => u.section === sectionNumber)
}

interface ArtSectionFile {
  section: number
  units: ArtUnit[]
}

export async function loadArtSectionUnits(
  sectionNumber: number,
): Promise<ArtUnit[]> {
  const key = `section-${String(sectionNumber).padStart(2, '0')}`
  if (!ART_CONTENT_PIN.sections[key]) return []
  const { units } = await loadContentObject<ArtSectionFile>(
    ART_CONTENT_PIN,
    `${key}.json`,
  )
  return units
}

export async function loadArtUnit(
  unitId: string,
): Promise<ArtUnit | undefined> {
  const meta = artUnitMeta(unitId)
  if (!meta) return undefined
  const units = await loadArtSectionUnits(meta.section)
  return units.find((u) => u.id === unitId)
}

/** Every full unit; tests and pipeline only, never a page bundle. */
export async function loadAllArtUnits(): Promise<ArtUnit[]> {
  const perSection = await Promise.all(
    ART_SECTIONS.map((s) => loadArtSectionUnits(s.number)),
  )
  return perSection.flat()
}

export interface ArtCounts {
  sections: number
  units: number
  acceleratedUnits: number
  normalHours: number
  acceleratedHours: number
  cards: number
  quiz: number
  visuals: number
  diagrams: number
  images: number
}

/** Derived counts for copy/UI; never hardcode these numbers. */
export function artCounts(units: ArtUnitMeta[] = ART_UNIT_INDEX): ArtCounts {
  const accelerated = units.filter((u) => u.accelerated)
  return {
    sections: new Set(units.map((u) => u.section)).size,
    units: units.length,
    acceleratedUnits: accelerated.length,
    normalHours: units.reduce((a, u) => a + u.hours, 0),
    acceleratedHours: accelerated.reduce((a, u) => a + u.hours, 0),
    cards: units.reduce((a, u) => a + u.cardCount, 0),
    quiz: units.reduce((a, u) => a + u.quizCount, 0),
    visuals: units.reduce((a, u) => a + u.visualCount, 0),
    diagrams: units.reduce((a, u) => a + u.diagramCount, 0),
    images: units.reduce((a, u) => a + u.imageCount, 0),
  }
}

export function artSectionCounts(sectionNumber: number): ArtCounts {
  return artCounts(artUnitsInSection(sectionNumber))
}

/** Unit page path (same on art hosts and dev/preview hosts). */
export function artUnitHref(unit: Pick<ArtUnitMeta, 'id' | 'section'>): string {
  const section = artSectionByNumber(unit.section)
  return `/art/${section?.slug ?? unit.section}/${unit.id}`
}

export function artSectionHref(sectionNumber: number): string {
  const section = artSectionByNumber(sectionNumber)
  return `/art/${section?.slug ?? sectionNumber}`
}
