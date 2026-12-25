import type {
  ApologeticsCard,
  ApologeticsUnit,
  ArgumentSectionId,
  ClaimStatus,
} from '@/lib/apologetics/types'

/**
 * Derived platform indexes for Apologetics (objection finder,
 * argument maps, cross-unit review). Everything here is computed
 * from the unit data at call time — there is no hand-maintained
 * list to drift from `unit.objections` / `unit.connections` /
 * `unit.cards`. Pure and dependency-free so tests can exercise it
 * directly (tests/apologetics.spec.ts).
 */

/* ------------------------- Objection finder ------------------------- */

export interface ObjectionIndexEntry {
  unitId: string
  unitTitle: string
  trackId: ApologeticsUnit['trackId']
  /** What a person actually says. */
  says: string
  setting: string
  /** Three-sentence response. */
  response: string
  sectionId: ArgumentSectionId
  sectionTitle: string
  /** Unit page anchor for the section this objection points at. */
  href: string
}

/** Anchor id rendered on each argument section of a unit page. */
export function argumentSectionAnchor(sectionId: ArgumentSectionId): string {
  return `section-${sectionId}`
}

/**
 * Every unit's objections, flattened in curriculum order. Count is
 * derived: it always equals the sum of `unit.objections.length`
 * over the units passed in (enforced by test, incl. a mutation
 * that drops a unit).
 */
export function objectionIndex(
  units: readonly ApologeticsUnit[],
): ObjectionIndexEntry[] {
  return units.flatMap((unit) =>
    (unit.objections ?? []).map((objection) => ({
      unitId: unit.id,
      unitTitle: unit.title,
      trackId: unit.trackId,
      says: objection.says,
      setting: objection.setting,
      response: objection.response,
      sectionId: objection.sectionId,
      sectionTitle:
        unit.sections.find((s) => s.id === objection.sectionId)?.title ??
        objection.sectionId,
      href: `/apologetics/${unit.id}#${argumentSectionAnchor(objection.sectionId)}`,
    })),
  )
}

/** Distinct settings present in the index, derived, sorted. */
export function objectionSettings(
  index: readonly ObjectionIndexEntry[],
): string[] {
  return [...new Set(index.map((entry) => entry.setting))].sort((a, b) =>
    a.localeCompare(b),
  )
}

/**
 * Filter by free text against what the person says and against
 * the setting (every whitespace-separated term must match,
 * case-insensitive). Settings in the data are descriptive
 * sentences, mostly unique per objection, so setting filtering
 * is text matching ("classroom", "friend", "pastoral") rather
 * than a dropdown of near-singletons. Empty query/setting = no
 * filter on that field.
 */
export function filterObjections(
  index: readonly ObjectionIndexEntry[],
  query: string,
  setting: string,
): ObjectionIndexEntry[] {
  const terms = (text: string) =>
    text.toLowerCase().split(/\s+/).filter(Boolean)
  const saysTerms = terms(query)
  const settingTerms = terms(setting)
  return index.filter((entry) => {
    const says = entry.says.toLowerCase()
    const entrySetting = entry.setting.toLowerCase()
    return (
      saysTerms.every((term) => says.includes(term)) &&
      settingTerms.every((term) => entrySetting.includes(term))
    )
  })
}

/* -------------------------- Argument maps --------------------------- */

export interface ArgumentMapEdge {
  from: string
  to: string
  relation: string
  alternative: string
  status: ClaimStatus
}

/**
 * One diagram edge per claim connection, in authored order:
 * from → relation → to, with the graded alternative explanation.
 * Derived from `unit.connections`; units without connections get
 * an empty map (rendered as no map, never a fabricated one).
 */
export function argumentMapEdges(
  unit: ApologeticsUnit,
): ArgumentMapEdge[] {
  return (unit.connections ?? []).map((c) => ({
    from: c.from,
    to: c.to,
    relation: c.relation,
    alternative: c.alternative,
    status: c.status,
  }))
}

/* --------------------------- Review queue --------------------------- */

/** Every unit's cards as one cross-unit pool, curriculum order. */
export function apologeticsCardPool(
  units: readonly ApologeticsUnit[],
): ApologeticsCard[] {
  return units.flatMap((unit) => unit.cards)
}
