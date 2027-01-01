'use client'

import { dedupeSources } from '@/lib/study/source-list'
import ReferenceCoverage from '@/components/Study/ReferenceCoverage'

import StudySection, {
  type SectionContext,
} from '@/components/Study/StudySection'
import {
  RubricProblemPage,
  RubricPromptList,
} from '@/components/Study/RubricPractice'
import { useEstimatorFields as useFields } from '@/lib/study/use-estimator-fields'
import { practiceRoute } from '@/lib/study/sections'

import type { StudySectionContent } from '@/lib/study/types'

const SECTION = 'reliability' as const

export default function ReliabilitySection({
  content,
}: {
  content: StudySectionContent
}) {
  const { units: UNITS, cards: CARDS, quiz: QUIZ, practice: PRACTICE, sourcesByKey: RELIABILITY_SOURCES } = content
  return (
    <StudySection
      section={SECTION}
      units={UNITS}
      cards={CARDS}
      quiz={QUIZ}
      learnIntro={
        <>
          <p>
            Production reliability and cost engineering, beginner to
            advanced: the opening unit assumes only having run or used
            a production service, while capacity, load/overload, and
            chaos units assume backend/systems experience. The
            Accelerated plan is the SLOs, observability,
            stability/release, and incident core; Normal adds
            capacity, load testing, oncall/toil, chaos, FinOps, and
            the trade-offs capstone.
          </p>
          <p>
            This section ships {UNITS.length} units ({CARDS.length}{' '}
            cards, {QUIZ.length} quiz questions, {PRACTICE.length}{' '}
            rubric prompts). Counts are derived from the content, and
            assessment follows coverage, not a quota. Practice is
            rubric-only: artifacts and scenarios self-judged against
            rubrics, with quantitative criteria carrying the math in
            the SLO, capacity, and cost units.
          </p>
          <p>
            Provenance: the main sources are vendor-neutral (SRE book and
            Workbook, capacity-planning and stability books, Basiri
            et al., Cloud FinOps). Vendor-adjacent sources —
            Observability Engineering (Honeycomb authors), the
            FinOps Foundation Framework, AWS Well-Architected
            pillars — are labeled and paired, never sole support.
            Accelerate is survey research; its method limits are
            stated wherever its findings are used. Every unit has Short and Deep-dive lecture videos in its
            Learn view.
          </p>
        </>
      }
      todayPracticeNote="Write the artifact or scenario answer, self-judge it against its rubric (check the arithmetic where the rubric carries numbers), then compare with the model answer."
      nextPractice={(state) => {
        const attempted = new Set(state.rubricAttempts.map((a) => a.prompt_id))
        const next =
          PRACTICE.find((prompt) => !attempted.has(prompt.id)) ?? PRACTICE[0]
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
      ]}
      footerNote="Rubrics and model answers are original synthesis traceable to the cited sources; scenario figures are hypothetical exercise assumptions. Vendor-adjacent sources are labeled and paired; Accelerate findings are survey correlations, not causal proof."
    />
  )
}

function Practice({
  ctx,
  content,
}: {
  ctx: SectionContext
  content: StudySectionContent
}) {
  const { units: UNITS, practice: PRACTICE } = content
  return (
    <RubricPromptList
      section={SECTION}
      prompts={PRACTICE}
      ctx={ctx}
      groups={[
        { kind: 'artifact', label: 'Write the artifact' },
        { kind: 'scenario', label: 'Scenario judgment' },
      ]}
      intro={
        <p>
          Write the artifact or scenario answer in its structured
          sections, reveal the rubric and self-judge, then compare
          with the model answer and save the attempt. Quantitative
          prompts (SLO/burn math, capacity model, cost review) are
          judged on the arithmetic as well as the reasoning; a
          different defensible decision scores full marks when it
          meets the criterion.
        </p>
      }
    />
  )
}

/** Standalone per-prompt page body (/reliability/practice/[promptId]). */
export function ReliabilityProblem({
  promptId,
  content,
}: {
  promptId: string
  content: StudySectionContent
}) {
  const { practice: PRACTICE } = content
  return (
    <RubricProblemPage
      rubrics={content.rubrics}
      section={SECTION}
      prompts={PRACTICE}
      promptId={promptId}
      backHref="/reliability?tab=practice"
    />
  )
}


function FieldInputs({
  fields,
  errors,
}: {
  fields: Array<{ label: string; value: string; set: (v: string) => void }>
  errors: string[]
}) {
  return (
    <>
      <div className="study-estimator">
        {fields.map((f) => (
          <label key={f.label}>
            {f.label}{' '}
            <input
              inputMode="decimal"
              value={f.value}
              onChange={(e) => f.set(e.target.value)}
            />
          </label>
        ))}
      </div>
      {errors.length > 0 && (
        <ul className="study-inline-error" role="alert">
          {errors.map((error) => (
            <li key={error}>{error}</li>
          ))}
        </ul>
      )}
    </>
  )
}

