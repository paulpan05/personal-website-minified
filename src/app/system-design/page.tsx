import type { Metadata } from 'next'
import { Suspense } from 'react'
import StudyGate from '@/components/Study/StudyGate'
import { SectionFallback } from '@/components/Study/SectionFallback'
import SystemDesignSection from '@/components/Study/SystemDesignSection'
import { assertStudyHost } from '@/lib/study/host-guard'
import { sectionPageTitle } from '@/lib/study/learner-text'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}): Promise<Metadata> {
  return {
    title: sectionPageTitle('System Design', await searchParams),
    description: 'System design study plan: storage, caching, queues, and consistency trade-offs, from named sources with citations.',
    robots: { index: false, follow: false },
    alternates: { canonical: '/system-design' },
  }
}

export default async function SystemDesignStudyPage() {
  await assertStudyHost()
  return (
    <StudyGate
      backHref="/"
      title="System Design"
      intro={<p>Curriculum from named sources (Designing Data-Intensive Applications, papers, RFCs, official documentation) with Normal and Accelerated plans, lecture videos in Short and Deep-dive tiers, flashcards, quiz, and design practice you judge yourself against a scoring rubric. The System Design Primer is a coverage checklist only.</p>}
    >
      <Suspense fallback={<SectionFallback route="/system-design" />}><SystemDesignSection /></Suspense>
    </StudyGate>
  )
}
