import type { Metadata } from 'next'
import { Suspense } from 'react'
import StudyGate from '@/components/Study/StudyGate'
import SystemDesignSection from '@/components/Study/SystemDesignSection'
import { SITE_NAME } from '@/lib/site'
import { assertStudyHost } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: `System Design Study — ${SITE_NAME}`,
  description: 'Private system design study plan.',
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
