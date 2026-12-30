import type { StudyUnit } from '@/lib/study/types'

/**
 * Honest Reference-tab scope (Dec 30, 2026 audit F-45): most
 * sections' Reference tabs are selective appendices (calculators,
 * matrices, dated registers), not per-unit handbooks. This block
 * says so and maps coverage unit by unit — derived from the
 * section's unit registry, so a new unit appears as uncovered
 * until the appendix actually covers it — instead of letting the
 * tab name imply complete coverage.
 */
export default function ReferenceCoverage({
  units,
  covered,
  appendix,
}: {
  units: readonly StudyUnit[]
  /** unitId -> what the appendix holds for that unit. */
  covered: Record<string, string>
  /** What this appendix is, in one phrase. */
  appendix: string
}) {
  const coveredUnits = units.filter((u) => covered[u.id])
  return (
    <>
      <p>
        This Reference tab is a selective appendix ({appendix}), not a
        per-unit handbook: it covers {coveredUnits.length} of{' '}
        {units.length} units. Units without an entry below are
        covered by their Learn notes, cards, and cited sources only.
      </p>
      <h3>Coverage map</h3>
      <ul>
        {units.map((unit) => (
          <li key={unit.id}>
            {unit.title} —{' '}
            {covered[unit.id] ?? 'no dedicated appendix entry'}
          </li>
        ))}
      </ul>
    </>
  )
}
