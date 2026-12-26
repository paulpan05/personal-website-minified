import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import {
  TravelBlocked,
  TravelHome,
  TravelUnavailable,
} from '@/components/Travel/TravelApp'
import { getIdentity } from '@/lib/travel/auth'
import { loadPortalData } from '@/lib/travel/data-server'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Travel',
  description: 'Private travel portal.',
  robots: { index: false, follow: false },
}

/**
 * Localhost-only preview home (root is the personal homepage
 * there). 404 on every real host — travel hosts serve home at
 * `/`, and no other host may serve travel at all.
 */
export default async function TravelPreviewHome() {
  const requestHeaders = await headers()
  const host = (requestHeaders.get('host') ?? '').toLowerCase().split(':')[0]
  if (host !== 'localhost' && host !== '127.0.0.1') notFound()
  const identity = await getIdentity(requestHeaders)
  if (!identity || identity.role !== 'owner') return <TravelBlocked />
  const result = await loadPortalData(identity)
  if (!result.ok) return <TravelUnavailable error={result.error} />
  return <TravelHome identity={identity} data={result.data} />
}
