import type { PracticePrompt, PromptRubric } from '@/lib/study/types'
import type { LitModule, LitSectionContent } from './types'
import { LITERATURE_SECTIONS } from './sections'

import s01 from './content/01-foundations-of-reading.json'
import s02 from './content/02-literary-theory-criticism.json'
import s03 from './content/03-ancient-worlds.json'
import s04 from './content/04-south-asian.json'
import s05 from './content/05-chinese.json'
import s06 from './content/06-japanese-korean.json'
import s07 from './content/07-persian-arabic-turkish.json'
import s08 from './content/08-african.json'
import s09 from './content/09-indigenous-pacific-oral.json'
import s10 from './content/10-medieval-renaissance.json'
import s11 from './content/11-europe-russia.json'
import s12 from './content/12-united-states.json'
import s13 from './content/13-latin-american-caribbean.json'
import s14 from './content/14-global-modernism.json'
import s15 from './content/15-postcolonial-contemporary.json'
import s16 from './content/16-drama-performance.json'
import s17 from './content/17-poetry-poetics.json'
import s18 from './content/18-genre-childrens-graphic.json'

const RAW = [s01, s02, s03, s04, s05, s06, s07, s08, s09, s10, s11, s12, s13, s14, s15, s16, s17, s18] as unknown as LitSectionContent[]

/** All modules in registry order (section, then plan order). */
export const LITERATURE_MODULES: LitModule[] = RAW.flatMap((s) => s.modules)

export function literatureModule(slug: string): LitModule | undefined {
  return LITERATURE_MODULES.find((m) => m.slug === slug)
}
export function literatureModuleByCode(code: string): LitModule | undefined {
  return LITERATURE_MODULES.find((m) => m.code === code)
}
export function modulesForSection(sectionSlug: string): LitModule[] {
  const def = LITERATURE_SECTIONS.find((s) => s.slug === sectionSlug)
  if (!def) return []
  return def.codes
    .map((code) => literatureModuleByCode(code))
    .filter((m): m is LitModule => Boolean(m))
}
export function sectionOfModule(m: LitModule) {
  return LITERATURE_SECTIONS.find((s) => s.codes.includes(m.code))
}
/** Practice rubrics in the shared rubric-engine shape. */
export const LITERATURE_RUBRICS: PromptRubric[] = LITERATURE_MODULES.map((m) => ({
  promptId: m.practice.id,
  totalPoints: m.practice.rubric.reduce((a, r) => a + r.points, 0),
  criteria: m.practice.rubric.map((r, i) => ({ id: `${m.practice.id}-c${i + 1}`, ...r })),
  modelAnswer: m.practice.modelAnswer,
  sources: m.sources.map((s) => ({
    title: s.title, url: s.url ?? '', kind: s.kind,
  })),
}))
/** Practice prompts in the shared rubric-engine shape. */
export const LITERATURE_PROMPTS: PracticePrompt[] = LITERATURE_MODULES.map((m) => ({
  id: m.practice.id,
  title: m.practice.title,
  kind: 'close-reading',
  difficulty: 'College',
  clarifying: [m.question],
  outline: m.practice.answerSections.map((s) => s.label),
  sources: m.sources.map((s) => ({ title: s.title, url: s.url ?? '', kind: s.kind })),
  unitId: m.slug,
  answerSections: m.practice.answerSections,
  sourceRefs: m.practice.sourceRefs,
}))
