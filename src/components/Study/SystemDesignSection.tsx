'use client'

import { useEffect, useRef, useState } from 'react'
import StudySection, {
  type SectionContext,
} from '@/components/Study/StudySection'
import { CARDS, CHECKLIST, PRACTICE, QUIZ, UNITS } from '@/lib/system-design/content'
import { SD_RUBRICS } from '@/lib/system-design/rubrics'
import {
  RUBRIC_SECTIONS,
  RUBRIC_SECTION_LABELS,
  type RubricSection,
} from '@/lib/study/types'

export default function SystemDesignSection() {
  return (
    <StudySection
      section="system-design"
      units={UNITS}
      cards={CARDS}
      quiz={QUIZ}
      settingsPrefix=""
      normalPlanLabel="Normal (~14 weeks)"
      acceleratedPlanLabel="Accelerated (4 weeks)"
      learnIntro={
        <p>
          Assigned reading from vetted materials only: peer-reviewed papers,
          canonical textbooks, university materials, RFCs, official docs.
          DDIA text is assigned, not reproduced.
        </p>
      }
      todayPracticeNote="One timed, rubric-judged practice prompt per week on Normal; most days on Accelerated."
      practiceTab={{
        id: 'practice',
        label: 'Practice',
        render: (ctx) => <Practice ctx={ctx} />,
      }}
      extraTabs={[
        { id: 'reference', label: 'Reference', render: () => <Reference /> },
        {
          id: 'checklist',
          label: 'Primer checklist',
          render: (ctx) => <Checklist ctx={ctx} />,
        },
      ]}
      footerNote="Vetted spine vs Primer checklist provenance is labeled throughout. Practice rubrics and model answers are original synthesis traceable to cited vetted sources; scale figures are hypothetical estimates unless sourced."
    />
  )
}

function Checklist({ ctx }: { ctx: SectionContext }) {
  return (
    <section className="sd-section">
      <h2>Primer checklist</h2>
      <p>
        Coverage checklist only — not a source of truth. Checklist and
        practice prompts from The System Design Primer by Donne Martin,
        licensed CC BY 4.0.
      </p>
      <ul className="sd-checklist">
        {CHECKLIST.map((item) => {
          const unit = UNITS.find((u) => u.id === item.unitId)
          return (
            <li key={item.topic}>
              {item.topic} —{' '}
              {unit ? (
                <button
                  type="button"
                  className="sd-unit-link"
                  onClick={() => ctx.openUnit(unit.id)}
                >
                  covered by {unit.title}
                </button>
              ) : (
                'checklist-only'
              )}{' '}
              {item.note}
            </li>
          )
        })}
      </ul>
    </section>
  )
}

function Practice({ ctx }: { ctx: SectionContext }) {
  const [openId, setOpenId] = useState<string | null>(null)
  const prompt = PRACTICE.find((p) => p.id === openId)
  const bestByPrompt = new Map<string, number>()
  for (const a of ctx.state.rubricAttempts) {
    const pct = a.total_points ? a.score / a.total_points : 0
    if (pct > (bestByPrompt.get(a.prompt_id) ?? -1)) {
      bestByPrompt.set(a.prompt_id, pct)
    }
  }
  return (
    <section className="sd-section">
      <h2>Practice — {PRACTICE.length} prompts, rubric-judged</h2>
      <p>
        Write a structured answer, then judge it against the rubric:
        check each criterion your answer genuinely satisfies, compare with
        the model answer, and save the attempt. Rubrics and model answers
        are original synthesis from the cited vetted sources. AI grading
        is not configured; self-scoring is the judge.
      </p>
      {(['system', 'modern', 'oo'] as const).map((kind) => (
        <div key={kind} className="sd-practice-group">
          <h3>
            {kind === 'system'
              ? 'Primer system design'
              : kind === 'modern'
                ? 'Modern prompts'
                : 'Object-oriented'}
          </h3>
          <ul className="sd-practice-list">
            {PRACTICE.filter((p) => p.kind === kind).map((p) => (
              <li key={p.id} className="sd-practice-item">
                <button
                  type="button"
                  className="sd-unit-link"
                  onClick={() => setOpenId(openId === p.id ? null : p.id)}
                >
                  {p.title}
                </button>{' '}
                ({p.difficulty})
                {bestByPrompt.has(p.id)
                  ? ` · best rubric ${Math.round((bestByPrompt.get(p.id) ?? 0) * 100)}%`
                  : ctx.state.practiceSessions.some((s) => s.question_id === p.id)
                    ? ' · attempted'
                    : ''}
              </li>
            ))}
          </ul>
        </div>
      ))}
      {prompt && <RubricAttempt key={prompt.id} promptId={prompt.id} ctx={ctx} />}
    </section>
  )
}

