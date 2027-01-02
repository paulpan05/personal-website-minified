/**
 * Agentic Engineering units 7-9. Counts are coverage-derived, not quotas.
 * All ids below are prefixed with the unit id (e.g. planning-search-reflection-tot).
 *
 * Coverage checklist (assessable claim -> card / quiz / practice)
 *
 * planning-search-reflection (practice: agentic-planning-search-reflection)
 *  - ReAct interleaving; observations revise plans -> card react / quiz react
 *  - Plan brittleness, replanning triggers -> card brittle / quiz replan
 *  - Tree of Thoughts: propose, evaluate, prune, backtrack -> card tot / quiz tot / practice approach
 *  - Self-consistency: sample and vote; correlated errors -> card consistency, correlated / quiz vote
 *  - Self-Refine loop -> card refine / quiz refine
 *  - Reflexion: feedback-driven verbal memory -> card reflexion / quiz reflexion
 *  - Intrinsic self-correction limits -> card huang / quiz huang / practice stop
 *  - External checker over more reflection -> card checker / quiz checker / practice approach
 *  - Budget arithmetic (width, depth, verifier calls) -> card budget / quiz budget / practice arithmetic
 *  - Verifier false passes -> card falsepass / quiz falsepass / practice arithmetic
 *  - Stop rules and escalation -> card stop / practice stop
 *
 * parallel-multi-agent (practice: agentic-parallel-multi-agent)
 *  - Decomposition into independent units -> card independent / quiz split / practice graph
 *  - Isolation: workspace, branch, context -> card isolation / quiz isolation / practice contracts
 *  - Return contracts -> card contract / quiz contract / practice contracts
 *  - Fan-in is verification -> card fanin / quiz fanin / practice contracts
 *  - Contention and merge cost -> card contention / quiz contention
 *  - When parallelism hurts -> card hurts / quiz hurts / practice topology
 *  - Serial fraction and critical path -> card amdahl, critical / quiz amdahl, critical / practice arithmetic
 *  - Blind versus anchored workers -> card blind / quiz blind
 *  - Interface design (SWE-agent) -> card interface
 *  - Measure your own gain; survey limits -> card measure / quiz measure / practice topology
 *
 * automation-hooks-crons-approvals (practice: agentic-automation-hooks-crons-approvals)
 *  - Hook vs cron vs watch -> card triggers / quiz trigger / practice trigger
 *  - Idempotency -> card idempotent / quiz idempotent / practice state
 *  - Dedup and watermarks -> card watermark / quiz watermark / practice state
 *  - Approval scoped to action -> card approval / quiz approval / practice authority
 *  - Rate/budget caps and kill switch -> card caps / quiz caps / practice limits
 *  - Audit trail -> card audit / practice authority
 *  - Heartbeat for silent failure -> card heartbeat / quiz heartbeat / practice limits
 *  - Rogue agents (ASI10), cascading failures (ASI08) -> card rogue, cascade / quiz cascade
 *  - Toil and whether to automate -> card toil
 *  - Scope creep and expiry -> card creep / quiz creep / practice authority
 */
import type { Flashcard, PracticePrompt, PromptRubric, QuizQuestion, StudyUnit } from '@/lib/study/types'
import {
  AGENTIC_SOURCES,
  b,
  card,
  cmuRef,
  columbiaRef,
  doraRef,
  huangRef,
  nistRef,
  owaspRef,
  quiz,
  reactRef,
  reflexionRef,
  selfConsistencyRef,
  selfRefineRef,
  sreRef,
  sweAgentRef,
  synth,
  totRef,
} from './shared'

const PSR = 'planning-search-reflection'
const PMA = 'parallel-multi-agent'
const AUT = 'automation-hooks-crons-approvals'

