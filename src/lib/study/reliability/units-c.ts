import type {
  Flashcard,
  QuizQuestion,
  StudyUnit,
} from '@/lib/study/types'
import {
  RELIABILITY_SOURCES,
  accelerateRef,
  awsCostRef,
  awsReliabilityRef,
  b,
  card,
  chaosPaperRef,
  chaosPrinciplesRef,
  finopsBookRef,
  finopsFrameworkRef,
  quiz,
  sreRef,
  synth,
} from './shared'

/**
 * Reliability units R8-R10 (roadmap Module 4). Coverage checklists:
 *
 * R8 `chaos-failure-testing`:
 *  1. Definition: experiments to build confidence, not random breakage
 *     -> card definition, quiz q-definition
 *  2. Steady-state hypothesis with measurable output -> card steady-state,
 *     quiz q-hypothesis, prompt experiment
 *  3. Vary real-world events; control vs experimental group
 *     -> card vary-events, quiz q-control
 *  4. Blast radius minimization + abort criteria -> cards blast-radius,
 *     abort; quiz q-blast, prompt experiment
 *  5. Production vs staging: fidelity vs risk progression
 *     -> card production, quiz q-staging
 *  6. Game days: rehearsed human response, tested recovery/runbooks
 *     -> card game-days, quiz q-game-day
 *  7. Automate continuously only after manual safety proven
 *     -> card automate, quiz q-automate
 *  8. Prerequisites: observability, SLOs, rollback before chaos
 *     -> card prerequisites, quiz q-prereq
 *  9. AWS pillar pairing: test recovery procedures (vendor, labeled)
 *     -> card recovery-testing (orientation; sources list)
 *
 * R9 `cost-engineering-finops`:
 *  1. Unit economics: cost per request/user/transaction -> card unit-cost,
 *     quiz q-unit, prompt cost-review (quantitative)
 *  2. Allocation: tagging/accounts, shared-cost rules, showback/chargeback
 *     -> cards allocation, showback; quiz q-allocation
 *  3. Usage optimization: rightsizing, idle, scheduling -> card usage-opt,
 *     quiz q-idle
 *  4. Rate optimization: commitments, spot/preemptible, discount math
 *     -> cards rate-opt, commitment-math; quiz q-commitment
 *  5. Usage vs rate order: fix waste before committing to it
 *     -> card order, quiz q-order
 *  6. Forecasting/budgeting/anomaly alerts -> card forecast-anomaly,
 *     quiz q-anomaly
 *  7. Reliability impact priced: headroom/redundancy are not waste
 *     -> card reliability-cost, quiz q-headroom, prompt cost-review
 *  8. FinOps phases Inform/Optimize/Operate; framework provenance paired
 *     -> cards phases, framework-provenance; quiz q-phases
 *  9. Egress/data-transfer and managed-service premium traps
 *     -> card egress, quiz q-egress
 *
 * R10 `reliability-tradeoffs-capstone`:
 *  1. Speed vs stability is not a fixed trade: small batches, automation
 *     -> card speed-stability, quiz q-tradeoff, prompt memo
 *  2. Four delivery metrics (lead time, deploy freq, restore, change fail)
 *     -> cards four-metrics, throughput-vs-stability; quiz q-metrics
 *  3. Accelerate evidence: survey method, self-selection, correlation
 *     -> cards survey-limits, correlation; quiz q-survey, q-causation
 *  4. Investment case: SLO budget + capacity/cost + delivery metric
 *     -> card investment-case, prompt memo (quantitative)
 *  5. Reliability targets from user/business value, not maximal nines
 *     -> card target-value, quiz q-nines
 *  6. Error budget as the negotiation currency between feature/reliability
 *     -> card budget-currency, quiz q-currency
 *  7. Toil/oncall and cost constraints bound reliability ambition
 *     -> card constraints (quiz entailed by R7/R9 items)
 *  8. Decision record: assumptions, revisit triggers -> card decision-record,
 *     prompt memo
 */

const R8 = 'chaos-failure-testing'
const R9 = 'cost-engineering-finops'
const R10 = 'reliability-tradeoffs-capstone'

