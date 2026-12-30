'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useMemo, useRef, useState } from 'react'
import {
  SLUG_RE,
  slugifyTitle,
  validateRecipeInput,
  type Recipe,
  type RecipeInput,
} from '@/lib/cooking/recipes'
import { contentLang, draftDecision } from '@/lib/cooking/cooking-state'
import { useRecipeSession } from './session'

interface IngredientRow {
  name: string
  amount: string
  unit: string
  note: string
}

interface StepRow {
  title: string
  body: string
  minutes: string
}

interface EditorState {
  title: string
  slug: string
  description: string
  servings: string
  tags: string
  ingredients: IngredientRow[]
  steps: StepRow[]
  tips: string
}

const EMPTY: EditorState = {
  title: '',
  slug: '',
  description: '',
  servings: '2',
  tags: '',
  ingredients: [{ name: '', amount: '', unit: '', note: '' }],
  steps: [{ title: '', body: '', minutes: '' }],
  tips: '',
}

function stateFromRecipe(recipe: Recipe): EditorState {
  return {
    title: recipe.title,
    slug: recipe.slug,
    description: recipe.description,
    servings: String(recipe.servings),
    tags: recipe.tags.join(', '),
    ingredients: recipe.ingredients.map((i) => ({
      name: i.name,
      amount: i.amount === null ? '' : String(i.amount),
      unit: i.unit,
      note: i.note,
    })),
    steps: recipe.steps.map((s) => ({
      title: s.title,
      body: s.body,
      minutes: s.minutes === null ? '' : String(s.minutes),
    })),
    tips: recipe.tips.join('\n'),
  }
}

function buildInput(state: EditorState): RecipeInput {
  const num = (v: string): number | null => {
    const trimmed = v.trim()
    if (!trimmed) return null
    const parsed = Number(trimmed)
    return Number.isFinite(parsed) ? parsed : Number.NaN
  }
  return {
    title: state.title,
    slug: state.slug,
    description: state.description,
    servings: Number(state.servings),
    tags: state.tags.split(',').map((t) => t.trim()).filter(Boolean),
    ingredients: state.ingredients
      .filter((row) => row.name.trim() || row.amount.trim() || row.note.trim())
      .map((row) => ({
        name: row.name,
        amount: num(row.amount),
        unit: row.unit,
        note: row.note,
      })),
    steps: state.steps
      .filter((row) => row.title.trim() || row.body.trim())
      .map((row) => ({
        title: row.title,
        body: row.body,
        minutes: num(row.minutes),
      })),
    tips: state.tips.split('\n').map((t) => t.trim()).filter(Boolean),
  }
}

interface Draft {
  state: EditorState
  savedAt: string
  baseUpdatedAt: string | null
}

/**
 * Owner-only recipe editor (/recipes/new, /recipes/[slug]/edit).
 * Drafts autosave to localStorage (per new/slug) with a visible
 * saved state and restore on refresh; a successful save clears the
 * draft. Signed-out and non-owner visitors get an explicit
 * explanation with a sign-in return path, never a dead form.
 */
