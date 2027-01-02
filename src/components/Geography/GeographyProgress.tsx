'use client'

import Link from 'next/link'
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import {
  FlashcardDeck,
  ModulePanel,
  ModuleTabs,
  PracticePanel,
  QuizPanel,
  parseQuizSession,
  serializeQuizSession,
  type PracticeCheckerSpec,
  type QuizStorageAdapter,
} from '@/components/StudyForm/StudyForm'
import type { SectionState } from '@/components/Study/StudySection'
import { applyLocalAction, loadLocalState } from '@/lib/study/local-state'
import type {
  GeographyCard,
  GeographyPractice,
  GeographyQuizItem,
} from '@/lib/geography/types'
import { SectionUnitsDetails } from '@/components/StudyForm/HomeUnits'

/**
 * Geography progress under the stable /api/state section key
 * `geography` (surface-scoped server-side: geography hosts serve
 * only this key). Signed out, the same actions apply to
 * localStorage via applyLocalAction and merge into the account
 * at sign-in. The unit page is the Study-form tab shell (Learn /
 * Cards / Quiz / Practice, lecture + maps inside Learn) over the
 * shared StudyForm panels; synced settings keep their legacy
 * shapes (quiz {a, done} per unit, geography.plan) and practice
 * drafts keep their localStorage keys.
 */

export const GEOGRAPHY_SECTION_KEY = 'geography'

export interface GeographyState {
  state: SectionState | null
  signedOut: boolean
  error: string
  post: (payload: Record<string, unknown>) => Promise<boolean>
}

export function useGeographyState(): GeographyState {
  const [state, setState] = useState<SectionState | null>(null)
  const [signedOut, setSignedOut] = useState(false)
  const [error, setError] = useState('')
  const localRef = useRef(false)

  const load = useCallback(async () => {
    try {
      const res = await fetch(`/api/state?section=${GEOGRAPHY_SECTION_KEY}`)
      if (res.status === 401) {
        localRef.current = true
        setSignedOut(true)
        setState(loadLocalState(GEOGRAPHY_SECTION_KEY))
        setError('')
        return
      }
      const body = (await res.json().catch(() => ({}))) as SectionState & {
        error?: string
      }
      if (!res.ok) throw new Error(body.error ?? `request failed: ${res.status}`)
      localRef.current = false
      setSignedOut(false)
      setState(body)
      setError('')
    } catch (e) {
      localRef.current = true
      setSignedOut(true)
      setState(loadLocalState(GEOGRAPHY_SECTION_KEY))
      setError(e instanceof Error ? e.message : 'progress unavailable')
    }
  }, [])

  useEffect(() => {
    const frame = requestAnimationFrame(() => void load())
    return () => cancelAnimationFrame(frame)
  }, [load])

  const post = useCallback(
    async (payload: Record<string, unknown>) => {
      if (localRef.current) {
        setState(applyLocalAction(GEOGRAPHY_SECTION_KEY, payload))
        return true
      }
      try {
        const res = await fetch('/api/state', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ section: GEOGRAPHY_SECTION_KEY, ...payload }),
        })
        if (!res.ok) {
          // Signed out / no DB / early click before the first load
          // resolves: keep the change in this browser instead of
          // dropping it, and stay in local mode.
          localRef.current = true
          setSignedOut(true)
          setState(applyLocalAction(GEOGRAPHY_SECTION_KEY, payload))
          return true
        }
      } catch {
        localRef.current = true
        setSignedOut(true)
        setState(applyLocalAction(GEOGRAPHY_SECTION_KEY, payload))
        setError('network error — progress kept in this browser')
        return true
      }
      await load()
      return true
    },
    [load],
  )

  return { state, signedOut, error, post }
}

export function SyncNotice({ error, signedOut }: { error: string; signedOut: boolean }) {
  if (error) {
    return (
      <p className="geo-alert" role="alert">
        Sync unavailable ({error}) — progress is kept in this browser for now.
      </p>
    )
  }
  if (signedOut) {
    return (
      <p className="geo-meta">
        Progress saves in this browser signed out.{' '}
        <Link href="/sign-in?next=/geography">Sign in</Link> to sync it across
        devices.
      </p>
    )
  }
  return null
}

export interface PlanUnit {
  id: string
  title: string
  sectionTitle: string
  href: string
  accelerated: boolean
  hoursNormal: number
  hoursAccelerated: number
}

