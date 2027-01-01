import type { Metadata } from 'next'
import { Suspense } from 'react'
import StudyGate from '@/components/Study/StudyGate'
import { ResetPasswordForm } from '@/components/Study/AuthForms'
import { authAppName, authSurface } from '@/lib/study/auth-surface'
import { assertAuthHost } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `Reset password · ${authAppName(await authSurface())}`,
    alternates: { canonical: '/reset-password' },
    robots: { index: false, follow: false },
  }
}

export default async function Page() {
  await assertAuthHost()
  const surface = await authSurface()
  const cooking = surface === 'cooking'
  return (
    <StudyGate
      title="Reset password"
      intro={<p>Choose a new password.</p>}
      backHref="/"
      backLabel={cooking ? 'Cooking' : surface === 'etch' ? 'Etch' : surface === 'apologetics' ? 'Apologetics' : surface === 'physics' ? 'Physics' : 'Study'}
      mergePrompt={!cooking}
    >
      <Suspense>
        <ResetPasswordForm />
      </Suspense>
    </StudyGate>
  )
}
