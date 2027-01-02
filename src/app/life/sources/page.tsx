import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { LifeSources } from '@/components/Life/LifeApp'
import { LIFE_TRACKS, loadLifeTrack } from '@/lib/life/content'
import type { LifeSource } from '@/lib/life/types'
import { assertLifeHost } from '@/lib/study/host-guard'
import { lifeHomeHref } from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Sources · Practical Life' }

export default async function Page() {
  await assertLifeHost()
  const byUrl = new Map<string, LifeSource>()
  for (const track of LIFE_TRACKS) {
    for (const mod of await loadLifeTrack(track.code)) {
      for (const source of mod.sources) {
        if (!byUrl.has(source.url)) byUrl.set(source.url, source)
      }
    }
  }
  const sources = [...byUrl.values()].sort((a, b) => a.title.localeCompare(b.title))
  return (
    <LifeSources
      homeHref={lifeHomeHref((await headers()).get('host') ?? '')}
      sources={sources}
    />
  )
}
