import type { Metadata } from 'next'
import { Suspense } from 'react'
import StudyGate from '@/components/Study/StudyGate'
import { SectionFallback } from '@/components/Study/SectionFallback'
import AgenticEngineeringSection from '@/components/Study/AgenticEngineeringSection'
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
    title: sectionPageTitle('Agentic Engineering', await searchParams, (await loadStudySection('agentic-engineering')).units),
    description: 'How human work changes when AI agents do a large share of execution — harness design, context, delegation, parallel agents, automation, verification, security, economics, and domain evidence beyond software engineering, with evidence-strength labels.',
    path: '/agentic-engineering',
  })
}

export default async function AgenticEngineeringPage() {
  await assertStudyHost()
  const content = await loadStudySection('agentic-engineering')
  return (
    <StudyGate
      backHref="/"
      title="Agentic Engineering"
      intro={<p>How human work changes when AI agents do a large share of execution, and how a human stays responsible for the result — across research, writing, operations, ministry/community work, and personal work, not only software engineering. Normal and Accelerated plans, lecture videos in Short and Deep-dive tiers, flashcards, quiz, and practice you judge yourself against a scoring rubric. Units are coded AE1–AE18 in the text; each unit heading shows its code. Evidence as of December 2026.</p>}
    >
      <Suspense fallback={<SectionFallback route="/agentic-engineering" />}>
        <AgenticEngineeringSection units={content.units} cards={content.cards} quiz={content.quiz} practice={content.practice} rubrics={content.rubrics} sources={content.sources} />
      </Suspense>
    </StudyGate>
  )
}
