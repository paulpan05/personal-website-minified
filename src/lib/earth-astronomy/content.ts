import sourcesJson from './sources.json'
import { EARTH_ASTRONOMY_UNITS } from './units-index'
import type {
  EarthAstronomySource,
  EarthAstronomyUnit,
  SectionDef,
  UnitSummary,
} from './types'

/**
 * Earth/Astronomy content registry. Everything — sections, plans,
 * counts, hours — is derived from the unit JSON at module load; no
 * count or section list is hand-maintained. Server-side only (the
 * full content set is several MB); client components get summaries
 * or one unit via props.
 */

export const UNITS: EarthAstronomyUnit[] = EARTH_ASTRONOMY_UNITS

export const SOURCES = sourcesJson as EarthAstronomySource[]

const SOURCE_BY_ID = new Map(SOURCES.map((s) => [s.id, s]))

export function sourceCite(sourceId: string): string {
  return SOURCE_BY_ID.get(sourceId)?.cite ?? sourceId
}

export function hasSource(sourceId: string): boolean {
  return SOURCE_BY_ID.has(sourceId)
}

/** Source data uses canonical `astronomy-*` section ids (gate-enforced);
 * this maps legacy `astro-*` route segments to the canonical form. */
export function normalizeSectionId(sectionId: string): string {
  return sectionId.replace(/^astro-/, 'astronomy-')
}

export function unitSectionId(unit: EarthAstronomyUnit): string {
  return normalizeSectionId(unit.sectionId)
}

/** Strip a leading section-letter prefix ("A. ", "D ") from a title. */
function cleanSectionTitle(title: string): string {
  return title.replace(/^[A-Z][.)]?\s+/, '').trim()
}

function deriveSections(): SectionDef[] {
  const byId = new Map<string, SectionDef>()
  for (const unit of UNITS) {
    const id = unitSectionId(unit)
    let section = byId.get(id)
    if (!section) {
      section = {
        id,
        half: unit.half,
        letter: id.slice(id.lastIndexOf('-') + 1).toUpperCase(),
        title: cleanSectionTitle(unit.sectionTitle),
        units: [],
      }
      byId.set(id, section)
    }
    section.units.push(unit)
  }
  // Registry order: Earth sections then Astronomy, letter order —
  // derived from the ids themselves, not a hand-written list.
  return [...byId.values()].sort((a, b) =>
    a.half === b.half
      ? a.letter.localeCompare(b.letter)
      : a.half === 'earth'
        ? -1
        : 1,
  )
}

export const SECTIONS: SectionDef[] = deriveSections()

export const EARTH_SECTIONS = SECTIONS.filter((s) => s.half === 'earth')
export const ASTRONOMY_SECTIONS = SECTIONS.filter(
  (s) => s.half === 'astronomy',
)

export function sectionById(id: string): SectionDef | undefined {
  return SECTIONS.find((s) => s.id === normalizeSectionId(id))
}

const UNIT_BY_ID = new Map(UNITS.map((u) => [u.id, u]))

export function unitById(id: string): EarthAstronomyUnit | undefined {
  return UNIT_BY_ID.get(id)
}

export function unitBySlug(
  sectionId: string,
  slug: string,
): EarthAstronomyUnit | undefined {
  return sectionById(sectionId)?.units.find((u) => u.slug === slug)
}

/** Next unit in curriculum order (registry order), if any. */
export function nextUnit(
  unit: EarthAstronomyUnit,
): EarthAstronomyUnit | undefined {
  const i = UNITS.findIndex((u) => u.id === unit.id)
  return i >= 0 ? UNITS[i + 1] : undefined
}

export function summarize(unit: EarthAstronomyUnit): UnitSummary {
  return {
    id: unit.id,
    slug: unit.slug,
    title: unit.title,
    half: unit.half,
    sectionId: unitSectionId(unit),
    accelerated: unit.accelerated,
    hours: unit.hours,
    question: unit.question,
    summary: unit.summary,
    cardCount: unit.cards.length,
    quizCount: unit.quiz.length,
  }
}

export interface PlanTotals {
  units: number
  hours: number
  cards: number
  quiz: number
}

function totals(units: EarthAstronomyUnit[]): PlanTotals {
  return {
    units: units.length,
    hours: units.reduce((n, u) => n + u.hours, 0),
    cards: units.reduce((n, u) => n + u.cards.length, 0),
    quiz: units.reduce((n, u) => n + u.quiz.length, 0),
  }
}

/** Normal plan = every unit; Accelerated = the flagged subset. */
export const NORMAL_PLAN = totals(UNITS)
export const ACCELERATED_UNITS = UNITS.filter((u) => u.accelerated)
export const ACCELERATED_PLAN = totals(ACCELERATED_UNITS)

export function sectionTotals(section: SectionDef): PlanTotals {
  return totals(section.units)
}

export function halfTotals(half: 'earth' | 'astronomy'): PlanTotals {
  return totals(UNITS.filter((u) => u.half === half))
}

/** Format derived hours without a trailing `.0`. */
export function formatHours(hours: number): string {
  return Number.isInteger(hours) ? String(hours) : hours.toFixed(1)
}
