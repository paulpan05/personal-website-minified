'use client'

import Link from 'next/link'
import { useEffect, useMemo, useRef, useState } from 'react'
import type { RecipeSummary } from '@/lib/cooking/recipes'
import { containsCjk, contentLang } from '@/lib/cooking/cooking-state'
import type { ListResult } from '@/lib/cooking/recipes-server'
import { useRecipeSession } from './session'

/**
 * Cooking hub (root of cooking hosts). Recipes are public; only
 * the owner can add/edit. Search matches title, description, tags,
 * and ingredient names; tag chips derive from the data and the
 * default view shows everything. Search + tag live in the URL
 * (?q=&tag=) so Back restores them and filters are linkable
 * (Dec 30 audit). A missing DB/table renders an explicit
 * unavailable state, distinct from an empty list.
 */
export default function CookingHub({ initial }: { initial: ListResult }) {
  const session = useRecipeSession()
  const [query, setQuery] = useState('')
  const [activeTag, setActiveTag] = useState<string | null>(null)
  const urlReady = useRef(false)

  // Initialize from the URL and follow Back/Forward.
  useEffect(() => {
    const read = () => {
      const params = new URLSearchParams(window.location.search)
      setQuery(params.get('q') ?? '')
      setActiveTag(params.get('tag'))
    }
    read()
    urlReady.current = true
    window.addEventListener('popstate', read)
    return () => window.removeEventListener('popstate', read)
  }, [])

  function syncUrl(nextQuery: string, nextTag: string | null, push: boolean) {
    if (!urlReady.current) return
    const params = new URLSearchParams()
    if (nextQuery.trim()) params.set('q', nextQuery)
    if (nextTag) params.set('tag', nextTag)
    const qs = params.toString()
    const url = qs ? `${window.location.pathname}?${qs}` : window.location.pathname
    if (url === window.location.pathname + window.location.search) return
    if (push) window.history.pushState(null, '', url)
    else window.history.replaceState(null, '', url)
  }

  function changeQuery(value: string) {
    setQuery(value)
    syncUrl(value, activeTag, false)
  }

  function changeTag(tag: string | null) {
    setActiveTag(tag)
    syncUrl(query, tag, true)
  }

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
    <main className="cooking-page" id="main-content" tabIndex={-1}>
      <header className="cooking-header">
        <p className="cooking-eyebrow">Recipes</p>
        <h1>Cooking</h1>
        <p>
          Recipes, cooked step by step. Everything is open to browse —
          signing in only enables adding and editing recipes (owner
          only).
        </p>
        <p className="cooking-header-actions">
          {/* Owner-only action: filled primary only once the owner
              session is known; signed-out visitors get a secondary
              button so search/recipes stay the prominent path
              (Codex re-audit Dec 30). */}
          <Link
            className={
              session?.isOwner
                ? 'cooking-button cooking-button-primary'
                : 'cooking-button'
            }
            href="/recipes/new"
          >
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
                onChange={(e) => changeQuery(e.target.value)}
                placeholder="Title, tag, or ingredient…"
              />
            </label>
            {tags.length > 0 ? (
              <div className="cooking-chips" role="group" aria-label="Filter by tag">
                <button
                  type="button"
                  className={activeTag === null ? 'cooking-chip active' : 'cooking-chip'}
                  aria-pressed={activeTag === null}
                  onClick={() => changeTag(null)}
                >
                  All
                </button>
                {tags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    className={activeTag === tag ? 'cooking-chip active' : 'cooking-chip'}
                    aria-pressed={activeTag === tag}
                    lang={contentLang(tag)}
                    onClick={() => changeTag(activeTag === tag ? null : tag)}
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
                {activeTag ? (
                  <>
                    {' under “'}
                    <span lang={contentLang(activeTag)}>{activeTag}</span>
                    {'”'}
                  </>
                ) : null}
                .{' '}
                <button
                  type="button"
                  className="cooking-inline-button"
                  onClick={() => {
                    setQuery('')
                    setActiveTag(null)
                    syncUrl('', null, true)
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
  const chinese = containsCjk(`${recipe.title} ${recipe.description}`)
  return (
    <li className="cooking-card">
      {/* Whole card is the link (Dec 30 audit: card body was inert,
          only the 86x27px title navigated). */}
      <Link
        className="cooking-card-link"
        href={`/recipes/${recipe.slug}`}
        aria-label={
          chinese ? `${recipe.title} (recipe in Chinese)` : recipe.title
        }
      >
        <h2 lang={contentLang(recipe.title)}>{recipe.title}</h2>
        {recipe.description ? (
          <p lang={contentLang(recipe.description)}>{recipe.description}</p>
        ) : null}
        <p className="cooking-meta">
          {recipe.servings} servings · updated {recipe.updatedAt.slice(0, 10)}
          {chinese ? (
            <>
              {' · '}
              <span lang="zh">中文</span>
              <span className="sr-only">
                {' '}
                (recipe in Chinese)
              </span>
            </>
          ) : null}
        </p>
        {recipe.tags.length > 0 ? (
          <p className="cooking-card-tags">
            {recipe.tags.map((tag) => (
              <span key={tag} className="cooking-tag" lang={contentLang(tag)}>
                {tag}
              </span>
            ))}
          </p>
        ) : null}
      </Link>
    </li>
  )
}
