import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import StudyGate from '@/components/Study/StudyGate'
import { SystemDesignProblem } from '@/components/Study/SystemDesignSection'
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
  const content = await loadStudySection('system-design')
  const prompt = content.practice.find((p) => p.id === promptId)
  return studyMetadata({
    title: prompt
      ? `${prompt.title} — System Design Practice — Study Hub`
      : `System Design Practice — Study Hub`,
    description: 'System design prompt, self-judged against a rubric.',
    path: './',
  })
}

export default async function SystemDesignProblemPage({
  params,
}: {
  params: Promise<{ promptId: string }>
}) {
  await assertStudyHost()
  const { promptId } = await params
  const content = await loadStudySection('system-design')
  const prompt = content.practice.find((p) => p.id === promptId)
  if (!prompt) notFound()
  return (
    <StudyGate
      backHref="/system-design"
      backLabel="System Design"
      title={prompt.title}
      intro={
        <p>
          System Design practice prompt, judged by you against a scoring rubric. Answers autosave as a draft
          while you write.
        </p>
      }
    >
      <SystemDesignProblem promptId={promptId} content={content} />
    </StudyGate>
  )
}
