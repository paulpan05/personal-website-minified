/**
 * Shared content model for the Study Hub sections. All content is
 * faithful to vetted sources (peer-reviewed papers, canonical
 * textbooks, university materials, RFCs, official docs); every
 * unit/exercise/prompt carries its sources.
 *
 * The section registry itself lives in sections.ts (single source
 * for ids, labels, routes, practice kinds, lecture prefixes);
 * re-exported here so existing imports keep working.
 */

import type {
  LibraryLanguage,
  LibraryReferenceTable,
} from '@/lib/study/library'
import type {
  GpuPlatform,
  GpuPlatformReferenceTable,
} from '@/lib/study/gpu/platforms'

import type { StudySection } from '@/lib/study/sections'

export {
  ASSESSMENT_SECTIONS,
  isAssessmentSection,
  isStudySection,
  STUDY_SECTIONS,
  type AssessmentSection,
  type StudySection,
} from '@/lib/study/sections'

export interface SourceLink {
  title: string
  url: string
  kind: string
}

/**
 * Executable citation check (Dec 23, 2026): every study bullet, card,
 * quiz question, exercise, and practice prompt carries either
 * `sourceRefs` into the source registry (`src/lib/study/sources.ts`,
 * stable ids, allowed kinds only) with a chapter/section/page locator,
 * or an explicit `synthesis` label with a justification for original
 * derived/design-judgment/arithmetic content. Exactly one of the two;
 * enforced at runtime by `src/lib/study/citations.ts` in
 * `tests/content.spec.ts` (fields are optional in the types so the
 * content test, not just the compiler, is the gate for data edits).
 */
export const SOURCE_KINDS = [
  'paper',
  'preprint',
  'textbook',
  'RFC',
  'official-doc',
  'university',
  'practitioner-book',
  // Apologetics (Dec 24, 2026): Scripture cited by book/chapter/
  // verse, primary historical/religious texts, and canonical
  // academic books cited at chapter level. Trade books by
  // credentialed scholars and popular apologetics are labeled as
  // their own kinds so they can never masquerade as peer-reviewed
  // findings; popular sources are never sole support (enforced in
  // the apologetics content test). Same locator rule.
  'scripture',
  'primary-text',
  'academic-book',
  'trade-book',
  'popular-book',
  // History (Dec 31, 2026): official archives/catalogues and scholarly
  // digital editions of records, official statistics series, peer-reviewed
  // open educational resources (per-item rights in the history source
  // registry; OpenStax is cite/link only), and scholarly/public datasets
  // (map bases, historical databases) whose license terms are recorded
  // per source and never assumed open.
  'archival',
  'official-statistics',
  'oer',
  'dataset',
  // Economics & Finance (Dec 31, 2026): official statistical series
  // (FRED/BLS/BEA/central-bank data) cited with series + vintage in
  // the locator, distinct from official-doc policy/documentation.
  'official-data',
] as const

export type SourceKind = (typeof SOURCE_KINDS)[number]

export interface SourceRef {
  sourceId: string
  /** Chapter/section/page within the source; whole-work locators are explicit (e.g. "whole paper"). */
  locator: string
}

export interface SynthesisMark {
  justification: string
}

export interface CitationFields {
  sourceRefs?: SourceRef[]
  synthesis?: SynthesisMark
}

/** One unit bullet (key point / trade-off / pitfall) with its citation. */
export interface CitedBullet extends CitationFields {
  text: string
}

/**
 * Lecture-video slot (generated narrated slide lectures, two tiers;
 * metadata is server-side R2 sidecars via /api/video-metadata, see
 * lectures.ts). Absent/empty renders an explicit empty state —
 * never a placeholder player.
 */
export interface UnitVideos {
  short?: { url: string; durationSec: number; transcriptUrl?: string }
  deep?: { url: string; durationSec: number; transcriptUrl?: string }
}

export interface StudyUnit {
  id: string
  title: string
  module: string
  reading: string
  hours: number
  normalWeek: number
  accelerated: boolean
  notes: CitedBullet[]
  tradeoffs: CitedBullet[]
  pitfalls: CitedBullet[]
  sources: SourceLink[]
  videos?: UnitVideos
  /** Display code from content (e.g. "1.1"); wins over the registry
   * unit-code prefix when present. */
  code?: string
  /** Plain-language entry layer (Economics & Finance): why it
   * matters, the plain answer, what the learner can say, what not
   * to claim, and where it lands. Rendered before the study layer
   * via the section wrapper's unit-entry slot. */
  entry?: UnitEntry
  /** Headed reading sections; `notes` is their flattened bullets
   * (search/citation surface). Rendered with headings when present. */
  readingSections?: Array<{ heading: string; bullets: CitedBullet[] }>
  formulas?: UnitFormula[]
  figure?: UnitFigure | null
  workedExample?: { title: string; steps: string[]; result: string }
  /** Dated facts carry value + source + vintage + jurisdiction so
   * fast-staling numbers never render as timeless claims. */
  datedFacts?: Array<{
    value: string
    source: string
    vintage: string
    jurisdiction: string
  }>
  /** Coverage rows: assessable claim -> assessing items or justified
   * non-assessment. Data for gates; not rendered as labels. */
  coverage?: Array<{ claim: string; assessedBy: string }>
  prerequisites?: string[]
  mathTier?: string
  jel?: string[]
}

