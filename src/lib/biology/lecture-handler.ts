import { parseBiologyLectureKey } from '@/lib/biology/lecture'
import { serveLectureObject } from '@/lib/study/lecture-handler'

/**
 * Biology lecture serving: GET|HEAD
 * /api/biology-lecture/[section]/[unit]/[file]
 *
 * Same private R2 bucket (`study-lectures`) and semantics as
 * Apologetics lectures: whitelist-validated params (manifest
 * entries only; short/deep mp4/vtt/transcript), signed expiring
 * media token scoped to `biology/<section>/<unit>`, Range/ETag.
 * Host guard (biology hosts only) lives in the route.
 */
export async function handleBiologyLectureGet(
  request: Request,
  params: { section: string; unit: string; file: string },
): Promise<Response> {
  const parsed = parseBiologyLectureKey(params.section, params.unit, params.file)
  if (!parsed) {
    return Response.json({ error: 'unknown biology lecture' }, { status: 404 })
  }
  return serveLectureObject(request, parsed)
}
