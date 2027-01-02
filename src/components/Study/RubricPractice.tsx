'use client'

import { dedupeSources } from '@/lib/study/source-list'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import Link from 'next/link'
import {
  useSectionState,
  type SectionContext,
} from '@/components/Study/StudySection'
import { isStudySection, practiceRoute } from '@/lib/study/sections'
import { recordVisit } from '@/lib/study/last-visit'
import { rubricGateStatus } from '@/lib/study/rubric-logic'
import { draftStatusLabel, useDraft } from '@/lib/study/use-draft'
import { rubricDraftKind } from '@/lib/study/draft-logic'

/** Rubric sections: Study sections, apologetics, history, literature,
 * and other surfaces' sections (economics) reusing the rubric engine. */
export type RubricSectionId = string

function defaultPromptHref(section: RubricSectionId, promptId: string): string {
  if (
    section === 'apologetics' ||
    section === 'history' ||
    section === 'literature'
  ) {
    return `/${section}/practice/${promptId}`
  }
  if (isStudySection(section)) return practiceRoute(section, promptId)
  // Other surfaces pass promptHref explicitly.
  return '#'
}
import {
  promptAnswerSections,
  promptJudgedSections,
  type PracticePrompt,
  type PromptRubric,
  type RubricCriterion,
} from '@/lib/study/types'
import {
  attemptTrend,
  defaultTargetMinutes,
  nextRubricStage,
  normalizeRubricStage,
  rubricSignature,
  trendLabel,
  wordCount,
  type RubricStage,
} from '@/lib/study/history-logic'

/**
 * Generic rubric practice attempt view for any section: structured
 * answer in the prompt's own answer sections (SD prompts keep the
 * default seven judged sections + assumptions), staged reveal
 * (write -> self-judge -> model), draft autosave under
 * `<section>-rubric`, versioned saves, attempt history detail.
 * Section components supply prompt + rubric from their content.
 */

/**
 * A pre-migration Physics draft is the bare answer string under the
 * same `physics-rubric` kind/item; normalize it into the single
 * `answer` section so existing drafts survive the move onto this
 * view instead of being spread into a corrupt object.
 */
function normalizeRubricDraft(
  raw: RubricDraft | string | null | undefined,
): RubricDraft {
  if (typeof raw === 'string')
    return { answers: { answer: raw }, checked: [], stage: 'write' }
  return raw ?? { answers: {}, checked: [], stage: 'write' }
}

interface RubricDraft {
  answers: Record<string, string | undefined>
  checked: string[]
  stage?: RubricStage
  /** Legacy pre-PR3 field; normalizeRubricStage migrates it. */
  revealed?: boolean
  elapsedSec?: number
  runningSince?: number | null
  started?: boolean
  targetMin?: number
  lastSavedSignature?: string
}

interface AttemptDetailView {
  id: number
  prompt_id: string
  answers: Record<string, string>
  checkedCriteria: string[]
  score: number
  total_points: number
  duration_sec: number
  created_at: string
}

const STAGE_LABELS: Record<RubricStage, string> = {
  write: '1 · Write',
  rubric: '2 · Self-judge',
  model: '3 · Compare',
}

