import { headers } from 'next/headers'
import { isEtchHost } from '@/lib/study/hosts'

// Host-aware web app manifest (Etch audit F9): the static
// public/manifest.json named every surface "Paul Pan", so an
// installed/bookmarked Etch presented as the personal site. Etch
// hosts now get name/short_name "Etch"; every other host keeps the
// previous "Paul Pan" manifest byte-for-byte in content. Icons and
// colors are unchanged. Served at the same /manifest.json URL the
// root layout already links.
export const dynamic = 'force-dynamic'

export async function GET() {
  const host = (await headers()).get('host') ?? ''
  const name = isEtchHost(host) ? 'Etch' : 'Paul Pan'
  return Response.json({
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
  })
}
