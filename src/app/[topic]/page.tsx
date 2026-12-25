import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { WritingArticle } from '@/components/Writing/WritingApp'
import { findRenderablePiece } from '@/lib/writing/series'
import { assertWritingArticleHost } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ topic: string }>
}): Promise<Metadata> {
  const { topic: slug } = await params
  const piece = findRenderablePiece(slug)
  return {
    title: piece ? `${piece.title} · Writing` : 'Writing',
    description: piece?.oneLiner,
    robots: { index: false, follow: false },
  }
}

/**
 * Writing article at /<slug> on the writing subdomains only. The
 * segment folder is [topic] (the Etch lesson route's name) because
 * Next requires one slug name per dynamic level; the value here is
 * the article slug.
 * Every other host 404s (dev/previews use /writing/<slug>), and
 * unknown or forthcoming slugs 404 on writing hosts too. Static
 * routes (study sections, auth, …) win over this segment and keep
 * their own host guards, so they still 404 on writing hosts.
 */
export default async function Page({
  params,
}: {
  params: Promise<{ topic: string }>
}) {
  await assertWritingArticleHost()
  const { topic: slug } = await params
  const piece = findRenderablePiece(slug)
  if (!piece) notFound()
  const host = (await headers()).get('host') ?? ''
  return <WritingArticle host={host} piece={piece} />
}
