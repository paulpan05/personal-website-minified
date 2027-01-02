'use client'

import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import {
  FlashcardDeck,
  ModulePanel,
  ModuleTabs,
  PracticePanel,
  QuizPanel,
  type QuizStorageAdapter,
} from '@/components/StudyForm/StudyForm'
import type { SectionState } from '@/components/Study/StudySection'
import { applyLocalAction, loadLocalState } from '@/lib/study/local-state'

/**
 * Math progress + assessment islands on the shared Study-form
 * panels (ModuleTabs shell, FlashcardDeck, QuizPanel, multi-item
 * PracticePanel). Progress reuses the shared
 * section-keyed state engine under section `math`: signed out it
 * lives in localStorage, signed in it syncs via /api/state, and
 * the sign-in merge prompt folds local progress into the account.
 * Content itself needs no account. Card/quiz/practice text arrives
 * pre-rendered (KaTeX HTML) from the server component.
 */

const SECTION = 'math'

interface MathStateCtx {
  state: SectionState | null
  signedOut: boolean
  error: string
  post: (payload: Record<string, unknown>) => Promise<void>
}

function useMathState(): MathStateCtx {
  const [state, setState] = useState<SectionState | null>(null)
  const [signedOut, setSignedOut] = useState(true)
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    try {
      const res = await fetch(`/api/state?section=${SECTION}`)
      if (res.status === 401) {
        setSignedOut(true)
        setState(loadLocalState(SECTION))
        return
      }
      const body = (await res.json().catch(() => ({}))) as SectionState & {
        error?: string
      }
      if (!res.ok) throw new Error(body.error ?? `request failed: ${res.status}`)
      setSignedOut(false)
      setState(body)
    } catch (e) {
      setSignedOut(true)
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
      if (signedOut) {
        setState(applyLocalAction(SECTION, payload))
        return
      }
      try {
        const res = await fetch('/api/state', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ section: SECTION, ...payload }),
        })
        if (!res.ok) {
          const body = (await res.json().catch(() => ({}))) as {
            error?: string
          }
          setError(body.error ?? `save failed: ${res.status}`)
          return
        }
        await load()
      } catch {
        setError('save failed: network error — change not saved')
      }
    },
    [load, signedOut],
  )

  return { state, signedOut, error, post }
}

function SyncNote({ ctx }: { ctx: MathStateCtx }) {
  if (ctx.error) {
    return (
      <p className="math-alert" role="alert">
        Sync unavailable ({ctx.error}) — progress is kept in this browser
        for now.
      </p>
    )
  }
  if (!ctx.state) return null
  return (
    <p className="math-meta">
      {ctx.signedOut
        ? 'Progress saves in this browser signed out. Sign in to sync it across devices.'
        : 'Progress syncs to your account.'}
    </p>
  )
}

/** Completed-unit count for a set of unit ids (hub/section). */
export function MathProgressSummary({ unitIds }: { unitIds: string[] }) {
  const ctx = useMathState()
  if (!ctx.state) return null
  const done = new Set(
    ctx.state.topics
      .filter((t) => t.status === 'complete')
      .map((t) => t.topic_id),
  )
  const completed = unitIds.filter((id) => done.has(id)).length
  if (completed === 0) return null
  return (
    <p className="math-meta" role="status">
      {completed} of {unitIds.length} units complete
      {ctx.signedOut ? ' (saved in this browser)' : ''}.
    </p>
  )
}

export function MathUnitStatus({ unitId }: { unitId: string }) {
  const ctx = useMathState()
  const status = ctx.state?.topics.find((t) => t.topic_id === unitId)?.status
  return (
    <div>
      <SyncNote ctx={ctx} />
      <div className="sf-controls" role="group" aria-label="Unit progress">
        <button
          type="button"
          className={status === 'in-progress' ? 'sf-pill sf-pill-primary' : 'sf-pill'}
          aria-pressed={status === 'in-progress'}
          onClick={() =>
            void ctx.post({
              type: 'setTopic',
              topicId: unitId,
              status: status === 'in-progress' ? 'not-started' : 'in-progress',
            })
          }
        >
          In progress
        </button>
        <button
          type="button"
          className={status === 'complete' ? 'sf-pill sf-pill-primary' : 'sf-pill'}
          aria-pressed={status === 'complete'}
          onClick={() =>
            void ctx.post({
              type: 'setTopic',
              topicId: unitId,
              status: status === 'complete' ? 'not-started' : 'complete',
            })
          }
        >
          {status === 'complete' ? 'Complete ✓' : 'Mark complete'}
        </button>
      </div>
    </div>
  )
}

