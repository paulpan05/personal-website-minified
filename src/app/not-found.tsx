import type { Metadata } from 'next'
import { headers } from 'next/headers'
import Link from 'next/link'
import {
  isApologeticsHost,
  isCookingHost,
  isEtchHost,
  isStudyHost,
  isTravelHost,
  isWritingHost,
  parentSiteForHost,
} from '@/lib/study/hosts'


function surfaceName(host: string): string | null {
  if (isCookingHost(host)) return 'Cooking'
  if (isEtchHost(host)) return 'Etch'
  if (isWritingHost(host)) return 'Writing'
  if (isApologeticsHost(host)) return 'Apologetics'
  if (isTravelHost(host)) return 'Travel'
  if (isStudyHost(host)) return 'Study Hub'
  return null
}

export async function generateMetadata(): Promise<Metadata> {
  const host = (await headers()).get('host') ?? ''
  const surface = surfaceName(host)
  return {
    title: surface ? `Page not found · ${surface}` : 'Page not found',
    robots: { index: false, follow: false },
  }
}

/** Real 404 with a <main>, a surface-aware title, and a way back
 * (Dec 30 audit: cooking 404s had no main and kept the site title). */
export default async function NotFound() {
  const host = (await headers()).get('host') ?? ''
  const cooking = isCookingHost(host)
  const parent = parentSiteForHost(host)
  return (
    <main
      className={cooking ? 'cooking-page' : 'content'}
      id="main-content"
      tabIndex={-1}
    >
      <header className={cooking ? 'cooking-header' : undefined}>
        <h1>Page not found</h1>
        <p>
          {cooking
            ? 'That recipe or page does not exist here.'
            : 'That page does not exist here.'}
        </p>
        <p className={cooking ? 'cooking-header-actions' : undefined}>
          <Link className={cooking ? 'cooking-button cooking-button-primary' : undefined} href="/">
            {cooking ? 'Browse recipes' : 'Go to the home page'}
          </Link>{' '}
          <a className={cooking ? 'cooking-button' : undefined} href={parent.href}>
            {parent.label}
          </a>
        </p>
      </header>
    </main>
  )
}
