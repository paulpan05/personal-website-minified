'use client'

import Link from 'next/link'
import { useCallback, useEffect, useState } from 'react'
import { LocalMergePrompt } from '@/components/Study/AuthForms'
import {
  SharedLecturePlaceholder,
  SharedLecturePlayer,
} from '@/components/shared/LecturePlayer'
import { FlashcardDeck, ModulePanel, ModuleTabs, PracticePanel, QuizPanel } from '@/components/StudyForm/StudyForm'
import { SectionUnitsDetails } from '@/components/StudyForm/HomeUnits'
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

function UnitList({ units, state, start }: { units: UnitSummary[]; state: SectionState | null; start?: number }) {
  return (
    <ol className="faithtech-unit-list" start={start}>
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
        <button type="button" className={view === 'normal' ? 'sf-pill sf-pill-active' : 'sf-pill'} aria-pressed={view === 'normal'} onClick={() => setView('normal')}>Normal plan ({units.length})</button>
        <button type="button" className={view === 'accelerated' ? 'sf-pill sf-pill-active' : 'sf-pill'} aria-pressed={view === 'accelerated'} onClick={() => setView('accelerated')}>Accelerated plan ({accelerated.length})</button>
        {rolePaths.map((r) => (
          <button key={r.id} type="button" className={view === r.id ? 'sf-pill sf-pill-active' : 'sf-pill'} aria-pressed={view === r.id} onClick={() => setView(r.id)}>{r.label} ({r.units.length})</button>
        ))}
        <Link className="sf-pill" href="/faithtech/glossary">Glossary</Link>
        <Link className="sf-pill" href="/faithtech/sources">Sources</Link>
      </nav>
      {view === 'normal' ? sections.map((s) => {
        const sectionUnits = units.filter((u) => u.section === s.number)
        return (
        <section key={s.slug} aria-labelledby={`sec-${s.slug}`}>
          <h2 id={`sec-${s.slug}`}><Link href={`/faithtech/${s.slug}`}>{s.number}. {s.title}</Link></h2>
          <SectionUnitsDetails label={`Units in ${s.title}`} count={sectionUnits.length}>
            <UnitList units={sectionUnits} state={state} />
          </SectionUnitsDetails>
        </section>
        )
      }) : (
        <section>
          <h2>{view === 'accelerated' ? 'Accelerated plan' : rolePaths.find((r) => r.id === view)?.label}</h2>
          <p>{view === 'accelerated' ? 'The spine of the curriculum, in order.' : rolePaths.find((r) => r.id === view)?.blurb}</p>
          {/* Plan/path order preserved; consecutive units fold by section. */}
          {shown
            .reduce<Array<{ section: number; start: number; units: UnitSummary[] }>>(
              (groups, unit, i) => {
                const last = groups[groups.length - 1]
                if (last && last.section === unit.section) {
                  last.units.push(unit)
                } else {
                  groups.push({ section: unit.section, start: i, units: [unit] })
                }
                return groups
              },
              [],
            )
            .map((group) => {
              const title =
                sections.find((s) => s.number === group.section)?.title ??
                `section ${group.section}`
              return (
                <SectionUnitsDetails
                  key={`${group.section}-${group.start}`}
                  label={`Units in ${title}`}
                  count={group.units.length}
                >
                  <UnitList units={group.units} state={state} start={group.start + 1} />
                </SectionUnitsDetails>
              )
            })}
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

// Lecture: the shared LecturePlayer. Keeps the
// /api/faithtech-lecture endpoint and per-tier media-token scope
// `faithtech:<unit>:<tier>`; unpublished media gets the shared
// honest placeholder with the chapter outline.
function LecturePlayer({ unit, lectures }: { unit: FaithTechUnit; lectures: FaithTechLectureEntry[] }) {
  if (lectures.length === 0) {
    return (
      <SharedLecturePlaceholder
        message="Lecture media for this unit is not yet published. The chapter outline:"
        outline={[
          { heading: `${unit.lecture.short.title} (short)`, chapters: unit.lecture.short.chapters },
          { heading: `${unit.lecture.deep.title} (deep)`, chapters: unit.lecture.deep.chapters },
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
        title={unit.title}
        tiers={tiers}
        fileUrl={(tier, kind) =>
          `/api/faithtech-lecture/${unit.id}/${tier}/${
            kind === 'video'
              ? 'lecture.mp4'
              : kind === 'captions'
                ? 'lecture.vtt'
                : 'lecture-transcript.md'
          }`
        }
        mediaScope={(tier) => `faithtech:${unit.id}:${tier}`}
        progressItemId={`faithtech:${unit.id}`}
        legacyResumeKeys={{
          short: `faithtech:lecture:${unit.id}:short`,
          deep: `faithtech:lecture:${unit.id}:deep`,
        }}
      />
    </section>
  )
}
function Cards({ unit, post }: { unit: FaithTechUnit; post: (p: Record<string, unknown>) => Promise<boolean> }) {
  return (
    <FlashcardDeck
      cards={unit.cards}
      onGrade={(index, known) =>
        void post({ type: 'gradeCard', cardId: `${unit.id}-card-${index}`, ease: known ? 2.6 : 1.8, intervalDays: known ? 3 : 0, repetitions: known ? 1 : 0, dueAt: new Date(Date.now() + (known ? 3 : 0) * 864e5).toISOString() })
      }
    />
  )
}

function Quiz({ unit, post }: { unit: FaithTechUnit; post: (p: Record<string, unknown>) => Promise<boolean> }) {
  return (
    <QuizPanel
      storageKey={`faithtech:quiz:${unit.id}`}
      questions={unit.quiz.map((q) => ({ question: q.q, options: q.options, answer: q.answer, why: q.why }))}
      onComplete={(score, total) => void post({ type: 'recordQuiz', scope: unit.id, score, total })}
    />
  )
}

function Practice({ unit, post }: { unit: FaithTechUnit; post: (p: Record<string, unknown>) => Promise<boolean> }) {
  return (
    <PracticePanel
      title={unit.practice.title}
      prompt={<p>{unit.practice.task}</p>}
      rubric={unit.practice.rubric}
      model={<p>{unit.practice.model}</p>}
      modelLabel="Reveal model analysis"
      modelHeading="Model analysis"
      storageKey={`faithtech:practice:${unit.id}`}
      onReveal={(rating) => void post({ type: 'savePractice', questionId: unit.id, rating, durationSec: 0 })}
    />
  )
}

export function FaithTechUnitPage({ homeHref, unit, lectures, prereqUnits, nextUnit }: {
  homeHref: string; unit: FaithTechUnit; lectures: FaithTechLectureEntry[]
  prereqUnits: UnitSummary[]; nextUnit: UnitSummary | null
}) {
  const { state, error, post } = useFaithTechState()
  const status = statusOf(state, unit.id)
  const [tab, setTab] = useState<'learn' | 'cards' | 'quiz' | 'practice'>('learn')
  return (
    <main className="apologetics-page faithtech-page">
      <p><Link href={homeHref}>← Faith Tech</Link> · <Link href={`/faithtech/${unit.sectionSlug}`}>{unit.sectionTitle}</Link></p>
      <p className="apologetics-meta">{unit.id} · {Math.round(unit.minutes / 60 * 10) / 10} hours{unit.accelerated ? ' · Accelerated plan' : ''}</p>
      <h1>{unit.title}</h1>
      <p><strong>{unit.question}</strong></p>
      {error && <p role="alert">Sync unavailable ({error}) — progress is kept in this browser for now.</p>}
      <LocalMergePrompt />
      <ModuleTabs
        ariaLabel="Unit"
        tabs={[
          { id: 'learn', label: 'Learn' },
          { id: 'cards', label: `Cards (${unit.cards.length})` },
          { id: 'quiz', label: `Quiz (${unit.quiz.length})` },
          { id: 'practice', label: 'Practice' },
        ]}
        value={tab}
        onChange={setTab}
      />
      {tab === 'learn' ? (
        <ModulePanel tab="learn">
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
        <section aria-label="Glossary"><h2>Glossary</h2>
          <dl>{unit.glossary.map((g) => <div key={g.term}><dt>{g.term}</dt><dd>{g.def}</dd></div>)}</dl>
        </section>
        <section aria-label="Sources"><h2>Sources</h2>
          <ul>{unit.sources.map((s) => <li key={s.id}>{s.cite}</li>)}</ul>
        </section>
        <p>
          <button type="button" className="sf-pill sf-pill-primary" onClick={() => void post({ type: 'setTopic', topicId: unit.id, status: status === 'done' ? 'in-progress' : 'done', confidence: 3, bookmark: false, note: '' })}>
            {status === 'done' ? 'Mark in progress' : 'Mark complete'}
          </button>{' '}
          <span className="apologetics-meta">Status: {status.replace('-', ' ')}</span>
        </p>
        </ModulePanel>
      ) : null}
      {tab === 'cards' ? <ModulePanel tab="cards"><Cards unit={unit} post={post} /></ModulePanel> : null}
      {tab === 'quiz' ? <ModulePanel tab="quiz"><Quiz unit={unit} post={post} /></ModulePanel> : null}
      {tab === 'practice' ? <ModulePanel tab="practice"><Practice unit={unit} post={post} /></ModulePanel> : null}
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
      <label className="sf-label">Search <input className="sf-input" type="search" value={query} onChange={(e) => setQuery(e.target.value)} /></label>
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
