import type { Metadata } from 'next'
import { Suspense } from 'react'
import StudyGate from '@/components/Study/StudyGate'
import { SectionFallback } from '@/components/Study/SectionFallback'
import GpuPlatformsSection from '@/components/Study/GpuPlatformsSection'
import { assertStudyHost } from '@/lib/study/host-guard'
import { sectionPageTitle } from '@/lib/study/learner-text'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}): Promise<Metadata> {
  return {
    title: sectionPageTitle('GPU Platforms', await searchParams),
    description:
      'One track per GPU programming platform — CUDA, Metal, WebGPU, HIP, Vulkan, Direct3D (Windows-only), Triton, SYCL — with reference tables from official documentation.',
    robots: { index: false, follow: false },
    alternates: { canonical: '/gpu/platforms' },
  }
}

export default async function GpuPlatformsStudyPage() {
  await assertStudyHost()
  return (
    <StudyGate
      backHref="/"
      title="GPU Platforms"
      intro={
        <p>
          Platform/language tracks for GPU programming, generated
          separately per platform from official documentation and
          specifications: CUDA, Metal, WebGPU, HIP, Vulkan,
          Direct3D (Windows-only, part of DirectX), Triton, and SYCL
          (including OpenCL and oneAPI layers) —
          imports/includes,
          constructions/setup, calls/dispatch, and internal
          implementation/execution model. Guarantee labels apply to
          the reference-table rows; the surrounding prose (facility,
          idiom, pitfalls, order semantics) is summarized from the
          listed sources and is not badged claim by claim. Each
          platform has its own videos and reference
          tables; all tracks are always shown. Vendor-neutral
          concepts live in the GPU Systems section.
        </p>
      }
    >
      <Suspense fallback={<SectionFallback route="/gpu/platforms" />}>
        <GpuPlatformsSection />
      </Suspense>
    </StudyGate>
  )
}
