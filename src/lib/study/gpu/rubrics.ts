import type { PromptRubric, RubricCriterion } from '@/lib/study/types'
import { GPU_SOURCES } from './shared'

/**
 * GPU rubric judging content for the PRACTICE prompts in content.ts
 * (GPU-7/9/11). Rubrics judge design/diagnosis properties —
 * roofline discipline, dependency analysis, evidence separation —
 * never agreement with the model answer's specific choice. A
 * different precision/placement decision scores full marks when
 * the reasoning meets the criterion. Scenario figures are
 * hypothetical exercise assumptions, labeled as such.
 */

const c = (
  id: string,
  section: string,
  points: number,
  criterion: string,
  guidance: string,
): RubricCriterion => ({ id, section, criterion, points, guidance })

export const GPU_RUBRICS: PromptRubric[] = [
  {
    promptId: 'gpu-matrix-unit-design',
    totalPoints: 100,
    criteria: [
      c('gtc-roofline', 'workload-analysis', 15, 'Prefill and decode analyzed separately on the roofline', 'Strong: prefill (large M) shown compute-bound/tensor-relevant, decode (M=1..64) shown memory-bound with intensity arithmetic; conclusion that tensor precision matters mainly for prefill and weight-traffic bytes for decode. Weak: one analysis for both phases, or peak TFLOPS quoted without precision/dense-vs-sparsity.'),
      c('gtc-precision', 'precision-plan', 15, 'Input precision chosen per phase with range/precision reasoning', 'Strong: FP16 vs BF16 vs FP8 argued from exponent/mantissa ranges and workload sensitivity; FP8 (if chosen) includes scaling strategy. Weak: precision chosen by headline TFLOPS alone.'),
      c('gtc-accumulation', 'precision-plan', 15, 'FP32 accumulation and conversion points specified', 'Strong: accumulation in FP32, conversions at epilogue/boundaries, K=4096 dot-product range addressed. Weak: FP16 accumulation, or accumulation never mentioned.'),
      c('gtc-alignment', 'shape-alignment', 15, 'Alignment/padding strategy with waste-vs-fallback arithmetic', 'Strong: fragment-multiple requirements named, odd-M handling quantified (padding waste fraction vs fallback cost), decode shapes treated explicitly. Weak: assumes all shapes take matrix-unit path.'),
      c('gtc-library', 'shape-alignment', 10, 'Library vs hand-kernel decision justified', 'Strong: the vendor GEMM library (the vendor GEMM library/CUTLASS, hipBLAS/rocBLAS, MPS — examples) default with named exceptions (fusion/unusual shapes), or hand kernel with maintenance cost acknowledged. Weak: hand-roll everything by default.'),
      c('gtc-validation', 'validation-fallback', 15, 'Quality validation with metric, tolerance, and data', 'Strong: named quality metric, numeric tolerance, representative evaluation set, per-phase checks. Weak: “test accuracy” with no metric/tolerance.'),
      c('gtc-fallback', 'validation-fallback', 15, 'Fallback trigger and path if quality/speed misses', 'Strong: explicit trigger (metric threshold or measured speedup floor) and a rehearsed fallback (higher precision / library path) per phase. Weak: fallback mentioned without trigger.'),
    ],
    modelAnswer: {
      'workload-analysis': 'Assumptions as given: K=N=4096. Prefill M~4096: FLOPs 2·4096³ ≈ 137 GFLOP per layer-GEMM, weight bytes FP16 4096²·2 = 32 MB read once with massive reuse — intensity in the hundreds of FLOP/byte, compute-bound; matrix-unit precision decides. Decode M=1: FLOPs 2·4096² ≈ 34 MFLOP, weight traffic still 32 MB (FP16) — intensity ≈ 1 FLOP/byte, deeply memory-bound; what matters is weight bytes (precision as compression) and bandwidth, not tensor TFLOPS. Any plan that optimizes decode with compute arguments, or prefill with bandwidth arguments, has the phases backwards.',
      'precision-plan': 'Prefill: BF16 inputs (FP32-like range, no loss-scaling concerns) or FP8 E4M3 with per-block scaling if quality validation passes; FP32 accumulation, convert in epilogue. Decode: weight precision is a bandwidth decision — FP8 (or lower, if validated) halves/quarters weight traffic vs FP16; activations stay BF16, accumulation FP32. FP8 without scaling factors is rejected explicitly: unscaled values flush to zero. Conversions happen once at weight-load/quantization time (static weights) and at GEMM epilogues, never per-element in inner loops.',
      'shape-alignment': 'K=N=4096 are fragment-friendly; M varies. Prefill M padded to the library’s preferred multiple (waste <1% at M in thousands). Decode M=1..64: use GEMV/small-M library paths or batched decode across requests to raise M; do not pad M=1 to 128 and pay 128× FLOPs to “use matrix units” on a memory-bound phase. Default to the vendor GEMM library (the vendor GEMM library/CUTLASS, hipBLAS/rocBLAS, MPS — examples); hand kernel only if a fused epilogue (bias+activation+quantize) profile-proves worth it. Verify matrix-unit path engagement by profiling, not assumption — odd strides fall back silently.',
      'validation-fallback': 'Quality: perplexity / task metric on a held-out representative set per phase, tolerance stated before measuring (e.g., ≤0.1% relative degradation vs BF16 baseline — assumption to set with product owners). Speed: measured tokens/s per phase vs BF16 baseline, not TFLOPS arithmetic. Fallback: if FP8 quality misses tolerance, revert that phase to BF16 (weights kept in BF16 master copy); if decode speedup < stated floor, revert to BF16 GEMV path. Triggers and owners named; rollout behind a flag with per-phase metrics.',
    },
    sources: [GPU_SOURCES.cudaGuide, GPU_SOURCES.hopperTuning, GPU_SOURCES.pmpp],
  },
  {
    promptId: 'gpu-queue-graph-design',
    totalPoints: 100,
    criteria: [
      c('gsg-dag', 'dependency-dag', 20, 'Dependency DAG separates true dependencies from iteration order', 'Strong: staging i+1 independent of compute i; results copy depends on compute i; host gate before i+2 identified as the only cross-iteration constraint. Weak: everything serialized by iteration, or dependencies invented/missed.'),
      c('gsg-overlap', 'stream-plan', 20, 'Stream/event/pinned plan achieves legal overlap with arithmetic', 'Strong: copy stream + compute stream, events at true dependency points, pinned staging buffers (double-buffered), transfer-time vs compute-time estimate from given sizes. Weak: “use streams” with no events/pinned memory or no arithmetic.'),
      c('gsg-serialization-risks', 'stream-plan', 15, 'Silent-serialization risks named and avoided', 'Strong: legacy default stream, pageable async copies, device-wide sync each addressed. Weak: none mentioned.'),
      c('gsg-graph', 'graph-decision', 20, 'Graph capture scope decided from launch-overhead arithmetic', 'Strong: 40 kernels × launch overhead estimated against 5–20 µs kernel times; static core captured, host-gated parts eager; re-capture triggers named. Weak: graphs adopted/rejected without overhead estimate.'),
      c('gsg-measurement', 'risks-measurement', 15, 'Measurement plan verifies overlap, not just speed', 'Strong: timeline evidence specified (copy/compute concurrency, idle gaps), event timing, what “overlap achieved” looks like. Weak: wall-clock only.'),
      c('gsg-contention', 'risks-measurement', 10, 'Resource contention acknowledged', 'Strong: copies/kernels competing for bandwidth/compute units considered; overlap benefit bounded, not assumed total. Weak: overlap assumed free and complete.'),
    ],
    modelAnswer: {
      'dependency-dag': 'Per iteration: stage-in(i+1) depends only on a free staging buffer; compute(i) depends on stage-in(i) complete; copy-out(i) depends on compute(i); host gate: iteration i+2 issue depends on copy-out(i) results. Everything else is independent — in particular stage-in(i+1) ∥ compute(i) ∥ copy-out(i−1) is the legal overlap the design must realize. Double-buffered staging (two pinned buffers, alternating) removes the buffer-reuse false dependency.',
      'stream-plan': 'Assumption arithmetic: 8 MB in at an assumed 16 GB/s effective interconnect ≈ 0.5 ms; compute 40 kernels × ~12 µs ≈ 0.48 ms; 1 MB out ≈ 0.06 ms. Transfer and compute are comparable, so hiding stage-in under compute is worth up to ~2× on the iteration. Plan: copy stream (stage-in/out) + compute stream; event after stage-in(i) gates compute(i); event after compute(i) gates copy-out(i); pinned double buffers for both directions; no legacy default stream anywhere; host waits only on the copy-out(i) event before issuing i+2. Expected steady state ≈ max(compute, stage-in) + copy-out tail, not the sum.',
      'graph-decision': 'Launch overhead assumption ~5 µs × 40 kernels = 200 µs against ~480 µs compute — launch-bound risk is real. Capture the 40-kernel compute DAG per buffer parity (two graphs, alternating) since shapes/pointers are static per buffer; keep copies and host gating eager (they carry the cross-iteration dependency). Re-capture triggers: shape change, buffer reallocation, kernel set change. If measured launch overhead proves <1 µs/kernel on the target system, graphs are optional complexity — decide from the timeline, not fashion.',
      'risks-measurement': 'Risks: pageable staging silently staging through driver buffers (verify pinned allocation), default-queue sync creeping in via library calls, copy/compute bandwidth contention making overlap partial. Measurement: timeline profiler (Nsight Systems example) showing copy and compute concurrency and idle-gap fraction per iteration; event-timed iteration latency before/after; success criterion stated as idle-gap reduction, not only end-to-end speedup. If timeline shows copies serialized, check pinned memory and stream assignment before touching kernels.',
    },
    sources: [GPU_SOURCES.cudaGuide, GPU_SOURCES.cudaBestPractices],
  },
  {
    promptId: 'gpu-profile-diagnosis-placement',
    totalPoints: 100,
    criteria: [
      c('gpd-decomposition', 'diagnosis', 20, 'Step decomposed into fix classes with fractions', 'Strong: 520/900 compute, 260 exposed comms, 90 bubble/idle, 30 data stalls each mapped to a fix class; exposed communication identified as the largest recoverable fraction. Weak: “communication is slow” without decomposition.'),
      c('gpd-kernel-evidence', 'diagnosis', 15, 'Hottest-kernel evidence interpreted correctly', 'Strong: 88% bandwidth roof + 85% achieved occupancy ⇒ memory-bound, residency fine; tensor/occupancy tuning ruled out, traffic/layout ruled in. Weak: recommends occupancy or matrix units for this kernel.'),
      c('gpd-evidence-discipline', 'diagnosis', 15, 'Proven vs suggested separated; no invented numbers', 'Strong: states what profile proves (fractions, bound) vs suggests (why comms exposed: overlap? mapping? volume?), assumptions labeled. Weak: new figures invented or causes asserted beyond evidence.'),
      c('gpd-placement', 'placement', 20, 'Placement justified by communication volume/frequency per parallelism type', 'Strong: TP stays within intra-node fabric node, PP/DP across nodes, degrees multiply to 16, per-type comms reasoning explicit. Weak: degrees changed without topology reasoning, or TP across nodes.'),
      c('gpd-measurements', 'next-measurements', 15, 'Next measurements with falsifiers', 'Strong: timeline check for collective/compute overlap, per-collective timing by size, bubble vs microbatch count; each with a result that would overturn the diagnosis. Weak: “profile more.”'),
      c('gpd-tradeoffs', 'tradeoffs', 15, 'Trade-offs of new placement stated', 'Strong: bubble vs microbatches/memory, overlap contention, DP degree vs all-reduce volume, complexity. Weak: placement presented as strictly better.'),
    ],
    modelAnswer: {
      diagnosis: 'Given (hypothetical) figures: compute 520/900 ≈ 58%, exposed all-reduce 260 ≈ 29%, bubble/idle 90 ≈ 10%, data stalls 30 ≈ 3%. Proven: exposed communication is the largest recoverable fraction — even perfect kernel tuning caps gains at the compute fraction, and the hottest kernel at 88% of bandwidth roof with 85% achieved occupancy is memory-bound with healthy residency, so occupancy/tensor tuning is ruled out for it; traffic/layout/reuse is the only kernel lever. Suggested, not proven: why all-reduce is exposed (no overlap with backward? DP mapping crossing nodes? bucket sizes?) and whether bubble is schedule- or microbatch-count-bound. Those need the measurements below; asserting them now would exceed the evidence.',
      placement: 'Keep TP inside the node (per-layer collectives): TP=8 within node is admissible, TP across InfiniBand is not. Candidate mappings multiplying to 16: (a) TP=8, PP=1, DP=2 — removes pipeline bubble entirely, DP all-reduce across nodes once per step, overlappable with backward; requires model+optimizer state to fit with TP=8 sharding. (b) TP=4, PP=2, DP=2 (current shape) but with collectives overlapped/bucketed and more microbatches if bubble-bound. Prefer (a) if memory fits: it deletes the 90 ms bubble class and keeps latency-sensitive collectives on intra-node fabric; DP=2 all-reduce volume is parameter-sized and hideable. If memory does not fit, (b) with overlap fixes first, placement second.',
      'next-measurements': 'Timeline profiler (Nsight Systems example): are all-reduces concurrent with backward kernels or exposed in gaps? Falsifier: if already overlapped and still 260 ms exposed, volume/bandwidth — not scheduling — binds, and placement/volume reduction is the lever. Per-collective size/time breakdown: many small collectives ⇒ bucketing; few large ⇒ bandwidth/mapping. Bubble vs microbatch count: if bubble ≈ (stages−1)/microbatches prediction, schedule/microbatch fix; if larger, look for stragglers. Data-stall check: loader throughput vs consumption; 30 ms is small — fix last.',
      tradeoffs: 'TP=8: larger per-layer collective groups (latency per collective grows), more sharding complexity, activation memory per GPU changes; PP removal loses pipeline’s memory relief. Overlap: collectives consume compute units/bandwidth and can slow the compute they hide behind — measure exposed, not total, communication. More microbatches: smaller bubble, more activation memory and scheduling overhead. Any placement claim should be A/B measured on step time decomposition, not adopted on reasoning alone.',
    },
    sources: [GPU_SOURCES.narayanan, GPU_SOURCES.nsightCompute, GPU_SOURCES.roofline],
  },
]
