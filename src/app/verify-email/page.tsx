import type { Metadata } from 'next'
import { Suspense } from 'react'
import StudyGate from '@/components/Study/StudyGate'
import { VerifyEmailForm } from '@/components/Study/AuthForms'
import { getAuthEnv } from '@/lib/study/auth'
import { assertStudyHost } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = {
  title: 'Verify email · Study Hub',
  robots: { index: false, follow: false },
}

export default async function Page() {
  await assertStudyHost()
  return (
    <StudyGate title="Verify email" intro={<p>Resend the verification link for your account.</p>} backHref="/">
      <Suspense>
        <VerifyEmailForm turnstileSiteKey={getAuthEnv().TURNSTILE_SITE_KEY ?? null} />
      </Suspense>
    </StudyGate>
  )
}
