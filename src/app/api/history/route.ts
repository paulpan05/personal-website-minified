import { handleHistoryGet } from '@/lib/study/history-handler'
import {
  isApologeticsServingHost,
  isHistoryServingHost,
  isPhysicsServingHost,
  isStudyServingHost,
} from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'

/**
 * History detail serves study, apologetics, history, and
 * physics hosts (rubric attempts); other hosts 404.
 */
function hostBlock(request: Request): Response | null {
  const host = request.headers.get('host') ?? new URL(request.url).hostname
  return (
    isStudyServingHost(host) ||
    isApologeticsServingHost(host) ||
    isHistoryServingHost(host) ||
    isPhysicsServingHost(host)
  )
    ? null
    : Response.json({ error: 'not found' }, { status: 404 })
}

export function GET(request: Request): Promise<Response> {
  const block = hostBlock(request)
  if (block) return Promise.resolve(block)
  return handleHistoryGet(request)
}
