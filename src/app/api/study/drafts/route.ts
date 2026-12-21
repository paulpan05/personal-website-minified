import { handleDraftGet, handleDraftPost } from '@/lib/study/drafts-handler'

export const dynamic = 'force-dynamic'

export function GET(request: Request): Promise<Response> {
  return handleDraftGet(request)
}

export function POST(request: Request): Promise<Response> {
  return handleDraftPost(request)
}
