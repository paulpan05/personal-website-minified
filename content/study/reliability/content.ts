import type {
  Flashcard,
  PracticePrompt,
  QuizQuestion,
  StudyUnit,
} from '@/lib/study/types'
import { CARDS_A, QUIZ_A, UNITS_A } from './units-a'
import { CARDS_B, QUIZ_B, UNITS_B } from './units-b'
import { CARDS_C, QUIZ_C, UNITS_C } from './units-c'
import { RELIABILITY_SOURCES, synth } from './shared'

export { RELIABILITY_SOURCES } from './shared'

/**
 * Reliability / cost engineering section (roadmap Module 4,
 * Dec 25, 2026): R1-R10, ~48 h. Beginner-intermediate entry (R1
 * assumes only having run or used a production service); R3/R4/R8
 * assume backend/systems experience. Accelerated = R1, R2, R5, R6
 * (SLOs, observability, stability/release, incidents); Normal adds
 * capacity, load/overload, oncall/toil, chaos, FinOps, capstone.
 * Groupings: SLOs (R1-R2), Capacity (R3-R4), Operations (R5-R8),
 * Cost (R9-R10). Counts are coverage-derived from the checklists
 * in units-a/b/c.ts, never quotas; copy derives counts from these
 * arrays.
 *
 * Practice is rubric-only (roadmap mapping): artifacts and
 * scenarios self-judged against rubrics, with quantitative
 * criteria carrying the math in R1/R3/R9. Vendor-adjacent sources
 * (Observability Engineering, FinOps Framework, AWS pillars) are
 * labeled and paired with vendor-neutral sources; Accelerate
 * survey limits are stated in R10. Lecture availability/tiers are
 * metadata-derived (R2 sidecars via /api/video-metadata), never
 * stated in copy; units without an uploaded lecture render the
 * explicit empty state.
 */

export const UNITS: StudyUnit[] = [...UNITS_A, ...UNITS_B, ...UNITS_C]
export const CARDS: Flashcard[] = [...CARDS_A, ...CARDS_B, ...CARDS_C]
export const QUIZ: QuizQuestion[] = [...QUIZ_A, ...QUIZ_B, ...QUIZ_C]

