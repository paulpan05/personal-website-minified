import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import StudyGate from '@/components/Study/StudyGate'
import { GpuProblem } from '@/components/Study/GpuSection'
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
  const content = await loadStudySection('gpu')
  const item = findItem(itemId, content)
  return studyMetadata({
    title: item
      ? `${item.title} — GPU Practice — Study Hub`
      : `GPU Practice — Study Hub`,
    description: item?.kind === 'prompt'
        ? 'GPU design/diagnosis prompt, self-judged against a rubric.'
        : 'GPU exercise, judged automatically; simulates GPU arithmetic on a CPU (no GPU in the judge).',
    path: './',
  })
}

export default async function GpuProblemPage({
  params,
}: {
  params: Promise<{ itemId: string }>
}) {
  await assertStudyHost()
  const { itemId } = await params
  const content = await loadStudySection('gpu')
  const item = findItem(itemId, content)
  if (!item) notFound()
  const unit = content.units.find((u) => u.id === item.unitId)
  return (
    <StudyGate
      backHref="/gpu"
      backLabel="GPU Systems"
      title={item.title}
      intro={
        <p>
          {item.kind === 'prompt'
            ? 'GPU Systems practice prompt, judged by you against a scoring rubric. Answers autosave as a draft while you write.'
            : 'GPU Systems exercise, judged automatically; it simulates the arithmetic on a CPU (the judge has no GPU). Drafts autosave per language; hidden tests run server-side.'}
          {unit ? ` · ${unit.title}` : ''}
        </p>
      }
    >
      <GpuProblem itemId={itemId} content={content} />
    </StudyGate>
  )
}
