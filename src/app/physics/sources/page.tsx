import type { Metadata } from 'next'
import { PhysicsSourcesPage } from '@/components/Physics/PhysicsPages'
import { assertPhysicsHost } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Sources · Physics',
  description:
    'The vetted source pool every Physics flashcard, quiz question, and practice item cites with a locator.',
  robots: { index: false, follow: false },
  alternates: { canonical: '/physics/sources' },
}

export default async function Page() {
  await assertPhysicsHost()
  return <PhysicsSourcesPage />
}
