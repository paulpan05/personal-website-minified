'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { BiologyDiagramFigure } from '@/components/Biology/Diagram'
import { BiologyLecturePlayer } from '@/components/Biology/LecturePlayer'
import type { BiologyLectureEntry } from '@/lib/biology/lecture'
import { biologySectionHref, biologyUnitHref } from '@/lib/biology/links'
import type {
  BiologyHomeData,
  BiologySectionData,
  BiologyUnitNav,
  BiologyUnitRecord,
  BiologyUnitSummary,
} from '@/lib/biology/types'
import { applyLocalAction, loadLocalState } from '@/lib/study/local-state'
import type { SectionState } from '@/components/Study/StudySection'

/**
 * Biology client surfaces: hub, section index, unit reading with
 * diagrams, flashcards, quiz, and practice. Own hosts
 * (biology.*), progress under the stable key `biology` via the
 * shared section-keyed state machinery. Public reading; sign-in
 * only to save and sync progress. Signed-out (or no-database)
 * progress falls back to browser-local storage, mirroring
 * Apologetics/Etch. `base` is '/' on biology hosts and
 * '/biology' on dev/preview hosts. Server pages pass summary
 * view models as props; this client component must not import
 * the biology registry/data (Worker bundle duplication).
 */

const SECTION = 'biology' as const

interface BiologyContext {
  state: SectionState
  signedOut: boolean
  post: (payload: Record<string, unknown>) => Promise<boolean>
}

function useBiologyState(): { ctx: BiologyContext | null; error: string } {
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
    async (payload: Record<string, unknown>) => {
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
      await load()
      return true
    },
    [load, localMode],
  )

  if (!state) return { ctx: null, error }
  return { ctx: { state, signedOut: localMode, post }, error }
}

function unitStatus(ctx: BiologyContext | null, unit: Pick<BiologyUnitRecord, 'id'>): string {
  const topic = ctx?.state.topics.find((t) => t.topic_id === unit.id)
  if (topic?.status === 'done') return 'completed'
  if (topic?.status === 'in-progress') return 'in progress'
  return 'not started'
}

function ProgressNotice({
  ctx,
  error,
  next,
}: {
  ctx: BiologyContext | null
  error: string
  next: string
}) {
  return (
    <>
      {error && (
        <p className="biology-alert" role="alert">
          Sync unavailable ({error}) — progress is kept in this browser for now.
        </p>
      )}
      {ctx?.signedOut && (
        <p className="biology-meta">
          Reading is open to everyone. Progress is saved in this browser;{' '}
          <Link href={`/sign-in?next=${encodeURIComponent(next)}`}>sign in</Link>{' '}
          only to save and sync it across devices.
        </p>
      )}
    </>
  )
}

function UnitList({
  base,
  units,
  ctx,
}: {
  base: string
  units: BiologyUnitSummary[]
  ctx: BiologyContext | null
}) {
  return (
    <ol className="biology-unit-list">
      {units.map((unit) => (
        <li key={unit.id}>
          <Link href={biologyUnitHref(base, unit)}>{unit.title}</Link>
          <span className="biology-meta">
            {' '}
            · {unit.hours}h{unit.core ? ' · core' : ''} · {unitStatus(ctx, unit)}
          </span>
          <p>{unit.summary}</p>
        </li>
      ))}
    </ol>
  )
}

/* ------------------------------- Hub ------------------------------- */

