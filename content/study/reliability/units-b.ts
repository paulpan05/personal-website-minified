import type {
  Flashcard,
  QuizQuestion,
  StudyUnit,
} from '@/lib/study/types'
import {
  RELIABILITY_SOURCES,
  b,
  card,
  ddiaRef,
  nygardRef,
  quiz,
  sreRef,
  synth,
  workbookRef,
} from './shared'

/**
 * Reliability units R5-R7 (roadmap Module 4). Coverage checklists:
 *
 * R5 `stability-patterns-release-safety`:
 *  1. Integration points are the top cascade source -> card integration,
 *     quiz q-integration, prompt cascade-audit
 *  2. Timeouts everywhere; deadline budgeting across hops -> cards
 *     timeouts, deadline-budget; quiz q-timeout-math
 *  3. Circuit breakers: fail fast, half-open probes -> card breaker,
 *     quiz q-breaker
 *  4. Bulkheads: pool/tenant isolation -> card bulkhead, quiz q-bulkhead
 *  5. Idempotency keys make retries safe -> card idempotency,
 *     quiz q-idempotency
 *  6. Canarying with automated rollback on SLO burn -> card canary,
 *     quiz q-canary, prompt release-plan
 *  7. Config as failure source: validate, version, gradual rollout
 *     -> cards config-risk, config-rollout; quiz q-config
 *  8. Feature flags: kill switches, flag debt -> card flags, quiz q-flags
 *  9. Fail fast / steady state: no unbounded growth (logs, queues)
 *     -> card steady-state (quiz entailed by R4 q-queue)
 * 10. Cascading failure mechanics: resource exhaustion spreads
 *     -> card cascade, prompt cascade-audit
 *
 * R6 `incident-response-postmortems`:
 *  1. Roles: incident commander, tech lead, comms -> card roles,
 *     quiz q-roles, prompt tabletop
 *  2. Triage: mitigate first, diagnose second -> card mitigate-first,
 *     quiz q-triage
 *  3. Declare early; severity by user impact/budget burn -> card declare,
 *     quiz q-severity
 *  4. Communication cadence: updates even without news -> card comms,
 *     prompt tabletop
 *  5. Blameless postmortems: contributing factors, not root-cause blame
 *     -> cards blameless, contributing; quiz q-root-cause
 *  6. Action items: owned, dated, verifiable, tracked to closure
 *     -> card action-items, quiz q-actions, prompt postmortem
 *  7. Timeline reconstruction from data, not memory -> card timeline
 *     (quiz entailed by q-actions evidence standard)
 *  8. Postmortem review: share lessons, check action completion rates
 *     -> card review, quiz q-review
 *  9. Incident data: MTTR components (detect/respond/mitigate)
 *     -> card mttr, quiz q-mttr
 * 10. Pairs with Leadership L9 (people side) -> orientation in reading
 *
 * R7 `oncall-health-toil`:
 *  1. Toil definition: manual, repetitive, automatable, no enduring value
 *     -> card toil-def, quiz q-toil-def
 *  2. Toil cap (~50% SRE time) protects engineering velocity
 *     -> card toil-cap, quiz q-cap
 *  3. Measure toil and page load; ticket vs page burden -> cards
 *     measure-toil, page-load; quiz q-measure
 *  4. Rotation design: size, follow-the-sun, handoffs, compensation
 *     -> cards rotation-size, handoff; quiz q-rotation
 *  5. Alert fatigue as a health metric -> card fatigue (quiz in R2)
 *  6. Oncall load budget: pages/shift thresholds trigger staffing work
 *     -> card load-budget, quiz q-load-budget, prompt assessment
 *  7. Automation candidates ranked by toil hours saved -> card automate,
 *     prompt assessment
 *  8. Psychological safety / blameless oncall culture -> card safety,
 *     quiz q-safety
 */

const R5 = 'stability-patterns-release-safety'
const R6 = 'incident-response-postmortems'
const R7 = 'oncall-health-toil'

