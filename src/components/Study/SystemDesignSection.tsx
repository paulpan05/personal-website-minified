'use client'

import { useState } from 'react'
import ReferenceCoverage from '@/components/Study/ReferenceCoverage'
import Link from 'next/link'
import StudySection, {
  type SectionContext,
} from '@/components/Study/StudySection'
import {
  RubricProblemPage,
  RubricPromptList,
} from '@/components/Study/RubricPractice'
import { useEstimatorFields } from '@/lib/study/use-estimator-fields'
import { practiceRoute } from '@/lib/study/sections'
import type { StudySectionContent } from '@/lib/study/types'

const SECTION = 'system-design' as const

export default function SystemDesignSection({
  content,
}: {
  content: StudySectionContent
}) {
  const { units: UNITS, cards: CARDS, quiz: QUIZ, practice: PRACTICE } = content
  return (
    <StudySection
      section={SECTION}
      units={UNITS}
      cards={CARDS}
      quiz={QUIZ}
      learnIntro={
        <p>
          Assigned reading from named materials only: peer-reviewed papers,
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
        render: (ctx) => <Practice ctx={ctx} content={content} />,
      }}
      extraTabs={[
        { id: 'reference', label: 'Reference', render: () => <Reference content={content} /> },
        {
          id: 'checklist',
          label: 'Primer checklist',
          render: (ctx) => <Checklist ctx={ctx} content={content} />,
        },
      ]}
      footerNote="Which points come from the main sources versus the Primer checklist is labeled throughout. Practice rubrics and model answers are original synthesis traceable to cited sources; scale figures are hypothetical estimates unless sourced."
    />
  )
}

function Checklist({
  ctx,
  content,
}: {
  ctx: SectionContext
  content: StudySectionContent
}) {
  const { units: UNITS, checklist: CHECKLIST } = content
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

function Practice({
  ctx,
  content,
}: {
  ctx: SectionContext
  content: StudySectionContent
}) {
  const { practice: PRACTICE } = content
  return (
    <RubricPromptList
      section={SECTION}
      prompts={PRACTICE}
      ctx={ctx}
      groups={[
        { kind: 'system', label: 'Primer system design' },
        { kind: 'modern', label: 'Modern prompts' },
        { kind: 'oo', label: 'Object-oriented' },
      ]}
      intro={
        <p>
          Write a structured answer, reveal the rubric and self-judge,
          then compare with the model answer and save the attempt. Every
          save is a new versioned attempt; history stays reviewable on
          each prompt page. Rubrics and model answers are original
          synthesis from the cited sources.
        </p>
      }
    />
  )
}

/** Standalone per-problem page body (/system-design/practice/[promptId]). */
export function SystemDesignProblem({
  promptId,
  content,
}: {
  promptId: string
  content: StudySectionContent
}) {
  return (
    <RubricProblemPage
      rubrics={content.rubrics}
      section={SECTION}
      prompts={content.practice}
      promptId={promptId}
      backHref="/system-design?tab=practice"
    />
  )
}

function Reference({ content }: { content: StudySectionContent }) {
  const { units: UNITS } = content
  const estimator = useEstimatorFields('system-design-envelope', [
    ['DAU', '1000000', { min: 0, exclusiveMin: true }],
    ['Requests/user/day', '20', { min: 0, exclusiveMin: true }],
    ['Peak factor', '3', { min: 1 }],
    ['Bytes/request', '1000', { min: 0, exclusiveMin: true }],
  ])
  const { fields, validated, errors, nums: values } = estimator
  const reqDay = values[0] * values[1]
  const avgQps = reqDay / 86400
  return (
    <section className="study-section study-reference">
      <h2>Reference</h2>
      <ReferenceCoverage
        units={UNITS}
        appendix="back-of-the-envelope estimator, availability nines, powers of two, latency guidance"
        covered={{
          'capacity-estimation': 'estimator and powers-of-two table',
          'observability-slos': 'availability-nines arithmetic and latency guidance',
        }}
      />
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
