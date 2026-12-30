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
  const cooking = (await authSurface()) === 'cooking'
  return (
    <StudyGate
      title="Reset password"
      intro={<p>Choose a new password.</p>}
      backHref="/"
      backLabel={cooking ? 'Cooking' : 'Study'}
      mergePrompt={!cooking}
    >
      <Suspense>
        <ResetPasswordForm />
      </Suspense>
    </StudyGate>
  )
}
