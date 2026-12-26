import { parseApologeticsAudioKey } from '@/lib/apologetics/audio'
import { serveLectureObject } from '@/lib/study/lecture-handler'

/**
 * Apologetics audio/lecture serving: GET|HEAD
 * /api/apologetics-audio/[unit]/[file]
 *
 * Same private R2 bucket (`study-lectures`) and semantics as
 * lectures: whitelist-validated params (manifest units only,
 * audio.mp3/transcript.txt, lecture.mp4/lecture.vtt/
 * lecture-transcript.md for lecture-manifest units), signed
 * expiring media token scoped
 * to `apologetics/<unit>`, Range/ETag. Host guard (apologetics
 * hosts only) lives in the route, mirroring lecture routes.
 */
export async function handleApologeticsAudioGet(
  request: Request,
  params: { unit: string; file: string },
): Promise<Response> {
  const parsed = parseApologeticsAudioKey(params.unit, params.file)
  if (!parsed) {
    return Response.json({ error: 'unknown apologetics audio' }, { status: 404 })
  }
  return serveLectureObject(request, parsed)
}
