import { handleStateGet, handleStatePost } from '@/lib/study/state-handler'
import {
  isApologeticsServingHost,
  isBiologyServingHost,
  isArtServingHost,
  isEtchServingHost,
  isHistoryServingHost,
  isMathServingHost,
  isLiteratureServingHost,
  isStudyServingHost,
} from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'

/**
 * Progress state serves study hosts (study sections), etch hosts
 * (big-ideas key only), apologetics hosts (apologetics key only),
 * and art hosts (art key only), scoped in the handler;
 * main/cooking hosts 404.
 * Localhost/previews serve all, per existing convention.
 */
function hostBlock(request: Request): Response | null {
  const host = request.headers.get('host') ?? new URL(request.url).hostname
  return isStudyServingHost(host) ||
    isEtchServingHost(host) ||
    isApologeticsServingHost(host) ||
    isHistoryServingHost(host) ||
    isMathServingHost(host) ||
    isBiologyServingHost(host) ||
    isLiteratureServingHost(host) ||
    isArtServingHost(host)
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
