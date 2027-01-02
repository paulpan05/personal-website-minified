import type { ExercisePublic } from '@/lib/study/types'
import {
  GPU_SOURCES,
  bestPracticesRef,
  cudaGuideRef,
  pmppRef,
  rooflineRef,
  synth,
} from './shared'

/**
 * GPU judged practice: deterministic CPU-side surrogates (the judge
 * has no GPU). Numeric exercises specify exact fixed-decimal output
 * because comparison is whitespace-insensitive token equality with
 * no float tolerance. Hidden tests cover every edge/constraint
 * class named in each statement; Python + C++ references in
 * exercises-server.ts were executed against every test.
 */
export const GPU_EXERCISES: ExercisePublic[] = [
  {
    id: 'gpu-ex-roofline-verdict',
    unitId: 'gpu-architecture-roofline',
    title: 'Roofline Verdict',
    difficulty: 'Warm-up',
    statement:
      'For each kernel, given peak TFLOPS (for its precision), device-memory bandwidth in GB/s, total FLOPs, and bytes moved from device memory, compute the roofline bound in TFLOPS: bound = min(peak, flops / bytes * bandwidth / 1000). Classify as memory-bound when bound < peak, otherwise compute-bound (an exact tie is compute-bound).',
    inputFormat:
      'First line: integer T. Each of the next T lines: peakTflops bandwidthGBs flops bytes (numbers; flops and bytes may be large).',
    outputFormat:
      'T lines, each: bound with exactly 3 decimal places, a space, then memory-bound or compute-bound. Rounding: fixed-decimal values are rounded half-to-even on the exact double-precision result (Python format / C++ iostream / Go fmt default); Java and JavaScript default formatting rounds half-up, so implement half-to-even explicitly in those languages.',
    constraints: [
      '1 <= T <= 1000',
      'peakTflops > 0, bandwidthGBs > 0, bytes > 0, flops >= 0',
      'flops and bytes up to 10^18; use double precision and the formula order given',
    ],
    sampleInput: '2\n60 3000 2000000000 1000000000\n60 3000 900000000000 1000000000\n',
    sampleOutput: '6.000 memory-bound\n60.000 compute-bound\n',
    hints: [
      'Arithmetic intensity is flops/bytes; the sloped roof is intensity × bandwidth, converted to TFLOPS.',
      'Compare bound with peak for the label; the tie case is defined as compute-bound.',
    ],
    sources: [GPU_SOURCES.roofline, GPU_SOURCES.pmpp],
    ...rooflineRef('§2, The Roofline model (bound and ridge)'),
  },
  {
    id: 'gpu-ex-grid-indexing',
    unitId: 'gpu-execution-model',
    title: 'Grid Indexing Desk',
    difficulty: 'Warm-up',
    statement:
      'A 1D kernel launch covers n elements with blockSize threads per workgroup. Report the number of blocks and idle (out-of-range) threads in the launch. Then answer q index queries: for a global thread index, report its workgroupId and localId, or out if the index is not a valid element index (index < 0 or index >= n). When n = 0 there are no blocks and no idle threads.',
    inputFormat:
      'First line: n blockSize q. Second line (present when q > 0): q integers, the query indices.',
    outputFormat:
      'First line: blocks idleThreads. Then q lines, each either "workgroupId localId" or "out".',
    constraints: [
      '0 <= n <= 10^18, 1 <= blockSize <= 1024, 0 <= q <= 100000',
      'Query indices fit in signed 64-bit; use 64-bit arithmetic',
    ],
    sampleInput: '1000 256 3\n0 999 1000\n',
    sampleOutput: '4 24\n0 0\n3 231\nout\n',
    hints: [
      'Blocks are ceiling division; idle threads are blocks*blockSize - n (with n=0 special-cased).',
      'workgroupId = index / blockSize, localId = index % blockSize, after the range check.',
    ],
    sources: [GPU_SOURCES.cudaGuide, GPU_SOURCES.pmpp],
    ...cudaGuideRef('Programming Model, Thread Hierarchy (indexing and grid sizing)'),
  },
  {
    id: 'gpu-ex-transaction-counting',
    unitId: 'coalescing-divergence-banks',
    title: 'Transaction Counting',
    difficulty: 'Medium',
    statement:
      'A warp of 32 lanes reads global memory: lane i reads the 4-byte element at byte address offset + i*stride, covering bytes offset + i*stride through offset + i*stride + 3. Count the distinct 32-byte sectors touched by any of those bytes: an unaligned read that straddles a sector boundary touches both sectors (for example, stride 0 and offset 31 touches sectors 0 and 1). Separately, the warp reads on-chip scratchpad memory: lane i reads 4-byte word index i*bankStride, where bank = wordIndex mod 32. Report the bank-conflict degree: the maximum number of lanes hitting one bank at distinct addresses. Lanes reading the same address broadcast and count once (so bankStride = 0 gives degree 1).',
    inputFormat: 'One line: strideBytes offsetBytes bankStrideWords (integers).',
    outputFormat: 'One line: sectors conflictDegree.',
    constraints: [
      '0 <= strideBytes <= 10^6, 0 <= offsetBytes <= 10^6, 0 <= bankStrideWords <= 10^6',
      'Sector of a byte address is floor(address / 32); addresses are non-negative and need not be aligned',
    ],
    sampleInput: '4 0 32\n',
    sampleOutput: '4 32\n',
    hints: [
      'Coalesced float reads (stride 4, offset 0) touch 128 bytes = 4 sectors; column access to a 32-wide tile is the 32-way conflict.',
      'For banks, group lanes by bank but collapse identical addresses first. For sectors, count both sectors of a straddling 4-byte read.',
    ],
    sources: [GPU_SOURCES.cudaBestPractices, GPU_SOURCES.pmpp],
    ...bestPracticesRef('Ch. 9, Memory Optimizations (coalesced access; on-chip scratchpad memory bank conflicts)'),
  },
  {
    id: 'gpu-ex-occupancy-calculator',
    unitId: 'occupancy-latency-hiding',
    title: 'Occupancy Calculator',
    difficulty: 'Medium',
    statement:
      'Simplified occupancy model (no allocation-granularity rounding): resident workgroups per compute unit are limited by threads (floor(maxThreadsPerComputeUnit / threadsPerWorkgroup)), registers (floor(regsPerComputeUnit / (regsPerThread * threadsPerWorkgroup)), unlimited when regsPerThread = 0), on-chip scratchpad memory (floor(scratchpadPerComputeUnitKB / scratchpadPerWorkgroupKB), unlimited when scratchpadPerWorkgroupKB = 0), and maxWorkgroupsPerComputeUnit. Report resident workgroups, active warps (workgroups * ceil(threadsPerWorkgroup / 32)), occupancy percent (activeWarps / maxWarpsPerComputeUnit * 100), and the binding limiter name. On ties for the minimum, report the first in this order: registers, scratchpad, threads, workgroups. Unlimited limiters never bind.',
    inputFormat:
      'One line: threadsPerWorkgroup regsPerThread scratchpadPerWorkgroupKB maxThreadsPerComputeUnit maxWorkgroupsPerComputeUnit regsPerComputeUnit scratchpadPerComputeUnitKB maxWarpsPerComputeUnit.',
    outputFormat:
      'One line: workgroups activeWarps occupancyPercent (exactly 2 decimals) limiter, where limiter is registers, scratchpad, threads, or workgroups. Rounding: fixed-decimal values are rounded half-to-even on the exact double-precision result (Python format / C++ iostream / Go fmt default); Java and JavaScript default formatting rounds half-up, so implement half-to-even explicitly in those languages.',
    constraints: [
      'threadsPerWorkgroup >= 1; all other values >= 0; maxWarpsPerComputeUnit >= 1',
      'Scratchpad values are integers (KB); a workgroup that fits nowhere gives 0 workgroups and 0.00 percent',
    ],
    sampleInput: '256 64 48 2048 32 65536 164 64\n',
    sampleOutput: '3 24 37.50 scratchpad\n',
    hints: [
      'Compute each limiter’s workgroup count separately, then take the minimum; the sample is scratchpad-bound (floor(164/48) = 3).',
      'Warps per workgroup round up: a 100-thread workgroup still occupies 4 warps.',
    ],
    sources: [GPU_SOURCES.cudaBestPractices, GPU_SOURCES.cudaGuide],
    ...bestPracticesRef('Ch. 10, Execution Configuration Optimizations (occupancy limiters)'),
  },
  {
    id: 'gpu-ex-tiled-matmul-traffic',
    unitId: 'tiling-onchip-matmul',
    title: 'Tiled Matmul Traffic',
    difficulty: 'Medium',
    statement:
      'GEMM C = A·B with A M×K, B K×N, element size elemBytes. FLOPs = 2*M*N*K. Naive kernel element loads = 2*M*N*K (each output loads a row and a column). Tiled kernel with TILE=tile: each A element is loaded ceil(N/tile) times and each B element ceil(M/tile) times, so tiled element loads = M*K*ceil(N/tile) + K*N*ceil(M/tile). Report FLOPs, naive bytes, tiled bytes, and tiled arithmetic intensity (FLOPs / tiled bytes).',
    inputFormat: 'One line: M K N tile elemBytes (integers).',
    outputFormat:
      'One line: flops naiveBytes tiledBytes intensity (exactly 3 decimal places). Rounding: fixed-decimal values are rounded half-to-even on the exact double-precision result (Python format / C++ iostream / Go fmt default); Java and JavaScript default formatting rounds half-up, so implement half-to-even explicitly in those languages.',
    constraints: [
      '1 <= M, K, N <= 100000; 1 <= tile <= 1024; elemBytes is 1, 2, 4, or 8',
      'Use 64-bit integers: FLOPs can reach 2*10^15',
    ],
    sampleInput: '1024 1024 1024 32 4\n',
    sampleOutput: '2147483648 8589934592 268435456 8.000\n',
    hints: [
      'Square case check: tiling divides traffic by tile (32× in the sample), and intensity becomes tile/4 FLOP/byte in FP32: 2N³ FLOPs over 2N²·(N/tile)·4 bytes, so tile 32 gives 8.000.',
      'Ceiling division handles non-multiple dimensions; skinny shapes (M=1) get almost no reuse.',
    ],
    sources: [GPU_SOURCES.pmpp, GPU_SOURCES.cudaBestPractices],
    ...pmppRef('Ch. 5, Memory architecture and data locality (tiled matrix multiplication traffic)'),
  },
  {
    id: 'gpu-ex-scan-reduction',
    unitId: 'parallel-patterns',
    title: 'Scan and Reduction',
    difficulty: 'Warm-up',
    statement:
      'Given n integers, compute the exclusive prefix sum (scan), the total sum (reduction), and the tree-reduction step count ceil(log2(n)) (0 when n <= 1).',
    inputFormat: 'First line: n. Second line (present when n > 0): n integers.',
    outputFormat:
      'First line: the n exclusive-scan values separated by spaces (empty when n = 0). Second line: total sum. Third line: step count.',
    constraints: [
      '0 <= n <= 1000000; values fit in signed 32-bit, sums need signed 64-bit',
      'Negative values are allowed',
    ],
    sampleInput: '5\n3 1 4 1 5\n',
    sampleOutput: '0 3 4 8 9\n14\n3\n',
    hints: [
      'Exclusive scan shifts inclusive scan by one with a leading 0; total is the last inclusive value.',
      'Steps: smallest s with 2^s >= n.',
    ],
    sources: [GPU_SOURCES.pmpp],
    ...pmppRef('Ch. 10, Reduction; Ch. 11, Prefix Sum (Scan)'),
  },
  {
    id: 'gpu-ex-online-softmax-attention',
    unitId: 'flashattention-case-study',
    title: 'Online Softmax Attention',
    difficulty: 'Hard',
    statement:
      'Single-query scaled dot-product attention: scores s_i = dot(q, K_i) / sqrt(d) for i in 0..n-1, output = sum_i softmax(s)_i * V_i. Process keys in workgroups of blockSize using online softmax (running max, running sum, rescaling) so the computation is numerically stable for large scores; the result must equal exact softmax attention. Print 0.000000 rather than -0.000000 for values that round to zero.',
    inputFormat:
      'First line: d n blockSize. Second line: d numbers (query). Next n lines: d numbers each (keys). Next n lines: d numbers each (values).',
    outputFormat: 'One line: d output numbers, each with exactly 6 decimal places. Rounding: fixed-decimal values are rounded half-to-even on the exact double-precision result (Python format / C++ iostream / Go fmt default); Java and JavaScript default formatting rounds half-up, so implement half-to-even explicitly in those languages.',
    constraints: [
      '1 <= d <= 128, 1 <= n <= 100000, 1 <= blockSize <= n, n * d <= 1000000',
      'Stream key/value rows (storing scores is fine); storing all keys and values as language-level floats can exceed the 256 MB judge limit',
      'Scores can be as large as 1000 in magnitude: naive exp(s) overflows; stability is required, not optional',
      'Inputs are decimal numbers; use double precision',
    ],
    sampleInput: '2 2 1\n1 0\n1 0\n0 1\n1 2\n3 4\n',
    sampleOutput: '1.660477 2.660477\n',
    hints: [
      'Maintain m (running max), l (running sum of exp(s-m)), and partial output; when m grows, rescale l and output by exp(m_old - m_new).',
      'Sample check: scores are 1/sqrt(2) and 0; weights ≈ 0.6698 and 0.3302.',
    ],
    sources: [GPU_SOURCES.flashAttention, GPU_SOURCES.flashAttention2],
    ...synth(
      'Original CPU-surrogate exercise for flashattention-case-study: online-softmax algorithm from Dao et al. NeurIPS 2022 §3, restated as a judged stdin/stdout problem with fixed-decimal output.',
    ),
  },
  {
    id: 'gpu-ex-ring-allreduce-cost',
    unitId: 'collectives-cost-models',
    title: 'Ring All-Reduce Cost Model',
    difficulty: 'Medium',
    statement:
      'Alpha–beta cost model for all-reduce of S megabytes across n ranks, per-step latency alpha microseconds, link bandwidth beta GB/s (1 GB = 1000 MB). Ring: bytes per rank = 2*(n-1)/n*S MB, time = 2*(n-1)*alpha + bytesPerRank/beta*1000 microseconds. Tree (simplified): steps = 2*ceil(log2(n)) (0 when n = 1), time = steps*alpha + 2*S/beta*1000 microseconds. Report ring bytes per rank, ring time, tree time, and which is faster (ring, tree, or tie on exact equality of the unrounded times). When n = 1 both times are defined as 0 (tie), overriding the tree formula above.',
    inputFormat: 'One line: n S alpha beta (n integer; S, alpha, beta numbers).',
    outputFormat:
      'One line: bytesPerRankMB (exactly 4 decimals) ringUs (exactly 3 decimals) treeUs (exactly 3 decimals) faster. Rounding: fixed-decimal values are rounded half-to-even on the exact double-precision result (Python format / C++ iostream / Go fmt default); Java and JavaScript default formatting rounds half-up, so implement half-to-even explicitly in those languages.',
    constraints: [
      '1 <= n <= 100000, S >= 0, alpha >= 0, beta > 0',
      'n = 1 is the degenerate case: zero bytes, zero time, tie',
    ],
    sampleInput: '8 100 5 50\n',
    sampleOutput: '175.0000 3570.000 4030.000 ring\n',
    hints: [
      'Sample: ring bytes 2*7/8*100 = 175 MB; ring time 14*5 + 175/50*1000 = 3570 µs; tree steps 2*3=6, time 30 + 200/50*1000 = 4030 µs.',
      'Small S flips the winner to tree: latency steps dominate when bandwidth term is tiny.',
    ],
    sources: [GPU_SOURCES.nccl],
    ...synth(
      'Original cost-model exercise for collectives-cost-models: ring byte count derived from the reduce-scatter + all-gather decomposition in NCCL Collective Operations, with a stated simplified tree model.',
    ),
  },
]
