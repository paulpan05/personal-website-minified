import type { Metadata } from 'next'
import { Suspense } from 'react'
import StudyGate from '@/components/Study/StudyGate'
import LeadershipSection from '@/components/Study/LeadershipSection'
import { assertStudyHost } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: `Leadership Study — Study Hub`,
  description: 'Senior scope and project leadership study plan from vetted practitioner sources.',
  robots: { index: false, follow: false },
}

export default async function LeadershipStudyPage() {
  await assertStudyHost()
  return (
    <StudyGate
      backHref="/"
      title="Leadership Study"
      intro={
        <p>
          Senior scope and project leadership from vetted practitioner
          sources — experience reports, not controlled evidence.
          Normal and Accelerated plans, with short lectures,
          flashcards, quiz, and rubric-judged artifact practice.
        </p>
      }
    >
      <Suspense fallback={<p>Loading…</p>}><LeadershipSection /></Suspense>
    </StudyGate>
  )
}