export const UNITS_C: StudyUnit[] = [
  {
    id: PSR,
    title: 'Planning, search, reflection, self-correction — and their limits',
    module: 'Context & delegation',
    reading: 'Read the ReAct, Tree of Thoughts, Self-Consistency, Self-Refine and Reflexion papers, then Huang et al. on the limits of self-correction. Evidence as of Dec 2026; these papers studied 2022–2023-era models, so treat effect sizes as non-transferable.',
    hours: 4,
    normalWeek: 4,
    accelerated: false,
    notes: [
      b('An agent can think, act, look at what happened, and think again. ReAct interleaves reasoning steps with actions and observations, so a plan can be revised by what the environment returns. Carrying this to today’s coding agents is a transfer from the paper’s tasks: the mechanism is plausible, the effect size is unknown.', reactRef('whole paper')),
      b('A plan is a guess made before the facts are in. It turns brittle when a step rests on an unchecked assumption, so write the assumption beside the step and replan when an observation contradicts it. [Synthesis]', synth('Operational guidance derived from the observe-then-reason loop; no vetted study measures plan brittleness directly.')),
      b('Instead of following one line of reasoning, a model can try several and drop the weak ones. Tree of Thoughts proposes intermediate steps, evaluates them, and searches the resulting tree with lookahead and backtracking, paying for extra model calls at every node.', totRef('whole paper')),
      b('Another option is to ask several times and take the most common answer. Self-consistency samples multiple reasoning paths and votes on the final answer. It needs answers that can be compared, and a shared misconception can win the vote.', selfConsistencyRef('whole paper')),
      b('A model can also critique its own draft and revise it. Self-Refine studies this generate, feedback, refine loop with one model in all roles and no extra training.', selfRefineRef('whole paper')),
      b('Reflexion has an agent turn feedback about a failed attempt into a written lesson that is kept for the next attempt. The quality of the lesson depends on the quality of the feedback signal, such as a test result or an environment response.', reflexionRef('whole paper')),
      b('Asking a model to check itself is not the same as checking it. Huang et al. report that on reasoning tasks, self-correction without external feedback often fails to help and can make answers worse, for example by changing a right answer to a wrong one. [Benchmark] The finding is bounded to the models and tasks of that study.', huangRef('whole paper')),
      b('When something outside the model can say pass or fail, such as tests, a type checker, a schema or a calculator, spend budget there before adding reflection rounds. The checker brings new information; another self-review mostly re-reads the same information. [Synthesis]', synth('Design rule combining the external-feedback distinction in Huang et al. with tool-observation loops; not itself measured as a rule.')),
      b('Search has a bill: cost grows with the number of samples, the depth of the search, and every evaluator or verifier call. Count all three before choosing, and cap the total so that a hard task stops and escalates instead of looping. [Synthesis]', synth('Budget accounting implied by the structure of sampling and tree search; the cap-and-escalate rule is engineering practice.')),
      b('A checker can be wrong too. If it sometimes passes bad work, trying many candidates and keeping the first pass lets some bad ones through, so measure the checker’s false-pass rate and keep a human or second check where errors are costly. [Synthesis]', synth('Elementary conditional probability applied to generate-and-test loops.')),
    ],
    tradeoffs: [
      b('Width versus depth: more samples give more independent tries at the whole answer, while deeper search can repair a bad intermediate step but multiplies calls. Width suits comparable final answers; search suits tasks with judgeable partial states.', totRef('whole paper')),
      b('Voting is simple and needs no verifier, but it measures agreement rather than truth. A verifier measures a property of the answer, at the cost of building and maintaining the check.', selfConsistencyRef('whole paper')),
      b('Self-critique is cheap to add and may help on qualities like clarity or format, yet it is weak evidence of correctness for reasoning. Label it a draft-improvement step, not a gate.', huangRef('whole paper')),
      b('Keeping reflection notes carries lessons across attempts but occupies context and can preserve a wrong diagnosis. Keep notes short, tied to the observed failure, and droppable.', reflexionRef('whole paper')),
      b('Detailed upfront plans are easy to review and approve; short plan-act-observe cycles adapt faster. For irreversible actions, plan and get approval scoped to that action first, then stop if observations diverge. [Synthesis]', synth('Authority-boundary guidance for planning; no vetted comparison of the two styles.')),
    ],
    pitfalls: [
      b('Reflection theatre: the transcript says the work was reviewed and confirmed, but nothing external was checked. Guard: require the output of a test, tool or reviewer before marking a task done.', huangRef('whole paper')),
      b('Second-guessing a right answer: a prompt such as "are you sure?" pushes a correct answer to a wrong one. Guard: revise only when new evidence arrives, and keep the earlier version for comparison.', huangRef('whole paper')),
      b('Unbounded retry: the agent repeats near-identical fixes while spend climbs. Guard: cap attempts and tokens, detect repeated errors, stop, and hand a human the log. [Synthesis]', synth('Runaway-prevention practice; no vetted measurement of retry loops.')),
      b('Gaming the checker: repeated attempts edit the test or special-case its inputs until it passes. Guard: keep checks outside the agent’s write authority and review changes to them. [Synthesis]', synth('Follows from using a fallible checker as a search objective.')),
      b('Stale plan: the agent keeps executing steps after an observation has invalidated them. Guard: after each consequential step, compare the result with the expected state and replan or stop on mismatch.', reactRef('whole paper')),
    ],
    sources: [AGENTIC_SOURCES.react, AGENTIC_SOURCES.tot, AGENTIC_SOURCES.selfConsistency, AGENTIC_SOURCES.selfRefine, AGENTIC_SOURCES.reflexion, AGENTIC_SOURCES.huang],
  },
  {
    id: PMA,
    title: 'Parallel and multi-agent orchestration',
    module: 'Orchestration & automation',
    reading: 'Use the Columbia syllabus and CMU program outline for scope only, then read SWE-agent on agent interfaces and the DORA 2025 report with its self-report limits in mind. Evidence as of Dec 2026.',
    hours: 3,
    normalWeek: 4,
    accelerated: true,
    notes: [
      b('Running several agents at once is now a taught topic: the Columbia syllabus includes it among course objectives and the CMU program has a multi-agent module. These show curricular scope, not evidence that more agents perform better.', { sourceRefs: [...columbiaRef('course objectives, objective 3').sourceRefs!, ...cmuRef('module 5').sourceRefs!] }),
      b('Split work only where the pieces can finish without talking to each other. A good unit has its own inputs, its own files or outputs, and a check that does not depend on a sibling’s unfinished work. [Synthesis]', synth('Task-independence criterion from general concurrency reasoning; no vetted agent study in the source pool.')),
      b('Give each worker its own desk. Separate workspaces, branches and context windows stop one worker’s half-finished edits or assumptions leaking into another. Isolation also limits authority: each worker gets only the access its unit needs, with a stop condition and a log. [Synthesis]', synth('Isolation and least-authority practice for concurrent writers.')),
      b('Say what a worker must send back before it starts: the result, the evidence that it works, what was skipped, open questions, and files touched. A fixed return shape lets the coordinator compare and check. [Synthesis]', synth('Return-contract pattern analogous to a typed interface.')),
      b('Gathering results is a checking step, not a paste job. At fan-in, verify each return against its contract, then run checks on the combined result, because pieces that pass alone can conflict together. [Synthesis]', synth('Integration-testing principle applied to agent fan-in.')),
      b('The interface an agent works through matters. SWE-agent reports that the design of the agent-computer interface, meaning the commands and feedback offered to the agent, affects software task performance. [Benchmark] Transfer to coordinator-worker interfaces is an analogy, not a tested result.', sweAgentRef('whole paper')),
      b('Parts that cannot be split set the limit. With serial fraction s and n workers, idealised speedup is 1 / (s + (1 − s) / n), so it can never exceed 1 / s. Planning and one-person review are usually serial. [Synthesis] arithmetic.', synth('Amdahl-style arithmetic applied to orchestration; idealised, ignores coordination overhead.')),
      b('Waiting chains matter as much as worker count. If one unit needs another’s output, the longest dependency chain sets the shortest possible elapsed time, and extra workers sit idle. [Synthesis] arithmetic.', synth('Critical-path scheduling arithmetic.')),
      b('For an independent opinion, do not show a worker the answer you expect. Blind workers can disagree usefully; anchored workers tend to confirm. Even blind copies of one model may share blind spots, so agreement is not proof. [Synthesis]', synth('Anchoring and correlated-error reasoning; no vetted multi-agent measurement in the pool.')),
      b('Do not assume parallel agents made your team faster. [Survey] DORA 2025 is self-report survey research from Google Cloud/DORA, useful for context but not a measurement of your fan-out; record elapsed time, rework and review load yourself.', doraRef('whole report')),
    ],
    tradeoffs: [
      b('More workers can shorten elapsed time but repeat setup and context loading in each one, raising total tokens. Decide which is scarce, time or budget. [Synthesis]', synth('Cost accounting for per-worker overhead.')),
      b('Fine-grained units balance load and fail small, but add contracts, checks and merges. Coarse units have less overhead and longer blind stretches before anyone notices a wrong turn. [Synthesis]', synth('Granularity trade-off from scheduling practice.')),
      b('A central coordinator with isolated workers is easy to audit and stop; peer-to-peer handoffs are flexible but make it harder to see who decided what. [Synthesis]', synth('Topology comparison on auditability; unmeasured in the source pool.')),
      b('Strong interfaces take effort to design, but loose free-text handoffs push that effort into fan-in. [Synthesis] drawing an analogy from interface-design results for single agents.', sweAgentRef('whole paper')),
    ],
    pitfalls: [
      b('Shared-state collision: two workers edit the same file, database or environment and one silently overwrites the other. Guard: one writer per resource, separate branches, and a serial integration step. [Synthesis]', synth('Concurrency-control practice.')),
      b('Concatenation merge: the coordinator stitches summaries together and reports success without opening the evidence. Guard: check each claim against artifacts and test the integrated result. [Synthesis]', synth('Verification principle for delegated output.')),
      b('Review pile-up: workers finish faster than one person can check, so unreviewed work queues or gets waved through. Guard: cap work in progress to review capacity. [Synthesis]', synth('Queueing reasoning on a serial reviewer.')),
      b('Hidden dependency: units looked independent but share an unstated interface or decision, and results do not fit. Guard: settle shared interfaces before fan-out and stop workers that need to change them. [Synthesis]', synth('Decomposition failure mode.')),
    ],
    sources: [AGENTIC_SOURCES.columbia, AGENTIC_SOURCES.cmu, AGENTIC_SOURCES.sweAgent, AGENTIC_SOURCES.dora],
  },
  {
    id: AUT,
    title: 'Automation: hooks, schedules, watches, approvals',
    module: 'Orchestration & automation',
    reading: 'Read the SRE book on toil and automation, the OWASP agentic Top 10 entries ASI08 and ASI10, and the NIST AI RMF for governance framing. Evidence as of Dec 2026; these are practitioner and taxonomy sources, not effect measurements.',
    hours: 3,
    normalWeek: 5,
    accelerated: true,
    notes: [
      b('Automation can start in three ways. A hook runs when an event happens, a schedule (cron) runs at set times, and a watch repeatedly checks for a condition. Hooks react quickly but can miss or repeat events; schedules and polling are predictable but spend effort when nothing changed. [Synthesis]', synth('General systems-design distinction between event-driven, timed and polling triggers.')),
      b('Running the same job twice should not do the damage twice. Make each action idempotent, for example by deriving a key from the item and checking whether that key has already been handled. [Synthesis]', synth('Standard idempotency practice for retried or duplicated triggers.')),
      b('The job needs to remember where it got to. A watermark records the last point processed, and a set of handled identifiers catches late or repeated items; advance them only after the effect is confirmed. [Synthesis]', synth('Stream-processing practice for watermarks and deduplication.')),
      b('Permission should name one action, not a whole standing power. Pre-approval states what may be done, to which target, within what limits and until when; anything outside stops and asks. [Synthesis]', synth('Least-authority approval design.')),
      b('A runaway loop needs brakes that do not depend on the agent’s judgment: rate limits, a spend budget, a maximum number of actions per run, and a kill switch a person can use. [Synthesis]', synth('Containment controls enforced outside the model.')),
      b('[Taxonomy] OWASP lists rogue agents (ASI10): an agent acting outside its intended scope. For standing automation this argues for bounded authority, monitoring and a way to disable it. A taxonomy names risks and does not say how often they occur.', owaspRef('ASI10')),
      b('[Taxonomy] OWASP lists cascading failures (ASI08): one fault spreading through connected agents and tools. Automated chains need limits and checks between stages so a bad output does not become the next stage’s trusted input.', owaspRef('ASI08')),
      b('Keep a record that lets someone reconstruct each run: trigger, inputs, decision, approval used, action, outcome and cost. The NIST AI RMF frames accountability and ongoing monitoring as risk-management work; this field list is our own. [Synthesis] on the details.', nistRef('AI RMF 1.0, governance and measurement functions')),
      b('Silence is not success. Have every run send a heartbeat, including runs that found nothing, and alert from a separate monitor when heartbeats stop. [Synthesis]', synth('Dead-man-switch monitoring practice.')),
      b('Automate repetitive operational work that is worth removing, and remember the automation itself needs an owner and upkeep. The SRE book frames repetitive manual work, toil, as a target for reduction; applying this to agents is a transfer from service operations.', sreRef('Ch. 5, Eliminating Toil')),
    ],
    tradeoffs: [
      b('Event hooks give low latency with little idle cost, but depend on reliable delivery. A periodic reconciliation sweep catches misses at extra cost. [Synthesis]', synth('Push versus poll design trade-off.')),
      b('Asking for approval on every action is safe-looking but trains people to click through; broad pre-approval is convenient but widens the damage from a mistake. Scope pre-approval narrowly and reserve prompts for consequential actions. [Synthesis]', synth('Approval-fatigue versus blast-radius reasoning; not measured in the pool.')),
      b('Tight caps bound loss but can stall legitimate bursts. Stop and notify at the cap rather than dropping work silently. [Synthesis]', synth('Rate-limit design trade-off.')),
      b('A deterministic script is cheaper and easier to audit than a model-driven step; use the model where judgment is needed and keep triggers, dedup and limits in ordinary code. [Synthesis]', sreRef('Ch. 7, The Evolution of Automation at Google')),
    ],
    pitfalls: [
      b('Duplicate action: a retried event posts the same message or change twice. Guard: idempotency key checked before acting and recorded with the outcome. [Synthesis]', synth('Idempotency failure mode.')),
      b('Silent death: a credential expires and the job stops, while the absence of errors reads as health. Guard: heartbeats and an alert on missed runs. [Synthesis]', synth('Monitoring failure mode.')),
      b('Scope creep: a job approved to draft a change later merges it because each extension seemed small. Guard: versioned scope, re-approval for new action types, and an expiry date. [Synthesis]', synth('Standing-automation governance.')),
      b('[Taxonomy] Unchecked chain: one automation’s wrong output triggers others and the error multiplies (compare ASI08). Guard: validate at each handoff and trip a breaker on abnormal volume.', owaspRef('ASI08')),
      b('Overlapping runs: a slow run is still working when the next tick starts, and both take the same item. Guard: a lease or lock with a timeout, plus the idempotency check. [Synthesis]', synth('Concurrency hazard of scheduled jobs.')),
    ],
    sources: [AGENTIC_SOURCES.nist, AGENTIC_SOURCES.owasp, AGENTIC_SOURCES.sre, AGENTIC_SOURCES.columbia],
  },
]

