'use client'

import { dedupeSources } from '@/lib/study/source-list'

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import {
  useSectionState,
  type SectionContext,
} from '@/components/Study/StudySection'
import { draftStatusLabel, useDraft } from '@/lib/study/use-draft'
import { diffTokens, sourceHash } from '@/lib/study/judge-diff'
import { codeDraftKind, draftStorageKey } from '@/lib/study/draft-logic'
import { practiceRoute, type StudySection } from '@/lib/study/sections'
import { recordVisit } from '@/lib/study/last-visit'
import { onTabListKeyDown } from '@/components/Study/tablist'
import {
  isJudgeLanguage,
  JUDGE_LANGUAGES,
  type ExercisePublic,
  type JudgeLanguage,
  type StudyUnit,
} from '@/lib/study/types'

/**
 * Shared code-judge practice (P3, Dec 24 2026): exercise list with
 * filters, standalone problem page, and the judged editor detail,
 * parameterized by section. DSA behavior is unchanged (same draft
 * kind, language setting, and localStorage key, all derived from
 * the section id); mixed sections (GPU) compose this list with the
 * rubric list in one Practice tab.
 */

// CodeMirror is heavy; load it only on the problem page, never on
// hub/list/other tabs.
const CodeEditor = dynamic(() => import('@/components/Study/CodeEditor'), {
  ssr: false,
  loading: () => <p className="study-loading">Loading editor…</p>,
})
const ReferenceCode = dynamic(
  () =>
    import('@/components/Study/CodeEditor').then((m) => ({
      default: m.ReferenceCode,
    })),
  { ssr: false },
)

export const JUDGE_TIME_LIMIT_MS = 2000
export const JUDGE_MEMORY_LIMIT_MB = 256

const STARTERS: Record<JudgeLanguage, string> = {
  cpp: '#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    // read stdin, write stdout\n    return 0;\n}\n',
  java: 'import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));\n        // read stdin, write stdout\n    }\n}\n',
  python: 'import sys\n\ndef solve() -> None:\n    data = sys.stdin.read().strip().split()\n    # parse data, print answer\n\nif __name__ == "__main__":\n    solve()\n',
  go: 'package main\n\nimport (\n\t"bufio"\n\t"fmt"\n\t"os"\n)\n\nfunc main() {\n\tin := bufio.NewReader(os.Stdin)\n\t_ = in\n\tfmt.Println()\n}\n',
  javascript:
    "const data = require('fs').readFileSync(0, 'utf8').trim().split(/\\s+/);\n// parse data, console.log(answer)\n",
}

type JudgeMode = 'submit' | 'run' | 'check'

interface FirstFailure {
  index: number
  verdict: string
  stdin: string
  stdinTruncated?: boolean
  expectedStdout: string
  expectedTruncated?: boolean
  actualStdout: string
  actualTruncated?: boolean
}

interface JudgeResult {
  mode: JudgeMode
  // submit
  verdict?: string
  testsPassed?: number
  testsTotal?: number
  results?: Array<{
    index: number
    verdict: string
    runtimeMs: number
    stdoutPreview?: string
    stderrPreview?: string
    exitCode?: number | null
    signal?: string | null
  }>
  firstFailure?: FirstFailure | null
  // run
  status?: string
  stdout?: string
  stderr?: string
  stdoutTruncated?: boolean
  stderrTruncated?: boolean
  exitCode?: number | null
  signal?: string | null
  // check
  ok?: boolean
  compileOutput?: string
  runtimeMs: number
  error?: string
  code?: string
  /** Hash + language of the exact snapshot judged. */
  snapshotHash: string
  snapshotLanguage: JudgeLanguage
  /** Server stored the submission (signed-in only). */
  saved?: boolean
  saveNote?: string
}

