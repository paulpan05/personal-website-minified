import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { MathUnitPage } from '@/components/Math/MathApp'
import { assertMathPreviewHost } from '@/lib/study/host-guard'
import { mathUnitMetadata } from '@/lib/math/page-meta'
import { findMathUnitSummary } from '@/lib/math/registry'
import { loadMathUnit } from '@/lib/math/unit-data'

export const dynamic = 'force-dynamic'

type Params = { params: Promise<{ section: string; unit: string }> }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { section, unit } = await params
  const loc = findMathUnitSummary(section, unit)
  return loc ? mathUnitMetadata(loc.section, loc.unit) : { title: 'Math' }
}

/** Preview unit route (dev/preview only); math hosts use /<section>/<unit>. */
export default async function Page({ params }: Params) {
  await assertMathPreviewHost()
  const { section, unit } = await params
  const loc = await loadMathUnit(section, unit)
  if (!loc) notFound()
  return <MathUnitPage section={loc.section} unit={loc.unit} basePath="/math" />
}
