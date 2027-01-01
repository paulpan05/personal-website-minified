import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { ApologeticsUnitPage } from '@/components/Apologetics/ApologeticsApp'
import { apologeticsUnit } from '@/lib/apologetics/content'
import { apologeticsUnitExtras } from '@/lib/apologetics/view'
import { assertApologeticsHost } from '@/lib/study/host-guard'
import { apologeticsHomeHref } from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ unit: string }>
}): Promise<Metadata> {
  const unit = apologeticsUnit((await params).unit)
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
  const unit = apologeticsUnit((await params).unit)
  if (!unit) notFound()
  return (
    <ApologeticsUnitPage
      unit={unit}
      {...apologeticsUnitExtras(unit)}
      homeHref={apologeticsHomeHref((await headers()).get('host') ?? '')}
    />
  )
}