export function PlanList({ units }: { units: PlanUnit[] }) {
  const { state, signedOut, error, post } = useGeographyState()
  const [chosenPlan, setPlan] = useState<'normal' | 'accelerated' | null>(
    null,
  )
  const plan =
    chosenPlan ??
    (state?.settings['geography.plan'] === 'accelerated'
      ? 'accelerated'
      : 'normal')
  const shown = plan === 'normal' ? units : units.filter((u) => u.accelerated)
  const hours = shown.reduce(
    (n, u) => n + (plan === 'normal' ? u.hoursNormal : u.hoursAccelerated),
    0,
  )
  const statusOf = (id: string) =>
    state?.topics.find((t) => t.topic_id === id)?.status ?? 'not-started'
  return (
    <section aria-label="Study plans" className="geo-card">
      <h2>Plans</h2>
      <div className="geo-actions" role="group" aria-label="Choose a plan">
        {(['normal', 'accelerated'] as const).map((p) => (
          <button
            key={p}
            type="button"
            aria-pressed={plan === p}
            className={plan === p ? 'sf-pill sf-pill-primary' : 'sf-pill'}
            onClick={() => {
              setPlan(p)
              void post({ type: 'setSetting', key: 'geography.plan', value: p })
            }}
          >
            {p === 'normal' ? 'Normal' : 'Accelerated'}
          </button>
        ))}
      </div>
      <p className="geo-meta" aria-live="polite">
        {shown.length} units · about {Math.round(hours * 10) / 10} hours ·{' '}
        {shown.filter((u) => statusOf(u.id) === 'done').length} completed
      </p>
      <SyncNotice error={error} signedOut={signedOut && state !== null} />
      {/* Plan order preserved; consecutive units fold by section so
          the home is section cards, not the whole plan expanded.
          Numbering continues across sections via `start`. */}
      {shown
        .reduce<Array<{ sectionTitle: string; start: number; units: PlanUnit[] }>>(
          (groups, unit, i) => {
            const last = groups[groups.length - 1]
            if (last && last.sectionTitle === unit.sectionTitle) {
              last.units.push(unit)
            } else {
              groups.push({ sectionTitle: unit.sectionTitle, start: i, units: [unit] })
            }
            return groups
          },
          [],
        )
        .map((group) => (
          <SectionUnitsDetails
            key={`${group.sectionTitle}-${group.start}`}
            label={`Units in ${group.sectionTitle}`}
            count={group.units.length}
          >
            <ol className="geo-plan-list" start={group.start + 1}>
              {group.units.map((unit) => (
                <li key={unit.id}>
                  <Link href={unit.href}>{unit.title}</Link>{' '}
                  <span className="geo-meta">
                    {unit.sectionTitle} ·{' '}
                    {statusOf(unit.id) === 'done'
                      ? 'completed'
                      : statusOf(unit.id) === 'in-progress'
                        ? 'in progress'
                        : 'not started'}
                  </span>
                </li>
              ))}
            </ol>
          </SectionUnitsDetails>
        ))}
    </section>
  )
}

/**
 * Quiz storage adapter conversions (UI convergence): the synced
 * setting keeps its exact legacy shape — `geography.quiz.<unit>`
 * is {a: (optionIndex|null)[], done} — while QuizPanel persists
 * {answers, position, recorded}. A legacy session resumes at the
 * first unanswered question; a complete one lands on the score,
 * recorded only when legacy `done` was set. Saving writes
 * done = recorded, so answering the last question without
 * finishing never marks an unrecorded attempt as recorded.
 */
export function geoQuizSessionRaw(
  settings: Record<string, string>,
  unitId: string,
  total: number,
): string | null {
  const raw = settings[`geography.quiz.${unitId}`]
  if (!raw) return null
  let parsed: { a?: unknown; done?: unknown }
  try {
    parsed = JSON.parse(raw) as { a?: unknown; done?: unknown }
  } catch {
    return null
  }
  if (!parsed || !Array.isArray(parsed.a)) return null
  const saved: unknown[] = parsed.a
  const answers = Array.from({ length: total }, (_, i) => {
    const value = saved[i]
    return typeof value === 'number' &&
      Number.isInteger(value) &&
      value >= 0
      ? value
      : null
  })
  if (answers.every((a) => a === null)) return null
  const firstOpen = answers.findIndex((a) => a === null)
  const complete = firstOpen === -1
  return serializeQuizSession({
    answers,
    position: complete ? total : firstOpen,
    recorded: complete && Boolean(parsed.done),
  })
}

export function geoQuizSettingFromSession(
  raw: string,
  total: number,
): string | null {
  const session = parseQuizSession(raw, total)
  if (!session) return null
  return JSON.stringify({ a: session.answers, done: session.recorded })
}

