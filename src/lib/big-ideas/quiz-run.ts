import type { QuizPoolLesson } from './content'

/**
 * In-progress quiz run persistence (Etch re-audit Dec 30, 2026:
 * daily answers silently reset when completing another lesson
 * changed the day's draw pool; bare question ids q1–q5 are reused
 * across Science/Computing lessons, so identity must be
 * namespaced).
 *
 * A run snapshots its questions by namespaced identity
 * (`lessonId:questionId`) when it starts. For the daily quiz the
 * same-day snapshot is authoritative: completing more lessons
 * (which changes the eligible pool and therefore the computed
 * draw) must never erase or replace an in-progress or completed
 * same-day attempt. The snapshot resolves against the whole
 * registry, not the currently-completed pool.
 *
 * Legacy v1 snapshots stored bare question ids. A lesson run can
 * be migrated exactly (the lesson is known); a daily run is only
 * adopted when its bare sequence exactly matches today's computed
 * draw — otherwise it is ignored rather than risk attaching picks
 * to different questions that share a bare id.
 */

export interface QuizEntry<L extends QuizPoolLesson = QuizPoolLesson> {
  lesson: L
  item: L['quiz'][number]
}

export function questionKey(lessonId: string, itemId: string): string {
  return `${lessonId}:${itemId}`
}

export function entryKey(entry: QuizEntry): string {
  return questionKey(entry.lesson.id, entry.item.id)
}

export interface SavedQuizRun {
  day: string | null
  /** Namespaced question identities, in draw order. */
  itemKeys: string[]
  position: number
  picks: Array<number | null>
  score: number
  recorded: boolean
}

/** Raw stored shape: v2 itemKeys, or legacy v1 bare itemIds. */
export interface StoredQuizRun {
  day: string | null
  itemKeys?: string[]
  itemIds?: string[]
  position: number
  picks: Array<number | null>
  score: number
  recorded: boolean
}

export function parseStoredQuizRun(raw: string | null): StoredQuizRun | null {
  if (!raw) return null
  try {
    const parsed = JSON.parse(raw) as Partial<StoredQuizRun>
    if (!Array.isArray(parsed.picks) || typeof parsed.position !== 'number') {
      return null
    }
    const strings = (value: unknown): string[] | undefined =>
      Array.isArray(value)
        ? value.filter((id): id is string => typeof id === 'string')
        : undefined
    return {
      day: typeof parsed.day === 'string' ? parsed.day : null,
      itemKeys: strings(parsed.itemKeys),
      itemIds: strings(parsed.itemIds),
      position: parsed.position,
      picks: parsed.picks.map((pick) =>
        typeof pick === 'number' ? pick : null,
      ),
      score: typeof parsed.score === 'number' ? parsed.score : 0,
      recorded: parsed.recorded === true,
    }
  } catch {
    return null
  }
}

export interface ResolvedQuizRun<L extends QuizPoolLesson = QuizPoolLesson> {
  /** Questions to play: the snapshot when adopted, else the draw. */
  items: QuizEntry<L>[]
  position: number
  picks: Array<number | null>
  recorded: boolean
  /** True when a saved run was adopted (snapshot or exact match). */
  restored: boolean
}

function freshRun<L extends QuizPoolLesson>(items: QuizEntry<L>[]): ResolvedQuizRun<L> {
  return {
    items,
    position: 0,
    picks: items.map(() => null),
    recorded: false,
    restored: false,
  }
}

function adoptedRun<L extends QuizPoolLesson>(
  items: QuizEntry<L>[],
  saved: StoredQuizRun,
): ResolvedQuizRun<L> {
  return {
    items,
    position: Math.min(Math.max(saved.position, 0), items.length),
    picks: items.map((_, i) => saved.picks[i] ?? null),
    recorded: saved.recorded,
    restored: true,
  }
}

/**
 * Resolve what a quiz scope should play given any saved run.
 *
 * - Lesson scope: adopt only an exact namespaced (or exactly
 *   migratable legacy bare) sequence for that lesson.
 * - Daily scope: a same-day v2 snapshot wins over the recomputed
 *   draw even when the pool changed; every snapshot question must
 *   still resolve in the registry. A legacy bare-id daily run is
 *   adopted only on exact sequence match with today's draw.
 */
export function resolveQuizRun<L extends QuizPoolLesson>(args: {
  scope: string
  lesson: L | undefined
  /** Computed draw for today (daily) or the lesson's items. */
  draw: QuizEntry<L>[]
  saved: StoredQuizRun | null
  today: string
  registry: L[]
}): ResolvedQuizRun<L> {
  const { scope, lesson, draw, saved, today, registry } = args
  if (!saved) return freshRun(draw)

  if (lesson) {
    const keys = draw.map(entryKey)
    if (
      saved.itemKeys &&
      saved.itemKeys.length === keys.length &&
      saved.itemKeys.every((key, i) => key === keys[i])
    ) {
      return adoptedRun(draw, saved)
    }
    const bare = draw.map((entry) => entry.item.id)
    if (
      saved.itemIds &&
      saved.itemIds.length === bare.length &&
      saved.itemIds.every((id, i) => id === bare[i])
    ) {
      return adoptedRun(draw, saved)
    }
    return freshRun(draw)
  }

  if (scope !== 'daily' || saved.day !== today) return freshRun(draw)

  if (saved.itemKeys && saved.itemKeys.length > 0) {
    const byKey = new Map<string, QuizEntry<L>>()
    for (const registryLesson of registry) {
      for (const item of registryLesson.quiz) {
        byKey.set(questionKey(registryLesson.id, item.id), {
          lesson: registryLesson,
          item,
        })
      }
    }
    const snapshot: QuizEntry<L>[] = []
    for (const key of saved.itemKeys) {
      const entry = byKey.get(key)
      if (!entry) return freshRun(draw)
      snapshot.push(entry)
    }
    if (new Set(saved.itemKeys).size !== saved.itemKeys.length) {
      return freshRun(draw)
    }
    return adoptedRun(snapshot, saved)
  }

  // Legacy bare-id daily run: adopt only when every bare id is
  // unique across the whole registry (identity proven) and the
  // sequence is exactly today's draw. Reused ids (q1-q5 across
  // Science/Computing) can match a different lesson's draw after
  // the pool changes and would inherit picks (Codex re-audit
  // Dec 31, 2026) — reject those rather than misgrade.
  const bare = draw.map((entry) => entry.item.id)
  const idCounts = new Map<string, number>()
  for (const registryLesson of registry) {
    for (const item of registryLesson.quiz) {
      idCounts.set(item.id, (idCounts.get(item.id) ?? 0) + 1)
    }
  }
  if (
    saved.itemIds &&
    saved.itemIds.length === bare.length &&
    saved.itemIds.every((id, i) => id === bare[i] && idCounts.get(id) === 1)
  ) {
    return adoptedRun(draw, saved)
  }
  return freshRun(draw)
}
