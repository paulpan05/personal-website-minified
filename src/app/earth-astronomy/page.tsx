import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { EarthAstronomyHub } from '@/components/EarthAstronomy/EarthAstronomyApp'
import {
  EARTH_ASTRONOMY_PREVIEW_HOME_ROUTE,
  isDevServingHost,
  parentSiteForHost,
} from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Earth & Astronomy',
  description:
    'College-depth Earth-system science and astronomy/astrophysics: cited units with diagrams, practice, flashcards, quiz, and lectures.',
  robots: { index: false, follow: false },
}

/**
 * Earth/Astronomy hub on localhost / Workers preview hosts only,
 * where `/` is the personal homepage. Real hosts 404: earth-astronomy
 * hosts serve the hub at `/`, every other real host serves no
 * earth-astronomy routes.
 */
export default async function Page() {
  const host = (await headers()).get('host') ?? ''
  if (!isDevServingHost(host)) notFound()
  return (
    <EarthAstronomyHub
      basePath={EARTH_ASTRONOMY_PREVIEW_HOME_ROUTE}
      sitesHubHref={parentSiteForHost(host).href}
    />
  )
}