export function BiologyHome({
  base,
  data,
}: {
  base: string
  data: BiologyHomeData
}) {
  const { ctx, error } = useBiologyState()
  const [plan, setPlan] = useState<'normal' | 'accelerated'>('normal')
  const sections = data.sections
  return (
    <main className="biology-page">
      <header className="biology-header">
        <p className="biology-eyebrow">College biology, mechanism first</p>
        <h1>Biology</h1>
        <p>
          From molecules to ecosystems: {data.counts.units} units across{' '}
          {data.counts.sections} sections, {data.counts.cards} flashcards,{' '}
          {data.counts.quiz} quiz questions, each built from named textbooks
          and primary sources with citations on the claims. Everything is open
          to browse and study without an account.
        </p>
        <ProgressNotice ctx={ctx} error={error} next={base} />
        {data.sampleFixture && (
          <p className="biology-meta">
            Sample unit only while the first content wave is prepared.
          </p>
        )}
      </header>

      <section className="biology-card" aria-label="Study plans">
        <h2>Plans</h2>
        <div className="biology-tier-toggle" role="group" aria-label="Plan">
          {(['normal', 'accelerated'] as const).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={plan === key}
              className={plan === key ? 'biology-button' : 'biology-button biology-button-ghost'}
              onClick={() => setPlan(key)}
            >
              {data.plans[key].label} · {data.plans[key].unitCount} units ·{' '}
              {Math.round(data.plans[key].hours)}h
            </button>
          ))}
        </div>
        <p>
          {plan === 'normal'
            ? 'Every unit in section order, at full depth.'
            : 'The core spine only: the units later material depends on.'}
        </p>
        <UnitList base={base} units={(plan === 'accelerated' ? data.planUnits.filter((u) => u.core) : data.planUnits).slice(0, 12)} ctx={ctx} />
        {data.plans[plan].unitCount > 12 && (
          <p className="biology-meta">
            First 12 shown; the full plan runs through the sections below.
          </p>
        )}
      </section>

      <section aria-label="Sections">
        <h2>Sections</h2>
        <div className="biology-grid">
          {sections.map((section) => (
            <article key={section.id} className="biology-card">
              <h3>
                <Link href={biologySectionHref(base, section.id)}>{section.title}</Link>
              </h3>
              <p>{section.blurb}</p>
              <p className="biology-meta">
                {section.unitCount} units · {section.coreCount} core ·{' '}
                {Math.round(section.hours)}h
              </p>
            </article>
          ))}
        </div>
      </section>

      <section aria-label="Paths">
        <h2>Paths</h2>
        <div className="biology-grid">
          {data.paths.map((path) => (
            <article key={path.id} className="biology-card">
              <h3>{path.title}</h3>
              <p>{path.blurb}</p>
              <p className="biology-meta">
                {path.unitCount} units · {Math.round(path.hours)}h
              </p>
              {path.firstUnit && (
                <p>
                  Start:{' '}
                  <Link href={biologyUnitHref(base, path.firstUnit)}>
                    {path.firstUnit.title}
                  </Link>
                </p>
              )}
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

/* ----------------------------- Section ----------------------------- */

export function BiologySectionPage({
  base,
  section,
}: {
  base: string
  section: BiologySectionData
}) {
  const { ctx, error } = useBiologyState()
  return (
    <main className="biology-page">
      <header className="biology-header">
        <p className="biology-eyebrow">
          <Link href={base}>Biology</Link>
        </p>
        <h1>{section.title}</h1>
        <p>{section.blurb}</p>
        <p className="biology-meta">
          {section.unitCount} units · {section.coreCount} core ·{' '}
          {Math.round(section.hours)}h normal · {Math.round(section.coreHours)}h
          accelerated
        </p>
        <ProgressNotice ctx={ctx} error={error} next={biologySectionHref(base, section.id)} />
      </header>
      <UnitList base={base} units={section.units} ctx={ctx} />
    </main>
  )
}

/* ------------------------------- Unit ------------------------------ */

function Citations({
  unit,
  refs,
  synthesis,
}: {
  unit: BiologyUnitRecord
  refs?: { id: string; locator: string }[]
  synthesis?: string
}) {
  if (synthesis) return <span className="biology-meta"> Synthesis: {synthesis}</span>
  if (!refs?.length) return null
  const label = refs
    .map((ref) => {
      const source = unit.sources.find((s) => s.id === ref.id)
      return `${source ? source.title : ref.id}, ${ref.locator}`
    })
    .join('; ')
  return <span className="biology-meta"> [{label}]</span>
}

function Flashcards({ unit, ctx }: { unit: BiologyUnitRecord; ctx: BiologyContext | null }) {
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const card = unit.cards[index]
  if (!card) return null
  const grade = (known: boolean) => {
    void ctx?.post({
      type: 'gradeCard',
      cardId: card.id,
      ease: known ? 2.6 : 1.8,
      intervalDays: known ? 3 : 0,
      repetitions: known ? 1 : 0,
      dueAt: new Date(Date.now() + (known ? 3 : 0) * 86400000).toISOString(),
    })
    setFlipped(false)
    setIndex((i) => Math.min(i + 1, unit.cards.length - 1))
  }
  return (
    <section className="biology-card" aria-label="Flashcards">
      <h2>Flashcards</h2>
      <p className="biology-meta">
        Card {index + 1} of {unit.cards.length}
      </p>
      <button
        type="button"
        className="biology-flashcard"
        aria-label={flipped ? 'Show question' : 'Show answer'}
        onClick={() => setFlipped((f) => !f)}
      >
        {flipped ? card.back : card.front}
      </button>
      <Citations unit={unit} refs={card.sourceRefs} synthesis={card.synthesis} />
      <div className="biology-actions">
        <button type="button" className="biology-button biology-button-ghost" onClick={() => { setFlipped(false); setIndex((i) => Math.max(0, i - 1)) }}>
          Previous
        </button>
        <button type="button" className="biology-button biology-button-ghost" onClick={() => grade(false)}>
          Again
        </button>
        <button type="button" className="biology-button" onClick={() => grade(true)}>
          Got it
        </button>
        <button type="button" className="biology-button biology-button-ghost" onClick={() => { setFlipped(false); setIndex((i) => Math.min(unit.cards.length - 1, i + 1)) }}>
          Next
        </button>
      </div>
    </section>
  )
}

interface QuizSession {
  answers: (number | null)[]
  position: number
  recorded: boolean
}

function Quiz({ unit, ctx }: { unit: BiologyUnitRecord; ctx: BiologyContext | null }) {
  const storageKey = `biology:quiz:${unit.id}`
  const [session, setSession] = useState<QuizSession | null>(null)
  const recordedRef = useRef(false)

  // Session survives refresh/Back via localStorage.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey)
      const parsed = raw ? (JSON.parse(raw) as QuizSession) : null
      setSession(
        parsed && parsed.answers.length === unit.quiz.length
          ? parsed
          : { answers: unit.quiz.map(() => null), position: 0, recorded: false },
      )
    } catch {
      setSession({ answers: unit.quiz.map(() => null), position: 0, recorded: false })
    }
  }, [storageKey, unit.quiz])

  const save = (next: QuizSession) => {
    setSession(next)
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next))
    } catch {
      // Storage blocked: session simply will not survive refresh.
    }
  }

  if (!session) {
    return (
      <section className="biology-card" aria-label="Quiz">
        <h2>Quiz</h2>
      </section>
    )
  }
  const finished = session.position >= unit.quiz.length
  const score = unit.quiz.filter((item, i) => session.answers[i] === item.correct).length

  if (finished && !session.recorded && !recordedRef.current) {
    recordedRef.current = true
    void ctx?.post({
      type: 'recordQuiz',
      scope: unit.id,
      score,
      total: unit.quiz.length,
    })
    save({ ...session, recorded: true })
  }

  if (finished) {
    return (
      <section className="biology-card" aria-label="Quiz">
        <h2>Quiz</h2>
        <p>
          Quiz complete: {score}/{unit.quiz.length}
        </p>
        <button
          type="button"
          className="biology-button"
          onClick={() => {
            recordedRef.current = false
            save({ answers: unit.quiz.map(() => null), position: 0, recorded: false })
          }}
        >
          Retake quiz
        </button>
      </section>
    )
  }

  const item = unit.quiz[session.position]
  const chosen = session.answers[session.position]
  return (
    <section className="biology-card" aria-label="Quiz">
      <h2>Quiz</h2>
      <p className="biology-meta">
        Question {session.position + 1} of {unit.quiz.length}
      </p>
      <article data-quiz-id={item.id}>
        <p>{item.question}</p>
        <div className="biology-quiz-options">
          {item.options.map((option, i) => (
            <button
              key={i}
              type="button"
              disabled={chosen !== null}
              aria-pressed={chosen === i}
              className={
                chosen === null
                  ? 'biology-button biology-button-ghost'
                  : i === item.correct
                    ? 'biology-button biology-quiz-correct'
                    : chosen === i
                      ? 'biology-button biology-quiz-wrong'
                      : 'biology-button biology-button-ghost'
              }
              onClick={() => {
                const answers = [...session.answers]
                answers[session.position] = i
                save({ ...session, answers })
              }}
            >
              {option}
            </button>
          ))}
        </div>
        {chosen !== null && (
          <>
            <p>{chosen === item.correct ? 'Correct. ' : 'Not quite. '}{item.explanation}</p>
            <Citations unit={unit} refs={item.sourceRefs} synthesis={item.synthesis} />
            <div className="biology-actions">
              <button
                type="button"
                className="biology-button"
                onClick={() => save({ ...session, position: session.position + 1 })}
              >
                {session.position === unit.quiz.length - 1 ? 'Finish quiz' : 'Next question'}
              </button>
            </div>
          </>
        )}
      </article>
    </section>
  )
}

