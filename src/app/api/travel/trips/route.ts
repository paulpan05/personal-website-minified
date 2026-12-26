import { requireTravelIdentity } from '@/lib/travel/auth'
import { loadPortalData } from '@/lib/travel/data-server'
import { travelApiHostBlock } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

/**
 * GET trip summaries for the owner (or a scoped service-token
 * caller). Confirmation codes are never in this payload.
 */
export async function GET(request: Request): Promise<Response> {
  const blocked = travelApiHostBlock(request)
  if (blocked) return blocked
  const auth = await requireTravelIdentity(request, ['owner', 'service'])
  if ('response' in auth) return auth.response
  const result = await loadPortalData(auth.identity)
  if (!result.ok) {
    return Response.json({ error: result.error }, { status: 503 })
  }
  return Response.json(
    { trips: result.data.trips },
    { headers: { 'cache-control': 'no-store' } },
  )
}
