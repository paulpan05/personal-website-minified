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
  entryKey,
  parseStoredQuizRun,
  resolveQuizRun,
  type QuizEntry,
  type SavedQuizRun,
} from '@/lib/big-ideas/quiz-run'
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
 * ?card= resolution (audit F3/F4/F8). Cards are 1-based in the URL;
 * cardCount + 1 is the end screen; anything else (0, negative,
 * fractional, non-numeric, beyond the end) is invalid and lands on
 * card 1 — a mistyped or shared link must never complete a lesson.
 */
export type CardParam =
  | { kind: 'missing' }
  | { kind: 'invalid' }
  | { kind: 'card'; index: number }
  | { kind: 'end' }

export function parseCardParam(
  raw: string | null,
  cardCount: number,
): CardParam {
  if (raw === null || raw === '') return { kind: 'missing' }
  const value = Number(raw)
  if (!Number.isInteger(value) || value < 1 || value > cardCount + 1) {
    return { kind: 'invalid' }
  }
  return value === cardCount + 1
    ? { kind: 'end' }
    : { kind: 'card', index: value - 1 }
}

/**
 * First mount: an explicit valid ?card= wins (deep link / refresh);
 * invalid lands on card 1; no param resumes an in-progress lesson
 * but a completed lesson restarts at card 1 (Review, audit F4 —
 * the saved resume position is capped at the last card).
 */
export function initialCardIndex(
  raw: string | null,
  cardCount: number,
  resume: number,
  done: boolean,
): number {
  const parsed = parseCardParam(raw, cardCount)
  if (parsed.kind === 'card') return parsed.index
  if (parsed.kind === 'end') return cardCount
  if (parsed.kind === 'invalid') return 0
  if (done) return 0
  return Math.min(Math.max(resume, 0), cardCount - 1)
}

/**
 * Back/Forward after mount: the URL is the truth, including the
 * no-param initial history entry, which is card 1 (audit F3 —
 * ignoring a missing param left card 2 on screen). Resume applies
 * only on first mount, never here.
 */
export function followedCardIndex(
  raw: string | null,
  cardCount: number,
  initialIndex = 0,
): number {
  const parsed = parseCardParam(raw, cardCount)
  if (parsed.kind === 'card') return parsed.index
  if (parsed.kind === 'end') return cardCount
  // The no-param entry is the initial mount position (card 1 for a
  // fresh/review open, the resume card for an in-progress one);
  // an invalid param entry was card 1. Never "stay put" (F3).
  return parsed.kind === 'missing' ? initialIndex : 0
}

/**
 * Days that count toward the Etch streak (audit F12): a lesson
 * completion or a recorded quiz attempt. Merely opening cards
 * writes an in-progress topic row (and generic activity) — that
 * must not mint a streak. Completion day comes from the done
 * topic's updated_at; Etch never rewrites a done row, so it stays
 * the completion date.
 */
