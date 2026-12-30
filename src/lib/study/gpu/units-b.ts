import type { Flashcard, QuizQuestion, StudyUnit } from '@/lib/study/types'
import {
  GPU_SOURCES,
  b,
  bestPracticesRef,
  card,
  cudaGuideRef,
  flash2Ref,
  flashRef,
  hopperRef,
  pmppRef,
  quiz,
  synth,
} from './shared'

/**
 * GPU units 5–8 (roadmap Module 2). Coverage map:
 *  GPU-5 reuse factor, tile sizing, boundary tiles, double
 *    buffering, register tiling, split-K -> cards + quiz, exercise
 *    gpu-ex-tiled-matmul-traffic.
 *  GPU-6 reduction tree/addressing, scan work-depth, histogram
 *    privatization, atomics, shuffles -> cards + quiz, exercise
 *    gpu-ex-scan-reduction.
 *  GPU-7 MMA shapes, accumulation precision, FP16/BF16/FP8 ranges,
 *    alignment, sparsity -> cards + quiz, rubric prompt
 *    gpu-matrix-unit-design (spec-recall judging is worthless;
 *    design judgment is the skill).
 *  GPU-8 IO-awareness, online softmax, recomputation, FA2 work
 *    partitioning, exactness -> cards + quiz, exercise
 *    gpu-ex-online-softmax-attention.
 */

const U5 = 'tiling-onchip-matmul'
const U6 = 'parallel-patterns'
const U7 = 'matrix-units-low-precision'
const U8 = 'flashattention-case-study'

