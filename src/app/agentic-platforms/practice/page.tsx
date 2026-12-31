import { redirect } from 'next/navigation'
import { assertStudyHost } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

export default async function PlatformsPracticeIndexPage() {
  await assertStudyHost()
  redirect('/agentic-platforms?tab=practice')
}
