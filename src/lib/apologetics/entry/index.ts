import type { UnitEntry } from '@/lib/apologetics/types'
import { TRACK_A_ENTRY } from '@/lib/apologetics/entry/track-a'
import { TRACK_B_ENTRY } from '@/lib/apologetics/entry/track-b'
import { TRACK_C_ENTRY } from '@/lib/apologetics/entry/track-c'
import { TRACK_D_ENTRY } from '@/lib/apologetics/entry/track-d'
import { TRACK_E_ENTRY } from '@/lib/apologetics/entry/track-e'

/**
 * Entry layers by unit id (human-first rebuild, Dec 28 2026).
 * Tracks F–J land in the next PR; the readability gate enforces
 * budgets/glossary/no-verdict-stamps over every entry that
 * exists, and strict completeness once all tracks land.
 */
export const APOLOGETICS_ENTRY: Record<string, UnitEntry> = {
  ...TRACK_A_ENTRY,
  ...TRACK_B_ENTRY,
  ...TRACK_C_ENTRY,
  ...TRACK_D_ENTRY,
  ...TRACK_E_ENTRY,
}
