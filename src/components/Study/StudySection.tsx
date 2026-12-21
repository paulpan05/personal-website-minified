'use client'

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { draftStatusLabel, useDraft } from '@/lib/study/use-draft'
import type {
  Flashcard,
  QuizQuestion,
  StudySection as SectionId,
  StudyUnit,
} from '@/lib/study/types'

type Plan = 'normal' | 'accelerated'

export interface TopicRow {
  topic_id: string
  status: string
  confidence: number
  bookmark: number
  note: string
  updated_at?: string
}
export interface CardRow {
  card_id: string
  ease: number
  interval_days: number
  repetitions: number
  due_at: string
}
export interface SubmissionRow {
  id: number
  exercise_id: string
  language: string
  verdict: string
  tests_passed: number
  tests_total: number
  runtime_ms: number
  created_at: string
}
export interface RubricAttemptRow {
  id: number
  prompt_id: string
  score: number
  total_points: number
  duration_sec: number
  created_at: string
}
export interface SectionState {
  topics: TopicRow[]
  cards: CardRow[]
  quizAttempts: Array<{ scope: string; score: number; total: number; created_at: string }>
  practiceSessions: Array<{ question_id: string; rating: number; duration_sec: number; created_at: string }>
  settings: Record<string, string>
  activity: Array<{ day: string; count: number }>
  submissions: SubmissionRow[]
  rubricAttempts: RubricAttemptRow[]
}

export interface SectionContext {
  state: SectionState
  post: (payload: Record<string, unknown>) => Promise<boolean>
  reload: () => Promise<void>
  openUnit: (unitId: string) => void
}

export interface ExtraTab {
  id: string
  label: string
  render: (ctx: SectionContext) => ReactNode
}

export interface StudySectionProps {
  section: SectionId
  units: StudyUnit[]
  cards: Flashcard[]
  quiz: QuizQuestion[]
  /** Settings key prefix: '' for System Design (legacy keys), 'dsa.' for DSA. */
  settingsPrefix: string
  normalPlanLabel: string
  acceleratedPlanLabel: string
  learnIntro: ReactNode
  todayPracticeNote: string
  practiceTab: ExtraTab
  extraTabs?: ExtraTab[]
  footerNote: string
}

