'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { LocalMergePrompt } from '@/components/Study/AuthForms'
import type { SectionState } from '@/components/Study/StudySection'
import { applyLocalAction, loadLocalState } from '@/lib/study/local-state'
import type { LifeModule, LifeSource, LifeSummary, LifeTrack } from '@/lib/life/types'
import type { LifeLectureEntry } from '@/lib/life/lecture'

/**
 * Practical Life client surfaces: hub (Normal plan with every
 * module, Accelerated plan with deferred modules still visible),
 * track, module (plain entry, outcomes, cited reading, diagram,
 * cards, quiz, practice rubric + model answer, sources with
 * provenance, advice boundary, dated fast-staling items, lecture
 * player), sources, review. Progress under section key `life`:
 * signed-out local, merged at sign-in. Public reading; sign-in
 * only to save progress.
 */
const SECTION = 'life'
const moduleHref = (s: { trackSlug: string; id: string }) => `/life/${s.trackSlug}/${s.id}`

function useLifeState() {
  const [state, setState] = useState<SectionState | null>(null)
  const [localMode, setLocalMode] = useState(false)
  const [error, setError] = useState('')
  const load = useCallback(async () => {
    try {
      const res = await fetch(`/api/state?section=${SECTION}`)
      if (res.status === 401) { setLocalMode(true); setState(loadLocalState(SECTION)); return }
      const body = (await res.json().catch(() => ({}))) as SectionState & { error?: string }
      if (!res.ok) throw new Error(body.error ?? `request failed: ${res.status}`)
      setLocalMode(false); setState(body); setError('')
    } catch (e) {
      setLocalMode(true); setState(loadLocalState(SECTION))
      setError(e instanceof Error ? e.message : 'progress unavailable')
    }
  }, [])
  useEffect(() => { const f = requestAnimationFrame(() => void load()); return () => cancelAnimationFrame(f) }, [load])
  const post = useCallback(async (payload: Record<string, unknown>) => {
    if (localMode) { setState(applyLocalAction(SECTION, payload)); return true }
    try {
      const res = await fetch('/api/state', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ section: SECTION, ...payload }) })
      if (!res.ok) { setError(`save failed: ${res.status}`); return false }
    } catch { setError('save failed: network error'); return false }
    await load(); return true
  }, [load, localMode])
  return { state, localMode, error, post }
}

const statusOf = (state: SectionState | null, id: string) =>
  state?.topics.find((t) => t.topic_id === id)?.status ?? 'not-started'

function ModuleList({ modules, state }: { modules: LifeSummary[]; state: SectionState | null }) {
  return (
    <ol className="life-module-list">
      {modules.map((m) => (
        <li key={m.id}>
          <Link href={moduleHref(m)}>{m.code} {m.title}</Link>{' '}
          <span className="apologetics-meta">
            {m.hours}h · {m.tier === 'accelerated' ? 'Accelerated' : 'Normal only'} · {m.jurisdiction} ·{' '}
            {statusOf(state, m.id).replace('-', ' ')}
          </span>
        </li>
      ))}
    </ol>
  )
}

