import { parseEarthAstronomyLectureKey } from '@/lib/earth-astronomy/lecture'
import { serveLectureObject } from '@/lib/study/lecture-handler'

/**
 * Earth/Astronomy lecture serving: GET|HEAD
 * /api/earth-astronomy-lecture/[unit]/[file]
 *
 * Same private R2 bucket (`study-lectures`) and semantics as Study
 * lectures: whitelist-validated params (unit id shape + lecture file
 * names), signed expiring media token scoped to
 * `earth-astronomy/<unit>`, Range/ETag. Host guard (earth-astronomy
 * hosts + dev/preview) lives in the route, mirroring the apologetics
 * lecture route.
 */
export async function handleEarthAstronomyLectureGet(
  request: Request,
  params: { unit: string; file: string },
): Promise<Response> {
  const parsed = parseEarthAstronomyLectureKey(params.unit, params.file)
  if (!parsed) {
    return Response.json(
      { error: 'unknown earth-astronomy lecture' },
      { status: 404 },
    )
  }
  return serveLectureObject(request, parsed)
}
