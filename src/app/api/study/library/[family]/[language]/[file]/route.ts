import { handleLibraryGet } from '@/lib/study/lecture-handler'

export const dynamic = 'force-dynamic'

type Params = {
  params: Promise<{ family: string; language: string; file: string }>
}

export async function GET(request: Request, { params }: Params): Promise<Response> {
  return handleLibraryGet(request, await params)
}

export async function HEAD(request: Request, { params }: Params): Promise<Response> {
  return handleLibraryGet(request, await params)
}
