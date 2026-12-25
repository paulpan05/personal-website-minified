'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { CitationLine } from '@/components/Study/CitationLine'
import { LocalMergePrompt } from '@/components/Study/AuthForms'
import {
  RubricAttemptView,
  RubricPromptList,
} from '@/components/Study/RubricPractice'
import type {
  SectionContext,
  SectionState,
} from '@/components/Study/StudySection'
import { applyLocalAction, loadLocalState } from '@/lib/study/local-state'
import {
  APOLOGETICS_TRACKS,
  APOLOGETICS_UNITS,
} from '@/lib/apologetics/content'
import type { ApologeticsUnit, ClaimStatus } from '@/lib/apologetics/types'
import {
  CLAIM_STATUS_LEGEND,
  claimStatusCounts,
} from '@/lib/apologetics/claim-status'

/**
 * Apologetics client surfaces: home, argument-shaped unit reading,
 * flashcards, quiz, rubric practice. Own hosts (apologetics.*),
 * progress under the stable section key `apologetics` via the shared
 * section-keyed state machinery. Public reading; sign-in only to
 * save and sync progress. Signed-out and no-database (local/preview)
 * progress falls back to browser-local storage with an honest
 * notice, mirroring Etch.
 */

const SECTION = 'apologetics' as const

export function unitHref(unit: ApologeticsUnit): string {
  return `/apologetics/${unit.id}`
}

function useApologeticsState(): { ctx: SectionContext | null; error: string } {
  const [state, setState] = useState<SectionState | null>(null)
  const [localMode, setLocalMode] = useState(false)
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    try {
      const res = await fetch(`/api/state?section=${SECTION}`)
      if (res.status === 401) {
        setLocalMode(true)
        setState(loadLocalState(SECTION))
        setError('')
        return
      }
      const body = (await res.json().catch(() => ({}))) as SectionState & {
        error?: string
      }
      if (!res.ok) throw new Error(body.error ?? `request failed: ${res.status}`)
      setLocalMode(false)
      setState(body)
      setError('')
    } catch (e) {
      setLocalMode(true)
      setState(loadLocalState(SECTION))
      setError(e instanceof Error ? e.message : 'progress unavailable')
    }
  }, [])

  useEffect(() => {
    const frame = requestAnimationFrame(() => void load())
    return () => cancelAnimationFrame(frame)
  }, [load])

  const post = useCallback(
    async (payload: Record<string, unknown>, opts?: { reload?: boolean }) => {
      if (localMode) {
        setState(applyLocalAction(SECTION, payload))
        return true
      }
      try {
        const res = await fetch('/api/state', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ section: SECTION, ...payload }),
        })
        const body = (await res.json().catch(() => ({}))) as { error?: string }
        if (!res.ok) {
          setError(body.error ?? `save failed: ${res.status}`)
          return false
        }
      } catch {
        setError('save failed: network error — change not saved')
        return false
      }
      if (opts?.reload !== false) await load()
      return true
    },
    [load, localMode],
  )

  if (!state) return { ctx: null, error }
  return { ctx: { state, post, reload: load, openUnit: () => {} }, error }
}

function SyncNotice({ error }: { error: string }) {
  if (!error) return null
  return (
    <p className="apologetics-alert" role="alert">
      Sync unavailable ({error}) — progress is kept in this browser for now.
    </p>
  )
}

function unitStatus(
  ctx: SectionContext | null,
  unit: ApologeticsUnit,
): string {
  const topic = ctx?.state.topics.find((t) => t.topic_id === unit.id)
  if (topic?.status === 'done') return 'completed'
  if (topic?.status === 'in-progress') return 'in progress'
  return 'not started'
}

/* ------------------------------- Home ------------------------------- */

