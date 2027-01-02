'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { LocalMergePrompt } from '@/components/Study/AuthForms'
import { RubricAttemptView } from '@/components/Study/RubricPractice'
import { ModuleTabs } from '@/components/StudyForm/StudyForm'
import { SectionUnitsDetails } from '@/components/StudyForm/HomeUnits'
import type { SectionContext, SectionState } from '@/components/Study/StudySection'
import type { LitLectureEntry } from '@/lib/literature/lecture'
import type {
  LitModule,
  LitModuleSummary,
  LitSourceRef,
  LiteratureHomeData,
  LiteratureModuleNav,
  LiteratureSectionData,
} from '@/lib/literature/types'
import type { PracticePrompt, PromptRubric } from '@/lib/study/types'
import { applyLocalAction, loadLocalState } from '@/lib/study/local-state'
import { gradeCardSm2 } from '@/lib/study/polish-logic'
import { LiteratureLecturePlayer } from './LecturePlayer'
import { SharedLecturePlaceholder } from '@/components/shared/LecturePlayer'

const SECTION = 'literature'
// Lecture lives inside Learn (Study-form standard), never its own
// tab; legacy ?tab=lecture deep links map to 'read' below.
const TABS = ['read', 'cards', 'quiz', 'practice'] as const
type Tab = (typeof TABS)[number]
const TAB_LABELS: Record<Tab, string> = {
  read: 'Learn',
  cards: 'Cards',
  quiz: 'Quiz',
  practice: 'Practice',
}

function useLiteratureState(): { ctx: SectionContext | null; error: string } {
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
      const body = (await res.json().catch(() => ({}))) as SectionState & { error?: string }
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
  return { ctx: { state, signedOut: localMode, post, reload: load, openUnit: () => {} }, error }
}

function moduleHref(m: LitModuleSummary): string {
  return `/literature/${m.sectionSlug}/${m.slug}`
}
function statusOf(
  ctx: SectionContext | null,
  m: Pick<LitModule, 'slug'>,
): string {
  return ctx?.state.topics.find((t) => t.topic_id === m.slug)?.status ?? 'not-started'
}
function CitationLine({ m, refs }: { m: LitModule; refs: LitSourceRef[] }) {
  const byId = new Map(m.sources.map((s) => [s.id, s]))
  const parts = refs
    .map((r) => {
      const s = byId.get(r.sourceId)
      return s ? `${s.title} — ${r.locator}` : null
    })
    .filter(Boolean)
  if (!parts.length) return null
  return <p className="literature-citation">{parts.join('; ')}</p>
}

export function LiteratureHome({
  homeHref,
  data,
}: {
  homeHref: string
  data: LiteratureHomeData
}) {
  const { ctx, error } = useLiteratureState()
  const total = data.total
  const normalHours = data.normalHours
  const acceleratedHours = data.acceleratedHours
  const done = ctx
    ? data.sections
        .flatMap((s) => s.modules)
        .filter((m) => statusOf(ctx, m) === 'completed').length
    : 0
  return (
    <main className="literature-page">
      <header className="literature-header">
        <p className="literature-eyebrow">College literature, worldwide</p>
        <h1>Literature</h1>
        <p>
          {total} modules across {data.sections.length} sections: close
          reading, form, theory, and criticism from the world&apos;s literary
          traditions, each built from named editions, translations, and
          scholarship. Read everything signed out; sign in only to sync
          progress.
        </p>
        {ctx ? (
          <p className="literature-meta" role="status">
            {done} of {total} modules completed
            {ctx.signedOut ? ' · progress kept in this browser' : ''}
          </p>
        ) : (
          <p className="literature-meta" role="status">Loading progress…</p>
        )}
        {error ? <p className="literature-meta">{error}</p> : null}
        <LocalMergePrompt />
      </header>
      <section className="literature-card" aria-label="Study plans">
        <h2>Plans</h2>
        <p>
          <strong>Normal:</strong> all {total} modules, about{' '}
          {Math.round(normalHours)} hours of reading and practice.
        </p>
        <p>
          <strong>Accelerated:</strong> {data.acceleratedCount} spine modules,
          about {Math.round(acceleratedHours)} hours.
        </p>
        <p>
          Start with Foundations of Reading, then follow a tradition, a form,
          or the theory section — prerequisites are listed on each module.
        </p>
      </section>
      {data.sections.map((def) => {
        const mods = def.modules
        return (
          <section key={def.slug} className="literature-card" aria-label={def.title}>
            <h2>
              <Link href={`/literature/${def.slug}`}>{def.title}</Link>
            </h2>
            <p className="literature-meta">
              {mods.length} modules · about{' '}
              {Math.round(mods.reduce((a, m) => a + m.hours, 0))} hours
            </p>
            <SectionUnitsDetails
              label={`Modules in ${def.title}`}
              count={mods.length}
              countLabel={mods.length === 1 ? 'module' : 'modules'}
            >
              <ul className="literature-module-list">
                {mods.map((m) => (
                  <li key={m.code}>
                    <Link href={moduleHref(m)}>
                      {m.code} · {m.title}
                    </Link>
                    {statusOf(ctx, m) === 'completed' ? ' ✓' : ''}
                  </li>
                ))}
              </ul>
            </SectionUnitsDetails>
          </section>
        )
      })}
      <p className="literature-meta">
        <Link href={homeHref}>Literature home</Link>
      </p>
    </main>
  )
}

