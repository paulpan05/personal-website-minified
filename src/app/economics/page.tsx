import type { Metadata } from 'next'
import StudyGate from '@/components/Study/StudyGate'
import EconomicsHub from '@/components/Economics/EconomicsHub'
import { assertEconomicsHost } from '@/lib/study/host-guard'
import { studyMetadata } from '@/lib/study/page-meta'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  return studyMetadata({
    title: 'Economics & Finance',
    description:
      'Economics and finance from first principles: micro and macro theory, econometrics, game theory, public finance, trade, corporate finance, investments, derivatives, and personal finance, with plain-language entries, cited study layers, flashcards, quiz, and practice.',
    path: '/',
  })
}

/**
 * Economics hub. On economics hosts the hub is also served at `/`
 * (see src/app/page.tsx); this route is the preview/dev home and
 * 404s on every non-economics host.
 */
export default async function EconomicsPage() {
  await assertEconomicsHost()
  return (
    <StudyGate title="Economics & Finance" intro={null}>
      <EconomicsHub />
    </StudyGate>
  )
}
