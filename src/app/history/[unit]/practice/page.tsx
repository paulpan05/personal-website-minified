import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { HistoryPractice } from '@/components/History/HistoryApp'
import { historyModule } from '@/lib/history/content'
import { assertHistoryHost } from '@/lib/study/host-guard'
import { historyHomeHref } from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ unit: string }>
}): Promise<Metadata> {
  const mod = historyModule((await params).unit)
  return {
    title: mod ? `${mod.title} · Practice · History` : 'History',
    description: mod?.summary,
    robots: { index: false, follow: false },
  }
}

export default async function Page({
  params,
}: {
  params: Promise<{ unit: string }>
}) {
  await assertHistoryHost()
  const mod = historyModule((await params).unit)
  if (!mod) notFound()
  return (
    <HistoryPractice
      module={mod}
      homeHref={historyHomeHref((await headers()).get('host') ?? '')}
    />
  )
}
