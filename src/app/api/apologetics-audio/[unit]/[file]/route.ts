import { handleApologeticsAudioGet } from '@/lib/apologetics/audio-handler'
import { apologeticsApiHostBlock } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

type Params = { params: Promise<{ unit: string; file: string }> }

export async function GET(request: Request, { params }: Params): Promise<Response> {
  const block = apologeticsApiHostBlock(request)
  if (block) return block
  return handleApologeticsAudioGet(request, await params)
}

export async function HEAD(request: Request, { params }: Params): Promise<Response> {
  const block = apologeticsApiHostBlock(request)
  if (block) return block
  return handleApologeticsAudioGet(request, await params)
}
