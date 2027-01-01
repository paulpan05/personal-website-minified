import type { Metadata } from 'next'
import { Suspense } from 'react'
import StudyGate from '@/components/Study/StudyGate'
import { SectionFallback } from '@/components/Study/SectionFallback'
import SystemDesignSection from '@/components/Study/SystemDesignSection'
import { assertStudyHost } from '@/lib/study/host-guard'
import { sectionPageTitle, studyMetadata } from '@/lib/study/page-meta'
import { UNITS } from '../../../content/study/system-design/content'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}): Promise<Metadata> {
  return studyMetadata({
    title: sectionPageTitle('System Design', await searchParams, UNITS),
    description: 'System design study plan: storage, caching, queues, and consistency trade-offs, from named sources with citations.',
    path: '/system-design',
  })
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
