import type {
  Flashcard,
  QuizQuestion,
  StudyUnit,
} from '@/lib/study/types'
import {
  RELIABILITY_SOURCES,
  awsReliabilityRef,
  b,
  capacityRef,
  card,
  ddiaRef,
  greggRef,
  nygardRef,
  observabilityRef,
  quiz,
  sreRef,
  synth,
  workbookRef,
} from './shared'

/**
 * Reliability units R1-R4 (roadmap Module 4). Counts are
 * coverage-derived from the checklists below, never quotas; copy
 * derives counts from these arrays. Every bullet/card/quiz item
 * carries sourceRefs into the registry or a labeled synthesis
 * justification (arithmetic on stated assumptions, original
 * scenario application).
 *
 * Coverage checklist R1 `slo-error-budgets` (claim -> assessment):
 *  1. SLI = ratio of good events to valid events, from user journeys
 *                                   -> cards sli-ratio, journey-first;
 *                                      quiz q-server-uptime
 *  2. SLO target + window; SLA is a contract, not the SLO
 *                                   -> cards slo-vs-sla, window;
 *                                      quiz q-sla
 *  3. Error budget = 1 - SLO over the window, in events and time
 *                                   -> cards budget-math, budget-events;
 *                                      quiz q-budget-math, prompt math
 *  4. 100% is the wrong target (cost, user perception, dependencies)
 *                                   -> card hundred-percent, quiz q-100
 *  5. Burn rate definition; time-to-exhaustion arithmetic
 *                                   -> cards burn-rate, exhaustion;
 *                                      quiz q-burn, prompt math
 *  6. Multiwindow multi-burn-rate alerting (fast/slow page, ticket)
 *                                   -> card multiwindow, quiz q-single-window
 *  7. Budget policy as release gate: freeze, reliability work first
 *                                   -> card budget-policy, quiz q-policy;
 *                                      prompt proposal
 *  8. Starter SLOs from measured history, then tighten by agreement
 *                                   -> card starter-slo, quiz q-starter
 *  9. Dependency SLOs cap achievable composite reliability
 *                                   -> card dependency-cap, quiz q-dependency
 * 10. Low-traffic SLIs: ratio noise, longer windows / synthetic checks
 *                                   -> card low-traffic (quiz entailed
 *                                      by q-budget-math window reasoning)
 * 11. Exclusions and valid-event definition must be explicit
 *                                   -> card exclusions, quiz q-exclusion
 *
 * Coverage checklist R2 `observability-alerting`:
 *  1. Page on symptoms (user pain), ticket/dashboard on causes
 *                                   -> cards symptoms, causes;
 *                                      quiz q-cpu-page
 *  2. Alert quality: precision, recall, detection/reset time
 *                                   -> card alert-quality, quiz q-precision
 *  3. Golden signals: latency, traffic, errors, saturation
 *                                   -> card golden-signals, quiz q-saturation
 *  4. High-cardinality, high-dimensionality events for debugging
 *                                   -> cards cardinality, wide-events;
 *                                      quiz q-cardinality
 *  5. Structured events vs unstructured logs; sampling trade-offs
 *                                   -> cards structured, sampling;
 *                                      quiz q-sampling
 *  6. Traces: spans, context propagation, tail-based decisions
 *                                   -> card traces, quiz q-trace-gap
 *  7. Unknown-unknowns vs known failure modes (dashboard limits)
 *                                   -> card unknown-unknowns, quiz q-dashboard
 *  8. Alert fatigue: every page actionable, runbook-linked, owned
 *                                   -> card actionable, quiz q-fatigue;
 *                                      prompt alert-revision
 *  9. Debugging path: symptom -> slice by dimension -> exemplar trace
 *                                   -> card debug-path, prompt debug
 * 10. Telemetry cost/cardinality explosion as a budget
 *                                   -> card telemetry-cost, quiz q-cost
 * 11. Vendor-adjacent provenance of the observability book, paired
 *                                   -> card provenance (orientation;
 *                                      assessed via unit sources list)
 *
 * Coverage checklist R3 `capacity-planning`:
 *  1. Load parameters: the few numbers that drive resource demand
 *                                   -> card load-params, quiz q-params
 *  2. Percentile latency; averages hide tail; fan-out amplifies tail
 *                                   -> cards percentiles, tail-fanout;
 *                                      quiz q-average, q-fanout
 *  3. Utilization vs latency: queueing knee, headroom is latency policy
 *                                   -> cards utilization-knee, headroom;
 *                                      quiz q-utilization, prompt model
 *  4. Little's Law L = lambda x W for concurrency sizing
 *                                   -> card littles-law, quiz q-littles;
 *                                      prompt model
 *  5. Forecasting: trend + seasonality + events, ranges not points
 *                                   -> card forecast, quiz q-forecast
 *  6. Sensitivity analysis at 2x/10x; which resource binds first
 *                                   -> card sensitivity, prompt model
 *  7. Quotas/limits as capacity ceilings; request before need
 *                                   -> card quotas, quiz q-quota
 *  8. Failure capacity: N+1 / AZ loss headroom, static stability
 *                                   -> cards failure-capacity, static-stability;
 *                                      quiz q-az-loss
 *  9. Load testing validates the model; model predicts untested scale
 *                                   -> card model-vs-test (quiz in R4)
 * 10. Cost of headroom vs cost of outage, priced explicitly
 *                                   -> card headroom-cost, quiz q-headroom-cost
 *
 * Coverage checklist R4 `load-testing-overload`:
 *  1. Load test design: realistic mix, data, dependencies, ramp/soak
 *                                   -> cards test-mix, soak; quiz q-mix
 *  2. Open vs closed workload models; coordinated omission
 *                                   -> card coordinated-omission,
 *                                      quiz q-omission
 *  3. Finding the knee: throughput plateaus, latency/queue explodes
 *                                   -> card knee, quiz q-knee
 *  4. Graceful degradation: shed optional work, serve stale/partial
 *                                   -> card degradation, quiz q-degrade;
 *                                      prompt overload-policy
 *  5. Load shedding at the edge with priority classes, fast reject
 *                                   -> card shedding, quiz q-shed-where
 *  6. Retry storms: amplification arithmetic, backoff+jitter, budgets
 *                                   -> cards retry-amplification, retry-budget;
 *                                      quiz q-retry-math
 *  7. Overload recovery: metastable failures, drain vs restart
 *                                   -> card metastable, quiz q-metastable
 *  8. Queue bounds: bounded queues, deadlines propagate, drop stale
 *                                   -> card bounded-queues, quiz q-queue
 *  9. USE method for bottleneck hunting under load
 *                                   -> card use-method, quiz q-use
 * 10. Test safety: production load tests need abort criteria/owners
 *                                   -> card test-safety, prompt plan
 */

const R1 = 'slo-error-budgets'
const R2 = 'observability-alerting'
const R3 = 'capacity-planning'
const R4 = 'load-testing-overload'