export function LifeHome({ homeHref, tracks, modules }: {
  homeHref: string; tracks: LifeTrack[]; modules: LifeSummary[]
}) {
  const { state, error } = useLifeState()
  const [view, setView] = useState<'normal' | 'accelerated'>('normal')
  const accelerated = modules.filter((m) => m.tier === 'accelerated')
  const deferred = modules.filter((m) => m.tier !== 'accelerated')
  const totalCards = modules.reduce((n, m) => n + m.cards, 0)
  const totalQuiz = modules.reduce((n, m) => n + m.quiz, 0)
  const done = modules.filter((m) => statusOf(state, m.id) === 'done').length
  const hours = (list: LifeSummary[]) => Math.round(list.reduce((n, m) => n + m.hours, 0))
  return (
    <main className="apologetics-page life-page">
      <header className="apologetics-header">
        <p className="apologetics-eyebrow">The practical competence of adult life, taught in depth</p>
        <h1>Practical Life</h1>
        <p>
          Health, money, home, work, law and safety, relationships and family, digital life, and
          life administration — each module with a plain-English entry, cited reading, a diagram,
          flashcards, a quiz, a practice exercise with a rubric and model answer, and short and
          deep lectures. Principles that hold everywhere are separated from dated United States
          rules and from state or local rules you look up for your own jurisdiction. This is
          education, not individualized professional advice; modules name the point where you
          stop and get a professional.
        </p>
        <p className="apologetics-meta">
          {modules.length} modules · {tracks.length} tracks · {totalCards} cards · {totalQuiz} quiz
          questions · {done} completed. Read freely; sign in only to save progress.
        </p>
        {error && <p role="alert">Sync unavailable ({error}) — progress is kept in this browser for now.</p>}
      </header>
      <LocalMergePrompt />
      <nav aria-label="Study plans" className="life-views">
        <button type="button" aria-pressed={view === 'normal'} onClick={() => setView('normal')}>
          Normal plan ({modules.length} modules, about {hours(modules)} hours)
        </button>
        <button type="button" aria-pressed={view === 'accelerated'} onClick={() => setView('accelerated')}>
          Accelerated plan ({accelerated.length} modules, about {hours(accelerated)} hours)
        </button>
        <Link href="/life/review">Review</Link>
        <Link href="/life/sources">Sources</Link>
      </nav>
      {tracks.map((t) => (
        <section key={t.slug} aria-labelledby={`track-${t.slug}`}>
          <h2 id={`track-${t.slug}`}>
            <Link href={`/life/${t.slug}`}>{t.code}. {t.title}</Link>
          </h2>
          <ModuleList
            modules={modules.filter(
              (m) => m.track === t.code && (view === 'normal' || m.tier === 'accelerated'),
            )}
            state={state}
          />
        </section>
      ))}
      {view === 'accelerated' && (
        <section aria-labelledby="deferred">
          <h2 id="deferred">Deferred in the Accelerated plan ({deferred.length})</h2>
          <p>
            These modules are part of the Normal plan. They stay visible here so the Accelerated
            plan never hides what it defers; each is one click away.
          </p>
          <ModuleList modules={deferred} state={state} />
        </section>
      )}
      <p><Link href={homeHref}>Practical Life home</Link></p>
    </main>
  )
}

export function LifeTrackPage({ homeHref, track, modules }: {
  homeHref: string; track: LifeTrack; modules: LifeSummary[]
}) {
  const { state } = useLifeState()
  return (
    <main className="apologetics-page life-page">
      <p><Link href={homeHref}>← Practical Life</Link></p>
      <h1>{track.code}. {track.title}</h1>
      <p className="apologetics-meta">
        {modules.length} modules · {modules.filter((m) => m.tier === 'accelerated').length} in
        the Accelerated plan · about {Math.round(modules.reduce((n, m) => n + m.hours, 0))} hours
      </p>
      <ModuleList modules={modules} state={state} />
    </main>
  )
}

function Diagram({ module }: { module: LifeModule }) {
  const d = module.diagram
  return (
    <figure className="life-diagram">
      <figcaption>{d.title} <span className="apologetics-meta">({d.type})</span></figcaption>
      <p>{d.description}</p>
      {d.rows?.length ? (
        <div className="life-table-wrap"><table>
          <tbody>
            {d.rows.map((row, i) => (
              <tr key={i}>{row.map((c, j) => (i === 0 ? <th key={j}>{c}</th> : <td key={j}>{c}</td>))}</tr>
            ))}
          </tbody>
        </table></div>
      ) : null}
      {d.nodes?.length ? (
        <>
          <ol className="life-nodes">
            {d.nodes.map((n, i) => <li key={i}><span className="apologetics-meta">{i + 1}</span> {n}</li>)}
          </ol>
          {(d.edges ?? []).length > 0 && (
            <ul className="life-edges">
              {(d.edges ?? []).map(([a, b, label], i) => (
                <li key={i}>{a} → {b}{label ? ` — ${label}` : ''}</li>
              ))}
            </ul>
          )}
        </>
      ) : null}
    </figure>
  )
}

const SPEEDS = [0.75, 1, 1.25, 1.5, 2]

