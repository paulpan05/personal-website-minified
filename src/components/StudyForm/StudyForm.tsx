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
 *
 * Extensions (UI convergence): SrsDeck is the SM-2 session deck
 * (Again/Hard/Good/Easy through gradeCardSm2) for surfaces with
 * saved card rows; FlashcardDeck stays the simple Again/Known deck
 * (initialIndex/onIndexChange resume a synced deck position).
 * QuizPanel adds a deterministic shuffleSeed, allowChange, a
 * storage adapter (storageKey remains the localStorage sugar), and
 * finishedActions. PracticePanel takes ReactNode rubric criteria
 * (optionally staged behind a reveal), an extras slot, a
 * structured/descriptive checker, onSave, and an opt-in 1–5
 * self-rating. All pre-existing props keep their exact meaning
 * and defaults.
 */
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { onTabListKeyDown } from '@/components/Study/tablist'
import {
  gradeCardSm2,
  shuffled,
  type Sm2Grade,
} from '@/lib/study/polish-logic'

export type { Sm2Grade }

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
  initialIndex = 0,
  onIndexChange,
}: {
  cards: SharedCard[]
  onGrade?: (index: number, known: boolean) => void
  heading?: string
  /** Resume position (e.g. a synced cards.index setting); clamped. */
  initialIndex?: number
  /** Fires on every position change, grading advance included. */
  onIndexChange?: (index: number) => void
}) {
  const [index, setIndex] = useState(() =>
    Math.max(0, Math.min(cards.length - 1, Math.trunc(initialIndex) || 0)),
  )
  const [revealed, setRevealed] = useState(false)
  const card = cards[index]
  if (!card) return null
  const go = (next: number) => {
    const clamped = Math.max(0, Math.min(cards.length - 1, next))
    setRevealed(false)
    setIndex(clamped)
    if (clamped !== index) onIndexChange?.(clamped)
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

/* ------------------------- SM-2 session deck ------------------------- */

/** SM-2 quality, Study button mapping: Again 0, Hard 3, Good 4, Easy 5. */
export type SrsQuality = 0 | 3 | 4 | 5

export interface SrsCard extends SharedCard {
  id: string
  /** Meta appended to the position line (unit link, source, …). */
  meta?: ReactNode
}

/**
 * A saved card row as surfaces hold it: DB shape (snake_case) or the
 * gradeCard payload shape (camelCase) — both normalize the same.
 */
export interface SrsRow {
  ease: number
  interval_days?: number
  intervalDays?: number
  repetitions: number
  due_at?: string
  dueAt?: string
}

export interface NormalizedSrsRow {
  card_id: string
  ease: number
  interval_days: number
  repetitions: number
  due_at: string
}

export function normalizeSrsRow(
  cardId: string,
  row: SrsRow | null | undefined,
): NormalizedSrsRow | null {
  if (!row) return null
  return {
    card_id: cardId,
    ease: row.ease,
    interval_days: row.interval_days ?? row.intervalDays ?? 0,
    repetitions: row.repetitions,
    due_at: row.due_at ?? row.dueAt ?? '',
  }
}

export interface SrsGrade {
  card: SrsCard
  quality: SrsQuality
  /** Row the grade was computed from; null for a brand-new card. */
  previous: NormalizedSrsRow | null
  /** SM-2 result: ease / intervalDays / repetitions / dueAt. */
  next: Sm2Grade
  /** True when the card had no saved row (daily-cap accounting). */
  wasNew: boolean
}

export interface SrsFinishedContext {
  /** Restart the snapshotted session (grades keep latest SM-2 rows). */
  restart: () => void
  reviewed: number
}

const SRS_GRADES: { quality: SrsQuality; label: string; className: string }[] = [
  { quality: 0, label: 'Again', className: 'sf-pill sf-pill-again' },
  { quality: 3, label: 'Hard', className: 'sf-pill' },
  { quality: 4, label: 'Good', className: 'sf-pill' },
  { quality: 5, label: 'Easy', className: 'sf-pill sf-pill-easy' },
]

/**
 * SM-2 card session, one control set: Reveal answer (primary pill),
 * then Again / Hard / Good / Easy grade pills. The session list is
 * snapshotted on mount — parents remount (key) to start a fresh
 * session, so optimistic grading never reshuffles the queue under
 * the student. Again requeues at the end of the session and grades
 * from its just-computed row, never the stale snapshot. Progression
 * reads the saved row via `getRow`; `onGrade` receives the computed
 * SM-2 result and the surface owns the gradeCard payload (and any
 * introduced-today counting, via `wasNew`).
 *
 * `finishedActions` as a function replaces the default Review-again
 * control (it receives `restart`); as a node it is appended after it.
 */
export function SrsDeck({
  cards,
  getRow,
  onGrade,
  heading = 'Flashcards',
  empty,
  finishedActions,
  cardMeta,
  keyboard = false,
  now = Date.now,
}: {
  cards: SrsCard[]
  getRow?: (card: SrsCard) => SrsRow | null | undefined
  onGrade?: (grade: SrsGrade) => void
  /** Null hides the heading (route pages carry their own h1). */
  heading?: ReactNode | null
  /** Rendered instead of the deck when the snapshot is empty. */
  empty?: ReactNode
  finishedActions?: ReactNode | ((ctx: SrsFinishedContext) => ReactNode)
  /** Meta line above each card; receives the position label. */
  cardMeta?: (card: SrsCard, position: string) => ReactNode
  /** Opt-in Study keyboard flow: Space reveal, 1–4 grade. */
  keyboard?: boolean
  now?: () => number
}) {
  const [initial] = useState<SrsCard[]>(() => cards)
  const [session, setSession] = useState<SrsCard[]>(() => initial)
  const [total, setTotal] = useState(() => initial.length)
  const [doneCount, setDoneCount] = useState(0)
  const [revealed, setRevealed] = useState(false)
  // Cards graded this session, with their latest SM-2 row: a
  // requeued Again card (or a restart) must grade from its
  // just-saved row, not the stale snapshot in getRow.
  const gradedRows = useRef(new Map<string, NormalizedSrsRow>())
  const card = session[0]

  const grade = (quality: SrsQuality) => {
    if (!card) return
    const previous =
      gradedRows.current.get(card.id) ?? normalizeSrsRow(card.id, getRow?.(card))
    const next = gradeCardSm2(previous, quality, now())
    gradedRows.current.set(card.id, {
      card_id: card.id,
      ease: next.ease,
      interval_days: next.intervalDays,
      repetitions: next.repetitions,
      due_at: next.dueAt,
    })
    onGrade?.({ card, quality, previous, next, wasNew: !previous })
    setRevealed(false)
    setSession((prev) => {
      const rest = prev.slice(1)
      return quality === 0 ? [...rest, card] : rest
    })
    if (quality === 0) setTotal((n) => n + 1)
    else setDoneCount((n) => n + 1)
  }

  const restart = () => {
    setSession(initial)
    setTotal(initial.length)
    setDoneCount(0)
    setRevealed(false)
  }

  useEffect(() => {
    if (!keyboard || !card) return
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      )
        return
      if (e.code === 'Space' && !revealed) {
        e.preventDefault()
        setRevealed(true)
      } else if (revealed && ['1', '2', '3', '4'].includes(e.key)) {
        grade(SRS_GRADES[Number(e.key) - 1].quality)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // grade closes over the current card; rebind per card/reveal.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [keyboard, card?.id, revealed, session, getRow, onGrade, now])

  if (initial.length === 0) return <>{empty ?? null}</>
  if (!card) {
    return (
      <section aria-label="Flashcards" data-card-id="end">
        {heading !== null ? <h2>{heading}</h2> : null}
        <p className="sf-meta">Deck complete</p>
        <p role="status">{doneCount} cards reviewed</p>
        <div className="sf-controls">
          {typeof finishedActions === 'function' ? (
            finishedActions({ restart, reviewed: doneCount })
          ) : (
            <>
              <button type="button" className="sf-pill sf-pill-primary" onClick={restart}>
                Review again
              </button>
              {finishedActions}
            </>
          )}
        </div>
      </section>
    )
  }
  const position = `Card ${doneCount + 1} of ${total}`
  return (
    <section aria-label="Flashcards" data-card-id={card.id}>
      {heading !== null ? <h2>{heading}</h2> : null}
      <p className="sf-meta" role="status">
        {cardMeta ? (
          cardMeta(card, position)
        ) : (
          <>
            {position}
            {card.meta ? <> · {card.meta}</> : null}
          </>
        )}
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
      {revealed ? (
        <div className="sf-controls">
          {SRS_GRADES.map((g) => (
            <button
              key={g.quality}
              type="button"
              className={g.className}
              onClick={() => grade(g.quality)}
            >
              {g.label}
            </button>
          ))}
        </div>
      ) : null}
    </section>
  )
}

/* ------------------------------- Quiz ------------------------------- */

export interface SharedQuizQuestion {
  /** Stable id: data-quiz-id + per-question option shuffle seed. */
  id?: string
  question: ReactNode
  options: ReactNode[]
  answer: number
  why?: ReactNode
  footer?: ReactNode
}

export interface DisplayedQuizQuestion {
  question: SharedQuizQuestion
  /** Index into the caller's questions array. */
  originalIndex: number
  /** Original option index for each displayed option. */
  optionOrder: number[]
  /** Displayed index of the correct option. */
  answer: number
}

/**
 * Display order for a quiz: identity without a seed; with
 * `shuffleSeed`, deterministic shuffle of question order and each
 * question's options (same seeded shuffle as Study's shuffleQuiz).
 * Answers are always recorded against original question/option
 * indices, so a session stays meaningful across seeds.
 */
export function orderQuizQuestions(
  questions: readonly SharedQuizQuestion[],
  shuffleSeed?: string,
): DisplayedQuizQuestion[] {
  const indices = questions.map((_, i) => i)
  const order = shuffleSeed ? shuffled(indices, `${shuffleSeed}:questions`) : indices
  return order.map((originalIndex) => {
    const question = questions[originalIndex]
    const optionIndices = question.options.map((_, i) => i)
    const optionOrder = shuffleSeed
      ? shuffled(
          optionIndices,
          `${shuffleSeed}:options:${question.id ?? originalIndex}`,
        )
      : optionIndices
    return {
      question,
      originalIndex,
      optionOrder,
      answer: optionOrder.indexOf(question.answer),
    }
  })
}

export interface QuizSessionState {
  /** Picked original option index per original question; null = open. */
  answers: (number | null)[]
  /** Displayed position; questions.length = finished. */
  position: number
  recorded: boolean
  seed?: string
}

/**
 * Parse a persisted session. Accepts the current
 * {answers, position, recorded, seed?} shape and legacy variants:
 * missing position (resume at first unanswered), missing recorded,
 * and short/sparse answers (padded with null). Answers longer than
 * the question set are rejected — the set changed under the session.
 */
export function parseQuizSession(
  raw: string | null | undefined,
  total: number,
): QuizSessionState | null {
  if (!raw) return null
  try {
    const saved = JSON.parse(raw) as {
      answers?: unknown
      position?: unknown
      recorded?: unknown
      seed?: unknown
    } | null
    if (!saved || !Array.isArray(saved.answers) || saved.answers.length > total)
      return null
    const rawAnswers: unknown[] = saved.answers
    const answers: (number | null)[] = Array.from({ length: total }, (_, i) => {
      const a = rawAnswers[i]
      return typeof a === 'number' && Number.isInteger(a) && a >= 0 ? a : null
    })
    const firstOpen = answers.findIndex((a) => a === null)
    const position =
      typeof saved.position === 'number' && Number.isFinite(saved.position)
        ? Math.max(0, Math.min(Math.trunc(saved.position), total))
        : firstOpen === -1
          ? total
          : firstOpen
    return {
      answers,
      position,
      recorded: Boolean(saved.recorded),
      ...(typeof saved.seed === 'string' ? { seed: saved.seed } : {}),
    }
  } catch {
    return null
  }
}

export function serializeQuizSession(state: QuizSessionState): string {
  return JSON.stringify({
    answers: state.answers,
    position: state.position,
    recorded: state.recorded,
    ...(state.seed !== undefined ? { seed: state.seed } : {}),
  })
}

/**
 * Session storage adapter: raw-string load/save so a surface can
 * keep its own key, backend (localStorage, settings row, …), and
 * legacy shape — QuizPanel parses leniently (parseQuizSession).
 * Takes precedence over `storageKey`. Restore happens once on
 * mount; remount (key) per quiz.
 */
export interface QuizStorageAdapter {
  load: () => string | null | Promise<string | null>
  save: (value: string) => void | Promise<void>
  clear?: () => void | Promise<void>
}

export interface QuizFinishedContext {
  score: number
  total: number
  /** Answers by original question index (original option indices). */
  answers: (number | null)[]
  retake: () => void
}

/**
 * Quiz, one control set (Study form): one question at a time,
 * option buttons with correct/wrong semantic states, immediate
 * feedback, Next question / Finish quiz, score + Retake quiz.
 * Session persists under `storageKey` (or the `storage` adapter) as
 * {answers, position, recorded} — a superset of the legacy
 * {answers, recorded} shape, so existing FaithTech/Life sessions
 * restore. onComplete fires once when the last question is
 * finished (including a restored finished-but-unrecorded session);
 * the surface owns the recordQuiz payload.
 *
 * `shuffleSeed` deterministically shuffles questions + options;
 * answers stay original-indexed. `allowChange` lets the student
 * change a pick (feedback updates) before advancing. Retake keeps
 * the seed — bump it in `onRetake` for a reshuffled retake.
 * `finishedActions` as a function replaces the Retake control (it
 * receives `retake`); as a node it is appended after it.
 */
export function QuizPanel({
  questions,
  storageKey,
  storage,
  shuffleSeed,
  allowChange = false,
  onComplete,
  onRetake,
  finishedActions,
  heading = 'Quiz',
}: {
  questions: SharedQuizQuestion[]
  storageKey?: string
  storage?: QuizStorageAdapter
  shuffleSeed?: string
  allowChange?: boolean
  onComplete?: (score: number, total: number) => void
  onRetake?: () => void
  finishedActions?: ReactNode | ((ctx: QuizFinishedContext) => ReactNode)
  /** Null hides the heading (route pages carry their own h1). */
  heading?: ReactNode | null
}) {
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null))
  const [position, setPosition] = useState(0)
  const [recorded, setRecorded] = useState(false)
  const [restored, setRestored] = useState(false)
  const interactedRef = useRef(false)
  const storageRef = useRef(storage)
  useEffect(() => {
    storageRef.current = storage
  }, [storage])

  const displayed = useMemo(
    () => orderQuizQuestions(questions, shuffleSeed),
    [questions, shuffleSeed],
  )
  const score = answers.filter((a, i) => a === questions[i]?.answer).length
  const finished = position >= questions.length

  const persist = (nextAnswers: (number | null)[], nextPosition: number, nextRecorded: boolean) => {
    const value = serializeQuizSession({
      answers: nextAnswers,
      position: nextPosition,
      recorded: nextRecorded,
      ...(shuffleSeed !== undefined ? { seed: shuffleSeed } : {}),
    })
    const adapter = storageRef.current
    if (adapter) {
      try {
        void Promise.resolve(adapter.save(value)).catch(() => {
          /* storage blocked: session lives in memory */
        })
      } catch {
        /* storage blocked: session lives in memory */
      }
      return
    }
    if (!storageKey) return
    try {
      window.localStorage.setItem(storageKey, value)
    } catch {
      /* storage blocked: session lives in memory */
    }
  }

  useEffect(() => {
    let cancelled = false
    const restore = async () => {
      let raw: string | null = null
      try {
        raw = storageRef.current
          ? await storageRef.current.load()
          : storageKey
            ? window.localStorage.getItem(storageKey)
            : null
      } catch {
        raw = null
      }
      if (cancelled) return
      const saved = parseQuizSession(raw, questions.length)
      // An async adapter must not clobber answers already picked.
      if (saved && !interactedRef.current) {
        setAnswers(saved.answers)
        setPosition(saved.position)
        setRecorded(saved.recorded)
      }
      setRestored(true)
    }
    void restore()
    return () => {
      cancelled = true
    }
    // Restore once on mount; remount (key) per quiz.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // A session restored already-finished but unrecorded (legacy
  // shapes carry no recorded flag) records exactly once here; the
  // normal advance path sets recorded before finishing, so this
  // never double-fires.
  useEffect(() => {
    if (!restored || !finished || recorded || !onComplete) return
    if (answers.some((a) => a === null)) return
    onComplete(score, questions.length)
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time completion record
    setRecorded(true)
    persist(answers, position, true)
    // persist/score close over the finished state being recorded.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [restored, finished, recorded, onComplete])

  if (questions.length === 0) return null

  const retake = () => {
    interactedRef.current = true
    const fresh = questions.map(() => null)
    setAnswers(fresh)
    setPosition(0)
    setRecorded(false)
    persist(fresh, 0, false)
    onRetake?.()
  }

  if (finished) {
    return (
      <section aria-label="Quiz">
        {heading !== null ? <h2>{heading}</h2> : null}
        <p role="status">
          Score: {score} of {questions.length}
        </p>
        <div className="sf-controls">
          {typeof finishedActions === 'function' ? (
            // retake is an event callback, not a ref read during render.
            // eslint-disable-next-line react-hooks/refs
            finishedActions({ score, total: questions.length, answers: [...answers], retake })
          ) : (
            <>
              <button type="button" className="sf-pill sf-pill-primary" onClick={retake}>
                Retake quiz
              </button>
              {finishedActions}
            </>
          )}
        </div>
      </section>
    )
  }

  const current = displayed[position]
  const q = current.question
  const pickedOriginal = answers[current.originalIndex]
  const picked =
    pickedOriginal === null ? null : current.optionOrder.indexOf(pickedOriginal)
  const choose = (displayedOi: number) => {
    if (picked !== null && !allowChange) return
    interactedRef.current = true
    const next = answers.map((a, i) =>
      i === current.originalIndex ? current.optionOrder[displayedOi] : a,
    )
    setAnswers(next)
    persist(next, position, recorded)
  }
  const advance = () => {
    interactedRef.current = true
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
    <section aria-label="Quiz" data-quiz-id={q.id}>
      {heading !== null ? <h2>{heading}</h2> : null}
      <p className="sf-meta" role="status">
        Question {position + 1} of {questions.length}
      </p>
      <div className="sf-quiz">
        <p className="sf-quiz-question">
          <strong>{q.question}</strong>
        </p>
        <div className="sf-quiz-options">
          {current.optionOrder.map((originalOi, oi) => (
            <button
              key={oi}
              type="button"
              disabled={picked !== null && !allowChange}
              aria-pressed={picked === oi}
              className={`sf-pill sf-quiz-option${
                picked !== null && oi === current.answer
                  ? ' sf-option-correct'
                  : picked === oi
                    ? ' sf-option-wrong'
                    : ''
              }`}
              onClick={() => choose(oi)}
            >
              {q.options[originalOi]}
            </button>
          ))}
        </div>
        {picked !== null ? (
          <>
            <p
              className={`sf-feedback ${picked === current.answer ? 'sf-feedback-correct' : 'sf-feedback-wrong'}`}
              role="status"
            >
              {picked === current.answer ? 'Correct. ' : 'Not quite. '}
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

/* ----------------------------- Practice ----------------------------- */

/**
 * Deterministic checker for a practice attempt. Numeric: the whole
 * attempt (commas and a trailing unit stripped) must parse within
 * tolerance. Text: normalized (case/whitespace) match against any
 * expected string. Custom: surface logic. Ratings default to the
 * Earth/Geography convention, correct 5 / incorrect 2.
 */
export type PracticeCheckerSpec =
  | {
      type: 'numeric'
      expected: number
      tolerance?: number
      unit?: string
      hint?: ReactNode
      correctRating?: number
      incorrectRating?: number
    }
  | {
      type: 'text'
      expected: string | string[]
      hint?: ReactNode
      correctRating?: number
      incorrectRating?: number
    }
  | {
      type: 'custom'
      check: (
        attempt: string,
      ) => boolean | { ok: boolean; message?: ReactNode; rating?: number }
      hint?: ReactNode
      correctRating?: number
      incorrectRating?: number
    }

export interface PracticeCheckResult {
  ok: boolean
  rating: number
  message?: ReactNode
}

export function checkPracticeAttempt(
  spec: PracticeCheckerSpec,
  attempt: string,
): PracticeCheckResult {
  const correctRating = spec.correctRating ?? 5
  const incorrectRating = spec.incorrectRating ?? 2
  const verdict = (ok: boolean, message?: ReactNode): PracticeCheckResult => ({
    ok,
    rating: ok ? correctRating : incorrectRating,
    ...(message !== undefined ? { message } : {}),
  })
  if (spec.type === 'numeric') {
    let text = attempt.replace(/,/g, '').trim()
    if (spec.unit && text.toLowerCase().endsWith(spec.unit.toLowerCase()))
      text = text.slice(0, -spec.unit.length).trim()
    const value = Number(text)
    return verdict(
      text !== '' &&
        Number.isFinite(value) &&
        Math.abs(value - spec.expected) <= (spec.tolerance ?? 0),
    )
  }
  if (spec.type === 'text') {
    const norm = (s: string) => s.trim().toLowerCase().replace(/\s+/g, ' ')
    const expected = Array.isArray(spec.expected) ? spec.expected : [spec.expected]
    return verdict(expected.some((e) => norm(attempt) === norm(e)))
  }
  try {
    const result = spec.check(attempt)
    if (typeof result === 'boolean') return verdict(result)
    return {
      ok: result.ok,
      rating: result.rating ?? (result.ok ? correctRating : incorrectRating),
      ...(result.message !== undefined ? { message: result.message } : {}),
    }
  } catch {
    return verdict(false, 'The checker could not evaluate this attempt.')
  }
}

export interface PracticeSaveState {
  attempt: string
  checked: boolean[]
  checkedCount: number
  /** Self-rating, or the checker's rating after a check; null if none. */
  rating: number | null
  revealed: boolean
  check: PracticeCheckResult | null
}

function isCheckerSpec(
  checker: PracticeCheckerSpec | ReactNode,
): checker is PracticeCheckerSpec {
  return (
    typeof checker === 'object' &&
    checker !== null &&
    'type' in checker &&
    ((checker as PracticeCheckerSpec).type === 'numeric' ||
      (checker as PracticeCheckerSpec).type === 'text' ||
      (checker as PracticeCheckerSpec).type === 'custom')
  )
}

/**
 * Practice, one control set: attempt textarea (draft persisted
 * under `storageKey`), self-check rubric checkboxes, Reveal model
 * (primary pill, disabled until an attempt exists). onReveal fires
 * on first reveal with the checked-rubric count; the surface owns
 * the savePractice payload.
 *
 * Extensions: rubric criteria are ReactNode (rendered math, links);
 * `extras` renders between prompt and attempt (materials, safety,
 * code starter); `checker` is either a descriptive node or a
 * PracticeCheckerSpec with a Check answer pill + verdict (onCheck
 * fires with the result; editing the attempt clears the verdict);
 * `onSave` adds a Save attempt pill receiving the full state
 * (return false / throw for a failure notice); `rating` adds the
 * 1–5 self-rating group once the model is revealed or a check has
 * run. Rubric and model are optional for checker-only practice.
 */
export function PracticePanel({
  title,
  heading,
  prompt,
  rubric = [],
  model,
  modelLabel = 'Reveal model answer',
  modelHeading = 'Model answer',
  storageKey,
  onReveal,
  extras,
  checker,
  onCheck,
  onSave,
  saveLabel = 'Save attempt',
  saveDisabled = false,
  rating = false,
  initialRating,
  onRating,
  initialChecked,
  onCheckedChange,
  rubricInitiallyHidden = false,
  revealRequiresAttempt = true,
  modelHideLabel,
}: {
  title?: ReactNode
  /** Null hides the heading (multi-item practice lists carry their own). */
  heading?: ReactNode | null
  prompt: ReactNode
  rubric?: ReactNode[]
  model?: ReactNode
  modelLabel?: string
  modelHeading?: string
  storageKey?: string
  onReveal?: (checkedCount: number) => void
  extras?: ReactNode
  checker?: PracticeCheckerSpec | ReactNode
  onCheck?: (result: PracticeCheckResult & { attempt: string }) => void
  onSave?: (state: PracticeSaveState) => void | boolean | Promise<void | boolean>
  saveLabel?: string
  saveDisabled?: boolean
  rating?: boolean
  initialRating?: number
  onRating?: (rating: number) => void
  initialChecked?: boolean[]
  onCheckedChange?: (checked: boolean[]) => void
  /**
   * Stage the rubric behind an explicit reveal (Earth practice:
   * criteria name expected values, so they must not show before
   * the attempt). Checked state still restores from
   * `initialChecked` and reports through `onCheckedChange`.
   */
  rubricInitiallyHidden?: boolean
  /**
   * False keeps a surface's ungated reveal (Biology: model outline
   * revealable before an attempt, and hideable again) instead of
   * the attempt-gated default. No surface loses a control it had.
   */
  revealRequiresAttempt?: boolean
  /** Hide-toggle label when revealRequiresAttempt is false. */
  modelHideLabel?: string
}) {
  const [attempt, setAttempt] = useState('')
  const [rubricShown, setRubricShown] = useState(!rubricInitiallyHidden)
  const [checked, setChecked] = useState<boolean[]>(() =>
    rubric.map((_, i) => Boolean(initialChecked?.[i])),
  )
  const [revealed, setRevealed] = useState(false)
  const [ratingValue, setRatingValue] = useState<number | null>(initialRating ?? null)
  const [checkResult, setCheckResult] = useState<PracticeCheckResult | null>(null)
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved' | 'failed'>('idle')
  const restoredRef = useRef(false)
  // A checker-supplied rating goes stale when the attempt is edited;
  // a manually picked rating does not.
  const ratingFromCheckerRef = useRef(false)
  const spec = isCheckerSpec(checker) ? checker : null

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

  const runCheck = () => {
    if (!spec) return
    const result = checkPracticeAttempt(spec, attempt)
    setCheckResult(result)
    setRatingValue(result.rating)
    ratingFromCheckerRef.current = true
    setSaveState('idle')
    onCheck?.({ ...result, attempt })
  }

  const save = async () => {
    if (!onSave || saveState === 'saving') return
    setSaveState('saving')
    try {
      const normalizedChecked = rubric.map((_, i) => Boolean(checked[i]))
      const ok = await onSave({
        attempt,
        checked: normalizedChecked,
        checkedCount: normalizedChecked.filter(Boolean).length,
        rating: ratingValue,
        revealed,
        check: checkResult,
      })
      setSaveState(ok === false ? 'failed' : 'saved')
    } catch {
      setSaveState('failed')
    }
  }

  return (
    <section aria-label="Practice">
      {heading !== null ? (
        <h2>
          {heading ??
            (title !== undefined ? <>Practice: {title}</> : 'Practice')}
        </h2>
      ) : null}
      <div>{prompt}</div>
      {extras}
      {checker !== undefined && !spec ? <div>{checker as ReactNode}</div> : null}
      <label className="sf-field">
        Your attempt
        <textarea
          className="sf-textarea"
          rows={8}
          value={attempt}
          onChange={(e) => {
            setAttempt(e.target.value)
            setCheckResult(null)
            if (ratingFromCheckerRef.current) {
              ratingFromCheckerRef.current = false
              setRatingValue(initialRating ?? null)
            }
            setSaveState('idle')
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
      {rubric.length > 0 && !rubricShown ? (
        <div className="sf-controls">
          <button
            type="button"
            className="sf-pill"
            aria-expanded={false}
            onClick={() => setRubricShown(true)}
          >
            Reveal rubric to self-check
          </button>
        </div>
      ) : null}
      {rubric.length > 0 && rubricShown ? (
        <>
          <h3>Self-check rubric</h3>
          {rubric.map((criterion, i) => (
            <label key={i} className="sf-option-row">
              <input
                type="checkbox"
                checked={checked[i] ?? false}
                onChange={() => {
                  const next = rubric.map((_, j) =>
                    j === i ? !(checked[j] ?? false) : (checked[j] ?? false),
                  )
                  setChecked(next)
                  setSaveState('idle')
                  onCheckedChange?.(next)
                }}
              />{' '}
              {criterion}
            </label>
          ))}
        </>
      ) : null}
      <div className="sf-controls">
        {spec ? (
          <button type="button" className="sf-pill" onClick={runCheck}>
            Check answer
          </button>
        ) : null}
        {model !== undefined ? (
          <button
            type="button"
            className="sf-pill sf-pill-primary"
            disabled={revealRequiresAttempt && (!attempt.trim() || revealed)}
            aria-expanded={revealed}
            onClick={() => {
              if (revealed && !revealRequiresAttempt) {
                setRevealed(false)
                return
              }
              setRevealed(true)
              onReveal?.(checked.filter(Boolean).length)
            }}
          >
            {revealed && !revealRequiresAttempt
              ? (modelHideLabel ?? 'Hide model answer')
              : modelLabel}
          </button>
        ) : null}
        {onSave ? (
          <button
            type="button"
            className="sf-pill"
            disabled={saveDisabled || saveState === 'saving'}
            onClick={() => void save()}
          >
            {saveLabel}
          </button>
        ) : null}
      </div>
      {model !== undefined && revealRequiresAttempt && !attempt.trim() ? (
        <p className="sf-meta">Write an attempt first; the model is revealed after you try.</p>
      ) : null}
      {checkResult ? (
        <p
          className={`sf-feedback ${checkResult.ok ? 'sf-feedback-correct' : 'sf-feedback-wrong'}`}
          role="status"
        >
          {checkResult.message ??
            (checkResult.ok
              ? spec?.type === 'numeric'
                ? `Correct — ${spec.expected}${spec.unit ? ` ${spec.unit}` : ''}.`
                : 'Correct.'
              : 'Not yet.')}
          {!checkResult.ok && spec?.hint ? <> {spec.hint}</> : null}
        </p>
      ) : null}
      {saveState === 'saved' ? <p role="status">Attempt saved.</p> : null}
      {saveState === 'failed' ? (
        <p role="alert">Save failed — your attempt is still here; try again.</p>
      ) : null}
      {rating && (revealed || checkResult) ? (
        <div className="sf-controls" role="group" aria-label="Self-rating">
          <span className="sf-meta">Self-rating:</span>
          {[1, 2, 3, 4, 5].map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={ratingValue === value}
              className={ratingValue === value ? 'sf-pill sf-pill-primary' : 'sf-pill'}
              onClick={() => {
                setRatingValue(value)
                ratingFromCheckerRef.current = false
                setSaveState('idle')
                onRating?.(value)
              }}
            >
              {value}
            </button>
          ))}
        </div>
      ) : null}
      {revealed && model !== undefined ? (
        <div className="sf-model">
          <h3>{modelHeading}</h3>
          {model}
        </div>
      ) : null}
    </section>
  )
}
