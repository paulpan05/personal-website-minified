'use client'

import { useCallback, useEffect, useState } from 'react'
import { LIBRARY_CARDS, LIBRARY_QUIZ } from '@/lib/study/library-assessment'
import type { AssessmentSection } from '@/lib/study/sections'
import type { Flashcard, QuizQuestion } from '@/lib/study/types'
import {
  applyLocalAction,
  loadLocalState,
} from '@/lib/study/local-state'
import type { SectionState } from '@/components/Study/StudySection'
import { CitationLine } from '@/components/Study/CitationLine'

/**
 * Per-family flashcards + quiz for families×tracks sections
 * (Language Library, GPU Platforms). Progress uses the shared
 * /api/state card/quiz tables under the given assessment section
 * (signed-in) or localStorage (signed-out), same as the System
 * Design / DSA sections.
 */
export default function LibraryAssessment({
  familyId,
  section = 'library',
  allCards = LIBRARY_CARDS,
  allQuiz = LIBRARY_QUIZ,
  scopeLabel = 'library',
}: {
  familyId: string
  section?: AssessmentSection
  allCards?: Flashcard[]
  allQuiz?: QuizQuestion[]
  scopeLabel?: string
}) {
  const cards = allCards.filter((c) => c.unitId === familyId)
  const quiz = allQuiz.filter((q) => q.unitId === familyId)
  const [state, setState] = useState<SectionState | null>(null)
  const [signedOut, setSignedOut] = useState(false)
  const [cardIdx, setCardIdx] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [quizDone, setQuizDone] = useState(false)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const res = await fetch(`/api/state?section=${section}`)
        if (cancelled) return
        if (res.status === 401) {
          setSignedOut(true)
          setState(loadLocalState(section))
          return
        }
        if (res.ok) setState((await res.json()) as SectionState)
      } catch {
        if (!cancelled) {
          setSignedOut(true)
          setState(loadLocalState(section))
        }
      }
    })()
    return () => {
      cancelled = true
    }
  }, [section])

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
    },
    [signedOut, section],
  )

  if (cards.length === 0 && quiz.length === 0) return null
  const card = cards[cardIdx % Math.max(1, cards.length)]
  const graded = new Set((state?.cards ?? []).map((c) => c.card_id))
  const score = quiz.filter((q) => answers[q.id] === q.correct).length

  const grade = (quality: number) => {
    if (!card) return
    const row = state?.cards.find((c) => c.card_id === card.id)
    let ease = row?.ease ?? 2.5
    let repetitions = row?.repetitions ?? 0
    let interval = row?.interval_days ?? 0
    if (quality < 3) {
      repetitions = 0
      interval = quality === 0 ? 0.01 : 1
    } else {
      repetitions += 1
      interval =
        repetitions === 1 ? 1 : repetitions === 2 ? 6 : Math.max(1, interval * ease)
    }
    ease = Math.max(
      1.3,
      ease + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)),
    )
    void post({
      type: 'gradeCard',
      cardId: card.id,
      ease,
      intervalDays: interval,
      repetitions,
      dueAt: new Date(Date.now() + interval * 86400000).toISOString(),
    })
    setRevealed(false)
    setCardIdx((i) => i + 1)
  }

  return (
    <section aria-label="Practice for this family">
      <h4>Flashcards</h4>
      <p className="study-unit-meta">
        {graded.size} of {allCards.length} {scopeLabel} cards graded
        {signedOut ? ' · saved on this device until you sign in' : ''}
      </p>
      {card && (
        <div className="study-lib-reference">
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
          )}
        </div>
      )}
      <h4>Quiz</h4>
      {quiz.map((q) => (
        <fieldset key={q.id} className="study-lib-reference">
          <legend>{q.question}</legend>
          {q.options.map((opt, i) => (
            <label key={opt} style={{ display: 'block' }}>
              <input
                type="radio"
                name={q.id}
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
          Score: {score} / {quiz.length}
        </p>
      ) : (
        <button
          type="button"
          className="study-lecture-tier"
          disabled={Object.keys(answers).length < quiz.length}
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
        </button>
      )}
    </section>
  )
}
