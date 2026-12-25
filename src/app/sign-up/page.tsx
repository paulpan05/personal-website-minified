import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { Suspense } from 'react'
import StudyGate from '@/components/Study/StudyGate'
import { SignUpForm } from '@/components/Study/AuthForms'
import { getAuthEnv } from '@/lib/study/auth'
import { authAppName, authSurface } from '@/lib/study/auth-surface'
import { googleCredentialsForHost } from '@/lib/study/google-credentials'
import { assertAuthHost } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `Create account · ${authAppName(await authSurface())}`,
    robots: { index: false, follow: false },
  }
}

export default async function Page() {
  await assertAuthHost()
  const surface = await authSurface()
  const host = (await headers()).get('host') ?? ''
  const env = getAuthEnv()
  const cooking = surface === 'cooking'
  return (
    <StudyGate
      title="Create account"
      intro={
        <p>
          {cooking
            ? 'Recipes are free to browse signed out. Recipe editing is owner-only; the same account also saves study progress on the Study hub.'
            : 'An account saves and syncs progress across devices. Content stays free to browse signed out.'}
        </p>
      }
      backHref="/"
      backLabel={cooking ? 'Cooking' : surface === 'etch' ? 'Etch' : 'Study'}
      mergePrompt={!cooking}
    >
      <Suspense>
        <SignUpForm
          turnstileSiteKey={env.TURNSTILE_SITE_KEY ?? null}
          googleEnabled={googleCredentialsForHost(host, env) !== null}
          surface={surface}
        />
      </Suspense>
    </StudyGate>
  )
}
