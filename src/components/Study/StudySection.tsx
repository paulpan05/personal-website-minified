'use client'

import { dedupeSources } from '@/lib/study/source-list'

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import {
  buildCardQueue,
  buildProgressExport,
  computePace,
  computeStreak,
  DEFAULT_NEW_CARDS_PER_DAY,
  gradeCardSm2,
  introducedTodayKey,
  shuffleQuiz,
  validateWeeklyHours,
} from '@/lib/study/polish-logic'
import { draftStatusLabel, useDraft } from '@/lib/study/use-draft'
import { lecturesFor, libraryLecturesFor } from '@/lib/study/lectures'
import { useVideoMetadata } from '@/lib/study/use-video-metadata'
import {
  LIBRARY_LANGUAGE_LABELS,
  LIBRARY_LANGUAGES,
  libraryFamiliesForUnit,
} from '@/lib/study/library'
import { LecturePlayer } from '@/components/Study/LecturePlayer'
import { CitationLine } from '@/components/Study/CitationLine'
import {
  applyLocalAction,
  loadLocalState,
} from '@/lib/study/local-state'
import { settingsPrefix as settingsPrefixFor } from '@/lib/study/sections'
import type {
  AssessmentSection,
  Flashcard,
  QuizQuestion,
  StudySection as SectionId,
  StudyUnit,
} from '@/lib/study/types'

type Plan = 'normal' | 'accelerated'

export interface TopicRow {
  topic_id: string
  status: string
  confidence: number
  bookmark: number
  note: string
  updated_at?: string
}
export interface CardRow {
  card_id: string
  ease: number
  interval_days: number
  repetitions: number
  due_at: string
}
export interface SubmissionRow {
  id: number
  exercise_id: string
  language: string
  verdict: string
  tests_passed: number
  tests_total: number
  runtime_ms: number
  created_at: string
}
export interface RubricAttemptRow {
  id: number
  prompt_id: string
  score: number
  total_points: number
  duration_sec: number
  created_at: string
  answers?: unknown
  checkedCriteria?: string[]
}
export interface SectionState {
  topics: TopicRow[]
  cards: CardRow[]
  quizAttempts: Array<{ scope: string; score: number; total: number; created_at: string }>
  practiceSessions: Array<{ question_id: string; rating: number; duration_sec: number; created_at: string }>
  settings: Record<string, string>
  activity: Array<{ day: string; count: number }>
  submissions: SubmissionRow[]
  rubricAttempts: RubricAttemptRow[]
}

export interface SectionContext {
  state: SectionState
  post: (
    payload: Record<string, unknown>,
    opts?: { reload?: boolean },
  ) => Promise<boolean>
  reload: () => Promise<void>
  openUnit: (unitId: string) => void
}

export interface ExtraTab {
  id: string
  label: string
  render: (ctx: SectionContext) => ReactNode
}

export interface StudySectionProps {
  section: SectionId
  units: StudyUnit[]
  cards: Flashcard[]
  quiz: QuizQuestion[]
  learnIntro: ReactNode
  todayPracticeNote: string
  practiceTab: ExtraTab
  extraTabs?: ExtraTab[]
  /** Deep links shown in a unit's Learn detail (e.g. Visualize entries),
   *  keyed by unit id. Generalizable across sections. */
  unitLinks?: Record<string, { label: string; href: string }[]>
  /** Next unaccepted/unattempted practice item for the Today queue. */
  nextPractice?: (state: SectionState) => { label: string; href: string } | null
  footerNote: string
}

