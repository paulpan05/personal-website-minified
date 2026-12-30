import type { Metadata } from 'next'
import RecipeEditor from '@/components/Cooking/RecipeEditor'
import { assertCookingHost } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = {
  title: 'Add recipe · Cooking',
  alternates: { canonical: '/recipes/new' },
  robots: { index: false, follow: false },
}

export default async function Page() {
  await assertCookingHost()
  return <RecipeEditor mode="new" />
}
