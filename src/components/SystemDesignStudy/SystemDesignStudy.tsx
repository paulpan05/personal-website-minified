'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  CARDS,
  CHECKLIST,
  PRACTICE,
  QUIZ,
  UNITS,
} from '@/lib/system-design/content'

type Tab = 'today' | 'learn' | 'cards' | 'quiz' | 'practice' | 'reference' | 'checklist'
type Plan = 'normal' | 'accelerated'

interface TopicRow {
  topic_id: string
  status: string
  confidence: number
  bookmark: number
  note: string
}
interface CardRow {
  card_id: string
  ease: number
  interval_days: number
  repetitions: number
  due_at: string
}
interface State {
  topics: TopicRow[]
  cards: CardRow[]
  quizAttempts: Array<{ scope: string; score: number; total: number; created_at: string }>
  practiceSessions: Array<{ question_id: string; rating: number; duration_sec: number; created_at: string }>
  settings: Record<string, string>
  activity: Array<{ day: string; count: number }>
}

const TABS: Array<{ id: Tab; label: string }> = [
  { id: 'today', label: 'Today' },
  { id: 'learn', label: 'Learn' },
  { id: 'cards', label: 'Cards' },
  { id: 'quiz', label: 'Quiz' },
  { id: 'practice', label: 'Practice' },
  { id: 'reference', label: 'Reference' },
  { id: 'checklist', label: 'Primer checklist' },
]

