import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { EarthAstronomyUnitPage } from '@/components/EarthAstronomy/EarthAstronomyApp'
import { loadUnitBySlug, unitMetaBySlug } from '@/lib/earth-astronomy/content'
import {
  EARTH_ASTRONOMY_PREVIEW_HOME_ROUTE,
  isDevServingHost,
  parentSiteForHost,
} from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'

type Params = { params: Promise<{ section: string; slug: string }> }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { section, slug } = await params
  const unit = unitMetaBySlug(section, slug)
  return {
    title: unit ? `${unit.title} · Earth & Astronomy` : 'Earth & Astronomy',
    description: unit?.summary,
    robots: { index: false, follow: false },
  }
}

/**
 * Earth/Astronomy unit on dev/preview hosts
 * (/earth-astronomy/<section>/<slug>). On earth-astronomy hosts the
 * same page serves at /<section>/<slug> via the [topic]/[lesson]
 * dispatch; other real hosts 404.
 */
export default async function Page({ params }: Params) {
  const host = (await headers()).get('host') ?? ''
  if (!isDevServingHost(host)) notFound()
  const { section, slug } = await params
  const unit = await loadUnitBySlug(section, slug)
  if (!unit) notFound()
  return (
    <EarthAstronomyUnitPage
      unit={unit}
      basePath={EARTH_ASTRONOMY_PREVIEW_HOME_ROUTE}
      sitesHubHref={parentSiteForHost(host).href}
    />
  )
}
