import type { Metadata } from 'next'
import { Suspense } from 'react'
import StudyGate from '@/components/Study/StudyGate'
import AiEngineeringSection from '@/components/Study/AiEngineeringSection'
import { assertStudyHost } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: `AI Engineering Study — Study Hub`,
  description:
    'ML systems study plan from vetted papers: training parallelism, serving, retrieval, evals, agents, data pipelines, TPU/XLA.',
  robots: { index: false, follow: false },
}

export default async function AiEngineeringStudyPage() {
  await assertStudyHost()
  return (
    <StudyGate
      backHref="/"
      title="AI Engineering Study"
      intro={
        <p>
          ML systems from vetted papers — training parallelism and
          ZeRO/FSDP, KV-cache serving and quantization, embeddings and
          RAG, evals, agents, data pipelines, and TPU/XLA. Normal and
          Accelerated plans, flashcards, quiz, judged CPU-surrogate
          exercises, and rubric-judged design practice.
        </p>
      }
    >
      <Suspense fallback={<p>Loading…</p>}><AiEngineeringSection /></Suspense>
    </StudyGate>
  )
}
