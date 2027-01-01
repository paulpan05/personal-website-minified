import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { EarthAstronomySectionPage } from '@/components/EarthAstronomy/EarthAstronomyApp'
import { sectionById } from '@/lib/earth-astronomy/content'
import {
  EARTH_ASTRONOMY_PREVIEW_HOME_ROUTE,
  isDevServingHost,
  parentSiteForHost,
} from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'

type Params = { params: Promise<{ section: string }> }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const section = sectionById((await params).section)
  return {
    title: section
      ? `${section.title} · Earth & Astronomy`
      : 'Earth & Astronomy',
    robots: { index: false, follow: false },
  }
}

/**
 * Earth/Astronomy section index on dev/preview hosts
 * (/earth-astronomy/<section>). On earth-astronomy hosts the same
 * page serves at /<section> via the [topic] dispatch; other real
 * hosts 404.
 */
export default async function Page({ params }: Params) {
  const host = (await headers()).get('host') ?? ''
  if (!isDevServingHost(host)) notFound()
  const section = sectionById((await params).section)
  if (!section) notFound()
  return (
    <EarthAstronomySectionPage
      section={section}
      basePath={EARTH_ASTRONOMY_PREVIEW_HOME_ROUTE}
      sitesHubHref={parentSiteForHost(host).href}
    />
  )
}
