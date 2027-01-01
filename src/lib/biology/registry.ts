import { BIOLOGY_UNITS } from './data'
import {
  BIOLOGY_PATHS,
  BIOLOGY_SECTIONS,
  canonicalBiologySectionId,
  type BiologyPathDef,
} from './sections'
import type { BiologySectionDef, BiologyUnitRecord } from './types'

/**
 * Derived Biology registry: sections with their units, counts,
 * Normal/Accelerated plans, and paths — all computed from the
 * generated unit records, so new content flows in with no copy or
 * platform edits. Unknown section ids in content still render
 * (synthesized def, appended after the canonical eight) rather
 * than silently dropping units.
 */

export interface BiologySection extends BiologySectionDef {
  units: BiologyUnitRecord[]
  coreUnits: BiologyUnitRecord[]
  hours: number
  coreHours: number
}

function titleCase(id: string): string {
  return id
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
}

export const BIOLOGY_SECTION_LIST: BiologySection[] = (() => {
  const defs = [...BIOLOGY_SECTIONS]
  for (const unit of BIOLOGY_UNITS) {
    if (!defs.some((d) => d.id === unit.sectionId)) {
      defs.push({ id: unit.sectionId, title: titleCase(unit.sectionId), blurb: '' })
    }
  }
  return defs.map((def) => {
    const units = BIOLOGY_UNITS.filter((u) => u.sectionId === def.id)
    const coreUnits = units.filter((u) => u.core)
    return {
      ...def,
      units,
      coreUnits,
      hours: units.reduce((n, u) => n + u.hours, 0),
      coreHours: coreUnits.reduce((n, u) => n + u.hours, 0),
    }
  })
})()

export function biologySection(id: string): BiologySection | null {
  const canonical = canonicalBiologySectionId(id)
  return BIOLOGY_SECTION_LIST.find((s) => s.id === canonical) ?? null
}

export function biologyUnit(
  sectionId: string,
  unitId: string,
): BiologyUnitRecord | null {
  const section = biologySection(sectionId)
  return section?.units.find((u) => u.id === unitId) ?? null
}

export function biologyUnitById(unitId: string): BiologyUnitRecord | null {
  return BIOLOGY_UNITS.find((u) => u.id === unitId) ?? null
}

export const BIOLOGY_COUNTS = {
  sections: BIOLOGY_SECTION_LIST.filter((s) => s.units.length > 0).length,
  units: BIOLOGY_UNITS.length,
  coreUnits: BIOLOGY_UNITS.filter((u) => u.core).length,
  cards: BIOLOGY_UNITS.reduce((n, u) => n + u.cards.length, 0),
  quiz: BIOLOGY_UNITS.reduce((n, u) => n + u.quiz.length, 0),
  hours: BIOLOGY_UNITS.reduce((n, u) => n + u.hours, 0),
  coreHours: BIOLOGY_UNITS.filter((u) => u.core).reduce(
    (n, u) => n + u.hours,
    0,
  ),
}

/** Normal plan: every unit in section order. Accelerated: core only. */
export const BIOLOGY_PLANS = {
  normal: {
    label: 'Normal',
    units: BIOLOGY_SECTION_LIST.flatMap((s) => s.units),
    hours: BIOLOGY_COUNTS.hours,
  },
  accelerated: {
    label: 'Accelerated',
    units: BIOLOGY_SECTION_LIST.flatMap((s) => s.coreUnits),
    hours: BIOLOGY_COUNTS.coreHours,
  },
}

export interface BiologyPath extends BiologyPathDef {
  units: BiologyUnitRecord[]
  hours: number
}

export const BIOLOGY_PATH_LIST: BiologyPath[] = BIOLOGY_PATHS.map((def) => {
  const units =
    def.derive === 'core'
      ? BIOLOGY_PLANS.accelerated.units
      : def.derive === 'code'
        ? BIOLOGY_SECTION_LIST.flatMap((s) =>
            s.units.filter((u) => u.practice.code),
          )
        : def.sectionIds.flatMap(
            (id) => biologySection(id)?.units ?? [],
          )
  return { ...def, units, hours: units.reduce((n, u) => n + u.hours, 0) }
})

/** Next unit in section order, crossing into the next section. */
export function nextBiologyUnit(
  unit: BiologyUnitRecord,
): BiologyUnitRecord | null {
  const ordered = BIOLOGY_PLANS.normal.units
  const i = ordered.findIndex((u) => u.id === unit.id)
  return i >= 0 && i + 1 < ordered.length ? ordered[i + 1] : null
}

/**
 * Link base for a serving host: '' on biology hosts (hub at /),
 * '/biology' on dev/preview hosts where / is the homepage.
 */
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
