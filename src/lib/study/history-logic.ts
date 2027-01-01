/**
 * Pure logic for study history detail + System Design rubric staging (fix PR 3).
 * Kept framework-free so tests/history.spec.ts can cover it directly.
 */

export type RubricStage = 'write' | 'rubric' | 'model'

const STAGE_ORDER: RubricStage[] = ['write', 'rubric', 'model']

export function isRubricStage(value: unknown): value is RubricStage {
  return value === 'write' || value === 'rubric' || value === 'model'
}

/**
 * Normalize a persisted rubric draft. Pre-PR3 drafts stored
 * { answers, checked, revealed } where revealed exposed rubric AND
 * model answers together; those map to the 'model' stage so nothing
 * the user already saw gets hidden again.
 */
export function normalizeRubricStage(draft: {
  stage?: unknown
  revealed?: unknown
}): RubricStage {
  if (isRubricStage(draft.stage)) return draft.stage
  return draft.revealed ? 'model' : 'write'
}

/** Stages only move forward via reveal; going back to writing is explicit. */
export function nextRubricStage(stage: RubricStage): RubricStage {
  const at = STAGE_ORDER.indexOf(stage)
  return STAGE_ORDER[Math.min(at + 1, STAGE_ORDER.length - 1)]
}

export function wordCount(text: string): number {
  const trimmed = text.trim()
  return trimmed ? trimmed.split(/\s+/).length : 0
}

/** Signature of what a save would store; dirty = signature changed. */
export function rubricSignature(
  answers: Record<string, string | undefined>,
  checked: string[],
): string {
  const sortedAnswers = Object.keys(answers)
    .sort()
    .map((k) => [k, answers[k] ?? ''])
  return JSON.stringify({ answers: sortedAnswers, checked: [...checked].sort() })
}

export interface AttemptMeta {
  score: number
  total_points: number
  created_at: string
}

export interface AttemptTrend {
  attempts: number
  lastPct: number | null
  bestPct: number | null
}

/** Attempts arrive newest-first (state query ORDER BY id DESC). */
export function attemptTrend(attempts: AttemptMeta[]): AttemptTrend {
  const pcts = attempts
    .filter((a) => a.total_points > 0)
    .map((a) => Math.round((a.score / a.total_points) * 100))
  return {
    attempts: attempts.length,
    lastPct: pcts.length ? pcts[0] : null,
    bestPct: pcts.length ? Math.max(...pcts) : null,
  }
}

export function trendLabel(trend: AttemptTrend): string {
  if (trend.attempts === 0) return ''
  const parts = [
    `${trend.attempts} attempt${trend.attempts === 1 ? '' : 's'}`,
  ]
  if (trend.lastPct !== null) parts.push(`last ${trend.lastPct}%`)
  if (trend.bestPct !== null && trend.bestPct !== trend.lastPct) {
    parts.push(`best ${trend.bestPct}%`)
  }
  return parts.join(' · ')
}

/** Default target minutes by prompt kind; user-adjustable in the UI. */
export function defaultTargetMinutes(kind: string): number {
  return kind === 'conversation' ? 2 : kind === 'oo' ? 30 : 45
}

export interface SubmissionDetail {
  results: Array<Record<string, unknown>>
  firstFailure: Record<string, unknown> | null
  compileOutput: string
}

/**
 * judge_submissions.detail column. Current shape:
 * { results, firstFailure, compileOutput }. Legacy rows (pre-PR3)
 * stored the results array alone — parse both, never throw.
 */
export function parseSubmissionDetail(raw: string): SubmissionDetail {
  const empty: SubmissionDetail = { results: [], firstFailure: null, compileOutput: '' }
  if (!raw) return empty
  try {
    const parsed: unknown = JSON.parse(raw.slice(0, 100000))
    if (Array.isArray(parsed)) {
      return { ...empty, results: parsed as Array<Record<string, unknown>> }
    }
    if (parsed && typeof parsed === 'object') {
      const obj = parsed as Record<string, unknown>
      return {
        results: Array.isArray(obj.results)
          ? (obj.results as Array<Record<string, unknown>>)
          : [],
        firstFailure:
          obj.firstFailure && typeof obj.firstFailure === 'object'
            ? (obj.firstFailure as Record<string, unknown>)
            : null,
        compileOutput:
          typeof obj.compileOutput === 'string' ? obj.compileOutput : '',
      }
    }
  } catch {
    // Corrupt detail: history still shows source + verdict metadata.
  }
  return empty
}

/** study_rubric_attempts.answers / checked_criteria JSON columns. */
export function parseRubricAnswers(raw: string): Record<string, string> {
  try {
    const parsed: unknown = JSON.parse(raw.slice(0, 100000))
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {}
    const out: Record<string, string> = {}
    for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
      if (typeof v === 'string') out[k] = v.slice(0, 20000)
    }
    return out
  } catch {
    return {}
  }
}

export function parseCheckedCriteria(raw: string): string[] {
  try {
    const parsed: unknown = JSON.parse(raw.slice(0, 20000))
    if (!Array.isArray(parsed)) return []
    return parsed.filter((v): v is string => typeof v === 'string').slice(0, 100)
  } catch {
    return []
  }
}

export function parseHistoryId(raw: string | null): number | null {
  if (!raw || !/^[1-9]\d{0,9}$/.test(raw)) return null
  const id = Number(raw)
  return Number.isSafeInteger(id) ? id : null
}
