/**
 * Pure draft logic shared by the client hook and tests.
 * A draft is a JSON payload plus the client-clock ISO timestamp of the
 * last edit. Restore rule: newest updatedAt wins (localStorage vs D1);
 * a draft older than an optional baseline (e.g. a saved unit note's
 * updated_at) is ignored so stale drafts never resurrect old text.
 */

export type DraftKind =
  | 'dsa-code'
  | 'system-design-rubric'
  | 'unit-note'
  | 'lecture-progress'
  | 'library-prefs'

export const DRAFT_KINDS: DraftKind[] = [
  'dsa-code',
  'system-design-rubric',
  'unit-note',
  'lecture-progress',
  'library-prefs',
]

export function isDraftKind(value: unknown): value is DraftKind {
  return (
    value === 'dsa-code' ||
    value === 'system-design-rubric' ||
    value === 'unit-note' ||
    value === 'lecture-progress' ||
    value === 'library-prefs'
  )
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
