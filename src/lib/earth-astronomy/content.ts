import { loadContentObject, loadContentSection } from '../content-store'
import {
  EARTH_ASTRONOMY_CONTENT_PIN,
  EARTH_ASTRONOMY_UNIT_META,
} from './meta'
import type {
  EarthAstronomySource,
  EarthAstronomyUnit,
  EarthAstronomyUnitMeta,
  SectionDef,
  UnitSummary,
} from './types'

/**
 * Earth/Astronomy content access. Metadata (meta.ts) is imported
 * statically for hub/section/nav; full units live grouped by
 * section in `public/earth-astronomy-content/<section-id>.json`
 * (plus sources.json) and are loaded server-side through the
 * Workers static-assets binding (see src/lib/content-store.ts),
 * NOT imported: importing the ~5 MB corpus bundles it into the
 * single Worker script and broke the 65,536 KiB upload limit.
 * `run_worker_first` in wrangler.jsonc plus the scoped
 * middleware in src/middleware.ts (and the
 * /earth-astronomy-content/[...path] route) keep the raw corpus
 * from being served publicly; the ASSETS binding fetch still
 * reaches the files. A pinned section that fails to load throws
 * ContentUnavailableError — never render an empty unit. Never
 * import the loaders from a client component. Everything —
 * sections, plans, counts, hours — is derived from metadata at
 * module load; no count or section list is hand-maintained.
 */

export { EARTH_ASTRONOMY_CONTENT_PIN, EARTH_ASTRONOMY_UNIT_META }

/** Source data uses canonical `astronomy-*` section ids (gate-enforced);
 * this maps legacy `astro-*` route segments to the canonical form. */
export function normalizeSectionId(sectionId: string): string {
  return sectionId.replace(/^astro-/, 'astronomy-')
}

export function unitSectionId(unit: { sectionId: string }): string {
  return normalizeSectionId(unit.sectionId)
}

function deriveSections(): SectionDef[] {
  const byId = new Map<string, SectionDef>()
  for (const unit of EARTH_ASTRONOMY_UNIT_META) {
    const id = unit.sectionId
    let section = byId.get(id)
    if (!section) {
      section = {
        id,
        half: unit.half,
        letter: id.slice(id.lastIndexOf('-') + 1).toUpperCase(),
        title: unit.sectionTitle,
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

export function unitMetaById(
  id: string,
): EarthAstronomyUnitMeta | undefined {
  return EARTH_ASTRONOMY_UNIT_META.find((u) => u.id === id)
}

export function unitMetaBySlug(
  sectionId: string,
  slug: string,
): EarthAstronomyUnitMeta | undefined {
  return sectionById(sectionId)?.units.find((u) => u.slug === slug)
}

/** Next unit in curriculum order (registry order), if any. */
export function nextUnit(unit: {
  id: string
}): EarthAstronomyUnitMeta | undefined {
  const i = EARTH_ASTRONOMY_UNIT_META.findIndex((u) => u.id === unit.id)
  return i >= 0 ? EARTH_ASTRONOMY_UNIT_META[i + 1] : undefined
}

export function summarize(
  unit: EarthAstronomyUnit | EarthAstronomyUnitMeta,
): UnitSummary {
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
    cardCount: 'cardCount' in unit ? unit.cardCount : unit.cards.length,
    quizCount: 'quizCount' in unit ? unit.quizCount : unit.quiz.length,
  }
}

export interface PlanTotals {
  units: number
  hours: number
  cards: number
  quiz: number
}

function totals(units: EarthAstronomyUnitMeta[]): PlanTotals {
  return {
    units: units.length,
    hours: units.reduce((n, u) => n + u.hours, 0),
    cards: units.reduce((n, u) => n + u.cardCount, 0),
    quiz: units.reduce((n, u) => n + u.quizCount, 0),
  }
}

/** Normal plan = every unit; Accelerated = the flagged subset. */
export const NORMAL_PLAN = totals(EARTH_ASTRONOMY_UNIT_META)
export const ACCELERATED_UNITS = EARTH_ASTRONOMY_UNIT_META.filter(
  (u) => u.accelerated,
)
export const ACCELERATED_PLAN = totals(ACCELERATED_UNITS)

export function sectionTotals(section: SectionDef): PlanTotals {
  return totals(section.units)
}

export function halfTotals(half: 'earth' | 'astronomy'): PlanTotals {
  return totals(EARTH_ASTRONOMY_UNIT_META.filter((u) => u.half === half))
}

/** Format derived hours without a trailing `.0`. */
export function formatHours(hours: number): string {
  return Number.isInteger(hours) ? String(hours) : hours.toFixed(1)
}

/* ---- Server-side full-content loaders (static assets) ---- */

interface EarthAstronomySectionFile {
  sectionId: string
  units: EarthAstronomyUnit[]
}

export async function loadSectionUnits(
  sectionId: string,
): Promise<EarthAstronomyUnit[]> {
  const canonical = normalizeSectionId(sectionId)
  if (!EARTH_ASTRONOMY_CONTENT_PIN.sections[canonical]) return []
  const { units } = await loadContentSection<EarthAstronomySectionFile>(
    EARTH_ASTRONOMY_CONTENT_PIN,
    canonical,
  )
  return units
}

export async function loadUnitBySlug(
  sectionId: string,
  slug: string,
): Promise<EarthAstronomyUnit | undefined> {
  const meta = unitMetaBySlug(sectionId, slug)
  if (!meta) return undefined
  const units = await loadSectionUnits(meta.sectionId)
  return units.find((u) => u.slug === slug)
}

export async function loadUnitById(
  id: string,
): Promise<EarthAstronomyUnit | undefined> {
  const meta = unitMetaById(id)
  if (!meta) return undefined
  const units = await loadSectionUnits(meta.sectionId)
  return units.find((u) => u.id === id)
}

/** Every full unit in registry order; tests/gates only. */
export async function loadAllUnits(): Promise<EarthAstronomyUnit[]> {
  const perSection = await Promise.all(
    SECTIONS.map((s) => loadSectionUnits(s.id)),
  )
  const byId = new Map(perSection.flat().map((u) => [u.id, u]))
  return EARTH_ASTRONOMY_UNIT_META.map((meta) => byId.get(meta.id)!).filter(
    Boolean,
  )
}

export async function loadSources(): Promise<EarthAstronomySource[]> {
  const { sources } = await loadContentObject<{
    sources: EarthAstronomySource[]
  }>(EARTH_ASTRONOMY_CONTENT_PIN, 'sources.json')
  return sources
}

export function sourceCite(
  sources: EarthAstronomySource[],
  sourceId: string,
): string {
  return sources.find((s) => s.id === sourceId)?.cite ?? sourceId
}

export function hasSource(
  sources: EarthAstronomySource[],
  sourceId: string,
): boolean {
  return sources.some((s) => s.id === sourceId)
}
