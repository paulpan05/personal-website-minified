import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { HistoryReview } from '@/components/History/HistoryApp'
import { historyReviewData } from '@/lib/history/view'
import { assertHistoryHost } from '@/lib/study/host-guard'
import { historyHomeHref } from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Review · History',
  robots: { index: false, follow: false },
}

export default async function Page() {
  await assertHistoryHost()
  return (
    <HistoryReview
      homeHref={historyHomeHref((await headers()).get('host') ?? '')}
      data={await historyReviewData()}
    />
  )
}
