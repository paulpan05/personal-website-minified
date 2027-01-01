import { handleLectureGet } from '@/lib/study/lecture-handler'
import {
  economicsApiHostBlock,
  studyApiHostBlock,
} from '@/lib/study/host-guard'
import { isEconomicsSection } from '@/lib/economics/sections'

export const dynamic = 'force-dynamic'

type Params = { params: Promise<{ section: string; unit: string; file: string }> }

/** Lecture files serve on the section's own surface hosts only:
 * economics sections on economics hosts, study sections on study
 * hosts (dev/previews serve both, per existing convention). */
async function hostBlock(request: Request, params: Params): Promise<Response | null> {
  const { section } = await params.params
  return isEconomicsSection(section)
    ? economicsApiHostBlock(request)
    : studyApiHostBlock(request)
}

export async function GET(request: Request, params: Params): Promise<Response> {
  const block = await hostBlock(request, params)
  if (block) return block
  return handleLectureGet(request, await params.params)
}

export async function HEAD(request: Request, params: Params): Promise<Response> {
  const block = await hostBlock(request, params)
  if (block) return block
  return handleLectureGet(request, await params.params)
}
