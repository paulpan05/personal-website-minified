import {
  HISTORY_PATHS,
  HISTORY_SECTIONS,
  HISTORY_UNIT_SUMMARIES,
  historyCounts,
  historyPathUnits,
  historySection,
  historyUnitSummary,
} from '@/lib/history/content'
import { nextUnits } from '@/lib/history/platform'
import { loadAllHistoryUnits } from '@/lib/history/unit-data'
import type {
  HistoryHomeData,
  HistoryReviewData,
  HistoryUnit,
  HistoryUnitMeta,
  HistoryUnitNav,
  HistoryUnitSummary,
} from '@/lib/history/types'

/**
 * Server-side view models for History client components. Pages
 * build these and pass them as props so HistoryApp never imports
 * the full content modules (Worker bundle duplication — see
 * HistoryUnitSummary in types.ts). Home/nav derive from the
 * metadata registry; review loads the card pool from the
 * externalized corpus.
 */

export function historyUnitSummaryView(
  unit: HistoryUnitMeta,
): HistoryUnitSummary {
  return {
    id: unit.id,
    title: unit.title,
    summary: unit.summary,
    question: unit.question,
    sectionId: unit.sectionId,
    sectionTitle: historySection(unit.sectionId).title,
    dateRange: unit.dateRange,
    hours: unit.hours,
    accelerated: unit.accelerated,
  }
}

export function historyHomeData(): HistoryHomeData {
  return {
    counts: historyCounts(),
    paths: HISTORY_PATHS.map((p) => ({
      ...p,
      normal: historyPathUnits(p.id, 'normal').map(historyUnitSummaryView),
    })),
    sections: HISTORY_SECTIONS.map((section) => ({
      ...section,
      units: HISTORY_UNIT_SUMMARIES.filter(
        (u) => u.sectionId === section.id,
      ).map(historyUnitSummaryView),
    })),
  }
}

export function historyUnitNav(unit: HistoryUnit): HistoryUnitNav {
  return {
    sectionTitle: historySection(unit.sectionId).title,
    prerequisites: unit.prerequisites
      .map((id) => historyUnitSummary(id))
      .filter(Boolean)
      .map((u) => ({ id: u!.id, title: u!.title })),
    next: nextUnits(unit).map((u) => ({ id: u.id, title: u.title })),
  }
}

export async function historyReviewData(): Promise<HistoryReviewData> {
  const units = await loadAllHistoryUnits()
  return {
    cards: units.flatMap((u) => u.cards),
    unitTitles: HISTORY_UNIT_SUMMARIES.map((u) => ({
      id: u.id,
      title: u.title,
    })),
    unitCount: HISTORY_UNIT_SUMMARIES.length,
  }
}
