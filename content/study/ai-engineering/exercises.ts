import type { ExercisePublic } from '@/lib/study/types'
import {
  AI_SOURCES,
  hnswRef,
  pagedRef,
  speculativeRef,
  synth,
  zeroRef,
} from './shared'

/**
 * AI Engineering judged practice: deterministic CPU-side
 * surrogates (the judge has no GPU/TPU). Numeric exercises specify
 * exact fixed-decimal output because comparison is
 * whitespace-insensitive token equality with no float tolerance.
 * Hidden tests cover every edge/constraint class named in each
 * statement; Python + C++ references in exercises-server.ts were
 * executed against every test.
 */
export const AI_EXERCISES: ExercisePublic[] = [
  {
    id: 'ai-ex-transformer-arithmetic',
    unitId: 'transformer-arithmetic-scaling',
    title: 'Transformer Arithmetic Desk',
    difficulty: 'Warm-up',
    statement:
      'For each model shape compute three quantities. (1) Parameters: per layer 4*d*d (attention Q/K/V/output projections) + 2*d*dff (FFN), times layers L, plus vocab*d embedding parameters (untied; biases and norms ignored). (2) KV-cache bytes per token: 2 * L * kvHeads * headDim * kvBytes. (3) Training FLOPs by the 6ND rule (N = parameters from part 1, D = tokens), reported in exaFLOPs (10^18 FLOPs) using double precision in the order 6.0 * N * D / 1e18.',
    inputFormat:
      'First line: integer T. Each of the next T lines: L d dff vocab kvHeads headDim kvBytes tokens (integers; tokens may be large).',
    outputFormat:
      'T lines, each: parameters kvBytesPerToken exaFLOPs, with exaFLOPs printed to exactly 3 decimal places. Rounding: fixed-decimal values are rounded half-to-even on the exact double-precision result (Python format / C++ iostream / Go fmt default); Java and JavaScript default formatting rounds half-up, so implement half-to-even explicitly in those languages.',
    constraints: [
      '1 <= T <= 1000',
      'L, d, dff, vocab, kvHeads, headDim, kvBytes >= 1; parameters fit in signed 64-bit',
      '0 <= tokens <= 10^15',
    ],
    sampleInput: '1\n32 4096 16384 32000 32 128 2 1000000000000\n',
    sampleOutput: '6573522944 524288 39441.138\n',
    hints: [
      'FFN parameters usually dominate: 2*d*dff vs 4*d*d for attention projections.',
      'KV bytes scale with kvHeads, not query heads — that is the GQA lever (AI-5).',
    ],
    sources: [AI_SOURCES.vaswani, AI_SOURCES.hoffmann],
    ...synth(
      'Original arithmetic exercise synthesis for transformer-arithmetic-scaling: parameter/KV/FLOP accounting derived from Vaswani et al. §3 shapes and Hoffmann et al. compute accounting.',
    ),
  },
  {
    id: 'ai-ex-zero-memory-accounting',
    unitId: 'training-parallelism-2-zero-fsdp',
    title: 'ZeRO Memory Accounting',
    difficulty: 'Warm-up',
    statement:
      'Mixed-precision Adam training state is 16 bytes per parameter: 2 parameter + 2 gradient + 12 optimizer (FP32 master, momentum, variance). For ZeRO stage s and data-parallel degree DP, per-rank state bytes are: stage 0: 16P; stage 1: 4P + 12P/DP; stage 2: 2P + 14P/DP; stage 3: 16P/DP, where P is the parameter count. Report per-rank state in gigabytes (10^9 bytes) and the collective-volume factor relative to plain data parallelism: 1.500 for stage 3 (parameter all-gathers added), 1.000 otherwise. Activations and gathered buffers are excluded.',
    inputFormat:
      'First line: integer T. Each of the next T lines: P DP stage (P integer parameter count, DP integer >= 1, stage 0..3).',
    outputFormat:
      'T lines, each: gigabytes factor, both to exactly 3 decimal places. Rounding: fixed-decimal values are rounded half-to-even on the exact double-precision result (Python format / C++ iostream / Go fmt default); Java and JavaScript default formatting rounds half-up, so implement half-to-even explicitly in those languages. Compute gigabytes in double precision as bytes / 1e9 using the formulas above.',
    constraints: ['1 <= T <= 1000', '1 <= P <= 10^13', '1 <= DP <= 100000', 'stage in {0,1,2,3}'],
    sampleInput: '2\n7000000000 8 3\n7000000000 8 0\n',
    sampleOutput: '14.000 1.500\n112.000 1.000\n',
    hints: [
      'Optimizer state (12 of 16 bytes) is what stage 1 shards first — that ordering is the point.',
      'DP = 1 makes every stage identical; use it as a sanity check.',
    ],
    sources: [AI_SOURCES.zero, AI_SOURCES.fsdp],
    ...zeroRef('§3–4, ZeRO stages and communication analysis'),
  },
  {
    id: 'ai-ex-precision-checkpoint-arithmetic',
    unitId: 'mixed-precision-checkpointing',
    title: 'Precision & Checkpoint Arithmetic',
    difficulty: 'Medium',
    statement:
      'Two calculations per case. (1) Checkpoint write time in seconds = ckptGB / bwGBs, and write overhead percent = 100 * writeSeconds / (intervalMin * 60). (2) FP16 loss-scaling check: scaled = grad * scale. Classify: zero if grad == 0; overflow if scaled > 65504 (FP16 max); underflow if 0 < scaled < 2^-24 (below the smallest FP16 subnormal, flushes to zero); otherwise ok. Use double precision.',
    inputFormat:
      'First line: integer T. Each of the next T lines: ckptGB bwGBs intervalMin grad scale (numbers; grad and scale may be in scientific notation).',
    outputFormat:
      'T lines, each: writeSeconds overheadPercent class, with both numbers to exactly 3 decimal places and class one of zero, underflow, ok, overflow. Rounding: fixed-decimal values are rounded half-to-even on the exact double-precision result (Python format / C++ iostream / Go fmt default); Java and JavaScript default formatting rounds half-up, so implement half-to-even explicitly in those languages.',
    constraints: [
      '1 <= T <= 1000',
      'ckptGB >= 0, bwGBs > 0, intervalMin > 0',
      'grad >= 0, scale > 0',
    ],
    sampleInput: '2\n112 2 30 0.001 1024\n10 5 10 1e-9 1\n',
    sampleOutput: '56.000 3.111 ok\n2.000 0.333 underflow\n',
    hints: [
      'Loss scaling multiplies gradients linearly; classification is on the scaled value, not the raw gradient.',
      'Overhead is write time as a fraction of the checkpoint interval — the steady-state tax.',
    ],
    sources: [AI_SOURCES.micikevicius, AI_SOURCES.pytorchCheckpoint],
    ...synth(
      'Original arithmetic exercise synthesis for mixed-precision-checkpointing: FP16 range checks from Micikevicius et al. loss scaling; checkpoint overhead model is labeled synthesis (no canonical vetted source).',
    ),
  },
  {
    id: 'ai-ex-paged-kv-scheduler',
    unitId: 'serving-kv-continuous-batching',
    title: 'Paged KV Scheduler',
    difficulty: 'Hard',
    statement:
      'Simulate continuous batching with paged KV cache. There are numBlocks physical blocks, each holding blockSize tokens. Each request i has arrival step a, prompt tokens p, and generation tokens g. Time proceeds in integer steps t = 0, 1, 2, ... At each step: (1) requests with a == t join the waiting queue in input order; (2) admission: while the waiting-queue front request full-length need ceil((p + g) / blockSize) blocks are free, admit it (allocate only its ceil(p / blockSize) prompt blocks; it decodes in this same step). The full-length admission check is a watermark: it does not reserve blocks, so later admissions can still create contention and preemption. Head-of-line blocking: never skip the front request. A request with g == 0 completes immediately on admission at step t and frees its blocks. (3) Decode: running requests generate one token each, processed in input order (earlier input = higher priority). Before request r generates a token, its KV length becomes p + generated + 1, requiring ceil((p + generated + 1) / blockSize) blocks; if it needs one more block and none is free, preempt the lowest-priority running request (largest input index), which may be r itself: free all its blocks, reset its generated count to 0, move it to the front of the waiting queue, and count one preemption. If the victim was another request, retry allocation for r (repeat if still no free block); if r preempted itself, it generates no token this step. A request whose generated count reaches g completes at step t; its blocks are freed at the end of the step. Report each request completion step, total preemptions, and peak blocks in use (measured after any allocation). It is guaranteed that numBlocks suffices for any single request at full length ceil((p+g)/blockSize), and that every request eventually completes.',
    inputFormat:
      'First line: numBlocks blockSize n. Next n lines: a p g for each request in input order.',
    outputFormat:
      'First line: n completion steps in input order, space-separated. Second line: preemptions peakBlocks.',
    constraints: [
      '1 <= n <= 200, 1 <= blockSize <= 1024, numBlocks >= 1',
      '0 <= a <= 10000, 1 <= p <= 100000, 0 <= g <= 100000',
      'numBlocks >= ceil((p+g)/blockSize) for every request',
    ],
    sampleInput: '3 4 2\n0 4 4\n0 4 4\n',
    sampleOutput: '3 7\n1 3\n',
    hints: [
      'Trace the sample: both admit at t=0 (1 block each); the first request takes the last block in decode, so the second (lowest priority) preempts itself, re-admits after the first completes at t=3, and completes at t=7.',
      'Preempted requests restart from generated = 0 (recompute) and jump the waiting queue.',
    ],
    sources: [AI_SOURCES.pagedAttention, AI_SOURCES.orca],
    ...pagedRef('§4–5, Block tables, scheduling, and preemption'),
  },
  {
    id: 'ai-ex-speculative-quantization',
    unitId: 'serving-quantization-speculative',
    title: 'Speculative & Quantization Arithmetic',
    difficulty: 'Medium',
    statement:
      'Two calculations per case. (1) Speculative decoding with acceptance rate alpha, draft length gamma, and draft-step cost ratio r (draft step time / target step time): expected tokens per verification step E = (1 - alpha^(gamma+1)) / (1 - alpha) for alpha < 1, and E = gamma + 1 for alpha == 1. Speedup vs plain target decoding = E / (1 + gamma * r). (2) Uniform quantization of weights in [qmin, qmax] to b bits: step = (qmax - qmin) / (2^b - 1); maximum round-to-nearest error = step / 2. Use double precision; compute alpha^(gamma+1) with pow.',
    inputFormat:
      'First line: integer T. Each of the next T lines: alpha gamma r qmin qmax b (alpha, r, qmin, qmax numbers; gamma, b integers).',
    outputFormat:
      'T lines, each: expectedTokens speedup quantStep maxError, with expectedTokens and speedup to exactly 3 decimal places and quantStep and maxError to exactly 6 decimal places. Rounding: fixed-decimal values are rounded half-to-even on the exact double-precision result (Python format / C++ iostream / Go fmt default); Java and JavaScript default formatting rounds half-up, so implement half-to-even explicitly in those languages.',
    constraints: [
      '1 <= T <= 1000',
      '0 <= alpha <= 1, 0 <= gamma <= 64, r >= 0',
      'qmin <= qmax, 1 <= b <= 16',
    ],
    sampleInput: '1\n0.8 4 0.1 -1 1 4\n',
    sampleOutput: '3.362 2.401 0.133333 0.066667\n',
    hints: [
      'alpha = 0 still yields 1 token per step (the resampled token); gamma = 0 is plain decoding.',
      'Speedup divides by total step cost including draft steps — acceptance alone is not speedup.',
    ],
    sources: [AI_SOURCES.speculative, AI_SOURCES.gptq, AI_SOURCES.awq],
    ...speculativeRef('§3, Expected tokens and speedup analysis'),
  },
  {
    id: 'ai-ex-ann-recall',
    unitId: 'embeddings-ann-retrieval',
    title: 'Graph ANN Search & Recall',
    difficulty: 'Hard',
    statement:
      'Run greedy graph search (the HNSW base-layer search) over a given directed graph (adjacency is followed exactly as given; do not symmetrize it) and measure recall against exact search. Distance is squared Euclidean. Search procedure for a query: visited = {entry}; candidates = min-heap containing (dist(entry), entry); results = max-heap containing (dist(entry), entry), capacity ef. Repeatedly pop the closest candidate (cDist, c) (ties: smaller id first). If results is full (size == ef) and cDist > worst distance in results, stop. For each neighbor v of c in the given adjacency order: if v not visited, mark visited, compute d = dist(v); if results size < ef or d < worst distance in results, push (d, v) to candidates and results, and if results size > ef remove its worst element (largest distance; ties: largest id). Note: when d equals the worst distance, v is not added. The answer set is the k closest elements of results (ordered by distance, then id); if results has fewer than k elements, return all of them. Exact top-k is by (distance, id) over all vectors. Recall@k = |answer set intersect exact top-k| / k.',
    inputFormat:
      'First line: N d. Next N lines: d numbers each (vectors, ids 0..N-1). Next N lines: adjacency for each id: degree followed by degree neighbor ids. Next line: Q k ef entry. Next Q lines: d numbers each (queries).',
    outputFormat:
      'Q lines, each: the answer ids in order, space-separated, then recall to exactly 3 decimal places. Rounding: fixed-decimal values are rounded half-to-even on the exact double-precision result (Python format / C++ iostream / Go fmt default); Java and JavaScript default formatting rounds half-up, so implement half-to-even explicitly in those languages. If the answer set is empty, print just the recall.',
    constraints: [
      '1 <= N <= 2000, 1 <= d <= 16, 1 <= Q <= 100',
      '1 <= k <= N, 1 <= ef <= 10000 (ef may exceed N), 0 <= entry < N',
      'Adjacency may be asymmetric; follow it as given. Self-loops may appear.',
    ],
    sampleInput:
      '4 1\n0\n2\n3\n10\n1 1\n2 0 2\n2 1 3\n1 2\n1 2 10 0\n2.1\n',
    sampleOutput: '1 2 1.000\n',
    hints: [
      'ef >= N with a connected graph degenerates to exact search; small ef is where recall is lost.',
      'Tie rules matter for token equality: candidates pop smaller id first; results evict largest id among equal worst distances.',
    ],
    sources: [AI_SOURCES.hnsw, AI_SOURCES.faiss],
    ...hnswRef('§4, HNSW search algorithm'),
  },
  {
    id: 'ai-ex-tpu-xla-arithmetic',
    unitId: 'tpu-xla-accelerators-compilers',
    title: 'Systolic Padding & Roofline Arithmetic',
    difficulty: 'Medium',
    statement:
      'Model a systolic matrix unit with tile dimensions tileM x tileN (K streams unpadded). For a matmul M x K times K x N: paddedM = ceil(M/tileM)*tileM, paddedN = ceil(N/tileN)*tileN. Useful FLOPs = 2*M*N*K; padded FLOPs = 2*paddedM*paddedN*K; efficiency percent = 100 * useful / padded. Compute time in microseconds = paddedFLOPs / (peakTflops * 10^6). Memory traffic bytes = (M*K + K*N + M*N) * bytesPerElem (each matrix read/written once); memory time in microseconds = bytes / (bandwidthGBs * 10^3). Step time = max(compute, memory); label compute-bound if compute >= memory, else memory-bound. Use double precision in the order given.',
    inputFormat:
      'First line: integer T. Each of the next T lines: M N K tileM tileN peakTflops bandwidthGBs bytesPerElem (M, N, K, tiles, bytesPerElem integers; peak/bandwidth numbers).',
    outputFormat:
      'T lines, each: efficiencyPercent stepTimeMicros label, with efficiency to exactly 2 decimal places and time to exactly 3 decimal places. Rounding: fixed-decimal values are rounded half-to-even on the exact double-precision result (Python format / C++ iostream / Go fmt default); Java and JavaScript default formatting rounds half-up, so implement half-to-even explicitly in those languages.',
    constraints: [
      '1 <= T <= 1000',
      '1 <= M, N, K <= 100000, 1 <= tileM, tileN <= 1024',
      'peakTflops > 0, bandwidthGBs > 0, 1 <= bytesPerElem <= 8',
    ],
    sampleInput: '1\n128 128 128 128 128 10 1000 2\n',
    sampleOutput: '100.00 0.419 compute-bound\n',
    hints: [
      'M = 130 on a 128 tile pads to 256: efficiency near 51% before any other effect.',
      'Small K makes the matmul memory-bound: traffic scales with areas, FLOPs with volume.',
    ],
    sources: [AI_SOURCES.tpu2017, AI_SOURCES.xlaDocs],
    ...synth(
      'Original arithmetic exercise synthesis for tpu-xla-accelerators-compilers: padding/roofline model derived from the systolic tile structure in Jouppi et al. ISCA 2017; tile and peak figures are exercise inputs, not product specifications.',
    ),
  },
]
