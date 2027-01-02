'use client'

import Link from 'next/link'
import { useMemo, useState, type ReactNode } from 'react'
import {
  FlashcardDeck,
  ModulePanel,
  ModuleTabs,
  PracticePanel,
  QuizPanel,
  type QuizStorageAdapter,
} from '@/components/StudyForm/StudyForm'
import type { SectionContext } from '@/components/Study/StudySection'
import type {
  UnitInteractiveData,
  UnitSummary,
} from '@/lib/earth-astronomy/types'
import { EarthAstronomyLecturePlayer } from './LecturePlayer'
import {
  SyncNotice,
  earthQuizSessionRaw,
  earthQuizSettingsFromSession,
  unitSettingKey,
  unitStatus,
  useEarthAstronomyState,
} from './progress'

/**
 * Client islands for Earth/Astronomy: hub search, section unit
 * lists with progress status, and the unit page's Study-form tab
 * shell (Learn / Cards / Quiz / Practice, lecture inside Learn)
 * over the shared StudyForm panels. Reading content is
 * server-rendered and passed in as children (the Learn layer);
 * only the slim interactive slice of the unit (practice/cards/
 * quiz) or slim summaries cross to the client. Synced settings
 * keep their legacy shapes: quiz answers/recorded fingerprint,
 * cards.index, and practice.checked all round-trip through the
 * panel adapters below.
 */

export function unitHref(basePath: string, unit: UnitSummary): string {
  return `${basePath}/${unit.sectionId}/${unit.slug}`
}

/* ------------------------------- Hub search ------------------------------ */

