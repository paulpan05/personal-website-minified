import type { Flashcard, QuizQuestion, StudyUnit } from '@/lib/study/types'
import {
  GPU_SOURCES,
  b,
  card,
  narayananRef,
  nsightRef,
  quiz,
  rooflineRef,
  synth,
} from './shared'

/**
 * GPU units 9–11 (roadmap Module 2). Coverage map:
 *  GPU-9 stream semantics, pinned async copies, launch overhead,
 *    graphs -> cards + quiz, rubric prompt gpu-queue-graph-design.
 *  GPU-10 collective definitions, ring/tree cost models,
 *    composition identities, library calling contract -> cards + quiz,
 *    exercise gpu-ex-ring-allreduce-cost.
 *  GPU-11 topology hierarchy, TP/PP/DP placement, profiler workflow,
 *    bound diagnosis -> cards + quiz, rubric prompt
 *    gpu-profile-diagnosis-placement.
 */

const U9 = 'async-queues-graphs'
const U10 = 'collectives-cost-models'
const U11 = 'multi-gpu-topology-profiling'

export const UNITS_C: StudyUnit[] = [
  {
    id: U9,
    title: 'Async queues, streams & graphs',
    module: 'Systems',
    reading:
      'PMPP 4th ed., Ch. 2 (heterogeneous execution) for the host/device asynchrony model; the queue/stream/graph mechanisms below are stated as concepts, with platform realizations (CUDA/HIP streams and graphs, Metal command queues/buffers, WebGPU queue submission) given as labeled examples and detailed in the GPU Platforms tracks. Prerequisite: the execution-model unit.',
    hours: 4,
    normalWeek: 9,
    accelerated: false,
    notes: [
      b('An ordered queue (stream) is the core async abstraction: within a queue, operations execute in submission order; across queues, they may overlap if resources and dependencies allow. Queues express the dependency DAG; hardware schedules what it can. Examples: CUDA/HIP streams, Metal command queues, the WebGPU device queue (single-queue model).', synth('Original synthesis for async-queues-graphs: ordered-queue abstraction across platform APIs, from PMPP Ch. 2 asynchronous heterogeneous execution.')),
      b('Some APIs have a legacy/default queue with implicit synchronization against all other queues (CUDA/HIP default-stream example), silently serializing intended overlap. Whether a default queue exists and what it synchronizes with is a platform property to check, not assume.', synth('Original synthesis for async-queues-graphs: default-queue synchronization as a platform property, CUDA/HIP given as the labeled example.')),
      b('Copy/compute overlap needs three ingredients: independent queues (or an API that orders copies separately), host memory the DMA engine can read asynchronously (pinned/page-locked staging in CUDA/HIP terms), and enough device resources for both to progress. Missing any one serializes silently.', synth('Original synthesis for async-queues-graphs: overlap ingredients abstracted across platforms.')),
      b('Events/fences are queue markers for timing and cross-queue dependencies: record a marker in one queue, make another queue wait on it — finer-grained than synchronizing the whole device. Examples: CUDA/HIP events, Metal shared events, WebGPU onSubmittedWorkDone promises.', synth('Original synthesis for async-queues-graphs: event/fence markers across platforms, labeled examples.')),
      b('Launch/submission overhead is microseconds-scale per operation from the host; workloads of many tiny kernels become submission-bound, with the GPU idle between kernels despite full occupancy per kernel.', synth('Original synthesis for async-queues-graphs: submission-overhead magnitude as commonly measured; labeled synthesis because no spine source states a single figure.')),
      b('Command graphs / recorded command buffers capture a DAG of operations once and replay it with a single submission, cutting per-operation overhead (CUDA/HIP Graphs and Metal command buffers/indirect command buffers are examples; WebGPU command buffers are the recorded-batch form). Capture/recording restricts host synchronization and allocation inside the recorded region.', synth('Original synthesis for async-queues-graphs: recorded-command/graph replay across platforms, labeled examples.')),
      b('Recorded work trades flexibility for overhead: shapes, addresses, and topology are baked at record time; changing them needs update or re-recording. Static-shape inference/serving loops are the sweet spot; dynamic control flow is not.', synth('Original synthesis for async-queues-graphs: recorded-work flexibility trade-off.')),
      b('Queue priorities, where they exist, hint scheduling preference among ready work; they do not preempt running kernels and do not create dependencies. Correctness must come from events/ordering, never priorities.', synth('Original synthesis for async-queues-graphs: priority-as-hint semantics.')),
    ],
    tradeoffs: [
      b('More queues vs resource contention: concurrency helps when kernels underfill the GPU or copies can hide under compute; when one kernel already saturates compute/bandwidth, extra queues only add scheduling noise.', synth('Original trade-off synthesis for async-queues-graphs from the overlap model above.')),
      b('Pinned staging memory speeds transfers and enables true async copies, but page-locked memory is a scarce OS resource: over-pinning degrades the host. Pin staging buffers, not everything. (Integrated-memory platforms shift this trade-off; the staging question remains.)', synth('Original trade-off synthesis for async-queues-graphs: pinned-memory costs.')),
      b('Recorded graphs vs eager submission: recording wins when the same DAG repeats (inference steps, training iterations); eager wins when shapes/control flow change per iteration. Hybrid: record the static core, submit the dynamic tail eagerly.', synth('Original synthesis for async-queues-graphs: recorded-vs-eager decision.')),
    ],
    pitfalls: [
      b('Timing with host wall-clock around async submissions without synchronization: measures submission time, not execution. Use queue events/timestamps or synchronize before reading the clock.', synth('Original pitfall synthesis for async-queues-graphs: async timing discipline.')),
      b('Async copy from pageable host memory: the driver stages through a pinned buffer and the “async” copy blocks or serializes — overlap silently disappears.', synth('Original pitfall synthesis for async-queues-graphs: pageable-copy staging.')),
      b('Full-device synchronization in the inner loop “for safety”: drains all concurrency and exposes submission overhead fully. Synchronize at dependency points, with events/fences.', synth('Original pitfall synthesis for async-queues-graphs: over-synchronization.')),
      b('Recording work that contains host-dependent control flow or allocations: recording fails or bakes stale addresses. Restructure to static shapes/buffers first.', synth('Original pitfall synthesis for async-queues-graphs: recording restrictions.')),
    ],
    sources: [GPU_SOURCES.pmpp],
  },
  {
    id: U10,
    title: 'Collectives & cost models',
    module: 'Systems',
    reading:
      'Narayanan et al., SC 2021, §3–4 on composing data/tensor/pipeline parallelism and its communication. Collective operations and cost models below are vendor-neutral; library realizations (NCCL on NVIDIA, RCCL on AMD — labeled examples) and their calling contracts are detailed in the GPU Platforms multi-device track. Prerequisite: architecture/roofline bandwidth reasoning.',
    hours: 5,
    normalWeek: 10,
    accelerated: true,
    notes: [
      b('Collectives are group operations every rank must call with matching count/datatype: all-reduce (every rank gets the reduction), all-gather (every rank gets all inputs concatenated), reduce-scatter (reduction scattered in blocks), all-to-all (personalized exchange), broadcast/reduce (root-centric). Mismatched calls hang or corrupt in mainstream libraries — there is no error return for “partner called the wrong collective.”', synth('Original synthesis for collectives-cost-models: collective definitions and calling contract as the common library model (NCCL/RCCL examples).')),
      b('Identities: all-reduce = reduce-scatter followed by all-gather; reduce + broadcast = all-reduce. Choosing the decomposition matters when the next stage only needs a shard (reduce-scatter alone) or already holds shards (all-gather alone).', synth('Original synthesis for collectives-cost-models: decomposition identities.')),
      b('Ring all-reduce cost: each of n ranks sends/receives 2(n−1)/n × S bytes for message size S — approaching 2S per rank as n grows, independent of n. Bandwidth-optimal for large messages; that independence is the point of the ring.', synth('Original cost-model synthesis for collectives-cost-models: ring all-reduce byte count derived from the reduce-scatter + all-gather decomposition.')),
      b('Latency term: ring takes 2(n−1) steps, so small messages pay O(n) latency; tree/recursive algorithms take O(log n) steps with worse bandwidth constants. Algorithm choice is message-size-dependent: latency-bound small, bandwidth-bound large.', synth('Original synthesis for collectives-cost-models: latency-vs-bandwidth algorithm trade-off; standard collective cost model.')),
      b('Alpha–beta model: time ≈ steps × α (per-step latency) + bytes-per-rank ÷ β (link bandwidth). Every collective decision — ring vs tree, chunking, fusion — is minimizing this sum under the topology’s α/β.', synth('Original synthesis for collectives-cost-models: alpha-beta cost model; standard model, labeled synthesis.')),
      b('All-to-all is the bisection-bandwidth stress test: every rank talks to every other, so performance is bounded by the fabric’s bisection, not per-link speed. Expert-parallel MoE layers live or die here.', synth('Original synthesis for collectives-cost-models: all-to-all bisection bound.')),
      b('Collectives are asynchronous queue operations like kernels: they order with surrounding work in their queue/stream, and overlap with compute only when placed on independent queues with real independence.', synth('Original synthesis for collectives-cost-models: collective queue semantics across libraries.')),
      b('In training, data-parallel gradient all-reduce volume is set by parameter count, tensor-parallel collectives by activation size × layers (per microbatch, latency-sensitive), pipeline-parallel by point-to-point activation transfers. Placement follows from these volumes and frequencies (topology unit).', narayananRef('§3, Parallelization configurations (communication volumes)')),
    ],
    tradeoffs: [
      b('Fusing many small collectives into one large one amortizes latency (α paid once) but delays the first result and needs buffer management; gradient bucketing is this trade-off in production form.', synth('Original trade-off synthesis for collectives-cost-models from the alpha-beta model.')),
      b('Ring vs tree: ring is bandwidth-optimal and topology-simple; tree wins latency for small messages. Libraries switch by size — hand-picking one algorithm for all sizes loses at one end.', synth('Original synthesis for collectives-cost-models: ring/tree selection by message size.')),
      b('Overlap vs simplicity: running collectives on a side queue overlapped with backward compute hides communication, at the cost of dependency bookkeeping and potential compute/bandwidth contention with kernels.', narayananRef('§4, Implementation (communication overlap)')),
    ],
    pitfalls: [
      b('Ranks calling collectives in different orders or with different counts: undefined behavior — hangs that look like network failures. The calling contract is exact-match across ranks.', synth('Original pitfall synthesis for collectives-cost-models: exact-match calling contract.')),
      b('Benchmarking all-reduce “bandwidth” as S/time instead of bus bandwidth 2(n−1)/n × S/time: understates achieved link utilization and misleads topology comparisons.', synth('Original pitfall synthesis for collectives-cost-models: bus-bandwidth correction from the ring cost model.')),
      b('Assuming collectives are free because they are “just communication”: at scale, gradient all-reduce or tensor-parallel collectives can exceed compute time; the alpha–beta estimate belongs in the design, not the postmortem.', narayananRef('§5, Evaluation (communication overhead at scale)')),
      b('In-place vs out-of-place buffer aliasing mistakes: collective libraries specify aliasing rules per operation; violating them corrupts data silently. Check the library contract in the platform track.', synth('Original pitfall synthesis for collectives-cost-models: aliasing rules as library contract.')),
    ],
    sources: [GPU_SOURCES.narayanan],
  },
  {
    id: U11,
    title: 'Multi-GPU topology & profiling',
    module: 'Systems',
    reading:
      'Narayanan et al., SC 2021, §3 (parallelization configurations and topology-aware placement) and §5 evaluation; vendor profiler documentation for your platform (examples in the GPU Platforms profiling track); Williams et al. roofline as the diagnosis frame. Prerequisite: collectives & cost models. Profiler UI/metrics and per-generation link speeds are fast-staling: workflow is durable, figures live in the dated Reference appendix (as of Dec 24, 2026).',
    hours: 5,
    normalWeek: 11,
    accelerated: false,
    notes: [
      b('Topology is a hierarchy of bandwidth/latency tiers: intra-node fabric (intra-node fabric/NVSwitch, Infinity Fabric — examples; highest), PCIe to host/other devices, inter-node network (InfiniBand/Ethernet examples) (lowest per-GPU bandwidth, highest latency). Placement is assigning communication-heavy parallelism to the fastest tier that fits.', narayananRef('§3, Parallelization configurations (topology-aware mapping)')),
      b('Tensor parallelism communicates activations every layer, multiple collectives per microbatch: it belongs inside the intra-node fabric domain. Pipeline parallelism communicates point-to-point activations between stages: it tolerates inter-node links. Data parallelism all-reduces once per step: it scales across nodes.', narayananRef('§3, Tensor/pipeline/data parallelism communication patterns')),
      b('Two profilers, two questions: Timeline profiler (Nsight Systems, rocprofv3/Perfetto, Metal System Trace — examples: where does wall time go — gaps, copies, collectives, launch overhead?) vs Per-kernel profiler (Nsight Compute, ROCm Compute Profiler, Xcode GPU counters — examples: why is this kernel slow — roofline position, occupancy, stalls?). Start with the timeline; drill into kernels it indicts.', synth('Original synthesis for multi-gpu-topology-profiling: timeline-vs-kernel profiler questions.')),
      b('Roofline diagnosis: compare achieved FLOPS and bandwidth against peaks for the kernel’s precision. Near the bandwidth roof → optimize traffic/layout; near compute roof → optimize math/precision; far from both → occupancy, divergence, or launch problems.', nsightRef('Roofline / speed-of-light sections')),
      b('Achieved occupancy and stall reasons separate “not enough parallelism” from “parallelism present but stalled”: long-scoreboard stalls indict memory latency/coalescing; barrier stalls indict synchronization structure; math-pipe throttling indicts instruction mix.', synth('Original synthesis for multi-gpu-topology-profiling: stall-reason classes.')),
      b('End-to-end scaling diagnosis: if step time does not fall as GPUs are added, decompose into compute, exposed communication (collectives not overlapped), pipeline bubble, and straggler/imbalance. Each has a different fix; “add more GPUs” fixes none of them.', narayananRef('§5, Evaluation (scaling efficiency decomposition)')),
      b('Pipeline bubble fraction ≈ (stages − 1) / microbatches for simple schedules: more microbatches shrink the bubble but grow activation memory and scheduling overhead. Interleaved schedules trade communication for smaller bubbles.', narayananRef('§3, Pipeline parallelism schedules and bubble analysis')),
      b('Amdahl at system scale: the serial fraction (data loading, optimizer step, checkpointing, host sync) caps speedup regardless of GPU count. Profile the whole step, not only kernels.', synth('Original synthesis for multi-gpu-topology-profiling: Amdahl framing applied to training-step decomposition in Narayanan et al. §5.')),
    ],
    tradeoffs: [
      b('Larger tensor-parallel degree: fits bigger layers and cuts per-GPU compute, but collective latency per layer grows and efficiency falls past the intra-node fabric domain boundary. The node is the natural TP ceiling.', narayananRef('§3, Tensor parallelism degree and topology')),
      b('Profiling depth vs perturbation: timeline tracing is low-overhead; per-kernel metric collection replays kernels and distorts timing. Use each for its question, never quote replay timings as wall time.', synth('Original synthesis for multi-gpu-topology-profiling: profiling perturbation.')),
      b('Overlap communication with compute vs compute unit contention: collectives consume compute units/bandwidth too; aggressive overlap can slow the compute it hides behind. Measure exposed communication, not total.', narayananRef('§4, Implementation (communication/compute overlap)')),
    ],
    pitfalls: [
      b('Placing tensor parallelism across nodes because “the GPUs are free”: per-layer collectives over inter-node links make communication the step time. Topology first, degree second.', narayananRef('§3, Topology-aware placement')),
      b('Optimizing the hottest kernel by FLOPS while the timeline shows 40% idle gaps (launch-bound, sync-bound, data-bound): kernel tuning cannot reclaim idle time.', synth('Original synthesis for multi-gpu-topology-profiling: timeline-first diagnosis.')),
      b('Comparing achieved bandwidth to the wrong peak (sparsity TFLOPS, other precision, other SKU): the roofline discipline applies inside the profiler too.', rooflineRef('§3, Insight from the model (bound discipline)')),
      b('Treating profiler metric names/UI as durable knowledge: they change per release. Learn the questions (bound? occupancy? stalls? exposed comms?); look up the current metric names.', synth('Original pitfall synthesis for multi-gpu-topology-profiling: fast-staling profiler surface, durable workflow.')),
    ],
    sources: [GPU_SOURCES.narayanan, GPU_SOURCES.nsightCompute, GPU_SOURCES.roofline, GPU_SOURCES.nccl],
  },
]

