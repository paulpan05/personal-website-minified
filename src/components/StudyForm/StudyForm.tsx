'use client'

/**
 * Shared Study-form module shell + cards/quiz/practice (UI parity,
 * Jan 2, 2027). ONE control set per activity, pill system matching
 * Study's `.study-page` controls (see src/styles/_study-form.scss,
 * tokens only).
 *
 * Standard (picked: the Study form, not Read/…/Lecture):
 * - Section shell: Today / Learn / Cards / Quiz / Practice
 *   (+ a Reference extra tab where a surface has one, e.g. Economics).
 *   Implemented by StudySection for Study + Economics.
 * - Unit shell: Learn / Cards / Quiz / Practice, where Learn holds
 *   the plain entry, the lecture player, and the reading layer —
 *   lecture inside Learn, never a separate tab. Surfaces whose
 *   cards/quiz/practice are separate routes (History, Physics,
 *   Apologetics) keep their routes and use the same pill controls
 *   for the route links; Literature's legacy Lecture tab is the
 *   named transitional exception until its player moves into Learn.
 *
 * Content APIs are untouched: callers map their own unit records to
 * these props and keep their own progress posting (gradeCard /
 * recordQuiz / savePractice payloads stay surface-owned).
 */
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { onTabListKeyDown } from '@/components/Study/tablist'

export interface ModuleTab<T extends string = string> {
  id: T
  label: ReactNode
}

/** Pill tablist: roving tabindex + arrow keys, Study `.study-tabs` form. */
export function ModuleTabs<T extends string>({
  tabs,
  value,
  onChange,
  ariaLabel,
  idPrefix = 'module',
}: {
  tabs: readonly ModuleTab<T>[]
  value: T
  onChange: (tab: T) => void
  ariaLabel: string
  idPrefix?: string
}) {
  return (
    <div className="sf-tabs" role="tablist" aria-label={ariaLabel} onKeyDown={onTabListKeyDown}>
      {tabs.map((t) => (
        <button
          key={t.id}
          type="button"
          role="tab"
          id={`${idPrefix}-tab-${t.id}`}
          aria-selected={value === t.id}
          aria-controls={`${idPrefix}-panel-${t.id}`}
          tabIndex={value === t.id ? 0 : -1}
          className={value === t.id ? 'sf-pill sf-pill-active' : 'sf-pill'}
          onClick={() => onChange(t.id)}
        >
          {t.label}
        </button>
      ))}
    </div>
  )
}

export function ModulePanel({
  idPrefix = 'module',
  tab,
  children,
}: {
  idPrefix?: string
  tab: string
  children: ReactNode
}) {
  return (
    <div role="tabpanel" id={`${idPrefix}-panel-${tab}`} aria-labelledby={`${idPrefix}-tab-${tab}`}>
      {children}
    </div>
  )
}

export interface SharedCard {
  front: ReactNode
  back: ReactNode
  /** Citation / meta rendered under the revealed back. */
  footer?: ReactNode
}

/**
 * Flashcards, one control set: Reveal answer (primary pill), then
 * Again / Known grade pills, Previous / Next navigation pills.
 * Grading advances; the surface owns the gradeCard payload.
 */
export function FlashcardDeck({
  cards,
  onGrade,
  heading = 'Flashcards',
}: {
  cards: SharedCard[]
  onGrade?: (index: number, known: boolean) => void
  heading?: string
}) {
  const [index, setIndex] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const card = cards[index]
  if (!card) return null
  const go = (next: number) => {
    setRevealed(false)
    setIndex(Math.max(0, Math.min(cards.length - 1, next)))
  }
  const grade = (known: boolean) => {
    onGrade?.(index, known)
    go(index + 1)
  }
  return (
    <section aria-label="Flashcards">
      <h2>{heading}</h2>
      <p className="sf-meta" role="status">
        Card {index + 1} of {cards.length}
      </p>
      <div className="sf-flashcard">
        <p className="sf-card-front">
          <strong>{card.front}</strong>
        </p>
        {revealed ? (
          <>
            <p className="sf-card-back">{card.back}</p>
            {card.footer}
          </>
        ) : (
          <button type="button" className="sf-pill sf-pill-primary" onClick={() => setRevealed(true)}>
            Reveal answer
          </button>
        )}
      </div>
      <div className="sf-controls">
        <button type="button" className="sf-pill" onClick={() => go(index - 1)} disabled={index === 0}>
          Previous
        </button>
        {revealed ? (
          <>
            <button type="button" className="sf-pill sf-pill-again" onClick={() => grade(false)}>
              Again
            </button>
            <button type="button" className="sf-pill sf-pill-easy" onClick={() => grade(true)}>
              Known
            </button>
          </>
        ) : null}
        <button
          type="button"
          className="sf-pill"
          onClick={() => go(index + 1)}
          disabled={index === cards.length - 1}
        >
          Next
        </button>
      </div>
    </section>
  )
}