export const PRACTICE: PracticePrompt[] = [
  {
    id: 'reliability-slo-proposal',
    title: 'SLO proposal with error-budget math and exhaustion policy',
    kind: 'artifact',
    difficulty: 'Medium',
    unitId: 'slo-error-budgets',
    clarifying: [
      'Hypothetical service (exercise assumptions): a checkout API with 2,000,000 valid checkout attempts/day. Measured success over the last 60 days is 99.92%; p95 latency 420 ms. Dependencies: payments provider at 99.95% contractual availability, inventory service (internal) measured 99.9%. Product wants a launch-heavy quarter; support wants fewer checkout failures.',
      'Deliverable: an SLO proposal document — SLI definitions from the user journey, target(s) and window, budget arithmetic in events and minutes, dependency ceiling check, burn-rate alert thresholds, and an error-budget policy (what happens at 50% / 100% consumption).',
      'State every assumption; figures above are exercise assumptions, not measurements of a real system.',
    ],
    outline: [
      'Journey and SLI definitions: good/valid events, exclusions, measurement point.',
      'Target + window justified from measured baseline and dependency ceiling.',
      'Budget arithmetic: events/month, full-outage minutes equivalent, burn examples.',
      'Alerting: fast/slow burn windows with page vs ticket.',
      'Budget policy: thresholds, release freeze, reliability prioritization, review cadence.',
    ],
    answerSections: [
      { id: 'sli-definition', label: 'SLI definitions', placeholder: 'Journey, good/valid events, exclusions, measurement point…' },
      { id: 'target-window', label: 'Target, window, dependency ceiling', placeholder: 'Target vs 99.92% baseline; payments/inventory ceiling arithmetic…' },
      { id: 'budget-math', label: 'Error-budget arithmetic', placeholder: 'Events per window, minutes equivalent, burn-rate examples with numbers…' },
      { id: 'alerting', label: 'Burn-rate alerting', placeholder: 'Fast/slow windows, page vs ticket thresholds…' },
      { id: 'policy', label: 'Error-budget policy', placeholder: 'At 50%/100% consumption: releases, reliability work, exceptions, review…' },
    ],
    sources: [RELIABILITY_SOURCES.sreBook, RELIABILITY_SOURCES.sreWorkbook],
    ...synth('Original SLO-proposal exercise synthesis for slo-error-budgets: hypothetical checkout figures; method per SRE Ch. 3-4 and Workbook Ch. 2/5, Appendices A/B.'),
  },
  {
    id: 'reliability-burn-rate-math',
    title: 'Burn-rate arithmetic: budgets, exhaustion, alert windows',
    kind: 'scenario',
    difficulty: 'Medium',
    unitId: 'slo-error-budgets',
    clarifying: [
      'Compute, showing arithmetic (exercise assumptions): (a) SLO 99.9% over rolling 30 days, 5,000,000 valid events/day — monthly bad-event budget, and full-outage minutes equivalent. (b) Current error rate 0.8% — burn rate and days to exhaust if sustained. (c) A 45-minute full outage at average traffic — fraction of monthly budget consumed. (d) SLO tightened to 99.95% — new budget and what happens to the same 45-minute outage fraction. (e) Propose page/ticket burn thresholds with windows and justify precision/recall.',
      'State assumptions about traffic uniformity; note where peak-vs-average traffic changes the answer.',
    ],
    outline: [
      '(a) Budget in events and minutes.',
      '(b) Burn rate and exhaustion time.',
      '(c) Outage budget fraction.',
      '(d) Tightened SLO recomputation.',
      '(e) Alert thresholds with justification.',
    ],
    answerSections: [
      { id: 'budget', label: '(a) Budget arithmetic', placeholder: 'Events/month and minutes equivalent, arithmetic shown…' },
      { id: 'burn', label: '(b) Burn rate and exhaustion', placeholder: 'Burn multiple, days to exhaust…' },
      { id: 'outage', label: '(c) 45-minute outage fraction', placeholder: 'Fraction of budget, traffic assumption…' },
      { id: 'tightened', label: '(d) 99.95% recomputation', placeholder: 'New budget, new outage fraction, implication…' },
      { id: 'thresholds', label: '(e) Alert thresholds', placeholder: 'Page/ticket burn rates and windows, precision/recall reasoning…' },
    ],
    sources: [RELIABILITY_SOURCES.sreWorkbook],
    ...synth('Original quantitative exercise synthesis for slo-error-budgets: burn-rate arithmetic per Workbook Ch. 5 definitions on stated assumptions.'),
  },
  {
    id: 'reliability-debug-scenario',
    title: 'Debugging path: burn alert to isolated slice to exemplar',
    kind: 'scenario',
    difficulty: 'Medium',
    unitId: 'observability-alerting',
    clarifying: [
      'Hypothetical incident (exercise assumptions): checkout success SLI burn alert fires (fast burn). Aggregate error rate rose from 0.08% to 0.9% over 20 minutes. A deploy completed 35 minutes ago; traffic is at daily peak; one cloud region reports no provider incident. You have wide structured events (version, region, tenant tier, payment method, dependency timings), metrics, and traces with tail-based sampling.',
      'Deliverable: your debugging path step by step — first three slices you cut and what each outcome would mean, when you roll back vs keep diagnosing, and which exemplar traces you read. End with the alert/runbook improvement this incident earns.',
    ],
    outline: [
      'First slices by dimension and hypothesis each tests.',
      'Rollback vs diagnose decision point with budget reasoning.',
      'Exemplar trace selection and reading.',
      'Alert/runbook improvement.',
    ],
    answerSections: [
      { id: 'slices', label: 'Slicing path', placeholder: 'Dimensions in order, what each outcome implies…' },
      { id: 'mitigation-decision', label: 'Rollback vs diagnose', placeholder: 'Decision point, budget burn reasoning, who decides…' },
      { id: 'exemplars', label: 'Exemplar traces', placeholder: 'Which traces, what you expect to learn…' },
      { id: 'improvement', label: 'Alert/runbook improvement', placeholder: 'Precision/recall or runbook change earned…' },
    ],
    sources: [RELIABILITY_SOURCES.observability, RELIABILITY_SOURCES.sreWorkbook],
    ...synth('Original debugging-scenario synthesis for observability-alerting: hypothetical incident; slicing/exemplar method per Observability Engineering paired with Workbook burn alerting.'),
  },
  {
    id: 'reliability-alert-revision',
    title: 'Alert-set revision: symptoms, precision, fatigue',
    kind: 'artifact',
    difficulty: 'Medium',
    unitId: 'observability-alerting',
    clarifying: [
      'Hypothetical alert set (exercise assumptions), last 30 days: CPU>90% paged 41 times, 2 actionable; disk>80% paged 18, 0 actionable (log rotation issue since fixed); checkout error rate >1% for 5m paged 6, 5 actionable but 2 fired after recovery; p99 latency >2s paged 12, 4 actionable; no alert on error-budget burn; a slow budget leak last month was found by a weekly report after 60% consumption.',
      'Deliverable: revised alert set — keep/demote/delete/tune per alert with precision arithmetic, new burn-rate page/ticket alerts, and the review process that keeps precision from decaying.',
    ],
    outline: [
      'Per-alert verdict with precision numbers.',
      'New symptom/burn alerts with windows.',
      'Cause signals demoted to dashboard/ticket, named owners.',
      'Alert review cadence and deletion criteria.',
    ],
    answerSections: [
      { id: 'verdicts', label: 'Keep / demote / delete / tune', placeholder: 'Per alert, precision arithmetic, reasoning…' },
      { id: 'new-alerts', label: 'New burn-rate alerts', placeholder: 'Page/ticket thresholds and windows…' },
      { id: 'demoted', label: 'Demoted cause signals', placeholder: 'Where they live now, who owns them…' },
      { id: 'review-process', label: 'Review process', placeholder: 'Cadence, precision targets, deletion criteria…' },
    ],
    sources: [RELIABILITY_SOURCES.sreBook, RELIABILITY_SOURCES.sreWorkbook],
    ...synth('Original alert-revision exercise synthesis for observability-alerting: hypothetical alert statistics; quality dimensions per Workbook Ch. 5.'),
  },
  {
    id: 'reliability-capacity-model',
    title: 'Capacity model at 2×/10× with sensitivity and failure capacity',
    kind: 'artifact',
    difficulty: 'Hard',
    unitId: 'capacity-planning',
    clarifying: [
      'Hypothetical service (exercise assumptions): API peak 8,000 req/s today, growing 4%/month with a known launch expected to add 50% in one month. Per-instance sustainable throughput at p99 target is 400 req/s (knee at ~550). Fleet: 30 instances across 3 AZs. Database: 60% CPU at peak, connection pool is the known tight resource; cache hit rate 92%. Cloud quota: 60 instances in region.',
      'Deliverable: capacity model — load parameters, current headroom and AZ-loss utilization, instances needed at 2× and 10× peak, which resource binds first at each scale, forecast with launch, quota actions, and sensitivity (how wrong can growth be before SLO breaks, and when must you act given 2-week quota lead time). Show arithmetic.',
    ],
    outline: [
      'Load parameters and per-instance model.',
      'Headroom today and AZ-loss case.',
      '2×/10× sizing and binding resource per scale.',
      'Forecast + launch, quota plan, sensitivity and trigger points.',
    ],
    answerSections: [
      { id: 'load-parameters', label: 'Load parameters and model', placeholder: 'Parameters, per-instance capacity, knee, assumptions…' },
      { id: 'headroom', label: 'Headroom and failure capacity', placeholder: 'Utilization today, AZ-loss arithmetic…' },
      { id: 'scaling', label: '2× / 10× sizing, binding resource', placeholder: 'Instance counts, DB/pool/cache/quota analysis…' },
      { id: 'forecast-sensitivity', label: 'Forecast, sensitivity, triggers', placeholder: 'Growth+launch forecast range, quota lead time, action triggers…' },
    ],
    sources: [
      RELIABILITY_SOURCES.capacityPlanning,
      RELIABILITY_SOURCES.ddia,
      RELIABILITY_SOURCES.awsReliability,
    ],
    ...synth('Original quantitative capacity-model exercise synthesis for capacity-planning: hypothetical fleet figures; method per Art of Capacity Planning and DDIA 2e Ch. 2.'),
  },
  {
    id: 'reliability-load-test-overload',
    title: 'Load-test plan plus overload policy',
    kind: 'artifact',
    difficulty: 'Hard',
    unitId: 'load-testing-overload',
    clarifying: [
      'Hypothetical service (exercise assumptions): the R3 API (8,000 req/s peak) has never been load tested above 1.3× peak. Clients retry up to 3 attempts total; two internal layers each also retry up to 3 attempts total. Optional features: recommendations, personalization, freshness-sensitive feed. Core journey: checkout.',
      'Deliverable: (1) load-test plan — workload characterization, open vs closed loop, ramp/soak phases, success criteria tied to SLO, production-test safety/abort. (2) Overload policy — degradation menu by journey, shedding priority classes, retry budget arithmetic (worst-case amplification today vs after policy), queue/deadline rules, metastable-failure recovery steps.',
    ],
    outline: [
      'Workload model and generator choice (coordinated omission).',
      'Phases, criteria, safety/abort.',
      'Degradation menu and shedding classes.',
      'Retry arithmetic and budget; queues/deadlines; recovery.',
    ],
    answerSections: [
      { id: 'workload', label: 'Workload characterization', placeholder: 'Mix, data, hot keys, cache, dependencies, open/closed loop…' },
      { id: 'test-phases', label: 'Phases, criteria, safety', placeholder: 'Ramp/soak, SLO-tied criteria, abort/owners…' },
      { id: 'degradation-shedding', label: 'Degradation and shedding policy', placeholder: 'Per-journey menu, priority classes, edge rejection…' },
      { id: 'retries-recovery', label: 'Retry budget and recovery', placeholder: 'Amplification arithmetic, budget/backoff/jitter, metastable recovery…' },
    ],
    sources: [
      RELIABILITY_SOURCES.sreWorkbook,
      RELIABILITY_SOURCES.systemsPerformance,
      RELIABILITY_SOURCES.releaseIt,
    ],
    ...synth('Original load-test/overload exercise synthesis for load-testing-overload: hypothetical service; method per Workbook Ch. 11/17, Gregg, Nygard.'),
  },
  {
    id: 'reliability-cascade-audit',
    title: 'Cascade-path audit of a service topology',
    kind: 'scenario',
    difficulty: 'Hard',
    unitId: 'stability-patterns-release-safety',
    clarifying: [
      'Hypothetical topology (exercise assumptions): Web tier → API (shared thread pool 200) → Auth (timeout 30s), Inventory (no timeout, retries up to 3 attempts total), Payments (timeout 5s, no idempotency key on charge), Recommendations (optional, synchronous, no breaker). Config pushes roll to all replicas at once. One tenant generates 40% of traffic.',
      'Deliverable: cascade-path audit — for each integration point, failure mode and resource-exhaustion path; prioritized pattern fixes (timeouts/deadline budget, breaker, bulkheads, idempotency, async/degrade recommendations, config rollout) with the chain link each cuts.',
    ],
    outline: [
      'Per-integration-point failure/resource analysis.',
      'Cascade chains end to end.',
      'Prioritized fixes mapped to chain links.',
      'Residual risks and verification (test/game day).',
    ],
    answerSections: [
      { id: 'integration-points', label: 'Integration-point analysis', placeholder: 'Per dependency: timeout, pool, retry, failure mode…' },
      { id: 'cascade-chains', label: 'Cascade chains', placeholder: 'How exhaustion spreads, tenant/config paths…' },
      { id: 'fixes', label: 'Prioritized pattern fixes', placeholder: 'Fix, chain link cut, order and why…' },
      { id: 'verification', label: 'Residual risk and verification', placeholder: 'What remains, how you prove fixes work…' },
    ],
    sources: [RELIABILITY_SOURCES.releaseIt, RELIABILITY_SOURCES.sreWorkbook],
    ...synth('Original cascade-audit scenario synthesis for stability-patterns-release-safety: hypothetical topology; patterns per Nygard Ch. 4-5.'),
  },
  {
    id: 'reliability-release-plan',
    title: 'Release-safety plan: canary, config, kill switch',
    kind: 'artifact',
    difficulty: 'Medium',
    unitId: 'stability-patterns-release-safety',
    clarifying: [
      'Hypothetical change (exercise assumptions): new checkout pricing logic plus a config change raising cache TTLs, shipping before a peak sales event. Checkout SLO 99.9%/30d, budget 55% remaining. Feature flag infrastructure exists; flags have no expiry process.',
      'Deliverable: release plan — canary stages with SLI/burn comparison and automatic rollback criteria, config rollout separate from code, flag/kill-switch design with expiry, peak-event timing decision, and rollback rehearsal.',
    ],
    outline: [
      'Canary stages, metrics, abort criteria.',
      'Config change handling.',
      'Flag/kill-switch lifecycle.',
      'Timing vs peak event; rollback rehearsal.',
    ],
    answerSections: [
      { id: 'canary', label: 'Canary stages and abort criteria', placeholder: 'Slices, duration, SLI/burn thresholds, auto-rollback…' },
      { id: 'config', label: 'Config rollout', placeholder: 'Validation, staging, separation from code release…' },
      { id: 'flags', label: 'Flag / kill switch', placeholder: 'Design, owner, expiry, exercised how…' },
      { id: 'timing-rollback', label: 'Timing and rollback rehearsal', placeholder: 'Peak-event decision, rehearsal evidence…' },
    ],
    sources: [RELIABILITY_SOURCES.sreWorkbook, RELIABILITY_SOURCES.releaseIt],
    ...synth('Original release-plan exercise synthesis for stability-patterns-release-safety: hypothetical change; canary/config practice per Workbook Ch. 14-16.'),
  },
  {
    id: 'reliability-incident-tabletop',
    title: 'Incident tabletop: roles, mitigation, stakeholder updates',
    kind: 'scenario',
    difficulty: 'Medium',
    unitId: 'incident-response-postmortems',
    clarifying: [
      'Hypothetical incident (exercise assumptions): 14:05 burn alert, checkout errors 6% and rising after a 13:50 deploy + config push. Payments provider status green. Peak traffic in 2 hours. You are first responder; team of 6 available.',
      'Deliverable: first 60 minutes — declaration/severity, role assignment, mitigation decision (rollback what, in what order), and the first three stakeholder updates (14:15, 14:30, 15:00) written out. State what you deliberately do not do yet.',
    ],
    outline: [
      'Declaration, severity, roles.',
      'Mitigation sequence and decision points.',
      'Three stakeholder updates verbatim.',
      'Deferred work and handoff/record keeping.',
    ],
    answerSections: [
      { id: 'declare-roles', label: 'Declaration, severity, roles', placeholder: 'Severity by impact/burn, commander/tech lead/comms…' },
      { id: 'mitigation', label: 'Mitigation sequence', placeholder: 'Rollback order, decision points, evidence capture…' },
      { id: 'updates', label: 'First three stakeholder updates', placeholder: '14:15 / 14:30 / 15:00 updates written out…' },
      { id: 'deferred', label: 'Deliberately deferred', placeholder: 'Diagnosis/forensics deferred, timeline recording…' },
    ],
    sources: [RELIABILITY_SOURCES.sreWorkbook, RELIABILITY_SOURCES.sreBook],
    ...synth('Original incident-tabletop scenario synthesis for incident-response-postmortems: hypothetical incident; roles/mitigation per Workbook Ch. 9. Pairs with Leadership L9.'),
  },
  {
    id: 'reliability-postmortem-write',
    title: 'Postmortem: contributing factors and verifiable actions',
    kind: 'artifact',
    difficulty: 'Medium',
    unitId: 'incident-response-postmortems',
    clarifying: [
      'Hypothetical incident record (exercise assumptions): 52 minutes checkout degradation, error rate peaked 8%, consumed 38% of monthly budget. Timeline facts: config push bypassed canary (global rollout), cache TTL change caused stampede on expiry, burn alert fired at minute 9, declaration at minute 24, rollback of config at minute 41, recovery by minute 52. Oncall had been paged 5 times the prior night for non-actionable alerts. No load test had covered cache-expiry behavior.',
      'Deliverable: postmortem — impact in budget terms, timeline, contributing factors (no single root cause, no blame), what went well, and action items that are owned/dated/verifiable with completion tracking.',
    ],
    outline: [
      'Impact quantified (users, budget fraction).',
      'Timeline from data.',
      'Contributing factors and defenses that failed/missing.',
      'Action items with owner/date/verification; review plan.',
    ],
    answerSections: [
      { id: 'impact-timeline', label: 'Impact and timeline', placeholder: 'Budget/user impact arithmetic, minute-by-minute timeline…' },
      { id: 'contributing-factors', label: 'Contributing factors', placeholder: 'Aligned conditions, blameless framing, defenses…' },
      { id: 'went-well', label: 'What went well', placeholder: 'Detection/mitigation strengths to keep…' },
      { id: 'actions', label: 'Action items and tracking', placeholder: 'Owned/dated/verifiable actions, review cadence…' },
    ],
    sources: [RELIABILITY_SOURCES.sreBook, RELIABILITY_SOURCES.sreWorkbook],
    ...synth('Original postmortem-writing exercise synthesis for incident-response-postmortems: hypothetical incident record; standard per SRE Ch. 15 / Workbook Ch. 10.'),
  },
  {
    id: 'reliability-oncall-assessment',
    title: 'Rotation health assessment and toil-reduction plan',
    kind: 'scenario',
    difficulty: 'Medium',
    unitId: 'oncall-health-toil',
    clarifying: [
      'Hypothetical rotation (exercise assumptions): 5 engineers, 1-week shifts. Last 8 weeks: mean 19 pages/shift, 6 night pages/shift, 35% actionable. Ticket/interrupt toil measured at ~14 h/week for the team; manual restart runbook used 4×/week (30 min each); certificate renewal manual quarterly (3 h, high risk). Two engineers considering leaving the rotation.',
      'Deliverable: health assessment against load-budget thresholds you set, toil inventory ranked by automation value, and a 1-quarter plan (alert reduction, automation, rotation/staffing changes) with expected page/toil reduction arithmetic.',
    ],
    outline: [
      'Health assessment vs thresholds.',
      'Toil inventory and automation ranking.',
      'Quarter plan with expected reductions.',
      'Staffing/rotation decision and risks.',
    ],
    answerSections: [
      { id: 'assessment', label: 'Health assessment', placeholder: 'Page load, night pages, actionable fraction vs thresholds…' },
      { id: 'toil-inventory', label: 'Toil inventory and ranking', placeholder: 'Hours, frequency, risk, automation value…' },
      { id: 'plan', label: 'Quarter plan with arithmetic', placeholder: 'Alert/automation work, expected page/toil reduction…' },
      { id: 'rotation-decision', label: 'Rotation / staffing decision', placeholder: 'Size, shift, compensation/recovery, risks…' },
    ],
    sources: [RELIABILITY_SOURCES.sreBook, RELIABILITY_SOURCES.sreWorkbook],
    ...synth('Original oncall-assessment scenario synthesis for oncall-health-toil: hypothetical rotation statistics; toil/load practice per SRE Ch. 5/11, Workbook Ch. 6/8.'),
  },
  {
    id: 'reliability-chaos-experiment',
    title: 'Bounded chaos experiment proposal with abort criteria',
    kind: 'artifact',
    difficulty: 'Hard',
    unitId: 'chaos-failure-testing',
    clarifying: [
      'Hypothetical system (exercise assumptions): checkout API, 30 instances / 3 AZs, SLO 99.9%/30d with 70% budget remaining, burn-rate alerts and wide events in place, rollback rehearsed. Suspected weakness: AZ loss leaves survivors at exactly their sustainable rate with zero headroom (R3 model: 20 survivors × 400 req/s = 8,000 req/s peak, ~73% of the latency knee). No production chaos has been run before.',
      'Deliverable: experiment proposal — steady-state hypothesis with metrics, variable and scope progression (game day → bounded production), blast-radius controls, abort criteria tied to burn, owner/comms, and what each outcome (hypothesis holds/fails) triggers next.',
    ],
    outline: [
      'Hypothesis and steady-state metrics.',
      'Variable, scope progression, control comparison.',
      'Blast radius, abort, owner/comms.',
      'Outcome branches and follow-up actions.',
    ],
    answerSections: [
      { id: 'hypothesis', label: 'Steady-state hypothesis', placeholder: 'Metrics, control vs experimental, falsification condition…' },
      { id: 'scope-progression', label: 'Scope progression', placeholder: 'Game day to bounded production steps…' },
      { id: 'safeguards', label: 'Blast radius and abort criteria', placeholder: 'Burn thresholds, stop mechanism, owner/comms…' },
      { id: 'outcomes', label: 'Outcome branches', placeholder: 'Holds/fails: next actions, capacity/alert changes…' },
    ],
    sources: [
      RELIABILITY_SOURCES.chaosPaper,
      RELIABILITY_SOURCES.chaosPrinciples,
      RELIABILITY_SOURCES.awsReliability,
    ],
    ...synth('Original chaos-experiment proposal synthesis for chaos-failure-testing: hypothetical system; design per Basiri et al. 2016 and Principles of Chaos Engineering.'),
  },
  {
    id: 'reliability-cost-review',
    title: 'Cost review ranked by value, risk, and reliability impact',
    kind: 'artifact',
    difficulty: 'Hard',
    unitId: 'cost-engineering-finops',
    clarifying: [
      'Hypothetical bill (exercise assumptions), monthly: compute $120k (avg utilization 35%, steady baseline ~55% of fleet), storage $30k (40% in hot tier untouched >90 days), egress $25k (cross-region replication + chatty services), observability $18k (90-day raw-event retention), managed DB $40k. Traffic +60% YoY, spend +30% YoY. Commitment offer: 40% discount, 1-year, on compute baseline. Standby/failure capacity is inside compute.',
      'Deliverable: cost review — unit-cost trend arithmetic, allocation gaps, ranked savings (usage before rate) with monthly value, risk, and reliability impact per item, commitment break-even decision, and anomaly/forecast guardrails. Show arithmetic; state assumptions.',
    ],
    outline: [
      'Unit economics and allocation state.',
      'Ranked usage-optimization savings with reliability impact.',
      'Rate/commitment decision with break-even math.',
      'Forecast/anomaly guardrails and ownership.',
    ],
    answerSections: [
      { id: 'unit-economics', label: 'Unit economics and allocation', placeholder: 'Unit-cost trend arithmetic, allocation gaps…' },
      { id: 'usage-savings', label: 'Ranked usage savings', placeholder: 'Per item: value/month, risk, reliability impact…' },
      { id: 'rate-decision', label: 'Commitment / rate decision', placeholder: 'Break-even utilization, baseline sizing, spot scope…' },
      { id: 'guardrails', label: 'Forecast and anomaly guardrails', placeholder: 'Budgets, anomaly alerts, owners, review cadence…' },
    ],
    sources: [
      RELIABILITY_SOURCES.cloudFinops,
      RELIABILITY_SOURCES.finopsFramework,
      RELIABILITY_SOURCES.awsCost,
    ],
    ...synth('Original quantitative cost-review exercise synthesis for cost-engineering-finops: hypothetical bill; method per Cloud FinOps paired with FinOps Framework and AWS Cost Pillar.'),
  },
  {
    id: 'reliability-investment-memo',
    title: 'Capstone investment memo: SLO, capacity, cost, delivery',
    kind: 'artifact',
    difficulty: 'Hard',
    unitId: 'reliability-tradeoffs-capstone',
    clarifying: [
      'Hypothetical situation (exercise assumptions): checkout SLO 99.9%, budget consumed 85% with 12 days left in window; two config-related incidents this quarter; deploy frequency 2/week, change fail rate 25%, lead time 3 days, restore time median 55 min; unit cost rising 8%/quarter; oncall page load above threshold. Options: (A) canary+config-rollout platform work, 6 engineer-weeks; (B) capacity/headroom purchase +$15k/month; (C) feature freeze + reliability sprint, 4 weeks; (D) do nothing.',
      'Deliverable: investment memo — integrated evidence (budget, incidents, delivery metrics, unit cost, toil), option analysis with expected budget/cost effect, recommendation, honest use of Accelerate evidence (what it can/cannot claim), decision record with revisit triggers.',
    ],
    outline: [
      'Integrated evidence snapshot with arithmetic.',
      'Options with expected effects and costs.',
      'Evidence quality: local data vs Accelerate survey claims.',
      'Recommendation and decision record with triggers.',
    ],
    answerSections: [
      { id: 'evidence', label: 'Integrated evidence', placeholder: 'Budget burn projection, delivery metrics, unit cost, toil…' },
      { id: 'options', label: 'Options analysis', placeholder: 'A-D: cost, expected budget/delivery effect, risk…' },
      { id: 'evidence-quality', label: 'Evidence quality and Accelerate limits', placeholder: 'Local vs survey evidence, causal claims avoided…' },
      { id: 'decision', label: 'Recommendation and decision record', placeholder: 'Choice, assumptions, revisit triggers…' },
    ],
    sources: [RELIABILITY_SOURCES.accelerate, RELIABILITY_SOURCES.sreBook],
    ...synth('Original capstone investment-memo synthesis for reliability-tradeoffs-capstone: hypothetical situation integrating R1/R6/R7/R9; Accelerate survey limits stated.'),
  },
]
