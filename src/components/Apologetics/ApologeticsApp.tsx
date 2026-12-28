'use client'

import Link from 'next/link'
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { ApologeticsCitationLine } from '@/components/Apologetics/ScriptureCitation'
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
import { apologeticsLectureFor } from '@/lib/apologetics/lecture'
import { ApologeticsLecturePlayer } from '@/components/Apologetics/LecturePlayer'
import type {
  ApologeticsCard,
  ApologeticsUnit,
  ClaimStatus,
} from '@/lib/apologetics/types'
import {
  apologeticsCardPool,
  argumentMapEdges,
  argumentSectionAnchor,
  filterObjections,
  objectionIndex,
  objectionSettings,
  citedBibliographyIds,
  overallVerdictInputStats,
  overallVerdictSourceIndex,
  unitVerdictIndex,
} from '@/lib/apologetics/platform'
import { SOURCE_BY_ID } from '@/lib/study/sources'
import {
  OVERALL_VERDICT_DATE,
  OVERALL_VERDICT_SECTIONS,
  type OverallVerdictBlock,
} from '@/lib/apologetics/overall-verdict'
import {
  buildCardQueue,
  DEFAULT_NEW_CARDS_PER_DAY,
  dueCardCounts,
  gradeCardSm2,
  introducedTodayKey,
} from '@/lib/study/polish-logic'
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

export const OBJECTION_FINDER_HREF = '/apologetics/objections'
export const REVIEW_HREF = '/apologetics/review'
export const OVERALL_VERDICT_HREF = '/apologetics/overall-verdict'

/** New-cards/day cap setting, same key shape as Study sections. */
function newCardsPerDay(ctx: SectionContext | null): number {
  const raw = ctx?.state.settings[`${SECTION}.newCardsPerDay`]
  if (raw === undefined || Number.isNaN(Number(raw)))
    return DEFAULT_NEW_CARDS_PER_DAY
  return Number(raw) // 0 = no cap
}

function introducedToday(nowMs: number): number {
  if (typeof window === 'undefined') return 0
  return (
    Number(window.localStorage.getItem(introducedTodayKey(SECTION, nowMs)) ?? 0) ||
    0
  )
}

/**
 * Cross-unit review queue from saved card rows: due reviews first
 * (never capped), then new cards up to today's remaining daily
 * allowance. Rows for cards no longer in the pool are ignored so
 * counts stay derived from current content.
 */
