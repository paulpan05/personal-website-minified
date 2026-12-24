import { redirect } from 'next/navigation'
import { assertCookingHost } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

/** The hub lives at the cooking root; /recipes is just an alias. */
export default async function Page() {
  await assertCookingHost()
  redirect('/')
}
