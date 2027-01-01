'use client'

import { dedupeSources } from '@/lib/study/source-list'
import ReferenceCoverage from '@/components/Study/ReferenceCoverage'
import StudySection, { type SectionContext } from '@/components/Study/StudySection'
import { RubricProblemPage, RubricPromptList } from '@/components/Study/RubricPractice'
import { useEstimatorFields as useFields } from '@/lib/study/use-estimator-fields'
import type { SectionContentProps } from '@/lib/study/types'
import { practiceRoute } from '@/lib/study/sections'

const SECTION = 'agentic-engineering' as const

export default function AgenticEngineeringSection(props: SectionContentProps) {
  const { units: UNITS, cards: CARDS, quiz: QUIZ, practice: PRACTICE, rubrics: AGENTIC_RUBRICS, sources: AGENTIC_SOURCES } = props
  return (
    <StudySection
      section={SECTION}
      units={UNITS}
      cards={CARDS}
      quiz={QUIZ}
      learnIntro={
        <>
          <p>
            Imagine asking an AI assistant to organize a community event:
            it can prepare a schedule, draft invitations, and check for
            conflicts — but you still decide what it may access, which
            decisions need your approval, and how to check the result.
            The same shape holds for personal work (planning a trip,
            sorting household paperwork) and professional work alike.
          </p>
          <p>
            Agentic engineering is the work of designing the system around
            an AI agent — its context, tools, delegation contracts, checks,
            approvals, and audit trail — so a human stays responsible for
            the result. It is broader than software engineering: research,
            writing, operations, ministry/community work, and personal
            work are in scope, and the software unit is the deepest
            evidence chapter, not the boundary. The Accelerated plan is
            the foundations, harness, context, orchestration, verification,
            security, economics, and failure-modes core; Normal adds
            planning/search, connectors/protocols, production operation,
            and the three domain units. Deferred units stay visible in
            the Accelerated plan, not hidden.
          </p>
          <p>
            This section ships {UNITS.length} units ({CARDS.length} cards,{' '}
            {QUIZ.length} quiz questions, {PRACTICE.length} rubric
            prompts). Counts are derived from the content, and assessment
            follows coverage, not a quota. Practice is rubric-only:
            artifacts and scenarios self-judged against rubrics, with
            calculation prompts judged on the arithmetic. Every unit has
            Short and Deep-dive lecture videos in its Learn view.
          </p>
          <p>
            Evidence honesty: quantitative claims carry a strength label —
            [RCT] randomized, [Field] field study, [Survey] self-report,
            [Taxonomy] expert framework, [Spec] official protocol,
            [Benchmark] published methodology with validity caveats,
            [Synthesis] our integration where no vetted source settles it.
            Vendor-authored studies are labelled with their conflict and
            never used as neutral productivity evidence. Evidence as of
            December 2026; fast-staling names and versions live in the
            Reference tab with as-of dates.
          </p>
          <p>
            Authorship disclosure: this section was AI-drafted from the
            cited sources under the evidence rules above and approved by
            the site owner on December 31, 2026. Approval is the
            owner&apos;s stated decision; it is not a claim that every
            line was human-written.
          </p>
        </>
      }
      todayPracticeNote="Write the artifact or scenario answer, self-judge it against its rubric (check the arithmetic where the rubric carries numbers), then compare with the model answer."
      nextPractice={(state) => {
        const attempted = new Set(state.rubricAttempts.map((a) => a.prompt_id))
        const next = PRACTICE.find((prompt) => !attempted.has(prompt.id)) ?? PRACTICE[0]
        return next
          ? { label: `${attempted.has(next.id) ? 'Revisit prompt' : 'Next prompt'}: ${next.title}`, href: practiceRoute(SECTION, next.id) }
          : null
      }}
      practiceTab={{ id: 'practice', label: 'Practice', render: (ctx) => <Practice ctx={ctx} practice={PRACTICE} /> }}
      extraTabs={[{ id: 'reference', label: 'Reference', render: () => <Reference units={UNITS} sources={AGENTIC_SOURCES} /> }]}
      footerNote="AI-drafted from the cited sources and owner-approved December 31, 2026. Rubrics and model answers are original synthesis traceable to the cited sources; scenario figures are hypothetical exercise assumptions. Evidence labels state design strength; vendor-authored evidence is labelled, never neutral proof."
    />
  )
}

function Practice({ ctx, practice: PRACTICE }: { ctx: SectionContext; practice: SectionContentProps['practice'] }) {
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
          Write the artifact or scenario answer in its structured sections,
          reveal the rubric and self-judge, then compare with the model
          answer and save the attempt. Calculation prompts are judged on
          the arithmetic as well as the reasoning; a different defensible
          decision scores full marks when it meets the criterion.
        </p>
      }
    />
  )
}

export function AgenticProblem({ promptId, practice: PRACTICE, rubrics: AGENTIC_RUBRICS }: { promptId: string; practice: SectionContentProps['practice']; rubrics: SectionContentProps['rubrics'] }) {
  return (
    <RubricProblemPage
      rubrics={AGENTIC_RUBRICS}
      section={SECTION}
      prompts={PRACTICE}
      promptId={promptId}
      backHref="/agentic-engineering?tab=practice"
    />
  )
}

function FieldInputs({ fields, errors }: { fields: Array<{ label: string; value: string; set: (v: string) => void }>; errors: string[] }) {
  return (
    <>
      <div className="study-estimator">
        {fields.map((f) => (
          <label key={f.label}>
            {f.label}{' '}
            <input inputMode="decimal" value={f.value} onChange={(e) => f.set(e.target.value)} />
          </label>
        ))}
      </div>
      {errors.length > 0 && (
        <ul className="study-inline-error" role="alert">
          {errors.map((error) => (<li key={error}>{error}</li>))}
        </ul>
      )}
    </>
  )
}

