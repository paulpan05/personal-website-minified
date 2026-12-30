import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { WritingPrivacy } from '@/components/Writing/WritingApp'
import { writingPrivacyMetadata } from '@/lib/writing/metadata'
import { isDevServingHost } from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const host = (await headers()).get('host') ?? ''
  return writingPrivacyMetadata(host)
}

/**
 * Writing privacy on localhost / Workers preview hosts only, where
 * /privacy is the shared auth-surface privacy page. Writing hosts
 * serve this same page at /privacy (see src/app/privacy/page.tsx);
 * every other real host 404s this route.
 */
export default async function Page() {
  const host = (await headers()).get('host') ?? ''
  if (!isDevServingHost(host)) notFound()
  return <WritingPrivacy host={host} />
}
