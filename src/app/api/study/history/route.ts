import { handleHistoryGet } from '@/lib/study/history-handler'

export const dynamic = 'force-dynamic'

export function GET(request: Request): Promise<Response> {
  return handleHistoryGet(request)
}
