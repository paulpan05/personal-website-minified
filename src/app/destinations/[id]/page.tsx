import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import {
  TravelBlocked,
  TravelDestination,
  TravelUnavailable,
} from '@/components/Travel/TravelApp'
import { getIdentity } from '@/lib/travel/auth'
import { loadDestinationDetail } from '@/lib/travel/data-server'
import { assertTravelHost } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Travel',
  description: 'Private travel portal.',
  robots: { index: false, follow: false },
}

export default async function DestinationPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  await assertTravelHost()
  const identity = await getIdentity(await headers())
  if (!identity || identity.role !== 'owner') return <TravelBlocked />
  const { id } = await params
  const result = await loadDestinationDetail(identity, id)
  if (!result.ok) return <TravelUnavailable error={result.error} />
  if (!result.data) notFound()
  return <TravelDestination detail={result.data} />
}
