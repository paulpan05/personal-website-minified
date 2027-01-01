import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { LifeModulePage } from '@/components/Life/LifeApp'
import { LIFE_SUMMARIES, lifeSummary, loadLifeModule } from '@/lib/life/content'
import { lifeLecturesFor } from '@/lib/life/lecture'
import { assertLifeHost } from '@/lib/study/host-guard'
import { lifeHomeHref } from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'
export async function generateMetadata({ params }: { params: Promise<{ track: string; module: string }> }): Promise<Metadata> {
  const p = await params
  const summary = lifeSummary(p.module)
  return {
    title: summary ? `${summary.title} · Practical Life` : 'Practical Life',
  }
}
export default async function Page({ params }: { params: Promise<{ track: string; module: string }> }) {
  await assertLifeHost()
  const p = await params
  const mod = await loadLifeModule(p.track, p.module)
  if (!mod) notFound()
  const index = LIFE_SUMMARIES.findIndex((s) => s.id === mod.id)
  return (
    <LifeModulePage
      homeHref={lifeHomeHref((await headers()).get('host') ?? '')}
      module={mod}
      lectures={lifeLecturesFor(mod.id)}
      nextModule={index + 1 < LIFE_SUMMARIES.length ? LIFE_SUMMARIES[index + 1] : null}
    />
  )
}
