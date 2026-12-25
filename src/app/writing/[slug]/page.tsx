import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { WritingArticle } from '@/components/Writing/WritingApp'
import { findRenderablePiece } from '@/lib/writing/series'
import { isDevServingHost } from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const piece = findRenderablePiece(slug)
  return {
    title: piece ? `${piece.title} · Writing` : 'Writing',
    description: piece?.oneLiner,
    robots: { index: false, follow: false },
  }
}

/**
 * Writing article on localhost / Workers preview hosts only, under
 * /writing/<slug>. Real hosts 404: writing hosts serve articles at
 * /<slug>, main/study/cooking/etch serve no Writing routes.
 * Forthcoming pieces have no page yet and 404 everywhere.
 */
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const host = (await headers()).get('host') ?? ''
  if (!isDevServingHost(host)) notFound()
  const { slug } = await params
  const piece = findRenderablePiece(slug)
  if (!piece) notFound()
  return <WritingArticle host={host} piece={piece} />
}
