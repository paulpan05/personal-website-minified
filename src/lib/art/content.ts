import { ART_UNIT_INDEX } from './index-data'
import { ART_SECTIONS, artSectionByNumber } from './sections'
import type { ArtUnit, ArtUnitMeta } from './types'

/**
 * Art content access. The metadata index is imported statically
 * (hub, section pages, counts); full unit bodies live in one
 * generated file per section and are loaded on demand server-side,
 * so a unit page never bundles the whole curriculum.
 */

export { ART_UNIT_INDEX }

const metaById = new Map(ART_UNIT_INDEX.map((u) => [u.id, u]))

export function artUnitMeta(unitId: string): ArtUnitMeta | undefined {
  return metaById.get(unitId)
}

export function artUnitsInSection(sectionNumber: number): ArtUnitMeta[] {
  return ART_UNIT_INDEX.filter((u) => u.section === sectionNumber)
}

type SectionModule = { [key: string]: ArtUnit[] }

const SECTION_LOADERS: Record<number, () => Promise<SectionModule>> = {
  1: () => import('./units/section-01'),
  2: () => import('./units/section-02'),
  3: () => import('./units/section-03'),
  4: () => import('./units/section-04'),
  5: () => import('./units/section-05'),
  6: () => import('./units/section-06'),
  7: () => import('./units/section-07'),
  8: () => import('./units/section-08'),
  9: () => import('./units/section-09'),
  10: () => import('./units/section-10'),
  11: () => import('./units/section-11'),
  12: () => import('./units/section-12'),
  13: () => import('./units/section-13'),
}

export async function loadArtSectionUnits(
  sectionNumber: number,
): Promise<ArtUnit[]> {
  const loader = SECTION_LOADERS[sectionNumber]
  if (!loader) return []
  const mod = await loader()
  return Object.values(mod)[0] ?? []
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
