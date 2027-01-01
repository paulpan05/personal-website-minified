import {
  SECTION_REGISTRY,
  isStudySection,
  type PracticeKind,
  type StudySection,
} from '@/lib/study/sections'
import {
  ECONOMICS_SECTION_IDS,
  isEconomicsSection,
} from '@/lib/economics/sections'

/**
 * Pure draft logic shared by the client hook and tests.
 * A draft is a JSON payload plus the client-clock ISO timestamp of the
 * last edit. Restore rule: newest updatedAt wins (localStorage vs D1);
 * a draft older than an optional baseline (e.g. a saved unit note's
 * updated_at) is ignored so stale drafts never resurrect old text.
 *
 * Practice draft kinds are registry-derived: `<section>-rubric` and
 * `<section>-code`. The pre-generalization rows already use exactly
 * those names (`system-design-rubric`, `dsa-code`), so existing
 * localStorage/D1 drafts keep working with no migration.
 */

export type PracticeDraftKind =
  | `${StudySection}-${PracticeKind}`
  // Apologetics conversation practice reuses the rubric engine
  // (assessment section, not a StudySection).
  | 'apologetics-rubric'
  | 'history-rubric'
  // Physics practice: rubric self-judging plus self-judged code
  // exercises (assessment section, not a StudySection).
  | 'physics-rubric'
  | 'physics-code'
  // Economics & Finance sections reuse the rubric engine likewise.
  | `${string}-rubric`

export type DraftKind = PracticeDraftKind | 'unit-note' | 'lecture-progress'

export const DRAFT_KINDS: DraftKind[] = [
  ...SECTION_REGISTRY.flatMap((section) =>
    section.practiceKinds.map(
      (practice) => `${section.id}-${practice}` as PracticeDraftKind,
    ),
  ),
  'apologetics-rubric',
  'history-rubric',
  'physics-rubric',
  'physics-code',
  ...ECONOMICS_SECTION_IDS.map(
    (section) => `${section}-rubric` as PracticeDraftKind,
  ),
  'unit-note',
  'lecture-progress',
]

export function isDraftKind(value: unknown): value is DraftKind {
  return (
    typeof value === 'string' && (DRAFT_KINDS as string[]).includes(value)
  )
}

export function rubricDraftKind(section: string): PracticeDraftKind {
  return `${section}-rubric` as PracticeDraftKind
}

export function codeDraftKind(
  section: StudySection | 'physics',
): PracticeDraftKind {
  return `${section}-code`
}

/**
 * Which section/practice a draft kind belongs to, or null for the
 * shared kinds (unit-note / lecture-progress, whose item ids carry
 * the section as `<section>:<unit>`).
 */
export function parsePracticeDraftKind(
  kind: string,
): { section: string; practice: PracticeKind } | null {
  for (const practice of ['rubric', 'code'] as const) {
    const suffix = `-${practice}`
    if (kind.endsWith(suffix)) {
      const section = kind.slice(0, -suffix.length)
      if (isStudySection(section)) return { section, practice }
      if (
        (section === 'apologetics' || section === 'history') &&
        practice === 'rubric'
      ) {
        return { section, practice }
      }
      if (
        section === 'physics' ||
        (isEconomicsSection(section) && practice === 'rubric')
      ) {
        return { section, practice }
      }
    }
  }
  return null
}

export interface DraftRecord<T = unknown> {
  payload: T
  updatedAt: string
}

export function draftStorageKey(
  kind: DraftKind,
  itemId: string,
  language = '',
): string {
  return `study-draft:${kind}:${itemId}:${language}`
}

export function parseDraft<T>(raw: string | null): DraftRecord<T> | null {
  if (!raw) return null
  try {
    const parsed = JSON.parse(raw) as Partial<DraftRecord<T>>
    if (
      typeof parsed.updatedAt !== 'string' ||
      Number.isNaN(Date.parse(parsed.updatedAt)) ||
      !('payload' in parsed)
    ) {
      return null
    }
    return { payload: parsed.payload as T, updatedAt: parsed.updatedAt }
  } catch {
    return null
  }
}

/** Newest of local/remote, ignoring anything at/before the baseline. */
export function pickNewestDraft<T>(
  local: DraftRecord<T> | null,
  remote: DraftRecord<T> | null,
  baselineUpdatedAt?: string,
): DraftRecord<T> | null {
  const candidates = [local, remote].filter(
    (d): d is DraftRecord<T> =>
      d !== null &&
      (!baselineUpdatedAt ||
        Date.parse(d.updatedAt) > Date.parse(baselineUpdatedAt)),
  )
  if (candidates.length === 0) return null
  return candidates.reduce((a, b) =>
    Date.parse(b.updatedAt) > Date.parse(a.updatedAt) ? b : a,
  )
}