function Reference({ units: UNITS, sources }: { units: SectionContentProps['units']; sources: SectionContentProps['sources'] }) {
  const calc = useFields('agentic-cost', [
    ['Attempts per task (mean)', '2', { min: 0, exclusiveMin: true }],
    ['Model/tool cost per attempt ($)', '0.40', { min: 0 }],
    ['Human review minutes per task', '6', { min: 0 }],
    ['Human cost per hour ($)', '60', { min: 0 }],
    ['Success rate per task (%)', '80', { min: 0, max: 100, exclusiveMin: true }],
    ['Rework/cleanup minutes per failed task', '15', { min: 0 }],
  ])
  const [attempts, costPerAttempt, reviewMin, hourly, successPct, reworkMin] = calc.nums
  const modelCost = attempts * costPerAttempt
  const humanCost = (reviewMin / 60) * hourly
  const reworkCost = (1 - successPct / 100) * (reworkMin / 60) * hourly
  const perTask = modelCost + humanCost + reworkCost
  const perSolved = perTask / (successPct / 100)
  
  return (
    <section className="study-section study-reference">
      <h2>Reference — evidence labels, cost per solved task, fast-staling register</h2>
      <ReferenceCoverage
        units={UNITS}
        appendix="evidence-label key, cost-per-solved-task calculator, and dated fast-staling register"
        covered={{
          'what-agentic-engineering-is': 'evidence-label key',
          'economics-model-routing': 'cost-per-solved-task calculator',
          'connectors-protocols-supply-chain': 'fast-staling register (spec versions)',
        }}
      />
      <h3>Evidence-strength labels (used in every unit)</h3>
      <ul>
        <li><strong>[RCT]</strong> randomized controlled trial.</li>
        <li><strong>[Field]</strong> real-work study without random assignment (a randomized workplace trial is [RCT]).</li>
        <li><strong>[Survey]</strong> self-report survey (for example DORA).</li>
        <li><strong>[Taxonomy]</strong> expert framework (OWASP, MAESTRO, NIST) — categories, not prevalence.</li>
        <li><strong>[Spec]</strong> official protocol or specification.</li>
        <li><strong>[Benchmark]</strong> published methodology, taught with validity/contamination caveats.</li>
        <li><strong>[Synthesis]</strong> our integration; no vetted source settles it, and the text says so.</li>
        <li><strong>[Case]</strong> labelled case study. Version 1 includes no owner case studies, so no general claim rests on one.</li>
      </ul>
      <h3>Cost per solved task calculator (AE13 model)</h3>
      <p>
        Cost per solved task = (attempts × cost per attempt + review
        minutes/60 × hourly cost + expected rework/cleanup cost) ÷
        success rate. Human review time is a
        cost, retries multiply model cost, and a cheaper attempt that
        lowers the success rate can raise the cost per solved task. Inputs
        are your assumptions; no named model or price is stated here
        because prices fast-stale.
      </p>
      <FieldInputs fields={calc.fields} errors={calc.errors} />
      {calc.errors.length === 0 && (
        <ul className="study-estimator-results">
          <li>Model/tool cost per task: ${modelCost.toFixed(2)}</li>
          <li>Human review cost per task: ${humanCost.toFixed(2)}</li>
          <li>Expected rework/cleanup cost per task: ${reworkCost.toFixed(2)}</li>
          <li>Total per attempted task: ${perTask.toFixed(2)}</li>
          <li>Cost per solved task at {successPct}% success: ${perSolved.toFixed(2)}</li>
        </ul>
      )}
      <h3>Fast-staling register (as of December 2026)</h3>
      <p>
        Core units cite mechanisms; names and numbers that stale quickly
        live here with refresh triggers. Proposed cadence: this register
        quarterly, evidence units every six months or on a new
        RCT/DORA/OWASP release, full section annually.
      </p>
      <ul>
        <li>Named models/tools/harnesses, prices, quotas, subscription tiers — deliberately not stated in core units; refresh trigger: any pricing/model change you rely on.</li>
        <li>MCP and A2A specification versions and governance — check the official specifications linked in Sources; refresh trigger: new spec release.</li>
        <li>Benchmark leaderboards, scores, saturation status (SWE-bench family and others) — scores are not capability constants; refresh trigger: new validity audit.</li>
        <li>Columbia COMS W4995 §009 and CMU program curricula — structure references only; refresh trigger: new term/programme iteration.</li>
        <li>OWASP Agentic Top 10 (2026 edition, published 2025-12-09) and CSA MAESTRO (2025-02-06) — refresh trigger: revised taxonomy.</li>
        <li>METR and DORA latest waves — early-2025 METR result is marked out-of-date by METR; refresh trigger: new wave.</li>
        <li>OpenTelemetry GenAI semantic conventions stability status — refresh trigger: stability promotion.</li>
      </ul>
      <h3>Sources and provenance</h3>
      <p>
        Vendor/industry sources support specs and mechanisms only, never
        neutral productivity evidence. Conflicts and funding notes ride in
        the source titles; where funding is not yet verified the title
        says so rather than inventing it.
      </p>
      <ul>
        {dedupeSources(sources).map((source) => (
          <li key={`${source.url}-${source.title}`}>
            <a href={source.url} target="_blank" rel="noreferrer">{source.title}</a> ({source.kind})
          </li>
        ))}
      </ul>
    </section>
  )
}
