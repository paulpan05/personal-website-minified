'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import StudySection, {
  useSectionState,
  type SectionContext,
} from '@/components/Study/StudySection'
import { draftStatusLabel, useDraft } from '@/lib/study/use-draft'
import { diffTokens, sourceHash } from '@/lib/study/judge-diff'
import { codeDraftKind, draftStorageKey } from '@/lib/study/draft-logic'
import { practiceRoute } from '@/lib/study/sections'
const Visualizer = dynamic(() => import('@/components/Study/Visualizer'), {
  ssr: false,
  loading: () => <p className="study-loading">Loading visualizer…</p>,
})
import { VISUALIZERS } from '@/lib/dsa/visualizer/traces'
import {
  DSA_EXERCISES,
  DSA_FLASHCARDS,
  DSA_QUIZ,
  DSA_UNITS,
} from '@/lib/dsa/content'
import {
  isJudgeLanguage,
  JUDGE_LANGUAGES,
  type DsaExercisePublic,
  type JudgeLanguage,
} from '@/lib/study/types'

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

const SECTION = 'dsa' as const

export const JUDGE_TIME_LIMIT_MS = 2000
export const JUDGE_MEMORY_LIMIT_MB = 256

export default function DsaSection() {
  return (
    <StudySection
      section={SECTION}
      units={DSA_UNITS}
      cards={DSA_FLASHCARDS}
      quiz={DSA_QUIZ}
      learnIntro={
        <p>
          Assigned reading from vetted materials only: CLRS and Sedgewick
          &amp; Wayne by chapter/section, MIT 6.006/6.046 course materials,
          and canonical papers. Textbook text is assigned, not reproduced.{' '}
          Standard-library depth lives in the{' '}
          <Link href="/library">Language Library</Link> (per-language
          videos + reference tables).
        </p>
      }
      todayPracticeNote="Solve judged exercises from the current unit; hidden tests run server-side in the judge container."
      nextPractice={(state) => {
        const accepted = new Set(
          state.submissions.filter((x) => x.verdict === 'accepted').map((x) => x.exercise_id),
        )
        const next = DSA_EXERCISES.find((e) => !accepted.has(e.id))
        return next
          ? { label: `Next exercise: ${next.title}`, href: practiceRoute(SECTION, next.id) }
          : null
      }}
      practiceTab={{
        id: 'practice',
        label: 'Practice',
        render: (ctx) => <Exercises ctx={ctx} />,
      }}
      extraTabs={[
        {
          id: 'visualize',
          label: 'Visualize',
          render: () => (
            <>
              <h2>Visualize — traces and GPU scale</h2>
              <p>
                Learn mode steps through each algorithm with its invariant
                and counters. Scale mode runs parallel algorithms on your
                GPU via WebGPU, verified against a CPU reference.
              </p>
              <Visualizer />
            </>
          ),
        },
        { id: 'reference', label: 'Reference', render: () => <Reference /> },
      ]}
      unitLinks={Object.fromEntries(
        DSA_UNITS.map((u) => [
          u.id,
          VISUALIZERS.filter((v) => v.unitId === u.id).map((v) => ({
            label: `Visualize: ${v.title}`,
            href: `/dsa?tab=visualize&mode=learn&algo=${v.id}`,
          })),
        ]).filter(([, links]) => (links as unknown[]).length > 0),
      )}
      footerNote="Exercises are original problems; statements, hidden tests, and reference solutions were authored for this site and trace to the cited vetted sources. No interview-site problem statements are reproduced."
    />
  )
}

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
}

