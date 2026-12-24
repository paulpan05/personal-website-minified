/**
 * Leadership rubric judging content for the PRACTICE prompts in
 * content.ts. Rubrics judge artifact properties (alternatives
 * considered, assumptions stated, trade-offs explicit, closure
 * owned) — never agreement with the model answer's specific choice.
 * A different transport/artifact choice scores full marks when the
 * reasoning meets the criterion. Scenarios and figures are
 * hypothetical exercise assumptions, labeled as such.
 */

import type { PromptRubric, RubricCriterion } from '@/lib/study/types'
import { LEADERSHIP_SOURCES } from '@/lib/study/leadership/content'
import { RUBRICS_A } from './units-a'
import { RUBRICS_B } from './units-b'
import { RUBRICS_C } from './units-c'

const c = (
  id: string,
  section: string,
  points: number,
  criterion: string,
  guidance: string,
): RubricCriterion => ({ id, section, criterion, points, guidance })

const PILOT_RUBRICS: PromptRubric[] = [
  {
    promptId: 'design-doc-full',
    totalPoints: 100,
    criteria: [
      c('ddf-context', 'context', 12, 'Context states problem, current design, constraints, labeled assumptions', 'Strong: polling design and its costs described before any proposal; user/update figures explicitly labeled assumptions with arithmetic shown; affected teams and decision deadline named. Weak: proposal first, or invented figures presented as measurements.'),
      c('ddf-goals', 'goals-and-non-goals', 7, 'Goals are checkable outcomes', 'Strong: latency/traffic/battery goals a reviewer can verify after launch, each with a measurement. Weak: activities (“build WebSockets”) or aspirations (“fast, scalable”).'),
      c('ddf-non-goals', 'goals-and-non-goals', 7, 'Non-goals deliberately exclude plausible scope', 'Strong: excludes things a reader might expect (chat, presence, marketing push, exactly-once delivery) and says where they would be decided instead. Weak: negated aspirations (“no downtime”).'),
      c('ddf-proposal', 'proposal', 8, 'Proposal is concrete enough to be wrong', 'Strong: transport, connection lifecycle, delivery semantics (at-least-once vs at-most-once), ordering, and offline catch-up all specified. Weak: “real-time architecture with appropriate caching.”'),
      c('ddf-proposal-failure', 'proposal', 8, 'Failure behavior specified', 'Strong: disconnect/reconnect, duplicate and out-of-order delivery, server restart, and client fallback (e.g. resume polling) each have a stated behavior. Weak: happy path only.'),
      c('ddf-alternatives', 'alternatives', 12, 'At least two real alternatives with strong/weak points', 'Strong: e.g. tuned polling, long-polling/SSE, WebSockets, managed push — each could plausibly meet the goals, each credited with what it does better. Weak: strawmen dismissed in a line.'),
      c('ddf-alternatives-why', 'alternatives', 8, 'Each alternative loses on a named trade-off', 'Strong: the deciding trade-off is tied to the goals (latency floor, connection cost, mobile battery, operational burden). Weak: “more complex” with no axis.'),
      c('ddf-tradeoffs', 'tradeoffs', 14, 'Decision trade-offs explicit, with revisit triggers', 'Strong: what the chosen design gives up, why that is acceptable now, assumptions it rests on, and evidence that would reopen it. Weak: chosen design presented as strictly better on every axis.'),
      c('ddf-rollout', 'rollout', 7, 'Staged rollout with measurement thresholds', 'Strong: flag/cohort stages, success and error metrics with numeric thresholds, and who watches them. Weak: “launch and monitor.”'),
      c('ddf-rollback', 'rollout', 7, 'Rollback trigger and mechanics', 'Strong: explicit trigger (metric + threshold + window) and a rehearsed path back to polling that clients already support. Weak: rollback mentioned without trigger or mechanism.'),
      c('ddf-risks', 'risks', 10, 'Risks mitigated; open questions owned', 'Strong: top risks (connection storms, battery, abuse) with mitigations; every open question has an owner/decider and deadline. Weak: risk list with no mitigation, or open questions with no owner.'),
    ],
    modelAnswer: {
      context: 'Assumptions (hypothetical, stated for the exercise): 200k daily users, each polling every 60s while the app is open ≈ 200,000 × (1/60) ≈ 3,300 requests/sec average, most returning “no change.” Updates are visible up to 60s late. Constraints: web + iOS/Android clients, backend platform team owns connection infrastructure, decision needed before quarterly planning. Problem: stale-feeling updates and wasted polling traffic; not chat-grade latency.',
      'goals-and-non-goals': 'Goals: p95 update visibility under 5 seconds from server commit; polling traffic eliminated for connected clients; no measurable battery regression on mobile (push channel only, no persistent socket on mobile). Non-goals: chat/presence/typing indicators, marketing push, exactly-once delivery, and changing the task data model — each would need its own decision.',
      proposal: 'Server-sent events (SSE) for web: one HTTP connection per client, server pushes task-change events with monotonic per-user sequence numbers; client applies idempotently and refetches on sequence gap. Mobile uses the platform push channel (APNs/FCM) as a wake-up signal, then fetches changes — no persistent socket. Delivery is at-least-once; duplicates are harmless because events carry IDs and versions. On disconnect, web reconnects with last-seen sequence and replays or refetches; if push is unavailable, clients fall back to 60s polling automatically.',
      alternatives: 'Tuned polling (15s + conditional requests): simplest, no new infrastructure, but latency floor is the interval and traffic grows linearly — loses on the latency goal. Long-polling: near-real-time and simple, but holds a request per client and complicates load balancing — loses on connection cost at our assumed scale. WebSockets: bidirectional and lowest latency, but we need server→client only; pays protocol, proxy, and mobile-battery complexity for capability we excluded in non-goals. Managed push service: fastest to ship, but adds vendor dependency and per-message cost for web, and data-residency review — loses on operational/control trade-off, revisit if team capacity shrinks.',
      tradeoffs: 'Chosen: SSE (web) + platform push wake-up (mobile) + polling fallback. We give up sub-second latency and bidirectional features, and accept at-least-once duplicates handled client-side. Acceptable because goals are 5s visibility, not chat. Revisit triggers: if presence/chat enters scope, if connected-client count grows 10× past assumption, or if SSE connection cost dominates platform spend — any of these reopens WebSockets/managed options.',
      rollout: 'Stage 1: internal users behind a flag, measure connection count, event latency p95, error rate. Stage 2: 5% of web users, compare API traffic and update-visibility against polling cohort. Stage 3: full web, then mobile wake-up. Thresholds stated per stage; platform team owns the dashboard. Rollback: flag off returns all clients to polling, which remains supported throughout rollout; trigger is p95 visibility worse than the polling baseline or error rate above the stated threshold for 30 minutes.',
      risks: 'Risks: reconnect storms after a deploy (mitigation: jittered backoff, connection draining); silent event loss (sequence gaps trigger refetch; gap rate is a rollout metric); battery complaints on mobile (wake-up only, no socket; measure). Open questions: event retention window for replay (owner: backend lead, decide before stage 2); per-user connection cap for multi-tab (owner: web lead).',
    },
    sources: [
      LEADERSHIP_SOURCES.swe,
      LEADERSHIP_SOURCES.reilly,
      LEADERSHIP_SOURCES.engPractices,
    ],
  },
  {
    promptId: 'design-doc-triage',
    totalPoints: 100,
    criteria: [
      c('ddt-decisions', 'decisions', 30, 'Artifact matches decision state for each request', 'Strong: (a) change description, no doc; (b) full design doc; (c) short ADR recording the made decision. Any choice scores if the decision-state reasoning is explicit. Weak: design doc for everything, or proposal written after the fact.'),
      c('ddt-reasoning', 'reasoning', 40, 'Justified by reversibility, blast radius, alternatives, teams', 'Strong: each choice cites the deciding factors — (a) trivial/reversible/single-team, (b) hard-to-reverse, six services, two real candidates, (c) decision already made, recurring question needs a record. Weak: “team process requires it” with no factor analysis.'),
      c('ddt-closure', 'closure-plan', 30, 'Closure plan names decider, escalation, deadline, dissent record', 'Strong: blocking thread gets a named decider (tech lead or broader discussion), a date before the planning deadline, technical-facts-over-opinions standard, dissent + revisit trigger recorded in the doc. Weak: “keep discussing until consensus” or author unilaterally resolving.'),
    ],
    modelAnswer: {
      decisions: '(a) Change description only — what/why in the diff. (b) Full design doc with alternatives and migration/rollback plan. (c) Short ADR: context, decision, alternatives considered, trade-off. (d) Escalation to a named decider this week, not more comment rounds.',
      reasoning: '(a) One team, one-line revert, no alternatives: a doc costs more than the decision. (b) Six services, hard-to-reverse migration, two plausible libraries: blast radius and irreversibility earn the full artifact, and affected teams must review before commitment. (c) The decision is already made; the recurring question needs a historical record (ADR), not a fake proposal. Writing a design doc now would be justification theater.',
      'closure-plan': 'Author summarizes the blocking thread as the two positions with their evidence, names the tech lead as decider, and sets a decision date before Friday planning. If the decider cannot settle it, escalate to a short meeting with both reviewers — technical facts and data overrule preference. Record the decision, the dissent, and the revisit trigger (e.g. migration pilot results) in the doc, resolve the thread, and notify all reviewers. Do not let it sit, and do not start the migration on an unrecorded assumption.',
    },
    sources: [
      LEADERSHIP_SOURCES.swe,
      LEADERSHIP_SOURCES.reilly,
      LEADERSHIP_SOURCES.engPractices,
    ],
  },
]

export const LEADERSHIP_RUBRICS: PromptRubric[] = [...RUBRICS_A, ...PILOT_RUBRICS, ...RUBRICS_B, ...RUBRICS_C]
