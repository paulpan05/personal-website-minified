import type { Metadata } from 'next'
import { PhysicsConstantsPage } from '@/components/Physics/PhysicsPages'
import { assertPhysicsHost } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Physical constants · Physics',
  description:
    'SI defining constants (exact) and CODATA 2022 measured values with uncertainties, from one registry.',
  robots: { index: false, follow: false },
  alternates: { canonical: '/physics/constants' },
}

export default async function Page() {
  await assertPhysicsHost()
  return <PhysicsConstantsPage />
}
