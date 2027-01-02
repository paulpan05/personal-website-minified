'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { SectionState } from '@/components/Study/StudySection'
import { applyLocalAction, loadLocalState } from '@/lib/study/local-state'
import type {
  GeographyCard,
  GeographyPractice,
  GeographyQuizItem,
} from '@/lib/geography/types'
import { SectionUnitsDetails } from '@/components/StudyForm/HomeUnits'

/**
 * Geography progress under the stable /api/state section key
 * `geography` (surface-scoped server-side: geography hosts serve
 * only this key). Signed out, the same actions apply to
 * localStorage via applyLocalAction and merge into the account
 * at sign-in. Quiz answers persist per unit as a compact setting
 * so refresh/Back restore the session in both modes.
 */

export const GEOGRAPHY_SECTION_KEY = 'geography'

export interface GeographyState {
  state: SectionState | null
  signedOut: boolean
  error: string
  post: (payload: Record<string, unknown>) => Promise<boolean>
}

export function useGeographyState(): GeographyState {
  const [state, setState] = useState<SectionState | null>(null)
  const [signedOut, setSignedOut] = useState(false)
  const [error, setError] = useState('')
  const localRef = useRef(false)

  const load = useCallback(async () => {
    try {
      const res = await fetch(`/api/state?section=${GEOGRAPHY_SECTION_KEY}`)
      if (res.status === 401) {
        localRef.current = true
        setSignedOut(true)
        setState(loadLocalState(GEOGRAPHY_SECTION_KEY))
        setError('')
        return
      }
      const body = (await res.json().catch(() => ({}))) as SectionState & {
        error?: string
      }
      if (!res.ok) throw new Error(body.error ?? `request failed: ${res.status}`)
      localRef.current = false
      setSignedOut(false)
      setState(body)
      setError('')
    } catch (e) {
      localRef.current = true
      setSignedOut(true)
      setState(loadLocalState(GEOGRAPHY_SECTION_KEY))
      setError(e instanceof Error ? e.message : 'progress unavailable')
    }
  }, [])

  useEffect(() => {
    const frame = requestAnimationFrame(() => void load())
    return () => cancelAnimationFrame(frame)
  }, [load])

  const post = useCallback(
    async (payload: Record<string, unknown>) => {
      if (localRef.current) {
        setState(applyLocalAction(GEOGRAPHY_SECTION_KEY, payload))
        return true
      }
      try {
        const res = await fetch('/api/state', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ section: GEOGRAPHY_SECTION_KEY, ...payload }),
        })
        if (!res.ok) {
          // Signed out / no DB / early click before the first load
          // resolves: keep the change in this browser instead of
          // dropping it, and stay in local mode.
          localRef.current = true
          setSignedOut(true)
          setState(applyLocalAction(GEOGRAPHY_SECTION_KEY, payload))
          return true
        }
      } catch {
        localRef.current = true
        setSignedOut(true)
        setState(applyLocalAction(GEOGRAPHY_SECTION_KEY, payload))
        setError('network error — progress kept in this browser')
        return true
      }
      await load()
      return true
    },
    [load],
  )

  return { state, signedOut, error, post }
}

export function SyncNotice({ error, signedOut }: { error: string; signedOut: boolean }) {
  if (error) {
    return (
      <p className="geo-alert" role="alert">
        Sync unavailable ({error}) — progress is kept in this browser for now.
      </p>
    )
  }
  if (signedOut) {
    return (
      <p className="geo-meta">
        Progress saves in this browser signed out.{' '}
        <Link href="/sign-in?next=/geography">Sign in</Link> to sync it across
        devices.
      </p>
    )
  }
  return null
}

export interface PlanUnit {
  id: string
  title: string
  sectionTitle: string
  href: string
  accelerated: boolean
  hoursNormal: number
  hoursAccelerated: number
}

