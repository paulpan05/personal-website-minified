'use client'
import Link from 'next/link'
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { HistoryLecturePlayer } from '@/components/History/LecturePlayer'
import { HistoryMap } from '@/components/History/HistoryMap'
import { Timeline } from '@/components/History/Timeline'
import { LocalMergePrompt } from '@/components/Study/AuthForms'
import { CitationLine } from '@/components/Study/CitationLine'
import { RubricAttemptView, RubricPromptList } from '@/components/Study/RubricPractice'
import type { SectionContext, SectionState } from '@/components/Study/StudySection'
import type { HistoryCard, HistoryHomeData, HistoryPathId, HistoryReviewData, HistoryUnit, HistoryUnitNav, } from '@/lib/history/types'
import { applyLocalAction, loadLocalState } from '@/lib/study/local-state'
import { buildCardQueue, DEFAULT_NEW_CARDS_PER_DAY, dueCardCounts, introducedTodayKey } from '@/lib/study/polish-logic'
import { SectionUnitsDetails } from '@/components/StudyForm/HomeUnits'
import { QuizPanel, SrsDeck } from '@/components/StudyForm/StudyForm'

/** History client surfaces. Progress under section key `history` via
 * shared section-keyed state: signed-out localStorage, merged at
 * sign-in (LocalMergePrompt), signed-in via /api/state. Public
 * reading; sign-in only to save and sync progress. Server pages
 * pass summary view models as props; this client component must
 * not import history/content (Worker bundle duplication). */
const SECTION = 'history' as const
export const unitHref = (unit: Pick<HistoryUnit, 'id'>) => `/history/${unit.id}`
const reviewHref = (homeHref: string) => homeHref === '/' ? '/history/review' : `${homeHref}/review`

function useHistoryState(): { ctx: SectionContext | null; error: string } {
  const [state, setState] = useState<SectionState | null>(null)
  const [localMode, setLocalMode] = useState(false)
  const [error, setError] = useState('')
  const load = useCallback(async () => {
    try {
      const res = await fetch(`/api/state?section=${SECTION}`)
      if (res.status === 401) { setLocalMode(true); setState(loadLocalState(SECTION)); setError(''); return }
      const body = await res.json().catch(() => ({})) as SectionState & { error?: string }
      if (!res.ok) throw new Error(body.error ?? `request failed: ${res.status}`)
      setLocalMode(false); setState(body); setError('')
    } catch (e) { setLocalMode(true); setState(loadLocalState(SECTION)); setError(e instanceof Error ? e.message : 'progress unavailable') }
  }, [])
  useEffect(() => { const f = requestAnimationFrame(() => void load()); return () => cancelAnimationFrame(f) }, [load])
  const post = useCallback(async (payload: Record<string, unknown>, opts?: { reload?: boolean }) => {
    if (localMode) { setState(applyLocalAction(SECTION, payload)); return true }
    try {
      const res = await fetch('/api/state', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ section: SECTION, ...payload }) })
      const body = await res.json().catch(() => ({})) as { error?: string }
      if (!res.ok) { setError(body.error ?? `save failed: ${res.status}`); return false }
    } catch { setError('save failed: network error — change not saved'); return false }
    if (opts?.reload !== false) await load()
    return true
  }, [load, localMode])
  if (!state) return { ctx: null, error }
  return { ctx: { state, signedOut: localMode, post, reload: load, openUnit: () => {} }, error }
}
function SyncNotice({ error }: { error: string }) {
  return error ? <p className="history-alert" role="alert">Sync unavailable ({error}) — progress is kept in this browser for now.</p> : null
}
function unitStatus(ctx: SectionContext | null, unit: Pick<HistoryUnit, 'id'>): string {
  const topic = ctx?.state.topics.find(t => t.topic_id === unit.id)
  return topic?.status === 'done' ? 'completed' : topic?.status === 'in-progress' ? 'in progress' : 'not started'
}
function Shell({ homeHref, children }: { homeHref: string; children: ReactNode }) {
  return <main className="history-page"><p><Link href={homeHref} className="history-back">← History home</Link> · <Link href={reviewHref(homeHref)} className="history-back">Review queue</Link></p><LocalMergePrompt />{children}</main>
}

