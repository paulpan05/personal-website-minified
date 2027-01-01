import { parseMathLectureKey } from '@/lib/math/lecture'
import { mathApiHostBlock } from '@/lib/study/host-guard'
import { serveLectureObject } from '@/lib/study/lecture-handler'

export const dynamic = 'force-dynamic'

type Params = {
  params: Promise<{ section: string; unit: string; file: string }>
}

/**
 * Math lecture files: GET|HEAD /api/math-lecture/[section]/[unit]/[file]
 * serves math/<section>/<unit>/<file> from the private R2 bucket
 * with the shared whitelist/Range/ETag/token semantics. Math
 * hosts only (dev/preview included); other hosts 404.
 */
async function handle(request: Request, params: Params['params']) {
  const block = mathApiHostBlock(request)
  if (block) return block
  const { section, unit, file } = await params
  const parsed = parseMathLectureKey(section, unit, file)
  if (!parsed) {
    return Response.json({ error: 'unknown lecture file' }, { status: 404 })
  }
  return serveLectureObject(request, parsed)
}

export function GET(request: Request, { params }: Params): Promise<Response> {
  return handle(request, params)
}

export function HEAD(request: Request, { params }: Params): Promise<Response> {
  return handle(request, params)
}
