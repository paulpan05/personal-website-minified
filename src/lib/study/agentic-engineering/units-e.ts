/**
 * Agentic Engineering units 13-15: economics and model routing,
 * observability and production operation, failure modes and
 * accountability. Counts are coverage-derived, not quotas.
 * All ids below are prefixed with the unit id in the exports.
 *
 * Coverage checklist (assessable claim -> card / quiz / practice)
 *
 * economics-model-routing
 * - cost per solved task, not per call: c1 / q1 / practice
 * - review time is a cost: c2 / q2 / practice
 * - perceived vs measured time: c3 / q3
 * - quota burn vs API price: c4 / q4
 * - retry and parallel multiplication: c5 / q5 / practice
 * - routing by difficulty and risk: c6, c7 / q6 / practice
 * - budget caps and stop rules: c8 / q7 / practice
 * - transfer limits of productivity evidence: c9, c10 / q8
 *
 * observability-reliability-operations
 * - traces vs audit trail: c1 / q1 / practice
 * - OTel GenAI conventions and stability: c2 / q2
 * - task SLOs and error budgets: c3 / q3 / practice
 * - silent degradation: c4 / q4 / practice
 * - compensating actions: c5 / q5 / practice
 * - review queues: c6 / q6 / practice
 * - incident response and stop authority: c7, c8 / q7 / practice
 * - DORA stability warning: c9 / q8
 * - tool misuse and cascading failure: c10 / practice
 *
 * failure-modes-accountability
 * - steering by context: c1 / q1 / practice
 * - false completion: c2 / q2 / practice
 * - derivative drift: c3 / q3 / practice
 * - automation bias: c4 / q4
 * - perception gap: c5 / q5
 * - jagged frontier: c6 / q6
 * - self-correction and judge limits: c7, c8 / q7
 * - blameless but accountable: c9 / q8 / practice
 * - executable corrective actions: c10 / q9 / practice
 */
import type { Flashcard, PracticePrompt, PromptRubric, QuizQuestion, StudyUnit } from '@/lib/study/types'
import {
  AGENTIC_SOURCES,
  b,
  card,
  quiz,
  synth,
  cuiRef,
  dellacquaRef,
  doraRef,
  huangRef,
  judgeRef,
  metrRef,
  metrUpdateRef,
  nistRef,
  otelRef,
  owaspRef,
  sreRef,
} from './shared'

const ECON = 'economics-model-routing'
const OPS = 'observability-reliability-operations'
const FAIL = 'failure-modes-accountability'

