import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import StudyGate from '@/components/Study/StudyGate'
import { AiProblem } from '@/components/Study/AiEngineeringSection'
import { loadStudySection } from '@/lib/study/content-data'
import type { StudySectionContent } from '@/lib/study/types'
import { assertStudyHost } from '@/lib/study/host-guard'
import { studyMetadata } from '@/lib/study/page-meta'

export const dynamic = 'force-dynamic'

function findItem(itemId: string, content: StudySectionContent) {
  const exercise = content.exercises.find((e) => e.id === itemId)
  if (exercise) return { title: exercise.title, unitId: exercise.unitId, kind: 'exercise' as const }
  const prompt = content.practice.find((p) => p.id === itemId)
  if (prompt) return { title: prompt.title, unitId: prompt.unitId, kind: 'prompt' as const }
  return null
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ itemId: string }>
}): Promise<Metadata> {
  const { itemId } = await params
  const content = await loadStudySection('ai-engineering')
  const item = findItem(itemId, content)
  return studyMetadata({
    title: item
      ? `${item.title} — AI Engineering Practice — Study Hub`
      : `AI Engineering Practice — Study Hub`,
    description: item?.kind === 'prompt'
        ? 'AI engineering design/diagnosis prompt, self-judged against a rubric.'
        : 'AI engineering exercise, judged automatically; simulates the arithmetic on a CPU (no GPU/TPU in the judge).',
    path: './',
  })
}

export default async function AiProblemPage({
  params,
}: {
  params: Promise<{ itemId: string }>
}) {
  await assertStudyHost()
  const { itemId } = await params
  const content = await loadStudySection('ai-engineering')
  const item = findItem(itemId, content)
  if (!item) notFound()
  const unit = content.units.find((u) => u.id === item.unitId)
  return (
    <StudyGate
      backHref="/ai-engineering"
      backLabel="AI Engineering"
      title={item.title}
      intro={
        <p>
          {item.kind === 'prompt'
            ? 'AI Engineering practice prompt, judged by you against a scoring rubric. Answers autosave as a draft while you write.'
            : 'AI Engineering exercise, judged automatically; it simulates the arithmetic on a CPU (the judge has no GPU). Drafts autosave per language; hidden tests run server-side.'}
          {unit ? ` · ${unit.title}` : ''}
        </p>
      }
    >
      <AiProblem itemId={itemId} content={content} />
    </StudyGate>
  )
}
