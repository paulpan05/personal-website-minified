import type { MetadataRoute } from 'next'
import { headers } from 'next/headers'
import registry from '@/lib/surface-registry.json'

// Per-host sitemap derived from the surface registry
// (src/lib/surface-registry.json), the single source of truth for
// main hosts, subdomains, status, and indexability. Both apexes
// are production and mirror each other, so each serves a sitemap
// naming its own domain. Only a live, indexable surface lists its
// own URLs; live noindex surfaces, the owner-only surface,
// not-live surfaces, and unknown hosts get an empty sitemap —
// never the apex homepage under a surface/unknown URL.
export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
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
    return [
      { url: `https://${domain}` },
      { url: `https://${domain}${registry.sitesHubRoute}` },
    ]
  }
  const domain = mainHosts.find((m) => host.endsWith(`.${m}`))
  const surface = domain
    ? surfaces.find((s) => host === `${s.subdomain}.${domain}`)
    : undefined
  if (!surface || !domain || surface.status !== 'live' || !surface.indexable)
    return []
  const origin = `https://${surface.subdomain}.${domain}`
  if (surface.id === 'life') {
    // Practical Life module URLs derive from its content summaries.
    const { LIFE_SUMMARIES, LIFE_TRACKS } = await import('@/lib/life/content')
    return [
      { url: origin },
      { url: `${origin}/life/review` },
      { url: `${origin}/life/sources` },
      ...LIFE_TRACKS.map((t) => ({ url: `${origin}/life/${t.slug}` })),
      ...LIFE_SUMMARIES.map((m) => ({
        url: `${origin}/life/${m.trackSlug}/${m.id}`,
      })),
    ]
  }
  return [{ url: origin }]
}
