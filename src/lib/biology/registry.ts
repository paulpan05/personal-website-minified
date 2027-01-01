import { BIOLOGY_UNIT_META } from './meta'
import {
  BIOLOGY_PATHS,
  BIOLOGY_SECTIONS,
  canonicalBiologySectionId,
  type BiologyPathDef,
} from './sections'
import type {
  BiologyHomeData,
  BiologySectionData,
  BiologySectionDef,
  BiologyUnitMeta,
  BiologyUnitNav,
  BiologyUnitRecord,
  BiologyUnitSummary,
} from './types'

/**
 * Derived Biology registry over unit METADATA only: sections,
 * counts, plans, paths. Full unit content loads server-side per
 * section (unit-data.ts) — importing this module must never pull
 * the corpus into a client bundle (that duplication, plus lecture
 * narration in shipped data, pushed the single Worker past
 * Cloudflare's 64 MiB limit). Unknown section ids in content
 * still render (synthesized def, appended after the canonical
 * eight) rather than silently dropping units.
 */

import { BIOLOGY_SAMPLE_FIXTURE } from './meta'

export { BIOLOGY_SAMPLE_FIXTURE }

export interface BiologySection extends BiologySectionDef {
  units: BiologyUnitMeta[]
  coreUnits: BiologyUnitMeta[]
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
  for (const unit of BIOLOGY_UNIT_META) {
    if (!defs.some((d) => d.id === unit.sectionId)) {
      defs.push({ id: unit.sectionId, title: titleCase(unit.sectionId), blurb: '' })
    }
  }
  return defs.map((def) => {
    const units = BIOLOGY_UNIT_META.filter((u) => u.sectionId === def.id)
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

export function biologyUnitMeta(
  sectionId: string,
  unitId: string,
): BiologyUnitMeta | null {
  const section = biologySection(sectionId)
  return section?.units.find((u) => u.id === unitId) ?? null
}

export function biologyUnitById(unitId: string): BiologyUnitMeta | null {
  return BIOLOGY_UNIT_META.find((u) => u.id === unitId) ?? null
}

export const BIOLOGY_COUNTS = {
  sections: BIOLOGY_SECTION_LIST.filter((s) => s.units.length > 0).length,
  units: BIOLOGY_UNIT_META.length,
  coreUnits: BIOLOGY_UNIT_META.filter((u) => u.core).length,
  cards: BIOLOGY_UNIT_META.reduce((n, u) => n + u.cards, 0),
  quiz: BIOLOGY_UNIT_META.reduce((n, u) => n + u.quiz, 0),
  hours: BIOLOGY_UNIT_META.reduce((n, u) => n + u.hours, 0),
  coreHours: BIOLOGY_UNIT_META.filter((u) => u.core).reduce(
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
  units: BiologyUnitMeta[]
  hours: number
}

export const BIOLOGY_PATH_LIST: BiologyPath[] = BIOLOGY_PATHS.map((def) => {
  const units =
    def.derive === 'core'
      ? BIOLOGY_PLANS.accelerated.units
      : def.derive === 'code'
        ? BIOLOGY_SECTION_LIST.flatMap((s) => s.units.filter((u) => u.hasCode))
        : def.sectionIds.flatMap((id) => biologySection(id)?.units ?? [])
  return { ...def, units, hours: units.reduce((n, u) => n + u.hours, 0) }
})

/** Next unit in section order, crossing into the next section. */
export function nextBiologyUnit(unit: {
  id: string
}): BiologyUnitMeta | null {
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
  unit: Pick<BiologyUnitMeta, 'sectionId' | 'id'>,
): string {
  return `${biologySectionHref(base, unit.sectionId)}/${unit.id}`
}

/* ---- Server-side view models for client components ----
 * Pages build these summaries and pass them as props so client
 * components never import this registry (bundle dedupe). */

export function biologyUnitSummary(
  unit: BiologyUnitMeta,
): BiologyUnitSummary {
  return {
    id: unit.id,
    sectionId: unit.sectionId,
    title: unit.title,
    summary: unit.summary,
    hours: unit.hours,
    core: unit.core,
  }
}

export function biologyHomeData(): BiologyHomeData {
  return {
    counts: {
      units: BIOLOGY_COUNTS.units,
      sections: BIOLOGY_COUNTS.sections,
      cards: BIOLOGY_COUNTS.cards,
      quiz: BIOLOGY_COUNTS.quiz,
    },
    sampleFixture: BIOLOGY_SAMPLE_FIXTURE,
    plans: {
      normal: {
        label: BIOLOGY_PLANS.normal.label,
        hours: BIOLOGY_PLANS.normal.hours,
        unitCount: BIOLOGY_PLANS.normal.units.length,
      },
      accelerated: {
        label: BIOLOGY_PLANS.accelerated.label,
        hours: BIOLOGY_PLANS.accelerated.hours,
        unitCount: BIOLOGY_PLANS.accelerated.units.length,
      },
    },
    planUnits: BIOLOGY_PLANS.normal.units.map(biologyUnitSummary),
    sections: BIOLOGY_SECTION_LIST.filter((s) => s.units.length > 0).map(
      (s) => ({
        id: s.id,
        title: s.title,
        blurb: s.blurb,
        unitCount: s.units.length,
        coreCount: s.coreUnits.length,
        hours: s.hours,
        coreHours: s.coreHours,
      }),
    ),
    paths: BIOLOGY_PATH_LIST.filter((p) => p.units.length > 0).map((p) => ({
      id: p.id,
      title: p.title,
      blurb: p.blurb,
      unitCount: p.units.length,
      hours: p.hours,
      firstUnit: p.units[0] ? biologyUnitSummary(p.units[0]) : null,
    })),
  }
}

export function biologySectionData(
  section: BiologySection,
): BiologySectionData {
  return {
    id: section.id,
    title: section.title,
    blurb: section.blurb,
    unitCount: section.units.length,
    coreCount: section.coreUnits.length,
    hours: section.hours,
    coreHours: section.coreHours,
    units: section.units.map(biologyUnitSummary),
  }
}

export function biologyUnitNav(
  unit: Pick<BiologyUnitRecord, 'id' | 'sectionId' | 'prerequisites'>,
): BiologyUnitNav {
  const section = BIOLOGY_SECTION_LIST.find((s) => s.id === unit.sectionId)
  const next = nextBiologyUnit(unit)
  return {
    section: section ? { id: section.id, title: section.title } : null,
    next: next ? biologyUnitSummary(next) : null,
    prerequisites: unit.prerequisites.map((id) => {
      const target = biologyUnitById(id)
      return {
        id,
        title: target?.title ?? null,
        sectionId: target?.sectionId ?? null,
      }
    }),
  }
}