function Practice({ unit, ctx }: { unit: BiologyUnitRecord; ctx: BiologyContext | null }) {
  const practice = unit.practice
  const storageKey = `biology:practice:${unit.id}`
  const [draft, setDraft] = useState('')
  const [checked, setChecked] = useState<boolean[]>(practice.rubric.map(() => false))
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    try {
      setDraft(window.localStorage.getItem(storageKey) ?? '')
    } catch {
      setDraft('')
    }
  }, [storageKey])

  return (
    <section className="biology-card" aria-label="Practice">
      <h2>Practice: {practice.title}</h2>
      <p className="biology-meta">{practice.kind}</p>
      <p>{practice.prompt}</p>
      {practice.code && (
        <>
          <h3>Code starter</h3>
          <pre className="biology-code">{practice.code}</pre>
        </>
      )}
      {practice.checker && (
        <p>
          <strong>Checker:</strong> {practice.checker}
        </p>
      )}
      <label className="biology-practice-label">
        Your answer
        <textarea
          className="biology-practice-input"
          value={draft}
          rows={8}
          onChange={(e) => {
            setDraft(e.target.value)
            try {
              window.localStorage.setItem(storageKey, e.target.value)
            } catch {
              // Storage blocked: draft lives in memory only.
            }
          }}
        />
      </label>
      <h3>Self-check rubric</h3>
      <ul className="biology-rubric">
        {practice.rubric.map((criterion, i) => (
          <li key={i}>
            <label>
              <input
                type="checkbox"
                checked={checked[i]}
                onChange={(e) => {
                  const next = [...checked]
                  next[i] = e.target.checked
                  setChecked(next)
                }}
              />{' '}
              {criterion}
            </label>
          </li>
        ))}
      </ul>
      <div className="biology-actions">
        <button type="button" className="biology-button biology-button-ghost" onClick={() => setRevealed((r) => !r)}>
          {revealed ? 'Hide model outline' : 'Reveal model outline'}
        </button>
        <button
          type="button"
          className="biology-button"
          onClick={() =>
            void ctx?.post({
              type: 'savePractice',
              questionId: unit.id,
              rating: Math.min(5, checked.filter(Boolean).length),
              durationSec: 0,
            })
          }
        >
          Save practice attempt
        </button>
      </div>
      {revealed && (
        <ol>
          {practice.modelOutline.map((line, i) => (
            <li key={i}>{line}</li>
          ))}
        </ol>
      )}
    </section>
  )
}

