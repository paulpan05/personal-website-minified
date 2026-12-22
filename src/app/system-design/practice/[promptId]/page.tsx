import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import StudyGate from '@/components/Study/StudyGate'
import { SystemDesignProblem } from '@/components/Study/SystemDesignSection'
import { PRACTICE } from '@/lib/study/system-design/content'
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
      ? `${prompt.title} — System Design Practice — Study Hub`
      : `System Design Practice — Study Hub`,
    description: 'Private system design prompt, self-judged against a rubric.',
    robots: { index: false, follow: false },
  }
}

export default async function SystemDesignProblemPage({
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
      title="System Design Study"
      intro={
        <p>
          Rubric-judged practice prompt. Answers autosave as a draft
          while you write.
        </p>
      }
    >
      <SystemDesignProblem promptId={promptId} />
    </StudyGate>
  )
}
