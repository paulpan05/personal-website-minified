'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import StudySection, {
  useSectionState,
  type SectionContext,
} from '@/components/Study/StudySection'
import { draftStatusLabel, useDraft } from '@/lib/study/use-draft'
import { validateEstimatorInput } from '@/lib/study/polish-logic'
import { CARDS, CHECKLIST, PRACTICE, QUIZ, UNITS } from '@/lib/study/system-design/content'
import { SYSTEM_DESIGN_RUBRICS } from '@/lib/study/system-design/rubrics'
import {
  ANSWER_SECTIONS,
  ANSWER_SECTION_LABELS,
  RUBRIC_SECTIONS,
  RUBRIC_SECTION_LABELS,
  type AnswerSection,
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

export default function SystemDesignSection() {
  return (
    <StudySection
      section="system-design"
      units={UNITS}
      cards={CARDS}
      quiz={QUIZ}
      settingsPrefix="system-design."
      normalPlanLabel="Normal (~14 weeks)"
      acceleratedPlanLabel="Accelerated (4 weeks)"
      learnIntro={
        <p>
          Assigned reading from vetted materials only: peer-reviewed papers,
          canonical textbooks, university materials, RFCs, official docs.
          DDIA text is assigned, not reproduced.
        </p>
      }
      todayPracticeNote="One timed, rubric-judged practice prompt per week on Normal; most days on Accelerated."
      nextPractice={(state) => {
        const attempted = new Set(state.rubricAttempts.map((a) => a.prompt_id))
        const next = PRACTICE.find((prompt) => !attempted.has(prompt.id)) ?? PRACTICE[0]
        return next
          ? {
              label: `${attempted.has(next.id) ? 'Revisit prompt' : 'Next prompt'}: ${next.title}`,
              href: `/study/system-design/practice/${next.id}`,
            }
          : null
      }}
      practiceTab={{
        id: 'practice',
        label: 'Practice',
        render: (ctx) => <Practice ctx={ctx} />,
      }}
      extraTabs={[
        { id: 'reference', label: 'Reference', render: () => <Reference /> },
        {
          id: 'checklist',
          label: 'Primer checklist',
          render: (ctx) => <Checklist ctx={ctx} />,
        },
      ]}
      footerNote="Vetted spine vs Primer checklist provenance is labeled throughout. Practice rubrics and model answers are original synthesis traceable to cited vetted sources; scale figures are hypothetical estimates unless sourced."
    />
  )
}

function Checklist({ ctx }: { ctx: SectionContext }) {
  // Optimistic overrides keyed by topic; persisted value lives in
  // settings under `checklist.<topic>` ('1' = checked).
  const [overrides, setOverrides] = useState<Record<string, boolean>>({})
  const isChecked = (topic: string) =>
    overrides[topic] ?? ctx.state.settings[`checklist.${topic}`] === '1'
  const checkedCount = CHECKLIST.filter((item) => isChecked(item.topic)).length

  const toggle = (topic: string, next: boolean) => {
    setOverrides((prev) => ({ ...prev, [topic]: next }))
    void ctx
      .post({
        type: 'setSetting',
        key: `checklist.${topic}`,
        value: next ? '1' : '0',
      })
      .then((ok) => {
        if (!ok) {
          setOverrides((prev) => ({ ...prev, [topic]: !next }))
        }
      })
  }

  return (
    <section className="study-section">
      <h2>Primer checklist</h2>
      <p>
        Coverage checklist only — not a source of truth. Checklist and
        practice prompts from The System Design Primer by Donne Martin,
        licensed CC BY 4.0.
      </p>
      <p className="study-unit-meta" role="status">
        {checkedCount}/{CHECKLIST.length} checked
      </p>
      <ul className="study-checklist">
        {CHECKLIST.map((item) => {
          const unit = UNITS.find((u) => u.id === item.unitId)
          const checked = isChecked(item.topic)
          return (
            <li key={item.topic}>
              <label>
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={(e) => toggle(item.topic, e.target.checked)}
                />{' '}
                <span>{item.topic}</span>
              </label>{' '}
              —{' '}
              {unit ? (
                <button
                  type="button"
                  className="study-unit-link"
                  onClick={() => ctx.openUnit(unit.id)}
                >
                  covered by {unit.title}
                </button>
              ) : (
                'checklist-only'
              )}{' '}
              {item.note}{' '}
              <Link href="/study/system-design?tab=practice">
                Practice prompts
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

function Practice({ ctx }: { ctx: SectionContext }) {
  return (
    <section className="study-section">
      <h2>Practice — {PRACTICE.length} prompts, rubric-judged</h2>
      <p>
        Write a structured answer, reveal the rubric and self-judge,
        then compare with the model answer and save the attempt. Every
        save is a new versioned attempt; history stays reviewable on
        each prompt page. Rubrics and model answers are original
        synthesis from the cited vetted sources.
      </p>
      {(['system', 'modern', 'oo'] as const).map((kind) => (
        <div key={kind} className="study-practice-group">
          <h3>
            {kind === 'system'
              ? 'Primer system design'
              : kind === 'modern'
                ? 'Modern prompts'
                : 'Object-oriented'}
          </h3>
          <ul className="study-practice-list">
            {PRACTICE.filter((p) => p.kind === kind).map((p) => {
              const trend = trendLabel(
                attemptTrend(
                  ctx.state.rubricAttempts.filter((a) => a.prompt_id === p.id),
                ),
              )
              return (
                <li key={p.id} className="study-practice-item">
                  <Link
                    className="study-unit-link"
                    href={`/study/system-design/practice/${p.id}`}
                  >
                    {p.title}
                  </Link>{' '}
                  ({p.difficulty})
                  {trend
                    ? ` · ${trend}`
                    : ctx.state.practiceSessions.some((s) => s.question_id === p.id)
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

/** Standalone per-problem page body (/study/system-design/practice/[promptId]). */
export function SystemDesignProblem({ promptId }: { promptId: string }) {
  const { ctx, error } = useSectionState('system-design')
  const prompt = PRACTICE.find((p) => p.id === promptId)
  if (!prompt) return null
  const at = PRACTICE.indexOf(prompt)
  const prev = PRACTICE[at - 1]
  const next = PRACTICE[at + 1]
  return (
    <div className="study-study">
      <nav className="study-problem-nav" aria-label="Problem navigation">
        <Link href="/study/system-design?tab=practice">← All prompts</Link>
        <span>
          {prev && (
            <Link href={`/study/system-design/practice/${prev.id}`}>
              ← {prev.title}
            </Link>
          )}{' '}
          {next && (
            <Link href={`/study/system-design/practice/${next.id}`}>
              {next.title} →
            </Link>
          )}
        </span>
      </nav>
      {error && !ctx ? (
        <p role="alert" className="study-alert">Progress unavailable: {error}</p>
      ) : !ctx ? (
        <p className="study-loading">Loading your study progress…</p>
      ) : (
        <RubricAttempt key={prompt.id} promptId={prompt.id} ctx={ctx} />
      )}
    </div>
  )
}

interface RubricDraft {
  answers: Partial<Record<AnswerSection, string>>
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

function RubricAttempt({
  promptId,
  ctx,
}: {
  promptId: string
  ctx: SectionContext
}) {
  const prompt = PRACTICE.find((p) => p.id === promptId)!
  const rubric = SYSTEM_DESIGN_RUBRICS.find((r) => r.promptId === promptId)
  const draft = useDraft<RubricDraft>({
    kind: 'system-design-rubric',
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
  const value = draft.value
  const answers = value.answers ?? {}
  const checked = new Set(value.checked ?? [])
  const stage = normalizeRubricStage(value)
  const targetMin = value.targetMin ?? defaultTargetMinutes(prompt.kind)
  const patch = (next: Partial<RubricDraft>) =>
    draft.setValue((prev) => ({ ...prev, ...next }))

  const headingRef = useRef<HTMLHeadingElement>(null)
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

  const setAnswer = (section: AnswerSection, text: string) => {
    draft.setValue((prev) => ({
      ...prev,
      answers: { ...prev.answers, [section]: text },
      ...(prev.started
        ? {}
        : { started: true, runningSince: prev.runningSince ?? Date.now() }),
    }))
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
    setAttemptLoadingId(id)
    setAttemptError('')
    setConfirmRestoreAttempt(false)
    try {
      const res = await fetch(`/api/study/history?type=rubric&id=${id}`)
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
    const restoredAnswers = attemptDetail.answers as Partial<
      Record<AnswerSection, string>
    >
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

  const completeness = ANSWER_SECTIONS.map((section) => ({
    section,
    words: wordCount(answers[section] ?? ''),
  }))
  const filledSections = completeness.filter((c) => c.words > 0).length

  return (
    <article className="study-practice-detail">
      <h2 ref={headingRef} tabIndex={-1}>{prompt.title}</h2>
      <p className="study-unit-meta">
        {prompt.difficulty} ·{' '}
        <span role="status">{draftStatusLabel(draft.status)}</span>
        {attempts.length > 0 && ` · ${trendLabel(attemptTrend(attempts))}`}
      </p>
      <h4>Clarifying questions</h4>
      <ul>{prompt.clarifying.map((c) => <li key={c}>{c}</li>)}</ul>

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

      <p className="study-timer">
        Timer:{' '}
        <span className={overTarget ? 'study-timer-over' : undefined}>
          {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}
        </span>{' '}
        / target{' '}
        <label>
          <select
            value={targetMin}
            onChange={(e) => patch({ targetMin: Number(e.target.value) })}
            aria-label="Target minutes"
          >
            {[30, 45, 60, 90].map((m) => (
              <option key={m} value={m}>{m} min</option>
            ))}
          </select>
        </label>{' '}
        <button type="button" onClick={toggleTimer}>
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

      <h4>
        Your structured answer{' '}
        <span className="study-completeness">
          {filledSections}/{ANSWER_SECTIONS.length} sections started
        </span>
      </h4>
      {ANSWER_SECTIONS.map((section) => {
        const words = wordCount(answers[section] ?? '')
        return (
          <label key={section} className="study-notes study-rubric-answer">
            {ANSWER_SECTION_LABELS[section]}{' '}
            <span className={words > 0 ? 'study-section-count study-section-filled' : 'study-section-count'}>
              {words > 0 ? `✓ ${words} words` : '○ empty'}
            </span>
            <textarea
              value={answers[section] ?? ''}
              onChange={(e) => setAnswer(section, e.target.value)}
              rows={section === 'assumptions' ? 3 : 4}
              placeholder={
                section === 'assumptions'
                  ? 'State what you are assuming from the clarifying questions (scale, scope, consistency needs…)'
                  : undefined
              }
            />
          </label>
        )
      })}

      {!rubric ? (
        <p className="study-notice">No rubric authored for this prompt yet.</p>
      ) : stage === 'write' ? (
        <div className="study-unit-controls">
          <button
            type="button"
            className="study-primary"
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
          <h4>Rubric — self-judge</h4>
          <p>
            Check only criteria your written answer actually satisfies.
            {stage === 'rubric' &&
              ' The model answer is still hidden; reveal it after scoring to compare.'}
          </p>
          {RUBRIC_SECTIONS.map((section) => {
            const criteria = rubric.criteria.filter((c) => c.section === section)
            if (criteria.length === 0) return null
            const answerText = (answers[section] ?? '').trim()
            return (
              <div key={section} className="study-rubric-group">
                <h5>{RUBRIC_SECTION_LABELS[section]}</h5>
                <details className="study-your-answer">
                  <summary>
                    Your answer — {wordCount(answerText)} words
                  </summary>
                  <p>{answerText || '(empty)'}</p>
                </details>
                {criteria.map((c) => (
                  <label key={c.id} className="study-rubric-criterion">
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
                      <strong>{c.criterion}</strong> ({c.points} pts)
                      <span className="study-rubric-guidance">{c.guidance}</span>
                    </span>
                  </label>
                ))}
                {stage === 'model' && (
                  <details className="study-model-answer" open>
                    <summary>Model answer — {RUBRIC_SECTION_LABELS[section]}</summary>
                    <p>{rubric.modelAnswer[section]}</p>
                  </details>
                )}
              </div>
            )
          })}
          {stage === 'model' && (
            <>
              <h4>Rubric sources</h4>
              <ul>
                {rubric.sources.map((s) => (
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
              {dirty ? ' · unsaved changes' : ' · saved'}
            </span>
            {stage === 'rubric' && (
              <button
                type="button"
                onClick={() => patch({ stage: nextRubricStage(stage) })}
              >
                Reveal model answers to compare
              </button>
            )}
            <button type="button" onClick={() => patch({ stage: 'write' })}>
              Back to writing
            </button>
            <button
              type="button"
              className="study-primary"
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
              <button type="button" onClick={() => setConfirmReset(true)}>
                Start new attempt
              </button>
            ) : (
              <span role="alertdialog" aria-label="Confirm new attempt">
                Clear this draft and start over? Saved attempts stay in
                history.{' '}
                <button type="button" className="study-primary" onClick={startNewAttempt}>
                  Yes, start new
                </button>{' '}
                <button type="button" onClick={() => setConfirmReset(false)}>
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
          <h4>Attempt history</h4>
          <p>No attempts yet — your saved attempts will appear here.</p>
        </div>
      ) : (
        <div className="study-history">
          <h4>Attempt history — {trendLabel(attemptTrend(attempts))}</h4>
          <ul className="study-history-list">
            {attempts.slice(0, 20).map((a) => (
              <li key={a.id}>
                <button
                  type="button"
                  className="study-history-item"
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
          {attemptError && <p role="alert" className="study-alert">{attemptError}</p>}
          {attemptDetail && rubric && (
            <div className="study-history-detail">
              <h5>
                Attempt {attemptDetail.created_at.slice(0, 16).replace('T', ' ')}{' '}
                · {attemptDetail.score}/{attemptDetail.total_points}
              </h5>
              <div className="study-unit-controls">
                {!confirmRestoreAttempt ? (
                  <button type="button" onClick={() => setConfirmRestoreAttempt(true)}>
                    Restore answers into draft
                  </button>
                ) : (
                  <span role="alertdialog" aria-label="Confirm restore attempt">
                    Replace the current draft with this attempt?{' '}
                    <button type="button" className="study-primary" onClick={restoreAttempt}>
                      Yes, restore
                    </button>{' '}
                    <button
                      type="button"
                      onClick={() => setConfirmRestoreAttempt(false)}
                    >
                      Keep current draft
                    </button>
                  </span>
                )}
              </div>
              {ANSWER_SECTIONS.map((section) => {
                const text = (attemptDetail.answers[section] ?? '').trim()
                const criteria =
                  section === 'assumptions'
                    ? []
                    : rubric.criteria.filter((c) => c.section === section)
                if (!text && criteria.length === 0) return null
                return (
                  <div key={section} className="study-rubric-group">
                    <h5>{ANSWER_SECTION_LABELS[section]}</h5>
                    <p className="study-history-answer">{text || '(empty)'}</p>
                    {criteria.length > 0 && (
                      <ul className="study-history-criteria">
                        {criteria.map((c) => (
                          <li key={c.id}>
                            {attemptDetail.checkedCriteria.includes(c.id) ? '✓' : '○'}{' '}
                            {c.criterion} ({c.points} pts)
                          </li>
                        ))}
                      </ul>
                    )}
                    {section !== 'assumptions' && (
                      <details className="study-model-answer">
                        <summary>
                          Model answer — {RUBRIC_SECTION_LABELS[section]}
                        </summary>
                        <p>{rubric.modelAnswer[section]}</p>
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

function Reference() {
  const [dau, setDau] = useState('1000000')
  const [perUser, setPerUser] = useState('20')
  const [peak, setPeak] = useState('3')
  const [bytes, setBytes] = useState('1000')
  const fields = [
    { label: 'DAU', value: dau, set: setDau },
    { label: 'Requests/user/day', value: perUser, set: setPerUser },
    { label: 'Peak factor', value: peak, set: setPeak },
    { label: 'Bytes/request', value: bytes, set: setBytes },
  ]
  const validated = fields.map((f) => validateEstimatorInput(f.value, f.label))
  const errors = validated.flatMap((v) => (v.ok ? [] : [v.error]))
  const values = validated.map((v) => (v.ok ? v.value : 0))
  const reqDay = values[0] * values[1]
  const avgQps = reqDay / 86400
  return (
    <section className="study-section study-reference">
      <h2>Reference</h2>
      <h3>Back-of-the-envelope estimator</h3>
      <p>Inputs are your hypothetical assumptions, not measured company figures.</p>
      <div className="study-estimator">
        {fields.map((f, i) => (
          <label key={f.label}>
            {f.label}{' '}
            <input
              inputMode="decimal"
              value={f.value}
              aria-invalid={!validated[i].ok}
              onChange={(e) => f.set(e.target.value)}
            />
          </label>
        ))}
      </div>
      {errors.length > 0 ? (
        <ul className="study-inline-error" role="alert">
          {errors.map((error) => (
            <li key={error}>{error}</li>
          ))}
        </ul>
      ) : (
        <ul className="study-estimator-results">
          <li>{reqDay.toLocaleString()} requests/day</li>
          <li>{avgQps.toFixed(1)} average QPS · {(avgQps * values[2]).toFixed(1)} peak QPS</li>
          <li>{((reqDay * values[3]) / 1e9).toFixed(2)} GB/day ingress at that size</li>
        </ul>
      )}
      <h3>Availability nines (arithmetic)</h3>
      <ul>
        <li>99.9% ≈ 8.77 hours downtime/year</li>
        <li>99.95% ≈ 4.38 hours/year</li>
        <li>99.99% ≈ 52.6 minutes/year</li>
        <li>99.999% ≈ 5.26 minutes/year</li>
      </ul>
      <h3>Powers of two</h3>
      <ul>
        <li>2^10 ≈ 1 thousand · 2^20 ≈ 1 million · 2^30 ≈ 1 billion · 2^40 ≈ 1 trillion</li>
        <li>1 KB = 10^3 bytes (decimal) vs 1 KiB = 2^10 bytes — state which you mean.</li>
      </ul>
      <h3>Latency</h3>
      <p>
        Use percentile guidance (p50/p95/p99) and measure your own system;
        dated point figures from old tables are not reproduced here. See
        The Tail at Scale in the Learn units.
      </p>
    </section>
  )
}
