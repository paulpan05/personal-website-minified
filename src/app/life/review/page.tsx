import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { LifeReview } from '@/components/Life/LifeApp'
import { LIFE_SUMMARIES } from '@/lib/life/content'
import { assertLifeHost } from '@/lib/study/host-guard'
import { lifeHomeHref } from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Review · Practical Life' }

export default async function Page() {
  await assertLifeHost()
  return (
    <LifeReview
      homeHref={lifeHomeHref((await headers()).get('host') ?? '')}
      modules={LIFE_SUMMARIES}
    />
  )
}
