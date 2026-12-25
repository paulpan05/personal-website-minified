import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { Suspense } from 'react'
import StudyGate from '@/components/Study/StudyGate'
import { SignInForm } from '@/components/Study/AuthForms'
import { getAuthEnv, googleSsoEnabled } from '@/lib/study/auth'
import { authAppName, authSurface, safeNextPath } from '@/lib/study/auth-surface'
import { assertAuthHost } from '@/lib/study/host-guard'
import { etchHomeHref, isCookingHost, isEtchHost } from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>
}): Promise<Metadata> {
  const surface = await authSurface(safeNextPath((await searchParams).next))
  return {
    title: `Sign in · ${authAppName(surface)}`,
    robots: { index: false, follow: false },
  }
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>
}) {
  await assertAuthHost()
  const next = safeNextPath((await searchParams).next) ?? '/'
  const surface = await authSurface(next)
  const host = (await headers()).get('host') ?? ''
  const cooking = surface === 'cooking'
  return (
    <StudyGate
      title="Sign in"
      intro={
        <p>
          {cooking
            ? 'Sign in to add and edit recipes. Browsing recipes needs no account.'
            : surface === 'etch'
              ? 'Sign in to save and sync your Etch progress. Lessons themselves need no account.'
              : 'Sign in to save and sync your progress. Studying itself needs no account.'}
        </p>
      }
      backHref={surface === 'etch' ? etchHomeHref(host) : '/'}
      backLabel={cooking ? 'Cooking' : surface === 'etch' ? 'Etch' : 'Study'}
      mergePrompt={!cooking}
    >
      <Suspense>
        <SignInForm
          turnstileSiteKey={getAuthEnv().TURNSTILE_SITE_KEY ?? null}
          googleEnabled={googleSsoEnabled() && !isCookingHost(host) && !isEtchHost(host)}
          surface={surface}
          next={next}
        />
      </Suspense>
    </StudyGate>
  )
}
