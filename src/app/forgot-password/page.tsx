import type { Metadata } from 'next'
import { Suspense } from 'react'
import StudyGate from '@/components/Study/StudyGate'
import { ForgotPasswordForm } from '@/components/Study/AuthForms'
import { getAuthEnv } from '@/lib/study/auth'
import { authAppName, authSurface } from '@/lib/study/auth-surface'
import { assertAuthHost } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `Forgot password · ${authAppName(await authSurface())}`,
    alternates: { canonical: '/forgot-password' },
    robots: { index: false, follow: false },
  }
}

export default async function Page() {
  await assertAuthHost()
  const surface = await authSurface()
  const cooking = surface === 'cooking'
  return (
    <StudyGate
      title="Forgot password"
      intro={<p>We will email you a reset link.</p>}
      backHref="/"
      backLabel={cooking ? 'Cooking' : surface === 'etch' ? 'Etch' : surface === 'apologetics' ? 'Apologetics' : surface === 'physics' ? 'Physics' : 'Study'}
      mergePrompt={!cooking}
    >
      <Suspense>
        <ForgotPasswordForm turnstileSiteKey={getAuthEnv().TURNSTILE_SITE_KEY ?? null} />
      </Suspense>
    </StudyGate>
  )
}