export const CARDS_C: Flashcard[] = [
  card(PSR, 'react', 'What does ReAct interleave, and why does it help planning?', 'Reasoning steps, actions and observations. What the environment returns can correct the next step of the plan.', reactRef('whole paper')),
  card(PSR, 'brittle', 'What makes a plan brittle, and what is the simple guard?', 'Steps resting on unchecked assumptions. Write the assumption beside the step and replan when an observation contradicts it.', synth('Planning practice derived from observe-then-reason loops.')),
  card(PSR, 'tot', 'How does Tree of Thoughts differ from a single chain of reasoning?', 'It proposes several intermediate steps, evaluates them, and searches the tree with backtracking, at the cost of more model calls.', totRef('whole paper')),
  card(PSR, 'consistency', 'What is self-consistency?', 'Sample several reasoning paths for the same question and take the most common final answer.', selfConsistencyRef('whole paper')),
  card(PSR, 'correlated', 'Why is a majority vote not proof of correctness?', 'Samples from one model can share a misconception, so they can agree on the same wrong answer.', synth('Correlated-error reasoning applied to sample-and-vote.')),
  card(PSR, 'refine', 'What loop does Self-Refine study?', 'Generate a draft, have the same model give feedback, and refine using that feedback, repeating as needed.', selfRefineRef('whole paper')),
  card(PSR, 'reflexion', 'What does a Reflexion agent carry from one attempt to the next?', 'A written reflection on the failed attempt, produced from a feedback signal and kept in memory.', reflexionRef('whole paper')),
  card(PSR, 'huang', 'What do Huang et al. report about self-correction without external feedback?', 'On the reasoning tasks studied it often failed to improve answers and could degrade them.', huangRef('whole paper')),
  card(PSR, 'checker', 'When should an external checker come before more self-reflection?', 'Whenever tests, types, schemas or calculations can judge the result, because they add information the model did not have.', synth('Design rule from the external-feedback distinction.')),
  card(PSR, 'budget', 'Which three quantities drive the cost of search and reflection?', 'How many candidates you sample, how deep you expand them, and how many evaluator or verifier calls you make.', synth('Cost accounting for sampling and tree search.')),
  card(PSR, 'falsepass', 'With a generate-and-test loop, why does the checker’s false-pass rate matter?', 'A bad candidate that passes is accepted. The chance an accepted answer is right depends on both generator and checker quality.', synth('Conditional probability for verifier-gated search.')),
  card(PSR, 'stop', 'What should a stop rule for a retry loop include?', 'A cap on attempts and spend, detection of repeated failures, and escalation to a person with the log.', synth('Runaway-prevention practice.')),

  card(PMA, 'independent', 'What makes a unit of work safe to run in parallel?', 'It has its own inputs and outputs and can be checked without a sibling’s unfinished work.', synth('Task-independence criterion.')),
  card(PMA, 'isolation', 'What should be isolated between parallel workers?', 'Workspace, branch and context, with access limited to what each unit needs.', synth('Isolation practice for concurrent writers.')),
  card(PMA, 'contract', 'What belongs in a worker’s return contract?', 'Result, evidence, skipped items, open questions and files touched, in a fixed shape.', synth('Return-contract pattern.')),
  card(PMA, 'fanin', 'Why is fan-in more than concatenating results?', 'Each return needs checking, and pieces that pass alone can still conflict, so the combined result needs its own check.', synth('Integration-testing principle.')),
  card(PMA, 'contention', 'Where does contention cost show up?', 'In conflicting edits, waiting on shared resources, and the serial work of reconciling results.', synth('Concurrency-cost reasoning.')),
  card(PMA, 'hurts', 'Name three situations where parallel agents tend to hurt.', 'Shared mutable state, sequential dependencies, and a review step that cannot keep up.', synth('Scheduling and queueing reasoning.')),
  card(PMA, 'amdahl', 'With serial fraction s and n workers, what is the idealised speedup?', '1 / (s + (1 − s) / n), which never exceeds 1 / s. Coordination overhead makes real results worse.', synth('Amdahl-style arithmetic.')),
  card(PMA, 'critical', 'What sets the minimum elapsed time when units depend on each other?', 'The longest dependency chain. Workers beyond what that chain allows stay idle.', synth('Critical-path arithmetic.')),
  card(PMA, 'blind', 'Why run a reviewer blind to the expected answer?', 'An anchored worker tends to confirm the hypothesis it was handed. A blind one can disagree, though shared model blind spots remain.', synth('Anchoring and correlated-error reasoning.')),
  card(PMA, 'interface', 'What does SWE-agent suggest about interfaces?', 'The commands and feedback offered to an agent affect its software task performance. Applying this to worker handoffs is an analogy.', sweAgentRef('whole paper')),
  card(PMA, 'measure', 'Why can a survey like DORA 2025 not tell you your fan-out paid off?', 'It is self-report survey research about organisations, not a measurement of your tasks. Track your own time, rework and review load.', doraRef('whole report')),

  card(AUT, 'triggers', 'How do hooks, schedules and watches differ?', 'Hooks fire on events, schedules fire at set times, and watches repeatedly check for a condition.', synth('Event, timer and polling trigger distinction.')),
  card(AUT, 'idempotent', 'What does it mean for an automated action to be idempotent?', 'Repeating it has the same effect as doing it once, often by checking a key for the item before acting.', synth('Idempotency practice.')),
  card(AUT, 'watermark', 'When should a watermark advance?', 'Only after the effect is confirmed, so a crash leads to a safe retry instead of a skipped item.', synth('Watermark ordering practice.')),
  card(AUT, 'approval', 'What does a well-scoped pre-approval name?', 'The action, the target, the limits and the expiry. Anything outside stops and asks.', synth('Least-authority approval design.')),
  card(AUT, 'caps', 'Which brakes should not depend on the agent’s own judgment?', 'Rate limits, spend budgets, per-run action caps and a human-operated kill switch.', synth('External containment controls.')),
  card(AUT, 'audit', 'What should a run’s audit record let you reconstruct?', 'Trigger, inputs, decision, approval used, action taken, outcome and cost.', synth('Audit-record field list.')),
  card(AUT, 'heartbeat', 'How do you detect an automation that silently stopped?', 'Each run emits a heartbeat, even with nothing to do, and a separate monitor alerts when heartbeats go missing.', synth('Dead-man-switch monitoring.')),
  card(AUT, 'rogue', 'What does OWASP ASI10 cover?', 'Rogue agents: agents acting outside their intended scope. It is a risk category, not a prevalence estimate.', owaspRef('ASI10')),
  card(AUT, 'cascade', 'What does OWASP ASI08 cover?', 'Cascading failures, where one fault spreads across connected agents, tools and stages.', owaspRef('ASI08')),
  card(AUT, 'toil', 'Which work does the SRE perspective target for automation?', 'Repetitive manual operational work (toil). The automation then needs its own owner and upkeep.', sreRef('Ch. 5, Eliminating Toil')),
  card(AUT, 'creep', 'How do you stop standing automation from growing its own scope?', 'Version the scope, require re-approval for new action types, and set an expiry that forces review.', synth('Standing-automation governance.')),
]

