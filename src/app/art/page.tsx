import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { ArtHub } from '@/components/Art/ArtHub'
import { ART_PREVIEW_HOME_ROUTE, isDevServingHost } from '@/lib/study/hosts'
import { artMetadata } from '@/lib/study/page-meta'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = artMetadata({
  title: 'Art',
  description:
    'Visual art as a college survey: seeing, materials, global history, architecture, design and film, studio practice, theory, and museums.',
  path: ART_PREVIEW_HOME_ROUTE,
})

/**
 * Art home on localhost / Workers preview hosts only, where `/` is
 * the personal homepage. Real hosts 404: art hosts serve home at
 * `/`, other hosts serve no Art routes.
 */
export default async function Page() {
  const host = (await headers()).get('host') ?? ''
  if (!isDevServingHost(host)) notFound()
  return <ArtHub homeHref={ART_PREVIEW_HOME_ROUTE} />
}
