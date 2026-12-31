import type { Metadata } from 'next'
import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import StudyGate from '@/components/Study/StudyGate'
import Visualizer from '@/components/Study/Visualizer'
import { VISUALIZER_BY_ID, type VisualizerId } from '@/lib/dsa/visualizer/traces'
import { assertStudyHost } from '@/lib/study/host-guard'
import { studyMetadata } from '@/lib/study/page-meta'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ algorithm: string }>
}): Promise<Metadata> {
  const { algorithm } = await params
  const meta = VISUALIZER_BY_ID.get(algorithm as VisualizerId)
  return studyMetadata({
    title: meta
      ? `${meta.title} visualizer — DSA — Study Hub`
      : 'Algorithm visualizer — DSA — Study Hub',
    description: 'Step-by-step algorithm trace and WebGPU parallel lab.',
    path: './',
  })
}

export default async function DsaVisualizePage({
  params,
  searchParams,
}: {
  params: Promise<{ algorithm: string }>
  searchParams: Promise<{ mode?: string }>
}) {
  await assertStudyHost()
  const { algorithm } = await params
  const { mode } = await searchParams
  if (!VISUALIZER_BY_ID.has(algorithm as VisualizerId)) notFound()
  return (
    <StudyGate
      backHref="/dsa?tab=visualize"
      backLabel="DSA Visualize"
      title="Algorithm visualizer"
      intro={
        <p>
          Learn mode traces the algorithm step by step; Scale mode runs
          parallel algorithms on your GPU with WebGPU.
        </p>
      }
    >
      <Suspense fallback={<p>Loading…</p>}>
        <Visualizer initialAlgo={algorithm} initialMode={mode ?? 'learn'} />
      </Suspense>
    </StudyGate>
  )
}