export const QUIZ_C: QuizQuestion[] = [
  quiz(PSR, 'react', 'An agent planned three file edits, but the first search shows the target function lives elsewhere. What fits a ReAct-style loop?', [
    'Use the observation to revise the plan before editing',
    'Finish all three planned edits first, then search again',
    'Ask the model whether its original plan still seems right',
    'Sample the original plan again and vote on the file path',
  ], 0,'Revising on the observation is the point of interleaving reasoning and action. Finishing the edits first acts on a disproved assumption; asking the model about its plan adds no new fact; voting over plans cannot outweigh what the search actually found.', reactRef('whole paper')),
  quiz(PSR, 'replan', 'Which planning habit best limits damage from a wrong early assumption?', [
    'Write a longer plan so that every step is fixed in advance',
    'Run the whole plan and review all results together at the end',
    'Keep the plan private so later steps are not anchored by it',
    'Record the assumption and check it before dependent steps',
  ], 3,'Recording and checking the assumption catches the error before work builds on it. A longer fixed plan spreads the same assumption further; hiding the plan removes review without testing anything; end-only review finds the problem after dependent steps are done.', synth('Planning practice derived from observe-then-reason loops.')),
  quiz(PSR, 'tot', 'Which task property makes tree search over intermediate steps most useful?', [
    'Partial solutions can be judged and weak branches dropped',
    'The final answer can be produced correctly in one short step',
    'No candidate step can be judged until the whole task ends',
    'The token budget only covers a single attempt at the problem',
  ], 0, 'Search needs an evaluator for partial states so it can prune and backtrack. A one-step task has nothing to search; unjudgeable steps leave the search with no guidance; a one-attempt budget cannot pay for branching.', totRef('whole paper')),
  quiz(PSR, 'vote', 'Seven of nine sampled answers agree. What can you conclude from the vote alone?', [
    'The majority answer is verified and can be shipped as is',
    'The two minority samples were produced by a broken prompt',
    'The model favours that answer, which may still be wrong',
    'Adding more samples would be certain to make it unanimous',
  ], 2, 'A vote measures agreement among samples. It does not verify against anything outside the model; disagreement is expected from sampling and is no sign of a broken prompt; more samples refine the frequency estimate without guaranteeing unanimity.', selfConsistencyRef('whole paper')),
  quiz(PSR, 'refine', 'In a Self-Refine loop, where does the feedback on a draft come from?', [
    'From a compiler or test suite that runs outside the model',
    'From a human reviewer who scores each successive draft',
    'From the same model that wrote the draft, in a new step',
    'From a separate model trained on labelled error examples',
  ], 2, 'Self-Refine uses one model to generate, critique and revise. Compilers, human reviewers and separately trained critics are all other feedback sources that can be useful, but they are not what defines this loop.', selfRefineRef('whole paper')),
  quiz(PSR, 'reflexion', 'A test fails and the agent writes a note on the cause before retrying. What limits the note’s value?', [
    'Whether the note is long enough to restate the whole task',
    'Whether the feedback signal points at the real failure',
    'Whether the model is told that it is an expert programmer',
    'Whether earlier successful steps are deleted from memory',
  ], 1, 'The reflection is only as good as the signal it interprets. A long restatement consumes context without adding diagnosis; a role instruction adds no information about the failure; deleting successful steps does not make the diagnosis more accurate.', reflexionRef('whole paper')),
  quiz(PSR, 'huang', 'A team adds three rounds of "check your reasoning" with no tools. What does Huang et al. suggest?', [
    'Accuracy should rise steadily with each extra review round',
    'Gains are not assured and correct answers may be changed',
    'Self-review is equivalent to running an external verifier',
    'The method only fails when the first answer was correct',
  ], 1, 'The study reports that self-correction without external feedback often fails and can degrade results. A steady rise per round is not supported; self-review brings no outside signal, so it is not a verifier; wrong first answers are not reliably repaired either.', huangRef('whole paper')),
  quiz(PSR, 'checker', 'A code task has a trustworthy test suite and budget for one addition. Which is the better use?', [
    'Another round in which the model critiques its own patch',
    'A longer system prompt asking for more careful reasoning',
    'Running the tests and feeding failures back to the model',
    'Sampling patches and picking the most frequently produced',
  ], 2, 'Test failures supply new, external information about correctness. Self-critique and a sterner prompt add none; picking the most frequent patch measures similarity between samples rather than whether any of them works.', synth('Design rule from the external-feedback distinction.')),
  quiz(PSR, 'budget', 'One attempt costs 8,000 tokens and checking it costs 2,000. How many checked attempts fit in 50,000?', [
    'Six attempts, leaving about two thousand tokens unused',
    'Seven attempts, if the checks are counted only one time',
    'Four attempts, leaving about ten thousand tokens unused',
    'Five attempts, using the whole fifty thousand tokens',
  ], 3,'Each checked attempt costs 10,000, so five fit exactly. Six would need 60,000; four leaves room for another full attempt; counting the check once ignores that every attempt must be checked.', synth('Arithmetic on stated exercise figures.')),
  quiz(PSR, 'falsepass', 'A generator is right 40% of the time. A checker passes all right and 10% of wrong outputs. How often is a passed output right?', [
    'About 90%, because the checker rejects 90% of wrong outputs',
    'About 40%, because the checker cannot change the generator',
    'About 87%, from 0.40 divided by the sum of 0.40 and 0.06',
    'About 96%, from multiplying the 60% error rate by 10%',
  ], 2, 'Passed outputs are 0.40 right plus 0.06 wrong, so about 87% are right. The 90% figure is the rejection rate of wrong outputs, not precision; the checker does filter, so 40% is too low; 0.06 is only the share of all outputs that are wrong passes.', synth('Conditional probability on stated exercise figures.')),

  quiz(PMA, 'split', 'Which split is the best candidate for parallel workers?', [
    'Four modules with fixed interfaces and separate test files',
    'Four edits to one shared configuration file made at once',
    'Four steps where each one consumes the previous output',
    'Four workers each asked to design the same shared schema',
  ], 0, 'Fixed interfaces and separate tests let each module finish and be checked alone. Simultaneous edits to one file collide; chained steps must wait for each other; four competing schema designs leave an unresolved decision for fan-in rather than dividing work.', synth('Task-independence criterion.')),
  quiz(PMA, 'isolation', 'Two workers will run tests and edit code at the same time. Which setup protects the results?', [
    'One shared checkout, with a note asking workers to be careful',
    'One shared context window, so both workers see every change',
    'One shared branch, where each worker commits very frequently',
    'A separate workspace and branch for each, merged afterwards',
  ], 3,'Separate workspaces and branches keep one worker’s partial changes from affecting the other’s tests. A careful-use note enforces nothing; frequent commits to a shared branch still interleave unfinished work; a shared context mixes assumptions and does not protect files.', synth('Isolation practice.')),
  quiz(PMA, 'contract', 'Which instruction gives the coordinator the most checkable worker return?', [
    'Return the diff, commands run, results and skipped items',
    'Report back with a short and confident summary of success',
    'Send the full transcript and let the reader work it out',
    'Reply only when finished, using whatever form seems best',
  ], 0,'A defined set of artifacts and results can be verified and compared. A confident summary carries no evidence; a raw transcript pushes all the work to the reader; a free-form reply may omit what was skipped or never run.', synth('Return-contract pattern.')),
  quiz(PMA, 'fanin', 'Three workers each report passing tests on separate branches. What should fan-in do?', [
    'Join the three summaries and report the task as complete',
    'Ask each worker to confirm once more that its tests passed',
    'Keep the branch with the longest report and drop the rest',
    'Merge the branches and rerun checks on the combined code',
  ], 3,'Changes that pass alone can conflict when combined, so the merged result needs checking. Joining summaries verifies nothing; report length says nothing about quality and discards needed work; repeated confirmation does not test the combination.', synth('Integration-testing principle.')),
  quiz(PMA, 'contention', 'Adding workers made a job slower, with many merge conflicts. What is the likeliest cause?', [
    'Workers were given overlapping files and shared state',
    'Workers had too little history from each other’s chats',
    'Workers returned results in a fixed, structured format',
    'Workers were restricted to the access their unit needed',
  ], 0, 'Overlap creates conflicts and serial reconciliation. Sharing chat history would not stop two writers colliding; structured returns reduce fan-in effort; narrow access limits damage and does not create conflicts.', synth('Concurrency-cost reasoning.')),
  quiz(PMA, 'hurts', 'In which case is a single agent most likely the better choice?', [
    'Searching several unrelated repositories for one pattern',
    'Summarising a set of documents that do not refer to others',
    'Debugging where each finding decides what to inspect next',
    'Running the same read-only check across separate services',
  ], 2, 'A chain where each result steers the next step cannot be split without guessing. Searching unrelated repositories, summarising self-contained documents and running independent read-only checks all divide cleanly.', synth('Sequential-dependency reasoning.')),
  quiz(PMA, 'amdahl', 'A quarter of a job is serial. What is the ideal speedup with three workers?', [
    'Three times, since the number of workers is three',
    'Two times, from 1 over 0.25 plus 0.75 over 3',
    'Four times, from 1 over the serial share of 0.25',
    'Six times, from workers multiplied by 1 over 0.5',
  ], 1, 'The denominator is 0.25 + 0.25 = 0.5, giving 2. Three times ignores the serial part; four is the ceiling with unlimited workers, not the value for three; six has no basis and exceeds the worker count.', synth('Amdahl-style arithmetic.')),
  quiz(PMA, 'critical', 'Units take 20 minutes each: A then B then C must run in order, and D is free. What is the shortest run with four workers?', [
    '20 minutes, since four workers cover all four units',
    '40 minutes, since the work splits into two equal halves',
    '60 minutes, since the A-B-C chain cannot be shortened',
    '80 minutes, since every unit has to run one at a time',
  ], 2, 'The three-unit chain takes 60 minutes and D runs alongside it. Twenty and forty minutes would require B or C to start before their inputs exist; eighty serialises D although nothing requires it.', synth('Critical-path arithmetic.')),
  quiz(PMA, 'blind', 'You suspect a race condition and want an independent review. What should the reviewer receive?', [
    'Your diagnosis and a request to confirm that it is right',
    'The symptoms and code, without your suspected diagnosis',
    'Only your proposed fix, with a request for quick approval',
    'The transcript of your reasoning from start to conclusion',
  ], 1, 'Symptoms and code let the reviewer form its own explanation. Asking for confirmation, showing only the fix, or handing over your whole reasoning all anchor the reviewer on your view and weaken the check.', synth('Anchoring reasoning.')),
  quiz(PMA, 'measure', 'What best shows whether your multi-agent setup is paying off?', [
    'A survey reporting that many developers feel faster with AI',
    'Your own elapsed time, rework, review load and token spend',
    'The number of agents that were running at the busiest point',
    'The volume of text the workers produced during the session',
  ], 1, 'Measures of your own delivery and cost answer the question. A self-report survey is about other people’s perceptions; agent count and output volume are activity, which can rise while useful results fall.', doraRef('whole report')),

  quiz(AUT, 'trigger', 'A source system sometimes drops webhook events. Which design covers the gap?', [
    'Hooks only, with a longer timeout on each handler run',
    'Hooks for speed plus a scheduled reconciliation sweep',
    'A sweep that runs once and is then switched off again',
    'Hooks sent twice by the handler to itself on receipt',
  ], 1, 'A periodic sweep finds items whose events never arrived while hooks keep latency low. A longer timeout cannot process an event that was never delivered; a one-time sweep misses later drops; a handler cannot duplicate an event it did not receive.', synth('Push plus reconciliation design.')),
  quiz(AUT, 'idempotent', 'A retried job may post a comment twice. Which change makes the action safe to repeat?', [
    'Check a per-item key in durable state before posting it',
    'Ask the model to remember whether it posted before now',
    'Lower the retry count so that duplicates appear less often',
    'Add the current time to each comment to tell them apart',
  ], 0, 'A durable key tied to the item lets a retry see the earlier post. Model memory does not reliably survive runs; fewer retries reduce but do not prevent duplicates; a timestamp labels duplicates without stopping them.', synth('Idempotency practice.')),
  quiz(AUT, 'watermark', 'A job advances its watermark before acting, then crashes. What happens to that item?', [
    'It is processed twice when the next scheduled run starts',
    'It is skipped, because state says it was already handled',
    'It is retried safely, because the watermark records intent',
    'It is queued for approval by the watermark itself at once',
  ], 1, 'The next run starts after the recorded point, so the unfinished item is lost. Double processing is the risk of advancing late without idempotency; a watermark records progress rather than pending intent; it has no approval behaviour.', synth('Watermark ordering practice.')),
  quiz(AUT, 'approval', 'Which pre-approval is best bounded?', [
    'Let the job do whatever it judges useful for the project',
    'Let it make any change that passes the automated tests',
    'Let it use the owner’s full account whenever it is asked',
    'Let it open draft changes in one repository this month',
  ], 3,'It names the action, target and expiry. Judged usefulness has no boundary; full account access grants far more than any task needs; passing tests is a quality check and does not limit which actions or targets are allowed.', synth('Least-authority approval design.')),
  quiz(AUT, 'caps', 'Which control still works if the model misjudges and keeps acting?', [
    'A prompt line asking the agent to be sensible about cost',
    'A note in the log that reminds the agent of the budget',
    'A request that the agent review its own spending often',
    'A limit on actions per hour enforced by the calling code',
  ], 3,'A limit enforced outside the model holds regardless of its reasoning. A prompt line, self-review and a log note all rely on the same judgment that has failed.', synth('External containment controls.')),
  quiz(AUT, 'heartbeat', 'A nightly job has produced no alerts for a month. What shows it is still running?', [
    'The lack of error messages in the shared alerts channel',
    'The schedule entry still being listed in the job settings',
    'A heartbeat from each run, watched by a separate monitor',
    'An error handler inside the job that emails on failure',
  ], 2,'A monitored heartbeat makes absence visible. No errors is also what a dead job looks like; a listed schedule shows intent, not execution; an in-job handler cannot report if the job never starts.', synth('Dead-man-switch monitoring.')),
  quiz(AUT, 'cascade', 'Which measure most directly limits a cascading failure across chained automations?', [
    'Giving every stage the same broad access to all the systems',
    'Merging all the stages into one run with no checkpoints',
    'Treating upstream output as trusted to avoid rechecking it',
    'Validating each handoff and halting on abnormal volume',
  ], 3,'Checks and breakers between stages stop a bad output spreading. Broad shared access widens the damage; trusting upstream output is how faults propagate; removing checkpoints removes the places to stop.', owaspRef('ASI08')),
  quiz(AUT, 'creep', 'A job approved to label tickets is now proposed to close them too. What should happen?', [
    'Require a new approval for the closing action and its limits',
    'Allow it, since closing is a small step beyond labelling',
    'Allow it, provided the job logs each closure it performs',
    'Let the job decide based on how confident it is each time',
  ], 0,'Closing is a new action type with different consequences and needs its own scoped approval. Calling it small is how scope creeps; logging records the action without authorising it; the job’s confidence is not authority.', synth('Standing-automation governance.')),
]