export default function StudySection(props: StudySectionProps) {
  const { section, units, cards, quiz } = props
  const settingsPrefix = settingsPrefixFor(section)
  const tabs: ExtraTab[] = [
    { id: 'today', label: 'Today', render: () => null },
    { id: 'learn', label: 'Learn', render: () => null },
    { id: 'cards', label: 'Cards', render: () => null },
    { id: 'quiz', label: 'Quiz', render: () => null },
    props.practiceTab,
    ...(props.extraTabs ?? []),
  ]
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const tabParam = searchParams.get('tab')
  const tab = tabs.some((t) => t.id === tabParam) ? (tabParam as string) : 'today'
  const unitParam = searchParams.get('unit')
  const openUnitId =
    tab === 'learn' && units.some((u) => u.id === unitParam) ? unitParam : null
  const quizScopeParam = searchParams.get('scope') ?? 'all'
  const setParams = useCallback(
    (patch: Record<string, string | null>) => {
      const next = new URLSearchParams(searchParams.toString())
      for (const [k, v] of Object.entries(patch)) {
        if (v === null || v === '') next.delete(k)
        else next.set(k, v)
      }
      const qs = next.toString()
      router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false })
    },
    [pathname, router, searchParams],
  )
  const setTab = useCallback(
    (next: string) => {
      window.localStorage.setItem(`study:last-tab:${section}`, next)
      setParams({ tab: next === 'today' ? null : next, unit: null })
    },
    [section, setParams],
  )
  const setOpenUnitId = useCallback(
    (unitId: string | null) => setParams({ tab: 'learn', unit: unitId }),
    [setParams],
  )
  const [state, setState] = useState<SectionState | null>(null)
  const [signedOut, setSignedOut] = useState(false)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [moduleFilter, setModuleFilter] = useState('all')
  const [bookmarkOnly, setBookmarkOnly] = useState(false)
  const [now, setNow] = useState(() => Date.now())

  // Remember section/tab for hub "continue" links.
  useEffect(() => {
    window.localStorage.setItem(`study:last-tab:${section}`, tab)
    window.localStorage.setItem('study:last-section', section)
  }, [section, tab])

  const load = useCallback(async () => {
    try {
      const res = await fetch(`/api/state?section=${section}`)
      if (res.status === 401) {
        // Signed out: content is public, progress stays local.
        setSignedOut(true)
        setState(loadLocalState(section))
        setNow(Date.now())
        setError('')
        return
      }
      const body = (await res.json()) as SectionState & { error?: string }
      if (!res.ok) throw new Error(body.error ?? `request failed: ${res.status}`)
      setSignedOut(false)
      setState(body as SectionState)
      setNow(Date.now())
      setError('')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'progress unavailable')
    }
  }, [section])

  useEffect(() => {
    const frame = requestAnimationFrame(() => void load())
    return () => cancelAnimationFrame(frame)
  }, [load])

  const post = useCallback(
    async (
      payload: Record<string, unknown>,
      opts?: { reload?: boolean },
    ) => {
      if (signedOut) {
        setState(applyLocalAction(section, payload))
        return true
      }
      try {
        const res = await fetch('/api/state', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ section, ...payload }),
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
    [load, section, signedOut],
  )

  const setting = (key: string) => state?.settings[`${settingsPrefix}${key}`]
  const plan: Plan = setting('plan') === 'accelerated' ? 'accelerated' : 'normal'
  const weeklyHours = Number(setting('weeklyHours') ?? (plan === 'normal' ? 5 : 11)) || 5
  const targetDate = setting('targetDate') ?? ''
  const topicById = useMemo(
    () => new Map((state?.topics ?? []).map((t) => [t.topic_id, t])),
    [state],
  )
  const cardById = useMemo(
    () => new Map((state?.cards ?? []).map((c) => [c.card_id, c])),
    [state],
  )
  const planUnits = plan === 'normal' ? units : units.filter((u) => u.accelerated)
  const deferred = units.filter((u) => !u.accelerated)
  const done = (id: string) => topicById.get(id)?.status === 'done'
  const planDone = planUnits.filter((u) => done(u.id)).length
  const fullDone = units.filter((u) => done(u.id)).length
  const remainingHours = planUnits
    .filter((u) => !done(u.id))
    .reduce((sum, u) => sum + u.hours, 0)
  const streak = useMemo(
    () =>
      computeStreak(
        (state?.activity ?? []).map((a) => a.day),
        new Date(now).toISOString().slice(0, 10),
      ),
    [state, now],
  )
  const planStart = setting('planStart') ?? ''
  const pace = computePace({
    nowMs: now,
    planStart,
    targetDate,
    weeklyHours,
    doneHours: planUnits.filter((u) => done(u.id)).reduce((sum, u) => sum + u.hours, 0),
    totalHours: planUnits.reduce((sum, u) => sum + u.hours, 0),
  })
  const newCardsPerDayRaw = setting('newCardsPerDay')
  const newCardsPerDay =
    newCardsPerDayRaw === undefined || Number.isNaN(Number(newCardsPerDayRaw))
      ? DEFAULT_NEW_CARDS_PER_DAY
      : Number(newCardsPerDayRaw) // 0 = no cap

  if (error && !state) {
    return (
      <div className="study-study">
        <p role="alert" className="study-alert">Progress unavailable: {error}</p>
        <p className="study-notice">
          No progress is shown rather than fabricated. If you are signed
          in and this persists, the study database may be unavailable —
          your saved progress is unaffected.
        </p>
      </div>
    )
  }
  if (!state)
    return (
      <div className="study-study" aria-busy="true">
        <p className="study-loading">Loading your study progress…</p>
        <div className="study-skeleton" aria-hidden="true">
          <span /><span /><span />
        </div>
      </div>
    )

  const ctx: SectionContext = {
    state,
    post,
    reload: load,
    openUnit: (unitId) => setOpenUnitId(unitId),
  }
  const nextUnits = planUnits.filter((u) => !done(u.id)).slice(0, 3)
  // Daily new-card cap counts cards already introduced today in
  // this browser (Cards increments the counter on each new grade);
  // without this the cap reset every session.
  const introducedToday =
    typeof window === 'undefined'
      ? 0
      : Number(
          window.localStorage.getItem(introducedTodayKey(section, now)) ?? 0,
        ) || 0
  const cardQueue = buildCardQueue(
    cards,
    cardById,
    now,
    newCardsPerDay,
    introducedToday,
  )
  const nextPracticeItem = props.nextPractice?.(state) ?? null
  const activeExtra = tabs.find((t) => t.id === tab)

  return (
    <div className="study-study">
      {error ? <p role="alert" className="study-alert">{error}</p> : null}
      {signedOut ? (
        <p className="study-callout">
          You are browsing signed out — everything works, and progress is
          kept in this browser only. <Link href="/sign-in">Sign in</Link>{' '}
          or <Link href="/sign-up">create an account</Link> to save and
          sync it; local progress merges into your account.
        </p>
      ) : null}
      <PlanBar
        plan={plan}
        normalPlanLabel={`Normal (~${Math.max(...units.map((u) => u.normalWeek))} weeks)`}
        acceleratedPlanLabel={`Accelerated (~${Math.ceil(units.filter((u) => u.accelerated).reduce((s, u) => s + u.hours, 0) / 11)} weeks)`}
        weeklyHours={weeklyHours}
        targetDate={targetDate}
        planStart={planStart}
        deferredTitles={deferred.map((u) => u.title)}
        stats={`${planDone}/${planUnits.length} plan units · ${fullDone}/${units.length} full curriculum · ~${remainingHours.toFixed(0)}h left · projected finish ${pace.projectedFinish}${targetDate ? ` · target ${targetDate}` : ''} · streak ${streak}d`}
        progressNow={planDone}
        progressMax={planUnits.length}
        onSetting={(key, value) =>
          post({ type: 'setSetting', key: `${settingsPrefix}${key}`, value })
        }
      />

      <div className="study-tabs" role="tablist" aria-label="Study sections">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            id={`study-tab-${t.id}`}
            aria-selected={tab === t.id}
            aria-controls={`study-panel-${t.id}`}
            className={tab === t.id ? 'active' : undefined}
            onClick={() => setTab(t.id)}
          >
            {t.label}
            {t.id === 'cards' ? ` (${cardQueue.queue.length} due)` : ''}
          </button>
        ))}
      </div>

      {tab === 'today' && (
        <section className="study-section" role="tabpanel" id="study-panel-today" aria-labelledby="study-tab-today">
          <h2>Today&apos;s queue</h2>
          <p className="study-callout" role="status">
            {pace.status === 'complete'
              ? 'Plan complete — deferred units and reviews remain available.'
              : pace.status === 'no-start'
                ? `Projected finish ${pace.projectedFinish} at ${weeklyHours}h/week. Set a plan start date above to get a pace signal.`
                : `Week ${pace.weekNumber} · ${pace.status === 'behind' ? 'behind pace' : 'on track'} (${Math.abs(pace.deltaHours ?? 0).toFixed(1)}h ${pace.status === 'behind' ? 'behind' : 'ahead'}; ~${(pace.expectedHours ?? 0).toFixed(1)}h expected by now) · projected finish ${pace.projectedFinish}${targetDate ? pace.meetsTarget ? `, meets target ${targetDate}` : `, misses target ${targetDate}` : ''}.`}
          </p>
          <ol className="study-queue">
            <li className="study-queue-item">
              <strong>Flashcards:</strong>{' '}
              {cardQueue.queue.length > 0 ? (
                <>
                  {cardQueue.dueReviews} reviews due
                  {cardQueue.newIncluded > 0
                    ? ` + ${cardQueue.newIncluded} new`
                    : ''}
                  {cardQueue.newHeldBack > 0
                    ? ` (${cardQueue.newHeldBack} new held by daily cap)`
                    : ''}{' '}
                  <button type="button" className="study-primary" onClick={() => setTab('cards')}>
                    Start cards
                  </button>
                </>
              ) : (
                'nothing due today.'
              )}
            </li>
            {nextUnits.map((u) => (
              <li key={u.id} className="study-queue-item">
                <button type="button" className="study-unit-link" onClick={() => ctx.openUnit(u.id)}>
                  {u.title}
                </button>{' '}
                <span className="study-unit-meta">
                  — week {u.normalWeek}, ~{u.hours}h. {u.reading}
                </span>
              </li>
            ))}
            {nextPracticeItem && (
              <li className="study-queue-item">
                <strong>Practice:</strong>{' '}
                <Link className="study-unit-link" href={nextPracticeItem.href}>
                  {nextPracticeItem.label}
                </Link>
              </li>
            )}
          </ol>
          <p>{props.todayPracticeNote}</p>
          {plan === 'accelerated' && (
            <>
              <h3>Deferred on Accelerated ({deferred.length})</h3>
              <ul className="study-deferred">{deferred.map((u) => <li key={u.id}>{u.title}</li>)}</ul>
            </>
          )}
        </section>
      )}

      {tab === 'learn' && (
        <section className="study-section" role="tabpanel" id="study-panel-learn" aria-labelledby="study-tab-learn">
          <h2>Learn — vetted spine</h2>
          {props.learnIntro}
          <div className="study-filters">
            <label className="study-search">
              Search units{' '}
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="title, key point, pitfall…" />
            </label>
            <label>
              Status{' '}
              <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                <option value="all">All</option>
                <option value="not-started">Not started</option>
                <option value="in-progress">In progress</option>
                <option value="done">Done</option>
              </select>
            </label>
            <label>
              Module{' '}
              <select value={moduleFilter} onChange={(e) => setModuleFilter(e.target.value)}>
                <option value="all">All modules</option>
                {[...new Set(units.map((u) => u.module))].map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </label>
            <label>
              <input type="checkbox" checked={bookmarkOnly} onChange={(e) => setBookmarkOnly(e.target.checked)} />{' '}
              Bookmarked only
            </label>
          </div>
          {units
            .filter((u) => {
              const row = topicById.get(u.id)
              if (statusFilter !== 'all' && (row?.status ?? 'not-started') !== statusFilter) return false
              if (moduleFilter !== 'all' && u.module !== moduleFilter) return false
              if (bookmarkOnly && !row?.bookmark) return false
              if (!search) return true
              const haystack = [u.title, u.module, u.reading, ...u.notes.map((b) => b.text), ...u.tradeoffs.map((b) => b.text), ...u.pitfalls.map((b) => b.text)]
                .join(' ')
                .toLowerCase()
              return haystack.includes(search.toLowerCase())
            })
            .map((u) => {
              const row = topicById.get(u.id)
              const open = openUnitId === u.id
              const at = units.indexOf(u)
              return (
                <article
                  key={u.id}
                  className={`study-unit${row?.status === 'done' ? ' study-unit-done' : row?.status === 'in-progress' ? ' study-unit-progress' : ''}${u.accelerated ? '' : ' study-unit-deferred'}`}
                >
                  <h3>
                    <span aria-hidden="true" className="study-status-glyph">
                      {row?.status === 'done' ? '✓' : row?.status === 'in-progress' ? '◐' : '○'}
                    </span>
                    <span className="sr-only">
                      {row?.status === 'done' ? 'Done: ' : row?.status === 'in-progress' ? 'In progress: ' : 'Not started: '}
                    </span>{' '}
                    <button
                      type="button"
                      className="study-unit-link"
                      aria-expanded={open}
                      aria-controls={`study-unit-detail-${u.id}`}
                      onClick={() => setOpenUnitId(open ? null : u.id)}
                    >
                      {u.title}
                    </button>{' '}
                    <small className="study-unit-meta">
                      {u.module} · week {u.normalWeek} · ~{u.hours}h
                      {u.accelerated ? ' · in Accelerated' : ' · deferred on Accelerated'}
                      {row?.status === 'done' ? ' · done' : ''}
                      {row?.bookmark ? ' · ★ bookmarked' : ''}
                    </small>
                  </h3>
                  {open && (
                    <UnitDetail
                      unitLinks={props.unitLinks?.[u.id] ?? []}
                      section={section}
                      unit={u}
                      row={row}
                      prevUnit={units[at - 1] ?? null}
                      nextUnit={units[at + 1] ?? null}
                      onOpenUnit={(id) => setOpenUnitId(id)}
                      onSave={(patch) =>
                        post({
                          type: 'setTopic',
                          topicId: u.id,
                          status: row?.status ?? 'not-started',
                          confidence: row?.confidence ?? 0,
                          bookmark: Boolean(row?.bookmark),
                          note: row?.note ?? '',
                          ...patch,
                        })
                      }
                    />
                  )}
                </article>
              )
            })}
        </section>
      )}

      {tab === 'cards' && (
        <div role="tabpanel" id="study-panel-cards" aria-labelledby="study-tab-cards">
          <Cards
            section={section}
            cards={cards}
            queue={cardQueue}
            cardById={cardById}
            post={post}
            reload={load}
            newCardsPerDay={newCardsPerDay}
            onNewCardsPerDay={(value) =>
              post({
                type: 'setSetting',
                key: `${settingsPrefix}newCardsPerDay`,
                value: String(value),
              })
            }
          />
        </div>
      )}
      {tab === 'quiz' && (
        <div role="tabpanel" id="study-panel-quiz" aria-labelledby="study-tab-quiz">
          <Quiz
            section={section}
            units={units}
            quiz={quiz}
            post={post}
            attempts={state.quizAttempts}
            scope={quizScopeParam}
            onScopeChange={(scope) =>
              setParams({ tab: 'quiz', scope: scope === 'all' ? null : scope })
            }
          />
        </div>
      )}
      {activeExtra && !['today', 'learn', 'cards', 'quiz'].includes(tab) ? (
        <div role="tabpanel" id={`study-panel-${tab}`} aria-labelledby={`study-tab-${tab}`}>
          {activeExtra.render(ctx)}
        </div>
      ) : null}

      <div className="study-reset">
        <button
          type="button"
          onClick={() => {
            const payload = buildProgressExport(section, state, new Date().toISOString())
            const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
            const url = URL.createObjectURL(blob)
            const a = document.createElement('a')
            a.href = url
            a.download = `study-progress-${section}-${payload.exportedAt.slice(0, 10)}.json`
            a.click()
            URL.revokeObjectURL(url)
          }}
        >
          Export progress (JSON)
        </button>{' '}
        <button
          type="button"
          className="study-danger"
          onClick={() => {
            if (window.confirm('Delete this section progress, notes, card state, quiz attempts, practice history, and drafts? Settings, streak/activity, and other sections survive. Export first if you want a backup.')) {
              void post({ type: 'resetProgress' })
            }
          }}
        >
          Reset this section&apos;s progress
        </button>
      </div>
      <footer className="study-footer">{props.footerNote}</footer>
    </div>
  )
}