export const UNITS_B: StudyUnit[] = [
  {
    id: U5,
    title: 'Tiling & on-chip scratchpad matmul',
    module: 'Optimization',
    reading:
      'PMPP 4th ed., Ch. 5 (memory architecture and data locality: tiled matrix multiplication) and Ch. 6 (performance considerations). Prerequisite: coalescing/divergence/banks; occupancy helps but is not required.',
    hours: 6,
    normalWeek: 5,
    accelerated: true,
    notes: [
      b('Naive matmul C = A·B (N×N) does 2N³ FLOPs while each thread loads a full row and column: global traffic is O(N³) element loads for O(N²) data — arithmetic intensity ~0.25 FLOP/byte in FP32, deep in memory-bound territory.', pmppRef('Ch. 5, Memory architecture and data locality (tiled matrix multiplication)')),
      b('Tiling: a workgroup cooperatively loads a TILE×TILE slab of A and B into on-chip scratchpad memory once, then every thread reuses those values TILE times from on-chip scratchpad memory. Device-memory traffic falls by a factor of TILE; effective intensity rises by the same factor.', pmppRef('Ch. 5, Memory architecture and data locality (tiling reuse)')),
      b('Tile size is bounded by on-chip scratchpad memory per workgroup (two tiles × TILE² × element size) and by threads per workgroup (one output per thread needs TILE² threads). Bigger tiles reuse more but lower resident workgroups — the occupancy trade-off in concrete form.', synth('Original synthesis for tiling-onchip-matmul: tile-size constraints combining PMPP Ch. 5 tiling with occupancy limiters.')),
      b('Boundary tiles: when N is not a multiple of TILE, out-of-range loads must be zero-filled (predicated) so partial tiles contribute correctly. Zero-fill, not skipping, keeps the inner loop uniform and divergence-free.', pmppRef('Ch. 5, Memory architecture and data locality (boundary conditions in tiling)')),
      b('The phase structure is load → workgroup barrier → compute from scratchpad → workgroup barrier → next tile. Both barriers are required: the first ensures tiles are fully loaded, the second ensures no thread overwrites a tile still in use.', pmppRef('Ch. 5, Memory architecture and data locality (tiled kernel phases)')),
      b('Double buffering overlaps the next tile’s global loads with current-tile compute (two shared buffers, or async-copy engines where the platform offers them), hiding global latency behind math instead of stalling at the barrier.', cudaGuideRef('Programming Interface, Asynchronous Data Copies (cp.async); Hopper TMA')),
      b('Register tiling (thread coarsening): each thread computes a small sub-tile of outputs (e.g., 8×8), reusing loaded A/B values across registers. This raises intensity further and cuts scratchpad traffic per FLOP, at register-pressure cost.', pmppRef('Ch. 6, Performance considerations (thread coarsening)')),
      b('For rectangular GEMM (M×K)·(K×N): FLOPs = 2MNK; minimum device-memory traffic ≈ (MK + KN + MN) elements if each operand is read once. Skinny shapes (small M or N, e.g., decode-time GEMV) have low intensity no matter the tiling — shape determines the roofline position.', synth('Original arithmetic synthesis for tiling-onchip-matmul: GEMM intensity formula derived from PMPP Ch. 5 traffic analysis generalized to rectangular shapes.')),
    ],
    tradeoffs: [
      b('Tile size vs occupancy: the largest tile that fits on-chip scratchpad memory maximizes reuse but may allow only one workgroup per compute unit, weakening latency hiding. Production GEMMs tune tile/block/register shapes per size — there is no universal best.', synth('Original trade-off synthesis for tiling-onchip-matmul from PMPP Ch. 5–6.')),
      b('Split-K: when M×N output tiles are too few to fill the GPU (small output, large K), split the K dimension across blocks and reduce partials — buys parallelism at extra traffic and a reduction step.', synth('Original synthesis for tiling-onchip-matmul: split-K as the standard remedy for low output-tile counts; labeled synthesis, no spine source names it.')),
      b('Epilogue fusion (bias, activation, scaling applied in-register before the single global store) saves a full read-modify-write pass over C — often worth more than micro-tuning the main loop.', synth('Original synthesis for tiling-onchip-matmul: epilogue fusion framed from PMPP Ch. 6 performance considerations.')),
      b('Hand-written tiled GEMM vs library (the vendor GEMM library (the vendor GEMM library/CUTLASS, hipBLAS/rocBLAS, MPS — examples)): libraries encode per-architecture tuning (matrix units, swizzling, pipelines) no course kernel matches. Hand-rolling is for learning or for fused shapes libraries cannot express.', cudaGuideRef('Libraries overview (the vendor GEMM library); Best Practices Guide Ch. 7 (use optimized libraries)')),
    ],
    pitfalls: [
      b('Missing the second workgroup barrier before loading the next tile: fast threads overwrite scratchpad tiles slow threads are still reading — intermittent wrong results.', pmppRef('Ch. 5, Memory architecture and data locality (barrier placement)')),
      b('Bank conflicts in the compute phase: reading a scratchpad tile column-wise without padding serializes scratchpad accesses and can erase the tiling win.', bestPracticesRef('Ch. 9, Memory Optimizations (on-chip scratchpad memory bank conflicts)')),
      b('Assuming square-tile intuition transfers to skinny GEMMs: batch-1 decode GEMV is bandwidth-bound at intensity ~1 FLOP/element regardless of tiling cleverness.', synth('Original pitfall synthesis for tiling-onchip-matmul from the rectangular-intensity analysis above.')),
      b('Benchmarking only sizes that are exact multiples of the tile: boundary handling and wave quantization dominate at realistic, unaligned sizes.', synth('Original synthesis for tiling-onchip-matmul; benchmarking caveat, labeled synthesis.')),
    ],
    sources: [GPU_SOURCES.pmpp, GPU_SOURCES.cudaBestPractices, GPU_SOURCES.cudaGuide],
  },
  {
    id: U6,
    title: 'Parallel patterns: reduction, scan, histogram, atomics',
    module: 'Optimization',
    reading:
      'PMPP 4th ed., Ch. 9 (parallel histogram), Ch. 10 (reduction), Ch. 11 (prefix sum / scan). Atomic and lane-shuffle surfaces differ per platform and live in the GPU Platforms tracks. Prerequisite: execution model; divergence material is used directly.',
    hours: 5,
    normalWeek: 6,
    accelerated: false,
    notes: [
      b('Tree reduction sums N elements in log₂N parallel steps with N−1 total adds: work-efficient and depth-logarithmic, unlike a sequential fold. The pattern generalizes to max, min, and any associative operator.', pmppRef('Ch. 10, Reduction')),
      b('Reduction addressing determines divergence and bank conflicts: interleaved addressing (stride doubling, thread i active if i % (2·stride) == 0) diverges within warps; sequential addressing (stride halving, first threads active) keeps warps uniform and conflict-free.', pmppRef('Ch. 10, Reduction (addressing schemes and divergence)')),
      b('Multi-workgroup reduction needs a second phase: each workgroup writes one partial; a final kernel (or atomics, or cooperative grid sync) combines partials. There is no free grid-wide reduction in the base model.', pmppRef('Ch. 10, Reduction (multi-workgroup reduction)')),
      b('Scan (prefix sum) comes in inclusive/exclusive forms. Hillis–Steele: log N steps, O(N log N) work, simple and warp-friendly. Blelloch: O(N) work via up-sweep/down-sweep, more steps and trickier indexing. Work efficiency vs simplicity is the choice.', pmppRef('Ch. 11, Prefix Sum (Scan)')),
      b('Scan is a building block: stream compaction, radix sort digit offsets, sparse-matrix formats, and load balancing all reduce to scan plus scatter. Recognizing “positions of surviving elements” as exclusive scan is the reusable skill.', pmppRef('Ch. 11, Prefix Sum (Scan) (applications)')),
      b('Histogram via global atomics serializes on hot bins: many threads atomically incrementing the same counter contend, and throughput collapses when the distribution is skewed.', pmppRef('Ch. 9, Parallel Histogram (atomic contention)')),
      b('Privatization fixes histogram contention: each workgroup (or warp) accumulates a private histogram in on-chip scratchpad memory, then merges once. Contention drops from per-element to per-block; cost is scratchpad capacity and a merge pass.', pmppRef('Ch. 9, Parallel Histogram (privatization)')),
      b('Atomics guarantee indivisible read-modify-write, not speed: contention cost scales with simultaneous updates to the same address. Warp-aggregated atomics (one atomic per warp via ballot/shuffle) cut traffic when lanes target the same bin.', cudaGuideRef('Programming Interface, Atomic Functions')),
      b('Warp shuffles (lane-shuffle intrinsics) exchange values between lanes through registers — no on-chip scratchpad memory, no barrier. Warp-level reduction/scan via shuffles is the fast final stage of workgroup reductions.', cudaGuideRef('Programming Interface, Warp Shuffle Functions')),
    ],
    tradeoffs: [
      b('Atomics vs deterministic reduction: atomic accumulation order is nondeterministic, so floating-point results vary run to run. Tree reduction with fixed structure is reproducible. Choose based on whether bitwise reproducibility is required.', synth('Original trade-off synthesis for parallel-patterns: determinism consequence of nondeterministic atomic ordering.')),
      b('Hillis–Steele vs Blelloch scan: extra O(N log N) work is often hidden by bandwidth at small N and by simplicity; Blelloch wins when work efficiency binds (large N, compute-dense pipelines).', pmppRef('Ch. 11, Prefix Sum (Scan) (work efficiency comparison)')),
      b('Privatization granularity: per-thread histograms are fastest but memory-hungry; per-block balances capacity and contention; per-warp is the middle point when bins are few.', pmppRef('Ch. 9, Parallel Histogram (privatization levels)')),
    ],
    pitfalls: [
      b('Floating-point reduction reordering changes results: parallel tree order ≠ sequential order, and neither is “the” correct rounding. Tests must compare with tolerance, and reproducibility claims must name the algorithm.', synth('Original pitfall synthesis for parallel-patterns from PMPP Ch. 10 reduction ordering.')),
      b('Shared-memory reduction without barriers between steps reads values other threads have not yet written (or have overwritten) — race results that pass small tests.', pmppRef('Ch. 10, Reduction (synchronization between steps)')),
      b('Histogram with 256 bins privatized per thread: 256 counters × 256 threads × 4 B = 256 KB — exceeds on-chip scratchpad memory. Privatization level must fit the budget.', pmppRef('Ch. 9, Parallel Histogram (on-chip scratchpad memory budget)')),
      b('Using atomics as synchronization: atomicity of one location does not order other memory accesses without fences/atomics with memory ordering semantics.', cudaGuideRef('Programming Interface, Atomic Functions and memory fences')),
    ],
    sources: [GPU_SOURCES.pmpp, GPU_SOURCES.cudaGuide],
  },
  {
    id: U7,
    title: 'Matrix units & low-precision kernels',
    module: 'Optimization',
    reading:
      'PMPP 4th ed., Ch. 16 (deep learning) for GEMM-centric framing and mixed precision. Matrix-unit APIs (WMMA/mma, rocWMMA/MFMA, simdgroup matrix — labeled examples) live in the GPU Platforms matrix track; WebGPU has no core matrix-unit API, which is itself a platform fact taught there. Prerequisite: tiling. Practice is rubric-judged design: spec-recall judging would be worthless, so the prompt judges precision/shape decisions. Per-generation throughput figures are in the dated Reference appendix only.',
    hours: 4,
    normalWeek: 7,
    accelerated: false,
    notes: [
      b('Matrix units are matrix-multiply-accumulate units: a warp (or warpgroup, on Hopper) collectively computes D = A·B + C for small fixed-shape fragments (e.g., 16×16×16) held distributed across lane registers. They exist because GEMM dominates deep-learning FLOPs.', cudaGuideRef('Programming Interface, Warp Matrix Functions (matrix-fragment API)')),
      b('Fragment layout is opaque by design: each lane holds part of the matrices in registers, and the mapping is architecture-specific. matrix-fragment APIs (matrix-fragment APIs, rocmatrix-fragment API, simdgroup matrix — examples) abstract it; hand-indexing fragment elements is a portability bug.', cudaGuideRef('Programming Interface, Warp Matrix Functions (fragment layout)')),
      b('Mixed precision is the contract: inputs in FP16/BF16/FP8, accumulation in FP32. Accumulation precision, not input precision, usually determines whether training/inference quality survives.', pmppRef('Ch. 16, Deep Learning (mixed precision)')),
      b('FP16 vs BF16: FP16 has 10 mantissa bits, 5 exponent bits (range to ~65504, overflow-prone); BF16 has 7 mantissa bits, 8 exponent bits (FP32-like range, coarser steps). BF16 trades precision for range and rarely needs loss scaling.', cudaGuideRef('Programming Interface, Mathematical Functions / half-precision types (__half, __nv_bfloat16)')),
      b('FP8 comes in E4M3 (more mantissa, less range; typical for weights/activations) and E5M2 (more range; typical for gradients). FP8 needs per-tensor or per-block scaling factors — unscaled FP8 silently destroys small values.', hopperRef('Ch. 4, Hopper Tuning (FP8 / Transformer Engine scaling)')),
      b('Matrix-unit throughput requires shape alignment: dimensions that are multiples of the fragment size (and suitably aligned pointers/strides) take the fast path; odd sizes fall back or pad, sometimes off a cliff.', cudaGuideRef('Programming Interface, Warp Matrix Functions (shape and alignment requirements)')),
      b('Why GEMM dominates: transformer linear layers are dense matmuls whose FLOPs grow quadratically with model width, while elementwise/normalization ops are linear in activations and memory-bound. Optimizing the GEMM path (matrix units) moves end-to-end time; optimizing elementwise ops mostly does not.', synth('Original synthesis for matrix-units-low-precision: GEMM-dominance framing from PMPP Ch. 16 deep-learning chapter; the quadratic-vs-linear argument is this module’s.')),
      b('Structured sparsity doubles matrix-unit throughput only for weights pruned to the hardware pattern (e.g., 2:4). Unstructured sparsity does not engage matrix units and often slows dense kernels down.', hopperRef('Ch. 1, Hopper Architecture (structured sparsity)')),
    ],
    tradeoffs: [
      b('Lower precision: throughput and bandwidth both improve (half the bytes, multiples of the FLOPS), paid in numerical range/precision and scaling bookkeeping. The decision is per-layer and empirical — validate quality, do not assume.', synth('Original trade-off synthesis for matrix-units-low-precision from PMPP Ch. 16 mixed-precision discussion.')),
      b('Library GEMM (the vendor GEMM library (the vendor GEMM library/CUTLASS, hipBLAS/rocBLAS, MPS — examples)) vs hand matrix-fragment APIs: libraries handle swizzling, pipelining, and epilogues per architecture; hand kernels win only for fused or unusual shapes, and lose on maintenance across generations.', cudaGuideRef('Libraries overview; Best Practices Guide Ch. 7 (optimized libraries)')),
      b('Padding to aligned shapes wastes FLOPs on zeros but can unlock matrix-unit paths worth far more; for small/skinny shapes the padding fraction can exceed the gain.', synth('Original synthesis for matrix-units-low-precision from matrix-fragment API alignment requirements.')),
    ],
    pitfalls: [
      b('Accumulating in FP16 because inputs are FP16: long dot products overflow/underflow. Accumulate FP32, convert at the epilogue.', pmppRef('Ch. 16, Deep Learning (accumulation precision)')),
      b('Quoting sparsity TFLOPS for dense models, or FP8 peaks for an FP16 kernel — the roofline precision error in matrix-unit form.', hopperRef('Ch. 1, Hopper Architecture (throughput table)')),
      b('Assuming any matmul shape gets matrix units: unaligned strides/dimensions silently fall back to scalar-core paths an order of magnitude slower. Profile, do not assume.', cudaGuideRef('Programming Interface, Warp Matrix Functions (requirements)')),
      b('FP8 without scaling analysis: values below the representable range flush to zero and training diverges quietly. Scaling factors are part of the algorithm.', hopperRef('Ch. 4, Hopper Tuning (FP8 scaling)')),
    ],
    sources: [GPU_SOURCES.cudaGuide, GPU_SOURCES.hopperTuning, GPU_SOURCES.pmpp],
  },
  {
    id: U8,
    title: 'FlashAttention as case study',
    module: 'Optimization',
    reading:
      'Dao, Fu, Ermon, Rudra & Ré, “FlashAttention,” NeurIPS 2022, whole paper (algorithm, IO analysis, recomputation); Dao, “FlashAttention-2,” ICLR 2024, whole paper (parallelism and work partitioning). Prerequisite: tiling; basic transformer attention (softmax(QKᵀ/√d)V) is assumed and restated in the notes.',
    hours: 6,
    normalWeek: 8,
    accelerated: true,
    notes: [
      b('Standard attention materializes S = QKᵀ/√d and P = softmax(S), both N×N for sequence length N: memory O(N²) and, worse, device-memory traffic O(N²) for matrices that are written once and read once. The FLOPs were never the problem; the IO was.', flashRef('§2, Background (standard attention IO cost)')),
      b('FlashAttention is IO-aware tiling: load workgroups of Q, K, V into SRAM (on-chip scratchpad memory), compute the workgroup’s contribution to the output, and never write S or P to device memory. device-memory traffic drops from quadratic toward linear in N for fixed head dimension; memory becomes O(N).', flashRef('§3, FlashAttention algorithm (tiling)')),
      b('Online softmax makes tiling exact: maintain running row max m, running sum ℓ, and partial output O; when a new block raises the max, rescale previous contributions by exp(m_old − m_new). The result equals full softmax exactly (up to floating-point rounding), not approximately.', flashRef('§3, Online softmax rescaling')),
      b('Recomputation trades FLOPs for IO in the backward pass: instead of storing P (N²), store only O and the softmax statistics (m, ℓ) — O(N) — and recompute P block-by-block during backprop. Extra FLOPs are cheap; device-memory traffic was the bottleneck.', flashRef('§3, Recomputation in the backward pass')),
      b('The IO-complexity result: standard attention needs Θ(Nd + N²) device-memory accesses; FlashAttention needs Θ(N²d²/M) for SRAM size M — fewer accesses whenever d²/M < 1, i.e., when head dimension fits the on-chip budget sensibly.', flashRef('§3, IO complexity analysis (Theorem 2)')),
      b('FlashAttention-2 fixes work partitioning: parallelize over sequence-length workgroups of Q (not only batch/head), split warps so they do not redundantly communicate through on-chip scratchpad memory, and reduce non-matmul FLOPs (rescaling) that matrix units cannot accelerate.', flash2Ref('§3, FlashAttention-2 algorithm (parallelism and work partitioning)')),
      b('Non-matmul FLOPs are the residual bottleneck: softmax exponentials and rescaling run on scalar/vector cores at a fraction of matrix-unit throughput, so FA2 restructures to minimize them per matmul FLOP. Amdahl applies inside the kernel.', flash2Ref('§3.1, Reducing non-matmul FLOPs')),
      b('Causal masking composes with tiling: blocks entirely above the diagonal are skipped (no load, no compute), and only diagonal blocks need elementwise masking — roughly halving work for causal attention.', flashRef('§3, Causal masking with block sparsity')),
    ],
    tradeoffs: [
      b('Exactness vs approximation: FlashAttention changes IO, not math — unlike sparse/low-rank attention approximations. The cost is kernel complexity and head-dimension constraints, not model quality.', flashRef('§1, Introduction (exact attention with IO-awareness)')),
      b('Recomputation vs storage: recomputing P costs extra matmul FLOPs but saves quadratic device-memory traffic and capacity. The trade wins precisely because the kernel was IO-bound; on a hypothetical infinite-bandwidth GPU it would lose.', flashRef('§3, Recomputation trade-off')),
      b('Workgroup sizes vs occupancy: larger SRAM tiles cut IO further but reduce resident workgroups/warps; FA2’s partitioning work is largely about recovering parallelism that naive tiling surrendered.', flash2Ref('§3.2, Parallelism and work partitioning between warps')),
    ],
    pitfalls: [
      b('Calling FlashAttention an approximation or a sparsity method: it computes exact dense attention. Approximations change the function; FlashAttention changes the memory traffic.', flashRef('§1, Introduction')),
      b('Implementing online softmax without rescaling O and ℓ when the running max increases: results are silently wrong whenever a later block contains the row maximum — i.e., almost always.', flashRef('§3, Online softmax update equations')),
      b('Forgetting the √d scale or applying it after softmax: scaling belongs on S before exponentiation; misplacement changes the distribution, not just the magnitude.', flashRef('§2, Background (scaled dot-product attention)')),
      b('Expecting FlashAttention speedups at tiny sequence lengths: when N² fits cache and launch overhead dominates, IO-awareness has little to save.', synth('Original pitfall synthesis for flashattention-case-study from the IO analysis in Dao et al. §3; small-N caveat is this module’s.')),
    ],
    sources: [GPU_SOURCES.flashAttention, GPU_SOURCES.flashAttention2],
  },
]

