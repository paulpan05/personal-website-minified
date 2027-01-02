import {
  APOLOGETICS_TRACKS,
  APOLOGETICS_UNIT_META,
  loadApologeticsBsb,
  loadApologeticsUnits,
  type ApologeticsBsbData,
} from '@/lib/apologetics/content'
import {
  glossaryByTerm,
  loadApologeticsGlossary,
  type GlossaryTerm,
} from '@/lib/apologetics/glossary'
import {
  apologeticsLectureFor,
  type ApologeticsLectureEntry,
} from '@/lib/apologetics/lecture'
import {
  START_HERE,
  apologeticsCardPool,
  objectionIndex,
  type ObjectionIndexEntry,
} from '@/lib/apologetics/platform'
import { entryText, glossaryTermsUsed } from '@/lib/apologetics/readability'
import type {
  ApologeticsHomeData,
  ApologeticsReviewData,
  ApologeticsUnit,
} from '@/lib/apologetics/types'

/**
 * Server-side view models for Apologetics client components.
 * Pages build these and pass them as props so ApologeticsApp
 * never imports the full content modules (Worker bundle
 * duplication — see ApologeticsUnitSummary in types.ts). Home
 * derives from metadata only; review/objections load the full
 * corpus server-side from static assets.
 */

export async function apologeticsHomeData(): Promise<ApologeticsHomeData> {
  const glossary = await loadApologeticsGlossary()
  return {
    counts: {
      units: APOLOGETICS_UNIT_META.length,
      cards: APOLOGETICS_UNIT_META.reduce((n, u) => n + u.cards, 0),
      quiz: APOLOGETICS_UNIT_META.reduce((n, u) => n + u.quiz, 0),
      prompts: APOLOGETICS_UNIT_META.reduce((n, u) => n + u.prompts, 0),
    },
    objectionCount: APOLOGETICS_UNIT_META.reduce(
      (n, u) => n + u.objections,
      0,
    ),
    startHere: START_HERE.flatMap((step) => {
      const unit = APOLOGETICS_UNIT_META.find((u) => u.id === step.unitId)
      if (!unit) return []
      return [
        {
          unitId: step.unitId,
          note: step.note,
          title: unit.title,
          readingMinutes: unit.readingMinutes,
        },
      ]
    }),
    tracks: APOLOGETICS_TRACKS.map((track) => ({
      id: track.id,
      title: track.title,
      summary: track.summary,
      plannedTopics: track.plannedTopics,
      units: APOLOGETICS_UNIT_META.filter((u) => u.trackId === track.id).map(
        (u) => ({ id: u.id, title: u.title, summary: u.summary }),
      ),
    })),
    cardIds: APOLOGETICS_UNIT_META.flatMap((u) => u.cardIds),
    glossary,
  }
}

/** BSB subset for exactly the locators cited in `items`. */
export function bsbSubset(
  data: ApologeticsBsbData,
  items: readonly unknown[],
): ApologeticsBsbData {
  const locators: Record<string, string[]> = {}
  const verses: Record<string, string | null> = {}
  const walk = (value: unknown) => {
    if (Array.isArray(value)) return value.forEach(walk)
    if (!value || typeof value !== 'object') return
    const record = value as Record<string, unknown>
    if (record.sourceId === 'bsb' && typeof record.locator === 'string') {
      const refs = data.locators[record.locator]
      if (refs) {
        locators[record.locator] = refs
        for (const ref of refs) verses[ref] = data.verses[ref] ?? null
      }
    }
    Object.values(record).forEach(walk)
  }
  items.forEach(walk)
  return { meta: data.meta, verses, locators }
}

export async function apologeticsReviewData(): Promise<ApologeticsReviewData> {
  const units = await loadApologeticsUnits()
  const cards = apologeticsCardPool(units)
  return {
    cards,
    unitTitles: units.map((u) => ({ id: u.id, title: u.title })),
    unitCount: units.length,
    bsb: bsbSubset(await loadApologeticsBsb(), cards),
  }
}

export async function apologeticsObjectionData(): Promise<{
  index: ObjectionIndexEntry[]
  unitCount: number
}> {
  const units = await loadApologeticsUnits()
  return {
    index: objectionIndex(units),
    unitCount: units.length,
  }
}

export interface ApologeticsUnitExtras {
  trackTitle: string
  lecture: ApologeticsLectureEntry | null
  glossaryTerms: GlossaryTerm[]
  bsb: ApologeticsBsbData
}

export async function apologeticsUnitExtras(
  unit: ApologeticsUnit,
): Promise<ApologeticsUnitExtras> {
  const [lecture, glossary, bsb] = await Promise.all([
    apologeticsLectureFor(unit.id),
    loadApologeticsGlossary(),
    loadApologeticsBsb(),
  ])
  const byTerm = glossaryByTerm(glossary)
  const glossaryTerms = unit.entry
    ? glossaryTermsUsed(entryText(unit.entry), unit.id, glossary)
        .map((term) => byTerm.get(term.toLowerCase()))
        .filter((t): t is GlossaryTerm => Boolean(t))
    : []
  return {
    trackTitle:
      APOLOGETICS_TRACKS.find((t) => t.id === unit.trackId)?.title ?? '',
    lecture: lecture ?? null,
    glossaryTerms,
    bsb: bsbSubset(bsb, [unit]),
  }
}

/** BSB subset for a unit's cards/quiz pages. */
export async function apologeticsUnitBsb(
  unit: ApologeticsUnit,
): Promise<ApologeticsBsbData> {
  return bsbSubset(await loadApologeticsBsb(), [unit])
}
