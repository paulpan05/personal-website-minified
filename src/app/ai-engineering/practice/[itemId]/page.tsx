import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import StudyGate from '@/components/Study/StudyGate'
import { AiProblem } from '@/components/Study/AiEngineeringSection'
import { AI_EXERCISES, PRACTICE, UNITS } from '../../../../../content/study/ai-engineering/content'
import { assertStudyHost } from '@/lib/study/host-guard'
import { studyMetadata } from '@/lib/study/page-meta'

export const dynamic = 'force-dynamic'

function findItem(itemId: string) {
  const exercise = AI_EXERCISES.find((e) => e.id === itemId)
  if (exercise) return { title: exercise.title, unitId: exercise.unitId, kind: 'exercise' as const }
  const prompt = PRACTICE.find((p) => p.id === itemId)
  if (prompt) return { title: prompt.title, unitId: prompt.unitId, kind: 'prompt' as const }
  return null
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ itemId: string }>
}): Promise<Metadata> {
  const { itemId } = await params
  const item = findItem(itemId)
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
  const item = findItem(itemId)
  if (!item) notFound()
  const unit = UNITS.find((u) => u.id === item.unitId)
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
      <AiProblem itemId={itemId} />
    </StudyGate>
  )
}