export function CodeExerciseList({
  section,
  units,
  exercises,
  ctx,
  heading,
  intro,
}: {
  section: StudySection
  units: StudyUnit[]
  exercises: ExercisePublic[]
  ctx: SectionContext
  /** Custom heading; receives accepted count. Default wording matches DSA. */
  heading?: (solvedCount: number) => ReactNode
  intro?: ReactNode
}) {
  const [query, setQuery] = useState('')
  const [difficulty, setDifficulty] = useState('all')
  const [status, setStatus] = useState('all')
  const filtersRestored = useRef(false)
  useEffect(() => {
    if (filtersRestored.current) return
    filtersRestored.current = true
    try {
      const raw = window.sessionStorage.getItem(`study:practice-filters:${section}`)
      if (!raw) return
      const saved = JSON.parse(raw) as Record<string, unknown>
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time restore from browser storage
      if (typeof saved.query === 'string') setQuery(saved.query)
      if (typeof saved.difficulty === 'string') setDifficulty(saved.difficulty)
      if (typeof saved.status === 'string') setStatus(saved.status)
    } catch { /* corrupt: defaults */ }
  }, [section])
  useEffect(() => {
    if (!filtersRestored.current) return
    try {
      window.sessionStorage.setItem(
        `study:practice-filters:${section}`,
        JSON.stringify({ query, difficulty, status }),
      )
    } catch { /* storage unavailable */ }
  }, [section, query, difficulty, status])
  const solved = new Set(
    ctx.state.submissions
      .filter((s) => s.verdict === 'accepted')
      .map((s) => s.exercise_id),
  )
  const attempted = new Set(ctx.state.submissions.map((s) => s.exercise_id))
  const matches = (e: ExercisePublic) => {
    if (difficulty !== 'all' && e.difficulty !== difficulty) return false
    if (status === 'accepted' && !solved.has(e.id)) return false
    if (status === 'attempted' && (!attempted.has(e.id) || solved.has(e.id)))
      return false
    if (status === 'todo' && attempted.has(e.id)) return false
    if (query) {
      const unit = units.find((u) => u.id === e.unitId)
      const haystack = `${e.title} ${unit?.title ?? ''}`.toLowerCase()
      if (!haystack.includes(query.toLowerCase())) return false
    }
    return true
  }
  const visible = exercises.filter(matches)
  return (
    <section className="study-section">
      {heading ? (
        heading(solved.size)
      ) : (
        <h2>
          Practice — {exercises.length} judged exercises ({solved.size} accepted)
        </h2>
      )}
      {intro ?? (
        <p>
          Original stdin/stdout problems. Submit a whole program; hidden
          tests run in an isolated judge container (no network,{' '}
          {JUDGE_TIME_LIMIT_MS / 1000}s / {JUDGE_MEMORY_LIMIT_MB} MB per test).
          {ctx.signedOut
            ? 'Signed out, verdicts and submissions are stored in this browser only and merge into your account when you sign in and confirm. '
            : 'Verdicts and submissions are stored per user. '}
          Run and Check do not store anything.
        </p>
      )}
      <div className="study-practice-filters">
        <label>
          Search{' '}
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="title or unit"
          />
        </label>
        <label>
          Difficulty{' '}
          <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
            <option value="all">All</option>
            <option value="Warm-up">Warm-up</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </label>
        <label>
          Status{' '}
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="all">All</option>
            <option value="todo">Not attempted</option>
            <option value="attempted">Attempted</option>
            <option value="accepted">Accepted</option>
          </select>
        </label>
        <span role="status">{visible.length} shown</span>
      </div>
      {visible.length === 0 && <p>No exercises match those filters.</p>}
      {units.map((unit) => {
        const list = visible.filter((e) => e.unitId === unit.id)
        if (list.length === 0) return null
        return (
          <div key={unit.id} className="study-practice-group">
            <h3>{unit.title}</h3>
            <ul className="study-practice-list">
              {list.map((e) => (
                <li key={e.id} className="study-practice-item">
                  <span aria-hidden="true" className="study-status-glyph">
                    {solved.has(e.id) ? '✓' : attempted.has(e.id) ? '◐' : '○'}
                  </span>{' '}
                  <Link
                    className="study-unit-link"
                    href={practiceRoute(section, e.id)}
                  >
                    {e.title}
                  </Link>{' '}
                  ({e.difficulty})
                  {solved.has(e.id) ? ' · accepted' : attempted.has(e.id) ? ' · attempted' : ''}
                </li>
              ))}
            </ul>
          </div>
        )
      })}
    </section>
  )
}

/** Standalone per-problem page body (/<section>/practice/[exerciseId]). */
export function CodeProblemPage({
  section,
  exercises,
  exerciseId,
  backHref,
  backLabel = '← All exercises',
}: {
  section: StudySection
  exercises: ExercisePublic[]
  exerciseId: string
  backHref: string
  backLabel?: string
}) {
  const { ctx, error } = useSectionState(section)
  const exercise = exercises.find((e) => e.id === exerciseId)
  const visitTitle = exercise?.title
  useEffect(() => {
    if (visitTitle)
      recordVisit({ section, tab: 'practice', item: exerciseId, title: visitTitle })
  }, [section, exerciseId, visitTitle])
  if (!exercise) return null
  const at = exercises.indexOf(exercise)
  const prev = exercises[at - 1]
  const next = exercises[at + 1]
  return (
    <div className="study-study">
      <nav className="study-problem-nav" aria-label="Problem navigation">
        <Link href={backHref}>{backLabel}</Link>
        <span>
          {prev && (
            <Link href={practiceRoute(section, prev.id)}>← {prev.title}</Link>
          )}{' '}
          {next && (
            <Link href={practiceRoute(section, next.id)}>{next.title} →</Link>
          )}
        </span>
      </nav>
      {error && !ctx ? (
        <p role="alert" className="study-alert">Progress unavailable: {error}</p>
      ) : !ctx ? (
        <p className="study-loading">Loading your study progress…</p>
      ) : (
        <ExerciseDetail key={exercise.id} section={section} exercise={exercise} ctx={ctx} />
      )}
    </div>
  )
}

