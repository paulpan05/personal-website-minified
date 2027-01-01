import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { BiologySectionPage } from '@/components/Biology/BiologyApp'
import { biologySection, biologySectionData } from '@/lib/biology/registry'
import { isDevServingHost } from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ section: string }>
}): Promise<Metadata> {
  const section = biologySection((await params).section)
  return {
    title: section ? `${section.title} · Biology` : 'Biology',
    description: section?.blurb,
    robots: { index: false, follow: false },
  }
}

/** Preview section index; biology hosts serve /<section> instead. */
export default async function Page({
  params,
}: {
  params: Promise<{ section: string }>
}) {
  const host = (await headers()).get('host') ?? ''
  if (!isDevServingHost(host)) notFound()
  const section = biologySection((await params).section)
  if (!section || section.units.length === 0) notFound()
  return <BiologySectionPage base="/biology" section={biologySectionData(section)} />
}
