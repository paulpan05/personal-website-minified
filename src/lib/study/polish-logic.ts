/**
 * Pure logic for the study polish PR: quiz shuffling, flashcard daily
 * caps, pace math, streaks, export shape, and input validation.
 * Kept dependency-free so tests can exercise it directly.
 */

import type { Flashcard, QuizQuestion } from '@/lib/study/types'

/* ---- seeded shuffle (deterministic per attempt seed) ---- */

export function hashSeed(text: string): number {
  let h = 2166136261
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function shuffled<T>(items: readonly T[], seedText: string): T[] {
  const rand = mulberry32(hashSeed(seedText))
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

export interface ShuffledQuestion extends QuizQuestion {
  /** Original option index for each displayed option. */
  optionOrder: number[]
}

/** Shuffle question order and each question's options for one attempt. */
export function shuffleQuiz(
  questions: readonly QuizQuestion[],
  seedText: string,
): ShuffledQuestion[] {
  return shuffled(questions, `${seedText}:questions`).map((q) => {
    const optionOrder = shuffled(
      q.options.map((_, i) => i),
      `${seedText}:options:${q.id}`,
    )
    return {
      ...q,
      options: optionOrder.map((i) => q.options[i]),
      correct: optionOrder.indexOf(q.correct),
      optionOrder,
    }
  })
}

/* ---- flashcard daily cap ---- */

export interface CardRowLike {
  card_id: string
  due_at: string
}

export interface CardQueue {
  /** Cards to study this session: due reviews first, then capped new. */
  queue: Flashcard[]
  dueReviews: number
  newAvailable: number
  newIncluded: number
  /** New cards held back by the daily cap. */
  newHeldBack: number
}

export const DEFAULT_NEW_CARDS_PER_DAY = 20

/** New cards still allowed today: cap minus already introduced.
 * Shared by the section queue and the hub summary (F-21) so the
 * two can never disagree. Cap <= 0 means uncapped. */
export function newCardAllowance(
  newCardsPerDay: number,
  introducedToday: number,
  available: number,
): number {
  if (newCardsPerDay <= 0) return available
  return Math.min(available, Math.max(0, newCardsPerDay - introducedToday))
}

/**
 * Due reviews are never capped (forgetting curve wins); brand-new
 * cards are capped per session/day so day one is not the whole deck.
 * newCardsPerDay <= 0 means no cap.
 */
export function buildCardQueue(
  cards: readonly Flashcard[],
  rows: ReadonlyMap<string, CardRowLike>,
  nowMs: number,
  newCardsPerDay: number,
  introducedToday = 0,
): CardQueue {
  const reviews: Flashcard[] = []
  const fresh: Flashcard[] = []
  for (const card of cards) {
    const row = rows.get(card.id)
    if (!row) fresh.push(card)
    else if (new Date(row.due_at).getTime() <= nowMs) reviews.push(card)
  }
  reviews.sort(
    (a, b) =>
      new Date(rows.get(a.id)!.due_at).getTime() -
      new Date(rows.get(b.id)!.due_at).getTime(),
  )
  const allowance = newCardAllowance(newCardsPerDay, introducedToday, fresh.length)
  const included = fresh.slice(0, allowance)
  return {
    queue: [...reviews, ...included],
    dueReviews: reviews.length,
    newAvailable: fresh.length,
    newIncluded: included.length,
    newHeldBack: fresh.length - included.length,
  }
}

/* ---- SM-2 grading (shared by Study and Apologetics cards) ---- */

export interface CardStateLike extends CardRowLike {
  ease: number
  interval_days: number
  repetitions: number
}

export interface Sm2Grade {
  ease: number
  intervalDays: number
  repetitions: number
  dueAt: string
}

/**
 * SM-2 step for one grade. Quality follows the Study buttons:
 * 0 Again, 3 Hard, 4 Good, 5 Easy. A lapse (quality < 3) resets
 * repetitions; Again re-dues in ~15 minutes (0.01d) so the card
 * requeues this session, Hard in 1d. Passing grades walk
 * 1d → 6d → interval × ease, Easy × 1.3 bonus. Ease moves by the
 * classic SM-2 delta, floored at 1.3. Progression is read from
 * the saved row — grading never resets a mature card to day one
 * unless it actually lapsed.
 */
export function gradeCardSm2(
  row: CardStateLike | null | undefined,
  quality: number,
  nowMs: number,
): Sm2Grade {
  let ease = row?.ease ?? 2.5
  let repetitions = row?.repetitions ?? 0
  let interval = row?.interval_days ?? 0
  if (quality < 3) {
    repetitions = 0
    interval = quality === 0 ? 0.01 : 1
  } else {
    repetitions += 1
    interval =
      repetitions === 1 ? 1 : repetitions === 2 ? 6 : Math.max(1, interval * ease)
    if (quality === 5) interval *= 1.3
  }
  ease = Math.max(
    1.3,
    ease + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)),
  )
  return {
    ease,
    intervalDays: interval,
    repetitions,
    dueAt: new Date(nowMs + interval * 86400000).toISOString(),
  }
}

