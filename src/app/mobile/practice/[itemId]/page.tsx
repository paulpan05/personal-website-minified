import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import StudyGate from '@/components/Study/StudyGate'
import { MobileProblem } from '@/components/Study/MobileSection'
import { MOBILE_EXERCISES, PRACTICE, UNITS } from '@/lib/study/mobile/content'
import { assertStudyHost } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

function findItem(itemId: string) {
  const exercise = MOBILE_EXERCISES.find((e) => e.id === itemId)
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
      ? `${item.title} — Mobile Practice — Study Hub`
      : `Mobile Practice — Study Hub`,
    description:
      item?.kind === 'prompt'
        ? 'Mobile trace/design/diagnosis prompt, self-judged against a rubric.'
        : 'Judged mobile surrogate-logic exercise (no Swift/Kotlin judging).',
    robots: { index: false, follow: false },
  }
}

export default async function MobileProblemPage({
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
      title="Mobile Study"
      intro={
        <p>
          {item.kind === 'prompt'
            ? 'Rubric-judged practice prompt. Answers autosave as a draft while you write.'
            : 'Judged surrogate-logic exercise. Drafts autosave per language; hidden tests run server-side in the judge container.'}
          {unit ? ` · ${unit.title}` : ''}
        </p>
      }
    >
      <MobileProblem itemId={itemId} />
    </StudyGate>
  )
}
