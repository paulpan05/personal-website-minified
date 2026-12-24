import type { StudySection } from '@/lib/study/sections'

/**
 * Migration 0011 adds a `section` column to judge_submissions and
 * study_rubric_attempts. Code must run correctly on both sides of
 * that migration (deploy and migration are separate operator
 * steps), so handlers probe for the column once per isolate and
 * fall back to the pre-0011 shape:
 *
 * - Pre-0011 every judge_submissions row is DSA and every
 *   study_rubric_attempts row is System Design, so unscoped queries
 *   are exact for those sections and other sections read empty.
 * - Pre-0011 writes for a non-legacy section are refused/deferred
 *   by callers rather than stored unscoped (they would pollute the
 *   legacy section's history).
 * - Post-0011 everything is section-scoped; the column defaults
 *   ('dsa' / 'system-design') also keep any old-code inserts during
 *   rollout correctly attributed.
 */

export const LEGACY_SUBMISSION_SECTION: StudySection = 'dsa'
export const LEGACY_RUBRIC_SECTION: StudySection = 'system-design'

type AttemptTable = 'judge_submissions' | 'study_rubric_attempts'

const cache = new Map<AttemptTable, boolean>()

export async function hasSectionColumn(
  db: D1Database,
  table: AttemptTable,
): Promise<boolean> {
  const cached = cache.get(table)
  if (cached !== undefined) return cached
  try {
    const { results } = await db
      .prepare(`PRAGMA table_info(${table})`)
      .all<{ name: string }>()
    const present = results.some((row) => row.name === 'section')
    // Cache only positives: once the column exists it never goes
    // away, but a negative must re-probe so applying migration 0011
    // takes effect without waiting for isolate recycle.
    if (present) cache.set(table, true)
    return present
  } catch {
    return false
  }
}
