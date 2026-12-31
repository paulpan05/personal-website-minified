import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { MathSectionPage } from '@/components/Math/MathApp'
import { assertMathPreviewHost } from '@/lib/study/host-guard'
import { mathSectionMetadata } from '@/lib/math/page-meta'
import { findMathSection } from '@/lib/math/registry'

export const dynamic = 'force-dynamic'

type Params = { params: Promise<{ section: string }> }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const section = findMathSection((await params).section)
  return section ? mathSectionMetadata(section) : { title: 'Math' }
}

/** Preview section route (dev/preview only); math hosts use /<section>. */
export default async function Page({ params }: Params) {
  await assertMathPreviewHost()
  const section = findMathSection((await params).section)
  if (!section) notFound()
  return <MathSectionPage section={section} basePath="/math" />
}
