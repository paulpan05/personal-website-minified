import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { BiologyHome } from '@/components/Biology/BiologyApp'
import { biologyHomeData } from '@/lib/biology/registry'
import { isDevServingHost } from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Biology',
  description:
    'College biology from molecules to ecosystems: mechanism-first units with diagrams, flashcards, quiz, practice, and lectures.',
  robots: { index: false, follow: false },
}

/**
 * Biology hub on localhost / Workers preview hosts only, where `/`
 * is the personal homepage. Real hosts 404: biology hosts serve
 * the hub at `/`, every other host serves no biology routes.
 */
export default async function Page() {
  const host = (await headers()).get('host') ?? ''
  if (!isDevServingHost(host)) notFound()
  return <BiologyHome base="/biology" data={biologyHomeData()} />
}