function RubricAttempt({
  promptId,
  ctx,
}: {
  promptId: string
  ctx: SectionContext
}) {
  const prompt = PRACTICE.find((p) => p.id === promptId)!
  const rubric = SD_RUBRICS.find((r) => r.promptId === promptId)
  const [answers, setAnswers] = useState<Partial<Record<RubricSection, string>>>({})
  const [checked, setChecked] = useState<Set<string>>(new Set())
  const [revealed, setRevealed] = useState(false)
  const [saved, setSaved] = useState(false)
  const [seconds, setSeconds] = useState(0)
  const [running, setRunning] = useState(false)
  const timer = useRef<ReturnType<typeof setInterval> | null>(null)
  useEffect(() => {
    if (running) timer.current = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => {
      if (timer.current) clearInterval(timer.current)
    }
  }, [running])

  const score = rubric
    ? rubric.criteria
        .filter((c) => checked.has(c.id))
        .reduce((sum, c) => sum + c.points, 0)
    : 0

  return (
    <article className="sd-practice-detail">
      <h3>{prompt.title}</h3>
      <h4>Clarifying questions</h4>
      <ul>{prompt.clarifying.map((c) => <li key={c}>{c}</li>)}</ul>
      <p className="sd-timer">
        Timer: {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}{' '}
        <button type="button" onClick={() => setRunning(!running)}>
          {running ? 'Pause' : 'Start'}
        </button>
      </p>

      <h4>Your structured answer</h4>
      {RUBRIC_SECTIONS.map((section) => (
        <label key={section} className="sd-notes sd-rubric-answer">
          {RUBRIC_SECTION_LABELS[section]}{' '}
          <textarea
            value={answers[section] ?? ''}
            onChange={(e) =>
              setAnswers((a) => ({ ...a, [section]: e.target.value }))
            }
            rows={4}
          />
        </label>
      ))}

      {!rubric ? (
        <p className="sd-notice">No rubric authored for this prompt yet.</p>
      ) : !revealed ? (
        <button type="button" className="sd-primary" onClick={() => setRevealed(true)}>
          Reveal rubric + model answer to judge
        </button>
      ) : (
        <>
          <h4>
            Rubric — self-judge ({score}/{rubric.totalPoints})
          </h4>
          <p>
            Check only criteria your written answer actually satisfies.
            Guidance states what a strong answer contains.
          </p>
          {RUBRIC_SECTIONS.map((section) => {
            const criteria = rubric.criteria.filter((c) => c.section === section)
            if (criteria.length === 0) return null
            return (
              <div key={section} className="sd-rubric-group">
                <h5>{RUBRIC_SECTION_LABELS[section]}</h5>
                {criteria.map((c) => (
                  <label key={c.id} className="sd-rubric-criterion">
                    <input
                      type="checkbox"
                      checked={checked.has(c.id)}
                      onChange={(e) =>
                        setChecked((prev) => {
                          const next = new Set(prev)
                          if (e.target.checked) next.add(c.id)
                          else next.delete(c.id)
                          return next
                        })
                      }
                    />{' '}
                    <span>
                      <strong>{c.criterion}</strong> ({c.points} pts)
                      <span className="sd-rubric-guidance">{c.guidance}</span>
                    </span>
                  </label>
                ))}
                <details className="sd-model-answer">
                  <summary>Model answer — {RUBRIC_SECTION_LABELS[section]}</summary>
                  <p>{rubric.modelAnswer[section]}</p>
                </details>
              </div>
            )
          })}
          <h4>Rubric sources</h4>
          <ul>
            {rubric.sources.map((s) => (
              <li key={`${s.url}-${s.title}`}>
                <a href={s.url} target="_blank" rel="noreferrer">{s.title}</a> ({s.kind})
              </li>
            ))}
          </ul>
          <div className="sd-unit-controls">
            <span className="sd-plan-stats">
              Score {score}/{rubric.totalPoints} (
              {rubric.totalPoints ? Math.round((score / rubric.totalPoints) * 100) : 0}%)
            </span>{' '}
            <button
              type="button"
              className="sd-primary"
              disabled={saved}
              onClick={async () => {
                const okSave = await ctx.post({
                  type: 'saveRubricAttempt',
                  promptId,
                  answers,
                  checkedCriteria: [...checked],
                  durationSec: seconds,
                })
                if (okSave) setSaved(true)
              }}
            >
              {saved ? 'Attempt saved ✓' : 'Save judged attempt'}
            </button>{' '}
            <button type="button" disabled title="AI grading provider not configured">
              AI grade (not configured)
            </button>
          </div>
        </>
      )}
    </article>
  )
}

