import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { HistoryModulePage } from '@/components/History/HistoryApp'
import { historyModule } from '@/lib/history/content'
import { historyUnitNav } from '@/lib/history/view'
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
    title: mod ? `${mod.title} · History` : 'History',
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
    <HistoryModulePage
      module={mod}
      nav={historyUnitNav(mod)}
      homeHref={historyHomeHref((await headers()).get('host') ?? '')}
    />
  )
}
