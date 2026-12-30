import type { Metadata } from 'next'
import { Suspense } from 'react'
import StudyGate from '@/components/Study/StudyGate'
import { SectionFallback } from '@/components/Study/SectionFallback'
import LeadershipSection from '@/components/Study/LeadershipSection'
import { assertStudyHost } from '@/lib/study/host-guard'
import { sectionPageTitle } from '@/lib/study/learner-text'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}): Promise<Metadata> {
  return {
    title: sectionPageTitle('Leadership', await searchParams),
    description: 'Senior scope and project leadership study plan from practitioner sources.',
    robots: { index: false, follow: false },
    alternates: { canonical: '/leadership' },
  }
}

export default async function LeadershipStudyPage() {
  await assertStudyHost()
  return (
    <StudyGate
      backHref="/"
      title="Leadership"
      intro={<p>Senior scope and project leadership from practitioner books — experience reports, not controlled evidence. Normal and Accelerated plans, lecture videos in Short and Deep-dive tiers, flashcards, quiz, and writing practice you judge yourself against a scoring rubric. Units are coded L1–L10 in the text; each unit heading shows its code.</p>}
    >
      <Suspense fallback={<SectionFallback route="/leadership" />}><LeadershipSection /></Suspense>
    </StudyGate>
  )
}
