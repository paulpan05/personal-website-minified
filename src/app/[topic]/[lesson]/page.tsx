import type { Metadata } from 'next'
import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import { BiologyUnitPage } from '@/components/Biology/BiologyApp'
import { EtchLesson } from '@/components/Etch/EtchApp'
import { biologyUnitMeta, biologyUnitNav } from '@/lib/biology/registry'
import { loadBiologyUnit } from '@/lib/biology/unit-data'
import { biologyLecturesFor } from '@/lib/biology/lecture'
import { findLesson } from '@/lib/big-ideas/tracks'
import { loadEtchLesson } from '@/lib/big-ideas/unit-data'
import { headers } from 'next/headers'
import { assertEtchHost } from '@/lib/study/host-guard'
import {
  etchHomeHref,
  isBiologyHost,
  isEarthAstronomyHost,
  isEtchServingHost,
  isMathHost,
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
  if (isMathHost(host)) {
    const { findMathUnitSummary } = await import('@/lib/math/registry')
    const { mathUnitMetadata } = await import('@/lib/math/page-meta')
    const loc = findMathUnitSummary(topic, lessonId)
    return loc
      ? mathUnitMetadata(loc.section, loc.unit)
      : surfaceNotFoundMetadata(host)
  }
  if (isBiologyHost(host)) {
    const unit = biologyUnitMeta(topic, lessonId)
    return {
      title: unit ? `${unit.title} · Biology` : 'Biology',
      description: unit?.summary,
      robots: { index: false, follow: false },
    }
  }
  if (isEarthAstronomyHost(host)) {
    const { unitMetaBySlug } = await import('@/lib/earth-astronomy/content')
    const unit = unitMetaBySlug(topic, lessonId)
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
  const { topic, lesson: lessonId } = await params
  const host = (await headers()).get('host') ?? ''
  if (isMathHost(host)) {
    const { loadMathUnit } = await import('@/lib/math/unit-data')
    const { MathUnitPage } = await import('@/components/Math/MathApp')
    const loc = await loadMathUnit(topic, lessonId)
    if (!loc) notFound()
    return (
      <MathUnitPage section={loc.section} unit={loc.unit} basePath="" />
    )
  }
  if (isBiologyHost(host)) {
    // Biology unit at /<section>/<unit> on biology hosts.
    const unit = await loadBiologyUnit(topic, lessonId)
    if (!unit) notFound()
    return (
      <BiologyUnitPage
        base="/"
        unit={unit}
        nav={biologyUnitNav(unit)}
        lectures={biologyLecturesFor(unit.sectionId, unit.id)}
      />
    )
  }
  if (isEarthAstronomyHost(host)) {
    const { loadUnitBySlug } = await import('@/lib/earth-astronomy/content')
    const unit = await loadUnitBySlug(topic, lessonId)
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
  if (!findLesson(topic, lessonId)) notFound()
  const lesson = await loadEtchLesson(topic, lessonId)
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
