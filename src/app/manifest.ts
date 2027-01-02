import type { MetadataRoute } from 'next'
import { headers } from 'next/headers'
import registry from '@/lib/surface-registry.json'
import { SITE_NAME } from '@/lib/site'
import { SERIES_TITLE } from '@/lib/writing/series'

// Host-aware web app manifest derived from the surface registry
// (src/lib/surface-registry.json): each live/owner-only surface
// names itself by its registry label instead of every subdomain
// claiming the personal-site name. Apex/dev hosts use SITE_NAME.
// Not-live and unknown hosts name only themselves (the bare host)
// — no apex or surface fallthrough.
export const dynamic = 'force-dynamic'

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const host = ((await headers()).get('host') ?? '')
    .toLowerCase()
    .split(':')[0]
  const { mainHosts, surfaces } = registry
  const isApex = mainHosts.some((m) => host === m || host === `www.${m}`)
  const isDev =
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host.endsWith('.workers.dev')
  const domain = mainHosts.find((m) => host.endsWith(`.${m}`))
  const surface = domain
    ? surfaces.find((s) => host === `${s.subdomain}.${domain}`)
    : undefined
  const name =
    surface && surface.status !== 'not-live'
      ? surface.id === 'writing'
        ? `${surface.label} · ${SERIES_TITLE}`
        : surface.label
      : isApex || isDev
        ? SITE_NAME
        : host
  const shortName =
    surface && surface.status !== 'not-live' ? surface.label : name
  return {
    name,
    short_name: shortName,
    start_url: '/',
    icons: [
      {
        src: '/android-chrome-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/android-chrome-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
    theme_color: '#ffffff',
    background_color: '#ffffff',
    display: 'standalone',
  }
}