function Reference() {
  const [dau, setDau] = useState(1000000)
  const [perUser, setPerUser] = useState(20)
  const [peak, setPeak] = useState(3)
  const [bytes, setBytes] = useState(1000)
  const reqDay = dau * perUser
  const avgQps = reqDay / 86400
  return (
    <section className="sd-section sd-reference">
      <h2>Reference</h2>
      <h3>Back-of-the-envelope estimator</h3>
      <p>Inputs are your hypothetical assumptions, not measured company figures.</p>
      <div className="sd-estimator">
        <label>DAU <input type="number" value={dau} onChange={(e) => setDau(Number(e.target.value))} /></label>{' '}
        <label>Requests/user/day <input type="number" value={perUser} onChange={(e) => setPerUser(Number(e.target.value))} /></label>{' '}
        <label>Peak factor <input type="number" value={peak} onChange={(e) => setPeak(Number(e.target.value))} /></label>{' '}
        <label>Bytes/request <input type="number" value={bytes} onChange={(e) => setBytes(Number(e.target.value))} /></label>
      </div>
      <ul className="sd-estimator-results">
        <li>{reqDay.toLocaleString()} requests/day</li>
        <li>{avgQps.toFixed(1)} average QPS · {(avgQps * peak).toFixed(1)} peak QPS</li>
        <li>{((reqDay * bytes) / 1e9).toFixed(2)} GB/day ingress at that size</li>
      </ul>
      <h3>Availability nines (arithmetic)</h3>
      <ul>
        <li>99.9% ≈ 8.77 hours downtime/year</li>
        <li>99.95% ≈ 4.38 hours/year</li>
        <li>99.99% ≈ 52.6 minutes/year</li>
        <li>99.999% ≈ 5.26 minutes/year</li>
      </ul>
      <h3>Powers of two</h3>
      <ul>
        <li>2^10 ≈ 1 thousand · 2^20 ≈ 1 million · 2^30 ≈ 1 billion · 2^40 ≈ 1 trillion</li>
        <li>1 KB = 10^3 bytes (decimal) vs 1 KiB = 2^10 bytes — state which you mean.</li>
      </ul>
      <h3>Latency</h3>
      <p>
        Use percentile guidance (p50/p95/p99) and measure your own system;
        dated point figures from old tables are not reproduced here. See
        The Tail at Scale in the Learn units.
      </p>
    </section>
  )
}