export function RubricAttemptView({
  section,
  prompt,
  rubric,
  ctx,
  renderCriterion,
  renderModelAnswer,
}: {
  section: RubricSectionId
  prompt: PracticePrompt
  rubric: PromptRubric | undefined
  ctx: SectionContext
  /**
   * Rich-text overrides for surfaces whose criteria/model answers
   * carry rendered markup (Physics KaTeX HTML); the plain strings
   * still drive scoring, history, and accessible text elsewhere.
   */
  renderCriterion?: (criterion: RubricCriterion) => ReactNode
  renderModelAnswer?: (sectionId: string, text: string) => ReactNode
}) {
  const promptId = prompt.id
  const answerSections = promptAnswerSections(prompt)
  const judgedSections = promptJudgedSections(prompt)
  const draft = useDraft<RubricDraft>({
    kind: rubricDraftKind(section),
    itemId: promptId,
    initial: {
      answers: {},
      checked: [],
      stage: 'write',
      elapsedSec: 0,
      runningSince: null,
      started: false,
      targetMin: defaultTargetMinutes(prompt.kind),
    },
  })
  const value = normalizeRubricDraft(draft.value as RubricDraft | string)
  const answers = value.answers ?? {}
  const checked = new Set(value.checked ?? [])
  const stage = normalizeRubricStage(value)
  const targetMin = value.targetMin ?? defaultTargetMinutes(prompt.kind)
  const patch = (next: Partial<RubricDraft>) =>
    draft.setValue((prev) => ({
      ...normalizeRubricDraft(prev as RubricDraft | string),
      ...next,
    }))

  const headingRef = useRef<HTMLElement>(null)
  useEffect(() => {
    headingRef.current?.focus()
  }, [])

  // Timer lives in the draft: elapsedSec + runningSince survive
  // navigation/reload. Auto-starts on first edit.
  const [nowMs, setNowMs] = useState(() => Date.now())
  const running = value.runningSince != null
  useEffect(() => {
    if (!running) return
    const timer = setInterval(() => setNowMs(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [running])
  const seconds =
    (value.elapsedSec ?? 0) +
    (value.runningSince
      ? Math.max(0, Math.floor((nowMs - value.runningSince) / 1000))
      : 0)
  const overTarget = seconds > targetMin * 60

  const setAnswer = (sectionId: string, text: string) => {
    draft.setValue((rawPrev) => {
      const prev = normalizeRubricDraft(rawPrev as RubricDraft | string)
      return {
        ...prev,
        answers: { ...prev.answers, [sectionId]: text },
        ...(prev.started
          ? {}
          : { started: true, runningSince: prev.runningSince ?? Date.now() }),
      }
    })
  }
  const toggleTimer = () => {
    if (running) {
      patch({
        elapsedSec: seconds,
        runningSince: null,
        started: true,
      })
    } else {
      patch({ runningSince: Date.now(), started: true })
    }
  }

  const score = rubric
    ? rubric.criteria
        .filter((c) => checked.has(c.id))
        .reduce((sum, c) => sum + c.points, 0)
    : 0
  const gate = rubric ? rubricGateStatus(rubric, checked) : null
  const signature = rubricSignature(answers, [...checked])
  const dirty = signature !== (value.lastSavedSignature ?? '')
  const [saving, setSaving] = useState(false)
  const [saveNote, setSaveNote] = useState('')
  const [confirmReset, setConfirmReset] = useState(false)

  const save = async () => {
    if (!rubric || saving) return
    setSaving(true)
    setSaveNote('')
    const okSave = await ctx.post({
      type: 'saveRubricAttempt',
      promptId,
      answers,
      checkedCriteria: [...checked],
      durationSec: seconds,
      // Local (signed-out) store records the full attempt with its
      // score (F-15); the server recomputes from checked criteria.
      score,
      totalPoints: rubric.totalPoints,
    })
    setSaving(false)
    if (okSave) {
      // Saving again after edits creates a new attempt version; the
      // button re-enables as soon as the signature changes.
      patch({ lastSavedSignature: signature })
      setSaveNote('Attempt saved ✓ — edit anything and save again for a new version.')
    } else {
      setSaveNote('Save failed; your draft is intact. Retry.')
    }
  }

  const startNewAttempt = () => {
    setConfirmReset(false)
    setSaveNote('')
    draft.setValue({
      answers: {},
      checked: [],
      stage: 'write',
      elapsedSec: 0,
      runningSince: null,
      started: false,
      targetMin,
      lastSavedSignature: '',
    })
  }

  // Attempt history detail.
  const attempts = ctx.state.rubricAttempts.filter((a) => a.prompt_id === promptId)
  const [attemptDetail, setAttemptDetail] = useState<AttemptDetailView | null>(null)
  const [attemptError, setAttemptError] = useState('')
  const [attemptLoadingId, setAttemptLoadingId] = useState<number | null>(null)
  const [confirmRestoreAttempt, setConfirmRestoreAttempt] = useState(false)
  const openAttempt = async (id: number) => {
    if (attemptDetail?.id === id) {
      setAttemptDetail(null)
      return
    }
    const localRow = attempts.find((row) => row.id === id)
    if (localRow && (id < 0 || ctx.signedOut)) {
      // Signed-out history renders from the local record, answers
      // and checked criteria included (F-15).
      setAttemptDetail({
        id: localRow.id,
        prompt_id: localRow.prompt_id,
        answers: (localRow.answers as Record<string, string>) ?? {},
        checkedCriteria: localRow.checkedCriteria ?? [],
        score: localRow.score,
        total_points: localRow.total_points,
        duration_sec: localRow.duration_sec,
        created_at: localRow.created_at,
      })
      return
    }
    setAttemptLoadingId(id)
    setAttemptError('')
    setConfirmRestoreAttempt(false)
    try {
      const res = await fetch(`/api/history?type=rubric&id=${id}&section=${section}`)
      const body = (await res.json().catch(() => ({}))) as {
        attempt?: AttemptDetailView
        error?: string
      }
      if (!res.ok || !body.attempt) {
        setAttemptError(body.error ?? `request failed: ${res.status}`)
        return
      }
      setAttemptDetail(body.attempt)
    } catch {
      setAttemptError('Could not load that attempt. Retry.')
    } finally {
      setAttemptLoadingId(null)
    }
  }
  const restoreAttempt = () => {
    if (!attemptDetail) return
    setConfirmRestoreAttempt(false)
    const restoredAnswers = attemptDetail.answers
    draft.setValue({
      answers: restoredAnswers,
      checked: attemptDetail.checkedCriteria,
      stage: 'rubric',
      elapsedSec: attemptDetail.duration_sec,
      runningSince: null,
      started: true,
      targetMin,
      // Restored state equals a saved attempt: Save stays disabled
      // until something actually changes.
      lastSavedSignature: rubricSignature(
        restoredAnswers,
        attemptDetail.checkedCriteria,
      ),
    })
    setSaveNote('Restored saved attempt into the draft.')
  }

  const completeness = answerSections.map((def) => ({
    section: def.id,
    words: wordCount(answers[def.id] ?? ''),
  }))
  const filledSections = completeness.filter((c) => c.words > 0).length

  return (
    <article className="study-practice-detail sf-rubric-detail" ref={headingRef} tabIndex={-1} aria-label={prompt.title}>
      {/* Page H1 (StudyGate) carries the item title (F-67). */}
      <p className="study-unit-meta sf-meta">
        {prompt.difficulty} ·{' '}
        <span role="status">{draftStatusLabel(draft.status)}</span>
        {attempts.length > 0 && ` · ${trendLabel(attemptTrend(attempts))}`}
      </p>
      {prompt.promptText && (
        <>
          <h2>Prompt</h2>
          <p>{prompt.promptText}</p>
          {prompt.starterCode && (
            <pre className="study-code-block sf-code-block">{prompt.starterCode}</pre>
          )}
        </>
      )}
      {prompt.clarifying.length > 0 && (
        <>
          <h2>Clarifying questions</h2>
          <ul>{prompt.clarifying.map((c) => <li key={c}>{c}</li>)}</ul>
        </>
      )}

      <div className="study-rubric-stages" aria-label="Attempt stages">
        {(['write', 'rubric', 'model'] as RubricStage[]).map((s) => (
          <span
            key={s}
            className={s === stage ? 'study-stage study-stage-current' : 'study-stage'}
            aria-current={s === stage ? 'step' : undefined}
          >
            {STAGE_LABELS[s]}
          </span>
        ))}
      </div>

      <p className="study-timer sf-rubric-timer">
        Timer:{' '}
        <span className={overTarget ? 'study-timer-over' : undefined}>
          {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}
        </span>{' '}
        / target{' '}
        <label>
          <select
            className="sf-select"
            value={targetMin}
            onChange={(e) => patch({ targetMin: Number(e.target.value) })}
            aria-label="Target minutes"
          >
            {[2, 5, 10, 15, 30, 45, 60, 90].map((m) => (
              <option key={m} value={m}>{m} min</option>
            ))}
          </select>
        </label>{' '}
        <button type="button" className="sf-pill" onClick={toggleTimer}>
          {running ? 'Pause' : value.started ? 'Resume' : 'Start'}
        </button>{' '}
        <span className="study-timer-note">
          {value.started
            ? overTarget
              ? 'over target — wrap up the trade-offs'
              : 'auto-started on first edit; persists in the draft'
            : 'starts automatically when you begin writing'}
        </span>
      </p>

      <h2>
        Your structured answer{' '}
        <span className="study-completeness">
          {filledSections}/{answerSections.length} sections started
        </span>
      </h2>
      {answerSections.map((def) => {
        const words = wordCount(answers[def.id] ?? '')
        return (
          <label key={def.id} className="study-notes study-rubric-answer sf-field">
            {def.label}{' '}
            <span className={words > 0 ? 'study-section-count study-section-filled' : 'study-section-count'}>
              {words > 0 ? `✓ ${words} words` : '○ empty'}
            </span>
            <textarea
              className="sf-textarea"
              value={answers[def.id] ?? ''}
              onChange={(e) => setAnswer(def.id, e.target.value)}
              rows={def.judged === false ? 3 : 4}
              placeholder={def.placeholder}
            />
          </label>
        )
      })}

      {!rubric ? (
        <p className="study-notice sf-feedback sf-feedback-wrong">No rubric authored for this prompt yet.</p>
      ) : stage === 'write' ? (
        <div className="study-unit-controls sf-controls">
          <button
            type="button"
            className="sf-pill sf-pill-primary study-primary"
            onClick={() => patch({ stage: nextRubricStage(stage) })}
          >
            Reveal rubric to self-judge
          </button>{' '}
          <span className="study-timer-note">
            Criteria only — the model answer stays hidden until you have
            scored yourself.
          </span>
        </div>
      ) : (
        <>
          <h2>Rubric — self-judge</h2>
          <p>
            Check only criteria your written answer actually satisfies.
            {stage === 'rubric' &&
              ' The model answer is still hidden; reveal it after scoring to compare.'}
          </p>
          {judgedSections.map((def) => {
            const criteria = rubric.criteria.filter((c) => c.section === def.id)
            if (criteria.length === 0) return null
            const answerText = (answers[def.id] ?? '').trim()
            return (
              <div key={def.id} className="study-rubric-group sf-rubric-group">
                <h3>{def.label}</h3>
                <details className="study-your-answer sf-rubric-your-answer">
                  <summary>
                    Your answer — {wordCount(answerText)} words
                  </summary>
                  <p>{answerText || '(empty)'}</p>
                </details>
                {criteria.map((c) => (
                  <label key={c.id} className="study-rubric-criterion sf-option-row sf-rubric-criterion">
                    <input
                      type="checkbox"
                      checked={checked.has(c.id)}
                      onChange={(e) => {
                        const next = new Set(checked)
                        if (e.target.checked) next.add(c.id)
                        else next.delete(c.id)
                        patch({ checked: [...next] })
                      }}
                    />{' '}
                    <span>
                      <strong>
                        {renderCriterion ? renderCriterion(c) : c.criterion}
                      </strong>{' '}
                      ({c.points} pts)
                      {c.gate && (
                        <strong className="study-rubric-gate sf-rubric-gate">
                          {' '}
                          · GATE — must pass
                        </strong>
                      )}
                      <span className="study-rubric-guidance sf-rubric-guidance">{c.guidance}</span>
                    </span>
                  </label>
                ))}
                {stage === 'model' && (
                  <details className="study-model-answer sf-rubric-model" open>
                    <summary>Model answer — {def.label}</summary>
                    {renderModelAnswer ? (
                      renderModelAnswer(def.id, rubric.modelAnswer[def.id] ?? '')
                    ) : (
                      <p>{rubric.modelAnswer[def.id]}</p>
                    )}
                  </details>
                )}
              </div>
            )
          })}
          {stage === 'model' && (
            <>
              <h2>Rubric sources</h2>
              <ul>
                {dedupeSources(rubric.sources).map((s) => (
                  <li key={`${s.url}-${s.title}`}>
                    <a href={s.url} target="_blank" rel="noreferrer">{s.title}</a> ({s.kind})
                  </li>
                ))}
              </ul>
            </>
          )}
          <div className="study-score-bar" role="status">
            <span className="study-plan-stats">
              Score {score}/{rubric.totalPoints} (
              {rubric.totalPoints ? Math.round((score / rubric.totalPoints) * 100) : 0}%)
              {gate?.failed
                ? ' · FAILED — gate criterion unmet (points shown for diagnosis only)'
                : gate && gate.gateCriteria.length > 0
                  ? ' · gate passed'
                  : ''}
              {dirty ? ' · unsaved changes' : ' · saved'}
            </span>
            {stage === 'rubric' && (
              <button
                type="button"
                className="sf-pill"
                onClick={() => patch({ stage: nextRubricStage(stage) })}
              >
                Reveal model answers to compare
              </button>
            )}
            <button
              type="button"
              className="sf-pill"
              onClick={() => patch({ stage: 'write' })}
            >
              Back to writing
            </button>
            <button
              type="button"
              className="sf-pill sf-pill-primary study-primary"
              disabled={saving || !dirty}
              onClick={() => void save()}
            >
              {saving
                ? 'Saving…'
                : dirty
                  ? attempts.length > 0
                    ? 'Save as new attempt'
                    : 'Save judged attempt'
                  : 'Attempt saved ✓'}
            </button>
            {!confirmReset ? (
              <button type="button" className="sf-pill" onClick={() => setConfirmReset(true)}>
                Start new attempt
              </button>
            ) : (
              <span role="alertdialog" aria-label="Confirm new attempt">
                Clear this draft and start over? Saved attempts stay in
                history.{' '}
                <button type="button" className="sf-pill sf-pill-primary study-primary" onClick={startNewAttempt}>
                  Yes, start new
                </button>{' '}
                <button type="button" className="sf-pill" onClick={() => setConfirmReset(false)}>
                  Keep draft
                </button>
              </span>
            )}
          </div>
          {saveNote && <p role="status" className="study-save-note">{saveNote}</p>}
        </>
      )}

      {attempts.length === 0 ? (
        <div className="study-history">
          <h2>Attempt history</h2>
          <p>No attempts yet — your saved attempts will appear here.</p>
        </div>
      ) : (
        <div className="study-history">
          <h2>Attempt history — {trendLabel(attemptTrend(attempts))}</h2>
          <ul className="study-history-list">
            {attempts.slice(0, 20).map((a) => (
              <li key={a.id}>
                <button
                  type="button"
                  className="sf-pill study-history-item sf-rubric-history-item"
                  aria-expanded={attemptDetail?.id === a.id}
                  onClick={() => void openAttempt(a.id)}
                >
                  {a.created_at.slice(0, 16).replace('T', ' ')} · {a.score}/
                  {a.total_points} (
                  {a.total_points ? Math.round((a.score / a.total_points) * 100) : 0}%)
                  {' · '}{Math.floor(a.duration_sec / 60)}m {a.duration_sec % 60}s
                  {attemptLoadingId === a.id ? ' · loading…' : ''}
                </button>
              </li>
            ))}
          </ul>
          {attemptError && <p role="alert" className="study-alert sf-feedback sf-feedback-wrong">{attemptError}</p>}
          {attemptDetail && rubric && (
            <div className="study-history-detail">
              <h3>
                Attempt {attemptDetail.created_at.slice(0, 16).replace('T', ' ')}{' '}
                · {attemptDetail.score}/{attemptDetail.total_points}
                {rubricGateStatus(rubric, attemptDetail.checkedCriteria)
                  .failed && (
                  <strong className="study-rubric-gate sf-rubric-gate">
                    {' '}
                    · FAILED — gate criterion unmet
                  </strong>
                )}
              </h3>
              <div className="study-unit-controls sf-controls">
                {!confirmRestoreAttempt ? (
                  <button type="button" className="sf-pill" onClick={() => setConfirmRestoreAttempt(true)}>
                    Restore answers into draft
                  </button>
                ) : (
                  <span role="alertdialog" aria-label="Confirm restore attempt">
                    Replace the current draft with this attempt?{' '}
                    <button type="button" className="sf-pill sf-pill-primary study-primary" onClick={restoreAttempt}>
                      Yes, restore
                    </button>{' '}
                    <button
                      type="button"
                      className="sf-pill"
                      onClick={() => setConfirmRestoreAttempt(false)}
                    >
                      Keep current draft
                    </button>
                  </span>
                )}
              </div>
              {answerSections.map((def) => {
                const text = (attemptDetail.answers[def.id] ?? '').trim()
                const criteria =
                  def.judged === false
                    ? []
                    : rubric.criteria.filter((c) => c.section === def.id)
                if (!text && criteria.length === 0) return null
                return (
                  <div key={def.id} className="study-rubric-group sf-rubric-group">
                    <h3>{def.label}</h3>
                    <p className="study-history-answer">{text || '(empty)'}</p>
                    {criteria.length > 0 && (
                      <ul className="study-history-criteria">
                        {criteria.map((c) => (
                          <li key={c.id}>
                            {attemptDetail.checkedCriteria.includes(c.id) ? '✓' : '○'}{' '}
                            {c.criterion} ({c.points} pts)
                            {c.gate ? ' · GATE' : ''}
                          </li>
                        ))}
                      </ul>
                    )}
                    {def.judged !== false && (
                      <details className="study-model-answer sf-rubric-model">
                        <summary>
                          Model answer — {def.label}
                        </summary>
                        {renderModelAnswer ? (
                          renderModelAnswer(
                            def.id,
                            rubric.modelAnswer[def.id] ?? '',
                          )
                        ) : (
                          <p>{rubric.modelAnswer[def.id]}</p>
                        )}
                      </details>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </div>
      )}
    </article>
  )
}


/**
 * Shared rubric prompt list (P3, Dec 24 2026), parameterized by
 * section: prompts grouped by kind with caller-supplied group
 * labels, trend/attempted markers from section state. System
 * Design and Leadership render exactly their previous lists through
 * this; mixed sections (GPU) compose it with the code list.
 */
export function RubricPromptList({
  section,
  prompts,
  ctx,
  groups,
  heading,
  intro,
  promptHref,
}: {
  section: RubricSectionId
  /** Prompt page link builder; defaults to the section route. */
  promptHref?: (promptId: string) => string
  prompts: PracticePrompt[]
  ctx: SectionContext
  groups: Array<{ kind: string; label: string }>
  heading?: ReactNode
  intro?: ReactNode
}) {
  return (
    <section className="study-section">
      {heading ?? (
        <h2>Practice — {prompts.length} prompts, self-judged against rubrics</h2>
      )}
      {intro}
      {groups.map(({ kind, label }) => (
        <div key={kind} className="study-practice-group">
          <h3>{label}</h3>
          <ul className="study-practice-list sf-rubric-list">
            {prompts
              .filter((p) => p.kind === kind)
              .map((p) => {
                const trend = trendLabel(
                  attemptTrend(
                    ctx.state.rubricAttempts.filter((a) => a.prompt_id === p.id),
                  ),
                )
                return (
                  <li key={p.id} className="study-practice-item">
                    <Link
                      className="study-unit-link"
                      href={promptHref ? promptHref(p.id) : defaultPromptHref(section, p.id)}
                    >
                      {p.title}
                    </Link>{' '}
                    ({p.difficulty})
                    {trend
                      ? ` · ${trend}`
                      : ctx.state.practiceSessions.some(
                            (s) => s.question_id === p.id,
                          )
                        ? ' · attempted'
                        : ''}
                  </li>
                )
              })}
          </ul>
        </div>
      ))}
    </section>
  )
}

/** Standalone per-prompt page body (/<section>/practice/[promptId]). */
export function RubricProblemPage({
  section,
  prompts,
  rubrics,
  promptId,
  backHref,
  backLabel = '← All prompts',
  promptHref,
}: {
  section: RubricSectionId
  /** Prompt page link builder; defaults to the section route. */
  promptHref?: (promptId: string) => string
  prompts: PracticePrompt[]
  /** This section's rubrics only — never the all-section registry,
   * which would bundle every section's content (F-32). */
  rubrics: PromptRubric[]
  promptId: string
  backHref: string
  backLabel?: string
}) {
  const { ctx, error } = useSectionState(section)
  const prompt = prompts.find((p) => p.id === promptId)
  const visitTitle = prompt?.title
  useEffect(() => {
    if (visitTitle && isStudySection(section))
      recordVisit({ section, tab: 'practice', item: promptId, title: visitTitle })
  }, [section, promptId, visitTitle])
  if (!prompt) return null
  const at = prompts.indexOf(prompt)
  const prev = prompts[at - 1]
  const next = prompts[at + 1]
  return (
    <div className="study-study">
      <nav className="study-problem-nav" aria-label="Problem navigation">
        <Link href={backHref}>{backLabel}</Link>
        <span>
          {prev && (
            <Link href={promptHref ? promptHref(prev.id) : defaultPromptHref(section, prev.id)}>
              ← {prev.title}
            </Link>
          )}{' '}
          {next && (
            <Link href={promptHref ? promptHref(next.id) : defaultPromptHref(section, next.id)}>
              {next.title} →
            </Link>
          )}
        </span>
      </nav>
      {error && !ctx ? (
        <p role="alert" className="study-alert sf-feedback sf-feedback-wrong">Progress unavailable: {error}</p>
      ) : !ctx ? (
        <p className="study-loading sf-meta">Loading your study progress…</p>
      ) : (
        <RubricAttemptView
          key={prompt.id}
          section={section}
          prompt={prompt}
          rubric={rubrics.find((r) => r.promptId === prompt.id)}
          ctx={ctx}
        />
      )}
    </div>
  )
}
