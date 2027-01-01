'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { LocalMergePrompt } from '@/components/Study/AuthForms'
import type { SectionState } from '@/components/Study/StudySection'
import { applyLocalAction, loadLocalState } from '@/lib/study/local-state'
import type { FaithTechBlock, FaithTechSection, FaithTechSource, FaithTechUnit, UnitSummary } from '@/lib/faithtech/types'
import type { FaithTechLectureEntry } from '@/lib/faithtech/lecture'

/**
 * Faith Tech client surfaces: hub (Normal/Accelerated/role paths),
 * section, unit (plain entry + study blocks), cards, quiz (session
 * survives refresh/Back via localStorage), practice rubric + model
 * reveal, glossary, sources, lecture player. Progress under section
 * key `faithtech`: signed-out local, merged at sign-in. Public
 * reading; sign-in only to save progress.
 */
const SECTION = 'faithtech'
const unitHref = (u: { sectionSlug: string; slug: string }) => `/faithtech/${u.sectionSlug}/${u.slug}`

function useFaithTechState() {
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

function UnitList({ units, state }: { units: UnitSummary[]; state: SectionState | null }) {
  return (
    <ol className="faithtech-unit-list">
      {units.map((u) => (
        <li key={u.id}>
          <Link href={unitHref(u)}>{u.title}</Link>{' '}
          <span className="apologetics-meta">{u.id} · {Math.round(u.minutes / 60 * 10) / 10}h{u.accelerated ? ' · Accelerated' : ''} · {statusOf(state, u.id).replace('-', ' ')}</span>
          <div>{u.question}</div>
        </li>
      ))}
    </ol>
  )
}

export function FaithTechHome({ homeHref, sections, units, rolePaths }: {
  homeHref: string; sections: FaithTechSection[]; units: UnitSummary[]
  rolePaths: { id: string; label: string; blurb: string; units: UnitSummary[] }[]
}) {
  const { state, error } = useFaithTechState()
  const [view, setView] = useState<'normal' | 'accelerated' | string>('normal')
  const accelerated = units.filter((u) => u.accelerated)
  const totalCards = units.reduce((n, u) => n + u.cards, 0)
  const totalQuiz = units.reduce((n, u) => n + u.quiz, 0)
  const done = units.filter((u) => statusOf(state, u.id) === 'done').length
  const shown = view === 'accelerated' ? accelerated : rolePaths.find((r) => r.id === view)?.units ?? units
  return (
    <main className="apologetics-page faithtech-page">
      <header className="apologetics-header">
        <p className="apologetics-eyebrow">For Christians building and governing technology for the church and mission</p>
        <h1>Faith Tech</h1>
        <p>We confess that tools are received gifts and human makings at once. This site equips Christians to build, govern, and refuse technology in service of the church: theology of technology, Bible software, AI ethics, church media, missions technology, digital discipleship, privacy and safety, and product tentmaking that does not burden the body of Christ.</p>
        <p className="apologetics-meta">{units.length} units · {sections.length} sections · {totalCards} cards · {totalQuiz} quiz questions · {done} completed. Read freely; sign in only to save progress.</p>
        {error && <p role="alert">Sync unavailable ({error}) — progress is kept in this browser for now.</p>}
      </header>
      <LocalMergePrompt />
      <nav aria-label="Study plans" className="faithtech-views">
        <button type="button" aria-pressed={view === 'normal'} onClick={() => setView('normal')}>Normal plan ({units.length})</button>
        <button type="button" aria-pressed={view === 'accelerated'} onClick={() => setView('accelerated')}>Accelerated plan ({accelerated.length})</button>
        {rolePaths.map((r) => (
          <button key={r.id} type="button" aria-pressed={view === r.id} onClick={() => setView(r.id)}>{r.label} ({r.units.length})</button>
        ))}
        <Link href="/faithtech/glossary">Glossary</Link>
        <Link href="/faithtech/sources">Sources</Link>
      </nav>
      {view === 'normal' ? sections.map((s) => (
        <section key={s.slug} aria-labelledby={`sec-${s.slug}`}>
          <h2 id={`sec-${s.slug}`}><Link href={`/faithtech/${s.slug}`}>{s.number}. {s.title}</Link></h2>
          <UnitList units={units.filter((u) => u.section === s.number)} state={state} />
        </section>
      )) : (
        <section>
          <h2>{view === 'accelerated' ? 'Accelerated plan' : rolePaths.find((r) => r.id === view)?.label}</h2>
          <p>{view === 'accelerated' ? 'The spine of the curriculum, in order.' : rolePaths.find((r) => r.id === view)?.blurb}</p>
          <UnitList units={shown} state={state} />
        </section>
      )}
      <p><Link href={homeHref}>Faith Tech home</Link></p>
    </main>
  )
}

export function FaithTechSectionPage({ homeHref, section, units }: { homeHref: string; section: FaithTechSection; units: UnitSummary[] }) {
  const { state } = useFaithTechState()
  return (
    <main className="apologetics-page faithtech-page">
      <p><Link href={homeHref}>← Faith Tech</Link></p>
      <h1>{section.number}. {section.title}</h1>
      <p className="apologetics-meta">{units.length} units · {units.filter((u) => u.accelerated).length} in the Accelerated plan</p>
      <UnitList units={units} state={state} />
    </main>
  )
}

function Diagram({ block }: { block: Extract<FaithTechBlock, { type: 'diagram' }> }) {
  const d = block.data ?? {}
  return (
    <figure className="faithtech-diagram">
      <figcaption>{block.caption} <span className="apologetics-meta">({block.kind})</span></figcaption>
      {d.headers && d.rows ? (
        <div className="faithtech-table-wrap"><table>
          <thead><tr>{d.headers.map((h) => <th key={h}>{h}</th>)}</tr></thead>
          <tbody>{d.rows.map((row, i) => <tr key={i}>{row.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
        </table></div>
      ) : (
        <>
          <ol className="faithtech-nodes">{(d.nodes ?? []).map((n, i) => <li key={i}><span className="apologetics-meta">{i + 1}</span> {n}</li>)}</ol>
          {(d.edges ?? []).length > 0 && (
            <ul className="faithtech-edges">
              {(d.edges ?? []).map(([a, b, label], i) => (
                <li key={i}>{d.nodes?.[a] ?? a} → {d.nodes?.[b] ?? b}{label ? ` — ${label}` : ''}</li>
              ))}
            </ul>
          )}
        </>
      )}
    </figure>
  )
}

function Block({ block, sources }: { block: FaithTechBlock; sources: FaithTechSource[] }) {
  const refs = 'sourceRefs' in block && block.sourceRefs?.length ? (
    <p className="apologetics-meta">{block.sourceRefs.map((r) => `${sources.find((s) => s.id === r.source)?.cite ?? r.source}${r.locator ? `, ${r.locator}` : ''}`).join(' · ')}</p>
  ) : null
  switch (block.type) {
    case 'heading': return <h3>{block.text}</h3>
    case 'para': return <><p>{block.text}</p>{refs}</>
    case 'diagram': return <><Diagram block={block} />{refs}</>
    case 'code': return (
      <figure className="faithtech-code">
        {block.title && <figcaption>{block.title}</figcaption>}
        <pre><code>{block.code}</code></pre>
        {block.explanation && <p>{block.explanation}</p>}{refs}
      </figure>
    )
    case 'code-na': return <p className="apologetics-meta">No code exercise in this unit: {block.reason}</p>
    case 'objection': return <aside className="faithtech-objection"><h3>Objection, answered</h3><p>{block.text}</p>{refs}</aside>
    case 'scripture': return (
      <blockquote className="faithtech-scripture">
        <p>{block.text}</p>
        <footer>{block.ref} ({block.translation})</footer>{refs}
      </blockquote>
    )
  }
}

function LecturePlayer({ unit, lectures }: { unit: FaithTechUnit; lectures: FaithTechLectureEntry[] }) {
  const tiers = lectures.map((l) => l.tier)
  const [tier, setTier] = useState<'short' | 'deep'>(tiers.includes('short') ? 'short' : 'deep')
  const [token, setToken] = useState<string | null>(null)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const entry = lectures.find((l) => l.tier === tier)
  useEffect(() => {
    if (!entry) return
    let cancelled = false
    fetch(`/api/media-token?scope=${encodeURIComponent(`faithtech:${unit.id}:${tier}`)}`)
      .then((r) => (r.ok ? r.json() as Promise<{ exp: number; sig: string }> : null))
      .then((t) => { if (!cancelled && t) setToken(`exp=${t.exp}&sig=${t.sig}`) })
      .catch(() => {})
    return () => { cancelled = true }
  }, [entry, unit.id, tier])
  if (!entry) {
    return (
      <section aria-label="Lecture">
        <h2>Lecture</h2>
        <p>Lecture media for this unit is not yet published. The chapter outline:</p>
        <h3>{unit.lecture.short.title} (short)</h3>
        <ol>{unit.lecture.short.chapters.map((c) => <li key={c}>{c}</li>)}</ol>
        <h3>{unit.lecture.deep.title} (deep)</h3>
        <ol>{unit.lecture.deep.chapters.map((c) => <li key={c}>{c}</li>)}</ol>
      </section>
    )
  }
  const url = (file: string) => `/api/faithtech-lecture/${unit.id}/${tier}/${file}${token ? `?${token}` : ''}`
  const resumeKey = `faithtech:lecture:${unit.id}:${tier}`
  return (
    <section aria-label="Lecture">
      <h2>Lecture</h2>
      {tiers.length > 1 && (
        <div role="group" aria-label="Lecture tier">
          {tiers.map((t) => <button key={t} type="button" aria-pressed={tier === t} onClick={() => setTier(t)}>{t === 'short' ? 'Short' : 'Deep'}</button>)}
        </div>
      )}
      <video ref={videoRef} controls preload="metadata" src={url('lecture.mp4')}
        onLoadedMetadata={(e) => { const saved = Number(localStorage.getItem(resumeKey) ?? 0); if (saved > 0 && saved < e.currentTarget.duration) e.currentTarget.currentTime = saved }}
        onTimeUpdate={(e) => localStorage.setItem(resumeKey, String(Math.floor(e.currentTarget.currentTime)))}>
        {token && <track kind="captions" src={url('lecture.vtt')} srcLang="en" label="English" default />}
      </video>
      <ol>{entry.chapters.map((c) => (
        <li key={`${c.startSec}-${c.title}`}>
          <button type="button" onClick={() => { const v = videoRef.current; if (v) { v.currentTime = c.startSec; void v.play().catch(() => {}) } }}>
            {Math.floor(c.startSec / 60)}:{String(c.startSec % 60).padStart(2, '0')} {c.title}
          </button>
        </li>
      ))}</ol>
      <p><a href={url('lecture-transcript.md')} target="_blank" rel="noreferrer">Transcript</a></p>
    </section>
  )
}

function Cards({ unit, post }: { unit: FaithTechUnit; post: (p: Record<string, unknown>) => Promise<boolean> }) {
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const card = unit.cards[index]
  if (!card) return null
  const grade = (known: boolean) => {
    void post({ type: 'gradeCard', cardId: `${unit.id}-card-${index}`, ease: known ? 2.6 : 1.8, intervalDays: known ? 3 : 0, repetitions: known ? 1 : 0, dueAt: new Date(Date.now() + (known ? 3 : 0) * 864e5).toISOString() })
    setFlipped(false); setIndex((i) => Math.min(i + 1, unit.cards.length - 1))
  }
  return (
    <section aria-label="Flashcards">
      <h2>Flashcards ({index + 1} of {unit.cards.length})</h2>
      <button type="button" className="faithtech-card" onClick={() => setFlipped((f) => !f)} aria-label="Flip card">
        {flipped ? card.back : card.front}
      </button>
      <div>
        <button type="button" onClick={() => { setFlipped(false); setIndex((i) => Math.max(0, i - 1)) }}>Previous</button>
        <button type="button" onClick={() => grade(false)}>Again</button>
        <button type="button" onClick={() => grade(true)}>Known</button>
        <button type="button" onClick={() => { setFlipped(false); setIndex((i) => Math.min(unit.cards.length - 1, i + 1)) }}>Next</button>
      </div>
    </section>
  )
}

function Quiz({ unit, post }: { unit: FaithTechUnit; post: (p: Record<string, unknown>) => Promise<boolean> }) {
  const key = `faithtech:quiz:${unit.id}`
  const [answers, setAnswers] = useState<(number | null)[]>(() => unit.quiz.map(() => null))
  const [recorded, setRecorded] = useState(false)
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key) ?? 'null') as { answers?: (number | null)[]; recorded?: boolean } | null
      if (saved?.answers?.length === unit.quiz.length) { setAnswers(saved.answers); setRecorded(Boolean(saved.recorded)) }
    } catch { /* fresh session */ }
  }, [key, unit.quiz.length])
  const choose = (qi: number, oi: number) => {
    const next = answers.map((a, i) => (i === qi ? oi : a))
    setAnswers(next)
    localStorage.setItem(key, JSON.stringify({ answers: next, recorded }))
    if (next.every((a) => a !== null) && !recorded) {
      const score = next.filter((a, i) => a === unit.quiz[i].answer).length
      void post({ type: 'recordQuiz', scope: unit.id, score, total: unit.quiz.length })
      setRecorded(true)
      localStorage.setItem(key, JSON.stringify({ answers: next, recorded: true }))
    }
  }
  const score = answers.filter((a, i) => a === unit.quiz[i].answer).length
  return (
    <section aria-label="Quiz">
      <h2>Quiz</h2>
      {answers.every((a) => a !== null) && <p role="status">Score: {score} of {unit.quiz.length}</p>}
      {unit.quiz.map((q, qi) => (
        <fieldset key={qi}>
          <legend>{qi + 1}. {q.q}</legend>
          {q.options.map((option, oi) => (
            <label key={oi} className="faithtech-option">
              <input type="radio" name={`${unit.id}-q${qi}`} checked={answers[qi] === oi} onChange={() => choose(qi, oi)} /> {option}
            </label>
          ))}
          {answers[qi] !== null && <p>{answers[qi] === q.answer ? 'Correct. ' : 'Not quite. '}{q.why}</p>}
        </fieldset>
      ))}
      <button type="button" onClick={() => { setAnswers(unit.quiz.map(() => null)); setRecorded(false); localStorage.removeItem(key) }}>Retake quiz</button>
    </section>
  )
}