export function PlanList({ units }: { units: PlanUnit[] }) {
  const { state, signedOut, error, post } = useGeographyState()
  const [plan, setPlan] = useState<'normal' | 'accelerated'>('normal')
  const restored = useRef(false)
  useEffect(() => {
    if (state && !restored.current) {
      restored.current = true
      if (state.settings['geography.plan'] === 'accelerated') {
        setPlan('accelerated')
      }
    }
  }, [state])
  const shown = plan === 'normal' ? units : units.filter((u) => u.accelerated)
  const hours = shown.reduce(
    (n, u) => n + (plan === 'normal' ? u.hoursNormal : u.hoursAccelerated),
    0,
  )
  const statusOf = (id: string) =>
    state?.topics.find((t) => t.topic_id === id)?.status ?? 'not-started'
  return (
    <section aria-label="Study plans" className="geo-card">
      <h2>Plans</h2>
      <div className="geo-actions" role="group" aria-label="Choose a plan">
        {(['normal', 'accelerated'] as const).map((p) => (
          <button
            key={p}
            type="button"
            aria-pressed={plan === p}
            className={`geo-button${plan === p ? '' : ' geo-button-ghost'}`}
            onClick={() => {
              setPlan(p)
              void post({ type: 'setSetting', key: 'geography.plan', value: p })
            }}
          >
            {p === 'normal' ? 'Normal' : 'Accelerated'}
          </button>
        ))}
      </div>
      <p className="geo-meta" aria-live="polite">
        {shown.length} units · about {Math.round(hours * 10) / 10} hours ·{' '}
        {shown.filter((u) => statusOf(u.id) === 'done').length} completed
      </p>
      <SyncNotice error={error} signedOut={signedOut && state !== null} />
      {/* Plan order preserved; consecutive units fold by section so
          the home is section cards, not the whole plan expanded.
          Numbering continues across sections via `start`. */}
      {shown
        .reduce<Array<{ sectionTitle: string; start: number; units: PlanUnit[] }>>(
          (groups, unit, i) => {
            const last = groups[groups.length - 1]
            if (last && last.sectionTitle === unit.sectionTitle) {
              last.units.push(unit)
            } else {
              groups.push({ sectionTitle: unit.sectionTitle, start: i, units: [unit] })
            }
            return groups
          },
          [],
        )
        .map((group) => (
          <SectionUnitsDetails
            key={`${group.sectionTitle}-${group.start}`}
            label={`Units in ${group.sectionTitle}`}
            count={group.units.length}
          >
            <ol className="geo-plan-list" start={group.start + 1}>
              {group.units.map((unit) => (
                <li key={unit.id}>
                  <Link href={unit.href}>{unit.title}</Link>{' '}
                  <span className="geo-meta">
                    {unit.sectionTitle} ·{' '}
                    {statusOf(unit.id) === 'done'
                      ? 'completed'
                      : statusOf(unit.id) === 'in-progress'
                        ? 'in progress'
                        : 'not started'}
                  </span>
                </li>
              ))}
            </ol>
          </SectionUnitsDetails>
        ))}
    </section>
  )
}

function Cards({ unitId, cards, geo }: { unitId: string; cards: GeographyCard[]; geo: GeographyState }) {
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const card = cards[index]
  if (!card) return null
  const row = geo.state?.cards.find((c) => c.card_id === `${unitId}:${index}`)
  const grade = (known: boolean) => {
    const repetitions = (row?.repetitions ?? 0) + (known ? 1 : 0)
    void geo.post({
      type: 'gradeCard',
      cardId: `${unitId}:${index}`,
      ease: known ? 2.6 : 2.0,
      intervalDays: known ? 7 : 1,
      repetitions,
      dueAt: new Date(Date.now() + (known ? 7 : 1) * 86400000).toISOString(),
    })
    setFlipped(false)
    setIndex((i) => Math.min(cards.length - 1, i + 1))
  }
  return (
    <section aria-label="Flashcards" className="geo-card">
      <h2>Flashcards</h2>
      <p className="geo-meta" aria-live="polite">
        Card {index + 1} of {cards.length}
        {row ? ` · seen ${row.repetitions + 1} time(s)` : ''}
      </p>
      <button
        type="button"
        className="geo-flashcard"
        aria-pressed={flipped}
        aria-label={flipped ? `Answer: ${card.back}. Activate to show the question.` : `Question: ${card.front}. Activate to reveal the answer.`}
        onClick={() => setFlipped((f) => !f)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') setIndex((i) => Math.min(cards.length - 1, i + 1))
          if (e.key === 'ArrowLeft') setIndex((i) => Math.max(0, i - 1))
        }}
      >
        <span className="geo-flashcard-side">{flipped ? 'Answer' : 'Question'}</span>
        <span>{flipped ? card.back : card.front}</span>
      </button>
      <div className="geo-actions">
        <button type="button" className="geo-button geo-button-ghost" disabled={index === 0} onClick={() => { setIndex(index - 1); setFlipped(false) }}>
          Previous
        </button>
        <button type="button" className="geo-button geo-button-ghost" disabled={index >= cards.length - 1} onClick={() => { setIndex(index + 1); setFlipped(false) }}>
          Next
        </button>
        {flipped && (
          <>
            <button type="button" className="geo-button" onClick={() => grade(true)}>I knew this</button>
            <button type="button" className="geo-button geo-button-ghost" onClick={() => grade(false)}>Still learning</button>
          </>
        )}
      </div>
    </section>
  )
}

