import { parseFaithtechLectureKey } from './lecture'
import { serveLectureObject } from '@/lib/study/lecture-handler'

export async function handleFaithtechLectureGet(
  request: Request,
  params: { unit: string; tier: string; file: string },
): Promise<Response> {
  const parsed = parseFaithtechLectureKey(params.unit, params.tier, params.file)
  if (!parsed) return Response.json({ error: 'unknown faithtech lecture' }, { status: 404 })
  return serveLectureObject(request, parsed)
}
