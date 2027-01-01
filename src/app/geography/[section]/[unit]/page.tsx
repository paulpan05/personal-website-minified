import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { GeographyUnitPage } from '@/components/Geography/GeographyApp'
import {
  geographySection,
  geographyUnitSummary,
} from '@/lib/geography/content'
import {
  loadGeographyMapData,
  loadGeographyUnit,
} from '@/lib/geography/unit-data'
import { assertGeographyHost } from '@/lib/study/host-guard'
import { geographyHomeHref } from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'

type Params = { params: Promise<{ section: string; unit: string }> }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { section: sectionSlug, unit: unitId } = await params
  const unit = geographyUnitSummary(sectionSlug, unitId)
  return {
    title: unit ? `${unit.title} · Geography` : 'Geography',
    description: unit?.entryLead,
    robots: { index: false, follow: false },
  }
}

export default async function Page({ params }: Params) {
  await assertGeographyHost()
  const { section: sectionSlug, unit: unitId } = await params
  const section = geographySection(sectionSlug)
  if (!section || !geographyUnitSummary(sectionSlug, unitId)) notFound()
  // Pinned corpus load; a failure throws (500), never an empty unit.
  const [unit, mapData] = await Promise.all([
    loadGeographyUnit(sectionSlug, unitId),
    loadGeographyMapData(),
  ])
  if (!unit) notFound()
  return (
    <GeographyUnitPage
      unit={unit}
      section={section}
      mapData={mapData}
      homeHref={geographyHomeHref((await headers()).get('host') ?? '')}
    />
  )
}