export default function StudySection(props: StudySectionProps) {
  const { section, units, cards, quiz, settingsPrefix } = props
  const tabs: ExtraTab[] = [
    { id: 'today', label: 'Today', render: () => null },
    { id: 'learn', label: 'Learn', render: () => null },
    { id: 'cards', label: 'Cards', render: () => null },
    { id: 'quiz', label: 'Quiz', render: () => null },
    props.practiceTab,
    ...(props.extraTabs ?? []),
  ]
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const tabParam = searchParams.get('tab')
  const tab = tabs.some((t) => t.id === tabParam) ? (tabParam as string) : 'today'
  const unitParam = searchParams.get('unit')
  const openUnitId =
    tab === 'learn' && units.some((u) => u.id === unitParam) ? unitParam : null
  const quizScopeParam = searchParams.get('scope') ?? 'all'
  const setParams = useCallback(
    (patch: Record<string, string | null>) => {
      const next = new URLSearchParams(searchParams.toString())
      for (const [k, v] of Object.entries(patch)) {
        if (v === null || v === '') next.delete(k)
        else next.set(k, v)
      }
      const qs = next.toString()
      router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false })
    },
    [pathname, router, searchParams],
  )
  const setTab = useCallback(
    (next: string) => {
      window.localStorage.setItem(`study:last-tab:${section}`, next)
      setParams({ tab: next === 'today' ? null : next, unit: null })
    },
    [section, setParams],
  )
  const setOpenUnitId = useCallback(
    (unitId: string | null) => setParams({ tab: 'learn', unit: unitId }),
    [setParams],
  )
  const [state, setState] = useState<SectionState | null>(null)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [now, setNow] = useState(() => Date.now())

  // Remember the tab for hub "continue" links.
  useEffect(() => {
    window.localStorage.setItem(`study:last-tab:${section}`, tab)
  }, [section, tab])

  const load = useCallback(async () => {
    try {
      const res = await fetch(`/api/study/state?section=${section}`)
      const body = (await res.json()) as SectionState & { error?: string }
      if (!res.ok) throw new Error(body.error ?? `request failed: ${res.status}`)
      setState(body as SectionState)
      setNow(Date.now())
      setError('')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'progress unavailable')
    }
  }, [section])

  useEffect(() => {
    const frame = requestAnimationFrame(() => void load())
    return () => cancelAnimationFrame(frame)
  }, [load])

  const post = useCallback(
    async (payload: Record<string, unknown>) => {
      const res = await fetch('/api/study/state', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ section, ...payload }),
      })
      const body = (await res.json().catch(() => ({}))) as { error?: string }
      if (!res.ok) {
        setError(body.error ?? `save failed: ${res.status}`)
        return false
      }
      await load()
      return true
    },
    [load, section],
  )

  const setting = (key: string) => state?.settings[`${settingsPrefix}${key}`]
  const plan: Plan = setting('plan') === 'accelerated' ? 'accelerated' : 'normal'
  const weeklyHours = Number(setting('weeklyHours') ?? (plan === 'normal' ? 5 : 11)) || 5
  const targetDate = setting('targetDate') ?? ''
  const topicById = useMemo(
    () => new Map((state?.topics ?? []).map((t) => [t.topic_id, t])),
    [state],
  )
  const cardById = useMemo(
    () => new Map((state?.cards ?? []).map((c) => [c.card_id, c])),
    [state],
  )
  const planUnits = plan === 'normal' ? units : units.filter((u) => u.accelerated)
  const deferred = units.filter((u) => !u.accelerated)
  const done = (id: string) => topicById.get(id)?.status === 'done'
  const planDone = planUnits.filter((u) => done(u.id)).length
  const fullDone = units.filter((u) => done(u.id)).length
  const remainingHours = planUnits
    .filter((u) => !done(u.id))
    .reduce((sum, u) => sum + u.hours, 0)
  const finishWeeks = weeklyHours > 0 ? remainingHours / weeklyHours : 0
  const finishDate = new Date(now + finishWeeks * 7 * 86400000)
  const dueCards = cards.filter((c) => {
    const row = cardById.get(c.id)
    return !row || new Date(row.due_at).getTime() <= now
  })
  const streak = useMemo(() => {
    const days = new Set((state?.activity ?? []).map((a) => a.day))
    let count = 0
    const cursor = new Date()
    if (!days.has(cursor.toISOString().slice(0, 10))) cursor.setDate(cursor.getDate() - 1)
    while (days.has(cursor.toISOString().slice(0, 10))) {
      count += 1
      cursor.setDate(cursor.getDate() - 1)
    }
    return count
  }, [state])

  if (error && !state) {
    return (
      <div className="sd-study">
        <p role="alert" className="sd-alert">Progress unavailable: {error}</p>
        <p className="sd-notice">
          This private tab needs Cloudflare Access configured and D1
          migrations 0005–0007 applied. See docs/system-design-study.md in
          the repo. No progress is shown rather than fabricated.
        </p>
      </div>
    )
  }
  if (!state) return <div className="sd-study"><p className="sd-loading">Loading your study progress…</p></div>

  const ctx: SectionContext = {
    state,
    post,
    reload: load,
    openUnit: (unitId) => setOpenUnitId(unitId),
  }
  const nextUnits = planUnits.filter((u) => !done(u.id)).slice(0, 3)
  const activeExtra = tabs.find((t) => t.id === tab)

  return (
    <div className="sd-study">
      {error ? <p role="alert" className="sd-alert">{error}</p> : null}
      <div className="sd-plan" aria-label="Study plan">
        <label>
          Plan{' '}
          <select
            value={plan}
            onChange={(e) =>
              void post({ type: 'setSetting', key: `${settingsPrefix}plan`, value: e.target.value })
            }
          >
            <option value="normal">{props.normalPlanLabel}</option>
            <option value="accelerated">{props.acceleratedPlanLabel}</option>
          </select>
        </label>
        <label>
          Hours/week{' '}
          <input
            type="number"
            min={1}
            max={40}
            value={weeklyHours}
            onChange={(e) =>
              void post({ type: 'setSetting', key: `${settingsPrefix}weeklyHours`, value: e.target.value })
            }
          />
        </label>
        <label>
          Target date{' '}
          <input
            type="date"
            value={targetDate}
            onChange={(e) =>
              void post({ type: 'setSetting', key: `${settingsPrefix}targetDate`, value: e.target.value })
            }
          />
        </label>
        <span className="sd-plan-stats">
          {planDone}/{planUnits.length} plan units · {fullDone}/{units.length} full
          curriculum · ~{remainingHours.toFixed(0)}h left · projected finish{' '}
          {finishDate.toISOString().slice(0, 10)}
          {targetDate ? ` · target ${targetDate}` : ''} · streak {streak}d
        </span>
        <span
          className="sd-progress"
          role="progressbar"
          aria-label="Plan progress"
          aria-valuemin={0}
          aria-valuemax={planUnits.length}
          aria-valuenow={planDone}
        >
          <span
            className="sd-progress-fill"
            style={{
              width: `${planUnits.length ? (planDone / planUnits.length) * 100 : 0}%`,
            }}
          />
        </span>
      </div>

      <div className="sd-tabs" role="tablist" aria-label="Study sections">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            id={`sd-tab-${t.id}`}
            aria-selected={tab === t.id}
            aria-controls={`sd-panel-${t.id}`}
            className={tab === t.id ? 'active' : undefined}
            onClick={() => setTab(t.id)}
          >
            {t.label}
            {t.id === 'cards' ? ` (${dueCards.length} due)` : ''}
          </button>
        ))}
      </div>

      {tab === 'today' && (
        <section className="sd-section" role="tabpanel" id="sd-panel-today" aria-labelledby="sd-tab-today">
          <h2>Today&apos;s queue</h2>
          {nextUnits.length === 0 ? <p>Plan complete. Deferred units remain below.</p> : null}
          <ol className="sd-queue">
            {nextUnits.map((u) => (
              <li key={u.id} className="sd-queue-item">
                <button type="button" className="sd-unit-link" onClick={() => ctx.openUnit(u.id)}>
                  {u.title}
                </button>{' '}
                <span className="sd-unit-meta">
                  — week {u.normalWeek}, ~{u.hours}h. {u.reading}
                </span>
              </li>
            ))}
          </ol>
          <p className="sd-callout">{dueCards.length} flashcards due. {props.todayPracticeNote}</p>
          {plan === 'accelerated' && (
            <>
              <h3>Deferred on Accelerated ({deferred.length})</h3>
              <ul className="sd-deferred">{deferred.map((u) => <li key={u.id}>{u.title}</li>)}</ul>
            </>
          )}
        </section>
      )}

      {tab === 'learn' && (
        <section className="sd-section" role="tabpanel" id="sd-panel-learn" aria-labelledby="sd-tab-learn">
          <h2>Learn — vetted spine</h2>
          {props.learnIntro}
          <label className="sd-search">
            Search units{' '}
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="search" />
          </label>
          {units
            .filter(
              (u) =>
                !search ||
                `${u.title} ${u.module} ${u.reading}`.toLowerCase().includes(search.toLowerCase()),
            )
            .map((u) => {
              const row = topicById.get(u.id)
              const open = openUnitId === u.id
              return (
                <article
                  key={u.id}
                  className={`sd-unit${row?.status === 'done' ? ' sd-unit-done' : row?.status === 'in-progress' ? ' sd-unit-progress' : ''}${u.accelerated ? '' : ' sd-unit-deferred'}`}
                >
                  <h3>
                    <span aria-hidden="true" className="sd-status-glyph">
                      {row?.status === 'done' ? '✓' : row?.status === 'in-progress' ? '◐' : '○'}
                    </span>{' '}
                    <button
                      type="button"
                      className="sd-unit-link"
                      aria-expanded={open}
                      aria-controls={`sd-unit-detail-${u.id}`}
                      onClick={() => setOpenUnitId(open ? null : u.id)}
                    >
                      {u.title}
                    </button>{' '}
                    <small className="sd-unit-meta">
                      {u.module} · week {u.normalWeek} · ~{u.hours}h
                      {u.accelerated ? ' · in Accelerated' : ' · deferred on Accelerated'}
                      {row?.status === 'done' ? ' · done' : ''}
                    </small>
                  </h3>
                  {open && (
                    <UnitDetail
                      section={section}
                      unit={u}
                      row={row}
                      onSave={(patch) =>
                        post({
                          type: 'setTopic',
                          topicId: u.id,
                          status: row?.status ?? 'not-started',
                          confidence: row?.confidence ?? 0,
                          bookmark: Boolean(row?.bookmark),
                          note: row?.note ?? '',
                          ...patch,
                        })
                      }
                    />
                  )}
                </article>
              )
            })}
        </section>
      )}

      {tab === 'cards' && (
        <div role="tabpanel" id="sd-panel-cards" aria-labelledby="sd-tab-cards">
          <Cards section={section} cards={cards} due={dueCards} cardById={cardById} post={post} />
        </div>
      )}
      {tab === 'quiz' && (
        <div role="tabpanel" id="sd-panel-quiz" aria-labelledby="sd-tab-quiz">
          <Quiz
            section={section}
            units={units}
            quiz={quiz}
            post={post}
            attempts={state.quizAttempts}
            scope={quizScopeParam}
            onScopeChange={(scope) =>
              setParams({ tab: 'quiz', scope: scope === 'all' ? null : scope })
            }
          />
        </div>
      )}
      {activeExtra && !['today', 'learn', 'cards', 'quiz'].includes(tab) ? (
        <div role="tabpanel" id={`sd-panel-${tab}`} aria-labelledby={`sd-tab-${tab}`}>
          {activeExtra.render(ctx)}
        </div>
      ) : null}

      <div className="sd-reset">
        <button
          type="button"
          className="sd-danger"
          onClick={() => {
            if (window.confirm('Delete this section\u2019s progress, notes, and history?')) {
              void post({ type: 'resetProgress' })
            }
          }}
        >
          Reset this section&apos;s progress
        </button>
      </div>
      <footer className="sd-footer">{props.footerNote}</footer>
    </div>
  )
}