function Exercises({ ctx }: { ctx: SectionContext }) {
  const [query, setQuery] = useState('')
  const [difficulty, setDifficulty] = useState('all')
  const [status, setStatus] = useState('all')
  const solved = new Set(
    ctx.state.submissions
      .filter((s) => s.verdict === 'accepted')
      .map((s) => s.exercise_id),
  )
  const attempted = new Set(ctx.state.submissions.map((s) => s.exercise_id))
  const matches = (e: DsaExercisePublic) => {
    if (difficulty !== 'all' && e.difficulty !== difficulty) return false
    if (status === 'accepted' && !solved.has(e.id)) return false
    if (status === 'attempted' && (!attempted.has(e.id) || solved.has(e.id)))
      return false
    if (status === 'todo' && attempted.has(e.id)) return false
    if (query) {
      const unit = DSA_UNITS.find((u) => u.id === e.unitId)
      const haystack = `${e.title} ${unit?.title ?? ''}`.toLowerCase()
      if (!haystack.includes(query.toLowerCase())) return false
    }
    return true
  }
  const visible = DSA_EXERCISES.filter(matches)
  return (
    <section className="study-section">
      <h2>
        Practice — {DSA_EXERCISES.length} judged exercises ({solved.size} accepted)
      </h2>
      <p>
        Original stdin/stdout problems. Submit a whole program; hidden
        tests run in an isolated judge container (no network,{' '}
        {JUDGE_TIME_LIMIT_MS / 1000}s / {JUDGE_MEMORY_LIMIT_MB} MB per test).
        Verdicts and submissions are stored per user. Run and Check do not
        store anything.
      </p>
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
      {DSA_UNITS.map((unit) => {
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
                    href={practiceRoute(SECTION, e.id)}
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

/** Standalone per-problem page body (/dsa/practice/[exerciseId]). */
export function DsaProblem({ exerciseId }: { exerciseId: string }) {
  const { ctx, error } = useSectionState(SECTION)
  const exercise = DSA_EXERCISES.find((e) => e.id === exerciseId)
  if (!exercise) return null
  const at = DSA_EXERCISES.indexOf(exercise)
  const prev = DSA_EXERCISES[at - 1]
  const next = DSA_EXERCISES[at + 1]
  return (
    <div className="study-study">
      <nav className="study-problem-nav" aria-label="Problem navigation">
        <Link href="/dsa?tab=practice">← All exercises</Link>
        <span>
          {prev && (
            <Link href={practiceRoute(SECTION, prev.id)}>← {prev.title}</Link>
          )}{' '}
          {next && (
            <Link href={practiceRoute(SECTION, next.id)}>{next.title} →</Link>
          )}
        </span>
      </nav>
      {error && !ctx ? (
        <p role="alert" className="study-alert">Progress unavailable: {error}</p>
      ) : !ctx ? (
        <p className="study-loading">Loading your study progress…</p>
      ) : (
        <ExerciseDetail key={exercise.id} exercise={exercise} ctx={ctx} />
      )}
    </div>
  )
}

interface CodeDraft {
  source: string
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
  exercise,
  ctx,
}: {
  exercise: DsaExercisePublic
  ctx: SectionContext
}) {
  const savedLanguage = ctx.state.settings['dsa.language']
  const [language, setLanguage] = useState<JudgeLanguage>(() => {
    const local =
      typeof window === 'undefined'
        ? null
        : window.localStorage.getItem('study:dsa-language')
    if (isJudgeLanguage(local)) return local
    return isJudgeLanguage(savedLanguage) ? savedLanguage : 'cpp'
  })
  const draft = useDraft<CodeDraft>({
    kind: codeDraftKind(SECTION),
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
  const headingRef = useRef<HTMLHeadingElement>(null)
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
  const [customStdin, setCustomStdin] = useState<string | null>(null)
  const stdin = customStdin ?? exercise.sampleInput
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
            section: SECTION,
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
        if (res.ok && mode === 'submit') await ctx.reload()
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
    [exercise.id, language, source, stdin],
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
    const res = await fetch(
      `/api/judge?section=${SECTION}&exerciseId=${encodeURIComponent(exercise.id)}`,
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
    setDetailLoadingId(id)
    setDetailError('')
    setConfirmRestore(false)
    try {
      const res = await fetch(`/api/history?type=submission&id=${id}&section=${SECTION}`)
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
        draftStorageKey(codeDraftKind(SECTION), exercise.id, detailLanguage),
        JSON.stringify(record),
      )
    } catch {
      // D1 sync below still runs.
    }
    void fetch('/api/drafts', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        kind: codeDraftKind(SECTION),
        itemId: exercise.id,
        language: detailLanguage,
        payload: record.payload,
        updatedAt: record.updatedAt,
      }),
    }).catch(() => undefined)
    setLanguage(detailLanguage)
    window.localStorage.setItem('study:dsa-language', detailLanguage)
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
    <article className="study-practice-detail">
      <h2 ref={headingRef} tabIndex={-1}>{exercise.title}</h2>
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
      <p>{exercise.statement}</p>
      <p><strong>Input:</strong> {exercise.inputFormat}</p>
      <p><strong>Output:</strong> {exercise.outputFormat}</p>
      <h4>Constraints</h4>
      <ul>{exercise.constraints.map((c) => <li key={c}>{c}</li>)}</ul>
      <div className="study-sample-grid">
        <div>
          <h4>Sample input</h4>
          <pre className="study-code-block">{exercise.sampleInput}</pre>
        </div>
        <div>
          <h4>Sample output</h4>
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
                window.localStorage.setItem('study:dsa-language', next)
                void ctx.post({
                  type: 'setSetting',
                  key: 'dsa.language',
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
                Reveal reference solution
              </button>
            </>
          )}
        </div>
        {confirmReference && (
          <p className="study-callout" role="alertdialog" aria-label="Confirm reference reveal">
            Reveal the reference solution? Try hints and another attempt
            first if you want the practice value.{' '}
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
          <h4>Reference solution</h4>
          {reference.note && <p>{reference.note}</p>}
          <div className="study-unit-controls" role="tablist" aria-label="Reference language">
            {(['python', 'cpp'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={referenceTab === tab}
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
          <h4>Your submissions</h4>
          <p>No submissions yet for this exercise.</p>
        </div>
      ) : (
        <div className="study-history">
          <h4>Your submissions</h4>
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
              <h5>
                Submission {submissionDetail.created_at.slice(0, 16).replace('T', ' ')}{' '}
                · {submissionDetail.language} · {submissionDetail.verdict} ·{' '}
                {submissionDetail.tests_passed}/{submissionDetail.tests_total} ·{' '}
                {submissionDetail.runtime_ms} ms
              </h5>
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
      <h4>Sources</h4>
      <ul>
        {exercise.sources.map((s) => (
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
        <p><strong>✗ {result.code ?? 'judge-error'}</strong> — {snapshot}</p>
        <p>{result.error}</p>
        {onRetry && result.code !== 'cancelled' && (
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
            <h5>Compiler diagnostics</h5>
            <pre className="study-code-block">{result.compileOutput}</pre>
          </>
        )}
        <h5>stdout{result.stdoutTruncated ? ' (truncated)' : ''}</h5>
        <pre className="study-code-block">{result.stdout || '(empty)'}</pre>
        {result.stderr && (
          <>
            <h5>stderr{result.stderrTruncated ? ' (truncated)' : ''}</h5>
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
          <h5>Compiler diagnostics</h5>
          <pre className="study-code-block">{result.compileOutput}</pre>
        </>
      )}
      {failure && diff && (
        <div className="study-first-failure">
          <h5>
            First failing test (#{failure.index + 1}) — disclosed for
            debugging; remaining tests stay hidden
          </h5>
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

function Reference() {
  return (
    <section className="study-section study-reference">
      <h2>Reference</h2>
      <h3>Growth-rate order (asymptotic)</h3>
      <p className="study-code-block">
        1 &lt; log n &lt; √n &lt; n &lt; n log n &lt; n² &lt; n³ &lt; 2ⁿ &lt; n!
      </p>
      <p>
        Definitions (O, Ω, Θ) and proofs are in the assigned CLRS chapters;
        this strip is a memory aid, not a substitute.
      </p>
      <h3>Judge contract</h3>
      <ul>
        <li>Whole program: read all stdin, write stdout, exit 0.</li>
        <li>Run uses sample/custom stdin and stores nothing; Check compile-checks only; Submit runs hidden tests and stores the submission.</li>
        <li>Limits: {JUDGE_TIME_LIMIT_MS / 1000}s and {JUDGE_MEMORY_LIMIT_MB} MB per test.</li>
        <li>Comparison is token-based (whitespace-insensitive); print exact values, no prompts or debug output.</li>
        <li>On a wrong answer, the first failing test is disclosed with a token diff; the rest stay hidden.</li>
        <li>Hidden tests include edge cases from the constraints; solutions must meet the stated bounds in the worst case, not just on samples.</li>
        <li>Java: public class must be <code>Main</code>. C++17, Python 3, Go, Node JavaScript.</li>
      </ul>
    </section>
  )
}
