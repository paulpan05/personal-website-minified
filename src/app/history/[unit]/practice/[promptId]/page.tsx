import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { HistoryPromptPage } from '@/components/History/HistoryApp'
import { historyUnitSummary } from '@/lib/history/content'
import { loadHistoryUnit } from '@/lib/history/unit-data'
import { assertHistoryHost } from '@/lib/study/host-guard'
import { historyHomeHref } from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Practice · History',
  robots: { index: false, follow: false },
}

export default async function Page({
  params,
}: {
  params: Promise<{ unit: string; promptId: string }>
}) {
  await assertHistoryHost()
  const { unit, promptId } = await params
  if (!historyUnitSummary(unit)) notFound()
  // Pinned corpus load; a failure throws (500), never an empty unit.
  const mod = await loadHistoryUnit(unit)
  if (!mod || !mod.prompts.some((p) => p.id === promptId)) notFound()
  return (
    <HistoryPromptPage
      module={mod}
      promptId={promptId}
      homeHref={historyHomeHref((await headers()).get('host') ?? '')}
    />
  )
}