export const CARDS_B: Flashcard[] = [
  card(U5, 'naive-intensity', 'Naive N×N FP32 matmul arithmetic intensity, roughly?', '2N³ FLOPs over O(N³) element loads (~8 bytes per FMA pair from two operands) → ~0.25 FLOP/byte: deeply memory-bound without reuse.', pmppRef('Ch. 5, Memory architecture and data locality')),
  card(U5, 'tiling-factor', 'Tiling with TILE=T reduces device-memory traffic by what factor, and why?', 'Factor T: each loaded A/B element is reused T times from on-chip scratchpad memory across the workgroup’s outputs instead of being re-fetched from device memory per output.', pmppRef('Ch. 5, Memory architecture and data locality (tiling)')),
  card(U5, 'tile-limits', 'What bounds tile size?', 'On-chip scratchpad memory per workgroup (two T×T tiles), threads per workgroup (T² outputs at one per thread), and the occupancy cost of both. Bigger tile = more reuse, fewer resident workgroups.', synth('Original card synthesis for tiling-onchip-matmul from PMPP Ch. 5 and occupancy limiters.')),
  card(U5, 'boundary-zero-fill', 'How are boundary tiles handled in tiled matmul?', 'Predicated loads zero-fill out-of-range elements, so partial tiles contribute zeros and the inner loop stays uniform.', pmppRef('Ch. 5, Memory architecture and data locality (boundary conditions)')),
  card(U5, 'two-barriers', 'Why two workgroup barriers per tile phase?', 'First: tiles fully loaded before compute reads them. Second: all threads done reading before the next load overwrites on-chip scratchpad memory.', pmppRef('Ch. 5, Memory architecture and data locality (phases)')),
  card(U5, 'double-buffering', 'What does double buffering overlap?', 'Next tile’s global→shared loads with current tile’s compute (two buffers, async-copy engines), hiding global latency behind math.', cudaGuideRef('Programming Interface, Asynchronous Data Copies')),
  card(U5, 'register-tiling', 'Register tiling / thread coarsening: idea and cost?', 'Each thread computes a sub-tile of outputs, reusing A/B values across registers — higher intensity, less shared traffic per FLOP, paid in register pressure.', pmppRef('Ch. 6, Performance considerations (thread coarsening)')),
  card(U5, 'gemm-intensity', 'GEMM (M×K)·(K×N): FLOPs and minimum traffic?', '2MNK FLOPs; minimum ~(MK + KN + MN) elements moved if operands are read once. Skinny shapes cap intensity regardless of tiling.', synth('Original card synthesis for tiling-onchip-matmul: rectangular GEMM intensity arithmetic.')),
  card(U5, 'split-k', 'When is split-K the right GEMM decomposition?', 'When output tiles (M×N) are too few to fill the GPU but K is large: split K across workgroups, then reduce partials — parallelism bought with extra traffic.', synth('Original card synthesis for tiling-onchip-matmul: split-K remedy for low tile counts.')),
  card(U5, 'epilogue-fusion', 'Why fuse bias/activation into the GEMM epilogue?', 'Applies them in-register before the single store of C, saving a full read-modify-write pass over the output matrix.', synth('Original card synthesis for tiling-onchip-matmul: epilogue fusion.')),
  card(U5, 'library-vs-hand', 'When hand-roll GEMM instead of the vendor GEMM library (the vendor GEMM library/CUTLASS, hipBLAS/rocBLAS, MPS — examples)?', 'Learning, or fused/unusual shapes libraries cannot express. For standard dense GEMM, library per-architecture tuning wins.', cudaGuideRef('Libraries overview (the vendor GEMM library)')),

  card(U6, 'reduction-depth', 'Tree reduction: steps and total work for N elements?', 'log₂N parallel steps, N−1 total operations — work-efficient with logarithmic depth for any associative operator.', pmppRef('Ch. 10, Reduction')),
  card(U6, 'reduction-addressing', 'Interleaved vs sequential reduction addressing?', 'Interleaved (stride doubling) diverges within warps and conflicts; sequential (stride halving, first threads active) keeps warps uniform and bank-conflict-free.', pmppRef('Ch. 10, Reduction (addressing)')),
  card(U6, 'multiblock-reduction', 'How does multi-workgroup reduction finish?', 'Each block writes one partial; a second kernel/atomic/cooperative sync combines partials. No free grid-wide reduction exists.', pmppRef('Ch. 10, Reduction (multi-workgroup)')),
  card(U6, 'scan-variants', 'Hillis–Steele vs Blelloch scan: work and character?', 'Hillis–Steele: O(N log N) work, log N steps, simple. Blelloch: O(N) work via up/down-sweep, trickier indexing. Simplicity vs work efficiency.', pmppRef('Ch. 11, Prefix Sum (Scan)')),
  card(U6, 'scan-uses', 'Name three problems that reduce to scan + scatter.', 'Stream compaction (positions of survivors), radix-sort digit offsets, sparse format construction / load balancing.', pmppRef('Ch. 11, Prefix Sum (Scan) (applications)')),
  card(U6, 'histogram-contention', 'Why do global-atomic histograms collapse on skewed data?', 'Many threads serialize on the same hot bin counter; atomic throughput to one address is the bottleneck.', pmppRef('Ch. 9, Parallel Histogram')),
  card(U6, 'privatization', 'Histogram privatization: mechanism and cost?', 'Per-block/warp private histograms in on-chip scratchpad memory, merged once at the end. Contention drops to per-block; cost is scratchpad capacity + merge pass.', pmppRef('Ch. 9, Parallel Histogram (privatization)')),
  card(U6, 'atomics-determinism', 'Atomic accumulation vs tree reduction for FP sums: reproducibility?', 'Atomic order is nondeterministic → run-to-run variation. Fixed-structure tree reduction is reproducible. Neither equals sequential rounding.', synth('Original card synthesis for parallel-patterns: determinism of atomic ordering.')),
  card(U6, 'warp-shuffle', 'What do warp shuffles replace?', 'Shared-memory round-trips for intra-warp exchange: values move register-to-register between lanes, no barrier. Fast final stage of reductions/scans.', cudaGuideRef('Programming Interface, Warp Shuffle Functions')),
  card(U6, 'atomics-sync', 'Does an atomic increment synchronize other memory accesses?', 'No — atomicity covers that location; ordering other accesses needs fences or atomics with explicit memory-ordering semantics.', cudaGuideRef('Programming Interface, Atomic Functions and fences')),

  card(U7, 'mma-fragment', 'What does a matrix-unit MMA compute, and where do operands live?', 'D = A·B + C for a small fixed-shape fragment, computed collectively by a warp/warpgroup with operands distributed across lane registers in an opaque layout.', cudaGuideRef('Programming Interface, Warp Matrix Functions')),
  card(U7, 'accumulation-precision', 'Mixed-precision contract for matrix-unit GEMM?', 'Low-precision inputs (FP16/BF16/FP8), FP32 accumulation, convert at epilogue. Accumulation precision usually decides quality survival.', pmppRef('Ch. 16, Deep Learning (mixed precision)')),
  card(U7, 'fp16-bf16', 'FP16 vs BF16 in one line each.', 'FP16: 10 mantissa / 5 exponent bits — precise, overflow-prone (max ~65504). BF16: 7 mantissa / 8 exponent — FP32-like range, coarser steps, rarely needs loss scaling.', cudaGuideRef('Programming Interface, half-precision types')),
  card(U7, 'fp8-formats', 'FP8 E4M3 vs E5M2, and the non-negotiable extra?', 'E4M3: more mantissa (weights/activations). E5M2: more range (gradients). Both need scaling factors; unscaled FP8 flushes small values to zero.', hopperRef('Ch. 4, Hopper Tuning (FP8 scaling)')),
  card(U7, 'alignment-cliff', 'Why can an odd-sized GEMM run 10× slower than a slightly larger aligned one?', 'Matrix-unit fast paths need fragment-multiple dimensions and aligned strides; odd shapes pad or fall back to scalar-core paths.', cudaGuideRef('Programming Interface, Warp Matrix Functions (alignment)')),
  card(U7, 'gemm-dominates', 'Why do matrix units target GEMM specifically?', 'Transformer linear layers are dense matmuls with FLOPs quadratic in width; elementwise ops are linear and memory-bound. GEMM is where end-to-end time lives.', synth('Original card synthesis for matrix-units-low-precision: GEMM dominance argument.')),
  card(U7, 'structured-sparsity', 'Which sparsity doubles matrix-unit throughput?', 'Hardware-pattern structured sparsity (e.g., 2:4). Unstructured sparsity does not engage matrix units.', hopperRef('Ch. 1, Hopper Architecture (structured sparsity)')),
  card(U7, 'fragment-opacity', 'Why must you not hand-index matrix-fragment API fragment elements?', 'Lane-to-element mapping is architecture-specific and opaque by design; hand-indexing breaks portability across generations.', cudaGuideRef('Programming Interface, Warp Matrix Functions (fragment layout)')),
  card(U7, 'padding-tradeoff', 'Padding a GEMM to aligned shapes: when does it lose?', 'When padding fraction is large (small/skinny shapes): wasted zero FLOPs can exceed the matrix-unit gain.', synth('Original card synthesis for matrix-units-low-precision: padding trade-off.')),

  card(U8, 'standard-attention-io', 'What makes standard attention slow/memory-hungry at long N?', 'It materializes N×N S and P matrices in device memory: O(N²) memory and O(N²) write+read traffic for single-use intermediates. IO, not FLOPs, binds.', flashRef('§2, Background')),
  card(U8, 'flash-idea', 'FlashAttention in one sentence.', 'Tile Q/K/V through SRAM, maintain online-softmax statistics, never write S/P to device memory: exact attention with O(N) memory and far less device-memory traffic.', flashRef('§3, FlashAttention algorithm')),
  card(U8, 'online-softmax', 'Online softmax state and update when max increases?', 'Running max m, sum ℓ, partial output O. New max m′: rescale ℓ and O by exp(m − m′) before adding the new block’s contribution.', flashRef('§3, Online softmax rescaling')),
  card(U8, 'recomputation', 'What does FlashAttention store for backward, and what does it recompute?', 'Stores O and per-row (m, ℓ) — O(N). Recomputes P block-by-block in backward instead of reading an N×N matrix from device memory.', flashRef('§3, Recomputation')),
  card(U8, 'io-complexity', 'FlashAttention device-memory access complexity vs standard?', 'Θ(N²d²/M) vs Θ(Nd + N²), for SRAM size M and head dim d. Wins when d²/M < 1.', flashRef('§3, IO complexity analysis')),
  card(U8, 'fa2-partitioning', 'What did FlashAttention-2 change?', 'Work partitioning: parallelize over Q sequence workgroups, split warps to avoid redundant scratchpad communication, cut non-matmul FLOPs. ~2× over FA1 on A100.', flash2Ref('§3, FlashAttention-2 algorithm')),
  card(U8, 'non-matmul-flops', 'Why do softmax/rescaling FLOPs matter if they are few?', 'They run on scalar/vector cores at a fraction of matrix-unit throughput; Amdahl inside the kernel makes them the residual bottleneck.', flash2Ref('§3.1, Reducing non-matmul FLOPs')),
  card(U8, 'exactness', 'Is FlashAttention approximate?', 'No — exact dense attention (up to FP rounding). It changes memory traffic, not the function. Sparse/low-rank methods are the approximations.', flashRef('§1, Introduction')),
  card(U8, 'causal-blocks', 'How does causal masking interact with tiling?', 'Blocks fully above the diagonal are skipped entirely; only diagonal blocks need elementwise masks — roughly half the work saved.', flashRef('§3, Causal masking')),
  card(U8, 'scale-placement', 'Where does the 1/√d scale apply?', 'On S = QKᵀ before softmax exponentiation. After softmax it would change the distribution incorrectly.', flashRef('§2, Background')),
]

