import algebraA from './content/algebra-functions-a.json'
import algebraB from './content/algebra-functions-b.json'
import calculus1A from './content/calculus-1-a.json'
import calculus1B from './content/calculus-1-b.json'
import calculus2A from './content/calculus-2-a.json'
import calculus2B from './content/calculus-2-b.json'
import discreteA from './content/discrete-a.json'
import discreteB from './content/discrete-b.json'
import foundationsA from './content/foundations-a.json'
import foundationsB from './content/foundations-b.json'
import linearAlgebraA from './content/linear-algebra-a.json'
import linearAlgebraB from './content/linear-algebra-b.json'
import probabilityA from './content/probability-a.json'
import probabilityB from './content/probability-b.json'
import type {
  MathSection,
  MathSectionFile,
  MathSource,
  MathUnit,
} from './types'

/**
 * Math registry: the single source of truth for sections/units.
 * Content JSON files (section halves) merge by section id in file
 * order; sections sort by their plan number. Every count shown in
 * UI copy derives from here — never hardcode a unit/card/quiz
 * count. Adding a wave = new content files + imports here; routes,
 * plans, lecture whitelist, and gates derive.
 */

const FILES = [
  foundationsA,
  foundationsB,
  algebraA,
  algebraB,
  calculus1A,
  calculus1B,
  calculus2A,
  calculus2B,
  linearAlgebraA,
  linearAlgebraB,
  discreteA,
  discreteB,
  probabilityA,
  probabilityB,
] as unknown as MathSectionFile[]

function mergeSections(files: MathSectionFile[]): MathSection[] {
  const byId = new Map<string, MathSection>()
  for (const file of files) {
    const existing = byId.get(file.section.id)
    if (!existing) {
      byId.set(file.section.id, {
        ...file.section,
        sources: [...file.sources],
        units: [...file.units],
      })
      continue
    }
    const known = new Set(existing.sources.map((s) => s.id))
    for (const source of file.sources) {
      if (!known.has(source.id)) existing.sources.push(source)
    }
    existing.units.push(...file.units)
  }
  return [...byId.values()].sort((a, b) => a.number - b.number)
}

export const MATH_SECTIONS: MathSection[] = mergeSections(FILES)

export const MATH_SECTION_IDS: string[] = MATH_SECTIONS.map((s) => s.id)

export function isMathSectionId(value: string): boolean {
  return MATH_SECTION_IDS.includes(value)
}

export function findMathSection(id: string): MathSection | undefined {
  return MATH_SECTIONS.find((s) => s.id === id)
}

export interface MathUnitLocation {
  section: MathSection
  unit: MathUnit
  index: number
}

export function findMathUnit(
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
  const loc = findMathUnit(sectionId, unitId)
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
  sections: MathSection[] = MATH_SECTIONS,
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
      counts.cards += unit.cards.length
      counts.quiz += unit.quiz.length
      counts.practice += unit.practice.length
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

export function mathPathSections(path: MathGlobalPath): MathSection[] {
  return path.sectionIds
    .map((id) => findMathSection(id))
    .filter((s): s is MathSection => Boolean(s))
}

/**
 * Sections outside a path that its units depend on (prereq units
 * living in other sections), in section order. Derived from the
 * registry so hub path cards disclose outside prerequisites
 * instead of implying the listed sections are self-contained.
 */
export function mathPathPrerequisiteSections(
  path: MathGlobalPath,
): MathSection[] {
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
