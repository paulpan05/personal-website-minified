/**
 * Cooking recipe shapes, validation, and amount formatting.
 * Client-safe (no DB/auth imports): the editor validates live with
 * the same rules the API enforces server-side
 * (src/lib/cooking/recipes-server.ts). The server is authoritative.
 */

export interface Ingredient {
  name: string
  /** Numeric amount in `unit`, or null for "少许"-style amounts. */
  amount: number | null
  unit: string
  note: string
}

export interface RecipeStep {
  title: string
  body: string
  /** Optional timer length in minutes (fractions allowed). */
  minutes: number | null
}

export interface Recipe {
  id: string
  slug: string
  title: string
  description: string
  /** Base servings the ingredient amounts are written for. */
  servings: number
  ingredients: Ingredient[]
  steps: RecipeStep[]
  tips: string[]
  tags: string[]
  createdAt: string
  updatedAt: string
}

export interface RecipeSummary {
  slug: string
  title: string
  description: string
  servings: number
  tags: string[]
  /** Ingredient names only, so hub search can match them. */
  ingredientNames: string[]
  updatedAt: string
}

export interface RecipeInput {
  slug: string
  title: string
  description: string
  servings: number
  ingredients: Ingredient[]
  steps: RecipeStep[]
  tips: string[]
  tags: string[]
}

export const SLUG_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/
/** Slugs that would collide with app/API routes. */
export const RESERVED_SLUGS = new Set(['new', 'session'])

export const LIMITS = {
  title: 200,
  description: 2000,
  slug: 80,
  servingsMin: 1,
  servingsMax: 100,
  ingredients: 100,
  ingredientName: 200,
  ingredientUnit: 50,
  ingredientNote: 500,
  amountMax: 100000,
  steps: 100,
  stepTitle: 200,
  stepBody: 5000,
  minutesMax: 10080,
  tips: 50,
  tip: 1000,
  tags: 20,
  tag: 50,
} as const

type Validation =
  | { ok: true; value: RecipeInput }
  | { ok: false; error: string }

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v)
}

function str(v: unknown): string {
  return typeof v === 'string' ? v.trim() : ''
}

function nullableNumber(
  v: unknown,
  max: number,
): { ok: true; value: number | null } | { ok: false } {
  if (v === null || v === undefined || v === '') return { ok: true, value: null }
  if (typeof v !== 'number' || !Number.isFinite(v) || v < 0 || v > max) {
    return { ok: false }
  }
  return { ok: true, value: v }
}

