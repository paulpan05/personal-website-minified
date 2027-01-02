import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import StudyGate from '@/components/Study/StudyGate'
import { EconomicsProblem } from '@/components/Economics/EconomicsSection'
import {
  loadEconomicsRubrics,
  loadEconomicsSection,
} from '@/lib/economics/unit-data'
import { assertEconomicsHost } from '@/lib/study/host-guard'
import { studyMetadata } from '@/lib/study/page-meta'
import {
  economicsSectionRoute,
  liveEconomicsSectionBySlug,
} from '@/lib/economics/sections'

export const dynamic = 'force-dynamic'

type Params = { params: Promise<{ section: string; itemId: string }> }

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { section: slug } = await params
  const section = liveEconomicsSectionBySlug(slug)
  return studyMetadata({
    title: section
      ? `Practice — ${section.label} — Economics & Finance`
      : 'Practice — Economics & Finance',
    description:
      'Economics practice prompt, self-judged against a rubric with a model answer.',
    path: './',
  })
}

export default async function EconomicsProblemPage({ params }: Params) {
  await assertEconomicsHost()
  const { section: slug, itemId } = await params
  const section = liveEconomicsSectionBySlug(slug)
  if (!section) notFound()
  const [content, rubrics] = await Promise.all([
    loadEconomicsSection(section.number),
    loadEconomicsRubrics(section.number),
  ])
  if (!content) notFound()
  return (
    <StudyGate
      backHref={`${economicsSectionRoute(section)}?tab=practice`}
      backLabel={section.label}
      title="Practice"
      intro={
        <p>
          {section.label} practice prompt, judged by you against a scoring
          rubric. Answers autosave as a draft while you write.
        </p>
      }
    >
      <EconomicsProblem section={section} promptId={itemId} content={content} rubrics={rubrics} />
    </StudyGate>
  )
}
