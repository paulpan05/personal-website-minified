import { parseHistoryLectureKey } from '@/lib/history/lecture'
import { serveLectureObject } from '@/lib/study/lecture-handler'
/** GET|HEAD /api/history-lecture/[unit]/[file]: whitelist files under
 * R2 `history/<unit>/`, signed token scope = that directory (issued
 * via /api/media-token?scope=history:<unit>), Range/ETag via shared
 * serving. Host guard lives in the route. */
export async function handleHistoryLectureGet(request: Request, params: { unit: string; file: string }): Promise<Response> {
  const parsed = parseHistoryLectureKey(params.unit, params.file)
  if (!parsed) return Response.json({ error: 'unknown history lecture' }, { status: 404 })
  return serveLectureObject(request, parsed)
}