export function ApologeticsHome({ homeHref }: { homeHref: string }) {
  const { ctx, error } = useApologeticsState()
  const totalCards = APOLOGETICS_UNITS.reduce((n, u) => n + u.cards.length, 0)
  const totalQuiz = APOLOGETICS_UNITS.reduce((n, u) => n + u.quiz.length, 0)
  const totalPrompts = APOLOGETICS_UNITS.reduce(
    (n, u) => n + u.prompts.length,
    0,
  )
  const done = APOLOGETICS_UNITS.filter(
    (u) => unitStatus(ctx, u) === 'completed',
  ).length

  return (
    <main className="apologetics-page">
      <header className="apologetics-header">
        <p className="apologetics-eyebrow">For Christians studying apologetics</p>
        <h1>Apologetics</h1>
        <p>
          Training to give a reason for the hope, with gentleness and
          respect (1 Peter 3:15). Each unit steelmans the objection,
          makes the biblical case, weighs the evidence, states honest
          limits, and trains how to say it to a person. Browse freely —
          sign in only to save and sync progress.
        </p>
        <p className="apologetics-meta" role="status">
          {APOLOGETICS_UNITS.length}{' '}
          {APOLOGETICS_UNITS.length === 1 ? 'unit' : 'units'} · {totalCards}{' '}
          flashcards · {totalQuiz} quiz questions · {totalPrompts} practice
          prompts · {done}/{APOLOGETICS_UNITS.length} units completed
        </p>
        <SyncNotice error={error} />
      </header>
      <LocalMergePrompt />

      <section id="units" aria-label="Units by track">
        <h2 className="apologetics-section-title">Curriculum tracks</h2>
        {APOLOGETICS_TRACKS.map((track) => {
          const units = APOLOGETICS_UNITS.filter((u) => u.trackId === track.id)
          return (
            <article key={track.id} className="apologetics-card">
              <p className="apologetics-meta">Track {track.id}</p>
              <h3>{track.title}</h3>
              <p>{track.summary}</p>
              {units.length > 0 ? (
                units.map((unit) => (
                  <div key={unit.id} className="apologetics-unit-entry">
                    <h4>
                      <Link href={unitHref(unit)}>{unit.title}</Link>
                    </h4>
                    <p>{unit.summary}</p>
                    <p className="apologetics-meta">
                      {unit.cards.length} flashcards · {unit.quiz.length}{' '}
                      quiz questions · {unit.prompts.length} practice prompts
                      · {unitStatus(ctx, unit)}
                    </p>
                    <p className="apologetics-actions">
                      <Link href={unitHref(unit)} className="apologetics-button">
                        Read unit
                      </Link>
                      <Link
                        href={`${unitHref(unit)}/cards`}
                        className="apologetics-button apologetics-button-ghost"
                      >
                        Flashcards
                      </Link>
                      <Link
                        href={`${unitHref(unit)}/quiz`}
                        className="apologetics-button apologetics-button-ghost"
                      >
                        Quiz
                      </Link>
                      <Link
                        href={`${unitHref(unit)}/practice`}
                        className="apologetics-button apologetics-button-ghost"
                      >
                        Practice
                      </Link>
                    </p>
                  </div>
                ))
              ) : (
                <p className="apologetics-meta">
                  Planned: {track.plannedTopics.join(' · ')}
                </p>
              )}
            </article>
          )
        })}
      </section>
      <p className="apologetics-meta">
        <Link href={homeHref}>Apologetics home</Link> · Every claim cites a
        vetted source at chapter level and carries a status label —
        settled, majority, contested, or framing — so nothing borrows
        certainty it has not earned.
      </p>
    </main>
  )
}

/* --------------------------- Claim status --------------------------- */

/** Text badge on every bullet; color reinforces, never carries. */
function StatusBadge({ status }: { status: ClaimStatus }) {
  return (
    <span className={`apologetics-badge apologetics-badge-${status}`}>
      {status}
    </span>
  )
}

