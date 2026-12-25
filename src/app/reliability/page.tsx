import type { Metadata } from 'next'
import { Suspense } from 'react'
import StudyGate from '@/components/Study/StudyGate'
import ReliabilitySection from '@/components/Study/ReliabilitySection'
import { assertStudyHost } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: `Reliability & Cost Study — Study Hub`,
  description:
    'Production reliability and cost engineering study plan: SLOs and error budgets, observability and alerting, capacity planning, load testing and overload, stability patterns and release safety, incident response, oncall health, chaos testing, FinOps, and reliability trade-offs.',
  robots: { index: false, follow: false },
}

export default async function ReliabilityStudyPage() {
  await assertStudyHost()
  return (
    <StudyGate
      backHref="/"
      title="Reliability & Cost Study"
      intro={
        <p>
          Production reliability and cost engineering from vetted
          sources — SLOs and error budgets first, then
          observability, capacity, overload, release safety,
          incidents, oncall health, chaos, and FinOps. Normal and
          Accelerated plans, flashcards, quiz, and rubric-judged
          artifact practice with quantitative criteria.
        </p>
      }
    >
      <Suspense fallback={<p>Loading…</p>}>
        <ReliabilitySection />
      </Suspense>
    </StudyGate>
  )
}