/* ------------------------------- Home ------------------------------- */
export function HistoryHome({ homeHref, data }: { homeHref: string; data: HistoryHomeData }) {
  const { ctx, error } = useHistoryState()
  const counts = data.counts
  const [path, setPath] = useState<HistoryPathId>('chronological')
  const [plan, setPlan] = useState<'normal' | 'accelerated'>('normal')
  const [weeklyHours, setWeeklyHours] = useState(5)
  const [missedWeeks, setMissedWeeks] = useState(0)
  const [query, setQuery] = useState('')
  const schedule = useMemo(() => {
    const pathUnits = data.paths.find(p => p.id === path)?.normal ?? []
    const ordered = plan === 'accelerated' ? pathUnits.filter(u => u.accelerated) : pathUnits
    const rate = Math.max(1, weeklyHours); let elapsed = 0
    return ordered.map((unit, i) => { const startWeek = Math.floor(elapsed / rate) + 1; elapsed += unit.hours; return { unit, position: i + 1, startWeek, endWeek: Math.max(startWeek, Math.ceil(elapsed / rate)) } })
  }, [data.paths, path, plan, weeklyHours])
  const finishWeeks = (schedule.length ? schedule[schedule.length - 1].endWeek : 0) + Math.max(0, missedWeeks)
  const allUnits = data.sections.flatMap(s => s.units)
  const done = allUnits.filter(u => unitStatus(ctx, u) === 'completed').length
  const visible = query.trim() ? allUnits.filter(u => `${u.title} ${u.summary} ${u.question}`.toLowerCase().includes(query.trim().toLowerCase())) : null
  return (
    <main className="history-home">
      <LocalMergePrompt />
      <header>
        <p className="history-eyebrow">College-level world history</p>
        <h1>History</h1>
        <p>Every region, c. 15,000 BCE to 2000: plain-English entry, cited study layer, evidence dossiers, dated schematic maps and timelines, flashcards, quiz, and source-criticism practice. Interpretations are attributed in prose; limits are stated where the evidence runs out.</p>
        <p className="history-meta" role="status">{counts.units} of {counts.plannedUnits} planned units published · {counts.sections} sections · {counts.cards} flashcards · {counts.quiz} quiz questions · {counts.prompts} practice prompts · {done} completed</p>
        <p><Link href={reviewHref(homeHref)}>Review queue</Link> · Sign in only to save and sync progress; everything here is open signed out.</p>
        <SyncNotice error={error} />
        <label className="sf-label">Search units <input className="sf-input" type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Title, place, theme…" /></label>
      </header>
      {visible ? <section aria-labelledby="history-search"><h2 id="history-search">Matching units ({visible.length})</h2><ul>{visible.map(u => <li key={u.id}><Link href={unitHref(u)}>{u.title}</Link> — {u.sectionTitle} · {u.dateRange}</li>)}</ul></section> : null}
      <section aria-labelledby="history-paths">
        <h2 id="history-paths">Paths and plans</h2>
        <div className="history-controls">
          <label className="sf-label">Path <select className="sf-select" value={path} onChange={e => setPath(e.target.value as HistoryPathId)}>{data.paths.map(p => <option key={p.id} value={p.id}>{p.title}</option>)}</select></label>
          <label className="sf-label">Plan <select className="sf-select" value={plan} onChange={e => setPlan(e.target.value as 'normal' | 'accelerated')}><option value="normal">Normal (all published units)</option><option value="accelerated">Accelerated (flagged subset)</option></select></label>
          <label className="sf-label">Hours/week <input className="sf-input" type="number" min={1} max={40} value={weeklyHours} onChange={e => setWeeklyHours(Math.max(1, Number(e.target.value) || 1))} /></label>
          <label className="sf-label">Missed weeks <input className="sf-input" type="number" min={0} max={52} value={missedWeeks} onChange={e => setMissedWeeks(Math.max(0, Number(e.target.value) || 0))} /></label>
        </div>
        <p>{data.paths.find(p => p.id === path)?.blurb} Scheduling is path-relative: position comes from the selected path, plan, and weekly hours; missed weeks shift the projected finish ({finishWeeks} weeks) and never drop units silently. Accelerated covers {counts.accelerated} published units ({counts.acceleratedHours}h) of {counts.units} ({counts.hours}h); skipped units remain as reference.</p>
        <SectionUnitsDetails label="Scheduled units" count={Math.min(30, schedule.length)}>
          <ol className="history-schedule">{schedule.slice(0, 30).map(s => <li key={s.unit.id}>Week {s.startWeek}{s.endWeek !== s.startWeek ? `–${s.endWeek}` : ''}: <Link href={unitHref(s.unit)}>{s.unit.title}</Link> <span className="history-meta">({s.unit.hours}h · {unitStatus(ctx, s.unit)})</span></li>)}</ol>
          {schedule.length > 30 ? <p className="history-meta">First 30 of {schedule.length} scheduled units shown; full order is the section list below.</p> : null}
        </SectionUnitsDetails>
      </section>
      <section aria-labelledby="history-sections">
        <h2 id="history-sections">Sections</h2>
        <div className="history-grid">{data.sections.map(section => {
          const present = section.units
          return <article key={section.id} className="history-card"><h3>{section.title}</h3><p>{section.blurb}</p>
            <p className="history-meta">{present.length} of {section.plannedUnits} units published{present.length ? ` · ${present.filter(u => u.accelerated).length} accelerated` : ''}</p>
            {present.length ? <SectionUnitsDetails label={`Units in ${section.title}`} count={present.length}><ul>{present.map(u => <li key={u.id}><Link href={unitHref(u)}>{u.title}</Link> <span className="history-meta">{u.dateRange} · {u.hours}h{u.accelerated ? ' · accelerated' : ''} · {unitStatus(ctx, u)}</span></li>)}</ul></SectionUnitsDetails> : <p className="history-meta">In preparation.</p>}
          </article>
        })}</div>
      </section>
    </main>
  )
}

