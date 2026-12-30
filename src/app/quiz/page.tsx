import type { Metadata } from 'next'
import { Suspense } from 'react'
import { EtchQuiz } from '@/components/Etch/EtchApp'
import { headers } from 'next/headers'
import { assertEtchHost } from '@/lib/study/host-guard'
import { etchHomeHref } from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Daily quiz · Etch',
  description: 'A few questions from Etch lessons you have completed.',
  robots: { index: false, follow: false },
  alternates: { canonical: '/quiz' },
  openGraph: {
    title: 'Daily quiz · Etch',
    description: 'A few questions from Etch lessons you have completed.',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Daily quiz · Etch',
    description: 'A few questions from Etch lessons you have completed.',
  },
}

/** Etch daily quiz. Etch hosts only — 404 elsewhere. */
export default async function Page() {
  await assertEtchHost()
  return (
    <Suspense fallback={<p>Loading…</p>}>
      <EtchQuiz homeHref={etchHomeHref((await headers()).get('host') ?? '')} />
    </Suspense>
  )
}
