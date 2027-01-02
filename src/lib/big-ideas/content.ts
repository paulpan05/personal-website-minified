import type { VisualQuizItem } from './types'

/**
 * Big Ideas pilot content — Phase 0: one Finance lesson.
 *
 * Source spine verified Dec 24, 2026 before any card copy was
 * written (URLs opened and read, not guessed):
 * - CFPB, "How does compound interest work?" (official-doc) —
 *   definition, $1,000 at 5% worked example, growth levers.
 * - Investor.gov (SEC), "What is compound interest?" (official-doc)
 *   — interest-on-interest, Rule of 72 with the 9% example.
 * - Investor.gov compound interest calculator (official-doc) —
 *   inputs incl. monthly contribution, rate variance range,
 *   compounding frequency.
 * - Brealey, Myers, Allen & Edmans, Principles of Corporate
 *   Finance, 2025 Release (McGraw Hill textbook), Ch. 2 "How to
 *   Calculate Present Values" — future/present value formulas,
 *   compounding intervals, nominal vs real rates.
 * - CFPB credit-card key terms (official-doc) — daily periodic
 *   rate: interest added to the previous day's balance, compounded
 *   daily.
 * - Federal Reserve FAQs (official-doc) — inflation definition,
 *   purchasing-power erosion, 2% longer-run inflation goal.
 *
 * Every figure in a diagram is computed by the helpers below from
 * stated hypothetical assumptions (never hand-typed), and the
 * content test re-derives the headline numbers independently.
 * A constant rate is an illustration assumption, not a return
 * promise; the lesson says so on the card where it matters.
 */

/** Future value of a lump sum: FV = P(1 + r)^t. */
export function futureValue(principal: number, rate: number, years: number): number {
  return principal * (1 + rate) ** years
}

/** Future value of end-of-year payments: PMT * ((1 + r)^n - 1) / r. */
export function annuityValue(payment: number, rate: number, years: number): number {
  return payment * (((1 + rate) ** years - 1) / rate)
}

/** Exact doubling time in years at a constant annual rate. */
export function doublingYears(rate: number): number {
  return Math.log(2) / Math.log(1 + rate)
}

export function curvePoints(
  years: number,
  valueAt: (year: number) => number,
): Array<[number, number]> {
  return Array.from({ length: years + 1 }, (_, year) => [year, valueAt(year)])
}

/** Portfolio volatility of two equal-weight assets, same vol. */
export function twoAssetVolatility(vol: number, correlation: number): number {
  return vol * Math.sqrt((1 + correlation) / 2)
}

/** Volatility of n equal-weight uncorrelated assets, same vol. */
export function diversifiedVolatility(vol: number, holdings: number): number {
  return vol / Math.sqrt(holdings)
}

/** Exact real return from nominal return and inflation (Fisher). */
export function realReturn(nominal: number, inflation: number): number {
  return (1 + nominal) / (1 + inflation) - 1
}

/** Terminal value with an annual fee taken out of the return. */
export function feeDragValue(
  principal: number,
  grossRate: number,
  fee: number,
  years: number,
): number {
  return futureValue(principal, grossRate - fee, years)
}

/**
 * Price of a fixed-rate bond: discounted coupons + face value.
 * Annual coupons for legibility; the SEC bulletin example uses
 * semiannual payments and lands on the same seesaw.
 */
export function bondPrice(
  couponRate: number,
  yieldRate: number,
  years: number,
  face = 1000,
): number {
  let price = face / (1 + yieldRate) ** years
  for (let t = 1; t <= years; t++) {
    price += (couponRate * face) / (1 + yieldRate) ** t
  }
  return price
}


/**
 * Lesson content ships as static assets (public/etch-content/);
 * tracks.ts holds metadata only. This file keeps the shared
 * math helpers (diagram figures are computed, never hand-typed)
 * and the daily quiz draw.
 */

/**
 * Daily quiz session length (plan §2: 3–5 questions drawn from
 * completed lessons plus spaced review). A session-size parameter,
 * not an assessment quota — the item pool is coverage-derived.
 */
export const DAILY_QUIZ_SIZE = 4