function Reference({ content }: { content: StudySectionContent }) {
  const { units: UNITS, sourcesByKey: RELIABILITY_SOURCES } = content
  const slo = useFields('reliability-slo', [
    ['SLO target (%)', '99.9', { min: 0, max: 100, exclusiveMin: true, exclusiveMax: true }],
    ['Window (days)', '30', { min: 0, exclusiveMin: true }],
    ['Valid events per day', '2000000', { min: 0 }],
    ['Current error rate (%)', '0.5', { min: 0, max: 100 }],
    ['Full-outage minutes to price', '45', { min: 0 }],
  ])
  const [targetPct, windowDays, eventsPerDay, errorPct, outageMinutes] =
    slo.nums
  const allowedPct = Math.max(0, 100 - targetPct)
  const allowedFraction = allowedPct / 100
  const budgetEvents = allowedFraction * eventsPerDay * windowDays
  const budgetMinutes = allowedFraction * windowDays * 24 * 60
  const burn = allowedPct > 0 ? errorPct / allowedPct : 0
  const exhaustDays = burn > 0 ? windowDays / burn : 0
  const outageFraction =
    budgetMinutes > 0 ? (outageMinutes / budgetMinutes) * 100 : 0
  const errors = slo.errors

  const sources = [
    RELIABILITY_SOURCES.sreBook,
    RELIABILITY_SOURCES.sreWorkbook,
    RELIABILITY_SOURCES.observability,
    RELIABILITY_SOURCES.capacityPlanning,
    RELIABILITY_SOURCES.ddia,
    RELIABILITY_SOURCES.systemsPerformance,
    RELIABILITY_SOURCES.releaseIt,
    RELIABILITY_SOURCES.chaosPaper,
    RELIABILITY_SOURCES.chaosPrinciples,
    RELIABILITY_SOURCES.cloudFinops,
    RELIABILITY_SOURCES.finopsFramework,
    RELIABILITY_SOURCES.accelerate,
    RELIABILITY_SOURCES.awsReliability,
    RELIABILITY_SOURCES.awsCost,
  ]

  return (
    <section className="study-section study-reference">
      <h2>Reference — SLO / error-budget / burn-rate calculator</h2>
      <ReferenceCoverage
        units={UNITS}
        appendix="SLO/error-budget calculator, burn-rate alerting template, and source list"
        covered={{
          'slo-error-budgets': 'calculator and burn-rate alerting template',
          'observability-alerting': 'burn-rate alerting template',
        }}
      />
      <p>
        The calculator implements the R1 model exactly: error budget
        = (1 − SLO) over the window, in bad events and in
        full-outage minutes; burn rate = current error rate divided
        by allowed error rate; exhaustion time = window divided by
        burn rate. Inputs are your assumptions. Event-ratio budgets
        weight busy periods — an outage at peak traffic consumes
        more event budget than the uniform-traffic minutes figure
        suggests.
      </p>
      <FieldInputs fields={slo.fields} errors={errors} />
      {errors.length === 0 && (
        <ul className="study-estimator-results">
          <li>
            Allowed error rate: {allowedPct.toFixed(3)}% over{' '}
            {windowDays} days
          </li>
          <li>
            Error budget: {Math.round(budgetEvents).toLocaleString()}{' '}
            bad events, equivalently {budgetMinutes.toFixed(1)}{' '}
            full-outage minutes
          </li>
          <li>
            Burn rate at {errorPct}% errors: {burn.toFixed(2)}× —{' '}
            {burn > 0
              ? `sustained, the budget exhausts in ${exhaustDays.toFixed(2)} days`
              : 'at 0% errors the budget never exhausts'}
          </li>
          <li>
            A {outageMinutes}-minute full outage consumes{' '}
            {outageFraction.toFixed(1)}% of the window budget
            (uniform-traffic assumption)
          </li>
        </ul>
      )}
      <h3>Burn-rate alerting template (Workbook Ch. 5, Table 5-8)</h3>
      <ul>
        <li>
          <strong>Page:</strong> burn ≥ 14.4× over 1h confirmed over
          5m (≈2% of a 30-day budget in an hour).
        </li>
        <li>
          <strong>Page:</strong> burn ≥ 6× over 6h confirmed over
          30m (≈5% of a 30-day budget in six hours).
        </li>
        <li>
          <strong>Ticket:</strong> burn ≥ 1× over 3 days confirmed
          over 6h (≈10% of a 30-day budget in three days, for slow
          leaks).
        </li>
        <li>
          Tune thresholds to your window and budget policy; the
          template is a starting point, not a standard.
        </li>
      </ul>
      <h3>Sources and provenance</h3>
      <p>
        Vendor-adjacent and ecosystem sources are labeled in their
        kind and always paired with vendor-neutral sources in the
        units. Accelerate is survey research — correlations with
        stated method limits, not causal proof.
      </p>
      <ul>
        {dedupeSources(sources).map((source) => (
          <li key={`${source.url}-${source.title}`}>
            <a href={source.url} target="_blank" rel="noreferrer">
              {source.title}
            </a>{' '}
            ({source.kind})
          </li>
        ))}
      </ul>
    </section>
  )
}
