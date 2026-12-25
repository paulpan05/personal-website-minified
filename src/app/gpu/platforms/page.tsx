import type { Metadata } from 'next'
import { Suspense } from 'react'
import StudyGate from '@/components/Study/StudyGate'
import GpuPlatformsSection from '@/components/Study/GpuPlatformsSection'
import { assertStudyHost } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: `GPU Platforms — Study Hub`,
  description:
    'GPU platform tracks per platform — CUDA, Metal, WebGPU/WGSL, HIP/ROCm, Vulkan, DirectX/DirectML (Windows-only), Triton, OpenCL/SYCL/oneAPI (combined track): imports, setup, dispatch, internals, and guarantee-labeled reference tables from official documentation.',
  robots: { index: false, follow: false },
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
          separately per platform from official documentation only:
          CUDA, Metal, WebGPU/WGSL, HIP/ROCm, Vulkan,
          DirectX/DirectML (Windows-only), Triton, and the combined
          OpenCL/SYCL/oneAPI track — imports/includes,
          constructions/setup, calls/dispatch, and internal
          implementation/execution model, with guarantee labels on
          every claim. Each platform has its own videos and reference
          tables; all tracks are always shown. Vendor-neutral
          concepts live in the GPU Systems section.
        </p>
      }
    >
      <Suspense fallback={<p>Loading…</p>}>
        <GpuPlatformsSection />
      </Suspense>
    </StudyGate>
  )
}
