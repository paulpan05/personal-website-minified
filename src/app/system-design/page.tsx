import type { Metadata } from 'next'
import { Suspense } from 'react'
import StudyGate from '@/components/Study/StudyGate'
import SystemDesignSection from '@/components/Study/SystemDesignSection'
import { assertStudyHost } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: `System Design Study — Study Hub`,
  description: 'System design study plan from vetted sources.',
  robots: { index: false, follow: false },
}

export default async function SystemDesignStudyPage() {
  await assertStudyHost()
  return (
    <StudyGate
      backHref="/"
      title="System Design Study"
      intro={
        <p>
          Vetted-source curriculum with Normal and Accelerated plans. The
          System Design Primer is kept as a coverage checklist only.
        </p>
      }
    >
      <Suspense fallback={<p>Loading…</p>}><SystemDesignSection /></Suspense>
    </StudyGate>
  )
}