export function BiologyUnitPage({
  base,
  unit,
  nav,
  lectures,
}: {
  base: string
  unit: BiologyUnitRecord
  nav: BiologyUnitNav
  lectures: BiologyLectureEntry[]
}) {
  const { ctx, error } = useBiologyState()
  const next = nav.next
  const section = nav.section
  return (
    <main className="biology-page">
      <header className="biology-header">
        <p className="biology-eyebrow">
          <Link href={base}>Biology</Link>
          {section && (
            <>
              {' · '}
              <Link href={biologySectionHref(base, section.id)}>{section.title}</Link>
            </>
          )}
        </p>
        <h1>{unit.title}</h1>
        <p>{unit.question}</p>
        <p className="biology-meta">
          {unit.hours}h{unit.core ? ' · core' : ''} · {unitStatus(ctx, unit)}
        </p>
        <ProgressNotice ctx={ctx} error={error} next={biologyUnitHref(base, unit)} />
        <div className="biology-actions">
          <button
            type="button"
            className="biology-button biology-button-ghost"
            onClick={() =>
              void ctx?.post({ type: 'setTopic', topicId: unit.id, status: 'in-progress' })
            }
          >
            Mark in progress
          </button>
          <button
            type="button"
            className="biology-button"
            onClick={() =>
              void ctx?.post({ type: 'setTopic', topicId: unit.id, status: 'done' })
            }
          >
            Mark complete
          </button>
        </div>
      </header>

      <section className="biology-card" aria-label="Start here">
        <h2>Start here</h2>
        <p>{unit.entry.invitation}</p>
        <p>{unit.entry.whyItMatters}</p>
        <p>{unit.entry.shortAnswer}</p>
      </section>

      {lectures.length > 0 && <BiologyLecturePlayer lectures={lectures} />}

      {unit.diagrams.map((diagram) => (
        <BiologyDiagramFigure key={diagram.id} diagram={diagram} />
      ))}

      {unit.sections.map((studySection) => (
        <section key={studySection.id} className="biology-card" aria-label={studySection.title}>
          <h2>{studySection.title}</h2>
          <ul className="biology-bullets">
            {studySection.bullets.map((bullet, i) => (
              <li key={i}>
                {bullet.heading && <strong>{bullet.heading}. </strong>}
                {bullet.text}
                <Citations unit={unit} refs={bullet.sourceRefs} synthesis={bullet.synthesis} />
              </li>
            ))}
          </ul>
        </section>
      ))}

      <Flashcards unit={unit} ctx={ctx} />
      <Quiz unit={unit} ctx={ctx} />
      <Practice unit={unit} ctx={ctx} />

      <section className="biology-card" aria-label="Sources">
        <h2>Sources</h2>
        <ul>
          {unit.sources.map((source) => (
            <li key={source.id}>
              {source.title} — {source.locator}. {source.note}
            </li>
          ))}
        </ul>
      </section>

      <nav className="biology-card" aria-label="Prerequisites and next">
        {unit.prerequisites.length > 0 && (
          <>
            <h2>Prerequisites</h2>
            <ul>
              {nav.prerequisites.map((prereq) => (
                <li key={prereq.id}>
                  {prereq.title && prereq.sectionId ? (
                    <Link
                      href={biologyUnitHref(base, {
                        id: prereq.id,
                        sectionId: prereq.sectionId,
                      })}
                    >
                      {prereq.title}
                    </Link>
                  ) : (
                    prereq.id
                  )}
                </li>
              ))}
            </ul>
          </>
        )}
        {next && (
          <p>
            Next:{' '}
            <Link href={biologyUnitHref(base, next)}>{next.title}</Link>
          </p>
        )}
      </nav>
    </main>
  )
}
