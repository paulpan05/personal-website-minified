import { handleHistoryGet } from '@/lib/study/history-handler'
import { studyApiHostBlock } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

export function GET(request: Request): Promise<Response> {
  const block = studyApiHostBlock(request)
  if (block) return Promise.resolve(block)
  return handleHistoryGet(request)
}