export const UNITS_A: StudyUnit[] = [
  {
    id: R1,
    title: 'SLOs and error budgets',
    module: 'SLOs',
    reading:
      'Beyer et al. (eds.), Site Reliability Engineering, Ch. 3 “Embracing Risk” and Ch. 4 “Service Level Objectives”; The Site Reliability Workbook, Ch. 2 “Implementing SLOs”, Ch. 5 “Alerting on SLOs”, Appendix A (example SLO document) and Appendix B (example error budget policy). Entry unit: assumes only having run or used a production service.',
    hours: 6,
    normalWeek: 1,
    accelerated: true,
    notes: [
      b('An SLI is a ratio: good events divided by valid events, measured as close to the user as possible — successful requests over valid requests, requests faster than a threshold over valid requests, fresh data over expected data.', workbookRef('Ch. 2, Implementing SLOs: What to Measure')),
      b('Start from user journeys, not components: name the interactions users care about (load the page, complete checkout, query returns fresh results), then pick the SLI that says whether that journey worked.', workbookRef('Ch. 2, Implementing SLOs: Modeling User Journeys')),
      b('An SLO is a target for an SLI over a stated window (e.g. 99.9% of valid requests succeed over a rolling 30 days). The window is part of the objective: the same target over 1 day and 30 days allows very different incident shapes.', workbookRef('Ch. 2, Implementing SLOs: Choosing an Appropriate Time Window')),
      b('An SLA is a contract with consequences (credits, refunds); an SLO is the internal engineering target, normally stricter than the SLA so the budget is spent on engineering decisions before it is spent on penalties.', sreRef('Ch. 4, Service Level Objectives: SLAs vs SLOs')),
      b('The error budget is 1 minus the SLO over the window: a 99.9% SLO over 30 days allows 0.1% bad events — about 43 minutes of full outage, or the equivalent spread as partial failures. Budget in events and budget in minutes are two views of the same allowance.', sreRef('Ch. 3, Embracing Risk: Error Budgets')),
      b('100% is the wrong reliability target: users cannot distinguish very high reliability from perfect, dependencies cap what you can deliver anyway, and the last nines cost disproportionately in velocity and money. The budget exists to be spent on change.', sreRef('Ch. 3, Embracing Risk')),
      b('Burn rate is how fast the budget is being consumed relative to the rate that exactly exhausts it over the window: burn rate 1 spends the budget exactly on schedule; burn rate 10 exhausts a 30-day budget in 3 days if sustained.', workbookRef('Ch. 5, Alerting on SLOs: Alert on Burn Rate')),
      b('Multiwindow, multi-burn-rate alerting pages on fast burn confirmed in two windows (e.g. 14.4x over 1h and 5m) and tickets on slow burn (e.g. 1x over 3 days): fast alerts catch outages, slow alerts catch budget leaks, and the short confirmation window limits false pages when the incident already ended.', workbookRef('Ch. 5, Alerting on SLOs: Multiwindow, Multi-Burn-Rate Alerts')),
      b('An error budget policy states in advance what happens as budget depletes: at exhaustion, feature releases freeze and reliability work takes priority until the SLI recovers. The policy converts an argument during an incident into a decision made beforehand.', workbookRef('Appendix B, Example Error Budget Policy')),
      b('Starter SLOs come from measured history: instrument the SLI, observe current performance, set the first target near what users already experience, then tighten by stakeholder agreement as reliability work lands.', workbookRef('Ch. 2, Implementing SLOs: Using the SLIs to Calculate Starter SLOs')),
      b('Composite reliability is constrained by dependencies: a journey depending serially on services at 99.9% each, with independent failures, has simultaneous availability near the product of their availabilities (0.999³ ≈ 99.7% for three) before its own failures — so dependency SLOs belong in the SLO document. The product assumes independence; correlated outages break it in either direction, so measure joint availability where it matters.', workbookRef('Ch. 2, Implementing SLOs: Modeling Dependencies')),
      b('Valid-event definitions and exclusions (client errors, planned maintenance, synthetic traffic) must be written down with the SLO; an undefined denominator lets every incident become a definitional argument.', workbookRef('Appendix A, Example SLO Document')),
    ],
    tradeoffs: [
      b('Stricter SLO: happier users and earlier warning, paid for in headroom, oncall load, and slower feature velocity — each additional nine roughly multiplies the engineering cost of the same change.', sreRef('Ch. 3, Embracing Risk')),
      b('Longer window: smoother budget and fewer false freezes, but a bad week haunts the budget for a month and slow leaks hide; shorter window reacts faster and whipsaws release policy.', workbookRef('Ch. 2, Implementing SLOs: Choosing an Appropriate Time Window')),
      b('Event-ratio SLIs weight busy periods (more users affected) but say little at low traffic; time-based availability weights quiet hours equally and can look fine while peak users suffer.', workbookRef('Ch. 2, Implementing SLOs: What to Measure')),
      b('More SLIs cover more journeys but dilute ownership: a small set of journey SLIs with explicit non-goals beats a dashboard of component metrics nobody is accountable for.', workbookRef('Ch. 2, Implementing SLOs: Getting Started')),
    ],
    pitfalls: [
      b('Measuring server uptime instead of user success: the process is up while users fail on bad deploys, expired certificates, or a broken dependency — the SLI must count user-visible good events.', workbookRef('Ch. 2, Implementing SLOs: What to Measure')),
      b('Setting the SLO from aspiration (99.99% because it sounds serious) with no measured baseline: the budget is permanently exhausted, the policy is ignored, and the SLO stops governing anything.', workbookRef('Ch. 2, Implementing SLOs: Using the SLIs to Calculate Starter SLOs')),
      b('Alerting on a single short window: pages fire for incidents that already recovered, or a slow leak never pages until the budget is gone — pair fast and slow burn windows.', workbookRef('Ch. 5, Alerting on SLOs')),
      b('Treating the budget as a target to consume fully every window: spending to zero on risky launches leaves nothing for the failures you did not choose.', synth('Synthesis: policy consequence of the error-budget model in SRE Ch. 3 / Workbook Appendix B applied to launch planning.')),
    ],
    sources: [RELIABILITY_SOURCES.sreBook, RELIABILITY_SOURCES.sreWorkbook],
  },
  {
    id: R2,
    title: 'Observability and alerting',
    module: 'SLOs',
    reading:
      'Majors, Fong-Jones & Miranda, Observability Engineering (O’Reilly, 2022) — vendor-adjacent (authors from Honeycomb), paired with the vendor-neutral spine: SRE Ch. 6 “Monitoring Distributed Systems” and Ch. 10 “Practical Alerting”; Workbook Ch. 4 “Monitoring” and Ch. 5 “Alerting on SLOs”. Where the two disagree, notice which claims are product-shaped.',
    hours: 6,
    normalWeek: 2,
    accelerated: true,
    notes: [
      b('Page on symptoms, not causes: an alert should mean users are hurting or the error budget is burning fast. Cause-based alerts (CPU high, disk filling) belong on dashboards and tickets unless they reliably predict user pain.', sreRef('Ch. 10, Practical Alerting')),
      b('Alert quality has measurable dimensions: precision (fraction of pages that were real), recall (fraction of real incidents that paged), detection time, and reset time. Tuning alerts is trading these off explicitly, not adding more alerts.', workbookRef('Ch. 5, Alerting on SLOs: Alerting Considerations')),
      b('The four golden signals — latency, traffic, errors, saturation — are the minimum viable monitoring for a user-facing service; saturation (how full the constrained resource is) is the one most often missing and the one that predicts latency collapse.', sreRef('Ch. 6, Monitoring Distributed Systems: The Four Golden Signals')),
      b('Observability, in the Majors/Fong-Jones/Miranda sense, is the ability to ask arbitrary new questions of production behavior from high-cardinality, high-dimensionality event data — debugging unknown-unknowns, not just confirming known failure modes on pre-built dashboards.', observabilityRef('Ch. 1, What Is Observability?')),
      b('Wide structured events (one event per request/unit of work, many fields: user, version, region, feature flags, timings) let you slice by any dimension after the fact; pre-aggregated metrics can only answer the questions chosen at instrumentation time.', observabilityRef('Ch. 5-6, structured events and high cardinality')),
      b('Cardinality is the number of distinct values a field takes (user IDs, request IDs); metrics systems pay per time series, so high-cardinality fields belong in events/traces, while metrics stay low-cardinality aggregates for alerting.', observabilityRef('Ch. 6, high-cardinality data')),
      b('Distributed traces connect spans across services via propagated context; an exemplar trace turns an aggregate anomaly (“p99 spiked for one tenant”) into one concrete slow request you can read end to end.', observabilityRef('Ch. 7-8, tracing and exemplars')),
      b('Sampling is a budget decision: head-based sampling decides before knowing if a trace is interesting; tail-based sampling keeps errors and slow traces preferentially at higher pipeline cost. Sampled-away failures are invisible failures.', observabilityRef('Ch. 8, sampling')),
      b('A debugging path that works: symptom alert fires on the SLO burn, slice the event stream by dimensions (version, region, tenant, dependency) until the bad slice isolates, then read exemplar traces from that slice. Each step narrows the hypothesis space.', synth('Synthesis: debugging workflow combining Workbook Ch. 5 burn-rate alerting with Observability Engineering slicing/exemplar practice.')),
      b('Every page must be actionable, owned, and linked to a runbook or dashboard that starts the response; a page whose correct response is “watch it” or “ignore it” trains the oncall to ignore pages.', sreRef('Ch. 10, Practical Alerting')),
      b('Telemetry has a cost budget like any other: ingest volume, cardinality, and retention are priced, so instrumentation choices (what to emit, sample, aggregate, expire) are engineering trade-offs, not free defaults.', observabilityRef('Ch. 10-11, telemetry cost and data management')),
    ],
    tradeoffs: [
      b('Metrics vs events: metrics are cheap, alertable, and lossy; wide events are expensive and debuggable. Mature setups alert on metrics/SLO burn and debug in events/traces — using either alone leaves a hole.', observabilityRef('Ch. 4, metrics, logs, and traces compared')),
      b('Sensitive paging (high recall) catches incidents early and burns the oncall with false pages; specific paging (high precision) protects sleep and misses slow leaks — burn-rate windows are how you buy both.', workbookRef('Ch. 5, Alerting on SLOs')),
      b('Long retention enables post-incident and trend analysis but costs storage and widens privacy exposure; retention per signal class (alerts long, raw events short, aggregates long) beats one global setting.', synth('Synthesis: retention policy trade-off from Observability Engineering data-management chapters applied generically.')),
      b('Vendor-adjacent guidance may be right and still product-shaped: high-cardinality event stores are what the authors sell, so pair their claims with the SRE books’ symptom-alerting discipline before buying anything.', synth('Synthesis: provenance assessment required by the roadmap pairing rule for vendor-adjacent sources.')),
    ],
    pitfalls: [
      b('Paging on causes: “CPU above 90%” pages at 3 a.m. for a batch job users never feel, while the user-facing error rate has no alert at all.', sreRef('Ch. 10, Practical Alerting')),
      b('Dashboard-driven debugging for novel failures: pre-built panels only show anticipated failure modes; without sliceable event data, unknown-unknowns are undebuggable and incidents stretch.', observabilityRef('Ch. 2, debugging unknown-unknowns')),
      b('Unstructured log lines as the only telemetry: unqueryable at scale, no consistent fields to slice by, and every investigation starts with grep archaeology.', observabilityRef('Ch. 5, structured events')),
      b('Alert sprawl without deletion: alerts accumulate, precision collapses, and the oncall learns that pages are noise — alert review must remove and demote, not only add.', sreRef('Ch. 10, Practical Alerting')),
    ],
    sources: [
      RELIABILITY_SOURCES.observability,
      RELIABILITY_SOURCES.sreBook,
      RELIABILITY_SOURCES.sreWorkbook,
    ],
  },
  {
    id: R3,
    title: 'Capacity planning',
    module: 'Capacity',
    reading:
      'Kejariwal & Allspaw, The Art of Capacity Planning, 2nd ed. (O’Reilly, 2017); Kleppmann, DDIA Ch. 1 “Reliable, Scalable, and Maintainable Applications” (load parameters, percentile latency); AWS Well-Architected Reliability Pillar (official vendor documentation, labeled, paired — quotas and static stability). Advanced unit: backend/systems experience assumed.',
    hours: 5,
    normalWeek: 3,
    accelerated: false,
    notes: [
      b('Capacity planning starts from load parameters: the few numbers that drive demand (requests/sec by type, read/write ratio, payload size, fan-out, cache hit rate). A model without named load parameters is a guess with units.', ddiaRef('Ch. 1, Describing Load')),
      b('Report latency as percentiles (p50/p95/p99), never averages alone: the average hides the tail, and the tail is where your most active users live because they make the most requests.', ddiaRef('Ch. 1, Describing Performance')),
      b('Tail latency amplifies under fan-out: a page making 100 backend calls at p99 = 1s each will hit a 1s+ call on most page loads, so per-call percentiles must be far stricter than the user-facing target.', ddiaRef('Ch. 1, percentiles and tail latency amplification')),
      b('Utilization and latency are nonlinearly related: as a resource approaches saturation, queueing delay explodes, so the last 20% of utilization is bought with multiples of latency. Headroom is a latency policy, not waste.', greggRef('Ch. 2, Methodologies: utilization and queueing')),
      b('Little’s Law, L = λ × W, links concurrency (L), arrival rate (λ), and time in system (W): at 2,000 req/s with 50 ms mean service time, about 100 requests are in flight — size thread/connection pools from arithmetic, not folklore.', synth('Synthesis: Little’s Law arithmetic applied to pool sizing; queueing background in Gregg Ch. 2.')),
      b('Forecasts combine trend, seasonality (daily/weekly/annual), and known events (launches, marketing, migrations), and are stated as ranges with assumptions — a point forecast hides exactly the uncertainty capacity exists to absorb.', capacityRef('Forecasting demand and growth modeling')),
      b('Sensitivity analysis asks which resource binds first at 2× and 10× load and how wrong the forecast can be before the SLO breaks; the binding resource (CPU, memory, IOPS, a dependency, a quota) is rarely the one intuition names.', capacityRef('Capacity models and sensitivity analysis')),
      b('Cloud quotas and service limits are capacity ceilings that fail closed at the worst moment (during scale-out in an incident); inventory them, monitor headroom against them, and request increases before need.', awsReliabilityRef('Reliability Pillar: manage service quotas and constraints')),
      b('Failure capacity is part of the plan: if losing one availability zone or one replica set pushes survivors past the latency knee, the system has no real headroom — plan N+1 (or AZ-loss) utilization, not just steady state.', awsReliabilityRef('Reliability Pillar: fault isolation and failure management')),
      b('Static stability means the system keeps serving at the last known good capacity when control planes or scaling systems fail, instead of depending on just-in-time provisioning during the incident.', awsReliabilityRef('Reliability Pillar: static stability')),
      b('A capacity model and a load test check each other: the model predicts behavior at untested scale and names the binding resource; the test validates the model’s per-unit costs. Either alone is half an argument.', capacityRef('Measuring and modeling system capacity')),
    ],
    tradeoffs: [
      b('Headroom costs money continuously and buys latency stability plus incident absorption; the right amount is priced against outage cost and SLO budget, not set by a universal utilization target.', capacityRef('Cost of capacity vs cost of failure')),
      b('Autoscaling converts fixed headroom cost into control-plane dependence and scale-out lag; pre-provisioned capacity is statically stable but paid for at peak size around the clock.', awsReliabilityRef('Reliability Pillar: change management and scaling')),
      b('Finer load-parameter models predict better and rot faster: every parameter is a measurement pipeline to maintain, so model the parameters that move decisions and measure the rest coarsely.', synth('Synthesis: model-maintenance trade-off from The Art of Capacity Planning measurement practice.')),
      b('Optimizing per-request cost (caching, batching, cheaper instances) delays capacity purchases but adds failure modes; capacity bought with hardware and capacity bought with complexity fail differently.', capacityRef('Efficiency vs provisioning trade-offs')),
    ],
    pitfalls: [
      b('Planning from averages: average load and average latency both hide the peaks and tails that actually break SLOs.', ddiaRef('Ch. 1, Describing Performance')),
      b('Assuming linear scaling: doubling instances does not double throughput when a shared dependency, lock, or quota binds — find the binding resource before buying replicas.', capacityRef('Scaling limits and bottlenecks')),
      b('Forgetting failure capacity: steady-state utilization looks healthy until one AZ drains and survivors saturate into a cascading overload.', awsReliabilityRef('Reliability Pillar: failure management')),
      b('Treating the forecast as a commitment: growth assumptions break (viral moment, lost customer, pricing change), so capacity plans need trigger points and lead times, not just dates.', capacityRef('Forecasting and planning horizons')),
    ],
    sources: [
      RELIABILITY_SOURCES.capacityPlanning,
      RELIABILITY_SOURCES.ddia,
      RELIABILITY_SOURCES.awsReliability,
    ],
  },
  {
    id: R4,
    title: 'Load testing and overload behavior',
    module: 'Capacity',
    reading:
      'Workbook Ch. 11 “Managing Load” and Ch. 17 “Identifying and Recovering from Overload”; Gregg, Systems Performance, 2nd ed., methodology chapters (USE method, workload characterization); Nygard, Release It!, 2nd ed., stability antipatterns/patterns (shed load, backpressure). Advanced unit: backend/systems experience assumed.',
    hours: 5,
    normalWeek: 4,
    accelerated: false,
    notes: [
      b('A load test is only as honest as its workload: request mix, payload sizes, data distribution (hot keys, cache hit rates), and dependency behavior must resemble production, or the test measures a system you do not run.', greggRef('Ch. 2, Methodologies: workload characterization')),
      b('Closed-loop load generators (fixed virtual users waiting for responses) commit coordinated omission: when the system stalls, the generator politely stops sending, so measured latency excludes the stall. Open-loop generators send at a fixed rate regardless, exposing queueing.', synth('Synthesis: coordinated-omission measurement error, standard load-testing methodology; Gregg Ch. 2 on measurement discipline.')),
      b('Ramp, steady-state, and soak phases answer different questions: ramp finds the knee, steady state measures sustainable throughput at target latency, soak exposes leaks and slow resource exhaustion that short tests miss.', synth('Synthesis: load-test phase design from Workbook Ch. 11 load management practice.')),
      b('The knee is where throughput plateaus while latency and queue depth explode; operating past the knee adds no completed work, only delay and timeouts. Capacity targets sit before the knee with named headroom.', greggRef('Ch. 2, Methodologies: saturation and queueing')),
      b('Graceful degradation pre-decides what to drop under overload: optional features, personalization, freshness, and expensive queries go first so core journeys keep their SLO. Degradation designed in advance beats degradation improvised by timeouts.', workbookRef('Ch. 17, Identifying and Recovering from Overload')),
      b('Load shedding rejects excess work fast at the edge, by priority class, before it consumes downstream resources: a fast, cheap 503 for low-priority traffic protects high-priority journeys better than slow failure for everyone.', nygardRef('Ch. 5, Stability Patterns: Shed Load')),
      b('Retries amplify load multiplicatively: if each of three layers makes up to 3 attempts total (initial try plus 2 retries), one user request can become 3³ = 27 backend attempts during an outage — and 3 retries on top of the initial attempt at each layer would be 4³ = 64 — exactly when the backend can least afford it. Retry budgets, backoff with jitter, and retrying at one layer only are the controls.', workbookRef('Ch. 17, Identifying and Recovering from Overload: retries')),
      b('Metastable failures persist after the trigger ends: retry storms, queue backlogs, and cache stampedes keep the system overloaded under its own recovery traffic, so recovery may require shedding load or draining queues, not just fixing the cause.', workbookRef('Ch. 17, Identifying and Recovering from Overload')),
      b('Queues must be bounded and deadlines must propagate: an unbounded queue converts overload into unbounded latency, and work that will miss its deadline should be dropped before it consumes capacity.', nygardRef('Ch. 4-5, unbounded result sets / Create Back Pressure')),
      b('The USE method hunts bottlenecks resource by resource — Utilization, Saturation, Errors — so under load you check every resource (CPU, memory, disk, network, locks, pools) instead of tuning the one you expected.', greggRef('Ch. 2, Methodologies: USE Method')),
      b('Production load tests are controlled incidents: they need owners, abort criteria tied to SLO burn, stakeholder notice, and a kill switch, or the test becomes the outage it was rehearsing.', workbookRef('Ch. 11, Managing Load')),
    ],
    tradeoffs: [
      b('Testing in production gives real data and dependencies at real risk; staging is safe and systematically unlike production (data, scale, neighbors) — most teams need staging for regression and bounded production tests for truth.', workbookRef('Ch. 11, Managing Load')),
      b('Shedding load protects the SLO for admitted work and fails the shed users completely; queueing spreads pain as latency for everyone. Priority classes decide whose pain is acceptable, in advance.', nygardRef('Ch. 5, Stability Patterns: Shed Load')),
      b('Aggressive retries mask transient failures for users and manufacture overload during real outages; the same mechanism is reliability feature and failure amplifier depending on budget and jitter.', workbookRef('Ch. 17, retries and overload')),
      b('Serving stale or partial results preserves availability at correctness/freshness cost; the trade is right for feeds and wrong for balances — degradation menus are per-journey decisions.', synth('Synthesis: degradation-menu trade-off from Workbook Ch. 17 applied per user journey.')),
    ],
    pitfalls: [
      b('Load testing with a warm cache and uniform keys, then discovering production hot keys and cold-cache stampedes behave nothing like the test.', greggRef('Ch. 2, workload characterization')),
      b('Reporting average latency from a closed-loop test as proof of headroom — coordinated omission hid the queueing that users would have felt.', synth('Synthesis: coordinated-omission pitfall, load-testing methodology.')),
      b('Retrying non-idempotent operations without idempotency keys, turning overload recovery into duplicate charges and writes.', workbookRef('Ch. 17, overload recovery')),
      b('Autoscaling as the only overload plan: scale-out lag, quotas, and downstream bottlenecks mean the overload window still needs shedding and degradation.', workbookRef('Ch. 11, Managing Load')),
    ],
    sources: [
      RELIABILITY_SOURCES.sreWorkbook,
      RELIABILITY_SOURCES.systemsPerformance,
      RELIABILITY_SOURCES.releaseIt,
    ],
  },
]

