import type { Metadata } from 'next'
import StudyGate from '@/components/Study/StudyGate'
import { AccountPanel } from '@/components/Study/AuthForms'
import { assertStudyHost } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = {
  title: 'Account · Study Hub',
  robots: { index: false, follow: false },
}

export default async function Page() {
  await assertStudyHost()
  return (
    <StudyGate title="Account" intro={<p>Your account only saves and syncs progress.</p>} backHref="/">
      <AccountPanel />
    </StudyGate>
  )
}
