import { requireTravelIdentity } from '@/lib/travel/auth'
import { loadPortalData } from '@/lib/travel/data-server'
import { travelApiHostBlock } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

/**
 * GET destination summaries for the owner (or a scoped
 * service-token caller).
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
    {
      destinations: result.data.destinations.map(
        ({ destination, prepDone, prepTotal }) => ({
          id: destination.id,
          name: destination.name,
          country: destination.country,
          region: destination.region,
          status: destination.status,
          prepDone,
          prepTotal,
        }),
      ),
    },
    { headers: { 'cache-control': 'no-store' } },
  )
}
