import type { MetadataRoute } from 'next'
import { headers } from 'next/headers'
import { mainSiteForHost } from '@/lib/study/hosts'

// Per-host sitemap: both apexes are production and mirror each
// other, so each serves a sitemap naming its own domain
// (paulpan.net -> https://paulpan.net, panpaul.com ->
// https://panpaul.com), derived from the request host like every
// other link. Only the homepage is indexable; the subdomain
// surfaces are public but noindex and stay out, and the retired
// /blog route (clean 404 on both apexes) is not listed.
export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const host = (await headers()).get('host') ?? ''
  const { domain } = mainSiteForHost(host)
  return [{ url: `https://${domain}` }]
}
