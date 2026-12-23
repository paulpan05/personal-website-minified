import { studyApiHostBlock } from '@/lib/study/host-guard'
import { handleVideoMetadataGet } from '@/lib/study/video-metadata-handler'

export const dynamic = 'force-dynamic'

/**
 * Aggregated server-side video metadata (see lectures.ts).
 * GET|HEAD /api/video-metadata — public signed-out like content,
 * host-guarded like every study API.
 */
export async function GET(request: Request): Promise<Response> {
  const block = studyApiHostBlock(request)
  if (block) return block
  return handleVideoMetadataGet(request)
}

export async function HEAD(request: Request): Promise<Response> {
  const block = studyApiHostBlock(request)
  if (block) return block
  return handleVideoMetadataGet(request)
}