export function LiteratureSectionPage({
  section: def,
  homeHref,
}: {
  section: LiteratureSectionData
  homeHref: string
}) {
  const { ctx } = useLiteratureState()
  const mods = def.modules
  return (
    <main className="literature-page">
      <p className="literature-meta">
        <Link href={homeHref}>Literature</Link> / {def.title}
      </p>
      <h1>{def.title}</h1>
      <p className="literature-meta">
        {mods.length} modules · about {Math.round(mods.reduce((a, m) => a + m.hours, 0))}{' '}
        hours
      </p>
      <ol className="literature-module-list">
        {mods.map((m) => (
          <li key={m.code} className="literature-card">
            <h2>
              <Link href={moduleHref(m)}>
                {m.code} · {m.title}
              </Link>
            </h2>
            <p>{m.question}</p>
            <p className="literature-meta">
              About {m.hours} hours{m.accelerated ? ' · accelerated spine' : ''}
              {statusOf(ctx, m) === 'completed' ? ' · completed' : ''}
            </p>
          </li>
        ))}
      </ol>
    </main>
  )
}

function ReadTab({
  m,
  ctx,
  lecture,
}: {
  m: LitModule
  ctx: SectionContext | null
  lecture: LitLectureEntry | null
}) {
  const status = statusOf(ctx, m)
  const setStatus = (next: string) => {
    void ctx?.post({ type: 'setTopic', topicId: m.slug, status: next })
  }
  return (
    <div>
      <section className="literature-card" aria-label="Start here">
        <h2>Start here</h2>
        <p>{m.entry.invitation}</p>
        <p>
          <strong>Why it matters.</strong> {m.entry.whyItMatters}
        </p>
        <p>{m.entry.shortAnswer}</p>
        <h3>You can say</h3>
        <ul>
          {m.entry.canSay.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <h3>Do not claim</h3>
        <ul>
          {m.entry.shouldNotClaim.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <p>
          <strong>In sixty seconds.</strong> {m.entry.sixtySeconds}
        </p>
        <p className="literature-actions">
          <button type="button" onClick={() => setStatus('in-progress')} disabled={!ctx}>
            Mark in progress
          </button>{' '}
          <button type="button" onClick={() => setStatus('completed')} disabled={!ctx}>
            Mark completed
          </button>{' '}
          <span className="literature-meta">Status: {status}</span>
        </p>
      </section>
      {lecture ? (
        <LiteratureLecturePlayer lecture={lecture} title={m.title} />
      ) : (
        <SharedLecturePlaceholder
          sectionClassName="literature-card"
          message="No lecture is published for this module yet."
        />
      )}
      <section className="literature-card" aria-label="Primary text">
        <h2>Primary text</h2>
        <p>
          <strong>{m.primary.work}</strong>
        </p>
        <p className="literature-meta">
          Edition: {m.primary.edition}
          {m.primary.translator ? ` · Translator: ${m.primary.translator}` : ''}
        </p>
        {m.primary.excerpt ? (
          <blockquote className="literature-excerpt">
            <p>{m.primary.excerpt.text}</p>
            <footer>{m.primary.excerpt.attribution}</footer>
          </blockquote>
        ) : null}
        <p>{m.primary.readingNote}</p>
      </section>
      <section className="literature-card" aria-label={m.diagram.title}>
        <h2>{m.diagram.title}</h2>
        <p>{m.diagram.caption}</p>
        <ol className={`literature-diagram literature-diagram-${m.diagram.kind}`}>
          {m.diagram.items.map((item) => (
            <li key={item.label}>
              <strong>{item.label}</strong>
              <span>{item.detail}</span>
            </li>
          ))}
        </ol>
      </section>
      {m.sections.map((section) => (
        <section key={section.id} className="literature-card" aria-label={section.title}>
          <h2>{section.title}</h2>
          {section.bullets.map((b, i) => (
            <div key={i}>
              <p>{b.text}</p>
              <CitationLine m={m} refs={b.sourceRefs} />
            </div>
          ))}
        </section>
      ))}
      <section className="literature-card" aria-label="Sources">
        <h2>Sources</h2>
        <ol>
          {m.sources.map((s) => (
            <li key={s.id}>
              {s.url ? <a href={s.url}>{s.title}</a> : s.title}
              {s.author ? ` — ${s.author}` : ''}
              {s.publisher ? ` (${s.publisher})` : ''}
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}

function CardsTab({ m, ctx }: { m: LitModule; ctx: SectionContext | null }) {
  const [session, setSession] = useState(() => [...m.cards])
  const [revealed, setRevealed] = useState(false)
  const [done, setDone] = useState(0)
  const graded = useRef(new Map<string, { ease: number; interval_days: number; repetitions: number; due_at: string }>())
  const card = session[0]
  if (!card) {
    return (
      <section className="literature-card">
        <h2>Deck complete</h2>
        <p>{done} cards reviewed.</p>
        <button
          type="button"
          className="sf-pill sf-pill-primary"
          onClick={() => {
            setSession([...m.cards])
            setDone(0)
            setRevealed(false)
          }}
        >
          Review again
        </button>
      </section>
    )
  }
  const grade = (quality: number) => {
    const now = Date.now()
    const row =
      graded.current.get(card.id) ??
      ctx?.state.cards.find((c) => c.card_id === card.id) ??
      null
    const next = gradeCardSm2(row ? { card_id: card.id, ...row } : null, quality, now)
    graded.current.set(card.id, {
      ease: next.ease,
      interval_days: next.intervalDays,
      repetitions: next.repetitions,
      due_at: next.dueAt,
    })
    void ctx?.post(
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
    setRevealed(false)
    setSession((prev) => {
      const rest = prev.slice(1)
      return quality === 0 ? [...rest, card] : rest
    })
    if (quality !== 0) setDone((n) => n + 1)
  }
  return (
    <section className="literature-card" aria-label="Flashcards">
      <p className="literature-meta">
        Card {done + 1} of {m.cards.length}
      </p>
      <h2>{card.front}</h2>
      {revealed ? (
        <>
          <p>{card.back}</p>
          <CitationLine m={m} refs={card.sourceRefs} />
          <p className="literature-actions">
            <button type="button" className="sf-pill sf-pill-again" onClick={() => grade(0)}>Again</button>{' '}
            <button type="button" className="sf-pill" onClick={() => grade(3)}>Hard</button>{' '}
            <button type="button" className="sf-pill" onClick={() => grade(4)}>Good</button>{' '}
            <button type="button" className="sf-pill sf-pill-easy" onClick={() => grade(5)}>Easy</button>
          </p>
        </>
      ) : (
        <button type="button" className="sf-pill sf-pill-primary" onClick={() => setRevealed(true)}>
          Reveal answer
        </button>
      )}
    </section>
  )
}

function QuizTab({ m, ctx }: { m: LitModule; ctx: SectionContext | null }) {
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)
  const q = m.quiz[index]
  if (finished) {
    return (
      <section className="literature-card" aria-label="Quiz result">
        <h2>
          Score {score} of {m.quiz.length}
        </h2>
        <button
          type="button"
          className="sf-pill sf-pill-primary"
          onClick={() => {
            setIndex(0)
            setPicked(null)
            setScore(0)
            setFinished(false)
          }}
        >
          Retake quiz
        </button>
      </section>
    )
  }
  if (!q) return null
  const pick = (i: number) => {
    if (picked !== null) return
    setPicked(i)
    if (i === q.correct) setScore((s) => s + 1)
  }
  const next = () => {
    if (index + 1 >= m.quiz.length) {
      setFinished(true)
      void ctx?.post(
        { type: 'recordQuiz', scope: m.slug, score, total: m.quiz.length },
        { reload: false },
      )
    } else {
      setIndex(index + 1)
      setPicked(null)
    }
  }
  return (
    <section className="literature-card" aria-label="Quiz">
      <p className="literature-meta">
        Question {index + 1} of {m.quiz.length}
      </p>
      <h2>{q.question}</h2>
      <ol className="literature-options">
        {q.options.map((option, i) => (
          <li key={option}>
            <button
              type="button"
              onClick={() => pick(i)}
              disabled={picked !== null}
              aria-pressed={picked === i}
              className={`sf-pill sf-quiz-option${
                picked === null
                  ? ''
                  : i === q.correct
                    ? ' sf-option-correct'
                    : picked === i
                      ? ' sf-option-wrong'
                      : ''
              }`}
            >
              {option}
            </button>
          </li>
        ))}
      </ol>
      {picked !== null ? (
        <>
          <p role="status">{picked === q.correct ? 'Correct.' : 'Not quite.'} {q.explanation}</p>
          <CitationLine m={m} refs={q.sourceRefs} />
          <button type="button" className="sf-pill sf-pill-primary" onClick={next}>
            {index + 1 >= m.quiz.length ? 'See result' : 'Next question'}
          </button>
        </>
      ) : null}
    </section>
  )
}

export function LiteratureModulePage({
  module: m,
  homeHref,
  initialTab,
  nav,
  prompt,
  rubric,
  lecture,
}: {
  module: LitModule
  homeHref: string
  initialTab?: string
  nav: LiteratureModuleNav
  prompt: PracticePrompt | null
  rubric: PromptRubric | null
  lecture: LitLectureEntry | null
}) {
  const { ctx, error } = useLiteratureState()
  const [tab, setTab] = useState<Tab>(
    // ?tab=lecture (pre-convergence deep link) lands on Learn,
    // where the lecture player now lives.
    initialTab === 'lecture' || !TABS.includes(initialTab as Tab)
      ? 'read'
      : (initialTab as Tab),
  )
  const def = nav.section
  const prev = nav.prev
  const next = nav.next
  return (
    <main className="literature-page">
      <p className="literature-meta">
        <Link href={homeHref}>Literature</Link>
        {def ? (
          <>
            {' / '}
            <Link href={`/literature/${def.slug}`}>{def.title}</Link>
          </>
        ) : null}
        {` / ${m.code}`}
      </p>
      <h1>{m.title}</h1>
      <p>{m.question}</p>
      <p className="literature-meta">
        About {m.hours} hours{m.accelerated ? ' · accelerated spine' : ''}
        {m.prereqs.length ? (
          <>
            {' · Prerequisites: '}
            {nav.prereqs.map(({ code, href }, i) => (
              <span key={code}>
                {i ? ', ' : ''}
                {href ? <Link href={href}>{code}</Link> : code}
              </span>
            ))}
          </>
        ) : null}
      </p>
      {error ? <p className="literature-meta">{error}</p> : null}
      <ModuleTabs
        ariaLabel="Module"
        tabs={TABS.map((t) => ({ id: t, label: TAB_LABELS[t] }))}
        value={tab}
        onChange={setTab}
      />
      {tab === 'read' ? <ReadTab m={m} ctx={ctx} lecture={lecture} /> : null}
      {tab === 'cards' ? <CardsTab key={m.slug} m={m} ctx={ctx} /> : null}
      {tab === 'quiz' ? <QuizTab key={m.slug} m={m} ctx={ctx} /> : null}
      {tab === 'practice' ? (
        <section className="literature-card" aria-label="Practice">
          <h2>{m.practice.title}</h2>
          <p>{m.practice.prompt}</p>
          {ctx && prompt ? (
            <RubricAttemptView
              key={prompt.id}
              section={SECTION}
              prompt={prompt}
              rubric={rubric ?? undefined}
              ctx={ctx}
            />
          ) : (
            <p className="literature-meta" role="status">Loading practice…</p>
          )}
        </section>
      ) : null}
      <nav className="literature-prevnext" aria-label="Modules">
        {prev ? <Link href={moduleHref(prev)}>← {prev.code} · {prev.title}</Link> : <span />}
        {next ? <Link href={moduleHref(next)}>{next.code} · {next.title} →</Link> : <span />}
      </nav>
    </main>
  )
}
