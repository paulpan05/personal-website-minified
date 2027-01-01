/**
 * Art content model. Mirrors the Apologetics unit anatomy (plain
 * entry layer over a cited study layer, cards, quiz, rubric
 * practice) adapted for visual art: visuals (original diagrams and
 * rights-cleared image candidates), studio materials/step sequences
 * where a unit is practical, and short+deep lecture beats.
 *
 * Every study bullet, card, and quiz item carries exactly one of
 * `sourceRefs` (stable id into the Art source registry
 * (public/art-content/sources.json via src/lib/art/sources.ts), with a
 * locator) or a labeled `synthesis` justification — enforced by
 * tests/art.spec.ts. Counts are derived from the data, never
 * hardcoded in copy or UI.
 */

export interface ArtSourceRef {
  source: string
  locator: string
}

export interface ArtCitationFields {
  sourceRefs?: ArtSourceRef[]
  synthesis?: string
  /** Internal production/audit note — never rendered as reader text. */
  auditNotes?: string
}

export interface ArtStudyBullet extends ArtCitationFields {
  text: string
}

export interface ArtStudySection {
  heading: string
  bullets: ArtStudyBullet[]
}

export type ArtVisualKind = 'diagram' | 'image'

export interface ArtVisual {
  kind: ArtVisualKind
  /** What to draw (diagram) or what work to show (image candidate). */
  spec: string
  role: string
  altDraft: string
  captionDraft: string
  imageQuery?: string
  rightsNote?: string
  rights?: string
  rightsFlag?: string
  protocolScreen?: string
  substitution?: string
  synthesis?: string
  /** Describe-and-link holder (museum/institution) for in-copyright works. */
  holderName?: string
  holderUrl?: string
  /** Internal production/audit note — never rendered as reader text. */
  auditNotes?: string
}

export interface ArtCard extends ArtCitationFields {
  front: string
  back: string
}

export interface ArtQuizItem extends ArtCitationFields {
  question: string
  options: string[]
  answerIndex: number
  explanation: string
  safetyGate?: boolean
}

export interface ArtPracticeStep {
  stage: number
  action: string
}

export interface ArtPractice {
  prompt: string
  rubric: string[]
  modelAnswer: string
  safety?: string
  /** Studio tiers, or described works/materials prose for looking units. */
  materials?: { minimal: string; standard: string } | string
  stepSequence?: ArtPracticeStep[]
  selfChecks?: string[]
  safetyGate?: boolean
}

export interface ArtLectureSegment {
  beat: string
  narration: string
  slideTitle?: string
  slideBullets?: string[]
  sourceRefs?: ArtSourceRef[]
}

export interface ArtCoverageRow {
  claim: string
  assessedBy?: string[]
  notAssessedReason?: string
}

export interface ArtUnit {
  id: string
  /** Curriculum code as authored (e.g. "A09"); absent in some packs. */
  code?: string
  section: number
  title: string
  hours: number
  accelerated: boolean
  /** Normalized at import: unit ids, or `section-<n>` for whole-section prerequisites. */
  prerequisites: string[]
  prerequisiteNote?: string
  outcome: string
  /** Plain-English entry layer. */
  entry: string
  study: ArtStudySection[]
  visuals: ArtVisual[]
  cards: ArtCard[]
  quiz: ArtQuizItem[]
  practice: ArtPractice
  lecture: {
    shortBeats: string[]
    deepBeats: string[]
    shortScript?: ArtLectureSegment[]
    deepScript?: ArtLectureSegment[]
  }
  coverage: ArtCoverageRow[]
  protocolFlags?: string[]
  imagePolicyNote?: string
  primaryRegions?: string[]
  examples?: unknown[]
  sourceGap?: string
  /** Internal production/audit note — never rendered as reader text. */
  auditNotes?: string
}

/** Metadata-index row: everything the hub/section pages need, no body text. */
export interface ArtUnitMeta {
  id: string
  code?: string
  section: number
  title: string
  hours: number
  accelerated: boolean
  prerequisites: string[]
  outcome: string
  cardCount: number
  quizCount: number
  visualCount: number
  diagramCount: number
  imageCount: number
}

export type ArtSourceKind =
  | 'textbook'
  | 'peer-reviewed'
  | 'primary'
  | 'official'
  | 'museum'

export interface ArtSource {
  id: string
  author: string
  title: string
  publisher: string
  year: number
  edition: string
  kind: ArtSourceKind
  url?: string
  /** Sections whose packs cite this source. */
  sections: number[]
  /** Internal production/audit note — never rendered as reader text. */
  auditNotes?: string
}
