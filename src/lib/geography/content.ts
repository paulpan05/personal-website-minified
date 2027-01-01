import { SECTION_FILES } from './content/index'
import type {
  GeographySection,
  GeographyUnit,
} from './types'

/**
 * Geography content registry. Section JSON files land in
 * src/lib/geography/content/ via scripts/geography-sync-content.mjs
 * (copied + validated from the writers' content directory); the
 * generated index.ts lists them. Until Wave A content syncs, the
 * index points at the platform fixture so every route and gate
 * runs end to end. All counts, plans, and navigation derive from
 * this registry at render — nothing is hard-coded.
 *
 * Normalization tolerates the small field variants writers use
 * (heading/title, body/text/paragraphs, answerIndex/answer,
 * code as string/object/null) so a content wave does not need a
 * platform edit to land.
 */

type Raw = Record<string, unknown>

const str = (v: unknown): string => (typeof v === 'string' ? v : '')
const num = (v: unknown, fallback = 0): number =>
  typeof v === 'number' && Number.isFinite(v) ? v : fallback
const arr = (v: unknown): Raw[] =>
  Array.isArray(v) ? (v as Raw[]) : []
const strArr = (v: unknown): string[] =>
  Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []
const strRecord = (v: unknown): Record<string, string> =>
  v && typeof v === 'object' && !Array.isArray(v)
    ? Object.fromEntries(
        Object.entries(v as Raw).filter(
          (entry): entry is [string, string] =>
            typeof entry[1] === 'string' && entry[1].trim() !== '',
        ),
      )
    : {}

function bodyText(v: unknown): string {
  if (typeof v === 'string') return v
  if (Array.isArray(v)) return v.filter((x) => typeof x === 'string').join('\n\n')
  return ''
}

function normalizeUnit(raw: Raw, sectionSlug: string, index: number): GeographyUnit {
  const codeRaw = raw.code
  const code =
    typeof codeRaw === 'string' && codeRaw.trim()
      ? { language: 'python', code: codeRaw }
      : codeRaw && typeof codeRaw === 'object'
        ? {
            language: str((codeRaw as Raw).language) || 'python',
            code: str((codeRaw as Raw).code) || str((codeRaw as Raw).snippet),
          }
        : null
  return {
    id: str(raw.id),
    title: str(raw.title),
    section: str(raw.section) || sectionSlug,
    order: num(raw.order, index + 1),
    accelerated: raw.accelerated === true,
    hoursNormal: num(raw.hoursNormal, 1),
    hoursAccelerated: num(raw.hoursAccelerated, num(raw.hoursNormal, 1)),
    entry: bodyText(raw.entry),
    study: arr(raw.study).map((s) => ({
      heading: str(s.heading) || str(s.title),
      body: bodyText(s.body ?? s.text ?? s.paragraphs),
      sourceRefs: strArr(s.sourceRefs),
      synthesis: str(s.synthesis) || undefined,
    })),
    concepts: arr(raw.concepts).map((c) => ({
      term: str(c.term),
      definition: str(c.definition),
    })),
    maps: arr(raw.maps).map((m) => ({
      id: str(m.id),
      title: str(m.title),
      kind: str(m.kind) || 'locator',
      dataSource: str(m.dataSource),
      license: str(m.license),
      attribution: str(m.attribution),
      projection: str(m.projection),
      normalization: str(m.normalization),
      classBreaks: str(m.classBreaks),
      claim: str(m.claim),
      highlightRegions: strArr(m.highlightRegions),
      pointMarkers: strArr(m.pointMarkers),
      // Writers use displayNames (8 maps) or
      // highlightDisplayNames (100 maps); merge both, with the
      // shorter name winning on a duplicate key.
      displayNames: {
        ...strRecord(m.highlightDisplayNames),
        ...strRecord(m.displayNames),
      },
      altText: str(m.altText) || undefined,
      // boundaryPolicy is the same note under its other name.
      boundaryNote: str(m.boundaryNote) || str(m.boundaryPolicy) || undefined,
      accessibility: str(m.accessibility) || undefined,
      chartNote: str(m.chartNote) || undefined,
      chartData: arr(m.chartData)
        .map((d) => ({
          label: str(d.label),
          value: num(d.value),
          unit: str(d.unit) || undefined,
          sourceRef: str(d.sourceRef) || undefined,
        }))
        .filter((d) => d.label),
      sourceRefs: [...strArr(m.sourceRefs), ...(str(m.sourceRef) ? [str(m.sourceRef)] : [])],
    })),
    cards: arr(raw.cards).map((c) => ({
      front: str(c.front),
      back: str(c.back),
      sourceRefs: strArr(c.sourceRefs),
      synthesis: str(c.synthesis) || undefined,
    })),
    quiz: arr(raw.quiz).map((q) => ({
      question: str(q.question),
      options: strArr(q.options),
      answerIndex: num(q.answerIndex ?? q.answer, -1),
      explanation: str(q.explanation),
      claimRef: str(q.claimRef) || undefined,
      mapRef: str(q.mapRef) || undefined,
      sourceRefs: strArr(q.sourceRefs),
      synthesis: str(q.synthesis) || undefined,
    })),
    practice: arr(raw.practice).map((p, i) => ({
      id: str(p.id) || `practice-${i + 1}`,
      prompt: str(p.prompt),
      kind: str(p.kind) || 'rubric',
      checkerSpec:
        p.checkerSpec && typeof p.checkerSpec === 'object'
          ? {
              expected:
                (p.checkerSpec as Raw).expected as string | number,
              tolerance:
                num((p.checkerSpec as Raw).tolerance, 0) ||
                (typeof (p.checkerSpec as Raw).expected === 'number'
                  ? Math.abs((p.checkerSpec as Raw).expected as number) *
                    (num((p.checkerSpec as Raw).tolerancePct, 0) / 100)
                  : 0),
              unit: str((p.checkerSpec as Raw).unit) || undefined,
              hint: str((p.checkerSpec as Raw).hint) || undefined,
            }
          : undefined,
      rubric: str(p.rubric) || undefined,
      modelAnswer: str(p.modelAnswer) || undefined,
      sourceRefs: strArr(p.sourceRefs),
      synthesis: str(p.synthesis) || undefined,
    })),
    code: code && code.code ? code : null,
    codeReason:
      str(raw.codeReason) ||
      (codeRaw && typeof codeRaw === 'object'
        ? str((codeRaw as Raw).reason)
        : '') ||
      undefined,
    sources: arr(raw.sources).map((s) => ({
      id: str(s.id),
      citation: str(s.citation),
      locator: str(s.locator) || undefined,
      vintage: str(s.vintage) || undefined,
      url: str(s.url) || undefined,
    })),
    lecture: (raw.lecture as GeographyUnit['lecture']) ?? undefined,
    prerequisites: strArr(raw.prerequisites),
    next: strArr(raw.next),
  }
}