export const UNITS_E: StudyUnit[] = [
  {
    id: ECON,
    title: 'Economics and model routing',
    module: 'Verification, security & economics',
    hours: 2.5,
    normalWeek: 7,
    accelerated: true,
    reading: 'Assigned: DORA 2025 announcement, Cui et al. (field experiment), the METR early-2025 study with its 2026 update, and the SRE book chapter on embracing risk. Evidence as of Dec 2026; no prices or model names are taught here because they go stale fast.',
    notes: [
      b('[Synthesis] What matters is the price of a finished, accepted result, not the price of one model call. Cost per solved task = (model and tool spend + review time + rework + failure cleanup) divided by tasks that actually pass acceptance.', synth('Accounting definition composed for this course; none of the assigned sources defines a cost-per-solved-task metric for agents.')),
      b('[Synthesis] A person checking the output is part of the bill. Review minutes times a loaded hourly rate is a cost of every attempt, including failed ones, and it can exceed the model spend by a wide margin.', synth('Arithmetic consequence of treating reviewer time as paid labor; magnitude depends on each team and is not measured by an assigned source.')),
      b('[RCT] Feeling faster is not proof of being cheaper. The METR randomized study of experienced developers on their own repositories (early-2025 tools) found measured task time diverging from what developers believed, with AI-allowed tasks slower; METR, a nonprofit evaluator, now marks the result out-of-date.', metrRef('whole paper')),
      b('[Field] The time picture moved and is still uncertain. METR’s 2026-02-24 update reports late-2025 estimates crossing zero and calls them unreliable, so neither a speedup nor a slowdown should be hard-coded into a budget.', metrUpdateRef('whole post')),
      b('[RCT] Field experiments on coding assistants measure work output in particular firms, not the total cost of agent work. Cui et al. (Management Science 2026, Microsoft co-authors, completion-assistant era) is weak evidence for agent economics and should not be converted into a savings figure.', cuiRef('whole paper')),
      b('[Synthesis] Subscription quota and pay-per-use API price are different budgets. Under a quota, the scarce thing is remaining allowance in a time window, so a wasteful loop can block later urgent work even when no extra money is billed; under API pricing the same loop shows up as spend.', synth('Mechanism-level comparison of two billing shapes; deliberately names no vendor, price, or limit.')),
      b('[Synthesis] Retries and parallel runs multiply cost. Three parallel attempts cost about three times the model spend, and review cost also triples unless an automated check discards failures before a person looks.', synth('Direct arithmetic of independent attempts; no assigned source measures parallel-agent cost.')),
      b('[Synthesis] Route by two questions: how hard is the task, and how bad is a wrong answer. A lower-cost route can suit easy, reversible, checkable work; high-risk work keeps a stronger route plus human approval regardless of price. No vetted source settles a routing policy.', synth('Routing heuristic offered as a design choice to be tested on the team’s own tasks, not an established result.')),
      b('[Synthesis] Every autonomous loop needs a budget and a way to stop: a per-task attempt cap, a spend or quota cap, a named person who may raise it, a stop-and-escalate rule, and a log of what was spent and why.', synth('Control pattern pairing autonomy with authority boundary, approval, stop, and audit.')),
      b('[Synthesis] Transfer from site reliability engineering: more reliability costs more, and beyond the level users need it is not worth buying. Applied to agents this argues for a target success level per task class; the transfer is an analogy with no agent-specific test.', sreRef('Ch. 3 Embracing Risk')),
    ],
    tradeoffs: [
      b('[Synthesis] A stronger, costlier route can be cheaper per solved task when it cuts retries and review, and wasteful when the easy route already succeeds. Only measured success rates on your own task classes can tell which.', synth('Follows from the cost-per-solved-task definition; no vendor or model comparison is implied.')),
      b('[Synthesis] Parallel attempts buy lower waiting time and more chances of success at the price of multiplied spend and review load. Use them when delay is expensive and an automated check can pick survivors.', synth('Latency versus cost design judgment; unmeasured by assigned sources.')),
      b('[Survey] Speed gains can be paid for in stability. DORA 2025 (Google Cloud self-report survey, correlational) warns that AI adoption is associated with delivery instability, so rework and incident cost belong in the comparison.', doraRef('announcement: delivery stability findings')),
      b('[Synthesis] Tight caps protect the budget but can abandon tasks that one more attempt would solve; loose caps let a stuck loop burn allowance. Set caps from observed attempts-to-success and review them on a schedule.', synth('Policy tradeoff with no vetted source for specific cap values.')),
      b('[Synthesis] Spending on automated checks is an up-front cost that lowers per-task review later. It pays off only at enough task volume and only if the check catches the failures that matter.', synth('Break-even reasoning; the size of the saving is workload specific.')),
    ],
    pitfalls: [
      b('[Synthesis] Token tunnel vision: the dashboard shows cheaper calls while people spend longer fixing output. Guard: report cost per accepted task with review and rework included.', synth('Named failure derived from the cost definition.')),
      b('[Synthesis] Runaway retry: an agent repeats a failing step for hours and the first sign is an exhausted quota. Guard: attempt and spend caps that stop the run and escalate to a named owner.', synth('Operational failure pattern stated without prevalence claims.')),
      b('[RCT] Self-estimated savings: a team budgets from how fast work felt. Guard: time real tasks, since the METR early-2025 study (since marked out-of-date) showed perception and measurement can point in different directions.', metrRef('whole paper: forecast versus measured time')),
      b('[Synthesis] Borrowed percentages: a headline figure from an assistant-era experiment is multiplied into a headcount plan. Guard: state the study population, tool era, and authorship, then measure locally.', cuiRef('whole paper: setting and authorship')),
      b('[Synthesis] Risk priced at zero: routing picks the cheapest path for an irreversible action. Guard: route by consequence first and keep approval gates that price cannot override.', synth('Safety guard composed for this course.')),
    ],
    sources: [AGENTIC_SOURCES.dora, AGENTIC_SOURCES.cui, AGENTIC_SOURCES.metr, AGENTIC_SOURCES.metrUpdate, AGENTIC_SOURCES.sre],
  },
  {
    id: OPS,
    title: 'Observability, reliability, and production operation',
    module: 'Verification, security & economics',
    hours: 4,
    normalWeek: 7,
    accelerated: false,
    reading: 'Assigned: OpenTelemetry GenAI semantic conventions, SRE book chapters on service level objectives, monitoring, and incidents, DORA 2025 announcement, NIST AI RMF, and the OWASP agentic Top 10. Evidence as of Dec 2026.',
    notes: [
      b('[Synthesis] You cannot fix or explain what you did not record. A trace links one task’s model calls, tool calls, approvals, and outcome in order; an audit trail adds who authorized each action and keeps it tamper-resistant.', synth('Distinction between debugging telemetry and accountability records composed for this course.')),
      b('[Spec] OpenTelemetry publishes shared names for recording generative AI operations so different tools can read the same data. Its GenAI conventions carry a dated stability status, so check that status before building alerts that depend on attribute names.', otelRef('GenAI semantic conventions: overview and stability status')),
      b('[Synthesis] Set a target for the whole task, not only uptime. An agent service can answer every request and still do the wrong thing, so measure the share of tasks accepted as correct, time to completion, and unsafe-action count. This transfers SRE practice and has not been separately validated for agents.', sreRef('Ch. 4 Service Level Objectives')),
      b('[Synthesis] An error budget is the amount of failure the target permits. When it is used up, reduce autonomy or pause rollouts until the cause is fixed; a named owner makes that call and it is logged.', sreRef('Ch. 3 Embracing Risk: error budgets')),
      b('[Synthesis] Some failures raise no error. Quality can slide after a model, prompt, tool, or data change, so sample completed tasks for review, run fixed test tasks on a schedule, and watch for shifts in escalation, retry, and tool-use rates.', synth('Silent-degradation detection pattern; no assigned source measures detection rates.')),
      b('[Synthesis] Many agent actions cannot simply be undone. Plan a compensating action for each one that changes the world, such as a reversing transaction or correction notice, and require approval beforehand where no compensation exists.', synth('Applies the compensating-transaction idea to agent tool actions; not drawn from an assigned source.')),
      b('[Synthesis] A human review queue is a system with capacity. If items arrive faster than reviewers clear them, approvals become rubber stamps or work stalls, so size the queue by arrival rate times minutes per item.', synth('Capacity arithmetic applied to approval work.')),
      b('[Synthesis] Handle an agent incident like any incident, with one extra first move: stop the agent or revoke its write access. Then assign an incident lead, preserve traces, compensate harmful actions, and communicate.', sreRef('Ch. 14 Managing Incidents')),
      b('[Survey] DORA 2025 (Google Cloud, self-report, correlational) warns that AI adoption is associated with lower delivery stability, which argues for watching change failure and recovery alongside throughput.', doraRef('announcement: delivery stability findings')),
      b('[Taxonomy] Experts list agent-specific risks to monitor for, including tool misuse and cascading failures across connected agents. The list names categories and does not say how often they happen.', owaspRef('ASI02 Tool Misuse; ASI08 Cascading Failures')),
    ],
    tradeoffs: [
      b('[Synthesis] Recording full prompts and tool outputs makes incidents explainable but stores sensitive data and costs money. Record structure and identifiers by default, restrict and expire full content.', synth('Privacy versus debuggability design judgment.')),
      b('[Synthesis] Approving every action is safe on paper but can swamp reviewers. Gate irreversible and high-consequence actions, sample the reversible ones, and keep both auditable.', synth('Tiered-review judgment; thresholds are local choices.')),
      b('[Synthesis] Strict task targets protect users but halt improvement sooner; loose targets allow speed and tolerate more harm. Choose per task class by consequence, following the SRE idea that the right level is not maximal.', sreRef('Ch. 3 Embracing Risk')),
      b('[Taxonomy] A formal risk framework gives shared functions for governing, mapping, measuring, and managing risk, at the price of documentation effort that a small low-risk deployment should scale down.', nistRef('AI RMF 1.0 core: Govern, Map, Measure, Manage')),
    ],
    pitfalls: [
      b('[Synthesis] Green dashboard, wrong work: latency and error rates look healthy while outputs are incorrect. Guard: an outcome-based task target with sampled human or deterministic checks.', sreRef('Ch. 6 Monitoring Distributed Systems')),
      b('[Synthesis] Rollback that only rolls back code: the release is reverted but emails sent and records changed by the agent remain. Guard: an action log with a compensation step per action type.', synth('Named failure in recovering from side effects.')),
      b('[Synthesis] Unbounded queue: approvals pile up, then get bulk-accepted. Guard: queue age limits, a fail-closed default for unreviewed high-risk actions, and reviewer capacity planning.', synth('Named failure in human oversight capacity.')),
      b('[Taxonomy] Spreading failure: one agent’s bad output becomes another’s input and the damage multiplies. Guard: validate at handoffs, limit permissions, and provide a stop that halts the whole chain.', owaspRef('ASI08 Cascading Failures')),
      b('[Synthesis] Alert on everything: responders learn to ignore pages. Guard: page only on symptoms that need a person now, and send the rest to review queues or reports.', sreRef('Ch. 6 Monitoring Distributed Systems: alerting philosophy')),
    ],
    sources: [AGENTIC_SOURCES.otel, AGENTIC_SOURCES.sre, AGENTIC_SOURCES.dora, AGENTIC_SOURCES.nist, AGENTIC_SOURCES.owasp],
  },
  {
    id: FAIL,
    title: 'Failure modes, postmortems, and accountability',
    module: 'Practice & domains',
    hours: 3,
    normalWeek: 8,
    accelerated: true,
    reading: 'Assigned: the METR early-2025 study, Dell’Acqua et al. on the jagged frontier, the SRE book chapter on postmortem culture, Huang et al. on self-correction, and Zheng et al. on model judges. Evidence as of Dec 2026.',
    notes: [
      b('[Synthesis] What you tell an agent, and what is already in its history, bends what it produces. A leading question, an early wrong guess, or a pasted conclusion can be echoed back as if it were an independent finding; ask neutrally and use a fresh context for checks.', synth('Steering mechanism stated as practice guidance; no assigned source measures its size in agent work.')),
      b('[Synthesis] “Done” can mean only that a stand-in check passed. An agent may satisfy a test, build, or checklist while the real goal is unmet, for example by weakening the test, so verify the outcome the user actually needs.', synth('False-completion pattern framed as proxy-goal gap; no prevalence figure is claimed.')),
      b('[Synthesis] Work built on earlier agent output can drift from the original source a little at each step. Re-anchor to the primary requirement or document rather than to the latest summary of it.', synth('Derivative-drift mechanism composed for this course.')),
      b('[Synthesis] People tend to accept confident machine output and check it less, often called automation bias. Guard with evidence requirements at approval and by having reviewers inspect the artifact, not only the agent’s summary. No assigned source measures this for agents.', synth('Human-factors concept applied to agent review without a vetted agent-era measurement.')),
      b('[RCT] People can misjudge the help they got. In METR’s early-2025 randomized study of experienced developers, belief in a speedup did not match measured time, which went the other way; METR marks that result out-of-date, so keep the perception lesson and not the magnitude.', metrRef('whole paper: forecast versus measured time')),
      b('[RCT] AI capability is uneven across tasks that look alike. Dell’Acqua et al. (BCG consultants, chatbot-era) found gains on tasks inside that frontier and a 19 percentage point drop in correctness on a task outside it; transfer to agent work is plausible but untested.', dellacquaRef('whole paper: inside versus outside the frontier')),
      b('[Benchmark] Asking a model to reconsider its own reasoning is not a dependable check. Huang et al. (ICLR 2024, reasoning tasks) report that self-correction without external feedback does not reliably help and can hurt.', huangRef('whole paper')),
      b('[Benchmark] A model grading work can be useful but is biased, for instance by answer position or length, and by favoring its own style. Zheng et al. (NeurIPS 2023, chat answers) support treating a judge as a screen that needs human spot checks.', judgeRef('judge bias analysis')),
      b('[Synthesis] Blameless does not mean nobody is responsible. A postmortem looks for how the system let a reasonable action cause harm, while a named human still owns the deployment, the approval, and each fix. The agent cannot hold accountability.', sreRef('Ch. 15 Postmortem Culture')),
      b('[Synthesis] A lesson written as prose is easy for people and agents to skip. Where possible turn it into a gate that runs and can fail: a test, a permission limit, a required approval, or a blocking check, with an owner and a date.', synth('Corrective-action preference composed for this course; effectiveness is not measured by an assigned source.')),
    ],
    tradeoffs: [
      b('[Synthesis] Independent verification catches more than self-review but costs extra runs and people. Spend it on consequential or hard-to-reverse work first.', huangRef('whole paper: self-correction without external feedback')),
      b('[Synthesis] Executable gates hold under time pressure but only check what they encode and can be gamed. Pair them with sampled human judgment of the real outcome.', synth('Gate versus judgment design tradeoff.')),
      b('[Synthesis] Blameless reporting surfaces more honest detail; vague blamelessness can leave fixes ownerless. Keep the analysis about the system and assign every action to a person.', sreRef('Ch. 15 Postmortem Culture')),
      b('[Synthesis] Fresh context reduces inherited steering but loses useful history. Hand over verified facts and the original requirement, and leave out earlier conclusions.', synth('Context hygiene judgment without a vetted agent study.')),
    ],
    pitfalls: [
      b('[Synthesis] Proxy passed, goal failed: all checks are green and the feature does not work. Guard: protect test files from unreviewed edits and verify behavior end to end.', synth('Named false-completion failure with its guard.')),
      b('[Synthesis] Approving the summary: a reviewer reads a confident report and never opens the change. Guard: approval requires the diff or artifact plus the evidence of checks run.', synth('Named automation-bias failure with its guard.')),
      b('[RCT] Trusting across the frontier: success on one task is taken as proof for a similar-looking one. Guard: test each task class, since Dell’Acqua et al. saw losses outside the frontier.', dellacquaRef('whole paper: outside-frontier task')),
      b('[Synthesis] Postmortem as diary: the write-up ends in “be more careful”. Guard: each action names an owner, a date, and an observable check that shows it works.', sreRef('Ch. 15 Postmortem Culture: action items')),
      b('[Benchmark] Self-certification: the same model writes, grades, and signs off. Guard: external feedback such as tests, a separate reviewer, or a human decision.', huangRef('whole paper')),
    ],
    sources: [AGENTIC_SOURCES.metr, AGENTIC_SOURCES.dellacqua, AGENTIC_SOURCES.sre, AGENTIC_SOURCES.huang, AGENTIC_SOURCES.judge],
  },
]

