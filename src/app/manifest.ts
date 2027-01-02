import type { MetadataRoute } from 'next'
import { headers } from 'next/headers'
import {
  isApologeticsHost,
  isArtHost,
  isCookingHost,
  isEtchHost,
  isGeographyHost,
  isHistoryHost,
  isMathHost,
  isBiologyHost,
  isLiteratureHost,
  isFaithTechHost,
  isLifeHost,
  isPhysicsHost,
  isStudyHost,
  isTravelHost,
  isWritingHost,
} from '@/lib/study/hosts'
import { SERIES_TITLE } from '@/lib/writing/series'

// Host-aware web app manifest: each surface names itself instead
// of every subdomain claiming the personal-site name. Icons,
// colors, and display match the former public/manifest.json.
export const dynamic = 'force-dynamic'

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const host = (await headers()).get('host') ?? ''
  const name = isWritingHost(host)
    ? `Writing · ${SERIES_TITLE}`
    : isCookingHost(host)
      ? 'Cooking'
      : isEtchHost(host)
        ? 'Etch'
        : isApologeticsHost(host)
          ? 'Apologetics'
            : isArtHost(host)
              ? 'Art'
              : isGeographyHost(host)
                ? 'Geography'
                : isHistoryHost(host)
                  ? 'History'
                  : isMathHost(host)
                    ? 'Math'
                    : isBiologyHost(host)
                      ? 'Biology'
                      : isLiteratureHost(host)
                        ? 'Literature'
                        : isFaithTechHost(host)
                          ? 'Faith Tech'
                          : isPhysicsHost(host)
                            ? 'Physics'
                          : isLifeHost(host)
                            ? 'Practical Life'
                            : isStudyHost(host)
            ? 'Study Hub'
            : isTravelHost(host)
              ? 'Travel'
              : 'Paul Pan'
  const shortName = isWritingHost(host) ? 'Writing' : name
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
