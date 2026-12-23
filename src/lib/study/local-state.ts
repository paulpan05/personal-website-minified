import type { SectionState } from '@/components/Study/StudySection'
import { SYSTEM_DESIGN_RUBRICS } from '@/lib/study/system-design/rubrics'

/**
 * Signed-out progress, kept in localStorage per section. Content is
 * public; only persistence/sync needs an account. Local actions
 * mirror the /api/state POST actions so the same UI works in both
 * modes. On sign-in the local copy can be merged into the account
 * (mergeLocalProgress) — it is cleared only after a successful
 * merge, never silently dropped.
 */

const KEY_PREFIX = 'study:local-progress:'

export function emptySectionState(): SectionState {
  return {
    topics: [],
    cards: [],
    quizAttempts: [],
    practiceSessions: [],
    settings: {},
    activity: [],
    submissions: [],
    rubricAttempts: [],
  }
}

export function loadLocalState(section: string): SectionState {
  try {
    const raw = window.localStorage.getItem(KEY_PREFIX + section)
    if (!raw) return emptySectionState()
    const parsed = JSON.parse(raw) as Partial<SectionState>
    return { ...emptySectionState(), ...parsed }
  } catch {
    return emptySectionState()
  }
}

export function saveLocalState(section: string, state: SectionState): void {
  try {
    window.localStorage.setItem(KEY_PREFIX + section, JSON.stringify(state))
  } catch {
    // Storage full/blocked: progress simply will not persist locally.
  }
}

export function hasLocalProgress(): boolean {
  for (const section of ['system-design', 'dsa', 'library']) {
    const s = loadLocalState(section)
    if (
      s.topics.length ||
      s.cards.length ||
      s.quizAttempts.length ||
      s.practiceSessions.length ||
      s.rubricAttempts.length
    ) {
      return true
    }
  }
  return false
}

export function clearLocalProgress(): void {
  for (const section of ['system-design', 'dsa', 'library']) {
    window.localStorage.removeItem(KEY_PREFIX + section)
  }
}

function touchLocalActivity(state: SectionState): void {
  const day = new Date().toISOString().slice(0, 10)
  const row = state.activity.find((a) => a.day === day)
  if (row) row.count += 1
  else state.activity.push({ day, count: 1 })
}

const num = (v: unknown, fallback = 0): number => {
  const n = typeof v === 'number' ? v : Number(v)
  return Number.isFinite(n) ? n : fallback
}
const str = (v: unknown): string => (typeof v === 'string' ? v : '')

/** Apply one /api/state action payload to local state (mutates copy). */
export function applyLocalAction(
  section: string,
  payload: Record<string, unknown>,
): SectionState {
  const state = loadLocalState(section)
  const now = new Date().toISOString()
  switch (payload.type) {
    case 'setTopic': {
      const topicId = str(payload.topicId)
      if (!topicId) break
      const row = {
        topic_id: topicId,
        status: str(payload.status) || 'not-started',
        confidence: Math.max(0, Math.min(5, Math.round(num(payload.confidence)))),
        bookmark: payload.bookmark ? 1 : 0,
        note: str(payload.note),
        updated_at: now,
      }
      const i = state.topics.findIndex((t) => t.topic_id === topicId)
      if (i >= 0) state.topics[i] = row
      else state.topics.push(row)
      touchLocalActivity(state)
      break
    }
    case 'gradeCard': {
      const cardId = str(payload.cardId)
      if (!cardId) break
      const row = {
        card_id: cardId,
        ease: Math.max(1.3, Math.min(3.5, num(payload.ease, 2.5))),
        interval_days: Math.max(0, num(payload.intervalDays)),
        repetitions: Math.max(0, Math.round(num(payload.repetitions))),
        due_at: str(payload.dueAt) || now,
      }
      const i = state.cards.findIndex((c) => c.card_id === cardId)
      if (i >= 0) state.cards[i] = row
      else state.cards.push(row)
      touchLocalActivity(state)
      break
    }
    case 'deleteCardState':
      state.cards = state.cards.filter((c) => c.card_id !== str(payload.cardId))
      break
    case 'recordQuiz':
      state.quizAttempts.push({
        scope: str(payload.scope) || 'all',
        score: Math.max(0, Math.round(num(payload.score))),
        total: Math.max(0, Math.round(num(payload.total))),
        created_at: now,
      })
      touchLocalActivity(state)
      break
    case 'savePractice':
      state.practiceSessions.push({
        question_id: str(payload.questionId),
        rating: Math.max(0, Math.min(5, Math.round(num(payload.rating)))),
        duration_sec: Math.max(0, Math.round(num(payload.durationSec))),
        created_at: now,
      })
      touchLocalActivity(state)
      break
    case 'saveRubricAttempt': {
      const promptId = str(payload.promptId)
      const rubric = SYSTEM_DESIGN_RUBRICS.find((r) => r.promptId === promptId)
      const checked = new Set(
        Array.isArray(payload.checkedCriteria)
          ? payload.checkedCriteria.filter(
              (v): v is string => typeof v === 'string',
            )
          : [],
      )
      state.rubricAttempts.push({
        id: -Date.now(),
        prompt_id: promptId,
        score: rubric
          ? rubric.criteria
              .filter((c) => checked.has(c.id))
              .reduce((sum, c) => sum + c.points, 0)
          : 0,
        total_points: rubric?.totalPoints ?? 0,
        duration_sec: Math.max(0, Math.round(num(payload.durationSec))),
        created_at: now,
      })
      touchLocalActivity(state)
      break
    }
    case 'setSetting': {
      const key = str(payload.key)
      if (key) state.settings[key] = str(payload.value)
      break
    }
    case 'resetProgress': {
      const settings = state.settings
      Object.assign(state, emptySectionState(), { settings })
      break
    }
    default:
      break
  }
  saveLocalState(section, state)
  return state
}

/**
 * Merge local progress into the signed-in account. Server dedupes
 * attempts and keeps the newer topic row; local copy is cleared
 * only on success. Returns a user-facing summary or throws.
 */
export async function mergeLocalProgress(): Promise<string> {
  const sections: Record<string, SectionState> = {}
  for (const section of ['system-design', 'dsa', 'library']) {
    sections[section] = loadLocalState(section)
  }
  const res = await fetch('/api/state', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ type: 'mergeLocal', sections }),
  })
  const body = (await res.json().catch(() => ({}))) as {
    error?: string
    merged?: number
  }
  if (!res.ok) throw new Error(body.error ?? `merge failed: ${res.status}`)
  clearLocalProgress()
  return `Merged ${body.merged ?? 0} local progress item(s) into your account.`
}
