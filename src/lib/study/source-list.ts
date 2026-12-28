import type { SourceLink } from '@/lib/study/types'

/**
 * Dedupe a source list by title+URL, preserving first-seen order.
 * Aggregating per-unit sources (e.g. a section Reference tab)
 * repeats books cited by several units; rendering those repeats
 * produced duplicate React keys and duplicate list rows. Distinct
 * titles sharing one URL (chapters of one work) are kept.
 */
export function dedupeSources(
  sources: readonly SourceLink[],
): SourceLink[] {
  const seen = new Set<string>()
  const deduped: SourceLink[] = []
  for (const source of sources) {
    const key = `${source.url}-${source.title}`
    if (seen.has(key)) continue
    seen.add(key)
    deduped.push(source)
  }
  return deduped
}
