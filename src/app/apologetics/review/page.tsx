import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { ApologeticsReview } from '@/components/Apologetics/ApologeticsApp'
import { BsbDataProvider } from '@/components/Apologetics/ScriptureCitation'
import { apologeticsReviewData } from '@/lib/apologetics/view'
import { assertApologeticsHost } from '@/lib/study/host-guard'
import { apologeticsHomeHref } from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Review due · Apologetics',
  description:
    'Cross-unit spaced-repetition queue: due apologetics flashcards first, then new cards up to the daily cap.',
  robots: { index: false, follow: false },
}

/**
 * Cross-unit SRS due queue. Static segment under /apologetics/*,
 * host-guarded like unit pages; no unit id may be `review`
 * (test-enforced). Signed-out progress uses the local-state
 * mirror; signed-in syncs via /api/state section=apologetics.
 */
export default async function Page() {
  await assertApologeticsHost()
  const data = await apologeticsReviewData()
  return (
    <BsbDataProvider data={data.bsb}>
      <ApologeticsReview
        homeHref={apologeticsHomeHref((await headers()).get('host') ?? '')}
        data={data}
      />
    </BsbDataProvider>
  )
}
