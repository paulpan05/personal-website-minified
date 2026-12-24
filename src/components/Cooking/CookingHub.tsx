'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import type { RecipeSummary } from '@/lib/cooking/recipes'
import type { ListResult } from '@/lib/cooking/recipes-server'
import { useRecipeSession } from './session'

/**
 * Cooking hub (root of cooking hosts). Recipes are public; only
 * the owner can add/edit. Search matches title, description, tags,
 * and ingredient names; tag chips derive from the data and the
 * default view shows everything. A missing DB/table renders an
 * explicit unavailable state, distinct from an empty list.
 */
export default function CookingHub({ initial }: { initial: ListResult }) {
  const session = useRecipeSession()
  const [query, setQuery] = useState('')
  const [activeTag, setActiveTag] = useState<string | null>(null)

  const recipes = useMemo(
    () => (initial.ok ? initial.recipes : []),
    [initial],
  )
  const tags = useMemo(() => {
    const all = new Set<string>()
    for (const recipe of recipes) for (const tag of recipe.tags) all.add(tag)
    return [...all].sort((a, b) => a.localeCompare(b))
  }, [recipes])

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return recipes.filter((recipe) => {
      if (activeTag && !recipe.tags.includes(activeTag)) return false
      if (!q) return true
      const haystack = [
        recipe.title,
        recipe.description,
        recipe.slug,
        ...recipe.tags,
        ...recipe.ingredientNames,
      ]
        .join(' ')
        .toLowerCase()
      return q.split(/\s+/).every((word) => haystack.includes(word))
    })
  }, [recipes, query, activeTag])

  return (
    <main className="cooking-page">
      <header className="cooking-header">
        <p className="cooking-eyebrow">Recipes</p>
        <h1>Cooking</h1>
        <p>
          Recipes, cooked step by step. Everything is open to browse —
          signing in only enables adding and editing recipes (owner
          only).
        </p>
        <p className="cooking-header-actions">
          <Link className="cooking-button cooking-button-primary" href="/recipes/new">
            Add recipe
          </Link>
          {session && !session.isOwner ? (
            <span className="cooking-meta">
              {session.signedIn
                ? 'You are signed in, but recipe editing is owner-only.'
                : 'Adding a recipe needs the owner sign-in.'}
            </span>
          ) : null}
        </p>
      </header>

      {!initial.ok ? (
        <p className="cooking-alert" role="alert">
          Recipes are unavailable right now ({initial.error}). Browsing
          will work once the database is reachable — nothing is lost.
        </p>
      ) : recipes.length === 0 ? (
        <div className="cooking-empty">
          <h2>No recipes yet</h2>
          <p>
            The recipe box is empty. The owner can add the first recipe
            with the Add recipe button above.
          </p>
        </div>
      ) : (
        <>
          <div className="cooking-tools">
            <label className="cooking-search">
              <span>Search recipes</span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Title, tag, or ingredient…"
              />
            </label>
            {tags.length > 0 ? (
              <div className="cooking-chips" role="group" aria-label="Filter by tag">
                <button
                  type="button"
                  className={activeTag === null ? 'cooking-chip active' : 'cooking-chip'}
                  aria-pressed={activeTag === null}
                  onClick={() => setActiveTag(null)}
                >
                  All
                </button>
                {tags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    className={activeTag === tag ? 'cooking-chip active' : 'cooking-chip'}
                    aria-pressed={activeTag === tag}
                    onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          {visible.length === 0 ? (
            <div className="cooking-empty">
              <h2>Nothing matches</h2>
              <p>
                No recipe matches that search
                {activeTag ? ` under “${activeTag}”` : ''}.{' '}
                <button
                  type="button"
                  className="cooking-inline-button"
                  onClick={() => {
                    setQuery('')
                    setActiveTag(null)
                  }}
                >
                  Show everything
                </button>
              </p>
            </div>
          ) : (
            <ul className="cooking-cards">
              {visible.map((recipe) => (
                <RecipeCard key={recipe.slug} recipe={recipe} />
              ))}
            </ul>
          )}
        </>
      )}
    </main>
  )
}

function RecipeCard({ recipe }: { recipe: RecipeSummary }) {
  return (
    <li className="cooking-card">
      <h2>
        <Link href={`/recipes/${recipe.slug}`}>{recipe.title}</Link>
      </h2>
      {recipe.description ? <p>{recipe.description}</p> : null}
      <p className="cooking-meta">
        {recipe.servings} servings · updated {recipe.updatedAt.slice(0, 10)}
      </p>
      {recipe.tags.length > 0 ? (
        <p className="cooking-card-tags">
          {recipe.tags.map((tag) => (
            <span key={tag} className="cooking-tag">
              {tag}
            </span>
          ))}
        </p>
      ) : null}
    </li>
  )
}
