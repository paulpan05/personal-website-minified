'use client'

import Link from 'next/link'
import {
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { SectionContext } from '@/components/Study/StudySection'
import type {
  UnitInteractiveData,
  UnitSummary,
} from '@/lib/earth-astronomy/types'
import { EarthAstronomyLecturePlayer } from './LecturePlayer'
import {
  SyncNotice,
  unitSettingKey,
  unitStatus,
  useEarthAstronomyState,
} from './progress'

/**
 * Client islands for Earth/Astronomy: hub search, section unit
 * lists with progress status, and the unit page's interactive layer
 * (progress controls, lecture, practice, flashcards, quiz). Reading
 * content is server-rendered and passed in as children; only the
 * slim interactive slice of the unit (practice/cards/quiz) or slim
 * summaries cross to the client.
 */

export function unitHref(basePath: string, unit: UnitSummary): string {
  return `${basePath}/${unit.sectionId}/${unit.slug}`
}

/* ------------------------------- Hub search ------------------------------ */

export function HubSearch({
  summaries,
  basePath,
}: {
  summaries: UnitSummary[]
  basePath: string
}) {
  const { ctx, error } = useEarthAstronomyState()
  const [query, setQuery] = useState('')
  const [acceleratedOnly, setAcceleratedOnly] = useState(false)
  const results = useMemo(() => {
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean)
    return summaries.filter((u) => {
      if (acceleratedOnly && !u.accelerated) return false
      if (terms.length === 0) return false
      const haystack =
        `${u.id} ${u.title} ${u.question} ${u.summary} ${u.sectionId}`.toLowerCase()
      return terms.every((t) => haystack.includes(t))
    })
  }, [summaries, query, acceleratedOnly])

  return (
    <section className="ea-card" aria-label="Search units">
      <h2>Search units</h2>
      <SyncNotice error={error} />
      <div className="ea-search-controls">
        <label className="ea-field">
          <span className="ea-meta">Search by title, question, or topic</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. plate tectonics, black holes, ENSO"
          />
        </label>
        <label className="ea-check">
          <input
            type="checkbox"
            checked={acceleratedOnly}
            onChange={(e) => setAcceleratedOnly(e.target.checked)}
          />{' '}
          Accelerated plan only
        </label>
      </div>
      {query.trim() && (
        <p className="ea-meta" role="status">
          {results.length} unit{results.length === 1 ? '' : 's'} match
        </p>
      )}
      {results.length > 0 && (
        <ul className="ea-unit-list">
          {results.map((u) => (
            <li key={u.id}>
              <Link href={unitHref(basePath, u)}>
                {u.id} · {u.title}
              </Link>{' '}
              <span className="ea-meta">
                {u.sectionId} · {u.hours}h · {unitStatus(ctx, u.id)}
                {u.accelerated ? ' · accelerated' : ''}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

/* ---------------------------- Section unit list --------------------------- */

export function SectionUnitList({
  summaries,
  basePath,
}: {
  summaries: UnitSummary[]
  basePath: string
}) {
  const { ctx, error } = useEarthAstronomyState()
  return (
    <>
      <SyncNotice error={error} />
      <ol className="ea-unit-list ea-unit-list-cards">
        {summaries.map((u) => (
          <li key={u.id} className="ea-card">
            <p className="ea-meta">
              {u.id} · {u.hours}h{u.accelerated ? ' · accelerated plan' : ''} ·{' '}
              {unitStatus(ctx, u.id)}
            </p>
            <h3>
              <Link href={unitHref(basePath, u)}>{u.title}</Link>
            </h3>
            <p>{u.question}</p>
            <p className="ea-meta">
              {u.cardCount} flashcards · {u.quizCount} quiz questions
            </p>
          </li>
        ))}
      </ol>
    </>
  )
}

/* ------------------------------ Unit wrapper ------------------------------ */

export function UnitInteractive({
  unit,
  lectureOutline = [],
  children,
}: {
  unit: UnitInteractiveData
  lectureOutline?: string[]
  children: ReactNode
}) {
  const { ctx, error } = useEarthAstronomyState()
  return (
    <>
      <SyncNotice error={error} />
      <ProgressControls unit={unit} ctx={ctx} />
      <EarthAstronomyLecturePlayer unitId={unit.id} title={unit.title} ctx={ctx} outline={lectureOutline} />
      {children}
      <Practice unit={unit} ctx={ctx} />
      <Flashcards unit={unit} ctx={ctx} />
      <Quiz unit={unit} ctx={ctx} />
    </>
  )
}

function ProgressControls({
  unit,
  ctx,
}: {
  unit: UnitInteractiveData
  ctx: SectionContext | null
}) {
  const status = unitStatus(ctx, unit.id)
  const setStatus = (next: string) => {
    if (!ctx) return
    void ctx.post({ type: 'setTopic', topicId: unit.id, status: next })
  }
  return (
    <section className="ea-card" aria-label="Your progress">
      <p className="ea-meta" role="status">
        Progress: {status}
        {ctx?.signedOut
          ? ' · saved in this browser — sign in to sync across devices'
          : ctx
            ? ' · synced to your account'
            : ''}
      </p>
      <p className="ea-actions">
        <button
          type="button"
          className="ea-button ea-button-ghost"
          disabled={!ctx || status === 'in progress'}
          onClick={() => setStatus('in-progress')}
        >
          Mark in progress
        </button>
        <button
          type="button"
          className="ea-button"
          disabled={!ctx || status === 'completed'}
          onClick={() => setStatus('done')}
        >
          Mark complete
        </button>
        {status !== 'not started' && (
          <button
            type="button"
            className="ea-button ea-button-ghost"
            disabled={!ctx}
            onClick={() => setStatus('not-started')}
          >
            Reset
          </button>
        )}
      </p>
    </section>
  )
}

/* -------------------------------- Practice -------------------------------- */

function Practice({
  unit,
  ctx,
}: {
  unit: UnitInteractiveData
  ctx: SectionContext | null
}) {
  const practice = unit.practice
  const [answer, setAnswer] = useState('')
  const [verdict, setVerdict] = useState<'correct' | 'incorrect' | null>(null)
  const [checked, setChecked] = useState<boolean[]>(() =>
    practice.rubric.map(() => false),
  )
  const [showRubric, setShowRubric] = useState(false)
  const [showSolution, setShowSolution] = useState(false)
  const [hydrated, setHydrated] = useState(false)
  if (ctx && !hydrated) {
    // Progress loaded after first paint: adopt saved rubric checks.
    setHydrated(true)
    try {
      const raw = ctx.state.settings[unitSettingKey(unit.id, 'practice.checked')]
      const parsed = raw ? (JSON.parse(raw) as boolean[]) : []
      setChecked(practice.rubric.map((_, i) => Boolean(parsed[i])))
    } catch {
      // Corrupt setting: stay unchecked.
    }
  }

  const toggleCriterion = (i: number) => {
    const next = checked.map((v, j) => (j === i ? !v : v))
    setChecked(next)
    if (ctx) {
      void ctx.post(
        {
          type: 'setSetting',
          key: unitSettingKey(unit.id, 'practice.checked'),
          value: JSON.stringify(next),
        },
        { reload: false },
      )
    }
  }

  const checkNumeric = () => {
    if (practice.checker.type !== 'numeric') return
    const value = Number(answer.replace(/,/g, '').trim())
    if (!Number.isFinite(value)) {
      setVerdict('incorrect')
      return
    }
    const ok =
      Math.abs(value - practice.checker.expected) <= practice.checker.tolerance
    setVerdict(ok ? 'correct' : 'incorrect')
    if (ctx) {
      void ctx.post(
        {
          type: 'savePractice',
          questionId: unit.id,
          rating: ok ? 5 : 2,
          durationSec: 0,
        },
        { reload: false },
      )
    }
  }

  return (
    <section className="ea-card" aria-label="Practice">
      <p className="ea-eyebrow">Practice</p>
      <h2>{practice.title}</h2>
      <p>{practice.prompt}</p>
      {practice.checker.type === 'numeric' && (
        <div className="ea-search-controls">
          <label className="ea-field">
            <span className="ea-meta">
              Your answer{practice.checker.unit ? ` (${practice.checker.unit})` : ''}
            </span>
            <input
              type="text"
              inputMode="decimal"
              value={answer}
              onChange={(e) => {
                setAnswer(e.target.value)
                setVerdict(null)
              }}
              placeholder="Number"
            />
          </label>
          <button type="button" className="ea-button" onClick={checkNumeric}>
            Check answer
          </button>
        </div>
      )}
      {verdict && (
        <p className="ea-meta" role="status">
          {verdict === 'correct'
            ? 'Correct — within tolerance.'
            : 'Not yet — recheck the inputs, units, and arithmetic, or reveal the worked solution.'}
        </p>
      )}
      {/* Staged like Study rubric practice: attempt first, rubric (which
          names expected values) only on explicit reveal, worked
          solution behind its own reveal. */}
      {!showRubric && (
        <p className="ea-actions">
          <button
            type="button"
            className="ea-button ea-button-ghost"
            aria-expanded={showRubric}
            onClick={() => setShowRubric(true)}
          >
            Reveal rubric to self-check
          </button>
        </p>
      )}
      {showRubric && (
        <>
      <h3>Self-check against the rubric</h3>
      <ul className="ea-rubric">
        {practice.rubric.map((criterion, i) => (
          <li key={i}>
            <label className="ea-check">
              <input
                type="checkbox"
                checked={checked[i] ?? false}
                onChange={() => toggleCriterion(i)}
              />{' '}
              {criterion}
            </label>
          </li>
        ))}
      </ul>
      <p className="ea-meta" role="status">
        {checked.filter(Boolean).length} of {practice.rubric.length} criteria
        checked
      </p>
        </>
      )}
      <p className="ea-actions">
        <button
          type="button"
          className="ea-button ea-button-ghost"
          aria-expanded={showSolution}
          onClick={() => setShowSolution((v) => !v)}
        >
          {showSolution ? 'Hide worked solution' : 'Reveal worked solution'}
        </button>
      </p>
      {showSolution && (
        <div className="ea-solution">
          <h3>Worked solution</h3>
          <p>{practice.solution}</p>
        </div>
      )}
    </section>
  )
}

/* ------------------------------- Flashcards ------------------------------- */

function Flashcards({
  unit,
  ctx,
}: {
  unit: UnitInteractiveData
  ctx: SectionContext | null
}) {
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [hydrated, setHydrated] = useState(false)
  if (ctx && !hydrated) {
    setHydrated(true)
    const saved = Number(
      ctx.state.settings[unitSettingKey(unit.id, 'cards.index')] ?? 0,
    )
    if (Number.isFinite(saved) && saved > 0 && saved < unit.cards.length) {
      setIndex(saved)
    }
  }

  const card = unit.cards[index]
  const knownCount = useMemo(() => {
    if (!ctx) return 0
    const prefix = `${unit.id}:`
    return ctx.state.cards.filter(
      (r) => r.card_id.startsWith(prefix) && r.repetitions > 0,
    ).length
  }, [ctx, unit.id])

  if (!card) return null

  const goTo = (next: number) => {
    const clamped = Math.max(0, Math.min(unit.cards.length - 1, next))
    setIndex(clamped)
    setFlipped(false)
    if (ctx) {
      void ctx.post(
        {
          type: 'setSetting',
          key: unitSettingKey(unit.id, 'cards.index'),
          value: String(clamped),
        },
        { reload: false },
      )
    }
  }

  const grade = (known: boolean) => {
    if (ctx) {
      const due = new Date(
        Date.now() + (known ? 3 : 0) * 24 * 60 * 60 * 1000,
      ).toISOString()
      void ctx.post({
        type: 'gradeCard',
        cardId: `${unit.id}:${card.id}`,
        ease: known ? 2.5 : 1.8,
        intervalDays: known ? 3 : 0,
        repetitions: known ? 1 : 0,
        dueAt: due,
      })
    }
    if (index < unit.cards.length - 1) goTo(index + 1)
    else setFlipped(false)
  }

  return (
    <section className="ea-card" aria-label="Flashcards">
      <p className="ea-eyebrow">Flashcards</p>
      <h2>
        Card {index + 1} of {unit.cards.length}
      </h2>
      <p className="ea-meta" role="status">
        {knownCount} marked known
      </p>
      <article className="ea-flashcard" data-card-id={card.id}>
        <p className="ea-meta">{flipped ? 'Back' : 'Front'}</p>
        <p className="ea-flashcard-text">{flipped ? card.back : card.front}</p>
        <p className="ea-actions">
          <button
            type="button"
            className="ea-button"
            onClick={() => setFlipped((v) => !v)}
          >
            {flipped ? 'Show front' : 'Flip card'}
          </button>
          {flipped && (
            <>
              <button
                type="button"
                className="ea-button"
                onClick={() => grade(true)}
              >
                I knew this
              </button>
              <button
                type="button"
                className="ea-button ea-button-ghost"
                onClick={() => grade(false)}
              >
                Still learning
              </button>
            </>
          )}
        </p>
      </article>
      <p className="ea-actions">
        <button
          type="button"
          className="ea-button ea-button-ghost"
          disabled={index === 0}
          onClick={() => goTo(index - 1)}
        >
          Previous card
        </button>
        <button
          type="button"
          className="ea-button ea-button-ghost"
          disabled={index >= unit.cards.length - 1}
          onClick={() => goTo(index + 1)}
        >
          Next card
        </button>
      </p>
    </section>
  )
}

/* ---------------------------------- Quiz ---------------------------------- */

function Quiz({
  unit,
  ctx,
}: {
  unit: UnitInteractiveData
  ctx: SectionContext | null
}) {
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [recorded, setRecorded] = useState('')
  const [hydrated, setHydrated] = useState(false)
  if (ctx && !hydrated) {
    setHydrated(true)
    try {
      const raw = ctx.state.settings[unitSettingKey(unit.id, 'quiz.answers')]
      if (raw) setAnswers(JSON.parse(raw) as Record<string, number>)
      setRecorded(
        ctx.state.settings[unitSettingKey(unit.id, 'quiz.recorded')] ?? '',
      )
    } catch {
      // Corrupt setting: start fresh.
    }
  }

  const answered = unit.quiz.filter((q) => answers[q.id] !== undefined)
  const score = unit.quiz.filter(
    (q) => answers[q.id] === q.answerIndex,
  ).length
  const complete = answered.length === unit.quiz.length && unit.quiz.length > 0


  const choose = (questionId: string, optionIndex: number) => {
    const next = { ...answers, [questionId]: optionIndex }
    setAnswers(next)
    if (ctx) {
      const fingerprint = unit.quiz.map((q) => next[q.id]).join(',')
      const allAnswered = unit.quiz.every((q) => next[q.id] !== undefined)
      if (allAnswered && recorded !== fingerprint) {
        setRecorded(fingerprint)
        void ctx.post({
          type: 'recordQuiz',
          scope: unit.id,
          score: unit.quiz.filter((q) => next[q.id] === q.answerIndex).length,
          total: unit.quiz.length,
        })
        void ctx.post(
          {
            type: 'setSetting',
            key: unitSettingKey(unit.id, 'quiz.recorded'),
            value: fingerprint,
          },
          { reload: false },
        )
      }
      void ctx.post(
        {
          type: 'setSetting',
          key: unitSettingKey(unit.id, 'quiz.answers'),
          value: JSON.stringify(next),
        },
        { reload: false },
      )
    }
  }

  const restart = () => {
    setAnswers({})
    setRecorded('')
    if (ctx) {
      void ctx.post(
        {
          type: 'setSetting',
          key: unitSettingKey(unit.id, 'quiz.answers'),
          value: '{}',
        },
        { reload: false },
      )
      void ctx.post(
        {
          type: 'setSetting',
          key: unitSettingKey(unit.id, 'quiz.recorded'),
          value: '',
        },
        { reload: false },
      )
    }
  }

  return (
    <section className="ea-card" aria-label="Quiz">
      <p className="ea-eyebrow">Check yourself</p>
      <h2>Quiz</h2>
      <p className="ea-meta" role="status">
        {answered.length} of {unit.quiz.length} answered
        {complete ? ` · score ${score} of ${unit.quiz.length}` : ''}
      </p>
      {unit.quiz.map((item, qi) => {
        const chosen = answers[item.id]
        return (
          <article key={item.id} className="ea-quiz-item" data-quiz-id={item.id}>
            <p className="ea-meta">
              Question {qi + 1} of {unit.quiz.length}
            </p>
            <h3>{item.question}</h3>
            <div className="ea-options">
              {item.options.map((option, oi) => {
                const state =
                  chosen === undefined
                    ? ''
                    : oi === item.answerIndex
                      ? ' ea-option-correct'
                      : oi === chosen
                        ? ' ea-option-wrong'
                        : ''
                return (
                  <button
                    key={oi}
                    type="button"
                    className={`ea-option${state}`}
                    aria-pressed={chosen === oi}
                    onClick={() => choose(item.id, oi)}
                  >
                    {option}
                  </button>
                )
              })}
            </div>
            {chosen !== undefined && (
              <p className="ea-explanation" role="status">
                {chosen === item.answerIndex ? 'Correct. ' : 'Not quite. '}
                {item.explanation}
              </p>
            )}
          </article>
        )
      })}
      {complete && (
        <p className="ea-actions">
          <button type="button" className="ea-button" onClick={restart}>
            Retake quiz
          </button>
        </p>
      )}
    </section>
  )
}
