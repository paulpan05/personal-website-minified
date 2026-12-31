import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { EtchHome } from '@/components/Etch/EtchApp'
import { isDevServingHost } from '@/lib/study/hosts'
import { SITE_OG_IMAGE } from '@/lib/site'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Etch',
  description: 'Visual microlearning: two-minute diagram-first lessons.',
  robots: { index: false, follow: false },
  alternates: { canonical: '/etch' },
  openGraph: {
    title: 'Etch',
    description: 'Visual microlearning: two-minute diagram-first lessons.',
    type: 'website',
    images: [SITE_OG_IMAGE],
  },
  twitter: { card: 'summary', title: 'Etch' },
}

/**
 * Etch home on localhost / Workers preview hosts only, where `/`
 * is the personal homepage and Etch back links would otherwise
 * land there. Real hosts 404: etch hosts serve home at `/`,
 * main/study/cooking serve no Etch routes at all.
 */
export default async function Page() {
  const host = (await headers()).get('host') ?? ''
  if (!isDevServingHost(host)) notFound()
  return <EtchHome />
}
