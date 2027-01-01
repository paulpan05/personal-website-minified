'use client'

import { dedupeSources } from '@/lib/study/source-list'
import ReferenceCoverage from '@/components/Study/ReferenceCoverage'
import StudySection, { type SectionContext } from '@/components/Study/StudySection'
import { RubricProblemPage, RubricPromptList } from '@/components/Study/RubricPractice'
import type { SectionContentProps } from '@/lib/study/types'
import { practiceRoute } from '@/lib/study/sections'

const SECTION = 'agentic-platforms' as const

export default function AgenticPlatformsSection(props: SectionContentProps) {
  const { units: UNITS, cards: CARDS, quiz: QUIZ, practice: PRACTICE, rubrics: PLATFORM_RUBRICS, sources: PLATFORM_SOURCES } = props
  return (
    <StudySection
      section={SECTION}
      units={UNITS}
      cards={CARDS}
      quiz={QUIZ}
      learnIntro={
        <>
          <p>
            Agentic Engineering teaches the vendor-neutral craft: harness
            design, context, delegation, verification, security. This
            section teaches the actual platforms — how to operate,
            configure, bound, debug and migrate between real agent
            systems across coding, research, knowledge work, data,
            browser use, personal agents, operations and frameworks.
            Tool specifics, quotas and UI live here and are dated;
            concepts and evidence live in Agentic Engineering.
          </p>
          <p>
            Every unit follows the same deep template: what it is and is
            not, access and account model, configuration and context,
            permissions and approvals, tools and connectors, delegation,
            automation, dated economics, characteristic failure modes,
            migration and exit cost, and a rubric/simulation practice
            prompt. The Accelerated plan is one platform per family
            plus the frameworks core (LangGraph, OpenAI Agents SDK,
            Claude Agent SDK, Microsoft Agent Framework); Normal covers
            the whole pool. Deferred units stay visible in the
            Accelerated plan, not hidden.
          </p>
          <p>
            This section ships {UNITS.length} units ({CARDS.length}{' '}
            cards, {QUIZ.length} quiz questions, {PRACTICE.length}{' '}
            rubric prompts). Counts are derived from the content, and
            assessment follows coverage, not a quota. Practice is
            rubric-only: configuration and permission designs and
            scenario judgments, completable on paper without a paid
            account; paid-only surfaces are labelled in the units.
            Lecture videos use the generic per-unit lecture metadata;
            a unit without uploaded lectures shows an explicit empty
            state rather than a placeholder.
          </p>
          <p>
            Evidence honesty: vendor documentation is specification for
            that vendor&apos;s own system only — mechanism,
            configuration and permissions as documented — never
            superiority, productivity or safety-in-practice evidence.
            No quota or price is stated in the core units; names,
            renames and status live in the Reference tab with as-of
            dates and a quarterly refresh rule. Anything not verified
            against official documentation is flagged there, not
            smoothed over.
          </p>
          <p>
            Authorship and self-reference disclosure: this section was
            AI-drafted from the cited official documentation and
            approved by the site owner on December 31, 2026. It was
            produced with Muse, and Muse is also one of the
            platforms studied — that unit is vendor self-description,
            disclosed in the unit itself, and must not be read as
            independent evaluation.
          </p>
        </>
      }
      todayPracticeNote="Write the configuration/permission design or scenario answer, self-judge it against its rubric, then compare with the model answer. State no quota or price you have not verified in product today."
      nextPractice={(state) => {
        const attempted = new Set(state.rubricAttempts.map((a) => a.prompt_id))
        const next = PRACTICE.find((prompt) => !attempted.has(prompt.id)) ?? PRACTICE[0]
        return next
          ? { label: `${attempted.has(next.id) ? 'Revisit prompt' : 'Next prompt'}: ${next.title}`, href: practiceRoute(SECTION, next.id) }
          : null
      }}
      practiceTab={{ id: 'practice', label: 'Practice', render: (ctx) => <Practice ctx={ctx} practice={PRACTICE} /> }}
      extraTabs={[{ id: 'reference', label: 'Reference', render: () => <Reference units={UNITS} sources={PLATFORM_SOURCES} /> }]}
      footerNote="AI-drafted from cited official documentation and owner-approved December 31, 2026. Vendor docs are specification for their own system only. Muse unit is self-referential and disclosed. No quota or price is stated in core units; dated status lives in the Reference tab."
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
        { kind: 'artifact', label: 'Write the design' },
        { kind: 'scenario', label: 'Scenario judgment' },
      ]}
      intro={
        <p>
          Write the design or scenario answer in its structured
          sections, reveal the rubric and self-judge, then compare with
          the model answer and save the attempt. Every prompt is
          completable by simulation on paper; where a surface is
          paid-only, designing its configuration is the exercise, not
          buying it. A different defensible design scores full marks
          when it meets the criterion.
        </p>
      }
    />
  )
}

