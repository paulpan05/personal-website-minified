import type { PromptRubric, RubricCriterion } from '@/lib/study/types'
import { AI_SOURCES } from './shared'

/**
 * AI Engineering rubric judging content for the PRACTICE prompts
 * in content.ts (AI-2,8,9,10,11). Rubrics judge design/diagnosis
 * properties — arithmetic discipline, attribution, bias controls,
 * blast-radius reasoning — never agreement with the model
 * answer's specific choice. A different degree/top-k/threshold
 * decision scores full marks when the reasoning meets the
 * criterion. Scenario figures are hypothetical exercise
 * assumptions, labeled as such.
 */

const c = (
  id: string,
  section: string,
  points: number,
  criterion: string,
  guidance: string,
): RubricCriterion => ({ id, section, criterion, points, guidance })

export const AI_RUBRICS: PromptRubric[] = [
  {
    promptId: 'ai-parallelism-placement',
    totalPoints: 100,
    criteria: [
      c('app-memory', 'memory-budget', 20, 'Per-rank memory budget derived, not asserted', 'Strong: 16 B/param state split by component, ZeRO stage arithmetic, activation estimate with stated assumptions, headroom vs 80 GB. Weak: “70B fits with sharding” without numbers.'),
      c('app-degrees', 'degrees-placement', 20, 'Degrees multiply to 64 and placement follows fabric', 'Strong: TP within node, PP/DP across, degrees multiply out, stage balance addressed. Weak: TP across nodes or degrees that do not compose.'),
      c('app-bubble', 'degrees-placement', 15, 'Pipeline bubble quantified against micro-batches/memory', 'Strong: bubble fraction computed, micro-batch count traded against activation memory. Weak: bubble mentioned without arithmetic.'),
      c('app-communication', 'communication', 20, 'Communication volume/frequency per dimension vs both fabrics', 'Strong: TP per-layer latency, PP boundary activations, DP per-step all-reduce; exposed vs overlapped separated. Weak: total bytes only.'),
      c('app-falsifiers', 'risks-measurement', 15, 'First measurements with falsifiers for the degrees', 'Strong: step-time decomposition specified; named result that would change TP/PP/DP. Weak: “profile and tune.”'),
      c('app-assumptions', 'memory-budget', 10, 'Assumptions labeled; estimates distinguished from measurements', 'Strong: every derived figure carries its assumption. Weak: paper numbers quoted as cluster facts.'),
    ],
    modelAnswer: {
      'memory-budget': 'Assumption arithmetic: 70B params × 16 B = 1.12 TB total state. ZeRO-3/FSDP over DP ranks divides state; e.g. TP=8 × PP=2 × DP=4 with FSDP across DP=4: weights sharded by TP/PP first (≈70B/16 ≈ 4.4B params/rank ≈ 70 GB state before DP sharding, ≈17.5 GB after stage-3 over DP=4) plus gathered buffers. Activations at sequence 8192 and chosen micro-batch dominate the remainder; activation checkpointing assumed on, costed at ~+33% FLOPs (AI-4). Headroom stated explicitly; peak, not steady state, must fit 80 GB.',
      'degrees-placement': 'TP=8 inside each node (per-layer all-reduces on the fast fabric), PP=2 across node pairs (boundary activations only), DP=4 across the remaining dimension; 8×2×4=64. Bubble with PP=2 and, say, 32 micro-batches ≈ 1/(32+1) ≈ 3% — acceptable; stage balance: 40 layers/stage, embedding/loss imbalance named and compensated. Alternatives (TP=4/PP=4/DP=4) score equally if bubble/memory arithmetic is shown.',
      communication: 'TP: all-reduces inside every layer, latency-sensitive, intra-node only. PP: point-to-point activations per micro-batch boundary, small volume. DP/FSDP: gradient reduce-scatter + parameter all-gathers once per step/micro-batch schedule, bandwidth-bound on 400 Gb/s inter-node, overlapped with backward where possible; exposed communication is the metric. Global batch 4M tokens with DP=4 sets per-rank tokens; matrix efficiency at that micro-batch stated.',
      'risks-measurement': 'First run: step-time decomposition (compute / exposed comms / bubble / data stalls) and per-collective timing. Falsifiers: if exposed DP/FSDP comms dominate, reduce stage or raise micro-batch; if bubble exceeds prediction, stage imbalance; if TP all-reduce latency binds, TP=4 with PP=4. Degrees are hypotheses until decomposition confirms.',
    },
    sources: [AI_SOURCES.narayanan, AI_SOURCES.megatron, AI_SOURCES.gpipe, AI_SOURCES.zero],
  },
  {
    promptId: 'ai-rag-design',
    totalPoints: 100,
    criteria: [
      c('ard-contract', 'contract', 20, 'Retrieval–generation contract specified and validated', 'Strong: chunking/top-k/order/citations/context budget each with a labeled-query validation. Weak: framework name as design.'),
      c('ard-freshness', 'freshness-pipeline', 20, 'Freshness/deletion pipeline with staleness bounds and owners', 'Strong: edit ≤24 h and deletion ≤1 h paths traced through extract/chunk/embed/index/cache, with owners and alarms. Weak: “reindex nightly.”'),
      c('ard-permissions', 'permissions-attribution', 15, 'Permissions enforced in retrieval per principal', 'Strong: pre-generator filtering, tenant isolation, deletion/permission change propagation. Weak: prompt-level instruction.'),
      c('ard-attribution', 'permissions-attribution', 20, 'Failure attribution buckets instrumented', 'Strong: retrieval/generation/corpus metrics separately, labeled-query recall, groundedness/citation checks. Weak: aggregate answer accuracy only.'),
      c('ard-evaluation', 'evaluation', 15, 'Evaluation that can fail: corpus-dependent questions + ablation', 'Strong: retrieval-off ablation, citation-support verification, slice reporting. Weak: demo questions.'),
      c('ard-migration', 'freshness-pipeline', 10, 'Embedding-model migration budgeted', 'Strong: dual-index/re-embed plan, no mixed-version similarity. Weak: swap model in place.'),
    ],
    modelAnswer: {
      contract: 'Structure-aware chunks (headings/sections, ~500 tokens with overlap as a stated assumption to validate), hybrid sparse+dense retrieval, rerank to top-k=8 within a fixed context budget, citations resolving to chunk spans. Each knob validated on labeled queries: recall@k for retrieval, grounded answer quality for the contract as a whole.',
      'freshness-pipeline': 'Change-data-capture from sources → extraction → chunk → embed → index upsert, with per-stage lag metrics and staleness SLOs (edits 24 h, deletions 1 h) alarmed by age-of-oldest-unprocessed-change. Deletions tombstone immediately in retrieval, purge from index/caches asynchronously within bound. Embedding upgrades run dual indexes with cutover; versions never mix.',
      'permissions-attribution': 'ACL metadata on every chunk; retrieval filters by requesting principal before ranking/generation. Attribution: retrieval recall on labeled set, generation groundedness (citation-support checks), corpus-gap rate from unanswered-but-valid questions — each with an owner and dashboard.',
      evaluation: 'Corpus-dependent question set (answers absent from parametric memory), retrieval-off ablation must degrade scores, citation verification sampled by humans, slices by document type/team. Release gates pre-registered (AI-9).',
    },
    sources: [AI_SOURCES.rag, AI_SOURCES.dpr, AI_SOURCES.colbert],
  },
  {
    promptId: 'ai-eval-plan',
    totalPoints: 100,
    criteria: [
      c('aep-taxonomy', 'taxonomy', 20, 'Scenario × metric matrix with non-regressing slices', 'Strong: quality/safety/latency scenarios, metrics with constructs/gaps, slices named. Weak: one quality score.'),
      c('aep-judge', 'judge-protocol', 20, 'Judge-bias controls mechanical and budgeted', 'Strong: order swap + consistency, reference guidance, length control, human-agreement audit within 200/week. Weak: raw judge win-rate.'),
      c('aep-gates', 'gates', 20, 'Pre-registered gates with uncertainty and set sizes', 'Strong: thresholds before results, intervals/paired tests, block vs report distinguished. Weak: post-hoc thresholds.'),
      c('aep-contamination', 'gates', 15, 'Public vs private set roles; contamination handling', 'Strong: public for orientation, private labeled tickets for gates, decontamination/provenance stated. Weak: public benchmark as gate.'),
      c('aep-production', 'production-loop', 15, 'Production monitoring closes the loop', 'Strong: sampled human review, drift metrics, incidents become eval cases, refresh cadence. Weak: offline only.'),
      c('aep-claims', 'taxonomy', 10, 'Each release claim mapped to evidence', 'Strong: quality-up / safety-flat / latency-flat each tied to a metric and gate. Weak: claims asserted globally.'),
    ],
    modelAnswer: {
      taxonomy: 'Scenarios: factual support answers, refusal/safety cases, escalation handling; metrics: graded correctness (reference-guided), groundedness, safety-slice pass rate, p95 latency. Slices by language, product area, ticket difficulty. Aggregate reported only alongside the matrix.',
      'judge-protocol': 'Pairwise judge with order swapping (inconsistent pairs scored tie/flagged), reference answers from labeled tickets, length recorded as covariate, judge model ≠ candidate family where possible. Human budget: 200/week spent on judge-agreement audit + safety slices, agreement reported with the scores.',
      gates: 'Pre-registered: quality delta > 0 with paired interval excluding 0 on 2,000 tickets; no safety slice drops beyond stated margin; p95 latency within 5%. Public benchmarks orientation only; private tickets are the gate; decontamination of ticket data from training verified by provenance.',
      'production-loop': 'Shadow/canary with sampled human review, drift alarms on input mix and judge scores, every production incident becomes a regression case, eval set refreshed quarterly with provenance tracking.',
    },
    sources: [AI_SOURCES.helm, AI_SOURCES.zhengJudge],
  },
  {
    promptId: 'ai-agent-trace-diagnosis',
    totalPoints: 100,
    criteria: [
      c('aat-diagnosis', 'diagnosis', 25, 'Each planted failure classified correctly', 'Strong: duplicate = state/observation failure, policy-page instruction = injection/observation failure, triple submit = tool/idempotency + termination failure; compounding path traced. Weak: “agent hallucinated.”'),
      c('aat-evidence', 'diagnosis', 10, 'Proven vs suggested separated; no invented facts', 'Strong: diagnosis stays within trace, assumptions labeled. Weak: new facts asserted.'),
      c('aat-guardrails', 'guardrails', 25, 'Guardrails per class bound blast radius', 'Strong: dedup verification, environment-text-as-data boundary, idempotency keys, budgets, approval for submission. Weak: “better prompt.”'),
      c('aat-scaffolding', 'scaffolding', 20, 'Deterministic code owns state/retries/dedup', 'Strong: control flow, retry policy, and reconciliation in code; model judges bounded steps. Weak: model owns loop.'),
      c('aat-evaluation', 'evaluation', 20, 'Fixes measured by task success + failure-class rates', 'Strong: stated task set, success/step metrics, per-class rates before/after. Weak: re-run the one trace.'),
    ],
    modelAnswer: {
      diagnosis: 'Step 2: observation/state failure — duplicate counted as unique, no dedup check. Step 3–4: prompt injection via tool output treated as instruction (observation-boundary failure), then planning failure submitting receipt-less items. Step 5: tool-interface failure (no idempotency key) plus retry policy owned by the model (termination/scaffolding failure) → triple submission. Compounding: each error removed a checkpoint that would have caught the next.',
      guardrails: 'Deterministic dedup by receipt id/hash with reconciliation total shown before submit; tool/retrieval text is data — policy only from allowlisted policy source, injection-pattern quarantine; submit_report requires idempotency key and dry-run validation; spend/step budgets; human approval above stated amount or when receipts are missing.',
      scaffolding: 'Code owns: receipt collection state, dedup, totals, retry with idempotency, budget enforcement, audit log. Model owns: categorizing receipts, drafting justifications — bounded, verifiable steps. Submission is a code-gated action, not a model decision.',
      evaluation: 'Task set of synthetic+historical expense cases with planted duplicates/injections/timeouts; metrics: task success, duplicate-submission rate, injection-compliance rate, steps/cost per success, per failure class before/after fixes.',
    },
    sources: [AI_SOURCES.react, AI_SOURCES.toolformer],
  },
  {
    promptId: 'ai-data-pipeline-design',
    totalPoints: 100,
    criteria: [
      c('adp-lineage', 'lineage-versioning', 20, 'Immutable versions + lineage make runs attributable', 'Strong: content-addressed snapshots, recipe-as-code, model→data→code records, bisect path. Weak: mutable shared folder.'),
      c('adp-contracts', 'contracts-consumers', 20, 'Contracts, declared consumers, input monitoring', 'Strong: schema/distribution validation, consumer registry, change process, freshness alarms. Weak: consumers discovered via incidents.'),
      c('adp-curation', 'curation', 20, 'Dedup/filter/mixture/decontamination specified', 'Strong: exact+near dedup, filter slice effects, mixture rationale, decontamination vs every gate set. Weak: recipe folklore.'),
      c('adp-ablation', 'ablation-feedback', 20, 'Controlled ablation plan for next curation change', 'Strong: fixed model/compute/eval, one lever, attributable delta, cost stated. Weak: ship-and-see.'),
      c('adp-feedback', 'ablation-feedback', 10, 'Feedback/synthetic-data provenance bounds', 'Strong: generated-data labeling, real-data anchors, loop monitoring. Weak: unlabeled synthetic inflow.'),
      c('adp-costs', 'lineage-versioning', 10, 'Costs that bind are stated', 'Strong: storage/reprocessing/human-review costs budgeted. Weak: free-pipeline assumption.'),
    ],
    modelAnswer: {
      'lineage-versioning': 'Immutable, content-addressed dataset snapshots; curation recipe as versioned code; every training run records data snapshot + recipe + code versions. The unattributable regression becomes bisectable across snapshots. Storage cost of snapshots budgeted with retention policy.',
      'contracts-consumers': 'Schema + distribution contracts per source with validation gates and quarantine; consumer registry for the three downstream teams with change notification and compatibility windows; input freshness/distribution alarms (data metrics, not only model metrics).',
      curation: 'Exact + near-duplicate dedup within corpus and against all eval gate sets (decontamination), quality filtering with slice-effect reporting, mixture ratios as explicit versioned parameters. Internal documents permission-filtered at ingestion.',
      'ablation-feedback': 'Next curation change evaluated DataComp-LM-style: fixed model/compute/eval, one lever varied, delta attributed before adoption. Synthetic/generated data provenance-labeled with caps per mixture; feedback sources monitored for drift.',
    },
    sources: [AI_SOURCES.sculley, AI_SOURCES.dataCompLm],
  },
]
