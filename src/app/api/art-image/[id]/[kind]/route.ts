import { handleArtImageGet } from '@/lib/art/image-handler'
import { artApiHostBlock } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

type Params = { params: Promise<{ id: string; kind: string }> }

export async function GET(request: Request, { params }: Params): Promise<Response> {
  const block = artApiHostBlock(request)
  if (block) return block
  return handleArtImageGet(request, await params)
}

export async function HEAD(request: Request, { params }: Params): Promise<Response> {
  const block = artApiHostBlock(request)
  if (block) return block
  return handleArtImageGet(request, await params)
}