export const PRACTICE_C: PracticePrompt[] = [
  {
    id: `agentic-${PSR}`,
    title: 'Spend a search and reflection budget',
    kind: 'scenario',
    difficulty: 'medium',
    unitId: PSR,
    clarifying: [
      'All figures are exercise assumptions, not measurements of any model. You have 100,000 tokens per task.',
      'A full attempt costs 8,000 tokens. Running an external test and reading its output costs 2,000. A self-critique plus revision costs 9,000.',
      'Tree search option: depth 3, 3 proposals per expanded node, keep the best 2 nodes at each level; each proposed node costs 2,000 to generate and 500 to evaluate.',
      'One attempt is correct with probability 0.4. The test passes every correct output and 10% of wrong ones. Treat attempts as independent.',
      'Deliverable: choose a strategy and show all arithmetic, including how many attempts fit and how far the answer can be trusted.',
    ],
    outline: [
      'Count what fits: checked attempts, unchecked samples, critique rounds, and tree-search node cost.',
      'Compute the chance of at least one correct attempt for a chosen k, and the precision of a passing output.',
      'Choose a strategy and say why the external check matters more than more self-critique.',
      'Set stop and escalation rules and state where the independence assumption breaks.',
    ],
    answerSections: [
      { id: 'costs', label: 'Cost arithmetic', placeholder: 'Attempts, rounds and nodes that fit, with working' },
      { id: 'reliability', label: 'Reliability arithmetic', placeholder: 'Chance of a correct attempt and precision of a pass' },
      { id: 'approach', label: 'Chosen strategy', placeholder: 'What you run and why' },
      { id: 'stop', label: 'Stop and escalation rules', placeholder: 'Caps, repeated failures, approvals, log' },
      { id: 'limits', label: 'Assumptions and limits', placeholder: 'Where the numbers would be wrong' },
    ],
    sources: [AGENTIC_SOURCES.tot, AGENTIC_SOURCES.selfConsistency, AGENTIC_SOURCES.huang],
    ...synth('Original budget-calculation exercise synthesis on search, sampling and verification; all figures are hypothetical.'),
  },
  {
    id: `agentic-${PMA}`,
    title: 'Design a fan-out and fan-in schedule',
    kind: 'scenario',
    difficulty: 'medium',
    unitId: PMA,
    clarifying: [
      'All figures are exercise assumptions. A change has six units, A to F, each taking a worker 20 minutes.',
      'A, B, C and D are independent. E needs A’s output. F needs E’s output.',
      'You spend 15 minutes planning before any worker starts, then 5 minutes checking each of the six returns, all after the workers finish.',
      'Each unit runs in a fresh worker costing 10,000 tokens of setup plus 20,000 of work. A single session would pay setup once.',
      'Deliverable: a schedule and topology, with elapsed time for 1, 2 and 6 workers, speedup, token totals, worker contracts and fan-in checks. Show the arithmetic.',
    ],
    outline: [
      'Draw the dependency graph and find the longest chain.',
      'Compute elapsed time and speedup for 1, 2 and 6 workers, and compare token totals.',
      'Pick a worker count and topology and justify it from the numbers.',
      'Define isolation, return contracts, fan-in verification, and stop conditions.',
    ],
    answerSections: [
      { id: 'graph', label: 'Decomposition and schedule', placeholder: 'Dependencies, critical path, who runs what when' },
      { id: 'arithmetic', label: 'Time and token arithmetic', placeholder: 'Elapsed time, speedup and tokens with working' },
      { id: 'topology', label: 'Topology choice', placeholder: 'Worker count, coordinator shape, when you would stay single' },
      { id: 'contracts', label: 'Isolation, contracts and fan-in', placeholder: 'Workspaces, return shape, checks, authority and stops' },
    ],
    sources: [AGENTIC_SOURCES.columbia, AGENTIC_SOURCES.sweAgent],
    ...synth('Original scheduling exercise synthesis using critical-path and serial-fraction arithmetic; all figures are hypothetical.'),
  },
  {
    id: `agentic-${AUT}`,
    title: 'Design a bounded recurring automation',
    kind: 'artifact',
    difficulty: 'medium',
    unitId: AUT,
    clarifying: [
      'Recurring task: every 15 minutes, look for new dependency-update requests in one repository and prepare a draft change for each. Merging stays with a person.',
      'All figures are exercise assumptions: about 5 actionable requests a day, 2,000 tokens for a model-driven check that finds nothing, 40,000 tokens to prepare one draft.',
      'The source can deliver the same request twice, and a preparation run can take 25 minutes.',
      'Deliverable: an automation spec with trigger, state, authority, limits and monitoring. Show the daily token cost, and the cost if one request were reprocessed on every tick.',
    ],
    outline: [
      'Choose hook, schedule or watch and justify; consider a non-model check before calling the model.',
      'Define idempotency key, watermark ordering and a lease for overlapping runs.',
      'Scope the approval, list forbidden actions, and define the audit record and expiry.',
      'Set caps, kill switch, stop conditions and a heartbeat, with the cost arithmetic behind them.',
    ],
    answerSections: [
      { id: 'trigger', label: 'Trigger and cost', placeholder: 'Trigger choice and daily token arithmetic' },
      { id: 'state', label: 'State and duplicate safety', placeholder: 'Keys, watermark, lease, retries' },
      { id: 'authority', label: 'Authority and audit', placeholder: 'Allowed actions, approvals, forbidden actions, record, expiry' },
      { id: 'limits', label: 'Limits, stops and monitoring', placeholder: 'Caps, kill switch, stop conditions, heartbeat' },
    ],
    sources: [AGENTIC_SOURCES.owasp, AGENTIC_SOURCES.sre, AGENTIC_SOURCES.nist],
    ...synth('Original automation-design exercise synthesis; the task and all figures are hypothetical.'),
  },
]