export const CARDS_C: Flashcard[] = [
  card(U9, 'stream-semantics', 'Queue/stream ordering semantics in one line.', 'In-order within a queue; across queues, overlap allowed subject to dependencies/resources. Queues express the DAG.', synth('Original card synthesis for async-queues-graphs: ordered-queue model.')),
  card(U9, 'default-stream', 'Default-queue trap (where a default queue exists)?', 'On CUDA/HIP (labeled example) the legacy default stream implicitly synchronizes with all other streams, serializing intended overlap. Check the platform’s default-queue semantics; use explicit queues.', synth('Original card synthesis for async-queues-graphs: default-queue semantics as platform property.')),
  card(U9, 'overlap-ingredients', 'Three ingredients for copy/compute overlap?', 'Independent queues, DMA-accessible (pinned) host staging memory, and enough device resources for both to progress. Missing any one serializes silently.', synth('Original card synthesis for async-queues-graphs: overlap ingredients.')),
  card(U9, 'events', 'Events/fences vs device synchronization?', 'Events/fences mark points in a queue for timing and cross-queue dependencies — fine-grained. Device sync drains everything.', synth('Original card synthesis for async-queues-graphs: event markers.')),
  card(U9, 'launch-overhead', 'When does launch overhead dominate?', 'Many tiny kernels: microseconds of host submission per kernel leave the GPU idle between kernels. Recorded graphs/command buffers or kernel fusion are the remedies.', synth('Original card synthesis for async-queues-graphs: launch-overhead regime.')),
  card(U9, 'graphs', 'Recorded graphs/command buffers: mechanism and win?', 'Record a DAG of operations once, replay with one submission: per-operation overhead collapses. Shapes/addresses/topology are baked at record time.', synth('Original card synthesis for async-queues-graphs: recorded-work replay.')),
  card(U9, 'graph-limits', 'What breaks recording / forces re-recording?', 'Host synchronization or allocations inside the recorded region; changing shapes, addresses, or topology afterward needs update/re-recording.', synth('Original card synthesis for async-queues-graphs: recording restrictions.')),
  card(U9, 'pinned-cost', 'Pinned memory: benefit and cost?', 'Enables true async copies at full interconnect bandwidth; costs scarce page-locked OS memory. Pin staging buffers, not everything.', synth('Original card synthesis for async-queues-graphs: pinned-memory costs.')),
  card(U9, 'priorities', 'Queue priorities: what do they not do?', 'They hint scheduling among ready work; they do not preempt running kernels and do not create dependencies. Correctness comes from ordering/events.', synth('Original card synthesis for async-queues-graphs: priority semantics.')),
  card(U9, 'timing', 'Correct way to time kernel execution?', 'Record events/timestamps around work in the queue (or synchronize before reading the host clock). Host time around async submission measures submission, not execution.', synth('Original card synthesis for async-queues-graphs: async timing.')),

  card(U10, 'collective-defs', 'All-reduce vs all-gather vs reduce-scatter vs all-to-all?', 'All-reduce: everyone gets the reduction. All-gather: everyone gets all inputs concatenated. Reduce-scatter: reduction scattered in blocks. All-to-all: personalized exchange, each rank sends distinct data to each other.', synth('Original card synthesis for collectives-cost-models: collective definitions.')),
  card(U10, 'identity', 'All-reduce decomposition identity and why it matters?', 'All-reduce = reduce-scatter + all-gather. If the next stage needs only a shard, reduce-scatter alone halves traffic; if shards are already held, all-gather alone suffices.', synth('Original card synthesis for collectives-cost-models: decomposition identity.')),
  card(U10, 'ring-cost', 'Ring all-reduce bytes per rank for message S, n ranks?', '2(n−1)/n × S → approaches 2S as n grows, independent of n. Bandwidth-optimal for large messages.', synth('Original card synthesis for collectives-cost-models: ring byte count derivation.')),
  card(U10, 'ring-latency', 'Ring all-reduce step count and consequence?', '2(n−1) steps: O(n) latency term. Small messages prefer tree/recursive O(log n)-step algorithms.', synth('Original card synthesis for collectives-cost-models: latency term.')),
  card(U10, 'alpha-beta', 'Alpha–beta collective cost model?', 'Time ≈ steps × α (latency) + bytes-per-rank ÷ β (bandwidth). Algorithm/fusion choices minimize the sum under topology α/β.', synth('Original card synthesis for collectives-cost-models: alpha-beta model.')),
  card(U10, 'alltoall-bisection', 'What bounds all-to-all performance?', 'Fabric bisection bandwidth — every rank talks to every other. Per-link speed is not the limit; MoE expert parallelism lives here.', synth('Original card synthesis for collectives-cost-models: all-to-all bisection bound.')),
  card(U10, 'calling-contract', 'Collective calling contract and violation consequence?', 'Every rank calls the same collective with matching count/datatype in the same order. Violations hang or corrupt; no clean error.', synth('Original card synthesis for collectives-cost-models: calling contract.')),
  card(U10, 'bus-bandwidth', 'Bus bandwidth vs algorithm bandwidth for all-reduce?', 'Algorithm bandwidth = S/time. Bus bandwidth = 2(n−1)/n × S/time — the actual link utilization. Compare topologies with bus bandwidth.', synth('Original card synthesis for collectives-cost-models: bus-bandwidth correction.')),
  card(U10, 'stream-semantics', 'Collectives and queues?', 'Collectives are async queue operations: ordered within their queue, overlappable with independent compute on other queues.', synth('Original card synthesis for collectives-cost-models: queue semantics.')),
  card(U10, 'training-volumes', 'Communication volume by parallelism type in training?', 'Data-parallel: gradient all-reduce ~ parameter count, once/step. Tensor-parallel: activation collectives per layer per microbatch. Pipeline: point-to-point activations between stages.', narayananRef('§3, Parallelization configurations')),

  card(U11, 'topology-tiers', 'Multi-GPU topology tiers, fastest to slowest?', 'intra-node fabric/NVSwitch within node → PCIe → inter-node InfiniBand/Ethernet. Assign communication-heavy parallelism to the fastest tier that fits.', narayananRef('§3, Parallelization configurations (topology)')),
  card(U11, 'placement', 'TP / PP / DP placement rule?', 'Tensor-parallel inside intra-node fabric domain (per-layer collectives). Pipeline-parallel across nodes OK (point-to-point). Data-parallel across nodes (once-per-step all-reduce).', narayananRef('§3, Topology-aware placement')),
  card(U11, 'two-profilers', 'Timeline profiler vs per-kernel profiler: which question each?', 'Timeline: where does wall time go — gaps, copies, collectives? Per-kernel: why is this kernel slow — roofline, occupancy, stalls? Timeline first. (Nsight Systems/Compute, rocprofv3, Metal System Trace are labeled examples.)', synth('Original synthesis for multi-gpu-topology-profiling: profiler workflow.')),
  card(U11, 'sol-diagnosis', 'Roofline diagnosis branches?', 'Near bandwidth roof → traffic/layout. Near compute roof → math/precision. Far from both → occupancy/divergence/launch problems.', nsightRef('Roofline / speed-of-light sections')),
  card(U11, 'stall-reasons', 'Long-scoreboard vs barrier vs math-pipe stalls indict what?', 'Long scoreboard: memory latency/coalescing. Barrier: synchronization structure. Math-pipe throttle: instruction mix/issue limits.', synth('Original synthesis for multi-gpu-topology-profiling: stall reasons.')),
  card(U11, 'scaling-decomposition', 'Step time stops falling as GPUs are added. Decompose into?', 'Compute, exposed communication, pipeline bubble, straggler/imbalance, serial fraction. Each has a different fix; more GPUs fix none directly.', narayananRef('§5, Evaluation (scaling decomposition)')),
  card(U11, 'bubble', 'Pipeline bubble fraction, simple schedule?', '≈ (stages − 1) / microbatches. More microbatches shrink bubble, grow activation memory/overhead; interleaving trades comms for bubble.', narayananRef('§3, Pipeline schedules and bubble')),
  card(U11, 'tp-ceiling', 'Natural ceiling for tensor-parallel degree?', 'The intra-node fabric domain (typically one node). Past it, per-layer collectives cross slow links and efficiency collapses.', narayananRef('§3, Tensor parallelism and topology')),
  card(U11, 'idle-gaps', 'Timeline shows 40% GPU idle; hottest kernel is at roofline. Fix?', 'Not kernel tuning — idle time is launch/sync/data-bound. Fix the pipeline feeding the GPU.', nsightRef('Profiling workflow (timeline-first)')),
  card(U11, 'replay-timing', 'Why not quote per-kernel profiler times as wall time?', 'Metric collection may replay kernels and perturb timing. Use the timeline for wall time, per-kernel counters for reasons.', synth('Original synthesis for multi-gpu-topology-profiling: replay timing.')),
]

