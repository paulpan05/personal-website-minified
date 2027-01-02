import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { Suspense } from 'react'
import StudyGate from '@/components/Study/StudyGate'
import { SignInForm } from '@/components/Study/AuthForms'
import { getAuthEnv } from '@/lib/study/auth'
import { authAppName, authSurface, safeNextPath } from '@/lib/study/auth-surface'
import { googleCredentialsForHost } from '@/lib/study/google-credentials'
import { assertAuthHost } from '@/lib/study/host-guard'
import { socialMetadata, surfaceManifest } from '@/lib/study/page-meta'
import {
  apologeticsHomeHref,
  earthAstronomyHomeHref,
  biologyBaseHref,
  economicsHomeHref,
  etchHomeHref,
  geographyHomeHref,
  historyHomeHref,
  artHomeHref,
  faithtechHomeHref,
  lifeHomeHref,
  literatureHomeHref,
  physicsHomeHref,
  mathHomeHref,
} from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>
}): Promise<Metadata> {
  const surface = await authSurface(safeNextPath((await searchParams).next))
  const title = `Sign in · ${authAppName(surface)}`
  return {
    title,
    alternates: { canonical: '/sign-in' },
    robots: { index: false, follow: false },
    ...socialMetadata({
      title,
      description: `Sign in to ${authAppName(surface)} to save and sync progress.`,
      path: '/sign-in',
      manifest: surfaceManifest(surface),
    }),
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
  const env = getAuthEnv()
  const cooking = surface === 'cooking'
  return (
    <StudyGate
      title="Sign in"
      intro={
        <p>
          {cooking
            ? 'Recipe editing is owner-only: sign in with the owner account to add and edit recipes. Browsing recipes needs no account, and an account alone does not grant editing.'
            : surface === 'etch'
              ? 'Etch progress already saves in this browser signed out. Sign in to sync it across devices and hosts; you will be asked before this browser\'s progress is merged into your account. Lessons themselves need no account.'
              : surface === 'apologetics'
                ? 'Sign in to save and sync your apologetics progress. Units themselves need no account.'
                : surface === 'geography'
                  ? 'Sign in to save and sync your geography progress. Units themselves need no account.'
                : surface === 'math'
                  ? 'Math progress already saves in this browser signed out. Sign in to sync it across devices and hosts; you will be asked before this browser\'s progress is merged into your account. Units themselves need no account.'
                : surface === 'biology'
                  ? 'Sign in to save and sync your biology progress. Units themselves need no account.'
                : surface === 'art'
                  ? 'Sign in to save and sync your art progress. Units themselves need no account.'
                : surface === 'earth-astronomy'
                  ? 'Sign in to save and sync your Earth & Astronomy progress. Units themselves need no account.'
                  : surface === 'physics'
                    ? 'Physics progress already saves in this browser signed out. Sign in to sync it across devices and hosts; you will be asked before this browser\'s progress is merged into your account. Units themselves need no account.'
                  : surface === 'economics'
                    ? 'Sign in to save and sync your economics progress. Sections and units themselves need no account.'
                    : 'Sign in to save and sync your progress. Studying itself needs no account.'}
        </p>
      }
      backHref={
        surface === 'etch'
          ? etchHomeHref(host)
          : surface === 'apologetics'
            ? apologeticsHomeHref(host)
            : surface === 'geography'
              ? geographyHomeHref(host)
              : surface === 'biology'
                ? biologyBaseHref(host)
                : surface === 'history'
                  ? historyHomeHref(host)
                  : surface === 'math'
                    ? mathHomeHref(host)
                    : surface === 'art'
                      ? artHomeHref(host)
                      : surface === 'faithtech'
                        ? faithtechHomeHref(host)
                        : surface === 'literature'
                          ? literatureHomeHref(host)
                          : surface === 'physics'
                            ? physicsHomeHref(host)
                            : surface === 'earth-astronomy'
                              ? earthAstronomyHomeHref(host)
                            : surface === 'economics'
                              ? economicsHomeHref(host)
                            : surface === 'life'
                              ? lifeHomeHref(host)
                              : '/'
      }
      backLabel={
        cooking
          ? 'Cooking'
          : surface === 'etch'
            ? 'Etch'
            : surface === 'apologetics'
              ? 'Apologetics'
              : surface === 'geography'
                ? 'Geography'
                : surface === 'history'
                  ? 'History'
                  : surface === 'math'
                    ? 'Math'
                    : surface === 'biology'
                      ? 'Biology'
                      : surface === 'art'
                        ? 'Art'
                        : surface === 'faithtech'
                          ? 'Faith Tech'
                          : surface === 'literature'
                            ? 'Literature'
                            : surface === 'physics'
                              ? 'Physics'
                              : surface === 'earth-astronomy'
                                ? 'Earth & Astronomy'
                              : surface === 'economics'
                                ? 'Economics & Finance'
                              : surface === 'life'
                                ? 'Practical Life'
                                : 'Study'
      }
      mergePrompt={!cooking}
    >
      <Suspense>
        <SignInForm
          turnstileSiteKey={env.TURNSTILE_SITE_KEY ?? null}
          googleEnabled={
            surface === 'apologetics'
              ? Boolean(
                  env.APOLOGETICS_GOOGLE_CLIENT_ID &&
                    env.APOLOGETICS_GOOGLE_CLIENT_SECRET,
                )
              : surface === 'geography'
                ? Boolean(
                    env.GEOGRAPHY_GOOGLE_CLIENT_ID &&
                      env.GEOGRAPHY_GOOGLE_CLIENT_SECRET,
                  )
                : surface === 'history'
                  ? Boolean(
                      env.HISTORY_GOOGLE_CLIENT_ID &&
                        env.HISTORY_GOOGLE_CLIENT_SECRET,
                    )
                  : surface === 'math'
                    ? Boolean(
                        env.MATH_GOOGLE_CLIENT_ID &&
                          env.MATH_GOOGLE_CLIENT_SECRET,
                      )
                    : surface === 'biology'
                      ? Boolean(
                          env.BIOLOGY_GOOGLE_CLIENT_ID &&
                            env.BIOLOGY_GOOGLE_CLIENT_SECRET,
                        )
                      : surface === 'art'
                        ? Boolean(
                            env.ART_GOOGLE_CLIENT_ID &&
                              env.ART_GOOGLE_CLIENT_SECRET,
                          )
                        : surface === 'earth-astronomy'
                          ? Boolean(
                              env.EARTH_ASTRONOMY_GOOGLE_CLIENT_ID &&
                                env.EARTH_ASTRONOMY_GOOGLE_CLIENT_SECRET,
                            )
                          : surface === 'physics'
                            ? Boolean(
                                env.PHYSICS_GOOGLE_CLIENT_ID &&
                                  env.PHYSICS_GOOGLE_CLIENT_SECRET,
                              )
                            : googleCredentialsForHost(host, env) !== null
          }
          surface={surface}
          next={next}
        />
      </Suspense>
    </StudyGate>
  )
}
