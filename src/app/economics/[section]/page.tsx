import type { Metadata } from 'next'
import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import StudyGate from '@/components/Study/StudyGate'
import { SectionFallback } from '@/components/Study/SectionFallback'
import EconomicsSection from '@/components/Economics/EconomicsSection'
import { loadEconomicsSection } from '@/lib/economics/unit-data'
import { assertEconomicsHost } from '@/lib/study/host-guard'
import { studyMetadata } from '@/lib/study/page-meta'
import {
  economicsSectionRoute,
  liveEconomicsSectionBySlug,
} from '@/lib/economics/sections'

export const dynamic = 'force-dynamic'

type Params = { params: Promise<{ section: string }> }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { section: slug } = await params
  const section = liveEconomicsSectionBySlug(slug)
  if (!section) {
    return { title: 'Page not found', robots: { index: false, follow: false } }
  }
  return studyMetadata({
    title: `${section.label} — Economics & Finance`,
    description: section.blurb,
    path: economicsSectionRoute(section),
  })
}

export default async function EconomicsSectionPage({ params }: Params) {
  await assertEconomicsHost()
  const { section: slug } = await params
  const section = liveEconomicsSectionBySlug(slug)
  if (!section) notFound()
  const content = await loadEconomicsSection(section.number)
  if (!content) notFound()
  return (
    <StudyGate
      backHref="/economics"
      backLabel="Economics & Finance"
      title={`${section.number}. ${section.label}`}
      intro={<p>{section.blurb}</p>}
    >
      <Suspense
        fallback={<SectionFallback route={economicsSectionRoute(section)} />}
      >
        <EconomicsSection section={section} content={content} />
      </Suspense>
    </StudyGate>
  )
}
