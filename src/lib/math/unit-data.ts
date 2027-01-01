import { findMathSection } from './registry'
import type { MathSection, MathSectionFile, MathUnit } from './types'

/**
 * Full Math unit content, loaded server-side one section at a
 * time (two content halves per section). Dynamic imports keep
 * each section's data in its own chunk and out of hub/section/
 * client bundles (bundle dedupe). Never import from a client
 * component.
 */
const SECTION_FILES: Record<
  string,
  [() => Promise<MathSectionFile>, () => Promise<MathSectionFile>]
> = {
  foundations: [
    async () => (await import('./content/foundations-a.json')).default as unknown as MathSectionFile,
    async () => (await import('./content/foundations-b.json')).default as unknown as MathSectionFile,
  ],
  'algebra-functions': [
    async () => (await import('./content/algebra-functions-a.json')).default as unknown as MathSectionFile,
    async () => (await import('./content/algebra-functions-b.json')).default as unknown as MathSectionFile,
  ],
  'calculus-1': [
    async () => (await import('./content/calculus-1-a.json')).default as unknown as MathSectionFile,
    async () => (await import('./content/calculus-1-b.json')).default as unknown as MathSectionFile,
  ],
  'calculus-2': [
    async () => (await import('./content/calculus-2-a.json')).default as unknown as MathSectionFile,
    async () => (await import('./content/calculus-2-b.json')).default as unknown as MathSectionFile,
  ],
  'linear-algebra': [
    async () => (await import('./content/linear-algebra-a.json')).default as unknown as MathSectionFile,
    async () => (await import('./content/linear-algebra-b.json')).default as unknown as MathSectionFile,
  ],
  discrete: [
    async () => (await import('./content/discrete-a.json')).default as unknown as MathSectionFile,
    async () => (await import('./content/discrete-b.json')).default as unknown as MathSectionFile,
  ],
  probability: [
    async () => (await import('./content/probability-a.json')).default as unknown as MathSectionFile,
    async () => (await import('./content/probability-b.json')).default as unknown as MathSectionFile,
  ],
}

export async function loadMathUnit(
  sectionId: string,
  unitId: string,
): Promise<{ section: MathSection; unit: MathUnit; index: number } | undefined> {
  const loaders = SECTION_FILES[sectionId]
  const summary = findMathSection(sectionId)
  if (!loaders || !summary) return undefined
  const files = await Promise.all(loaders.map((load) => load()))
  const units = files.flatMap((f) => f.units)
  const index = units.findIndex((u) => u.id === unitId)
  if (index < 0) return undefined
  const sources = [...summary.sources]
  return {
    section: { ...summary, sources, units },
    unit: units[index],
    index,
  }
}