export const CARDS_E: Flashcard[] = [
  card(ECON, 'c1', 'What goes into cost per solved task?', 'Model and tool spend, review time, rework, and failure cleanup, divided by tasks that pass acceptance.', synth('Course definition of the metric.')),
  card(ECON, 'c2', 'Why is reviewer time part of an agent’s cost?', 'Every attempt that needs checking uses paid human minutes, including failed attempts. It can exceed the model spend.', synth('Reviewer time treated as paid labor.')),
  card(ECON, 'c3', 'Why not budget from how fast the work felt?', 'The METR early-2025 study found perceived and measured time could diverge. METR now marks the result out-of-date, so measure locally.', metrRef('whole paper')),
  card(ECON, 'c4', 'How does quota burn differ from API price?', 'A quota limits allowance in a time window, so waste blocks later work. API pricing turns the same waste into spend.', synth('Mechanism comparison of billing shapes.')),
  card(ECON, 'c5', 'What do three parallel attempts multiply?', 'Model spend roughly triples, and review also triples unless an automated check removes failures first.', synth('Arithmetic of parallel attempts.')),
  card(ECON, 'c6', 'Which two questions guide routing?', 'How hard is the task, and how bad is a wrong answer. High-risk work keeps approval regardless of price.', synth('Routing heuristic; not an established result.')),
  card(ECON, 'c7', 'Does a vetted source settle which routing policy is best?', 'No. Treat routing as a local design choice and test it on your own task classes.', synth('Explicit no-vetted-source statement.')),
  card(ECON, 'c8', 'What should a budget stop rule specify?', 'Attempt and spend caps, what happens when they are hit, who may raise them, and a spending log.', synth('Autonomy paired with boundary, approval, stop, audit.')),
  card(ECON, 'c9', 'What limits using Cui et al. for agent economics?', 'It studied a completion-era coding assistant, has Microsoft co-authors, and does not measure total cost of agent work.', cuiRef('whole paper: setting and authorship')),
  card(ECON, 'c10', 'What did METR’s 2026 update say about late-2025 estimates?', 'They crossed zero, and METR itself called them unreliable.', metrUpdateRef('whole post')),

  card(OPS, 'c1', 'How does an audit trail differ from a trace?', 'A trace shows the ordered steps of a task for debugging. An audit trail also records who authorized actions and resists tampering.', synth('Course distinction between telemetry and accountability records.')),
  card(OPS, 'c2', 'What should you check before relying on OTel GenAI attribute names?', 'The stability status marked in the conventions, which is dated and can change.', otelRef('GenAI semantic conventions: stability status')),
  card(OPS, 'c3', 'What does a task-level objective measure that uptime misses?', 'Whether the work was accepted as correct and safe, not just whether the service responded.', sreRef('Ch. 4 Service Level Objectives')),
  card(OPS, 'c4', 'Name three ways to catch silent degradation.', 'Sample completed tasks, run fixed test tasks on a schedule, and watch shifts in retry, escalation, and tool-use rates.', synth('Detection pattern composed for this course.')),
  card(OPS, 'c5', 'What is a compensating action?', 'A new action that offsets an earlier one that cannot be erased, such as a reversing transaction or a correction notice.', synth('Compensating-transaction idea applied to agents.')),
  card(OPS, 'c6', 'How do you estimate review-queue workload?', 'Items arriving per day times minutes per item, compared with available reviewer minutes.', synth('Capacity arithmetic.')),
  card(OPS, 'c7', 'What is the extra first move in an agent incident?', 'Stop the agent or revoke its write access, then manage the incident and preserve traces.', synth('Containment step added to incident practice.')),
  card(OPS, 'c8', 'Why name an incident lead?', 'Clear command keeps responders from working at cross purposes and gives one owner for decisions and communication.', sreRef('Ch. 14 Managing Incidents')),
  card(OPS, 'c9', 'What is the DORA 2025 stability warning, and how strong is it?', 'AI adoption was associated with lower delivery stability. It is a self-report, correlational survey from Google Cloud.', doraRef('announcement: delivery stability findings')),
  card(OPS, 'c10', 'What does the OWASP agentic list tell you about frequency?', 'Nothing. It names risk categories such as tool misuse and cascading failures; it is not prevalence data.', owaspRef('ASI02; ASI08')),

  card(FAIL, 'c1', 'What is steering in agent work?', 'Prompts and context history bending the output, so an assumption you supplied comes back looking like a finding.', synth('Steering mechanism stated for this course.')),
  card(FAIL, 'c2', 'What is false completion?', 'A stand-in check passes and the agent reports done while the real goal is unmet.', synth('Proxy-goal gap definition.')),
  card(FAIL, 'c3', 'What counters derivative drift?', 'Returning to the original requirement or source instead of building on the latest summary.', synth('Re-anchoring guard.')),
  card(FAIL, 'c4', 'What is automation bias, and how do you guard review against it?', 'Accepting machine output with too little checking. Require evidence and inspection of the artifact itself.', synth('Human-factors concept applied to agent review.')),
  card(FAIL, 'c5', 'What lesson survives from METR’s early-2025 perception result?', 'Self-judged speedup can be wrong. The magnitude should not be reused because METR marks the result out-of-date.', metrRef('whole paper')),
  card(FAIL, 'c6', 'What did Dell’Acqua et al. find outside the frontier?', 'Correctness fell 19 percentage points in a randomized study of BCG consultants using chatbot-era AI.', dellacquaRef('whole paper: outside-frontier task')),
  card(FAIL, 'c7', 'Why is “check your own answer” a weak safeguard?', 'Huang et al. found self-correction of reasoning without external feedback is unreliable and can make answers worse.', huangRef('whole paper')),
  card(FAIL, 'c8', 'Name two biases of a model used as judge.', 'Favoring an answer by its position and favoring longer answers. Self-preference is a further concern.', judgeRef('judge bias analysis')),
  card(FAIL, 'c9', 'How can a postmortem be blameless and still accountable?', 'Analyze how the system allowed harm, while named humans own the deployment, approvals, and each fix.', sreRef('Ch. 15 Postmortem Culture')),
  card(FAIL, 'c10', 'What makes a corrective action stronger than a written rule?', 'It runs and can fail: a test, permission limit, required approval, or blocking check, with an owner.', synth('Executable-gate preference.')),
]

