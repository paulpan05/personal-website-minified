import type {
  CitationFields,
  Flashcard,
  PracticePrompt,
  QuizQuestion,
  SourceLink,
  StudyUnit,
} from '@/lib/study/types'

/**
 * Leadership section (Dec 24, 2026): full module L1-L10;
 * `design-docs` (roadmap L2) shipped first as pilot. Counts are coverage-derived
 * from the checklist below, never quotas; copy derives counts from
 * these arrays.
 *
 * Coverage checklist (assessable claim -> assessment):
 *  1. Design doc purpose: pre-implementation decision + trade-offs,
 *     historical record            -> card purpose, quiz q-purpose, prompt full
 *  2. Primary audience / decision-makers named
 *                                   -> card audience, quiz q-audience
 *  3. Singular purpose; don't mix document types
 *                                   -> card singular-purpose, quiz q-mixed-doc
 *  4. Context/scope: objective facts before proposal
 *                                   -> card context, prompt full (context)
 *  5. Goals checkable; non-goals are deliberate exclusions
 *                                   -> cards goals, non-goals; quiz q-non-goal;
 *                                      prompt full (goals-and-non-goals)
 *  6. Alternatives real, strong/weak points, why each lost
 *                                   -> card alternatives, quiz q-strawman,
 *                                      prompt full (alternatives)
 *  7. Trade-offs explicit; decision inputs + revisit triggers
 *                                   -> card tradeoffs, quiz q-revisit,
 *                                      prompt full (tradeoffs)
 *  8. Cross-cutting concerns + expert review (security/privacy/…)
 *                                   -> card cross-cutting, quiz q-cross-cutting
 *  9. When NOT to write one (small/obvious/reversible/single-team)
 *                                   -> card when-not, quiz q-when-not,
 *                                      prompt triage
 * 10. Concrete-and-wrong beats vague (invites correction)
 *                                   -> card wrong-vs-vague, quiz q-vague
 * 11. Driving threads to closure: deciders, comment resolution,
 *     escalation instead of letting it sit
 *                                   -> cards closure, escalation;
 *                                      quiz q-closure; prompt triage
 * 12. Rollout, risks, rollback, success measurement
 *                                   -> card rollout, quiz q-rollout,
 *                                      prompt full (rollout, risks)
 * 13. Ownership, canonical copy, archive/deprecate when stale
 *                                   -> card ownership, quiz q-stale
 * 14. Short, reader-optimized, TL;DR up front
 *                                   -> card length (quiz: entailed by
 *                                      q-audience/q-mixed-doc, no separate item)
 * 15. Doc vs ADR vs spec vs change description
 *                                   -> card doc-vs-adr, quiz q-adr, prompt triage
 * 16. Approval is a decision, not unanimous enthusiasm
 *                                   -> quiz q-approval (card: entailed by
 *                                      closure/escalation cards)
 *
 * Provenance: practitioner books are experience reports, not
 * controlled evidence. Frameworks here are hypotheses to test on
 * your current team; the rubric judges artifact properties
 * (alternatives considered, assumptions stated, trade-offs
 * explicit), never agreement with a canonical answer.
 */

import { CARDS_A, PRACTICE_A, QUIZ_A, UNITS_A } from './units-a'
import { CARDS_B, PRACTICE_B, QUIZ_B, UNITS_B } from './units-b'
import { CARDS_C, PRACTICE_C, QUIZ_C, UNITS_C } from './units-c'

const SWE = 'https://abseil.io/resources/swe-book/html/ch10.html'
const REILLY =
  'https://www.oreilly.com/library/view/the-staff-engineers/9781098118723/'
const ENG_PRACTICES = 'https://google.github.io/eng-practices/'

function src(title: string, url: string, kind: string): SourceLink {
  return { title, url, kind }
}

export const LEADERSHIP_SOURCES = {
  swe: src(
    'Software Engineering at Google (Winters, Manshreck & Wright, eds., O’Reilly 2020) — Ch. 10, Documentation (free official HTML edition)',
    SWE,
    'practitioner book (assigned; experience report)',
  ),
  reilly: src(
    'The Staff Engineer’s Path (Tanya Reilly, O’Reilly 2022) — Ch. 5, Leading Big Projects',
    REILLY,
    'practitioner book (assigned; experience report)',
  ),
  engPractices: src(
    'Google Engineering Practices Documentation — Code Reviewer’s Guide & CL Author’s Guide',
    ENG_PRACTICES,
    'official documentation',
  ),
}