export const UNITS_B: StudyUnit[] = [
  {
    id: R5,
    title: 'Stability patterns and release safety',
    module: 'Operations',
    reading:
      'Nygard, Release It!, 2nd ed., Ch. 4 “Stability Antipatterns” and Ch. 5 “Stability Patterns”; Workbook Ch. 14 “Configuration Design and Best Practices”, Ch. 15 “Configuration Specifics”, Ch. 16 “Canarying Releases”; Kleppmann, DDIA 2e Ch. 2 on fault tolerance. Cross-link: Leadership incident leadership (people side) pairs with R6.',
    hours: 5,
    normalWeek: 5,
    accelerated: true,
    notes: [
      b('Integration points — every synchronous call to another system — are the classic cascade source: a slow dependency ties up your threads/connections until your service fails for reasons that are not yours. Every integration point needs a timeout, a failure mode, and a fallback decision.', nygardRef('Ch. 4, Stability Antipatterns: Integration Points')),
      b('Timeouts are non-negotiable on every remote call and every blocking pool wait; “wait forever” converts a dependency hiccup into total thread exhaustion. Set timeouts from the dependency’s latency distribution, not from hope.', nygardRef('Ch. 5, Stability Patterns: Timeouts')),
      b('Deadlines budget across hops: the user-facing deadline is subdivided so downstream calls get only the remaining time, and work that cannot finish in time is abandoned early instead of consuming capacity to produce a late answer nobody reads.', synth('Synthesis: deadline propagation practice combining Nygard timeouts with Workbook Ch. 17 overload guidance.')),
      b('A circuit breaker counts dependency failures and, past a threshold, fails fast without calling — protecting your resources and giving the dependency room to recover; half-open probes test recovery before full traffic resumes.', nygardRef('Ch. 5, Stability Patterns: Circuit Breaker')),
      b('Bulkheads partition resources — thread pools, connection pools, queues, tenants — so one failing dependency or noisy tenant exhausts only its partition, not the whole service.', nygardRef('Ch. 5, Stability Patterns: Bulkheads')),
      b('Idempotency keys make retries safe: the server deduplicates by key, so a retried payment/order/write executes once. Without idempotency, retry policy is a duplicate-creation policy.', ddiaRef('Ch. 2, fault tolerance and idempotency context')),
      b('Canarying releases to a small slice first, compares SLI/burn against the control, and rolls back automatically on regression — turning release risk into a measured experiment with a pre-committed abort.', workbookRef('Ch. 16, Canarying Releases')),
      b('Configuration is code with worse tooling and production blast radius: a bad config push can take down every replica simultaneously, bypassing canary if it rolls out globally at once. Config changes deserve validation, versioning, gradual rollout, and rollback like code.', workbookRef('Ch. 14, Configuration Design and Best Practices')),
      b('Feature flags decouple deploy from release and act as kill switches during incidents — at the cost of flag debt: stale flags multiply untested code paths, so flags need owners and expiry.', synth('Synthesis: feature-flag practice as release-safety mechanism, Workbook Ch. 16 canarying context.')),
      b('Steady state means nothing grows unboundedly in production: logs rotate, queues bound, caches expire, temp data cleans itself. Systems that need periodic manual cleanup eventually fail by accumulation.', nygardRef('Ch. 5, Stability Patterns: Steady State')),
      b('Cascading failures spread by resource exhaustion: slow dependency → blocked threads → queue growth → timeouts → retries → more load on the failing dependency. Stability patterns each cut one link of that chain.', nygardRef('Ch. 4, Cascading Failures')),
    ],
    tradeoffs: [
      b('Short timeouts fail fast and protect resources but convert slow successes into errors; long timeouts preserve success rate and risk thread exhaustion. The SLO and dependency latency distribution decide.', nygardRef('Ch. 5, Timeouts')),
      b('Circuit breakers protect callers and starve recovering dependencies of the traffic that would prove recovery; half-open probing and gradual ramp are the compromise.', nygardRef('Ch. 5, Circuit Breaker')),
      b('Bulkheads waste idle capacity in quiet partitions to guarantee isolation in bad ones — insurance priced in utilization.', nygardRef('Ch. 5, Bulkheads')),
      b('Canary safety costs release speed and infrastructure (dual versions, comparison metrics); for low-risk changes the full ceremony may cost more than the risk it retires — tier the process by blast radius.', workbookRef('Ch. 16, Canarying Releases')),
    ],
    pitfalls: [
      b('Retries without timeouts, budgets, or idempotency: the standard recipe for turning a dependency outage into your outage plus duplicate writes.', nygardRef('Ch. 4-5, antipatterns and patterns')),
      b('Global config pushes with no validation or staged rollout — the fastest way to fail every replica at once, with no canary to catch it.', workbookRef('Ch. 15, Configuration Specifics')),
      b('Shared thread/connection pools for all dependencies: one slow dependency consumes the pool and starves calls to healthy ones.', nygardRef('Ch. 5, Bulkheads')),
      b('Kill switches and flags that have never been exercised: an untested rollback path is a hypothesis, not a safety mechanism.', synth('Synthesis: untested-recovery pitfall, Workbook Ch. 16 release practice.')),
    ],
    sources: [
      RELIABILITY_SOURCES.releaseIt,
      RELIABILITY_SOURCES.sreWorkbook,
      RELIABILITY_SOURCES.ddia,
    ],
  },
  {
    id: R6,
    title: 'Incident response and postmortems',
    module: 'Operations',
    reading:
      'SRE Ch. 12 “Effective Troubleshooting” and Ch. 15 “Postmortem Culture: Learning from Failure”; Workbook Ch. 9 “Incident Response”, Ch. 10 “Postmortem Culture: Learning from Failure”, Appendix C (postmortem analysis results). Pairs with Leadership L9 incident leadership (people side): build the skill once, cross-link both ways.',
    hours: 5,
    normalWeek: 6,
    accelerated: true,
    notes: [
      b('Incident roles separate concerns: the incident commander owns coordination and decisions, the tech lead owns the technical investigation, communications owns stakeholder updates. One person doing all three is how updates stop and decisions stall.', workbookRef('Ch. 9, Incident Response: roles')),
      b('Mitigate first, diagnose second: rollback, shed load, fail over, or disable the feature to stop user pain, then investigate cause with the pressure off. Root-cause purity during active harm is a luxury users pay for.', workbookRef('Ch. 9, Incident Response')),
      b('Declare incidents early and set severity by user impact and error-budget burn, not by how embarrassed the team feels; late declaration delays help, communication, and the timeline record.', workbookRef('Ch. 9, Incident Response: declaring incidents')),
      b('Stakeholder updates run on a cadence even when there is no news: what is known, user impact, what is being tried, next update time. Silence reads as chaos and generates interrupt-driven status requests.', synth('Synthesis: incident communication cadence, Workbook Ch. 9 practice.')),
      b('Blameless postmortems assume competent people acting reasonably on the information they had; the question is what in the system made the harmful action possible or likely, not who to punish. Blame destroys the reporting the learning depends on.', sreRef('Ch. 15, Postmortem Culture: Learning from Failure')),
      b('Contributing factors replace single root cause: incidents emerge from aligned conditions (deploy + config + capacity + missing alert), and each factor is a place to add defense. “Human error” is a starting point, never a conclusion.', workbookRef('Ch. 10, Postmortem Culture')),
      b('Action items must be owned, dated, and verifiable — “improve monitoring” is a wish; “add burn-rate alert for checkout SLI, owner X, by date Y, verified by game day” is an action. Track completion; unactioned postmortems teach that learning is theater.', workbookRef('Ch. 10, Postmortem Culture: action items')),
      b('Timelines are reconstructed from data — deploys, config pushes, alerts, dashboards, chat logs — not from memory under stress. The timeline is evidence; gaps in it are findings about observability.', workbookRef('Ch. 10, Postmortem Culture')),
      b('Postmortems are reviewed and shared beyond the owning team, and action-item completion is itself measured; Appendix C-style analysis of many postmortems finds systemic patterns no single incident shows.', workbookRef('Appendix C, Results of Postmortem Analysis')),
      b('Response time decomposes: time to detect, time to respond/declare, time to mitigate. Each component has different fixes (alerting, oncall/roles, rollback/degradation), so a single MTTR number hides where to invest.', synth('Synthesis: MTTR decomposition for incident investment decisions.')),
    ],
    tradeoffs: [
      b('Fast mitigation (rollback/failover) vs preserving evidence: mitigation wins while users hurt; capture snapshots/logs cheaply on the way, but never delay relief for forensics on a user-facing incident.', workbookRef('Ch. 9, Incident Response')),
      b('Postmortem depth vs cost: every incident gets a record; only high-impact or high-learning incidents earn the full review ceremony, or the process collapses under its own weight.', sreRef('Ch. 15, Postmortem Culture')),
      b('Blamelessness vs accountability: blameless about honest mistakes, accountable for action-item follow-through and for reckless process violations — confusing the two either way destroys trust.', workbookRef('Ch. 10, Postmortem Culture')),
      b('Declaring early costs coordination overhead for non-incidents; declaring late costs mitigation time. Bias early: standing down is cheap.', workbookRef('Ch. 9, Incident Response')),
    ],
    pitfalls: [
      b('Hero-driven response: one expert silently fixing while nobody coordinates, communicates, or records — fast once, unrepeatable, and a burnout machine.', workbookRef('Ch. 9, Incident Response: roles')),
      b('Postmortem as blame document: named culprit, “be more careful” action item, no systemic change — the same incident recurs with a different name attached.', sreRef('Ch. 15, Postmortem Culture')),
      b('Action items without owners/dates/verification quietly expiring; the next postmortem rediscovers them as contributing factors.', workbookRef('Ch. 10, action items')),
      b('Diagnosing for an hour before mitigating when a rollback was available in minute five.', workbookRef('Ch. 9, Incident Response')),
    ],
    sources: [RELIABILITY_SOURCES.sreBook, RELIABILITY_SOURCES.sreWorkbook],
  },
  {
    id: R7,
    title: 'Oncall health and toil',
    module: 'Operations',
    reading:
      'SRE Ch. 5 “Eliminating Toil” and Ch. 11 “Being On-Call”; Workbook Ch. 6 “Eliminating Toil” and Ch. 8 “On-Call”. Short unit; pairs with R2 alert quality and R6 incident load.',
    hours: 3,
    normalWeek: 7,
    accelerated: false,
    notes: [
      b('Toil is work that is manual, repetitive, automatable, tactical, devoid of enduring value, and scales with service growth. If doing it twice teaches nothing and a script could do it, it is toil — however necessary it feels today.', sreRef('Ch. 5, Eliminating Toil: definition')),
      b('The SRE toil cap — operational work held to about half of time — exists because toil crowds out the engineering that reduces future toil; uncapped, the team becomes a human API for its own service.', sreRef('Ch. 5, Eliminating Toil: the 50% rule')),
      b('Measure toil before arguing about it: ticket categories, page counts, interrupt hours, and manual procedure frequency, sampled honestly. Unmeasured toil is invisible in planning and therefore infinite.', workbookRef('Ch. 6, Eliminating Toil: measuring toil')),
      b('Page load is a health metric: pages per shift, night pages, and actionable fraction predict burnout and attrition better than headcount ratios. A rotation paging nightly is understaffed or under-engineered, whatever the org chart says.', workbookRef('Ch. 8, On-Call: oncall load')),
      b('Rotation design variables: rotation size (too small burns people, too large dilutes expertise), shift length, follow-the-sun handoffs, secondary/backup, and compensation/time-off policy. There is no free configuration, only priced trade-offs.', sreRef('Ch. 11, Being On-Call')),
      b('Handoffs transfer context, not just the pager: active incidents, risky deploys, degraded dependencies, and pending follow-ups, written down. Cold handoffs re-pay diagnosis costs every shift.', workbookRef('Ch. 8, On-Call: handoffs')),
      b('An oncall load budget sets thresholds (e.g. pages/shift, night interrupts) whose breach automatically triggers staffing, alert-reduction, or reliability work — health as a policy trigger, not a vibe.', synth('Synthesis: load-budget policy from Workbook Ch. 8 oncall-load practice.')),
      b('Automation candidates rank by toil hours saved × frequency × error risk, with maintenance cost counted; automating a rare 5-minute task before a daily 2-hour one is résumé-driven engineering.', workbookRef('Ch. 6, Eliminating Toil: automation priorities')),
      b('Psychological safety oncall means paging for help is rewarded, postmortems stay blameless (R6), and nobody is punished for escalating early — fear delays declaration and lengthens incidents.', sreRef('Ch. 11, Being On-Call')),
    ],
    tradeoffs: [
      b('Larger rotations spread pain and dilute per-person incident experience; smaller rotations build expertise and burn people out. Training, shadowing, and game days buy expertise without pain concentration.', sreRef('Ch. 11, Being On-Call')),
      b('Follow-the-sun removes night pages and adds handoff/context costs across time zones; it pays when handoff discipline is strong and incident rate justifies coverage.', workbookRef('Ch. 8, On-Call')),
      b('Automation eliminates toil and creates a new system to maintain; net win when frequency × cost exceeds maintenance, which measurement (not enthusiasm) decides.', workbookRef('Ch. 6, Eliminating Toil')),
      b('Capping toil by refusing operational work protects engineering time and can strand users if the service genuinely needs hands today — the cap forces the staffing/automation conversation, not abandonment.', sreRef('Ch. 5, Eliminating Toil')),
    ],
    pitfalls: [
      b('Celebrating heroics: the 3 a.m. save gets praised, the alert that caused it never gets fixed, and the hero burns out or leaves.', sreRef('Ch. 11, Being On-Call')),
      b('Counting only pages and ignoring ticket/interrupt toil, which quietly consumes the engineering week.', workbookRef('Ch. 6, measuring toil')),
      b('Oncall as dumping ground for unowned work: every unowned alert and manual process routes to the pager until the rotation collapses.', workbookRef('Ch. 8, On-Call')),
      b('No recovery time after brutal shifts: sleep debt compounds into errors, attrition, and worse incidents.', sreRef('Ch. 11, Being On-Call')),
    ],
    sources: [RELIABILITY_SOURCES.sreBook, RELIABILITY_SOURCES.sreWorkbook],
  },
]

