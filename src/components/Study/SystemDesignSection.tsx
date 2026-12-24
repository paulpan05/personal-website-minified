'use client'

import { useState } from 'react'
import Link from 'next/link'
import StudySection, {
  useSectionState,
  type SectionContext,
} from '@/components/Study/StudySection'
import { RubricAttemptView } from '@/components/Study/RubricPractice'
import { validateEstimatorInput } from '@/lib/study/polish-logic'
import { CARDS, CHECKLIST, PRACTICE, QUIZ, UNITS } from '@/lib/study/system-design/content'
import { rubricForPrompt } from '@/lib/study/rubric-registry'
import { practiceRoute } from '@/lib/study/sections'
import { attemptTrend, trendLabel } from '@/lib/study/history-logic'

const SECTION = 'system-design' as const

export default function SystemDesignSection() {
  return (
    <StudySection
      section={SECTION}
      units={UNITS}
      cards={CARDS}
      quiz={QUIZ}
      learnIntro={
        <p>
          Assigned reading from vetted materials only: peer-reviewed papers,
          canonical textbooks, university materials, RFCs, official docs.
          DDIA text is assigned, not reproduced.
        </p>
      }
      todayPracticeNote="One timed practice prompt per week, self-judged against its rubric, on Normal; most days on Accelerated."
      nextPractice={(state) => {
        const attempted = new Set(state.rubricAttempts.map((a) => a.prompt_id))
        const next = PRACTICE.find((prompt) => !attempted.has(prompt.id)) ?? PRACTICE[0]
        return next
          ? {
              label: `${attempted.has(next.id) ? 'Revisit prompt' : 'Next prompt'}: ${next.title}`,
              href: practiceRoute(SECTION, next.id),
            }
          : null
      }}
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
  // Optimistic overrides keyed by topic; persisted value lives in
  // settings under `checklist.<topic>` ('1' = checked).
  const [overrides, setOverrides] = useState<Record<string, boolean>>({})
  const isChecked = (topic: string) =>
    overrides[topic] ?? ctx.state.settings[`checklist.${topic}`] === '1'
  const checkedCount = CHECKLIST.filter((item) => isChecked(item.topic)).length

  const toggle = (topic: string, next: boolean) => {
    setOverrides((prev) => ({ ...prev, [topic]: next }))
    void ctx
      .post({
        type: 'setSetting',
        key: `checklist.${topic}`,
        value: next ? '1' : '0',
      })
      .then((ok) => {
        if (!ok) {
          setOverrides((prev) => ({ ...prev, [topic]: !next }))
        }
      })
  }

  return (
    <section className="study-section">
      <h2>Primer checklist</h2>
      <p>
        Coverage checklist only — not a source of truth. Checklist and
        practice prompts from The System Design Primer by Donne Martin,
        licensed CC BY 4.0.
      </p>
      <p className="study-unit-meta" role="status">
        {checkedCount}/{CHECKLIST.length} checked
      </p>
      <ul className="study-checklist">
        {CHECKLIST.map((item) => {
          const unit = UNITS.find((u) => u.id === item.unitId)
          const checked = isChecked(item.topic)
          return (
            <li key={item.topic}>
              <label>
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={(e) => toggle(item.topic, e.target.checked)}
                />{' '}
                <span>{item.topic}</span>
              </label>{' '}
              —{' '}
              {unit ? (
                <button
                  type="button"
                  className="study-unit-link"
                  onClick={() => ctx.openUnit(unit.id)}
                >
                  covered by {unit.title}
                </button>
              ) : (
                'checklist-only'
              )}{' '}
              {item.note}{' '}
              <Link href="/system-design?tab=practice">
                Practice prompts
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

function Practice({ ctx }: { ctx: SectionContext }) {
  return (
    <section className="study-section">
      <h2>Practice — {PRACTICE.length} prompts, self-judged against rubrics</h2>
      <p>
        Write a structured answer, reveal the rubric and self-judge,
        then compare with the model answer and save the attempt. Every
        save is a new versioned attempt; history stays reviewable on
        each prompt page. Rubrics and model answers are original
        synthesis from the cited vetted sources.
      </p>
      {(['system', 'modern', 'oo'] as const).map((kind) => (
        <div key={kind} className="study-practice-group">
          <h3>
            {kind === 'system'
              ? 'Primer system design'
              : kind === 'modern'
                ? 'Modern prompts'
                : 'Object-oriented'}
          </h3>
          <ul className="study-practice-list">
            {PRACTICE.filter((p) => p.kind === kind).map((p) => {
              const trend = trendLabel(
                attemptTrend(
                  ctx.state.rubricAttempts.filter((a) => a.prompt_id === p.id),
                ),
              )
              return (
                <li key={p.id} className="study-practice-item">
                  <Link
                    className="study-unit-link"
                    href={practiceRoute(SECTION, p.id)}
                  >
                    {p.title}
                  </Link>{' '}
                  ({p.difficulty})
                  {trend
                    ? ` · ${trend}`
                    : ctx.state.practiceSessions.some((s) => s.question_id === p.id)
                      ? ' · attempted'
                      : ''}
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </section>
  )
}

/** Standalone per-problem page body (/system-design/practice/[promptId]). */
export function SystemDesignProblem({ promptId }: { promptId: string }) {
  const { ctx, error } = useSectionState(SECTION)
  const prompt = PRACTICE.find((p) => p.id === promptId)
  if (!prompt) return null
  const at = PRACTICE.indexOf(prompt)
  const prev = PRACTICE[at - 1]
  const next = PRACTICE[at + 1]
  return (
    <div className="study-study">
      <nav className="study-problem-nav" aria-label="Problem navigation">
        <Link href="/system-design?tab=practice">← All prompts</Link>
        <span>
          {prev && (
            <Link href={practiceRoute(SECTION, prev.id)}>
              ← {prev.title}
            </Link>
          )}{' '}
          {next && (
            <Link href={practiceRoute(SECTION, next.id)}>
              {next.title} →
            </Link>
          )}
        </span>
      </nav>
      {error && !ctx ? (
        <p role="alert" className="study-alert">Progress unavailable: {error}</p>
      ) : !ctx ? (
        <p className="study-loading">Loading your study progress…</p>
      ) : (
        <RubricAttemptView
          key={prompt.id}
          section={SECTION}
          prompt={prompt}
          rubric={rubricForPrompt(SECTION, prompt.id)}
          ctx={ctx}
        />
      )}
    </div>
  )
}

function Reference() {
  const [dau, setDau] = useState('1000000')
  const [perUser, setPerUser] = useState('20')
  const [peak, setPeak] = useState('3')
  const [bytes, setBytes] = useState('1000')
  const fields = [
    { label: 'DAU', value: dau, set: setDau },
    { label: 'Requests/user/day', value: perUser, set: setPerUser },
    { label: 'Peak factor', value: peak, set: setPeak },
    { label: 'Bytes/request', value: bytes, set: setBytes },
  ]
  const validated = fields.map((f) => validateEstimatorInput(f.value, f.label))
  const errors = validated.flatMap((v) => (v.ok ? [] : [v.error]))
  const values = validated.map((v) => (v.ok ? v.value : 0))
  const reqDay = values[0] * values[1]
  const avgQps = reqDay / 86400
  return (
    <section className="study-section study-reference">
      <h2>Reference</h2>
      <h3>Back-of-the-envelope estimator</h3>
      <p>Inputs are your hypothetical assumptions, not measured company figures.</p>
      <div className="study-estimator">
        {fields.map((f, i) => (
          <label key={f.label}>
            {f.label}{' '}
            <input
              inputMode="decimal"
              value={f.value}
              aria-invalid={!validated[i].ok}
              onChange={(e) => f.set(e.target.value)}
            />
          </label>
        ))}
      </div>
      {errors.length > 0 ? (
        <ul className="study-inline-error" role="alert">
          {errors.map((error) => (
            <li key={error}>{error}</li>
          ))}
        </ul>
      ) : (
        <ul className="study-estimator-results">
          <li>{reqDay.toLocaleString()} requests/day</li>
          <li>{avgQps.toFixed(1)} average QPS · {(avgQps * values[2]).toFixed(1)} peak QPS</li>
          <li>{((reqDay * values[3]) / 1e9).toFixed(2)} GB/day ingress at that size</li>
        </ul>
      )}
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
