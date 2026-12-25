import type { Metadata } from 'next'
import { Suspense } from 'react'
import StudyGate from '@/components/Study/StudyGate'
import DistributedDeepSection from '@/components/Study/DistributedDeepSection'
import { assertStudyHost } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: `Distributed Deep Study — Study Hub`,
  description:
    'Advanced distributed systems deep-dive: models and impossibility, Paxos/VR/EPaxos, Byzantine replication, time and causality, formal consistency models, CRDTs, storage engines, distributed transactions, stream semantics, and verification.',
  robots: { index: false, follow: false },
}

export default async function DistributedDeepStudyPage() {
  await assertStudyHost()
  return (
    <StudyGate
      backHref="/"
      title="Distributed Deep Study"
      intro={
        <p>
          Distributed systems deep-dive for learners who have
          finished System Design: definitions, proofs, invariants,
          and measured trade-offs from the vetted papers. Normal
          and Accelerated plans, flashcards, quiz, judged
          deterministic simulations/checkers, and rubric-judged
          comparison practice. TLA+ work is unjudged local lab.
        </p>
      }
    >
      <Suspense fallback={<p>Loading…</p>}><DistributedDeepSection /></Suspense>
    </StudyGate>
  )
}