function UnitDetail({
  section,
  unit,
  row,
  onSave,
}: {
  section: SectionId
  unit: StudyUnit
  row?: TopicRow
  onSave: (patch: Record<string, unknown>) => Promise<boolean>
}) {
  const draft = useDraft<{ note: string }>({
    kind: 'unit-note',
    itemId: `${section}:${unit.id}`,
    initial: { note: row?.note ?? '' },
    baselineUpdatedAt: row?.updated_at,
  })
  const note = draft.value.note
  const setNote = (next: string) => draft.setValue({ note: next })
  const save = (patch: Record<string, unknown>) => onSave({ note, ...patch })
  const videos = unit.videos
  return (
    <div className="sd-unit-detail" id={`sd-unit-detail-${unit.id}`}>
      <p className="sd-reading"><strong>Assigned reading:</strong> {unit.reading}</p>
      <div className="sd-video-slot">
        <h4>Lecture videos</h4>
        {videos?.short || videos?.deep ? (
          <ul>
            {videos.short && (
              <li>
                <a href={videos.short.url}>Short lecture</a> (
                {Math.round(videos.short.durationSec / 60)} min)
                {videos.short.transcriptUrl && (
                  <> · <a href={videos.short.transcriptUrl}>transcript</a></>
                )}
              </li>
            )}
            {videos.deep && (
              <li>
                <a href={videos.deep.url}>Deep-dive lecture</a> (
                {Math.round(videos.deep.durationSec / 60)} min)
                {videos.deep.transcriptUrl && (
                  <> · <a href={videos.deep.transcriptUrl}>transcript</a></>
                )}
              </li>
            )}
          </ul>
        ) : (
          <p className="sd-video-empty">
            ◐ Generated narrated lectures (short + deep-dive) arrive in a
            later phase. The assigned reading below is the spine until then.
          </p>
        )}
      </div>
      <h4>Key points</h4>
      <ul>{unit.notes.map((n) => <li key={n}>{n}</li>)}</ul>
      <h4>Trade-offs</h4>
      <ul>{unit.tradeoffs.map((n) => <li key={n}>{n}</li>)}</ul>
      <h4>Pitfalls</h4>
      <ul>{unit.pitfalls.map((n) => <li key={n}>{n}</li>)}</ul>
      <h4>Sources / further reading</h4>
      <ul>
        {unit.sources.map((s) => (
          <li key={`${s.url}-${s.title}`}>
            <a href={s.url} target="_blank" rel="noreferrer">{s.title}</a> ({s.kind})
          </li>
        ))}
      </ul>
      <div className="sd-unit-controls">
        <label>
          Status{' '}
          <select
            value={row?.status ?? 'not-started'}
            onChange={(e) => void save({ status: e.target.value })}
          >
            <option value="not-started">Not started</option>
            <option value="in-progress">In progress</option>
            <option value="done">Done</option>
          </select>
        </label>{' '}
        <label>
          Confidence (0–5){' '}
          <input
            type="number" min={0} max={5} value={row?.confidence ?? 0}
            onChange={(e) => void save({ confidence: Number(e.target.value) })}
          />
        </label>{' '}
        <label>
          <input
            type="checkbox" checked={Boolean(row?.bookmark)}
            onChange={(e) => void save({ bookmark: e.target.checked })}
          />{' '}
          Bookmark
        </label>
      </div>
      <div className="sd-notes">
        <label>
          Notes{' '}
          <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={4} />
        </label>
        <button type="button" className="sd-primary" onClick={() => void save({ note })}>Save note</button>{' '}
        <span className="sd-draft-status" role="status">{draftStatusLabel(draft.status)}</span>
      </div>
    </div>
  )
}

