import { PHYSICS_SECTIONS, physicsSection, physicsUnitSummary } from './registry'
import type { PhysicsUnit, PhysicsUnitContent } from './types'

/**
 * Full Physics unit content, loaded server-side one section at a
 * time. Dynamic imports keep each section's data in its own chunk
 * and out of hub/section/client bundles (bundle dedupe).
 * Never import this from a client component.
 */
const SECTION_LOADERS: Record<
  number,
  () => Promise<{ sectionIndex: number; units: PhysicsUnitContent[] }>
> = {
  1: async () => (await import('./content/section-1.json', { with: { type: 'json' } })).default as unknown as { sectionIndex: number; units: PhysicsUnitContent[] },
  2: async () => (await import('./content/section-2.json', { with: { type: 'json' } })).default as unknown as { sectionIndex: number; units: PhysicsUnitContent[] },
  3: async () => (await import('./content/section-3.json', { with: { type: 'json' } })).default as unknown as { sectionIndex: number; units: PhysicsUnitContent[] },
  4: async () => (await import('./content/section-4.json', { with: { type: 'json' } })).default as unknown as { sectionIndex: number; units: PhysicsUnitContent[] },
  5: async () => (await import('./content/section-5.json', { with: { type: 'json' } })).default as unknown as { sectionIndex: number; units: PhysicsUnitContent[] },
  6: async () => (await import('./content/section-6.json', { with: { type: 'json' } })).default as unknown as { sectionIndex: number; units: PhysicsUnitContent[] },
  7: async () => (await import('./content/section-7.json', { with: { type: 'json' } })).default as unknown as { sectionIndex: number; units: PhysicsUnitContent[] },
  8: async () => (await import('./content/section-8.json', { with: { type: 'json' } })).default as unknown as { sectionIndex: number; units: PhysicsUnitContent[] },
  9: async () => (await import('./content/section-9.json', { with: { type: 'json' } })).default as unknown as { sectionIndex: number; units: PhysicsUnitContent[] },
  10: async () => (await import('./content/section-10.json', { with: { type: 'json' } })).default as unknown as { sectionIndex: number; units: PhysicsUnitContent[] },
  11: async () => (await import('./content/section-11.json', { with: { type: 'json' } })).default as unknown as { sectionIndex: number; units: PhysicsUnitContent[] },
  12: async () => (await import('./content/section-12.json', { with: { type: 'json' } })).default as unknown as { sectionIndex: number; units: PhysicsUnitContent[] },
  13: async () => (await import('./content/section-13.json', { with: { type: 'json' } })).default as unknown as { sectionIndex: number; units: PhysicsUnitContent[] },
  14: async () => (await import('./content/section-14.json', { with: { type: 'json' } })).default as unknown as { sectionIndex: number; units: PhysicsUnitContent[] },
  15: async () => (await import('./content/section-15.json', { with: { type: 'json' } })).default as unknown as { sectionIndex: number; units: PhysicsUnitContent[] },
  16: async () => (await import('./content/section-16.json', { with: { type: 'json' } })).default as unknown as { sectionIndex: number; units: PhysicsUnitContent[] },
  17: async () => (await import('./content/section-17.json', { with: { type: 'json' } })).default as unknown as { sectionIndex: number; units: PhysicsUnitContent[] },
  18: async () => (await import('./content/section-18.json', { with: { type: 'json' } })).default as unknown as { sectionIndex: number; units: PhysicsUnitContent[] },
  19: async () => (await import('./content/section-19.json', { with: { type: 'json' } })).default as unknown as { sectionIndex: number; units: PhysicsUnitContent[] },
  20: async () => (await import('./content/section-20.json', { with: { type: 'json' } })).default as unknown as { sectionIndex: number; units: PhysicsUnitContent[] },
  21: async () => (await import('./content/section-21.json', { with: { type: 'json' } })).default as unknown as { sectionIndex: number; units: PhysicsUnitContent[] },
}

export async function loadPhysicsUnit(
  sectionId: string,
  unitId: string,
): Promise<PhysicsUnit | null> {
  const summary = physicsUnitSummary(sectionId, unitId)
  const section = physicsSection(sectionId)
  if (!summary || !section) return null
  const { units } = await SECTION_LOADERS[section.index]()
  const content = units.find((u) => u.id === unitId)
  if (!content) return null
  return {
    ...content,
    sectionId: section.id,
    sectionIndex: section.index,
    sectionTitle: section.title,
    n: summary.n,
    accelerated: summary.accelerated,
    estMinutes: summary.estMinutes,
  }
}

/** All full units in curriculum order — gates/tests/rubrics only. */
export async function loadAllPhysicsUnits(): Promise<PhysicsUnit[]> {
  const perSection = await Promise.all(
    PHYSICS_SECTIONS.map(async (section) => {
      const { units } = await SECTION_LOADERS[section.index]()
      const byId = new Map(units.map((u) => [u.id, u]))
      return section.units.map((summary) => ({
        ...byId.get(summary.id)!,
        sectionId: section.id,
        sectionIndex: section.index,
        sectionTitle: section.title,
        n: summary.n,
        accelerated: summary.accelerated,
        estMinutes: summary.estMinutes,
      }))
    }),
  )
  return perSection.flat()
}
