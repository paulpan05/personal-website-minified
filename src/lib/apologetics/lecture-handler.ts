import { parseApologeticsLectureKey } from '@/lib/apologetics/lecture'
import { serveLectureObject } from '@/lib/study/lecture-handler'

/**
 * Apologetics lecture serving: GET|HEAD
 * /api/apologetics-lecture/[unit]/[file]
 *
 * Same private R2 bucket (`study-lectures`) and semantics as
 * Study lectures: whitelist-validated params (lecture-manifest
 * units only; lecture.mp4/lecture.vtt/lecture-transcript.md),
 * signed expiring media token scoped to `apologetics/<unit>`,
 * Range/ETag. Host guard (apologetics hosts only) lives in the
 * route, mirroring lecture routes. No standalone audio objects
 * are served (removed Dec 25, 2026).
 */
export async function handleApologeticsLectureGet(
  request: Request,
  params: { unit: string; file: string },
): Promise<Response> {
  const parsed = parseApologeticsLectureKey(params.unit, params.file)
  if (!parsed) {
    return Response.json(
      { error: 'unknown apologetics lecture' },
      { status: 404 },
    )
  }
  return serveLectureObject(request, parsed)
}
