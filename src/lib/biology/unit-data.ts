import { canonicalBiologySectionId } from './sections'
import type { BiologyUnitRecord } from './types'

/**
 * Full Biology unit content, loaded server-side one section at a
 * time. Dynamic imports keep each section's data in its own chunk
 * and — critically — out of every client bundle: hub/section
 * surfaces render from the metadata registry, and only the unit
 * page's server component pulls full data, passing one unit down
 * as props. Never import this from a client component.
 */
const SECTION_LOADERS: Record<
  string,
  () => Promise<{ units: BiologyUnitRecord[] }>
> = {
  foundations: async () => ({
    units: (await import('./data-foundations')).BIOLOGY_UNITS_FOUNDATIONS,
  }),
  'molecular-cell': async () => ({
    units: (await import('./data-molecular-cell'))
      .BIOLOGY_UNITS_MOLECULAR_CELL,
  }),
  genetics: async () => ({
    units: (await import('./data-genetics')).BIOLOGY_UNITS_GENETICS,
  }),
  development: async () => ({
    units: (await import('./data-development')).BIOLOGY_UNITS_DEVELOPMENT,
  }),
  physiology: async () => ({
    units: (await import('./data-physiology')).BIOLOGY_UNITS_PHYSIOLOGY,
  }),
  neuroscience: async () => ({
    units: (await import('./data-neuroscience')).BIOLOGY_UNITS_NEUROSCIENCE,
  }),
  'micro-immuno': async () => ({
    units: (await import('./data-micro-immuno')).BIOLOGY_UNITS_MICRO_IMMUNO,
  }),
  'evolution-ecology': async () => ({
    units: (await import('./data-evolution-ecology'))
      .BIOLOGY_UNITS_EVOLUTION_ECOLOGY,
  }),
}

export async function loadBiologyUnit(
  sectionId: string,
  unitId: string,
): Promise<BiologyUnitRecord | null> {
  const loader = SECTION_LOADERS[canonicalBiologySectionId(sectionId)]
  if (!loader) return null
  const { units } = await loader()
  return units.find((u) => u.id === unitId) ?? null
}
