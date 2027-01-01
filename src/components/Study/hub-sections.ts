import { STUDY_HUB_META } from '@/lib/study/content-meta'
import { STUDY_SECTIONS, type StudySection } from '@/lib/study/sections'

/**
 * Per-section hub data: unit/card/exercise totals and practice
 * titles for draft continue targets. Derived from the corpus by
 * scripts/generate-study-content.mjs into STUDY_HUB_META
 * (content-meta.ts), so the hub renders from metadata only and
 * never loads a section corpus file (externalized static
 * assets; see src/lib/study/content-data.ts). Counts/titles are
 * generated, never hardcoded here.
 */
export interface HubSectionData {
  unitCount: number
  cardCount: number
  exerciseCount: number
  hasRubric: boolean
  practiceTitles: {
    rubric: Record<string, string>
    code: Record<string, string>
  }
}

export function hubSectionData(): Record<StudySection, HubSectionData> {
  return Object.fromEntries(
    STUDY_SECTIONS.map((section) => {
      const meta = STUDY_HUB_META[section]
      return [
        section,
        {
          unitCount: meta.unitCount,
          cardCount: meta.cardCount,
          exerciseCount: meta.exerciseCount,
          hasRubric: meta.hasRubric,
          practiceTitles: meta.practiceTitles,
        },
      ]
    }),
  ) as Record<StudySection, HubSectionData>
}
