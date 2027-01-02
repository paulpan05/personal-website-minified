import {
  GPU_PLATFORM_FAMILIES,
  GPU_PLATFORM_GUARANTEE_LEGEND,
  type GpuPlatformReferenceTable,
  type GpuPlatformSupport,
  type GpuPlatformTableRow,
} from '@/lib/study/gpu/platforms'

/**
 * Triton track reference tables (GPU Platforms). Official claims
 * only: the Triton documentation (triton-lang.org — programming
 * guide, tutorials, language API). Triton is a Python-embedded DSL
 * and JIT compiler, not a device API: it has no device, queue,
 * allocation, or collective surface of its own, and rows label
 * those absences instead of borrowing the host framework layer
 * (usually PyTorch) as if it were Triton. Backend support is
 * labeled per backend; in-tree backends are NVIDIA and AMD, other
 * backends are out-of-tree projects.
 */

const r = (
  op: string,
  complexity: string,
  guarantee: string,
  note: string,
): GpuPlatformTableRow => ({ op, complexity, guarantee, note })

const SOURCES = [
  'Triton documentation (official, triton-lang.org — programming guide, tutorials, language API)',
]

function t(
  family: string,
  support: GpuPlatformSupport,
  entry: Omit<GpuPlatformReferenceTable['entry'], 'platform'>,
): GpuPlatformReferenceTable {
  return {
    family,
    platform: 'triton',
    support,
    relatedUnits:
      GPU_PLATFORM_FAMILIES.find((f) => f.id === family)?.relatedUnits ?? [],
    guaranteeLegend: GPU_PLATFORM_GUARANTEE_LEGEND,
    entry: { ...entry, platform: 'Triton' },
  }
}

