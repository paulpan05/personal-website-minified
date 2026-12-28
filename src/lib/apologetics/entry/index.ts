import type { UnitEntry } from '@/lib/apologetics/types'

/**
 * Entry layers by unit id (human-first rebuild, Dec 28 2026).
 * Per-track entry files land in follow-up PRs; the readability
 * gate enforces budgets/glossary/no-verdict-stamps over every
 * entry that exists, and strict completeness once all tracks land.
 */
export const APOLOGETICS_ENTRY: Record<string, UnitEntry> = {}
