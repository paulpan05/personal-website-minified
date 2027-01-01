import { loadContentSection } from '../content-store'
import {
  HISTORY_SECTIONS,
  HISTORY_UNIT_SUMMARIES,
  historyUnitSummary,
} from './content'
import { HISTORY_CONTENT_PIN } from './meta'
import type { HistorySectionId, HistoryUnit } from './types'

/**
 * Full History unit content, loaded server-side one section at
 * a time from public/history-content/ through the Workers
 * static-assets binding (see src/lib/content-store.ts), NOT
 * imported: importing the typed unit modules bundles ~6 MB of
 * corpus into the Worker script and broke the 65,536 KiB
 * upload limit. Metadata stays synchronous in content.ts
 * (meta.ts); the content pin there is generated with the
 * section files. `run_worker_first` in wrangler.jsonc plus the
 * scoped middleware in src/middleware.ts (and the
 * /history-content/[...path] route) keep the raw corpus from
 * being served publicly; the ASSETS binding fetch still
 * reaches the files. A pinned section that fails to load
 * throws ContentUnavailableError — never render an empty unit.
 * Never import this from a client component.
 */

interface HistorySectionFile {
  sectionId: HistorySectionId
  units: HistoryUnit[]
}

export async function loadHistorySectionUnits(
  sectionId: HistorySectionId,
): Promise<HistoryUnit[]> {
  if (!HISTORY_CONTENT_PIN.sections[sectionId]) return []
  const { units } = await loadContentSection<HistorySectionFile>(
    HISTORY_CONTENT_PIN,
    sectionId,
  )
  return units
}

export async function loadHistoryUnit(
  id: string,
): Promise<HistoryUnit | null> {
  const summary = historyUnitSummary(id)
  if (!summary) return null
  const units = await loadHistorySectionUnits(summary.sectionId)
  return units.find((u) => u.id === id) ?? null
}

/** All full units in registry order — gates/tests/rubrics only. */
export async function loadAllHistoryUnits(): Promise<HistoryUnit[]> {
  const perSection = await Promise.all(
    HISTORY_SECTIONS.map((s) => loadHistorySectionUnits(s.id)),
  )
  const byId = new Map(perSection.flat().map((u) => [u.id, u]))
  return HISTORY_UNIT_SUMMARIES.map((summary) => byId.get(summary.id)!)
}
