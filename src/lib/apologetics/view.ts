import {
  APOLOGETICS_TRACKS,
  APOLOGETICS_UNITS,
} from '@/lib/apologetics/content'
import { apologeticsLectureFor } from '@/lib/apologetics/lecture'
import {
  START_HERE,
  apologeticsCardPool,
  entryReadingMinutes,
  objectionIndex,
  type ObjectionIndexEntry,
} from '@/lib/apologetics/platform'
import { entryText, wordCount } from '@/lib/apologetics/readability'
import type {
  ApologeticsHomeData,
  ApologeticsReviewData,
  ApologeticsUnit,
} from '@/lib/apologetics/types'

/**
 * Server-side view models for Apologetics client components.
 * Pages build these and pass them as props so ApologeticsApp
 * never imports the full content modules (Worker bundle
 * duplication — see ApologeticsUnitSummary in types.ts).
 */

export function apologeticsHomeData(): ApologeticsHomeData {
  return {
    counts: {
      units: APOLOGETICS_UNITS.length,
      cards: APOLOGETICS_UNITS.reduce((n, u) => n + u.cards.length, 0),
      quiz: APOLOGETICS_UNITS.reduce((n, u) => n + u.quiz.length, 0),
      prompts: APOLOGETICS_UNITS.reduce((n, u) => n + u.prompts.length, 0),
    },
    objectionCount: objectionIndex(APOLOGETICS_UNITS).length,
    startHere: START_HERE.flatMap((step) => {
      const unit = APOLOGETICS_UNITS.find((u) => u.id === step.unitId)
      if (!unit) return []
      return [
        {
          unitId: step.unitId,
          note: step.note,
          title: unit.title,
          readingMinutes: unit.entry
            ? entryReadingMinutes(wordCount(entryText(unit.entry)))
            : null,
        },
      ]
    }),
    tracks: APOLOGETICS_TRACKS.map((track) => ({
      id: track.id,
      title: track.title,
      summary: track.summary,
      plannedTopics: track.plannedTopics,
      units: APOLOGETICS_UNITS.filter((u) => u.trackId === track.id).map(
        (u) => ({ id: u.id, title: u.title, summary: u.summary }),
      ),
    })),
    cardIds: apologeticsCardPool(APOLOGETICS_UNITS).map((c) => c.id),
  }
}

export function apologeticsReviewData(): ApologeticsReviewData {
  return {
    cards: apologeticsCardPool(APOLOGETICS_UNITS),
    unitTitles: APOLOGETICS_UNITS.map((u) => ({ id: u.id, title: u.title })),
    unitCount: APOLOGETICS_UNITS.length,
  }
}

export function apologeticsObjectionData(): {
  index: ObjectionIndexEntry[]
  unitCount: number
} {
  return {
    index: objectionIndex(APOLOGETICS_UNITS),
    unitCount: APOLOGETICS_UNITS.length,
  }
}

export function apologeticsUnitExtras(unit: ApologeticsUnit) {
  return {
    trackTitle:
      APOLOGETICS_TRACKS.find((t) => t.id === unit.trackId)?.title ?? '',
    lecture: apologeticsLectureFor(unit.id) ?? null,
  }
}
