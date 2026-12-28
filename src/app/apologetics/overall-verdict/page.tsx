import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { ApologeticsOverallVerdict } from '@/components/Apologetics/ApologeticsApp'
import { assertApologeticsHost } from '@/lib/study/host-guard'
import { apologeticsHomeHref } from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Where the case is strong, and where it is hard · Apologetics',
  description:
    'A plain map of the whole apologetics curriculum: where the case is strong, where it is genuinely contested, and where critics currently have the better of it.',
  robots: { index: false, follow: false },
}

/**
 * Summary map (human-first rebuild, Dec 28, 2026), replacing the
 * aggregate AI verdict at the same URL so existing links keep
 * working. Static segment under /apologetics/*, host-guarded
 * like unit pages; no unit id may be `overall-verdict`
 * (test-enforced).
 */
export default async function Page() {
  await assertApologeticsHost()
  return (
    <ApologeticsOverallVerdict
      homeHref={apologeticsHomeHref((await headers()).get('host') ?? '')}
    />
  )
}
