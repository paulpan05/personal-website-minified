import { parseLiteratureLectureKey } from './lecture'
import { serveLectureObject } from '@/lib/study/lecture-handler'

/**
 * Literature lecture serving: GET|HEAD
 * /api/literature-lecture/[unit]/[file] — private R2 bucket
 * `study-lectures`, whitelist-validated (manifest modules only;
 * short/deep mp4/vtt/transcript), signed expiring media token
 * scoped to `literature-v1/<slug>`, Range/ETag. Host guard
 * (literature hosts only) lives in the route.
 */
export async function handleLiteratureLectureGet(
  request: Request,
  params: { unit: string; file: string },
): Promise<Response> {
  const parsed = parseLiteratureLectureKey(params.unit, params.file)
  if (!parsed) {
    return Response.json(
      { error: 'unknown literature lecture' },
      { status: 404 },
    )
  }
  return serveLectureObject(request, parsed)
}