/* ------------------------------ Unit shell ------------------------------ */

type UnitTab = 'learn' | 'cards' | 'quiz' | 'practice'

export function UnitShell({
  unitId,
  cards,
  quiz,
  practice,
  children,
}: {
  unitId: string
  cards: GeographyCard[]
  quiz: GeographyQuizItem[]
  practice: GeographyPractice[]
  /** Learn layer: entry, lecture, maps, study, sources (server-rendered). */
  children: ReactNode
}) {
  const geo = useGeographyState()
  const [tab, setTab] = useState<UnitTab>('learn')
  // Latest quiz session above the tab panels: switching tabs
  // unmounts QuizPanel, and signed-in setting posts do not
  // refresh geo.state until the reload lands, so remounts restore
  // from this state first and the synced setting second.
  const [quizSession, setQuizSession] = useState<string | null>(null)
  const status = geo.state?.topics.find((t) => t.topic_id === unitId)?.status
  const showMap = (mapRef: string) => {
    setTab('learn')
    requestAnimationFrame(() => {
      document
        .getElementById(`map-${mapRef}`)
        ?.scrollIntoView({ block: 'start' })
    })
  }
  return (
    <>
      <SyncNotice error={geo.error} signedOut={geo.signedOut && geo.state !== null} />
      <ModuleTabs
        ariaLabel="Unit"
        tabs={[
          { id: 'learn', label: 'Learn' },
          { id: 'cards', label: `Cards (${cards.length})` },
          { id: 'quiz', label: `Quiz (${quiz.length})` },
          { id: 'practice', label: 'Practice' },
        ]}
        value={tab}
        onChange={setTab}
      />
      {tab === 'learn' ? (
        <ModulePanel tab="learn">
          <div className="geo-actions">
            <button
              type="button"
              className={status === 'done' ? 'sf-pill' : 'sf-pill sf-pill-primary'}
              aria-pressed={status === 'done'}
              onClick={() =>
                void geo.post({
                  type: 'setTopic',
                  topicId: unitId,
                  status: status === 'done' ? 'in-progress' : 'done',
                  confidence: 0,
                  bookmark: false,
                  note: '',
                })
              }
            >
              {status === 'done' ? 'Completed ✓ (undo)' : 'Mark unit complete'}
            </button>
          </div>
          {children}
        </ModulePanel>
      ) : null}
      {tab === 'cards' ? (
        <ModulePanel tab="cards">
          <Cards unitId={unitId} cards={cards} geo={geo} />
        </ModulePanel>
      ) : null}
      {tab === 'quiz' ? (
        <ModulePanel tab="quiz">
          <Quiz
            unitId={unitId}
            quiz={quiz}
            geo={geo}
            savedSession={quizSession}
            onSessionChange={setQuizSession}
            onShowMap={showMap}
          />
        </ModulePanel>
      ) : null}
      {tab === 'practice' ? (
        <ModulePanel tab="practice">
          <section aria-label="Practice" className="geo-card">
            <h2>Practice</h2>
            {practice.map((item, i) => (
              <PracticeItem
                key={item.id ?? i}
                unitId={unitId}
                item={item}
                geo={geo}
              />
            ))}
          </section>
        </ModulePanel>
      ) : null}
    </>
  )
}

function LoadingProgress() {
  return (
    <section className="geo-card">
      <p className="geo-meta" role="status">
        Loading saved progress…
      </p>
    </section>
  )
}

function Cards({
  unitId,
  cards,
  geo,
}: {
  unitId: string
  cards: GeographyCard[]
  geo: GeographyState
}) {
  const [index, setIndex] = useState(0)
  if (geo.state === null) return <LoadingProgress />
  const row = geo.state.cards.find((c) => c.card_id === `${unitId}:${index}`)
  return (
    <section aria-label="Flashcards" className="geo-card">
      {row ? (
        <p className="geo-meta" role="status">
          Seen {row.repetitions + 1} time(s)
        </p>
      ) : null}
      <FlashcardDeck
        cards={cards.map((card) => ({ front: card.front, back: card.back }))}
        onIndexChange={setIndex}
        onGrade={(cardIndex, known) => {
          const cardRow = geo.state?.cards.find(
            (c) => c.card_id === `${unitId}:${cardIndex}`,
          )
          void geo.post({
            type: 'gradeCard',
            cardId: `${unitId}:${cardIndex}`,
            ease: known ? 2.6 : 2.0,
            intervalDays: known ? 7 : 1,
            repetitions: (cardRow?.repetitions ?? 0) + (known ? 1 : 0),
            dueAt: new Date(
              Date.now() + (known ? 7 : 1) * 86400000,
            ).toISOString(),
          })
        }}
      />
    </section>
  )
}

