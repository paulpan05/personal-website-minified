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
  if (isLifeHost(host)) {
    // Practical Life is public and indexable (owner-approved plan
    // default): its sitemap names the life origin paired with the
    // serving domain, derived from the registry summaries.
    const { LIFE_SUMMARIES, LIFE_TRACKS } = await import('@/lib/life/content')
    const origin = `https://life.${domain}`
    return [
      { url: origin },
      { url: `${origin}/life/review` },
      { url: `${origin}/life/sources` },
      ...LIFE_TRACKS.map((t) => ({ url: `${origin}/life/${t.slug}` })),
      ...LIFE_SUMMARIES.map((m) => ({ url: `${origin}/life/${m.trackSlug}/${m.id}` })),
    ]
  }
  return [{ url: `https://${domain}` }, { url: `https://${domain}/sites` }]
}