/** A `?language=` deep link must not override a later switch on
 * refresh: keep the URL aligned with the selection. */
function alignLanguageParam(language: JudgeLanguage) {
  const url = new URL(window.location.href)
  if (!url.searchParams.has('language')) return
  url.searchParams.set('language', language)
  window.history.replaceState(null, '', url)
}

interface CodeDraft {
  source: string
  /** Custom Run stdin, persisted with the draft (F-12). */
  customStdin?: string
  hintsRevealed?: number
  /** Submissions on record when the first hint was revealed. */
  hintAttempts?: number
}

interface SubmissionDetailView {
  id: number
  exercise_id: string
  language: string
  source: string
  sourceTruncated?: boolean
  verdict: string
  tests_passed: number
  tests_total: number
  runtime_ms: number
  created_at: string
  detail: {
    results: Array<Record<string, unknown>>
    firstFailure: Record<string, unknown> | null
    compileOutput: string
  }
}

function ExerciseDetail({
  section,
  exercise,
  ctx,
}: {
  section: StudySection
  exercise: ExercisePublic
  ctx: SectionContext
}) {
  const savedLanguage = ctx.state.settings[`${section}.language`]
  const [language, setLanguage] = useState<JudgeLanguage>(() => {
    if (typeof window !== 'undefined') {
      const fromUrl = new URLSearchParams(window.location.search).get('language')
      if (isJudgeLanguage(fromUrl)) return fromUrl
      const local = window.localStorage.getItem(`study:${section}-language`)
      if (isJudgeLanguage(local)) return local
    }
    return isJudgeLanguage(savedLanguage) ? savedLanguage : 'cpp'
  })
  const draft = useDraft<CodeDraft>({
    kind: codeDraftKind(section),
    itemId: exercise.id,
    language,
    initial: { source: STARTERS[language], hintsRevealed: 0 },
  })
  const source = draft.value.source ?? STARTERS[language]
  const hintsRevealed = Math.min(
    draft.value.hintsRevealed ?? 0,
    exercise.hints.length,
  )
  const setSource = useCallback(
    (next: string) =>
      draft.setValue((prev) => ({ ...prev, source: next })),
    // draft.setValue is stable per key; draft object identity is not.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [draft.setValue],
  )
  const headingRef = useRef<HTMLElement>(null)
  useEffect(() => {
    headingRef.current?.focus()
  }, [])
  const history = ctx.state.submissions.filter(
    (s) => s.exercise_id === exercise.id,
  )

  const [busyMode, setBusyMode] = useState<JudgeMode | null>(null)
  const [busyStartedAt, setBusyStartedAt] = useState(0)
  const [tick, setTick] = useState(0)
  const elapsedSec = busyStartedAt ? Math.max(0, Math.floor((tick - busyStartedAt) / 1000)) : 0
  const [result, setResult] = useState<JudgeResult | null>(null)
  const [lastAction, setLastAction] = useState<JudgeMode | null>(null)
  const abortRef = useRef<AbortController | null>(null)
  const stdin = draft.value.customStdin ?? exercise.sampleInput
  const setCustomStdin = (next: string) =>
    draft.setValue((prev) => ({ ...prev, customStdin: next }))
  const [reference, setReference] = useState<{
    python: string
    cpp: string
    note: string
  } | null>(null)
  const [referenceTab, setReferenceTab] = useState<'python' | 'cpp'>('python')
  const [referenceError, setReferenceError] = useState('')
  const [confirmReference, setConfirmReference] = useState(false)
  const [copied, setCopied] = useState(false)
  const [submissionDetail, setSubmissionDetail] = useState<SubmissionDetailView | null>(null)
  const [detailError, setDetailError] = useState('')
  const [detailLoadingId, setDetailLoadingId] = useState<number | null>(null)
  const [confirmRestore, setConfirmRestore] = useState(false)
  const [copiedDetail, setCopiedDetail] = useState(false)
  const [fontSize, setFontSize] = useState(() => {
    if (typeof window === 'undefined') return 15
    const saved = Number(window.localStorage.getItem('study:editor-font'))
    return saved >= 12 && saved <= 22 ? saved : 15
  })
  const [fullscreen, setFullscreen] = useState(false)
  const busy = busyMode !== null

  useEffect(() => {
    if (!busy) return
    const timer = setInterval(() => setTick(Date.now()), 250)
    return () => clearInterval(timer)
  }, [busy])

  useEffect(() => {
    if (!fullscreen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFullscreen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [fullscreen])

  const runJudge = useCallback(
    async (mode: JudgeMode) => {
      if (abortRef.current) return
      const snapshot = source
      const snapshotLanguage = language
      const controller = new AbortController()
      abortRef.current = controller
      setBusyMode(mode)
      setBusyStartedAt(Date.now())
      setTick(Date.now())
      setLastAction(mode)
      setResult(null)
      try {
        const res = await fetch('/api/judge', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            mode,
            section,
            exerciseId: exercise.id,
            language: snapshotLanguage,
            source: snapshot,
            ...(mode === 'run' ? { stdin } : {}),
          }),
          signal: controller.signal,
        })
        const body = (await res.json().catch(() => ({}))) as Partial<JudgeResult>
        setResult({
          ...body,
          mode,
          runtimeMs: body.runtimeMs ?? 0,
          snapshotHash: sourceHash(snapshot),
          snapshotLanguage,
          error: res.ok
            ? body.error
            : (body.error ?? `judge request failed: ${res.status}`),
        })
        if (res.ok && mode === 'submit') {
          if (ctx.signedOut && body.verdict) {
            // Judge stores nothing signed out; record the verdict
            // (with source/detail) in this browser (F-14).
            await ctx.post({
              type: 'recordSubmission',
              exerciseId: exercise.id,
              language: snapshotLanguage,
              verdict: body.verdict,
              testsPassed: body.testsPassed ?? 0,
              testsTotal: body.testsTotal ?? 0,
              runtimeMs: body.runtimeMs ?? 0,
              source: snapshot,
              detail: {
                results: body.results ?? [],
                firstFailure: body.firstFailure ?? null,
                compileOutput: body.compileOutput ?? '',
              },
            })
          } else {
            await ctx.reload()
          }
        }
      } catch (err) {
        const cancelled =
          err instanceof Error && err.name === 'AbortError'
        setResult({
          mode,
          verdict: 'judge-error',
          status: 'judge-error',
          ok: false,
          runtimeMs: 0,
          snapshotHash: sourceHash(snapshot),
          snapshotLanguage,
          code: cancelled ? 'cancelled' : 'judge-unreachable',
          error: cancelled
            ? 'Cancelled. Nothing was stored.'
            : 'Judge unreachable (network error). Retry.',
        })
      } finally {
        abortRef.current = null
        setBusyMode(null)
      }
    },
    // ctx.reload identity changes per render; exercise/stdin/source are inputs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [exercise.id, language, source, stdin, ctx.signedOut],
  )

  const revealHint = () => {
    draft.setValue((prev) => ({
      ...prev,
      hintsRevealed: Math.min((prev.hintsRevealed ?? 0) + 1, exercise.hints.length),
      hintAttempts: prev.hintAttempts ?? history.length,
    }))
  }

  const revealReference = async () => {
    setConfirmReference(false)
    if (language === 'cpp') setReferenceTab('cpp')
    const res = await fetch(
      `/api/judge?section=${section}&exerciseId=${encodeURIComponent(exercise.id)}`,
    )
    const body = (await res.json().catch(() => ({}))) as {
      referencePython?: string
      referenceCpp?: string
      complexityNote?: string
      error?: string
    }
    if (!res.ok) {
      setReferenceError(body.error ?? `request failed: ${res.status}`)
      return
    }
    setReference({
      python: body.referencePython ?? '',
      cpp: body.referenceCpp ?? '',
      note: body.complexityNote ?? '',
    })
  }

  const copyReference = async () => {
    if (!reference) return
    try {
      await navigator.clipboard.writeText(reference[referenceTab])
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const openSubmission = async (id: number) => {
    if (submissionDetail?.id === id) {
      setSubmissionDetail(null)
      return
    }
    const localRow = history.find((row) => row.id === id)
    if (localRow && (id < 0 || ctx.signedOut)) {
      // Signed-out history renders from the local record; there is
      // no server row to fetch (negative local id).
      setSubmissionDetail({
        id: localRow.id,
        exercise_id: localRow.exercise_id,
        language: localRow.language,
        source: localRow.source ?? '',
        verdict: localRow.verdict,
        tests_passed: localRow.tests_passed,
        tests_total: localRow.tests_total,
        runtime_ms: localRow.runtime_ms,
        created_at: localRow.created_at,
        detail: localRow.detail ?? {
          results: [],
          firstFailure: null,
          compileOutput: '',
        },
      })
      return
    }
    setDetailLoadingId(id)
    setDetailError('')
    setConfirmRestore(false)
    try {
      const res = await fetch(`/api/history?type=submission&id=${id}&section=${section}`)
      const body = (await res.json().catch(() => ({}))) as {
        submission?: SubmissionDetailView
        error?: string
      }
      if (!res.ok || !body.submission) {
        setDetailError(body.error ?? `request failed: ${res.status}`)
        return
      }
      setSubmissionDetail(body.submission)
    } catch {
      setDetailError('Could not load that submission. Retry.')
    } finally {
      setDetailLoadingId(null)
    }
  }

  const restoreSubmission = () => {
    if (!submissionDetail) return
    const detailLanguage = isJudgeLanguage(submissionDetail.language)
      ? submissionDetail.language
      : language
    setConfirmRestore(false)
    if (detailLanguage === language) {
      draft.setValue((prev) => ({ ...prev, source: submissionDetail.source }))
      return
    }
    // Cross-language: write that language's draft record first so the
    // draft hook hydrates it on switch, and sync it to D1.
    const record = {
      payload: { source: submissionDetail.source, hintsRevealed: hintsRevealed },
      updatedAt: new Date().toISOString(),
    }
    try {
      window.localStorage.setItem(
        draftStorageKey(codeDraftKind(section), exercise.id, detailLanguage),
        JSON.stringify(record),
      )
    } catch {
      // D1 sync below still runs.
    }
    // No direct POST: the draft hook syncs a newer local draft on
    // hydration when signed in, and never POSTs signed out (F-13).
    setLanguage(detailLanguage)
    window.localStorage.setItem(`study:${section}-language`, detailLanguage)
    alignLanguageParam(detailLanguage)
  }

  const copyDetail = async () => {
    if (!submissionDetail) return
    try {
      await navigator.clipboard.writeText(submissionDetail.source)
      setCopiedDetail(true)
      setTimeout(() => setCopiedDetail(false), 2000)
    } catch {
      setCopiedDetail(false)
    }
  }

  const changeFont = (delta: number) => {
    setFontSize((prev) => {
      const next = Math.min(22, Math.max(12, prev + delta))
      window.localStorage.setItem('study:editor-font', String(next))
      return next
    })
  }

  return (
    <article className="study-practice-detail" ref={headingRef} tabIndex={-1} aria-label={exercise.title}>
      {/* Page H1 (StudyGate) carries the item title (F-67). */}
      <p className="study-unit-meta">
        {exercise.difficulty} · limits {JUDGE_TIME_LIMIT_MS / 1000}s /{' '}
        {JUDGE_MEMORY_LIMIT_MB} MB per test ·{' '}
        <span role="status">{draftStatusLabel(draft.status)}</span>
        {hintsRevealed > 0 &&
          ` · ${hintsRevealed} hint${hintsRevealed > 1 ? 's' : ''} revealed` +
            (draft.value.hintAttempts !== undefined
              ? ` (after ${draft.value.hintAttempts} submission${draft.value.hintAttempts === 1 ? '' : 's'})`
              : '')}
      </p>
      {ctx.signedOut && (
        <p className="study-callout">
          You are signed out — Run, Check, and Submit all work, and
          verdicts are kept in this browser only.{' '}
          <Link
            href={`/sign-in?next=${encodeURIComponent(
              typeof window === 'undefined'
                ? practiceRoute(section, exercise.id)
                : `${practiceRoute(section, exercise.id)}${window.location.search}`,
            )}`}
          >
            Sign in
          </Link>{' '}
          to sync them to your account.
        </p>
      )}
      <p>{exercise.statement}</p>
      <p><strong>Input:</strong> {exercise.inputFormat}</p>
      <p><strong>Output:</strong> {exercise.outputFormat}</p>
      <h2>Constraints</h2>
      <ul>{exercise.constraints.map((c) => <li key={c}>{c}</li>)}</ul>
      <div className="study-sample-grid">
        <div>
          <h2>Sample input</h2>
          <pre className="study-code-block">{exercise.sampleInput}</pre>
        </div>
        <div>
          <h2>Sample output</h2>
          <pre className="study-code-block">{exercise.sampleOutput}</pre>
        </div>
      </div>
      {exercise.hints.length > 0 && (
        <div className="study-hints">
          {exercise.hints.slice(0, hintsRevealed).map((h, i) => (
            <p key={h} className="study-callout">Hint {i + 1}: {h}</p>
          ))}
          {hintsRevealed < exercise.hints.length && (
            <button type="button" onClick={revealHint}>
              Reveal hint {hintsRevealed + 1}/{exercise.hints.length}
            </button>
          )}
        </div>
      )}
      <div className={fullscreen ? 'study-editor-shell study-editor-fullscreen' : 'study-editor-shell'}>
        <div className="study-editor-toolbar">
          <label>
            Language{' '}
            <select
              value={language}
              disabled={busy}
              onChange={(e) => {
                const next = e.target.value as JudgeLanguage
                // Drafts are per language: switching loads that
                // language's draft (or its starter), never carries code.
                setLanguage(next)
                window.localStorage.setItem(`study:${section}-language`, next)
                alignLanguageParam(next)
                void ctx.post({
                  type: 'setSetting',
                  key: `${section}.language`,
                  value: next,
                })
              }}
            >
              {JUDGE_LANGUAGES.map((l) => (
                <option key={l.id} value={l.id}>{l.label}</option>
              ))}
            </select>
          </label>
          <span className="study-editor-tools">
            <button type="button" onClick={() => changeFont(-1)} aria-label="Decrease editor font size">A−</button>
            <span aria-label={`Editor font size ${fontSize} pixels`}>{fontSize}px</span>
            <button type="button" onClick={() => changeFont(1)} aria-label="Increase editor font size">A+</button>
            <button
              type="button"
              onClick={() => setFullscreen((f) => !f)}
              aria-pressed={fullscreen}
            >
              {fullscreen ? 'Exit fullscreen' : 'Fullscreen'}
            </button>
          </span>
        </div>
        <p className="study-editor-label" id={`editor-label-${exercise.id}`}>
          Solution (whole program, stdin → stdout) · Ctrl/⌘+Enter submit ·
          Ctrl/⌘+&apos; run · Esc leaves editor
        </p>
        <div className="study-editor-resize">
          <CodeEditor
            language={language}
            value={source}
            onChange={setSource}
            readOnly={busy}
            fontSize={fontSize}
            onSubmit={() => void runJudge('submit')}
            onRun={() => void runJudge('run')}
            ariaLabel={`Solution editor, ${language}`}
          />
        </div>
        <label className="study-run-stdin">
          Run stdin (defaults to sample input){' '}
          <textarea
            value={stdin}
            rows={3}
            spellCheck={false}
            disabled={busy}
            onChange={(e) => setCustomStdin(e.target.value)}
          />
        </label>
        <div className="study-unit-controls study-judge-actions">
          <button
            type="button"
            disabled={busy}
            onClick={() => void runJudge('run')}
          >
            Run
          </button>{' '}
          <button
            type="button"
            disabled={busy}
            onClick={() => void runJudge('check')}
          >
            Check compile
          </button>{' '}
          <button
            type="button"
            className="study-primary"
            disabled={busy}
            onClick={() => void runJudge('submit')}
          >
            Submit to judge
          </button>
          {!reference && !confirmReference && (
            <>
              {' '}
              <button type="button" onClick={() => setConfirmReference(true)}>
                Reveal reference solution (Python / C++ only)
              </button>
            </>
          )}
        </div>
        {confirmReference && (
          <p className="study-callout" role="alertdialog" aria-label="Confirm reference reveal">
            Reveal the reference solution? Try hints and another attempt
            first if you want the practice value. References exist in
            Python and C++ only
            {language === 'python' || language === 'cpp'
              ? ''
              : ' — there is none for your selected language'}
            .{' '}
            <button type="button" onClick={() => void revealReference()}>
              Yes, reveal
            </button>{' '}
            <button type="button" onClick={() => setConfirmReference(false)}>
              Keep trying
            </button>
          </p>
        )}
        {busy && (
          <div className="study-judge-wait" role="status">
            <p>
              {busyMode === 'submit'
                ? 'Judging against hidden tests'
                : busyMode === 'run'
                  ? 'Running your program'
                  : 'Compiling'}
              … {elapsedSec}s elapsed. Editor locked so the verdict
              matches the submitted snapshot ({sourceHash(source)}).
              {elapsedSec >= 3 &&
                ' First request after idle cold-starts the judge container; this can take up to a minute.'}
            </p>
            <button
              type="button"
              onClick={() => abortRef.current?.abort()}
            >
              Cancel
            </button>
          </div>
        )}
        {result && !busy && (
          <JudgeResultView
            autoFocus
            result={result}
            onRetry={
              result.error && lastAction
                ? () => void runJudge(lastAction)
                : undefined
            }
          />
        )}
      </div>
      {referenceError && <p role="alert" className="study-alert">{referenceError}</p>}
      {reference && (
        <div className="study-reference-solution">
          <h2>Reference solution</h2>
          <p className="study-unit-meta">
            Available in Python and C++ only.
          </p>
          {reference.note && <p>{reference.note}</p>}
          <div className="study-unit-controls" role="tablist" aria-label="Reference language" onKeyDown={onTabListKeyDown}>
            {(['python', 'cpp'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={referenceTab === tab}
                tabIndex={referenceTab === tab ? 0 : -1}
                className={referenceTab === tab ? 'study-primary' : undefined}
                onClick={() => setReferenceTab(tab)}
              >
                {tab === 'python' ? 'Python' : 'C++'}
              </button>
            ))}{' '}
            <button type="button" onClick={() => void copyReference()}>
              {copied ? 'Copied ✓' : 'Copy'}
            </button>
          </div>
          <ReferenceCode language={referenceTab} code={reference[referenceTab]} />
        </div>
      )}
      {history.length === 0 ? (
        <div className="study-history">
          <h2>Your submissions</h2>
          <p>No submissions yet for this exercise.</p>
        </div>
      ) : (
        <div className="study-history">
          <h2>Your submissions</h2>
          <ul className="study-history-list">
            {history.slice(0, 20).map((s) => (
              <li key={s.id}>
                <button
                  type="button"
                  className="study-history-item"
                  aria-expanded={submissionDetail?.id === s.id}
                  onClick={() => void openSubmission(s.id)}
                >
                  <span aria-hidden="true">{s.verdict === 'accepted' ? '✓' : '✗'}</span>{' '}
                  {s.created_at.slice(0, 16).replace('T', ' ')} · {s.language} ·{' '}
                  {s.verdict} · {s.tests_passed}/{s.tests_total} · {s.runtime_ms} ms
                  {detailLoadingId === s.id ? ' · loading…' : ''}
                </button>
              </li>
            ))}
          </ul>
          {detailError && <p role="alert" className="study-alert">{detailError}</p>}
          {submissionDetail && (
            <div className="study-history-detail">
              <h3>
                Submission {submissionDetail.created_at.slice(0, 16).replace('T', ' ')}{' '}
                · {submissionDetail.language} · {submissionDetail.verdict} ·{' '}
                {submissionDetail.tests_passed}/{submissionDetail.tests_total} ·{' '}
                {submissionDetail.runtime_ms} ms
              </h3>
              <div className="study-unit-controls">
                <button type="button" onClick={() => void copyDetail()}>
                  {copiedDetail ? 'Copied ✓' : 'Copy source'}
                </button>{' '}
                {!confirmRestore ? (
                  <button
                    type="button"
                    onClick={() => {
                      const differs =
                        submissionDetail.source !== source &&
                        source.trim() !== STARTERS[language].trim()
                      if (differs || submissionDetail.language !== language) {
                        setConfirmRestore(true)
                      } else {
                        restoreSubmission()
                      }
                    }}
                  >
                    Restore to editor
                  </button>
                ) : (
                  <span role="alertdialog" aria-label="Confirm restore">
                    Replace the current {language} draft
                    {submissionDetail.language !== language
                      ? ` and switch to ${submissionDetail.language}`
                      : ''}
                    ?{' '}
                    <button type="button" className="study-primary" onClick={restoreSubmission}>
                      Yes, restore
                    </button>{' '}
                    <button type="button" onClick={() => setConfirmRestore(false)}>
                      Keep current draft
                    </button>
                  </span>
                )}
              </div>
              {submissionDetail.sourceTruncated && (
                <p className="study-notice">Source truncated for display.</p>
              )}
              <ReferenceCode
                language={
                  isJudgeLanguage(submissionDetail.language)
                    ? submissionDetail.language
                    : 'cpp'
                }
                code={submissionDetail.source}
              />
              <JudgeResultView
                result={{
                  mode: 'submit',
                  verdict: submissionDetail.verdict,
                  testsPassed: submissionDetail.tests_passed,
                  testsTotal: submissionDetail.tests_total,
                  runtimeMs: submissionDetail.runtime_ms,
                  compileOutput: submissionDetail.detail.compileOutput || undefined,
                  results: submissionDetail.detail.results as JudgeResult['results'],
                  firstFailure: submissionDetail.detail.firstFailure as FirstFailure | null,
                  snapshotHash: sourceHash(submissionDetail.source),
                  snapshotLanguage: isJudgeLanguage(submissionDetail.language)
                    ? submissionDetail.language
                    : language,
                }}
              />
            </div>
          )}
        </div>
      )}
      <h2>Sources</h2>
      <ul>
        {dedupeSources(exercise.sources).map((s) => (
          <li key={`${s.url}-${s.title}`}>
            <a href={s.url} target="_blank" rel="noreferrer">{s.title}</a> ({s.kind})
          </li>
        ))}
      </ul>
    </article>
  )
}

function DiffTokens({ text, changed }: { text: string; changed: boolean }) {
  return (
    <span className={changed ? 'study-diff-changed' : undefined}>{text} </span>
  )
}

function JudgeResultView({
  result,
  onRetry,
  autoFocus = false,
}: {
  result: JudgeResult
  onRetry?: () => void
  autoFocus?: boolean
}) {
  const verdictRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (autoFocus) verdictRef.current?.focus()
  }, [autoFocus, result])
  const snapshot = `snapshot ${result.snapshotHash} · ${result.snapshotLanguage}`
  if (result.error) {
    return (
      <div role="status" className="study-verdict study-verdict-failed">
        <p>
          <strong>
            ✗ {result.code === 'empty-source' ? 'Empty source' : (result.code ?? 'judge-error')}
          </strong>{' '}
          — {snapshot}
        </p>
        <p>{result.error}</p>
        {onRetry && result.code !== 'cancelled' && result.code !== 'empty-source' && (
          <button type="button" onClick={onRetry}>Retry</button>
        )}
      </div>
    )
  }
  if (result.mode === 'check') {
    return (
      <div
        role="status"
        className={`study-verdict ${result.ok ? 'study-verdict-accepted' : 'study-verdict-failed'}`}
      >
        <p>
          <strong>{result.ok ? '✓ Compiles' : '✗ Compile error'}</strong> —{' '}
          {result.runtimeMs} ms · {snapshot}
        </p>
        {result.compileOutput && (
          <pre className="study-code-block">{result.compileOutput}</pre>
        )}
      </div>
    )
  }
  if (result.mode === 'run') {
    const ok = result.status === 'ok'
    return (
      <div
        role="status"
        className={`study-verdict ${ok ? 'study-verdict-accepted' : 'study-verdict-failed'}`}
      >
        <p>
          <strong>{ok ? '✓ Ran' : `✗ ${result.status}`}</strong> —{' '}
          {result.runtimeMs} ms · exit {result.exitCode ?? '—'}
          {result.signal ? ` · signal ${result.signal}` : ''} · {snapshot}
        </p>
        {result.compileOutput && (
          <>
            <h3>Compiler diagnostics</h3>
            <pre className="study-code-block">{result.compileOutput}</pre>
          </>
        )}
        <h3>stdout{result.stdoutTruncated ? ' (truncated)' : ''}</h3>
        <pre className="study-code-block">{result.stdout || '(empty)'}</pre>
        {result.stderr && (
          <>
            <h3>stderr{result.stderrTruncated ? ' (truncated)' : ''}</h3>
            <pre className="study-code-block">{result.stderr}</pre>
          </>
        )}
      </div>
    )
  }
  const accepted = result.verdict === 'accepted'
  const failure = result.firstFailure
  const diff = failure
    ? diffTokens(failure.expectedStdout, failure.actualStdout)
    : null
  return (
    <div
      ref={verdictRef}
      tabIndex={-1}
      role="status"
      className={`study-verdict ${accepted ? 'study-verdict-accepted' : 'study-verdict-failed'}`}
    >
      <p>
        <strong>{accepted ? '✓ Accepted' : `✗ ${result.verdict}`}</strong> —{' '}
        {result.testsPassed}/{result.testsTotal} tests · {result.runtimeMs} ms
        {' · '}{snapshot}
      </p>
      {result.compileOutput && (
        <>
          <h3>Compiler diagnostics</h3>
          <pre className="study-code-block">{result.compileOutput}</pre>
        </>
      )}
      {failure && diff && (
        <div className="study-first-failure">
          <h3>
            First failing test (#{failure.index + 1}) — disclosed for
            debugging; remaining tests stay hidden
          </h3>
          <p>Input{failure.stdinTruncated ? ' (truncated)' : ''}</p>
          <pre className="study-code-block">{failure.stdin || '(empty)'}</pre>
          <div className="study-sample-grid">
            <div>
              <p>Expected{failure.expectedTruncated ? ' (truncated)' : ''}</p>
              <pre className="study-code-block study-diff-block">
                {diff.expected.map((t, i) => (
                  <DiffTokens key={i} text={t.text} changed={t.changed} />
                ))}
                {diff.expected.length === 0 && '(empty)'}
              </pre>
            </div>
            <div>
              <p>Your output{failure.actualTruncated ? ' (truncated)' : ''}</p>
              <pre className="study-code-block study-diff-block">
                {diff.actual.map((t, i) => (
                  <DiffTokens key={i} text={t.text} changed={t.changed} />
                ))}
                {diff.actual.length === 0 && '(empty)'}
              </pre>
            </div>
          </div>
          <p className="study-diff-note">
            Highlighted tokens differ (comparison is whitespace-insensitive).
            {diff.capped && ' Diff capped for large output.'}
          </p>
        </div>
      )}
      {result.results && result.results.length > 0 && (
        <ul className="study-verdict-tests">
          {result.results.map((r) => (
            <li key={r.index}>
              Test {r.index + 1}: {r.verdict} · {r.runtimeMs} ms
              {r.exitCode !== undefined && r.exitCode !== null && r.verdict !== 'accepted'
                ? ` · exit ${r.exitCode}`
                : ''}
              {r.signal ? ` · signal ${r.signal}` : ''}
              {r.verdict !== 'accepted' && r.stdoutPreview
                ? ` · stdout: ${r.stdoutPreview}`
                : ''}
              {r.stderrPreview ? ` · stderr: ${r.stderrPreview}` : ''}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

