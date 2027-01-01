import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import {
  PhysicsCodePage,
  PhysicsPracticeItemPage,
} from '@/components/Physics/PhysicsPages'
import { physicsSection, physicsUnitSummary } from '@/lib/physics/registry'
import { loadPhysicsUnit } from '@/lib/physics/unit-data'
import { physicsCodeId, physicsPracticeId } from '@/lib/physics/types'
import { assertPhysicsHost } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

type Params = {
  params: Promise<{ section: string; unit: string; itemId: string }>
}

async function resolve(sectionId: string, unitId: string, itemId: string) {
  const section = physicsSection(sectionId)
  const unit = await loadPhysicsUnit(sectionId, unitId)
  if (!section || !unit) return null
  if (itemId === physicsCodeId(unit.id)) {
    return unit.codeExercise
      ? { section, unit, kind: 'code' as const, index: -1 }
      : null
  }
  const index = unit.practice.findIndex(
    (_, i) => physicsPracticeId(unit.id, i) === itemId,
  )
  if (index < 0) return null
  return { section, unit, kind: 'practice' as const, index }
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { section: sectionId, unit: unitId, itemId } = await params
  const found = await resolve(sectionId, unitId, itemId)
  const itemTitle = found
    ? found.kind === 'code'
      ? found.unit.codeExercise?.title
      : found.unit.practice[found.index].title
    : undefined
  return {
    title: itemTitle ? `${itemTitle} · Physics` : 'Practice · Physics',
    robots: { index: false, follow: false },
  }
}

export default async function Page({ params }: Params) {
  await assertPhysicsHost()
  const { section: sectionId, unit: unitId, itemId } = await params
  const found = await resolve(sectionId, unitId, itemId)
  if (!found) notFound()
  return found.kind === 'code' ? (
    <PhysicsCodePage section={found.section} unit={found.unit} />
  ) : (
    <PhysicsPracticeItemPage
      section={found.section}
      unit={found.unit}
      itemIndex={found.index}
    />
  )
}
