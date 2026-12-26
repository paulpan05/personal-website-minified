import { requireTravelIdentity } from '@/lib/travel/auth'
import { setPrepItem } from '@/lib/travel/data-server'
import { travelApiHostBlock } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

/** POST { itemId, done } — owner-only prep checklist toggle. */
export async function POST(request: Request): Promise<Response> {
  const blocked = travelApiHostBlock(request)
  if (blocked) return blocked
  const auth = await requireTravelIdentity(request, ['owner'])
  if ('response' in auth) return auth.response
  let body: { itemId?: unknown; done?: unknown }
  try {
    body = (await request.json()) as typeof body
  } catch {
    return Response.json({ error: 'invalid JSON' }, { status: 400 })
  }
  if (typeof body.itemId !== 'string' || typeof body.done !== 'boolean') {
    return Response.json(
      { error: 'expected { itemId: string, done: boolean }' },
      { status: 400 },
    )
  }
  const result = await setPrepItem(auth.identity, body.itemId, body.done)
  if (!result.ok) {
    const status = result.error.includes('not found') ? 404 : 503
    return Response.json({ error: result.error }, { status })
  }
  return Response.json(result.data, {
    headers: { 'cache-control': 'no-store' },
  })
}