export interface UnitEntry {
  why: string
  plainAnswer: string
  canSay: string[]
  shouldNotClaim: string[]
  whereItLands: string
}

export interface UnitFormula {
  /** TeX source, rendered with KaTeX by the section wrapper. */
  tex: string
  /** Spoken form (accessibility + lecture narration). */
  spoken: string
  meaning: string
}

export interface UnitFigure {
  kind: string
  description: string
  alt: string
  /** First row is the header; cells are strings or numbers. */
  dataTable: Array<Array<string | number>>
}

export interface Flashcard extends CitationFields {
  id: string
  unitId: string
  front: string
  back: string
}

export interface QuizQuestion extends CitationFields {
  id: string
  unitId: string
  question: string
  options: string[]
  correct: number
  explanation: string
}

/* ---- Rubric practice (per-prompt answer sections) ---- */

/**
 * One structured-answer section a prompt defines, in writing order.
 * Criteria and model answers key on these ids. `judged: false`
 * sections (e.g. System Design's assumptions) are written but carry
 * no criteria/model answer — judged implicitly through other
 * sections' criteria. Prompts without `answerSections` use the
 * System Design default set below; new sections (Leadership
 * artifacts, …) define their own per prompt.
 */
export interface AnswerSectionDef {
  id: string
  label: string
  placeholder?: string
  judged?: boolean
}

export interface PracticePrompt extends CitationFields {
  id: string
  title: string
  /** Prompt family within its section (SD: 'system' | 'oo' | 'modern'). */
  kind: string
  difficulty: string
  clarifying: string[]
  outline: string[]
  sources: SourceLink[]
  /** Unit this prompt practices, when unit-linked. */
  unitId?: string
  /** Starter code for code/calculation prompts, shown verbatim. */
  starterCode?: string
  /** Full prompt text when the title alone is not the prompt
   * (Economics & Finance practice); rendered above the answer. */
  promptText?: string
  /** Prompt-defined answer sections; absent = SD default set. */
  answerSections?: AnswerSectionDef[]
}

export interface ChecklistItem {
  topic: string
  unitId: string | null
  note: string
}

/**
 * System Design default answer sections, in interview order.
 * Existing SD prompts keep exactly these seven judged sections
 * (plus unjudged assumptions first, recorded from the clarifying
 * questions); other prompts define their own via
 * PracticePrompt.answerSections.
 */
export const RUBRIC_SECTIONS = [
  'requirements',
  'estimates',
  'api',
  'data-model',
  'components',
  'bottlenecks',
  'tradeoffs',
] as const

export type RubricSection = (typeof RUBRIC_SECTIONS)[number]

export const ANSWER_SECTIONS = ['assumptions', ...RUBRIC_SECTIONS] as const

export type AnswerSection = (typeof ANSWER_SECTIONS)[number]

export const RUBRIC_SECTION_LABELS: Record<RubricSection, string> = {
  requirements: 'Requirements & scope',
  estimates: 'Estimates',
  api: 'API',
  'data-model': 'Data model',
  components: 'Components & data flow',
  bottlenecks: 'Bottlenecks & failure modes',
  tradeoffs: 'Trade-offs',
}

export const ANSWER_SECTION_LABELS: Record<AnswerSection, string> = {
  assumptions: 'Assumptions (from clarifying questions)',
  ...RUBRIC_SECTION_LABELS,
}

export const SYSTEM_DESIGN_ANSWER_SECTIONS: AnswerSectionDef[] =
  ANSWER_SECTIONS.map((id) => ({
    id,
    label: ANSWER_SECTION_LABELS[id],
    ...(id === 'assumptions'
      ? {
          judged: false,
          placeholder:
            'State what you are assuming from the clarifying questions (scale, scope, consistency needs…)',
        }
      : {}),
  }))

/** Answer sections for a prompt: its own, or the SD default set. */
export function promptAnswerSections(
  prompt: PracticePrompt,
): AnswerSectionDef[] {
  return prompt.answerSections ?? SYSTEM_DESIGN_ANSWER_SECTIONS
}

