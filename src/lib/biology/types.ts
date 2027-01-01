/**
 * Biology unit content types. The authoring contract is the JSON
 * schema in the build workspace (CONTENT_SCHEMA.md): one JSON file
 * per unit under content/<section>/<unit>.json, consumed at build
 * time by scripts/generate-biology-registry.mjs into data.ts.
 * These types are that schema, verbatim in shape.
 */

export interface BiologySourceRef {
  id: string
  locator: string
}

export interface BiologyBullet {
  heading?: string
  text: string
  sourceRefs?: BiologySourceRef[]
  /** Labeled justification when a bullet is synthesis, not a cited claim. */
  synthesis?: string
  claimIds?: string[]
}

export interface BiologyStudySection {
  id: string
  title: string
  bullets: BiologyBullet[]
}

export type BiologyDiagramType = 'flow' | 'cycle' | 'layers' | 'compare' | 'graph'

export interface BiologyDiagramNode {
  label: string
  detail?: string
}

export interface BiologyDiagram {
  id: string
  title: string
  type: BiologyDiagramType
  caption: string
  nodes: BiologyDiagramNode[]
  /** [fromIndex, toIndex, label?] into nodes. */
  edges?: [number, number, string?][]
  graph?: {
    xLabel: string
    yLabel: string
    curves: { label: string; points: [number, number][] }[]
  }
}

export interface BiologyCard {
  id: string
  front: string
  back: string
  sourceRefs?: BiologySourceRef[]
  synthesis?: string
  claimIds?: string[]
}

export interface BiologyQuizItem {
  id: string
  question: string
  options: string[]
  correct: number
  explanation: string
  sourceRefs?: BiologySourceRef[]
  synthesis?: string
  claimIds?: string[]
}

export type BiologyPracticeKind =
  | 'data'
  | 'calculation'
  | 'design'
  | 'code'
  | 'perturbation'

export interface BiologyPractice {
  title: string
  prompt: string
  kind: BiologyPracticeKind
  /** Python starter where computation is the method, else null. */
  code: string | null
  /** Deterministic expected-answer description, else null. */
  checker: string | null
  rubric: string[]
  modelOutline: string[]
}

export interface BiologySource {
  id: string
  title: string
  locator: string
  note: string
}

export interface BiologyLectureSlide {
  chapter: string
  title: string
  items: [string, string][]
  diagramId: string | null
  narration: string
}

export interface BiologyUnit {
  id: string
  sectionId: string
  title: string
  question: string
  summary: string
  entry: {
    invitation: string
    whyItMatters: string
    shortAnswer: string
  }
  hours: number
  core: boolean
  /** Unit ids where they resolve, plain labels where they do not. */
  prerequisites: string[]
  sections: BiologyStudySection[]
  diagrams: BiologyDiagram[]
  cards: BiologyCard[]
  quiz: BiologyQuizItem[]
  practice: BiologyPractice
  sources: BiologySource[]
  lecture: {
    short: { slides: BiologyLectureSlide[] }
    deep: { slides: BiologyLectureSlide[] }
  }
}

/** A unit as committed in generated data.ts, with its source fingerprint. */
export interface BiologyUnitRecord extends BiologyUnit {
  /** sha256 of the canonical unit JSON this record was generated from. */
  fingerprint: string
}

export interface BiologySectionDef {
  id: string
  title: string
  blurb: string
}