function Practice({ unit, post }: { unit: FaithTechUnit; post: (p: Record<string, unknown>) => Promise<boolean> }) {
  const key = `faithtech:practice:${unit.id}`
  const [attempt, setAttempt] = useState('')
  const [checked, setChecked] = useState<boolean[]>(unit.practice.rubric.map(() => false))
  const [revealed, setRevealed] = useState(false)
  useEffect(() => { setAttempt(localStorage.getItem(key) ?? '') }, [key])
  return (
    <section aria-label="Practice">
      <h2>Practice: {unit.practice.title}</h2>
      <p>{unit.practice.task}</p>
      <label>Your attempt
        <textarea rows={8} value={attempt} onChange={(e) => { setAttempt(e.target.value); localStorage.setItem(key, e.target.value) }} />
      </label>
      <h3>Self-check rubric</h3>
      {unit.practice.rubric.map((criterion, i) => (
        <label key={i} className="faithtech-option">
          <input type="checkbox" checked={checked[i]} onChange={() => setChecked(checked.map((c, j) => (j === i ? !c : c)))} /> {criterion}
        </label>
      ))}
      <button type="button" disabled={!attempt.trim()} onClick={() => {
        setRevealed(true)
        void post({ type: 'savePractice', questionId: unit.id, rating: checked.filter(Boolean).length, durationSec: 0 })
      }}>Reveal model analysis</button>
      {!attempt.trim() && <p className="apologetics-meta">Write an attempt first; the model is revealed after you try.</p>}
      {revealed && <div className="faithtech-model"><h3>Model analysis</h3><p>{unit.practice.model}</p></div>}
    </section>
  )
}

