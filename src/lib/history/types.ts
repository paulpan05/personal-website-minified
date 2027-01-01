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
