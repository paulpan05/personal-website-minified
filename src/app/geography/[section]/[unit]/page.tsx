import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { GeographyUnitPage } from '@/components/Geography/GeographyApp'
import { geographySection, geographyUnit } from '@/lib/geography/content'
import { assertGeographyHost } from '@/lib/study/host-guard'
import { geographyHomeHref } from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'

type Params = { params: Promise<{ section: string; unit: string }> }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { section: sectionSlug, unit: unitId } = await params
  const unit = geographyUnit(sectionSlug, unitId)
  return {
    title: unit ? `${unit.title} · Geography` : 'Geography',
    description: unit?.entry.split('. ')[0],
    robots: { index: false, follow: false },
  }
}

export default async function Page({ params }: Params) {
  await assertGeographyHost()
  const { section: sectionSlug, unit: unitId } = await params
  const section = geographySection(sectionSlug)
  const unit = geographyUnit(sectionSlug, unitId)
  if (!section || !unit) notFound()
  return (
    <GeographyUnitPage
      unit={unit}
      section={section}
      homeHref={geographyHomeHref((await headers()).get('host') ?? '')}
    />
  )
}