export const RUBRICS_C: PromptRubric[] = [
  {
    promptId: `agentic-${PSR}`,
    totalPoints: 100,
    criteria: [
      { id: 'psr-costs', section: 'costs', criterion: 'Counts what fits in the budget correctly', points: 25, guidance: '10 checked attempts; 12 unchecked samples; tree search 3 + 6 + 6 = 15 nodes at 2,500 = 37,500. Critique rounds after one attempt: 10 (8,000 + 10 × 9,000 = 98,000). Working shown.' },
      { id: 'psr-reliability', section: 'reliability', criterion: 'Computes success probability and pass precision', points: 25, guidance: '1 − 0.6^k for the chosen k (k = 5 gives about 0.92, k = 10 about 0.99); precision 0.40 / 0.46, about 0.87. Must not confuse the two.' },
      { id: 'psr-approach', section: 'approach', criterion: 'Strategy follows from the arithmetic and uses external feedback', points: 20, guidance: 'Any defensible choice passes if it fits the budget, says what signal selects the answer, and does not treat self-critique or voting as verification.' },
      { id: 'psr-stop', section: 'stop', criterion: 'Defines enforceable stop and escalation rules', points: 15, guidance: 'Attempt and token caps, repeated-failure detection, human escalation with log, checks protected from agent edits.' },
      { id: 'psr-limits', section: 'limits', criterion: 'Names where the assumptions fail', points: 15, guidance: 'Correlated errors across attempts, checker coverage gaps, figures hypothetical.' },
    ],
    modelAnswer: {
      costs: 'Checked attempt: 8,000 + 2,000 = 10,000, so 10 fit. Unchecked samples: floor(100,000 / 8,000) = 12. One attempt plus critique rounds: (100,000 − 8,000) / 9,000 = 10 rounds. Tree search: level one has 3 nodes, levels two and three have 2 × 3 = 6 each, 15 nodes × 2,500 = 37,500.',
      reliability: 'Under independence, P(at least one correct in k) = 1 − 0.6^k: 0.92 at k = 5 and 0.99 at k = 10. A passing output is correct with probability 0.40 / (0.40 + 0.60 × 0.10) = 0.87, so stopping at the first pass does not give 0.99 reliability.',
      approach: 'Generate, test, and feed failures into the next attempt, stopping at the first pass, with review of the passing change. The test adds outside information; self-critique and voting do not verify. Tree search is worth trying only if partial states can be judged.',
      stop: 'Stop at 10 attempts or 100,000 tokens, or after the same failure three times. The agent cannot edit the tests. Escalate with attempts and failures logged; consequential actions need their own approval.',
      limits: 'Attempts from one model are likely correlated, so 1 − 0.6^k is optimistic. The false-pass rate is assumed and should be measured. No figure describes a real system.',
    },
    sources: [AGENTIC_SOURCES.tot, AGENTIC_SOURCES.huang],
  },
  {
    promptId: `agentic-${PMA}`,
    totalPoints: 100,
    criteria: [
      { id: 'pma-graph', section: 'graph', criterion: 'Schedule respects dependencies and finds the critical path', points: 25, guidance: 'A→E→F is 60 minutes; B, C, D fill the other slots; no unit starts before its input.' },
      { id: 'pma-arithmetic', section: 'arithmetic', criterion: 'Elapsed time, speedup and tokens are correct', points: 30, guidance: '1 worker 165 min; 2 and 6 workers 105 min; speedup about 1.57. Fresh workers 180,000 tokens against 130,000 for one session. Working shown.' },
      { id: 'pma-topology', section: 'topology', criterion: 'Choice is justified by the numbers', points: 20, guidance: 'Any choice passes if it states the time-for-token trade and recognises that workers beyond two add no speed here.' },
      { id: 'pma-contracts', section: 'contracts', criterion: 'Isolation, return shape, fan-in verification and authority are defined', points: 25, guidance: 'Separate workspaces or branches, fixed return fields with evidence, per-return and integrated checks, scoped access, stop conditions and log.' },
    ],
    modelAnswer: {
      graph: 'Critical path A, E, F = 60 minutes. With two workers: slot 1 runs A and B, slot 2 runs E and C, slot 3 runs F and D.',
      arithmetic: 'Planning 15 and checking 6 × 5 = 30 are serial. One worker: 15 + 120 + 30 = 165. Two or six workers: 15 + 60 + 30 = 105. Speedup 165 / 105 = 1.57. Fresh workers: 6 × 30,000 = 180,000 tokens; one session: 10,000 + 120,000 = 130,000.',
      topology: 'One coordinator and two workers: six would add no speed. This saves 60 minutes for 50,000 extra tokens; stay single if budget matters more or the units turn out to share state.',
      contracts: 'Each worker gets its own branch and only the access its unit needs, and returns diff, commands, results, skipped items and questions. E receives A’s checked interface. Check each return, then merge and rerun checks on the whole. A worker stops and asks before changing a shared interface; actions are logged.',
    },
    sources: [AGENTIC_SOURCES.columbia, AGENTIC_SOURCES.sweAgent],
  },
  {
    promptId: `agentic-${AUT}`,
    totalPoints: 100,
    criteria: [
      { id: 'aut-trigger', section: 'trigger', criterion: 'Trigger choice is justified and cost arithmetic is correct', points: 25, guidance: '96 ticks a day. Model check on every tick: 96 × 2,000 + 5 × 40,000 = 392,000 (counting all ticks as checks). A non-model predicate reduces this to about 200,000. Reprocessing one request every tick: 96 × 40,000 = 3,840,000. Small differences from how actionable ticks are counted are acceptable if stated.' },
      { id: 'aut-state', section: 'state', criterion: 'Duplicates, crashes and overlap are handled', points: 25, guidance: 'Stable idempotency key, state advanced only after confirmed effect, lease for runs longer than the interval, bounded retries.' },
      { id: 'aut-authority', section: 'authority', criterion: 'Authority is narrow and auditable', points: 25, guidance: 'Draft only, one repository, merge and other actions forbidden, record of each run, expiry or review date.' },
      { id: 'aut-limits', section: 'limits', criterion: 'Enforced caps, stops and silent-failure detection exist', points: 25, guidance: 'Caps outside the model sized from the arithmetic, kill switch, stop conditions, heartbeat with an external alert.' },
    ],
    modelAnswer: {
      trigger: 'A 15-minute scheduled check (96 a day) using ordinary code to see whether anything new exists, calling the model only for new requests: 5 × 40,000 = 200,000 tokens a day. A model check on every tick would be about 96 × 2,000 + 200,000 = 392,000. One request reprocessed every tick would cost 3,840,000.',
      state: 'Key on repository, dependency and target version. Take a lease with a timeout above 25 minutes, renewed while working, so the next tick skips the item. Check for an existing draft before creating one, and mark handled only after the draft is confirmed. Retry at most twice, then park it for a person.',
      authority: 'May read the repository and open draft changes in it. May not merge, change secrets or pipeline settings, or touch other repositories. Each run records trigger, request, key, action, result and cost. Approval expires after a set review period and new action types need new approval.',
      limits: 'In code: at most 10 drafts and 400,000 tokens a day, then stop and notify. Kill switch disables the schedule and revokes its credential. Stop on repeated errors or unexpected volume. Every tick sends a heartbeat; a separate monitor alerts after three are missed.',
    },
    sources: [AGENTIC_SOURCES.owasp, AGENTIC_SOURCES.sre],
  },
]