export interface SharedQuizQuestion {
  question: ReactNode
  options: ReactNode[]
  answer: number
  why?: ReactNode
  footer?: ReactNode
}

/**
 * Quiz, one control set (Study form): one question at a time,
 * option buttons with correct/wrong semantic states, immediate
 * feedback, Next question / Finish quiz, score + Retake quiz.
 * Session persists under `storageKey` as {answers, position,
 * recorded} — a superset of the legacy {answers, recorded} shape,
 * so existing FaithTech/Life sessions restore. onComplete fires
 * once when the last question is finished; the surface owns the
 * recordQuiz payload.
 */
export function QuizPanel({
  questions,
  storageKey,
  onComplete,
  heading = 'Quiz',
}: {
  questions: SharedQuizQuestion[]
  storageKey?: string
  onComplete?: (score: number, total: number) => void
  heading?: string
}) {
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null))
  const [position, setPosition] = useState(0)
  const [recorded, setRecorded] = useState(false)
  const restoredRef = useRef(false)

  useEffect(() => {
    if (restoredRef.current) return
    restoredRef.current = true
    if (!storageKey) return
    try {
      const saved = JSON.parse(window.localStorage.getItem(storageKey) ?? 'null') as {
        answers?: (number | null)[]
        position?: number
        recorded?: boolean
      } | null
      if (saved?.answers?.length === questions.length) {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time restore from browser storage
        setAnswers(saved.answers)
        setRecorded(Boolean(saved.recorded))
        // Legacy sessions have no position: resume at first unanswered.
        const firstOpen = saved.answers.findIndex((a) => a === null)
        setPosition(
          typeof saved.position === 'number'
            ? Math.min(saved.position, questions.length)
            : firstOpen === -1
              ? questions.length
              : firstOpen,
        )
      }
    } catch {
      /* fresh session */
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storageKey])

  const persist = (nextAnswers: (number | null)[], nextPosition: number, nextRecorded: boolean) => {
    if (!storageKey) return
    try {
      window.localStorage.setItem(
        storageKey,
        JSON.stringify({ answers: nextAnswers, position: nextPosition, recorded: nextRecorded }),
      )
    } catch {
      /* storage blocked: session lives in memory */
    }
  }

  const score = answers.filter((a, i) => a === questions[i]?.answer).length
  const finished = position >= questions.length

  if (questions.length === 0) return null

  if (finished) {
    return (
      <section aria-label="Quiz">
        <h2>{heading}</h2>
        <p role="status">
          Score: {score} of {questions.length}
        </p>
        <div className="sf-controls">
          <button
            type="button"
            className="sf-pill sf-pill-primary"
            onClick={() => {
              const fresh = questions.map(() => null)
              setAnswers(fresh)
              setPosition(0)
              setRecorded(false)
              persist(fresh, 0, false)
            }}
          >
            Retake quiz
          </button>
        </div>
      </section>
    )
  }

  const q = questions[position]
  const picked = answers[position]
  const choose = (oi: number) => {
    if (picked !== null) return
    const next = answers.map((a, i) => (i === position ? oi : a))
    setAnswers(next)
    persist(next, position, recorded)
  }
  const advance = () => {
    const nextPosition = position + 1
    if (nextPosition >= questions.length && !recorded) {
      onComplete?.(score, questions.length)
      setRecorded(true)
      persist(answers, nextPosition, true)
    } else {
      persist(answers, nextPosition, recorded)
    }
    setPosition(nextPosition)
  }

  return (
    <section aria-label="Quiz">
      <h2>{heading}</h2>
      <p className="sf-meta" role="status">
        Question {position + 1} of {questions.length}
      </p>
      <div className="sf-quiz">
        <p className="sf-quiz-question">
          <strong>{q.question}</strong>
        </p>
        <div className="sf-quiz-options">
          {q.options.map((option, oi) => (
            <button
              key={oi}
              type="button"
              disabled={picked !== null}
              aria-pressed={picked === oi}
              className={`sf-pill sf-quiz-option${
                picked !== null && oi === q.answer
                  ? ' sf-option-correct'
                  : picked === oi
                    ? ' sf-option-wrong'
                    : ''
              }`}
              onClick={() => choose(oi)}
            >
              {option}
            </button>
          ))}
        </div>
        {picked !== null ? (
          <>
            <p
              className={`sf-feedback ${picked === q.answer ? 'sf-feedback-correct' : 'sf-feedback-wrong'}`}
              role="status"
            >
              {picked === q.answer ? 'Correct. ' : 'Not quite. '}
              {q.why}
            </p>
            {q.footer}
            <div className="sf-controls">
              <button type="button" className="sf-pill sf-pill-primary" onClick={advance}>
                {position === questions.length - 1 ? 'Finish quiz' : 'Next question'}
              </button>
            </div>
          </>
        ) : null}
      </div>
    </section>
  )
}

