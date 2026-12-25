'use client'

import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type TouchEvent,
} from 'react'
import Diagram from '@/components/Etch/Diagram'
import { CitationLine } from '@/components/Study/CitationLine'
import { LocalMergePrompt } from '@/components/Study/AuthForms'
import type { SectionContext, SectionState } from '@/components/Study/StudySection'
import { applyLocalAction, loadLocalState } from '@/lib/study/local-state'
import { dailyQuizItems } from '@/lib/big-ideas/content'
import {
  BIG_IDEAS_LESSONS,
  BIG_IDEAS_TRACKS,
  lessonPath,
} from '@/lib/big-ideas/tracks'
import type { VisualLesson, VisualTrack } from '@/lib/big-ideas/types'
import { computeStreak } from '@/lib/study/polish-logic'

/**
 * Etch (visual microlearning) client surfaces: home, lesson player,
 * daily quiz. Product name Etch on etch.* hosts; progress is stored
 * under the stable internal section key `big-ideas` via the shared
 * section-keyed state machinery (topics = lesson completion,
 * settings = resume position, quiz attempts, activity/streak;
 * signed-out localStorage merges on sign-in like study sections).
 */

const SECTION = 'big-ideas' as const

export function lessonHref(lesson: VisualLesson): string {
  return lessonPath(lesson)
}

function todayKey(): string {
  return new Date().toISOString().slice(0, 10)
}

/**
 * Progress state with signed-out local fallback. Mirrors
 * useSectionState's contract, except a 503 (no database binding,
 * e.g. local `next start`) also falls back to browser-local
 * progress with an honest notice instead of blocking the player:
 * lessons are public and must render without persistence. Signed-in
 * writes go through /api/state section=big-ideas as usual.
 */
function useEtchState(): { ctx: SectionContext | null; error: string } {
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
  return {
    ctx: { state, post, reload: load, openUnit: () => {} },
    error,
  }
}

function completedIds(
  topics: Array<{ topic_id: string; status: string }> | undefined,
): Set<string> {
  return new Set(
    (topics ?? []).filter((t) => t.status === 'done').map((t) => t.topic_id),
  )
}

/* ------------------------------- Home ------------------------------- */

export function EtchHome() {
  const { ctx, error } = useEtchState()
  const lessons = BIG_IDEAS_LESSONS
  const done = completedIds(ctx?.state.topics)
  const streak = ctx
    ? computeStreak(
        ctx.state.activity.map((a) => a.day),
        todayKey(),
      )
    : null
  const quizToday = ctx?.state.quizAttempts.filter(
    (a) => a.scope === 'daily' && a.created_at.slice(0, 10) === todayKey(),
  )

  return (
    <main className="etch-page">
      <header className="etch-header">
        <p className="etch-eyebrow">Visual microlearning</p>
        <h1>Etch</h1>
        <p>
          Two-minute lessons where the diagram carries the explanation.
          Every card cites a vetted source. Browse freely — sign in only
          to save and sync progress.
        </p>
        {streak !== null && streak > 0 && (
          <p className="etch-meta" role="status">
            {streak}-day streak
          </p>
        )}
        {error && (
          <p className="etch-alert" role="alert">
            Sync unavailable ({error}) — progress is kept in this browser
            for now.
          </p>
        )}
      </header>
      <LocalMergePrompt />

      <section className="etch-card etch-quiz-entry" aria-label="Daily quiz">
        <h2>{ctx && done.size === 0 ? 'Daily quiz — locked' : 'Daily quiz'}</h2>
        {done.size === 0 ? (
          <p>
            Finish a lesson to unlock today’s questions — the daily quiz
            draws only from lessons you have completed.
          </p>
        ) : quizToday && quizToday.length > 0 ? (
          <p>
            Done today: {quizToday[quizToday.length - 1].score}/
            {quizToday[quizToday.length - 1].total}. Retake any time.
          </p>
        ) : (
          <p>A few questions from lessons you have completed.</p>
        )}
        {done.size > 0 && (
          <p>
            <Link href="/quiz" className="etch-button">
              {quizToday && quizToday.length > 0 ? 'Retake today’s quiz' : 'Start today’s quiz'}
            </Link>
          </p>
        )}
      </section>

      {BIG_IDEAS_TRACKS.map((track) => {
        const trackDone = track.lessons.filter((l) => done.has(l.id)).length
        return (
          <section key={track.id} aria-label={`${track.title} lessons`}>
            <h2 className="etch-topic">
              <Link href={`/${track.id}`}>{track.title}</Link>
            </h2>
            <p>{track.summary}</p>
            <p className="etch-meta">
              {track.lessons.length} lessons · {trackDone} completed
            </p>
            <div className="etch-lesson-grid">
              {track.lessons.map((lesson) => (
                <LessonCard
                  key={lesson.id}
                  lesson={lesson}
                  done={done.has(lesson.id)}
                  resume={Number(
                    ctx?.state.settings[`big-ideas.resume.${lesson.id}`] ?? 0,
                  )}
                />
              ))}
            </div>
          </section>
        )
      })}
      <p className="etch-meta">
        {done.size}/{lessons.length} lessons completed across{' '}
        {BIG_IDEAS_TRACKS.length}{' '}
        {BIG_IDEAS_TRACKS.length === 1 ? 'track' : 'tracks'}
      </p>
    </main>
  )
}

