import type { Metadata } from 'next'
import { MathHub } from '@/components/Math/MathApp'
import { assertMathPreviewHost } from '@/lib/study/host-guard'
import { mathHubMetadata } from '@/lib/math/page-meta'

export const dynamic = 'force-dynamic'

export function generateMetadata(): Metadata {
  return mathHubMetadata()
}

/**
 * Math hub preview route on dev/preview hosts, where `/` is the
 * personal homepage. Math hosts serve the hub at `/` (root route
 * dispatch) and 404 /math; every other host 404s it too.
 */
export default async function Page() {
  await assertMathPreviewHost()
  return <MathHub basePath="/math" />
}
