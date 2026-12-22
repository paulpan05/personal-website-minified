import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import StudyGate from '@/components/Study/StudyGate'
import { DsaProblem } from '@/components/Study/DsaSection'
import { DSA_EXERCISES, DSA_UNITS } from '@/lib/dsa/content'
import { SITE_NAME } from '@/lib/site'
import { assertStudyHost } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ exerciseId: string }>
}): Promise<Metadata> {
  const { exerciseId } = await params
  const exercise = DSA_EXERCISES.find((e) => e.id === exerciseId)
  return {
    title: exercise
      ? `${exercise.title} — DSA Practice — ${SITE_NAME}`
      : `DSA Practice — ${SITE_NAME}`,
    description: 'Private judged coding exercise.',
    robots: { index: false, follow: false },
  }
}

export default async function DsaProblemPage({
  params,
}: {
  params: Promise<{ exerciseId: string }>
}) {
  await assertStudyHost()
  const { exerciseId } = await params
  const exercise = DSA_EXERCISES.find((e) => e.id === exerciseId)
  if (!exercise) notFound()
  const unit = DSA_UNITS.find((u) => u.id === exercise.unitId)
  return (
    <StudyGate
      backHref="/"
      title="Data Structures & Algorithms"
      intro={
        <p>
          Judged exercise{unit ? ` · ${unit.title}` : ''}. Drafts autosave
          per language; hidden tests run server-side in the judge
          container.
        </p>
      }
    >
      <DsaProblem exerciseId={exerciseId} />
    </StudyGate>
  )
}
