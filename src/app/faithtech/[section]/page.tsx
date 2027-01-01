import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { FaithTechSectionPage } from '@/components/FaithTech/FaithTechApp'
import { FAITHTECH_SUMMARIES, faithtechSection } from '@/lib/faithtech/content'
import { assertFaithTechHost } from '@/lib/study/host-guard'
import { faithtechHomeHref } from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'
export async function generateMetadata({ params }: { params: Promise<{ section: string }> }): Promise<Metadata> {
  const section = faithtechSection((await params).section)
  return { title: section ? `${section.title} · Faith Tech` : 'Faith Tech', robots: { index: false, follow: false } }
}
export default async function Page({ params }: { params: Promise<{ section: string }> }) {
  await assertFaithTechHost()
  const section = faithtechSection((await params).section)
  if (!section) notFound()
  return <FaithTechSectionPage homeHref={faithtechHomeHref((await headers()).get('host') ?? '')}
    section={section} units={FAITHTECH_SUMMARIES.filter((u) => u.section === section.number)} />
}
