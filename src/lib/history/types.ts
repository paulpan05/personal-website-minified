import type { CitationFields, Flashcard, PracticePrompt, PromptRubric, QuizQuestion, SourceLink } from '@/lib/study/types'
/** History content model. Mirrors Apologetics builders/coverage; adds
 * period, hours, accelerated flag, prerequisites, dated schematic map
 * and timeline. Cards/quiz/prompts/rubrics reuse Study types and the
 * section-keyed progress machinery under key `history`. Counts are
 * derived from data, never hardcoded in UI copy. */
export type HistorySectionId =
  | 'methods' | 'surveys'
  | 'north-africa-nile' | 'west-central-africa' | 'eastern-southern-africa'
  | 'europe' | 'southwest-asia-caucasus' | 'central-inner-northern-asia'
  | 'south-asia' | 'east-asia' | 'southeast-asia' | 'oceania'
  | 'northern-north-america' | 'mexico-central-america-caribbean' | 'south-america'
  | 'comparative-economies' | 'comparative-environments' | 'comparative-power'
  | 'capstone'
export interface HistorySection { id: HistorySectionId; title: string; blurb: string; region: boolean; plannedUnits: number }
export type HistoryStudySectionId = 'narrative' | 'society' | 'evidence' | 'interpretations' | 'limits'
export interface HistoryBullet extends CitationFields { heading?: string; text: string; claimIds: string[] }
export interface HistoryStudySection { id: HistoryStudySectionId; title: string; bullets: HistoryBullet[] }
export interface HistoryEntry { invitation: string; whyItMatters: string; shortAnswer: string; canSay: string[]; shouldNotClaim: string[]; sixtySeconds: string; whereThisLands: string }
export interface HistoryCard extends Flashcard { claimIds: string[] }
export interface HistoryQuizQuestion extends QuizQuestion { claimIds: string[] }
export type HistoryPromptKind = 'archaeological-evidence' | 'conflicting-interpretations' | 'unequal-power' | 'cross-region' | 'source-criticism' | 'evidence-argument'
export interface HistoryPrompt extends PracticePrompt { scenario: string; claimIds: string[]; promptKind?: HistoryPromptKind }
export interface HistoryCoverageRow { claimId: string; claim: string; cardIds: string[]; quizIds: string[]; promptIds: string[]; notAssessedReason?: string }
export interface HistoryReadingSource extends SourceLink { note: string; sourceId: string }
export type MapCertainty = 'attested' | 'approximate' | 'contested'
export interface HistoryMapPlace { name: string; note: string; certainty: MapCertainty }
export interface HistoryMap extends CitationFields {
  title: string; dateLabel: string; caveat: string
  places: HistoryMapPlace[]; routes?: Array<{ from: string; to: string; note: string }>
}
export interface HistoryTimelineEvent { dateLabel: string; label: string; note: string }
export interface HistoryPeriod { primary: string; secondary?: string; dateRange: string }
export interface HistoryUnit {
  id: string; sectionId: HistorySectionId; title: string; question: string; summary: string
  entry: HistoryEntry; hours: number; accelerated: boolean; period: HistoryPeriod
  prerequisites: string[]; prerequisiteWaivers?: string[]
  sections: HistoryStudySection[]; cards: HistoryCard[]; quiz: HistoryQuizQuestion[]
  prompts: HistoryPrompt[]; rubrics: PromptRubric[]; coverage: HistoryCoverageRow[]
  sources: HistoryReadingSource[]; map?: HistoryMap; mapException?: string
  timeline: HistoryTimelineEvent[]
}

/** Summary projection passed from server pages to client components.
 * Client components must not import history/content or platform:
 * that duplicated all unit content into the SSR chunk of the
 * single Worker bundle (Dec 31, 2026 bundle-size fix). */
export interface HistoryUnitSummary {
  id: string
  title: string
  summary: string
  question: string
  sectionId: HistorySectionId
  sectionTitle: string
  dateRange: string
  hours: number
  accelerated: boolean
}

export type HistoryPathId = 'chronological' | 'regional' | 'thematic'

export interface HistoryHomeData {
  counts: {
    units: number
    plannedUnits: number
    sections: number
    cards: number
    quiz: number
    prompts: number
    accelerated: number
    hours: number
    acceleratedHours: number
  }
  paths: Array<{
    id: HistoryPathId
    title: string
    blurb: string
    /** Path order; Accelerated is the accelerated-flagged
     * subsequence, derived client-side. */
    normal: HistoryUnitSummary[]
  }>
  sections: Array<HistorySection & { units: HistoryUnitSummary[] }>
}

/** Generated metadata projection of a unit (meta.ts): summary
 * fields plus everything hub/path/nav rendering derives from,
 * without the full payload. Full units load server-side per
 * section (unit-data.ts); only this metadata stays bundled. */
export interface HistoryUnitMeta extends HistoryUnitSummary {
  periodPrimary: string
  prerequisites: string[]
  cards: number
  quiz: number
  prompts: number
}

export interface HistoryUnitNav {
  sectionTitle: string
  prerequisites: Array<{ id: string; title: string }>
  next: Array<{ id: string; title: string }>
}

export interface HistoryReviewData {
  cards: HistoryCard[]
  unitTitles: Array<{ id: string; title: string }>
  unitCount: number
}