function Cards({
  section,
  cards,
  due,
  cardById,
  post,
}: {
  section: SectionId
  cards: Flashcard[]
  due: Flashcard[]
  cardById: Map<string, CardRow>
  post: (p: Record<string, unknown>) => Promise<boolean>
}) {
  const sessionKey = `study-session:${section}:cards`
  const [index, setIndex] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const [grading, setGrading] = useState(false)
  const restoredRef = useRef(false)
  // Resume where the session left off (refresh / tab switch).
  useEffect(() => {
    if (restoredRef.current || due.length === 0) return
    restoredRef.current = true
    const frame = requestAnimationFrame(() => {
    try {
      const raw = window.localStorage.getItem(sessionKey)
      if (!raw) return
      const saved = JSON.parse(raw) as { cardId?: string; revealed?: boolean }
      const at = due.findIndex((c) => c.id === saved.cardId)
      if (at >= 0) {
        setIndex(at)
        setRevealed(Boolean(saved.revealed))
      }
    } catch {
      // Corrupt session: start fresh.
    }
    })
    return () => cancelAnimationFrame(frame)
  }, [due, sessionKey])
  const card = due[index]
  useEffect(() => {
    if (!card) return
    window.localStorage.setItem(
      sessionKey,
      JSON.stringify({ cardId: card.id, revealed }),
    )
  }, [card, revealed, sessionKey])
  if (!card)
    return (
      <section className="sd-section">
        <h2>Cards</h2>
        <p>Nothing due. {cards.length} cards in deck.</p>
      </section>
    )
  const grade = async (quality: number) => {
    if (grading) return // never double-record a grade
    setGrading(true)
    const row = cardById.get(card.id)
    let ease = row?.ease ?? 2.5
    let repetitions = row?.repetitions ?? 0
    let interval = row?.interval_days ?? 0
    if (quality < 3) {
      repetitions = 0
      interval = quality === 0 ? 0.01 : 1
    } else {
      repetitions += 1
      interval = repetitions === 1 ? 1 : repetitions === 2 ? 6 : Math.max(1, interval * ease)
      if (quality === 5) interval *= 1.3
    }
    ease = Math.max(1.3, ease + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)))
    await post({
      type: 'gradeCard',
      cardId: card.id,
      ease,
      intervalDays: interval,
      repetitions,
      dueAt: new Date(Date.now() + interval * 86400000).toISOString(),
    })
    setRevealed(false)
    setIndex(0)
    setGrading(false)
  }
  return (
    <section className="sd-section">
      <h2>Cards — {due.length} due of {cards.length}</h2>
      <div className="sd-flashcard">
        <p className="sd-card-front"><strong>{card.front}</strong></p>
        {revealed ? (
          <p className="sd-card-back">{card.back}</p>
        ) : (
          <button type="button" className="sd-primary" onClick={() => setRevealed(true)}>
            Reveal answer
          </button>
        )}
      </div>
      {revealed && (
        <div className="sd-grade-row">
          <button type="button" className="sd-grade sd-grade-again" disabled={grading} onClick={() => void grade(0)}>Again</button>{' '}
          <button type="button" className="sd-grade" disabled={grading} onClick={() => void grade(3)}>Hard</button>{' '}
          <button type="button" className="sd-grade" disabled={grading} onClick={() => void grade(4)}>Good</button>{' '}
          <button type="button" className="sd-grade sd-grade-easy" disabled={grading} onClick={() => void grade(5)}>Easy</button>
        </div>
      )}
    </section>
  )
}