function PlanBar({
  plan,
  normalPlanLabel,
  acceleratedPlanLabel,
  weeklyHours,
  targetDate,
  planStart,
  deferredTitles,
  stats,
  progressNow,
  progressMax,
  onSetting,
}: {
  plan: Plan
  normalPlanLabel: string
  acceleratedPlanLabel: string
  weeklyHours: number
  targetDate: string
  planStart: string
  deferredTitles: string[]
  stats: string
  progressNow: number
  progressMax: number
  onSetting: (key: string, value: string) => Promise<boolean>
}) {
  const [hoursDraft, setHoursDraft] = useState(String(weeklyHours))
  const [hoursError, setHoursError] = useState('')
  const [savedNote, setSavedNote] = useState('')
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(() => {
    const frame = requestAnimationFrame(() => setHoursDraft(String(weeklyHours)))
    return () => cancelAnimationFrame(frame)
  }, [weeklyHours])
  const save = async (key: string, value: string) => {
    const ok = await onSetting(key, value)
    setSavedNote(ok ? 'Saved ✓' : 'Save failed — see error above.')
    if (ok) setTimeout(() => setSavedNote(''), 2500)
    return ok
  }
  const onHours = (raw: string) => {
    setHoursDraft(raw)
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      const checked = validateWeeklyHours(raw)
      if (!checked.ok) {
        setHoursError(checked.error)
        return
      }
      setHoursError('')
      void save('weeklyHours', String(checked.value))
    }, 800)
  }
  const onPlan = (next: string) => {
    if (next === 'accelerated' && plan !== 'accelerated') {
      const preview = deferredTitles.length
        ? `Accelerated defers ${deferredTitles.length} units (still visible, progress kept):\n${deferredTitles.join('\n')}\n\nSwitch?`
        : 'Switch to Accelerated?'
      if (!window.confirm(preview)) return
    }
    void save('plan', next)
  }
  return (
    <div className="study-plan" aria-label="Study plan">
      <label>
        Plan{' '}
        <select value={plan} onChange={(e) => onPlan(e.target.value)}>
          <option value="normal">{normalPlanLabel}</option>
          <option value="accelerated">{acceleratedPlanLabel}</option>
        </select>
      </label>
      <label>
        Hours/week{' '}
        <input
          type="number"
          min={1}
          max={40}
          value={hoursDraft}
          aria-invalid={Boolean(hoursError)}
          onChange={(e) => onHours(e.target.value)}
        />
      </label>
      <label>
        Plan start{' '}
        <input
          type="date"
          value={planStart}
          onChange={(e) => void save('planStart', e.target.value)}
        />
      </label>
      <label>
        Target date{' '}
        <input
          type="date"
          value={targetDate}
          onChange={(e) => void save('targetDate', e.target.value)}
        />
      </label>
      {hoursError && (
        <span className="study-inline-error" role="alert">{hoursError}</span>
      )}
      {savedNote && (
        <span className="study-saved-note" role="status">{savedNote}</span>
      )}
      <span className="study-plan-stats">{stats}</span>
      <span
        className="study-progress"
        role="progressbar"
        aria-label="Plan progress"
        aria-valuemin={0}
        aria-valuemax={progressMax}
        aria-valuenow={progressNow}
      >
        <span
          className="study-progress-fill"
          style={{ width: `${progressMax ? (progressNow / progressMax) * 100 : 0}%` }}
        />
      </span>
    </div>
  )
}

