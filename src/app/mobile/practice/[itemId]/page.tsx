import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import StudyGate from '@/components/Study/StudyGate'
import { MobileProblem } from '@/components/Study/MobileSection'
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
  const content = await loadStudySection('mobile')
  const item = findItem(itemId, content)
  return studyMetadata({
    title: item
      ? `${item.title} — Mobile Practice — Study Hub`
      : `Mobile Practice — Study Hub`,
    description: item?.kind === 'prompt'
        ? 'Mobile trace/design/diagnosis prompt, self-judged against a rubric.'
        : 'Mobile logic exercise, judged automatically (no Swift/Kotlin judging).',
    path: './',
  })
}

export default async function MobileProblemPage({
  params,
}: {
  params: Promise<{ itemId: string }>
}) {
  await assertStudyHost()
  const { itemId } = await params
  const content = await loadStudySection('mobile')
  const item = findItem(itemId, content)
  if (!item) notFound()
  const unit = content.units.find((u) => u.id === item.unitId)
  return (
    <StudyGate
      backHref="/mobile"
      backLabel="Mobile"
      title={item.title}
      intro={
        <p>
          {item.kind === 'prompt'
            ? 'Mobile practice prompt, judged by you against a scoring rubric. Answers autosave as a draft while you write.'
            : 'Mobile logic exercise, judged automatically (Swift/Kotlin apps themselves are not judged). Drafts autosave per language; hidden tests run server-side.'}
          {unit ? ` · ${unit.title}` : ''}
        </p>
      }
    >
      <MobileProblem itemId={itemId} content={content} />
    </StudyGate>
  )
}