/**
 * Deterministic daily draw: same questions all day, from the pool
 * of lessons the learner has completed — across every track, so
 * finishing lessons in two tracks mixes their questions (spaced
 * review). Each day is a seeded shuffle of the whole pool (never a
 * consecutive block whose start creeps by one, which repeated 3 of
 * 4 questions on 318/364 consecutive days — Dec 30 audit F7), and
 * yesterday's actual draw is excluded whenever the pool allows, so
 * consecutive days share nothing while pool >= 2 * size.
 *
 * Excluding yesterday's *actual* draw (itself an exclusion draw)
 * needs the chain from a fixed epoch; iterating day by day from
 * the epoch keeps every day's draw identical no matter which day
 * asks. The chain is bounded by days since the epoch and each step
 * shuffles only the completed pool, so it stays trivial compute.
 */
const DAILY_DRAW_EPOCH = '2026-01-01'

function seededShuffle<T>(items: readonly T[], seedText: string): T[] {
  // FNV-1a seed + mulberry32: small, deterministic across runs and
  // platforms (no Math.random, no Date), stable for a given dayKey.
  let hash = 0x811c9dc5
  for (const ch of seedText) {
    hash ^= ch.charCodeAt(0)
    hash = Math.imul(hash, 0x01000193) >>> 0
  }
  let state = hash >>> 0
  const next = () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

export interface QuizPoolLesson {
  id: string
  title: string
  trackId: string
  quiz: VisualQuizItem[]
}

export function dailyQuizItems<L extends QuizPoolLesson>(
  lessons: L[],
  completedLessonIds: ReadonlySet<string>,
  dayKey: string,
): Array<{ lesson: L; item: VisualQuizItem }> {
  const pool = lessons
    .filter((lesson) => completedLessonIds.has(lesson.id))
    .flatMap((lesson) => lesson.quiz.map((item) => ({ lesson, item })))
  if (pool.length === 0) return []
  const size = Math.min(DAILY_QUIZ_SIZE, pool.length)
  const dayMs = 24 * 60 * 60 * 1000
  const target = Date.parse(`${dayKey}T00:00:00Z`)
  const epoch = Date.parse(`${DAILY_DRAW_EPOCH}T00:00:00Z`)
  // Invalid or pre-epoch dayKey: plain seeded shuffle, no chain.
  const steps =
    Number.isFinite(target) && target > epoch
      ? Math.round((target - epoch) / dayMs)
      : 0
  if (steps === 0 && dayKey !== DAILY_DRAW_EPOCH) {
    return seededShuffle(pool, `etch-daily:${dayKey}`).slice(0, size)
  }
  // Memoized chain per pool: sequential days extend it one shuffle
  // at a time instead of replaying from the epoch on every call.
  // Namespaced identity: bare question ids repeat across lessons
  // (q1–q5 in Science/Computing), so pool fingerprint and the
  // yesterday-exclusion must key on lessonId:questionId.
  const fingerprint = pool
    .map((entry) => `${entry.lesson.id}:${entry.item.id}`)
    .join(',')
  if (!dailyDrawCache || dailyDrawCache.fingerprint !== fingerprint) {
    dailyDrawCache = { fingerprint, draws: [] }
  }
  const { draws } = dailyDrawCache
  while (draws.length <= steps) {
    const step = draws.length
    const previousIds = new Set(
      (draws[step - 1] ?? []).map(
        (entry) => `${entry.lesson.id}:${entry.item.id}`,
      ),
    )
    const key = new Date(epoch + step * dayMs).toISOString().slice(0, 10)
    const shuffled = seededShuffle(pool, `etch-daily:${key}`)
    // Prefer items not drawn yesterday; fall back to yesterday's
    // items only when the pool is too small to fill the quiz.
    const fresh = shuffled.filter(
      (entry) => !previousIds.has(`${entry.lesson.id}:${entry.item.id}`),
    )
    draws.push(
      [
        ...fresh,
        ...shuffled.filter((e) =>
          previousIds.has(`${e.lesson.id}:${e.item.id}`),
        ),
      ].slice(
        0,
        size,
      ),
    )
  }
  return [...draws[steps]] as Array<{ lesson: L; item: VisualQuizItem }>
}

let dailyDrawCache: {
  fingerprint: string
  draws: Array<Array<{ lesson: QuizPoolLesson; item: VisualQuizItem }>>
} | null = null
