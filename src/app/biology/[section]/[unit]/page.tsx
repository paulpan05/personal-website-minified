import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { BiologyUnitPage } from '@/components/Biology/BiologyApp'
import { biologyUnit } from '@/lib/biology/registry'
import { isDevServingHost } from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ section: string; unit: string }>
}): Promise<Metadata> {
  const { section, unit: unitId } = await params
  const unit = biologyUnit(section, unitId)
  return {
    title: unit ? `${unit.title} · Biology` : 'Biology',
    description: unit?.summary,
    robots: { index: false, follow: false },
  }
}

/** Preview unit page; biology hosts serve /<section>/<unit> instead. */
export default async function Page({
  params,
}: {
  params: Promise<{ section: string; unit: string }>
}) {
  const host = (await headers()).get('host') ?? ''
  if (!isDevServingHost(host)) notFound()
  const { section, unit: unitId } = await params
  const unit = biologyUnit(section, unitId)
  if (!unit) notFound()
  return <BiologyUnitPage base="/biology" unit={unit} />
}