export const CARDS_A: Flashcard[] = [
  // R1
  card(R1, 'sli-ratio', 'What is an SLI, structurally?', 'A ratio of good events to valid events (successful valid requests / valid requests; fast enough / valid; fresh / expected), measured as close to the user as possible.', workbookRef('Ch. 2, Implementing SLOs: What to Measure')),
  card(R1, 'journey-first', 'Where do SLIs come from?', 'User journeys first: name the interactions users care about, then choose the SLI that says whether that journey worked — not component health metrics.', workbookRef('Ch. 2, Implementing SLOs: Modeling User Journeys')),
  card(R1, 'slo-vs-sla', 'SLO vs SLA?', 'SLO is the internal engineering target for an SLI over a window; SLA is a contract with consequences. The SLO is normally stricter so budget governs engineering before penalties apply.', sreRef('Ch. 4, Service Level Objectives')),
  card(R1, 'window', 'Why is the window part of the SLO?', 'The same target over 1 day vs rolling 30 days allows different incident shapes and budget dynamics; target without window is undefined.', workbookRef('Ch. 2, Choosing an Appropriate Time Window')),
  card(R1, 'budget-math', 'Error budget for 99.9% over 30 days?', '0.1% of valid events may be bad — equivalently about 43 minutes of full outage (0.001 × 43,200 minutes), or the same allowance spread as partial failures.', synth('Synthesis: arithmetic from the error-budget definition, SRE Ch. 3.')),
  card(R1, 'budget-events', 'Budget in events vs minutes?', 'Two views of one allowance: event-ratio budgets weight busy periods; time-based budgets weight all minutes equally. State which your SLO uses.', workbookRef('Ch. 2, What to Measure')),
  card(R1, 'hundred-percent', 'Why is 100% the wrong target?', 'Users cannot perceive it, dependencies cap it anyway, and the last nines cost disproportionate velocity/money. The budget exists to be spent on change.', sreRef('Ch. 3, Embracing Risk')),
  card(R1, 'burn-rate', 'Define burn rate.', 'Budget consumption rate relative to the rate that exactly exhausts the budget over the window. Burn 1 = on schedule; burn 10 on a 30-day window exhausts in 3 days if sustained.', workbookRef('Ch. 5, Alert on Burn Rate')),
  card(R1, 'exhaustion', 'SLO 99.95%, error rate now 1%. Burn rate and time to exhaust a 30-day budget?', 'Allowed error rate is 0.05%; burn = 1% / 0.05% = 20×. Sustained, the 30-day budget exhausts in 30/20 = 1.5 days.', synth('Synthesis: burn-rate arithmetic, Workbook Ch. 5 definitions.')),
  card(R1, 'multiwindow', 'Multiwindow multi-burn-rate alerting?', 'Page on fast burn confirmed in long+short windows (e.g. 14.4× over 1h and 5m); ticket on slow burn (e.g. 1× over days). Catches outages and leaks while limiting false pages after recovery.', workbookRef('Ch. 5, Multiwindow, Multi-Burn-Rate Alerts')),
  card(R1, 'budget-policy', 'What does an error budget policy decide?', 'In advance: what happens as budget depletes — at exhaustion, feature releases freeze and reliability work takes priority until the SLI recovers.', workbookRef('Appendix B, Example Error Budget Policy')),
  card(R1, 'starter-slo', 'How are starter SLOs set?', 'Instrument the SLI, measure current performance, set the first target near experienced reality, then tighten by stakeholder agreement as reliability improves.', workbookRef('Ch. 2, Using the SLIs to Calculate Starter SLOs')),
  card(R1, 'dependency-cap', 'How do dependencies cap an SLO?', 'Serial dependencies multiply under independent failures: a journey on three 99.9% services sits near 0.999³ ≈ 99.7% before your own failures. Correlated outages break the product assumption, so dependency SLOs and joint measurement belong in the SLO document.', synth('Synthesis: availability multiplication applied to Workbook Ch. 2 dependency modeling.')),
  card(R1, 'low-traffic', 'Low-traffic SLI problem?', 'Few valid events make the ratio noisy — one failure swings the budget. Use longer windows, aggregate journeys, or synthetic checks, and say so in the SLO doc.', workbookRef('Ch. 5, Low-Traffic Services and Error Budget Alerting')),
  card(R1, 'exclusions', 'What must an SLO document define besides the target?', 'Valid events, exclusions (client errors, maintenance, synthetics), measurement point, window, dependency assumptions, and the budget policy — or every incident becomes a definitional argument.', workbookRef('Appendix A, Example SLO Document')),
  // R2
  card(R2, 'symptoms', 'Page on symptoms or causes?', 'Symptoms: user pain or fast error-budget burn. Causes (CPU, disk) go to dashboards/tickets unless they reliably predict user pain.', sreRef('Ch. 10, Practical Alerting')),
  card(R2, 'causes', 'Where do cause-based signals belong?', 'Dashboards, tickets, and capacity reviews — they explain incidents; they should rarely wake anyone by themselves.', sreRef('Ch. 6, Monitoring Distributed Systems')),
  card(R2, 'alert-quality', 'Four dimensions of alert quality?', 'Precision (pages that were real), recall (real incidents that paged), detection time, reset time. Tuning trades them explicitly.', workbookRef('Ch. 5, Alerting Considerations')),
  card(R2, 'golden-signals', 'The four golden signals?', 'Latency, traffic, errors, saturation. Saturation — how full the constrained resource is — is most often missing and predicts latency collapse.', sreRef('Ch. 6, The Four Golden Signals')),
  card(R2, 'cardinality', 'What is cardinality, and where do high-cardinality fields belong?', 'Distinct values a field takes (user/request IDs). Metrics pay per series, so high-cardinality fields belong in events/traces; metrics stay low-cardinality for alerting.', observabilityRef('Ch. 6, high-cardinality data')),
  card(R2, 'wide-events', 'What is a wide structured event?', 'One event per request/unit of work with many fields (user, version, region, flags, timings), sliceable by any dimension after the fact — unlike pre-aggregated metrics.', observabilityRef('Ch. 5-6, structured events')),
  card(R2, 'structured', 'Why structured events over log lines?', 'Consistent fields are queryable and sliceable at scale; unstructured logs force grep archaeology and cannot aggregate by dimension.', observabilityRef('Ch. 5, structured events')),
  card(R2, 'sampling', 'Head-based vs tail-based sampling?', 'Head decides before knowing if a trace matters; tail keeps errors/slow traces preferentially at higher pipeline cost. Sampled-away failures are invisible.', observabilityRef('Ch. 8, sampling')),
  card(R2, 'traces', 'What do traces add over events/metrics?', 'Spans connected by propagated context across services; an exemplar trace turns an aggregate anomaly into one concrete slow request readable end to end.', observabilityRef('Ch. 7-8, tracing and exemplars')),
  card(R2, 'unknown-unknowns', 'Unknown-unknowns vs known failure modes?', 'Dashboards confirm anticipated failures; observability (sliceable high-cardinality events) debugs novel failures you did not think to panel.', observabilityRef('Ch. 1-2, observability and unknown-unknowns')),
  card(R2, 'actionable', 'Minimum bar for a page?', 'Actionable, owned, runbook/dashboard-linked. “Watch it” pages train oncalls to ignore pages.', sreRef('Ch. 10, Practical Alerting')),
  card(R2, 'debug-path', 'A working debugging path from a burn alert?', 'Symptom alert → slice events by dimension (version/region/tenant/dependency) until the bad slice isolates → read exemplar traces from that slice.', synth('Synthesis: Workbook Ch. 5 alerting + Observability Engineering slicing workflow.')),
  card(R2, 'telemetry-cost', 'Telemetry cost budget?', 'Ingest, cardinality, and retention are priced; what to emit/sample/aggregate/expire is an engineering trade-off, not a free default.', observabilityRef('Ch. 10-11, telemetry cost')),
  card(R2, 'provenance', 'Provenance caveat for Observability Engineering?', 'Vendor-adjacent: authors from Honeycomb, and high-cardinality event stores are what they sell. Pair with SRE/Workbook symptom-alerting discipline; claims may be right and still product-shaped.', synth('Synthesis: roadmap pairing rule for vendor-adjacent sources.')),
  // R3
  card(R3, 'load-params', 'What are load parameters?', 'The few numbers driving resource demand: request rates by type, read/write ratio, payload size, fan-out, cache hit rate. No named parameters, no model.', ddiaRef('Ch. 1, Describing Load')),
  card(R3, 'percentiles', 'Why percentiles, not average latency?', 'Averages hide the tail; the tail holds your most active users. Report p50/p95/p99.', ddiaRef('Ch. 1, Describing Performance')),
  card(R3, 'tail-fanout', 'Tail amplification under fan-out?', '100 backend calls at p99=1s each means most page loads hit a 1s+ call. Per-call percentiles must be far stricter than the user-facing target.', ddiaRef('Ch. 1, tail latency amplification')),
  card(R3, 'utilization-knee', 'Utilization vs latency relationship?', 'Nonlinear: near saturation queueing delay explodes, so the last utilization points cost multiples of latency. Headroom is a latency policy.', greggRef('Ch. 2, utilization and queueing')),
  card(R3, 'headroom', 'What does headroom buy?', 'Latency stability before the queueing knee, plus absorption of spikes and failures. Priced against outage cost/SLO budget, not a universal utilization target.', capacityRef('Headroom and cost trade-offs')),
  card(R3, 'littles-law', 'Little’s Law and a sizing example?', 'L = λ × W. At 2,000 req/s and 50 ms mean service time, ~100 requests in flight — size pools from arithmetic.', synth('Synthesis: Little’s Law arithmetic; queueing background Gregg Ch. 2.')),
  card(R3, 'forecast', 'What goes into a capacity forecast?', 'Trend + seasonality + known events (launches, migrations), stated as ranges with assumptions and trigger points — not a point estimate.', capacityRef('Forecasting demand')),
  card(R3, 'sensitivity', 'Sensitivity analysis in capacity planning?', 'Which resource binds first at 2×/10×, and how wrong the forecast can be before the SLO breaks. The binding resource is rarely the intuitive one.', capacityRef('Capacity models and sensitivity')),
  card(R3, 'quotas', 'Why are quotas a capacity topic?', 'Quotas/limits fail closed during scale-out in incidents. Inventory them, monitor headroom, request increases before need.', awsReliabilityRef('Reliability Pillar: service quotas')),
  card(R3, 'failure-capacity', 'Failure capacity / N+1?', 'Plan utilization for losing a replica set or AZ: if survivors pass the latency knee, steady-state headroom was illusory.', awsReliabilityRef('Reliability Pillar: failure management')),
  card(R3, 'static-stability', 'Static stability?', 'Serving continues at last known good capacity when control planes/scaling fail, instead of depending on just-in-time provisioning mid-incident.', awsReliabilityRef('Reliability Pillar: static stability')),
  card(R3, 'model-vs-test', 'Model vs load test?', 'Model predicts untested scale and names the binding resource; test validates per-unit costs. Each checks the other; neither alone suffices.', capacityRef('Measuring and modeling capacity')),
  card(R3, 'headroom-cost', 'How to price headroom?', 'Continuous cost of idle capacity vs expected outage/SLO-budget cost it prevents, with failure capacity included — explicitly, per service tier.', capacityRef('Cost of capacity vs cost of failure')),
  // R4
  card(R4, 'test-mix', 'What makes a load test honest?', 'Production-like mix, payloads, data distribution (hot keys, cache hit rates), and dependency behavior. Otherwise it measures a system you do not run.', greggRef('Ch. 2, workload characterization')),
  card(R4, 'soak', 'Ramp vs steady-state vs soak?', 'Ramp finds the knee; steady state measures sustainable throughput at target latency; soak exposes leaks/slow exhaustion short tests miss.', synth('Synthesis: load-test phase design, Workbook Ch. 11.')),
  card(R4, 'coordinated-omission', 'Coordinated omission?', 'Closed-loop generators stop sending during stalls, so measured latency excludes the stall. Open-loop fixed-rate sending exposes queueing.', synth('Synthesis: load-testing measurement methodology; Gregg Ch. 2.')),
  card(R4, 'knee', 'The knee?', 'Throughput plateaus while latency/queue depth explode. Past the knee: no more completed work, only delay. Operate before it with named headroom.', greggRef('Ch. 2, saturation and queueing')),
  card(R4, 'degradation', 'Graceful degradation?', 'Pre-decided shedding of optional features/freshness/expensive queries so core journeys keep SLO — designed, not improvised by timeouts.', workbookRef('Ch. 17, Identifying and Recovering from Overload')),
  card(R4, 'shedding', 'Load shedding?', 'Fast rejection of excess work at the edge by priority class, before it consumes downstream resources. Cheap 503 for low priority protects high priority.', nygardRef('Ch. 5, Shed Load')),
  card(R4, 'retry-amplification', 'Retry amplification arithmetic?', 'Retries multiply across layers: up to 3 attempts total at each of 3 layers turns 1 request into up to 3³ = 27 attempts (3 retries plus the initial attempt per layer would be 4³ = 64) — during the outage that can least afford it.', synth('Synthesis: retry multiplication arithmetic, Workbook Ch. 17.')),
  card(R4, 'retry-budget', 'Retry controls?', 'Retry at one layer, capped budgets (fraction of requests), exponential backoff with jitter, deadlines, idempotency keys for non-idempotent ops.', workbookRef('Ch. 17, retries')),
  card(R4, 'metastable', 'Metastable failure?', 'Overload persists after the trigger ends — retry storms, backlogs, stampedes sustain it. Recovery may need shedding/draining, not just fixing the cause.', workbookRef('Ch. 17, overload recovery')),
  card(R4, 'bounded-queues', 'Queue and deadline rules under overload?', 'Bounded queues, propagated deadlines, drop work that will miss its deadline before it consumes capacity. Unbounded queues = unbounded latency.', nygardRef('Ch. 5, Create Back Pressure')),
  card(R4, 'use-method', 'USE method?', 'For every resource check Utilization, Saturation, Errors — systematic bottleneck hunting instead of tuning the expected resource.', greggRef('Ch. 2, USE Method')),
  card(R4, 'test-safety', 'Production load test safety?', 'Owners, abort criteria tied to SLO burn, stakeholder notice, kill switch. It is a controlled incident, rehearsed like one.', workbookRef('Ch. 11, Managing Load')),
]

