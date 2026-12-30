import type { Metadata } from 'next'
import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import { EtchLesson } from '@/components/Etch/EtchApp'
import { findLesson } from '@/lib/big-ideas/tracks'
import { headers } from 'next/headers'
import { assertEtchHost } from '@/lib/study/host-guard'
import { etchHomeHref, isEtchServingHost } from '@/lib/study/hosts'
import { surfaceNotFoundMetadata } from '@/components/NotFound/SurfaceNotFound'

export const dynamic = 'force-dynamic'

/**
 * Etch lesson route: /<track>/<lesson> (e.g. /finance/compounding),
 * resolved from the track registry (src/lib/big-ideas/tracks.ts).
 * Etch hosts only — 404 on main/study/cooking/writing hosts.
 */

export async function generateMetadata({
  params,
}: {
  params: Promise<{ topic: string; lesson: string }>
}): Promise<Metadata> {
  const { topic, lesson: lessonId } = await params
  const host = (await headers()).get('host') ?? ''
  if (!isEtchServingHost(host)) return surfaceNotFoundMetadata(host)
  const lesson = findLesson(topic, lessonId)
  const title = lesson ? `${lesson.title} · Etch` : 'Etch'
  return {
    title,
    description: lesson?.summary,
    robots: { index: false, follow: false },
    alternates: { canonical: `/${topic}/${lessonId}` },
    openGraph: { title, description: lesson?.summary, type: 'website' },
    twitter: { card: 'summary', title, description: lesson?.summary },
  }
}

export default async function Page({
  params,
}: {
  params: Promise<{ topic: string; lesson: string }>
}) {
  await assertEtchHost()
  const { topic, lesson: lessonId } = await params
  const lesson = findLesson(topic, lessonId)
  if (!lesson) notFound()
  return (
    <Suspense fallback={<p>Loading…</p>}>
      <EtchLesson
        lesson={lesson}
        homeHref={etchHomeHref((await headers()).get('host') ?? '')}
      />
    </Suspense>
  )
}
