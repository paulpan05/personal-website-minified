import type { Metadata } from 'next'
import { Suspense } from 'react'
import StudyGate from '@/components/Study/StudyGate'
import { SectionFallback } from '@/components/Study/SectionFallback'
import ReliabilitySection from '@/components/Study/ReliabilitySection'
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
    title: sectionPageTitle('Reliability & Cost', await searchParams, (await loadStudySection('reliability')).units),
    description: 'Production reliability and cost engineering study plan: SLOs and error budgets, observability and alerting, capacity planning, overload, release safety, incident response, chaos testing, and cloud cost.',
    path: '/reliability',
  })
}

export default async function ReliabilityStudyPage() {
  await assertStudyHost()
  const content = await loadStudySection('reliability')
  return (
    <StudyGate
      backHref="/"
      title="Reliability & Cost"
      intro={<p>Production reliability and cost engineering from named sources — SLOs (service-level objectives) and error budgets first, then observability, capacity, overload, release safety, incidents, oncall health, chaos testing, and cloud cost (FinOps). Normal and Accelerated plans, lecture videos in Short and Deep-dive tiers, flashcards, quiz, and practice you judge yourself against a scoring rubric. Units are coded R1–R10 in the text; each unit heading shows its code.</p>}
    >
      <Suspense fallback={<SectionFallback route="/reliability" />}>
        <ReliabilitySection content={content} />
      </Suspense>
    </StudyGate>
  )
}
