import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { FaithTechSources } from '@/components/FaithTech/FaithTechApp'
import { FAITHTECH_SOURCES } from '@/lib/faithtech/content'
import { assertFaithTechHost } from '@/lib/study/host-guard'
import { faithtechHomeHref } from '@/lib/study/hosts'
export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Sources · Faith Tech', robots: { index: false, follow: false } }
export default async function Page() {
  await assertFaithTechHost()
  return <FaithTechSources homeHref={faithtechHomeHref((await headers()).get('host') ?? '')} sources={FAITHTECH_SOURCES} />
}
