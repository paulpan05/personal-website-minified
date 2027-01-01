import type { MetadataRoute } from 'next'
import { headers } from 'next/headers'
import {
  isBiologyHost,
  isArtHost,
  isCookingHost,
  isEarthAstronomyHost,
  isEconomicsHost,
  isEtchHost,
  isGeographyHost,
  isHistoryHost,
  isMathHost,
  isLiteratureHost,
  isFaithTechHost,
  isLifeHost,
  isApologeticsHost,
  isPhysicsHost,
  isTravelHost,
  mainSiteForHost,
} from '@/lib/study/hosts'

// Per-host robots. Indexability is per-page metadata, not robots:
// the subdomain surfaces are intentionally noindex (unlisted), and
// a robots Disallow would stop crawlers fetching the page at all,
// so they would never see the noindex and the URL could still be
// indexed sight-unseen from links. Allow + noindex is therefore
// the coherent pair for an unlisted surface (Etch audit F10).
//
// Sitemap directive: only hosts whose sitemap lists their own
// indexable URLs advertise one. Etch hosts do not: their pages are
// noindex and their sitemap is empty (see sitemap.ts), so pointing
// crawlers at a sitemap there — previously the apex sitemap, which
// lists only the apex homepage — was a conflicting signal.
export const dynamic = 'force-dynamic'

export default async function robots(): Promise<MetadataRoute.Robots> {
  const host = (await headers()).get('host') ?? ''
  // Travel is owner-only behind Access: never invite indexing,
  // and never advertise a sitemap from a travel host.
  if (isTravelHost(host)) {
    return { rules: { userAgent: '*', disallow: '/' } }
  }
  if (
    isEtchHost(host) ||
    isCookingHost(host) ||
    isGeographyHost(host) ||
    isHistoryHost(host) ||
    isMathHost(host) ||
    isBiologyHost(host) ||
    isLiteratureHost(host) ||
    isArtHost(host) ||
    isFaithTechHost(host) ||
    isApologeticsHost(host) ||
    isEarthAstronomyHost(host) ||
    isPhysicsHost(host) ||
    isEconomicsHost(host)
  ) {
    // Public-but-noindex surfaces: crawling allowed so the
    // per-page noindex is seen; no sitemap advertised.
    return { rules: { userAgent: '*', allow: '/' } }
  }
  const { domain } = mainSiteForHost(host)
  if (isLifeHost(host)) {
    // Public and indexable: advertise the life sitemap paired
    // with the serving domain.
    return {
      rules: { userAgent: '*', allow: '/' },
      sitemap: `https://life.${domain}/sitemap.xml`,
    }
  }
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `https://${domain}/sitemap.xml`,
  }
}