/* ------------------------------- Unit ------------------------------- */
export function HistoryModulePage({ module: unit, homeHref, nav }: { module: HistoryUnit; homeHref: string; nav: HistoryUnitNav }) {
  const { ctx, error } = useHistoryState()
  const e = unit.entry
  const status = unitStatus(ctx, unit)
  const setStatus = (next: string) => { if (ctx) void ctx.post({ type: 'setTopic', topicId: unit.id, status: next }) }
  const prereqs = nav.prerequisites
  const next = nav.next
  return (
    <Shell homeHref={homeHref}>
      <p className="history-eyebrow">{nav.sectionTitle} · {unit.period.dateRange} · {unit.hours}h{unit.accelerated ? ' · accelerated' : ''} · {status}</p>
      <h1>{unit.title}</h1>
      <p className="history-question">{unit.question}</p>
      <p>{unit.summary}</p>
      <SyncNotice error={error} />
      <p className="history-actions">
        <Link className="sf-pill" href={`${unitHref(unit)}/cards`}>Cards ({unit.cards.length})</Link> · <Link className="sf-pill" href={`${unitHref(unit)}/quiz`}>Quiz ({unit.quiz.length})</Link> · <Link className="sf-pill" href={`${unitHref(unit)}/practice`}>Practice ({unit.prompts.length})</Link>
      </p>
      <p className="history-controls">
        <button type="button" className="sf-pill" onClick={() => setStatus('in-progress')}>Mark in progress</button>
        <button type="button" className="sf-pill sf-pill-primary" onClick={() => setStatus('done')}>Mark completed</button>
        <button type="button" className="sf-pill" onClick={() => setStatus('not-started')}>Reset status</button>
      </p>
      <section aria-labelledby="history-entry"><h2 id="history-entry">Start here</h2>
        <p>{e.invitation}</p><p>{e.whyItMatters}</p>
        <h3>The short answer</h3><p>{e.shortAnswer}</p>
        <h3>You can say</h3><ul>{e.canSay.map((s, i) => <li key={i}>{s}</li>)}</ul>
        <h3>Do not claim</h3><ul>{e.shouldNotClaim.map((s, i) => <li key={i}>{s}</li>)}</ul>
        <h3>In brief</h3><p>{e.sixtySeconds}</p>
        <h3>Where this lands</h3><p>{e.whereThisLands}</p>
      </section>
      <HistoryLecturePlayer unit={unit} />
      {unit.map ? <HistoryMap map={unit.map} /> : unit.mapException ? <section aria-label="Map"><h2>Map</h2><p>{unit.mapException}</p></section> : null}
      <Timeline events={unit.timeline} />
      {unit.sections.map(section => (
        <section key={section.id} aria-labelledby={`history-${section.id}`}><h2 id={`history-${section.id}`}>{section.title}</h2>
          {section.bullets.map((b, i) => <div key={i}>{b.heading ? <h3>{b.heading}</h3> : null}<p>{b.text}<CitationLine item={b} /></p></div>)}
        </section>
      ))}
      <section aria-labelledby="history-coverage"><h2 id="history-coverage">What you should be able to show</h2>
        <ul>{unit.coverage.map(c => <li key={c.claimId}>{c.claim}{c.notAssessedReason ? <span className="history-meta"> (not assessed: {c.notAssessedReason})</span> : null}</li>)}</ul>
      </section>
      <section aria-labelledby="history-reading"><h2 id="history-reading">Reading</h2>
        <ul>{unit.sources.map(s => <li key={s.sourceId}>{s.url ? <a href={s.url}>{s.title}</a> : s.title} — {s.note}</li>)}</ul>
      </section>
      {prereqs.length ? <p>Prerequisites: {prereqs.map(u => <span key={u.id}><Link href={unitHref(u)}>{u.title}</Link>{' '}</span>)}</p> : null}
      {next.length ? <p>Next units: {next.map(u => <span key={u.id}><Link href={unitHref(u)}>{u.title}</Link>{' '}</span>)}</p> : null}
    </Shell>
  )
}