type MathTab = 'learn' | 'cards' | 'quiz' | 'practice'

/**
 * Unit shell (Study form): Learn / Cards / Quiz / Practice pill
 * tabs, lecture inside Learn. The slots arrive server-rendered
 * (KaTeX HTML, diagrams, lecture island) from MathApp; only the
 * active panel mounts, as on the other migrated surfaces. Drafts
 * survive tab switches via the panels' storage keys.
 */
export function MathUnitShell({
  cardCount,
  quizCount,
  practiceCount,
  learn,
  cards,
  quiz,
  practice,
}: {
  cardCount: number
  quizCount: number
  practiceCount: number
  learn: ReactNode
  cards: ReactNode
  quiz: ReactNode
  practice: ReactNode
}) {
  const [tab, setTab] = useState<MathTab>('learn')
  return (
    <>
      <ModuleTabs
        ariaLabel="Unit"
        idPrefix="math-unit"
        tabs={[
          { id: 'learn', label: 'Learn' },
          { id: 'cards', label: `Cards (${cardCount})` },
          { id: 'quiz', label: `Quiz (${quizCount})` },
          { id: 'practice', label: `Practice (${practiceCount})` },
        ]}
        value={tab}
        onChange={setTab}
      />
      {tab === 'learn' ? (
        <ModulePanel idPrefix="math-unit" tab="learn">
          {learn}
        </ModulePanel>
      ) : null}
      {tab === 'cards' ? (
        <ModulePanel idPrefix="math-unit" tab="cards">
          {cards}
        </ModulePanel>
      ) : null}
      {tab === 'quiz' ? (
        <ModulePanel idPrefix="math-unit" tab="quiz">
          {quiz}
        </ModulePanel>
      ) : null}
      {tab === 'practice' ? (
        <ModulePanel idPrefix="math-unit" tab="practice">
          {practice}
        </ModulePanel>
      ) : null}
    </>
  )
}

export interface RenderedCard {
  frontHtml: string
  backHtml: string
  sourceHtml: string
}

/** KaTeX HTML from the server, injected verbatim into shared panels. */
function Html({ html, className }: { html: string; className?: string }) {
  return (
    <span className={className} dangerouslySetInnerHTML={{ __html: html }} />
  )
}

export function MathCards({
  unitId,
  cards,
}: {
  unitId: string
  cards: RenderedCard[]
}) {
  const ctx = useMathState()
  return (
    <FlashcardDeck
      cards={cards.map((card) => ({
        front: <Html html={card.frontHtml} />,
        back: <Html html={card.backHtml} />,
        footer: <Html html={card.sourceHtml} className="math-meta" />,
      }))}
      onGrade={(index, known) =>
        void ctx.post({
          type: 'gradeCard',
          cardId: `${unitId}:${index}`,
          ease: known ? 2.6 : 1.8,
          intervalDays: known ? 3 : 0,
          repetitions: known ? 1 : 0,
          dueAt: new Date(
            Date.now() + (known ? 3 : 0) * 24 * 60 * 60 * 1000,
          ).toISOString(),
        })
      }
    />
  )
}

export interface RenderedQuizItem {
  qHtml: string
  optionsHtml: string[]
  answer: number
  explanationHtml: string
  sourceHtml: string
}

/**
 * Quiz session storage bridge. The legacy Math draft under
 * `math:quiz:<section>:<unit>` is {answers, submitted, recorded};
 * QuizPanel speaks {answers, position, recorded}. The adapter
 * translates both ways so an in-progress or submitted legacy
 * session restores exactly (submitted = finished position) and
 * new writes keep the legacy `submitted` flag alongside
 * `position` — same key, same answers, no orphaned drafts.
 */
