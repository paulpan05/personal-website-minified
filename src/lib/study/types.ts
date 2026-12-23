/**
 * Shared content model for the /study hub sections (System Design, DSA).
 * All content is faithful to vetted sources (peer-reviewed papers,
 * canonical textbooks, university materials, RFCs, official docs);
 * every unit/exercise/prompt carries its sources.
 */

export type StudySection = 'system-design' | 'dsa'

export const STUDY_SECTIONS: StudySection[] = ['system-design', 'dsa']

export function isStudySection(value: unknown): value is StudySection {
  return value === 'system-design' || value === 'dsa'
}

/** Sections with card/quiz progress in /api/state (library has no units/plans). */
export type AssessmentSection = StudySection | 'library'

export function isAssessmentSection(
  value: unknown,
): value is AssessmentSection {
  return isStudySection(value) || value === 'library'
}

export interface SourceLink {
  title: string
  url: string
  kind: string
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
  notes: string[]
  tradeoffs: string[]
  pitfalls: string[]
  sources: SourceLink[]
  videos?: UnitVideos
}

export interface Flashcard {
  id: string
  unitId: string
  front: string
  back: string
}

export interface QuizQuestion {
  id: string
  unitId: string
  question: string
  options: string[]
  correct: number
  explanation: string
}

/* ---- System Design practice ---- */

export interface PracticePrompt {
  id: string
  title: string
  kind: 'system' | 'oo' | 'modern'
  difficulty: string
  clarifying: string[]
  outline: string[]
  sources: SourceLink[]
}

export interface ChecklistItem {
  topic: string
  unitId: string | null
  note: string
}

/** Structured-answer sections for System Design rubric judging, in interview order. */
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

/**
 * Answer sections in writing order: assumptions first (recorded from
 * the clarifying questions), then the rubric sections. Criteria and
 * model answers key on RubricSection only — assumptions are judged
 * implicitly through the requirements criteria.
 */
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

export interface RubricCriterion {
  id: string
  section: RubricSection
  criterion: string
  points: number
  guidance: string
}

export interface PromptRubric {
  promptId: string
  totalPoints: number
  criteria: RubricCriterion[]
  modelAnswer: Record<RubricSection, string>
  sources: SourceLink[]
}

/* ---- DSA practice (code judge) ---- */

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
export interface DsaExercisePublic {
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
