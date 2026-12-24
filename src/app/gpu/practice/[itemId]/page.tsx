import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import StudyGate from '@/components/Study/StudyGate'
import { GpuProblem } from '@/components/Study/GpuSection'
import { GPU_EXERCISES, PRACTICE, UNITS } from '@/lib/study/gpu/content'
import { assertStudyHost } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

function findItem(itemId: string) {
  const exercise = GPU_EXERCISES.find((e) => e.id === itemId)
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
  return {
    title: item
      ? `${item.title} — GPU Practice — Study Hub`
      : `GPU Practice — Study Hub`,
    description:
      item?.kind === 'prompt'
        ? 'GPU design/diagnosis prompt, self-judged against a rubric.'
        : 'Judged GPU CPU-surrogate exercise.',
    robots: { index: false, follow: false },
  }
}

export default async function GpuProblemPage({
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
      backHref="/"
      title="GPU / CUDA Systems Study"
      intro={
        <p>
          {item.kind === 'prompt'
            ? 'Rubric-judged practice prompt. Answers autosave as a draft while you write.'
            : 'Judged CPU-surrogate exercise. Drafts autosave per language; hidden tests run server-side in the judge container.'}
          {unit ? ` · ${unit.title}` : ''}
        </p>
      }
    >
      <GpuProblem itemId={itemId} />
    </StudyGate>
  )
}
