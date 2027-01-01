import type { FaithTechUnit } from './types'

/**
 * Full Faith Tech unit content, loaded server-side one section at
 * a time. Dynamic imports keep each section's data in its own
 * chunk and out of hub/section/client bundles (bundle dedupe,
 * Dec 31, 2026). Never import this from a client component.
 */
const SECTION_LOADERS: Record<string, () => Promise<FaithTechUnit[]>> = {
  '1-foundations': async () => (await import('./units-1-foundations.json', { with: { type: 'json' } })).default as FaithTechUnit[],
  '2-theology-of-technology': async () => (await import('./units-2-theology-of-technology.json', { with: { type: 'json' } })).default as FaithTechUnit[],
  '3-bible-software-and-digital-scripture': async () => (await import('./units-3-bible-software-and-digital-scripture.json', { with: { type: 'json' } })).default as FaithTechUnit[],
  '4-ai-ethics-and-the-theology-of-ai': async () => (await import('./units-4-ai-ethics-and-the-theology-of-ai.json', { with: { type: 'json' } })).default as FaithTechUnit[],
  '5-church-media-and-worship-technology': async () => (await import('./units-5-church-media-and-worship-technology.json', { with: { type: 'json' } })).default as FaithTechUnit[],
  '6-missions-technology': async () => (await import('./units-6-missions-technology.json', { with: { type: 'json' } })).default as FaithTechUnit[],
  '7-digital-discipleship-and-formation': async () => (await import('./units-7-digital-discipleship-and-formation.json', { with: { type: 'json' } })).default as FaithTechUnit[],
  '8-privacy-security-and-safety': async () => (await import('./units-8-privacy-security-and-safety.json', { with: { type: 'json' } })).default as FaithTechUnit[],
  '9-product-tentmaking-and-ministry-economics': async () => (await import('./units-9-product-tentmaking-and-ministry-economics.json', { with: { type: 'json' } })).default as FaithTechUnit[],
  '10-capstone': async () => (await import('./units-10-capstone.json', { with: { type: 'json' } })).default as FaithTechUnit[],
}

export async function loadFaithtechUnit(
  sectionSlug: string,
  slug: string,
): Promise<FaithTechUnit | null> {
  const loader = SECTION_LOADERS[sectionSlug]
  if (!loader) return null
  const units = await loader()
  return units.find((u) => u.slug === slug) ?? null
}

/** All units in registry order — gates/tests only, never a page. */
export async function loadAllFaithtechUnits(): Promise<FaithTechUnit[]> {
  const perSection = await Promise.all(
    Object.values(SECTION_LOADERS).map((load) => load()),
  )
  return perSection.flat().sort((a, b) => a.section - b.section || a.id.localeCompare(b.id))
}
