import {
  HISTORY_PATHS,
  HISTORY_SECTIONS,
  HISTORY_UNITS,
  historyCounts,
  historyPathUnits,
  historySection,
} from '@/lib/history/content'
import { historyCardPool, nextUnits } from '@/lib/history/platform'
import type {
  HistoryHomeData,
  HistoryReviewData,
  HistoryUnit,
  HistoryUnitNav,
  HistoryUnitSummary,
} from '@/lib/history/types'

/**
 * Server-side view models for History client components. Pages
 * build these and pass them as props so HistoryApp never imports
 * the full content modules (Worker bundle duplication — see
 * HistoryUnitSummary in types.ts).
 */

export function historyUnitSummary(unit: HistoryUnit): HistoryUnitSummary {
  return {
    id: unit.id,
    title: unit.title,
    summary: unit.summary,
    question: unit.question,
    sectionId: unit.sectionId,
    sectionTitle: historySection(unit.sectionId).title,
    dateRange: unit.period.dateRange,
    hours: unit.hours,
    accelerated: unit.accelerated,
  }
}

export function historyHomeData(): HistoryHomeData {
  return {
    counts: historyCounts(),
    paths: HISTORY_PATHS.map((p) => ({
      ...p,
      normal: historyPathUnits(p.id, 'normal').map(historyUnitSummary),
    })),
    sections: HISTORY_SECTIONS.map((section) => ({
      ...section,
      units: HISTORY_UNITS.filter((u) => u.sectionId === section.id).map(
        historyUnitSummary,
      ),
    })),
  }
}

export function historyUnitNav(unit: HistoryUnit): HistoryUnitNav {
  return {
    sectionTitle: historySection(unit.sectionId).title,
    prerequisites: unit.prerequisites
      .map((id) => HISTORY_UNITS.find((u) => u.id === id))
      .filter(Boolean)
      .map((u) => ({ id: u!.id, title: u!.title })),
    next: nextUnits(unit).map((u) => ({ id: u.id, title: u.title })),
  }
}

export function historyReviewData(): HistoryReviewData {
  return {
    cards: historyCardPool(),
    unitTitles: HISTORY_UNITS.map((u) => ({ id: u.id, title: u.title })),
    unitCount: HISTORY_UNITS.length,
  }
}
