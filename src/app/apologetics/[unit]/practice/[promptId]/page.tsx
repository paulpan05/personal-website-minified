import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { ApologeticsPromptPage } from '@/components/Apologetics/ApologeticsApp'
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
  params: Promise<{ unit: string; promptId: string }>
}): Promise<Metadata> {
  const { unit: unitId, promptId } = await params
  const unit = apologeticsUnitMeta(unitId)
  const prompt = unit?.prompts.find((p) => p.id === promptId)
  return {
    title: prompt ? `${prompt.title} · Apologetics` : 'Apologetics',
    robots: { index: false, follow: false },
  }
}

export default async function Page({
  params,
}: {
  params: Promise<{ unit: string; promptId: string }>
}) {
  await assertApologeticsHost()
  const { unit: unitId, promptId } = await params
  const unit = await loadApologeticsUnit(unitId)
  if (!unit || !unit.prompts.some((p) => p.id === promptId)) notFound()
  return (
    <ApologeticsPromptPage
      unit={unit}
      promptId={promptId}
      homeHref={apologeticsHomeHref((await headers()).get('host') ?? '')}
    />
  )
}
