import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { GeographyHub } from '@/components/Geography/GeographyApp'
import {
  GEOGRAPHY_PREVIEW_HOME_ROUTE,
  isDevServingHost,
} from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Geography',
  description:
    'College geography: physical, human, and regional geography plus GIS, cartography, and methods, with maps, plans, flashcards, quiz, and lectures.',
  robots: { index: false, follow: false },
}

/**
 * Geography home on localhost / Workers preview hosts only, where
 * `/` is the personal homepage. Real hosts 404: geography hosts
 * serve home at `/`, every other real host serves no geography.
 */
export default async function Page() {
  const host = (await headers()).get('host') ?? ''
  if (!isDevServingHost(host)) notFound()
  return <GeographyHub homeHref={GEOGRAPHY_PREVIEW_HOME_ROUTE} />
}
