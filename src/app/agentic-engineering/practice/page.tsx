import { redirect } from 'next/navigation'
import { assertStudyHost } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

export default async function AgenticPracticeIndexPage() {
  await assertStudyHost()
  redirect('/agentic-engineering?tab=practice')
}
