import type { SourceKind } from '@/lib/study/types'

/**
 * One entry in a section's source registry. Economics sources are
 * per-section (generated alongside the section content) rather than
 * appended to the shared Study registry, so Study pages never bundle
 * economics sources and vice versa. Provenance/conflict ride along
 * so the Reference tab can show funding/standpoint notes verbatim.
 */
export interface EconomicsSource {
  id: string
  kind: SourceKind
  title: string
  shortLabel: string
  authors: string
  edition: string | null
  year: number | null
  publisher: string | null
  /** Null when the source pool records no verified URL; never invented. */
  url: string | null
  provenance: string
  conflict: string
}