export const UNITS_C: StudyUnit[] = [
  {
    id: R8,
    title: 'Chaos / failure testing',
    module: 'Operations',
    reading:
      'Basiri et al., “Chaos Engineering,” IEEE Software 33(3), 2016 (peer-reviewed); Principles of Chaos Engineering (Netflix-originated community document, labeled, paired with the paper); AWS Well-Architected Reliability Pillar on testing recovery (official vendor documentation, labeled, paired). Advanced unit: assumes R1 SLOs, R2 observability, R5 stability patterns.',
    hours: 4,
    normalWeek: 8,
    accelerated: false,
    notes: [
      b('Chaos engineering is the discipline of experimenting on a distributed system to build confidence in its capability to withstand turbulent conditions in production — controlled experiments with hypotheses, not random breakage for entertainment.', chaosPaperRef('whole paper: definition')),
      b('Start from a steady-state hypothesis: define measurable normal behavior (SLI, throughput, latency distribution), hypothesize it holds in both control and experimental groups, then introduce the failure variable and try to disprove it.', chaosPrinciplesRef('Principle 1: build a hypothesis around steady-state behavior')),
      b('Vary real-world events: instance/host loss, dependency latency or failure, malformed config, traffic surge — the failures production actually produces, at magnitudes production plausibly produces.', chaosPaperRef('Principles: vary real-world events')),
      b('Minimize blast radius: smallest scope that can falsify the hypothesis (one instance, one AZ slice, small traffic percentage), expanding only as confidence and safeguards grow.', chaosPrinciplesRef('Advanced principles: minimize blast radius')),
      b('Every experiment has abort criteria tied to user impact/SLO burn, an owner watching, and a tested stop mechanism. An experiment you cannot stop is an incident you scheduled.', synth('Synthesis: abort-criteria practice from Principles of Chaos Engineering blast-radius guidance.')),
      b('Production experiments have fidelity staging cannot match (real traffic, data, dependencies, neighbors); the progression is staging/game-day first, then bounded production scope as observability, rollback, and abort mechanisms prove out.', chaosPaperRef('Principle 3: run experiments in production')),
      b('Game days rehearse the human system: detection, declaration, roles, runbooks, stakeholder comms — tested recovery procedures, not just tested code paths. Untested runbooks fail like untested backups.', awsReliabilityRef('Reliability Pillar: test recovery procedures')),
      b('Automate experiments to run continuously only after manual experiments prove safety and value; automation scales whatever you have, including your mistakes.', chaosPaperRef('Principle 4: automate experiments to run continuously')),
      b('Prerequisites are real: without SLOs you cannot define steady state, without observability you cannot see deviation, without rollback/abort you cannot bound harm. Chaos on an unobservable system produces anecdotes, not evidence.', synth('Synthesis: prerequisite ordering from R1/R2/R5 into Basiri et al. experiment design.')),
    ],
    tradeoffs: [
      b('Fidelity vs risk: production scope teaches the most and can hurt users; staging is safe and systematically unlike production. Scope progression prices the trade explicitly.', chaosPaperRef('running experiments in production')),
      b('Continuous automated chaos catches regressions early and adds a permanent failure injector to operate, secure, and explain during real incidents (is this us or the experiment?).', chaosPrinciplesRef('automate experiments to run continuously')),
      b('Broad failure variety covers more modes with shallower confidence each; deep repetition of likely failures builds strong confidence narrowly. Prioritize by incident history and SLO risk.', synth('Synthesis: experiment portfolio trade-off from Basiri et al. principles.')),
      b('Game days cost coordination time and occasionally morale when they go badly; skipped game days cost incident duration when reality runs the exercise unannounced.', awsReliabilityRef('Reliability Pillar: failure management')),
    ],
    pitfalls: [
      b('Breaking things without a hypothesis, steady-state metric, or abort criteria — that is vandalism with a methodology costume.', chaosPaperRef('experiment design: hypotheses and variables')),
      b('Starting at full blast radius (kill an AZ on day one) before observability, rollback, and stop mechanisms are proven.', chaosPrinciplesRef('minimize blast radius')),
      b('Chaos as compliance theater: experiments chosen to pass, findings unactioned, same weaknesses rediscovered quarterly.', synth('Synthesis: unactioned-findings pitfall, parallel to R6 action-item discipline.')),
      b('Forgetting the experiment is running during a real incident, confounding diagnosis — experiments need visible state and instant stop.', synth('Synthesis: experiment-state visibility pitfall from continuous-chaos operation.')),
    ],
    sources: [
      RELIABILITY_SOURCES.chaosPaper,
      RELIABILITY_SOURCES.chaosPrinciples,
      RELIABILITY_SOURCES.awsReliability,
    ],
  },
  {
    id: R9,
    title: 'Cost engineering / FinOps basics',
    module: 'Cost',
    reading:
      'Storment & Fuller, Cloud FinOps, 2nd ed. (O’Reilly, 2023); FinOps Foundation Framework (official ecosystem source, labeled, paired with the book — framework names/capabilities evolve, check current version); AWS Well-Architected Cost Optimization Pillar (official vendor documentation, labeled, paired). Quantitative unit: unit-economics arithmetic is practiced, not just described.',
    hours: 5,
    normalWeek: 9,
    accelerated: false,
    notes: [
      b('Unit economics ties spend to value: cost per request, per active user, per transaction/order. Total spend rising while unit cost falls can be healthy growth; total spend flat while unit cost rises is decay. Optimize the ratio, report both.', finopsBookRef('unit economics and business value')),
      b('Allocation makes spend ownable: accounts/tags/labels per team/service/environment, with explicit rules for shared costs (network, observability, platform). Unallocated spend is unowned spend, and unowned spend grows.', finopsFrameworkRef('Framework: Allocation capability')),
      b('Showback (report costs to owners) precedes chargeback (bill owners internally): visibility changes behavior first; chargeback without trusted allocation creates accounting wars instead of savings.', finopsBookRef('showback and chargeback')),
      b('Usage optimization removes waste: rightsizing over-provisioned resources, deleting idle/orphaned resources, scheduling non-production off, storage tiering/lifecycle. It reduces the quantity consumed at any price.', finopsFrameworkRef('Framework: Usage Optimization capability')),
      b('Rate optimization reduces price per unit consumed: commitments (reserved/savings-plan style) for steady baselines, spot/preemptible capacity for interruptible work, negotiated discounts. It assumes the usage itself is wanted.', finopsFrameworkRef('Framework: Rate Optimization capability')),
      b('Order matters: fix usage waste before rate commitments, or you commit to paying discounted prices for capacity you should not consume at all. Commit to the steady baseline after rightsizing, keep elasticity on-demand/spot.', finopsBookRef('usage optimization before rate optimization')),
      b('Commitment math is break-even arithmetic: a 40% discount for a 1-year commitment beats on-demand only if utilization of the committed capacity stays above roughly 60% (paying 0.6× price for capacity used fraction u beats on-demand when 0.6 < u). Forecast error is the risk being priced.', synth('Synthesis: commitment break-even arithmetic from Cloud FinOps rate-optimization practice.')),
      b('Forecasting, budgets, and anomaly detection close the loop: forecast from drivers (traffic, users, retention), budget with alerts at thresholds, and investigate anomalies (new resource type, region, egress spike) while they are small.', finopsFrameworkRef('Framework: Forecasting, Budgeting, Anomaly Management capabilities')),
      b('Reliability has a price and it is not waste: headroom (R3), redundancy/failure capacity, backups, and observability retention buy SLO budget. Cost reviews must state reliability impact per saving, or savings are purchased with error budget unknowingly.', synth('Synthesis: pricing reliability headroom from R3 into FinOps cost-review practice.')),
      b('FinOps work cycles Inform → Optimize → Operate: visibility/allocation first, optimization actions second, governance/automation to sustain third — repeatedly, per capability maturity, not as a one-time cleanup project.', finopsFrameworkRef('Framework: Inform, Optimize, Operate phases')),
      b('Egress/data-transfer and managed-service premiums are classic traps: architecture choices (cross-region chatter, chatty services, premium tiers by default) can dominate compute savings and are hard to reverse after data gravity sets in.', awsCostRef('Cost Optimization Pillar: expenditure and usage awareness')),
    ],
    tradeoffs: [
      b('Commitments trade flexibility for discount: the saving is real only against usage that would have happened anyway; growth shortfalls and architecture changes strand committed spend.', finopsBookRef('rate optimization and commitments')),
      b('Spot/preemptible capacity is cheap and interruptible: right for batch/stateless fleets with checkpointing, wrong as the sole capacity for SLO-critical steady traffic.', awsCostRef('Cost Optimization Pillar: resource demand and supply management')),
      b('Managed services charge a premium over self-hosting and buy operational toil reduction (R7); compare total cost including oncall/upgrade burden, not instance price alone.', finopsBookRef('build vs buy and total cost')),
      b('Chargeback sharpens ownership and can distort behavior (teams avoiding shared platform, under-provisioning reliability); showback plus unit-economics targets often get the behavior with less gaming.', finopsBookRef('showback and chargeback')),
    ],
    pitfalls: [
      b('Optimizing total spend while unit cost rises: growth masks decay until finance cuts blindly, including reliability headroom.', finopsBookRef('unit economics')),
      b('Committing before rightsizing: discounted waste is still waste, now contractually locked.', finopsBookRef('usage before rate optimization')),
      b('Deleting “idle” redundancy that was failure capacity: the saving is booked, the AZ-loss outage arrives later (R3).', synth('Synthesis: failure-capacity deletion pitfall joining R3 and R9.')),
      b('Tagging without enforcement: allocation coverage decays, shared/unallocated buckets swell, and every cost review re-litigates ownership.', finopsFrameworkRef('Framework: Allocation capability')),
    ],
    sources: [
      RELIABILITY_SOURCES.cloudFinops,
      RELIABILITY_SOURCES.finopsFramework,
      RELIABILITY_SOURCES.awsCost,
    ],
  },
  {
    id: R10,
    title: 'Reliability trade-offs capstone',
    module: 'Cost',
    reading:
      'Forsgren, Humble & Kim, Accelerate (IT Revolution, 2018) — survey research, method limits stated below and in every claim that uses it; SRE Ch. 3 “Embracing Risk” (error budgets as the speed/stability negotiation). Capstone: assumes R1 SLOs/budgets, R6 incidents, R9 cost; Leadership L7 stakeholder communication helps present the memo.',
    hours: 4,
    normalWeek: 10,
    accelerated: false,
    notes: [
      b('Speed vs stability is not a fixed frontier to slide along: small batches, automation, and fast feedback can improve both (deploy often, fail small, restore fast), while big-bang releases degrade both. The trade-off is real at the margin for a given system, not a law of nature.', accelerateRef('Part I: delivery performance findings')),
      b('Accelerate measures delivery performance with four metrics: lead time for changes and deployment frequency (throughput), time to restore service and change fail rate (stability). Throughput and stability are reported together so neither is optimized by sacrificing the other invisibly.', accelerateRef('Ch. 2, Measuring Performance')),
      b('Evidence limits, stated plainly: Accelerate rests on annual surveys (2014–2017, 23,000+ responses) of self-selected technology professionals, with self-reported practices and outcomes. Psychometric validation strengthens construct measurement; it does not convert correlation into causation or remove selection/common-method bias.', accelerateRef('Part II: The Research — survey methodology')),
      b('Use Accelerate as directional evidence and a measurement template, not as proof that adopting a named practice will cause a named improvement on your team. Your SLO/budget and delivery data are the local evidence; the survey says where to look.', synth('Synthesis: applying survey-evidence limits to local investment decisions.')),
      b('The error budget is the negotiation currency between feature velocity and reliability work: budget remaining funds change risk, budget exhausted funds reliability, and both sides argue from the same number instead of from status.', sreRef('Ch. 3, Embracing Risk')),
      b('Reliability targets come from user and business value: the right SLO is where marginal reliability cost (headroom, toil, velocity) crosses marginal user/business benefit — maximal nines are a cost center wearing a virtue costume (R1, R9).', sreRef('Ch. 3, Embracing Risk')),
      b('A reliability investment case integrates the module: current SLO/budget burn (R1), capacity/failure headroom (R3), incident/toil load (R6/R7), unit cost (R9), and delivery metrics — with expected budget/cost effect per option and the do-nothing cost stated.', synth('Synthesis: capstone investment-case structure integrating R1/R3/R6/R7/R9.')),
      b('Constraints bound ambition honestly: oncall health (R7), telemetry/capacity cost (R9), and dependency ceilings (R1) cap achievable reliability; a plan that ignores its binding constraint is fiction with charts.', synth('Synthesis: binding-constraint check for reliability plans.')),
      b('Decisions ship with a record: assumptions, options considered, expected effects, and revisit triggers (budget burn, unit-cost movement, delivery-metric change) so the next review argues from evidence, not memory.', synth('Synthesis: decision-record practice for reliability investments.')),
    ],
    tradeoffs: [
      b('Reliability investment vs feature investment is decided at the margin with budget data: when budget is plentiful, change risk is cheap; when exhausted, reliability work has the highest return. Static ratios (always 20% reliability) ignore the signal.', sreRef('Ch. 3, Embracing Risk')),
      b('Delivery-metric improvement can be gamed (deploy trivial changes, reclassify failures); pair metrics with SLO/budget outcomes so gaming shows up as divergence.', synth('Synthesis: metric-gaming guard joining Accelerate metrics to R1 budgets.')),
      b('Platform/automation investment (canary systems, observability, self-service capacity) pays across teams and competes with per-service fixes; fund platforms when the same failure/toil recurs across services.', accelerateRef('capabilities and continuous delivery findings')),
      b('Survey-benchmark comparisons (elite vs low performers) motivate and mislead: context differs, and chasing benchmark quartiles without local baselines is cargo-cult management.', accelerateRef('Part II: research limits')),
    ],
    pitfalls: [
      b('Citing Accelerate correlations as causal proof in a budget request — the method cannot carry that claim, and sophisticated reviewers will discount the whole memo for it.', accelerateRef('Part II: The Research')),
      b('Optimizing deployment frequency while change fail rate and budget burn worsen: throughput without stability is just faster failure.', accelerateRef('Ch. 2, Measuring Performance')),
      b('Reliability plans with no cost/toil accounting: headroom, redundancy, and oncall load are real prices (R7/R9), and unpriced plans get cut unpriced.', synth('Synthesis: unpriced-plan pitfall from R7/R9 constraints.')),
      b('Treating the SLO as a grade to maximize rather than a budget to allocate: permanently unspent budget means change risk was overpriced and velocity was left on the table.', sreRef('Ch. 3, Embracing Risk')),
    ],
    sources: [RELIABILITY_SOURCES.accelerate, RELIABILITY_SOURCES.sreBook],
  },
]

