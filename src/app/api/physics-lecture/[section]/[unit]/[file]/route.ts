import { parsePhysicsLectureKey } from '@/lib/physics/lecture-server'
import { physicsApiHostBlock } from '@/lib/study/host-guard'
import { serveLectureObject } from '@/lib/study/lecture-handler'

export const dynamic = 'force-dynamic'

type Params = {
  params: Promise<{ section: string; unit: string; file: string }>
}

/**
 * Physics lecture serving: GET|HEAD
 * /api/physics-lecture/[section]/[unit]/[file]
 *
 * Same private R2 bucket (`study-lectures`) and semantics as
 * Study lectures: whitelist-validated params (registry units
 * only; short/deep mp4/vtt/transcript + metadata.json sidecar),
 * signed expiring media token scoped to
 * `physics/<section>/<unit>`, Range/ETag. A unit whose lectures
 * are not uploaded yet 404s here and the player renders its
 * empty state. Host guard (physics hosts only) mirrors the
 * other lecture routes.
 */
async function handle(request: Request, { params }: Params): Promise<Response> {
  const block = physicsApiHostBlock(request)
  if (block) return block
  const { section, unit, file } = await params
  const parsed = parsePhysicsLectureKey(section, unit, file)
  if (!parsed) {
    return Response.json({ error: 'unknown physics lecture' }, { status: 404 })
  }
  return serveLectureObject(request, parsed)
}

export function GET(request: Request, context: Params): Promise<Response> {
  return handle(request, context)
}

export function HEAD(request: Request, context: Params): Promise<Response> {
  return handle(request, context)
}