export const CARDS_B: Flashcard[] = [
  card(R5, 'integration', 'Why are integration points the top cascade source?', 'A slow dependency ties up your threads/connections until your service fails for reasons not yours. Every integration point needs timeout, failure mode, fallback.', nygardRef('Ch. 4, Integration Points')),
  card(R5, 'timeouts', 'Timeout rule?', 'Every remote call and blocking pool wait gets a timeout set from dependency latency distribution. “Wait forever” converts hiccups into thread exhaustion.', nygardRef('Ch. 5, Timeouts')),
  card(R5, 'deadline-budget', 'Deadline budgeting?', 'User-facing deadline subdivides across hops; downstream gets remaining time only; work that cannot finish is abandoned early.', synth('Synthesis: deadline propagation, Nygard + Workbook Ch. 17.')),
  card(R5, 'breaker', 'Circuit breaker mechanics?', 'Count dependency failures; past threshold fail fast without calling; half-open probes test recovery before full traffic resumes.', nygardRef('Ch. 5, Circuit Breaker')),
  card(R5, 'bulkhead', 'Bulkheads?', 'Partition pools/queues/tenants so one failing dependency or noisy tenant exhausts only its partition. Insurance priced in idle capacity.', nygardRef('Ch. 5, Bulkheads')),
  card(R5, 'idempotency', 'Why idempotency keys?', 'Server deduplicates by key so retried writes/payments execute once. Without them, retry policy = duplicate-creation policy.', ddiaRef('Ch. 2, fault tolerance')),
  card(R5, 'canary', 'Canarying with teeth?', 'Small slice first, compare SLI/burn vs control, automatic rollback on regression — release risk as measured experiment with pre-committed abort.', workbookRef('Ch. 16, Canarying Releases')),
  card(R5, 'config-risk', 'Why is config a top failure source?', 'Production blast radius with worse tooling than code; a global config push can fail every replica at once, bypassing canary.', workbookRef('Ch. 14, Configuration Design')),
  card(R5, 'config-rollout', 'Config change discipline?', 'Validate, version, gradual rollout, rollback — same ceremony as code, tiered by blast radius.', workbookRef('Ch. 15, Configuration Specifics')),
  card(R5, 'flags', 'Feature flags: benefit and debt?', 'Decouple deploy from release; kill switches in incidents. Debt: stale flags multiply untested paths — owners and expiry required.', synth('Synthesis: flag practice, Workbook Ch. 16 context.')),
  card(R5, 'steady-state', 'Steady-state pattern?', 'Nothing grows unboundedly: logs rotate, queues bound, caches expire, cleanup is automatic. Manual-cleanup systems fail by accumulation.', nygardRef('Ch. 5, Steady State')),
  card(R5, 'cascade', 'Cascade mechanics chain?', 'Slow dependency → blocked threads → queue growth → timeouts → retries → more load on the failing dependency. Each stability pattern cuts one link.', nygardRef('Ch. 4, Cascading Failures')),
  card(R6, 'roles', 'Incident roles?', 'Commander owns coordination/decisions, tech lead owns investigation, comms owns stakeholder updates. One person doing all three stalls all three.', workbookRef('Ch. 9, Incident Response: roles')),
  card(R6, 'mitigate-first', 'Mitigate or diagnose first?', 'Mitigate: rollback/shed/fail over/disable to stop user pain, then diagnose under no pressure.', workbookRef('Ch. 9, Incident Response')),
  card(R6, 'declare', 'When to declare, how to severity-rate?', 'Early; severity by user impact and error-budget burn, not embarrassment. Standing down is cheap; late help is not.', workbookRef('Ch. 9, declaring incidents')),
  card(R6, 'comms', 'Stakeholder update cadence?', 'Fixed cadence even without news: knowns, impact, current attempts, next update time. Silence reads as chaos.', synth('Synthesis: incident comms cadence, Workbook Ch. 9.')),
  card(R6, 'blameless', 'Blameless postmortem premise?', 'Competent people acted reasonably on available information; ask what in the system made harm possible/likely. Blame destroys reporting.', sreRef('Ch. 15, Postmortem Culture')),
  card(R6, 'contributing', 'Contributing factors vs root cause?', 'Incidents emerge from aligned conditions; each factor is a defense opportunity. “Human error” starts inquiry, never concludes it.', workbookRef('Ch. 10, Postmortem Culture')),
  card(R6, 'action-items', 'Action item bar?', 'Owned, dated, verifiable, tracked to closure. “Improve monitoring” is a wish; named alert + owner + date + game-day verification is an action.', workbookRef('Ch. 10, action items')),
  card(R6, 'timeline', 'Timeline reconstruction source?', 'Data: deploys, config pushes, alerts, dashboards, chat logs — not stressed memory. Gaps are observability findings.', workbookRef('Ch. 10, Postmortem Culture')),
  card(R6, 'review', 'Postmortem review loop?', 'Share beyond owning team; measure action completion; aggregate analysis finds systemic patterns single incidents hide.', workbookRef('Appendix C, Postmortem Analysis')),
  card(R6, 'mttr', 'Decompose MTTR?', 'Detect, respond/declare, mitigate — different fixes each (alerting; oncall/roles; rollback/degradation). One number hides investment target.', synth('Synthesis: MTTR decomposition.')),
  card(R7, 'toil-def', 'Define toil.', 'Manual, repetitive, automatable, tactical, no enduring value, scales with growth. Doing it twice teaches nothing; a script could do it.', sreRef('Ch. 5, Eliminating Toil')),
  card(R7, 'toil-cap', 'The ~50% toil cap?', 'Operational work capped near half of SRE time, else toil crowds out engineering that reduces future toil — team becomes human API for its service.', sreRef('Ch. 5, the 50% rule')),
  card(R7, 'measure-toil', 'Measuring toil?', 'Ticket categories, page counts, interrupt hours, manual-procedure frequency, sampled honestly. Unmeasured toil is infinite in planning.', workbookRef('Ch. 6, measuring toil')),
  card(R7, 'page-load', 'Page load as health metric?', 'Pages/shift, night pages, actionable fraction predict burnout/attrition. Nightly paging = understaffed or under-engineered.', workbookRef('Ch. 8, oncall load')),
  card(R7, 'rotation-size', 'Rotation size trade-off?', 'Too small burns people; too large dilutes expertise. Shadowing/game days buy expertise without pain concentration.', sreRef('Ch. 11, Being On-Call')),
  card(R7, 'handoff', 'Good handoff transfers what?', 'Context: active incidents, risky deploys, degraded dependencies, pending follow-ups — written. Cold handoffs re-pay diagnosis.', workbookRef('Ch. 8, handoffs')),
  card(R7, 'load-budget', 'Oncall load budget?', 'Thresholds (pages/shift, night interrupts) whose breach triggers staffing/alert/reliability work automatically — policy, not vibes.', synth('Synthesis: load-budget policy, Workbook Ch. 8.')),
  card(R7, 'automate', 'Ranking automation candidates?', 'Toil hours × frequency × error risk, minus maintenance. Daily 2-hour task before rare 5-minute one.', workbookRef('Ch. 6, automation priorities')),
  card(R7, 'safety', 'Psychological safety oncall?', 'Paging for help rewarded, blameless postmortems, no punishment for early escalation. Fear delays declaration, lengthens incidents.', sreRef('Ch. 11, Being On-Call')),
]