function reviewQueue(ctx: SectionContext | null, nowMs: number) {
  const pool = apologeticsCardPool(APOLOGETICS_UNITS)
  const poolIds = new Set(pool.map((c) => c.id))
  const rows = (ctx?.state.cards ?? []).filter((r) => poolIds.has(r.card_id))
  const rowById = new Map(rows.map((r) => [r.card_id, r]))
  const queue = buildCardQueue(
    pool,
    rowById,
    nowMs,
    newCardsPerDay(ctx),
    introducedToday(nowMs),
  )
  const counts = dueCardCounts(pool.length, rows, nowMs)
  return { pool, rows, rowById, queue, counts }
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
  const [now] = useState(() => Date.now())
  const totalCards = APOLOGETICS_UNITS.reduce((n, u) => n + u.cards.length, 0)
  const totalQuiz = APOLOGETICS_UNITS.reduce((n, u) => n + u.quiz.length, 0)
  const totalPrompts = APOLOGETICS_UNITS.reduce(
    (n, u) => n + u.prompts.length,
    0,
  )
  const done = APOLOGETICS_UNITS.filter(
    (u) => unitStatus(ctx, u) === 'completed',
  ).length
  const objections = objectionIndex(APOLOGETICS_UNITS)
  // Due count derived from saved rows + the daily new-card cap;
  // null until progress loads so no count is fabricated.
  const review = ctx ? reviewQueue(ctx, now) : null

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
        <p className="apologetics-actions">
          <Link href={OVERALL_VERDICT_HREF} className="apologetics-button">
            Overall summary and verdict
          </Link>
          <Link href={OBJECTION_FINDER_HREF} className="apologetics-button">
            Objection finder ({objections.length})
          </Link>
          <Link href={REVIEW_HREF} className="apologetics-button">
            {review
              ? `Review due (${review.queue.dueReviews} due · ${review.queue.newIncluded} new today)`
              : 'Review due'}
          </Link>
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

/* --------------------------- Argument map --------------------------- */

/**
 * Visual diagram of a unit's claim connections, derived from
 * `unit.connections` (from → relation → to, alternative + status).
 * Pure CSS flow (column on phones, wrapping row on wider screens),
 * no new dependencies. The same edges are repeated as a table —
 * the accessible text alternative — under a disclosure, so screen
 * readers and anyone who prefers text get every edge, relation,
 * alternative, and status without the diagram.
 */
function ArgumentMap({ unit }: { unit: ApologeticsUnit }) {
  const edges = argumentMapEdges(unit)
  if (edges.length === 0) return null
  return (
    <figure
      className="apologetics-map"
      aria-label={`Argument map: ${edges.length} connections`}
    >
      <figcaption className="apologetics-meta">
        Argument map — {edges.length}{' '}
        {edges.length === 1 ? 'connection' : 'connections'}, each with its
        alternative explanation
      </figcaption>
      <ol className="apologetics-map-edges">
        {edges.map((edge, i) => (
          <li key={i} className="apologetics-map-edge">
            <div className="apologetics-map-flow">
              <span className="apologetics-map-node">{edge.from}</span>
              <span className="apologetics-map-arrow">
                <span aria-hidden="true">↓</span> {edge.relation}{' '}
                <span aria-hidden="true">↓</span>
              </span>
              <span className="apologetics-map-node">{edge.to}</span>
            </div>
            <p className="apologetics-map-alternative">
              <em>Alternative:</em> {edge.alternative}
              <StatusBadge status={edge.status} />
            </p>
          </li>
        ))}
      </ol>
      <details className="apologetics-map-text">
        <summary>Text version of the argument map (table)</summary>
        <div className="apologetics-map-table-wrap">
          <table className="apologetics-map-table">
            <caption>
              Argument map for {unit.title}: every connection, its
              relation, alternative explanation, and claim status.
            </caption>
            <thead>
              <tr>
                <th scope="col">From</th>
                <th scope="col">Relation</th>
                <th scope="col">To</th>
                <th scope="col">Alternative</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {edges.map((edge, i) => (
                <tr key={i}>
                  <td>{edge.from}</td>
                  <td>{edge.relation}</td>
                  <td>{edge.to}</td>
                  <td>{edge.alternative}</td>
                  <td>{edge.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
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

      {apologeticsLectureFor(unit.id) && (
        <ApologeticsLecturePlayer lecture={apologeticsLectureFor(unit.id)!} />
      )}

      {unit.sections.map((section) => (
        <section
          key={section.id}
          id={argumentSectionAnchor(section.id)}
          className="apologetics-card apologetics-anchor"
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
                  <ApologeticsCitationLine item={bullet} />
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
          <ArgumentMap unit={unit} />
          <ul className="apologetics-bullets">
            {unit.connections.map((c, i) => (
              <li key={i}>
                <p>
                  <StatusBadge status={c.status} />
                </p>
                <p>
                  <strong>{c.from}</strong> → <strong>{c.to}</strong>:{' '}
                  {c.relation} <em>Alternative:</em> {c.alternative}
                  <ApologeticsCitationLine item={c} />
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

/**
 * One SM-2 card session, shared by the per-unit deck and the
 * cross-unit due queue. Grades are Again/Hard/Good/Easy (quality
 * 0/3/4/5, same mapping as Study) through gradeCardSm2, which
 * reads the saved row's ease/interval/repetitions — progression
 * is never reset by a fixed interval. Again requeues at the end
 * of the session. Signed-out grades land in the local-state
 * mirror; signed-in grades sync via /api/state (section
 * `apologetics`, existing schema, no migration).
 *
 * The session list is snapshotted on mount: parents remount (key)
 * to start a fresh session, so optimistic grading never reshuffles
 * the queue under the student.
 */
function SrsSession({
  initialCards,
  ctx,
  cardMeta,
  empty,
  finishedActions,
}: {
  initialCards: ApologeticsCard[]
  ctx: SectionContext | null
  /** Meta line above each card (position supplied by the session). */
  cardMeta: (card: ApologeticsCard, position: string) => ReactNode
  empty: ReactNode
  finishedActions: (restart: () => void) => ReactNode
}) {
  // Snapshot the starting list: parents recompute the queue after
  // each grade (local mode reloads state), and the session must
  // not turn into the empty state or lose its restart deck.
  const [initial] = useState<ApologeticsCard[]>(() => initialCards)
  const [session, setSession] = useState<ApologeticsCard[]>(() => initial)
  const [total, setTotal] = useState(() => initial.length)
  const [doneCount, setDoneCount] = useState(0)
  const [revealed, setRevealed] = useState(false)
  // Cards graded this session, with their latest SM-2 row: a
  // requeued Again card must grade from its just-saved row, not
  // the stale snapshot in ctx (signed-in posts don't reload).
  const gradedRows = useRef(
    new Map<string, { ease: number; interval_days: number; repetitions: number; due_at: string }>(),
  )
  const card = session[0]

  const grade = (quality: number) => {
    if (!card) return
    const now = Date.now()
    const row =
      gradedRows.current.get(card.id) ??
      ctx?.state.cards.find((c) => c.card_id === card.id) ??
      null
    const wasNew = !row
    const next = gradeCardSm2(
      row ? { card_id: card.id, ...row } : null,
      quality,
      now,
    )
    gradedRows.current.set(card.id, {
      ease: next.ease,
      interval_days: next.intervalDays,
      repetitions: next.repetitions,
      due_at: next.dueAt,
    })
    if (wasNew) {
      const key = introducedTodayKey(SECTION, now)
      const introduced = Number(window.localStorage.getItem(key) ?? 0) || 0
      window.localStorage.setItem(key, String(introduced + 1))
    }
    if (ctx) {
      void ctx.post(
        {
          type: 'gradeCard',
          cardId: card.id,
          ease: next.ease,
          intervalDays: next.intervalDays,
          repetitions: next.repetitions,
          dueAt: next.dueAt,
        },
        { reload: false },
      )
    }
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

  if (initial.length === 0) return <>{empty}</>
  if (!card) {
    return (
      <article className="apologetics-card" data-card-id="end">
        <p className="apologetics-meta">Deck complete</p>
        <h2>{doneCount} cards reviewed</h2>
        <p className="apologetics-actions">{finishedActions(restart)}</p>
      </article>
    )
  }
  return (
    <article className="apologetics-card" data-card-id={card.id}>
      <p className="apologetics-meta">
        {cardMeta(card, `Card ${doneCount + 1} of ${total}`)}
      </p>
      <h2>{card.front}</h2>
      {revealed ? (
        <>
          <p>
            {card.back}
            <ApologeticsCitationLine item={card} />
          </p>
          <p className="apologetics-actions">
            <button
              type="button"
              className="apologetics-button apologetics-button-ghost"
              onClick={() => grade(0)}
            >
              Again
            </button>
            <button
              type="button"
              className="apologetics-button apologetics-button-ghost"
              onClick={() => grade(3)}
            >
              Hard
            </button>
            <button
              type="button"
              className="apologetics-button"
              onClick={() => grade(4)}
            >
              Good
            </button>
            <button
              type="button"
              className="apologetics-button apologetics-button-ghost"
              onClick={() => grade(5)}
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
        </p>
      )}
    </article>
  )
}

export function ApologeticsCards({
  unit,
  homeHref,
}: {
  unit: ApologeticsUnit
  homeHref: string
}) {
  const { ctx, error } = useApologeticsState()
  const graded = new Set((ctx?.state.cards ?? []).map((c) => c.card_id))
  const gradedInUnit = unit.cards.filter((c) => graded.has(c.id)).length

  return (
    <main className="apologetics-page">
      <p>
        <Link href={unitHref(unit)} className="apologetics-back">
          ← {unit.title}
        </Link>{' '}
        ·{' '}
        <Link href={homeHref} className="apologetics-back">
          Apologetics home
        </Link>{' '}
        ·{' '}
        <Link href={REVIEW_HREF} className="apologetics-back">
          Review due
        </Link>
      </p>
      <p className="apologetics-eyebrow">Flashcards</p>
      <h1 className="apologetics-page-title">{unit.title}</h1>
      <p className="apologetics-meta">
        {gradedInUnit}/{unit.cards.length} graded in your progress ·
        Again/Hard/Good/Easy schedule each card (SM-2) — the{' '}
        <Link href={REVIEW_HREF}>cross-unit due queue</Link> collects
        what is due across every unit.
      </p>
      <SyncNotice error={error} />
      <SrsSession
        initialCards={unit.cards}
        ctx={ctx}
        cardMeta={(_card, position) => position}
        empty={<p className="apologetics-meta">No flashcards in this unit.</p>}
        finishedActions={(restart) => (
          <>
            <button type="button" className="apologetics-button" onClick={restart}>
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
          </>
        )}
      />
    </main>
  )
}

/* ------------------------- Objection finder ------------------------- */

/**
 * Search every unit's objections by what a person actually says,
 * filtered by setting. The index is derived from unit data
 * (objectionIndex) — no hand-maintained list. Each hit shows the
 * three-sentence response and links to the unit section it
 * points at. Works signed out; no progress involved.
 */
export function ApologeticsObjectionFinder({
  homeHref,
}: {
  homeHref: string
}) {
  const [query, setQuery] = useState('')
  const [setting, setSetting] = useState('')
  const index = objectionIndex(APOLOGETICS_UNITS)
  const settings = objectionSettings(index)
  const results = filterObjections(index, query, setting)

  return (
    <main className="apologetics-page">
      <p>
        <Link href={homeHref} className="apologetics-back">
          ← Apologetics
        </Link>
      </p>
      <header className="apologetics-header">
        <p className="apologetics-eyebrow">Objection finder</p>
        <h1>What they say — and a first answer</h1>
        <p>
          Every objection from every unit, indexed from the units
          themselves. Search the words a person actually says, filter
          by setting, read the three-sentence response, then open the
          unit section behind it.
        </p>
        <p className="apologetics-meta" role="status">
          {results.length} of {index.length} objections ·{' '}
          {APOLOGETICS_UNITS.length} units · {settings.length} settings
        </p>
        <div className="apologetics-finder-controls">
          <label className="apologetics-finder-field">
            Search what they say
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. Constantine, suffering, science"
            />
          </label>
          <label className="apologetics-finder-field">
            Filter by setting
            <input
              type="search"
              value={setting}
              onChange={(e) => setSetting(e.target.value)}
              placeholder="e.g. classroom, friend, pastoral"
            />
          </label>
        </div>
      </header>

      {results.length === 0 ? (
        <article className="apologetics-card">
          <h2>No objection matches</h2>
          <p>
            Nothing in the index says it that way
            {setting ? ` in a setting matching “${setting}”` : ''}. Try
            fewer words, or clear the setting filter.
          </p>
          <p className="apologetics-actions">
            <button
              type="button"
              className="apologetics-button"
              onClick={() => {
                setQuery('')
                setSetting('')
              }}
            >
              Clear search and filter
            </button>
          </p>
        </article>
      ) : (
        results.map((entry, i) => (
          <article
            key={`${entry.unitId}-${i}`}
            className="apologetics-card apologetics-objection"
            data-objection-unit={entry.unitId}
          >
            <p className="apologetics-meta">
              {entry.setting} · Track {entry.trackId} · {entry.unitTitle}
            </p>
            <h2>“{entry.says}”</h2>
            <p>{entry.response}</p>
            <p className="apologetics-actions">
              <Link href={entry.href} className="apologetics-button">
                Read in {entry.unitTitle} — {entry.sectionTitle} →
              </Link>
            </p>
          </article>
        ))
      )}
    </main>
  )
}

/* ------------------------ Overall verdict ------------------------- */

/**
 * Minimal inline-markdown rendering for the judge's verbatim text:
 * **bold**, *italic*, and `code` only. The stored strings keep
 * their markdown markers so the shipped text stays character-for-
 * character the judge's; nothing else is interpreted.
 */
function renderInlineMarkdown(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g)
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i}>{part.slice(2, -2)}</strong>
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={i}>{part.slice(1, -1)}</em>
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return <code key={i}>{part.slice(1, -1)}</code>
    }
    return part
  })
}

function OverallVerdictBlocks({ blocks }: { blocks: OverallVerdictBlock[] }) {
  return (
    <>
      {blocks.map((block, i) =>
        block.kind === 'list' ? (
          <ul key={i} className="apologetics-bullets">
            {block.items.map((item, j) => (
              <li key={j}>
                <p>{renderInlineMarkdown(item)}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p key={i}>{renderInlineMarkdown(block.text)}</p>
        ),
      )}
    </>
  )
}

/**
 * Curriculum-level summary and verdict. The verdict text is an
 * independent agent's, produced blind (no site history, owner
 * identity or tradition, or desired outcome in its input — only
 * the topic, task, pre-stated criteria, and every unit's verdict,
 * evidence bullets, and cited sources) and shipped unaltered in
 * src/lib/apologetics/overall-verdict.ts. The framing copy here is
 * the site's own and is kept separate from the judge's sections;
 * all counts are derived from unit data at render.
 */
export function ApologeticsOverallVerdict({
  homeHref,
}: {
  homeHref: string
}) {
  const stats = overallVerdictInputStats(APOLOGETICS_UNITS)
  const verdicts = unitVerdictIndex(APOLOGETICS_UNITS)
  // Resolve the judge's [S…] bibliography citations to registry
  // sources, derived in the same first-citation order the input
  // package used.
  const sourceIndex = overallVerdictSourceIndex(APOLOGETICS_UNITS)
  const judgeText = OVERALL_VERDICT_SECTIONS.flatMap((section) =>
    section.blocks.flatMap((block) =>
      block.kind === 'list' ? block.items : [block.text],
    ),
  ).join('\n')
  const citedSources = citedBibliographyIds(judgeText)
    .map((bibId) => {
      const source = SOURCE_BY_ID.get(sourceIndex.get(bibId) ?? '')
      return source ? { bibId, source } : null
    })
    .filter((entry) => entry !== null)
  return (
    <main className="apologetics-page">
      <p>
        <Link href={homeHref} className="apologetics-back">
          ← Apologetics
        </Link>
      </p>
      <header className="apologetics-header">
        <p className="apologetics-eyebrow">
          All {APOLOGETICS_TRACKS.length} tracks · overall summary and
          verdict
        </p>
        <h1>Overall summary and verdict</h1>
        <p>
          Every unit in this curriculum lands its own verdict. This page
          is the verdict on the whole: across all {stats.units} units
          taken together, which side is more likely right, and with what
          weight?
        </p>
        <p>
          It was judged blind. An independent agent with no prior
          context — no site history, no owner identity or tradition, no
          desired outcome — received only the topic, the task, judging
          criteria and weighting rules fixed before judging, and the
          full evidence package behind the unit verdicts: every
          unit&apos;s verdict, its {stats.evidenceBullets} evidence
          bullets with claim-status labels, and the {stats.citations}{' '}
          citations to {stats.distinctSources} distinct sources behind
          them. It was instructed to check the unit verdicts against
          those sources, discount one-sided source bases and
          double-counted evidence, and weight by centrality and
          evidence quality rather than unit count. The sections below
          are its output, shipped unaltered; this introduction is the
          only site-written copy on the page.
        </p>
        <p className="apologetics-meta" role="status">
          Judged {OVERALL_VERDICT_DATE} · {stats.units} unit verdicts ·{' '}
          {stats.evidenceBullets} evidence bullets · {stats.distinctSources}{' '}
          distinct cited sources
        </p>
      </header>

      {OVERALL_VERDICT_SECTIONS.map((section) => (
        <section
          key={section.title}
          className="apologetics-card"
          aria-label={section.title}
        >
          <h2>{section.title}</h2>
          <OverallVerdictBlocks blocks={section.blocks} />
        </section>
      ))}

      {citedSources.length > 0 && (
        <section
          className="apologetics-card"
          aria-label="Sources cited in the verdict"
        >
          <h2>Sources cited in the verdict</h2>
          <p>
            The judge cited sources by the bibliography ids of its input
            package. Resolved against the source registry, in the order
            cited:
          </p>
          <ul className="apologetics-sources">
            {citedSources.map(({ bibId, source }) => (
              <li key={bibId}>
                [{bibId}]{' '}
                <a href={source.url} target="_blank" rel="noreferrer">
                  {source.title}
                </a>{' '}
                <span className="apologetics-meta">({source.kind})</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="apologetics-card" aria-label="Unit verdicts">
        <h2>Unit verdicts</h2>
        <p>
          The {verdicts.length} unit-level verdicts the overall verdict
          was judged from, in curriculum order. Each links to the
          honest-limits section of its unit, where the verdict sits
          with the evidence behind it.
        </p>
        {APOLOGETICS_TRACKS.map((track) => {
          const trackVerdicts = verdicts.filter(
            (v) => v.trackId === track.id,
          )
          if (trackVerdicts.length === 0) return null
          return (
            <div key={track.id} className="apologetics-unit-entry">
              <p className="apologetics-meta">Track {track.id}</p>
              <h3>{track.title}</h3>
              <ul className="apologetics-bullets">
                {trackVerdicts.map((entry) => (
                  <li key={entry.unitId}>
                    <p>
                      <Link href={entry.href}>{entry.unitTitle}</Link>
                      <StatusBadge status={entry.status} />
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
        <p className="apologetics-actions">
          <Link
            href={homeHref}
            className="apologetics-button apologetics-button-ghost"
          >
            ← Apologetics home
          </Link>
          <Link href={OBJECTION_FINDER_HREF} className="apologetics-button">
            Objection finder
          </Link>
        </p>
      </section>
    </main>
  )
}

/* --------------------------- Review queue --------------------------- */

/**
 * Cross-unit SRS due queue: due reviews from every unit first
 * (uncapped), then new cards up to today's daily allowance
 * (buildCardQueue + introducedToday, same machinery as Study).
 * Signed out, rows come from the local-state mirror; signed in,
 * from /api/state section=apologetics. Same schema either way.
 */
export function ApologeticsReview({ homeHref }: { homeHref: string }) {
  const { ctx, error } = useApologeticsState()
  const [sessionKey, setSessionKey] = useState(0)
  const [now, setNow] = useState(() => Date.now())
  const review = ctx ? reviewQueue(ctx, now) : null
  const cap = newCardsPerDay(ctx)
  const nextDue = review
    ? review.rows
        .map((r) => r.due_at)
        .filter((d) => new Date(d).getTime() > now)
        .sort()[0]
    : undefined
  const unitById = new Map(APOLOGETICS_UNITS.map((u) => [u.id, u]))

  return (
    <main className="apologetics-page">
      <p>
        <Link href={homeHref} className="apologetics-back">
          ← Apologetics
        </Link>{' '}
        ·{' '}
        <Link href={OBJECTION_FINDER_HREF} className="apologetics-back">
          Objection finder
        </Link>
      </p>
      <p className="apologetics-eyebrow">Review</p>
      <h1 className="apologetics-page-title">Due across every unit</h1>
      <SyncNotice error={error} />
      {!ctx || !review ? (
        <p className="apologetics-meta" role="status">
          Loading your review queue…
        </p>
      ) : (
        <>
          <p className="apologetics-meta" role="status">
            {review.queue.dueReviews} due for review ·{' '}
            {review.queue.newIncluded} new today
            {review.queue.newHeldBack > 0
              ? ` (${review.queue.newHeldBack} new held back by the daily cap)`
              : ''}{' '}
            · {review.counts.newCards} new in total ·{' '}
            {review.pool.length} cards across {APOLOGETICS_UNITS.length}{' '}
            units
          </p>
          <p className="apologetics-review-cap">
            <label>
              New cards/day{' '}
              <select
                value={cap}
                onChange={(e) => {
                  void ctx
                    .post({
                      type: 'setSetting',
                      key: `${SECTION}.newCardsPerDay`,
                      value: e.target.value,
                    })
                    .then(() => setSessionKey((k) => k + 1))
                }}
              >
                {[5, 10, 20, 40].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
                <option value={0}>No cap</option>
              </select>
            </label>{' '}
            <span className="apologetics-meta">
              Due reviews are never capped; the cap only paces new cards.
            </span>
          </p>
          <SrsSession
            key={sessionKey}
            initialCards={review.queue.queue as ApologeticsCard[]}
            ctx={ctx}
            cardMeta={(card, position) => {
              const unit = unitById.get(card.unitId)
              return (
                <>
                  {position}
                  {unit ? (
                    <>
                      {' · '}
                      <Link href={unitHref(unit)}>{unit.title}</Link>
                    </>
                  ) : null}
                </>
              )
            }}
            empty={
              <article className="apologetics-card" data-card-id="end">
                <p className="apologetics-meta">Queue empty</p>
                <h2>Nothing due right now</h2>
                <p>
                  {nextDue
                    ? `Next card comes due ${new Date(nextDue).toLocaleDateString()}. `
                    : ''}
                  {review.counts.newCards > 0
                    ? 'New cards are held back by today’s cap — raise it above, or come back tomorrow.'
                    : 'Every card has been introduced and none is due.'}
                </p>
                <p className="apologetics-actions">
                  <Link href={homeHref} className="apologetics-button">
                    Back to units
                  </Link>
                  <Link
                    href={OBJECTION_FINDER_HREF}
                    className="apologetics-button apologetics-button-ghost"
                  >
                    Objection finder
                  </Link>
                </p>
              </article>
            }
            finishedActions={() => (
              <>
                <button
                  type="button"
                  className="apologetics-button"
                  onClick={() => {
                    void ctx.reload().then(() => {
                      setNow(Date.now())
                      setSessionKey((k) => k + 1)
                    })
                  }}
                >
                  Check for more due
                </button>
                <Link
                  href={homeHref}
                  className="apologetics-button apologetics-button-ghost"
                >
                  Back to units
                </Link>
              </>
            )}
          />
        </>
      )}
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
                <ApologeticsCitationLine item={item} />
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
