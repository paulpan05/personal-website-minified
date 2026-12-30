import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { WritingIndex } from '@/components/Writing/WritingApp'
import { writingIndexMetadata } from '@/lib/writing/metadata'
import { isDevServingHost } from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const host = (await headers()).get('host') ?? ''
  return writingIndexMetadata(host)
}

/**
 * Writing series index on localhost / Workers preview hosts only,
 * where `/` is the personal homepage. Real hosts 404: writing
 * hosts serve the index at `/`, main/study/cooking/etch serve no
 * Writing routes at all.
 */
export default async function Page() {
  const host = (await headers()).get('host') ?? ''
  if (!isDevServingHost(host)) notFound()
  return <WritingIndex host={host} />
}