/** Sections criteria/model answers must cover (judged !== false). */
export function promptJudgedSections(
  prompt: PracticePrompt,
): AnswerSectionDef[] {
  return promptAnswerSections(prompt).filter(
    (section) => section.judged !== false,
  )
}

export interface RubricCriterion {
  id: string
  /** Answer-section id from the prompt's answerSections. */
  section: string
  criterion: string
  points: number
  guidance: string
  /**
   * Gate criterion: if unchecked, the attempt is FAILED regardless
   * of points (apologetics tone, 1 Peter 3:15). Optional — Study
   * rubrics without gates behave exactly as before.
   */
  gate?: boolean
}

export interface PromptRubric {
  promptId: string
  totalPoints: number
  criteria: RubricCriterion[]
  /** Model answer per judged answer-section id. */
  modelAnswer: Record<string, string>
  sources: SourceLink[]
}

/* ---- Code-judge practice (DSA today; any section with 'code') ---- */

export type JudgeLanguage = 'cpp' | 'java' | 'python' | 'go' | 'javascript'

export const JUDGE_LANGUAGES: Array<{ id: JudgeLanguage; label: string }> = [
  { id: 'cpp', label: 'C++17' },
  { id: 'java', label: 'Java' },
  { id: 'python', label: 'Python 3' },
  { id: 'go', label: 'Go' },
  { id: 'javascript', label: 'JavaScript (Node)' },
]

export function isJudgeLanguage(value: unknown): value is JudgeLanguage {
  return JUDGE_LANGUAGES.some((l) => l.id === value)
}

export type JudgeVerdict =
  | 'accepted'
  | 'wrong-answer'
  | 'time-limit'
  | 'compile-error'
  | 'runtime-error'
  | 'judge-error'

/** Public exercise metadata — safe to ship to the client. */
export interface DsaExercisePublic extends CitationFields {
  id: string
  unitId: string
  title: string
  difficulty: 'Warm-up' | 'Medium' | 'Hard'
  statement: string
  inputFormat: string
  outputFormat: string
  constraints: string[]
  sampleInput: string
  sampleOutput: string
  hints: string[]
  sources: SourceLink[]
}

export interface ExerciseTest {
  stdin: string
  expectedStdout: string
}

/**
 * Server-only exercise data (hidden tests + reference solutions).
 * Imported exclusively by API routes; never by client components.
 */
export interface DsaExerciseServer {
  id: string
  tests: ExerciseTest[]
  referencePython: string
  referenceCpp: string
  complexityNote: string
}

/** Generic names for judge exercises in any section. */
export type ExercisePublic = DsaExercisePublic
export type ExerciseServer = DsaExerciseServer

/**
 * Content bundle passed from a section's server page to its client
 * section component. Client section components must not import
 * their content module: that duplicated the section content into
 * the SSR chunk of the single Worker bundle on top of the server
 * copy (Dec 31, 2026 bundle-size fix).
 */
/** Leadership Reference tab entry: one framework checklist per unit. */
export interface LeadershipReferenceEntry {
  /** The unit's core framework in one line. */
  framework: string
  /** Checklist a practitioner can run against real work. */
  checks: string[]
}

export interface SectionContentProps {
  units: StudyUnit[]
  cards: Flashcard[]
  quiz: QuizQuestion[]
  practice: PracticePrompt[]
  rubrics: PromptRubric[]
  sources: SourceLink[]
}

/**
 * Externalized section payload (public/study-content/<section>.json,
 * generated from content/ authoring; loaded server-side by
 * src/lib/study/content-data.ts and passed as props — client
 * components must never import the corpus). Hidden judge
 * exercises and rubric scoring are not part of this payload:
 * they stay server-only in the Worker.
 */
export interface StudySectionContent extends SectionContentProps {
  sectionId: StudySection
  exercises: ExercisePublic[]
  sourcesByKey: Record<string, SourceLink>
  checklist: ChecklistItem[]
  reference: Record<string, LeadershipReferenceEntry>
}

/** Language Library externalized payload (library.json). */
export interface LibraryContent {
  sectionId: 'library'
  tables: Record<
    string,
    Partial<Record<LibraryLanguage, LibraryReferenceTable>>
  >
  cards: Flashcard[]
  quiz: QuizQuestion[]
}

/** GPU Platforms externalized payload (gpu-platforms.json). */
export interface GpuPlatformsContent {
  sectionId: 'gpu-platforms'
  tables: Record<
    string,
    Partial<Record<GpuPlatform, GpuPlatformReferenceTable>>
  >
  cards: Flashcard[]
  quiz: QuizQuestion[]
}
