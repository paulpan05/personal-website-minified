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
  isApologeticsHost,
  isTravelHost,
  isPhysicsHost,
  mainSiteForHost,
} from '@/lib/study/hosts'

// Per-host sitemap: both apexes are production and mirror each
// other, so each serves a sitemap naming its own domain
// (paulpan.net -> https://paulpan.net, panpaul.com ->
// https://panpaul.com), derived from the request host like every
// other link. Homepage and Sites Hub are indexable; the subdomain
// surfaces are public but noindex and stay out, and the retired
// /blog route (clean 404 on both apexes) is not listed.
export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const host = (await headers()).get('host') ?? ''
  // Noindex surface hosts: every page intentionally noindex, so
  // the honest sitemap is empty — not the apex homepage under a
  // surface URL (Dec 30 audit).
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
    isTravelHost(host) ||
    isEarthAstronomyHost(host) ||
    isPhysicsHost(host) ||
    isEconomicsHost(host)
  )
    return []
  const { domain } = mainSiteForHost(host)
  return [{ url: `https://${domain}` }, { url: `https://${domain}/sites` }]
}
