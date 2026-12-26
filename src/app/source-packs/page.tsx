import type { Metadata } from 'next'
import { headers } from 'next/headers'
import {
  TravelBlocked,
  TravelSourcePacks,
  TravelUnavailable,
} from '@/components/Travel/TravelApp'
import { getIdentity } from '@/lib/travel/auth'
import { loadPortalData } from '@/lib/travel/data-server'
import { assertTravelHost } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Travel',
  description: 'Private travel portal.',
  robots: { index: false, follow: false },
}

export default async function SourcePacksPage() {
  await assertTravelHost()
  const identity = await getIdentity(await headers())
  if (!identity || identity.role !== 'owner') return <TravelBlocked />
  const result = await loadPortalData(identity)
  if (!result.ok) return <TravelUnavailable error={result.error} />
  return <TravelSourcePacks data={result.data} />
}
