import type { UnitEntry } from '@/lib/apologetics/types'
import { TRACK_A_ENTRY } from '@/lib/apologetics/entry/track-a'
import { TRACK_B_ENTRY } from '@/lib/apologetics/entry/track-b'
import { TRACK_C_ENTRY } from '@/lib/apologetics/entry/track-c'
import { TRACK_D_ENTRY } from '@/lib/apologetics/entry/track-d'
import { TRACK_E_ENTRY } from '@/lib/apologetics/entry/track-e'
import { TRACK_F_ENTRY } from '@/lib/apologetics/entry/track-f'
import { TRACK_G_ENTRY } from '@/lib/apologetics/entry/track-g'
import { TRACK_H_ENTRY } from '@/lib/apologetics/entry/track-h'
import { TRACK_I_ENTRY } from '@/lib/apologetics/entry/track-i'
import { TRACK_J_ENTRY } from '@/lib/apologetics/entry/track-j'

/**
 * Entry layers by unit id (human-first rebuild, Dec 28 2026).
 * Every unit carries one; the readability gate enforces the
 * budgets, glossary, and no-verdict-stamp rules over all of them.
 */
export const APOLOGETICS_ENTRY: Record<string, UnitEntry> = {
  ...TRACK_A_ENTRY,
  ...TRACK_B_ENTRY,
  ...TRACK_C_ENTRY,
  ...TRACK_D_ENTRY,
  ...TRACK_E_ENTRY,
  ...TRACK_F_ENTRY,
  ...TRACK_G_ENTRY,
  ...TRACK_H_ENTRY,
  ...TRACK_I_ENTRY,
  ...TRACK_J_ENTRY,
}
