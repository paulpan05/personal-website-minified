import { requireTravelIdentity } from '@/lib/travel/auth'
import { setPackingItem } from '@/lib/travel/data-server'
import { travelApiHostBlock } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

/** POST { itemId, packed } — owner-only packing toggle. */
export async function POST(request: Request): Promise<Response> {
  const blocked = travelApiHostBlock(request)
  if (blocked) return blocked
  const auth = await requireTravelIdentity(request, ['owner'])
  if ('response' in auth) return auth.response
  let body: { itemId?: unknown; packed?: unknown }
  try {
    body = (await request.json()) as typeof body
  } catch {
    return Response.json({ error: 'invalid JSON' }, { status: 400 })
  }
  if (typeof body.itemId !== 'string' || typeof body.packed !== 'boolean') {
    return Response.json(
      { error: 'expected { itemId: string, packed: boolean }' },
      { status: 400 },
    )
  }
  const result = await setPackingItem(auth.identity, body.itemId, body.packed)
  if (!result.ok) {
    const status = result.error.includes('not found') ? 404 : 503
    return Response.json({ error: result.error }, { status })
  }
  return Response.json(result.data, {
    headers: { 'cache-control': 'no-store' },
  })
}
