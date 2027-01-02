import { handleDraftGet, handleDraftPost } from '@/lib/study/drafts-handler'
import {
  isApologeticsServingHost,
  isHistoryServingHost,
  isFaithTechServingHost,
  isLifeServingHost,
  isPhysicsServingHost,
  isMathServingHost,
  isEconomicsServingHost,
  isStudyServingHost,
} from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'

/**
 * Draft autosave serves study, apologetics, history, math,
 * faithtech, physics, and economics hosts (rubric/code +
 * lecture-progress drafts); other hosts 404. Kind validation
 * and identity scoping live in the handler.
 */
function hostBlock(request: Request): Response | null {
  const host = request.headers.get('host') ?? new URL(request.url).hostname
  return isStudyServingHost(host) ||
    isApologeticsServingHost(host) ||
    isHistoryServingHost(host) ||
    isMathServingHost(host) ||
    isFaithTechServingHost(host) ||
    isPhysicsServingHost(host) ||
    isEconomicsServingHost(host) ||
    isLifeServingHost(host)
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
