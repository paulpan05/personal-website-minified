import constantsJson from './constants.json'

/**
 * Physical constants registry: every constant the site displays
 * lives here once, with value, uncertainty, unit, and provenance
 * (SI defining constants exact; measured values CODATA 2022).
 * Content prose may state values in context, but the constants
 * page and any computed display derive from this registry.
 */

export interface PhysicsConstant {
  key: string
  name: string
  symbol: string
  value: number
  uncertainty: number
  unit: string
  exact: boolean
  source: string
}

const raw = constantsJson as unknown as Record<
  string,
  Omit<PhysicsConstant, 'key'>
>

export const PHYSICS_CONSTANTS: PhysicsConstant[] = Object.entries(raw).map(
  ([key, entry]) => ({ key, ...entry }),
)

export function physicsConstant(key: string): PhysicsConstant | undefined {
  return PHYSICS_CONSTANTS.find((entry) => entry.key === key)
}

/** Plain-text value: exact integers stay whole, else scientific. */
export function formatConstantValue(entry: PhysicsConstant): string {
  const { value } = entry
  if (Number.isInteger(value) && Math.abs(value) < 1e15) {
    return value.toLocaleString('en-US')
  }
  // Preserve enough digits that the displayed value is consistent
  // with its stated uncertainty (measured) or defining relation
  // (exact, where the decimal display itself is rounded).
  const relative = entry.exact || entry.uncertainty === 0
    ? 0
    : entry.uncertainty / Math.abs(value)
  const sigFigs = relative > 0
    ? Math.min(15, Math.max(10, Math.ceil(-Math.log10(relative)) + 2))
    : 15
  const exponent = Math.floor(Math.log10(Math.abs(value)))
  if (exponent >= -3 && exponent <= 6) {
    return String(Number(value.toPrecision(sigFigs)))
  }
  const mantissa = value / 10 ** exponent
  return `${Number(mantissa.toPrecision(sigFigs))} × 10^${exponent}`
}

export function formatConstantUncertainty(
  entry: PhysicsConstant,
): string {
  if (entry.exact || entry.uncertainty === 0) return 'exact'
  const relative = entry.uncertainty / Math.abs(entry.value)
  return `± ${entry.uncertainty.toExponential(1)} (${relative.toExponential(1)} relative)`
}