function LecturePlayer({ module, lectures }: { module: LifeModule; lectures: LifeLectureEntry[] }) {
  const tiers = lectures.map((l) => l.tier)
  const [tier, setTier] = useState<'short' | 'deep'>('short')
  const [token, setToken] = useState<string | null>(null)
  const [speed, setSpeed] = useState(1)
  const [resumeAt, setResumeAt] = useState(0)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const entry = lectures.find((l) => l.tier === tier) ?? lectures[0]

  // Tier and chapter come from the URL (?tier=deep&chapter=3) so a
  // lecture link lands where it points; the tier choice is also
  // remembered per module.
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
    const params = new URLSearchParams(window.location.search)
    const wanted = params.get('tier')
    const saved = localStorage.getItem(`life:lecture-tier:${module.id}`)
    if (wanted === 'deep' || wanted === 'short') setTier(wanted)
    else if (saved === 'deep' || saved === 'short') setTier(saved)
    const savedSpeed = Number(localStorage.getItem('life:lecture-speed') ?? 1)
    if (SPEEDS.includes(savedSpeed)) setSpeed(savedSpeed)
    })
    return () => cancelAnimationFrame(frame)
  }, [module.id])

  useEffect(() => {
    if (!entry) return
    let cancelled = false
    fetch(`/api/media-token?scope=${encodeURIComponent(`life:${module.id}:${entry.tier}`)}`)
      .then((r) => (r.ok ? (r.json() as Promise<{ exp: number; sig: string }>) : null))
      .then((t) => { if (!cancelled && t) setToken(`exp=${t.exp}&sig=${t.sig}`) })
      .catch(() => {})
    return () => { cancelled = true }
  }, [entry, module.id])

  if (!entry) {
    return (
      <section aria-label="Lecture">
        <h2>Lecture</h2>
        <p>Lecture media for this module is not yet published. The chapter outline:</p>
        <h3>Short lecture</h3>
        <ol>{module.lecture.short.chapters.map((c, i) => <li key={i}>{c}</li>)}</ol>
        <h3>Deep lecture</h3>
        <ol>{module.lecture.deep.chapters.map((c, i) => <li key={i}>{c}</li>)}</ol>
      </section>
    )
  }
  const url = (file: string) =>
    `/api/life-lecture/${module.id}/${entry.tier}/${file}${token ? `?${token}` : ''}`
  const resumeKey = `life:lecture:${module.id}:${entry.tier}`
  const seekChapter = (index: number, startSec: number) => {
    const v = videoRef.current
    if (v) { v.currentTime = startSec; void v.play().catch(() => {}) }
    const params = new URLSearchParams(window.location.search)
    params.set('tier', entry.tier)
    params.set('chapter', String(index + 1))
    window.history.replaceState(null, '', `${window.location.pathname}?${params}`)
  }
  return (
    <section aria-label="Lecture">
      <h2>Lecture</h2>
      {tiers.length > 1 && (
        <div role="group" aria-label="Lecture tier">
          {tiers.map((t) => (
            <button key={t} type="button" aria-pressed={entry.tier === t}
              onClick={() => {
                setTier(t)
                localStorage.setItem(`life:lecture-tier:${module.id}`, t)
                const params = new URLSearchParams(window.location.search)
                params.set('tier', t)
                window.history.replaceState(null, '', `${window.location.pathname}?${params}`)
              }}>
              {t === 'short' ? 'Short' : 'Deep'}
            </button>
          ))}
        </div>
      )}
      <video ref={videoRef} controls preload="metadata" src={url('lecture.mp4')}
        onLoadedMetadata={(e) => {
          e.currentTarget.playbackRate = speed
          const saved = Number(localStorage.getItem(resumeKey) ?? 0)
          // Resume is offered, never forced.
          if (saved > 10 && saved < e.currentTarget.duration - 5) setResumeAt(saved)
          const chapter = Number(new URLSearchParams(window.location.search).get('chapter') ?? 0)
          const target = entry.chapters[chapter - 1]
          if (target) e.currentTarget.currentTime = target.startSec
        }}
        onTimeUpdate={(e) => localStorage.setItem(resumeKey, String(Math.floor(e.currentTarget.currentTime)))}>
        {token && <track kind="captions" src={url('lecture.vtt')} srcLang="en" label="English" default />}
      </video>
      {resumeAt > 0 && (
        <p>
          <button type="button" onClick={() => {
            const v = videoRef.current
            if (v) { v.currentTime = resumeAt; void v.play().catch(() => {}) }
            setResumeAt(0)
          }}>
            Resume at {Math.floor(resumeAt / 60)}:{String(resumeAt % 60).padStart(2, '0')}
          </button>{' '}
          <button type="button" onClick={() => setResumeAt(0)}>Start over</button>
        </p>
      )}
      <div role="group" aria-label="Playback speed">
        {SPEEDS.map((s) => (
          <button key={s} type="button" aria-pressed={speed === s}
            onClick={() => {
              setSpeed(s)
              localStorage.setItem('life:lecture-speed', String(s))
              if (videoRef.current) videoRef.current.playbackRate = s
            }}>
            {s}×
          </button>
        ))}
      </div>
      <ol>
        {entry.chapters.map((c, i) => (
          <li key={`${c.startSec}-${c.title}`}>
            <button type="button" onClick={() => seekChapter(i, c.startSec)}>
              {Math.floor(c.startSec / 60)}:{String(c.startSec % 60).padStart(2, '0')} {c.title}
            </button>
          </li>
        ))}
      </ol>
      <p><a href={url('lecture-transcript.md')} target="_blank" rel="noreferrer">Transcript</a></p>
    </section>
  )
}

