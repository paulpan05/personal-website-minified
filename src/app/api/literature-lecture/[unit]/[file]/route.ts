import { handleLiteratureLectureGet } from '@/lib/literature/lecture-handler'
import { literatureApiHostBlock } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

type Params = { params: Promise<{ unit: string; file: string }> }

export async function GET(request: Request, { params }: Params): Promise<Response> {
  const block = literatureApiHostBlock(request)
  if (block) return block
  return handleLiteratureLectureGet(request, await params)
}

export async function HEAD(request: Request, { params }: Params): Promise<Response> {
  const block = literatureApiHostBlock(request)
  if (block) return block
  return handleLiteratureLectureGet(request, await params)
}
