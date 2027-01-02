import type { Metadata } from 'next'
import Link from 'next/link'
import {
  isApologeticsHost,
  isBiologyHost,
  isArtHost,
  isCookingHost,
  isEarthAstronomyHost,
  isEtchHost,
  isGeographyHost,
  isHistoryHost,
  isMathHost,
  isLiteratureHost,
  isFaithTechHost,
  isLifeHost,
  isPhysicsHost,
  notLiveSurfaceForHost,
  isStudyHost,
  isTravelHost,
  isWritingHost,
  parentSiteForHost,
} from '@/lib/study/hosts'

export function surfaceNameForHost(host: string): string | null {
  const notLive = notLiveSurfaceForHost(host)
  if (notLive) return notLive.label
  if (isCookingHost(host)) return 'Cooking'
  if (isEtchHost(host)) return 'Etch'
  if (isWritingHost(host)) return 'Writing'
  if (isApologeticsHost(host)) return 'Apologetics'
  if (isGeographyHost(host)) return 'Geography'
  if (isBiologyHost(host)) return 'Biology'
  if (isArtHost(host)) return 'Art'
  if (isEarthAstronomyHost(host)) return 'Earth & Astronomy'
  if (isHistoryHost(host)) return 'History'
  if (isMathHost(host)) return 'Math'
  if (isLiteratureHost(host)) return 'Literature'
  if (isFaithTechHost(host)) return 'Faith Tech'
  if (isPhysicsHost(host)) return 'Physics'
  if (isLifeHost(host)) return 'Practical Life'
  if (isTravelHost(host)) return 'Travel'
  if (isStudyHost(host)) return 'Study Hub'
  return null
}

export function surfaceNotFoundMetadata(host: string): Metadata {
  const surface = surfaceNameForHost(host)
  const title = surface ? `Page not found · ${surface}` : 'Page not found'
  return {
    title,
    description: 'That page does not exist.',
    robots: { index: false, follow: false },
    // No canonical-to-home on a 404.
    alternates: { canonical: null },
    openGraph: {
      title,
      description: 'That page does not exist.',
      type: 'website',
    },
    twitter: { card: 'summary', title },
  }
}

/**
 * Surface-aware 404 body shared by the root and segment
 * not-found boundaries (Dec 30 cooking/writing audits): a
 * <main>, the surface's own styling, and a way back. Writing
 * article 404s use WritingNotFound (series suggestions) instead.
 */
export function SurfaceNotFound({ host }: { host: string }) {
  const cooking = isCookingHost(host)
  const writing = isWritingHost(host)
  const notLive = notLiveSurfaceForHost(host)
  const parent = parentSiteForHost(host)
  return (
    <main
      className={cooking ? 'cooking-page' : writing ? 'writing-page' : 'content'}
    >
      <header
        className={cooking ? 'cooking-header' : writing ? 'writing-header' : undefined}
      >
        {writing ? <p className="writing-eyebrow">404</p> : null}
        <h1>{notLive ? `${notLive.label} is not live yet` : 'Page not found'}</h1>
        <p>
          {notLive
            ? 'This site has not launched. Nothing is published here yet.'
            : cooking
              ? 'That recipe or page does not exist here.'
              : 'That page does not exist. It may have been renamed, or the link may be mistyped.'}
        </p>
        <p className={cooking ? 'cooking-header-actions' : undefined}>
          {notLive ? null : (
            <>
              <Link
                className={cooking ? 'cooking-button cooking-button-primary' : undefined}
                href="/"
              >
                {cooking ? 'Browse recipes' : 'Go to the home page'}
              </Link>{' '}
            </>
          )}
          <a className={cooking ? 'cooking-button' : undefined} href={parent.href}>
            {parent.hubLabel}
          </a>
        </p>
      </header>
    </main>
  )
}
