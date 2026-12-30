import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import RecipeDetail from '@/components/Cooking/RecipeDetail'
import { fetchRecipe } from '@/lib/cooking/recipes-server'
import { assertCookingHost } from '@/lib/study/host-guard'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const result = await fetchRecipe(slug)
  const title =
    result.status === 'ok'
      ? `${result.recipe.title} · Cooking`
      : 'Recipe · Cooking'
  const description =
    result.status === 'ok'
      ? result.recipe.description || 'A recipe, cooked step by step.'
      : 'A recipe, cooked step by step.'
  // A shared recipe link previews as the recipe, canonical to
  // itself on the serving host — never the home page (Dec 30 audit).
  return {
    title,
    description,
    alternates: { canonical: `/recipes/${slug}` },
    openGraph: {
      title,
      description,
      type: 'article',
      url: `/recipes/${slug}`,
    },
    twitter: { card: 'summary', title, description },
    robots: { index: false, follow: false },
  }
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  await assertCookingHost()
  const { slug } = await params
  const result = await fetchRecipe(slug)
  if (result.status === 'not-found') notFound()
  if (result.status === 'unavailable') {
    return (
      <main className="cooking-page" id="main-content" tabIndex={-1}>
        <header className="cooking-header">
          <Link className="cooking-back" href="/">
            ← Recipes
          </Link>
          <h1>Recipe unavailable</h1>
        </header>
        <p className="cooking-alert" role="alert">
          This recipe cannot be loaded right now ({result.error}).
          Nothing is lost — try again once the database is reachable.
        </p>
      </main>
    )
  }
  return <RecipeDetail recipe={result.recipe} />
}
