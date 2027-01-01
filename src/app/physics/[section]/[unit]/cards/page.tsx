import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PhysicsCardsPage } from '@/components/Physics/PhysicsPages'
import { physicsSection, physicsUnitSummary } from '@/lib/physics/registry'
import { loadPhysicsUnit } from '@/lib/physics/unit-data'
import { physicsUnitHref } from '@/lib/physics/types'
import { assertPhysicsHost } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

type Params = { params: Promise<{ section: string; unit: string }> }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { section: sectionId, unit: unitId } = await params
  const unit = physicsUnitSummary(sectionId, unitId)
  return {
    title: unit ? `Flashcards — ${unit.title} · Physics` : 'Flashcards · Physics',
    robots: { index: false, follow: false },
    alternates: { canonical: `${physicsUnitHref(sectionId, unitId)}/cards` },
  }
}

export default async function Page({ params }: Params) {
  await assertPhysicsHost()
  const { section: sectionId, unit: unitId } = await params
  const section = physicsSection(sectionId)
  const unit = await loadPhysicsUnit(sectionId, unitId)
  if (!section || !unit) notFound()
  return <PhysicsCardsPage section={section} unit={unit} />
}
