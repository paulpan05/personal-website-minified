import {
  economicsApiHostBlock,
  mathApiHostBlock,
  studyApiHostBlock,
} from '@/lib/study/host-guard'
import { isDevServingHost, isMathHost } from '@/lib/study/hosts'
import {
  handleMathVideoMetadataGet,
  handleVideoMetadataGet,
} from '@/lib/study/video-metadata-handler'

export const dynamic = 'force-dynamic'

/**
 * Aggregated server-side video metadata (see lectures.ts).
 * GET|HEAD /api/video-metadata — public signed-out like content,
 * host-guarded like every study API.
 */
function dispatch(request: Request): Promise<Response> {
  const host = request.headers.get('host') ?? new URL(request.url).hostname
  const mathPreview =
    isDevServingHost(host) &&
    new URL(request.url).searchParams.get('surface') === 'math'
  if (isMathHost(host) || mathPreview) {
    const block = mathApiHostBlock(request)
    if (block) return Promise.resolve(block)
    return handleMathVideoMetadataGet(request)
  }
  // Study and economics hosts share the aggregate (economics lecture
  // sections are keys in it); 404 only when both guards block.
  const block = studyApiHostBlock(request)
  if (block && economicsApiHostBlock(request)) return Promise.resolve(block)
  return handleVideoMetadataGet(request)
}

export function GET(request: Request): Promise<Response> {
  return dispatch(request)
}

export function HEAD(request: Request): Promise<Response> {
  return dispatch(request)
}