function Quiz({ unitId, quiz, geo }: { unitId: string; quiz: GeographyQuizItem[]; geo: GeographyState }) {
  const [answers, setAnswers] = useState<(number | null)[]>(() => quiz.map(() => null))
  const [recorded, setRecorded] = useState(false)
  const restored = useRef(false)
  useEffect(() => {
    if (geo.state && !restored.current) {
      restored.current = true
      const raw = geo.state.settings[`geography.quiz.${unitId}`]
      if (raw) {
        try {
          const parsed = JSON.parse(raw) as { a?: (number | null)[]; done?: boolean }
          if (Array.isArray(parsed.a)) {
            setAnswers(quiz.map((_, i) => parsed.a?.[i] ?? null))
            setRecorded(Boolean(parsed.done))
          }
        } catch {
          // Corrupt saved session: start fresh rather than crash.
        }
      }
    }
  }, [geo.state, quiz, unitId])
  const answered = answers.filter((a) => a !== null).length
  const score = quiz.filter((q, i) => answers[i] === q.answerIndex).length
  const choose = (qi: number, oi: number) => {
    // A click before the restore effect runs must not be
    // overwritten by the saved (empty) session.
    restored.current = true
    const next = answers.map((a, i) => (i === qi ? oi : a))
    setAnswers(next)
    const done = next.every((a) => a !== null)
    void geo.post({
      type: 'setSetting',
      key: `geography.quiz.${unitId}`,
      value: JSON.stringify({ a: next, done }),
    })
    if (done && !recorded) {
      setRecorded(true)
      void geo.post({
        type: 'recordQuiz',
        scope: unitId,
        score: quiz.filter((q, i) => next[i] === q.answerIndex).length,
        total: quiz.length,
      })
    }
  }
  return (
    <section aria-label="Quiz" className="geo-card">
      <h2>Quiz</h2>
      <p className="geo-meta" aria-live="polite">
        {geo.state === null ? 'Loading saved progress… ' : ''}
        {answered} of {quiz.length} answered
        {answered === quiz.length ? ` · score ${score}/${quiz.length}` : ''}
      </p>
      {quiz.map((item, qi) => (
        <fieldset key={qi} className="geo-quiz-item" disabled={geo.state === null}>
          <legend>
            {qi + 1}. {item.question}
            {item.mapRef ? (
              <>
                {' '}
                <a href={`#map-${item.mapRef}`}>See the map</a>
              </>
            ) : null}
          </legend>
          {item.options.map((option, oi) => {
            const chosen = answers[qi] === oi
            const revealed = answers[qi] !== null
            const correct = oi === item.answerIndex
            return (
              <label key={oi} className={`geo-quiz-option${revealed && correct ? ' geo-correct' : ''}${revealed && chosen && !correct ? ' geo-wrong' : ''}`}>
                <input
                  type="radio"
                  name={`geo-quiz-${unitId}-${qi}`}
                  checked={chosen}
                  onChange={() => choose(qi, oi)}
                />{' '}
                {option}
                {revealed && correct ? ' ✓' : ''}
                {revealed && chosen && !correct ? ' ✗' : ''}
              </label>
            )
          })}
          {answers[qi] !== null && (
            <p className="geo-quiz-explanation" aria-live="polite">
              {answers[qi] === item.answerIndex ? 'Correct. ' : 'Not quite. '}
              {item.explanation}
            </p>
          )}
        </fieldset>
      ))}
      <div className="geo-actions">
        <button
          type="button"
          className="geo-button geo-button-ghost"
          onClick={() => {
            const cleared = quiz.map(() => null)
            setAnswers(cleared)
            setRecorded(false)
            void geo.post({
              type: 'setSetting',
              key: `geography.quiz.${unitId}`,
              value: JSON.stringify({ a: cleared, done: false }),
            })
          }}
        >
          Reset quiz
        </button>
      </div>
    </section>
  )
}

