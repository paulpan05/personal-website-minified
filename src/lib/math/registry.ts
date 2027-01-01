import type { ContentPin } from '../content-store'
import type {
  MathSectionSummary,
  MathSource,
  MathUnitSummary,
} from './types'
// Require-cast, not a JSON import: a typed JSON import makes tsc
// infer a literal type for the whole bundle (OOM under load).
// eslint-disable-next-line @typescript-eslint/no-require-imports
const meta = require('./meta-data.json') as {
  sections: MathSectionSummary[]
  pin: ContentPin
}

/**
 * Math metadata registry: section/unit summaries derived by
 * scripts/generate-math-meta.mjs. Full unit content loads
 * server-side per section (unit-data.ts) — importing the whole
 * corpus here duplicated it across the SSR and server chunks of
 * the single Worker bundle (1.65 MB x2, Dec 31, 2026 dedupe).
 * Every count shown in UI copy derives from here.
 */
export const MATH_SECTIONS: MathSectionSummary[] = meta.sections
/** Content pin for public/math-content/ (see content-store.ts). */
export const MATH_CONTENT_PIN: ContentPin = meta.pin

export const MATH_SECTION_IDS: string[] = MATH_SECTIONS.map((s) => s.id)

export function isMathSectionId(value: string): boolean {
  return MATH_SECTION_IDS.includes(value)
}

export function findMathSection(
  id: string,
): MathSectionSummary | undefined {
  return MATH_SECTIONS.find((s) => s.id === id)
}

export interface MathUnitLocation {
  section: MathSectionSummary
  unit: MathUnitSummary
  index: number
}

export function findMathUnitSummary(
  sectionId: string,
  unitId: string,
): MathUnitLocation | undefined {
  const section = findMathSection(sectionId)
  if (!section) return undefined
  const index = section.units.findIndex((u) => u.id === unitId)
  if (index < 0) return undefined
  return { section, unit: section.units[index], index }
}

/** Unit by bare id across sections (prereq links carry only ids). */
export function findMathUnitAnywhere(
  unitId: string,
): MathUnitLocation | undefined {
  for (const section of MATH_SECTIONS) {
    const index = section.units.findIndex((u) => u.id === unitId)
    if (index >= 0) return { section, unit: section.units[index], index }
  }
  return undefined
}

/** Next unit in section order, then the next section's first unit. */
export function nextMathUnit(
  sectionId: string,
  unitId: string,
): MathUnitLocation | undefined {
  const loc = findMathUnitSummary(sectionId, unitId)
  if (!loc) return undefined
  const { section, index } = loc
  if (index + 1 < section.units.length) {
    return { section, unit: section.units[index + 1], index: index + 1 }
  }
  const nextSection =
    MATH_SECTIONS[MATH_SECTIONS.findIndex((s) => s.id === section.id) + 1]
  if (!nextSection || nextSection.units.length === 0) return undefined
  return { section: nextSection, unit: nextSection.units[0], index: 0 }
}

export interface MathCounts {
  sections: number
  units: number
  acceleratedUnits: number
  cards: number
  quiz: number
  practice: number
  normalWeeks: number
  acceleratedWeeks: number
  normalMinutes: number
  acceleratedMinutes: number
}

export function mathCounts(
  sections: MathSectionSummary[] = MATH_SECTIONS,
): MathCounts {
  const counts: MathCounts = {
    sections: sections.length,
    units: 0,
    acceleratedUnits: 0,
    cards: 0,
    quiz: 0,
    practice: 0,
    normalWeeks: 0,
    acceleratedWeeks: 0,
    normalMinutes: 0,
    acceleratedMinutes: 0,
  }
  for (const section of sections) {
    counts.normalWeeks += section.normalWeeks
    counts.acceleratedWeeks += section.acceleratedWeeks
    for (const unit of section.units) {
      counts.units += 1
      counts.cards += unit.cards
      counts.quiz += unit.quiz
      counts.practice += unit.practice
      counts.normalMinutes += unit.minutes
      if (unit.accelerated) {
        counts.acceleratedUnits += 1
        counts.acceleratedMinutes += unit.minutes
      }
    }
  }
  return counts
}

/** All sources across sections, deduped by id, registry order. */
export function mathSources(): MathSource[] {
  const byId = new Map<string, MathSource>()
  for (const section of MATH_SECTIONS) {
    for (const source of section.sources) {
      if (!byId.has(source.id)) byId.set(source.id, source)
    }
  }
  return [...byId.values()]
}

export interface MathGlobalPath {
  id: string
  label: string
  blurb: string
  /** Section ids in path order; only sections present render. */
  sectionIds: string[]
}

/**
 * Global paths from the plan. Section ids name the full 17-section
 * plan; a path renders the sections that exist today, in order, so
 * later waves flow in without copy edits.
 */
export const MATH_GLOBAL_PATHS: MathGlobalPath[] = [
  {
    id: 'spine',
    label: 'Spine',
    blurb:
      'The core route: proof foundations through calculus and linear algebra, then analysis and algebra as later sections land.',
    sectionIds: [
      'foundations',
      'algebra-functions',
      'calculus-1',
      'calculus-2',
      'linear-algebra',
      'real-analysis',
      'abstract-algebra',
    ],
  },
  {
    id: 'engineer-ml',
    label: 'Engineer / ML',
    blurb:
      'For engineers: linear algebra and probability first; statistics, optimization, numerical methods, and information theory join as those sections land.',
    sectionIds: [
      'linear-algebra',
      'probability',
      'statistics',
      'optimization',
      'numerical-methods',
      'information-ml',
    ],
  },
  {
    id: 'pure',
    label: 'Pure',
    blurb:
      'For pure mathematics: foundations today; algebra, analysis, topology, and number theory join as those sections land.',
    sectionIds: [
      'foundations',
      'abstract-algebra',
      'real-analysis',
      'complex-analysis',
      'topology-geometry',
      'number-theory',
    ],
  },
  {
    id: 'applied',
    label: 'Applied',
    blurb:
      'For applied work: multivariable calculus today; differential equations and dynamics, numerical methods, optimization, and stochastic processes join as those sections land.',
    sectionIds: [
      'calculus-2',
      'ode-dynamics',
      'numerical-methods',
      'optimization',
      'stochastic-processes',
    ],
  },
]

export function mathPathSections(path: MathGlobalPath): MathSectionSummary[] {
  return path.sectionIds
    .map((id) => findMathSection(id))
    .filter((s): s is MathSectionSummary => Boolean(s))
}

/**
 * Sections outside a path that its units depend on (prereq units
 * living in other sections), in section order. Derived from the
 * registry so hub path cards disclose outside prerequisites
 * instead of implying the listed sections are self-contained.
 */
export function mathPathPrerequisiteSections(
  path: MathGlobalPath,
): MathSectionSummary[] {
  const inPath = new Set(mathPathSections(path).map((s) => s.id))
  const needed = new Set<string>()
  for (const section of mathPathSections(path)) {
    for (const unit of section.units) {
      for (const prereq of unit.prereqs) {
        const loc = findMathUnitAnywhere(prereq)
        if (loc && !inPath.has(loc.section.id)) needed.add(loc.section.id)
      }
    }
  }
  return MATH_SECTIONS.filter((s) => needed.has(s.id))
}
