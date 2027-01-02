import { loadContentObject } from '../content-store'
import { ECONOMICS_CONTENT_PIN } from './manifest'
import type { EconomicsSource } from './types'
import type {
  Flashcard,
  PracticePrompt,
  PromptRubric,
  QuizQuestion,
  StudyUnit,
} from '@/lib/study/types'

/**
 * Full Economics section content, loaded server-side one section
 * at a time from `public/economics-content/` through the Workers
 * static-assets binding (see src/lib/content-store.ts), NOT
 * imported: importing the corpus — statically or via dynamic
 * per-section imports — bundles it into the Worker script and
 * broke the 65,536 KiB upload limit. Registry + counts + pin
 * stay synchronous in sections.ts/manifest.ts. Rubrics ship as
 * separate `section-<nn>-rubrics.json` objects, loaded only for
 * practice pages (and the scoring-projection generator).
 * `run_worker_first` in wrangler.jsonc plus the scoped
 * middleware in src/middleware.ts (and the
 * /economics-content/[...path] route) keep the raw corpus from
 * being served publicly; the ASSETS binding fetch still reaches
 * the files. A pinned section that fails to load throws
 * ContentUnavailableError — never render an empty section.
 * Never import this from a client component; pages pass content
 * as props.
 */
export interface EconomicsSectionContent {
  section: number
  SOURCES: EconomicsSource[]
  UNITS: StudyUnit[]
  CARDS: Flashcard[]
  QUIZ: QuizQuestion[]
  PRACTICE: PracticePrompt[]
}

const nn = (sectionNumber: number) => String(sectionNumber).padStart(2, '0')

export async function loadEconomicsSection(
  sectionNumber: number,
): Promise<EconomicsSectionContent | null> {
  const key = `section-${nn(sectionNumber)}`
  if (!ECONOMICS_CONTENT_PIN.sections[key]) return null
  return loadContentObject<EconomicsSectionContent>(
    ECONOMICS_CONTENT_PIN,
    `${key}.json`,
  )
}

export async function loadEconomicsRubrics(
  sectionNumber: number,
): Promise<PromptRubric[]> {
  const key = `section-${nn(sectionNumber)}-rubrics`
  if (!ECONOMICS_CONTENT_PIN.sections[key]) return []
  const data = await loadContentObject<{ RUBRICS: PromptRubric[] }>(
    ECONOMICS_CONTENT_PIN,
    `${key}.json`,
  )
  return data.RUBRICS
}
