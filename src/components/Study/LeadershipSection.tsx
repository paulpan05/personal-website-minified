'use client'

import Link from 'next/link'
import StudySection, {
  useSectionState,
  type SectionContext,
} from '@/components/Study/StudySection'
import { RubricAttemptView } from '@/components/Study/RubricPractice'
import { CARDS, PRACTICE, QUIZ, UNITS } from '@/lib/study/leadership/content'
import { rubricForPrompt } from '@/lib/study/rubric-registry'
import { practiceRoute } from '@/lib/study/sections'
import { attemptTrend, trendLabel } from '@/lib/study/history-logic'

const SECTION = 'leadership' as const

export default function LeadershipSection() {
  return (
    <StudySection
      section={SECTION}
      units={UNITS}
      cards={CARDS}
      quiz={QUIZ}
      learnIntro={
        <>
          <p>
            Senior scope and project leadership for engineers who have
            shipped software on a team — no coding prerequisite, and no
            assumed title. Basics here means scope and communication
            fundamentals, not management theory.
          </p>
          <p>
            Pilot: this section currently ships {UNITS.length}{' '}
            {UNITS.length === 1 ? 'unit' : 'units'} ({CARDS.length} cards,{' '}
            {QUIZ.length} quiz questions, {PRACTICE.length} rubric
            prompts) ahead of the full module, so format and level can be
            judged before the rest is built. Counts are derived from the
            content, and assessment follows coverage, not a quota.
          </p>
          <p>
            Lectures in this section are short-only by design —
            leadership is judgment, not derivation, so there is no
            deep-dive tier. The pilot unit’s short lecture is not
            uploaded yet; the assigned reading is the spine until then.
          </p>
          <p>
            Provenance caveat: the assigned practitioner books are
            experience reports, not controlled evidence. Treat every
            framework as a hypothesis to test on your current team.
            Practice rubrics judge artifact properties — alternatives
            considered, assumptions stated, trade-offs explicit — never
            agreement with a canonical answer.
          </p>
        </>
      }
      todayPracticeNote="Write the artifact, self-judge it against its rubric, then compare with the model answer. One prompt per study session is plenty; revisit after trying the skill at work."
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
      ]}
      footerNote="Practitioner books are experience reports, not controlled evidence; frameworks are hypotheses to test on your current team. Rubrics and model answers are original synthesis traceable to the cited sources; scenario figures are hypothetical exercise assumptions."
    />
  )
}

function Practice({ ctx }: { ctx: SectionContext }) {
  return (
    <section className="study-section">
      <h2>Practice — {PRACTICE.length} prompts, self-judged against rubrics</h2>
      <p>
        Write the artifact in its structured sections, reveal the rubric
        and self-judge, then compare with the model answer and save the
        attempt. Every save is a new versioned attempt; history stays
        reviewable on each prompt page. A different decision than the
        model answer scores full marks when the reasoning meets the
        criterion.
      </p>
      {(['artifact', 'scenario'] as const).map((kind) => (
        <div key={kind} className="study-practice-group">
          <h3>{kind === 'artifact' ? 'Write the artifact' : 'Scenario judgment'}</h3>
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

/** Standalone per-prompt page body (/leadership/practice/[promptId]). */
export function LeadershipProblem({ promptId }: { promptId: string }) {
  const { ctx, error } = useSectionState(SECTION)
  const prompt = PRACTICE.find((p) => p.id === promptId)
  if (!prompt) return null
  const at = PRACTICE.indexOf(prompt)
  const prev = PRACTICE[at - 1]
  const next = PRACTICE[at + 1]
  return (
    <div className="study-study">
      <nav className="study-problem-nav" aria-label="Problem navigation">
        <Link href="/leadership?tab=practice">← All prompts</Link>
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
  return (
    <section className="study-section study-reference">
      <h2>Reference — design-doc frameworks</h2>
      <p>
        Provenance: practitioner books are experience reports, not
        controlled evidence. These frameworks are hypotheses to test on
        your current team; where this page prescribes a template, it is
        labeled synthesis in the unit content.
      </p>
      <h3>Template skeleton (synthesis)</h3>
      <ol>
        <li>TL;DR — decision requested, in three sentences.</li>
        <li>Context &amp; scope — facts, problem, constraints, assumptions.</li>
        <li>Goals (checkable) &amp; non-goals (deliberate exclusions).</li>
        <li>Proposed design — concrete enough to be wrong, failure behavior included.</li>
        <li>Alternatives considered — real options, strong/weak points, why each lost.</li>
        <li>Trade-offs &amp; decision — what you give up, revisit triggers.</li>
        <li>Rollout &amp; measurement — stages, thresholds, rollback.</li>
        <li>Risks &amp; open questions — mitigations, owners, deciders, deadlines.</li>
      </ol>
      <h3>Which artifact?</h3>
      <ul>
        <li>
          <strong>Full design doc</strong> — decision open, real
          alternatives, cross-team impact, or hard to reverse.
        </li>
        <li>
          <strong>Short ADR</strong> — decision already made; record
          context, choice, alternatives, trade-off.
        </li>
        <li>
          <strong>Change description / conversation</strong> — small,
          obvious, reversible, single-team, no real alternatives.
        </li>
      </ul>
      <h3>Driving review to closure</h3>
      <ul>
        <li>Name reviewers, deciders, and a decision deadline up front.</li>
        <li>Every thread ends resolved, deferred with a revisit trigger, or escalated.</li>
        <li>Technical facts and data overrule opinions and preferences.</li>
        <li>Approval is a decision, not unanimity — record dissent and decide.</li>
        <li>After approval: one canonical owned copy, archived; deprecate when stale.</li>
      </ul>
      <h3>Sources</h3>
      <ul>
        {UNITS.flatMap((unit) => unit.sources).map((source) => (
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