export function FaithTechUnitPage({ homeHref, unit, lectures, prereqUnits, nextUnit }: {
  homeHref: string; unit: FaithTechUnit; lectures: FaithTechLectureEntry[]
  prereqUnits: UnitSummary[]; nextUnit: UnitSummary | null
}) {
  const { state, error, post } = useFaithTechState()
  const status = statusOf(state, unit.id)
  return (
    <main className="apologetics-page faithtech-page">
      <p><Link href={homeHref}>← Faith Tech</Link> · <Link href={`/faithtech/${unit.sectionSlug}`}>{unit.sectionTitle}</Link></p>
      <p className="apologetics-meta">{unit.id} · {Math.round(unit.minutes / 60 * 10) / 10} hours{unit.accelerated ? ' · Accelerated plan' : ''}</p>
      <h1>{unit.title}</h1>
      <p><strong>{unit.question}</strong></p>
      {error && <p role="alert">Sync unavailable ({error}) — progress is kept in this browser for now.</p>}
      <LocalMergePrompt />
      <section aria-label="Start here"><h2>Start here</h2><p>{unit.entry}</p></section>
      <section aria-label="Objectives"><h2>Objectives</h2><ul>{unit.objectives.map((o) => <li key={o}>{o}</li>)}</ul></section>
      {prereqUnits.length > 0 && (
        <p>Prerequisites: {prereqUnits.map((p) => <span key={p.id}><Link href={unitHref(p)}>{p.title}</Link>{' '}</span>)}</p>
      )}
      <LecturePlayer unit={unit} lectures={lectures} />
      <section aria-label="Study"><h2>Study</h2>
        {unit.blocks.map((block, i) => <Block key={i} block={block} sources={unit.sources} />)}
      </section>
      <Cards unit={unit} post={post} />
      <Quiz unit={unit} post={post} />
      <Practice unit={unit} post={post} />
      <section aria-label="Glossary"><h2>Glossary</h2>
        <dl>{unit.glossary.map((g) => <div key={g.term}><dt>{g.term}</dt><dd>{g.def}</dd></div>)}</dl>
      </section>
      <section aria-label="Sources"><h2>Sources</h2>
        <ul>{unit.sources.map((s) => <li key={s.id}>{s.cite}</li>)}</ul>
      </section>
      <p>
        <button type="button" onClick={() => void post({ type: 'setTopic', topicId: unit.id, status: status === 'done' ? 'in-progress' : 'done', confidence: 3, bookmark: false, note: '' })}>
          {status === 'done' ? 'Mark in progress' : 'Mark complete'}
        </button>{' '}
        <span className="apologetics-meta">Status: {status.replace('-', ' ')}</span>
      </p>
      {nextUnit && <p>Next: <Link href={unitHref(nextUnit)}>{nextUnit.title}</Link></p>}
    </main>
  )
}