export function PlatformsProblem({ promptId, practice: PRACTICE, rubrics: PLATFORM_RUBRICS }: { promptId: string; practice: SectionContentProps['practice']; rubrics: SectionContentProps['rubrics'] }) {
  return (
    <RubricProblemPage
      rubrics={PLATFORM_RUBRICS}
      section={SECTION}
      prompts={PRACTICE}
      promptId={promptId}
      backHref="/agentic-platforms?tab=practice"
    />
  )
}

function Reference({ units: UNITS, sources }: { units: SectionContentProps['units']; sources: SectionContentProps['sources'] }) {
  
  return (
    <section className="study-section study-reference">
      <h2>Reference — reading vendor docs, dated status appendix, quarterly refresh</h2>
      <ReferenceCoverage
        units={UNITS}
        appendix="vendor-doc reading rules, dated rename/status appendix, unverified-items register and quarterly refresh rule"
        covered={{
          'claude-code': 'vendor-doc reading rules',
          cursor: 'dated rename/status appendix',
          muse: 'self-reference disclosure',
        }}
      />
      <h3>How to read vendor documentation</h3>
      <ul>
        <li><strong>Specification, not evidence:</strong> official docs establish how a vendor says its own system is configured and bounded. They do not establish that it is faster, safer or better than a sibling.</li>
        <li><strong>Mechanism over marketing:</strong> permission semantics, config precedence, credential scope and audit surfaces are the load-bearing claims; capability adjectives are not.</li>
        <li><strong>Dated or it did not happen:</strong> names, modes, paths and limits change quarterly in this field. Every status claim below carries an as-of date; re-verify before relying on it.</li>
        <li><strong>No invented figures:</strong> this section states no prices and almost no quotas. Where a number appears it is official-help-derived and dated; otherwise the in-product surface is the source.</li>
        <li><strong>Self-reference:</strong> the Muse unit describes the system that produced this section. Treat it as vendor material with a disclosed conflict.</li>
      </ul>
      <h3>Dated status and rename appendix (as of 2026-12-31)</h3>
      <ul>
        <li>Gemini CLI → Antigravity: personal/Google AI plan users moved to Antigravity CLI (agy) on 2026-06-18; Gemini CLI remains for Code Assist Standard/Enterprise and paid API/Vertex credentials. Config paths and modes differ by account type.</li>
        <li>Cursor → Grok Build: desktop app renamed 2026-11-30 after the SpaceX acquisition; CLI merged into the Grok Build TUI; docs at docs.grok.com/build; .cursor config still loads; @Cursor mentions moved to @Build in December 2026. Reported docs/changelog disagreement on .mdc rule loading — verify in product.</li>
        <li>Gemini Spark → Gemini Tasks: renamed around October 2026, broader rollout 2026-11-17; tasks/schedules carried over. Not the Google Tasks to-do app. Official help states at most 15 tasks running at once (as of 2026-12-31).</li>
        <li>Intercom → Fin: company renamed Fin on 2026-05-12; Intercom remains the helpdesk platform name; Salesforce acquisition reported closed 2026-09-10.</li>
        <li>Devin Playbooks/Knowledge → Skills: new accounts from 2026-10-24 start with Skills and have no Playbooks; Knowledge deprecated into Skills in Plugins; API v3 supersedes v1/v2.</li>
        <li>ChatGPT Atlas retired 2026-08-09; agent surfaces merged through Chat/Work into normal chat by December 2026; the cloud browser is a separate remote computer, not Atlas.</li>
        <li>Perplexity Deep Research sits inside Perplexity Computer (also Portable Computer on user hardware); report mode and agent platform must not be conflated.</li>
        <li>Claude Cowork: Chat and Cowork merging into one entry point in staged rollout; scheduled tasks run remotely unless local files/apps are required.</li>
        <li>Zapier Agents → AI by Zapier: migration toward AI steps in the Zap editor reported 2026-10-06 with no Agents turn-off date set; verify current state before building on either surface.</li>
        <li>Salesforce Agentforce: topics renamed subagents and Topic Selector renamed Agent Router reported April 2026; verify current naming in org documentation.</li>
        <li>OpenAI dots: launched 2026-09-29, expanded to Plus and EEA/UK/Switzerland 2026-12-02; workspace controls separate browser/network/computer/password-manager access.</li>
        <li>Manus 2.0 launched 2026-09-28; reach extensions are Cloud Browser, Browser Operator, connectors and Studio local access.</li>
        <li>Microsoft Agent Framework is the Semantic Kernel + AutoGen successor; AutoGen archived October 2026 (no security fixes — migrate or isolate); Semantic Kernel keeps critical fixes.</li>
        <li>Google ADK 2.0 reorganised around graph workflows (Python GA May 2026, other languages following); multi-language support varies by feature.</li>
        <li>CrewAI documentation is versioned (unit cites v1.15.55); OpenAI Agents SDK was still 0.x in late-2026 reports — pin versions.</li>
      </ul>
      <h3>Unverified or partially verified items (flagged, not stated as fact)</h3>
      <ul>
        <li>Antigravity CLI config paths/modes beyond the official CLI overview were cross-checked against secondary summaries of official docs; re-verify exact paths in the current docs before scripting against them.</li>
        <li>Gemini in Chrome daily task caps by plan appear in secondary reports only; no cap is stated in the unit.</li>
        <li>Microsoft Copilot Cowork general-availability date, Work IQ grounding details and Studio connector specifics beyond Microsoft Learn pages cited are secondary-reported.</li>
        <li>Julius-class data tools are treated at family level only; no Julius-specific mechanism is claimed without official documentation.</li>
        <li>Muse internal architecture beyond Meta&apos;s public material is not claimed; the unit rests on official public posts/help and is self-referential regardless.</li>
        <li>OpenClaw and Manus mechanism details were verified against official docs sites; exact version-specific behaviour should be re-checked against the installed release.</li>
        <li>All prices, quotas, credit allowances and plan inclusions across every platform: deliberately unstated; check in product.</li>
      </ul>
      <h3>Quarterly refresh rule</h3>
      <p>
        Every quarter: re-verify platform names and status, official
        documentation URLs, rename/migration state and any dated
        figure; re-derive the pool against the plan criteria (domain
        coverage, adoption/longevity, official-docs depth, mechanism
        distinctness, open option per family, assessability without a
        paid account); add or retire units with a changelog entry
        here. If a refresh is missed by more than one quarter, this
        appendix is stale and status claims must be re-verified before
        use. Last refreshed: 2026-12-31.
      </p>
      <h3>Sources and provenance</h3>
      <p>
        One official documentation/help source per platform, plus
        cross-cutting specifications and taxonomies. Vendor provenance
        and conflicts ride in the source titles. Secondary comparisons
        informed pool derivation only and are not cited as authority.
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