function LessonCard({
  lesson,
  done,
  resume,
}: {
  lesson: VisualLesson
  done: boolean
  resume: number
}) {
  const inProgress = !done && resume > 0 && resume < lesson.cards.length
  return (
    <article className="etch-card">
      <p className="etch-meta">
        {lesson.cards.length} cards · {lesson.quiz.length} quiz questions
        {done
          ? ' · completed'
          : inProgress
            ? ` · resume at card ${resume + 1}`
            : ''}
      </p>
      <h3>
        <Link href={lessonHref(lesson)}>{lesson.title}</Link>
      </h3>
      <p>{lesson.summary}</p>
      <p>
        <Link href={lessonHref(lesson)} className="etch-button">
          {done ? 'Review lesson' : inProgress ? 'Resume lesson' : 'Start lesson'}
        </Link>
      </p>
    </article>
  )
}

/* --------------------------- Track index --------------------------- */

export function EtchTrack({
  track,
  homeHref,
}: {
  track: VisualTrack
  homeHref: string
}) {
  const { ctx, error } = useEtchState()
  const done = completedIds(ctx?.state.topics)
  const trackDone = track.lessons.filter((l) => done.has(l.id)).length
  return (
    <main className="etch-page">
      <p>
        <Link href={homeHref} className="etch-back">
          ← Etch
        </Link>
      </p>
      <header className="etch-header">
        <p className="etch-eyebrow">Etch track</p>
        <h1>{track.title}</h1>
        <p>{track.summary}</p>
        <p className="etch-meta">
          {track.lessons.length} lessons · {trackDone} completed ·{' '}
          {track.lessons.reduce((n, l) => n + l.cards.length, 0)} cards
        </p>
        {error && (
          <p className="etch-alert" role="alert">
            Sync unavailable ({error}) — progress is kept in this browser
            for now.
          </p>
        )}
      </header>
      <div className="etch-lesson-grid">
        {track.lessons.map((lesson) => (
          <LessonCard
            key={lesson.id}
            lesson={lesson}
            done={done.has(lesson.id)}
            resume={Number(
              ctx?.state.settings[`big-ideas.resume.${lesson.id}`] ?? 0,
            )}
          />
        ))}
      </div>
    </main>
  )
}

/* ----------------------------- Lesson ------------------------------ */

