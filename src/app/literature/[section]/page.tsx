import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { LiteratureSectionPage } from '@/components/Literature/LiteratureApp'
import { literatureSection } from '@/lib/literature/sections'
import { literatureSectionData } from '@/lib/literature/view'
import { assertLiteratureHost } from '@/lib/study/host-guard'
import { literatureHomeHref } from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ section: string }>
}): Promise<Metadata> {
  const def = literatureSection((await params).section)
  return {
    title: def ? `${def.title} · Literature` : 'Literature',
    robots: { index: false, follow: false },
  }
}

export default async function Page({
  params,
}: {
  params: Promise<{ section: string }>
}) {
  await assertLiteratureHost()
  const { section } = await params
  const data = literatureSectionData(section)
  if (!data) notFound()
  return (
    <LiteratureSectionPage
      section={data}
      homeHref={literatureHomeHref((await headers()).get('host') ?? '')}
    />
  )
}
