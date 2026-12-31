import type { Metadata } from 'next'
import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import { EtchLesson } from '@/components/Etch/EtchApp'
import { findLesson } from '@/lib/big-ideas/tracks'
import { headers } from 'next/headers'
import { assertEtchHost } from '@/lib/study/host-guard'
import {
  etchHomeHref,
  isEarthAstronomyHost,
  isEtchServingHost,
  parentSiteForHost,
} from '@/lib/study/hosts'
import { surfaceNotFoundMetadata } from '@/components/NotFound/SurfaceNotFound'

export const dynamic = 'force-dynamic'

/**
 * Etch lesson route: /<track>/<lesson> (e.g. /finance/compounding),
 * resolved from the track registry (src/lib/big-ideas/tracks.ts).
 * Etch hosts only — 404 on main/study/cooking/writing hosts.
 * Earth/Astronomy subdomains share the segment shape: there
 * /<section>/<slug> is a unit page (dev/previews serve it under
 * /earth-astronomy/<section>/<slug> instead).
 */

export async function generateMetadata({
  params,
}: {
  params: Promise<{ topic: string; lesson: string }>
}): Promise<Metadata> {
  const { topic, lesson: lessonId } = await params
  const host = (await headers()).get('host') ?? ''
  if (isEarthAstronomyHost(host)) {
    const { unitBySlug } = await import('@/lib/earth-astronomy/content')
    const unit = unitBySlug(topic, lessonId)
    return {
      title: unit ? `${unit.title} · Earth & Astronomy` : 'Earth & Astronomy',
      description: unit?.summary,
      robots: { index: false, follow: false },
      alternates: { canonical: `/${topic}/${lessonId}` },
    }
  }
  if (!isEtchServingHost(host)) return surfaceNotFoundMetadata(host)
  const lesson = findLesson(topic, lessonId)
  const title = lesson ? `${lesson.title} · Etch` : 'Etch'
  return {
    title,
    description: lesson?.summary,
    robots: { index: false, follow: false },
    alternates: { canonical: `/${topic}/${lessonId}` },
    openGraph: { title, description: lesson?.summary, type: 'website' },
    twitter: { card: 'summary', title, description: lesson?.summary },
  }
}

export default async function Page({
  params,
}: {
  params: Promise<{ topic: string; lesson: string }>
}) {
  const host = (await headers()).get('host') ?? ''
  if (isEarthAstronomyHost(host)) {
    const { topic, lesson: slug } = await params
    const { unitBySlug } = await import('@/lib/earth-astronomy/content')
    const unit = unitBySlug(topic, slug)
    if (!unit) notFound()
    const { EarthAstronomyUnitPage } =
      await import('@/components/EarthAstronomy/EarthAstronomyApp')
    return (
      <EarthAstronomyUnitPage
        unit={unit}
        basePath=""
        sitesHubHref={parentSiteForHost(host).href}
      />
    )
  }
  await assertEtchHost()
  const { topic, lesson: lessonId } = await params
  const lesson = findLesson(topic, lessonId)
  if (!lesson) notFound()
  return (
    <Suspense fallback={<p>Loading…</p>}>
      <EtchLesson
        lesson={lesson}
        homeHref={etchHomeHref((await headers()).get('host') ?? '')}
      />
    </Suspense>
  )
}