interface QuizSession {
  scope: string
  index: number
  picked: number | null
  score: number
  finished: boolean
  recorded: boolean
}

function Quiz({
  section,
  units,
  quiz,
  post,
  attempts,
  scope,
  onScopeChange,
}: {
  section: SectionId
  units: StudyUnit[]
  quiz: QuizQuestion[]
  post: (p: Record<string, unknown>) => Promise<boolean>
  attempts: SectionState['quizAttempts']
  scope: string
  onScopeChange: (scope: string) => void
}) {
  const sessionKey = `study-session:${section}:quiz`
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)
  const [recorded, setRecorded] = useState(false)
  const [recording, setRecording] = useState(false)
  const restoredScopeRef = useRef<string | null>(null)
  const questions = scope === 'all' ? quiz : quiz.filter((q) => q.unitId === scope)
  const q = questions[index]
  // Resume an in-progress session for this scope (refresh / tab switch).
  useEffect(() => {
    if (restoredScopeRef.current === scope) return
    restoredScopeRef.current = scope
    const frame = requestAnimationFrame(() => {
    setIndex(0); setPicked(null); setScore(0); setFinished(false); setRecorded(false)
    try {
      const raw = window.localStorage.getItem(sessionKey)
      if (!raw) return
      const saved = JSON.parse(raw) as QuizSession
      if (saved.scope !== scope) return
      setIndex(Math.min(saved.index, Math.max(0, questions.length - 1)))
      setPicked(saved.picked)
      setScore(saved.score)
      setFinished(saved.finished)
      setRecorded(saved.recorded)
    } catch {
      // Corrupt session: start fresh.
    }
    })
    return () => cancelAnimationFrame(frame)
    // questions identity changes per render; scope is the restore key.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scope, sessionKey])
  useEffect(() => {
    if (restoredScopeRef.current !== scope) return
    const session: QuizSession = { scope, index, picked, score, finished, recorded }
    window.localStorage.setItem(sessionKey, JSON.stringify(session))
  }, [scope, index, picked, score, finished, recorded, sessionKey])
  const reset = (nextScope: string) => {
    window.localStorage.removeItem(sessionKey)
    restoredScopeRef.current = null
    onScopeChange(nextScope)
  }
  return (
    <section className="sd-section">
      <h2>Quiz — {quiz.length} questions</h2>
      <label className="sd-search">
        Scope{' '}
        <select value={scope} onChange={(e) => reset(e.target.value)}>
          <option value="all">All units</option>
          {units.map((u) => <option key={u.id} value={u.id}>{u.title}</option>)}
        </select>
      </label>
      {finished || !q ? (
        <p className="sd-callout">
          Score {score}/{questions.length}.{' '}
          {attempts[0] ? `Last recorded: ${attempts[0].score}/${attempts[0].total}.` : ''}
        </p>
      ) : (
        <div className="sd-quiz">
          <p className="sd-quiz-question">
            Question {index + 1}/{questions.length}: <strong>{q.question}</strong>
          </p>
          <div className="sd-quiz-options">
            {q.options.map((option, i) => (
              <div key={option}>
                <button
                  type="button"
                  className={`sd-quiz-option${picked !== null && i === q.correct ? ' sd-option-correct' : picked === i ? ' sd-option-wrong' : ''}`}
                  disabled={picked !== null}
                  onClick={() => {
                    setPicked(i)
                    if (i === q.correct) setScore((s) => s + 1)
                  }}
                >
                  {option}
                </button>
              </div>
            ))}
          </div>
          {picked !== null && (
            <>
              <p className={picked === q.correct ? 'sd-feedback sd-feedback-correct' : 'sd-feedback sd-feedback-wrong'}>
                {picked === q.correct ? 'Correct.' : 'Not quite.'} {q.explanation}
              </p>
              <button
                type="button"
                className="sd-primary"
                disabled={recording}
                onClick={async () => {
                  if (index + 1 >= questions.length) {
                    if (!recorded && !recording) {
                      setRecording(true)
                      const okRecord = await post({
                        type: 'recordQuiz', scope, score, total: questions.length,
                      })
                      setRecording(false)
                      if (okRecord) setRecorded(true)
                    }
                    setFinished(true)
                  } else {
                    setIndex(index + 1); setPicked(null)
                  }
                }}
              >
                Next
              </button>
            </>
          )}
        </div>
      )}
    </section>
  )
}

/**
 * State loader for standalone problem pages: same fetch/post contract
 * as the section view, without plan/tab chrome.
 */
export function useSectionState(section: SectionId): {
  ctx: SectionContext | null
  error: string
} {
  const [state, setState] = useState<SectionState | null>(null)
  const [error, setError] = useState('')
  const load = useCallback(async () => {
    try {
      const res = await fetch(`/api/study/state?section=${section}`)
      const body = (await res.json()) as SectionState & { error?: string }
      if (!res.ok) throw new Error(body.error ?? `request failed: ${res.status}`)
      setState(body as SectionState)
      setError('')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'progress unavailable')
    }
  }, [section])
  useEffect(() => {
    const frame = requestAnimationFrame(() => void load())
    return () => cancelAnimationFrame(frame)
  }, [load])
  const post = useCallback(
    async (payload: Record<string, unknown>) => {
      const res = await fetch('/api/study/state', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ section, ...payload }),
      })
      const body = (await res.json().catch(() => ({}))) as { error?: string }
      if (!res.ok) {
        setError(body.error ?? `save failed: ${res.status}`)
        return false
      }
      await load()
      return true
    },
    [load, section],
  )
  if (!state) return { ctx: null, error }
  return {
    ctx: { state, post, reload: load, openUnit: () => {} },
    error,
  }
}
