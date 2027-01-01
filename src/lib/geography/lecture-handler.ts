import { parseGeographyLectureKey } from '@/lib/geography/lecture'
import { serveLectureObject } from '@/lib/study/lecture-handler'

/**
 * Geography lecture serving: GET|HEAD
 * /api/geography-lecture/[unit]/[file]
 *
 * Same private R2 bucket (`study-lectures`) and semantics as
 * Study/apologetics lectures: whitelist-validated params
 * (manifest units + tiers only; short/deep mp4/vtt/transcript),
 * signed expiring media token scoped to `geography/<unit>`
 * (unsigned = 403), Range/ETag. Host guard (geography hosts
 * only) lives in the route.
 */
export async function handleGeographyLectureGet(
  request: Request,
  params: { unit: string; file: string },
): Promise<Response> {
  const parsed = parseGeographyLectureKey(params.unit, params.file)
  if (!parsed) {
    return Response.json({ error: 'unknown geography lecture' }, { status: 404 })
  }
  return serveLectureObject(request, parsed)
}
