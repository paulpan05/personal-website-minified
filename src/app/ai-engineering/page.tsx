import type { Metadata } from 'next'
import { Suspense } from 'react'
import StudyGate from '@/components/Study/StudyGate'
import { SectionFallback } from '@/components/Study/SectionFallback'
import AiEngineeringSection from '@/components/Study/AiEngineeringSection'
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
    title: sectionPageTitle('AI Engineering', await searchParams, (await loadStudySection('ai-engineering')).units),
    description: 'AI/ML systems study plan from published papers: training parallelism, serving, retrieval, evaluation, agents, and data pipelines.',
    path: '/ai-engineering',
  })
}

export default async function AiEngineeringStudyPage() {
  await assertStudyHost()
  const content = await loadStudySection('ai-engineering')
  return (
    <StudyGate
      backHref="/"
      title="AI Engineering"
      intro={<p>ML systems from published papers — training parallelism, inference serving, retrieval, evaluation, agents, data pipelines, and TPU/XLA. Normal and Accelerated plans, lecture videos in Short and Deep-dive tiers, flashcards, quiz, automatically judged exercises that simulate the arithmetic on a CPU (the judge has no GPU or TPU), and design practice you judge yourself against a scoring rubric. Units are coded AI-1 to AI-12 in the text; each unit heading shows its code.</p>}
    >
      <Suspense fallback={<SectionFallback route="/ai-engineering" />}><AiEngineeringSection content={content} /></Suspense>
    </StudyGate>
  )
}
