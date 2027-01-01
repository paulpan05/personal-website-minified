import { HISTORY_SECTIONS, HISTORY_UNIT_SUMMARIES, historyCounts } from '@/lib/history/content'
import type { HistoryUnit, HistoryUnitMeta } from '@/lib/history/types'
/** Derived indexes: coverage matrix, accelerated closure, review pool.
 * Everything derives from unit data at call time. */
export function coverageMatrix(units: HistoryUnit[]): Record<string, Record<string, number>> {
  const matrix: Record<string, Record<string, number>> = {}
  for (const s of HISTORY_SECTIONS) matrix[s.id] = {}
  for (const u of units) { matrix[u.sectionId][u.period.primary] = (matrix[u.sectionId][u.period.primary] ?? 0) + 1 }
  return matrix
}
export function acceleratedClosureErrors(units: HistoryUnit[]): string[] {
  const byId = new Map(units.map(u=>[u.id,u])); const errors: string[] = []
  for (const u of units) { if (!u.accelerated) continue; for (const p of u.prerequisites) { const pre = byId.get(p); if (!pre) { if (!(u.prerequisiteWaivers??[]).includes(p)) errors.push(`${u.id}: accelerated prerequisite ${p} not published and not waived`); continue } if (!pre.accelerated && !(u.prerequisiteWaivers??[]).includes(p)) errors.push(`${u.id}: accelerated prerequisite ${p} is not accelerated and not waived with recap`) } }
  return errors
}
export function prerequisiteErrors(units: HistoryUnit[]): string[] {
  const ids = new Set(units.map(u=>u.id)); const errors: string[] = []
  for (const u of units) for (const p of u.prerequisites) if (p===u.id) errors.push(`${u.id}: prerequisite is itself`)
  void ids; return errors
}
export function historyCardPool(units: HistoryUnit[]) { return units.flatMap(u=>u.cards) }
/** Metadata-registry counts must agree with the loaded corpus. */
export function derivedCountsCheck(units: HistoryUnit[]): string[] {
  const c = historyCounts(); const errors: string[] = []
  if (c.units !== units.length) errors.push('derived unit count mismatch')
  if (c.cards !== units.reduce((n,u)=>n+u.cards.length,0)) errors.push('derived card count mismatch')
  if (c.plannedUnits !== HISTORY_SECTIONS.reduce((n,s)=>n+s.plannedUnits,0)) errors.push('planned count mismatch')
  return errors
}
export function nextUnits(
  unit: { id: string },
  units: HistoryUnitMeta[] = HISTORY_UNIT_SUMMARIES,
): HistoryUnitMeta[] {
  return units.filter(u=>u.prerequisites.includes(unit.id))
}