function Quiz({
  unitId,
  quiz,
  geo,
  savedSession,
  onSessionChange,
  onShowMap,
}: {
  unitId: string
  quiz: GeographyQuizItem[]
  geo: GeographyState
  savedSession: string | null
  onSessionChange: (session: string) => void
  onShowMap: (mapRef: string) => void
}) {
  if (geo.state === null) return <LoadingProgress />
  const settings = geo.state.settings
  const storage: QuizStorageAdapter = {
    load: () =>
      savedSession ?? geoQuizSessionRaw(settings, unitId, quiz.length),
    save: (value) => {
      onSessionChange(value)
      const setting = geoQuizSettingFromSession(value, quiz.length)
      if (setting === null) return
      void geo.post({
        type: 'setSetting',
        key: `geography.quiz.${unitId}`,
        value: setting,
      })
    },
  }
  return (
    <section aria-label="Quiz" className="geo-card">
      <QuizPanel
        questions={quiz.map((item, i) => ({
          id: String(i),
          question: (
            <>
              {item.question}
              {item.mapRef ? (
                <>
                  {' '}
                  <a
                    href={`#map-${item.mapRef}`}
                    onClick={(e) => {
                      e.preventDefault()
                      onShowMap(item.mapRef as string)
                    }}
                  >
                    See the map
                  </a>
                </>
              ) : null}
            </>
          ),
          options: item.options,
          answer: item.answerIndex,
          why: item.explanation,
        }))}
        storage={storage}
        allowChange
        onComplete={(score, total) =>
          void geo.post({ type: 'recordQuiz', scope: unitId, score, total })
        }
      />
    </section>
  )
}

function PracticeItem({
  unitId,
  item,
  geo,
}: {
  unitId: string
  item: GeographyPractice
  geo: GeographyState
}) {
  const [checkOk, setCheckOk] = useState(false)
  const deterministic = item.kind === 'deterministic' && item.checkerSpec
  const checker: PracticeCheckerSpec | undefined = deterministic
    ? typeof item.checkerSpec?.expected === 'number'
      ? {
          type: 'numeric',
          expected: item.checkerSpec.expected,
          tolerance: item.checkerSpec.tolerance ?? 0,
          unit: item.checkerSpec.unit,
          hint: item.checkerSpec.hint
            ? `Hint: ${item.checkerSpec.hint}`
            : undefined,
        }
      : {
          type: 'text',
          expected: String(item.checkerSpec?.expected ?? ''),
          hint: item.checkerSpec?.hint
            ? `Hint: ${item.checkerSpec.hint}`
            : undefined,
        }
    : undefined
  // Deterministic items keep the legacy staging: the model answer
  // is offered only after a correct check, never as a pre-check
  // reveal. Rubric items reveal rubric + model together, then
  // take the 1–5 self-rating that posts savePractice.
  const model = deterministic ? (
    checkOk && item.modelAnswer ? (
      <p>{item.modelAnswer}</p>
    ) : undefined
  ) : item.rubric || item.modelAnswer ? (
    <>
      {item.rubric ? (
        <>
          <h3>Rubric</h3>
          <p>{item.rubric}</p>
        </>
      ) : null}
      {item.modelAnswer ? (
        <>
          <h3>Model answer</h3>
          <p>{item.modelAnswer}</p>
        </>
      ) : null}
    </>
  ) : undefined
  return (
    <article className="geo-practice-item">
      <PracticePanel
        heading={null}
        prompt={<p>{item.prompt}</p>}
        extras={
          <p className="geo-meta">Draft kept in this browser.</p>
        }
        storageKey={`geography:draft:${unitId}:${item.id}`}
        checker={checker}
        onCheck={(result) => {
          setCheckOk(result.ok)
          void geo.post({
            type: 'savePractice',
            questionId: `${unitId}:${item.id}`,
            rating: result.rating,
            durationSec: 0,
          })
        }}
        model={model}
        modelLabel={
          deterministic
            ? 'Reveal model answer'
            : 'Reveal rubric and model answer'
        }
        modelHeading={deterministic ? 'Model answer' : 'Rubric and model answer'}
        rating={!deterministic}
        onRating={(rating) =>
          void geo.post({
            type: 'savePractice',
            questionId: `${unitId}:${item.id}`,
            rating,
            durationSec: 0,
          })
        }
      />
    </article>
  )
}
