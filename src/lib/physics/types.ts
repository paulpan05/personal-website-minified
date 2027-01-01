/**
 * Physics surface content types. Section content lives as JSON
 * under public/physics-content/ (one file per section, loaded at
 * runtime via the static-assets binding so the corpus stays out
 * of the Worker bundle); the manifest in src/lib/physics/content/
 * carries section titles, order, waves, and per-unit
 * accelerated/diagram/code flags. Server components and gates read
 * it through registry.ts; client islands receive only the slice
 * they render, never the whole corpus.
 */

export interface PhysicsSourceRef {
  id: string
  locator: string
}

export interface PhysicsStudyBlock {
  heading: string
  body: string
  /** Display equations, TeX without delimiters. */
  equations: string[]
}

export interface PhysicsCard {
  q: string
  a: string
  sourceRefs: PhysicsSourceRef[]
}

export interface PhysicsQuizItem {
  q: string
  options: string[]
  answerIndex: number
  explanation: string
  sourceRefs: PhysicsSourceRef[]
}

export type PhysicsPracticeKind =
  | 'problem'
  | 'derivation'
  | 'simulation'
  | 'data'
  | 'geometry'

export interface PhysicsPracticeItem {
  kind: PhysicsPracticeKind
  title: string
  prompt: string
  solution: string
  /** Semicolon-separated self-judging criteria. */
  rubric: string
  /** Starter/reference code for simulation items, else null. */
  code: string | null
  sourceRefs: PhysicsSourceRef[]
}

export type PhysicsDiagramKind =
  | 'plot'
  | 'geometry'
  | 'field'
  | 'process'
  | 'none'

export interface PhysicsDiagram {
  kind: PhysicsDiagramKind
  title: string
  description: string
  /** Terse drawing specification the SVG is computed from. */
  spec: string
}

export interface PhysicsCodeExercise {
  title: string
  prompt: string
  starter: string
  expected: string
}

export interface PhysicsUnitContent {
  id: string
  title: string
  /** Plain-English entry layer. Inline math is $...$-delimited. */
  entry: string
  study: PhysicsStudyBlock[]
  /** Approximation-regime / validity statement, every unit. */
  regime: string
  workedExample: { prompt: string; solution: string; answer: string }
  commonErrors: string[]
  cards: PhysicsCard[]
  quiz: PhysicsQuizItem[]
  practice: PhysicsPracticeItem[]
  diagram: PhysicsDiagram
  codeExercise: PhysicsCodeExercise | null
  sources: PhysicsSourceRef[]
}

/** Manifest-side per-unit metadata (plan membership, flags). */
export interface PhysicsManifestUnit {
  n: number
  title: string
  id: string
  accelerated: boolean
  diagram: boolean
  code: boolean
  tags: string
}

export interface PhysicsManifestSection {
  index: number
  title: string
  declared: number
  id: string
  units: PhysicsManifestUnit[]
  wave: string
}

export interface PhysicsManifest {
  sections: PhysicsManifestSection[]
  total: number
  accelerated: number
}

/** A unit with its section context and derived ids/counts. */
export interface PhysicsUnit extends PhysicsUnitContent {
  sectionId: string
  sectionIndex: number
  sectionTitle: string
  /** 1-based position inside its section. */
  n: number
  accelerated: boolean
  /** Estimated study minutes, derived from content volume. */
  estMinutes: number
}

export interface PhysicsSection {
  id: string
  index: number
  title: string
  wave: string
  units: PhysicsUnit[]
}

export type PhysicsPlan = 'normal' | 'accelerated'

/** Stable progress ids (state section key is `physics`). */
export const physicsCardId = (unitId: string, i: number) =>
  `${unitId}-c${i + 1}`
export const physicsQuizId = (unitId: string, i: number) =>
  `${unitId}-q${i + 1}`
export const physicsPracticeId = (unitId: string, i: number) =>
  `${unitId}-p${i + 1}`
export const physicsCodeId = (unitId: string) => `${unitId}-code`

/** Route helpers: unit routes live under /physics/* on every
 * serving host (apologetics pattern); only the home href differs
 * between physics hosts (/) and dev previews (/physics). */
export const physicsSectionHref = (sectionId: string) =>
  `/physics/${sectionId}`
export const physicsUnitHref = (sectionId: string, unitId: string) =>
  `/physics/${sectionId}/${unitId}`

/** Split a practice rubric string into self-judging criteria. */
export function physicsRubricCriteria(rubric: string): string[] {
  return rubric
    .split(';')
    .map((part) => part.trim().replace(/\.$/, ''))
    .filter(Boolean)
}

/** Metadata-only unit summary for hub/section/plan rendering.
 * Full unit content loads server-side per section (unit-data.ts). */
export interface PhysicsUnitSummary {
  id: string
  title: string
  entry: string
  sectionId: string
  sectionIndex: number
  sectionTitle: string
  n: number
  accelerated: boolean
  estMinutes: number
  cards: number
  quiz: number
  practice: number
  hasCode: boolean
  hasDiagram: boolean
  equations: number
}

export interface PhysicsSectionSummary {
  id: string
  index: number
  title: string
  wave: string
  units: PhysicsUnitSummary[]
}
