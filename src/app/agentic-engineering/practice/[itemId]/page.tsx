import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import StudyGate from '@/components/Study/StudyGate'
import { AgenticProblem } from '@/components/Study/AgenticEngineeringSection'
import { AGENTIC_RUBRICS, PRACTICE, UNITS } from '../../../../../content/study/agentic-engineering/content'
import { assertStudyHost } from '@/lib/study/host-guard'
import { studyMetadata } from '@/lib/study/page-meta'

export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }: { params: Promise<{ itemId: string }> }): Promise<Metadata> {
  const { itemId } = await params
  const prompt = PRACTICE.find((p) => p.id === itemId)
  return studyMetadata({
    title: prompt ? `${prompt.title} — Agentic Engineering Practice — Study Hub` : 'Agentic Engineering Practice — Study Hub',
    description: 'Agentic engineering artifact or scenario prompt, self-judged against a rubric.',
    path: './',
  })
}

export default async function AgenticProblemPage({ params }: { params: Promise<{ itemId: string }> }) {
  await assertStudyHost()
  const { itemId } = await params
  const prompt = PRACTICE.find((p) => p.id === itemId)
  if (!prompt) notFound()
  const unit = UNITS.find((u) => u.id === prompt.unitId)
  return (
    <StudyGate
      backHref="/agentic-engineering"
      backLabel="Agentic Engineering"
      title={prompt.title}
      intro={<p>Agentic Engineering practice prompt, judged by you against a scoring rubric. Answers autosave as a draft while you write.{unit ? ` · ${unit.title}` : ''}</p>}
    >
      <AgenticProblem promptId={itemId} practice={PRACTICE} rubrics={AGENTIC_RUBRICS} />
    </StudyGate>
  )
}