/* ------------------------------- Cards / SRS ------------------------------- */
/** Card session on the shared SrsDeck (SM-2 Again/Hard/Good/Easy,
 * Again requeues, snapshot queue): gradeCard payload, introduced-
 * today counting, card meta, empty and finished actions unchanged. */
function SrsSession({ initialCards, ctx, cardMeta, empty, finishedActions }: { initialCards: HistoryCard[]; ctx: SectionContext | null; cardMeta: (card: HistoryCard, position: string) => ReactNode; empty: ReactNode; finishedActions: (restart: () => void) => ReactNode }) {
  const byId = new Map(initialCards.map(c => [c.id, c]))
  return (
    <SrsDeck
      heading={null}
      cards={initialCards.map(card => ({
        id: card.id,
        front: card.front,
        back: card.back,
        footer: <CitationLine item={card} />,
      }))}
      getRow={card => ctx?.state.cards.find(c => c.card_id === card.id)}
      onGrade={({ card, next, wasNew }) => {
        if (wasNew) { const key = introducedTodayKey(SECTION, Date.now()); try { localStorage.setItem(key, String((Number(localStorage.getItem(key) ?? 0) || 0) + 1)) } catch {} }
        if (ctx) void ctx.post({ type: 'gradeCard', cardId: card.id, ease: next.ease, intervalDays: next.intervalDays, repetitions: next.repetitions, dueAt: next.dueAt }, { reload: false })
      }}
      cardMeta={(card, position) => cardMeta(byId.get(card.id) ?? (card as HistoryCard), position)}
      empty={empty}
      finishedActions={({ restart }) => finishedActions(restart)}
    />
  )
}
export function HistoryCards({ module: unit, homeHref }: { module: HistoryUnit; homeHref: string }) {
  const { ctx, error } = useHistoryState()
  return <Shell homeHref={homeHref}><p className="history-eyebrow">Flashcards</p><h1>{unit.title}</h1><SyncNotice error={error} />
    <SrsSession initialCards={unit.cards} ctx={ctx} cardMeta={(_c, pos) => pos}
      empty={<p>No cards for this unit yet.</p>}
      finishedActions={restart => <><button type="button" className="sf-pill sf-pill-primary" onClick={restart}>Review again</button> <Link className="sf-pill" href={`${unitHref(unit)}/quiz`}>Take the quiz</Link> <Link className="sf-pill" href={unitHref(unit)}>Back to unit</Link></>} />
  </Shell>
}
function reviewQueue(ctx: SectionContext | null, nowMs: number, pool: HistoryCard[]) {
  const poolIds = new Set(pool.map(c => c.id))
  const rows = (ctx?.state.cards ?? []).filter(r => poolIds.has(r.card_id))
  const rowById = new Map(rows.map(r => [r.card_id, r]))
  const capRaw = ctx?.state.settings[`${SECTION}.newCardsPerDay`]
  const cap = capRaw === undefined || Number.isNaN(Number(capRaw)) ? DEFAULT_NEW_CARDS_PER_DAY : Number(capRaw)
  let introduced = 0; try { introduced = Number(localStorage.getItem(introducedTodayKey(SECTION, nowMs)) ?? 0) || 0 } catch {}
  return { pool, rows, cap, queue: buildCardQueue(pool, rowById, nowMs, cap, introduced), counts: dueCardCounts(pool.length, rows, nowMs) }
}
export function HistoryReview({ homeHref, data }: { homeHref: string; data: HistoryReviewData }) {
  const { ctx, error } = useHistoryState()
  const [sessionKey, setSessionKey] = useState(0)
  const [now, setNow] = useState(() => Date.now())
  const review = ctx ? reviewQueue(ctx, now, data.cards) : null
  const unitById = new Map(data.unitTitles.map(u => [u.id, u]))
  return <Shell homeHref={homeHref}><p className="history-eyebrow">Keep it fresh</p><h1>Cards to review</h1><SyncNotice error={error} />
    {!ctx || !review ? <p role="status">Loading your review queue…</p> : <>
      <p className="history-meta" role="status">{review.queue.dueReviews} to review · {review.queue.newIncluded} new today{review.queue.newHeldBack > 0 ? ` (${review.queue.newHeldBack} new held back by the daily cap)` : ''} · {review.counts.newCards} new in total · {review.pool.length} cards across {data.unitCount} units</p>
      <p><label className="sf-label">New cards/day <select className="sf-select" value={review.cap} onChange={e => { void ctx.post({ type: 'setSetting', key: `${SECTION}.newCardsPerDay`, value: e.target.value }).then(() => setSessionKey(k => k + 1)) }}>{[5, 10, 20, 40].map(n => <option key={n} value={n}>{n}</option>)}<option value={0}>No cap</option></select></label> <span className="history-meta">Reviews are never capped.</span></p>
      <SrsSession key={sessionKey} initialCards={review.queue.queue as HistoryCard[]} ctx={ctx}
        cardMeta={(card, pos) => { const u = unitById.get(card.unitId); return <>{pos}{u ? <> · <Link href={unitHref(u)}>{u.title}</Link></> : null}</> }}
        empty={<article className="history-card"><h2>Queue empty</h2><p>Nothing due right now.</p><p><Link href={homeHref}>Back to units</Link></p></article>}
        finishedActions={() => <><button type="button" className="sf-pill sf-pill-primary" onClick={() => { void ctx.reload().then(() => { setNow(Date.now()); setSessionKey(k => k + 1) }) }}>Check for more due</button> <Link className="sf-pill" href={homeHref}>Back to units</Link></>} />
    </>}
  </Shell>
}

