'use client'

import { useCallback, useEffect, useState } from 'react'
import type { SectionState } from '@/components/Study/StudySection'
import { applyLocalAction, loadLocalState } from '@/lib/study/local-state'

/**
 * Math progress + assessment islands. Progress reuses the shared
 * section-keyed state engine under section `math`: signed out it
 * lives in localStorage, signed in it syncs via /api/state, and
 * the sign-in merge prompt folds local progress into the account.
 * Content itself needs no account. Card/quiz/practice text arrives
 * pre-rendered (KaTeX HTML) from the server component.
 */

const SECTION = 'math'

interface MathStateCtx {
  state: SectionState | null
  signedOut: boolean
  error: string
  post: (payload: Record<string, unknown>) => Promise<void>
}

function useMathState(): MathStateCtx {
  const [state, setState] = useState<SectionState | null>(null)
  const [signedOut, setSignedOut] = useState(true)
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    try {
      const res = await fetch(`/api/state?section=${SECTION}`)
      if (res.status === 401) {
        setSignedOut(true)
        setState(loadLocalState(SECTION))
        return
      }
      const body = (await res.json().catch(() => ({}))) as SectionState & {
        error?: string
      }
      if (!res.ok) throw new Error(body.error ?? `request failed: ${res.status}`)
      setSignedOut(false)
      setState(body)
    } catch (e) {
      setSignedOut(true)
      setState(loadLocalState(SECTION))
      setError(e instanceof Error ? e.message : 'progress unavailable')
    }
  }, [])

  useEffect(() => {
    const frame = requestAnimationFrame(() => void load())
    return () => cancelAnimationFrame(frame)
  }, [load])

  const post = useCallback(
    async (payload: Record<string, unknown>) => {
      if (signedOut) {
        setState(applyLocalAction(SECTION, payload))
        return
      }
      try {
        const res = await fetch('/api/state', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ section: SECTION, ...payload }),
        })
        if (!res.ok) {
          const body = (await res.json().catch(() => ({}))) as {
            error?: string
          }
          setError(body.error ?? `save failed: ${res.status}`)
          return
        }
        await load()
      } catch {
        setError('save failed: network error — change not saved')
      }
    },
    [load, signedOut],
  )

  return { state, signedOut, error, post }
}

function SyncNote({ ctx }: { ctx: MathStateCtx }) {
  if (ctx.error) {
    return (
      <p className="math-alert" role="alert">
        Sync unavailable ({ctx.error}) — progress is kept in this browser
        for now.
      </p>
    )
  }
  if (!ctx.state) return null
  return (
    <p className="math-meta">
      {ctx.signedOut
        ? 'Progress saves in this browser signed out. Sign in to sync it across devices.'
        : 'Progress syncs to your account.'}
    </p>
  )
}

/** Completed-unit count for a set of unit ids (hub/section). */
export function MathProgressSummary({ unitIds }: { unitIds: string[] }) {
  const ctx = useMathState()
  if (!ctx.state) return null
  const done = new Set(
    ctx.state.topics
      .filter((t) => t.status === 'complete')
      .map((t) => t.topic_id),
  )
  const completed = unitIds.filter((id) => done.has(id)).length
  if (completed === 0) return null
  return (
    <p className="math-meta" role="status">
      {completed} of {unitIds.length} units complete
      {ctx.signedOut ? ' (saved in this browser)' : ''}.
    </p>
  )
}

export function MathUnitStatus({ unitId }: { unitId: string }) {
  const ctx = useMathState()
  const status = ctx.state?.topics.find((t) => t.topic_id === unitId)?.status
  return (
    <div className="math-unit-status">
      <SyncNote ctx={ctx} />
      <div className="math-actions" role="group" aria-label="Unit progress">
        <button
          type="button"
          className={status === 'in-progress' ? 'math-button' : 'math-button math-button-ghost'}
          aria-pressed={status === 'in-progress'}
          onClick={() =>
            void ctx.post({
              type: 'setTopic',
              topicId: unitId,
              status: status === 'in-progress' ? 'not-started' : 'in-progress',
            })
          }
        >
          In progress
        </button>
        <button
          type="button"
          className={status === 'complete' ? 'math-button' : 'math-button math-button-ghost'}
          aria-pressed={status === 'complete'}
          onClick={() =>
            void ctx.post({
              type: 'setTopic',
              topicId: unitId,
              status: status === 'complete' ? 'not-started' : 'complete',
            })
          }
        >
          {status === 'complete' ? 'Complete ✓' : 'Mark complete'}
        </button>
      </div>
    </div>
  )
}

export interface RenderedCard {
  frontHtml: string
  backHtml: string
  sourceHtml: string
}

