import { loadContentSection } from '../content-store'
import { FAITHTECH_CONTENT_PIN } from './content'
import type { FaithTechUnit } from './types'

/**
 * Full Faith Tech unit content, loaded server-side one section at
 * a time from `public/faithtech-content/` through the Workers
 * static-assets binding (see src/lib/content-store.ts), NOT
 * imported: importing the corpus — statically or via dynamic
 * per-section imports — bundles it into the Worker script and
 * broke the 65,536 KiB upload limit. Metadata stays synchronous
 * in content.ts; the content pin there is generated with the
 * section files. `run_worker_first` in wrangler.jsonc plus the
 * scoped middleware in src/middleware.ts (and the
 * /faithtech-content/[...path] route) keep the raw corpus from
 * being served publicly; the ASSETS binding fetch still reaches
 * the files. A pinned section that fails to load throws
 * ContentUnavailableError — never render an empty unit. Never
 * import this from a client component.
 */
export async function loadFaithtechSection(
  sectionSlug: string,
): Promise<FaithTechUnit[] | null> {
  if (!FAITHTECH_CONTENT_PIN.sections[sectionSlug]) return null
  return loadContentSection<FaithTechUnit[]>(
    FAITHTECH_CONTENT_PIN,
    sectionSlug,
  )
}

export async function loadFaithtechUnit(
  sectionSlug: string,
  slug: string,
): Promise<FaithTechUnit | null> {
  const units = await loadFaithtechSection(sectionSlug)
  return units?.find((u) => u.slug === slug) ?? null
}

/** All units in registry order — gates/tests only, never a page. */
export async function loadAllFaithtechUnits(): Promise<FaithTechUnit[]> {
  const perSection = await Promise.all(
    Object.keys(FAITHTECH_CONTENT_PIN.sections).map((slug) =>
      loadFaithtechSection(slug),
    ),
  )
  return perSection
    .flatMap((units) => units ?? [])
    .sort((a, b) => a.section - b.section || a.id.localeCompare(b.id))
}
