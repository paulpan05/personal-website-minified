import type { Flashcard, QuizQuestion, StudyUnit } from '@/lib/study/types'
import {
  GPU_SOURCES,
  b,
  bestPracticesRef,
  card,
  cudaGuideRef,
  narayananRef,
  ncclRef,
  nsightRef,
  quiz,
  rooflineRef,
  synth,
} from './shared'

/**
 * GPU units 9–11 (roadmap Module 2). Coverage map:
 *  GPU-9 stream semantics, pinned async copies, launch overhead,
 *    graphs -> cards + quiz, rubric prompt gpu-stream-graph-design.
 *  GPU-10 collective definitions, ring/tree cost models,
 *    composition identities, NCCL semantics -> cards + quiz,
 *    exercise gpu-ex-ring-allreduce-cost.
 *  GPU-11 topology hierarchy, TP/PP/DP placement, Nsight workflow,
 *    bound diagnosis -> cards + quiz, rubric prompt
 *    gpu-profile-diagnosis-placement.
 */

const U9 = 'streams-graphs-async'
const U10 = 'collectives-nccl'
const U11 = 'multi-gpu-topology-profiling'

export const UNITS_C: StudyUnit[] = [
  {
    id: U9,
    title: 'Streams, graphs, async execution',
    module: 'Systems',
    reading:
      'NVIDIA CUDA C++ Programming Guide (pinned CUDA 12.8.0), asynchronous concurrent execution (streams, events, synchronization), CUDA Graphs chapter; Best Practices Guide (pinned CUDA 12.8.0), Ch. 9 data-transfer guidance. Prerequisite: GPU-2. API details are version-pinned; concepts (dependency DAGs, launch overhead) are durable.',
    hours: 4,
    normalWeek: 9,
    accelerated: false,
    notes: [
      b('A stream is an ordered queue of operations: within a stream, operations execute in issue order; across streams, they may overlap if resources and dependencies allow. Streams express the dependency DAG; the hardware schedules what it can.', cudaGuideRef('Programming Interface, Asynchronous Concurrent Execution (streams)')),
      b('The legacy default stream synchronizes with all other streams (implicit synchronization), serializing work you meant to overlap. Per-thread default stream or explicit non-default streams avoid the trap.', cudaGuideRef('Programming Interface, Asynchronous Concurrent Execution (default stream)')),
      b('Copy/compute overlap needs three ingredients: separate streams, pinned (page-locked) host memory for async copies, and enough device resources (SMs/bandwidth) for both to progress. Missing any one serializes silently.', bestPracticesRef('Ch. 9, Memory Optimizations (asynchronous transfers and pinned memory)')),
      b('Events are stream markers for timing and cross-stream dependencies: record an event in one stream, make another stream wait on it — finer-grained than synchronizing the whole device.', cudaGuideRef('Programming Interface, Events')),
      b('Kernel launch overhead is microseconds-scale per launch from the host; workloads of many tiny kernels become launch-bound, with the GPU idle between kernels despite “100% occupancy” per kernel.', synth('Original synthesis for streams-graphs-async: launch-overhead magnitude as commonly measured; labeled synthesis because the pinned guides do not state a single figure.')),
      b('CUDA Graphs capture a DAG of operations once and replay it with a single launch, cutting per-kernel launch overhead and enabling whole-graph optimization. Capture forbids host synchronization and many allocations inside the captured region.', cudaGuideRef('CUDA Graphs chapter (capture and instantiation)')),
      b('Graphs trade flexibility for overhead: shapes, pointers, and topology are baked at capture; changing them needs graph update or re-capture. Static-shape inference/serving loops are the sweet spot; dynamic control flow is not.', cudaGuideRef('CUDA Graphs chapter (graph update and limitations)')),
      b('Stream priorities hint scheduling preference among ready work; they do not preempt running kernels and do not create dependencies. Correctness must come from events/ordering, never priorities.', cudaGuideRef('Programming Interface, Stream Priorities')),
    ],
    tradeoffs: [
      b('More streams vs resource contention: concurrency helps when kernels underfill the GPU or copies can hide under compute; when one kernel already saturates SMs/bandwidth, extra streams only add scheduling noise.', synth('Original trade-off synthesis for streams-graphs-async from Best Practices Guide overlap guidance.')),
      b('Pinned memory speeds transfers and enables true async copies, but page-locked memory is a scarce OS resource: over-pinning degrades the host. Pin staging buffers, not everything.', bestPracticesRef('Ch. 9, Memory Optimizations (pinned memory costs)')),
      b('Graphs vs eager launches: graphs win when the same DAG repeats (inference steps, training iterations); eager wins when shapes/control flow change per iteration. Hybrid: graph the static core, launch the dynamic tail eagerly.', cudaGuideRef('CUDA Graphs chapter (use cases)')),
    ],
    pitfalls: [
      b('Timing with host wall-clock around async launches without synchronization: measures launch time, not execution. Use events or synchronize before reading the clock.', cudaGuideRef('Programming Interface, Events (timing)')),
      b('Async copy from pageable host memory: the driver stages through a pinned buffer and the “async” copy blocks or serializes — overlap silently disappears.', bestPracticesRef('Ch. 9, Memory Optimizations (pinned memory requirement for async copies)')),
      b('cudaDeviceSynchronize in the inner loop “for safety”: drains all concurrency and makes launch overhead fully exposed. Synchronize at dependency points, with events.', cudaGuideRef('Programming Interface, Synchronization (device vs stream vs event)')),
      b('Capturing a graph that contains host-dependent control flow or allocations: capture fails or bakes stale pointers. Restructure to static shapes/buffers first.', cudaGuideRef('CUDA Graphs chapter (capture restrictions)')),
    ],
    sources: [GPU_SOURCES.cudaGuide, GPU_SOURCES.cudaBestPractices],
  },
  {
    id: U10,
    title: 'Collectives & NCCL',
    module: 'Systems',
    reading:
      'NVIDIA NCCL Documentation (pinned NCCL 2.28.9), Collective Operations (all-reduce, all-gather, reduce-scatter, all-to-all, broadcast/reduce); Narayanan et al., SC 2021, §3–4 on composing data/tensor/pipeline parallelism and its communication. Prerequisite: GPU-1 bandwidth reasoning. API details version-pinned; cost models durable.',
    hours: 5,
    normalWeek: 10,
    accelerated: true,
    notes: [
      b('Collectives are group operations every rank must call with matching count/datatype: all-reduce (every rank gets the reduction), all-gather (every rank gets all inputs concatenated), reduce-scatter (reduction scattered in blocks), all-to-all (personalized exchange), broadcast/reduce (root-centric). Mismatched calls hang or corrupt — there is no error return for “partner called the wrong collective.”', ncclRef('Collective Operations (calling contract)')),
      b('Identities: all-reduce = reduce-scatter followed by all-gather; reduce + broadcast = all-reduce. Choosing the decomposition matters when the next stage only needs a shard (reduce-scatter alone) or already holds shards (all-gather alone).', ncclRef('Collective Operations (AllReduce, ReduceScatter, AllGather)')),
      b('Ring all-reduce cost: each of n ranks sends/receives 2(n−1)/n × S bytes for message size S — approaching 2S per rank as n grows, independent of n. Bandwidth-optimal for large messages; that independence is the point of the ring.', synth('Original cost-model synthesis for collectives-nccl: ring all-reduce byte count derived from the reduce-scatter + all-gather decomposition in NCCL Collective Operations.')),
      b('Latency term: ring takes 2(n−1) steps, so small messages pay O(n) latency; tree/recursive algorithms take O(log n) steps with worse bandwidth constants. Algorithm choice is message-size-dependent: latency-bound small, bandwidth-bound large.', synth('Original synthesis for collectives-nccl: latency-vs-bandwidth algorithm trade-off; labeled synthesis, standard collective cost model.')),
      b('Alpha–beta model: time ≈ steps × α (per-step latency) + bytes-per-rank ÷ β (link bandwidth). Every collective decision — ring vs tree, chunking, fusion — is minimizing this sum under the topology’s α/β.', synth('Original synthesis for collectives-nccl: alpha-beta cost model applied to NCCL collectives; standard model, labeled synthesis.')),
      b('All-to-all is the bisection-bandwidth stress test: every rank talks to every other, so performance is bounded by the fabric’s bisection, not per-link speed. Expert-parallel MoE layers live or die here.', ncclRef('Collective Operations (AlltoAll)')),
      b('Collectives run on CUDA streams and are asynchronous like kernels: they order with surrounding work in the stream, and overlap with compute only when placed on separate streams with real independence.', ncclRef('Collective Operations (stream semantics)')),
      b('In training, data-parallel gradient all-reduce volume is set by parameter count, tensor-parallel collectives by activation size × layers (per microbatch, latency-sensitive), pipeline-parallel by point-to-point activation transfers. Placement follows from these volumes and frequencies (GPU-11).', narayananRef('§3, Parallelization configurations (communication volumes)')),
    ],
    tradeoffs: [
      b('Fusing many small collectives into one large one amortizes latency (α paid once) but delays the first result and needs buffer management; gradient bucketing is this trade-off in production form.', synth('Original trade-off synthesis for collectives-nccl from the alpha-beta model.')),
      b('Ring vs tree: ring is bandwidth-optimal and topology-simple; tree wins latency for small messages. Libraries switch by size — hand-picking one algorithm for all sizes loses at one end.', synth('Original synthesis for collectives-nccl: ring/tree selection by message size.')),
      b('Overlap vs simplicity: running collectives on a side stream overlapped with backward compute hides communication, at the cost of dependency bookkeeping and potential SM/bandwidth contention with kernels.', narayananRef('§4, Implementation (communication overlap)')),
    ],
    pitfalls: [
      b('Ranks calling collectives in different orders or with different counts: undefined behavior — hangs that look like network failures. The calling contract is exact-match across ranks.', ncclRef('Collective Operations (calling contract)')),
      b('Benchmarking all-reduce “bandwidth” as S/time instead of bus bandwidth 2(n−1)/n × S/time: understates achieved link utilization and misleads topology comparisons.', synth('Original pitfall synthesis for collectives-nccl: bus-bandwidth correction from the ring cost model.')),
      b('Assuming collectives are free because they are “just communication”: at scale, gradient all-reduce or tensor-parallel collectives can exceed compute time; the alpha–beta estimate belongs in the design, not the postmortem.', narayananRef('§5, Evaluation (communication overhead at scale)')),
      b('In-place vs out-of-place buffer aliasing mistakes: collectives have specific aliasing rules per operation; violating them corrupts data silently.', ncclRef('Collective Operations (in-place operation rules)')),
    ],
    sources: [GPU_SOURCES.nccl, GPU_SOURCES.narayanan],
  },
  {
    id: U11,
    title: 'Multi-GPU topology & profiling',
    module: 'Systems',
    reading:
      'Narayanan et al., SC 2021, §3 (parallelization configurations and topology-aware placement) and §5 evaluation; NVIDIA Nsight Compute documentation (official), profiling workflow and roofline/Speed-of-Light sections; Williams et al. roofline (GPU-1) as the diagnosis frame. Prerequisite: GPU-10. Profiler UI/metrics and per-generation link speeds are fast-staling: workflow is durable, figures live in the dated Reference appendix (as of Dec 24, 2026).',
    hours: 5,
    normalWeek: 11,
    accelerated: false,
    notes: [
      b('Topology is a hierarchy of bandwidth/latency tiers: NVLink/NVSwitch within a node (highest), PCIe to host/other devices, InfiniBand/Ethernet between nodes (lowest per-GPU bandwidth, highest latency). Placement is assigning communication-heavy parallelism to the fastest tier that fits.', narayananRef('§3, Parallelization configurations (topology-aware mapping)')),
      b('Tensor parallelism communicates activations every layer, multiple collectives per microbatch: it belongs inside the NVLink domain. Pipeline parallelism communicates point-to-point activations between stages: it tolerates inter-node links. Data parallelism all-reduces once per step: it scales across nodes.', narayananRef('§3, Tensor/pipeline/data parallelism communication patterns')),
      b('Two profilers, two questions: Nsight Systems (timeline: where does wall time go — gaps, copies, collectives, launch overhead?) vs Nsight Compute (per-kernel: why is this kernel slow — roofline position, occupancy, stalls?). Start with the timeline; drill into kernels it indicts.', nsightRef('Profiling workflow (Systems vs Compute)')),
      b('Speed-of-Light / roofline diagnosis: compare achieved FLOPS and bandwidth against peaks for the kernel’s precision. Near the bandwidth roof → optimize traffic/layout; near compute roof → optimize math/precision; far from both → occupancy, divergence, or launch problems.', nsightRef('Speed of Light and roofline sections')),
      b('Achieved occupancy and stall reasons separate “not enough parallelism” from “parallelism present but stalled”: long-scoreboard stalls indict memory latency/coalescing; barrier stalls indict synchronization structure; math-pipe throttling indicts instruction mix.', nsightRef('Warp state statistics / stall reasons')),
      b('End-to-end scaling diagnosis: if step time does not fall as GPUs are added, decompose into compute, exposed communication (collectives not overlapped), pipeline bubble, and straggler/imbalance. Each has a different fix; “add more GPUs” fixes none of them.', narayananRef('§5, Evaluation (scaling efficiency decomposition)')),
      b('Pipeline bubble fraction ≈ (stages − 1) / microbatches for simple schedules: more microbatches shrink the bubble but grow activation memory and scheduling overhead. Interleaved schedules trade communication for smaller bubbles.', narayananRef('§3, Pipeline parallelism schedules and bubble analysis')),
      b('Amdahl at system scale: the serial fraction (data loading, optimizer step, checkpointing, host sync) caps speedup regardless of GPU count. Profile the whole step, not only kernels.', synth('Original synthesis for multi-gpu-topology-profiling: Amdahl framing applied to training-step decomposition in Narayanan et al. §5.')),
    ],
    tradeoffs: [
      b('Larger tensor-parallel degree: fits bigger layers and cuts per-GPU compute, but collective latency per layer grows and efficiency falls past the NVLink domain boundary. The node is the natural TP ceiling.', narayananRef('§3, Tensor parallelism degree and topology')),
      b('Profiling depth vs perturbation: timeline tracing is low-overhead; per-kernel metric collection replays kernels and distorts timing. Use each for its question, never quote replay timings as wall time.', nsightRef('Profiling workflow (metric collection and replay)')),
      b('Overlap communication with compute vs SM contention: collectives consume SMs/bandwidth too; aggressive overlap can slow the compute it hides behind. Measure exposed communication, not total.', narayananRef('§4, Implementation (communication/compute overlap)')),
    ],
    pitfalls: [
      b('Placing tensor parallelism across nodes because “the GPUs are free”: per-layer collectives over inter-node links make communication the step time. Topology first, degree second.', narayananRef('§3, Topology-aware placement')),
      b('Optimizing the hottest kernel by FLOPS while the timeline shows 40% idle gaps (launch-bound, sync-bound, data-bound): kernel tuning cannot reclaim idle time.', nsightRef('Profiling workflow (timeline-first diagnosis)')),
      b('Comparing achieved bandwidth to the wrong peak (sparsity TFLOPS, other precision, other SKU): the GPU-1 roofline discipline applies inside the profiler too.', rooflineRef('§3, Insight from the model (bound discipline)')),
      b('Treating profiler metric names/UI as durable knowledge: they change per release. Learn the questions (bound? occupancy? stalls? exposed comms?); look up the current metric names.', synth('Original pitfall synthesis for multi-gpu-topology-profiling: fast-staling profiler surface, durable workflow.')),
    ],
    sources: [GPU_SOURCES.narayanan, GPU_SOURCES.nsightCompute, GPU_SOURCES.roofline, GPU_SOURCES.nccl],
  },
]

