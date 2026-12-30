import { redirect } from 'next/navigation'
import { assertStudyHost } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

/** Bare practice route redirects to the practice tab (F-35). */
export default async function ReliabilityPracticeIndexPage() {
  await assertStudyHost()
  redirect('/reliability?tab=practice')
}
