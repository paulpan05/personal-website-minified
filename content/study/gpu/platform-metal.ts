import {
  GPU_PLATFORM_FAMILIES,
  GPU_PLATFORM_GUARANTEE_LEGEND,
  type GpuPlatformReferenceTable,
  type GpuPlatformSupport,
  type GpuPlatformTableRow,
} from '@/lib/study/gpu/platforms'

/**
 * Metal track reference tables (GPU Platforms). Official-docs
 * claims only: Apple Metal documentation (Performing calculations
 * on a GPU; MTLDevice/MTLCommandQueue/MTLComputePipelineState
 * references) and the Metal Shading Language Specification.
 * Feature availability is GPU-family dependent (Metal Feature Set
 * Tables); rows say so where it matters.
 */

const r = (
  op: string,
  complexity: string,
  guarantee: string,
  note: string,
): GpuPlatformTableRow => ({ op, complexity, guarantee, note })

const SOURCES = [
  'Apple Metal documentation — Performing calculations on a GPU (official)',
  'Apple Metal Shading Language Specification (official)',
  'Apple Metal Feature Set Tables (official; family-dependent availability)',
]

function t(
  family: string,
  support: GpuPlatformSupport,
  entry: Omit<GpuPlatformReferenceTable['entry'], 'platform'>,
): GpuPlatformReferenceTable {
  return {
    family,
    platform: 'metal',
    support,
    relatedUnits:
      GPU_PLATFORM_FAMILIES.find((f) => f.id === family)?.relatedUnits ?? [],
    guaranteeLegend: GPU_PLATFORM_GUARANTEE_LEGEND,
    entry: { ...entry, platform: 'Metal' },
  }
}

