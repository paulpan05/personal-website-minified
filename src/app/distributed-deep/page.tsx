import type { Metadata } from 'next'
import { Suspense } from 'react'
import StudyGate from '@/components/Study/StudyGate'
import { SectionFallback } from '@/components/Study/SectionFallback'
import DistributedDeepSection from '@/components/Study/DistributedDeepSection'
import { assertStudyHost } from '@/lib/study/host-guard'
import { sectionPageTitle, studyMetadata } from '@/lib/study/page-meta'
import { loadStudySection } from '@/lib/study/content-data'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}): Promise<Metadata> {
  return studyMetadata({
    title: sectionPageTitle('Distributed Deep', await searchParams, (await loadStudySection('distributed-deep')).units),
    description: 'Advanced distributed systems: consensus, replication, time and causality, consistency models, CRDTs, storage engines, distributed transactions, stream semantics, and verification.',
    path: '/distributed-deep',
  })
}

export default async function DistributedDeepStudyPage() {
  await assertStudyHost()
  const content = await loadStudySection('distributed-deep')
  return (
    <StudyGate
      backHref="/"
      title="Distributed Deep"
      intro={<p>Advanced distributed systems for learners who have finished System Design: definitions, proofs, invariants, and measured trade-offs from the original papers. Normal and Accelerated plans, lecture videos in Short and Deep-dive tiers, flashcards, quiz, automatically judged simulations and checkers, and comparison practice you judge yourself against a scoring rubric. Units are coded D1–D10 in the text and in each unit title. Formal-specification (TLA+) work is unjudged local practice.</p>}
    >
      <Suspense fallback={<SectionFallback route="/distributed-deep" />}><DistributedDeepSection content={content} /></Suspense>
    </StudyGate>
  )
}
