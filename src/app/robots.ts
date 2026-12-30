import type { MetadataRoute } from 'next'
import { headers } from 'next/headers'
import { isCookingHost, isTravelHost, mainSiteForHost } from '@/lib/study/hosts'

// Per-host robots: the Sitemap directive names the sitemap on
// the domain being served, matching sitemap.ts pairing. No
// path rules here — indexability is per-page metadata (the
// subdomain surfaces are noindex), and the retired /blog route
// is a clean 404, so crawlers drop it without a disallow rule
// (a Disallow would keep the stale URL indexed sight-unseen).
export const dynamic = 'force-dynamic'

export default async function robots(): Promise<MetadataRoute.Robots> {
  const host = (await headers()).get('host') ?? ''
  // Travel is owner-only behind Access: never invite indexing,
  // and never advertise a sitemap from a travel host.
  if (isTravelHost(host)) {
    return { rules: { userAgent: '*', disallow: '/' } }
  }
  if (isCookingHost(host)) {
    // Cooking is public-but-noindex by owner choice: crawling is
    // allowed so the per-page noindex is seen, and no sitemap is
    // advertised (the apex sitemap lists no cooking URLs).
    return { rules: { userAgent: '*', allow: '/' } }
  }
  const { domain } = mainSiteForHost(host)
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `https://${domain}/sitemap.xml`,
  }
}
