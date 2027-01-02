import { parseLifeLectureKey } from './lecture'
import { serveLectureObject } from '@/lib/study/lecture-handler'

export async function handleLifeLectureGet(
  request: Request,
  params: { unit: string; tier: string; file: string },
): Promise<Response> {
  const parsed = parseLifeLectureKey(params.unit, params.tier, params.file)
  if (!parsed) return Response.json({ error: 'unknown life lecture' }, { status: 404 })
  return serveLectureObject(request, parsed)
}