function PracticeItem({ unitId, item, geo }: { unitId: string; item: GeographyPractice; geo: GeographyState }) {
  const draftKey = `geography:draft:${unitId}:${item.id}`
  const [draft, setDraft] = useState('')
  const [feedback, setFeedback] = useState('')
  const [revealed, setRevealed] = useState(false)
  useEffect(() => {
    try {
      setDraft(window.localStorage.getItem(draftKey) ?? '')
    } catch {
      // Storage blocked: draft simply does not persist.
    }
  }, [draftKey])
  const saveDraft = (value: string) => {
    setDraft(value)
    try {
      window.localStorage.setItem(draftKey, value)
    } catch {
      // See above.
    }
  }
  const check = () => {
    const spec = item.checkerSpec
    if (!spec) return
    let ok = false
    if (typeof spec.expected === 'number') {
      const value = Number(draft.replace(/[^0-9.\-]/g, ''))
      ok = Number.isFinite(value) && Math.abs(value - spec.expected) <= (spec.tolerance ?? 0)
    } else {
      const norm = (s: string) => s.trim().toLowerCase().replace(/\s+/g, ' ')
      ok = norm(draft) === norm(String(spec.expected))
    }
    setFeedback(
      ok
        ? `Correct${spec.unit ? ` (${spec.expected} ${spec.unit})` : ''}.`
        : `Not yet.${spec.hint ? ` Hint: ${spec.hint}` : ''}`,
    )
    void geo.post({
      type: 'savePractice',
      questionId: `${unitId}:${item.id}`,
      rating: ok ? 5 : 2,
      durationSec: 0,
    })
  }
  return (
    <article className="geo-practice-item">
      <p>{item.prompt}</p>
      <label className="geo-practice-label">
        Your answer
        {item.kind === 'deterministic' && item.checkerSpec ? (
          <input
            className="geo-input"
            value={draft}
            onChange={(e) => saveDraft(e.target.value)}
            inputMode="decimal"
            aria-label="Your answer"
          />
        ) : (
          <textarea
            className="geo-input"
            rows={5}
            value={draft}
            onChange={(e) => saveDraft(e.target.value)}
            aria-label="Your answer (draft kept in this browser)"
          />
        )}
      </label>
      <p className="geo-meta">Draft kept in this browser.</p>
      <div className="geo-actions">
        {item.kind === 'deterministic' && item.checkerSpec ? (
          <button type="button" className="geo-button" onClick={check}>Check answer</button>
        ) : (
          <button type="button" className="geo-button" aria-expanded={revealed} onClick={() => setRevealed((r) => !r)}>
            {revealed ? 'Hide rubric and model answer' : 'Reveal rubric and model answer'}
          </button>
        )}
      </div>
      {feedback && (
        <p aria-live="polite" className="geo-quiz-explanation">{feedback}</p>
      )}
      {revealed && (
        <div className="geo-rubric">
          {item.rubric && (
            <>
              <h3>Rubric</h3>
              <p>{item.rubric}</p>
            </>
          )}
          {item.modelAnswer && (
            <>
              <h3>Model answer</h3>
              <p>{item.modelAnswer}</p>
            </>
          )}
          <div className="geo-actions" role="group" aria-label="Self-rating">
            {[1, 2, 3, 4, 5].map((rating) => (
              <button
                key={rating}
                type="button"
                className="geo-button geo-button-ghost"
                onClick={() => {
                  setFeedback(`Self-rated ${rating}/5.`)
                  void geo.post({
                    type: 'savePractice',
                    questionId: `${unitId}:${item.id}`,
                    rating,
                    durationSec: 0,
                  })
                }}
              >
                {rating}
              </button>
            ))}
          </div>
        </div>
      )}
      {item.kind === 'deterministic' && item.modelAnswer && feedback.startsWith('Correct') && (
        <p className="geo-quiz-explanation">{item.modelAnswer}</p>
      )}
    </article>
  )
}

export function UnitAssessment({
  unitId,
  cards,
  quiz,
  practice,
}: {
  unitId: string
  cards: GeographyCard[]
  quiz: GeographyQuizItem[]
  practice: GeographyPractice[]
}) {
  const geo = useGeographyState()
  const status = geo.state?.topics.find((t) => t.topic_id === unitId)?.status
  return (
    <>
      <SyncNotice error={geo.error} signedOut={geo.signedOut && geo.state !== null} />
      <div className="geo-actions">
        <button
          type="button"
          className="geo-button"
          aria-pressed={status === 'done'}
          onClick={() =>
            void geo.post({
              type: 'setTopic',
              topicId: unitId,
              status: status === 'done' ? 'in-progress' : 'done',
              confidence: 0,
              bookmark: false,
              note: '',
            })
          }
        >
          {status === 'done' ? 'Completed ✓ (undo)' : 'Mark unit complete'}
        </button>
      </div>
      {cards.length > 0 && <Cards unitId={unitId} cards={cards} geo={geo} />}
      {quiz.length > 0 && <Quiz unitId={unitId} quiz={quiz} geo={geo} />}
      {practice.length > 0 && (
        <section aria-label="Practice" className="geo-card">
          <h2>Practice</h2>
          {practice.map((item) => (
            <PracticeItem key={item.id} unitId={unitId} item={item} geo={geo} />
          ))}
        </section>
      )}
    </>
  )
}
