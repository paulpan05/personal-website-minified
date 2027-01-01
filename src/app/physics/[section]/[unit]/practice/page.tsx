import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PhysicsPracticePage } from '@/components/Physics/PhysicsPages'
import { physicsSection, physicsUnit } from '@/lib/physics/registry'
import { physicsUnitHref } from '@/lib/physics/types'
import { assertPhysicsHost } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

type Params = { params: Promise<{ section: string; unit: string }> }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { section: sectionId, unit: unitId } = await params
  const unit = physicsUnit(sectionId, unitId)
  return {
    title: unit ? `Practice — ${unit.title} · Physics` : 'Practice · Physics',
    robots: { index: false, follow: false },
    alternates: {
      canonical: `${physicsUnitHref(sectionId, unitId)}/practice`,
    },
  }
}

export default async function Page({ params }: Params) {
  await assertPhysicsHost()
  const { section: sectionId, unit: unitId } = await params
  const section = physicsSection(sectionId)
  const unit = physicsUnit(sectionId, unitId)
  if (!section || !unit) notFound()
  return <PhysicsPracticePage section={section} unit={unit} />
}