const sweRef = (locator: string): CitationFields => ({
  sourceRefs: [{ sourceId: 'swe-at-google', locator }],
})
const reillyRef = (locator: string): CitationFields => ({
  sourceRefs: [{ sourceId: 'reilly-staff-engineers-path', locator }],
})
const engRef = (locator: string): CitationFields => ({
  sourceRefs: [{ sourceId: 'google-eng-practices', locator }],
})
const synth = (justification: string): CitationFields => ({
  synthesis: { justification },
})

const PILOT_UNITS: StudyUnit[] = [
  {
    id: 'design-docs',
    title: 'Design docs / RFCs that get decisions',
    module: 'Decisions',
    reading:
      'Winters, Manshreck & Wright (eds.), Software Engineering at Google, Ch. 10 “Documentation” (Design Docs, Know Your Audience, Documentation Reviews) + Ch. 1 on trade-offs and revisiting decisions; Reilly, The Staff Engineer’s Path, Ch. 5 “Leading Big Projects” (RFC outline and driving a project to a decision); Google Engineering Practices Documentation, “The Standard of Code Review” and “What to look for in a code review”. No coding prerequisite; assumes you have shipped software on a team and sat through at least one design discussion.',
    hours: 6,
    normalWeek: 1,
    accelerated: true,
    notes: [
      {
        text: 'A design doc is a pre-implementation decision artifact: goals, implementation strategy, and key decisions with their trade-offs — written before the code, so disagreement surfaces while changing course is still cheap.',
        ...sweRef('Ch. 10, Design Docs'),
      },
      {
        text: 'Name the primary audience and the decision-makers. A design document often has to persuade decision-makers; writing only for yourself (or for everyone at once) is the classic failure.',
        ...sweRef('Ch. 10, Know Your Audience'),
      },
      {
        text: 'One document, one purpose. Design docs, reference docs, tutorials, and landing pages are different types; mixing them produces the monolithic page nobody reads.',
        ...sweRef('Ch. 10, Documentation Types'),
      },
      {
        text: 'Context and scope come before the proposal: the current system, the problem, and the constraints, stated as objective facts a reviewer can check. Reviewers first judge whether you understood the problem.',
        ...synth(
          'Original template synthesis for design-docs: section ordering (context before proposal) is this unit’s prescribed structure, consistent with Reilly Ch. 5 RFC practice but not quoted from it.',
        ),
      },
      {
        text: 'Goals are outcomes a reviewer can verify after launch; non-goals are things a reasonable reader might expect that you are deliberately not doing. Non-goals bound the review as much as goals do.',
        ...synth(
          'Original template synthesis for design-docs: checkable-goals / deliberate-non-goals framing is this unit’s rubric standard, derived from the goals emphasis in SWE at Google Ch. 10, Design Docs.',
        ),
      },
      {
        text: 'Alternatives considered is where the decision is earned: real designs that could plausibly meet the goals, each with strong and weak points and the trade-off that made it lose.',
        ...sweRef('Ch. 10, Design Docs'),
      },
      {
        text: 'Cross-cutting concerns belong in the doc and get expert review: security, privacy, internationalization, storage, observability — the canonical templates force these questions early.',
        ...sweRef('Ch. 10, Design Docs'),
      },
      {
        text: 'Concrete and wrong beats vague. A specific proposal gives reviewers something to correct; a vague one collects vague approval and defers every real disagreement to implementation.',
        ...reillyRef('Ch. 5, Leading Big Projects (RFCs)'),
      },
      {
        text: 'Once approved, the doc is a historical record and a yardstick: archive it, and re-check before launch whether the stated goals are still the goals — adjust the doc or the product if they diverged.',
        ...sweRef('Ch. 10, Design Docs'),
      },
      {
        text: 'Keep it short and optimize for the reader: TL;DR up front, detail only where a decision needs it. A short doc usually requires writing the long one first, then editing.',
        ...sweRef('Ch. 10, Know Your Audience / Types of Audiences'),
      },
    ],
    tradeoffs: [
      {
        text: 'Writing the doc costs author time up front; the payoff is downstream (fewer wrong builds, faster onboarding, a record of why). Judge the cost against the decision’s blast radius, not against zero.',
        ...sweRef('Ch. 10, Why Is Documentation Needed?'),
      },
      {
        text: 'Detail vs readability: enough precision for experts to find flaws, not so much that decision-makers stop reading. Layer it — summary and decisions first, appendices for depth.',
        ...sweRef('Ch. 10, Types of Audiences'),
      },
      {
        text: 'Deciding now vs learning first: a doc freezes assumptions. State decision inputs and revisit triggers (what evidence would reopen this?) instead of pretending certainty.',
        ...sweRef('Ch. 1, Trade-offs and Costs; Revisiting Decisions, Making Mistakes'),
      },
      {
        text: 'Consensus vs speed: waiting for unanimous enthusiasm stalls reversible decisions; ramming through irreversible ones without the affected teams creates rework. Match review weight to reversibility.',
        ...synth(
          'Original design-judgment synthesis for design-docs: reversibility-weighted review is this unit’s decision rule, combining SWE at Google Ch. 1 decision inputs with Reilly Ch. 5 project-driving practice.',
        ),
      },
      {
        text: 'Rollout plan vs launch hope: staged rollout, flags, and rollback cost planning time now and buy a bounded failure later. The cheaper the rollback, the earlier you can decide.',
        ...synth(
          'Original design-judgment synthesis for design-docs: rollout/rollback as a doc section is this unit’s template standard; assigned sources cover goals-at-launch checks, not rollout mechanics.',
        ),
      },
    ],
    pitfalls: [
      {
        text: 'Writing the doc after the decision (or after the code) as justification theater. If nothing in it could change, it is a record — label it that way (an ADR), not a proposal.',
        ...synth(
          'Original design-judgment synthesis for design-docs: post-hoc justification vs proposal distinction is this unit’s framing of the pre-implementation purpose in SWE at Google Ch. 10.',
        ),
      },
      {
        text: 'Strawman alternatives: options nobody would choose, dismissed in a line. Reviewers correctly conclude the decision was made before the doc was written.',
        ...synth(
          'Original design-judgment synthesis for design-docs: strawman-alternatives failure mode derived from the strong/weak-points standard in SWE at Google Ch. 10, Design Docs.',
        ),
      },
      {
        text: 'Open threads with no owner, decider, or deadline. Unresolved comments are not a decision process; drive each thread to resolved, explicitly deferred, or escalated.',
        ...engRef('Reviewer Guide: The Standard of Code Review (Resolving Conflicts)'),
      },
      {
        text: 'Letting disagreement sit. If author and reviewer cannot converge, escalate to a broader discussion or the tech lead — do not let the doc (or change) stall in limbo.',
        ...engRef('Reviewer Guide: The Standard of Code Review (Resolving Conflicts)'),
      },
      {
        text: 'No owner and no canonical copy: documents without owners go stale, duplicates diverge, and readers cannot tell which version decided anything. Deprecate what is no longer true.',
        ...sweRef('Ch. 10, Documentation Is Like Code; Deprecating Documents'),
      },
      {
        text: 'Writing one for everything. Small, obvious, reversible, single-team changes with no real alternatives do not earn a design doc — a change description, a short ADR, or a conversation is the right-sized artifact.',
        ...synth(
          'Original design-judgment synthesis for design-docs: when-not-to-write thresholds are this unit’s triage rule; assigned sources state when docs are required for major projects, not the lower bound.',
        ),
      },
    ],
    sources: [
      LEADERSHIP_SOURCES.swe,
      LEADERSHIP_SOURCES.reilly,
      LEADERSHIP_SOURCES.engPractices,
    ],
  },
]