export function EtchLesson({
  lesson,
  homeHref,
}: {
  lesson: VisualLesson
  /** Etch home for this host: `/` on etch hosts, `/etch` on previews. */
  homeHref: string
}) {
  const { ctx, error } = useEtchState()
  const router = useRouter()
  const searchParams = useSearchParams()
  const cardParam = Number(searchParams.get('card') ?? '')
  const resumeSetting = Number(
    ctx?.state.settings[`big-ideas.resume.${lesson.id}`] ?? 0,
  )
  const [index, setIndex] = useState<number | null>(null)
  const touchStartX = useRef<number | null>(null)
  const markedRef = useRef<string>('')

  // Initial position: explicit ?card= wins (deep link / refresh /
  // Back), else the saved resume position, else the first card.
  useEffect(() => {
    if (index !== null || !ctx) return
    const fromParam =
      Number.isInteger(cardParam) && cardParam >= 1
        ? Math.min(cardParam - 1, lesson.cards.length)
        : null
    const frame = requestAnimationFrame(() => {
      setIndex(
        fromParam ??
          Math.min(Math.max(resumeSetting, 0), lesson.cards.length - 1),
      )
    })
    return () => cancelAnimationFrame(frame)
  }, [ctx, index, cardParam, resumeSetting, lesson.cards.length])

  // Back/forward: follow ?card= changes after initial mount.
  useEffect(() => {
    if (index === null) return
    if (Number.isInteger(cardParam) && cardParam >= 1) {
      const target = Math.min(cardParam - 1, lesson.cards.length)
      if (target !== index) {
        const frame = requestAnimationFrame(() => setIndex(target))
        return () => cancelAnimationFrame(frame)
      }
    }
  }, [cardParam, index, lesson.cards.length])

  const goTo = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(next, lesson.cards.length))
      setIndex(clamped)
      router.push(`${lessonHref(lesson)}?card=${clamped + 1}`, {
        scroll: false,
      })
      if (ctx) {
        void ctx.post(
          {
            type: 'setSetting',
            key: `big-ideas.resume.${lesson.id}`,
            value: String(Math.min(clamped, lesson.cards.length - 1)),
          },
          { reload: false },
        )
      }
    },
    [ctx, lesson, router],
  )

  const atEnd = index !== null && index >= lesson.cards.length

  // Completion / in-progress marking, once per state transition.
  useEffect(() => {
    if (!ctx || index === null) return
    const status = atEnd ? 'done' : 'in-progress'
    const current = ctx.state.topics.find((t) => t.topic_id === lesson.id)
    if (current?.status === 'done' && status !== 'done') return
    if (current?.status === status) return
    const mark = `${lesson.id}:${status}`
    if (markedRef.current === mark) return
    markedRef.current = mark
    void ctx.post(
      { type: 'setTopic', topicId: lesson.id, status },
      { reload: false },
    )
  }, [ctx, index, atEnd, lesson.id])

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (index === null) return
      if (event.key === 'ArrowRight') goTo(index + 1)
      if (event.key === 'ArrowLeft') goTo(index - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [goTo, index])

  if (index === null) {
    return (
      <main className="etch-page">
        <p className="etch-meta" role="status">
          Loading lesson…
        </p>
      </main>
    )
  }

  const card = atEnd ? null : lesson.cards[index]

  function onTouchStart(event: TouchEvent) {
    touchStartX.current = event.touches[0]?.clientX ?? null
  }
  function onTouchEnd(event: TouchEvent) {
    const start = touchStartX.current
    touchStartX.current = null
    if (start === null) return
    const end = event.changedTouches[0]?.clientX ?? start
    if (end - start <= -48) goTo(index! + 1)
    else if (end - start >= 48) goTo(index! - 1)
  }

  return (
    <main className="etch-page etch-lesson">
      <p>
        <Link href={homeHref} className="etch-back">
          ← Etch
        </Link>
      </p>
      <p className="etch-eyebrow">
        {lesson.topic} · {lesson.title}
      </p>
      {error && (
        <p className="etch-alert" role="alert">
          Sync unavailable ({error}) — progress is kept in this browser for now.
        </p>
      )}
      <div
        className="etch-progress"
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={lesson.cards.length}
        aria-valuenow={Math.min(index + 1, lesson.cards.length)}
        aria-label={`Card ${Math.min(index + 1, lesson.cards.length)} of ${lesson.cards.length}`}
      >
        <span
          style={{
            width: `${(Math.min(index + 1, lesson.cards.length) / lesson.cards.length) * 100}%`,
          }}
        />
      </div>
      <div className="etch-dots" aria-hidden="true">
        {lesson.cards.map((c, i) => (
          <span key={c.id} className={i <= index ? 'on' : ''} />
        ))}
      </div>

      {card ? (
        <article
          className="etch-card etch-player"
          data-card-id={card.id}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <p className="etch-meta">
            Card {index + 1} of {lesson.cards.length}
          </p>
          <h1 className="etch-card-title">{card.title}</h1>
          <Diagram spec={card.visual} />
          <p className="etch-card-text">{card.text}</p>
          <p className="etch-citation">
            <CitationLine item={card} />
          </p>
        </article>
      ) : (
        <article className="etch-card etch-player" data-card-id="end">
          <p className="etch-meta">Lesson complete</p>
          <h1 className="etch-card-title">That’s the orientation</h1>
          <p className="etch-card-text">
            Two minutes buys the shape of the idea, not mastery. The sources
            below carry the full treatment.
          </p>
          <h2 className="etch-go-deeper">Go deeper</h2>
          <ul className="etch-sources">
            {lesson.sources.map((source) => (
              <li key={source.url}>
                <a href={source.url} target="_blank" rel="noreferrer">
                  {source.title}
                </a>{' '}
                <span className="etch-meta">({source.kind})</span>
              </li>
            ))}
          </ul>
          <p>
            <Link href="/quiz" className="etch-button">
              Take today’s quiz
            </Link>{' '}
            <button type="button" className="etch-button etch-button-ghost" onClick={() => goTo(0)}>
              Restart lesson
            </button>
          </p>
        </article>
      )}

      <nav className="etch-controls" aria-label="Lesson navigation">
        <button
          type="button"
          className="etch-button etch-button-ghost"
          disabled={index === 0}
          onClick={() => goTo(index - 1)}
        >
          ← Back
        </button>
        {!atEnd && (
          <button
            type="button"
            className="etch-button"
            onClick={() => goTo(index + 1)}
          >
            {index === lesson.cards.length - 1 ? 'Finish →' : 'Next →'}
          </button>
        )}
      </nav>
    </main>
  )
}

