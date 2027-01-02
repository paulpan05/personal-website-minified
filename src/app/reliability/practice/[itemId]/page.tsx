import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import StudyGate from '@/components/Study/StudyGate'
import { ReliabilityProblem } from '@/components/Study/ReliabilitySection'
import { loadStudySection } from '@/lib/study/content-data'
import { assertStudyHost } from '@/lib/study/host-guard'
import { studyMetadata } from '@/lib/study/page-meta'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ itemId: string }>
}): Promise<Metadata> {
  const { itemId } = await params
  const content = await loadStudySection('reliability')
  const prompt = content.practice.find((p) => p.id === itemId)
  return studyMetadata({
    title: prompt
      ? `${prompt.title} — Reliability Practice — Study Hub`
      : `Reliability Practice — Study Hub`,
    description: 'Reliability/cost artifact or scenario prompt, self-judged against a rubric.',
    path: './',
  })
}

export default async function ReliabilityProblemPage({
  params,
}: {
  params: Promise<{ itemId: string }>
}) {
  await assertStudyHost()
  const { itemId } = await params
  const content = await loadStudySection('reliability')
  const prompt = content.practice.find((p) => p.id === itemId)
  if (!prompt) notFound()
  const unit = content.units.find((u) => u.id === prompt.unitId)
  return (
    <StudyGate
      backHref="/reliability"
      backLabel="Reliability & Cost"
      title={prompt.title}
      intro={
        <p>
          Reliability & Cost practice prompt, judged by you against a scoring rubric. Answers autosave as a draft
          while you write.
          {unit ? ` · ${unit.title}` : ''}
        </p>
      }
    >
      <ReliabilityProblem promptId={itemId} content={content} />
    </StudyGate>
  )
}