export const CARDS_C: Flashcard[] = [
  card(R8, 'definition', 'Define chaos engineering.', 'Discipline of experimenting on a distributed system to build confidence in its capability to withstand turbulent production conditions — controlled experiments, not random breakage.', chaosPaperRef('whole paper: definition')),
  card(R8, 'steady-state', 'Steady-state hypothesis?', 'Define measurable normal behavior (SLI/throughput/latency), hypothesize it holds in control and experimental groups, inject failure, try to disprove.', chaosPrinciplesRef('Principle 1: steady-state hypothesis')),
  card(R8, 'vary-events', 'Which events to vary?', 'Real-world failures at plausible magnitudes: instance/host loss, dependency latency/failure, malformed config, traffic surge.', chaosPaperRef('vary real-world events')),
  card(R8, 'blast-radius', 'Blast radius rule?', 'Smallest scope that can falsify the hypothesis; expand only as confidence and safeguards grow.', chaosPrinciplesRef('minimize blast radius')),
  card(R8, 'abort', 'Experiment abort criteria?', 'Pre-set user-impact/SLO-burn thresholds, an owner watching, tested stop mechanism. Unstoppable experiment = scheduled incident.', synth('Synthesis: abort practice, Principles of Chaos Engineering.')),
  card(R8, 'production', 'Why production, and what progression?', 'Fidelity staging cannot match (traffic/data/dependencies). Progress staging/game-day → bounded production as observability/rollback/abort prove out.', chaosPaperRef('run experiments in production')),
  card(R8, 'game-days', 'Game days test what?', 'The human system: detection, declaration, roles, runbooks, comms — tested recovery procedures, not just code paths.', awsReliabilityRef('Reliability Pillar: test recovery procedures')),
  card(R8, 'automate', 'When to automate chaos continuously?', 'After manual experiments prove safety/value. Automation scales whatever you have, including mistakes.', chaosPaperRef('automate experiments continuously')),
  card(R8, 'prerequisites', 'Chaos prerequisites?', 'SLOs (define steady state), observability (see deviation), rollback/abort (bound harm). Without them: anecdotes, not evidence.', synth('Synthesis: prerequisite ordering R1/R2/R5 → R8.')),
  card(R8, 'recovery-testing', 'AWS pillar pairing (labeled vendor)?', 'Well-Architected Reliability Pillar: test recovery procedures regularly. Official vendor documentation, paired with Basiri et al. peer-reviewed principles.', awsReliabilityRef('Reliability Pillar: failure management')),
  card(R9, 'unit-cost', 'Unit economics?', 'Cost per request/user/transaction. Total up + unit down can be healthy; total flat + unit up is decay. Optimize ratio, report both.', finopsBookRef('unit economics')),
  card(R9, 'allocation', 'Allocation?', 'Accounts/tags per team/service/environment plus explicit shared-cost rules. Unallocated = unowned = growing.', finopsFrameworkRef('Framework: Allocation')),
  card(R9, 'showback', 'Showback vs chargeback?', 'Showback reports costs to owners; chargeback bills internally. Visibility first; chargeback needs trusted allocation or it creates accounting wars.', finopsBookRef('showback and chargeback')),
  card(R9, 'usage-opt', 'Usage optimization?', 'Reduce quantity consumed: rightsizing, idle/orphan deletion, scheduling non-prod off, storage lifecycle.', finopsFrameworkRef('Framework: Usage Optimization')),
  card(R9, 'rate-opt', 'Rate optimization?', 'Reduce price per unit: commitments for steady baselines, spot/preemptible for interruptible work, negotiated discounts. Assumes usage is wanted.', finopsFrameworkRef('Framework: Rate Optimization')),
  card(R9, 'commitment-math', 'Commitment break-even?', '40% discount (pay 0.6×) beats on-demand only if committed-capacity utilization stays above ~60%. Forecast error is the priced risk.', synth('Synthesis: commitment break-even arithmetic.')),
  card(R9, 'order', 'Usage vs rate order?', 'Fix waste before commitments, else you lock in discounted payment for capacity you should not consume. Commit to post-rightsizing baseline.', finopsBookRef('usage before rate optimization')),
  card(R9, 'forecast-anomaly', 'Forecast/budget/anomaly loop?', 'Forecast from drivers, budget with threshold alerts, investigate anomalies (new type/region/egress) while small.', finopsFrameworkRef('Framework: Forecasting, Budgeting, Anomaly Management')),
  card(R9, 'reliability-cost', 'Is headroom waste?', 'No: headroom/redundancy/backups/observability buy SLO budget. Cost reviews state reliability impact per saving.', synth('Synthesis: pricing reliability in cost reviews, R3+R9.')),
  card(R9, 'phases', 'FinOps phases?', 'Inform (visibility/allocation) → Optimize (actions) → Operate (governance/automation), cycling per capability maturity. Not one-time cleanup.', finopsFrameworkRef('Framework: Inform, Optimize, Operate')),
  card(R9, 'framework-provenance', 'FinOps Framework provenance?', 'Official ecosystem source (FinOps Foundation), labeled and paired with Cloud FinOps book; names/capabilities evolve — check current version.', synth('Synthesis: roadmap pairing rule for ecosystem sources.')),
  card(R9, 'egress', 'Egress trap?', 'Data-transfer/architecture choices (cross-region chatter, premium defaults) can dominate compute savings and harden via data gravity.', awsCostRef('Cost Optimization Pillar: usage awareness')),
  card(R10, 'speed-stability', 'Speed vs stability frontier?', 'Not fixed: small batches/automation/fast feedback improve both; big-bang degrades both. Trade-off is marginal per system, not a law.', accelerateRef('Part I: findings')),
  card(R10, 'four-metrics', 'Four delivery metrics?', 'Lead time + deployment frequency (throughput); time to restore + change fail rate (stability). Reported together.', accelerateRef('Ch. 2, Measuring Performance')),
  card(R10, 'throughput-vs-stability', 'Why pair throughput with stability?', 'Either alone games/sacrifices the other invisibly: fast deploys with rising change-fail/burn is faster failure.', accelerateRef('Ch. 2, Measuring Performance')),
  card(R10, 'survey-limits', 'Accelerate evidence limits?', 'Annual surveys 2014–2017, 23k+ self-selected respondents, self-reported practices/outcomes. Psychometrics ≠ causation; selection/common-method bias remain.', accelerateRef('Part II: The Research')),
  card(R10, 'correlation', 'Correct use of Accelerate?', 'Directional evidence + measurement template. Local SLO/budget/delivery data are the decision evidence; survey says where to look.', synth('Synthesis: applying survey limits locally.')),
  card(R10, 'investment-case', 'Reliability investment case contents?', 'SLO/budget burn, capacity/failure headroom, incident/toil load, unit cost, delivery metrics; expected effect per option; do-nothing cost.', synth('Synthesis: capstone case structure R1/R3/R6/R7/R9.')),
  card(R10, 'target-value', 'Right reliability target?', 'Where marginal reliability cost crosses marginal user/business benefit. Maximal nines are a cost center, not a virtue.', sreRef('Ch. 3, Embracing Risk')),
  card(R10, 'budget-currency', 'Error budget as negotiation currency?', 'Budget remaining funds change risk; exhausted funds reliability. Both sides argue from one number, not status.', sreRef('Ch. 3, Embracing Risk')),
  card(R10, 'constraints', 'Constraints bounding reliability ambition?', 'Oncall health, telemetry/capacity cost, dependency ceilings. Plans ignoring the binding constraint are fiction.', synth('Synthesis: binding-constraint check.')),
  card(R10, 'decision-record', 'Decision record contents?', 'Assumptions, options, expected effects, revisit triggers (burn/unit-cost/delivery movement). Next review argues from evidence.', synth('Synthesis: decision-record practice.')),
]

