/**
 * Reliability rubric judging content for the PRACTICE prompts in
 * content.ts. Rubrics judge artifact properties and quantitative
 * correctness (budget/burn arithmetic, capacity sizing, unit
 * economics) — never agreement with the model answer's specific
 * choice where a defensible alternative exists. Scenario figures
 * are hypothetical exercise assumptions, labeled as such; model
 * answers show arithmetic so self-judging can check numbers, not
 * just vibes. R1/R3/R9 criteria carry the math explicitly.
 */

import type { PromptRubric, RubricCriterion } from '@/lib/study/types'
import { RELIABILITY_SOURCES } from './content'

const c = (
  id: string,
  section: string,
  points: number,
  criterion: string,
  guidance: string,
): RubricCriterion => ({ id, section, criterion, points, guidance })

export const RELIABILITY_RUBRICS: PromptRubric[] = [
  {
    promptId: 'reliability-slo-proposal',
    totalPoints: 100,
    criteria: [
      c('rsp-sli', 'sli-definition', 15, 'SLIs defined from user journey with good/valid events, exclusions, measurement point', 'Strong: checkout success ratio (and latency SLI if proposed) with client-error exclusion, synthetic exclusion, server-or-client measurement justified. Weak: uptime/CPU metrics, undefined denominator.'),
      c('rsp-target', 'target-window', 20, 'Target/window justified from 99.92% baseline and dependency ceiling', 'Strong: ceiling arithmetic shown (0.9995 × 0.999 ≈ 99.85% under an independence assumption, before own failures), the 99.92% measured baseline reconciled with that product (contractual vs measured figures, correlated failures, or dependencies not synchronous on every journey), and target at/below achievable level with window stated. Weak: 99.99% aspiration ignoring dependencies/baseline, or treating the product as an unconditional ceiling. Note: a target above the independence-product scores only if the reconciliation or dependency removal/caching changes the math explicitly.'),
      c('rsp-math', 'budget-math', 25, 'Budget arithmetic correct in events and minutes, burn examples shown', 'Strong: for 99.9%/30d at 2M/day: 60M valid, 60,000 bad-event budget, ≈43 full-outage minutes; burn example (e.g. 0.5% errors = 5× burn, exhausts in 6 days). Equivalent correct arithmetic for a different defended target scores full. Weak: unit confusion, no arithmetic.'),
      c('rsp-alert', 'alerting', 15, 'Multiwindow burn alerting: fast page, slow ticket', 'Strong: fast burn confirmed in two windows pages, slow burn tickets, thresholds tied to budget fraction. Weak: single-window threshold or cause-based pages.'),
      c('rsp-policy', 'policy', 25, 'Budget policy pre-decides consequences at thresholds', 'Strong: 50%/100% actions (reliability prioritization, release freeze scope, exception process, review cadence, stakeholder agreement). Weak: advisory budget with no consequences.'),
    ],
    modelAnswer: {
      'sli-definition': 'Journey: complete checkout. Availability SLI = successful checkout attempts (order confirmed or clean business decline) / valid attempts (well-formed, authenticated; exclude client validation errors and synthetic probes), measured server-side at API edge with client telemetry cross-check. Latency SLI = attempts completing < 1s / valid attempts.',
      'target-window': 'Baseline 99.92% measured over 60 days. Serial dependency product, assuming independent failures: payments 99.95% × inventory 99.9% ≈ 99.85% before our own failures. Measured 99.92% sits above that product, so at least one input is not what the multiplication assumes: the payments figure is contractual (a floor with credits, not measured performance), failures may be correlated, or inventory may not be synchronous on every checkout. Reconcile before promising: instrument per-dependency success on the journey for one window. Starter SLO: 99.9% availability over rolling 30 days is credible only if measured dependency success confirms the baseline; otherwise start at 99.85% and tighten after inventory decoupling or caching, by stakeholder agreement. The product is a planning estimate under independence, not a hard ceiling.',
      'budget-math': 'At 99.85%: allowed bad fraction 0.15%. Valid events/month = 2M × 30 = 60M; budget = 90,000 bad events; full-outage equivalent = 0.0015 × 43,200 min ≈ 65 minutes. Burn example: error rate 0.75% is 5× the 0.15% allowance → burn 5, exhausts 30-day budget in 6 days sustained. At the future 99.9%: 60,000 events, ≈43 minutes.',
      'alerting': 'Workbook Table 5-8 tiers: page at burn ≥14.4× over 1h confirmed over 5m (≈2% of monthly budget in an hour); page at burn ≥6× over 6h confirmed over 30m (≈5% in six hours); ticket at burn ≥1× over 3 days confirmed over 6h (≈10% in three days, for slow leaks). Alerts link to SLO dashboard and runbook.',
      'policy': 'Budget >50% remaining: normal launches. 25–50%: reliability review of risky launches, canary mandatory. <25% or exhausted: feature releases freeze (security fixes excepted), reliability work takes priority, exception requires product+eng leadership sign-off recorded in the SLO doc. Reviewed monthly with product/support; target changes only by agreement, never retroactively.',
    },
    sources: [RELIABILITY_SOURCES.sreBook, RELIABILITY_SOURCES.sreWorkbook],
  },
  {
    promptId: 'reliability-burn-rate-math',
    totalPoints: 100,
    criteria: [
      c('rbm-budget', 'budget', 20, '(a) Monthly budget: 150,000 bad events; ≈43 outage minutes', '5M/day × 30 = 150M valid; 0.1% = 150,000. Minutes: 0.001 × 43,200 = 43.2. Full marks only with arithmetic and units.'),
      c('rbm-burn', 'burn', 20, '(b) Burn 8×, exhaustion in 3.75 days', 'Allowed 0.1%; 0.8/0.1 = 8×; 30/8 = 3.75 days sustained.'),
      c('rbm-outage', 'outage', 20, '(c) 45-min full outage ≈104% of monthly budget at uniform traffic', '45/43.2 ≈ 1.04 budgets. Peak-traffic caveat: event-ratio budget consumption scales with traffic during outage; at 2× average traffic, ≈208%.'),
      c('rbm-tightened', 'tightened', 20, '(d) 99.95%: budget halves to 75,000 events / 21.6 min; same outage ≈208% of budget', 'Tightening by 0.05 points halves allowance; implication for alerting/policy stated.'),
      c('rbm-thresholds', 'thresholds', 20, '(e) Page/ticket burn thresholds with windows and precision/recall justification', 'Strong: multiwindow fast page + slow ticket, budget-fraction reasoning. Weak: single threshold, no windows.'),
    ],
    modelAnswer: {
      budget: '(a) Valid/month = 5,000,000 × 30 = 150,000,000. Budget = 0.1% × 150M = 150,000 bad events. Full-outage equivalent = 0.001 × 30 × 24 × 60 = 43.2 minutes.',
      burn: '(b) Allowed error rate 0.1%; current 0.8% ⇒ burn = 0.8/0.1 = 8×. Sustained exhaustion: 30 days / 8 = 3.75 days.',
      outage: '(c) At uniform traffic, 45 min full outage consumes 45/43.2 ≈ 104% of the monthly budget — the month is blown by one incident. At peak traffic 2× average, event-ratio consumption ≈208%; time-based accounting would still say 104%, which is why the SLI type must be stated.',
      tightened: '(d) 99.95% ⇒ allowance 0.05%: budget = 75,000 bad events, 21.6 outage-minutes. Same 45-min outage ≈208% of budget. Halving the allowance doubles incident budget impact; alert thresholds and policy must be re-derived, not inherited.',
      thresholds: '(e) Workbook Table 5-8: page at burn ≥14.4× (1h + 5m confirmation, ~2% budget/hour) and ≥6× (6h + 30m, ~5%/6h); ticket at ≥1× (3d + 6h, ~10%/3d) for leaks. Fast pairs buy detection with precision; the slow ticket buys recall on leaks without night pages.',
    },
    sources: [RELIABILITY_SOURCES.sreWorkbook],
  },
  {
    promptId: 'reliability-debug-scenario',
    totalPoints: 100,
    criteria: [
      c('rds-slices', 'slices', 35, 'Slicing path tests hypotheses in a discriminating order', 'Strong: version (deploy 35m ago) first, then region/tenant/payment-method/dependency timings, each outcome mapped to next step. Weak: random dashboard tour.'),
      c('rds-mitigation', 'mitigation-decision', 25, 'Rollback vs diagnose decision with budget reasoning', 'Strong: explicit trigger (burn rate, slice isolation to new version) and timebox; mitigation not delayed for full diagnosis. Weak: diagnose indefinitely or rollback blindly with no criteria.'),
      c('rds-exemplars', 'exemplars', 20, 'Exemplar traces from the bad slice, expectations stated', 'Strong: error/slow exemplars filtered to isolated slice; what span pattern would confirm/refute. Weak: aggregate metrics only.'),
      c('rds-improvement', 'improvement', 20, 'Alert/runbook improvement earned by the incident', 'Strong: specific precision/recall, slicing dashboard, or runbook step with owner. Weak: “monitor more”.'),
    ],
    modelAnswer: {
      slices: 'First slice by version: if errors concentrate in the deploy from 35m ago, hypothesis is regression — rollback candidate. If uniform across versions, slice by region (provider says green, verify), then payment method and dependency timings (payments vs inventory latency/error fields in wide events), then tenant tier. Each cut either isolates a bad slice or eliminates a class.',
      'mitigation-decision': 'Timebox diagnosis to ~15 minutes at current burn; if version slice isolates or burn accelerates, roll back deploy first and diagnose after — budget math: at 0.9% errors vs a 0.1% allowance, burn ≈9×, so each hour at this rate consumes 9/720 ≈ 1.25% of a 30-day budget — a 15-minute diagnosis box costs ~0.3%, an hour of drift costs four times that. Commander decides; comms updates on cadence.',
      exemplars: 'Pull tail-sampled error traces filtered to the bad slice; read span tree for dependency error/timeout pattern, retry multiplication, and config/flag fields. Compare with a success exemplar from the good slice.',
      improvement: 'Add version-sliced burn dashboard + runbook step “slice by version first after deploy-correlated burn”; review whether canary comparison would have caught this pre-full-rollout.',
    },
    sources: [RELIABILITY_SOURCES.observability, RELIABILITY_SOURCES.sreWorkbook],
  },
  {
    promptId: 'reliability-alert-revision',
    totalPoints: 100,
    criteria: [
      c('rar-verdicts', 'verdicts', 35, 'Per-alert verdicts with precision arithmetic', 'Strong: CPU precision 2/41 ≈5% demote/delete, disk 0/18 delete, error-rate keep+tune (5/6 but reset problem), latency tune/demote. Weak: keep everything “for safety”.'),
      c('rar-new', 'new-alerts', 25, 'Burn-rate page/ticket alerts replace symptom gap', 'Strong: multiwindow fast page + slow ticket catching the 60%-consumption leak class. Weak: another static threshold.'),
      c('rar-demoted', 'demoted', 20, 'Cause signals demoted with owners and homes', 'Strong: CPU/disk to dashboard/ticket with capacity owner; saturation retained as signal. Weak: deleted with no replacement visibility.'),
      c('rar-review', 'review-process', 20, 'Review cadence with precision targets and deletion criteria', 'Strong: monthly alert review, precision/actionable targets, demotion rules. Weak: one-time cleanup.'),
    ],
    modelAnswer: {
      verdicts: 'CPU>90%: precision 2/41 ≈5% — demote to dashboard + capacity ticket. Disk>80%: 0/18, cause fixed — delete page, keep dashboard with forecast ticket. Checkout error >1%/5m: 5/6 actionable but poor reset (2 fired post-recovery) — replace with burn-rate alerting below. p99>2s: 4/12 ≈33% — tune to latency-SLI burn or demote to ticket with saturation context.',
      'new-alerts': 'Workbook Table 5-8 tiers on checkout burn: page ≥14.4× (1h+5m) and ≥6× (6h+30m); ticket ≥1× (3d+6h) — the slow leak that reached 60% would have ticketed within days. All pages runbook-linked.',
      demoted: 'CPU/disk/saturation on capacity dashboard owned by service owner; weekly capacity review; ticket when forecast crosses threshold with lead time.',
      'review-process': 'Monthly alert review: precision, night pages, actionable fraction per alert; alerts below agreed precision for 2 cycles are tuned, demoted, or deleted. New pages require runbook + owner.',
    },
    sources: [RELIABILITY_SOURCES.sreBook, RELIABILITY_SOURCES.sreWorkbook],
  },
  {
    promptId: 'reliability-capacity-model',
    totalPoints: 100,
    criteria: [
      c('rcm-params', 'load-parameters', 20, 'Load parameters and per-instance model explicit', 'Strong: peak req/s, mix/fan-out/cache assumptions, 400 req/s sustainable vs 550 knee, latency target tied to SLO. Weak: users-only model.'),
      c('rcm-headroom', 'headroom', 25, 'Headroom and AZ-loss arithmetic correct', 'Today: 8,000/400 = 20 instances needed at sustainable rate; fleet 30 ⇒ 67% of sustainable capacity, 267 req/s/instance. AZ loss: 20 instances remain ⇒ 400 req/s each = exactly sustainable limit, zero headroom (utilization vs knee 400/550 ≈73%). Strong answers name this as no failure headroom.'),
      c('rcm-scaling', 'scaling', 30, '2×/10× sizing with binding resource per scale', '2×: 16,000 req/s ⇒ 40 instances sustainable (60 for same AZ-loss posture); quota 60 binds. DB 60%→~120% CPU binds before compute unless scaled/cached. 10×: 80,000 ⇒ 200 instances; DB/pool/cache/quota all bind; architecture changes required, not just replicas. Arithmetic shown.'),
      c('rcm-forecast', 'forecast-sensitivity', 25, 'Forecast with launch, quota lead time, sensitivity triggers', 'Strong: 4%/mo + 50% launch step as range; quota request triggered by lead time (2 weeks) before need; sensitivity: growth error tolerated and action trigger points. Weak: point forecast, no triggers.'),
    ],
    modelAnswer: {
      'load-parameters': 'Peak 8,000 req/s (state mix, payload, cache hit 92% as assumptions). Sustainable 400 req/s/instance at p99 target; knee ~550. Model: instances = peak / 400, then failure-capacity and dependency checks.',
      headroom: 'Needed today: 8,000/400 = 20 instances; fleet 30 ⇒ running 267 req/s/instance, 67% of sustainable. AZ loss leaves 20 instances at 400 req/s each — exactly at sustainable limit, no headroom for spike/retry. Failure capacity is the binding constraint today, not steady state.',
      scaling: '2× peak (16,000): 40 instances sustainable; 60 to keep AZ-loss posture — hits regional quota 60 exactly, quota raise required. DB at 60% CPU peak scales to ~120% ⇒ DB/connection pool binds first; cache hit-rate sensitivity matters (92%→85% nearly doubles DB read load). 10× (80,000): 200 instances; quota, DB, pool, egress all bind — sharding/read scaling/cache architecture work, not replica purchase.',
      'forecast-sensitivity': 'Combined launch load: 8,000 × 1.5 = 12,000 req/s peak before growth. That needs 12,000/400 = 30 instances at sustainable rate — the whole current fleet with zero AZ-loss headroom (20 survivors × 400 = 8,000 < 12,000); keeping AZ-loss posture at launch needs 45 instances, inside the 60 quota but with no room for the 2× case. Growth 4%/mo compounds on top: 12,000 × 1.04^6 ≈ 15,200 req/s six months post-launch (≈38 instances sustainable, 57 for AZ-loss posture, at the quota edge). Tolerance: the plan absorbs growth up to ~6%/mo for six months before AZ-loss posture breaches quota; beyond that, quota raise or DB work must already be done. Action timing: quota lead time is 2 weeks, so request the increase when the forecast (launch date minus 2 weeks) first shows AZ-loss posture above 80% of quota — in practice, at launch approval, not at launch.',
    },
    sources: [RELIABILITY_SOURCES.capacityPlanning, RELIABILITY_SOURCES.ddia, RELIABILITY_SOURCES.awsReliability],
  },
  {
    promptId: 'reliability-load-test-overload',
    totalPoints: 100,
    criteria: [
      c('rlt-workload', 'workload', 25, 'Workload characterization and open-loop generator justified', 'Strong: mix/data/hot keys/cache/dependencies; coordinated omission named and avoided. Weak: uniform synthetic closed-loop.'),
      c('rlt-phases', 'test-phases', 25, 'Ramp/soak phases, SLO-tied criteria, production safety/abort', 'Strong: knee-finding ramp, steady state, soak; criteria in SLI/burn; abort thresholds/owners/kill switch. Weak: “test at 2×, watch graphs”.'),
      c('rlt-degradation', 'degradation-shedding', 25, 'Degradation menu and priority shedding protect checkout', 'Strong: recommendations/personalization/freshness shed first, edge rejection by class, stale/partial where safe. Weak: queue everything fairly.'),
      c('rlt-retries', 'retries-recovery', 25, 'Retry amplification arithmetic and budget; metastable recovery', 'Today worst case: client 3 × layer 3 × layer 3 = 27 attempts. Policy: retry one layer, budget cap, backoff+jitter, deadlines, idempotency; recovery sheds/drains to break metastable loop.'),
    ],
    modelAnswer: {
      workload: 'Production-derived mix (checkout/read ratio, payload sizes, hot-key distribution, cache hit ~92% with cold-cache variant), dependency stubs with realistic latency/error injection. Open-loop fixed-rate generator to avoid coordinated omission; report percentiles, not averages.',
      'test-phases': 'Ramp 0.5×→2× peak to find knee; steady 1.5× for 1h at p99/SLI criteria; soak 1.2× for 8h for leaks. Production test only after staging pass, with burn-rate abort, owners, stakeholder notice, kill switch.',
      'degradation-shedding': 'Shed order: recommendations → personalization → feed freshness (serve stale) → low-priority API classes rejected fast at edge with 503 + retry-after. Checkout admitted preferentially; bounded queues with deadline propagation.',
      'retries-recovery': 'Current worst case 3×3×3 = 27 backend attempts per user request. Policy: retries only at client edge, budget ≤10% extra requests, exponential backoff+jitter, per-attempt deadlines, idempotency keys on writes. Metastable recovery: shed load, drain queues, disable retries temporarily until backlog clears.',
    },
    sources: [RELIABILITY_SOURCES.sreWorkbook, RELIABILITY_SOURCES.systemsPerformance, RELIABILITY_SOURCES.releaseIt],
  },
  {
    promptId: 'reliability-cascade-audit',
    totalPoints: 100,
    criteria: [
      c('rca-points', 'integration-points', 30, 'Each integration point analyzed: timeout/pool/retry/failure mode', 'Strong: inventory no-timeout + retries as top risk, shared pool, payments idempotency, recommendations synchronous optional, auth 30s timeout vs deadline. Weak: generic “add timeouts”.'),
      c('rca-chains', 'cascade-chains', 25, 'Cascade chains traced including tenant and config paths', 'Strong: slow inventory → shared pool exhaustion → auth/payments starved; tenant 40% noisy-neighbor; global config simultaneous failure.'),
      c('rca-fixes', 'fixes', 30, 'Prioritized pattern fixes mapped to chain links', 'Strong order with reasoning: timeouts/deadline budget, bulkheads per dependency/tenant, breaker, idempotency keys, async/degrade recommendations, staged config. Weak: unordered pattern list.'),
      c('rca-verify', 'verification', 15, 'Residual risk and verification plan', 'Strong: load/chaos/game-day verification per fix. Weak: assume patterns work untested.'),
    ],
    modelAnswer: {
      'integration-points': 'Inventory: no timeout + 3 retries = unbounded waiting × amplification. Auth: 30s timeout far beyond user deadline. Payments: 5s timeout, charge without idempotency key = duplicate risk. Recommendations: optional but synchronous, no breaker. All share one 200-thread pool. Config: global push, no canary.',
      'cascade-chains': 'Inventory slows → threads block unboundedly, retries multiply → shared pool exhausts → auth/payments calls queue behind inventory → checkout fails although payments healthy. Tenant at 40% traffic can trigger alone. Bad config fails all replicas simultaneously with no canary signal.',
      fixes: '1) Timeouts + deadline budget per hop (cuts unbounded waiting). 2) Bulkheads: separate pools per dependency + tenant limits (cuts pool starvation). 3) Retry budget/backoff, one layer (cuts amplification). 4) Idempotency keys on charge (safe retries). 5) Breaker + async/degrade recommendations (optional work sheds first). 6) Staged config rollout with validation/rollback.',
      verification: 'Dependency-latency injection in staging, then bounded game day: inventory delay experiment with burn abort; verify pool isolation, breaker opening, no duplicate charges under retry storm test.',
    },
    sources: [RELIABILITY_SOURCES.releaseIt, RELIABILITY_SOURCES.sreWorkbook],
  },
  {
    promptId: 'reliability-release-plan',
    totalPoints: 100,
    criteria: [
      c('rrp-canary', 'canary', 30, 'Canary stages with SLI/burn comparison and auto-rollback criteria', 'Strong: slice sizes/durations, control comparison, numeric abort tied to budget (55% remaining). Weak: “monitor closely”.'),
      c('rrp-config', 'config', 20, 'Config rollout separated, validated, staged', 'Strong: TTL change staged independently so effects attribute cleanly; stampede risk addressed. Weak: bundle config with code globally.'),
      c('rrp-flags', 'flags', 25, 'Flag/kill-switch design with owner, expiry, exercised', 'Strong: kill switch tested, expiry date/owner, flag-debt process started. Weak: permanent flag.'),
      c('rrp-timing', 'timing-rollback', 25, 'Peak-event timing decision and rollback rehearsal', 'Strong: explicit ship/no-ship vs peak with budget reasoning; rollback rehearsed with timing. Weak: ship Friday before peak, rollback assumed.'),
    ],
    modelAnswer: {
      canary: 'Stages 1% → 5% → 25% → 100% with bake times covering peak shape; compare checkout success/latency SLI canary vs control; auto-rollback if burn ≥14.4× equivalent on the canary slice or checkout success on canary trails control by more than 0.5 percentage points sustained over a bake window. Budget 55% remaining prices abort sensitivity.',
      config: 'Cache TTL config rolls separately before/after code, staged by AZ/slice with validation and rollback; watch stampede metrics on expiry boundaries; never global push.',
      flags: 'Pricing logic behind flag with kill switch to old logic; owner named; expiry 30 days post-full-rollout with removal ticket; kill switch exercised in staging and once in production canary.',
      'timing-rollback': 'Complete canary before peak event or defer until after; no first exposure during peak. Rollback (flag off + config revert) rehearsed with measured time; decision recorded with revisit trigger.',
    },
    sources: [RELIABILITY_SOURCES.sreWorkbook, RELIABILITY_SOURCES.releaseIt],
  },
  {
    promptId: 'reliability-incident-tabletop',
    totalPoints: 100,
    criteria: [
      c('rit-roles', 'declare-roles', 20, 'Early declaration, severity by impact/burn, separated roles', 'Strong: declare immediately, severity from 6% checkout errors/burn, commander/tech lead/comms named from 6 people.'),
      c('rit-mitigation', 'mitigation', 30, 'Mitigation sequence: rollback deploy/config order reasoned', 'Strong: mitigate first, order by reversibility/blast radius (config revert fast, deploy rollback), evidence captured cheaply, decision points. Weak: diagnose first.'),
      c('rit-updates', 'updates', 35, 'Three stakeholder updates: knowns, impact, actions, next update', 'Strong: cadence kept, no speculation as fact, impact quantified, next-update time each. Weak: silence or blame/speculation.'),
      c('rit-deferred', 'deferred', 15, 'Deferred work and timeline recording explicit', 'Strong: root-cause/forensics deferred, timeline/scribe assigned.'),
    ],
    modelAnswer: {
      'declare-roles': 'Declare at 14:05, severity high (6% checkout errors, burn ~60× a 0.1% allowance — state your SLO). Commander coordinates, tech lead investigates/mitigates, comms owns updates, scribe records timeline, remaining engineers on rollback execution and dependency checks.',
      mitigation: 'Revert config push first (fastest, global blast radius), watch error rate 5 minutes; if not recovering, roll back 13:50 deploy. Capture dashboards/logs snapshot before changes where cheap. Peak in 2h sets mitigation deadline; degradation menu ready if rollback fails.',
      updates: 'Example progression (outcomes assumed for the exercise; in a real incident each update reports only observed facts): 14:15 — “Checkout errors ~6% since ~14:00, following the 13:50 deploy and a config push. Incident declared; config revert in progress. Next update 14:30.” 14:30 — “Config revert completed at 14:22; checkout errors remain ~6%, so the deploy rollback is now in progress. Payments provider remains green. Peak traffic expected at 16:00; degradation menu is ready if rollback does not recover service. Next update 15:00.” 15:00 — “Deploy rollback completed at 14:47; checkout errors fell to baseline (<0.1%) by 14:55 and have held for five minutes. Impact so far: ~55 minutes at elevated errors, roughly 6% of checkout attempts failing in that window; budget impact to be quantified in the postmortem. Monitoring continues through peak; next update 15:30 or sooner if errors recur. Root cause is not yet established.” No root-cause claims until evidenced.',
      deferred: 'Full diagnosis, postmortem, and blame-free timeline reconstruction after mitigation; scribe timeline from alerts/deploys/chat now.',
    },
    sources: [RELIABILITY_SOURCES.sreWorkbook, RELIABILITY_SOURCES.sreBook],
  },
  {
    promptId: 'reliability-postmortem-write',
    totalPoints: 100,
    criteria: [
      c('rpm-impact', 'impact-timeline', 25, 'Impact quantified in budget/user terms; timeline from facts', 'Strong: 38% monthly budget, 52 min, detection 9m/declaration 24m/mitigation 41m gaps named. Weak: “some users affected”.'),
      c('rpm-factors', 'contributing-factors', 30, 'Contributing factors, blameless, defenses analyzed', 'Strong: global config bypass, cache stampede, declaration delay, alert fatigue from prior night, missing load-test coverage. No single root cause/blame.'),
      c('rpm-well', 'went-well', 15, 'What went well identified specifically', 'Strong: burn alert fired, config rollback worked, recovery verified.'),
      c('rpm-actions', 'actions', 30, 'Owned/dated/verifiable actions with tracking', 'Strong: staged config, stampede protection/load test, declaration norm, alert-precision work — each owner/date/verification. Weak: “improve monitoring”.'),
    ],
    modelAnswer: {
      'impact-timeline': '52 min degradation, peak error 8%, consumed 38% of monthly error budget. Timeline: config push (global) → cache expiry stampede → burn alert minute 9 → declaration minute 24 → config rollback minute 41 → recovery minute 52. Detection worked; declaration lagged 15 min after alert.',
      'contributing-factors': 'Config rollout bypassed canary (simultaneous blast radius); TTL change created synchronized expiry stampede untested by load tests; oncall fatigue from 5 non-actionable night pages slowed declaration; no stampede protection (request coalescing/jittered TTL). Competent people, system made harm likely.',
      'went-well': 'Burn-rate alert detected within 9 minutes; config rollback path worked first try; recovery verified against SLI before stand-down.',
      actions: 'Each action has a named role owner, a deadline, and a verification: (1) staged config rollout with validation and automatic halt — platform owner, within 14 days, verified by a game-day config push that halts on a planted bad value; (2) TTL jitter + request coalescing — service owner, within 21 days, verified by a cache-expiry load test at peak shape with no stampede error elevation; (3) declaration norm (declare within 5 minutes of a fast-burn page) + alert-precision review of the five prior-night pages — oncall lead, within 7 days, verified by the next two incidents’ declaration times and a precision report; (4) postmortem review in 14 days, action completion tracked monthly until all four close.',
    },
    sources: [RELIABILITY_SOURCES.sreBook, RELIABILITY_SOURCES.sreWorkbook],
  },
  {
    promptId: 'reliability-oncall-assessment',
    totalPoints: 100,
    criteria: [
      c('roa-assessment', 'assessment', 30, 'Health assessment vs explicit load thresholds', 'Strong: 19 pages/shift, 6 night, 35% actionable judged unhealthy against stated budget; attrition risk named. Weak: “busy but fine”.'),
      c('roa-toil', 'toil-inventory', 25, 'Toil inventory ranked by hours × frequency × risk', 'Restart runbook: 4×0.5h = 2h/week; cert renewal rare but high-risk; ticket toil 14h/week categorized. Automation ranking reasoned.'),
      c('roa-plan', 'plan', 30, 'Quarter plan with expected page/toil reduction arithmetic', 'Strong: alert precision work targeting actionable fraction, restart automation/self-healing, cert automation; quantified expected pages/shift. Weak: hire-only or automate-everything.'),
      c('roa-rotation', 'rotation-decision', 15, 'Rotation/staffing decision with trade-offs', 'Strong: size/shift/recovery/compensation options priced; retention risk addressed.'),
    ],
    modelAnswer: {
      assessment: 'Unhealthy: 19 pages/shift with 6 at night and only 35% actionable breaches any sane load budget (state yours, e.g. ≤2 night pages/shift, ≥80% actionable). Two engineers considering leaving is a leading indicator, not a staffing footnote.',
      'toil-inventory': 'Ticket/interrupt toil ~14h/week team-wide; restart runbook 2h/week and automatable (fix leak/self-heal); cert renewal 3h/quarter, low hours, high outage risk — automate for risk. Rank: alert-precision reduction first (page load), restart elimination second, cert automation third.',
      plan: 'Quarter: alert audit deleting/demoting non-actionable pages. Arithmetic: 19 pages/shift at 35% actionable ≈ 7 actionable + 12 noise; eliminating 80% of the noise leaves ≈ 9–10 pages/shift at ~70–75% actionable, and night pages fall from 6 to ≈2–3/shift (the actionable share) — that is the expected figure to re-measure against, with ≥80% actionable as the following quarter’s target. Leak fix + automated restart guardrail saves ~2h/week of toil; cert automation removes the quarterly 3h high-risk manual task. Re-measure monthly against these numbers.',
      'rotation-decision': 'Grow rotation or add secondary only alongside page reduction — more people sharing 19 noisy pages spreads harm without fixing it. Recovery time after night-heavy shifts formalized; retention conversations now.',
    },
    sources: [RELIABILITY_SOURCES.sreBook, RELIABILITY_SOURCES.sreWorkbook],
  },
  {
    promptId: 'reliability-chaos-experiment',
    totalPoints: 100,
    criteria: [
      c('rce-hypothesis', 'hypothesis', 30, 'Steady-state hypothesis measurable and falsifiable', 'Strong: checkout SLI/latency/throughput in control vs experimental, AZ-loss prediction from the R3 capacity model (20 survivors at exactly the 400 req/s sustainable rate, ~73% of the 550 knee, zero headroom) as hypothesis to test. Weak: “see what happens”.'),
      c('rce-scope', 'scope-progression', 25, 'Scope progression game day → bounded production', 'Strong: tabletop/game day, single-instance/AZ-slice steps, expansion criteria. Weak: full AZ kill first.'),
      c('rce-safeguards', 'safeguards', 30, 'Blast radius, burn-tied abort, owner/comms, stop mechanism', 'Strong: abort thresholds vs 70% budget remaining, tested stop, stakeholder notice, peak avoidance. Weak: no abort.'),
      c('rce-outcomes', 'outcomes', 15, 'Outcome branches trigger concrete follow-ups', 'Strong: holds → expand confidence/scope; fails → capacity/headroom/shedding actions with owners.'),
    ],
    modelAnswer: {
      hypothesis: 'Steady state: checkout success ≥99.9% and p99 latency within target at peak-shape traffic. Hypothesis: losing one AZ (10 of 30 instances) keeps SLI within SLO via survivor capacity + shedding, even though the R3 model puts 20 survivors at exactly 400 req/s each — 100% of sustainable rate, ~73% of the 550 req/s knee, with zero headroom for spikes or retries. Falsified if burn exceeds abort threshold or p99 breaches target sustained.',
      'scope-progression': 'Game day first (tabletop + runbook rehearsal), then single-instance termination in production off-peak, then AZ-slice drain at low traffic, then peak-shape AZ drain only if prior steps hold. Control comparison: unaffected AZs/services metrics.',
      safeguards: 'Abort if checkout burn ≥14.4× equivalent or error rate crosses stated threshold; owner watching with tested stop (restore instances/drain reversal); comms to stakeholders; no experiment near peak event; budget 70% remaining is the risk allowance, stated.',
      outcomes: 'Holds: record confidence, schedule recurring automated instance-loss, plan AZ test cadence. Fails: capacity/headroom purchase or shedding-policy work with owners/dates; retest after fix. Findings tracked like postmortem actions.',
    },
    sources: [RELIABILITY_SOURCES.chaosPaper, RELIABILITY_SOURCES.chaosPrinciples, RELIABILITY_SOURCES.awsReliability],
  },
  {
    promptId: 'reliability-cost-review',
    totalPoints: 100,
    criteria: [
      c('rcr-unit', 'unit-economics', 20, 'Unit-cost trend arithmetic and allocation gaps', 'Spend +30%, traffic +60% ⇒ unit cost ratio 1.30/1.60 ≈ 0.81, down ~19% YoY — healthy direction, still hunt waste. Allocation gaps named.'),
      c('rcr-usage', 'usage-savings', 35, 'Ranked usage savings with value/risk/reliability impact', 'Strong: rightsizing at 35% avg utilization (careful: peak/failure capacity), storage tiering 40% hot-untouched, egress architecture, observability retention tiers; each $/month + reliability impact. Weak: cut standby as “idle”.'),
      c('rcr-rate', 'rate-decision', 30, 'Commitment break-even and baseline sizing correct', '40% discount ⇒ break-even utilization ~60% of committed capacity; commit only to steady baseline (~55% of fleet) after rightsizing, elasticity on-demand/spot. Arithmetic shown.'),
      c('rcr-guardrails', 'guardrails', 15, 'Forecast/anomaly guardrails with owners', 'Strong: budgets, anomaly alerts (egress/region), unit-cost reporting cadence.'),
    ],
    modelAnswer: {
      'unit-economics': 'Unit cost fell ~19% YoY (1.30/1.60 ≈ 0.81) — growth is efficient, waste hunt continues from strength. Allocation: state tagging coverage and shared-cost rules for observability/egress before chargeback.',
      'usage-savings': 'Ranked by monthly value, with the pricing assumptions stated (replace with your rates): (1) Compute rightsizing/scheduling — assume 15% of the $120k is non-prod and over-provisioned steady capacity that can be scheduled or shrunk without touching peak/AZ-loss headroom (35% average utilization ≠ 65% waste) ≈ $18,000/month; risk: shrinking into failure capacity, mitigated by sizing to the AZ-loss case. (2) Egress architecture — assume 30% of the $25k cross-region chatter is removable by co-location/caching ≈ $7,500/month; risk: latency change, measured before/after. (3) Observability tiers — raw events 90 days to tiered retention (raw short, aggregates/alerts long), assume 40% of $18k ≈ $7,200/month; risk: debugging depth on old incidents, mitigated by keeping error exemplars. (4) Storage lifecycle — 40% of $30k is hot-untouched ($12k); moving it to an infrequent-access tier at roughly half the hot rate saves ≈ $5,500/month; risk: retrieval latency/cost if access patterns change. Total identified ≈ $38,000/month before rate decisions; standby/failure capacity is explicitly not counted as waste.',
      'rate-decision': 'Commit after rightsizing to steady baseline only. 40% discount ⇒ pay 0.6×; break-even utilization of committed capacity ≈60%. Baseline ~55% of fleet is steady, so commit to a conservative slice of baseline, keep growth/peak elastic, spot for interruptible batch. Recompute with post-rightsizing baseline.',
      guardrails: 'Monthly unit-cost report, budget alerts at thresholds, anomaly detection on egress/new-region/new-resource spend, owners per saving with realized-vs-forecast tracking.',
    },
    sources: [RELIABILITY_SOURCES.cloudFinops, RELIABILITY_SOURCES.finopsFramework, RELIABILITY_SOURCES.awsCost],
  },
  {
    promptId: 'reliability-investment-memo',
    totalPoints: 100,
    criteria: [
      c('rim-evidence', 'evidence', 30, 'Integrated evidence with arithmetic', 'Strong: budget projection (85% consumed, 12 days left ⇒ burn must fall below ~ (15%)/(12/30)=0.375× sustainable to survive window), delivery metrics, unit cost, toil integrated. Weak: single-metric argument.'),
      c('rim-options', 'options', 30, 'Options A-D with cost, expected effect, risk', 'Strong: platform canary/config work vs capacity purchase vs freeze vs do-nothing, each priced in engineer-weeks/$ and budget effect. Weak: recommendation without alternatives.'),
      c('rim-quality', 'evidence-quality', 20, 'Accelerate used honestly: directional, not causal proof', 'Strong: survey limits stated, local data carries decision, no quantified causal promises from correlations. Weak: “Accelerate proves…”.'),
      c('rim-decision', 'decision', 20, 'Recommendation with decision record and revisit triggers', 'Strong: assumptions, triggers (burn, change-fail, unit cost), review date. Weak: open-ended commitment.'),
    ],
    modelAnswer: {
      evidence: 'Budget: 85% consumed with 12/30 days left; remaining 15% over 40% of window ⇒ allowable burn ≈0.375× sustainable — current trajectory exhausts before window end. Two config incidents point at release/config path, not capacity. Delivery: 2 deploys/week, 25% change fail, 55-min restore — stability metrics weak. Unit cost +8%/quarter and page load above threshold bound the solution space.',
      options: 'A) Canary+config platform (6 eng-weeks): attacks incident class + change-fail; expected budget-burn reduction, delivery improvement. B) Headroom +$15k/mo: buys capacity margin, does not fix config incidents. C) Freeze+sprint (4 weeks): immediate burn relief, feature delay, may not fix platform cause. D) Do nothing: budget exhaustion, forced freeze later under worse conditions. Priced comparison required; A+C hybrid defensible.',
      'evidence-quality': 'Accelerate (survey, self-selected, self-reported) supports direction — small batches, automation, stability+throughput together — and supplies the four-metric template. It does not prove option A halves lead time here; local budget/incident data carries the decision.',
      decision: 'Recommend A with short C-style freeze on risky config changes until staged rollout lands (or defended alternative). Record assumptions; revisit triggers: burn rate, change fail rate, unit cost, page load reviewed in 4 weeks.',
    },
    sources: [RELIABILITY_SOURCES.accelerate, RELIABILITY_SOURCES.sreBook],
  },
]