export const METAL_TABLES: Record<string, GpuPlatformReferenceTable> = {
  'device-queue-setup': t('device-queue-setup', 'supported', {
    facility: 'MTLDevice + MTLCommandQueue; work recorded into MTLCommandBuffers',
    imports: ['import Metal', 'let device = MTLCreateSystemDefaultDevice()'],
    versions: 'Metal 3/4 era APIs; availability by OS + GPU family (Feature Set Tables).',
    constructions: [
      r('MTLCreateSystemDefaultDevice() / MTLCopyAllDevices()', 'O(1)', 'documented', 'Default device, or enumerate all (multi-GPU Macs). Nil means no Metal GPU.'),
      r('device.makeCommandQueue()', 'O(1)', 'documented', 'Ordered queue of command buffers; create once, reuse.'),
      r('device.makeLibrary(source:) / makeDefaultLibrary()', 'compile', 'documented', 'MSL compiled to a library; functions fetched by name.'),
      r('device.makeComputePipelineState(function:)', 'compile', 'documented', 'Compiled kernel + limits (maxTotalThreadsPerThreadgroup, threadExecutionWidth).'),
    ],
    operations: [
      r('queue.makeCommandBuffer() → encoder → commit()', 'async submission', 'documented', 'Record, then commit; execution is asynchronous w.r.t. host.'),
      r('commandBuffer.waitUntilCompleted()', 'blocks host', 'documented', 'Host synchronization point; completion handlers are the async alternative.'),
      r('device.supportsFamily / feature queries', 'O(1)', 'documented', 'Gate family-dependent features instead of assuming.'),
    ],
    internals: [
      r('Unified memory (Apple silicon)', 'shared pool', 'documented', 'CPU/GPU share physical memory; hasUnifiedMemory reports it. Discrete GPUs differ.'),
      r('Pipeline state caching', 'compile once', 'implementation-note', 'Pipeline creation compiles; cache states, never recreate per dispatch.'),
    ],
    orderSemantics: 'Command buffers execute in commit order per queue; encoders order work within a buffer; hazards tracked unless explicitly untracked.',
    pitfalls: [
      'Recreating device/queue/pipeline per frame or per dispatch.',
      'Assuming the default device is discrete/fastest on multi-GPU Macs.',
      'Using family-gated features without supportsFamily checks.',
    ],
    idiom: 'Create device/queue/pipelines once; record small command buffers; completion handlers over blocking waits.',
    sources: SOURCES,
  }),
  'kernel-launch-dispatch': t('kernel-launch-dispatch', 'supported', {
    facility: 'MSL kernel functions + MTLComputeCommandEncoder dispatch',
    imports: ['kernel void k(device float* x [[buffer(0)]], uint i [[thread_position_in_grid]])'],
    versions: 'MSL is C++-based; threadgroup size limits are family-dependent (512/1024).',
    constructions: [
      r('encoder.setComputePipelineState(pso)', 'state set', 'documented', 'Bind compiled kernel for subsequent dispatches in the encoder.'),
      r('encoder.setBuffer(buf, offset:, index:)', 'binding', 'documented', 'Argument-table binding by index matching [[buffer(n)]].'),
      r('encoder.dispatchThreadgroups(grid, threadsPerThreadgroup:)', 'async dispatch', 'documented', 'Grid of threadgroups; kernel guards tail elements.'),
      r('encoder.dispatchThreads(grid, threadsPerThreadgroup:)', 'async dispatch', 'documented', 'Exact thread count; non-uniform threadgroup sizes need family support.'),
    ],
    operations: [
      r('[[thread_position_in_grid]] / [[threadgroup_position_in_grid]]', 'built-ins', 'documented', 'Global/local indices without manual block arithmetic.'),
      r('pso.maxTotalThreadsPerThreadgroup / threadExecutionWidth', 'query', 'documented', 'Size threadgroups from the pipeline, not constants.'),
      r('Indirect dispatch (buffer-driven grid)', 'GPU-driven', 'documented', 'Grid dimensions read from a buffer; family-dependent details.'),
    ],
    internals: [
      r('SIMD-group execution', 'lockstep lanes', 'documented', 'threadExecutionWidth reports lane-group width; width itself is not a portable constant.'),
      r('Threadgroup scheduling', 'any order', 'documented', 'Threadgroups are independent; no grid-wide barrier in the base model.'),
    ],
    orderSemantics: 'Dispatches order within the encoder/command buffer; separate buffers order by commit per queue.',
    pitfalls: [
      'Hardcoding threadgroup size 1024 where family/pipeline limit is lower.',
      'Missing tail guard with dispatchThreadgroups.',
      'Binding index mismatch between encoder and MSL [[buffer(n)]].',
    ],
    idiom: 'Query pipeline limits, dispatch in SIMD-width multiples, guard tails, reuse encoders sensibly.',
    sources: SOURCES,
  }),
  'memory-allocation-transfers': t('memory-allocation-transfers', 'supported', {
    facility: 'MTLBuffer/MTLTexture resources with storage modes (shared/private/managed)',
    imports: ['let buf = device.makeBuffer(length: bytes, options: .storageModeShared)'],
    versions: 'Storage-mode semantics differ unified vs discrete; managed mode is macOS discrete-GPU oriented.',
    constructions: [
      r('makeBuffer(length:options: .storageModeShared)', 'shared allocation', 'documented', 'CPU+GPU accessible; on Apple silicon no copy needed.'),
      r('makeBuffer(..., .storageModePrivate)', 'GPU-only', 'documented', 'Fastest GPU access, no CPU access; fill via blit encoder.'),
      r('makeBuffer(bytes:length:options:)', 'initialized', 'documented', 'Copy initial contents at creation.'),
      r('MTLHeap suballocation', 'arena', 'documented', 'Place many resources in one heap; aliasing rules apply.'),
    ],
    operations: [
      r('buffer.contents()', 'CPU pointer', 'documented', 'Valid for shared/managed; synchronize managed ranges explicitly.'),
      r('Blit encoder copy(from:to:)', 'async copy', 'documented', 'GPU-side copies between buffers/textures, ordered in command buffer.'),
      r('didModifyRange / synchronize(resource:)', 'coherence', 'documented', 'Managed-mode CPU↔GPU coherence points on discrete GPUs.'),
    ],
    internals: [
      r('Address spaces: device/constant/threadgroup/thread', 'MSL qualifiers', 'documented', 'Disjoint address spaces; constant is read-only broadcast-friendly.'),
      r('Resource hazard tracking', 'automatic by default', 'documented', 'Untracked resources shift hazard responsibility to explicit fences/events.'),
    ],
    orderSemantics: 'Blit/compute encoders order within a command buffer; shared-memory CPU writes need completion/ordering before GPU reads.',
    pitfalls: [
      'Reading shared buffer on CPU while GPU work is still in flight (no completion wait).',
      'Using managed mode assumptions on Apple silicon unified memory.',
      'Private buffers filled from CPU by mistake — there is no CPU pointer.',
    ],
    idiom: 'Shared for staging/small data, private for GPU-resident working set, blit to move between them.',
    sources: SOURCES,
  }),
  synchronization: t('synchronization', 'supported', {
    facility: 'threadgroup_barrier, MTLFence, MTLSharedEvent, command-buffer completion',
    imports: ['threadgroup_barrier(mem_flags::mem_threadgroup);'],
    versions: 'MSL barrier flags select memory spaces; events/fences family/OS dependent in detail.',
    constructions: [
      r('device.makeSharedEvent()', 'event object', 'documented', 'Signaled value visible to CPU and GPU queues.'),
      r('MTLFence via encoder.updateFence/waitForFence', 'encoder fence', 'documented', 'Order untracked resources between encoders.'),
    ],
    operations: [
      r('threadgroup_barrier(mem_flags::mem_threadgroup)', 'threadgroup barrier', 'documented', 'All threadgroup threads arrive; threadgroup-memory visibility. Uniform reachability required.'),
      r('simdgroup_barrier(mem_flags)', 'SIMD-group barrier', 'documented', 'Narrower scope than threadgroup barrier where family supports it.'),
      r('commandBuffer.encodeSignalEvent / encodeWaitForEvent', 'queue ordering', 'documented', 'Cross-queue dependencies without host blocking.'),
      r('addCompletedHandler / waitUntilCompleted', 'host sync', 'documented', 'Async callback vs blocking wait for command-buffer completion.'),
    ],
    internals: [
      r('Hazard tracking default', 'automatic', 'documented', 'Tracked resources get implicit ordering; untracked opt-out needs fences.'),
      r('Memory model scopes', 'threadgroup/device', 'documented', 'Atomics/barriers carry scope; device-scope visibility is the expensive one.'),
    ],
    orderSemantics: 'Queue commit order + encoders + events define the DAG; threadgroup barrier orders within a threadgroup only.',
    pitfalls: [
      'Barrier in divergent control flow.',
      'Untracked resources without fences: silent races.',
      'waitUntilCompleted in the inner loop serializing CPU and GPU.',
    ],
    idiom: 'Barriers for threadgroup phases, events for cross-queue edges, completion handlers for host notification.',
    sources: SOURCES,
  }),
  'workgroup-memory': t('workgroup-memory', 'supported', {
    facility: 'threadgroup address space (static in MSL or dynamic via encoder)',
    imports: ['threadgroup float tile[32][33];'],
    versions: 'Max threadgroup memory is family-dependent (16–32 KB class); query limits.',
    constructions: [
      r('threadgroup T x[N] in kernel', 'static', 'documented', 'Counts against threadgroup-memory limit and occupancy.'),
      r('encoder.setThreadgroupMemoryLength(n, index:)', 'dynamic', 'documented', 'Host-sized threadgroup allocation bound by index.'),
      r('pso.staticThreadgroupMemoryLength', 'query', 'documented', 'Static usage reported by the pipeline state.'),
    ],
    operations: [
      r('Cooperative load + threadgroup_barrier', 'phase pattern', 'documented', 'Load → barrier → compute → barrier → next tile.'),
      r('simdgroup_matrix load from threadgroup memory', 'matrix staging', 'documented', 'Tile staging for matrix ops where family supports them.'),
    ],
    internals: [
      r('Bank behavior', 'hardware-specific', 'not-guaranteed', 'No documented bank geometry to program against; padding folklore is implementation-note at best.'),
      r('Dynamic caching (Apple family 9)', 'flexible on-chip', 'implementation-note', 'Threadgroup/register/cache allocation flexes on newer GPUs; do not assume fixed partitions.'),
    ],
    orderSemantics: 'Visible within the threadgroup for the dispatch; barrier between write/read phases.',
    pitfalls: [
      'Assuming a fixed threadgroup-memory capacity across families.',
      'Missing barrier before tile overwrite.',
      'Tuning padding to an undocumented bank model as if guaranteed.',
    ],
    idiom: 'Size tiles from queried limits, barrier phases explicitly, measure rather than assuming bank geometry.',
    sources: SOURCES,
  }),
  atomics: t('atomics', 'supported', {
    facility: 'MSL atomic types (atomic_int/atomic_uint, device/threadgroup) + simdgroup reductions',
    imports: ['#include <metal_atomic>', 'atomic_fetch_add_explicit(&counter, 1, memory_order_relaxed);'],
    versions: 'Atomic float support and scopes are family/MSL-version dependent; check Feature Set Tables.',
    constructions: [
      r('device atomic_uint counter', 'global atomic', 'documented', 'Device-scope atomic in a buffer.'),
      r('threadgroup atomic_uint counter', 'on-chip atomic', 'documented', 'Privatization target for per-threadgroup histograms.'),
    ],
    operations: [
      r('atomic_fetch_add/sub/min/max/exchange_explicit', 'RMW', 'documented', 'Explicit memory order argument; relaxed is the common case.'),
      r('atomic_compare_exchange_weak_explicit', 'CAS', 'documented', 'Build custom atomics; weak form may fail spuriously.'),
      r('simd_sum / simdgroup reduction intrinsics', 'lane reduction', 'documented', 'Family-gated; cheaper than atomics for lane-group reductions.'),
    ],
    internals: [
      r('Contention', 'same-address serialization', 'documented', 'Hot counters serialize; privatize per threadgroup.'),
      r('FP atomic availability', 'family-dependent', 'documented', 'Do not assume atomic float add everywhere; CAS loop or fixed-point fallback.'),
    ],
    orderSemantics: 'Atomics carry explicit order/scope; relaxed atomics do not order other accesses.',
    pitfalls: [
      'Global atomic histogram under skew.',
      'Assuming atomic float support on older families.',
      'Relaxed atomics used as synchronization flags without ordering.',
    ],
    idiom: 'Privatize in threadgroup memory, reduce with simdgroup intrinsics where available, one global atomic per threadgroup.',
    sources: SOURCES,
  }),
  'matrix-tensor-ops': t('matrix-tensor-ops', 'supported', {
    facility: 'simdgroup_matrix operations (MSL) + Metal Performance Shaders (MPS) matrix kernels',
    imports: ['#include <metal_simdgroup_matrix>', 'import MetalPerformanceShaders'],
    versions: 'SIMD-scoped matrix multiply is Apple-family-gated (family 7+ class); check Feature Set Tables.',
    constructions: [
      r('simdgroup_matrix<float, 8, 8>', 'register fragment', 'documented', '8×8 fragment distributed across the SIMD-group; layout opaque.'),
      r('simdgroup_load / simdgroup_store', 'fragment IO', 'documented', 'Load/store fragments from device/threadgroup memory with stride.'),
      r('MPSMatrixMultiplication', 'library GEMM', 'documented', 'Apple-tuned matrix multiply with precision options.'),
    ],
    operations: [
      r('simdgroup_multiply_accumulate(d, a, b, c)', 'SIMD-group MMA', 'documented', 'D=A·B+C collectively by the SIMD-group.'),
      r('half/bfloat inputs, float accumulation', 'mixed precision', 'documented', 'Accumulation precision is the quality-critical choice.'),
    ],
    internals: [
      r('Fragment lane mapping', 'opaque', 'not-guaranteed', 'Do not hand-index fragment elements.'),
      r('Throughput by family', 'varies', 'implementation-note', 'No portable TFLOPS figure; measure on target family.'),
    ],
    orderSemantics: 'Matrix ops are SIMD-group-collective: convergent execution required.',
    pitfalls: [
      'Using simdgroup matrix on families without support and no fallback.',
      'Accumulating in half precision for long dot products.',
    ],
    idiom: 'MPS for standard GEMM; simdgroup matrix for fused kernels on supporting families with a scalar fallback path.',
    sources: SOURCES,
  }),
  'profiling-debugging': t('profiling-debugging', 'supported', {
    facility: 'Xcode GPU capture/counters, Metal System Trace (Instruments), shader validation',
    imports: ['MTL_CAPTURE_ENABLED=1', 'Instruments: Metal System Trace'],
    versions: 'Tooling ships with Xcode; counter sets are family-dependent.',
    constructions: [
      r('Xcode GPU frame capture', 'trace', 'documented', 'Per-dispatch cost, resources, and shader inspection.'),
      r('Metal System Trace', 'timeline', 'documented', 'CPU/GPU timeline: gaps, queue behavior, submission overhead.'),
      r('MTLCommandBuffer error state / logs', 'validation', 'documented', 'GPU errors surface on command-buffer completion with logs.'),
    ],
    operations: [
      r('GPU counters (occupancy, bandwidth, ALU)', 'per-kernel', 'documented', 'Counter availability/names vary by family.'),
      r('Shader debugging in Xcode', 'interactive', 'documented', 'Inspect threadgroup/thread state at breakpoints where supported.'),
    ],
    internals: [
      r('Counter semantics', 'family-specific', 'not-guaranteed', 'Same counter name, different hardware meaning across families.'),
    ],
    orderSemantics: 'Timeline first (System Trace), then capture/counters for indicted dispatches.',
    pitfalls: [
      'Comparing counters across GPU families as if identical.',
      'Ignoring command-buffer error logs after completion.',
    ],
    idiom: 'System Trace for the step decomposition, GPU capture for the hot dispatch, validation during development.',
    sources: SOURCES,
  }),
  'multi-device-collectives': t('multi-device-collectives', 'partial', {
    facility: 'Multiple MTLDevices (multi-GPU Macs), peer groups; no collective-communication library',
    imports: ['let devices = MTLCopyAllDevices()'],
    versions: 'Peer-group APIs are macOS/multi-GPU specific; Apple silicon systems are single-GPU.',
    constructions: [
      r('MTLCopyAllDevices()', 'enumerate', 'documented', 'All Metal devices; most systems return exactly one.'),
      r('device.peerGroupID / peerIndex (macOS)', 'peer query', 'documented', 'Identify GPUs sharing a peer group for direct transfers where present.'),
    ],
    operations: [
      r('Cross-device buffer copy via blit/shared events', 'manual', 'documented', 'No all-reduce/all-gather API: collectives are hand-built from copies + kernels.'),
      r('MTLSharedEvent across queues/devices', 'ordering', 'documented', 'Event values coordinate work across queues.'),
    ],
    internals: [
      r('No NCCL/RCCL equivalent', 'absent', 'documented', 'Collective algorithms (ring/tree) are application code on Metal, not a library contract.'),
      r('Interconnect bandwidth', 'system-specific', 'not-guaranteed', 'No portable topology/bandwidth guarantee to program against.'),
    ],
    orderSemantics: 'Per-device queues order independently; cross-device order only via shared events/completion.',
    pitfalls: [
      'Assuming a collective library or multi-GPU topology exists on Apple silicon.',
      'Hand-rolled all-reduce without exact-match participation discipline: hangs.',
    ],
    idiom: 'Single-device first; multi-device only on enumerated peer hardware with hand-built, tested collectives.',
    sources: SOURCES,
  }),
}
