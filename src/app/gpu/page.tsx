import type { Metadata } from 'next'
import { Suspense } from 'react'
import StudyGate from '@/components/Study/StudyGate'
import { SectionFallback } from '@/components/Study/SectionFallback'
import GpuSection from '@/components/Study/GpuSection'
import { assertStudyHost } from '@/lib/study/host-guard'
import { sectionPageTitle, studyMetadata } from '@/lib/study/page-meta'
import { loadStudySection } from '@/lib/study/content-data'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}): Promise<Metadata> {
  return studyMetadata({
    title: sectionPageTitle('GPU Systems', await searchParams, (await loadStudySection('gpu')).units),
    description: 'Vendor-neutral GPU concepts study plan. Platform APIs are in the separate GPU Platforms section.',
    path: '/gpu',
  })
}

export default async function GpuStudyPage() {
  await assertStudyHost()
  const content = await loadStudySection('gpu')
  return (
    <StudyGate
      backHref="/"
      title="GPU Systems"
      intro={<p>Vendor-neutral GPU concepts from named sources — Programming Massively Parallel Processors (PMPP), the Roofline and FlashAttention papers, and Narayanan et al. Normal and Accelerated plans, lecture videos in Short and Deep-dive tiers, flashcards, quiz, automatically judged exercises that simulate GPU arithmetic on a CPU (the judge has no GPU), and design practice you judge yourself against a scoring rubric. Units are coded GPU-1 to GPU-11 in the text; each unit heading shows its code. CUDA, Metal, WebGPU, HIP, Vulkan, Direct3D, Triton, and SYCL live in the separate GPU Platforms section.</p>}
    >
      <Suspense fallback={<SectionFallback route="/gpu" />}><GpuSection content={content} /></Suspense>
    </StudyGate>
  )
}
