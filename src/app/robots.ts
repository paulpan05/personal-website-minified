import type { MetadataRoute } from 'next'
import { headers } from 'next/headers'
import registry from '@/lib/surface-registry.json'

// Per-host robots derived from the surface registry
// (src/lib/surface-registry.json). Indexability is per-page
// metadata, not robots: a live noindex surface must stay crawlable
// so crawlers see its noindex (a Disallow would let the URL be
// indexed sight-unseen from links), so it allows crawling and
// advertises no sitemap. Only hosts whose sitemap lists their own
// indexable URLs (apexes, live indexable surfaces) advertise one.
// Owner-only, not-live, and unknown hosts disallow everything and
// never fall through to an apex sitemap.
export const dynamic = 'force-dynamic'

export default async function robots(): Promise<MetadataRoute.Robots> {
  const host = ((await headers()).get('host') ?? '')
    .toLowerCase()
    .split(':')[0]
  const { mainHosts, surfaces } = registry
  const apex = mainHosts.find((m) => host === m || host === `www.${m}`)
  const isDev =
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host.endsWith('.workers.dev')
  if (apex || isDev) {
    const domain = apex ?? mainHosts[0]
    return {
      rules: { userAgent: '*', allow: '/' },
      sitemap: `https://${domain}/sitemap.xml`,
    }
  }
  const domain = mainHosts.find((m) => host.endsWith(`.${m}`))
  const surface = domain
    ? surfaces.find((s) => host === `${s.subdomain}.${domain}`)
    : undefined
  if (!surface || !domain || surface.status !== 'live') {
    return { rules: { userAgent: '*', disallow: '/' } }
  }
  if (!surface.indexable) {
    return { rules: { userAgent: '*', allow: '/' } }
  }
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `https://${surface.subdomain}.${domain}/sitemap.xml`,
  }
}