export default function SystemDesignStudy() {
  const [tab, setTab] = useState<Tab>('today')
  const [state, setState] = useState<State | null>(null)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [openUnit, setOpenUnit] = useState<string | null>(null)
  // Render-time "now" snapshot (finish projection, due cards); refreshed
  // on every successful load so it never goes stale within a session.
  const [now, setNow] = useState(() => Date.now())

  const load = useCallback(async () => {
    try {
      const res = await fetch('/api/system-design/state')
      const body = (await res.json()) as State & { error?: string }
      if (!res.ok) throw new Error(body.error ?? `request failed: ${res.status}`)
      setState(body as State)
      setNow(Date.now())
      setError('')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'progress unavailable')
    }
  }, [])

  useEffect(() => {
    // Initial fetch on mount; load() only sets state after the request
    // resolves, so deferring it out of the effect body is behavior-neutral.
    const frame = requestAnimationFrame(() => void load())
    return () => cancelAnimationFrame(frame)
  }, [load])

  const post = useCallback(
    async (payload: Record<string, unknown>) => {
      const res = await fetch('/api/system-design/state', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const body = (await res.json().catch(() => ({}))) as { error?: string }
      if (!res.ok) {
        setError(body.error ?? `save failed: ${res.status}`)
        return false
      }
      await load()
      return true
    },
    [load],
  )

  const plan: Plan = state?.settings.plan === 'accelerated' ? 'accelerated' : 'normal'
  const weeklyHours = Number(state?.settings.weeklyHours ?? (plan === 'normal' ? 5 : 11)) || 5
  const targetDate = state?.settings.targetDate ?? ''
  const topicById = useMemo(
    () => new Map((state?.topics ?? []).map((t) => [t.topic_id, t])),
    [state],
  )
  const cardById = useMemo(
    () => new Map((state?.cards ?? []).map((c) => [c.card_id, c])),
    [state],
  )
  const planUnits = plan === 'normal' ? UNITS : UNITS.filter((u) => u.accelerated)
  const deferred = UNITS.filter((u) => !u.accelerated)
  const done = (id: string) => topicById.get(id)?.status === 'done'
  const planDone = planUnits.filter((u) => done(u.id)).length
  const fullDone = UNITS.filter((u) => done(u.id)).length
  const remainingHours = planUnits
    .filter((u) => !done(u.id))
    .reduce((sum, u) => sum + u.hours, 0)
  const finishWeeks = weeklyHours > 0 ? remainingHours / weeklyHours : 0
  const finishDate = new Date(now + finishWeeks * 7 * 86400000)
  const dueCards = CARDS.filter((c) => {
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
          migration 0005 applied. See docs/system-design-study.md in the
          repo. No progress is shown rather than fabricated.
        </p>
      </div>
    )
  }
  if (!state) return <div className="sd-study"><p className="sd-loading">Loading your study progress…</p></div>

  const nextUnits = planUnits.filter((u) => !done(u.id)).slice(0, 3)

  return (
    <div className="sd-study">
      {error ? <p role="alert" className="sd-alert">{error}</p> : null}
      <div className="sd-plan" aria-label="Study plan">
        <label>
          Plan{' '}
          <select
            value={plan}
            onChange={(e) => void post({ type: 'setSetting', key: 'plan', value: e.target.value })}
          >
            <option value="normal">Normal (~14 weeks)</option>
            <option value="accelerated">Accelerated (4 weeks)</option>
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
              void post({ type: 'setSetting', key: 'weeklyHours', value: e.target.value })
            }
          />
        </label>
        <label>
          Target date{' '}
          <input
            type="date"
            value={targetDate}
            onChange={(e) =>
              void post({ type: 'setSetting', key: 'targetDate', value: e.target.value })
            }
          />
        </label>
        <span className="sd-plan-stats">
          {planDone}/{planUnits.length} plan units · {fullDone}/{UNITS.length} full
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

      <nav className="sd-tabs" aria-label="Study sections">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={tab === t.id}
            className={tab === t.id ? 'active' : undefined}
            onClick={() => setTab(t.id)}
          >
            {t.label}
            {t.id === 'cards' ? ` (${dueCards.length} due)` : ''}
          </button>
        ))}
      </nav>

      {tab === 'today' && (
        <section className="sd-section">
          <h2>Today&apos;s queue</h2>
          {nextUnits.length === 0 ? <p>Plan complete. Deferred units remain below.</p> : null}
          <ol className="sd-queue">
            {nextUnits.map((u) => (
              <li key={u.id} className="sd-queue-item">
                <button type="button" className="sd-unit-link" onClick={() => { setOpenUnit(u.id); setTab('learn') }}>
                  {u.title}
                </button>{' '}
                <span className="sd-unit-meta">
                  — week {u.normalWeek}, ~{u.hours}h. {u.reading}
                </span>
              </li>
            ))}
          </ol>
          <p className="sd-callout">{dueCards.length} flashcards due. One timed practice prompt per week on Normal; most days on Accelerated.</p>
          {plan === 'accelerated' && (
            <>
              <h3>Deferred on Accelerated ({deferred.length})</h3>
              <ul className="sd-deferred">{deferred.map((u) => <li key={u.id}>{u.title}</li>)}</ul>
            </>
          )}
        </section>
      )}

      {tab === 'learn' && (
        <section className="sd-section">
          <h2>Learn — vetted spine</h2>
          <p>
            Assigned reading from vetted materials only: peer-reviewed papers,
            canonical textbooks, university materials, RFCs, official docs.
            DDIA text is assigned, not reproduced.
          </p>
          <label className="sd-search">
            Search units{' '}
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="load balancer" />
          </label>
          {UNITS.filter(
            (u) =>
              !search ||
              `${u.title} ${u.module} ${u.reading}`.toLowerCase().includes(search.toLowerCase()),
          ).map((u) => {
            const row = topicById.get(u.id)
            const open = openUnit === u.id
            return (
              <article
                key={u.id}
                className={`sd-unit${row?.status === 'done' ? ' sd-unit-done' : row?.status === 'in-progress' ? ' sd-unit-progress' : ''}${u.accelerated ? '' : ' sd-unit-deferred'}`}
              >
                <h3>
                  <span aria-hidden="true" className="sd-status-glyph">
                    {row?.status === 'done' ? '✓' : row?.status === 'in-progress' ? '◐' : '○'}
                  </span>{' '}
                  <button type="button" className="sd-unit-link" onClick={() => setOpenUnit(open ? null : u.id)}>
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
                    unitId={u.id}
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

      {tab === 'cards' && <Cards due={dueCards} cardById={cardById} post={post} />}
      {tab === 'quiz' && <Quiz post={post} attempts={state.quizAttempts} />}
      {tab === 'practice' && <Practice post={post} sessions={state.practiceSessions} />}
      {tab === 'reference' && <Reference />}

      {tab === 'checklist' && (
        <section className="sd-section">
          <h2>Primer checklist</h2>
          <p>
            Coverage checklist only — not a source of truth. Checklist and
            practice prompts from The System Design Primer by Donne Martin,
            licensed CC BY 4.0.
          </p>
          <ul className="sd-checklist">
            {CHECKLIST.map((item) => {
              const unit = UNITS.find((u) => u.id === item.unitId)
              return (
                <li key={item.topic}>
                  {item.topic} —{' '}
                  {unit ? (
                    <button type="button" className="sd-unit-link" onClick={() => { setOpenUnit(unit.id); setTab('learn') }}>
                      covered by {unit.title}
                    </button>
                  ) : (
                    'checklist-only'
                  )}{' '}
                  {item.note}
                </li>
              )
            })}
          </ul>
        </section>
      )}

      <div className="sd-reset">
        <button
          type="button"
          className="sd-danger"
          onClick={() => {
            if (window.confirm('Delete all progress, notes, and history?')) {
              void post({ type: 'resetProgress' })
            }
          }}
        >
          Reset all progress
        </button>
      </div>
      <footer className="sd-footer">
        Vetted spine vs Primer checklist provenance is labeled throughout.
        Practice outlines are design judgment built from cited components;
        scale figures in prompts are hypothetical unless sourced.
      </footer>
    </div>
  )
}

function UnitDetail({
  unitId,
  row,
  onSave,
}: {
  unitId: string
  row?: TopicRow
  onSave: (patch: Record<string, unknown>) => Promise<boolean>
}) {
  const unit = UNITS.find((u) => u.id === unitId)!
  const [note, setNote] = useState(row?.note ?? '')
  return (
    <div className="sd-unit-detail">
      <p className="sd-reading"><strong>Assigned reading:</strong> {unit.reading}</p>
      <h4>Key points</h4>
      <ul>{unit.notes.map((n) => <li key={n}>{n}</li>)}</ul>
      <h4>Trade-offs</h4>
      <ul>{unit.tradeoffs.map((n) => <li key={n}>{n}</li>)}</ul>
      <h4>Pitfalls</h4>
      <ul>{unit.pitfalls.map((n) => <li key={n}>{n}</li>)}</ul>
      <h4>Sources / further reading</h4>
      <ul>
        {unit.sources.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noreferrer">{s.title}</a> ({s.kind})
          </li>
        ))}
      </ul>
      <div className="sd-unit-controls">
      <label>
        Status{' '}
        <select
          value={row?.status ?? 'not-started'}
          onChange={(e) => void onSave({ status: e.target.value })}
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
          onChange={(e) => void onSave({ confidence: Number(e.target.value) })}
        />
      </label>{' '}
      <label>
        <input
          type="checkbox" checked={Boolean(row?.bookmark)}
          onChange={(e) => void onSave({ bookmark: e.target.checked })}
        />{' '}
        Bookmark
      </label>
      </div>
      <div className="sd-notes">
        <label>
          Notes{' '}
          <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={4} />
        </label>
        <button type="button" className="sd-primary" onClick={() => void onSave({ note })}>Save note</button>
      </div>
    </div>
  )
}

function Cards({
  due,
  cardById,
  post,
}: {
  due: typeof CARDS
  cardById: Map<string, CardRow>
  post: (p: Record<string, unknown>) => Promise<boolean>
}) {
  const [index, setIndex] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const card = due[index]
  if (!card) return <section className="sd-section"><h2>Cards</h2><p>Nothing due. {CARDS.length} cards in deck.</p></section>
  const grade = async (quality: number) => {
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
  }
  return (
    <section className="sd-section">
      <h2>Cards — {due.length} due of {CARDS.length}</h2>
      <div className="sd-flashcard">
        <p className="sd-card-front"><strong>{card.front}</strong></p>
        {revealed ? <p className="sd-card-back">{card.back}</p> : (
          <button type="button" className="sd-primary" onClick={() => setRevealed(true)}>Reveal answer</button>
        )}
      </div>
      {revealed && (
        <div className="sd-grade-row">
          <button type="button" className="sd-grade sd-grade-again" onClick={() => void grade(0)}>Again</button>{' '}
          <button type="button" className="sd-grade" onClick={() => void grade(3)}>Hard</button>{' '}
          <button type="button" className="sd-grade" onClick={() => void grade(4)}>Good</button>{' '}
          <button type="button" className="sd-grade sd-grade-easy" onClick={() => void grade(5)}>Easy</button>
        </div>
      )}
    </section>
  )
}

function Quiz({
  post,
  attempts,
}: {
  post: (p: Record<string, unknown>) => Promise<boolean>
  attempts: State['quizAttempts']
}) {
  const [scope, setScope] = useState('all')
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)
  const questions = scope === 'all' ? QUIZ : QUIZ.filter((q) => q.unitId === scope)
  const q = questions[index]
  const reset = (nextScope: string) => {
    setScope(nextScope); setIndex(0); setPicked(null); setScore(0); setFinished(false)
  }
  return (
    <section className="sd-section">
      <h2>Quiz — {QUIZ.length} questions</h2>
      <label className="sd-search">
        Scope{' '}
        <select value={scope} onChange={(e) => reset(e.target.value)}>
          <option value="all">All units</option>
          {UNITS.map((u) => <option key={u.id} value={u.id}>{u.title}</option>)}
        </select>
      </label>
      {finished || !q ? (
        <p className="sd-callout">Score {score}/{questions.length}. {attempts[0] ? `Last recorded: ${attempts[0].score}/${attempts[0].total}.` : ''}</p>
      ) : (
        <div className="sd-quiz">
          <p className="sd-quiz-question">Question {index + 1}/{questions.length}: <strong>{q.question}</strong></p>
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
              >{option}</button>
            </div>
          ))}
          </div>
          {picked !== null && (
            <>
              <p className={picked === q.correct ? 'sd-feedback sd-feedback-correct' : 'sd-feedback sd-feedback-wrong'}>{picked === q.correct ? 'Correct.' : 'Not quite.'} {q.explanation}</p>
              <button type="button" className="sd-primary" onClick={async () => {
                if (index + 1 >= questions.length) {
                  await post({ type: 'recordQuiz', scope, score, total: questions.length })
                  setFinished(true)
                } else {
                  setIndex(index + 1); setPicked(null)
                }
              }}>Next</button>
            </>
          )}
        </div>
      )}
    </section>
  )
}

