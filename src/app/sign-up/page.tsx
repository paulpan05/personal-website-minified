import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { Suspense } from 'react'
import StudyGate from '@/components/Study/StudyGate'
import { SignUpForm } from '@/components/Study/AuthForms'
import { getAuthEnv } from '@/lib/study/auth'
import { authAppName, authSurface, safeNextPath } from '@/lib/study/auth-surface'
import { googleCredentialsForHost } from '@/lib/study/google-credentials'
import { assertAuthHost } from '@/lib/study/host-guard'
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

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `Create account · ${authAppName(await authSurface())}`,
    alternates: { canonical: '/sign-up' },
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
  const env = getAuthEnv()
  const cooking = surface === 'cooking'
  return (
    <StudyGate
      title="Create account"
      intro={
        <p>
          {cooking
            ? 'Recipes are free to browse signed out, and recipe editing is owner-only — an account does not enable editing. The same account also saves study progress on Study Hub.'
            : surface === 'etch'
              ? 'Progress already saves in this browser signed out. An account syncs it across devices and hosts. Lessons stay free to browse signed out.'
              : 'An account saves and syncs progress across devices. Content stays free to browse signed out.'}
        </p>
      }
      backHref={
        surface === 'etch'
          ? etchHomeHref(host)
          : surface === 'apologetics'
            ? apologeticsHomeHref(host)
            : surface === 'geography'
              ? geographyHomeHref(host)
              : surface === 'history'
                ? historyHomeHref(host)
                : surface === 'math'
                  ? mathHomeHref(host)
                  : surface === 'biology'
                    ? biologyBaseHref(host)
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
        <SignUpForm
          turnstileSiteKey={env.TURNSTILE_SITE_KEY ?? null}
          googleEnabled={
            surface === 'biology'
              ? Boolean(
                  env.BIOLOGY_GOOGLE_CLIENT_ID &&
                    env.BIOLOGY_GOOGLE_CLIENT_SECRET,
                )
              : surface === 'apologetics'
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
