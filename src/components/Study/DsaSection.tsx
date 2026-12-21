'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import StudySection, {
  useSectionState,
  type SectionContext,
} from '@/components/Study/StudySection'
import { draftStatusLabel, useDraft } from '@/lib/study/use-draft'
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

export default function DsaSection() {
  return (
    <StudySection
      section="dsa"
      units={DSA_UNITS}
      cards={DSA_FLASHCARDS}
      quiz={DSA_QUIZ}
      settingsPrefix="dsa."
      normalPlanLabel="Normal (~12 weeks)"
      acceleratedPlanLabel="Accelerated (4 weeks)"
      learnIntro={
        <p>
          Assigned reading from vetted materials only: CLRS and Sedgewick
          &amp; Wayne by chapter/section, MIT 6.006/6.046 course materials,
          and canonical papers. Textbook text is assigned, not reproduced.
        </p>
      }
      todayPracticeNote="Solve judged exercises from the current unit; hidden tests run server-side in the judge container."
      practiceTab={{
        id: 'practice',
        label: 'Practice',
        render: (ctx) => <Exercises ctx={ctx} />,
      }}
      extraTabs={[
        { id: 'reference', label: 'Reference', render: () => <Reference /> },
      ]}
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

interface JudgeResult {
  verdict: string
  testsPassed: number
  testsTotal: number
  runtimeMs: number
  compileOutput?: string
  results?: Array<{
    index: number
    verdict: string
    runtimeMs: number
    stdoutPreview?: string
    stderrPreview?: string
  }>
  error?: string
}

function Exercises({ ctx }: { ctx: SectionContext }) {
  const solved = new Set(
    ctx.state.submissions
      .filter((s) => s.verdict === 'accepted')
      .map((s) => s.exercise_id),
  )
  const attempted = new Set(ctx.state.submissions.map((s) => s.exercise_id))
  return (
    <section className="sd-section">
      <h2>
        Practice — {DSA_EXERCISES.length} judged exercises ({solved.size} accepted)
      </h2>
      <p>
        Original stdin/stdout problems. Submit a whole program; hidden
        tests run in an isolated judge container (no network, time/memory
        limits). Verdicts and submissions are stored per user.
      </p>
      {DSA_UNITS.map((unit) => {
        const list = DSA_EXERCISES.filter((e) => e.unitId === unit.id)
        if (list.length === 0) return null
        return (
          <div key={unit.id} className="sd-practice-group">
            <h3>{unit.title}</h3>
            <ul className="sd-practice-list">
              {list.map((e) => (
                <li key={e.id} className="sd-practice-item">
                  <span aria-hidden="true" className="sd-status-glyph">
                    {solved.has(e.id) ? '✓' : attempted.has(e.id) ? '◐' : '○'}
                  </span>{' '}
                  <Link
                    className="sd-unit-link"
                    href={`/study/dsa/practice/${e.id}`}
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

/** Standalone per-problem page body (/study/dsa/practice/[exerciseId]). */
export function DsaProblem({ exerciseId }: { exerciseId: string }) {
  const { ctx, error } = useSectionState('dsa')
  const exercise = DSA_EXERCISES.find((e) => e.id === exerciseId)
  if (!exercise) return null
  const at = DSA_EXERCISES.indexOf(exercise)
  const prev = DSA_EXERCISES[at - 1]
  const next = DSA_EXERCISES[at + 1]
  return (
    <div className="sd-study">
      <nav className="sd-problem-nav" aria-label="Problem navigation">
        <Link href="/study/dsa?tab=practice">← All exercises</Link>
        <span>
          {prev && (
            <Link href={`/study/dsa/practice/${prev.id}`}>← {prev.title}</Link>
          )}{' '}
          {next && (
            <Link href={`/study/dsa/practice/${next.id}`}>{next.title} →</Link>
          )}
        </span>
      </nav>
      {error && !ctx ? (
        <p role="alert" className="sd-alert">Progress unavailable: {error}</p>
      ) : !ctx ? (
        <p className="sd-loading">Loading your study progress…</p>
      ) : (
        <ExerciseDetail key={exercise.id} exercise={exercise} ctx={ctx} />
      )}
    </div>
  )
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
  const draft = useDraft<{ source: string }>({
    kind: 'dsa-code',
    itemId: exercise.id,
    language,
    initial: { source: STARTERS[language] },
  })
  const source = draft.value.source
  const setSource = (next: string) => draft.setValue({ source: next })
  const headingRef = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    headingRef.current?.focus()
  }, [])
  const [busy, setBusy] = useState(false)
  const [result, setResult] = useState<JudgeResult | null>(null)
  const [reference, setReference] = useState('')
  const [showHints, setShowHints] = useState(0)
  const history = ctx.state.submissions.filter(
    (s) => s.exercise_id === exercise.id,
  )

  const submit = async () => {
    setBusy(true)
    setResult(null)
    try {
      const res = await fetch('/api/study/judge', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ exerciseId: exercise.id, language, source }),
      })
      const body = (await res.json().catch(() => ({}))) as JudgeResult
      if (!res.ok) {
        setResult({
          verdict: 'judge-error',
          testsPassed: 0,
          testsTotal: 0,
          runtimeMs: 0,
          error: body.error ?? `judge request failed: ${res.status}`,
        })
      } else {
        setResult(body)
        await ctx.reload()
      }
    } catch {
      setResult({
        verdict: 'judge-error',
        testsPassed: 0,
        testsTotal: 0,
        runtimeMs: 0,
        error: 'judge unreachable',
      })
    } finally {
      setBusy(false)
    }
  }

  const revealReference = async () => {
    const res = await fetch(
      `/api/study/judge?exerciseId=${encodeURIComponent(exercise.id)}`,
    )
    const body = (await res.json().catch(() => ({}))) as {
      referencePython?: string
      referenceCpp?: string
      complexityNote?: string
      error?: string
    }
    if (!res.ok) {
      setReference(body.error ?? `request failed: ${res.status}`)
      return
    }
    setReference(
      `${body.complexityNote ?? ''}\n\n// Reference (Python)\n${body.referencePython ?? ''}\n\n// Reference (C++)\n${body.referenceCpp ?? ''}`,
    )
  }

  return (
    <article className="sd-practice-detail">
      <h2 ref={headingRef} tabIndex={-1}>{exercise.title}</h2>
      <p className="sd-unit-meta">
        {exercise.difficulty} ·{' '}
        <span role="status">{draftStatusLabel(draft.status)}</span>
      </p>
      <p>{exercise.statement}</p>
      <p><strong>Input:</strong> {exercise.inputFormat}</p>
      <p><strong>Output:</strong> {exercise.outputFormat}</p>
      <h4>Constraints</h4>
      <ul>{exercise.constraints.map((c) => <li key={c}>{c}</li>)}</ul>
      <div className="sd-sample-grid">
        <div>
          <h4>Sample input</h4>
          <pre className="sd-code-block">{exercise.sampleInput}</pre>
        </div>
        <div>
          <h4>Sample output</h4>
          <pre className="sd-code-block">{exercise.sampleOutput}</pre>
        </div>
      </div>
      {exercise.hints.length > 0 && (
        <div className="sd-hints">
          {exercise.hints.slice(0, showHints).map((h, i) => (
            <p key={h} className="sd-callout">Hint {i + 1}: {h}</p>
          ))}
          {showHints < exercise.hints.length && (
            <button type="button" onClick={() => setShowHints(showHints + 1)}>
              Reveal hint {showHints + 1}/{exercise.hints.length}
            </button>
          )}
        </div>
      )}
      <div className="sd-unit-controls">
        <label>
          Language{' '}
          <select
            value={language}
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
      </div>
      <label className="sd-notes">
        Solution (whole program, stdin → stdout){' '}
        <textarea
          className="sd-code-editor"
          value={source}
          spellCheck={false}
          rows={16}
          onChange={(e) => setSource(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Tab') {
              e.preventDefault()
              const el = e.currentTarget
              const { selectionStart, selectionEnd } = el
              const next =
                source.slice(0, selectionStart) + '    ' + source.slice(selectionEnd)
              setSource(next)
              requestAnimationFrame(() => {
                el.selectionStart = el.selectionEnd = selectionStart + 4
              })
            }
          }}
        />
      </label>
      <div className="sd-unit-controls">
        <button
          type="button"
          className="sd-primary"
          disabled={busy}
          onClick={() => void submit()}
        >
          {busy ? 'Judging…' : 'Submit to judge'}
        </button>{' '}
        <button type="button" onClick={() => void revealReference()}>
          Reveal reference solution
        </button>
      </div>
      {result && (
        <div
          role="status"
          className={`sd-verdict sd-verdict-${result.verdict === 'accepted' ? 'accepted' : 'failed'}`}
        >
          <p>
            <strong>
              {result.verdict === 'accepted' ? '✓ Accepted' : `✗ ${result.verdict}`}
            </strong>{' '}
            — {result.testsPassed}/{result.testsTotal} tests · {result.runtimeMs} ms
          </p>
          {result.error && <p>{result.error}</p>}
          {result.compileOutput && (
            <pre className="sd-code-block">{result.compileOutput}</pre>
          )}
          {result.results && result.results.length > 0 && (
            <ul className="sd-verdict-tests">
              {result.results.map((r) => (
                <li key={r.index}>
                  Test {r.index + 1}: {r.verdict} · {r.runtimeMs} ms
                  {r.verdict !== 'accepted' && r.stdoutPreview
                    ? ` · stdout: ${r.stdoutPreview}`
                    : ''}
                  {r.stderrPreview ? ` · stderr: ${r.stderrPreview}` : ''}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
      {reference && <pre className="sd-code-block">{reference}</pre>}
      {history.length > 0 && (
        <>
          <h4>Your submissions</h4>
          <ul className="sd-verdict-tests">
            {history.slice(0, 10).map((s) => (
              <li key={s.id}>
                {s.created_at.slice(0, 16).replace('T', ' ')} · {s.language} ·{' '}
                {s.verdict} · {s.tests_passed}/{s.tests_total} · {s.runtime_ms} ms
              </li>
            ))}
          </ul>
        </>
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

function Reference() {
  return (
    <section className="sd-section sd-reference">
      <h2>Reference</h2>
      <h3>Growth-rate order (asymptotic)</h3>
      <p className="sd-code-block">
        1 &lt; log n &lt; √n &lt; n &lt; n log n &lt; n² &lt; n³ &lt; 2ⁿ &lt; n!
      </p>
      <p>
        Definitions (O, Ω, Θ) and proofs are in the assigned CLRS chapters;
        this strip is a memory aid, not a substitute.
      </p>
      <h3>Judge contract</h3>
      <ul>
        <li>Whole program: read all stdin, write stdout, exit 0.</li>
        <li>Comparison is token-based (whitespace-insensitive); print exact values, no prompts or debug output.</li>
        <li>Hidden tests include edge cases from the constraints; solutions must meet the stated bounds in the worst case, not just on samples.</li>
        <li>Java: public class must be <code>Main</code>. C++17, Python 3, Go, Node JavaScript.</li>
      </ul>
    </section>
  )
}
