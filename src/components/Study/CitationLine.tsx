import { synthesisJustificationText } from '@/lib/study/citations'
import { SOURCE_BY_ID } from '@/lib/study/sources'
import { learnerSynthesisText } from '@/lib/study/learner-text'
import type { CitationFields } from '@/lib/study/types'

/**
 * Per-item citation line: registry short label + locator for cited
 * items, plain original-synthesis label + justification (internal
 * unit slugs stripped, F-69) for derived/design-judgment content.
 * Renders nothing only for legacy
 * items without either (the content test fails those in study data).
 */
export function CitationLine({ item }: { item: CitationFields }) {
  if (item.synthesis) {
    return (
      <span className="study-citation">
        {' '}
        — {learnerSynthesisText(synthesisJustificationText(item.synthesis.justification))}
      </span>
    )
  }
  if (!item.sourceRefs?.length) return null
  const parts = item.sourceRefs.map((ref) => {
    const entry = SOURCE_BY_ID.get(ref.sourceId)
    const label = entry?.shortLabel ?? ref.sourceId
    return ref.locator.startsWith('whole') ? label : `${label}, ${ref.locator}`
  })
  return <span className="study-citation"> — {parts.join('; ')}</span>
}
