import { getDb } from '@/lib/db'
import { createAuth } from '@/lib/study/auth'
import { resolveStudyUser } from '@/lib/study/identity'
import {
  validateRecipeInput,
  type Recipe,
  type RecipeInput,
  type RecipeSummary,
} from './recipes'

/**
 * Cooking recipe data layer (D1 `recipes`, migration 0012).
 *
 * Reads are public on cooking hosts. Writes are owner-only: a
 * Better Auth session (verified email) whose provisioned
 * study_users row is the canonical owner row (id 'owner', claimed
 * by verified-email match in identity.ts). Signed-out write → 401,
 * signed-in non-owner → 403, no DB binding / missing table → 503
 * with an explicit message (never a 500 stack), slug conflict →
 * 409, invalid payload → 400. The client never sends a user id.
 */

export const OWNER_USER_ID = 'owner'

interface RecipeRow {
  id: string
  slug: string
  title: string
  description: string
  servings: number
  ingredients: string
  steps: string
  tips: string
  tags: string
  created_at: string
  updated_at: string
}

function parseJson<T>(raw: string, fallback: T): T {
  try {
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function rowToRecipe(row: RecipeRow): Recipe {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    description: row.description,
    servings: row.servings,
    ingredients: parseJson(row.ingredients, []),
    steps: parseJson(row.steps, []),
    tips: parseJson(row.tips, []),
    tags: parseJson(row.tags, []),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }
}

function unavailable(error = 'cooking unavailable: no database binding'): Response {
  return Response.json({ error }, { status: 503 })
}

/** Missing-table (migration 0012 not applied yet) reads as 503
 * unavailable, distinct from an empty recipe list. */
function dbError(error: unknown): Response {
  const message = error instanceof Error ? error.message : ''
  if (/no such table/i.test(message)) {
    return unavailable(
      'cooking unavailable: recipes table missing (apply migration 0012)',
    )
  }
  console.error('[cooking] database error', message)
  return unavailable('cooking unavailable: database error')
}

export type ListResult =
  | { ok: true; recipes: RecipeSummary[] }
  | { ok: false; error: string }

/** Summaries for the hub (API + server-rendered initial state). */
export async function listRecipeSummaries(): Promise<ListResult> {
  const db = getDb()
  if (!db) return { ok: false, error: 'cooking unavailable: no database binding' }
  try {
    const { results } = await db
      .prepare(
        `SELECT slug, title, description, servings, ingredients, tags, updated_at
         FROM recipes ORDER BY updated_at DESC, title ASC`,
      )
      .all<{
        slug: string
        title: string
        description: string
        servings: number
        ingredients: string
        tags: string
        updated_at: string
      }>()
    return {
      ok: true,
      recipes: results.map((row) => ({
        slug: row.slug,
        title: row.title,
        description: row.description,
        servings: row.servings,
        tags: parseJson<string[]>(row.tags, []),
        ingredientNames: parseJson<Array<{ name?: string }>>(
          row.ingredients,
          [],
        )
          .map((i) => i.name ?? '')
          .filter(Boolean),
        updatedAt: row.updated_at,
      })),
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : ''
    return {
      ok: false,
      error: /no such table/i.test(message)
        ? 'cooking unavailable: recipes table missing (apply migration 0012)'
        : 'cooking unavailable: database error',
    }
  }
}

export async function listRecipes(): Promise<Response> {
  const result = await listRecipeSummaries()
  if (!result.ok) return unavailable(result.error)
  return Response.json({ recipes: result.recipes })
}

export type FetchResult =
  | { status: 'ok'; recipe: Recipe }
  | { status: 'not-found' }
  | { status: 'unavailable'; error: string }

/** One recipe by slug (API + server-rendered detail page). */
export async function fetchRecipe(slug: string): Promise<FetchResult> {
  const db = getDb()
  if (!db) {
    return { status: 'unavailable', error: 'cooking unavailable: no database binding' }
  }
  try {
    const row = await db
      .prepare('SELECT * FROM recipes WHERE slug = ?1')
      .bind(slug)
      .first<RecipeRow>()
    if (!row) return { status: 'not-found' }
    return { status: 'ok', recipe: rowToRecipe(row) }
  } catch (error) {
    const message = error instanceof Error ? error.message : ''
    return {
      status: 'unavailable',
      error: /no such table/i.test(message)
        ? 'cooking unavailable: recipes table missing (apply migration 0012)'
        : 'cooking unavailable: database error',
    }
  }
}

export async function getRecipe(slug: string): Promise<Response> {
  const result = await fetchRecipe(slug)
  if (result.status === 'not-found') {
    return Response.json({ error: 'recipe not found' }, { status: 404 })
  }
  if (result.status === 'unavailable') return unavailable(result.error)
  return Response.json({ recipe: result.recipe })
}

type OwnerCheck =
  | { ok: true; db: D1Database }
  | { ok: false; response: Response }

/** Owner gate for writes. Order: no DB → 503; signed out → 401;
 * signed-in non-owner → 403. */
async function requireOwner(request: Request): Promise<OwnerCheck> {
  const db = getDb()
  if (!db) return { ok: false, response: unavailable() }
  const user = await resolveStudyUser(db, request.headers, {
    action: 'edit recipes',
    unavailableLabel: 'cooking',
  })
  if (!user.ok) {
    return {
      ok: false,
      response: Response.json({ error: user.error }, { status: user.status }),
    }
  }
  if (user.userId !== OWNER_USER_ID) {
    return {
      ok: false,
      response: Response.json(
        { error: 'forbidden: only the owner can edit recipes' },
        { status: 403 },
      ),
    }
  }
  return { ok: true, db }
}

/** Session probe for chrome/editor: who is signed in, owner or not.
 * signedIn reflects the Better Auth session (even unverified);
 * isOwner additionally requires the verified-email owner row.
 * No DB → signed-out shape with available:false (UI shows the
 * unavailable state instead of pretending). */
export async function recipeSession(request: Request): Promise<Response> {
  const db = getDb()
  if (!db) {
    return Response.json({ signedIn: false, isOwner: false, available: false })
  }
  let signedIn = false
  try {
    const auth = createAuth(request.headers)
    const session = auth
      ? await auth.api.getSession({ headers: request.headers })
      : null
    signedIn = Boolean(session?.user?.email)
  } catch {
    signedIn = false
  }
  if (!signedIn) {
    return Response.json({ signedIn: false, isOwner: false, available: true })
  }
  const user = await resolveStudyUser(db, request.headers, {
    action: 'edit recipes',
    unavailableLabel: 'cooking',
  })
  return Response.json({
    signedIn: true,
    isOwner: user.ok && user.userId === OWNER_USER_ID,
    available: true,
  })
}

async function readInput(
  request: Request,
): Promise<{ ok: true; value: RecipeInput } | { ok: false; response: Response }> {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return {
      ok: false,
      response: Response.json({ error: 'request body must be JSON' }, { status: 400 }),
    }
  }
  const validated = validateRecipeInput(body)
  if (!validated.ok) {
    return {
      ok: false,
      response: Response.json({ error: validated.error }, { status: 400 }),
    }
  }
  return { ok: true, value: validated.value }
}

function isSlugConflict(error: unknown): boolean {
  const message = error instanceof Error ? error.message : ''
  return /unique|constraint/i.test(message)
}

export async function createRecipe(request: Request): Promise<Response> {
  const owner = await requireOwner(request)
  if (!owner.ok) return owner.response
  const input = await readInput(request)
  if (!input.ok) return input.response
  const v = input.value
  const now = new Date().toISOString()
  const id = crypto.randomUUID()
  try {
    await owner.db
      .prepare(
        `INSERT INTO recipes
           (id, slug, title, description, servings, ingredients, steps, tips, tags, created_at, updated_at)
         VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?10)`,
      )
      .bind(
        id,
        v.slug,
        v.title,
        v.description,
        v.servings,
        JSON.stringify(v.ingredients),
        JSON.stringify(v.steps),
        JSON.stringify(v.tips),
        JSON.stringify(v.tags),
        now,
      )
      .run()
  } catch (error) {
    if (isSlugConflict(error)) {
      return Response.json(
        { error: `slug "${v.slug}" is already used by another recipe` },
        { status: 409 },
      )
    }
    return dbError(error)
  }
  return Response.json(
    { recipe: { id, ...v, createdAt: now, updatedAt: now } },
    { status: 201 },
  )
}

export async function updateRecipe(
  request: Request,
  slug: string,
): Promise<Response> {
  const owner = await requireOwner(request)
  if (!owner.ok) return owner.response
  const input = await readInput(request)
  if (!input.ok) return input.response
  const v = input.value
  const now = new Date().toISOString()
  try {
    const existing = await owner.db
      .prepare('SELECT id, created_at FROM recipes WHERE slug = ?1')
      .bind(slug)
      .first<{ id: string; created_at: string }>()
    if (!existing) {
      return Response.json({ error: 'recipe not found' }, { status: 404 })
    }
    await owner.db
      .prepare(
        `UPDATE recipes SET slug = ?1, title = ?2, description = ?3,
           servings = ?4, ingredients = ?5, steps = ?6, tips = ?7,
           tags = ?8, updated_at = ?9 WHERE id = ?10`,
      )
      .bind(
        v.slug,
        v.title,
        v.description,
        v.servings,
        JSON.stringify(v.ingredients),
        JSON.stringify(v.steps),
        JSON.stringify(v.tips),
        JSON.stringify(v.tags),
        now,
        existing.id,
      )
      .run()
    return Response.json({
      recipe: {
        id: existing.id,
        ...v,
        createdAt: existing.created_at,
        updatedAt: now,
      },
    })
  } catch (error) {
    if (isSlugConflict(error)) {
      return Response.json(
        { error: `slug "${v.slug}" is already used by another recipe` },
        { status: 409 },
      )
    }
    return dbError(error)
  }
}

export async function deleteRecipe(
  request: Request,
  slug: string,
): Promise<Response> {
  const owner = await requireOwner(request)
  if (!owner.ok) return owner.response
  try {
    const result = await owner.db
      .prepare('DELETE FROM recipes WHERE slug = ?1')
      .bind(slug)
      .run()
    if (!result.meta.changes) {
      return Response.json({ error: 'recipe not found' }, { status: 404 })
    }
    return Response.json({ ok: true })
  } catch (error) {
    return dbError(error)
  }
}
