import type { Metadata } from 'next'
import { Suspense } from 'react'
import StudyGate from '@/components/Study/StudyGate'
import DsaSection from '@/components/Study/DsaSection'
import { SITE_NAME } from '@/lib/site'
import { assertStudyHost } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: `Data Structures & Algorithms Study — ${SITE_NAME}`,
  description: 'Private DSA study plan with judged coding practice.',
  robots: { index: false, follow: false },
}

export default async function DsaStudyPage() {
  await assertStudyHost()
  return (
    <StudyGate
      backHref="/"
      title="Data Structures & Algorithms"
      intro={
        <p>
          Vetted-source curriculum (CLRS, Sedgewick &amp; Wayne, MIT OCW)
          with Normal and Accelerated plans and original coding exercises
          judged server-side.
        </p>
      }
    >
      <Suspense fallback={<p>Loading…</p>}><DsaSection /></Suspense>
    </StudyGate>
  )
}
