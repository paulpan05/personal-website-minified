import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import {
  TravelBlocked,
  TravelTrip,
  TravelUnavailable,
} from '@/components/Travel/TravelApp'
import { getIdentity } from '@/lib/travel/auth'
import { loadTripDetail } from '@/lib/travel/data-server'
import { assertTravelHost } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

// No trip details in titles/metadata, ever.
export const metadata: Metadata = {
  title: 'Travel',
  robots: { index: false, follow: false },
}

export default async function TripPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  await assertTravelHost()
  const identity = await getIdentity(await headers())
  if (!identity || identity.role !== 'owner') return <TravelBlocked />
  const { id } = await params
  const result = await loadTripDetail(identity, id)
  if (!result.ok) return <TravelUnavailable error={result.error} />
  if (!result.data) notFound()
  return <TravelTrip detail={result.data} />
}
