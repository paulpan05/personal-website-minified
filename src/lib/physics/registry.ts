import type {
  PhysicsPlan,
  PhysicsSectionSummary,
  PhysicsUnitSummary,
} from './types'
// Require-cast, not a JSON import: a typed JSON import makes tsc
// infer a literal type for the whole bundle (OOM under load).
// eslint-disable-next-line @typescript-eslint/no-require-imports
const meta = require('./meta-data.json') as {
  sections: PhysicsSectionSummary[]
}

/**
 * Physics metadata registry: section/unit summaries derived by
 * scripts/generate-physics-meta.mjs. Full unit content loads
 * server-side per section (unit-data.ts) — importing the whole
 * corpus here duplicated it across the SSR and server chunks of
 * the single Worker bundle (3.07 MB x2, Dec 31, 2026 dedupe).
 */
export const PHYSICS_SECTIONS: PhysicsSectionSummary[] = meta.sections
export const PHYSICS_UNITS: PhysicsUnitSummary[] = PHYSICS_SECTIONS.flatMap(
  (section) => section.units,
)

const sectionById = new Map(PHYSICS_SECTIONS.map((s) => [s.id, s]))
const unitByKey = new Map(
  PHYSICS_UNITS.map((unit) => [`${unit.sectionId}/${unit.id}`, unit]),
)

export function physicsSection(
  sectionId: string,
): PhysicsSectionSummary | undefined {
  return sectionById.get(sectionId)
}

export function physicsUnitSummary(
  sectionId: string,
  unitId: string,
): PhysicsUnitSummary | undefined {
  return unitByKey.get(`${sectionId}/${unitId}`)
}

/** Previous/next unit in curriculum order (across sections). */
export function physicsNeighbours(unit: {
  sectionId: string
  id: string
}): { prev: PhysicsUnitSummary | null; next: PhysicsUnitSummary | null } {
  const i = PHYSICS_UNITS.findIndex(
    (u) => u.sectionId === unit.sectionId && u.id === unit.id,
  )
  return {
    prev: i > 0 ? PHYSICS_UNITS[i - 1] : null,
    next: i >= 0 && i < PHYSICS_UNITS.length - 1 ? PHYSICS_UNITS[i + 1] : null,
  }
}

/** Units in a plan, curriculum order. Normal = every unit. */
export function physicsPlanUnits(plan: PhysicsPlan): PhysicsUnitSummary[] {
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

/** Every count the UI shows, derived from content summaries. */
export function physicsTotals(): PhysicsTotals {
  const sum = (fn: (unit: PhysicsUnitSummary) => number) =>
    PHYSICS_UNITS.reduce((n, unit) => n + fn(unit), 0)
  return {
    sections: PHYSICS_SECTIONS.length,
    units: PHYSICS_UNITS.length,
    acceleratedUnits: PHYSICS_UNITS.filter((u) => u.accelerated).length,
    cards: sum((u) => u.cards),
    quiz: sum((u) => u.quiz),
    practice: sum((u) => u.practice),
    codeExercises: PHYSICS_UNITS.filter((u) => u.hasCode).length,
    diagrams: PHYSICS_UNITS.filter((u) => u.hasDiagram).length,
    equations: sum((u) => u.equations),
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