function Practice({
  post,
  sessions,
}: {
  post: (p: Record<string, unknown>) => Promise<boolean>
  sessions: State['practiceSessions']
}) {
  const [openId, setOpenId] = useState<string | null>(null)
  const [notes, setNotes] = useState('')
  const [rating, setRating] = useState(3)
  const [revealed, setRevealed] = useState(false)
  const [seconds, setSeconds] = useState(0)
  const [running, setRunning] = useState(false)
  const timer = useRef<ReturnType<typeof setInterval> | null>(null)
  useEffect(() => {
    if (running) timer.current = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => { if (timer.current) clearInterval(timer.current) }
  }, [running])
  const prompt = PRACTICE.find((p) => p.id === openId)
  return (
    <section className="sd-section">
      <h2>Practice — {PRACTICE.length} prompts</h2>
      <p>Outlines are design judgment assembled from cited building blocks, not reference answers. Scale figures are hypothetical assumptions.</p>
      {(['system', 'modern', 'oo'] as const).map((kind) => (
        <div key={kind} className="sd-practice-group">
          <h3>{kind === 'system' ? 'Primer system design' : kind === 'modern' ? 'Modern prompts' : 'Object-oriented'}</h3>
          <ul className="sd-practice-list">
            {PRACTICE.filter((p) => p.kind === kind).map((p) => (
              <li key={p.id} className="sd-practice-item">
                <button type="button" className="sd-unit-link" onClick={() => {
                  setOpenId(p.id); setNotes(''); setRevealed(false); setSeconds(0); setRunning(false)
                }}>{p.title}</button> ({p.difficulty})
                {sessions.some((s) => s.question_id === p.id) ? ' · attempted' : ''}
              </li>
            ))}
          </ul>
        </div>
      ))}
      {prompt && (
        <article className="sd-practice-detail">
          <h3>{prompt.title}</h3>
          <p>Framework: 1) use cases, constraints, assumptions; 2) high-level design; 3) core components; 4) scale the design. Back-of-the-envelope first.</p>
          <h4>Clarifying questions</h4>
          <ul>{prompt.clarifying.map((c) => <li key={c}>{c}</li>)}</ul>
          <p className="sd-timer">Timer: {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}{' '}
            <button type="button" onClick={() => setRunning(!running)}>{running ? 'Pause' : 'Start'}</button>
          </p>
          <label className="sd-notes">Scratch notes <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={8} /></label>
          {revealed ? (
            <>
              <h4>Design-judgment outline</h4>
              <ul>{prompt.outline.map((o) => <li key={o}>{o}</li>)}</ul>
              <h4>Building-block sources</h4>
              <ul>{prompt.sources.map((s) => (
                <li key={s.url}><a href={s.url} target="_blank" rel="noreferrer">{s.title}</a> ({s.kind})</li>
              ))}</ul>
            </>
          ) : (
            <button type="button" className="sd-primary" onClick={() => setRevealed(true)}>Reveal outline</button>
          )}
          <div className="sd-unit-controls">
            <label>Self-rating (1–5) <input type="number" min={1} max={5} value={rating} onChange={(e) => setRating(Number(e.target.value))} /></label>{' '}
            <button type="button" className="sd-primary" onClick={() => void post({
              type: 'savePractice', questionId: prompt.id, notes, rating, durationSec: seconds,
            })}>Save session</button>
          </div>
        </article>
      )}
    </section>
  )
}

