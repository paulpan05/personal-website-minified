import { loadContentObject } from '../content-store'
import { MATH_CONTENT_PIN, findMathSection } from './registry'
import type { MathSection, MathSectionFile, MathUnit } from './types'

/**
 * Full Math unit content, loaded server-side one section at a
 * time (two content halves per section) from
 * `public/math-content/` through the Workers static-assets
 * binding (see src/lib/content-store.ts), NOT imported:
 * importing the corpus — statically or via dynamic per-section
 * imports — bundles it into the Worker script and broke the
 * 65,536 KiB upload limit. Metadata stays synchronous in
 * registry.ts; the content pin there is generated with the
 * section files. `run_worker_first` in wrangler.jsonc plus the
 * scoped middleware in src/middleware.ts (and the
 * /math-content/[...path] route) keep the raw corpus from being
 * served publicly; the ASSETS binding fetch still reaches the
 * files. A pinned half that fails to load throws
 * ContentUnavailableError — never render an empty unit. Never
 * import this from a client component.
 */
export async function loadMathUnit(
  sectionId: string,
  unitId: string,
): Promise<{ section: MathSection; unit: MathUnit; index: number } | undefined> {
  const summary = findMathSection(sectionId)
  if (!summary) return undefined
  const halves = [`${sectionId}-a`, `${sectionId}-b`].filter(
    (key) => MATH_CONTENT_PIN.sections[key],
  )
  if (halves.length === 0) return undefined
  const files = await Promise.all(
    halves.map((key) =>
      loadContentObject<MathSectionFile>(MATH_CONTENT_PIN, `${key}.json`),
    ),
  )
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
