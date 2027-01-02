import { headers } from 'next/headers'
import registry from '@/lib/surface-registry.json'
import { SITE_NAME } from '@/lib/site'

export const dynamic = 'force-dynamic'

/**
 * Host-aware web app manifest derived from the surface registry
 * (src/lib/surface-registry.json), matching src/app/manifest.ts:
 * each live/owner-only surface names itself by its registry
 * label, apex/dev hosts use SITE_NAME, and not-live/unknown
 * hosts name only themselves (the bare host) — no apex or
 * surface fallthrough.
 */
export async function GET(): Promise<Response> {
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
      ? surface.label
      : isApex || isDev
        ? SITE_NAME
        : host
  return Response.json(
    {
      name,
      short_name: name,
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
    },
    { headers: { 'content-type': 'application/manifest+json' } },
  )
}
