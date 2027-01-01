import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { HistoryPromptPage } from '@/components/History/HistoryApp'
import { historyModule } from '@/lib/history/content'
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
  const mod = historyModule(unit)
  if (!mod || !mod.prompts.some((p) => p.id === promptId)) notFound()
  return (
    <HistoryPromptPage
      module={mod}
      promptId={promptId}
      homeHref={historyHomeHref((await headers()).get('host') ?? '')}
    />
  )
}
