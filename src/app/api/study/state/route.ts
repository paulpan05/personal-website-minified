import { handleStateGet, handleStatePost } from '@/lib/study/state-handler'

export const dynamic = 'force-dynamic'

export function GET(request: Request): Promise<Response> {
  return handleStateGet(request)
}

export function POST(request: Request): Promise<Response> {
  return handleStatePost(request)
}
