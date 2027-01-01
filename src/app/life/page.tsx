import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { LifeHome } from '@/components/Life/LifeApp'
import { LIFE_SUMMARIES, LIFE_TRACKS } from '@/lib/life/content'
import { LIFE_PREVIEW_HOME_ROUTE, isDevServingHost } from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = {
  title: 'Practical Life',
  description:
    'The practical competence of adult life: health, money, home, work, law and safety, relationships, digital life, and life administration, taught in depth with cited sources.',
}

/** Preview home only; life hosts serve home at `/`, other hosts 404. */
export default async function Page() {
  const host = (await headers()).get('host') ?? ''
  if (!isDevServingHost(host)) notFound()
  return <LifeHome homeHref={LIFE_PREVIEW_HOME_ROUTE} tracks={LIFE_TRACKS} modules={LIFE_SUMMARIES} />
}