const CARD_ROWS: Array<[string, string, string, CitationFields]> = [
  ['design-docs-purpose', 'What is a design doc for, in one sentence?', 'A pre-implementation decision artifact: goals, strategy, and key decisions with trade-offs, so disagreement surfaces while changing course is cheap — then a historical record of why.', sweRef('Ch. 10, Design Docs')],
  ['design-docs-audience', 'Who is a design doc written for?', 'A named primary audience — usually the decision-makers who must approve it, plus affected teams. Writing only for yourself, or for everyone at once, fails both.', sweRef('Ch. 10, Know Your Audience')],
  ['design-docs-singular-purpose', 'Why one purpose per document?', 'Design, reference, tutorial, and landing-page docs serve different readers; mixing types makes a monolith nobody reads. Split instead.', sweRef('Ch. 10, Documentation Types')],
  ['design-docs-context', 'What belongs in Context and scope?', 'Objective, checkable facts: current system, problem, constraints, why now — before any proposal, so reviewers judge problem understanding first.', synth('Original template synthesis for design-docs: context-section standard is this unit’s prescribed structure, consistent with Reilly Ch. 5 RFC practice.')],
  ['design-docs-goals', 'What makes a goal well-formed?', 'An outcome a reviewer can verify after launch (yes/no with a measurement), not an activity (“build X”) or an aspiration (“make it fast”).', synth('Original template synthesis for design-docs: checkable-goals standard derived from the goals emphasis in SWE at Google Ch. 10, Design Docs.')],
  ['design-docs-non-goals', 'What is a non-goal, and why list them?', 'Something a reasonable reader might expect that you deliberately will not do. Non-goals bound scope and prevent review from relitigating excluded work.', synth('Original template synthesis for design-docs: deliberate-non-goals framing is this unit’s rubric standard.')],
  ['design-docs-alternatives', 'What earns credit in Alternatives considered?', 'Real designs that could plausibly meet the goals, each with strong/weak points and the specific trade-off that made it lose — not strawmen.', sweRef('Ch. 10, Design Docs')],
  ['design-docs-tradeoffs', 'How should uncertainty appear in a design doc?', 'As stated decision inputs and revisit triggers: assumptions named, plus what evidence would reopen the decision. Not as false certainty.', sweRef('Ch. 1, Trade-offs and Costs; Revisiting Decisions, Making Mistakes')],
  ['design-docs-cross-cutting', 'Which cross-cutting concerns need expert eyes?', 'Security, privacy, internationalization, storage, observability — canonical templates force these early and route them to domain experts.', sweRef('Ch. 10, Design Docs')],
  ['design-docs-when-not', 'When should you NOT write a design doc?', 'Small, obvious, reversible, single-team changes with no real alternatives. Use a change description, short ADR, or conversation — right-size the artifact.', synth('Original design-judgment synthesis for design-docs: when-not thresholds are this unit’s triage rule.')],
  ['design-docs-wrong-vs-vague', 'Why is concrete-and-wrong better than vague?', 'A specific proposal can be corrected; vague text collects vague approval and defers every real disagreement to implementation, where it costs more.', reillyRef('Ch. 5, Leading Big Projects (RFCs)')],
  ['design-docs-closure', 'What does driving a thread to closure mean?', 'Every open comment ends resolved, explicitly deferred with a revisit trigger, or escalated — with a named decider and deadline. Open threads are not a process.', engRef('Reviewer Guide: The Standard of Code Review (Resolving Conflicts)')],
  ['design-docs-escalation', 'Author and reviewer cannot converge. Now what?', 'Escalate: broader team discussion or tech-lead decision. Technical facts and data overrule opinions; do not let it sit.', engRef('Reviewer Guide: The Standard of Code Review (Principles; Resolving Conflicts)')],
  ['design-docs-rollout', 'What must the rollout section answer?', 'How it ships in stages, what is measured, what triggers rollback, and how rollback works. Cheap rollback lets you decide earlier.', synth('Original design-judgment synthesis for design-docs: rollout/rollback section standard is this unit’s template.')],
  ['design-docs-ownership', 'What happens to the doc after approval?', 'It is archived as the historical record with a clear owner and one canonical copy; re-check goals before launch; deprecate or supersede when stale.', sweRef('Ch. 10, Design Docs; Documentation Is Like Code')],
  ['design-docs-length', 'How long should a design doc be?', 'As short as the decision allows: TL;DR and decisions up front, depth in appendices. Optimize for the reader; edit the long draft down.', sweRef('Ch. 10, Types of Audiences')],
  ['design-docs-vs-adr', 'Design doc vs ADR vs change description?', 'Design doc: proposal before building, alternatives open. ADR: short record of a decision already made and why. Change description: what/why of one diff. Match artifact to decision state.', synth('Original design-judgment synthesis for design-docs: artifact taxonomy is this unit’s framing; change-description role follows Google Engineering Practices, CL Author’s Guide.')],
]

