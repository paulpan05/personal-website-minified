import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import StudyGate from '@/components/Study/StudyGate'
import { LeadershipProblem } from '@/components/Study/LeadershipSection'
import { PRACTICE } from '@/lib/study/leadership/content'
import { assertStudyHost } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ promptId: string }>
}): Promise<Metadata> {
  const { promptId } = await params
  const prompt = PRACTICE.find((p) => p.id === promptId)
  return {
    title: prompt
      ? `${prompt.title} — Leadership Practice — Study Hub`
      : `Leadership Practice — Study Hub`,
    description: 'Leadership artifact prompt, self-judged against a rubric.',
    robots: { index: false, follow: false },
  }
}

export default async function LeadershipProblemPage({
  params,
}: {
  params: Promise<{ promptId: string }>
}) {
  await assertStudyHost()
  const { promptId } = await params
  const prompt = PRACTICE.find((p) => p.id === promptId)
  if (!prompt) notFound()
  return (
    <StudyGate
      backHref="/"
      title="Leadership Study"
      intro={
        <p>
          Rubric-judged practice prompt. Answers autosave as a draft
          while you write.
        </p>
      }
    >
      <LeadershipProblem promptId={promptId} />
    </StudyGate>
  )
}