export function etchStreakDays(
  topics: Array<{ status: string; updated_at?: string }> | undefined,
  quizAttempts: Array<{ created_at: string }> | undefined,
): string[] {
  const days = new Set<string>()
  for (const topic of topics ?? []) {
    if (topic.status === 'done' && topic.updated_at) {
      days.add(topic.updated_at.slice(0, 10))
    }
  }
  for (const attempt of quizAttempts ?? []) {
    days.add(attempt.created_at.slice(0, 10))
  }
  return [...days]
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
    ctx: { state, signedOut: localMode, post, reload: load, openUnit: () => {} },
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
        etchStreakDays(ctx.state.topics, ctx.state.quizAttempts),
        todayKey(),
      )
    : null
  const quizToday = ctx?.state.quizAttempts.filter(
    (a) => a.scope === 'daily' && a.created_at.slice(0, 10) === todayKey(),
  )
  // The primary start action sits above the fold on phone and
  // desktop (re-audit: explicit Start buttons were at y987/y944
  // behind a locked daily quiz). Next = in-progress lesson first,
  // else first unfinished, else review from the top.
  const resumeOf = (lesson: VisualLesson) =>
    Number(ctx?.state.settings[`big-ideas.resume.${lesson.id}`] ?? 0)
  const nextLesson =
    lessons.find(
      (l) => !done.has(l.id) && resumeOf(l) > 0 && resumeOf(l) < l.cards.length,
    ) ??
    lessons.find((l) => !done.has(l.id)) ??
    lessons[0]

  return (
    <main className="etch-page" id="main-content" tabIndex={-1}>
      <header className="etch-header etch-header-compact">
        <p className="etch-eyebrow">Visual microlearning</p>
        <h1>Etch</h1>
        <p>
          Two-minute lessons where the diagram carries the explanation.
          Every card cites a vetted source or is labeled synthesis.
          Progress saves in this browser as you go — sign in only to
          sync it across devices and hosts.
        </p>
        {streak !== null && streak > 0 && (
          <p className="etch-meta" role="status">
            {streak}-day streak — counts days you finish a lesson or a
            quiz; merely opening a lesson does not count.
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

      {nextLesson && (
        <section aria-label="Start here">
          <h2 className="etch-topic etch-start-heading">
            {done.has(nextLesson.id)
              ? 'Review a lesson'
              : resumeOf(nextLesson) > 0
                ? 'Continue where you left off'
                : 'Start here'}
          </h2>
          <LessonCard
            lesson={nextLesson}
            done={done.has(nextLesson.id)}
            resume={resumeOf(nextLesson)}
          />
        </section>
      )}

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
                  resume={resumeOf(lesson)}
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
  // Review starts at card 1, never the capped resume position (F4).
  const href = done ? `${lessonHref(lesson)}?card=1` : lessonHref(lesson)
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
        <Link href={href}>{lesson.title}</Link>
      </h3>
      <p>{lesson.summary}</p>
      <p>
        <Link href={href} className="etch-button">
          {done ? 'Review lesson' : inProgress ? 'Resume lesson' : 'Start lesson'}
        </Link>{' '}
        <Link
          href={`/quiz?lesson=${lesson.id}`}
          className="etch-button etch-button-ghost"
        >
          Lesson quiz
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
    <main className="etch-page" id="main-content" tabIndex={-1}>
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
      <h2 className="etch-topic">Lessons</h2>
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
  const cardRaw = searchParams.get('card')
  const resumeSetting = Number(
    ctx?.state.settings[`big-ideas.resume.${lesson.id}`] ?? 0,
  )
  const alreadyDone =
    ctx?.state.topics.some(
      (t) => t.topic_id === lesson.id && t.status === 'done',
    ) ?? false
  const [index, setIndex] = useState<number | null>(null)
  const touchStartX = useRef<number | null>(null)
  const markedRef = useRef<string>('')
  // Last ?card= value this component has accounted for. Back/Forward
  // is a *change* from it; the initial value (which may mean
  // "resume") must not be re-followed as card 1 after mount.
  const seenParamRef = useRef<string | null | undefined>(undefined)
  const initialIndexRef = useRef(0)
  // Completion is earned only by in-app navigation to the end
  // (Finish / Next / swipe / arrow past the last card). Arriving at
  // the end screen from a URL — deep link ?card=<len+1>, or Forward
  // back to such an entry — shows it without marking done (F8).
  const [earnedEnd, setEarnedEnd] = useState(false)

  // Initial position: explicit valid ?card= wins (deep link /
  // refresh), invalid lands on card 1, no param resumes an
  // in-progress lesson and restarts a completed one (F3/F4/F8).
  useEffect(() => {
    if (index !== null || !ctx) return
    seenParamRef.current = cardRaw
    const initial = initialCardIndex(
      cardRaw,
      lesson.cards.length,
      resumeSetting,
      alreadyDone,
    )
    initialIndexRef.current = initial
    const frame = requestAnimationFrame(() => setIndex(initial))
    return () => cancelAnimationFrame(frame)
  }, [ctx, index, cardRaw, resumeSetting, alreadyDone, lesson.cards.length])

  // Back/Forward: follow ?card= changes after initial mount,
  // including back to the no-param entry, which is card 1 (F3).
  useEffect(() => {
    if (index === null || seenParamRef.current === undefined) return
    if (cardRaw === seenParamRef.current) return
    seenParamRef.current = cardRaw
    const target = followedCardIndex(
      cardRaw,
      lesson.cards.length,
      initialIndexRef.current,
    )
    if (target !== index) {
      const frame = requestAnimationFrame(() => setIndex(target))
      return () => cancelAnimationFrame(frame)
    }
  }, [cardRaw, index, lesson.cards.length])

  const goTo = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(next, lesson.cards.length))
      if (clamped >= lesson.cards.length) setEarnedEnd(true)
      seenParamRef.current = String(clamped + 1)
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
  // The end screen reached by URL alone marks nothing (F8).
  useEffect(() => {
    if (!ctx || index === null) return
    const current = ctx.state.topics.find((t) => t.topic_id === lesson.id)
    if (atEnd && !earnedEnd && current?.status !== 'done') return
    const status = atEnd ? 'done' : 'in-progress'
    if (current?.status === 'done' && status !== 'done') return
    if (current?.status === status) return
    const mark = `${lesson.id}:${status}`
    if (markedRef.current === mark) return
    markedRef.current = mark
    void ctx.post(
      { type: 'setTopic', topicId: lesson.id, status },
      { reload: false },
    )
  }, [ctx, index, atEnd, earnedEnd, lesson.id])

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
      <main className="etch-page" id="main-content" tabIndex={-1}>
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
    <main className="etch-page etch-lesson" id="main-content" tabIndex={-1}>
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
          <p className="etch-meta">
            {alreadyDone || earnedEnd
              ? 'Lesson complete'
              : 'End of lesson — not marked complete'}
          </p>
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
            <Link href={`/quiz?lesson=${lesson.id}`} className="etch-button">
              Quiz this lesson
            </Link>{' '}
            <Link href="/quiz" className="etch-button etch-button-ghost">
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

/**
 * In-progress quiz persistence (audit F1; re-audit Dec 30, 2026).
 * Position, picks, score and the recorded flag live in
 * localStorage under an Etch-local key (not the shared section
 * state: this is device-local session state, and signed-in
 * attempts still record through /api/state). The run snapshots
 * its questions by namespaced identity (lessonId:questionId —
 * bare ids repeat across lessons) at start; for the daily quiz
 * that same-day snapshot is authoritative, so completing another
 * lesson (changing the draw pool) never erases or replaces an
 * in-progress or completed attempt. Resolution/migration rules
 * live in lib/big-ideas/quiz-run.ts. A finished run restores its
 * result with recorded=true so refreshing never re-records;
 * explicit Retake replays the same snapshot questions and
 * records a fresh attempt.
 */
function quizRunKey(scope: string): string {
  return `etch:quiz-run:v1:${scope}`
}

function loadQuizRun(scope: string) {
  try {
    return parseStoredQuizRun(window.localStorage.getItem(quizRunKey(scope)))
  } catch {
    return null
  }
}

function saveQuizRun(scope: string, run: SavedQuizRun): void {
  try {
    window.localStorage.setItem(quizRunKey(scope), JSON.stringify(run))
  } catch {
    // Storage full/blocked: the run simply will not survive refresh.
  }
}

export function EtchQuiz({ homeHref }: { homeHref: string }) {
  const { ctx, error } = useEtchState()
  const searchParams = useSearchParams()
  const lessonId = searchParams.get('lesson')
  const lesson = lessonId
    ? BIG_IDEAS_LESSONS.find((l) => l.id === lessonId)
    : undefined
  const scope = lesson ? `lesson:${lesson.id}` : 'daily'
  const done = useMemo(() => completedIds(ctx?.state.topics), [ctx])
  const draw = useMemo(
    () =>
      lesson
        ? lesson.quiz.map((item) => ({ lesson, item }))
        : dailyQuizItems(BIG_IDEAS_LESSONS, done, todayKey()),
    [done, lesson],
  )
  // Snapshot adopted at restore (or the draw, snapshotted then):
  // once a run starts, its questions are fixed for the scope, so
  // a changed completed-lesson pool cannot swap them mid-run.
  const [snapshot, setSnapshot] = useState<{
    scope: string
    items: QuizEntry[]
  } | null>(null)
  const items =
    snapshot && snapshot.scope === scope ? snapshot.items : draw
  const [position, setPosition] = useState(0)
  const [picks, setPicks] = useState<Array<number | null>>([])
  const [recorded, setRecorded] = useState(false)
  const recordingRef = useRef<string | null>(null)
  // Ready is per-scope: daily <-> lesson-quiz is a client-side
  // search-param change on this same component (no remount), so a
  // scope switch must re-restore instead of leaking the other
  // scope's position/picks into it.
  const [readyScope, setReadyScope] = useState<string | null>(null)
  const ready = readyScope === scope
  const score = items.reduce(
    (n, entry, i) => n + (picks[i] === entry.item.correct ? 1 : 0),
    0,
  )
  const finished = ready && items.length > 0 && position >= items.length
  const picked = picks[position] ?? null

  // Restore once ctx is known (daily draw needs the completed
  // set). resolveQuizRun adopts the same-day snapshot over a
  // recomputed draw; a fresh run snapshots today's draw now.
  useEffect(() => {
    if (ready || !ctx) return
    const resolved = resolveQuizRun({
      scope,
      lesson,
      draw,
      saved: loadQuizRun(scope),
      today: todayKey(),
      registry: BIG_IDEAS_LESSONS,
    })
    const frame = requestAnimationFrame(() => {
      setSnapshot({ scope, items: resolved.items })
      setPosition(resolved.position)
      setPicks(resolved.picks)
      setRecorded(resolved.recorded)
      setReadyScope(scope)
    })
    return () => cancelAnimationFrame(frame)
  }, [ready, ctx, scope, lesson, draw])

  // Persist every change after restore, so refresh/leave resumes
  // mid-quiz and a finished result reloads as the result (F1).
  useEffect(() => {
    if (!ready || items.length === 0) return
    saveQuizRun(scope, {
      day: scope === 'daily' ? todayKey() : null,
      itemKeys: items.map(entryKey),
      position,
      picks,
      score,
      recorded,
    })
  }, [ready, scope, items, position, picks, score, recorded])

  // Record a completed run exactly once: the recorded flag is
  // persisted before the post, so refreshing the result screen
  // cannot double-record. If the post fails, the flag is cleared
  // in storage so a later visit retries instead of losing it.
  useEffect(() => {
    if (!finished || !ctx || recorded) return
    // Synchronous in-flight guard: ctx identity can change (state
    // reload) before the recorded state lands, re-running this
    // effect and double-posting the attempt.
    const runKey = `${scope}:${items.map(entryKey).join(',')}:${score}`
    if (recordingRef.current === runKey) return
    recordingRef.current = runKey
    // Persist the flag synchronously, before the post, closing the
    // refresh-in-between double-record window.
    saveQuizRun(scope, {
      day: scope === 'daily' ? todayKey() : null,
      itemKeys: items.map(entryKey),
      position,
      picks,
      score,
      recorded: true,
    })
    const frame = requestAnimationFrame(() => setRecorded(true))
    void ctx
      .post(
        { type: 'recordQuiz', scope, score, total: items.length },
        { reload: false },
      )
      .then((ok) => {
        if (!ok) {
          recordingRef.current = null
          const saved = loadQuizRun(scope)
          if (saved?.itemKeys) {
            saveQuizRun(scope, {
              day: saved.day,
              itemKeys: saved.itemKeys,
              position: saved.position,
              picks: saved.picks,
              score: saved.score,
              recorded: false,
            })
          }
        }
      })
    return () => cancelAnimationFrame(frame)
  }, [finished, ctx, recorded, scope, score, items, position, picks])

  const retake = useCallback(() => {
    recordingRef.current = null
    setPosition(0)
    setPicks(items.map(() => null))
    setRecorded(false)
  }, [items])

  if (!ctx && !error) {
    return (
      <main className="etch-page" id="main-content" tabIndex={-1}>
        <p className="etch-meta" role="status">
          Loading quiz…
        </p>
      </main>
    )
  }

  const title = lesson ? `${lesson.title} quiz` : 'Today’s questions'
  const eyebrow = lesson ? 'Lesson quiz' : 'Daily quiz'
  const completeLabel = lesson ? 'Lesson quiz complete' : 'Daily quiz complete'

  return (
    <main className="etch-page etch-quiz" id="main-content" tabIndex={-1}>
      <p>
        <Link href={homeHref} className="etch-back">
          ← Etch
        </Link>
      </p>
      <p className="etch-eyebrow">{eyebrow}</p>
      <h1 className="etch-card-title">{title}</h1>
      {error && (
        <p className="etch-alert" role="alert">
          Sync unavailable ({error}) — attempts are kept in this browser for now.
        </p>
      )}
      {lessonId && !lesson ? (
        <>
          <p>No lesson matches that link.</p>
          <p>
            <Link href={homeHref} className="etch-button">
              Back to Etch home
            </Link>
          </p>
        </>
      ) : items.length === 0 ? (
        <>
          <p>
            The daily quiz draws only from lessons you have completed.
            Finish one first:
          </p>
          {BIG_IDEAS_TRACKS.map((track) => (
            <div key={track.id}>
              <h2 className="etch-topic">{track.title}</h2>
              <ul className="etch-sources">
                {track.lessons.map((trackLesson) => (
                  <li key={trackLesson.id}>
                    <Link href={lessonHref(trackLesson)}>
                      {trackLesson.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </>
      ) : !ready ? (
        <p className="etch-meta" role="status">
          Loading quiz…
        </p>
      ) : finished ? (
        <article className="etch-card">
          <p className="etch-meta">{completeLabel}</p>
          <h2>
            {score}/{items.length}
          </h2>
          <p>
            {lesson
              ? score === items.length
                ? 'Clean sweep on this lesson.'
                : 'Review the lesson cards behind the misses, then retake.'
              : score === items.length
                ? 'Clean sweep. Come back tomorrow for a fresh draw.'
                : 'Review the lesson cards behind the misses, then try again tomorrow.'}
          </p>
          <p>
            <button type="button" className="etch-button" onClick={retake}>
              Retake quiz
            </button>{' '}
            {lesson && (
              <>
                <Link href="/quiz" className="etch-button etch-button-ghost">
                  Take today’s quiz
                </Link>{' '}
              </>
            )}
            <Link href={homeHref} className="etch-button etch-button-ghost">
              Back to Etch home
            </Link>
          </p>
        </article>
      ) : (
        <article className="etch-card" data-quiz-id={entryKey(items[position])}>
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
                  onClick={() =>
                    setPicks((prev) =>
                      prev.map((pick, j) => (j === position ? i : pick)),
                    )
                  }
                >
                  {option}
                  {picked !== null && i === item.correct && (
                    <span className="etch-visually-hidden">
                      {' '}
                      (correct answer)
                    </span>
                  )}
                  {picked !== null && i === picked && i !== item.correct && (
                    <span className="etch-visually-hidden">
                      {' '}
                      (your answer)
                    </span>
                  )}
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
                  onClick={() => setPosition((pos) => pos + 1)}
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
