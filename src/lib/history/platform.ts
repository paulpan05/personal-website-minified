import { HISTORY_SECTIONS, HISTORY_UNITS, historyCounts } from '@/lib/history/content'
import type { HistoryUnit } from '@/lib/history/types'
/** Derived indexes: coverage matrix, accelerated closure, review pool.
 * Everything derives from unit data at call time. */
export function coverageMatrix(units: HistoryUnit[] = HISTORY_UNITS): Record<string, Record<string, number>> {
  const matrix: Record<string, Record<string, number>> = {}
  for (const s of HISTORY_SECTIONS) matrix[s.id] = {}
  for (const u of units) { matrix[u.sectionId][u.period.primary] = (matrix[u.sectionId][u.period.primary] ?? 0) + 1 }
  return matrix
}
export function acceleratedClosureErrors(units: HistoryUnit[] = HISTORY_UNITS): string[] {
  const byId = new Map(units.map(u=>[u.id,u])); const errors: string[] = []
  for (const u of units) { if (!u.accelerated) continue; for (const p of u.prerequisites) { const pre = byId.get(p); if (!pre) { if (!(u.prerequisiteWaivers??[]).includes(p)) errors.push(`${u.id}: accelerated prerequisite ${p} not published and not waived`); continue } if (!pre.accelerated && !(u.prerequisiteWaivers??[]).includes(p)) errors.push(`${u.id}: accelerated prerequisite ${p} is not accelerated and not waived with recap`) } }
  return errors
}
export function prerequisiteErrors(units: HistoryUnit[] = HISTORY_UNITS): string[] {
  const ids = new Set(units.map(u=>u.id)); const errors: string[] = []
  for (const u of units) for (const p of u.prerequisites) if (p===u.id) errors.push(`${u.id}: prerequisite is itself`)
  void ids; return errors
}
export function historyCardPool(units: HistoryUnit[] = HISTORY_UNITS) { return units.flatMap(u=>u.cards) }
export function derivedCountsCheck(): string[] {
  const c = historyCounts(); const errors: string[] = []
  if (c.units !== HISTORY_UNITS.length) errors.push('derived unit count mismatch')
  if (c.cards !== HISTORY_UNITS.reduce((n,u)=>n+u.cards.length,0)) errors.push('derived card count mismatch')
  if (c.plannedUnits !== HISTORY_SECTIONS.reduce((n,s)=>n+s.plannedUnits,0)) errors.push('planned count mismatch')
  return errors
}
export function nextUnits(unit: HistoryUnit, units: HistoryUnit[] = HISTORY_UNITS): HistoryUnit[] {
  return units.filter(u=>u.prerequisites.includes(unit.id))
}