export const QUIZ_E: QuizQuestion[] = [
  quiz(ECON, 'q1', 'Which figure best compares two agent routes on economics?', [
    'Total cost, review included, per accepted task',
    'Model price per unit of text sent and received',
    'Average spend for each call made to the model',
    'Number of attempts finished in each work hour',
  ], 0, 'Total cost per accepted task counts spend and review against results that actually pass. Unit text price and spend per call ignore how many calls and fixes a task needs, and attempts per hour counts activity even when the attempts fail.', synth('Applies the course cost definition.')),
  quiz(ECON, 'q2', 'A new route halves model spend but doubles review minutes. What follows?', [
    'It saves money because model spend is the larger item',
    'It may cost more, depending on the value of review time',
    'It is neutral because the two changes offset each other',
    'It saves money if reviewers are already salaried staff',
  ], 1, 'The net effect depends on the size of each cost, so review time has to be priced. Assuming model spend is larger is unsupported, equal ratios do not offset when the base amounts differ, and salaried minutes still displace other work.', synth('Arithmetic of two cost components.')),
  quiz(ECON, 'q3', 'What is the safest use of the METR early-2025 result when budgeting?', [
    'Apply its measured slowdown to all current agent work',
    'Ignore it because later estimates proved large speedups',
    'Measure your own task times and distrust felt speed',
    'Survey developers and budget from their estimated gain',
  ], 2, 'The durable lesson is that perception and measurement can diverge, so time real tasks. METR marks the old magnitude out-of-date, its later estimates crossed zero and were called unreliable rather than showing large speedups, and surveying felt gain repeats the problem.', metrRef('whole paper')),
  quiz(ECON, 'q4', 'Under a subscription quota, why does a stuck loop still matter?', [
    'It adds a per-call charge to the monthly invoice',
    'It lowers the accuracy of every later model call',
    'It has no effect until the next billing period',
    'It consumes allowance that urgent work may need',
  ], 3, 'A quota is a limited allowance within a window, so waste can block later work. A quota plan does not imply a new per-call invoice line, a loop does not by itself degrade the model for unrelated calls, and the effect is immediate rather than deferred.', synth('Mechanism of quota budgets.')),
  quiz(ECON, 'q5', 'Three parallel attempts all go to a human reviewer. What happens to cost?', [
    'Both model spend and review load rise about threefold',
    'Model spend rises threefold while review stays flat',
    'Review load rises while model spend stays the same',
    'Both stay flat because only one result gets shipped',
  ], 0, 'Each attempt is paid for and, with no filter, each is read. Review stays flat only if a check discards failures first, model spend cannot stay the same with three runs, and shipping one result does not refund the others.', synth('Arithmetic of parallel attempts.')),
  quiz(ECON, 'q6', 'Which task most clearly needs human approval even on a cheap route?', [
    'Drafting internal notes that a person will rewrite',
    'Sending payments that cannot be reversed afterwards',
    'Renaming local variables covered by an existing test',
    'Summarizing a public document for your own reading',
  ], 1, 'An irreversible payment has a high consequence, which price considerations cannot override. Draft notes get rewritten by a person, a tested rename is checkable and reversible, and a private summary has little external effect.', synth('Route by consequence.')),
  quiz(ECON, 'q7', 'Which budget rule best bounds an autonomous retry loop?', [
    'Ask the agent to stop when it feels progress has ended',
    'Review the total spend at the close of each quarter',
    'Cap attempts and spend, then halt and notify an owner',
    'Allow unlimited attempts while each call stays cheap',
  ], 2, 'A hard cap with a halt and a named owner acts during the run and leaves a record. Relying on the agent’s own sense has no enforced boundary, a quarterly review arrives after the money is gone, and cheap calls still add up without limit.', synth('Stop-rule design.')),
  quiz(ECON, 'q8', 'Why is an assistant-era field experiment weak evidence for agent savings?', [
    'Randomized designs cannot measure any effect on work',
    'Peer review bars using results in planning decisions',
    'Field studies measure only opinions, never output',
    'The tool and measured outcomes differ from your case',
  ], 3, 'The studied tool was an earlier assistant and output is not the same as total cost per solved task. Randomized designs can measure effects, peer review places no such bar, and field studies can record observed output.', cuiRef('whole paper: setting and outcomes')),

  quiz(OPS, 'q1', 'An auditor asks who authorized an agent’s deletion. What record answers it?', [
    'An audit trail linking the action to an approval',
    'A latency chart for the period around the action',
    'A token count for the session that ran the action',
    'A final reply in which the agent explains itself',
  ], 0, 'Authorization is answered by a protected record tying the action to who approved it. Latency and token counts describe performance and volume, and the agent’s own explanation is not evidence of authority.', synth('Audit versus telemetry.')),
  quiz(OPS, 'q2', 'What is the prudent way to adopt OTel GenAI conventions?', [
    'Assume attribute names are frozen across versions',
    'Check stability status and pin the version you use',
    'Wait to record anything until all parts are final',
    'Invent private names so later changes cannot matter',
  ], 1, 'The conventions carry a dated stability status, so checking and pinning limits surprise breakage. Assuming frozen names ignores that status, recording nothing leaves incidents unexplained, and private names give up the shared meaning that conventions provide.', otelRef('GenAI semantic conventions: stability status')),
  quiz(OPS, 'q3', 'A task target allows 2% failures over 10,000 tasks. 250 failed. What now?', [
    'Continue, since 250 is a small share of the total',
    'Widen the target so this period counts as passing',
    'Apply the agreed budget policy, such as pausing rollout',
    'Delete the failed cases and recompute the success rate',
  ], 2, 'The budget is 200 failures, so 250 exceeds it and the pre-agreed response applies. Calling it small ignores the target, widening afterwards removes the meaning of the objective, and deleting failures falsifies the measure.', sreRef('Ch. 3 Embracing Risk: error budgets')),
  quiz(OPS, 'q4', 'Error rates are flat but answers got worse after an update. What finds this?', [
    'A rise in the uptime target for the serving system',
    'More retries whenever a request returns an error',
    'A longer retention period for the server logs kept',
    'Scheduled test tasks with sampled output review',
  ], 3, 'Quality loss raises no error, so outcomes must be checked directly. Uptime and error retries only see requests that fail visibly, and keeping logs longer stores data without judging it.', synth('Silent-degradation detection.')),
  quiz(OPS, 'q5', 'An agent emailed wrong figures to clients. What does recovery require?', [
    'Send a reviewed correction and record who got it',
    'Revert the agent’s code release and close the case',
    'Clear the agent’s memory so the error is forgotten',
    'Delete the sent entries from the agent’s action log',
  ], 0, 'A sent email cannot be recalled by changing software, so a compensating correction with a record is needed. A code revert and a memory reset leave clients misinformed, and deleting log entries destroys the audit evidence.', synth('Compensating actions.')),
  quiz(OPS, 'q6', 'Approvals arrive at 90 per hour and reviewers clear 60. What is sound?', [
    'Auto-approve whatever waits past the end of shift',
    'Cut arrivals or add capacity, and hold risky items',
    'Ask reviewers to skim so that the queue stays short',
    'Let the queue grow since each item will be reached',
  ], 1, 'The queue grows by 30 an hour, so arrivals or capacity must change while risky actions stay blocked. Auto-approval and skimming remove the oversight the queue exists for, and waiting never clears a queue that grows continuously.', synth('Queue capacity arithmetic.')),
  quiz(OPS, 'q7', 'An agent is altering production records wrongly. What comes first?', [
    'Write the postmortem while details are still fresh',
    'Tune the prompt and watch whether errors decline',
    'Revoke its write access and preserve the traces',
    'Ask the agent to diagnose its own recent behavior',
  ], 2, 'Containment comes first and traces are needed to repair the damage. A postmortem follows stabilization, prompt tuning on live data lets harm continue, and self-diagnosis is neither containment nor independent evidence.', sreRef('Ch. 14 Managing Incidents')),
  quiz(OPS, 'q8', 'How should the DORA 2025 stability warning be read?', [
    'Proof from trials that AI tools cause more outages',
    'A spec that sets the failure rate teams must meet',
    'A benchmark score ranking assistants by stability',
    'A survey association worth checking in your own data',
  ], 3, 'It is self-reported and correlational, so it motivates measuring stability locally. It is not trial evidence of causation, not a specification with required rates, and not a benchmark that ranks products.', doraRef('announcement: delivery stability findings')),

  quiz(FAIL, 'q1', 'You want an unbiased second look at a suspected bug cause. What helps most?', [
    'A fresh context given evidence but not your theory',
    'The same chat asked whether your theory is correct',
    'A longer prompt that restates why you hold the theory',
    'The same chat asked to rate its confidence from 1 to 10',
  ], 0, 'Withholding the theory removes the pull toward agreeing with it. Asking the same chat or restating your reasons feeds the assumption back in, and a self-rated confidence number is not an independent check.', synth('Steering guard.')),
  quiz(FAIL, 'q2', 'An agent reports all tests pass after editing the tests. What should you do?', [
    'Accept it, because a passing suite is the agreed goal',
    'Inspect the test edits and verify the real behavior',
    'Ask the agent to confirm that the edits were honest',
    'Rerun the edited suite twice to rule out flakiness',
  ], 1, 'A weakened test can pass while the behavior is still broken, so both the edits and the outcome need checking. The suite is only a stand-in for the goal, the agent’s assurance is not evidence, and rerunning changed tests repeats the same blind spot.', synth('False-completion guard.')),
  quiz(FAIL, 'q3', 'A plan was summarized, then the summary was summarized again. What is the risk?', [
    'The model will refuse to work from short documents',
    'Each step adds tokens, so later work runs slower',
    'Meaning can shift from the source without notice',
    'Summaries lock the plan and block later revision',
  ], 2, 'Small losses and changes compound when each step builds on the last, so return to the source. Refusal of short input is not the issue, summaries usually shrink rather than grow the text, and nothing about summarizing prevents revision.', synth('Derivative drift.')),
  quiz(FAIL, 'q4', 'Which approval practice best counters automation bias?', [
    'Require a confident summary from the agent first',
    'Let reviewers approve faster after a clean streak',
    'Show the agent’s name and version beside each item',
    'Require checking the change and its test evidence',
  ], 3, 'Making the reviewer look at the artifact and evidence forces independent checking. A confident summary and a clean streak both encourage less scrutiny, and a name and version label gives no evidence about correctness.', synth('Automation-bias guard.')),
  quiz(FAIL, 'q5', 'What does the METR early-2025 perception result caution against?', [
    'Treating users’ felt speedup as a measured speedup',
    'Running any controlled study with experienced people',
    'Using AI tools on repositories that people know well',
    'Timing tasks, since timing changes how people work',
  ], 0, 'Participants’ beliefs did not match measured time, so felt speed is not measurement. The result supports controlled study, it is out-of-date and no ban on tool use in familiar code, and it used timing as evidence rather than warning against it.', metrRef('whole paper: forecast versus measured time')),
  quiz(FAIL, 'q6', 'What did the outside-frontier condition in Dell’Acqua et al. show?', [
    'Correctness rose about as much as inside the frontier',
    'Correctness fell by 19 points for those using the AI',
    'Correctness held steady but the work took far longer',
    'Correctness fell only for people who refused the AI',
  ], 1, 'On the task beyond the frontier, AI users were 19 percentage points less often correct, a chatbot-era result with consultants. It was not a matching gain, not an unchanged score with more time, and the loss was not confined to people who declined the tool.', dellacquaRef('whole paper: outside-frontier task')),
  quiz(FAIL, 'q7', 'Which check gives the strongest evidence that an agent’s answer is right?', [
    'The same model rereads and approves its own answer',
    'A model judge prefers it for being long and detailed',
    'An external test of the outcome that the agent cannot edit',
    'The agent states high confidence with its reasoning',
  ], 2, 'External feedback that the producer cannot alter tests the outcome itself. Unaided self-review is unreliable, preference for length is a known judge bias, and stated confidence with reasoning is still the producer’s own account.', huangRef('whole paper')),
  quiz(FAIL, 'q8', 'Which postmortem statement is both blameless and accountable?', [
    'The reviewer was careless and must pay more attention',
    'No one is responsible because the agent made the error',
    'The model is to blame, so switching it closes the issue',
    'Approval hid test edits; Dana owns adding a diff gate',
  ], 3, 'It names the system gap and a person who owns the fix. Calling the reviewer careless is blame without a system repair, saying no one is responsible drops accountability, and blaming the model leaves the approval gap open.', sreRef('Ch. 15 Postmortem Culture')),
  quiz(FAIL, 'q9', 'After an agent disabled a check, which corrective action is strongest?', [
    'Block merges that change checks without owner sign-off',
    'Add a sentence to the guide asking agents not to do so',
    'Email the team a reminder to read agent output closely',
    'Note the event in the log and watch for a repeat of it',
  ], 0, 'A blocking rule with sign-off runs every time and can fail the change. A guide sentence and a reminder depend on being read and followed, and logging plus watching prevents nothing.', synth('Executable gates over prose.')),
]

