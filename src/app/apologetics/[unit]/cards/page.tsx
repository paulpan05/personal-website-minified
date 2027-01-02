import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { ApologeticsCards } from '@/components/Apologetics/ApologeticsApp'
import { BsbDataProvider } from '@/components/Apologetics/ScriptureCitation'
import { apologeticsUnitBsb } from '@/lib/apologetics/view'
import {
  apologeticsUnitMeta,
  loadApologeticsUnit,
} from '@/lib/apologetics/content'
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
    title: unit ? `Flashcards · ${unit.title} · Apologetics` : 'Apologetics',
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
  return (
    <BsbDataProvider data={await apologeticsUnitBsb(unit)}>
      <ApologeticsCards
        unit={unit}
        homeHref={apologeticsHomeHref((await headers()).get('host') ?? '')}
      />
    </BsbDataProvider>
  )
}