export default function RecipeEditor({
  mode,
  slug,
}: {
  mode: 'new' | 'edit'
  slug?: string
}) {
  const router = useRouter()
  const session = useRecipeSession()
  const editorPath = mode === 'new' ? '/recipes/new' : `/recipes/${slug}/edit`
  const draftKey = `cooking-draft:${mode === 'new' ? 'new' : slug}`

  const [state, setState] = useState<EditorState>(EMPTY)
  const [slugTouched, setSlugTouched] = useState(mode === 'edit')
  const [loaded, setLoaded] = useState(mode === 'new')
  const [loadError, setLoadError] = useState('')
  const [baseUpdatedAt, setBaseUpdatedAt] = useState<string | null>(null)
  const [draftRestoredAt, setDraftRestoredAt] = useState<string | null>(null)
  const [staleDraft, setStaleDraft] = useState<Draft | null>(null)
  const [draftSavedAt, setDraftSavedAt] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const hydrated = useRef(false)
  const serverState = useRef<EditorState | null>(null)
  // Snapshot the editor loaded with; a draft is written only once
  // the owner actually changes something (Dec 30 audit: merely
  // opening the editor signed out wrote a full-copy draft).
  const initialState = useRef<string | null>(null)

  // Load the recipe (edit) and/or restore a local draft. A draft
  // wins over the server copy (it is the owner's unsaved work) and
  // is announced with a discard option.
  useEffect(() => {
    let cancelled = false
    void (async () => {
      let draft: Draft | null = null
      try {
        const raw = localStorage.getItem(draftKey)
        if (raw) draft = JSON.parse(raw) as Draft
      } catch {
        draft = null
      }
      if (mode === 'edit' && slug) {
        try {
          const res = await fetch(`/api/recipes/${encodeURIComponent(slug)}`)
          const body = (await res.json().catch(() => null)) as {
            recipe?: Recipe
            error?: string
          } | null
          if (cancelled) return
          if (!res.ok || !body?.recipe) {
            setLoadError(
              res.status === 404
                ? `No recipe with slug “${slug}” exists.`
                : (body?.error ?? `Could not load the recipe (${res.status}).`),
            )
            setLoaded(true)
            hydrated.current = true
            return
          }
          serverState.current = stateFromRecipe(body.recipe)
          setBaseUpdatedAt(body.recipe.updatedAt)
          const decision = draft?.state
            ? draftDecision(draft, body.recipe.updatedAt)
            : 'none'
          if (decision === 'restore' && draft) {
            setState(draft.state)
            initialState.current = JSON.stringify(draft.state)
            setDraftRestoredAt(draft.savedAt)
            setSlugTouched(true)
          } else {
            // Stale draft (based on an older server copy): show the
            // server recipe and offer the draft explicitly — never
            // silently prefer it and risk overwriting newer edits.
            if (decision === 'stale' && draft) setStaleDraft(draft)
            setState(serverState.current)
            initialState.current = JSON.stringify(serverState.current)
          }
        } catch {
          if (!cancelled) {
            setLoadError('Network error — could not load the recipe.')
          }
        }
      } else if (draft?.state) {
        setState(draft.state)
        initialState.current = JSON.stringify(draft.state)
        setDraftRestoredAt(draft.savedAt)
        setSlugTouched(Boolean(draft.state.slug))
      } else {
        initialState.current = JSON.stringify(EMPTY)
      }
      if (!cancelled) {
        setLoaded(true)
        hydrated.current = true
      }
    })()
    return () => {
      cancelled = true
    }
  }, [mode, slug, draftKey])

  // Draft autosave (debounced by render cadence; localStorage is
  // synchronous and the payload is small).
  useEffect(() => {
    if (!hydrated.current || !loaded) return
    // Owner-only + actually-edited only: signed-out/non-owner
    // visits and untouched editors write nothing to localStorage.
    if (!session?.isOwner) return
    if (initialState.current === JSON.stringify(state)) return
    const id = window.setTimeout(() => {
      try {
        const draft: Draft = {
          state,
          savedAt: new Date().toISOString(),
          baseUpdatedAt,
        }
        localStorage.setItem(draftKey, JSON.stringify(draft))
        setDraftSavedAt(draft.savedAt)
      } catch {
        // Storage blocked: editing still works, draft just won't persist.
      }
    }, 400)
    return () => window.clearTimeout(id)
  }, [state, loaded, draftKey, baseUpdatedAt, session])

  const input = useMemo(() => buildInput(state), [state])
  const validation = useMemo(() => validateRecipeInput(input), [input])
  const slugError =
    state.slug && !SLUG_RE.test(state.slug.trim())
      ? 'Slug must be lowercase letters, numbers, and single hyphens.'
      : ''

  function patch(part: Partial<EditorState>) {
    setState((s) => ({ ...s, ...part }))
  }

  function onTitleChange(title: string) {
    setState((s) => ({
      ...s,
      title,
      slug: slugTouched ? s.slug : slugifyTitle(title) || s.slug,
    }))
  }

  function discardDraft() {
    try {
      localStorage.removeItem(draftKey)
    } catch {
      // ignore
    }
    setDraftRestoredAt(null)
    setDraftSavedAt(null)
    setStaleDraft(null)
    initialState.current = JSON.stringify(serverState.current ?? EMPTY)
    setState(serverState.current ?? EMPTY)
    setSlugTouched(mode === 'edit')
  }

  function restoreStaleDraft() {
    if (!staleDraft) return
    setState(staleDraft.state)
    // Explicit owner choice: from here the draft is based on the
    // current server copy, so autosave may persist it again.
    initialState.current = null
    setDraftRestoredAt(staleDraft.savedAt)
    setStaleDraft(null)
    setSlugTouched(true)
  }

  async function onSave() {
    setError('')
    if (!validation.ok) {
      setError(validation.error)
      return
    }
    setBusy(true)
    try {
      const res = await fetch(
        mode === 'new'
          ? '/api/recipes'
          : `/api/recipes/${encodeURIComponent(slug ?? '')}`,
        {
          method: mode === 'new' ? 'POST' : 'PUT',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(validation.value),
        },
      )
      const body = (await res.json().catch(() => null)) as {
        recipe?: Recipe
        error?: string
      } | null
      if (!res.ok || !body?.recipe) {
        setBusy(false)
        setError(body?.error ?? `Save failed (${res.status}).`)
        return
      }
      try {
        localStorage.removeItem(draftKey)
      } catch {
        // ignore
      }
      router.push(`/recipes/${body.recipe.slug}`)
      router.refresh()
    } catch {
      setBusy(false)
      setError('Network error — the recipe was not saved. Your draft is kept in this browser.')
    }
  }

  async function onDelete() {
    setError('')
    setBusy(true)
    try {
      const res = await fetch(`/api/recipes/${encodeURIComponent(slug ?? '')}`, {
        method: 'DELETE',
      })
      const body = (await res.json().catch(() => null)) as {
        error?: string
      } | null
      if (!res.ok) {
        setBusy(false)
        setConfirmDelete(false)
        setError(body?.error ?? `Delete failed (${res.status}).`)
        return
      }
      try {
        localStorage.removeItem(draftKey)
        localStorage.removeItem(`cooking-progress:${slug}`)
      } catch {
        // ignore
      }
      router.push('/')
      router.refresh()
    } catch {
      setBusy(false)
      setError('Network error — the recipe was not deleted.')
    }
  }

  const heading = mode === 'new' ? 'Add recipe' : 'Edit recipe'

  if (session === null || !loaded) {
    return (
      <main className="cooking-page" id="main-content" tabIndex={-1}>
        <header className="cooking-header">
          <Link className="cooking-back" href="/">
            ← Recipes
          </Link>
          <h1>{heading}</h1>
          <p className="cooking-meta">Loading…</p>
        </header>
      </main>
    )
  }

  if (!session.available) {
    return (
      <main className="cooking-page" id="main-content" tabIndex={-1}>
        <header className="cooking-header">
          <Link className="cooking-back" href="/">
            ← Recipes
          </Link>
          <h1>{heading}</h1>
        </header>
        <p className="cooking-alert" role="alert">
          Recipes are unavailable right now (database not reachable), so
          editing is disabled. Nothing is lost — try again once the
          database is back.
        </p>
      </main>
    )
  }

  if (!session.signedIn) {
    return (
      <main className="cooking-page" id="main-content" tabIndex={-1}>
        <header className="cooking-header">
          <Link className="cooking-back" href="/">
            ← Recipes
          </Link>
          <h1>{heading}</h1>
          <p>
            Recipe editing is owner-only. Sign in with the owner account
            to {mode === 'new' ? 'add a recipe' : 'edit this recipe'} —
            you will come straight back here.
          </p>
          <p className="cooking-header-actions">
            <Link
              className="cooking-button cooking-button-primary"
              href={`/sign-in?next=${encodeURIComponent(editorPath)}`}
            >
              Sign in
            </Link>
            <Link className="cooking-button" href="/">
              Browse recipes instead
            </Link>
          </p>
        </header>
      </main>
    )
  }

  if (!session.isOwner) {
    return (
      <main className="cooking-page" id="main-content" tabIndex={-1}>
        <header className="cooking-header">
          <Link className="cooking-back" href="/">
            ← Recipes
          </Link>
          <h1>{heading}</h1>
          <p>
            You are signed in, but recipe editing is restricted to the
            owner account. Browsing and cooking from recipes works
            without any account.
          </p>
          <p className="cooking-header-actions">
            <Link className="cooking-button" href="/">
              Browse recipes
            </Link>
            <Link className="cooking-button" href="/account">
              Account
            </Link>
          </p>
        </header>
      </main>
    )
  }

  if (loadError) {
    return (
      <main className="cooking-page" id="main-content" tabIndex={-1}>
        <header className="cooking-header">
          <Link className="cooking-back" href="/">
            ← Recipes
          </Link>
          <h1>{heading}</h1>
        </header>
        <p className="cooking-alert" role="alert">
          {loadError}
        </p>
      </main>
    )
  }

  return (
    <main className="cooking-page" id="main-content" tabIndex={-1}>
      <header className="cooking-header">
        <Link className="cooking-back" href={mode === 'edit' ? `/recipes/${slug}` : '/'}>
          ← {mode === 'edit' ? 'Recipe' : 'Recipes'}
        </Link>
        <h1>{heading}</h1>
        <p className="cooking-meta" role="status">
          {draftSavedAt
            ? `Draft saved in this browser · ${draftSavedAt.slice(11, 19)} UTC`
            : 'Drafts autosave in this browser.'}
        </p>
        {draftRestoredAt ? (
          <p className="cooking-callout" role="status">
            Restored an unsaved draft from {draftRestoredAt.slice(0, 16).replace('T', ' ')} UTC.{' '}
            <button type="button" className="cooking-inline-button" onClick={discardDraft}>
              Discard draft
            </button>
          </p>
        ) : null}
        {staleDraft ? (
          <p className="cooking-callout" role="alert">
            An unsaved draft from{' '}
            {staleDraft.savedAt.slice(0, 16).replace('T', ' ')} UTC is based
            on an older version of this recipe, so the current saved
            recipe is shown instead. Restoring the draft and saving
            would overwrite newer changes.{' '}
            <button type="button" className="cooking-inline-button" onClick={restoreStaleDraft}>
              Restore stale draft anyway
            </button>{' '}
            <button type="button" className="cooking-inline-button" onClick={discardDraft}>
              Discard draft
            </button>
          </p>
        ) : null}
      </header>

      {error ? (
        <p className="cooking-alert" role="alert">
          {error}
        </p>
      ) : null}

      <form
        className="cooking-editor"
        onSubmit={(e) => {
          e.preventDefault()
          void onSave()
        }}
      >
        <label>
          Title
          <input
            type="text"
            required
            maxLength={200}
            value={state.title}
            onChange={(e) => onTitleChange(e.target.value)}
            placeholder="麻婆豆腐"
            lang={contentLang(state.title)}
          />
        </label>
        <label>
          <span>
            Slug (URL: <span className="cooking-slug-url">/recipes/{state.slug || '…'}</span>)
          </span>
          <input
            type="text"
            required
            maxLength={80}
            value={state.slug}
            aria-invalid={Boolean(slugError)}
            onChange={(e) => {
              setSlugTouched(true)
              patch({ slug: e.target.value })
            }}
            placeholder="mapo-tofu"
          />
          {slugError ? (
            <span className="cooking-field-error">{slugError}</span>
          ) : (
            <span className="cooking-meta">
              Lowercase letters, numbers, hyphens. Suggested from the
              title when it is ASCII; type it yourself otherwise.
            </span>
          )}
        </label>
        <label>
          Description
          <textarea
            rows={2}
            maxLength={2000}
            value={state.description}
            onChange={(e) => patch({ description: e.target.value })}
          />
        </label>
        <div className="cooking-editor-row">
          <label>
            Base servings
            <input
              type="number"
              min={1}
              max={100}
              required
              value={state.servings}
              onChange={(e) => patch({ servings: e.target.value })}
            />
          </label>
          <label>
            Tags (comma-separated)
            <input
              type="text"
              value={state.tags}
              onChange={(e) => patch({ tags: e.target.value })}
              placeholder="川菜, 豆腐"
            />
          </label>
        </div>

        <fieldset>
          <legend>Ingredients</legend>
          {state.ingredients.map((row, i) => (
            <div className="cooking-editor-item" key={i}>
              <div className="cooking-editor-grid">
                <label>
                  Name
                  <input
                    type="text"
                    value={row.name}
                    onChange={(e) =>
                      patch({
                        ingredients: state.ingredients.map((r, j) =>
                          j === i ? { ...r, name: e.target.value } : r,
                        ),
                      })
                    }
                  />
                </label>
                <label>
                  Amount
                  <input
                    type="number"
                    min={0}
                    step="any"
                    value={row.amount}
                    placeholder="—"
                    onChange={(e) =>
                      patch({
                        ingredients: state.ingredients.map((r, j) =>
                          j === i ? { ...r, amount: e.target.value } : r,
                        ),
                      })
                    }
                  />
                </label>
                <label>
                  Unit
                  <input
                    type="text"
                    value={row.unit}
                    placeholder="g / 勺 / tsp"
                    onChange={(e) =>
                      patch({
                        ingredients: state.ingredients.map((r, j) =>
                          j === i ? { ...r, unit: e.target.value } : r,
                        ),
                      })
                    }
                  />
                </label>
                <label>
                  Note
                  <input
                    type="text"
                    value={row.note}
                    placeholder="少许 / 切碎…"
                    onChange={(e) =>
                      patch({
                        ingredients: state.ingredients.map((r, j) =>
                          j === i ? { ...r, note: e.target.value } : r,
                        ),
                      })
                    }
                  />
                </label>
              </div>
              <RowControls
                label={`ingredient ${i + 1}`}
                index={i}
                count={state.ingredients.length}
                onMove={(dir) =>
                  patch({ ingredients: move(state.ingredients, i, dir) })
                }
                onRemove={() =>
                  patch({
                    ingredients: state.ingredients.filter((_, j) => j !== i),
                  })
                }
              />
            </div>
          ))}
          <button
            type="button"
            className="cooking-button"
            onClick={() =>
              patch({
                ingredients: [
                  ...state.ingredients,
                  { name: '', amount: '', unit: '', note: '' },
                ],
              })
            }
          >
            + Add ingredient
          </button>
          <p className="cooking-meta">
            Leave Amount empty for “少许”-style amounts; numeric amounts
            scale with servings.
          </p>
        </fieldset>

        <fieldset>
          <legend>Steps</legend>
          {state.steps.map((row, i) => (
            <div className="cooking-editor-item" key={i}>
              <div className="cooking-editor-grid">
                <label>
                  Step title
                  <input
                    type="text"
                    value={row.title}
                    placeholder={`Step ${i + 1}`}
                    onChange={(e) =>
                      patch({
                        steps: state.steps.map((r, j) =>
                          j === i ? { ...r, title: e.target.value } : r,
                        ),
                      })
                    }
                  />
                </label>
                <label>
                  Timer minutes (optional)
                  <input
                    type="number"
                    min={0}
                    step="any"
                    value={row.minutes}
                    placeholder="—"
                    onChange={(e) =>
                      patch({
                        steps: state.steps.map((r, j) =>
                          j === i ? { ...r, minutes: e.target.value } : r,
                        ),
                      })
                    }
                  />
                </label>
              </div>
              <label>
                Instructions
                <textarea
                  rows={3}
                  value={row.body}
                  onChange={(e) =>
                    patch({
                      steps: state.steps.map((r, j) =>
                        j === i ? { ...r, body: e.target.value } : r,
                      ),
                    })
                  }
                />
              </label>
              <RowControls
                label={`step ${i + 1}`}
                index={i}
                count={state.steps.length}
                onMove={(dir) => patch({ steps: move(state.steps, i, dir) })}
                onRemove={() =>
                  patch({ steps: state.steps.filter((_, j) => j !== i) })
                }
              />
            </div>
          ))}
          <button
            type="button"
            className="cooking-button"
            onClick={() =>
              patch({
                steps: [...state.steps, { title: '', body: '', minutes: '' }],
              })
            }
          >
            + Add step
          </button>
        </fieldset>

        <label>
          Tips (one per line)
          <textarea
            rows={3}
            value={state.tips}
            onChange={(e) => patch({ tips: e.target.value })}
          />
        </label>

        {!validation.ok ? (
          <p className="cooking-meta" role="status">
            To save: {validation.error}
          </p>
        ) : null}

        <div className="cooking-editor-actions">
          <button
            type="submit"
            className="cooking-button cooking-button-primary"
            disabled={busy || !validation.ok}
          >
            {busy ? 'Saving…' : mode === 'new' ? 'Save recipe' : 'Save changes'}
          </button>
          <Link
            className="cooking-button"
            href={mode === 'edit' ? `/recipes/${slug}` : '/'}
          >
            Cancel
          </Link>
        </div>
      </form>

      {mode === 'edit' ? (
        <section className="cooking-danger" aria-label="Delete recipe">
          <h2>Delete this recipe</h2>
          {confirmDelete ? (
            <>
              <p role="alert">
                Delete “{state.title || slug}” permanently? This cannot
                be undone.
              </p>
              <div className="cooking-editor-actions">
                <button
                  type="button"
                  className="cooking-button cooking-button-danger"
                  disabled={busy}
                  onClick={() => void onDelete()}
                >
                  {busy ? 'Deleting…' : 'Yes, delete permanently'}
                </button>
                <button
                  type="button"
                  className="cooking-button"
                  disabled={busy}
                  onClick={() => setConfirmDelete(false)}
                >
                  Keep recipe
                </button>
              </div>
            </>
          ) : (
            <button
              type="button"
              className="cooking-button cooking-button-danger"
              onClick={() => setConfirmDelete(true)}
            >
              Delete recipe…
            </button>
          )}
        </section>
      ) : null}
    </main>
  )
}

function move<T>(items: T[], index: number, dir: -1 | 1): T[] {
  const target = index + dir
  if (target < 0 || target >= items.length) return items
  const next = [...items]
  const [item] = next.splice(index, 1)
  next.splice(target, 0, item)
  return next
}

function RowControls({
  label,
  index,
  count,
  onMove,
  onRemove,
}: {
  label: string
  index: number
  count: number
  onMove: (dir: -1 | 1) => void
  onRemove: () => void
}) {
  return (
    <div className="cooking-row-controls">
      <button
        type="button"
        aria-label={`Move ${label} up`}
        disabled={index === 0}
        onClick={() => onMove(-1)}
      >
        ↑
      </button>
      <button
        type="button"
        aria-label={`Move ${label} down`}
        disabled={index === count - 1}
        onClick={() => onMove(1)}
      >
        ↓
      </button>
      <button
        type="button"
        aria-label={`Remove ${label}`}
        disabled={count <= 1}
        onClick={onRemove}
      >
        Remove
      </button>
    </div>
  )
}
