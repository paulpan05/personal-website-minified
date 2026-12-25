import type { Metadata } from 'next'
import { Suspense } from 'react'
import StudyGate from '@/components/Study/StudyGate'
import MobileSection from '@/components/Study/MobileSection'
import { assertStudyHost } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: `Mobile Study — Study Hub`,
  description:
    'Mobile development study plan, basics to advanced, both iOS and Android: lifecycle, declarative UI, state and navigation, networking, persistence, offline sync, concurrency, performance, testing, release, and the cross-platform decision.',
  robots: { index: false, follow: false },
}

export default async function MobileStudyPage() {
  await assertStudyHost()
  return (
    <StudyGate
      backHref="/"
      title="Mobile Study"
      intro={
        <p>
          Mobile development from basics to advanced — both iOS and
          Android in every unit, concepts first with platform
          specifics labeled. Normal and Accelerated plans,
          flashcards, quiz, judged surrogate exercises, and
          rubric-judged design practice. No Swift/Kotlin judging:
          real app builds are unjudged local lab.
        </p>
      }
    >
      <Suspense fallback={<p>Loading…</p>}><MobileSection /></Suspense>
    </StudyGate>
  )
}
