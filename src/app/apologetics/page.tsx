import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { ApologeticsHome } from '@/components/Apologetics/ApologeticsApp'
import { apologeticsHomeData } from '@/lib/apologetics/view'
import {
  APOLOGETICS_PREVIEW_HOME_ROUTE,
  isDevServingHost,
} from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Apologetics',
  description:
    'Apologetics training for Christians: argument-shaped units, flashcards, quiz, and practice judged on accuracy and gentleness.',
  robots: { index: false, follow: false },
}

/**
 * Apologetics home on localhost / Workers preview hosts only, where
 * `/` is the personal homepage and apologetics back links would
 * otherwise land there. Real hosts 404: apologetics hosts serve
 * home at `/`, main/study/cooking/etch serve no apologetics routes.
 */
export default async function Page() {
  const host = (await headers()).get('host') ?? ''
  if (!isDevServingHost(host)) notFound()
  return (
    <ApologeticsHome
      homeHref={APOLOGETICS_PREVIEW_HOME_ROUTE}
      data={await apologeticsHomeData()}
    />
  )
}