export function mathQuizLoadValue(
  raw: string | null,
  total: number,
): string | null {
  if (!raw) return null
  try {
    const saved = JSON.parse(raw) as {
      answers?: unknown
      submitted?: unknown
      position?: unknown
      recorded?: unknown
    } | null
    if (!saved || !Array.isArray(saved.answers)) return raw
    // Unsubmitted legacy drafts resume at the first open question
    // (or the last one when all are answered) — never auto-finish,
    // so opening the tab cannot record an unsubmitted quiz.
    const answers = saved.answers as unknown[]
    const firstOpen = answers.findIndex((a) => typeof a !== 'number')
    const position =
      typeof saved.position === 'number'
        ? saved.position
        : saved.submitted
          ? total
          : firstOpen >= 0
            ? firstOpen
            : answers.length < total
              ? answers.length
              : Math.max(total - 1, 0)
    return JSON.stringify({
      answers: saved.answers,
      position,
      recorded: Boolean(saved.recorded),
    })
  } catch {
    return raw
  }
}

export function mathQuizSaveValue(value: string, total: number): string {
  try {
    const saved = JSON.parse(value) as {
      answers?: unknown
      position?: unknown
      recorded?: unknown
    }
    return JSON.stringify({
      answers: saved.answers,
      submitted:
        typeof saved.position === 'number' && saved.position >= total,
      recorded: Boolean(saved.recorded),
      position: saved.position,
    })
  } catch {
    return value
  }
}

export function MathQuiz({
  sectionId,
  unitId,
  items,
}: {
  sectionId: string
  unitId: string
  items: RenderedQuizItem[]
}) {
  const ctx = useMathState()
  const storageKey = `math:quiz:${sectionId}:${unitId}`
  const storage = useMemo<QuizStorageAdapter>(
    () => ({
      load: () => {
        try {
          return mathQuizLoadValue(
            window.localStorage.getItem(storageKey),
            items.length,
          )
        } catch {
          return null
        }
      },
      save: (value) => {
        try {
          window.localStorage.setItem(
            storageKey,
            mathQuizSaveValue(value, items.length),
          )
        } catch {
          /* storage blocked: session lives in memory */
        }
      },
    }),
    [storageKey, items.length],
  )
  return (
    <QuizPanel
      storage={storage}
      // Legacy Math let a pick change before submitting.
      allowChange
      questions={items.map((item) => ({
        question: <Html html={item.qHtml} />,
        options: item.optionsHtml.map((html, oi) => (
          <Html key={oi} html={html} />
        )),
        answer: item.answer,
        why: <Html html={item.explanationHtml} />,
        footer: (
          <p>
            <Html html={item.sourceHtml} className="math-meta" />
          </p>
        ),
      }))}
      onComplete={(score, total) =>
        void ctx.post({
          type: 'recordQuiz',
          scope: `${sectionId}:${unitId}`,
          score,
          total,
        })
      }
    />
  )
}

export interface RenderedPracticeItem {
  kind: string
  promptHtml: string
  rubricHtml: string[]
  solutionHtml: string
  sourceHtml: string
}

/**
 * Multi-item practice: one extended PracticePanel per problem
 * (attempt draft under `math:practice:<unit>:<i>`, KaTeX rubric
 * criteria, model solution, 1–5 self-rating). Rating posts the
 * exact legacy savePractice payload; reveal alone posts nothing,
 * as before.
 */
export function MathPractice({
  unitId,
  items,
}: {
  unitId: string
  items: RenderedPracticeItem[]
}) {
  const ctx = useMathState()
  return (
    <div>
      <p className="math-meta">
        Work each problem first, then check yourself against the rubric and
        model solution. Self-judged — no automated grading.
      </p>
      {items.map((item, i) => (
        <article key={i} className="math-practice-item">
          <PracticePanel
            title={`${item.kind} · problem ${i + 1}`}
            prompt={
              <p>
                <Html html={item.promptHtml} />
              </p>
            }
            rubric={item.rubricHtml.map((html, ri) => (
              <Html key={ri} html={html} />
            ))}
            model={
              <>
                <div
                  className="math-solution"
                  dangerouslySetInnerHTML={{ __html: item.solutionHtml }}
                />
                <p>
                  <Html html={item.sourceHtml} className="math-meta" />
                </p>
              </>
            }
            modelLabel="Show model solution"
            modelHeading="Model solution"
            storageKey={`math:practice:${unitId}:${i}`}
            rating
            onRating={(rating) =>
              void ctx.post({
                type: 'savePractice',
                questionId: `${unitId}:${i}`,
                rating,
                durationSec: 0,
              })
            }
          />
        </article>
      ))}
    </div>
  )
}
