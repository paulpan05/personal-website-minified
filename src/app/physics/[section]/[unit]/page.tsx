import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { PhysicsUnitPage } from '@/components/Physics/PhysicsPages'
import { plainText } from '@/lib/physics/math'
import { physicsSection, physicsUnitSummary } from '@/lib/physics/registry'
import { loadPhysicsUnit } from '@/lib/physics/unit-data'
import { physicsUnitHref } from '@/lib/physics/types'
import { assertPhysicsHost } from '@/lib/study/host-guard'
import { isPhysicsServingHost } from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'

type Params = { params: Promise<{ section: string; unit: string }> }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { section: sectionId, unit: unitId } = await params
  const host = (await headers()).get('host') ?? ''
  const unit = isPhysicsServingHost(host)
    ? physicsUnitSummary(sectionId, unitId)
    : undefined
  if (!unit) {
    return {
      title: 'Not found · Physics',
      robots: { index: false, follow: false },
    }
  }
  const title = `${unit.title} · Physics`
  const description = plainText(unit.entry).slice(0, 200)
  return {
    title,
    description,
    robots: { index: false, follow: false },
    alternates: { canonical: physicsUnitHref(sectionId, unitId) },
    openGraph: { title, description, type: 'website' },
    twitter: { card: 'summary', title, description },
  }
}

export default async function Page({ params }: Params) {
  await assertPhysicsHost()
  const { section: sectionId, unit: unitId } = await params
  const section = physicsSection(sectionId)
  const unit = await loadPhysicsUnit(sectionId, unitId)
  if (!section || !unit) notFound()
  return <PhysicsUnitPage section={section} unit={unit} />
}
