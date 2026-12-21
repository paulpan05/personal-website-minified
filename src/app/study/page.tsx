import type { Metadata } from 'next'
import StudyGate from '@/components/Study/StudyGate'
import StudyHub from '@/components/Study/StudyHub'
import { SITE_NAME } from '@/lib/site'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: `Study — ${SITE_NAME}`,
  description: 'Private study hub: system design and data structures & algorithms.',
  robots: { index: false, follow: false },
}

export default function StudyHubPage() {
  return (
    <StudyGate
      title="Study"
      intro={
        <p>
          Two vetted-source sections with synced progress and judged
          practice. Pick a section to continue.
        </p>
      }
    >
      <StudyHub />
    </StudyGate>
  )
}
