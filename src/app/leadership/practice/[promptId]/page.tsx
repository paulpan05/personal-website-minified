import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import StudyGate from '@/components/Study/StudyGate'
import { LeadershipProblem } from '@/components/Study/LeadershipSection'
import { loadStudySection } from '@/lib/study/content-data'
import { assertStudyHost } from '@/lib/study/host-guard'
import { studyMetadata } from '@/lib/study/page-meta'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ promptId: string }>
}): Promise<Metadata> {
  const { promptId } = await params
  const content = await loadStudySection('leadership')
  const prompt = content.practice.find((p) => p.id === promptId)
  return studyMetadata({
    title: prompt
      ? `${prompt.title} — Leadership Practice — Study Hub`
      : `Leadership Practice — Study Hub`,
    description: 'Leadership artifact prompt, self-judged against a rubric.',
    path: './',
  })
}

export default async function LeadershipProblemPage({
  params,
}: {
  params: Promise<{ promptId: string }>
}) {
  await assertStudyHost()
  const { promptId } = await params
  const content = await loadStudySection('leadership')
  const prompt = content.practice.find((p) => p.id === promptId)
  if (!prompt) notFound()
  return (
    <StudyGate
      backHref="/leadership"
      backLabel="Leadership"
      title={prompt.title}
      intro={
        <p>
          Leadership practice prompt, judged by you against a scoring rubric. Answers autosave as a draft
          while you write.
        </p>
      }
    >
      <LeadershipProblem promptId={promptId} practice={content.practice} rubrics={content.rubrics} />
    </StudyGate>
  )
}
