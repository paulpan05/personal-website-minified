import { handleStateGet, handleStatePost } from '@/lib/study/state-handler'
import { isEtchServingHost, isStudyServingHost } from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'

/**
 * Progress state serves study hosts (study sections) and etch hosts
 * (big-ideas key only, scoped in the handler); main/cooking hosts
 * 404. Localhost/previews serve both, per existing convention.
 */
function hostBlock(request: Request): Response | null {
  const host = request.headers.get('host') ?? new URL(request.url).hostname
  return isStudyServingHost(host) || isEtchServingHost(host)
    ? null
    : Response.json({ error: 'not found' }, { status: 404 })
}

export function GET(request: Request): Promise<Response> {
  const block = hostBlock(request)
  if (block) return Promise.resolve(block)
  return handleStateGet(request)
}

export function POST(request: Request): Promise<Response> {
  const block = hostBlock(request)
  if (block) return Promise.resolve(block)
  return handleStatePost(request)
}
