import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { LifeTrackPage } from '@/components/Life/LifeApp'
import { LIFE_SUMMARIES, lifeTrack } from '@/lib/life/content'
import { assertLifeHost } from '@/lib/study/host-guard'
import { lifeHomeHref } from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'
export async function generateMetadata({ params }: { params: Promise<{ track: string }> }): Promise<Metadata> {
  const track = lifeTrack((await params).track)
  return { title: track ? `${track.title} · Practical Life` : 'Practical Life' }
}
export default async function Page({ params }: { params: Promise<{ track: string }> }) {
  await assertLifeHost()
  const track = lifeTrack((await params).track)
  if (!track) notFound()
  return (
    <LifeTrackPage
      homeHref={lifeHomeHref((await headers()).get('host') ?? '')}
      track={track}
      modules={LIFE_SUMMARIES.filter((m) => m.track === track.code)}
    />
  )
}