/** Validate + normalize a recipe payload. Never throws. */
export function validateRecipeInput(input: unknown): Validation {
  if (!isRecord(input)) return { ok: false, error: 'recipe must be an object' }

  const title = str(input.title)
  if (!title) return { ok: false, error: 'title is required' }
  if (title.length > LIMITS.title) {
    return { ok: false, error: `title must be at most ${LIMITS.title} characters` }
  }

  const slug = str(input.slug)
  if (!slug || slug.length > LIMITS.slug || !SLUG_RE.test(slug)) {
    return {
      ok: false,
      error:
        'slug must be lowercase letters, numbers, and single hyphens (e.g. mapo-tofu)',
    }
  }
  if (RESERVED_SLUGS.has(slug)) {
    return { ok: false, error: `slug "${slug}" is reserved` }
  }

  const description = str(input.description)
  if (description.length > LIMITS.description) {
    return {
      ok: false,
      error: `description must be at most ${LIMITS.description} characters`,
    }
  }

  const servings = input.servings
  if (
    typeof servings !== 'number' ||
    !Number.isInteger(servings) ||
    servings < LIMITS.servingsMin ||
    servings > LIMITS.servingsMax
  ) {
    return {
      ok: false,
      error: `servings must be a whole number between ${LIMITS.servingsMin} and ${LIMITS.servingsMax}`,
    }
  }

  if (!Array.isArray(input.ingredients) || input.ingredients.length === 0) {
    return { ok: false, error: 'at least one ingredient is required' }
  }
  if (input.ingredients.length > LIMITS.ingredients) {
    return { ok: false, error: `at most ${LIMITS.ingredients} ingredients` }
  }
  const ingredients: Ingredient[] = []
  for (const [i, raw] of input.ingredients.entries()) {
    if (!isRecord(raw)) return { ok: false, error: `ingredient ${i + 1} is invalid` }
    const name = str(raw.name)
    const unit = str(raw.unit)
    const note = str(raw.note)
    if (!name) return { ok: false, error: `ingredient ${i + 1} needs a name` }
    if (name.length > LIMITS.ingredientName) {
      return { ok: false, error: `ingredient ${i + 1} name is too long` }
    }
    if (unit.length > LIMITS.ingredientUnit) {
      return { ok: false, error: `ingredient ${i + 1} unit is too long` }
    }
    if (note.length > LIMITS.ingredientNote) {
      return { ok: false, error: `ingredient ${i + 1} note is too long` }
    }
    const amount = nullableNumber(raw.amount, LIMITS.amountMax)
    if (!amount.ok) {
      return {
        ok: false,
        error: `ingredient ${i + 1} amount must be a number ≥ 0, or empty`,
      }
    }
    ingredients.push({ name, amount: amount.value, unit, note })
  }

  if (!Array.isArray(input.steps) || input.steps.length === 0) {
    return { ok: false, error: 'at least one step is required' }
  }
  if (input.steps.length > LIMITS.steps) {
    return { ok: false, error: `at most ${LIMITS.steps} steps` }
  }
  const steps: RecipeStep[] = []
  for (const [i, raw] of input.steps.entries()) {
    if (!isRecord(raw)) return { ok: false, error: `step ${i + 1} is invalid` }
    const stepTitle = str(raw.title)
    const body = str(raw.body)
    if (!body) return { ok: false, error: `step ${i + 1} needs instructions` }
    if (stepTitle.length > LIMITS.stepTitle) {
      return { ok: false, error: `step ${i + 1} title is too long` }
    }
    if (body.length > LIMITS.stepBody) {
      return { ok: false, error: `step ${i + 1} is too long` }
    }
    const minutes = nullableNumber(raw.minutes, LIMITS.minutesMax)
    if (!minutes.ok) {
      return {
        ok: false,
        error: `step ${i + 1} minutes must be a number ≥ 0, or empty`,
      }
    }
    steps.push({ title: stepTitle, body, minutes: minutes.value })
  }

  const rawTips = input.tips ?? []
  if (!Array.isArray(rawTips)) return { ok: false, error: 'tips must be a list' }
  const tips = rawTips.map(str).filter(Boolean)
  if (tips.length > LIMITS.tips) {
    return { ok: false, error: `at most ${LIMITS.tips} tips` }
  }
  if (tips.some((t) => t.length > LIMITS.tip)) {
    return { ok: false, error: `each tip must be at most ${LIMITS.tip} characters` }
  }

  const rawTags = input.tags ?? []
  if (!Array.isArray(rawTags)) return { ok: false, error: 'tags must be a list' }
  const seen = new Set<string>()
  const tags: string[] = []
  for (const tag of rawTags.map(str).filter(Boolean)) {
    if (tag.length > LIMITS.tag) {
      return { ok: false, error: `each tag must be at most ${LIMITS.tag} characters` }
    }
    const key = tag.toLowerCase()
    if (!seen.has(key)) {
      seen.add(key)
      tags.push(tag)
    }
  }
  if (tags.length > LIMITS.tags) {
    return { ok: false, error: `at most ${LIMITS.tags} tags` }
  }

  return {
    ok: true,
    value: { slug, title, description, servings, ingredients, steps, tips, tags },
  }
}

/** Slug suggestion from an ASCII title; '' when nothing usable
 * (e.g. a Chinese-only title — the owner types the slug). */
export function slugifyTitle(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, LIMITS.slug)
    .replace(/-+$/g, '')
}

const FRACTIONS: Array<[number, string]> = [
  [1 / 8, '⅛'],
  [1 / 4, '¼'],
  [1 / 3, '⅓'],
  [3 / 8, '⅜'],
  [1 / 2, '½'],
  [5 / 8, '⅝'],
  [2 / 3, '⅔'],
  [3 / 4, '¾'],
  [7 / 8, '⅞'],
]

/**
 * Scale a numeric amount and format it for a cook: whole numbers at
 * kitchen scale (400 g × 1.5 → "600"), common fractions for small
 * amounts (0.5 → "½", 1.5 → "1½"), otherwise ≤2 decimals trimmed.
 */
export function formatAmount(amount: number, scale: number): string {
  const v = amount * scale
  if (!Number.isFinite(v)) return String(amount)
  if (v >= 20) return String(Math.round(v))
  if (v >= 10) return String(Math.round(v * 2) / 2).replace(/\.5$/, '.5')
  const whole = Math.floor(v)
  const frac = v - whole
  if (frac < 0.02) return String(whole)
  for (const [f, glyph] of FRACTIONS) {
    if (Math.abs(frac - f) < 0.02) {
      return whole > 0 ? `${whole}${glyph}` : glyph
    }
  }
  if (frac > 0.98) return String(whole + 1)
  return String(Math.round(v * 100) / 100)
}

/** "400 g" / "2 勺" / "½ tsp"; '' when amount is null. */
export function formatIngredientAmount(
  ingredient: Ingredient,
  scale: number,
): string {
  if (ingredient.amount === null) return ''
  const amount = formatAmount(ingredient.amount, scale)
  return ingredient.unit ? `${amount} ${ingredient.unit}` : amount
}
