'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { LIBRARY_CARDS, LIBRARY_QUIZ } from '../../../content/study/library-assessment'
import type { AssessmentSection } from '@/lib/study/sections'
import type { Flashcard, QuizQuestion } from '@/lib/study/types'
import {
  applyLocalAction,
  loadLocalState,
} from '@/lib/study/local-state'
import { gradeCardSm2 } from '@/lib/study/polish-logic'
import { signedInProbe } from '@/lib/study/session-probe'
import type { SectionState } from '@/components/Study/StudySection'
import { CitationLine } from '@/components/Study/CitationLine'

/**
 * Per-family flashcards + quiz for families×tracks sections
 * (Language Library, GPU Platforms). Progress uses the shared
 * /api/state card/quiz tables under the given assessment section
 * (signed-in) or localStorage (signed-out), same as the System
 * Design / DSA sections.
 *
 * In-progress practice (card position, reveal, quiz selections,
 * checked state) persists locally per section+family+scope and
 * restores on reload (F-02); parents key this component by
 * family+language/platform so state never carries across tracks
 * (F-08). Cards are ordered by saved due date (F-09).
 */

interface PracticeSession {
  cardIdx: number
  revealed: boolean
  answers: Record<string, number>
  quizDone: boolean
}

export default function LibraryAssessment({
  familyId,
  section = 'library',
  allCards = LIBRARY_CARDS,
  allQuiz = LIBRARY_QUIZ,
  scopeLabel = 'library',
  practiceScope = '',
}: {
  familyId: string
  section?: AssessmentSection
  allCards?: Flashcard[]
  allQuiz?: QuizQuestion[]
  scopeLabel?: string
  /** Language/platform the practice is scoped to (state isolation). */
  practiceScope?: string
}) {
  const familyCards = useMemo(
    () => allCards.filter((c) => c.unitId === familyId),
    [allCards, familyId],
  )
  const quiz = useMemo(
    () => allQuiz.filter((q) => q.unitId === familyId),
    [allQuiz, familyId],
  )
  const [state, setState] = useState<SectionState | null>(null)
  const [signedOut, setSignedOut] = useState(false)
  const [cardIdx, setCardIdx] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [quizDone, setQuizDone] = useState(false)
  const sessionKey = `study-session:${section}:practice:${familyId}:${practiceScope}`
  const [restored, setRestored] = useState(false)
  const restoredRef = useRef(false)

  const loadState = useCallback(async () => {
    try {
      if ((await signedInProbe()) === false) {
        setSignedOut(true)
        setState(loadLocalState(section))
        return
      }
      const res = await fetch(`/api/state?section=${section}`)
      if (res.status === 401) {
        setSignedOut(true)
        setState(loadLocalState(section))
        return
      }
      if (res.ok) {
        setSignedOut(false)
        setState((await res.json()) as SectionState)
      }
    } catch {
      setSignedOut(true)
      setState(loadLocalState(section))
    }
  }, [section])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time restore from browser storage
    void loadState()
  }, [loadState])

  // Restore in-progress practice before any save can overwrite it.
  useEffect(() => {
    if (restoredRef.current) return
    restoredRef.current = true
    try {
      const raw = window.localStorage.getItem(sessionKey)
      if (raw) {
        const saved = JSON.parse(raw) as Partial<PracticeSession>
        // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time restore from browser storage
        if (typeof saved.cardIdx === 'number') setCardIdx(saved.cardIdx)
        if (typeof saved.revealed === 'boolean') setRevealed(saved.revealed)
        if (saved.answers && typeof saved.answers === 'object')
          setAnswers(saved.answers)
        if (typeof saved.quizDone === 'boolean') setQuizDone(saved.quizDone)
      }
    } catch {
      // Corrupt session: start fresh.
    }
    setRestored(true)
  }, [sessionKey])

  useEffect(() => {
    if (!restored) return
    try {
      const session: PracticeSession = { cardIdx, revealed, answers, quizDone }
      window.localStorage.setItem(sessionKey, JSON.stringify(session))
    } catch {
      // Storage unavailable: practice still works this visit.
    }
  }, [restored, sessionKey, cardIdx, revealed, answers, quizDone])

  const post = useCallback(
    async (payload: Record<string, unknown>) => {
      if (signedOut) {
        setState(applyLocalAction(section, payload))
        return
      }
      await fetch('/api/state', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ section, ...payload }),
      }).catch(() => undefined)
      await loadState()
    },
    [signedOut, section, loadState],
  )

  // Due-date order: due reviews first (oldest due first), then new
  // cards, then not-yet-due (F-09). Order is stable within a visit
  // because it derives from saved rows, not session state.
  const [visitNow] = useState(() => Date.now())
  const stateLoaded = state !== null
  const cards = useMemo(() => {
    const rows = new Map((state?.cards ?? []).map((c) => [c.card_id, c]))
    const now = visitNow
    const rank = (card: Flashcard) => {
      const row = rows.get(card.id)
      if (!row) return 1
      return new Date(row.due_at).getTime() <= now ? 0 : 2
    }
    return [...familyCards].sort((a, b) => {
      const byRank = rank(a) - rank(b)
      if (byRank !== 0) return byRank
      const dueA = rows.get(a.id)?.due_at ?? ''
      const dueB = rows.get(b.id)?.due_at ?? ''
      return dueA < dueB ? -1 : dueA > dueB ? 1 : 0
    })
    // Re-sort only when the family changes; grading reloads state
    // and must not reshuffle the deck under the learner.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [familyCards, stateLoaded, visitNow])

  if (cards.length === 0 && quiz.length === 0) return null
  const safeIdx = cards.length ? ((cardIdx % cards.length) + cards.length) % cards.length : 0
  const card = cards[safeIdx]
  const gradedIds = new Set((state?.cards ?? []).map((c) => c.card_id))
  const familyGraded = familyCards.filter((c) => gradedIds.has(c.id)).length
  const score = quiz.filter((q) => answers[q.id] === q.correct).length
  const answeredCount = quiz.filter((q) => answers[q.id] !== undefined).length

  const grade = (quality: number) => {
    if (!card) return
    const row = state?.cards.find((c) => c.card_id === card.id) ?? null
    const { ease, intervalDays, repetitions, dueAt } = gradeCardSm2(
      row,
      quality,
      Date.now(),
    )
    void post({
      type: 'gradeCard',
      cardId: card.id,
      ease,
      intervalDays,
      repetitions,
      dueAt,
    })
    setRevealed(false)
    setCardIdx((i) => i + 1)
  }

  return (
    <section aria-label="Practice for this family">
      <h3>Flashcards</h3>
      <p className="study-unit-meta">
        {familyGraded} of {familyCards.length} cards in this family graded
        {' · '}
        {gradedIds.size} of {allCards.length} {scopeLabel} cards graded
        overall
        {signedOut ? ' · saved on this device until you sign in' : ''}
        {' · unfinished practice resumes on this device'}
      </p>
      {card && (
        <div className="study-lib-reference">
          <p className="study-unit-meta" role="status">
            Card {safeIdx + 1} of {cards.length} (due reviews first)
          </p>
          <p>
            <strong>{card.front}</strong>
          </p>
          {revealed ? (
            <>
              <p>{card.back}<CitationLine item={card} /></p>
              <div className="study-lib-picker" role="group" aria-label="Grade">
                <button type="button" className="study-lecture-tier" onClick={() => grade(0)}>
                  Again
                </button>
                <button type="button" className="study-lecture-tier" onClick={() => grade(3)}>
                  Hard
                </button>
                <button type="button" className="study-lecture-tier" onClick={() => grade(4)}>
                  Good
                </button>
                <button type="button" className="study-lecture-tier" onClick={() => grade(5)}>
                  Easy
                </button>
              </div>
            </>
          ) : (
            <button
              type="button"
              className="study-lecture-tier"
              onClick={() => setRevealed(true)}
            >
              Reveal answer
            </button>
          )}{' '}
          <button
            type="button"
            className="study-lecture-tier"
            disabled={cards.length < 2}
            onClick={() => {
              setRevealed(false)
              setCardIdx((i) => i - 1)
            }}
          >
            ← Previous card
          </button>{' '}
          <button
            type="button"
            className="study-lecture-tier"
            disabled={cards.length < 2}
            onClick={() => {
              setRevealed(false)
              setCardIdx((i) => i + 1)
            }}
          >
            Skip card →
          </button>
        </div>
      )}
      <h3>Quiz</h3>
      {quiz.map((q) => (
        <fieldset key={q.id} className="study-lib-reference">
          <legend>{q.question}</legend>
          {q.options.map((opt, i) => (
            <label key={opt} style={{ display: 'block' }}>
              <input
                type="radio"
                name={`${sessionKey}:${q.id}`}
                checked={answers[q.id] === i}
                disabled={quizDone}
                onChange={() => setAnswers((a) => ({ ...a, [q.id]: i }))}
              />{' '}
              {opt}
            </label>
          ))}
          {quizDone && (
            <p className="study-unit-meta">
              {answers[q.id] === q.correct ? 'Correct. ' : 'Not quite. '}
              {q.explanation}<CitationLine item={q} />
            </p>
          )}
        </fieldset>
      ))}
      {quizDone ? (
        <p>
          Score: {score} / {quiz.length}{' '}
          <button
            type="button"
            className="study-lecture-tier"
            onClick={() => {
              setAnswers({})
              setQuizDone(false)
            }}
          >
            Retry quiz
          </button>
        </p>
      ) : (
        <>
          <button
            type="button"
            className="study-lecture-tier"
            disabled={answeredCount < quiz.length}
            aria-describedby="study-check-answers-note"
            onClick={() => {
              setQuizDone(true)
              void post({
                type: 'recordQuiz',
                scope: familyId,
                score,
                total: quiz.length,
              })
            }}
          >
            Check answers
          </button>{' '}
          <span id="study-check-answers-note" className="study-unit-meta" role="status">
            {answeredCount < quiz.length
              ? `Answer all ${quiz.length} questions to check (${answeredCount}/${quiz.length} answered). Selections save on this device.`
              : 'All answered — ready to check.'}
          </span>
        </>
      )}
    </section>
  )
}
