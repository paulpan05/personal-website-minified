import { handleGpuPlatformGet } from '@/lib/study/lecture-handler'
import { studyApiHostBlock } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

type Params = {
  params: Promise<{ family: string; platform: string; file: string }>
}

export async function GET(request: Request, { params }: Params): Promise<Response> {
  const block = studyApiHostBlock(request)
  if (block) return block
  return handleGpuPlatformGet(request, await params)
}

export async function HEAD(request: Request, { params }: Params): Promise<Response> {
  const block = studyApiHostBlock(request)
  if (block) return block
  return handleGpuPlatformGet(request, await params)
}