/* ------------------------------ Quiz ------------------------------- */

export function EtchQuiz({ homeHref }: { homeHref: string }) {
  const { ctx, error } = useEtchState()
  const done = useMemo(() => completedIds(ctx?.state.topics), [ctx])
  const items = useMemo(
    () => dailyQuizItems(BIG_IDEAS_LESSONS, done, todayKey()),
    [done],
  )
  const [position, setPosition] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const recordedRef = useRef(false)
  const finished = items.length > 0 && position >= items.length

  useEffect(() => {
    if (!finished || !ctx || recordedRef.current) return
    recordedRef.current = true
    void ctx.post(
      { type: 'recordQuiz', scope: 'daily', score, total: items.length },
      { reload: false },
    )
  }, [finished, ctx, score, items.length])

  if (!ctx && !error) {
    return (
      <main className="etch-page">
        <p className="etch-meta" role="status">
          Loading quiz…
        </p>
      </main>
    )
  }

  return (
    <main className="etch-page etch-quiz">
      <p>
        <Link href={homeHref} className="etch-back">
          ← Etch
        </Link>
      </p>
      <p className="etch-eyebrow">Daily quiz</p>
      <h1 className="etch-card-title">Today’s questions</h1>
      {error && (
        <p className="etch-alert" role="alert">
          Sync unavailable ({error}) — attempts are kept in this browser for now.
        </p>
      )}
      {items.length === 0 ? (
        <>
          <p>
            The daily quiz draws only from lessons you have completed.
            Finish one first:
          </p>
          {BIG_IDEAS_TRACKS.map((track) => (
            <div key={track.id}>
              <h2 className="etch-topic">{track.title}</h2>
              <ul className="etch-sources">
                {track.lessons.map((lesson) => (
                  <li key={lesson.id}>
                    <Link href={lessonHref(lesson)}>{lesson.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </>
      ) : finished ? (
        <article className="etch-card">
          <p className="etch-meta">Daily quiz complete</p>
          <h2>
            {score}/{items.length}
          </h2>
          <p>
            {score === items.length
              ? 'Clean sweep. Come back tomorrow for a fresh draw.'
              : 'Review the lesson cards behind the misses, then try again tomorrow.'}
          </p>
          <p>
            <Link href={homeHref} className="etch-button">
              Back to Etch home
            </Link>
          </p>
        </article>
      ) : (
        <article className="etch-card" data-quiz-id={items[position].item.id}>
          <p className="etch-meta">
            Question {position + 1} of {items.length} ·{' '}
            {items[position].lesson.title}
          </p>
          <h2 className="etch-question">{items[position].item.question}</h2>
          <div className="etch-options">
            {items[position].item.options.map((option, i) => {
              const item = items[position].item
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
                  className={`etch-option${state}`}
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
              <p className="etch-explanation" role="status">
                {picked === items[position].item.correct
                  ? 'Correct. '
                  : 'Not quite. '}
                {items[position].item.explanation}
                <CitationLine item={items[position].item} />
              </p>
              <p>
                <button
                  type="button"
                  className="etch-button"
                  onClick={() => {
                    setPicked(null)
                    setPosition((p) => p + 1)
                  }}
                >
                  {position === items.length - 1 ? 'See result →' : 'Next question →'}
                </button>
              </p>
            </>
          )}
        </article>
      )}
    </main>
  )
}
