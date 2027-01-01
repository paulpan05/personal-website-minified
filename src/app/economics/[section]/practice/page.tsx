import { notFound, redirect } from 'next/navigation'
import { assertEconomicsHost } from '@/lib/study/host-guard'
import {
  economicsSectionRoute,
  liveEconomicsSectionBySlug,
} from '@/lib/economics/sections'

export const dynamic = 'force-dynamic'

export default async function EconomicsPracticeIndexPage({
  params,
}: {
  params: Promise<{ section: string }>
}) {
  await assertEconomicsHost()
  const { section: slug } = await params
  const section = liveEconomicsSectionBySlug(slug)
  if (!section) notFound()
  redirect(`${economicsSectionRoute(section)}?tab=practice`)
}
