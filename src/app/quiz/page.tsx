import type { Metadata } from 'next'
import { Suspense } from 'react'
import { EtchQuiz } from '@/components/Etch/EtchApp'
import { assertEtchHost } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Daily quiz · Etch',
  description: 'A few questions from Etch lessons you have completed.',
  robots: { index: false, follow: false },
}

/** Etch daily quiz. Etch hosts only — 404 elsewhere. */
export default async function Page() {
  await assertEtchHost()
  return (
    <Suspense fallback={<p>Loading…</p>}>
      <EtchQuiz />
    </Suspense>
  )
}
