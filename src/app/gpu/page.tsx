import type { Metadata } from 'next'
import { Suspense } from 'react'
import StudyGate from '@/components/Study/StudyGate'
import GpuSection from '@/components/Study/GpuSection'
import { assertStudyHost } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: `GPU / CUDA Systems Study — Study Hub`,
  description:
    'GPU architecture and CUDA systems study plan from vetted sources (PMPP, papers, version-pinned NVIDIA documentation).',
  robots: { index: false, follow: false },
}

export default async function GpuStudyPage() {
  await assertStudyHost()
  return (
    <StudyGate
      backHref="/"
      title="GPU / CUDA Systems Study"
      intro={
        <p>
          GPU architecture and CUDA systems from vetted sources — PMPP,
          the Roofline and FlashAttention papers, and version-pinned
          NVIDIA documentation. Normal and Accelerated plans, flashcards,
          quiz, judged CPU-surrogate exercises, and rubric-judged design
          practice.
        </p>
      }
    >
      <Suspense fallback={<p>Loading…</p>}><GpuSection /></Suspense>
    </StudyGate>
  )
}
