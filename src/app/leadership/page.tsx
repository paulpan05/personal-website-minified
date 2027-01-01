import type { Metadata } from 'next'
import { Suspense } from 'react'
import StudyGate from '@/components/Study/StudyGate'
import { SectionFallback } from '@/components/Study/SectionFallback'
import LeadershipSection from '@/components/Study/LeadershipSection'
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
    title: sectionPageTitle('Leadership', await searchParams, (await loadStudySection('leadership')).units),
    description: 'Senior scope and project leadership study plan from practitioner sources.',
    path: '/leadership',
  })
}

export default async function LeadershipStudyPage() {
  await assertStudyHost()
  const content = await loadStudySection('leadership')
  return (
    <StudyGate
      backHref="/"
      title="Leadership"
      intro={<p>Senior scope and project leadership from practitioner books — experience reports, not controlled evidence. Normal and Accelerated plans, lecture videos in Short and Deep-dive tiers, flashcards, quiz, and writing practice you judge yourself against a scoring rubric. Units are coded L1–L10 in the text; each unit heading shows its code.</p>}
    >
      <Suspense fallback={<SectionFallback route="/leadership" />}><LeadershipSection units={content.units} cards={content.cards} quiz={content.quiz} practice={content.practice} rubrics={content.rubrics} sources={[]} reference={content.reference} /></Suspense>
    </StudyGate>
  )
}
