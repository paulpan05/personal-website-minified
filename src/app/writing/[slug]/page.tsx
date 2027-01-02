import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { WritingArticle } from '@/components/Writing/WritingApp'
import { findRenderablePiece } from '@/lib/writing/series'
import { loadWritingPiece } from '@/lib/writing/unit-data'
import { writingArticleMetadata } from '@/lib/writing/metadata'
import { isDevServingHost } from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const host = (await headers()).get('host') ?? ''
  return writingArticleMetadata(host, findRenderablePiece(slug))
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
  if (!findRenderablePiece(slug)) notFound()
  const piece = await loadWritingPiece(slug)
  if (!piece) notFound()
  return <WritingArticle host={host} piece={piece} />
}
