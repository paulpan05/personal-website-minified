import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { ApologeticsObjectionFinder } from '@/components/Apologetics/ApologeticsApp'
import { apologeticsObjectionData } from '@/lib/apologetics/view'
import { assertApologeticsHost } from '@/lib/study/host-guard'
import { apologeticsHomeHref } from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Objection finder · Apologetics',
  description:
    'Search every apologetics unit by what a person actually says, filter by setting, and read a three-sentence response.',
  robots: { index: false, follow: false },
}

/**
 * Objection finder. Static segment under /apologetics/*, so it
 * serves identically on apologetics hosts (home at `/`) and
 * dev/preview hosts (home at `/apologetics`), host-guarded like
 * unit pages; no unit id may be `objections` (test-enforced).
 */
export default async function Page() {
  await assertApologeticsHost()
  return (
    <ApologeticsObjectionFinder
      homeHref={apologeticsHomeHref((await headers()).get('host') ?? '')}
      {...(await apologeticsObjectionData())}
    />
  )
}