/**
 * Practice, one control set: attempt textarea (draft persisted
 * under `storageKey`), self-check rubric checkboxes, Reveal model
 * (primary pill, disabled until an attempt exists). onReveal fires
 * on first reveal with the checked-rubric count; the surface owns
 * the savePractice payload.
 */
export function PracticePanel({
  title,
  prompt,
  rubric,
  model,
  modelLabel = 'Reveal model answer',
  modelHeading = 'Model answer',
  storageKey,
  onReveal,
}: {
  title: string
  prompt: ReactNode
  rubric: string[]
  model: ReactNode
  modelLabel?: string
  modelHeading?: string
  storageKey?: string
  onReveal?: (checkedCount: number) => void
}) {
  const [attempt, setAttempt] = useState('')
  const [checked, setChecked] = useState<boolean[]>(() => rubric.map(() => false))
  const [revealed, setRevealed] = useState(false)
  const restoredRef = useRef(false)

  useEffect(() => {
    if (restoredRef.current) return
    restoredRef.current = true
    if (!storageKey) return
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time restore from browser storage
      setAttempt(window.localStorage.getItem(storageKey) ?? '')
    } catch {
      /* fresh draft */
    }
  }, [storageKey])

  return (
    <section aria-label="Practice">
      <h2>Practice: {title}</h2>
      <div>{prompt}</div>
      <label className="sf-field">
        Your attempt
        <textarea
          className="sf-textarea"
          rows={8}
          value={attempt}
          onChange={(e) => {
            setAttempt(e.target.value)
            if (storageKey) {
              try {
                window.localStorage.setItem(storageKey, e.target.value)
              } catch {
                /* storage blocked: draft lives in memory */
              }
            }
          }}
        />
      </label>
      <h3>Self-check rubric</h3>
      {rubric.map((criterion, i) => (
        <label key={i} className="sf-option-row">
          <input
            type="checkbox"
            checked={checked[i] ?? false}
            onChange={() => setChecked(checked.map((c, j) => (j === i ? !c : c)))}
          />{' '}
          {criterion}
        </label>
      ))}
      <div className="sf-controls">
        <button
          type="button"
          className="sf-pill sf-pill-primary"
          disabled={!attempt.trim() || revealed}
          onClick={() => {
            setRevealed(true)
            onReveal?.(checked.filter(Boolean).length)
          }}
        >
          {modelLabel}
        </button>
      </div>
      {!attempt.trim() ? (
        <p className="sf-meta">Write an attempt first; the model is revealed after you try.</p>
      ) : null}
      {revealed ? (
        <div className="sf-model">
          <h3>{modelHeading}</h3>
          {model}
        </div>
      ) : null}
    </section>
  )
}
