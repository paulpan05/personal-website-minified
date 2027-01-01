import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { FaithTechUnitPage } from '@/components/FaithTech/FaithTechApp'
import { FAITHTECH_SUMMARIES, FAITHTECH_UNITS, faithtechUnit, unitSummary } from '@/lib/faithtech/content'
import { faithtechLecturesFor } from '@/lib/faithtech/lecture'
import { assertFaithTechHost } from '@/lib/study/host-guard'
import { faithtechHomeHref } from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'
export async function generateMetadata({ params }: { params: Promise<{ section: string; unit: string }> }): Promise<Metadata> {
  const p = await params
  const unit = faithtechUnit(p.section, p.unit)
  return { title: unit ? `${unit.title} · Faith Tech` : 'Faith Tech', description: unit?.question, robots: { index: false, follow: false } }
}
export default async function Page({ params }: { params: Promise<{ section: string; unit: string }> }) {
  await assertFaithTechHost()
  const p = await params
  const unit = faithtechUnit(p.section, p.unit)
  if (!unit) notFound()
  const index = FAITHTECH_UNITS.findIndex((u) => u.id === unit.id)
  return <FaithTechUnitPage homeHref={faithtechHomeHref((await headers()).get('host') ?? '')} unit={unit}
    lectures={faithtechLecturesFor(unit.id)}
    prereqUnits={unit.prereqs.map((id) => FAITHTECH_SUMMARIES.find((u) => u.id === id)).filter((u) => u !== undefined)}
    nextUnit={index + 1 < FAITHTECH_UNITS.length ? unitSummary(FAITHTECH_UNITS[index + 1]) : null} />
}