export const TRITON_TABLES: Record<string, GpuPlatformReferenceTable> = {
  'device-queue-setup': t('device-queue-setup', 'partial', {
    facility: 'No device/queue API of its own: a Python DSL + JIT compiler layered on a host framework (usually PyTorch) that owns device, stream, and tensors',
    imports: ['import triton', 'import triton.language as tl'],
    versions: 'The active backend follows the host framework device the tensors live on. In-tree backends target NVIDIA (CUDA) and AMD (ROCm) GPUs; Intel and other backends are separate out-of-tree projects, not part of the core distribution.',
    constructions: [
      r('@triton.jit kernel definition', 'JIT compile on first launch', 'documented', 'The decorated Python function is parsed as Triton language, not executed as Python; compilation is triggered by the first launch with concrete argument types and cached afterwards.'),
      r('Host framework device/stream selection (e.g. torch.cuda.set_device, current stream)', 'host layer', 'implementation-note', 'Device choice, streams, and synchronization belong to the framework; Triton launches onto the current device/stream context it is given.'),
      r('Capability query', 'absent', 'documented', 'There is no Triton device-properties/limits API; code branches on framework queries (e.g. torch.cuda.get_device_capability) or backend checks outside the kernel.'),
    ],
    operations: [
      r('kernel[grid](args...) launch', 'async launch', 'documented', 'Grid is a tuple or a callable of launch metadata; the launch is asynchronous on the host stream.'),
      r('triton.Config / @triton.autotune(configs, key=[...])', 'autotuning', 'documented', 'Configs vary constexpr block sizes and launch metadata (num_warps, num_stages); the autotuner benchmarks candidates the first time each key value is seen.'),
    ],
    internals: [
      r('Backend selection (NVIDIA / AMD in-tree)', 'per-device backend', 'implementation-note', 'The same kernel source compiles through the backend for the active device; feature and performance parity across backends is not promised.'),
      r('Compilation cache', 'on-disk cache', 'implementation-note', 'Compiled binaries are cached keyed by kernel, specialization, and backend; first-launch latency in a fresh environment includes JIT compilation (and autotune benchmarking).'),
    ],
    orderSemantics: 'No ordering primitives of its own: launches order exactly as the host stream orders them; cross-stream ordering is framework events/streams.',
    pitfalls: [
      'Treating Triton as a device API and looking for device/queue/allocation calls that live in the host framework.',
      'Assuming a kernel tuned on one backend/vendor performs or compiles identically on another.',
      'Surprise first-call latency from JIT compilation plus autotune benchmarking in latency-sensitive paths.',
    ],
    idiom: 'Framework owns device/stream/tensors; Triton owns the kernel; autotune block sizes and num_warps/num_stages per shape key, warm up before timing.',
    sources: SOURCES,
  }),
  'kernel-launch-dispatch': t('kernel-launch-dispatch', 'supported', {
    facility: 'Block programming: one program instance computes a tile; tl.program_id(axis) identifies it in a 1–3D grid',
    imports: ['@triton.jit', 'kernel[(grid_x, grid_y)](ptr, N, BLOCK: tl.constexpr)'],
    versions: 'Core language. Block shapes in tl.arange must be powers of two; constexpr arguments are compile-time constants baked into each compiled specialization.',
    constructions: [
      r('tl.program_id(axis) + tl.arange(0, BLOCK) offsets', 'block geometry', 'documented', 'The programmer writes per-tile code over block tensors; mapping tile elements to threads/warps is the compiler\u2019s job, not written in the kernel.'),
      r('tl.constexpr parameters (BLOCK sizes)', 'specialization', 'documented', 'Each constexpr value is a distinct compiled kernel; autotune configs search over them.'),
      r('Scalar argument specialization', 'specialization', 'implementation-note', 'Integer arguments are specialized (e.g. value 1, divisibility by 16) and pointer alignment is assumed from the launch; new specialization classes trigger recompilation.'),
    ],
    operations: [
      r('kernel[grid](args, num_warps=, num_stages=)', 'launch metadata', 'documented', 'num_warps sets threads per program instance, num_stages the software-pipelining depth; both are tuning knobs, not semantics.'),
      r('@triton.autotune + kernel.warmup(...)', 'tuning / precompile', 'documented', 'Autotune benchmarks configs per key; warmup compiles ahead of launch (e.g. to keep compile time out of a timed region).'),
      r('Masked tail handling (mask=offs < N)', 'predication', 'documented', 'Out-of-range lanes are masked on load/store; there is no requirement that sizes divide the block size.'),
    ],
    internals: [
      r('Thread/warp mapping of a block', 'compiler-chosen layout', 'not-guaranteed', 'Which thread holds which tile element, coalescing, and vectorization are compiler decisions per backend — never assume a layout.'),
      r('Program scheduling order', 'any order', 'documented', 'Program instances are independent; there is no grid-wide synchronization or guaranteed execution order between them.'),
    ],
    orderSemantics: 'Within a program, operations follow data dependence as written; across programs and launches, ordering comes only from the host stream and memory operations (atomics).',
    pitfalls: [
      'Writing per-thread code mentally: indices are block tensors, and scalar control flow on block values does not exist.',
      'Autotune keys that omit a shape dimension that changes the best config (or include one that explodes compile count).',
      'Assuming num_warps/num_stages values tuned on one GPU generation transfer to another.',
    ],
    idiom: 'One tile per program, constexpr block sizes, masked edges, autotune over block/warps/stages keyed by the shape dimensions that matter.',
    sources: SOURCES,
  }),
  'memory-allocation-transfers': t('memory-allocation-transfers', 'partial', {
    facility: 'No allocation or transfer API: kernels take raw pointers (framework tensors); tl.load/tl.store move tiles',
    imports: ['tl.load(ptr + offs, mask=mask, other=0.0)', 'tl.store(ptr + offs, value, mask=mask)'],
    versions: 'Core language. Pointers are typed by the argument (framework tensor dtype); there is no Triton allocator, copy engine call, or unified-memory abstraction.',
    constructions: [
      r('Pointer arithmetic on block offsets (ptr + row * stride + cols)', 'addressing', 'documented', 'Strides are ordinary scalar arguments; the kernel computes tile addresses itself — contiguity is the caller\u2019s contract.'),
      r('tl.make_block_ptr / descriptor-based loads (newer versions)', 'block pointer', 'implementation-note', 'Block-pointer and TMA descriptor surfaces exist in recent versions and are backend-dependent; plain pointer+offset loads are the portable form.'),
    ],
    operations: [
      r('tl.load(..., cache_modifier=, eviction_policy=)', 'cache hints', 'documented', 'Hints (e.g. .ca/.cg, evict_first/evict_last) advise the backend; they do not change semantics and may be ignored per backend.'),
      r('Host-to-device copies', 'absent', 'documented', 'Transfers are framework operations (tensor .to(device), pinned staging); Triton kernels only read/write device memory they are handed.'),
    ],
    internals: [
      r('Coalescing / vectorized access', 'compiler-generated', 'implementation-note', 'The compiler generates coalesced, vectorized accesses when it can prove contiguity/alignment; unprovable patterns silently fall back to slower accesses.'),
      r('Alignment assumptions', 'specialization', 'not-guaranteed', 'Pointer divisibility is specialized at launch; passing a misaligned view recompiles or slows down rather than being a checked contract.'),
    ],
    orderSemantics: 'Loads/stores within a program order by dependence; visibility to other programs/launches follows host-stream ordering and atomic semantics, not Triton fences.',
    pitfalls: [
      'Expecting Triton to allocate, stage, or copy: buffers and transfers are entirely the host framework\u2019s.',
      'Non-contiguous inputs whose strides break coalescing without any error — only a slow kernel.',
      'Cache hints treated as guarantees across backends.',
    ],
    idiom: 'Contiguous framework tensors in, strides as arguments, masked block loads/stores, hints only where profiling shows they help on that backend.',
    sources: SOURCES,
  }),
  synchronization: t('synchronization', 'partial', {
    facility: 'No explicit barrier/fence/event language surface for normal code: the compiler inserts intra-program synchronization; ordering across launches is the host stream',
    imports: ['(none — no barrier/fence API in the language)', 'tl.debug_barrier() // debugging aid only'],
    versions: 'Core language has no workgroup barrier, fence, or event construct. tl.debug_barrier exists as a debugging aid, not a synchronization contract to design around.',
    constructions: [
      r('Compiler-inserted synchronization', 'automatic', 'documented', 'Shared-memory staging, reductions, and pipelining synchronization are generated by the compiler from the block dataflow.'),
      r('Host stream ordering / framework events', 'host layer', 'implementation-note', 'Launch-to-launch and stream-to-stream ordering, and host waits, are framework operations outside Triton.'),
    ],
    operations: [
      r('tl.atomic_* with sem=/scope=', 'ordered RMW', 'documented', 'Atomics are the in-kernel ordering tool: sem selects relaxed/acquire/release/acq_rel, scope selects cta/gpu/sys visibility.'),
      r('Grid-wide synchronization', 'absent', 'documented', 'No cooperative-groups-style grid sync: multi-phase algorithms split into separate launches ordered by the stream.'),
    ],
    internals: [
      r('Software pipelining (num_stages)', 'compiler schedule', 'implementation-note', 'Async copy/compute overlap inside a program is a compiler schedule; its presence and depth per backend are not semantic guarantees.'),
      r('Cross-program communication via flags + atomics', 'hand-rolled', 'not-guaranteed', 'Spin-wait flag protocols between programs can deadlock if the producer program is not resident; nothing in Triton guarantees co-residency.'),
    ],
    orderSemantics: 'Dataflow order inside a program; stream order between launches; atomic sem/scope for cross-program visibility. Nothing else orders memory.',
    pitfalls: [
      'Designing a grid-sync or producer/consumer protocol between program instances as if co-residency were guaranteed.',
      'Using tl.debug_barrier as a correctness mechanism.',
      'Forgetting that a second stream needs framework events — Triton launches do not order themselves.',
    ],
    idiom: 'One phase per launch, stream ordering between phases, atomics with explicit sem/scope only where cross-program visibility is required.',
    sources: SOURCES,
  }),
  'workgroup-memory': t('workgroup-memory', 'partial', {
    facility: 'No explicit shared-memory declaration or addressing: the compiler allocates on-chip SRAM for tiles, reductions, and pipelining',
    imports: ['(none — no shared-memory syntax)', 'num_stages launch metadata // pipelining depth'],
    versions: 'Core model in all versions: SRAM use is a compiler resource decision. Exceeding device SRAM surfaces as a compile/launch resource error, not a language-level size query.',
    constructions: [
      r('Tile values as block tensors', 'register/SRAM placement', 'documented', 'A loaded tile is a value; whether it lives in registers or shared memory at each point is chosen by the compiler layout passes.'),
      r('num_stages pipelining buffers', 'SRAM staging', 'implementation-note', 'Deeper pipelining stages more tiles in SRAM; the tradeoff against occupancy is backend- and shape-dependent.'),
    ],
    operations: [
      r('Block reductions (tl.sum / tl.max over an axis)', 'on-chip reduction', 'documented', 'Reductions lower to warp shuffles and/or shared memory as the compiler chooses; the kernel states the math only.'),
      r('Explicit scratchpad reuse / manual double-buffering', 'absent', 'documented', 'There is no named shared array to reuse across phases; restructure the dataflow or accept the compiler\u2019s staging.'),
    ],
    internals: [
      r('SRAM capacity accounting', 'compile-time resource', 'implementation-note', 'Block sizes × stages × dtype determine SRAM demand; oversize configs fail compilation (resource error) and autotune must exclude them.'),
      r('Bank conflicts', 'not exposed', 'not-guaranteed', 'No bank model in the language; swizzling/layout is compiler-internal and differs per backend.'),
    ],
    orderSemantics: 'Compiler-managed: staging writes and reads are synchronized by construction inside the program.',
    pitfalls: [
      'Porting a CUDA shared-memory tiling design literally instead of restating it as block dataflow.',
      'Autotune configs whose SRAM demand exceeds the device, failing at compile time in production shapes.',
      'Assuming a tile stays in registers (or SRAM) across a tl.dot or reduction.',
    ],
    idiom: 'State tiles and reductions as values; tune BLOCK sizes and num_stages; let autotune reject resource-exceeding configs during warmup, not serving.',
    sources: SOURCES,
  }),
  atomics: t('atomics', 'supported', {
    facility: 'tl.atomic_add / atomic_max / atomic_min / atomic_and / atomic_or / atomic_xor / atomic_xchg / atomic_cas on pointer blocks',
    imports: ['tl.atomic_add(ptr + offs, value, mask=mask)', 'tl.atomic_cas(ptr, compare, value)'],
    versions: 'Core language. Floating-point atomic_add is supported; ordering/scope parameters (sem, scope) follow the language API of the installed version.',
    constructions: [
      r('Atomic on a block of pointers with mask', 'vector RMW', 'documented', 'Each lane atomically updates its address; masked lanes do not participate. Duplicate addresses within the block serialize.'),
      r('sem= (relaxed/acquire/release/acq_rel) and scope= (cta/gpu/sys)', 'ordering + visibility', 'documented', 'Defaults are acq_rel at gpu scope in the language API; weaker settings are explicit opt-ins the programmer must justify.'),
    ],
    operations: [
      r('tl.atomic_add returning old values', 'RMW', 'documented', 'Returns the previous value per lane — the basis for histogramming and work-stealing counters.'),
      r('tl.atomic_cas / atomic_xchg', 'CAS / exchange', 'documented', 'Compare-and-swap for lock/flag protocols; contention behavior is hardware-defined.'),
    ],
    internals: [
      r('Same-address contention', 'serialization', 'documented', 'Hot addresses serialize in hardware; privatize per program and merge once where the algorithm allows.'),
      r('Float atomic_add determinism', 'non-deterministic order', 'not-guaranteed', 'Floating-point atomic accumulation order varies run to run, so results are not bitwise reproducible.'),
    ],
    orderSemantics: 'Atomics order per sem/scope; non-atomic accesses are ordered only through an atomic with acquire/release semantics or stream ordering.',
    pitfalls: [
      'Global float atomic accumulation where bitwise reproducibility is required.',
      'Relaxed atomics used as flags without acquire/release pairing.',
      'Assuming atomic throughput from one backend (native vs CAS-loop lowering differs).',
    ],
    idiom: 'Privatized accumulation in registers/SRAM, one atomic merge per program; explicit sem/scope; deterministic split reductions where reproducibility matters.',
    sources: SOURCES,
  }),
  'matrix-tensor-ops': t('matrix-tensor-ops', 'supported', {
    facility: 'tl.dot(a, b, acc): block matrix-multiply-accumulate lowered to matrix units where the backend supports the shapes/dtypes',
    imports: ['acc = tl.dot(a_tile, b_tile, acc)', 'tl.dot(a, b, input_precision="tf32")'],
    versions: 'Core language. Operand block shapes are constrained (minimum sizes and power-of-two arange extents per the language docs); scaled/low-precision variants (e.g. tl.dot_scaled, fp8 inputs) are version- and backend-dependent.',
    constructions: [
      r('K-loop over tiles with fp32 accumulator', 'tiled GEMM', 'documented', 'The canonical matmul: load A/B tiles, tl.dot into an fp32 accumulator, store once — the tutorial pattern.'),
      r('input_precision (tf32 / ieee / tf32x3-style modes)', 'precision control', 'documented', 'fp32 inputs may compute as tf32 on matrix units unless ieee precision is requested; the choice is explicit per dot.'),
    ],
    operations: [
      r('tl.dot with fp16/bf16/fp8/int8 operands', 'low-precision MMA', 'documented', 'Operand dtype selects the matrix-unit path where supported; accumulator dtype is stated separately.'),
      r('Grouped program ordering (swizzling) for L2 reuse', 'scheduling', 'implementation-note', 'Reordering program ids into groups is a kernel-level idiom from the tutorials; the gain is shape/device-dependent.'),
    ],
    internals: [
      r('Matrix-unit instruction selection', 'backend lowering', 'implementation-note', 'Which MMA instruction (tensor-core generation, MFMA/WMMA on AMD) a dot becomes is a backend decision per device and shape.'),
      r('Fallback when shapes/dtypes miss the matrix path', 'silent FMA path', 'not-guaranteed', 'A dot that cannot use matrix units may still compile via FMA lowering at far lower throughput — correctness does not imply the fast path.'),
    ],
    orderSemantics: 'Ordinary program dataflow; accumulation order inside tl.dot is implementation-defined, so bitwise equality with a reference GEMM is not promised.',
    pitfalls: [
      'fp32 inputs silently computing in tf32 where full fp32 accuracy was assumed.',
      'Block shapes that compile but miss the matrix-unit path, discovered only by profiling.',
      'Expecting tl.dot to be a library GEMM: epilogues, splitting-K, and shape coverage are the kernel author\u2019s.',
    ],
    idiom: 'fp16/bf16 tiles, fp32 accumulator, explicit input_precision, autotuned BLOCK_M/N/K + warps/stages, grouped ordering for large GEMMs.',
    sources: SOURCES,
  }),
  'profiling-debugging': t('profiling-debugging', 'partial', {
    facility: 'Proton profiler (triton.profiler) and interpreter/debug modes in-tree; hardware counters belong to vendor profilers',
    imports: ['import triton.profiler as proton', 'TRITON_INTERPRET=1 // CPU interpreter'],
    versions: 'Proton and the interpreter ship with Triton; availability of specific metrics is backend-dependent. Vendor tools (Nsight, rocprof) profile the launched kernels as ordinary device kernels.',
    constructions: [
      r('proton.start / scope / finalize session', 'kernel timing', 'implementation-note', 'Records launch metadata and kernel durations with Python context; metric sets vary by backend.'),
      r('triton.testing.do_bench(fn)', 'benchmark harness', 'documented', 'The documented micro-benchmark helper (warmup + repeated timing) used by the tutorials and autotune.'),
    ],
    operations: [
      r('TRITON_INTERPRET=1 interpreter mode', 'CPU debugging', 'documented', 'Runs the kernel in a Python interpreter where breakpoints and prints work; semantics approximate the device, performance does not transfer.'),
      r('TRITON_PRINT_AUTOTUNING=1', 'autotune visibility', 'implementation-note', 'Prints the config the autotuner selected per key — the first check when performance differs across shapes.'),
    ],
    internals: [
      r('Generated code inspection (kernel.asm / compiled binary metadata)', 'IR/assembly dump', 'implementation-note', 'Compiled-kernel handles expose backend assembly (e.g. PTX/AMDGCN) and resource use for the exact specialization launched.'),
      r('Portable hardware counters (occupancy, bandwidth)', 'absent', 'not-guaranteed', 'No Triton counter API; occupancy/bandwidth analysis is vendor-profiler territory per backend.'),
    ],
    orderSemantics: 'Profiling observes launches on the host stream; interpreter mode is sequential Python and orders nothing on a device.',
    pitfalls: [
      'Benchmarking including JIT compile/autotune time, or timing the interpreter as if it were the device.',
      'Debugging a specialization different from the one production shapes launch.',
      'Treating Proton timings as hardware-counter analysis.',
    ],
    idiom: 'do_bench for kernel timing, Proton for launch context, interpreter for logic bugs, vendor profiler for counters — each labeled by layer.',
    sources: SOURCES,
  }),
  'multi-device-collectives': t('multi-device-collectives', 'not-supported', {
    facility: 'No collectives, communicators, or multi-device surface in Triton: kernels run on one device; distribution is the host framework + a collective library (e.g. NCCL/RCCL) above it',
    imports: ['(none — no collective API)', 'host framework distributed package // outside Triton'],
    versions: 'Absent in all versions: Triton compiles single-device kernels. Multi-GPU training stacks compose Triton kernels with framework collectives; fused comms+compute kernels are hand-built on framework symmetric-memory facilities, not a Triton feature.',
    constructions: [
      r('Per-device kernel launch', 'single device', 'documented', 'A launch targets the current device of the host context; there is no device list or peer addressing in the language.'),
      r('Communicator / process group', 'absent', 'documented', 'Process groups, ranks, and communicators belong to the framework distributed layer.'),
    ],
    operations: [
      r('All-reduce / all-gather / reduce-scatter', 'absent', 'documented', 'No collective operations exist to call; the framework collective library performs them between Triton kernel launches.'),
      r('Peer memory access from a kernel', 'framework facility', 'implementation-note', 'Where fused kernels touch peer memory, the pointers and synchronization come from framework/NCCL symmetric-memory APIs passed in as arguments — labeled host layer, not Triton.'),
    ],
    internals: [
      r('Interconnect topology/bandwidth', 'not exposed', 'not-guaranteed', 'Triton exposes nothing about links between devices; cost models come from the collective library and framework.'),
      r('Cross-device ordering', 'host layer', 'implementation-note', 'Ordering between devices is collective-library stream semantics, invisible to the Triton kernel.'),
    ],
    orderSemantics: 'Single-device stream order only; anything cross-device is ordered by the layers above Triton.',
    pitfalls: [
      'Looking for a Triton all-reduce or communicator instead of composing framework collectives between kernels.',
      'Attributing fused comms-kernel facilities of a framework to the Triton language.',
      'Assuming a kernel tuned single-device keeps its shape choices optimal when sharded.',
    ],
    idiom: 'Triton for per-device compute, framework + NCCL/RCCL for collectives, overlap via streams at the framework level.',
    sources: SOURCES,
  }),
}
