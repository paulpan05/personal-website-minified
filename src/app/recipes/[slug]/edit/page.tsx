import type { Metadata } from 'next'
import RecipeEditor from '@/components/Cooking/RecipeEditor'
import { assertCookingHost } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = {
  title: 'Edit recipe · Cooking',
  robots: { index: false, follow: false },
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  await assertCookingHost()
  const { slug } = await params
  return <RecipeEditor mode="edit" slug={slug} />
}
