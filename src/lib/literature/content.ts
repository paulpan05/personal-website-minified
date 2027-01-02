import type { PracticePrompt, PromptRubric } from '@/lib/study/types'
import { loadContentSection } from '../content-store'
import { LITERATURE_CONTENT_PIN, LITERATURE_MODULE_META } from './meta'
import { LITERATURE_SECTIONS } from './sections'
import type { LitModule, LitModuleMeta, LitSectionContent } from './types'

/**
 * Literature content access. Metadata (meta.ts) is imported
 * statically for hub/section/nav; full modules live in
 * `public/literature-content/<section-slug>.json` and are loaded
 * server-side one section at a time through the Workers
 * static-assets binding (see src/lib/content-store.ts), NOT
 * imported: importing the ~4.5 MB corpus bundles it into the
 * single Worker script and broke the 65,536 KiB upload limit.
 * `run_worker_first` in wrangler.jsonc plus the scoped
 * middleware in src/middleware.ts (and the
 * /literature-content/[...path] route) keep the raw corpus from
 * being served publicly; the ASSETS binding fetch still reaches
 * the files. A pinned section that fails to load throws
 * ContentUnavailableError — never render an empty module. Never
 * import the loaders from a client component.
 */

export { LITERATURE_CONTENT_PIN, LITERATURE_MODULE_META }

export function literatureModuleMeta(
  slug: string,
): LitModuleMeta | undefined {
  return LITERATURE_MODULE_META.find((m) => m.slug === slug)
}

export function literatureModuleMetaByCode(
  code: string,
): LitModuleMeta | undefined {
  return LITERATURE_MODULE_META.find((m) => m.code === code)
}

export function sectionOfModule(m: Pick<LitModule, 'code'>) {
  return LITERATURE_SECTIONS.find((s) => s.codes.includes(m.code))
}

export async function loadLiteratureSectionModules(
  sectionSlug: string,
): Promise<LitModule[]> {
  if (!LITERATURE_CONTENT_PIN.sections[sectionSlug]) return []
  const { modules } = await loadContentSection<LitSectionContent>(
    LITERATURE_CONTENT_PIN,
    sectionSlug,
  )
  return modules
}

export async function loadLiteratureModule(
  slug: string,
): Promise<LitModule | undefined> {
  const meta = literatureModuleMeta(slug)
  if (!meta) return undefined
  const modules = await loadLiteratureSectionModules(meta.sectionSlug)
  return modules.find((m) => m.slug === slug)
}

export async function loadLiteratureModuleByCode(
  code: string,
): Promise<LitModule | undefined> {
  const meta = literatureModuleMetaByCode(code)
  if (!meta) return undefined
  const modules = await loadLiteratureSectionModules(meta.sectionSlug)
  return modules.find((m) => m.code === code)
}

/** Every full module in registry order; tests/gates/rubrics only. */
export async function loadAllLiteratureModules(): Promise<LitModule[]> {
  const perSection = await Promise.all(
    LITERATURE_SECTIONS.map((s) => loadLiteratureSectionModules(s.slug)),
  )
  const byCode = new Map(perSection.flat().map((m) => [m.code, m]))
  return LITERATURE_MODULE_META.map((meta) => byCode.get(meta.code)!).filter(
    Boolean,
  )
}

/** Practice rubric for one module, shared rubric-engine shape. */
export function literatureRubricFor(m: LitModule): PromptRubric {
  return {
    promptId: m.practice.id,
    totalPoints: m.practice.rubric.reduce((a, r) => a + r.points, 0),
    criteria: m.practice.rubric.map((r, i) => ({
      id: `${m.practice.id}-c${i + 1}`,
      ...r,
    })),
    modelAnswer: m.practice.modelAnswer,
    sources: m.sources.map((s) => ({
      title: s.title,
      url: s.url ?? '',
      kind: s.kind,
    })),
  }
}

/** Practice prompt for one module, shared rubric-engine shape. */
export function literaturePromptFor(m: LitModule): PracticePrompt {
  return {
    id: m.practice.id,
    title: m.practice.title,
    kind: 'close-reading',
    difficulty: 'College',
    clarifying: [m.question],
    outline: m.practice.answerSections.map((s) => s.label),
    sources: m.sources.map((s) => ({
      title: s.title,
      url: s.url ?? '',
      kind: s.kind,
    })),
    unitId: m.slug,
    answerSections: m.practice.answerSections,
    sourceRefs: m.practice.sourceRefs,
  }
}

export function buildLiteratureRubrics(
  modules: LitModule[],
): PromptRubric[] {
  return modules.map(literatureRubricFor)
}

export async function loadLiteratureRubrics(): Promise<PromptRubric[]> {
  return buildLiteratureRubrics(await loadAllLiteratureModules())
}
