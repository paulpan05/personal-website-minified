import { handleHistoryLectureGet } from '@/lib/history/lecture-handler'
import { historyApiHostBlock } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

type Params = { params: Promise<{ unit: string; file: string }> }

export async function GET(request: Request, { params }: Params): Promise<Response> {
  const block = historyApiHostBlock(request)
  if (block) return block
  return handleHistoryLectureGet(request, await params)
}

export async function HEAD(request: Request, { params }: Params): Promise<Response> {
  const block = historyApiHostBlock(request)
  if (block) return block
  return handleHistoryLectureGet(request, await params)
}
