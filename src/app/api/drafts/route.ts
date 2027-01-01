import { handleDraftGet, handleDraftPost } from '@/lib/study/drafts-handler'
import {
  isApologeticsServingHost,
  isHistoryServingHost,
  isFaithTechServingHost,
  isMathServingHost,
  isStudyServingHost,
} from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'

/**
 * Draft autosave serves study hosts and apologetics hosts
 * (apologetics-rubric drafts); other hosts 404. Kind validation
 * and identity scoping live in the handler.
 */
function hostBlock(request: Request): Response | null {
  const host = request.headers.get('host') ?? new URL(request.url).hostname
  return (
    isStudyServingHost(host) ||
    isApologeticsServingHost(host) ||
    isHistoryServingHost(host) ||
    isMathServingHost(host) ||
    isFaithTechServingHost(host)
  )
    ? null
    : Response.json({ error: 'not found' }, { status: 404 })
}

export function GET(request: Request): Promise<Response> {
  const block = hostBlock(request)
  if (block) return Promise.resolve(block)
  return handleDraftGet(request)
}

export function POST(request: Request): Promise<Response> {
  const block = hostBlock(request)
  if (block) return Promise.resolve(block)
  return handleDraftPost(request)
}
