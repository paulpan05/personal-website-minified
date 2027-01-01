import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { ArtSectionPage } from '@/components/Art/ArtHub'
import { artSectionBySlug } from '@/lib/art/sections'
import { assertArtHost } from '@/lib/study/host-guard'
import { artHomeHref } from '@/lib/study/hosts'
import { artMetadata } from '@/lib/study/page-meta'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ section: string }>
}): Promise<Metadata> {
  const section = artSectionBySlug((await params).section)
  return artMetadata({
    title: section ? `${section.title} · Art` : 'Art',
    description: section?.blurb ?? 'Visual art as a college survey.',
    path: section ? `/art/${section.slug}` : '/art',
  })
}

export default async function Page({
  params,
}: {
  params: Promise<{ section: string }>
}) {
  await assertArtHost()
  const section = artSectionBySlug((await params).section)
  if (!section) notFound()
  return (
    <ArtSectionPage
      section={section}
      homeHref={artHomeHref((await headers()).get('host') ?? '')}
    />
  )
}
