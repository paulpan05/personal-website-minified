import type { Metadata } from 'next'
import { Suspense } from 'react'
import StudyGate from '@/components/Study/StudyGate'
import { ResetPasswordForm } from '@/components/Study/AuthForms'
import { assertStudyHost } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = {
  title: 'Reset password · Study Hub',
  robots: { index: false, follow: false },
}

export default async function Page() {
  await assertStudyHost()
  return (
    <StudyGate title="Reset password" intro={<p>Choose a new password.</p>} backHref="/">
      <Suspense>
        <ResetPasswordForm />
      </Suspense>
    </StudyGate>
  )
}
