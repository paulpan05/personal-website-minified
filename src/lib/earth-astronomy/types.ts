/** Earth/Astronomy unit content types (content/SCHEMA.md shape). */

export interface SourceRef {
  sourceId: string
  locator: string
}

export interface EarthAstronomySource {
  id: string
  half: 'earth' | 'astronomy'
  cite: string
}

export interface UnitEntry {
  invitation: string
  whyItMatters: string
  shortAnswer: string
  canSay: string[]
  shouldNotClaim: string[]
  whereThisLands: string
}

export interface UnitSectionBullet {
  text: string
  claimIds: string[]
  sourceRefs: SourceRef[]
}

export interface UnitStudySection {
  id: string
  title: string
  bullets: UnitSectionBullet[]
}

export interface UnitDiagram {
  id: string
  title: string
  kind: string
  /** Internal computed-data contract for figure/lecture composition
   * (axes, series, values). Never rendered to students. */
  spec: string
  /** Finished student-facing figure caption, incl. synthetic-data
   * disclosure where the values are illustrative. */
  caption: string
  alt: string
  /** Finished figure-specific in-figure labels: real axis quantities
   * (x/y, with units) plus a series/legend line, or the actual named
   * parts/stages. Generic placeholder labels are gate-banned. */
  labels: { x?: string; y?: string; series?: string; parts?: string[] }
}

export interface UnitCode {
  language: string
  title: string
  code: string
  explanation: string
}

export type PracticeChecker =
  | { type: 'numeric'; expected: number; tolerance: number; unit?: string }
  | { type: 'rubric' }

export interface UnitPractice {
  title: string
  prompt: string
  checker: PracticeChecker
  rubric: string[]
  solution: string
}

export interface UnitCard {
  id: string
  front: string
  back: string
  claimIds: string[]
  sourceRefs: SourceRef[]
}

export interface UnitQuizItem {
  id: string
  question: string
  options: string[]
  answerIndex: number
  explanation: string
  claimIds: string[]
  sourceRefs: SourceRef[]
}

export interface EarthAstronomyUnit {
  id: string
  slug: string
  title: string
  half: 'earth' | 'astronomy'
  /** Canonical section id (`earth-a`…`earth-j`, `astronomy-a`…
   * `astronomy-i`); gates enforce this form in the source data. */
  sectionId: string
  sectionTitle: string
  prereqs: string[]
  accelerated: boolean
  hours: number
  question: string
  summary: string
  entry: UnitEntry
  claims: Array<{ id: string; claim: string }>
  sections: UnitStudySection[]
  diagrams: UnitDiagram[]
  code: UnitCode | null
  codeNaReason?: string
  practice: UnitPractice
  cards: UnitCard[]
  quiz: UnitQuizItem[]
  coverage: Array<{ claimId: string; cardIds: string[]; quizIds: string[] }>
  sources: Array<{ sourceId: string; note: string }>
  datedFacts: Array<{ fact: string; asOf: string; sourceId: string }>
}

/** Slim unit shape safe to pass to client components (hub/search). */
export interface UnitSummary {
  id: string
  slug: string
  title: string
  half: 'earth' | 'astronomy'
  sectionId: string
  accelerated: boolean
  hours: number
  question: string
  summary: string
  cardCount: number
  quizCount: number
}

/** Metadata-index row (generated meta.ts): summary + section
 * title + prereqs, no body text. Full units load server-side per
 * section from public/earth-astronomy-content/ (static assets,
 * never imported — Worker bundle limit). */
export interface EarthAstronomyUnitMeta extends UnitSummary {
  sectionTitle: string
  prereqs: string[]
}

export interface SectionDef {
  /** Normalized id, e.g. `earth-a`, `astronomy-i`. Also the route segment. */
  id: string
  half: 'earth' | 'astronomy'
  letter: string
  title: string
  units: EarthAstronomyUnitMeta[]
}

/** Slim unit shape crossing to the client interactive layer: practice,
 * cards, and quiz only. Reading/diagram/source content (including the
 * internal diagram spec) stays server-rendered. */
export type UnitInteractiveData = Pick<
  EarthAstronomyUnit,
  'id' | 'slug' | 'sectionId' | 'title' | 'practice' | 'cards' | 'quiz'
>