function Cards({ module, post }: { module: LifeModule; post: (p: Record<string, unknown>) => Promise<boolean> }) {
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const card = module.cards[index]
  if (!card) return null
  const grade = (known: boolean) => {
    void post({ type: 'gradeCard', cardId: `${module.id}-card-${index}`, ease: known ? 2.6 : 1.8, intervalDays: known ? 3 : 0, repetitions: known ? 1 : 0, dueAt: new Date(Date.now() + (known ? 3 : 0) * 864e5).toISOString() })
    setFlipped(false); setIndex((i) => Math.min(i + 1, module.cards.length - 1))
  }
  return (
    <section aria-label="Flashcards">
      <h2>Flashcards ({index + 1} of {module.cards.length})</h2>
      <button type="button" className="life-card" onClick={() => setFlipped((f) => !f)} aria-label="Flip card">
        {flipped ? card.back : card.front}
      </button>
      <div>
        <button type="button" onClick={() => { setFlipped(false); setIndex((i) => Math.max(0, i - 1)) }}>Previous</button>
        <button type="button" onClick={() => grade(false)}>Again</button>
        <button type="button" onClick={() => grade(true)}>Known</button>
        <button type="button" onClick={() => { setFlipped(false); setIndex((i) => Math.min(module.cards.length - 1, i + 1)) }}>Next</button>
      </div>
    </section>
  )
}

function Quiz({ module, post }: { module: LifeModule; post: (p: Record<string, unknown>) => Promise<boolean> }) {
  const key = `life:quiz:${module.id}`
  const [answers, setAnswers] = useState<(number | null)[]>(() => module.quiz.map(() => null))
  const [recorded, setRecorded] = useState(false)
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key) ?? 'null') as { answers?: (number | null)[]; recorded?: boolean } | null
      if (saved?.answers?.length === module.quiz.length) { setAnswers(saved.answers); setRecorded(Boolean(saved.recorded)) }
    } catch { /* fresh session */ }
    })
    return () => cancelAnimationFrame(frame)
  }, [key, module.quiz.length])
  const choose = (qi: number, oi: number) => {
    const next = answers.map((a, i) => (i === qi ? oi : a))
    setAnswers(next)
    localStorage.setItem(key, JSON.stringify({ answers: next, recorded }))
    if (next.every((a) => a !== null) && !recorded) {
      const score = next.filter((a, i) => a === module.quiz[i].answerIndex).length
      void post({ type: 'recordQuiz', scope: module.id, score, total: module.quiz.length })
      setRecorded(true)
      localStorage.setItem(key, JSON.stringify({ answers: next, recorded: true }))
    }
  }
  const score = answers.filter((a, i) => a === module.quiz[i].answerIndex).length
  return (
    <section aria-label="Quiz">
      <h2>Quiz</h2>
      {answers.every((a) => a !== null) && <p role="status">Score: {score} of {module.quiz.length}</p>}
      {module.quiz.map((q, qi) => (
        <fieldset key={qi}>
          <legend>{qi + 1}. {q.q}</legend>
          {q.options.map((option, oi) => (
            <label key={oi} className="life-option">
              <input type="radio" name={`${module.id}-q${qi}`} checked={answers[qi] === oi} onChange={() => choose(qi, oi)} /> {option}
            </label>
          ))}
          {answers[qi] !== null && (
            <p>{answers[qi] === q.answerIndex ? 'Correct. ' : 'Not quite. '}{q.explanation}</p>
          )}
        </fieldset>
      ))}
      <button type="button" onClick={() => { setAnswers(module.quiz.map(() => null)); setRecorded(false); localStorage.removeItem(key) }}>
        Retake quiz
      </button>
    </section>
  )
}

