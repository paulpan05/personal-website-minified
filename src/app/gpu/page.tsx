import type { Metadata } from 'next'
import { Suspense } from 'react'
import StudyGate from '@/components/Study/StudyGate'
import GpuSection from '@/components/Study/GpuSection'
import { assertStudyHost } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: `GPU Systems Study — Study Hub`,
  description:
    'Vendor-neutral GPU concepts study plan from vetted sources (PMPP, Roofline and FlashAttention papers, Narayanan et al.). Platform APIs: GPU Platforms tracks.',
  robots: { index: false, follow: false },
}

export default async function GpuStudyPage() {
  await assertStudyHost()
  return (
    <StudyGate
      backHref="/"
      title="GPU Systems Study"
      intro={
        <p>
          Vendor-neutral GPU concepts from vetted sources — PMPP, the
          Roofline and FlashAttention papers, and Narayanan et al.
          Normal and Accelerated plans, flashcards, quiz, judged
          CPU-surrogate exercises, and rubric-judged design practice.
          CUDA, Metal, WebGPU/WGSL, HIP/ROCm, Vulkan,
          DirectX/DirectML, Triton, and OpenCL/SYCL/oneAPI surfaces
          live in the
          separate GPU Platforms tracks.
        </p>
      }
    >
      <Suspense fallback={<p>Loading…</p>}><GpuSection /></Suspense>
    </StudyGate>
  )
}
