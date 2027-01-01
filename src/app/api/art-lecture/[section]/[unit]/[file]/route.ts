import { handleArtLectureGet } from '@/lib/art/lecture-handler'
import { artApiHostBlock } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

type Params = {
  params: Promise<{ section: string; unit: string; file: string }>
}

export async function GET(request: Request, { params }: Params): Promise<Response> {
  const block = artApiHostBlock(request)
  if (block) return block
  return handleArtLectureGet(request, await params)
}

export async function HEAD(request: Request, { params }: Params): Promise<Response> {
  const block = artApiHostBlock(request)
  if (block) return block
  return handleArtLectureGet(request, await params)
}
