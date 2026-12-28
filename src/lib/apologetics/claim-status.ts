/**
 * Claim-status labels (owner decision Dec 25, 2026).
 *
 * Every reading bullet carries exactly one status so that "not
 * contested" is never ambiguous: an unlabeled bullet could mean
 * settled or merely unflagged, and that ambiguity is itself an
 * overclaim risk. The status is required in the type, validated
 * at runtime by `claimStatusErrors` (wired into
 * scripts/citation-coverage.mjs and tests/apologetics.spec.ts),
 * and shown as a text badge on every bullet — never color-only.
 *
 * Biblical-text statements are `settled` only as textual facts
 * ("the text says…"); historicity claims are graded on the
 * scholarship, not on the text's assertion.
 *
 * Grading rule (independent review, Dec 25, 2026): grade the
 * bullet's headline claim. Caveats and debated sub-claims stated
 * in the text do not downgrade the label unless the headline
 * itself is the disputed point; conversely a majority that exists
 * only inside one author's survey (e.g. Habermas on the empty
 * tomb) is `contested`, not `majority` — the badge must not
 * launder a survey into a field-wide majority. Framing bullets
 * may embed graded claims (a spoken script, a method definition);
 * those sub-claims carry their own labels where they are taught
 * as evidence, and the framing badge covers only the bullet's
 * function, never the embedded claims.
 */

export type ClaimStatus = 'settled' | 'majority' | 'contested' | 'framing'

export const CLAIM_STATUSES: readonly ClaimStatus[] = [
  'settled',
  'majority',
  'contested',
  'framing',
]

/**
 * Plain display names (human-first rebuild, Dec 28 2026). The
 * stored status ids stay stable; readers see words they already
 * know. "Broadly agreed" must never be inflated into unanimity,
 * and "majority view" keeps the minority visible.
 */
export const CLAIM_STATUS_PLAIN: Record<ClaimStatus, string> = {
  settled: 'broadly agreed',
  majority: 'majority view',
  contested: 'disputed',
  framing: 'framing',
}

/** One-line legend definitions, shown on the unit page. */
export const CLAIM_STATUS_LEGEND: ReadonlyArray<{
  status: ClaimStatus
  definition: string
}> = [
  {
    status: 'settled',
    definition:
      'granted across the spectrum, skeptics included, or a plain fact about what the text says.',
  },
  {
    status: 'majority',
    definition:
      'where most scholars land, with a real minority — say "most scholars", never "scholars agree".',
  },
  {
    status: 'contested',
    definition:
      'serious disagreement among scholars; both sides are shown, and so must you show them.',
  },
  {
    status: 'framing',
    definition:
      'not a factual claim — the objection stated fairly, a method described, or practice guidance.',
  },
]

interface StatusCarrier {
  claimIds?: string[]
  status?: string
}

/**
 * Runtime gate: every bullet must carry a valid status. Returns
 * one error string per offending bullet (empty = pass). Accepts
 * structurally-typed input so the mutation test can feed it a
 * deliberately unlabeled bullet the type system would reject.
 */
export function claimStatusErrors(
  units: ReadonlyArray<{
    id: string
    sections: ReadonlyArray<{
      id: string
      bullets: ReadonlyArray<StatusCarrier>
    }>
  }>,
): string[] {
  const errors: string[] = []
  for (const unit of units) {
    for (const section of unit.sections) {
      section.bullets.forEach((bullet, i) => {
        const where = `${unit.id}/${section.id}[${i}] (${(bullet.claimIds ?? []).join(',') || 'no claimIds'})`
        if (bullet.status === undefined) {
          errors.push(`${where}: missing claim status`)
        } else if (!CLAIM_STATUSES.includes(bullet.status as ClaimStatus)) {
          errors.push(`${where}: invalid claim status "${bullet.status}"`)
        }
      })
    }
  }
  return errors
}

/** Derived label distribution for a unit's bullets. */
export function claimStatusCounts(unit: {
  sections: ReadonlyArray<{
    bullets: ReadonlyArray<{ status: ClaimStatus }>
  }>
}): Record<ClaimStatus, number> {
  const counts: Record<ClaimStatus, number> = {
    settled: 0,
    majority: 0,
    contested: 0,
    framing: 0,
  }
  for (const section of unit.sections) {
    for (const bullet of section.bullets) counts[bullet.status] += 1
  }
  return counts
}