export function HubSearch({
  summaries,
  basePath,
}: {
  summaries: UnitSummary[]
  basePath: string
}) {
  const { ctx, error } = useEarthAstronomyState()
  const [query, setQuery] = useState('')
  const [acceleratedOnly, setAcceleratedOnly] = useState(false)
  const results = useMemo(() => {
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean)
    return summaries.filter((u) => {
      if (acceleratedOnly && !u.accelerated) return false
      if (terms.length === 0) return false
      const haystack =
        `${u.id} ${u.title} ${u.question} ${u.summary} ${u.sectionId}`.toLowerCase()
      return terms.every((t) => haystack.includes(t))
    })
  }, [summaries, query, acceleratedOnly])

  return (
    <section className="ea-card" aria-label="Search units">
      <h2>Search units</h2>
      <SyncNotice error={error} />
      <div className="ea-search-controls">
        <label className="ea-field">
          <span className="ea-meta">Search by title, question, or topic</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. plate tectonics, black holes, ENSO"
          />
        </label>
        <label className="ea-check">
          <input
            type="checkbox"
            checked={acceleratedOnly}
            onChange={(e) => setAcceleratedOnly(e.target.checked)}
          />{' '}
          Accelerated plan only
        </label>
      </div>
      {query.trim() && (
        <p className="ea-meta" role="status">
          {results.length} unit{results.length === 1 ? '' : 's'} match
        </p>
      )}
      {results.length > 0 && (
        <ul className="ea-unit-list">
          {results.map((u) => (
            <li key={u.id}>
              <Link href={unitHref(basePath, u)}>
                {u.id} · {u.title}
              </Link>{' '}
              <span className="ea-meta">
                {u.sectionId} · {u.hours}h · {unitStatus(ctx, u.id)}
                {u.accelerated ? ' · accelerated' : ''}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

/* ---------------------------- Section unit list --------------------------- */

export function SectionUnitList({
  summaries,
  basePath,
}: {
  summaries: UnitSummary[]
  basePath: string
}) {
  const { ctx, error } = useEarthAstronomyState()
  return (
    <>
      <SyncNotice error={error} />
      <ol className="ea-unit-list ea-unit-list-cards">
        {summaries.map((u) => (
          <li key={u.id} className="ea-card">
            <p className="ea-meta">
              {u.id} · {u.hours}h{u.accelerated ? ' · accelerated plan' : ''} ·{' '}
              {unitStatus(ctx, u.id)}
            </p>
            <h3>
              <Link href={unitHref(basePath, u)}>{u.title}</Link>
            </h3>
            <p>{u.question}</p>
            <p className="ea-meta">
              {u.cardCount} flashcards · {u.quizCount} quiz questions
            </p>
          </li>
        ))}
      </ol>
    </>
  )
}

/* ------------------------------ Unit wrapper ------------------------------ */

type UnitTab = 'learn' | 'cards' | 'quiz' | 'practice'

export function UnitInteractive({
  unit,
  lectureOutline = [],
  entry,
  children,
}: {
  unit: UnitInteractiveData
  lectureOutline?: string[]
  /** Plain entry ("Start here"), rendered before the lecture. */
  entry: ReactNode
  /** Reading layer (study sections, diagrams, code, sources). */
  children: ReactNode
}) {
  const { ctx, error } = useEarthAstronomyState()
  const [tab, setTab] = useState<UnitTab>('learn')
  // Latest panel state, kept above the tab panels: switching tabs
  // unmounts a panel, and signed-in setting posts (reload: false)
  // do not refresh ctx.state, so remounts restore from this state
  // first and the synced settings second.
  const [quizSession, setQuizSession] = useState<string | null>(null)
  const [cardsIndex, setCardsIndex] = useState<number | null>(null)
  const [practiceChecked, setPracticeChecked] = useState<boolean[] | null>(
    null,
  )
  return (
    <>
      <SyncNotice error={error} />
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
          <ProgressControls unit={unit} ctx={ctx} />
          {entry}
          <EarthAstronomyLecturePlayer
            unitId={unit.id}
            title={unit.title}
            ctx={ctx}
            outline={lectureOutline}
          />
          {children}
        </ModulePanel>
      ) : null}
      {tab === 'cards' ? (
        <ModulePanel tab="cards">
          <Flashcards
            unit={unit}
            ctx={ctx}
            savedIndex={cardsIndex}
            onIndexChange={setCardsIndex}
          />
        </ModulePanel>
      ) : null}
      {tab === 'quiz' ? (
        <ModulePanel tab="quiz">
          <Quiz
            unit={unit}
            ctx={ctx}
            savedSession={quizSession}
            onSessionChange={setQuizSession}
          />
        </ModulePanel>
      ) : null}
      {tab === 'practice' ? (
        <ModulePanel tab="practice">
          <Practice
            unit={unit}
            ctx={ctx}
            savedChecked={practiceChecked}
            onCheckedChange={setPracticeChecked}
          />
        </ModulePanel>
      ) : null}
    </>
  )
}

function ProgressControls({
  unit,
  ctx,
}: {
  unit: UnitInteractiveData
  ctx: SectionContext | null
}) {
  const status = unitStatus(ctx, unit.id)
  const setStatus = (next: string) => {
    if (!ctx) return
    void ctx.post({ type: 'setTopic', topicId: unit.id, status: next })
  }
  return (
    <section className="ea-card" aria-label="Your progress">
      <p className="ea-meta" role="status">
        Progress: {status}
        {ctx?.signedOut
          ? ' · saved in this browser — sign in to sync across devices'
          : ctx
            ? ' · synced to your account'
            : ''}
      </p>
      <p className="ea-actions">
        <button
          type="button"
          className="sf-pill"
          disabled={!ctx || status === 'in progress'}
          onClick={() => setStatus('in-progress')}
        >
          Mark in progress
        </button>
        <button
          type="button"
          className="sf-pill sf-pill-primary"
          disabled={!ctx || status === 'completed'}
          onClick={() => setStatus('done')}
        >
          Mark complete
        </button>
        {status !== 'not started' && (
          <button
            type="button"
            className="sf-pill"
            disabled={!ctx}
            onClick={() => setStatus('not-started')}
          >
            Reset
          </button>
        )}
      </p>
    </section>
  )
}

function LoadingProgress() {
  return (
    <section className="ea-card">
      <p className="ea-meta" role="status">
        Loading saved progress…
      </p>
    </section>
  )
}

/* -------------------------------- Practice -------------------------------- */

function Practice({
  unit,
  ctx,
  savedChecked,
  onCheckedChange: saveChecked,
}: {
  unit: UnitInteractiveData
  ctx: SectionContext | null
  savedChecked: boolean[] | null
  onCheckedChange: (checked: boolean[]) => void
}) {
  const practice = unit.practice
  if (!ctx) return <LoadingProgress />
  let initialChecked = savedChecked ?? undefined
  if (!initialChecked) {
    try {
      const raw = ctx.state.settings[unitSettingKey(unit.id, 'practice.checked')]
      const parsed = raw ? (JSON.parse(raw) as boolean[]) : []
      initialChecked = practice.rubric.map((_, i) => Boolean(parsed[i]))
    } catch {
      // Corrupt setting: stay unchecked.
      initialChecked = practice.rubric.map(() => false)
    }
  }
  return (
    <section className="ea-card" aria-label="Practice">
      <PracticePanel
        title={practice.title}
        prompt={<p>{practice.prompt}</p>}
        rubric={practice.rubric}
        rubricInitiallyHidden
        initialChecked={initialChecked}
        onCheckedChange={(checked) => {
          saveChecked(checked)
          void ctx.post(
            {
              type: 'setSetting',
              key: unitSettingKey(unit.id, 'practice.checked'),
              value: JSON.stringify(checked),
            },
            { reload: false },
          )
        }}
        model={<p>{practice.solution}</p>}
        modelLabel="Reveal worked solution"
        modelHeading="Worked solution"
        storageKey={`earth-astronomy:practice:${unit.id}`}
        checker={
          practice.checker.type === 'numeric'
            ? {
                type: 'numeric',
                expected: practice.checker.expected,
                tolerance: practice.checker.tolerance,
                unit: practice.checker.unit,
                hint: 'Recheck the inputs, units, and arithmetic, or reveal the worked solution.',
              }
            : undefined
        }
        onCheck={(result) =>
          void ctx.post(
            {
              type: 'savePractice',
              questionId: unit.id,
              rating: result.rating,
              durationSec: 0,
            },
            { reload: false },
          )
        }
      />
    </section>
  )
}

/* ------------------------------- Flashcards ------------------------------- */

function Flashcards({
  unit,
  ctx,
  savedIndex,
  onIndexChange: saveIndex,
}: {
  unit: UnitInteractiveData
  ctx: SectionContext | null
  savedIndex: number | null
  onIndexChange: (index: number) => void
}) {
  const knownCount = useMemo(() => {
    if (!ctx) return 0
    const prefix = `${unit.id}:`
    return ctx.state.cards.filter(
      (r) => r.card_id.startsWith(prefix) && r.repetitions > 0,
    ).length
  }, [ctx, unit.id])
  if (!ctx) return <LoadingProgress />
  const settingIndex = Number(
    ctx.state.settings[unitSettingKey(unit.id, 'cards.index')] ?? 0,
  )
  const initialIndex =
    savedIndex ?? (Number.isFinite(settingIndex) ? settingIndex : 0)
  return (
    <section className="ea-card" aria-label="Flashcards">
      <p className="ea-meta" role="status">
        {knownCount} marked known
      </p>
      <FlashcardDeck
        cards={unit.cards.map((card) => ({
          front: card.front,
          back: card.back,
        }))}
        initialIndex={initialIndex}
        onIndexChange={(index) => {
          saveIndex(index)
          void ctx.post(
            {
              type: 'setSetting',
              key: unitSettingKey(unit.id, 'cards.index'),
              value: String(index),
            },
            { reload: false },
          )
        }}
        onGrade={(index, known) => {
          const card = unit.cards[index]
          if (!card) return
          const due = new Date(
            Date.now() + (known ? 3 : 0) * 24 * 60 * 60 * 1000,
          ).toISOString()
          void ctx.post({
            type: 'gradeCard',
            cardId: `${unit.id}:${card.id}`,
            ease: known ? 2.5 : 1.8,
            intervalDays: known ? 3 : 0,
            repetitions: known ? 1 : 0,
            dueAt: due,
          })
        }}
      />
    </section>
  )
}

/* ---------------------------------- Quiz ---------------------------------- */

function Quiz({
  unit,
  ctx,
  savedSession,
  onSessionChange,
}: {
  unit: UnitInteractiveData
  ctx: SectionContext | null
  savedSession: string | null
  onSessionChange: (session: string) => void
}) {
  if (!ctx) return <LoadingProgress />
  const quizIds = unit.quiz.map((q) => q.id)
  // Storage adapter over the synced settings (legacy shape kept by
  // the progress.tsx conversions); savedSession holds the latest
  // session across tab switches.
  const storage: QuizStorageAdapter = {
    load: () =>
      savedSession ??
      earthQuizSessionRaw(ctx.state.settings, unit.id, quizIds),
    save: (value) => {
      onSessionChange(value)
      const settings = earthQuizSettingsFromSession(value, quizIds)
      if (!settings) return
      void ctx.post(
        {
          type: 'setSetting',
          key: unitSettingKey(unit.id, 'quiz.answers'),
          value: settings.answers,
        },
        { reload: false },
      )
      void ctx.post(
        {
          type: 'setSetting',
          key: unitSettingKey(unit.id, 'quiz.recorded'),
          value: settings.recorded,
        },
        { reload: false },
      )
    },
  }
  return (
    <section className="ea-card" aria-label="Quiz">
      <QuizPanel
        questions={unit.quiz.map((item) => ({
          id: item.id,
          question: item.question,
          options: item.options,
          answer: item.answerIndex,
          why: item.explanation,
        }))}
        storage={storage}
        allowChange
        onComplete={(score, total) =>
          void ctx.post({ type: 'recordQuiz', scope: unit.id, score, total })
        }
      />
    </section>
  )
}
