import { handleStateGet, handleStatePost } from '@/lib/study/state-handler'

export const dynamic = 'force-dynamic'

/**
 * Legacy alias for /api/study/state?section=system-design, kept so old
 * bookmarks/clients keep working. Same Access/JWT gating.
 */
export function GET(request: Request): Promise<Response> {
  return handleStateGet(request, 'system-design')
}

export function POST(request: Request): Promise<Response> {
  return handleStatePost(request, 'system-design')
}