/**
 * localStorage key counting brand-new cards introduced today for a
 * section, so buildCardQueue's daily cap holds across sessions
 * (pass the stored count as `introducedToday`). Per browser, like
 * the signed-out progress mirror; signed-in sync still owns the
 * card rows themselves.
 */
export function introducedTodayKey(section: string, nowMs: number): string {
  return `study:new-cards:${section}:${new Date(nowMs).toISOString().slice(0, 10)}`
}

/** Due counts for hub/Today without building a session queue. */
export function dueCardCounts(
  totalCards: number,
  rows: readonly CardRowLike[],
  nowMs: number,
): { dueReviews: number; newCards: number; dueTotal: number } {
  const dueReviews = rows.filter(
    (r) => new Date(r.due_at).getTime() <= nowMs,
  ).length
  const newCards = Math.max(0, totalCards - rows.length)
  return { dueReviews, newCards, dueTotal: dueReviews + newCards }
}

/* ---- streak + pace ---- */

export function computeStreak(
  activityDays: readonly string[],
  todayIso: string,
): number {
  const days = new Set(activityDays)
  const cursor = new Date(`${todayIso}T00:00:00Z`)
  if (!days.has(todayIso)) cursor.setUTCDate(cursor.getUTCDate() - 1)
  let count = 0
  while (days.has(cursor.toISOString().slice(0, 10))) {
    count += 1
    cursor.setUTCDate(cursor.getUTCDate() - 1)
  }
  return count
}

export interface Pace {
  /** 1-based week since plan start; null without a start date. */
  weekNumber: number | null
  /** Hours that should be done by now at the weekly rate. */
  expectedHours: number | null
  doneHours: number
  remainingHours: number
  /** Projected finish date ISO (yyyy-mm-dd). */
  projectedFinish: string
  status: 'no-start' | 'on-track' | 'behind' | 'complete'
  /** Hours behind/ahead of pace (positive = ahead); null w/o start. */
  deltaHours: number | null
  /** Whether projection meets the target date; null w/o target. */
  meetsTarget: boolean | null
}

