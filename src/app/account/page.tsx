import type { Metadata } from 'next'
import StudyGate from '@/components/Study/StudyGate'
import { AccountPanel } from '@/components/Study/AuthForms'
import { authAppName, authSurface } from '@/lib/study/auth-surface'
import { headers } from 'next/headers'
import { assertAuthHost } from '@/lib/study/host-guard'
import {
  apologeticsHomeHref,
  biologyBaseHref,
  earthAstronomyHomeHref,
  economicsHomeHref,
  etchHomeHref,
  geographyHomeHref,
  artHomeHref,
  faithtechHomeHref,
  lifeHomeHref,
  historyHomeHref,
  literatureHomeHref,
  physicsHomeHref,
  mathHomeHref,
} from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `Account · ${authAppName(await authSurface())}`,
    alternates: { canonical: '/account' },
    robots: { index: false, follow: false },
  }
}

export default async function Page() {
  await assertAuthHost()
  const surface = await authSurface()
  const host = (await headers()).get('host') ?? ''
  const cooking = surface === 'cooking'
  return (
    <StudyGate
      title="Account"
      intro={
        <p>
          {cooking
            ? 'Your account is shared with Study Hub; on Cooking it only enables recipe editing for the owner.'
            : surface === 'etch'
              ? 'Your account syncs Etch progress across devices and hosts; signed-out progress saves in this browser.'
              : 'Your account only saves and syncs progress.'}
        </p>
      }
      backHref={
        surface === 'etch'
          ? etchHomeHref(host)
          : surface === 'apologetics'
            ? apologeticsHomeHref(host)
            : surface === 'geography'
              ? geographyHomeHref(host)
              : surface === 'math'
                ? mathHomeHref(host)
                : surface === 'biology'
                  ? biologyBaseHref(host)
                  : surface === 'art'
                    ? artHomeHref(host)
                    : surface === 'faithtech'
                      ? faithtechHomeHref(host)
                      : surface === 'history'
                        ? historyHomeHref(host)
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
                : surface === 'math'
                  ? 'Math'
                  : surface === 'biology'
                    ? 'Biology'
                    : surface === 'art'
                      ? 'Art'
                      : surface === 'faithtech'
                        ? 'Faith Tech'
                        : surface === 'history'
                          ? 'History'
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
      <AccountPanel surface={surface} />
    </StudyGate>
  )
}
