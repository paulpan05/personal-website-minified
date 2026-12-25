import type { Metadata } from 'next'
import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import { EtchLesson } from '@/components/Etch/EtchApp'
import { BIG_IDEAS_LESSONS } from '@/lib/big-ideas/content'
import { headers } from 'next/headers'
import { assertEtchHost } from '@/lib/study/host-guard'
import { etchHomeHref } from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'

/**
 * Etch lesson route: /<topic>/<lesson> (e.g. /finance/compounding).
 * Topic segment keeps future tracks addressable without a catalog
 * page. Etch hosts only — 404 on main/study/cooking hosts.
 */
function findLesson(topic: string, lessonId: string) {
  return BIG_IDEAS_LESSONS.find(
    (lesson) =>
      lesson.topic.toLowerCase() === topic && lesson.id === lessonId,
  )
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ topic: string; lesson: string }>
}): Promise<Metadata> {
  const { topic, lesson: lessonId } = await params
  const lesson = findLesson(topic, lessonId)
  return {
    title: lesson ? `${lesson.title} · Etch` : 'Etch',
    description: lesson?.summary,
    robots: { index: false, follow: false },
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