function ClaimStatusLegend({ unit }: { unit: ApologeticsUnit }) {
  const counts = claimStatusCounts(unit)
  return (
    <div className="apologetics-legend">
      <p className="apologetics-meta">
        Every bullet is labeled — no label is never an option:
      </p>
      <ul>
        {CLAIM_STATUS_LEGEND.map(({ status, definition }) => (
          <li key={status}>
            <StatusBadge status={status} /> {definition} ({counts[status]} in
            this unit)
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ------------------------------- Unit ------------------------------- */

export function ApologeticsUnitPage({
  unit,
  homeHref,
}: {
  unit: ApologeticsUnit
  homeHref: string
}) {
  const { ctx, error } = useApologeticsState()
  const track = APOLOGETICS_TRACKS.find((t) => t.id === unit.trackId)
  const status = unitStatus(ctx, unit)
  const assessed = unit.coverage.filter(
    (row) =>
      row.cardIds.length + row.quizIds.length + row.promptIds.length > 0,
  ).length

  return (
    <main className="apologetics-page">
      <p>
        <Link href={homeHref} className="apologetics-back">
          ← Apologetics
        </Link>
      </p>
      <header className="apologetics-header">
        <p className="apologetics-eyebrow">
          Track {unit.trackId}
          {track ? ` · ${track.title}` : ''}
        </p>
        <h1>{unit.title}</h1>
        <p>
          <strong>Question:</strong> {unit.question}
        </p>
        <p>{unit.summary}</p>
        <p className="apologetics-meta" role="status">
          {unit.cards.length} flashcards · {unit.quiz.length} quiz questions
          · {unit.prompts.length} practice prompts · {assessed}/
          {unit.coverage.length} checklist claims assessed · {status}
        </p>
        <ClaimStatusLegend unit={unit} />
        <SyncNotice error={error} />
        <p className="apologetics-actions">
          <Link
            href={`${unitHref(unit)}/cards`}
            className="apologetics-button"
          >
            Flashcards
          </Link>
          <Link href={`${unitHref(unit)}/quiz`} className="apologetics-button">
            Quiz
          </Link>
          <Link
            href={`${unitHref(unit)}/practice`}
            className="apologetics-button"
          >
            Practice prompts
          </Link>
          {ctx && (
            <button
              type="button"
              className="apologetics-button apologetics-button-ghost"
              onClick={() =>
                void ctx.post({
                  type: 'setTopic',
                  topicId: unit.id,
                  status: status === 'completed' ? 'in-progress' : 'done',
                })
              }
            >
              {status === 'completed'
                ? 'Mark in progress'
                : 'Mark unit complete'}
            </button>
          )}
        </p>
      </header>

      {unit.sections.map((section) => (
        <section
          key={section.id}
          className="apologetics-card"
          aria-label={section.title}
        >
          <h2>{section.title}</h2>
          <ul className="apologetics-bullets">
            {section.bullets.map((bullet, i) => (
              <li key={`${section.id}-${i}`}>
                {bullet.heading ? (
                  <p className="apologetics-bullet-heading">
                    {bullet.heading}
                    <StatusBadge status={bullet.status} />
                  </p>
                ) : (
                  <p>
                    <StatusBadge status={bullet.status} />
                  </p>
                )}
                <p>
                  {bullet.text}
                  <CitationLine item={bullet} />
                </p>
              </li>
            ))}
          </ul>
        </section>
      ))}

      {unit.connections && unit.connections.length > 0 && (
        <section className="apologetics-card" aria-label="Connections">
          <h2>Connections — and their alternatives</h2>
          <p>
            How claims interlock, with the alternative explanation for
            each connection graded like any other claim. No probability
            multiplication, no freestanding percentages.
          </p>
          <ul className="apologetics-bullets">
            {unit.connections.map((c, i) => (
              <li key={i}>
                <p>
                  <StatusBadge status={c.status} />
                </p>
                <p>
                  <strong>{c.from}</strong> → <strong>{c.to}</strong>:{' '}
                  {c.relation} <em>Alternative:</em> {c.alternative}
                  <CitationLine item={c} />
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="apologetics-card" aria-label="Go deeper">
        <h2>Go deeper</h2>
        <ul className="apologetics-sources">
          {unit.sources.map((source) => (
            <li key={source.url}>
              <a href={source.url} target="_blank" rel="noreferrer">
                {source.title}
              </a>{' '}
              <span className="apologetics-meta">({source.kind})</span>
              <p>{source.note}</p>
            </li>
          ))}
        </ul>
        <p className="apologetics-actions">
          <Link href={`${unitHref(unit)}/cards`} className="apologetics-button">
            Flashcards
          </Link>
          <Link href={`${unitHref(unit)}/quiz`} className="apologetics-button">
            Quiz
          </Link>
          <Link
            href={`${unitHref(unit)}/practice`}
            className="apologetics-button"
          >
            Practice prompts
          </Link>
          <Link
            href={homeHref}
            className="apologetics-button apologetics-button-ghost"
          >
            ← Apologetics home
          </Link>
        </p>
      </section>
    </main>
  )
}

/* ------------------------------ Cards ------------------------------- */

export function ApologeticsCards({
  unit,
  homeHref,
}: {
  unit: ApologeticsUnit
  homeHref: string
}) {
  const { ctx, error } = useApologeticsState()
  const [index, setIndex] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const finished = index >= unit.cards.length
  const card = finished ? null : unit.cards[index]
  const graded = new Set((ctx?.state.cards ?? []).map((c) => c.card_id))
  const gradedInUnit = unit.cards.filter((c) => graded.has(c.id)).length

  const grade = (kind: 'again' | 'good' | 'easy') => {
    if (!card) return
    const now = Date.now()
    const intervalDays = kind === 'again' ? 0 : kind === 'good' ? 1 : 4
    if (ctx) {
      void ctx.post(
        {
          type: 'gradeCard',
          cardId: card.id,
          ease: kind === 'again' ? 1.8 : kind === 'good' ? 2.5 : 2.8,
          intervalDays,
          repetitions: kind === 'again' ? 0 : 1,
          dueAt: new Date(now + intervalDays * 86_400_000).toISOString(),
        },
        { reload: false },
      )
    }
    setRevealed(false)
    setIndex((i) => i + 1)
  }

  return (
    <main className="apologetics-page">
      <p>
        <Link href={unitHref(unit)} className="apologetics-back">
          ← {unit.title}
        </Link>{' '}
        ·{' '}
        <Link href={homeHref} className="apologetics-back">
          Apologetics home
        </Link>
      </p>
      <p className="apologetics-eyebrow">Flashcards</p>
      <h1 className="apologetics-page-title">{unit.title}</h1>
      <SyncNotice error={error} />
      {finished ? (
        <article className="apologetics-card" data-card-id="end">
          <p className="apologetics-meta">Deck complete</p>
          <h2>
            {unit.cards.length} cards reviewed · {gradedInUnit}/
            {unit.cards.length} graded in your progress
          </h2>
          <p className="apologetics-actions">
            <button
              type="button"
              className="apologetics-button"
              onClick={() => {
                setIndex(0)
                setRevealed(false)
              }}
            >
              Review again
            </button>
            <Link
              href={`${unitHref(unit)}/quiz`}
              className="apologetics-button apologetics-button-ghost"
            >
              Take the quiz
            </Link>
            <Link
              href={unitHref(unit)}
              className="apologetics-button apologetics-button-ghost"
            >
              Back to unit
            </Link>
          </p>
        </article>
      ) : card ? (
        <article className="apologetics-card" data-card-id={card.id}>
          <p className="apologetics-meta">
            Card {index + 1} of {unit.cards.length}
          </p>
          <h2>{card.front}</h2>
          {revealed ? (
            <>
              <p>
                {card.back}
                <CitationLine item={card} />
              </p>
              <p className="apologetics-actions">
                <button
                  type="button"
                  className="apologetics-button apologetics-button-ghost"
                  onClick={() => grade('again')}
                >
                  Again
                </button>
                <button
                  type="button"
                  className="apologetics-button"
                  onClick={() => grade('good')}
                >
                  Good
                </button>
                <button
                  type="button"
                  className="apologetics-button apologetics-button-ghost"
                  onClick={() => grade('easy')}
                >
                  Easy
                </button>
              </p>
            </>
          ) : (
            <p className="apologetics-actions">
              <button
                type="button"
                className="apologetics-button"
                onClick={() => setRevealed(true)}
              >
                Reveal answer
              </button>
              <button
                type="button"
                className="apologetics-button apologetics-button-ghost"
                disabled={index === 0}
                onClick={() => setIndex((i) => Math.max(0, i - 1))}
              >
                ← Previous card
              </button>
            </p>
          )}
        </article>
      ) : null}
    </main>
  )
}

/* ------------------------------- Quiz ------------------------------- */

export function ApologeticsQuiz({
  unit,
  homeHref,
}: {
  unit: ApologeticsUnit
  homeHref: string
}) {
  const { ctx, error } = useApologeticsState()
  const [position, setPosition] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const recordedRef = useRef(false)
  const finished = position >= unit.quiz.length
  const item = finished ? null : unit.quiz[position]

  useEffect(() => {
    if (!finished || !ctx || recordedRef.current) return
    recordedRef.current = true
    void ctx.post(
      { type: 'recordQuiz', scope: unit.id, score, total: unit.quiz.length },
      { reload: false },
    )
  }, [finished, ctx, score, unit.id, unit.quiz.length])

  return (
    <main className="apologetics-page">
      <p>
        <Link href={unitHref(unit)} className="apologetics-back">
          ← {unit.title}
        </Link>{' '}
        ·{' '}
        <Link href={homeHref} className="apologetics-back">
          Apologetics home
        </Link>
      </p>
      <p className="apologetics-eyebrow">Quiz</p>
      <h1 className="apologetics-page-title">{unit.title}</h1>
      <SyncNotice error={error} />
      {finished ? (
        <article className="apologetics-card">
          <p className="apologetics-meta">Quiz complete</p>
          <h2>
            {score}/{unit.quiz.length}
          </h2>
          <p>
            {score === unit.quiz.length
              ? 'Clean sweep — now practise saying it to a person, gently.'
              : 'Review the unit sections behind the misses, then retake.'}
          </p>
          <p className="apologetics-actions">
            <button
              type="button"
              className="apologetics-button"
              onClick={() => {
                recordedRef.current = false
                setPosition(0)
                setPicked(null)
                setScore(0)
              }}
            >
              Retake quiz
            </button>
            <Link
              href={`${unitHref(unit)}/practice`}
              className="apologetics-button apologetics-button-ghost"
            >
              Practice prompts
            </Link>
            <Link
              href={unitHref(unit)}
              className="apologetics-button apologetics-button-ghost"
            >
              Back to unit
            </Link>
          </p>
        </article>
      ) : item ? (
        <article className="apologetics-card" data-quiz-id={item.id}>
          <p className="apologetics-meta">
            Question {position + 1} of {unit.quiz.length}
          </p>
          <h2 className="apologetics-question">{item.question}</h2>
          <div className="apologetics-options">
            {item.options.map((option, i) => {
              const state =
                picked === null
                  ? ''
                  : i === item.correct
                    ? ' correct'
                    : i === picked
                      ? ' wrong'
                      : ''
              return (
                <button
                  key={option}
                  type="button"
                  className={`apologetics-option${state}`}
                  disabled={picked !== null}
                  onClick={() => {
                    setPicked(i)
                    if (i === item.correct) setScore((s) => s + 1)
                  }}
                >
                  {option}
                </button>
              )
            })}
          </div>
          {picked !== null && (
            <>
              <p className="apologetics-explanation" role="status">
                {picked === item.correct ? 'Correct. ' : 'Not quite. '}
                {item.explanation}
                <CitationLine item={item} />
              </p>
              <p>
                <button
                  type="button"
                  className="apologetics-button"
                  onClick={() => {
                    setPicked(null)
                    setPosition((p) => p + 1)
                  }}
                >
                  {position === unit.quiz.length - 1
                    ? 'See result →'
                    : 'Next question →'}
                </button>
              </p>
            </>
          )}
        </article>
      ) : null}
    </main>
  )
}

/* ----------------------------- Practice ----------------------------- */

const PROMPT_GROUPS = [
  { kind: 'conversation', label: 'Conversation' },
  { kind: 'steelman', label: 'Steelman and answer' },
  { kind: 'explanation', label: 'Explain and teach' },
  { kind: 'pastoral', label: 'Pastoral' },
]

export function ApologeticsPractice({
  unit,
  homeHref,
}: {
  unit: ApologeticsUnit
  homeHref: string
}) {
  const { ctx, error } = useApologeticsState()
  return (
    <main className="apologetics-page">
      <p>
        <Link href={unitHref(unit)} className="apologetics-back">
          ← {unit.title}
        </Link>{' '}
        ·{' '}
        <Link href={homeHref} className="apologetics-back">
          Apologetics home
        </Link>
      </p>
      <p className="apologetics-eyebrow">Practice</p>
      <h1 className="apologetics-page-title">{unit.title}</h1>
      <SyncNotice error={error} />
      {!ctx ? (
        <p className="apologetics-meta" role="status">
          Loading practice…
        </p>
      ) : (
        <div className="apologetics-card">
          <RubricPromptList
            section={SECTION}
            prompts={unit.prompts}
            ctx={ctx}
            groups={PROMPT_GROUPS}
            promptHref={(promptId) =>
              `${unitHref(unit)}/practice/${promptId}`
            }
            heading={
              <h2>
                Practice — {unit.prompts.length} prompts, judged on accuracy
                and gentleness
              </h2>
            }
            intro={
              <p>
                Write as you would speak. Self-judge against the rubric:
                steelman, accurate answer, honest limits, and tone all
                count — a tone failure is a prompt failure.
              </p>
            }
          />
        </div>
      )}
    </main>
  )
}

export function ApologeticsPromptPage({
  unit,
  promptId,
  homeHref,
}: {
  unit: ApologeticsUnit
  promptId: string
  homeHref: string
}) {
  const { ctx, error } = useApologeticsState()
  const prompt = unit.prompts.find((p) => p.id === promptId)
  if (!prompt) return null
  const at = unit.prompts.indexOf(prompt)
  const prev = unit.prompts[at - 1]
  const next = unit.prompts[at + 1]
  const rubric = unit.rubrics.find((r) => r.promptId === prompt.id)
  return (
    <main className="apologetics-page">
      <p>
        <Link
          href={`${unitHref(unit)}/practice`}
          className="apologetics-back"
        >
          ← All prompts
        </Link>{' '}
        ·{' '}
        <Link href={unitHref(unit)} className="apologetics-back">
          {unit.title}
        </Link>{' '}
        ·{' '}
        <Link href={homeHref} className="apologetics-back">
          Apologetics home
        </Link>
      </p>
      <nav className="apologetics-problem-nav" aria-label="Prompt navigation">
        <span>
          {prev && (
            <Link href={`${unitHref(unit)}/practice/${prev.id}`}>
              ← {prev.title}
            </Link>
          )}
        </span>
        <span>
          {next && (
            <Link href={`${unitHref(unit)}/practice/${next.id}`}>
              {next.title} →
            </Link>
          )}
        </span>
      </nav>
      <SyncNotice error={error} />
      {!ctx ? (
        <p className="apologetics-meta" role="status">
          Loading practice…
        </p>
      ) : (
        <div className="apologetics-card">
          <p className="apologetics-scenario">{prompt.scenario}</p>
          <RubricAttemptView
            key={prompt.id}
            section={SECTION}
            prompt={prompt}
            rubric={rubric}
            ctx={ctx}
          />
        </div>
      )}
    </main>
  )
}