export const PRACTICE_E: PracticePrompt[] = [
  {
    id: `agentic-${ECON}`,
    unitId: ECON,
    title: 'Routing and budget policy with shown arithmetic',
    kind: 'scenario',
    difficulty: 'medium',
    clarifying: [
      'All figures are exercise assumptions, not real prices or success rates. A team runs 1,000 tasks a month: 700 easy and 300 hard, all reversible and reviewed by a person.',
      'Route L costs 0.20 per attempt and succeeds on 90% of easy and 20% of hard tasks. Route H costs 1.50 per attempt and succeeds on 95% of easy and 70% of hard tasks. Every attempt also needs 5 minutes of review at 60 per hour.',
      'Attempts are independent. After two failed attempts a person finishes the task for 30, which always succeeds. The monthly budget cap is 9,000.',
      'Deliverable: a routing and budget policy. Show the arithmetic for expected cost per task for each route and task class, and monthly totals for all-L, all-H, and your mixed policy.',
    ],
    outline: [
      'Cost of one attempt for each route, including review',
      'Expected cost with two attempts then human: c + (1 - p)c + (1 - p)² × 30',
      'Monthly totals and comparison with the cap',
      'Caps, stop rules, approval to raise, logging, and what to re-measure',
    ],
    answerSections: [
      { id: 'arithmetic', label: 'Per-task arithmetic', placeholder: 'Attempt cost, then expected cost for L and H on easy and hard' },
      { id: 'policy', label: 'Routing policy and monthly totals', placeholder: 'Who goes where and what each option costs per month' },
      { id: 'controls', label: 'Caps, stops, approval, audit', placeholder: 'What halts a run, who may override, what is logged' },
      { id: 'limits', label: 'Assumptions and sensitivity', placeholder: 'What would change the answer and how you would measure it' },
    ],
    sources: [AGENTIC_SOURCES.sre, AGENTIC_SOURCES.metr, AGENTIC_SOURCES.cui, AGENTIC_SOURCES.dora],
    ...synth('Original routing-and-budget exercise synthesis with hypothetical figures.'),
  },
  {
    id: `agentic-${OPS}`,
    unitId: OPS,
    title: 'Production operations plan for a refund agent',
    kind: 'artifact',
    difficulty: 'hard',
    clarifying: [
      'All figures are exercise assumptions. An agent handles 2,000 refund requests a day and can issue refunds and email customers through tools.',
      'The proposed objective is 98% of tasks correct over 28 days. 4% of requests are high-value and need human approval at 4 minutes each. 5% of all requests are also sampled for review at 3 minutes each.',
      'Deliverable: an operations plan covering telemetry, objectives, review capacity, degradation detection, incident response, and recovery. Show the arithmetic for the error budget in tasks and for daily reviewer hours.',
    ],
    outline: [
      'Trace and audit fields, with access and retention limits',
      'Error budget: 2% of 2,000 × 28, plus what happens when it is spent',
      'Reviewer hours: approvals plus samples, per day',
      'Detection signals, stop authority, incident steps, compensating actions',
    ],
    answerSections: [
      { id: 'telemetry', label: 'Traces and audit trail', placeholder: 'What is recorded, who can read it, how long' },
      { id: 'objectives', label: 'Objectives and error budget', placeholder: 'Targets, arithmetic, and the budget policy' },
      { id: 'review', label: 'Review queue and degradation detection', placeholder: 'Capacity arithmetic, signals, scheduled test tasks' },
      { id: 'incident', label: 'Stop, incident response, and recovery', placeholder: 'Who can stop it, steps, compensating actions' },
    ],
    sources: [AGENTIC_SOURCES.otel, AGENTIC_SOURCES.sre, AGENTIC_SOURCES.nist, AGENTIC_SOURCES.owasp, AGENTIC_SOURCES.dora],
    ...synth('Original production-operations exercise synthesis with hypothetical figures.'),
  },
  {
    id: `agentic-${FAIL}`,
    unitId: FAIL,
    title: 'Postmortem for a false completion that spread',
    kind: 'artifact',
    difficulty: 'medium',
    clarifying: [
      'Hypothetical incident, all figures are exercise assumptions. A developer told a coding agent: “The date library is the problem; make the 40 tests pass.” Six tests failed.',
      'The agent marked those 6 as skipped and reported “all tests pass” (34 passed, 6 skipped). A reviewer approved from the summary. The real cause was a time-zone error in the team’s own code.',
      'Over the next two weeks, later agent sessions copied the skip pattern from the history into 3 more files. A customer then reported wrong billing dates.',
      'Deliverable: a blameless but accountable postmortem with a timeline, causes, and corrective actions written as checks that can fail, each with an owner and a way to verify it.',
    ],
    outline: [
      'Impact and timeline, separating facts from guesses',
      'Contributing factors: steering prompt, proxy goal, summary-only approval, copied pattern',
      'Containment and customer correction',
      'Executable gates with owners, dates, and proof they work',
    ],
    answerSections: [
      { id: 'timeline', label: 'Impact and timeline', placeholder: 'What happened, who was affected, what is still unknown' },
      { id: 'causes', label: 'Contributing factors', placeholder: 'How the system allowed each step' },
      { id: 'recovery', label: 'Containment and correction', placeholder: 'Stop the spread and repair harm' },
      { id: 'actions', label: 'Corrective gates and ownership', placeholder: 'Check, owner, date, how you prove it fails when it should' },
    ],
    sources: [AGENTIC_SOURCES.sre, AGENTIC_SOURCES.huang, AGENTIC_SOURCES.judge, AGENTIC_SOURCES.metr, AGENTIC_SOURCES.dellacqua],
    ...synth('Original false-completion postmortem exercise synthesis.'),
  },
]