function Practice({ module, post }: { module: LifeModule; post: (p: Record<string, unknown>) => Promise<boolean> }) {
  const key = `life:practice:${module.id}`
  const [attempt, setAttempt] = useState('')
  const [checked, setChecked] = useState<boolean[]>(module.exercise.rubric.map(() => false))
  const [revealed, setRevealed] = useState(false)
  useEffect(() => {
    const frame = requestAnimationFrame(() => setAttempt(localStorage.getItem(key) ?? ''))
    return () => cancelAnimationFrame(frame)
  }, [key])
  return (
    <section aria-label="Practice">
      <h2>Practice: {module.exercise.title}</h2>
      <p>{module.exercise.prompt}</p>
      <label>Your attempt
        <textarea rows={8} value={attempt} onChange={(e) => { setAttempt(e.target.value); localStorage.setItem(key, e.target.value) }} />
      </label>
      <h3>Self-check rubric</h3>
      {module.exercise.rubric.map((criterion, i) => (
        <label key={i} className="life-option">
          <input type="checkbox" checked={checked[i]} onChange={() => setChecked(checked.map((c, j) => (j === i ? !c : c)))} /> {criterion}
        </label>
      ))}
      <button type="button" disabled={!attempt.trim()} onClick={() => {
        setRevealed(true)
        void post({ type: 'savePractice', questionId: module.id, rating: checked.filter(Boolean).length, durationSec: 0 })
      }}>Reveal model answer</button>
      {!attempt.trim() && <p className="apologetics-meta">Write an attempt first; the model answer is revealed after you try.</p>}
      {revealed && <div className="life-model"><h3>Model answer</h3><p>{module.exercise.modelAnswer}</p></div>}
    </section>
  )
}