/* ------------------------------- Quiz ------------------------------- */
/** Quiz session (position, picks, score) persists in localStorage so
 * refresh/Back survives; completion records once per finished run. */
export function HistoryQuiz({ module: unit, homeHref }: { module: HistoryUnit; homeHref: string }) {
  const { ctx, error } = useHistoryState()
  // Completion records once per finished run; if progress state has
  // not loaded when the quiz finishes, the record waits for it
  // (the bespoke panel recorded from an effect once ctx arrived).
  const pendingRef = useRef<{ score: number; total: number } | null>(null)
  useEffect(() => {
    if (ctx && pendingRef.current) {
      const pending = pendingRef.current
      pendingRef.current = null
      void ctx.post({ type: 'recordQuiz', scope: unit.id, score: pending.score, total: pending.total }, { reload: false })
    }
  }, [ctx, unit.id])
  return <Shell homeHref={homeHref}><p className="history-eyebrow">Check yourself</p><h1>{unit.title}</h1><SyncNotice error={error} />
    <QuizPanel
      heading={null}
      storageKey={`history-quiz-session:${unit.id}`}
      questions={unit.quiz.map(item => ({
        id: item.id,
        question: item.question,
        options: item.options,
        answer: item.correct,
        why: item.explanation,
        footer: <CitationLine item={item} />,
      }))}
      onComplete={(score, total) => {
        if (ctx) void ctx.post({ type: 'recordQuiz', scope: unit.id, score, total }, { reload: false })
        else pendingRef.current = { score, total }
      }}
      finishedActions={({ score, total, retake }) => <>
        <p>{score === total ? 'Clean sweep — now practise arguing from the evidence.' : 'Re-read the short answer, then try again. Retakes are allowed; attempted and mastered stay distinct in your progress.'}</p>
        <button type="button" className="sf-pill sf-pill-primary" onClick={retake}>Retake quiz</button>
        <Link className="sf-pill" href={`${unitHref(unit)}/practice`}>Practice</Link>
        <Link className="sf-pill" href={unitHref(unit)}>Back to unit</Link>
      </>}
    />
  </Shell>
}

