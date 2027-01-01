import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import StudyGate from '@/components/Study/StudyGate'
import { DistributedDeepProblem } from '@/components/Study/DistributedDeepSection'
import { DISTRIBUTED_EXERCISES, PRACTICE, UNITS } from '../../../../../content/study/distributed-deep/content'
import { assertStudyHost } from '@/lib/study/host-guard'
import { studyMetadata } from '@/lib/study/page-meta'

export const dynamic = 'force-dynamic'

function findItem(itemId: string) {
  const exercise = DISTRIBUTED_EXERCISES.find((e) => e.id === itemId)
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
      ? `${item.title} — Distributed Deep Practice — Study Hub`
      : `Distributed Deep Practice — Study Hub`,
    description: item?.kind === 'prompt'
        ? 'Distributed systems comparison/design prompt, self-judged against a rubric.'
        : 'Judged deterministic distributed-systems simulation/checker exercise.',
    path: './',
  })
}

export default async function DistributedDeepProblemPage({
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
      backHref="/distributed-deep"
      backLabel="Distributed Deep"
      title={item.title}
      intro={
        <p>
          {item.kind === 'prompt'
            ? 'Distributed Deep practice prompt, judged by you against a scoring rubric. Answers autosave as a draft while you write.'
            : 'Judged deterministic simulation/checker exercise. Drafts autosave per language; hidden tests run server-side in the judge container.'}
          {unit ? ` · ${unit.title}` : ''}
        </p>
      }
    >
      <DistributedDeepProblem itemId={itemId} />
    </StudyGate>
  )
}
