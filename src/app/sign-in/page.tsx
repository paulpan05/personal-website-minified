import type { Metadata } from 'next'
import { Suspense } from 'react'
import StudyGate from '@/components/Study/StudyGate'
import { SignInForm } from '@/components/Study/AuthForms'
import { getAuthEnv, googleSsoEnabled } from '@/lib/study/auth'
import { assertStudyHost } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = {
  title: 'Sign in · Study Hub',
  robots: { index: false, follow: false },
}

export default async function Page() {
  await assertStudyHost()
  return (
    <StudyGate title="Sign in" intro={<p>Sign in to save and sync your progress. Studying itself needs no account.</p>} backHref="/">
      <Suspense>
        <SignInForm
          turnstileSiteKey={getAuthEnv().TURNSTILE_SITE_KEY ?? null}
          googleEnabled={googleSsoEnabled()}
        />
      </Suspense>
    </StudyGate>
  )
}