export function computePace(args: {
  nowMs: number
  planStart: string // yyyy-mm-dd or ''
  targetDate: string
  weeklyHours: number
  doneHours: number
  totalHours: number
}): Pace {
  const remainingHours = Math.max(0, args.totalHours - args.doneHours)
  const weeksLeft =
    args.weeklyHours > 0 ? remainingHours / args.weeklyHours : 0
  const projectedFinish = new Date(
    args.nowMs + weeksLeft * 7 * 86400000,
  )
    .toISOString()
    .slice(0, 10)
  const meetsTarget = args.targetDate
    ? projectedFinish <= args.targetDate
    : null
  if (remainingHours <= 0) {
    return {
      weekNumber: null,
      expectedHours: null,
      doneHours: args.doneHours,
      remainingHours: 0,
      projectedFinish,
      status: 'complete',
      deltaHours: null,
      meetsTarget,
    }
  }
  const startMs = args.planStart
    ? new Date(`${args.planStart}T00:00:00Z`).getTime()
    : NaN
  if (!Number.isFinite(startMs)) {
    return {
      weekNumber: null,
      expectedHours: null,
      doneHours: args.doneHours,
      remainingHours,
      projectedFinish,
      status: 'no-start',
      deltaHours: null,
      meetsTarget,
    }
  }
  const elapsedWeeks = Math.max(0, (args.nowMs - startMs) / (7 * 86400000))
  const expectedHours = Math.min(
    args.totalHours,
    elapsedWeeks * args.weeklyHours,
  )
  const deltaHours = args.doneHours - expectedHours
  return {
    weekNumber: Math.floor(elapsedWeeks) + 1,
    expectedHours,
    doneHours: args.doneHours,
    remainingHours,
    projectedFinish,
    // Half a week of slack counts as on-track; estimates are rough.
    status: deltaHours >= -args.weeklyHours / 2 ? 'on-track' : 'behind',
    deltaHours,
    meetsTarget,
  }
}

/* ---- validation ---- */

export function validateWeeklyHours(
  raw: string,
): { ok: true; value: number } | { ok: false; error: string } {
  if (raw.trim() === '') return { ok: false, error: 'Enter hours per week.' }
  const value = Number(raw)
  if (!Number.isFinite(value))
    return { ok: false, error: 'Hours must be a number.' }
  if (value < 1 || value > 40)
    return { ok: false, error: 'Hours must be between 1 and 40.' }
  return { ok: true, value }
}

export interface EstimatorDomain {
  /** Inclusive lower bound (default 0). */
  min?: number
  /** Inclusive upper bound. */
  max?: number
  /** Lower bound is exclusive (value must be > min). */
  exclusiveMin?: boolean
  /** Upper bound is exclusive (value must be < max). */
  exclusiveMax?: boolean
  integer?: boolean
}

/**
 * Calculator input validation with an explicit domain (F-31):
 * out-of-domain values are errors, never silently clamped into a
 * plausible-looking wrong result.
 */
export function validateEstimatorInput(
  raw: string,
  label: string,
  domain: EstimatorDomain = {},
): { ok: true; value: number } | { ok: false; error: string } {
  if (raw.trim() === '') return { ok: false, error: `${label} is required.` }
  const value = Number(raw)
  if (!Number.isFinite(value))
    return { ok: false, error: `${label} must be a number.` }
  const min = domain.min ?? 0
  const range =
    domain.max !== undefined
      ? `${label} must be ${domain.exclusiveMin ? 'above' : 'at least'} ${min} and ${domain.exclusiveMax ? 'below' : 'at most'} ${domain.max}.`
      : domain.exclusiveMin || min > 0
        ? `${label} must be ${domain.exclusiveMin ? 'above' : 'at least'} ${min}.`
        : `${label} cannot be negative.`
  if (domain.exclusiveMin ? value <= min : value < min)
    return { ok: false, error: range }
  if (
    domain.max !== undefined &&
    (domain.exclusiveMax ? value >= domain.max : value > domain.max)
  )
    return { ok: false, error: range }
  if (domain.integer && !Number.isInteger(value))
    return { ok: false, error: `${label} must be a whole number.` }
  return { ok: true, value }
}

/* ---- export ---- */

export interface ProgressExport {
  format: 'study-progress-export'
  version: 1
  exportedAt: string
  section: string
  state: unknown
}

export function buildProgressExport(
  section: string,
  state: unknown,
  exportedAt: string,
): ProgressExport {
  return {
    format: 'study-progress-export',
    version: 1,
    exportedAt,
    section,
    state,
  }
}