export const QUIZ_B: QuizQuestion[] = [
  quiz(U5, 'q-traffic-factor', 'TILE=32 tiled matmul vs naive: device memory element loads fall by roughly…', ['2×', '32×', '1024×', 'No change; tiling only helps cache'], 1, 'Each loaded element is reused TILE times from on-chip scratchpad memory, so traffic divides by TILE=32. Intensity rises by the same factor.', pmppRef('Ch. 5, Memory architecture and data locality (tiling)')),
  quiz(U5, 'q-tile-occupancy', 'Doubling TILE from 16 to 32 (shared per workgroup 2·T²·4 B: 2 KB → 8 KB) primarily risks…', ['More bank conflicts, since larger tiles span more banks', 'Fewer resident workgroups per compute unit', 'More divergence in tile loops', 'More register spilling from the larger shared array'], 1, 'On-chip scratchpad memory per workgroup quadruples, cutting resident workgroups. Reuse improves; latency-hiding residency falls. That tension is the tuning problem.', synth('Original quiz synthesis for tiling-onchip-matmul: tile size vs occupancy arithmetic.')),
  quiz(U5, 'q-missing-barrier', 'Tiled kernel intermittently wrong; removing the barrier after compute phase “for speed” was the last change. Cause?', ['Stale values from uncoalesced loads', 'The next tile load overwrites data still being read', 'Lower occupancy changing the order in which tiles finish', 'Boundary tiles reading past the end of the input matrices'], 1, 'This is a race on scratchpad memory. Both barriers are load-bearing: post-load (data ready) and post-compute (safe to overwrite). Removing either races.', pmppRef('Ch. 5, Memory architecture and data locality (phases)')),
  quiz(U5, 'q-skinny-gemm', 'Decode GEMV: (1×8192)·(8192×8192) FP16. Roofline position?', ['Compute-bound, since the matrix units set the rate', 'Memory-bound, since each weight element is read only once', 'Latency-bound, since a single row exposes no parallelism', 'Occupancy-bound, since few workgroups can be resident'], 1, 'Each weight is used once: intensity ≈ 2 FLOP / 2 bytes = 1 FLOP/byte, far left of any tensor ridge. Tiling cannot create reuse that the shape lacks.', synth('Original quiz synthesis for tiling-onchip-matmul: skinny-GEMM intensity arithmetic.')),
  quiz(U5, 'q-boundary', 'N=100, TILE=32. Correct boundary handling?', ['Skip the partial edge tiles', 'Zero-fill out-of-range loads via predication', 'Clamp out-of-range indices to the last valid row and column', 'Wrap out-of-range indices around to the start of the matrix'], 1, 'Predicated zero-fill keeps partial tiles correct and the inner loop uniform. Skipping tiles drops results, and clamping or wrapping adds real values into the sums. Pre-padding in device memory can also work but is not the only option and costs traffic.', pmppRef('Ch. 5, Memory architecture and data locality (boundary conditions)')),
  quiz(U5, 'q-split-k', 'GEMM output 128×128, K=16384, GPU has 100+ compute units, tile 128×128. Problem and remedy?', ['Too little memory reuse; shrink the tile to raise intensity', 'One output tile cannot fill the GPU; split along K to parallelize', 'Bank conflicts; pad the input tiles', 'Divergence across the K loop; sort the inputs by magnitude'], 1, 'Output parallelism is 1 tile; the parallelism lives in K. Split-K trades a partials reduction for compute unit utilization.', synth('Original quiz synthesis for tiling-onchip-matmul: split-K diagnosis.')),

  quiz(U6, 'q-reduction-steps', 'Reducing 1,048,576 elements by tree: parallel steps and total adds?', ['1,048,575 steps; 1,048,575 adds', '20 steps; 1,048,575 adds', '20 steps; 20 adds', '10 steps; 524,288 adds'], 1, 'Depth log₂(2²⁰) = 20 steps; work is N−1 adds regardless of tree shape. Work-efficient and shallow.', pmppRef('Ch. 10, Reduction')),
  quiz(U6, 'q-scan-choice', 'Small scan (N=1024) inside a bandwidth-bound kernel: Hillis–Steele or Blelloch?', ['Blelloch, since work efficiency matters at every input size', 'Hillis–Steele, since its extra work is hidden here', 'A sequential scan on one thread', 'An atomic counter, since it yields every prefix in one pass'], 1, 'Work efficiency binds at large N/compute-dense settings. At small N in a bandwidth-bound kernel, Hillis–Steele’s simplicity and warp-friendliness win.', pmppRef('Ch. 11, Prefix Sum (Scan)')),
  quiz(U6, 'q-histogram-skew', 'Histogram where 90% of values fall in bin 0, global atomics. Expected behavior and fix?', ['Fast, since atomics from different lanes proceed in parallel', 'Bin 0 serializes; privatize per block or warp, then merge', 'Bin 0 causes bank conflicts; pad the bin array to spread it', 'Warps diverge on bin 0; sorting the input is the only fix'], 1, 'Same-address atomics serialize. Privatization moves contention to a once-per-block merge. Sorting the input first is a possible but heavier alternative, not the only fix.', pmppRef('Ch. 9, Parallel Histogram')),
  quiz(U6, 'q-determinism', 'Requirement: bitwise-reproducible FP sum across runs. Choose…', ['Global atomic additions into one accumulator', 'A tree reduction with a fixed structure', 'Atomic additions in FP64, then round to FP32', 'Per-workgroup atomics merged by a global atomic'], 1, 'Atomic order varies run to run, changing rounding. A fixed reduction tree fixes the association order.', synth('Original quiz synthesis for parallel-patterns: determinism requirement.')),
  quiz(U6, 'q-compaction', 'Stream compaction (keep elements passing a predicate, preserve order) decomposes as…', ['Sort → scan → truncate', 'Predicate flags → exclusive scan → scatter', 'Flag → atomic counter for slots → scatter', 'Flag → reduce to a count → gather the prefix'], 1, 'Exclusive scan of 0/1 flags gives each surviving element its output index; scatter writes it there. Order is preserved.', pmppRef('Ch. 11, Prefix Sum (Scan) (applications)')),
  quiz(U6, 'q-privatization-fit', '256-bin histogram, privatize per thread in on-chip scratchpad memory, 256 threads/block. Feasible?', ['Yes: each thread only ever touches its own 256 private bins', 'No: 256 KB exceeds scratchpad capacity', 'Yes, if updates are atomic', 'No: scratchpad memory cannot be indexed by a computed bin'], 1, '256 bins × 256 threads × 4 B = 256 KB, so the privatization level must be coarser to fit the scratchpad budget. Per-block (1 KB) or per-warp fits easily.', pmppRef('Ch. 9, Parallel Histogram (on-chip scratchpad memory budget)')),

  quiz(U7, 'q-accumulate', 'FP16 inputs, K=8192 dot product. Accumulation precision?', ['FP16, to match the inputs and avoid conversions', 'FP32, converting to the output type at the end', 'BF16, for its wider exponent range at 16 bits', 'INT32, converting each product to integer first'], 1, 'Long FP16 accumulation overflows/underflows and loses small terms. Mixed precision accumulates FP32.', pmppRef('Ch. 16, Deep Learning (mixed precision)')),
  quiz(U7, 'q-bf16-choice', 'Training without loss scaling keeps overflowing in FP16. Switch to BF16 because…', ['It has more mantissa bits, so values round less', 'It has an FP32-like exponent range', 'It runs faster than FP16 on every GPU', 'It accumulates internally in FP64'], 1, 'BF16: 7 mantissa / 8 exponent bits. Range matches FP32, so overflow largely disappears; precision per step is coarser.', cudaGuideRef('Programming Interface, half-precision types')),
  quiz(U7, 'q-fp8-scaling', 'FP8 kernel produces zeros for small activations and quality collapses. Missing piece?', ['Higher occupancy to hide conversion latency', 'Scaling factors to map values into FP8 range', 'Padded shapes aligned for FP8 tensor paths', 'Double buffering to keep small values staged'], 1, 'FP8 range is tiny; unscaled small values flush to zero. Per-tensor or per-block scaling is part of the algorithm, not an optimization.', hopperRef('Ch. 4, Hopper Tuning (FP8 scaling)')),
  quiz(U7, 'q-alignment', 'GEMM dims 1000×1000×1000 runs far below matrix-unit peak; 1024³ flies. Likely cause?', ['Occupancy falls because 1000 is not a power of two', 'The shape misses the aligned matrix-unit fast path', 'Bank conflicts appear whenever a row length is even', 'Launch overhead dominates for the smaller problem'], 1, 'Tensor paths require aligned, fragment-multiple shapes. Odd dims pad (waste) or fall back to scalar/vector cores.', cudaGuideRef('Programming Interface, Warp Matrix Functions (alignment)')),
  quiz(U7, 'q-sparsity-claim', 'Model is dense; vendor quotes 2× TFLOPS “with sparsity.” Your expected peak?', ['The quoted figure, as hardware skips any zeros', 'Roughly half of the quoted figure', 'Double the quote, as dense weights use all lanes', 'The FP64 peak, as sparsity paths are disabled'], 1, 'Structured-sparsity throughput applies only to 2:4 pattern-pruned weights. Dense models get the dense peak.', hopperRef('Ch. 1, Hopper Architecture (structured sparsity)')),
  quiz(U7, 'q-fragment', 'Hand-indexing matrix-fragment API fragment elements to fuse an epilogue is…', ['A recommended way to gain performance', 'A portability bug, as layout is opaque', 'Required by the matrix-fragment API', 'Safe if the warp size stays at 32 lanes'], 1, 'Fragment layout is opaque and architecture-specific. Fragments abstract the lane mapping precisely because it changes across architectures. Use API-level store/epilogue patterns.', cudaGuideRef('Programming Interface, Warp Matrix Functions (fragment layout)')),

  quiz(U8, 'q-why-flash', 'FlashAttention’s speedup source, precisely?', ['It approximates attention, so far fewer FLOPs are executed', 'It cuts device-memory traffic by never materializing S and P', 'It skips near-zero attention scores using structured sparsity', 'It lowers precision, so matrix units run at a higher peak'], 1, 'The math is exact and FLOPs are essentially unchanged (backward even adds recompute FLOPs). The win is IO-aware tiling that eliminates quadratic device-memory traffic for intermediates.', flashRef('§1, Introduction; §3, IO analysis')),
  quiz(U8, 'q-online-rescale', 'Online softmax: new block max exceeds running max. Required updates?', ['None, since the max only matters at the final normalization step', 'Rescale ℓ and partial O by exp(m_old − m_new), then add the block', 'Discard ℓ and partial O, then restart the row using the new max', 'Clamp the new block’s scores to the old max, then add the block'], 1, 'Previous contributions were normalized against the old max; rescaling by exp(m_old − m_new) keeps the running statistics consistent. Omitting it is silently wrong.', flashRef('§3, Online softmax rescaling')),
  quiz(U8, 'q-memory', 'FlashAttention memory vs standard attention (sequence N, head dim d)?', ['O(N²) for both, since every score must be held', 'O(N) stored vs O(N²)', 'O(N·d²) stored vs O(N²)', 'O(1) stored vs O(N²)'], 1, 'Only the output and per-row softmax statistics (m, ℓ) persist. S/P exist only as SRAM tiles.', flashRef('§3, FlashAttention algorithm')),
  quiz(U8, 'q-recompute-trade', 'Why is recomputing P in backward a win despite extra FLOPs?', ['Extra FLOPs are free because matrix units otherwise sit fully powered down', 'The kernel is IO-bound, so compute is cheaper than storing and moving P', 'Recomputed P is more accurate than a stored copy that was rounded earlier', 'Recomputing P lets the backward pass skip the softmax and its statistics'], 1, 'The trade exchanges abundant compute for scarce bandwidth/capacity: extra matmul FLOPs cost less than quadratic traffic for a stored P. It is correct exactly because attention was IO-bound.', flashRef('§3, Recomputation')),
  quiz(U8, 'q-fa2', 'FlashAttention-2’s main changes over FA1?', ['Replacing exact attention with a sparse approximation of scores', 'Better parallelism, work partitioning, and fewer non-matmul FLOPs', 'Moving all tile matmuls to FP8 with per-block scaling factors', 'Storing P for the backward pass so nothing is ever recomputed'], 1, 'FA2 adds sequence-block parallelism and better warp work partitioning. It is a work-partitioning and non-matmul-FLOP reduction story, reaching much higher matrix-unit utilization on A100.', flash2Ref('§3, FlashAttention-2 algorithm')),
  quiz(U8, 'q-small-n', 'Sequence length 128, batch small: FlashAttention vs standard attention?', ['Flash is still far faster, as its speedup does not depend on N', 'Little to gain, since there is little memory traffic to save', 'Flash gives wrong results, as tiles exceed the sequence length', 'Standard wins asymptotically, as it is O(N) at short lengths'], 1, 'The IO saving scales with N² traffic; at tiny N the intermediates fit in cache, there is little traffic to save, and fixed launch overheads dominate.', synth('Original quiz synthesis for flashattention-case-study: small-N caveat from IO analysis.')),
  quiz(U8, 'q-causal', 'Causal FlashAttention work vs dense, roughly?', ['The same, since masked scores are still computed', 'About half, since masked blocks are skipped', 'About double, since masking adds a second pass', 'About a quarter, since both dimensions halve'], 1, 'Block-level skipping eliminates the fully masked blocks of the upper triangle; only diagonal blocks need elementwise masking.', flashRef('§3, Causal masking')),
]
