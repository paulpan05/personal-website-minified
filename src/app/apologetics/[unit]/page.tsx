import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { ApologeticsUnitPage } from '@/components/Apologetics/ApologeticsApp'
import { BsbDataProvider } from '@/components/Apologetics/ScriptureCitation'
import {
  apologeticsUnitMeta,
  loadApologeticsUnit,
} from '@/lib/apologetics/content'
import { apologeticsUnitExtras } from '@/lib/apologetics/view'
import { assertApologeticsHost } from '@/lib/study/host-guard'
import { apologeticsHomeHref } from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ unit: string }>
}): Promise<Metadata> {
  const unit = apologeticsUnitMeta((await params).unit)
  return {
    title: unit ? `${unit.title} · Apologetics` : 'Apologetics',
    description: unit?.summary,
    robots: { index: false, follow: false },
  }
}

export default async function Page({
  params,
}: {
  params: Promise<{ unit: string }>
}) {
  await assertApologeticsHost()
  const unit = await loadApologeticsUnit((await params).unit)
  if (!unit) notFound()
  const extras = await apologeticsUnitExtras(unit)
  return (
    <BsbDataProvider data={extras.bsb}>
      <ApologeticsUnitPage
        unit={unit}
        trackTitle={extras.trackTitle}
        lecture={extras.lecture}
        glossaryTerms={extras.glossaryTerms}
        homeHref={apologeticsHomeHref((await headers()).get('host') ?? '')}
      />
    </BsbDataProvider>
  )
}
