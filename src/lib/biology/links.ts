import type { BiologyUnitRecord } from './types'

/** Pure link helpers, safe for client components (no content
 * imports — see BiologyUnitSummary in types.ts). */
export function biologyHomeHref(isBiologyHost: boolean): string {
  return isBiologyHost ? '/' : '/biology'
}

export function biologySectionHref(base: string, sectionId: string): string {
  return base === '/' ? `/${sectionId}` : `${base}/${sectionId}`
}

export function biologyUnitHref(
  base: string,
  unit: Pick<BiologyUnitRecord, 'sectionId' | 'id'>,
): string {
  return `${biologySectionHref(base, unit.sectionId)}/${unit.id}`
}
