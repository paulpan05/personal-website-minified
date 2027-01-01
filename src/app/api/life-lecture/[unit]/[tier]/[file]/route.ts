import { handleLifeLectureGet } from '@/lib/life/lecture-handler'
import { lifeApiHostBlock } from '@/lib/study/host-guard'
export const dynamic = 'force-dynamic'
type Params = { params: Promise<{ unit: string; tier: string; file: string }> }
export async function GET(request: Request, { params }: Params): Promise<Response> {
  const block = lifeApiHostBlock(request)
  if (block) return block
  return handleLifeLectureGet(request, await params)
}
export async function HEAD(request: Request, { params }: Params): Promise<Response> {
  const block = lifeApiHostBlock(request)
  if (block) return block
  return handleLifeLectureGet(request, await params)
}