const PILOT_CARDS: Flashcard[] = CARD_ROWS.map(
  ([id, front, back, citation]) => ({
    id,
    unitId: 'design-docs',
    front,
    back,
    ...citation,
  }),
)

const QUIZ_ROWS: Array<
  [string, string, string[], number, string, CitationFields]
> = [
  ['design-docs-q-purpose', 'A team writes a polished design doc after the system is built, describing only the chosen design. The main problem is…', ['It is too short', 'It cannot change any decision — it is a record mislabeled as a proposal, with no alternatives or trade-offs', 'It needs more diagrams', 'Design docs must be in a wiki'], 1, 'A design doc earns its keep before implementation, when alternatives are live. Post-hoc, write an ADR and label it a record.', synth('Original design-judgment synthesis for design-docs: post-hoc justification failure mode from the pre-implementation purpose in SWE at Google Ch. 10.')],
  ['design-docs-q-audience', 'Reviewers keep asking basic questions the author thought were obvious, and decision-makers stop reading at page two. First fix?', ['Add more detail everywhere', 'Name the primary audience, put TL;DR and decisions up front, move depth to appendices', 'Require reviewers to read it twice', 'Convert it to slides only'], 1, 'Audience mismatch: experts need precision, deciders need the decision. Layer the doc instead of uniformly expanding it.', sweRef('Ch. 10, Know Your Audience; Types of Audiences')],
  ['design-docs-q-mixed-doc', 'One page mixes the proposal, API reference, onboarding tutorial, and team links, and nobody reads it. Diagnosis?', ['Missing owner only', 'Mixed document types with no singular purpose', 'Wrong tool', 'Needs a table of contents'], 1, 'Design/reference/tutorial/landing-page are different types for different readers. Split by purpose.', sweRef('Ch. 10, Documentation Types')],
  ['design-docs-q-non-goal', 'Which is a well-formed non-goal?', ['“We will not write bad code”', '“Migrating existing customers’ data is out of scope; the new path serves new signups only”', '“Performance is not a goal”', '“No bugs”'], 1, 'A non-goal excludes something a reasonable reader might expect, bounding scope. Negated aspirations exclude nothing.', synth('Original template synthesis for design-docs: deliberate-non-goals standard is this unit’s rubric.')],
  ['design-docs-q-strawman', 'Alternatives section lists the proposal plus two options nobody would pick, each dismissed in one line. Reviewers should conclude…', ['The proposal is clearly best', 'The decision was likely made before the doc; real alternatives were not explored', 'More alternatives are always better', 'Alternatives sections are optional'], 1, 'Strawmen signal justification theater. Real alternatives have strong points and lose on a named trade-off.', synth('Original design-judgment synthesis for design-docs: strawman failure mode derived from SWE at Google Ch. 10 strong/weak-points standard.')],
  ['design-docs-q-revisit', 'Load assumptions are uncertain and could flip the storage choice in a year. Best doc treatment?', ['Omit the uncertainty to look decisive', 'State the assumption, the decision input it drives, and the evidence that would reopen the decision', 'Pick the most scalable option regardless', 'Delay the doc until certainty'], 1, 'Decisions carry inputs and revisit triggers; naming them makes the doc revisable instead of brittle.', sweRef('Ch. 1, Revisiting Decisions, Making Mistakes')],
  ['design-docs-q-cross-cutting', 'A design handling user data has no security or privacy section. Why is that a blocking review comment, not a nit?', ['Template compliance for its own sake', 'Cross-cutting concerns are cheapest before implementation and need expert review; retrofitting them is the expensive path', 'Security reviews only happen at launch', 'Privacy is legal’s problem'], 1, 'Canonical templates force security/privacy/i18n/storage questions early precisely because late discovery forces redesign.', sweRef('Ch. 10, Design Docs')],
  ['design-docs-q-when-not', 'A one-team, easily reverted config change with one obvious implementation. Right artifact?', ['Full design doc with alternatives', 'Change description stating what and why; no design doc', 'RFC with two-week comment period', 'Strategy memo'], 1, 'No real alternatives, small blast radius, reversible: a design doc costs more than the decision. Right-size it.', synth('Original design-judgment synthesis for design-docs: when-not triage rule is this unit’s standard.')],
  ['design-docs-q-vague', 'A proposal says “we will use a scalable, robust architecture with appropriate caching” and gets quick approvals. The risk is…', ['Approvals were too fast to be sincere', 'Vagueness collected approval without surfacing disagreement; real decisions will be made implicitly during implementation', 'It needs a longer title', 'Caching is always wrong'], 1, 'Concrete-and-wrong invites correction; vague invites nodding. The disagreements still exist — just later and pricier.', reillyRef('Ch. 5, Leading Big Projects (RFCs)')],
  ['design-docs-q-closure', 'Twelve comment threads are open, three contradict each other, no deadlines. The author’s job is to…', ['Wait for consensus to emerge', 'Drive each thread to resolved, deferred-with-trigger, or escalated, with named deciders', 'Resolve all threads as “won’t fix”', 'Start implementing the majority view'], 1, 'Open threads are not a decision process. Closure is an author responsibility, including escalation when stuck.', engRef('Reviewer Guide: The Standard of Code Review (Resolving Conflicts)')],
  ['design-docs-q-approval', 'All affected teams have reviewed; one prefers another option but agrees the proposal meets the goals and the trade-off is stated. Correct outcome?', ['Blocked until unanimous enthusiasm', 'Approved with the dissent and trade-off recorded; approval is a decision, not unanimity', 'Restart with the dissenter’s option', 'Escalate to executives'], 1, 'Requiring unanimity stalls reversible work. Record dissent, decide, and name the revisit trigger.', synth('Original design-judgment synthesis for design-docs: approval-vs-unanimity rule combines Eng Practices conflict resolution with reversibility weighting.')],
  ['design-docs-q-rollout', 'Which rollout section is complete?', ['“We will launch when ready and monitor”', 'Staged percentages, success/error metrics with thresholds, rollback trigger, and how rollback is executed', '“QA will test thoroughly”', 'Launch date only'], 1, 'Rollout must bound failure: stages, measurement, and a rehearsed way back.', synth('Original design-judgment synthesis for design-docs: rollout completeness standard is this unit’s template.')],
  ['design-docs-q-stale', 'Two copies of an approved design doc disagree; the system has since changed. The fix is…', ['Keep both; readers can choose', 'One canonical owned copy, the other deprecated/superseded with a pointer; goals re-checked against what shipped', 'Delete both', 'Add a third summary'], 1, 'Ownerless duplicates diverge and destroy the historical record. Canonicalize and deprecate.', sweRef('Ch. 10, Documentation Is Like Code; Deprecating Documents')],
  ['design-docs-q-adr', 'The team already chose a queue last month; a new hire asks why. Best artifact to write now?', ['A design doc proposing the queue', 'A short ADR recording the decision, alternatives considered, and trade-off', 'A tutorial', 'Nothing — code is documentation'], 1, 'Decision already made: record it as an ADR. A proposal written after the fact is theater.', synth('Original design-judgment synthesis for design-docs: artifact taxonomy is this unit’s framing.')],
]

