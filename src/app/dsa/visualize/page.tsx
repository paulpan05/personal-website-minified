import { redirect } from 'next/navigation'
import { assertStudyHost } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

/** Bare visualizer route redirects to the default algorithm (F-35). */
export default async function VisualizerIndexPage() {
  await assertStudyHost()
  redirect('/dsa/visualize/quicksort')
}
