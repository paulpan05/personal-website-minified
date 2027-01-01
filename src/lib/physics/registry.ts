import manifestJson from './content/manifest.json'
import section1 from './content/section-1.json'
import section2 from './content/section-2.json'
import section3 from './content/section-3.json'
import section4 from './content/section-4.json'
import section5 from './content/section-5.json'
import section6 from './content/section-6.json'
import section7 from './content/section-7.json'
import section8 from './content/section-8.json'
import section9 from './content/section-9.json'
import section10 from './content/section-10.json'
import section11 from './content/section-11.json'
import section12 from './content/section-12.json'
import section13 from './content/section-13.json'
import section14 from './content/section-14.json'
import section15 from './content/section-15.json'
import section16 from './content/section-16.json'
import section17 from './content/section-17.json'
import section18 from './content/section-18.json'
import section19 from './content/section-19.json'
import section20 from './content/section-20.json'
import section21 from './content/section-21.json'
import type {
  PhysicsManifest,
  PhysicsPlan,
  PhysicsSection,
  PhysicsUnit,
  PhysicsUnitContent,
} from './types'

/**
 * Physics content registry: manifest (section order/titles, plan
 * membership) joined with per-section unit content. Server-side
 * only by convention — client islands receive props, so the corpus
 * never ships in a browser bundle. scripts/physics-gates.mjs and
 * tests/physics.spec.ts validate the join (ids, order, counts).
 */

const manifest = manifestJson as unknown as PhysicsManifest

const sectionFiles = [
  section1, section2, section3, section4, section5, section6, section7,
  section8, section9, section10, section11, section12, section13,
  section14, section15, section16, section17, section18, section19,
  section20, section21,
] as unknown as Array<{ sectionIndex: number; units: PhysicsUnitContent[] }>

function wordCount(text: string): number {
  return text.split(/\s+/).filter(Boolean).length
}

/**
 * Estimated study minutes from content volume: reading at
 * ~130 wpm for technical prose, plus per-item allowances for
 * cards, quiz, practice, and code. An estimate, labeled as such
 * wherever plans show it; never a hard-coded per-unit number.
 */
function estimateMinutes(unit: PhysicsUnitContent): number {
  const words =
    wordCount(unit.entry) +
    unit.study.reduce((n, block) => n + wordCount(block.body), 0) +
    wordCount(unit.regime) +
    wordCount(unit.workedExample.solution)
  const minutes =
    words / 130 +
    unit.cards.length * 0.75 +
    unit.quiz.length * 1.5 +
    unit.practice.length * 18 +
    (unit.codeExercise ? 25 : 0)
  return Math.max(10, Math.round(minutes / 5) * 5)
}

function buildSections(): PhysicsSection[] {
  return manifest.sections.map((section) => {
    const file = sectionFiles.find((f) => f.sectionIndex === section.index)
    if (!file) throw new Error(`physics: missing content for section ${section.index}`)
    const byId = new Map(file.units.map((unit) => [unit.id, unit]))
    const units = section.units.map((meta) => {
      const content = byId.get(meta.id)
      if (!content) {
        throw new Error(`physics: manifest unit ${meta.id} has no content`)
      }
      const unit: PhysicsUnit = {
        ...content,
        sectionId: section.id,
        sectionIndex: section.index,
        sectionTitle: section.title,
        n: meta.n,
        accelerated: meta.accelerated,
        estMinutes: estimateMinutes(content),
      }
      return unit
    })
    return {
      id: section.id,
      index: section.index,
      title: section.title,
      wave: section.wave,
      units,
    }
  })
}

export const PHYSICS_SECTIONS: PhysicsSection[] = buildSections()
export const PHYSICS_UNITS: PhysicsUnit[] = PHYSICS_SECTIONS.flatMap(
  (section) => section.units,
)

const sectionById = new Map(PHYSICS_SECTIONS.map((s) => [s.id, s]))
const unitByKey = new Map(
  PHYSICS_UNITS.map((unit) => [`${unit.sectionId}/${unit.id}`, unit]),
)

export function physicsSection(sectionId: string): PhysicsSection | undefined {
  return sectionById.get(sectionId)
}

export function physicsUnit(
  sectionId: string,
  unitId: string,
): PhysicsUnit | undefined {
  return unitByKey.get(`${sectionId}/${unitId}`)
}

/** Previous/next unit in curriculum order (across sections). */
export function physicsNeighbours(unit: PhysicsUnit): {
  prev: PhysicsUnit | null
  next: PhysicsUnit | null
} {
  const i = PHYSICS_UNITS.findIndex(
    (u) => u.sectionId === unit.sectionId && u.id === unit.id,
  )
  return {
    prev: i > 0 ? PHYSICS_UNITS[i - 1] : null,
    next: i >= 0 && i < PHYSICS_UNITS.length - 1 ? PHYSICS_UNITS[i + 1] : null,
  }
}

/** Units in a plan, curriculum order. Normal = every unit. */
export function physicsPlanUnits(plan: PhysicsPlan): PhysicsUnit[] {
  return plan === 'accelerated'
    ? PHYSICS_UNITS.filter((unit) => unit.accelerated)
    : PHYSICS_UNITS
}

export interface PhysicsTotals {
  sections: number
  units: number
  acceleratedUnits: number
  cards: number
  quiz: number
  practice: number
  codeExercises: number
  diagrams: number
  equations: number
  normalMinutes: number
  acceleratedMinutes: number
}

/** Every count the UI shows, derived from content at render. */
export function physicsTotals(): PhysicsTotals {
  const sum = (fn: (unit: PhysicsUnit) => number) =>
    PHYSICS_UNITS.reduce((n, unit) => n + fn(unit), 0)
  return {
    sections: PHYSICS_SECTIONS.length,
    units: PHYSICS_UNITS.length,
    acceleratedUnits: PHYSICS_UNITS.filter((u) => u.accelerated).length,
    cards: sum((u) => u.cards.length),
    quiz: sum((u) => u.quiz.length),
    practice: sum((u) => u.practice.length),
    codeExercises: sum((u) => (u.codeExercise ? 1 : 0)),
    diagrams: sum((u) => (u.diagram.kind === 'none' ? 0 : 1)),
    equations: sum((u) =>
      u.study.reduce((n, block) => n + block.equations.length, 0),
    ),
    normalMinutes: sum((u) => u.estMinutes),
    acceleratedMinutes: PHYSICS_UNITS.filter((u) => u.accelerated).reduce(
      (n, u) => n + u.estMinutes,
      0,
    ),
  }
}

export function formatHours(minutes: number): string {
  const hours = minutes / 60
  return hours >= 100
    ? `${Math.round(hours)} hours`
    : `${hours.toFixed(hours >= 10 ? 0 : 1)} hours`
}