export function FaithTechGlossary({ homeHref, terms }: { homeHref: string; terms: { term: string; def: string }[] }) {
  const [query, setQuery] = useState('')
  const shown = terms.filter((t) => `${t.term} ${t.def}`.toLowerCase().includes(query.toLowerCase()))
  return (
    <main className="apologetics-page faithtech-page">
      <p><Link href={homeHref}>← Faith Tech</Link></p>
      <h1>Glossary</h1>
      <p className="apologetics-meta">{terms.length} terms</p>
      <label>Search <input value={query} onChange={(e) => setQuery(e.target.value)} /></label>
      <dl>{shown.map((t) => <div key={t.term}><dt>{t.term}</dt><dd>{t.def}</dd></div>)}</dl>
    </main>
  )
}

export function FaithTechSources({ homeHref, sources }: { homeHref: string; sources: FaithTechSource[] }) {
  return (
    <main className="apologetics-page faithtech-page">
      <p><Link href={homeHref}>← Faith Tech</Link></p>
      <h1>Sources</h1>
      <p className="apologetics-meta">{sources.length} sources in the vetted pool registry</p>
      <ol>{sources.map((s) => <li key={s.id}>{s.cite}{s.use ? <span className="apologetics-meta"> — {s.use}</span> : null}</li>)}</ol>
    </main>
  )
}
