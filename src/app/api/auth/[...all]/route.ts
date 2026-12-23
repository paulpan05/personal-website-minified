import { createAuth } from '@/lib/study/auth'
import { studyApiHostBlock } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

async function handler(request: Request): Promise<Response> {
  const block = studyApiHostBlock(request)
  if (block) return block
  const auth = createAuth(request.headers)
  if (!auth) {
    return Response.json(
      { error: 'auth unavailable: database or secret not configured' },
      { status: 503 },
    )
  }
  return auth.handler(request)
}

export const GET = handler
export const POST = handler
