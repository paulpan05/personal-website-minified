import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { ApologeticsOverallVerdict } from '@/components/Apologetics/ApologeticsApp'
import { assertApologeticsHost } from '@/lib/study/host-guard'
import { apologeticsHomeHref } from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Overall summary and verdict · Apologetics',
  description:
    'The curriculum-level verdict across every apologetics unit, judged blind from the unit verdicts, their evidence bullets, and their cited sources.',
  robots: { index: false, follow: false },
}

/**
 * Overall summary and verdict. Static segment under /apologetics/*,
 * so it serves identically on apologetics hosts (home at `/`) and
 * dev/preview hosts (home at `/apologetics`), host-guarded like
 * unit pages; no unit id may be `overall-verdict` (test-enforced).
 * The verdict text is the blind judge's, shipped unaltered from
 * src/lib/apologetics/overall-verdict.ts.
 */
export default async function Page() {
  await assertApologeticsHost()
  return (
    <ApologeticsOverallVerdict
      homeHref={apologeticsHomeHref((await headers()).get('host') ?? '')}
    />
  )
}
