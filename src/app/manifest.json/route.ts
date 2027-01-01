import { headers } from 'next/headers'
import { SITE_NAME } from '@/lib/site'
import {
  isApologeticsHost,
  isArtHost,
  isCookingHost,
  isEtchHost,
  isStudyHost,
  isTravelHost,
  isWritingHost,
} from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'

/**
 * Host-aware web app manifest: each surface names itself
 * (Cooking on cooking hosts, …) instead of every surface
 * installing as the personal site name (Dec 30 audit).
 */
export async function GET(): Promise<Response> {
  const host = (await headers()).get('host') ?? ''
  const name = isCookingHost(host)
    ? 'Cooking'
    : isEtchHost(host)
      ? 'Etch'
      : isWritingHost(host)
        ? 'Writing'
        : isApologeticsHost(host)
          ? 'Apologetics'
          : isArtHost(host)
            ? 'Art'
          : isTravelHost(host)
            ? 'Travel'
            : isStudyHost(host)
              ? 'Study Hub'
              : SITE_NAME
  return Response.json(
    {
      name,
      short_name: name,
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
