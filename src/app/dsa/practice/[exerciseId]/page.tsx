import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import StudyGate from '@/components/Study/StudyGate'
import { DsaProblem } from '@/components/Study/DsaSection'
import { loadStudySection } from '@/lib/study/content-data'
import { assertStudyHost } from '@/lib/study/host-guard'
import { studyMetadata } from '@/lib/study/page-meta'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ exerciseId: string }>
}): Promise<Metadata> {
  const { exerciseId } = await params
  const content = await loadStudySection('dsa')
  const exercise = content.exercises.find((e) => e.id === exerciseId)
  return studyMetadata({
    title: exercise
      ? `${exercise.title} — DSA Practice — Study Hub`
      : `DSA Practice — Study Hub`,
    description: 'Judged coding exercise.',
    path: './',
  })
}

export default async function DsaProblemPage({
  params,
}: {
  params: Promise<{ exerciseId: string }>
}) {
  await assertStudyHost()
  const { exerciseId } = await params
  const content = await loadStudySection('dsa')
  const exercise = content.exercises.find((e) => e.id === exerciseId)
  if (!exercise) notFound()
  const unit = content.units.find((u) => u.id === exercise.unitId)
  return (
    <StudyGate
      backHref="/dsa"
      backLabel="Data Structures & Algorithms"
      title={exercise.title}
      intro={
        <p>
          Data Structures & Algorithms exercise, judged automatically{unit ? ` · ${unit.title}` : ''}. Drafts autosave
          per language; hidden tests run server-side.
        </p>
      }
    >
      <DsaProblem exerciseId={exerciseId} content={content} />
    </StudyGate>
  )
}
