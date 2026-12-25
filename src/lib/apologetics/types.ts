import type {
  CitationFields,
  Flashcard,
  PracticePrompt,
  PromptRubric,
  QuizQuestion,
  SourceLink,
} from '@/lib/study/types'
import type { ClaimStatus } from '@/lib/apologetics/claim-status'

export type { ClaimStatus }

/**
 * Apologetics content model (Phase 0, Dec 24 2026).
 *
 * Argument-shaped units for Christians studying apologetics:
 * objection steelmanned -> biblical case -> evidence -> honest
 * limits -> how to say it to a person -> practice. This is a
 * deliberate schema extension, not a parallel platform: cards,
 * quiz questions, practice prompts, and rubrics reuse the Study
 * types and section-keyed progress machinery under the stable key
 * `apologetics`; only the reading shape differs from StudyUnit
 * (no plans/hours/lectures, argument sections instead of
 * notes/trade-offs/pitfalls).
 *
 * Every reading bullet, card, quiz item, and prompt carries
 * `sourceRefs` into src/lib/study/sources.ts (Scripture by
 * book/chapter/verse, primary texts and academic books by
 * chapter/section, papers by whole-paper/page locator) or an
 * explicitly justified `synthesis`, enforced by the citation CI.
 * `claimIds` tie each item back to the numbered claims in the
 * unit coverage checklist; coverage rows map every claim to the
 * card/quiz/prompt items that assess it or a justified
 * not-assessed reason. Counts are derived from this data, never
 * hardcoded in copy or UI.
 */

export type ApologeticsTrackId =
  | 'A'
  | 'B'
  | 'C'
  | 'D'
  | 'E'
  | 'F'
  | 'G'
  | 'H'
  | 'I'
  | 'J'

export interface ApologeticsTrack {
  id: ApologeticsTrackId
  title: string
  summary: string
  /** Planned unit topics from the curriculum map; not yet generated. */
  plannedTopics: string[]
}

export type ArgumentSectionId =
  | 'objection'
  | 'biblical-case'
  | 'evidence'
  | 'honest-limits'
  | 'how-to-say-it'

export interface ArgumentBullet extends CitationFields {
  /** Optional sub-heading grouping bullets inside a section. */
  heading?: string
  text: string
  /** Coverage-checklist claim ids (C01…) this bullet teaches. */
  claimIds: string[]
  /**
   * Required claim status (settled/majority/contested/framing —
   * see claim-status.ts). No bullet is unlabeled: absence used to
   * be ambiguous between settled and unflagged. Contested claims
   * must show the disagreement in the text.
   */
  status: ClaimStatus
}

export interface ArgumentSection {
  id: ArgumentSectionId
  title: string
  bullets: ArgumentBullet[]
}

export interface ApologeticsCard extends Flashcard {
  claimIds: string[]
}

export interface ApologeticsQuizQuestion extends QuizQuestion {
  claimIds: string[]
}

export interface ApologeticsPrompt extends PracticePrompt {
  /** The conversation scenario the student responds to. */
  scenario: string
  claimIds: string[]
}

/**
 * One numbered claim from the coverage checklist, mapped to the
 * items that assess it. A claim with no assessing item must carry
 * a `notAssessedReason`; the content test enforces both halves
 * and that every card/quiz/prompt is referenced by some row.
 */
export interface ApologeticsCoverageRow {
  claimId: string
  claim: string
  cardIds: string[]
  quizIds: string[]
  promptIds: string[]
  notAssessedReason?: string
}

export interface ApologeticsReadingSource extends SourceLink {
  /** Why this source is in the list, incl. trade/popular labels. */
  note: string
}

/** A claim connection with its alternative explanation, graded. */
export interface ClaimConnection extends CitationFields {
  from: string
  to: string
  relation: string
  /** Alternative explanation (shared source, coincidence, etc.). */
  alternative: string
  status: ClaimStatus
  claimIds: string[]
}

/** Objection-finder entry: what a person actually says. */
export interface ObjectionEntry {
  says: string
  setting: string
  /** Three-sentence response. */
  response: string
  sectionId: ArgumentSectionId
}

export interface ApologeticsUnit {
  id: string
  trackId: ApologeticsTrackId
  title: string
  /** The question the unit trains the student to answer. */
  question: string
  summary: string
  sections: ArgumentSection[]
  cards: ApologeticsCard[]
  quiz: ApologeticsQuizQuestion[]
  prompts: ApologeticsPrompt[]
  rubrics: PromptRubric[]
  coverage: ApologeticsCoverageRow[]
  /** "Go deeper" reading, in recommended order. */
  sources: ApologeticsReadingSource[]
  connections?: ClaimConnection[]
  objections?: ObjectionEntry[]
}