export function LifeModulePage({ homeHref, module, lectures, nextModule }: {
  homeHref: string; module: LifeModule; lectures: LifeLectureEntry[]; nextModule: LifeSummary | null
}) {
  const { state, error, post } = useLifeState()
  const status = statusOf(state, module.id)
  const sourceById = new Map(module.sources.map((s) => [s.id, s]))
  return (
    <main className="apologetics-page life-page">
      <p><Link href={homeHref}>← Practical Life</Link> · <Link href={`/life/${module.trackSlug}`}>{module.trackTitle}</Link></p>
      <p className="apologetics-meta">
        {module.code} · {module.hours} hours · {module.tier === 'accelerated' ? 'Accelerated and Normal plans' : 'Normal plan'} ·
        jurisdiction {module.jurisdiction}
      </p>
      <h1>{module.title}</h1>
      {error && <p role="alert">Sync unavailable ({error}) — progress is kept in this browser for now.</p>}
      <LocalMergePrompt />
      <section aria-label="Start here"><h2>Start here</h2><p>{module.plainEntry}</p></section>
      <section aria-label="Outcomes"><h2>Outcomes</h2><ul>{module.outcomes.map((o) => <li key={o}>{o}</li>)}</ul></section>
      <LecturePlayer module={module} lectures={lectures} />
      <section aria-label="Reading"><h2>Reading</h2>
        {module.sections.map((section) => (
          <div key={section.heading}>
            <h3>{section.heading}</h3>
            <ul>
              {section.bullets.map((bullet, i) => (
                <li key={i}>
                  {bullet.text}
                  {bullet.sourceIds.length > 0 && (
                    <span className="apologetics-meta">
                      {' '}({bullet.sourceIds.map((id) => sourceById.get(id)?.title ?? id).join('; ')})
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
      <Diagram module={module} />
      <Cards module={module} post={post} />
      <Quiz module={module} post={post} />
      <Practice module={module} post={post} />
      {module.adviceBoundary && (
        <section aria-label="Advice boundary">
          <h2>Where education stops</h2>
          <p>{module.adviceBoundary}</p>
        </section>
      )}
      {module.fastStaling.length > 0 && (
        <section aria-label="Fast-staling items">
          <h2>Fast-staling items</h2>
          <ul>
            {module.fastStaling.map((f, i) => (
              <li key={i}>{f.item} <span className="apologetics-meta">as of {f.asOf}; refresh: {f.refresh}</span></li>
            ))}
          </ul>
        </section>
      )}
      <section aria-label="Sources">
        <h2>Sources</h2>
        <ul>
          {module.sources.map((s) => (
            <li key={s.id}>
              <a href={s.url} target="_blank" rel="noreferrer">{s.title}</a>{' '}
              <span className="apologetics-meta">{s.kind} · {s.provenance}</span>
            </li>
          ))}
        </ul>
      </section>
      <p>
        <button type="button" onClick={() => void post({ type: 'setTopic', topicId: module.id, status: status === 'done' ? 'in-progress' : 'done', confidence: 3, bookmark: false, note: '' })}>
          {status === 'done' ? 'Mark in progress' : 'Mark complete'}
        </button>{' '}
        <span className="apologetics-meta">Status: {status.replace('-', ' ')}</span>
      </p>
      {nextModule && <p>Next: <Link href={moduleHref(nextModule)}>{nextModule.code} {nextModule.title}</Link></p>}
    </main>
  )
}

export function LifeSources({ homeHref, sources }: { homeHref: string; sources: LifeSource[] }) {
  const [query, setQuery] = useState('')
  const shown = sources.filter((s) =>
    `${s.title} ${s.kind} ${s.provenance}`.toLowerCase().includes(query.toLowerCase()))
  return (
    <main className="apologetics-page life-page">
      <p><Link href={homeHref}>← Practical Life</Link></p>
      <h1>Sources</h1>
      <p className="apologetics-meta">
        {sources.length} vetted sources across every module, each with its kind and provenance.
        Official primary sources, peer-reviewed work, and standards; no news, social, or vendor
        evidence.
      </p>
      <label>Search <input value={query} onChange={(e) => setQuery(e.target.value)} /></label>
      <ol>
        {shown.map((s, i) => (
          <li key={`${s.url}-${i}`}>
            <a href={s.url} target="_blank" rel="noreferrer">{s.title}</a>{' '}
            <span className="apologetics-meta">{s.kind} · {s.provenance}</span>
          </li>
        ))}
      </ol>
    </main>
  )
}

export function LifeReview({ homeHref, modules }: { homeHref: string; modules: LifeSummary[] }) {
  const { state, error } = useLifeState()
  const inProgress = modules.filter((m) => statusOf(state, m.id) === 'in-progress')
  const done = modules.filter((m) => statusOf(state, m.id) === 'done')
  const quizAttempts = state?.quizAttempts ?? []
  return (
    <main className="apologetics-page life-page">
      <p><Link href={homeHref}>← Practical Life</Link></p>
      <h1>Review</h1>
      {error && <p role="alert">Sync unavailable ({error}) — progress is kept in this browser for now.</p>}
      <LocalMergePrompt />
      <p className="apologetics-meta">
        {done.length} of {modules.length} modules complete · {inProgress.length} in progress ·{' '}
        {quizAttempts.length} quiz attempts recorded. Read freely; sign in only to save progress
        across devices.
      </p>
      <h2>In progress</h2>
      {inProgress.length ? <ModuleList modules={inProgress} state={state} /> : <p>Nothing in progress yet.</p>}
      <h2>Completed</h2>
      {done.length ? <ModuleList modules={done} state={state} /> : <p>Nothing completed yet.</p>}
      <h2>Recent quiz attempts</h2>
      {quizAttempts.length ? (
        <ul>
          {quizAttempts.slice(-10).reverse().map((a, i) => {
            const m = modules.find((x) => x.id === a.scope)
            return (
              <li key={i}>
                {m ? <Link href={moduleHref(m)}>{m.code} {m.title}</Link> : a.scope}: {a.score} of {a.total}
              </li>
            )
          })}
        </ul>
      ) : <p>No quiz attempts recorded yet.</p>}
    </main>
  )
}
