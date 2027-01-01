import { handleFaithtechLectureGet } from '@/lib/faithtech/lecture-handler'
import { faithtechApiHostBlock } from '@/lib/study/host-guard'
export const dynamic = 'force-dynamic'
type Params = { params: Promise<{ unit: string; tier: string; file: string }> }
export async function GET(request: Request, { params }: Params): Promise<Response> {
  const block = faithtechApiHostBlock(request)
  if (block) return block
  return handleFaithtechLectureGet(request, await params)
}
export async function HEAD(request: Request, { params }: Params): Promise<Response> {
  const block = faithtechApiHostBlock(request)
  if (block) return block
  return handleFaithtechLectureGet(request, await params)
}
