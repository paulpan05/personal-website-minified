import type { Metadata } from 'next'
import { Suspense } from 'react'
import StudyGate from '@/components/Study/StudyGate'
import { ForgotPasswordForm } from '@/components/Study/AuthForms'
import { getAuthEnv } from '@/lib/study/auth'
import { assertStudyHost } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = {
  title: 'Forgot password · Study Hub',
  robots: { index: false, follow: false },
}

export default async function Page() {
  await assertStudyHost()
  return (
    <StudyGate title="Forgot password" intro={<p>We will email you a reset link.</p>} backHref="/">
      <Suspense>
        <ForgotPasswordForm turnstileSiteKey={getAuthEnv().TURNSTILE_SITE_KEY ?? null} />
      </Suspense>
    </StudyGate>
  )
}
