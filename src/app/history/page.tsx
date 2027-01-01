import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { HistoryHome } from '@/components/History/HistoryApp'
import { historyHomeData } from '@/lib/history/view'
import {
  HISTORY_PREVIEW_HOME_ROUTE,
  isDevServingHost,
} from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'History',
  description:
    'College-level world history, c. 15,000 BCE to 2000: every region, cited study layers, maps, timelines, flashcards, quiz, and source-criticism practice.',
  robots: { index: false, follow: false },
}

/**
 * History home on localhost / Workers preview hosts only, where
 * `/` is the personal homepage. Real hosts 404: history hosts
 * serve home at `/`, other real hosts serve no history routes.
 */
export default async function Page() {
  const host = (await headers()).get('host') ?? ''
  if (!isDevServingHost(host)) notFound()
  return <HistoryHome homeHref={HISTORY_PREVIEW_HOME_ROUTE} data={historyHomeData()} />
}