export const QUIZ_B: QuizQuestion[] = [
  quiz(R5, 'q-integration', 'Service A is down because dependency B got slow (not down) and A’s threads all blocked waiting. Missing pattern(s)?', ['More replicas of A, so blocked threads are spread across the fleet', 'Timeouts, a breaker and a bulkheaded pool on the calls to B', 'Longer timeouts on calls to B, so that slow requests can still finish', 'Immediate retries to B, so that a slow call is replaced by a fast one'], 1, 'Slow dependencies kill through resource exhaustion. Timeouts bound waiting, bulkheads isolate pools, and circuit breakers fail fast.', nygardRef('Ch. 4-5, integration points and patterns')),
  quiz(R5, 'q-timeout-math', 'User deadline 800 ms; A calls B then C serially. Sound timeout policy?', ['Give B and C 800 ms each, matching what the user will tolerate', 'Pass each hop only the time remaining in the deadline', 'Give B and C a fixed 400 ms each, even if B returns very early', 'Time out only at the edge, not on inner calls'], 1, 'Deadline budgeting propagates the remaining time and abandons work that cannot finish, so that late answers nobody reads do not consume capacity.', synth('Synthesis: deadline propagation arithmetic.')),
  quiz(R5, 'q-breaker', 'Circuit breaker is open and dependency has recovered. How does traffic resume safely?', ['A fixed timer closes it at full traffic', 'Half-open probes succeed, then traffic ramps back up', 'An operator restarts the callers to reset their failure counts', 'Callers keep sending all traffic and close it on the first success'], 1, 'Half-open probing detects recovery promptly without stampeding a dependency that has only just recovered.', nygardRef('Ch. 5, Circuit Breaker')),
  quiz(R5, 'q-bulkhead', 'One tenant’s expensive queries exhaust the shared DB pool, starving all tenants. Pattern?', ['A larger shared pool sized for the worst tenant’s peak', 'Separate, capped connection pool partitions for each tenant', 'A circuit breaker that trips on the database for everyone', 'Retries with backoff for tenants who fail to get a connection'], 1, 'Bulkheads contain exhaustion to the noisy tenant’s partition; a bigger shared pool only delays the same failure.', nygardRef('Ch. 5, Bulkheads')),
  quiz(R5, 'q-idempotency', 'Payment POST times out; client retries; customer charged twice. Missing?', ['A longer client timeout, so the first POST is never retried', 'A server-checked idempotency key on the POST', 'A circuit breaker that stops retries after repeated failures', 'Exponential backoff with jitter between the client’s retries'], 1, 'A timeout does not say whether the write happened. Retrying a non-idempotent operation is safe only when the server deduplicates by idempotency key.', ddiaRef('Ch. 2, fault tolerance')),
  quiz(R5, 'q-canary', 'Canary slice (1% of traffic) shows error burn 20× the control slice for 10 minutes, breaching the pre-committed abort threshold (burn ≥ 14.4× equivalent on the canary slice). Correct automated response?', ['Hold the canary at 1% and wait for a full day of traffic data', 'Roll the canary back automatically, per the pre-set criteria', 'Page oncall and keep the canary serving until someone decides', 'Expand the canary to 10% to firm up the comparison with control'], 1, 'Canarying is an experiment with a pre-committed abort: once the regression against control breaches the agreed threshold, rollback happens without debate.', workbookRef('Ch. 16, Canarying Releases')),
  quiz(R5, 'q-config', 'A config push instantly breaks all replicas; code canary was bypassed. Systemic fix?', ['Freeze configuration changes and bake all settings into the binary', 'Validate, version and gradually roll out config, as with code', 'Require a second engineer’s approval, then push to all replicas', 'Run more replicas so that a bad push leaves some still serving'], 1, 'Config has production blast radius and earns code-grade change discipline, including rollback, tiered by blast radius.', workbookRef('Ch. 14-15, Configuration')),
  quiz(R5, 'q-flags', 'A two-year-old feature flag still gates checkout code paths nobody tests. Risk?', ['Negligible, since a flag left in one position behaves as dead code', 'Untested code paths and unclear behavior if it is flipped', 'Rising request latency, since each old flag adds a remote lookup', 'Loss of canary coverage, since flagged code cannot be canaried'], 1, 'Stale flags are flag debt: they multiply untested configurations. Owners and expiry dates keep flags usable as safety tools.', synth('Synthesis: feature-flag debt applied to release safety; no single vetted source states the expiry rule directly.')),
  quiz(R6, 'q-roles', 'During a major incident the strongest engineer is debugging, deciding, and writing stakeholder updates — updates stopped an hour ago. Fix?', ['Add more engineers so the lead can write sooner', 'Split commander, tech lead and communications roles', 'Pause updates until there is a confirmed root cause worth reporting', 'Have the lead set a timer and alternate between debugging and updates'], 1, 'Role separation keeps coordination, investigation and communication all moving; one person doing all three stalls each of them.', workbookRef('Ch. 9, roles')),
  quiz(R6, 'q-triage', 'Users are down; rollback is available now; root cause unknown. Correct order?', ['Diagnose first, so the rollback does not destroy the evidence', 'Roll back first, then diagnose with the pressure off', 'Fix forward once the cause is found, keeping rollback in reserve', 'Set severity and find an owner for the root cause before acting'], 1, 'Mitigation stops user pain and diagnosis follows. Capture evidence cheaply on the way, but never delay relief for it.', workbookRef('Ch. 9, Incident Response')),
  quiz(R6, 'q-severity', 'Severity should be set primarily by…', ['The number of services and teams involved in the fix', 'The impact on users and the burn of the error budget', 'How hard the suspected root cause is expected to be', 'How long the incident has been running so far'], 1, 'Severity based on impact and burn routes help and communication proportionally, and supports declaring early.', workbookRef('Ch. 9, declaring incidents')),
  quiz(R6, 'q-root-cause', 'Postmortem concludes: “Root cause: engineer error. Action: be more careful.” Defects?', ['It is too brief, and should narrate the engineer’s actions step by step', 'It blames a person and offers no systemic or verifiable fix', 'It omits a named owner, so the engineer cannot be held to being careful', 'It names a root cause before every alternative cause has been ruled out'], 1, 'Blameless analysis looks for contributing factors and systemic defenses instead of a single person’s error, and pairs them with owned, dated, verifiable actions.', sreRef('Ch. 15, Postmortem Culture')),
  quiz(R6, 'q-actions', 'Which action item meets the bar?', ['Improve monitoring and alerting coverage across the checkout path this quarter', 'Add a checkout burn-rate alert, with owner, date and drill', 'All engineers to double-check checkout deploys carefully from now on, effective today', 'SRE team to investigate ways of preventing this whole class of incident'], 1, 'A good action is owned, dated, verifiable (for example by a game day) and tracked. Wishes expire silently and recur as contributing factors.', workbookRef('Ch. 10, action items')),
  quiz(R6, 'q-review', 'Why aggregate many postmortems (Appendix C style)?', ['To rank teams by incident count, so weak ones face more review', 'To find recurring patterns and see whether actions get done', 'To merge similar incidents so fewer postmortems need writing', 'To settle on one common root cause that a single fix can remove'], 1, 'Cross-incident analysis reveals systemic patterns, such as config, capacity and alerting gaps, that single incidents hide, and shows whether learning lands.', workbookRef('Appendix C, Postmortem Analysis')),
  quiz(R6, 'q-mttr', 'MTTR is dominated by 50 minutes before anyone declared the incident. Investment target?', ['Faster rollback tooling, since MTTR measures time to restore', 'Detection and response: alerting, declaration norms and roles', 'Deeper postmortems, to shorten the root-cause diagnosis phase', 'Spare capacity, to absorb failures without anyone responding'], 1, 'Decomposing MTTR points at the slow component: here it is detection and response, not mitigation.', synth('Synthesis: MTTR decomposition.')),
  quiz(R7, 'q-toil-def', 'Which is toil by the SRE definition?', ['Designing a new alerting system to replace a noisy one', 'Restarting a leaking service by runbook every morning', 'Writing the postmortem for a novel and confusing outage', 'Building a capacity model ahead of a major product launch'], 1, 'Toil is manual, repetitive, automatable, without enduring value and scaling with growth. The other activities are engineering or learning work.', sreRef('Ch. 5, Eliminating Toil')),
  quiz(R7, 'q-cap', 'Why cap toil near 50% of SRE time?', ['Toil is low-value, so it should be handed to more junior staff', 'So toil cannot crowd out the engineering that reduces it', 'So that half of each week stays free to absorb incident spikes', 'Longer stretches of operational work breach oncall pay rules'], 1, 'Uncapped, operational load consumes the team, which becomes a human API for its service. The cap forces staffing, automation and reliability conversations early.', sreRef('Ch. 5, the 50% rule')),
  quiz(R7, 'q-measure', 'Team claims toil is “fine” but ships no reliability work. First step?', ['Hire another engineer so reliability work has a clear owner', 'Measure tickets, pages, interrupts and manual procedures', 'Automate whichever task the team complained about last', 'Reserve a fixed week each month and see what gets shipped'], 1, 'Unmeasured toil is invisible in planning and therefore infinite. Measure before arguing about it or choosing a remedy.', workbookRef('Ch. 6, measuring toil')),
  quiz(R7, 'q-rotation', 'Three-person rotation, nightly pages, two resignations. Diagnosis?', ['The engineers lack experience, so more training will settle it', 'The rotation is too small or too noisy, or both', 'Shifts are too short, so handoffs are causing most of the pages', 'Pay is too low, and a raise would fix it'], 1, 'Page load and rotation size are health variables with priced trade-offs. Nightly paging is a system signal calling for staffing, alert reduction and reliability work.', workbookRef('Ch. 8, oncall load')),
  quiz(R7, 'q-load-budget', 'Pages/shift breach the agreed threshold for a month. Load-budget policy response?', ['Ask the rotation to absorb it until the quarter’s planning round', 'Start the agreed staffing, alert or reliability work', 'Raise the threshold to match the load the service now produces', 'Shorten shifts so each engineer sees fewer pages in any one stint'], 1, 'A load budget makes a breach automatically trigger the work, forcing the conversation with data before burnout does.', synth('Synthesis: oncall load budget policy.')),
  quiz(R7, 'q-safety', 'Engineers delay declaring incidents fearing blame. Cost and fix?', ['Little cost, since fewer declarations means less coordination overhead', 'Longer incidents; reward early escalation without blame', 'Longer incidents; penalize anyone who is found to have declared late', 'Missed incidents; require every alert to be declared at top severity'], 1, 'Fear delays help, so psychological safety affects incident duration. Blameless culture, rewarded escalation and clear roles are the fix.', sreRef('Ch. 11, Being On-Call')),
]
