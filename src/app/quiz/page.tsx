import type { Metadata } from 'next'
import { Suspense } from 'react'
import { EtchQuiz } from '@/components/Etch/EtchApp'
import { headers } from 'next/headers'
import { assertEtchHost } from '@/lib/study/host-guard'
import { etchHomeHref } from '@/lib/study/hosts'
import { BIG_IDEAS_LESSONS } from '@/lib/big-ideas/tracks'
import { loadEtchQuizPool } from '@/lib/big-ideas/unit-data'

export const dynamic = 'force-dynamic'

/**
 * Per-lesson quizzes name their lesson in title and canonical
 * (re-audit Dec 30, 2026: all 48 lesson quizzes were titled
 * "Daily quiz · Etch" with canonical /quiz, indistinguishable
 * from the daily quiz in history/tabs). The daily quiz keeps its
 * own title/canonical; an unknown lesson id is a generic quiz
 * dead end, not the daily quiz.
 */
export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ lesson?: string }>
}): Promise<Metadata> {
  const lessonId = (await searchParams).lesson
  const lesson = lessonId
    ? BIG_IDEAS_LESSONS.find((l) => l.id === lessonId)
    : undefined
  const title = lesson
    ? `${lesson.title} quiz · Etch`
    : lessonId
      ? 'Lesson quiz · Etch'
      : 'Daily quiz · Etch'
  const description = lesson
    ? `Quiz on the Etch lesson “${lesson.title}”.`
    : 'A few questions from Etch lessons you have completed.'
  const canonical = lesson ? `/quiz?lesson=${lesson.id}` : '/quiz'
  return {
    title,
    description,
    robots: { index: false, follow: false },
    alternates: { canonical },
    openGraph: { title, description, type: 'website' },
    twitter: { card: 'summary', title, description },
  }
}

/** Etch daily + per-lesson quiz. Etch hosts only — 404 elsewhere. */
export default async function Page() {
  await assertEtchHost()
  const pool = await loadEtchQuizPool()
  return (
    <Suspense fallback={<p>Loading…</p>}>
      <EtchQuiz
        homeHref={etchHomeHref((await headers()).get('host') ?? '')}
        pool={pool}
      />
    </Suspense>
  )
}