/* ------------------------------- Practice ------------------------------- */
const PROMPT_GROUPS = [
  { kind: 'archaeological-evidence', label: 'Archaeological evidence' },
  { kind: 'conflicting-interpretations', label: 'Conflicting interpretations' },
  { kind: 'unequal-power', label: 'Sources under unequal power' },
  { kind: 'cross-region', label: 'Cross-region comparison' },
  { kind: 'source-criticism', label: 'Source criticism' },
  { kind: 'evidence-argument', label: 'Evidence argument' },
]
export function HistoryPractice({ module: unit, homeHref }: { module: HistoryUnit; homeHref: string }) {
  const { ctx, error } = useHistoryState()
  return <Shell homeHref={homeHref}><p className="history-eyebrow">Practice</p><h1>{unit.title}</h1>
    <p>Source-criticism and evidence-argument exercises, self-judged against a rubric with a model answer revealed after your attempt. No AI grading.</p><SyncNotice error={error} />
    {unit.prompts.map(p => <article key={p.id} className="history-card"><h2><Link href={`${unitHref(unit)}/practice/${p.id}`}>{p.title}</Link></h2><p>{p.scenario}</p></article>)}
    {ctx ? <RubricPromptList section={SECTION} prompts={unit.prompts} ctx={ctx} groups={PROMPT_GROUPS} promptHref={id => `${unitHref(unit)}/practice/${id}`} heading={<h2>All prompts in this unit</h2>} /> : <p role="status">Loading practice state…</p>}
  </Shell>
}
export function HistoryPromptPage({ module: unit, promptId, homeHref }: { module: HistoryUnit; promptId: string; homeHref: string }) {
  const { ctx, error } = useHistoryState()
  const prompt = unit.prompts.find(p => p.id === promptId)
  if (!prompt) return <Shell homeHref={homeHref}><h1>Prompt not found</h1></Shell>
  const rubric = unit.rubrics.find(r => r.promptId === promptId)
  return <Shell homeHref={homeHref}><p><Link href={`${unitHref(unit)}/practice`} className="history-back">← Practice</Link> · <Link href={unitHref(unit)} className="history-back">{unit.title}</Link></p>
    <p className="history-eyebrow">Source criticism · self-judged rubric</p><h1>{prompt.title}</h1><p>{prompt.scenario}</p><SyncNotice error={error} />
    {ctx ? <RubricAttemptView section={SECTION} prompt={prompt} rubric={rubric} ctx={ctx} /> : <p role="status">Loading practice state…</p>}
  </Shell>
}