export function MathCards({
  unitId,
  cards,
}: {
  unitId: string
  cards: RenderedCard[]
}) {
  const ctx = useMathState()
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const card = cards[index]
  const graded = new Set(ctx.state?.cards.map((c) => c.card_id) ?? [])
  const grade = (known: boolean) => {
    void ctx.post({
      type: 'gradeCard',
      cardId: `${unitId}:${index}`,
      ease: known ? 2.6 : 1.8,
      intervalDays: known ? 3 : 0,
      repetitions: known ? 1 : 0,
      dueAt: new Date(
        Date.now() + (known ? 3 : 0) * 24 * 60 * 60 * 1000,
      ).toISOString(),
    })
    setFlipped(false)
    setIndex((i) => Math.min(cards.length - 1, i + 1))
  }
  return (
    <div className="math-cards">
      <p className="math-meta">
        Card {index + 1} of {cards.length}
        {graded.size ? ` · ${graded.size} graded in this unit` : ''}
      </p>
      <button
        type="button"
        className="math-flashcard"
        aria-label={flipped ? 'Flashcard back; activate to flip to front' : 'Flashcard front; activate to reveal back'}
        onClick={() => setFlipped((f) => !f)}
      >
        <span
          dangerouslySetInnerHTML={{
            __html: flipped ? card.backHtml : card.frontHtml,
          }}
        />
        <span className="math-meta">{flipped ? 'Back — tap to flip' : 'Tap to reveal'}</span>
      </button>
      <p
        className="math-meta"
        dangerouslySetInnerHTML={{ __html: card.sourceHtml }}
      />
      <div className="math-actions">
        <button
          type="button"
          className="math-button math-button-ghost"
          disabled={index === 0}
          onClick={() => {
            setFlipped(false)
            setIndex((i) => Math.max(0, i - 1))
          }}
        >
          Previous
        </button>
        <button
          type="button"
          className="math-button math-button-ghost"
          onClick={() => grade(false)}
        >
          Still learning
        </button>
        <button type="button" className="math-button" onClick={() => grade(true)}>
          I know this
        </button>
        <button
          type="button"
          className="math-button math-button-ghost"
          disabled={index >= cards.length - 1}
          onClick={() => {
            setFlipped(false)
            setIndex((i) => Math.min(cards.length - 1, i + 1))
          }}
        >
          Next
        </button>
      </div>
    </div>
  )
}

export interface RenderedQuizItem {
  qHtml: string
  optionsHtml: string[]
  answer: number
  explanationHtml: string
  sourceHtml: string
}

interface QuizDraft {
  answers: Array<number | null>
  submitted: boolean
  recorded: boolean
}

export function MathQuiz({
  sectionId,
  unitId,
  items,
}: {
  sectionId: string
  unitId: string
  items: RenderedQuizItem[]
}) {
  const ctx = useMathState()
  const storageKey = `math:quiz:${sectionId}:${unitId}`
  const [draft, setDraft] = useState<QuizDraft>({
    answers: items.map(() => null),
    submitted: false,
    recorded: false,
  })
  const [restored, setRestored] = useState(false)

  // Restore in-progress answers so refresh/Back keeps quiz state.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey)
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<QuizDraft>
        if (Array.isArray(parsed.answers)) {
          setDraft({
            answers: items.map((_, i) =>
              typeof parsed.answers?.[i] === 'number'
                ? (parsed.answers[i] as number)
                : null,
            ),
            submitted: Boolean(parsed.submitted),
            recorded: Boolean(parsed.recorded),
          })
        }
      }
    } catch {
      // Corrupt draft: start fresh.
    }
    setRestored(true)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storageKey])

  const save = (next: QuizDraft) => {
    setDraft(next)
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next))
    } catch {
      // Storage blocked: quiz still works for this view.
    }
  }

  const score = items.reduce(
    (sum, item, i) => sum + (draft.answers[i] === item.answer ? 1 : 0),
    0,
  )
  const answered = draft.answers.filter((a) => a !== null).length

  const submit = () => {
    const next = { ...draft, submitted: true, recorded: true }
    save(next)
    if (!draft.recorded) {
      void ctx.post({
        type: 'recordQuiz',
        scope: `${sectionId}:${unitId}`,
        score,
        total: items.length,
      })
    }
  }

  return (
    <div className="math-quiz">
      <p className="math-meta">
        {answered} of {items.length} answered
        {draft.submitted ? ` · score ${score}/${items.length}` : ''}
        {restored && answered > 0 && !draft.submitted
          ? ' · restored from this browser'
          : ''}
      </p>
      {items.map((item, i) => (
        <fieldset key={i} className="math-quiz-item">
          <legend>
            <span dangerouslySetInnerHTML={{ __html: item.qHtml }} />
          </legend>
          {item.optionsHtml.map((optionHtml, j) => {
            const chosen = draft.answers[i] === j
            const correct = item.answer === j
            return (
              <label
                key={j}
                className={
                  draft.submitted && correct
                    ? 'math-quiz-option math-quiz-correct'
                    : draft.submitted && chosen
                      ? 'math-quiz-option math-quiz-wrong'
                      : 'math-quiz-option'
                }
              >
                <input
                  type="radio"
                  name={`${unitId}-quiz-${i}`}
                  checked={chosen}
                  disabled={draft.submitted}
                  onChange={() => {
                    const answers = [...draft.answers]
                    answers[i] = j
                    save({ ...draft, answers })
                  }}
                />
                <span dangerouslySetInnerHTML={{ __html: optionHtml }} />
                {draft.submitted && correct ? <span aria-hidden="true"> ✓</span> : null}
                {draft.submitted && chosen && !correct ? (
                  <span aria-hidden="true"> ✗</span>
                ) : null}
              </label>
            )
          })}
          {draft.submitted ? (
            <p className="math-quiz-explanation">
              <span dangerouslySetInnerHTML={{ __html: item.explanationHtml }} />{' '}
              <span
                className="math-meta"
                dangerouslySetInnerHTML={{ __html: item.sourceHtml }}
              />
            </p>
          ) : null}
        </fieldset>
      ))}
      <div className="math-actions">
        {!draft.submitted ? (
          <button
            type="button"
            className="math-button"
            disabled={answered < items.length}
            onClick={submit}
          >
            Submit quiz
          </button>
        ) : (
          <button
            type="button"
            className="math-button math-button-ghost"
            onClick={() =>
              save({
                answers: items.map(() => null),
                submitted: false,
                recorded: false,
              })
            }
          >
            Retake quiz
          </button>
        )}
      </div>
    </div>
  )
}