const PILOT_QUIZ: QuizQuestion[] = QUIZ_ROWS.map(
  ([id, question, options, correct, explanation, citation]) => ({
    id,
    unitId: 'design-docs',
    question,
    options,
    correct,
    explanation,
    ...citation,
  }),
)

const PILOT_PRACTICE: PracticePrompt[] = [
  {
    id: 'design-doc-full',
    title: 'Write the design doc: real-time notifications',
    kind: 'artifact',
    difficulty: 'Medium',
    unitId: 'design-docs',
    clarifying: [
      'Hypothetical exercise — all figures are assumptions you state, not measurements of a real company.',
      'A team task app (web + mobile) currently polls every 60 seconds for task updates. Users complain updates feel stale; polling is a measurable share of API traffic.',
      'You are the tech lead. Affected teams: backend platform, mobile, and product. Decision needed before next quarter’s planning.',
      'State your assumptions (user counts, update rates, latency target, offline behavior) in Context before proposing.',
    ],
    outline: [
      'Context first: current polling design, problem evidence, constraints — facts before proposal.',
      'Goals checkable (latency, traffic, battery) and non-goals that exclude plausible scope (chat, presence, marketing push).',
      'Proposal concrete enough to be wrong: transport, delivery semantics, ordering, offline catch-up.',
      'At least two real alternatives (e.g. shorter polling / long-polling / SSE / WebSockets / managed push) with why each lost.',
      'Trade-offs named, rollout staged with metrics and rollback, risks with mitigations and revisit triggers.',
    ],
    answerSections: [
      { id: 'context', label: 'Context & scope', placeholder: 'Current system, problem evidence, constraints, assumptions with figures labeled as assumptions…' },
      { id: 'goals-and-non-goals', label: 'Goals & non-goals', placeholder: 'Checkable goals; deliberate non-goals a reader might expect…' },
      { id: 'proposal', label: 'Proposed design', placeholder: 'Concrete design: transport, semantics, ordering, failure behavior…' },
      { id: 'alternatives', label: 'Alternatives considered', placeholder: 'Real alternatives, strong/weak points, trade-off that made each lose…' },
      { id: 'tradeoffs', label: 'Trade-offs & decision', placeholder: 'What you give up, why it is acceptable, revisit triggers…' },
      { id: 'rollout', label: 'Rollout & measurement', placeholder: 'Stages, flags, metrics/thresholds, rollback trigger and mechanics…' },
      { id: 'risks', label: 'Risks & open questions', placeholder: 'Risks with mitigations; open questions with owners/deciders…' },
    ],
    sources: [
      LEADERSHIP_SOURCES.swe,
      LEADERSHIP_SOURCES.reilly,
      LEADERSHIP_SOURCES.engPractices,
    ],
    ...synth(
      'Original exercise synthesis for design-docs: hypothetical scenario and section set are this unit’s template; judging standard derives from SWE at Google Ch. 10 and Reilly Ch. 5.',
    ),
  },
  {
    id: 'design-doc-triage',
    title: 'Triage: doc, ADR, or neither — and drive it to closure',
    kind: 'scenario',
    difficulty: 'Warm-up',
    unitId: 'design-docs',
    clarifying: [
      'Hypothetical exercise. For each request, choose the artifact (full design doc / short ADR / change description or conversation) and justify by blast radius, reversibility, alternatives, and teams affected.',
      '(a) Rename an internal config flag, one team, revert is one line.',
      '(b) Replace the shared auth library used by six services; two candidate libraries, migration is hard to reverse.',
      '(c) Last quarter the team picked Postgres over a document store; nobody wrote down why, and the question keeps recurring.',
      '(d) Your design doc for (b) has sat for two weeks: one blocking thread, author and reviewer entrenched, planning deadline Friday.',
    ],
    outline: [
      'Match artifact to decision state: proposal open → design doc; decision made → ADR; trivial/reversible → change description.',
      'Justify each with reversibility, blast radius, real alternatives, and cross-team impact — not with team habit.',
      'For (d): name the decider, the escalation path, the deadline, and how dissent gets recorded.',
    ],
    answerSections: [
      { id: 'decisions', label: 'Artifact choice per request', placeholder: '(a) … (b) … (c) … — artifact for each…' },
      { id: 'reasoning', label: 'Reasoning', placeholder: 'Reversibility, blast radius, alternatives, teams affected — per request…' },
      { id: 'closure-plan', label: 'Driving (d) to closure', placeholder: 'Decider, escalation, deadline, dissent record, revisit trigger…' },
    ],
    sources: [
      LEADERSHIP_SOURCES.swe,
      LEADERSHIP_SOURCES.reilly,
      LEADERSHIP_SOURCES.engPractices,
    ],
    ...synth(
      'Original exercise synthesis for design-docs: triage scenarios apply this unit’s when-not rule and Eng Practices conflict-resolution standard.',
    ),
  },
]

const WEEK_BY_UNIT: Record<string, number> = {
  'senior-staff-scope': 1,
  'design-docs': 2,
  'technical-strategy': 3,
  'cross-team-influence': 4,
  'estimation-planning-migrations': 5,
  'decision-making-ambiguity': 6,
  'stakeholder-communication': 7,
  'mentorship-code-review': 8,
  'incident-leadership': 8,
  'senior-behavioral-prep': 9,
}
const ORDER = Object.keys(WEEK_BY_UNIT)
export const UNITS: StudyUnit[] = [...UNITS_A, ...PILOT_UNITS, ...UNITS_B, ...UNITS_C]
  .map((u) => ({ ...u, normalWeek: WEEK_BY_UNIT[u.id] ?? u.normalWeek }))
  .sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id))
export const CARDS: Flashcard[] = [...CARDS_A, ...PILOT_CARDS, ...CARDS_B, ...CARDS_C]
export const QUIZ: QuizQuestion[] = [...QUIZ_A, ...PILOT_QUIZ, ...QUIZ_B, ...QUIZ_C]
export const PRACTICE: PracticePrompt[] = [...PRACTICE_A, ...PILOT_PRACTICE, ...PRACTICE_B, ...PRACTICE_C]
