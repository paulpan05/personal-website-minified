import type { Metadata } from 'next'
import { Suspense } from 'react'
import StudyGate from '@/components/Study/StudyGate'
import LibrarySection from '@/components/Study/LibrarySection'
import { SITE_NAME } from '@/lib/site'
import { assertStudyHost } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: `Language Library — ${SITE_NAME}`,
  description:
    'Private standard-library study: imports, constructions, calls, and internals per judge language.',
  robots: { index: false, follow: false },
}

export default async function LibraryStudyPage() {
  await assertStudyHost()
  return (
    <StudyGate
      backHref="/"
      title="Language Library"
      intro={
        <p>
          Standard-library families for the five judge languages, generated
          separately per language from official documentation only: imports,
          constructions, calls, and internal implementation, with guarantee
          labels on every claim. Each language has its own videos and reference table.
        </p>
      }
    >
      <Suspense fallback={<p>Loading…</p>}>
        <LibrarySection />
      </Suspense>
    </StudyGate>
  )
}