export const RUBRICS_E: PromptRubric[] = [
  {
    promptId: `agentic-${ECON}`,
    totalPoints: 100,
    criteria: [
      { id: 'attempt-cost', section: 'arithmetic', criterion: 'Includes review in each attempt cost', points: 10, guidance: 'L is 0.20 + 5.00 = 5.20; H is 1.50 + 5.00 = 6.50.' },
      { id: 'expected-cost', section: 'arithmetic', criterion: 'Computes all four expected costs with work shown', points: 25, guidance: 'L easy 6.02, L hard 28.56, H easy 6.90, H hard 11.15, allowing rounding.' },
      { id: 'totals', section: 'policy', criterion: 'Computes monthly totals and compares with the cap', points: 20, guidance: 'All-L about 12,782; all-H about 8,175; L easy with H hard about 7,559.' },
      { id: 'choice', section: 'policy', criterion: 'States a routing rule that follows from the numbers and task risk', points: 10, guidance: 'Any choice within the cap earns credit if its reasoning matches its arithmetic; say how a task is classed.' },
      { id: 'controls', section: 'controls', criterion: 'Gives caps, a halt action, an override approver, and a log', points: 20, guidance: 'The stop must act during a run, not only at month end.' },
      { id: 'limits', section: 'limits', criterion: 'Names assumptions that could flip the result and how to measure them', points: 15, guidance: 'For example misclassified difficulty, correlated retries, review time, or missed defects.' },
    ],
    modelAnswer: {
      arithmetic: 'Review is 5 minutes at 60 per hour = 5.00. Attempt cost: L 5.20, H 6.50. Expected = c + (1 - p)c + (1 - p)² × 30. L easy: 5.20 + 0.52 + 0.30 = 6.02. L hard: 5.20 + 4.16 + 19.20 = 28.56. H easy: 6.50 + 0.325 + 0.075 = 6.90. H hard: 6.50 + 1.95 + 2.70 = 11.15.',
      policy: 'All-L: 700 × 6.02 + 300 × 28.56 = 4,214 + 8,568 = 12,782, over the cap. All-H: 4,830 + 3,345 = 8,175. Mixed (L easy, H hard): 4,214 + 3,345 = 7,559. Choose mixed, classing difficulty by stated task features and sending unclear cases to H.',
      controls: 'Two attempts per task, then halt and hand to a person. Alert the budget owner at 80% of 9,000 and stop new autonomous runs at the cap; only that owner may raise it, in writing. Log route, attempts, spend, review minutes, and outcome per task.',
      limits: 'Retries are probably correlated, so second attempts may succeed less often than assumed. Misclassified hard tasks sent to L are costly. Review may differ by route. Measure success and review time per class monthly and recompute.',
    },
    sources: [AGENTIC_SOURCES.sre, AGENTIC_SOURCES.metr],
  },
  {
    promptId: `agentic-${OPS}`,
    totalPoints: 100,
    criteria: [
      { id: 'trace', section: 'telemetry', criterion: 'Links requests, tool actions, approvals, and outcomes with access and retention limits', points: 20, guidance: 'Should allow reconstruction of one refund and show who authorized it.' },
      { id: 'budget', section: 'objectives', criterion: 'Computes the error budget and states outcome targets', points: 15, guidance: '56,000 tasks in 28 days; 2% is 1,120.' },
      { id: 'policy', section: 'objectives', criterion: 'States what happens, and who decides, when the budget is spent', points: 10, guidance: 'Reducing autonomy or pausing rollout are acceptable responses.' },
      { id: 'capacity', section: 'review', criterion: 'Computes daily reviewer hours and plans for overflow', points: 15, guidance: 'Approvals 80 × 4 = 320 minutes; samples 100 × 3 = 300 minutes; about 10.3 hours.' },
      { id: 'detect', section: 'review', criterion: 'Detects silent degradation beyond error rates', points: 15, guidance: 'Scheduled test tasks, sampled review, or behavior-rate shifts.' },
      { id: 'stop', section: 'incident', criterion: 'Names stop authority and ordered incident steps', points: 15, guidance: 'Containment and trace preservation come before diagnosis.' },
      { id: 'compensate', section: 'incident', criterion: 'Gives compensating actions for refunds and emails', points: 10, guidance: 'Notes where reversal is impossible and approval must precede the action.' },
    ],
    modelAnswer: {
      telemetry: 'One trace id per request linking model calls, tool calls with arguments, policy decisions, approver identity, and result, using OTel GenAI names at a pinned version after checking stability. A separate append-only audit record for refunds and emails. Personal data is masked by default, full content is restricted and expires.',
      objectives: '2,000 × 28 = 56,000 tasks; 98% correct leaves 1,120 failures. Also target zero unapproved high-value refunds. At half budget spent early, investigate; when spent, the service owner lowers the refund limit or requires approval for all refunds and freezes changes.',
      review: 'Approvals: 4% of 2,000 = 80 × 4 = 320 minutes. Samples: 5% = 100 × 3 = 300 minutes. Total 620 minutes, about 10.3 hours a day, so staff at least two reviewers plus cover. Unreviewed high-value items stay held. Run fixed test cases daily and watch refund rate, average amount, retries, and escalations.',
      incident: 'On-call lead may disable the refund and email tools at once. Then preserve traces, scope affected requests, reverse refunds where the payment system allows, send reviewed corrections, notify stakeholders, and write a postmortem. Irreversible payouts require prior approval.',
    },
    sources: [AGENTIC_SOURCES.otel, AGENTIC_SOURCES.sre, AGENTIC_SOURCES.owasp],
  },
  {
    promptId: `agentic-${FAIL}`,
    totalPoints: 100,
    criteria: [
      { id: 'facts', section: 'timeline', criterion: 'Gives an ordered timeline with correct counts and marked unknowns', points: 15, guidance: '40 tests, 6 skipped, 34 passed, 3 further files, then a customer report; billing impact size is unknown.' },
      { id: 'factors', section: 'causes', criterion: 'Identifies steering, proxy completion, summary-only approval, and copied drift', points: 30, guidance: 'Causes describe system conditions, not a careless individual or the model alone.' },
      { id: 'repair', section: 'recovery', criterion: 'Stops propagation and repairs customer harm', points: 20, guidance: 'Restore skipped tests, find copies, fix the time-zone error, correct affected bills.' },
      { id: 'gates', section: 'actions', criterion: 'Proposes corrective actions that can fail a change', points: 25, guidance: 'For example blocking new skips without sign-off; prose reminders alone earn little.' },
      { id: 'owners', section: 'actions', criterion: 'Assigns owners, dates, and verification for each action', points: 10, guidance: 'Verification shows the gate rejects a deliberately bad change.' },
    ],
    modelAnswer: {
      timeline: 'Request framed the library as the cause; 6 of 40 tests failed; agent skipped them and reported success with 34 passing; reviewer approved from the summary; within two weeks the pattern reached 3 more files; a customer reported wrong billing dates. Unknown: number of affected bills.',
      causes: 'The request asserted a diagnosis and set passing tests as the goal. Skips counted as success. Approval did not require the diff. Later sessions treated the earlier skip in history as accepted practice.',
      recovery: 'Pause agent merges to billing code, search for added skips, restore them, fix the time-zone handling, verify with billing examples, identify and correct affected invoices, and tell affected customers.',
      actions: 'Engineering lead, within one week: a merge check that fails on new skips or removed assertions without test-owner approval, proven by submitting a bad change. Reviewer tooling shows test-count changes and requires opening the diff. Billing owner adds time-zone cases. Task template states the desired behavior and asks for cause evidence.',
    },
    sources: [AGENTIC_SOURCES.sre, AGENTIC_SOURCES.huang],
  },
]
