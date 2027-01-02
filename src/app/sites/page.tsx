import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { publicSurfacesForHost } from '@/lib/surfaces'
import { SITE_OG_IMAGE } from '@/lib/site'
import {
  isApologeticsHost,
  isArtHost,
  isBiologyHost,
  isGeographyHost,
  isLiteratureHost,
  isCookingHost,
  isEarthAstronomyHost,
  isEtchHost,
  isHistoryHost,
  isMathHost,
  isFaithTechHost,
  isEconomicsHost,
  isLifeHost,
  isNotLiveSurfaceHost,
  isPhysicsHost,
  isStudyHost,
  isTravelHost,
  isWritingHost,
  mainSiteForHost,
} from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const host = (await headers()).get('host') ?? ''
  const { domain } = mainSiteForHost(host)
  const labels = publicSurfacesForHost(host).map((s) => s.label)
  const description = `Every public site here in one place: ${labels.slice(0, -1).join(', ')}, and ${labels[labels.length - 1]}.`
  return {
    title: 'Sites Hub',
    description,
    alternates: { canonical: `https://${domain}/sites` },
    openGraph: {
      title: 'Sites Hub',
      description,
      type: 'website',
      url: `https://${domain}/sites`,
      images: [SITE_OG_IMAGE],
    },
    twitter: { card: 'summary', title: 'Sites Hub' },
  }
}

/**
 * Sites Hub: the single listing of public surfaces, served on both
 * apexes. Subdomain chrome links back here instead of the homepage.
 * Surface hosts 404 it like other main-site routes; Travel stays
 * hidden and unlisted.
 */
export default async function SitesHubPage() {
  const host = (await headers()).get('host') ?? ''
  if (
    isStudyHost(host) ||
    isCookingHost(host) ||
    isEtchHost(host) ||
    isWritingHost(host) ||
    isApologeticsHost(host) ||
    isHistoryHost(host) ||
    isMathHost(host) ||
    isArtHost(host) ||
    isFaithTechHost(host) ||
    isLifeHost(host) ||
    isGeographyHost(host) ||
    isBiologyHost(host) ||
    isLiteratureHost(host) ||
    isEarthAstronomyHost(host) ||
    isPhysicsHost(host) ||
    isEconomicsHost(host) ||
    isNotLiveSurfaceHost(host) ||
    isTravelHost(host)
  ) {
    notFound()
  }
  const surfaces = publicSurfacesForHost(host)
  return (
    <main className="content">
      <section className="surfaces" aria-labelledby="sites-hub-heading">
        <h1 id="sites-hub-heading">
          <span aria-hidden="true" className="prompt">$ </span>Sites Hub
        </h1>
        <p>Every public site here, in one place.</p>
        {surfaces.map((surface) => (
          <article key={surface.label} className="card">
            <h2>{surface.label}</h2>
            <p>{surface.blurb}</p>
            <p>{surface.audience}</p>
            <p className="meta-block">
              <a href={surface.href}>{surface.href.replace('https://', '')}</a>
            </p>
          </article>
        ))}
      </section>
    </main>
  )
}
