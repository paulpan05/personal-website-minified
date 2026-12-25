import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { ApologeticsPractice } from '@/components/Apologetics/ApologeticsApp'
import { apologeticsUnit } from '@/lib/apologetics/content'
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
    title: unit ? `Practice · ${unit.title} · Apologetics` : 'Apologetics',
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
    <ApologeticsPractice
      unit={unit}
      homeHref={apologeticsHomeHref((await headers()).get('host') ?? '')}
    />
  )
}
