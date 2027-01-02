'use client'

import Link from 'next/link'
import { useCallback, useEffect, useState } from 'react'
import { LocalMergePrompt } from '@/components/Study/AuthForms'
import {
  SharedLecturePlaceholder,
  SharedLecturePlayer,
} from '@/components/shared/LecturePlayer'
import { FlashcardDeck, ModulePanel, ModuleTabs, PracticePanel, QuizPanel } from '@/components/StudyForm/StudyForm'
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
        <button type="button" className={view === 'normal' ? 'sf-pill sf-pill-active' : 'sf-pill'} aria-pressed={view === 'normal'} onClick={() => setView('normal')}>
          Normal plan ({modules.length} modules, about {hours(modules)} hours)
        </button>
        <button type="button" className={view === 'accelerated' ? 'sf-pill sf-pill-active' : 'sf-pill'} aria-pressed={view === 'accelerated'} onClick={() => setView('accelerated')}>
          Accelerated plan ({accelerated.length} modules, about {hours(accelerated)} hours)
        </button>
        <Link className="sf-pill" href="/life/review">Review</Link>
        <Link className="sf-pill" href="/life/sources">Sources</Link>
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

// Lecture: the shared LecturePlayer. Keeps the
// /api/life-lecture endpoint, per-tier media-token scope
// `life:<module>:<tier>`, and ?chapter= as a 1-based chapter
// index; unpublished media gets the shared honest placeholder
// with the chapter outline.
function LecturePlayer({ module, lectures }: { module: LifeModule; lectures: LifeLectureEntry[] }) {
  if (lectures.length === 0) {
    return (
      <SharedLecturePlaceholder
        message="Lecture media for this module is not yet published. The chapter outline:"
        outline={[
          { heading: 'Short lecture', chapters: module.lecture.short.chapters },
          { heading: 'Deep lecture', chapters: module.lecture.deep.chapters },
        ]}
      />
    )
  }
  const tiers = Object.fromEntries(
    lectures.map((entry) => [
      entry.tier,
      { durationSec: entry.durationSec, chapters: entry.chapters },
    ]),
  )
  return (
    <section aria-label="Lecture">
      <h2>Lecture</h2>
      <SharedLecturePlayer
        title={module.title}
        tiers={tiers}
        fileUrl={(tier, kind) =>
          `/api/life-lecture/${module.id}/${tier}/${
            kind === 'video'
              ? 'lecture.mp4'
              : kind === 'captions'
                ? 'lecture.vtt'
                : 'lecture-transcript.md'
          }`
        }
        mediaScope={(tier) => `life:${module.id}:${tier}`}
        progressItemId={`life:${module.id}`}
        chapterParamMode="index"
        legacyResumeKeys={{
          short: `life:lecture:${module.id}:short`,
          deep: `life:lecture:${module.id}:deep`,
        }}
      />
    </section>
  )
}
function Cards({ module, post }: { module: LifeModule; post: (p: Record<string, unknown>) => Promise<boolean> }) {
  return (
    <FlashcardDeck
      cards={module.cards}
      onGrade={(index, known) =>
        void post({ type: 'gradeCard', cardId: `${module.id}-card-${index}`, ease: known ? 2.6 : 1.8, intervalDays: known ? 3 : 0, repetitions: known ? 1 : 0, dueAt: new Date(Date.now() + (known ? 3 : 0) * 864e5).toISOString() })
      }
    />
  )
}

function Quiz({ module, post }: { module: LifeModule; post: (p: Record<string, unknown>) => Promise<boolean> }) {
  return (
    <QuizPanel
      storageKey={`life:quiz:${module.id}`}
      questions={module.quiz.map((q) => ({ question: q.q, options: q.options, answer: q.answerIndex, why: q.explanation }))}
      onComplete={(score, total) => void post({ type: 'recordQuiz', scope: module.id, score, total })}
    />
  )
}

function Practice({ module, post }: { module: LifeModule; post: (p: Record<string, unknown>) => Promise<boolean> }) {
  return (
    <PracticePanel
      title={module.exercise.title}
      prompt={<p>{module.exercise.prompt}</p>}
      rubric={module.exercise.rubric}
      model={<p>{module.exercise.modelAnswer}</p>}
      storageKey={`life:practice:${module.id}`}
      onReveal={(rating) => void post({ type: 'savePractice', questionId: module.id, rating, durationSec: 0 })}
    />
  )
}

export function LifeModulePage({ homeHref, module, lectures, nextModule }: {
  homeHref: string; module: LifeModule; lectures: LifeLectureEntry[]; nextModule: LifeSummary | null
}) {
  const { state, error, post } = useLifeState()
  const status = statusOf(state, module.id)
  const [tab, setTab] = useState<'learn' | 'cards' | 'quiz' | 'practice'>('learn')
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
      <ModuleTabs
        ariaLabel="Module"
        tabs={[
          { id: 'learn', label: 'Learn' },
          { id: 'cards', label: `Cards (${module.cards.length})` },
          { id: 'quiz', label: `Quiz (${module.quiz.length})` },
          { id: 'practice', label: 'Practice' },
        ]}
        value={tab}
        onChange={setTab}
      />
      {tab === 'learn' ? (
        <ModulePanel tab="learn">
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
          <button type="button" className="sf-pill sf-pill-primary" onClick={() => void post({ type: 'setTopic', topicId: module.id, status: status === 'done' ? 'in-progress' : 'done', confidence: 3, bookmark: false, note: '' })}>
            {status === 'done' ? 'Mark in progress' : 'Mark complete'}
          </button>{' '}
          <span className="apologetics-meta">Status: {status.replace('-', ' ')}</span>
        </p>
        </ModulePanel>
      ) : null}
      {tab === 'cards' ? <ModulePanel tab="cards"><Cards module={module} post={post} /></ModulePanel> : null}
      {tab === 'quiz' ? <ModulePanel tab="quiz"><Quiz module={module} post={post} /></ModulePanel> : null}
      {tab === 'practice' ? <ModulePanel tab="practice"><Practice module={module} post={post} /></ModulePanel> : null}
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
      <label className="sf-label">Search <input className="sf-input" type="search" value={query} onChange={(e) => setQuery(e.target.value)} /></label>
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