export const QUIZ_A: QuizQuestion[] = [
  // R1
  quiz(R1, 'q-server-uptime', 'A service reports 99.99% “uptime” (process running) while 2% of checkout attempts fail on a bad deploy. What is wrong with the SLI?', ['It needs a tighter target, since 99.99% uptime leaves too much room for failures', 'It measures whether the process is running, not whether the user’s checkout actually succeeds', 'It averages over too long a window, which smooths the bad deploy out of the reported number', 'It should be probed from more locations, so that regional process outages are counted too'], 1, 'SLIs count good events from the user’s perspective: good events must be user-visible successes. Process uptime measures component health and hides exactly the failures users feel; the journey success ratio is the SLI.', workbookRef('Ch. 2, What to Measure')),
  quiz(R1, 'q-sla', 'Your contract promises 99.9% with credits. Where should the internal SLO sit?', ['Exactly at 99.9%, so engineering and the contract share one number', 'Stricter than 99.9%, so the budget runs out before credits are owed', 'Slightly looser than 99.9%, so releases are not frozen for misses that cost only small credits', 'At 100%, so that any failure at all is treated as a contract risk'], 1, 'With the SLO stricter than the SLA, budget exhaustion triggers release freezes and reliability work while there is still contractual headroom, so the error budget governs engineering decisions first.', sreRef('Ch. 4, SLAs vs SLOs')),
  quiz(R1, 'q-budget-math', 'SLO 99.9% over rolling 30 days, 10M valid requests/day. Roughly how many bad requests does the monthly budget allow?', ['30,000', '300,000', '3,000,000', '43,000'], 1, '30 days × 10M = 300M valid; 0.1% bad = 300,000. (43 is the full-outage minutes equivalent, a different unit.)', synth('Synthesis: error-budget arithmetic, SRE Ch. 3.')),
  quiz(R1, 'q-100', 'Why not target 100% reliability for a consumer API?', ['Contracts cap liability at the SLA figure, so anything above it earns nothing', 'Users cannot perceive it, dependencies cap it, and the last nines cost too much', 'Monitoring samples requests, so a true 100% could never be verified or targeted', 'Burn-rate alerts divide by the error budget, so a zero budget only disables paging'], 1, 'Embracing risk: users cannot distinguish very high reliability from perfect, dependencies cap what can be delivered, and the last nines cost disproportionate velocity and money. The error budget exists to be spent.', sreRef('Ch. 3, Embracing Risk')),
  quiz(R1, 'q-burn', 'Burn rate is 4× on a 30-day window. If sustained, when does the budget exhaust, and what alert class fits?', ['In 7.5 days; a slow-burn ticket rather than a 3 a.m. page on its own', 'In 4 days; an immediate page, since the multiplier gives the days left', 'In 120 days; no alert, since the budget outlasts the window several times over', 'In 26 days; no alert, as only burn above 1 drains the budget'], 0, 'Exhaustion time = window / burn = 30/4 = 7.5 days. That is a ticket/slow-burn response unless short windows show acceleration.', workbookRef('Ch. 5, Alert on Burn Rate')),
  quiz(R1, 'q-single-window', 'An alert pages whenever 5-minute error rate exceeds the SLO threshold. Main defect?', ['It is too insensitive to sharp outages, which a 5-minute average smooths away entirely', 'It pages on brief blips that have already recovered, yet can miss a slow leak that drains the budget', 'It evaluates too often, so one long incident is counted against the budget many times over', 'It watches errors rather than CPU, so it fires only after the cause has done its damage'], 1, 'A single short window has poor precision and no leak detection: it pages for already-recovered blips and misses slow leaks. Multiwindow, multi-burn-rate alerting pairs a fast page with a slow ticket, using confirmation windows.', workbookRef('Ch. 5, Multiwindow, Multi-Burn-Rate Alerts')),
  quiz(R1, 'q-policy', 'Error budget is exhausted mid-quarter. Under a standard budget policy, what happens?', ['Releases continue, and the overspend is deducted from next quarter’s budget', 'Feature releases freeze and reliability work takes priority until the SLI recovers', 'The SLO is relaxed to the achieved level so that the remaining quarter starts with budget', 'Releases continue, but each one now needs a second oncall engineer watching its rollout'], 1, 'The policy pre-decides the consequence so it is not negotiated during an incident: risky change freezes and reliability work takes priority until the SLI recovers.', workbookRef('Appendix B, Example Error Budget Policy')),
  quiz(R1, 'q-starter', 'A team with no SLO history proposes 99.99% “to be serious”. Best response?', ['Accept it, as strict targets expose weakness early', 'Measure the SLI, then start near current performance', 'Adopt the figure that a comparable competitor publishes in its SLA, as users expect that level', 'Defer any SLO until traffic is high enough for the ratio to be statistically stable'], 1, 'Aspirational SLOs stay permanently exhausted and get ignored. Starter SLOs come from measured history, then tighten by stakeholder agreement.', workbookRef('Ch. 2, Starter SLOs')),
  quiz(R1, 'q-dependency', 'Your journey serially depends on three services each at 99.9%, assuming their failures are independent. A 99.95% journey SLO is…', ['Achievable: the weakest link is 99.9%', 'Unachievable: the serial ceiling is about 99.7%', 'Achievable, since averaging three independent services smooths their failures to above 99.95%', 'Unachievable over 30 days, but achievable if the window is stretched to a full quarter'], 1, 'For serial dependencies with independent failures, availabilities multiply: 0.999³ ≈ 0.997, before your own failures. Promise below that ceiling or remove serial dependencies.', synth('Synthesis: availability multiplication, Workbook Ch. 2 dependencies.')),
  quiz(R1, 'q-exclusion', 'During an incident, teams argue whether client-error 4xx count against the SLO. Root cause?', ['The burn-rate threshold was set too low, so client errors were enough to trip the page', 'The SLO document never defined which events are valid and which are excluded', 'The rolling window was too short to dilute the client errors into the background rate', 'The SLA and SLO use the same number, so every 4xx carries an immediate credit dispute'], 1, 'Undefined denominators turn incidents into definitional arguments. Valid events and exclusions belong in the SLO document.', workbookRef('Appendix A, Example SLO Document')),
  // R2
  quiz(R2, 'q-cpu-page', 'Which alert should page at 3 a.m.?', ['CPU above 90% on the serving fleet for 10 minutes', 'Error-budget burn at 14.4× over 1h, confirmed over 5m', 'Database disk at 70% full and growing steadily all week', 'A single instance failing its health check and restarting'], 1, 'Page on symptoms/budget burn. CPU/disk are causes for dashboards/tickets unless they reliably predict user pain.', sreRef('Ch. 10, Practical Alerting')),
  quiz(R2, 'q-precision', 'Half of all pages last month required no action. Which alert-quality dimension is failing, and the fix direction?', ['Recall; add alerts so fewer real incidents slip past', 'Precision; tune, demote or delete alerts that need no action', 'Detection time; shorten windows so that pages fire sooner', 'Reset time; auto-resolve pages once the signal recovers'], 1, 'Precision is the fraction of pages that were real. Low precision trains oncalls to ignore pages; fix it by tuning thresholds and windows and by deleting or demoting noise until a page means action.', workbookRef('Ch. 5, Alerting Considerations')),
  quiz(R2, 'q-saturation', 'Latency is fine, errors are zero, but the connection pool queue grows daily. Which golden signal is warning you?', ['Traffic', 'Saturation', 'Latency', 'Errors'], 1, 'Saturation measures how full the constrained resource is; it predicts latency collapse before users feel it.', sreRef('Ch. 6, Four Golden Signals')),
  quiz(R2, 'q-cardinality', 'Why not put user_id as a label on every metric?', ['Privacy rules forbid identifiers in any telemetry, including traces and event stores', 'Each distinct value creates another time series, so cost and cardinality explode', 'Metrics are pre-aggregated, so a user_id label would be silently averaged away at ingest', 'Label values are sampled head-first, so most users would be missing from the data'], 1, 'Metrics pay per time series, so high-cardinality labels explode cost and hurt performance. Slice by user in wide events and traces; keep metrics low-cardinality.', observabilityRef('Ch. 6, high-cardinality data')),
  quiz(R2, 'q-sampling', 'Head-based sampling at 1% keeps almost no error traces from a rare failing tenant. Better approach?', ['Raise head sampling for every tenant until that one is covered', 'Use tail-based sampling that preferentially keeps error and slow traces', 'Sample by trace ID hash so one tenant’s spans stay together', 'Lower head sampling but retain the sampled traces for longer'], 1, 'Tail-based decisions keep the interesting traces at higher pipeline cost. Head sampling decides before the outcome is known and discards rare failures.', observabilityRef('Ch. 8, sampling')),
  quiz(R2, 'q-trace-gap', 'An aggregate shows p99 spiked for one tenant after a deploy. Fastest path to cause?', ['Add per-tenant p99 panels and watch which moves', 'Slice events by tenant and version, then read exemplar traces', 'Profile CPU across the fleet, since a p99 spike after a deploy points to a hot code path', 'Grep each service’s logs for the tenant ID and line the timestamps up by hand'], 1, 'Dimension slicing isolates the bad slice; exemplar traces then show one concrete slow request end to end.', synth('Synthesis: slicing + exemplar debugging workflow.')),
  quiz(R2, 'q-dashboard', 'A novel failure mode is invisible on all dashboards. What capability is missing?', ['More panels, covering each component the failure might plausibly have touched', 'High-cardinality event data that can be sliced to answer questions nobody planned for', 'Longer metric retention, so this week’s graphs can be compared with last year’s', 'Lower alert thresholds, so the anomaly trips a page before anyone needs a graph'], 1, 'Dashboards answer anticipated questions. Observability is the ability to ask arbitrary new questions of high-cardinality production events, including about unknown-unknowns.', observabilityRef('Ch. 1-2, unknown-unknowns')),
  quiz(R2, 'q-fatigue', 'Oncalls routinely acknowledge pages without acting. First fix?', ['Add an escalation step that pages a manager when an ack has no follow-up', 'Audit the alerts, deleting or demoting any that need no action', 'Shorten the ack deadline so each page receives a timely and deliberate look', 'Rotate oncall more often so that nobody has time to become used to the noise'], 1, 'Non-actionable pages train oncalls to ignore pages. Delete or demote them, link runbooks, assign owners, and page on budget burn so that a page means something again.', sreRef('Ch. 10, Practical Alerting')),
  quiz(R2, 'q-cost', 'Telemetry bill tripled after adding per-request wide events with 90-day retention. Sound response?', ['Turn off wide events and rely on low-cardinality metrics plus unstructured logs', 'Set sampling and retention by the value of each signal', 'Head-sample every signal, including alerting metrics and errors, at one low uniform rate', 'Keep everything at 90 days, since unsampled data is what makes debugging possible'], 1, 'Telemetry is a priced budget. Sampling, aggregating and expiring by signal class, while keeping alerting metrics and error exemplars, preserves debuggability where it pays.', observabilityRef('Ch. 10-11, telemetry cost')),
  // R3
  quiz(R3, 'q-params', 'A capacity model inputs only “users”. What is missing?', ['Peak and average user counts, broken down by region and time zone', 'Load parameters such as request mix, payload and fan-out', 'Vendor benchmarks of users per server', 'A linear growth rate to project the user count across quarters'], 1, 'Demand is driven by load parameters, not headcount: request rates by type, read/write ratio, payload size, fan-out and cache hit rate.', ddiaRef('Ch. 1, Describing Load')),
  quiz(R3, 'q-average', 'Mean latency 40 ms, p99 2 s. User experience verdict?', ['Good, since a 40 ms mean shows the 2 s requests are too rare to matter', 'Poor at the tail, which heavy users hit again and again', 'Unknown, as p99 is mostly noise', 'Good, provided the slow 1% are spread evenly across all users'], 1, 'Averages hide tails. The most active users make the most requests and so hit the tail repeatedly; percentiles describe their experience.', ddiaRef('Ch. 1, Describing Performance')),
  quiz(R3, 'q-fanout', 'A page fans out to 100 calls, each p99 = 1 s. Approximate page-level tail?', ['About 1% of page loads are slow, matching each backend', 'Most page loads include at least one call taking 1 s or more', 'Under 0.1% are slow, as fan-out averages the calls out', 'All page loads take 100 s, as the tails of the calls add up'], 1, 'With independent calls, P(no call in its top 1%) ≈ 0.99^100 ≈ 37%, so about 63% of pages wait on a slow call. Tail amplification makes per-call targets far stricter.', synth('Synthesis: fan-out tail arithmetic, DDIA Ch. 1.')),
  quiz(R3, 'q-utilization', 'Raising CPU utilization from 70% to 95% to “save money” will most likely…', ['Cut cost by about a quarter, with latency rising only in proportion', 'Cause queueing delay to climb steeply, so the gain costs multiples of latency', 'Improve p99, because busier cores keep their caches warmer', 'Leave latency flat until the CPU actually reaches 100% busy'], 1, 'Utilization and latency are nonlinearly related near saturation: the last utilization points cost multiples of latency. Headroom is a latency policy.', greggRef('Ch. 2, utilization and queueing')),
  quiz(R3, 'q-littles', 'Arrival rate 500 req/s, mean time in system 200 ms. Mean concurrency?', ['10', '100', '2,500', '0.4'], 1, 'L = λW = 500 × 0.2 = 100 requests in flight.', synth('Synthesis: Little’s Law arithmetic.')),
  quiz(R3, 'q-forecast', 'A forecast says “exactly 3.2× growth by Q4”. Professional objection?', ['Growth is unknowable, so just follow live demand', 'A point estimate hides uncertainty; give ranges and triggers', 'The multiplier should be rounded up to 4× and then provisioned for', 'Forecasts should extrapolate last year’s curve and nothing else'], 1, 'A forecast should state ranges with assumptions, seasonality, known events and trigger points, so capacity decisions can adapt as reality diverges.', capacityRef('Forecasting demand')),
  quiz(R3, 'q-quota', 'During incident scale-out, instances fail to launch: account quota reached. Lesson?', ['Autoscaling was misconfigured, since it should raise quotas as it scales', 'Quotas are capacity ceilings to track and raise ahead of need', 'Larger instance types should be used so that account quotas never apply', 'Quota increases should be requested by the runbook once an incident starts'], 1, 'Quotas fail closed at the worst moment. Inventory them, monitor headroom against them, and request increases before need.', awsReliabilityRef('Reliability Pillar: service quotas')),
  quiz(R3, 'q-az-loss', 'Steady-state utilization 60% across 3 AZs. One AZ drains. Survivor utilization ≈?', ['60%', '90%', '80%', '180%'], 1, 'Load redistributes over two thirds of the capacity: 60% × 3/2 = 90%, past the latency knee for many services. Failure capacity must be planned, not discovered.', synth('Synthesis: AZ-loss utilization arithmetic.')),
  quiz(R3, 'q-headroom-cost', 'How should headroom size be decided?', ['Apply the industry-standard 50% utilization target to every tier', 'Weigh idle cost against the outage cost it prevents, per tier', 'Keep it near zero and rely on autoscaling', 'Size it to the highest peak ever seen, whatever each tier is worth'], 1, 'Headroom is an economic decision with a reliability payoff: price it against outage and SLO-budget cost, include failure capacity, and state it explicitly per service tier.', capacityRef('Cost of capacity vs cost of failure')),
  // R4
  quiz(R4, 'q-mix', 'Load test passes at 2× peak with uniform keys and warm cache; production melts at 1.2×. Likely test defect?', ['The load was pushed too far, so the test hit limits production never would', 'The workload did not resemble real keys and cache behavior', 'The test ran too briefly, so memory leaks built up only during the test run', 'The generator was open-loop, which overstates how much queueing users see'], 1, 'Uniform keys and a warm cache measure a system you do not run. Workload characterization, covering mix, data distribution, cache behavior and dependencies, is what makes a test meaningful.', greggRef('Ch. 2, workload characterization')),
  quiz(R4, 'q-omission', 'Closed-loop test reports p99 100 ms during a 5 s stall. Why is it lying?', ['Clock skew between generator and server cancels out the stalled interval', 'The generator stopped sending during the stall, so queued latency was never sampled', 'A p99 by definition discards any pause longer than the reporting interval', 'Server-side timers pause during stalls, so the delay is never recorded'], 1, 'This is coordinated omission: fixed virtual users wait politely, so the queued latency is never sampled. Open-loop fixed-rate load exposes the queue users would feel.', synth('Synthesis: coordinated omission, load-testing methodology.')),
  quiz(R4, 'q-knee', 'Beyond the knee, adding offered load produces…', ['Proportionally more throughput until errors start', 'Flat throughput with rapidly growing latency and queues', 'Higher throughput, since longer queues allow larger batches', 'Flat latency, since the excess requests are simply ignored'], 1, 'Past saturation, extra load becomes queueing delay and timeouts rather than completed work. Operate before the knee.', greggRef('Ch. 2, saturation')),
  quiz(R4, 'q-degrade', 'Under overload, which response protects core journeys best?', ['Retry failed calls aggressively so that core requests eventually get through', 'Drop optional features and freshness first, following a plan made in advance', 'Queue every request without limit so that no user is ever turned away', 'Let timeouts decide which requests fail, since they act without human input'], 1, 'Degradation designed in advance sheds optional work, freshness and expensive queries first, serving partial or stale results where safe. Improvised degradation via timeouts sheds at random.', workbookRef('Ch. 17, overload')),
  quiz(R4, 'q-shed-where', 'Where should load shedding happen?', ['At the database, which is best placed to judge real saturation', 'At the edge, by priority, before downstream work is done', 'At the last service in the chain, after priority is fully known', 'In first-in order at each queue, so that every class waits alike'], 1, 'Fast, cheap rejection at the edge protects admitted high-priority work; late rejection wastes the capacity it meant to save.', nygardRef('Ch. 5, Shed Load')),
  quiz(R4, 'q-retry-math', 'Three layers each retry up to 3 attempts total. Worst-case backend attempts per user request?', ['3', '9', '27', '81'], 2, 'Retries multiply across layers: 3³ = 27. Budget retries, backoff+jitter, retry at one layer.', synth('Synthesis: retry amplification arithmetic, Workbook Ch. 17.')),
  quiz(R4, 'q-metastable', 'Trigger fixed, but system stays overloaded from retry/backlog traffic. This is…', ['A plain capacity shortfall that needs more instances', 'A metastable failure, sustained by its own recovery traffic', 'A cascading failure that ends once the trigger’s root cause is patched', 'A cold-start effect that clears on its own if traffic is left as is'], 1, 'Self-sustaining overload persists after the trigger ends. Recovery may require shedding load or draining queues to break the feedback loop.', workbookRef('Ch. 17, overload recovery')),
  quiz(R4, 'q-queue', 'Unbounded queue in front of a saturated service converts overload into…', ['Fairness, as every request is served in turn', 'Ever-growing latency and work that misses its deadline', 'Higher throughput, since the service never sits idle for work', 'Backpressure, since callers slow down as the queue gets longer'], 1, 'An unbounded queue gives callers no signal to slow down, and stale work consumes capacity. Bound queues, propagate deadlines and drop stale work early.', nygardRef('Ch. 5, Create Back Pressure')),
  quiz(R4, 'q-use', 'Under load, CPU is 40% but latency explodes. USE method next step?', ['Add CPU, as averages hide busy cores', 'Check each resource for utilization, saturation and errors', 'Profile the hottest code path to cut its CPU time per request', 'Raise client timeouts until the latency graph stops alarming'], 1, 'The binding resource is often not the expected one. USE walks every resource, including pools, locks, disk and network.', greggRef('Ch. 2, USE Method')),
]
