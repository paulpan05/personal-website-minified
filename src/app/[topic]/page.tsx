import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { BiologySectionPage } from '@/components/Biology/BiologyApp'
import { EtchTrack } from '@/components/Etch/EtchApp'
import { biologySection, biologySectionData } from '@/lib/biology/registry'
import { WritingArticle } from '@/components/Writing/WritingApp'
import { findTrack } from '@/lib/big-ideas/tracks'
import { findRenderablePiece } from '@/lib/writing/series'
import { loadWritingPiece } from '@/lib/writing/unit-data'
import { writingArticleMetadata } from '@/lib/writing/metadata'
import { surfaceNotFoundMetadata } from '@/components/NotFound/SurfaceNotFound'
import {
  etchHomeHref,
  isBiologyHost,
  isEtchHost,
  isEarthAstronomyHost,
  isEtchServingHost,
  isGeographyHost,
  isMathHost,
  isWritingHost,
  parentSiteForHost,
} from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ topic: string }>
}): Promise<Metadata> {
  const { topic: slug } = await params
  const host = (await headers()).get('host') ?? ''
  if (isMathHost(host)) {
    const { findMathSection } = await import('@/lib/math/registry')
    const { mathSectionMetadata } = await import('@/lib/math/page-meta')
    const section = findMathSection(slug)
    return section
      ? mathSectionMetadata(section)
      : surfaceNotFoundMetadata(host)
  }
  if (isBiologyHost(host)) {
    const section = biologySection(slug)
    return {
      title: section ? `${section.title} · Biology` : 'Biology',
      description: section?.blurb,
      robots: { index: false, follow: false },
    }
  }
  if (isEarthAstronomyHost(host)) {
    const { sectionById } = await import('@/lib/earth-astronomy/content')
    const section = sectionById(slug)
    return {
      title: section
        ? `${section.title} · Earth & Astronomy`
        : 'Earth & Astronomy',
      robots: { index: false, follow: false },
      alternates: { canonical: `/${slug}` },
    }
  }
  if (isEtchServingHost(host)) {
    const track = findTrack(slug)
    const title = track ? `${track.title} · Etch` : 'Etch'
    return {
      title,
      description: track?.summary,
      robots: { index: false, follow: false },
      alternates: { canonical: `/${slug}` },
      openGraph: { title, description: track?.summary, type: 'website' },
      twitter: { card: 'summary', title, description: track?.summary },
    }
  }
  if (isWritingHost(host)) {
    const piece = findRenderablePiece(slug)
    return writingArticleMetadata(host, piece)
  }
  if (isGeographyHost(host) || isEtchHost(host)) {
    return surfaceNotFoundMetadata(host)
  }
  // Main/study/cooking/apologetics hosts 404 this segment; the
  // metadata must name that surface, not Writing.
  return surfaceNotFoundMetadata(host)
}

/**
 * One dynamic segment, several surfaces (Next requires one slug
 * name per dynamic level, and Etch lessons live at
 * /<track>/<lesson>):
 * - Earth/Astronomy subdomains: /<section> is the section index
 *   (earth-a … astronomy-i), resolved from the content registry;
 *   unknown sections 404. Dev/previews serve it under
 *   /earth-astronomy/<section> instead.
 * - Etch hosts (and dev/preview hosts): /<track> is the Etch
 *   track index, resolved from the track registry; unknown
 *   tracks 404.
 * - Writing subdomains: /<slug> is a Writing article; unknown
 *   or forthcoming slugs 404. Dev/previews serve articles under
 *   /writing/<slug> instead.
 * - Every other host (main/study/cooking/apologetics): 404.
 * Static routes (study sections, auth, …) win over this segment
 * and keep their own host guards.
 */
export default async function Page({
  params,
}: {
  params: Promise<{ topic: string }>
}) {
  const { topic: slug } = await params
  const host = (await headers()).get('host') ?? ''
  if (isMathHost(host)) {
    const { findMathSection } = await import('@/lib/math/registry')
    const { MathSectionPage } = await import('@/components/Math/MathApp')
    const section = findMathSection(slug)
    if (!section) notFound()
    return <MathSectionPage section={section} basePath="" />
  }
  if (isBiologyHost(host)) {
    // Biology section index at /<section> on biology hosts.
    const section = biologySection(slug)
    if (!section || section.units.length === 0) notFound()
    return <BiologySectionPage base="/" section={biologySectionData(section)} />
  }
  if (isEarthAstronomyHost(host)) {
    const { sectionById } = await import('@/lib/earth-astronomy/content')
    const section = sectionById(slug)
    if (!section) notFound()
    const { EarthAstronomySectionPage } =
      await import('@/components/EarthAstronomy/EarthAstronomyApp')
    return (
      <EarthAstronomySectionPage
        section={section}
        basePath=""
        sitesHubHref={parentSiteForHost(host).href}
      />
    )
  }
  if (isEtchServingHost(host)) {
    const track = findTrack(slug)
    if (!track) notFound()
    return <EtchTrack track={track} homeHref={etchHomeHref(host)} />
  }
  if (isWritingHost(host)) {
    if (!findRenderablePiece(slug)) notFound()
    const piece = await loadWritingPiece(slug)
    if (!piece) notFound()
    return <WritingArticle host={host} piece={piece} />
  }
  notFound()
}