export const CARDS_C: Flashcard[] = [
  card(U9, 'stream-semantics', 'Stream ordering semantics in one line.', 'In-order within a stream; across streams, overlap allowed subject to dependencies/resources. Streams express the DAG.', cudaGuideRef('Programming Interface, Asynchronous Concurrent Execution')),
  card(U9, 'default-stream', 'Legacy default stream trap?', 'It implicitly synchronizes with all other streams, serializing intended overlap. Use explicit/per-thread streams.', cudaGuideRef('Programming Interface, Asynchronous Concurrent Execution (default stream)')),
  card(U9, 'overlap-ingredients', 'Three ingredients for copy/compute overlap?', 'Separate streams, pinned host memory for async copies, and enough device resources for both to progress. Missing any one serializes silently.', bestPracticesRef('Ch. 9, Memory Optimizations (overlap)')),
  card(U9, 'events', 'Events vs device synchronization?', 'Events mark points in a stream for timing and cross-stream dependencies — fine-grained. Device sync drains everything.', cudaGuideRef('Programming Interface, Events')),
  card(U9, 'launch-overhead', 'When does launch overhead dominate?', 'Many tiny kernels: microseconds of host launch per kernel leave the GPU idle between kernels. Graphs or kernel fusion are the remedies.', synth('Original card synthesis for streams-graphs-async: launch-overhead regime.')),
  card(U9, 'graphs', 'CUDA Graphs: mechanism and win?', 'Capture a DAG of operations once, replay with one launch: per-kernel launch overhead collapses. Shapes/pointers/topology are baked at capture.', cudaGuideRef('CUDA Graphs chapter')),
  card(U9, 'graph-limits', 'What breaks graph capture / forces re-capture?', 'Host synchronization or allocations inside capture; changing shapes, pointers, or topology afterward needs update/re-capture.', cudaGuideRef('CUDA Graphs chapter (limitations)')),
  card(U9, 'pinned-cost', 'Pinned memory: benefit and cost?', 'Enables true async copies at full interconnect bandwidth; costs scarce page-locked OS memory. Pin staging buffers, not everything.', bestPracticesRef('Ch. 9, Memory Optimizations (pinned memory)')),
  card(U9, 'priorities', 'Stream priorities: what do they not do?', 'They hint scheduling among ready work; they do not preempt running kernels and do not create dependencies. Correctness comes from ordering/events.', cudaGuideRef('Programming Interface, Stream Priorities')),
  card(U9, 'timing', 'Correct way to time kernel execution?', 'Record events around work in the stream (or synchronize before reading host clock). Host time around async launches measures launch, not execution.', cudaGuideRef('Programming Interface, Events (timing)')),

  card(U10, 'collective-defs', 'All-reduce vs all-gather vs reduce-scatter vs all-to-all?', 'All-reduce: everyone gets the reduction. All-gather: everyone gets all inputs concatenated. Reduce-scatter: reduction scattered in blocks. All-to-all: personalized exchange, each rank sends distinct data to each other.', ncclRef('Collective Operations')),
  card(U10, 'identity', 'All-reduce decomposition identity and why it matters?', 'All-reduce = reduce-scatter + all-gather. If the next stage needs only a shard, reduce-scatter alone halves traffic; if shards are already held, all-gather alone suffices.', ncclRef('Collective Operations (AllReduce)')),
  card(U10, 'ring-cost', 'Ring all-reduce bytes per rank for message S, n ranks?', '2(n−1)/n × S → approaches 2S as n grows, independent of n. Bandwidth-optimal for large messages.', synth('Original card synthesis for collectives-nccl: ring byte count derivation.')),
  card(U10, 'ring-latency', 'Ring all-reduce step count and consequence?', '2(n−1) steps: O(n) latency term. Small messages prefer tree/recursive O(log n)-step algorithms.', synth('Original card synthesis for collectives-nccl: latency term.')),
  card(U10, 'alpha-beta', 'Alpha–beta collective cost model?', 'Time ≈ steps × α (latency) + bytes-per-rank ÷ β (bandwidth). Algorithm/fusion choices minimize the sum under topology α/β.', synth('Original card synthesis for collectives-nccl: alpha-beta model.')),
  card(U10, 'alltoall-bisection', 'What bounds all-to-all performance?', 'Fabric bisection bandwidth — every rank talks to every other. Per-link speed is not the limit; MoE expert parallelism lives here.', ncclRef('Collective Operations (AlltoAll)')),
  card(U10, 'calling-contract', 'Collective calling contract and violation consequence?', 'Every rank calls the same collective with matching count/datatype in the same order. Violations hang or corrupt; no clean error.', ncclRef('Collective Operations (calling contract)')),
  card(U10, 'bus-bandwidth', 'Bus bandwidth vs algorithm bandwidth for all-reduce?', 'Algorithm bandwidth = S/time. Bus bandwidth = 2(n−1)/n × S/time — the actual link utilization. Compare topologies with bus bandwidth.', synth('Original card synthesis for collectives-nccl: bus-bandwidth correction.')),
  card(U10, 'stream-semantics', 'Collectives and streams?', 'Collectives are async stream operations: ordered within their stream, overlappable with independent compute on other streams.', ncclRef('Collective Operations (stream semantics)')),
  card(U10, 'training-volumes', 'Communication volume by parallelism type in training?', 'Data-parallel: gradient all-reduce ~ parameter count, once/step. Tensor-parallel: activation collectives per layer per microbatch. Pipeline: point-to-point activations between stages.', narayananRef('§3, Parallelization configurations')),

  card(U11, 'topology-tiers', 'Multi-GPU topology tiers, fastest to slowest?', 'NVLink/NVSwitch within node → PCIe → inter-node InfiniBand/Ethernet. Assign communication-heavy parallelism to the fastest tier that fits.', narayananRef('§3, Parallelization configurations (topology)')),
  card(U11, 'placement', 'TP / PP / DP placement rule?', 'Tensor-parallel inside NVLink domain (per-layer collectives). Pipeline-parallel across nodes OK (point-to-point). Data-parallel across nodes (once-per-step all-reduce).', narayananRef('§3, Topology-aware placement')),
  card(U11, 'two-profilers', 'Nsight Systems vs Nsight Compute: which question each?', 'Systems (timeline): where does wall time go — gaps, copies, collectives? Compute (per-kernel): why is this kernel slow — roofline, occupancy, stalls? Timeline first.', nsightRef('Profiling workflow')),
  card(U11, 'sol-diagnosis', 'Speed-of-Light diagnosis branches?', 'Near bandwidth roof → traffic/layout. Near compute roof → math/precision. Far from both → occupancy/divergence/launch problems.', nsightRef('Speed of Light and roofline sections')),
  card(U11, 'stall-reasons', 'Long-scoreboard vs barrier vs math-pipe stalls indict what?', 'Long scoreboard: memory latency/coalescing. Barrier: synchronization structure. Math-pipe throttle: instruction mix/issue limits.', nsightRef('Warp state statistics')),
  card(U11, 'scaling-decomposition', 'Step time stops falling as GPUs are added. Decompose into?', 'Compute, exposed communication, pipeline bubble, straggler/imbalance, serial fraction. Each has a different fix; more GPUs fix none directly.', narayananRef('§5, Evaluation (scaling decomposition)')),
  card(U11, 'bubble', 'Pipeline bubble fraction, simple schedule?', '≈ (stages − 1) / microbatches. More microbatches shrink bubble, grow activation memory/overhead; interleaving trades comms for bubble.', narayananRef('§3, Pipeline schedules and bubble')),
  card(U11, 'tp-ceiling', 'Natural ceiling for tensor-parallel degree?', 'The NVLink domain (typically one node). Past it, per-layer collectives cross slow links and efficiency collapses.', narayananRef('§3, Tensor parallelism and topology')),
  card(U11, 'idle-gaps', 'Timeline shows 40% GPU idle; hottest kernel is at roofline. Fix?', 'Not kernel tuning — idle time is launch/sync/data-bound. Fix the pipeline feeding the GPU.', nsightRef('Profiling workflow (timeline-first)')),
  card(U11, 'replay-timing', 'Why not quote Nsight Compute kernel times as wall time?', 'Metric collection replays kernels and perturbs timing. Use Systems timeline for wall time, Compute for per-kernel reasons.', nsightRef('Profiling workflow (replay)')),
]