function UnitDetail({
  unitLinks = [],
  section,
  unit,
  row,
  prevUnit,
  nextUnit,
  onOpenUnit,
  onSave,
}: {
  unitLinks?: { label: string; href: string }[]
  section: SectionId
  unit: StudyUnit
  row?: TopicRow
  prevUnit: StudyUnit | null
  nextUnit: StudyUnit | null
  onOpenUnit: (id: string) => void
  onSave: (patch: Record<string, unknown>) => Promise<boolean>
}) {
  const [visited, setVisited] = useState<string[]>([])
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        setVisited(
          JSON.parse(
            window.localStorage.getItem(`study:visited:${section}:${unit.id}`) ?? '[]',
          ) as string[],
        )
      } catch {
        setVisited([])
      }
    })
    return () => cancelAnimationFrame(frame)
  }, [section, unit.id])
  const markVisited = (url: string) => {
    setVisited((prev) => {
      const next = [...new Set([...prev, url])]
      window.localStorage.setItem(
        `study:visited:${section}:${unit.id}`,
        JSON.stringify(next),
      )
      return next
    })
  }
  const draft = useDraft<{ note: string }>({
    kind: 'unit-note',
    itemId: `${section}:${unit.id}`,
    initial: { note: row?.note ?? '' },
    baselineUpdatedAt: row?.updated_at,
  })
  const note = draft.value.note
  const setNote = (next: string) => draft.setValue({ note: next })
  const save = (patch: Record<string, unknown>) => onSave({ note, ...patch })
  const videoMetadata = useVideoMetadata()
  const lectures = lecturesFor(videoMetadata, section, unit.id)
  return (
    <div className="study-unit-detail" id={`study-unit-detail-${unit.id}`}>
      <p className="study-reading"><strong>Assigned reading:</strong> {unit.reading}</p>
      <div className="study-video-slot">
        <h4>
          Lecture video
          {lectures && [lectures.short, lectures.deep].filter(Boolean).length > 1
            ? 's'
            : ''}
        </h4>
        {lectures ? (
          <LecturePlayer section={section} unitId={unit.id} lectures={lectures} />
        ) : videoMetadata === null ? (
          <p className="study-video-empty">◐ Loading lecture videos…</p>
        ) : (
          <p className="study-video-empty">
            ◐ Lecture video for this unit is not uploaded yet. The
            assigned reading below is the spine until then.
          </p>
        )}
      </div>
      {section === 'dsa' && libraryFamiliesForUnit(unit.id).length > 0 && (
        <div className="study-video-slot">
          <h4>Language library</h4>
          <ul>
            {libraryFamiliesForUnit(unit.id).map((family) => (
              <li key={family.id}>
                <Link href={`/library?family=${family.id}`}>
                  {family.title}
                </Link>
                {LIBRARY_LANGUAGES.length > 0 && (
                  <>
                    {' — '}
                    {LIBRARY_LANGUAGES.map((language, i) => (
                      <span key={language}>
                        {i > 0 ? ' · ' : ''}
                        <Link
                          href={`/library?family=${family.id}&language=${language}`}
                        >
                          {LIBRARY_LANGUAGE_LABELS[language]}
                        </Link>
                        {videoMetadata === null ||
                        libraryLecturesFor(videoMetadata, family.id, language)
                          ? ''
                          : ' (generating)'}
                      </span>
                    ))}
                  </>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
      {unitLinks.length > 0 && (
        <div className="study-video-slot">
          <h4>Visualize</h4>
          <ul>
            {unitLinks.map((link) => (
              <li key={link.href}><Link href={link.href}>{link.label}</Link></li>
            ))}
          </ul>
        </div>
      )}
      <h4>Key points</h4>
      <ul>{unit.notes.map((n) => <li key={n.text}>{n.text}<CitationLine item={n} /></li>)}</ul>
      <h4>Trade-offs</h4>
      <ul>{unit.tradeoffs.map((n) => <li key={n.text}>{n.text}<CitationLine item={n} /></li>)}</ul>
      <h4>Pitfalls</h4>
      <ul>{unit.pitfalls.map((n) => <li key={n.text}>{n.text}<CitationLine item={n} /></li>)}</ul>
      <h4>Sources / further reading</h4>
      <ul>
        {dedupeSources(unit.sources).map((s) => (
          <li key={`${s.url}-${s.title}`}>
            <a href={s.url} target="_blank" rel="noreferrer" onClick={() => markVisited(s.url)}>{s.title}</a> ({s.kind})
            {visited.includes(s.url) ? ' · visited' : ''}
          </li>
        ))}
      </ul>
      <div className="study-unit-controls">
        <label>
          Status{' '}
          <select
            value={row?.status ?? 'not-started'}
            onChange={(e) => void save({ status: e.target.value })}
          >
            <option value="not-started">Not started</option>
            <option value="in-progress">In progress</option>
            <option value="done">Done</option>
          </select>
        </label>{' '}
        <label>
          Confidence (0–5){' '}
          <input
            type="number" min={0} max={5} value={row?.confidence ?? 0}
            onChange={(e) => void save({ confidence: Number(e.target.value) })}
          />
        </label>{' '}
        <label>
          <input
            type="checkbox" checked={Boolean(row?.bookmark)}
            onChange={(e) => void save({ bookmark: e.target.checked })}
          />{' '}
          Bookmark
        </label>
      </div>
      <div className="study-notes">
        <label>
          Notes{' '}
          <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={4} />
        </label>
        <button type="button" className="study-primary" onClick={() => void save({ note })}>Save note</button>{' '}
        <span className="study-draft-status" role="status">{draftStatusLabel(draft.status)}</span>
      </div>
      <nav className="study-problem-nav" aria-label="Unit navigation">
        <span>
          {prevUnit && (
            <button type="button" className="study-unit-link" onClick={() => onOpenUnit(prevUnit.id)}>
              ← {prevUnit.title}
            </button>
          )}
        </span>
        <span>
          {nextUnit && (
            <>
              <button
                type="button"
                className="study-primary"
                onClick={async () => {
                  await save({ status: 'done' })
                  onOpenUnit(nextUnit.id)
                }}
              >
                Mark done &amp; next
              </button>{' '}
              <button type="button" className="study-unit-link" onClick={() => onOpenUnit(nextUnit.id)}>
                {nextUnit.title} →
              </button>
            </>
          )}
        </span>
      </nav>
    </div>
  )
}

function Cards({
  section,
  cards,
  queue,
  cardById,
  post,
  reload,
  newCardsPerDay,
  onNewCardsPerDay,
}: {
  section: SectionId
  cards: Flashcard[]
  queue: ReturnType<typeof buildCardQueue>
  cardById: Map<string, CardRow>
  post: (
    p: Record<string, unknown>,
    opts?: { reload?: boolean },
  ) => Promise<boolean>
  reload: () => Promise<void>
  newCardsPerDay: number
  onNewCardsPerDay: (value: number) => Promise<boolean>
}) {
  // Session queue is snapshotted on mount so optimistic grading does
  // not reshuffle under the user; parent state reloads at session end.
  const [session, setSession] = useState<Flashcard[]>(() => queue.queue)
  const [total, setTotal] = useState(() => queue.queue.length)
  const [doneCount, setDoneCount] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const [lastGrade, setLastGrade] = useState<{
    card: Flashcard
    prev: CardRow | null
    wasNew: boolean
  } | null>(null)
  const [syncError, setSyncError] = useState('')
  const card = session[0]
  const [introducedKey] = useState(() =>
    introducedTodayKey(section, Date.now()),
  )

  const grade = useCallback(
    (quality: number) => {
      if (!card) return
      const row = cardById.get(card.id) ?? null
      const wasNew = !row
      const { ease, intervalDays: interval, repetitions, dueAt } =
        gradeCardSm2(row, quality, Date.now())
      // Optimistic: advance immediately, sync in background.
      setLastGrade({ card, prev: row, wasNew })
      setRevealed(false)
      setSession((prev) => {
        const rest = prev.slice(1)
        // Again cards requeue at the end of this session.
        return quality === 0 ? [...rest, card] : rest
      })
      if (quality !== 0) setDoneCount((n) => n + 1)
      else setTotal((n) => n + 1)
      if (wasNew) {
        const introduced =
          Number(window.localStorage.getItem(introducedKey) ?? 0) || 0
        window.localStorage.setItem(introducedKey, String(introduced + 1))
      }
      void post(
        {
          type: 'gradeCard',
          cardId: card.id,
          ease,
          intervalDays: interval,
          repetitions,
          dueAt,
        },
        { reload: false },
      ).then((ok) => {
        if (!ok)
          setSyncError(
            'A grade failed to sync — it is kept in this session; reload to check saved state.',
          )
      })
    },
    [card, cardById, introducedKey, post],
  )

  const undo = useCallback(() => {
    if (!lastGrade) return
    const { card: graded, prev, wasNew } = lastGrade
    setLastGrade(null)
    setSession((prevSession) => [
      graded,
      ...prevSession.filter((c) => c.id !== graded.id),
    ])
    setDoneCount((n) => Math.max(0, n - 1))
    setRevealed(true)
    if (wasNew) {
      const introduced =
        Number(window.localStorage.getItem(introducedKey) ?? 0) || 0
      window.localStorage.setItem(
        introducedKey,
        String(Math.max(0, introduced - 1)),
      )
      void post(
        { type: 'deleteCardState', cardId: graded.id },
        { reload: false },
      )
    } else if (prev) {
      void post(
        {
          type: 'gradeCard',
          cardId: graded.id,
          ease: prev.ease,
          intervalDays: prev.interval_days,
          repetitions: prev.repetitions,
          dueAt: prev.due_at,
        },
        { reload: false },
      )
    }
  }, [introducedKey, lastGrade, post])

  // Keyboard flow: Space reveal, 1-4 grade, u undo.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      )
        return
      if (e.code === 'Space' && card && !revealed) {
        e.preventDefault()
        setRevealed(true)
      } else if (revealed && ['1', '2', '3', '4'].includes(e.key)) {
        grade([0, 3, 4, 5][Number(e.key) - 1])
      } else if (e.key.toLowerCase() === 'u') {
        undo()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [card, grade, revealed, undo])

  const capControl = (
    <label>
      New cards/day{' '}
      <select
        value={newCardsPerDay}
        onChange={(e) => void onNewCardsPerDay(Number(e.target.value))}
      >
        {[5, 10, 20, 40].map((n) => (
          <option key={n} value={n}>{n}</option>
        ))}
        <option value={0}>No cap</option>
      </select>{' '}
      <span className="study-unit-meta">
        (due reviews are never capped; cap applies next session)
      </span>
    </label>
  )

  if (!card)
    return (
      <section className="study-section">
        <h2>Cards</h2>
        <p role="status">
          {doneCount > 0
            ? `Session complete — ${doneCount} graded. `
            : 'Nothing due. '}
          {cards.length} cards in deck
          {queue.newHeldBack > 0
            ? `; ${queue.newHeldBack} new cards held by the daily cap.`
            : '.'}
        </p>
        {syncError && <p role="alert" className="study-alert">{syncError}</p>}
        {lastGrade && (
          <button type="button" onClick={undo}>Undo last grade (u)</button>
        )}{' '}
        <button type="button" onClick={() => void reload()}>
          Refresh queue
        </button>
        <p>{capControl}</p>
      </section>
    )
  return (
    <section className="study-section">
      <h2>
        Cards — {session.length} left this session ({queue.dueReviews}{' '}
        reviews, {queue.newIncluded} new
        {queue.newHeldBack > 0 ? `, ${queue.newHeldBack} new held by cap` : ''})
      </h2>
      <p className="study-card-session-meta" role="status">
        {doneCount}/{total} done · Space reveals, 1–4 grades, u undoes.
      </p>
      <span
        className="study-progress"
        role="progressbar"
        aria-label="Card session progress"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={doneCount}
      >
        <span
          className="study-progress-fill"
          style={{ width: `${total ? (doneCount / total) * 100 : 0}%` }}
        />
      </span>
      {syncError && <p role="alert" className="study-alert">{syncError}</p>}
      <div className="study-flashcard">
        <p className="study-card-front"><strong>{card.front}</strong></p>
        {revealed ? (
          <p className="study-card-back">{card.back}<CitationLine item={card} /></p>
        ) : (
          <button type="button" className="study-primary" onClick={() => setRevealed(true)}>
            Reveal answer (Space)
          </button>
        )}
      </div>
      {revealed && (
        <div className="study-grade-row">
          <button type="button" className="study-grade study-grade-again" onClick={() => grade(0)}>1 Again</button>{' '}
          <button type="button" className="study-grade" onClick={() => grade(3)}>2 Hard</button>{' '}
          <button type="button" className="study-grade" onClick={() => grade(4)}>3 Good</button>{' '}
          <button type="button" className="study-grade study-grade-easy" onClick={() => grade(5)}>4 Easy</button>
        </div>
      )}
      {lastGrade && (
        <p>
          <button type="button" onClick={undo}>Undo last grade (u)</button>
        </p>
      )}
      <p>{capControl}</p>
    </section>
  )
}

interface QuizSession {
  scope: string
  seed: string
  index: number
  picked: number | null
  score: number
  answers: Array<{ questionId: string; picked: number; correct: boolean }>
  finished: boolean
  recorded: boolean
}

function Quiz({
  section,
  units,
  quiz,
  post,
  attempts,
  scope,
  onScopeChange,
}: {
  section: SectionId
  units: StudyUnit[]
  quiz: QuizQuestion[]
  post: (
    p: Record<string, unknown>,
    opts?: { reload?: boolean },
  ) => Promise<boolean>
  attempts: SectionState['quizAttempts']
  scope: string
  onScopeChange: (scope: string) => void
}) {
  const sessionKey = `study-session:${section}:quiz`
  const [seed, setSeed] = useState(() => `${Date.now()}-${Math.random()}`)
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [answers, setAnswers] = useState<QuizSession['answers']>([])
  const [finished, setFinished] = useState(false)
  const [recorded, setRecorded] = useState(false)
  const [recording, setRecording] = useState(false)
  const restoredScopeRef = useRef<string | null>(null)
  const baseQuestions = scope === 'all' ? quiz : quiz.filter((q) => q.unitId === scope)
  const questions = useMemo(
    () => shuffleQuiz(baseQuestions, `${section}:${scope}:${seed}`),
    // baseQuestions identity changes per render; seed+scope define order.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [section, scope, seed, quiz],
  )
  const q = questions[index]
  // Resume an in-progress session for this scope (refresh / tab switch /
  // abandoning mid-quiz saves partial progress locally).
  useEffect(() => {
    if (restoredScopeRef.current === scope) return
    restoredScopeRef.current = scope
    const frame = requestAnimationFrame(() => {
      setIndex(0); setPicked(null); setScore(0); setAnswers([])
      setFinished(false); setRecorded(false)
      setSeed(`${Date.now()}-${Math.random()}`)
      try {
        const raw = window.localStorage.getItem(sessionKey)
        if (!raw) return
        const saved = JSON.parse(raw) as QuizSession
        if (saved.scope !== scope) return
        if (saved.seed) setSeed(saved.seed)
        setIndex(Math.min(saved.index, Math.max(0, baseQuestions.length - 1)))
        setPicked(saved.picked)
        setScore(saved.score)
        setAnswers(saved.answers ?? [])
        setFinished(saved.finished)
        setRecorded(saved.recorded)
      } catch {
        // Corrupt session: start fresh.
      }
    })
    return () => cancelAnimationFrame(frame)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scope, sessionKey])
  useEffect(() => {
    if (restoredScopeRef.current !== scope) return
    const session: QuizSession = {
      scope, seed, index, picked, score, answers, finished, recorded,
    }
    window.localStorage.setItem(sessionKey, JSON.stringify(session))
  }, [scope, seed, index, picked, score, answers, finished, recorded, sessionKey])
  const restart = (nextScope: string) => {
    window.localStorage.removeItem(sessionKey)
    restoredScopeRef.current = null
    if (nextScope === scope) {
      // Same scope retake: fresh shuffle seed, reset in place.
      restoredScopeRef.current = scope
      setSeed(`${Date.now()}-${Math.random()}`)
      setIndex(0); setPicked(null); setScore(0); setAnswers([])
      setFinished(false); setRecorded(false)
    } else {
      onScopeChange(nextScope)
    }
  }
  const lastForScope = attempts.find((a) => a.scope === scope)
  const scopeLabel =
    scope === 'all'
      ? 'All units'
      : (units.find((u) => u.id === scope)?.title ?? scope)
  const missed = answers
    .filter((a) => !a.correct)
    .map((a) => questions.find((item) => item.id === a.questionId))
    .filter((item): item is NonNullable<typeof item> => Boolean(item))
  return (
    <section className="study-section">
      <h2>Quiz — {quiz.length} questions</h2>
      <label className="study-search">
        Scope{' '}
        <select value={scope} onChange={(e) => restart(e.target.value)}>
          <option value="all">All units</option>
          {units.map((u) => <option key={u.id} value={u.id}>{u.title}</option>)}
        </select>
      </label>
      {finished || !q ? (
        <>
          <p className="study-callout" role="status">
            Score {score}/{questions.length} ({scopeLabel}).{' '}
            {lastForScope
              ? `Last recorded for this scope: ${lastForScope.score}/${lastForScope.total}.`
              : attempts[0]
                ? `No recorded attempt for this scope yet (latest overall: ${attempts[0].score}/${attempts[0].total}, scope ${attempts[0].scope}).`
                : 'No recorded attempts yet.'}
          </p>
          {missed.length > 0 ? (
            <>
              <h3>Review missed questions ({missed.length})</h3>
              <ol className="study-queue">
                {missed.map((item) => (
                  <li key={item.id} className="study-queue-item">
                    <strong>{item.question}</strong>
                    <br />
                    Correct: {item.options[item.correct]}. {item.explanation}<CitationLine item={item} />
                  </li>
                ))}
              </ol>
            </>
          ) : (
            answers.length > 0 && <p>Nothing missed. ✓</p>
          )}
          <button type="button" className="study-primary" onClick={() => restart(scope)}>
            Retake (reshuffled)
          </button>
        </>
      ) : (
        <div className="study-quiz">
          <p className="study-quiz-question">
            Question {index + 1}/{questions.length}: <strong>{q.question}</strong>
          </p>
          <div className="study-quiz-options">
            {q.options.map((option, i) => (
              <div key={`${option}-${i}`}>
                <button
                  type="button"
                  className={`study-quiz-option${picked !== null && i === q.correct ? ' study-option-correct' : picked === i ? ' study-option-wrong' : ''}`}
                  disabled={picked !== null}
                  onClick={() => {
                    setPicked(i)
                    const correct = i === q.correct
                    if (correct) setScore((s) => s + 1)
                    setAnswers((prev) => [
                      ...prev.filter((a) => a.questionId !== q.id),
                      { questionId: q.id, picked: i, correct },
                    ])
                  }}
                >
                  {option}
                </button>
              </div>
            ))}
          </div>
          {picked !== null && (
            <>
              <p className={picked === q.correct ? 'study-feedback study-feedback-correct' : 'study-feedback study-feedback-wrong'} role="status">
                {picked === q.correct ? 'Correct.' : 'Not quite.'} {q.explanation}<CitationLine item={q} />
              </p>
              <button
                type="button"
                className="study-primary"
                disabled={recording}
                onClick={async () => {
                  if (index + 1 >= questions.length) {
                    if (!recorded && !recording) {
                      setRecording(true)
                      const okRecord = await post({
                        type: 'recordQuiz', scope, score, total: questions.length,
                      })
                      setRecording(false)
                      if (okRecord) setRecorded(true)
                    }
                    setFinished(true)
                  } else {
                    setIndex(index + 1); setPicked(null)
                  }
                }}
              >
                {index + 1 >= questions.length ? 'Finish' : 'Next'}
              </button>
            </>
          )}
          <p className="study-unit-meta">
            Progress auto-saves locally — leaving mid-quiz resumes here.
          </p>
        </div>
      )}
    </section>
  )
}

/**
 * State loader for standalone problem pages: same fetch/post contract
 * as the section view, without plan/tab chrome.
 */
export function useSectionState(section: AssessmentSection): {
  ctx: SectionContext | null
  error: string
} {
  const [state, setState] = useState<SectionState | null>(null)
  const [signedOut, setSignedOut] = useState(false)
  const [error, setError] = useState('')
  const load = useCallback(async () => {
    try {
      const res = await fetch(`/api/state?section=${section}`)
      if (res.status === 401) {
        setSignedOut(true)
        setState(loadLocalState(section))
        setError('')
        return
      }
      const body = (await res.json()) as SectionState & { error?: string }
      if (!res.ok) throw new Error(body.error ?? `request failed: ${res.status}`)
      setSignedOut(false)
      setState(body as SectionState)
      setError('')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'progress unavailable')
    }
  }, [section])
  useEffect(() => {
    const frame = requestAnimationFrame(() => void load())
    return () => cancelAnimationFrame(frame)
  }, [load])
  const post = useCallback(
    async (
      payload: Record<string, unknown>,
      opts?: { reload?: boolean },
    ) => {
      if (signedOut) {
        setState(applyLocalAction(section, payload))
        return true
      }
      try {
        const res = await fetch('/api/state', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ section, ...payload }),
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
    [load, section, signedOut],
  )
  if (!state) return { ctx: null, error }
  return {
    ctx: { state, post, reload: load, openUnit: () => {} },
    error,
  }
}
