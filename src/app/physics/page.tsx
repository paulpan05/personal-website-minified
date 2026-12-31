import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { PhysicsHome } from '@/components/Physics/PhysicsHome'
import {
  PHYSICS_PREVIEW_HOME_ROUTE,
  isDevServingHost,
} from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Physics',
  description:
    'College physics from foundations to advanced theory: plain-English entry, derivations, computed diagrams, flashcards, quiz, practice, and lectures.',
  robots: { index: false, follow: false },
  alternates: { canonical: '/physics' },
}

/**
 * Physics home on localhost / Workers preview hosts only, where
 * `/` is the personal homepage. Real hosts 404: physics hosts
 * serve home at `/`, other surfaces serve no physics routes.
 */
export default async function Page() {
  const host = (await headers()).get('host') ?? ''
  if (!isDevServingHost(host)) notFound()
  return <PhysicsHome homeHref={PHYSICS_PREVIEW_HOME_ROUTE} />
}
