/**
 * Pure cooking-mode / editor-draft state logic (Dec 30, 2026
 * external-audit fixes). Kept framework-free so the defect classes
 * — timer discarded on step navigation, stale draft silently
 * winning over the server copy — have executable unit gates.
 */

/** A step timer that survives navigation, exit, and reload: the
 * deadline (epoch ms) is the source of truth while running, so
 * remaining time is derived, never reset by a remount. */
export interface StepTimerState {
  stepIndex: number
  totalSeconds: number
  /** Remaining seconds when paused/done; ignored while running. */
  remainingSeconds: number
  running: boolean
  /** Epoch ms when the timer finishes; null unless running. */
  deadlineEpochMs: number | null
}

export function newTimer(
  stepIndex: number,
  minutes: number,
): StepTimerState {
  const totalSeconds = Math.max(0, Math.round(minutes * 60))
  return {
    stepIndex,
    totalSeconds,
    remainingSeconds: totalSeconds,
    running: false,
    deadlineEpochMs: null,
  }
}

export function timerRemainingAt(
  timer: StepTimerState,
  nowEpochMs: number,
): number {
  if (timer.running && timer.deadlineEpochMs !== null) {
    return Math.max(
      0,
      Math.round((timer.deadlineEpochMs - nowEpochMs) / 1000),
    )
  }
  return Math.max(0, timer.remainingSeconds)
}

export function startTimer(
  timer: StepTimerState,
  nowEpochMs: number,
): StepTimerState {
  const remaining = timerRemainingAt(timer, nowEpochMs)
  if (remaining <= 0) return { ...timer, running: false, deadlineEpochMs: null, remainingSeconds: 0 }
  return {
    ...timer,
    remainingSeconds: remaining,
    running: true,
    deadlineEpochMs: nowEpochMs + remaining * 1000,
  }
}

export function pauseTimer(
  timer: StepTimerState,
  nowEpochMs: number,
): StepTimerState {
  return {
    ...timer,
    remainingSeconds: timerRemainingAt(timer, nowEpochMs),
    running: false,
    deadlineEpochMs: null,
  }
}

/** Validate a persisted timer read back from localStorage. */
export function parseTimer(value: unknown): StepTimerState | null {
  if (!value || typeof value !== 'object') return null
  const t = value as Partial<StepTimerState>
  if (
    !Number.isInteger(t.stepIndex) ||
    (t.stepIndex as number) < 0 ||
    typeof t.totalSeconds !== 'number' ||
    !(t.totalSeconds > 0) ||
    typeof t.remainingSeconds !== 'number' ||
    t.remainingSeconds < 0
  ) {
    return null
  }
  const running =
    t.running === true &&
    typeof t.deadlineEpochMs === 'number' &&
    Number.isFinite(t.deadlineEpochMs)
  return {
    stepIndex: t.stepIndex as number,
    totalSeconds: t.totalSeconds,
    remainingSeconds: Math.min(t.remainingSeconds, t.totalSeconds),
    running,
    deadlineEpochMs: running ? (t.deadlineEpochMs as number) : null,
  }
}

/**
 * Editor draft decision on load. A draft may only restore when it
 * was based on the current server copy; a draft based on an older
 * server version is stale and must be surfaced for an explicit
 * choice, never silently preferred (saving it would overwrite
 * newer changes). New-recipe drafts have no server copy.
 */
export type DraftDecision = 'none' | 'restore' | 'stale'

export function draftDecision(
  draft: { baseUpdatedAt: string | null } | null,
  serverUpdatedAt: string | null,
): DraftDecision {
  if (!draft) return 'none'
  if (serverUpdatedAt === null) return 'restore'
  return draft.baseUpdatedAt === serverUpdatedAt ? 'restore' : 'stale'
}

/** Servings input validation: whole number in the editor/API range. */
export function servingsInputError(text: string): string | null {
  const value = Number(text)
  if (text.trim() === '' || !Number.isInteger(value) || value < 1 || value > 100) {
    return 'Servings must be a whole number from 1 to 100.'
  }
  return null
}

/** CJK detection for lang marking: recipe content language is
 * derived from the content itself, never hardcoded per recipe. */
const CJK_RE = /[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/

export function containsCjk(text: string): boolean {
  return CJK_RE.test(text)
}

/** lang attribute for a piece of recipe content, or undefined to
 * inherit the page language (English UI). */
export function contentLang(text: string): 'zh' | undefined {
  return containsCjk(text) ? 'zh' : undefined
}

/** Persisted per-recipe progress shape (localStorage). */
export interface CookingProgress {
  servings: number
  checkedIngredients: number[]
  checkedSteps: number[]
  cookingMode: boolean
  stepIndex: number
  timer: StepTimerState | null
}

/**
 * "Reset checks" scope (Codex re-audit Dec 30): only check-offs
 * clear. Servings, cooking-mode position, and a running/paused
 * timer are unrelated work and must survive the reset.
 */
export function resetChecks(progress: CookingProgress): CookingProgress {
  return { ...progress, checkedIngredients: [], checkedSteps: [] }
}

/**
 * Starting a timer while another step's timer exists (running or
 * paused) must be an explicit choice, never a silent replacement
 * (Codex re-audit Dec 30). Same-step start/resume is direct.
 */
export type TimerStartDecision = 'start' | 'confirm-replace'

export function timerStartDecision(
  existing: StepTimerState | null,
  stepIndex: number,
): TimerStartDecision {
  return existing && existing.stepIndex !== stepIndex
    ? 'confirm-replace'
    : 'start'
}