export const QUIZ_C: QuizQuestion[] = [
  quiz(U9, 'q-overlap-fail', 'Copy on queue A, kernel on queue B, no overlap observed. Most likely missing ingredient?', ['Queue B was not given a higher priority than the copy queue A', 'Pinned host memory, or freedom from implicit queue syncs', 'The kernel’s workgroups are too small to run beside a copy', 'The copy and kernel were not captured into a recorded graph'], 1, 'Overlap needs independent queues + pinned staging + resources. Pageable async copies stage through driver buffers; a legacy default queue (CUDA/HIP example) syncs with everything.', synth('Original quiz synthesis for async-queues-graphs: overlap ingredients.')),
  quiz(U9, 'q-timing', 'Host timer around kernel submission (no sync) reports 5 µs; event timing reports 2 ms. Explanation?', ['Event timestamps are inaccurate for short kernels', 'The host timer measured only the submission', 'The kernel was silently run a second time', 'Host and device clocks drifted out of sync'], 1, 'Asynchronous submission returns immediately, so the host timer measured submission while events measured execution. Execution time needs events/timestamps or synchronization before reading the clock.', synth('Original card synthesis for async-queues-graphs: async timing.')),
  quiz(U9, 'q-graph-fit', 'Best recorded-graph/command-buffer candidate?', ['An iteration whose shapes and branches depend on the data', 'A static-shape inference step of many small kernels, run many times', 'One very large GEMM kernel that is submitted once per job', 'A host-heavy preprocessing stage with a few short kernels'], 1, 'Recording amortizes submission overhead for repeated static DAGs. Dynamic shapes/control flow force re-recording; one large kernel has no submission problem.', synth('Original quiz synthesis for async-queues-graphs: recording fit.')),
  quiz(U9, 'q-device-sync', 'Full-device synchronization after every kernel in a queue pipeline. Effect?', ['None, since kernels in a queue already run in order', 'It drains concurrency and destroys overlap', 'Faster execution, since each kernel gets the whole GPU', 'It is required for correct results between kernels'], 1, 'Device sync is the bluntest dependency and leaves launch overhead fully exposed. Event/fence synchronization at true dependency points preserves overlap.', synth('Original quiz synthesis for async-queues-graphs: over-synchronization.')),
  quiz(U9, 'q-priority', 'High-priority queue kernel waits behind a long low-priority kernel. Why?', ['A driver bug inverted the order of the two queues', 'Priorities do not preempt running kernels', 'Priorities apply only to copies, not to kernels', 'Priorities work only with pinned host memory'], 1, 'No preemption guarantee: priority affects which ready work starts next, not interruption of running work.', synth('Original card synthesis for async-queues-graphs: priority semantics.')),
  quiz(U9, 'q-capture-fail', 'Recording fails around an allocation + host branch on results. Fix?', ['Retry the capture until the branch resolves identically', 'Move allocations and host-dependent branches outside the recording', 'Record on the default queue so host synchronization is implicit', 'Increase the workgroup size so fewer kernels need recording'], 1, 'Recording forbids host sync/allocations and bakes topology, so preallocate buffers and keep shapes static. Static core recorded, dynamic tail eager.', synth('Original quiz synthesis for async-queues-graphs: recording restrictions.')),

  quiz(U10, 'q-ring-bytes', 'Ring all-reduce, S=100 MB, n=8. Bytes sent per rank ≈', ['100 MB', '175 MB', '800 MB', '12.5 MB'], 1, '2(n−1)/n × S = 2×7/8×100 = 175 MB. Approaches 2S=200 MB as n grows.', synth('Original quiz synthesis for collectives-cost-models: ring byte arithmetic.')),
  quiz(U10, 'q-small-message', 'All-reduce of 4 KB across 64 ranks is latency-dominated. Better algorithm class?', ['Ring, since it is bandwidth-optimal', 'Tree or recursive, in O(log n) steps', 'All-to-all, in one direct exchange', 'Chain pipeline, in many tiny chunks'], 1, 'At 4 KB the α term dominates: ring pays 2(n−1)=126 steps, tree ~log steps. Bandwidth optimality is irrelevant at this size.', synth('Original quiz synthesis for collectives-cost-models: latency-bound algorithm choice.')),
  quiz(U10, 'q-decomposition', 'Next stage needs only its shard of the gradient reduction (ZeRO-style). Cheapest collective?', ['All-reduce', 'Reduce-scatter', 'All-gather', 'Broadcast'], 1, 'All-reduce = reduce-scatter + all-gather. Needing only a shard skips the all-gather half, halving ring traffic.', synth('Original quiz synthesis for collectives-cost-models: decomposition choice.')),
  quiz(U10, 'q-hang', 'Training hangs at a collective; network is healthy. First suspect?', ['GPU thermal throttling on one of the ranks', 'Ranks issuing collectives in mismatched order', 'Low occupancy starving the reduction kernel', 'An ECC error that silently drops a message'], 1, 'Mismatched collective order or count violates the calling contract and hangs with no clean error. Audit per-rank call order/counts before blaming the fabric.', synth('Original card synthesis for collectives-cost-models: calling contract.')),
  quiz(U10, 'q-bus-bw', 'All-reduce S=1 GB, n=8, time=10 ms. Bus bandwidth?', ['100 GB/s', '175 GB/s', '800 GB/s', '87.5 GB/s'], 1, 'Algorithm BW = 1 GB/10 ms = 100 GB/s. Bus BW = 2(n−1)/n × that = 175 GB/s actual link traffic.', synth('Original quiz synthesis for collectives-cost-models: bus-bandwidth arithmetic.')),
  quiz(U10, 'q-fusion', '100 small gradient all-reduces per step are slow. Standard remedy?', ['Spread the all-reduces across more queues', 'Fuse them into fewer, larger collectives', 'Switch every all-reduce to a ring algorithm', 'Split each gradient into smaller chunks'], 1, 'Latency is paid per collective. Gradient bucketing fuses many small tensors into few large all-reduces.', synth('Original quiz synthesis for collectives-cost-models: collective fusion.')),
  quiz(U10, 'q-alltoall', 'MoE expert-parallel all-to-all is slow despite fast per-link intra-node fabric. Bound?', ['Occupancy of the expert kernels', 'Bisection bandwidth of the fabric', 'Launch overhead of each exchange', 'Scratchpad bank conflicts'], 1, 'All-to-all stresses bisection, not individual links. Topology/bisection sizing is the fix class.', synth('Original card synthesis for collectives-cost-models: all-to-all bisection bound.')),

  quiz(U11, 'q-tp-placement', 'TP=8 planned across two nodes (4 GPUs each) to “use free GPUs.” Verdict?', ['Fine, since total aggregate bandwidth is what sets step time', 'Poor, since every layer’s collectives cross inter-node links', 'Fine, provided the collectives are captured in recorded graphs', 'Poor, since tensor parallelism cannot use more than 4 GPUs'], 1, 'Tensor parallelism communicates every layer; inter-node latency/bandwidth makes communication the step. Keep TP inside the intra-node fabric domain and scale PP/DP across nodes. Placement follows communication frequency/volume.', narayananRef('§3, Topology-aware placement')),
  quiz(U11, 'q-timeline-first', 'First profiling step for a slow training step?', ['Read hardware counters on the largest kernel', 'Profile the timeline to decompose wall time', 'Run the occupancy calculator on each kernel', 'Rewrite the hottest kernel and time it again'], 1, 'Timeline first, splitting wall time into compute, gaps, copies, and collectives: if time is idle/exposed-comms, kernel drill-down optimizes the wrong thing.', synth('Original synthesis for multi-gpu-topology-profiling: profiler workflow.')),
  quiz(U11, 'q-sol', 'Kernel at 90% of device-memory bandwidth roof, 15% of compute roof. Optimization class?', ['Raise FLOP throughput by using matrix units', 'Cut memory traffic through layout and reuse', 'Raise occupancy to hide more memory latency', 'Record the kernel into a graph to cut launches'], 1, 'Near the bandwidth roof means memory-bound: bytes moved decide. Compute-side changes cannot help until intensity rises.', nsightRef('Roofline / speed-of-light sections')),
  quiz(U11, 'q-bubble', 'Pipeline: 8 stages, 8 microbatches, simple schedule. Bubble fraction ≈', ['~12%', '~47%', '~88%', '0%'], 1, '(stages−1)/(microbatches+stages−1) ≈ 7/15 ≈ 47% idle in the simple model. More microbatches or interleaving shrinks it.', narayananRef('§3, Pipeline bubble analysis')),
  quiz(U11, 'q-scaling', 'Doubling GPUs improves step time by 10%. Exposed all-reduce is 45% of step. Fix class?', ['Fuse small kernels so each GPU launches less work', 'Overlap, fuse, or shrink the communication', 'Raise occupancy so each GPU finishes compute sooner', 'Pad shapes so the matrix units run at their peak'], 1, 'Exposed communication does not shrink with more compute. Overlap with backward, bucket, or remap parallelism to faster tiers.', narayananRef('§5, Evaluation (scaling decomposition)')),
  quiz(U11, 'q-stall', 'Achieved occupancy high, long-scoreboard stalls dominate. Indictment?', ['The kernel’s synchronization structure', 'Memory latency and poor coalescing', 'An instruction mix heavy in arithmetic', 'Launch overhead between short kernels'], 1, 'Long scoreboard = waiting on memory. Residency is fine; access pattern/latency is the problem (coalescing unit).', synth('Original synthesis for multi-gpu-topology-profiling: stall reasons.')),
]