export const QUIZ_C: QuizQuestion[] = [
  quiz(U9, 'q-overlap-fail', 'Copy on stream A, kernel on stream B, no overlap observed. Most likely missing ingredient?', ['Stream priorities', 'Pinned host memory (pageable copy stages/serializes) or default-stream implicit sync', 'More blocks', 'Graphs'], 1, 'Overlap needs separate streams + pinned memory + resources. Pageable async copies stage through driver buffers; legacy default stream syncs with everything.', bestPracticesRef('Ch. 9, Memory Optimizations (overlap ingredients)')),
  quiz(U9, 'q-timing', 'Host timer around kernel launch (no sync) reports 5 µs; event timing reports 2 ms. Explanation?', ['Events are inaccurate', 'Launch is asynchronous: host timer measured launch, events measured execution', 'Kernel ran twice', 'Clock skew'], 1, 'Asynchronous launch returns immediately. Execution time needs events or synchronization before reading the clock.', cudaGuideRef('Programming Interface, Events (timing)')),
  quiz(U9, 'q-graph-fit', 'Best CUDA Graphs candidate?', ['Dynamic-shape, data-dependent control flow per iteration', 'Static-shape inference step repeated thousands of times with many small kernels', 'Single large GEMM', 'Host-heavy preprocessing'], 1, 'Graphs amortize launch overhead for repeated static DAGs. Dynamic shapes/control flow force re-capture; one large kernel has no launch problem.', cudaGuideRef('CUDA Graphs chapter (use cases)')),
  quiz(U9, 'q-device-sync', 'cudaDeviceSynchronize() after every kernel in a stream pipeline. Effect?', ['None', 'Drains all concurrency; launch overhead fully exposed; overlap destroyed', 'Faster execution', 'Required for correctness always'], 1, 'Device sync is the bluntest dependency. Event/stream synchronization at true dependency points preserves overlap.', cudaGuideRef('Programming Interface, Synchronization')),
  quiz(U9, 'q-priority', 'High-priority stream kernel waits behind a long low-priority kernel. Why?', ['Bug', 'Priorities hint scheduling of ready work; they do not preempt running kernels', 'Default stream', 'Pinned memory'], 1, 'No preemption guarantee: priority affects which ready work starts next, not interruption of running work.', cudaGuideRef('Programming Interface, Stream Priorities')),
  quiz(U9, 'q-capture-fail', 'Graph capture fails around a cudaMalloc + host branch on results. Fix?', ['Retry capture', 'Restructure: preallocate buffers, static shapes, move host-dependent control flow outside the graph', 'Use default stream', 'Increase block size'], 1, 'Capture forbids host sync/allocations and bakes topology. Static core in graph, dynamic tail eager.', cudaGuideRef('CUDA Graphs chapter (capture restrictions)')),

  quiz(U10, 'q-ring-bytes', 'Ring all-reduce, S=100 MB, n=8. Bytes sent per rank ≈', ['100 MB', '175 MB', '800 MB', '12.5 MB'], 1, '2(n−1)/n × S = 2×7/8×100 = 175 MB. Approaches 2S=200 MB as n grows.', synth('Original quiz synthesis for collectives-nccl: ring byte arithmetic.')),
  quiz(U10, 'q-small-message', 'All-reduce of 4 KB across 64 ranks is latency-dominated. Better algorithm class?', ['Ring (bandwidth-optimal)', 'Tree/recursive: O(log n) steps instead of O(n)', 'All-to-all', 'Broadcast'], 1, 'At 4 KB the α term dominates: ring pays 2(n−1)=126 steps, tree ~log steps. Bandwidth optimality is irrelevant at this size.', synth('Original quiz synthesis for collectives-nccl: latency-bound algorithm choice.')),
  quiz(U10, 'q-decomposition', 'Next stage needs only its shard of the gradient reduction (ZeRO-style). Cheapest collective?', ['All-reduce', 'Reduce-scatter alone (half the ring traffic)', 'All-gather', 'Broadcast'], 1, 'All-reduce = reduce-scatter + all-gather. Needing only a shard skips the all-gather half.', ncclRef('Collective Operations (ReduceScatter)')),
  quiz(U10, 'q-hang', 'Training hangs at a collective; network is healthy. First suspect?', ['GPU thermals', 'Ranks called collectives in different order/count — contract violation hangs', 'Occupancy', 'ECC errors'], 1, 'Mismatched collective sequences hang with no clean error. Audit per-rank call order/counts before blaming the fabric.', ncclRef('Collective Operations (calling contract)')),
  quiz(U10, 'q-bus-bw', 'All-reduce S=1 GB, n=8, time=10 ms. Bus bandwidth?', ['100 GB/s', '175 GB/s', '800 GB/s', '87.5 GB/s'], 1, 'Algorithm BW = 1 GB/10 ms = 100 GB/s. Bus BW = 2(n−1)/n × that = 175 GB/s actual link traffic.', synth('Original quiz synthesis for collectives-nccl: bus-bandwidth arithmetic.')),
  quiz(U10, 'q-fusion', '100 small gradient all-reduces per step are slow. Standard remedy?', ['More streams', 'Bucket/fuse into fewer larger collectives: pay α once', 'Tree algorithm only', 'Larger blocks'], 1, 'Latency is paid per collective. Gradient bucketing fuses many small tensors into few large all-reduces.', synth('Original quiz synthesis for collectives-nccl: collective fusion.')),
  quiz(U10, 'q-alltoall', 'MoE expert-parallel all-to-all is slow despite fast per-link NVLink. Bound?', ['Occupancy', 'Bisection bandwidth of the fabric under all-to-all traffic', 'Launch overhead', 'Bank conflicts'], 1, 'All-to-all stresses bisection, not individual links. Topology/bisection sizing is the fix class.', ncclRef('Collective Operations (AlltoAll)')),

  quiz(U11, 'q-tp-placement', 'TP=8 planned across two nodes (4 GPUs each) to “use free GPUs.” Verdict?', ['Fine; bandwidth is bandwidth', 'Wrong tier: per-layer collectives cross inter-node links; keep TP inside NVLink domain, scale PP/DP across nodes', 'Fine if using graphs', 'Fine with pinned memory'], 1, 'Tensor parallelism communicates every layer; inter-node latency/bandwidth makes communication the step. Placement follows communication frequency/volume.', narayananRef('§3, Topology-aware placement')),
  quiz(U11, 'q-timeline-first', 'First profiling step for a slow training step?', ['Nsight Compute on the largest kernel', 'Nsight Systems timeline: decompose wall time into compute, gaps, copies, collectives', 'Occupancy calculator', 'Rewrite kernels'], 1, 'Timeline first: if time is idle/exposed-comms, kernel drill-down optimizes the wrong thing.', nsightRef('Profiling workflow')),
  quiz(U11, 'q-sol', 'Kernel at 90% of HBM bandwidth roof, 15% of compute roof. Optimization class?', ['More FLOPs (tensor cores)', 'Reduce traffic / improve layout & reuse; it is memory-bound', 'Occupancy only', 'Graphs'], 1, 'Near the bandwidth roof means memory-bound: bytes moved decide. Compute-side changes cannot help until intensity rises.', nsightRef('Speed of Light and roofline sections')),
  quiz(U11, 'q-bubble', 'Pipeline: 8 stages, 8 microbatches, simple schedule. Bubble fraction ≈', ['~12%', '~47%', '~88%', '0%'], 1, '(stages−1)/(microbatches+stages−1) ≈ 7/15 ≈ 47% idle in the simple model. More microbatches or interleaving shrinks it.', narayananRef('§3, Pipeline bubble analysis')),
  quiz(U11, 'q-scaling', 'Doubling GPUs improves step time by 10%. Exposed all-reduce is 45% of step. Fix class?', ['Bigger kernels', 'Overlap/fuse collectives, reduce volume, or change parallelism mapping — communication is exposed', 'Higher occupancy', 'Padding'], 1, 'Exposed communication does not shrink with more compute. Overlap with backward, bucket, or remap parallelism to faster tiers.', narayananRef('§5, Evaluation (scaling decomposition)')),
  quiz(U11, 'q-stall', 'Achieved occupancy high, long-scoreboard stalls dominate. Indictment?', ['Synchronization structure', 'Memory latency/coalescing: warps resident but waiting on loads', 'Instruction mix', 'Launch overhead'], 1, 'Long scoreboard = waiting on memory. Residency is fine; access pattern/latency is the problem (GPU-3).', nsightRef('Warp state statistics')),
]
