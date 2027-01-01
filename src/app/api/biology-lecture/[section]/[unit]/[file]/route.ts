import { handleBiologyLectureGet } from '@/lib/biology/lecture-handler'
import { biologyApiHostBlock } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

type Params = {
  params: Promise<{ section: string; unit: string; file: string }>
}

export async function GET(request: Request, { params }: Params): Promise<Response> {
  const block = biologyApiHostBlock(request)
  if (block) return block
  return handleBiologyLectureGet(request, await params)
}

export async function HEAD(request: Request, { params }: Params): Promise<Response> {
  const block = biologyApiHostBlock(request)
  if (block) return block
  return handleBiologyLectureGet(request, await params)
}
