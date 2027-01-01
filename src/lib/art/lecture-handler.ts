import { parseArtLectureKey } from './lecture'
import { serveLectureObject } from '@/lib/study/lecture-handler'

/**
 * Art lecture serving: GET|HEAD
 * /api/art-lecture/[section]/[unit]/[file]
 *
 * Same private R2 bucket (`study-lectures`) and semantics as
 * Study lectures: whitelist-validated params (manifest units and
 * tiers only; short/deep mp4/vtt/transcript), signed expiring
 * media token scoped to `art/<section>/<unit>`, Range/ETag.
 * Host guard (art hosts only) lives in the route.
 */
export async function handleArtLectureGet(
  request: Request,
  params: { section: string; unit: string; file: string },
): Promise<Response> {
  const parsed = parseArtLectureKey(params.section, params.unit, params.file)
  if (!parsed) {
    return Response.json({ error: 'unknown art lecture' }, { status: 404 })
  }
  return serveLectureObject(request, parsed)
}