export interface RenderedPracticeItem {
  kind: string
  promptHtml: string
  rubricHtml: string[]
  solutionHtml: string
  sourceHtml: string
}

export function MathPractice({
  unitId,
  items,
}: {
  unitId: string
  items: RenderedPracticeItem[]
}) {
  const ctx = useMathState()
  const [revealed, setRevealed] = useState<Record<number, 'rubric' | 'solution'>>({})
  const [ratings, setRatings] = useState<Record<number, number>>({})
  return (
    <div className="math-practice">
      <p className="math-meta">
        Work each problem first, then check yourself against the rubric and
        model solution. Self-judged — no automated grading.
      </p>
      {items.map((item, i) => (
        <article key={i} className="math-practice-item">
          <p className="math-eyebrow">
            {item.kind} · problem {i + 1}
          </p>
          <p dangerouslySetInnerHTML={{ __html: item.promptHtml }} />
          <div className="math-actions">
            <button
              type="button"
              className="math-button math-button-ghost"
              aria-expanded={Boolean(revealed[i])}
              onClick={() =>
                setRevealed((r) => ({ ...r, [i]: r[i] ? r[i] : 'rubric' }))
              }
            >
              Show rubric
            </button>
            {revealed[i] ? (
              <button
                type="button"
                className="math-button math-button-ghost"
                aria-expanded={revealed[i] === 'solution'}
                onClick={() =>
                  setRevealed((r) => ({ ...r, [i]: 'solution' }))
                }
              >
                Show model solution
              </button>
            ) : null}
          </div>
          {revealed[i] ? (
            <>
              <h4>Rubric</h4>
              <ul>
                {item.rubricHtml.map((html, j) => (
                  <li key={j} dangerouslySetInnerHTML={{ __html: html }} />
                ))}
              </ul>
            </>
          ) : null}
          {revealed[i] === 'solution' ? (
            <>
              <h4>Model solution</h4>
              <div
                className="math-solution"
                dangerouslySetInnerHTML={{ __html: item.solutionHtml }}
              />
              <p
                className="math-meta"
                dangerouslySetInnerHTML={{ __html: item.sourceHtml }}
              />
              <div
                className="math-actions"
                role="group"
                aria-label={`Self-rating for problem ${i + 1}`}
              >
                <span className="math-meta">Self-rating:</span>
                {[1, 2, 3, 4, 5].map((rating) => (
                  <button
                    key={rating}
                    type="button"
                    className={
                      ratings[i] === rating
                        ? 'math-button'
                        : 'math-button math-button-ghost'
                    }
                    aria-pressed={ratings[i] === rating}
                    onClick={() => {
                      setRatings((r) => ({ ...r, [i]: rating }))
                      void ctx.post({
                        type: 'savePractice',
                        questionId: `${unitId}:${i}`,
                        rating,
                        durationSec: 0,
                      })
                    }}
                  >
                    {rating}
                  </button>
                ))}
              </div>
            </>
          ) : null}
        </article>
      ))}
    </div>
  )
}
