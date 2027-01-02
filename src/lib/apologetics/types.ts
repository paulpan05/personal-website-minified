import type {
  CitationFields,
  Flashcard,
  PracticePrompt,
  PromptRubric,
  QuizQuestion,
  SourceLink,
} from '@/lib/study/types'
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
  | 'traditions'
  | 'honest-limits'
  | 'how-to-say-it'

export interface ArgumentBullet extends CitationFields {
  /** Optional sub-heading grouping bullets inside a section. */
  heading?: string
  text: string
  /** Coverage-checklist claim ids (C01…) this bullet teaches. */
  claimIds: string[]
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

/** A claim connection with its alternative explanation. */
export interface ClaimConnection extends CitationFields {
  from: string
  to: string
  relation: string
  /** Alternative explanation (shared source, coincidence, etc.). */
  alternative: string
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

/**
 * Plain-English entry layer (human-first rebuild, Dec 28 2026).
 * Written for a lay Christian on a phone with no academic
 * background: why it matters, the objection in ordinary speech,
 * a short answer they can repeat, what they can say and should
 * not claim, a 60-second spoken version, and where it lands in
 * plain prose (no AI weight-stamped verdict). Every claim is
 * derived from the unit's cited study-layer bullets, how-to-say
 * and honest-limits material; hedges are preserved and nothing
 * here may contradict the study layer below it. Enforced by the
 * readability gate in readability.ts (word/sentence budgets,
 * glossary terms, no process narration, no verdict stamps).
 */
export interface UnitEntry {
  /** One or two plain sentences inviting the reader in (home). */
  invitation: string
  /** Two or three sentences: where this comes up, what's at stake. */
  whyItMatters: string
  /** The objection at full strength, in ordinary speech. */
  friendSays: string
  /** 150–250 words a layperson can repeat, honestly hedged. */
  shortAnswer: string
  /** Short list of things the reader can confidently say. */
  canSay: string[]
  /** Short list of claims the reader should not make. */
  shouldNotClaim: string[]
  /** Three sentences for an actual conversation. */
  sixtySeconds: string
  /** Plain-prose conclusion; replaces the weight-stamped verdict. */
  whereThisLands: string
}

export interface ApologeticsUnit {
  id: string
  trackId: ApologeticsTrackId
  title: string
  /** The question the unit trains the student to answer. */
  question: string
  summary: string
  /**
   * Entry layer, attached at assembly from the track file's
   * entry map. Optional in the type only so
   * track data files stay unchanged; the readability gate
   * requires every assembled unit to carry one.
   */
  entry?: UnitEntry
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

/** Summary projections passed from server pages to client
 * components. Client components must not import
 * apologetics/content: that duplicated all unit content into the
 * SSR chunk of the single Worker bundle (Dec 31, 2026). */
export interface ApologeticsUnitSummary {
  id: string
  title: string
  summary: string
}

export interface ApologeticsHomeData {
  counts: { units: number; cards: number; quiz: number; prompts: number }
  objectionCount: number
  startHere: Array<{
    unitId: string
    note: string
    title: string
    readingMinutes: number | null
  }>
  tracks: Array<{
    id: string
    title: string
    summary: string
    plannedTopics: string[]
    units: ApologeticsUnitSummary[]
  }>
  /** Card pool ids, for the home due-review count only. */
  cardIds: string[]
  /** Plain-English glossary, server-loaded from static assets. */
  glossary: Array<{
    term: string
    aliases?: string[]
    units?: string[]
    definition: string
  }>
}

/** Cited BSB verses subset passed to citation components. */
export interface ApologeticsBsbSubset {
  meta: { attribution: string; termsUrl: string; sourceSha256: string }
  verses: Record<string, string | null>
  locators: Record<string, string[]>
}

export interface ApologeticsReviewData {
  cards: ApologeticsCard[]
  unitTitles: Array<{ id: string; title: string }>
  unitCount: number
  bsb: ApologeticsBsbSubset
}