export const QUIZ_C: QuizQuestion[] = [
  quiz(R8, 'q-definition', 'Which activity is chaos engineering?', ['Killing random production hosts to see what breaks', 'Injecting bounded failure to test a measurable hypothesis', 'Ramping load to 10× to find where throughput flattens out', 'Probing production for exploitable security weaknesses'], 1, 'Chaos engineering is controlled experimentation: a steady-state hypothesis, bounded failure injection, abort criteria and measured deviation. Random breakage is not a methodology.', chaosPaperRef('definition and experiment design')),
  quiz(R8, 'q-hypothesis', 'Steady state for a checkout experiment should be defined as…', ['Every host staying below 50% CPU for the whole run', 'Checkout success and latency matching the control group', 'No alerts firing anywhere while the fault is being injected', 'The injected component recovering once the fault is removed'], 1, 'Steady state is measurable normal behavior, such as the checkout success SLI and latency distribution; the hypothesis is that it holds under the injected variable.', chaosPrinciplesRef('Principle 1')),
  quiz(R8, 'q-control', 'Why control vs experimental groups?', ['To keep half of the fleet in reserve in case the fault spreads', 'To separate the fault’s effect from traffic and time effects', 'To let each group try a different fault and compare severity', 'To average the two groups into a less noisy steady-state value'], 1, 'Comparing against a control isolates the effect of the injected variable, which is basic experiment design.', chaosPaperRef('experiment design')),
  quiz(R8, 'q-blast', 'First chaos experiment for a service with unproven rollback. Scope?', ['A full AZ evacuation, so that rollback is proven under stress', 'One instance or a small traffic slice, with an abort set', 'A small latency fault applied to every region at the same time', 'A primary database failover during a quiet overnight window'], 1, 'Use the smallest scope that can falsify the hypothesis, with an owner watching, and expand only as safeguards prove out.', chaosPrinciplesRef('minimize blast radius')),
  quiz(R8, 'q-staging', 'Staging chaos passes; production behavior differs. Why, and response?', ['Staging results are misleading, so run chaos only in production', 'Staging lacks fidelity; move to bounded production experiments', 'Production is too variable to test, so trust the staging results', 'Staging is undersized; scale it up until it needs no other check'], 1, 'Traffic, data and dependencies differ. Staging comes first for safety, then bounded production experiments with abort criteria for truth.', chaosPaperRef('run experiments in production')),
  quiz(R8, 'q-game-day', 'Game day reveals runbook steps reference a decommissioned tool. Value?', ['Little, since a stale document says nothing about system resilience', 'High: it found a recovery flaw before a real incident did', 'Negative: the exercise failed and should be rerun until it passes', 'Low: it shows runbooks should be dropped in favor of improvisation'], 1, 'Untested runbooks fail like untested backups. Game days test people, process and tools together.', awsReliabilityRef('Reliability Pillar: test recovery procedures')),
  quiz(R8, 'q-automate', 'Automate continuous chaos when?', ['At once, as manual runs are toil', 'Once manual runs have shown them safe and worthwhile', 'Once every known weakness in the system has been fixed', 'Right after a major incident, while attention is highest'], 1, 'Automation scales existing practice, including mistakes, so prove safety and value manually first.', chaosPaperRef('automate continuously')),
  quiz(R8, 'q-prereq', 'Team has no SLOs and thin observability but wants chaos experiments. Verdict?', ['Proceed, since injected failures will reveal which SLOs matter', 'First establish SLOs, observability and a tested abort path', 'Proceed in production, but only with faults on idle hosts', 'First reach full test coverage, then inject faults freely'], 1, 'Without a steady-state definition and visibility into deviation, experiments cannot falsify anything, and without rollback or abort they cannot bound harm.', synth('Synthesis: prerequisite ordering.')),
  quiz(R9, 'q-unit', 'Spend up 30%, requests up 60%. Unit-cost verdict?', ['Worse, since total spend rose by almost a third', 'Better, as cost per request fell by about 19%', 'Worse, as cost per request rose by about 23%', 'Better, as cost per request fell by about 30%'], 1, 'Cost per request is 1.30/1.60 ≈ 0.81 of its former value. Unit economics looks at the ratio; report total and unit cost together.', synth('Synthesis: unit-cost arithmetic.')),
  quiz(R9, 'q-allocation', '40% of spend is unallocated/shared with no rules. First FinOps move?', ['Charge each team an equal share of it straight away to force action', 'Set tagging and shared-cost rules, then show owners their costs', 'Buy commitments covering it, so it is cheaper while ownership is open', 'Delete the shared services that no single team is willing to claim'], 1, 'Unowned spend grows. Trusted allocation comes first, and showback precedes chargeback.', finopsFrameworkRef('Framework: Allocation')),
  quiz(R9, 'q-idle', 'Rightsizing and deleting idle resources are which optimization?', ['Rate optimization', 'Usage optimization', 'Anomaly management', 'Commitment planning'], 1, 'Rightsizing and deleting idle resources reduce the quantity consumed; rate optimization reduces the price per unit.', finopsFrameworkRef('Framework: Usage Optimization')),
  quiz(R9, 'q-commitment', 'Commitment: 40% discount, 1 year. Expected utilization of committed capacity 50%. Verdict?', ['Commit, since any 40% discount lowers the total bill', 'Decline it: at 50% use it costs more than on-demand', 'Commit, since 50% use still keeps a 20% net saving', 'Commit double, since more volume offsets the idle half'], 1, 'Paying 0.6× for capacity that is 50% used is an effective 1.2× the on-demand price. Break-even utilization is about 60%, so do not commit at that size.', synth('Synthesis: commitment break-even arithmetic.')),
  quiz(R9, 'q-order', 'Correct optimization order?', ['Commit to current usage first, then rightsize under it', 'Remove waste first, then commit to the steady baseline', 'Move every workload to spot first, then rightsize the rest', 'Start chargeback first, then let teams buy commitments'], 1, 'Discounted waste is locked-in waste: fix usage before rate.', finopsBookRef('usage before rate optimization')),
  quiz(R9, 'q-anomaly', 'Egress spend spikes 5× in a new region overnight. FinOps capability?', ['Rate optimization of the transfer price', 'Anomaly detection, attribution and triage', 'Unit-economics reporting at quarter end', 'Commitment coverage for the new region'], 1, 'Anomaly management detects, attributes and investigates surprises such as architecture or billing changes while they are still small.', finopsFrameworkRef('Framework: Anomaly Management')),
  quiz(R9, 'q-headroom', 'Cost review proposes deleting standby capacity that only matters during AZ loss. Required analysis?', ['Utilization history showing the capacity sat idle all year', 'The reliability and SLO-budget impact of losing that capacity', 'A rate comparison of committing to the standby instead', 'A tagging pass to decide which team’s budget it belongs to'], 1, 'Redundancy buys error budget. A saving that removes failure capacity is paid for with that budget, so state the price explicitly.', synth('Synthesis: reliability-priced cost review.')),
  quiz(R9, 'q-phases', 'Inform → Optimize → Operate means…', ['Three one-time project stages that end once costs are under control', 'A recurring cycle of visibility, action and sustaining governance', 'A reporting line that moves from engineering to finance to leadership', 'A procurement sequence for selecting, buying and running a cost tool'], 1, 'FinOps is an operating cycle that repeats as capabilities mature, not a one-off cleanup project.', finopsFrameworkRef('Framework: phases')),
  quiz(R9, 'q-egress', 'Compute savings program ignores cross-region data transfer that exceeds compute. Trap?', ['Little risk, since compute is the line that can be rightsized', 'Transfer costs from the architecture can dwarf compute savings', 'Transfer within one cloud provider is free, so it is a billing error', 'Compute commitments will discount the transfer charges as well'], 1, 'Architecture choices price the bill: data transfer is a first-class cost driver that hardens with data gravity, so review the architecture and not only instance price.', awsCostRef('Cost Optimization Pillar')),
  quiz(R10, 'q-tradeoff', '“We must choose speed or stability.” Best correction?', ['Stability must come first, so release in larger, rarer and better-tested batches', 'Small batches, automation and fast feedback can often improve speed and stability together', 'Speed must come first, since a fast enough restore time makes change failures irrelevant', 'Surveys prove that deploying faster causes stability, so no choice needs making'], 1, 'The frontier can move, so the trade-off is at the margin for a given system, measured with budget and delivery metrics. Claiming that surveys prove causation overstates the evidence.', accelerateRef('Part I: findings')),
  quiz(R10, 'q-metrics', 'Deployment frequency doubled; change fail rate and budget burn worsened. Verdict?', ['A net gain, since throughput doubled and failures can be fixed forward', 'Faster failure: throughput rose at the expense of stability', 'A measurement artifact, since these metrics always move in step', 'Too early to say until lead time for changes has also doubled'], 1, 'The four delivery metrics are reported together to catch exactly this divergence; pair them with SLO and budget outcomes.', accelerateRef('Ch. 2, Measuring Performance')),
  quiz(R10, 'q-survey', 'Accelerate’s evidence base is…', ['Randomized trials assigning practices to otherwise comparable teams', 'Self-selected annual surveys with self-reported outcomes', 'Deployment telemetry collected automatically from company pipelines', 'Longitudinal case studies of a few firms observed by the authors'], 1, 'It is survey research with psychometrically validated constructs: useful directional evidence, but selection and common-method bias remain.', accelerateRef('Part II: The Research')),
  quiz(R10, 'q-causation', 'Memo claims: “Accelerate proves trunk-based development will halve our lead time.” Defect?', ['It understates the findings, which support an even larger gain', 'It turns a survey correlation into a causal local promise', 'It cites the wrong metric, since surveys measured only deploy frequency', 'It is sound, provided the memo cites the chapter and sample size'], 1, 'A survey cannot carry a causal, quantified promise about your team. Use it as directional evidence plus a local measurement plan.', accelerateRef('Part II: research limits')),
  quiz(R10, 'q-nines', 'Right SLO target is where…', ['It matches what the closest competitors publish', 'Marginal reliability cost meets marginal benefit', 'It reaches the most nines engineering can achieve', 'The oncall rotation receives no pages at all'], 1, 'Targets come from user and business value, priced against headroom, toil and velocity costs.', sreRef('Ch. 3, Embracing Risk')),
  quiz(R10, 'q-currency', 'Budget plentiful vs exhausted: investment implication?', ['Hold a fixed reliability ratio in both cases, to keep planning stable', 'Spend it on change when plentiful, on reliability when exhausted', 'Relax the SLO when exhausted, and tighten it when plentiful', 'Freeze releases when plentiful to bank it for a bad quarter'], 1, 'The budget is the negotiation currency between feature velocity and reliability work; dynamic allocation by that signal beats static ratios.', sreRef('Ch. 3, Embracing Risk')),
]
