import type { Metadata } from 'next'
import { Suspense } from 'react'
import StudyGate from '@/components/Study/StudyGate'
import { SectionFallback } from '@/components/Study/SectionFallback'
import AgenticPlatformsSection from '@/components/Study/AgenticPlatformsSection'
import { assertStudyHost } from '@/lib/study/host-guard'
import { sectionPageTitle, studyMetadata } from '@/lib/study/page-meta'
import { CARDS, PLATFORM_RUBRICS, PLATFORM_SOURCES, PRACTICE, QUIZ, UNITS } from '../../../content/study/agentic-platforms/content'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}): Promise<Metadata> {
  return studyMetadata({
    title: sectionPageTitle('Agentic Platforms', await searchParams, UNITS),
    description: 'Per-platform fluency across real agent systems — coding, research, knowledge work, data, browser use, personal agents, operations and frameworks: configuration, permissions, delegation, automation, failure modes and migration, from official documentation.',
    path: '/agentic-platforms',
  })
}

export default async function AgenticPlatformsPage() {
  await assertStudyHost()
  return (
    <StudyGate
      backHref="/"
      title="Agentic Platforms"
      intro={<p>Operate, configure, bound, debug and migrate between real agent platforms — coding, research, knowledge work, data, browser use, personal agents, operations and frameworks. Normal and Accelerated plans, flashcards, quiz, and practice you judge yourself against a scoring rubric. Units are coded AP1–AP34 in the text; each unit heading shows its code. Vendor documentation is specification for its own system only; status as of December 31, 2026, refreshed quarterly.</p>}
    >
      <Suspense fallback={<SectionFallback route="/agentic-platforms" />}>
        <AgenticPlatformsSection units={UNITS} cards={CARDS} quiz={QUIZ} practice={PRACTICE} rubrics={PLATFORM_RUBRICS} sources={Object.values(PLATFORM_SOURCES)} />
      </Suspense>
    </StudyGate>
  )
}
