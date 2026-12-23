import type { Metadata } from 'next'
import { Suspense } from 'react'
import StudyGate from '@/components/Study/StudyGate'
import { SignUpForm } from '@/components/Study/AuthForms'
import { getAuthEnv, googleSsoEnabled } from '@/lib/study/auth'
import { assertStudyHost } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = {
  title: 'Create account · Study Hub',
  robots: { index: false, follow: false },
}

export default async function Page() {
  await assertStudyHost()
  return (
    <StudyGate title="Create account" intro={<p>An account saves and syncs progress across devices. Content stays free to browse signed out.</p>} backHref="/">
      <Suspense>
        <SignUpForm
          turnstileSiteKey={getAuthEnv().TURNSTILE_SITE_KEY ?? null}
          googleEnabled={googleSsoEnabled()}
        />
      </Suspense>
    </StudyGate>
  )
}