function Reference() {
  const [dau, setDau] = useState(1000000)
  const [perUser, setPerUser] = useState(20)
  const [peak, setPeak] = useState(3)
  const [bytes, setBytes] = useState(1000)
  const reqDay = dau * perUser
  const avgQps = reqDay / 86400
  return (
    <section className="sd-section sd-reference">
      <h2>Reference</h2>
      <h3>Back-of-the-envelope estimator</h3>
      <p>Inputs are your hypothetical assumptions, not measured company figures.</p>
      <div className="sd-estimator">
      <label>DAU <input type="number" value={dau} onChange={(e) => setDau(Number(e.target.value))} /></label>{' '}
      <label>Requests/user/day <input type="number" value={perUser} onChange={(e) => setPerUser(Number(e.target.value))} /></label>{' '}
      <label>Peak factor <input type="number" value={peak} onChange={(e) => setPeak(Number(e.target.value))} /></label>{' '}
      <label>Bytes/request <input type="number" value={bytes} onChange={(e) => setBytes(Number(e.target.value))} /></label>
      </div>
      <ul className="sd-estimator-results">
        <li>{reqDay.toLocaleString()} requests/day</li>
        <li>{avgQps.toFixed(1)} average QPS · {(avgQps * peak).toFixed(1)} peak QPS</li>
        <li>{((reqDay * bytes) / 1e9).toFixed(2)} GB/day ingress at that size</li>
      </ul>
      <h3>Availability nines (arithmetic)</h3>
      <ul>
        <li>99.9% ≈ 8.77 hours downtime/year</li>
        <li>99.95% ≈ 4.38 hours/year</li>
        <li>99.99% ≈ 52.6 minutes/year</li>
        <li>99.999% ≈ 5.26 minutes/year</li>
      </ul>
      <h3>Powers of two</h3>
      <ul>
        <li>2^10 ≈ 1 thousand · 2^20 ≈ 1 million · 2^30 ≈ 1 billion · 2^40 ≈ 1 trillion</li>
        <li>1 KB = 10^3 bytes (decimal) vs 1 KiB = 2^10 bytes — state which you mean.</li>
      </ul>
      <h3>Latency</h3>
      <p>
        Use percentile guidance (p50/p95/p99) and measure your own system;
        dated point figures from old tables are not reproduced here. See
        The Tail at Scale in the Learn units.
      </p>
    </section>
  )
}
