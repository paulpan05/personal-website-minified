import { handleEarthAstronomyLectureGet } from '@/lib/earth-astronomy/lecture-handler'
import { earthAstronomyApiHostBlock } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

type Params = { params: Promise<{ unit: string; file: string }> }

export async function GET(
  request: Request,
  { params }: Params,
): Promise<Response> {
  const block = earthAstronomyApiHostBlock(request)
  if (block) return block
  return handleEarthAstronomyLectureGet(request, await params)
}

export async function HEAD(
  request: Request,
  { params }: Params,
): Promise<Response> {
  const block = earthAstronomyApiHostBlock(request)
  if (block) return block
  return handleEarthAstronomyLectureGet(request, await params)
}