function normalizeSection(file: unknown, index: number): GeographySection {
  const raw = (file ?? {}) as Raw
  const meta = (
    raw.section && typeof raw.section === 'object' ? raw.section : raw
  ) as Raw
  const slug = str(meta.slug) || str(raw.slug) || `section-${index + 1}`
  const unitsRaw = Array.isArray(raw.units)
    ? (raw.units as Raw[])
    : Array.isArray(file)
      ? (file as Raw[])
      : []
  return {
    slug,
    title: str(meta.title) || slug,
    order: num(meta.order, index + 1),
    block: str(meta.block) || undefined,
    summary: str(meta.summary) || str(meta.description),
    units: unitsRaw
      .map((u, i) => normalizeUnit(u, slug, i))
      .filter((u) => u.id && u.title)
      .sort((a, b) => a.order - b.order),
  }
}

export const GEOGRAPHY_SECTIONS: GeographySection[] = SECTION_FILES.map(
  normalizeSection,
)
  .filter((s) => s.units.length > 0)
  .sort((a, b) => a.order - b.order)

export const GEOGRAPHY_UNITS: GeographyUnit[] = GEOGRAPHY_SECTIONS.flatMap(
  (s) => s.units,
)

export function geographySection(slug: string): GeographySection | undefined {
  return GEOGRAPHY_SECTIONS.find((s) => s.slug === slug)
}

export function geographyUnit(
  sectionSlug: string,
  unitId: string,
): GeographyUnit | undefined {
  return geographySection(sectionSlug)?.units.find((u) => u.id === unitId)
}

export function geographyUnitById(id: string): GeographyUnit | undefined {
  return GEOGRAPHY_UNITS.find((u) => u.id === id)
}

/** Canonical unit route on every serving host (see hosts.ts). */
export function geographyUnitHref(unit: GeographyUnit): string {
  return `/geography/${unit.section}/${unit.id}`
}

export function geographySectionHref(section: GeographySection): string {
  return `/geography/${section.slug}`
}

export interface GeographyCounts {
  sections: number
  units: number
  acceleratedUnits: number
  cards: number
  quiz: number
  practice: number
  maps: number
  hoursNormal: number
  hoursAccelerated: number
}

export function geographyCounts(
  units: GeographyUnit[] = GEOGRAPHY_UNITS,
): GeographyCounts {
  const round1 = (n: number) => Math.round(n * 10) / 10
  return {
    sections: GEOGRAPHY_SECTIONS.length,
    units: units.length,
    acceleratedUnits: units.filter((u) => u.accelerated).length,
    cards: units.reduce((n, u) => n + u.cards.length, 0),
    quiz: units.reduce((n, u) => n + u.quiz.length, 0),
    practice: units.reduce((n, u) => n + u.practice.length, 0),
    maps: units.reduce((n, u) => n + u.maps.length, 0),
    hoursNormal: round1(units.reduce((n, u) => n + u.hoursNormal, 0)),
    hoursAccelerated: round1(
      units
        .filter((u) => u.accelerated)
        .reduce((n, u) => n + u.hoursAccelerated, 0),
    ),
  }
}

/** Normal plan = every unit in registry order; Accelerated = subset. */
export function geographyPlan(plan: 'normal' | 'accelerated'): GeographyUnit[] {
  return plan === 'normal'
    ? GEOGRAPHY_UNITS
    : GEOGRAPHY_UNITS.filter((u) => u.accelerated)
}
