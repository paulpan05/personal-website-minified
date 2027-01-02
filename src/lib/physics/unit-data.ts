import { PHYSICS_SECTIONS, physicsSection, physicsUnitSummary } from './registry'
import type { PhysicsUnit, PhysicsUnitContent } from './types'

/**
 * Full Physics unit content, loaded server-side one section at a
 * time. The section corpus lives in `public/physics-content/` and
 * is loaded at runtime through the Workers static-assets binding
 * (filesystem fallback under plain `next start`/tests), NOT
 * imported: importing ~3.5 MB of JSON — statically or via dynamic
 * per-section imports — bundles the corpus into the Worker script
 * and pushed the upload over the 65,536 KiB Workers limit.
 * Metadata summaries stay synchronous in registry.ts
 * (meta-data.json). `run_worker_first` in wrangler.jsonc plus the
 * scoped middleware in src/middleware.ts (and the
 * /physics-content/[...path] route) keep the raw corpus from
 * being served publicly; the ASSETS binding fetch still reaches
 * the files. Never import this from a client component.
 */

interface PhysicsSectionFile {
  sectionIndex: number
  units: PhysicsUnitContent[]
}

async function fetchSectionFile(
  sectionIndex: number,
): Promise<PhysicsSectionFile> {
  const file = `section-${sectionIndex}.json`
  // Workers: static-assets binding (files ship with the deploy,
  // outside the Worker script bundle).
  try {
    const { getCloudflareContext } = await import('@opennextjs/cloudflare')
    const assets = getCloudflareContext().env.ASSETS
    if (assets) {
      const res = await assets.fetch(
        `https://physics-content.local/physics-content/${file}`,
      )
      if (res.ok) return (await res.json()) as PhysicsSectionFile
      // Assets miss: under plain `next start`/tests the dev
      // ASSETS mock points at the (absent) .open-next/assets
      // directory and 404s every file, so fall through to the
      // filesystem (same contract as src/lib/content-store.ts).
      // In a real Worker deploy the filesystem read below fails
      // too and the error still surfaces.
    }
  } catch {
    // No Worker context at all (plain `next start`, tests,
    // gates): fall through to the filesystem.
  }
  const { readFile } = await import('node:fs/promises')
  const { join } = await import('node:path')
  const text = await readFile(
    join(process.cwd(), 'public', 'physics-content', file),
    'utf8',
  )
  return JSON.parse(text) as PhysicsSectionFile
}

const sectionCache = new Map<number, Promise<PhysicsSectionFile>>()

/** Section file, loaded once per isolate/process and cached.
 * A failed load is not cached, so a later request can retry. */
function loadSectionFile(
  sectionIndex: number,
): Promise<PhysicsSectionFile> {
  let cached = sectionCache.get(sectionIndex)
  if (!cached) {
    cached = fetchSectionFile(sectionIndex).catch((err) => {
      sectionCache.delete(sectionIndex)
      throw err
    })
    sectionCache.set(sectionIndex, cached)
  }
  return cached
}

export async function loadPhysicsUnit(
  sectionId: string,
  unitId: string,
): Promise<PhysicsUnit | null> {
  const summary = physicsUnitSummary(sectionId, unitId)
  const section = physicsSection(sectionId)
  if (!summary || !section) return null
  const { units } = await loadSectionFile(section.index)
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
      const { units } = await loadSectionFile(section.index)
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
