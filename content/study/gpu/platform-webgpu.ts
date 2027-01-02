import {
  GPU_PLATFORM_FAMILIES,
  GPU_PLATFORM_GUARANTEE_LEGEND,
  type GpuPlatformReferenceTable,
  type GpuPlatformSupport,
  type GpuPlatformTableRow,
} from '@/lib/study/gpu/platforms'

/**
 * WebGPU track reference tables (WGSL named inside units) (GPU Platforms). Official
 * claims only: W3C WebGPU specification and W3C WGSL specification
 * (Candidate Recommendation track). Features/limits beyond the core
 * are explicitly feature-gated in the specs; rows label them so.
 */

const r = (
  op: string,
  complexity: string,
  guarantee: string,
  note: string,
): GpuPlatformTableRow => ({ op, complexity, guarantee, note })

const SOURCES = [
  'W3C WebGPU specification (official, Candidate Recommendation track)',
  'W3C WebGPU Shading Language (WGSL) specification (official)',
]

function t(
  family: string,
  support: GpuPlatformSupport,
  entry: Omit<GpuPlatformReferenceTable['entry'], 'platform'>,
): GpuPlatformReferenceTable {
  return {
    family,
    platform: 'webgpu',
    support,
    relatedUnits:
      GPU_PLATFORM_FAMILIES.find((f) => f.id === family)?.relatedUnits ?? [],
    guaranteeLegend: GPU_PLATFORM_GUARANTEE_LEGEND,
    entry: { ...entry, platform: 'WebGPU' },
  }
}

export const WEBGPU_TABLES: Record<string, GpuPlatformReferenceTable> = {
  'device-queue-setup': t('device-queue-setup', 'supported', {
    facility: 'navigator.gpu → GPUAdapter → GPUDevice with single GPUQueue',
    imports: ['const adapter = await navigator.gpu.requestAdapter()', 'const device = await adapter.requestDevice({ requiredFeatures, requiredLimits })'],
    versions: 'W3C Candidate Recommendation track; secure context required. Features/limits negotiated at device creation.',
    constructions: [
      r('navigator.gpu.requestAdapter(options)', 'async', 'documented', 'May return null; powerPreference is a hint, not a guarantee.'),
      r('adapter.requestDevice({requiredFeatures, requiredLimits})', 'async', 'documented', 'Fails if features/limits unavailable; device exposes features/limits actually granted.'),
      r('device.queue', 'single queue', 'documented', 'One queue per device in core WebGPU; no stream multiplicity.'),
    ],
    operations: [
      r('device.pushErrorScope / popErrorScope', 'validation', 'documented', 'Scoped validation/out-of-memory error capture instead of exceptions.'),
      r('device.lost (promise)', 'async signal', 'documented', 'Device loss must be handled; resources become invalid.'),
      r('queue.onSubmittedWorkDone()', 'async fence', 'documented', 'Resolves when submitted work completes.'),
    ],
    internals: [
      r('Three timelines (content/device/queue)', 'spec model', 'documented', 'Async semantics are specified; do not assume synchronous completion.'),
      r('Adapter identity', 'privacy-limited', 'not-guaranteed', 'Adapter info is deliberately coarse; no portable GPU model string.'),
    ],
    orderSemantics: 'Single queue: submissions execute in order; dependencies are implicit by submission order.',
    pitfalls: [
      'Assuming requestAdapter never returns null or WebGPU exists in every browser/context.',
      'Requesting features without checking adapter.features first.',
      'Ignoring device.lost.',
    ],
    idiom: 'Feature-detect, request only needed features/limits, error scopes in development, handle device loss.',
    sources: SOURCES,
  }),
  'kernel-launch-dispatch': t('kernel-launch-dispatch', 'supported', {
    facility: 'WGSL @compute entry points + GPUComputePipeline + dispatchWorkgroups',
    imports: ['@compute @workgroup_size(256) fn main(@builtin(global_invocation_id) id: vec3u) {}'],
    versions: 'Workgroup size is a shader/pipeline property; limits in device.limits (maxComputeWorkgroupSizeX etc.).',
    constructions: [
      r('device.createShaderModule({code})', 'compile', 'documented', 'WGSL source compiled; compilation errors via getCompilationInfo.'),
      r('device.createComputePipeline({layout, compute:{module, entryPoint}})', 'pipeline', 'documented', 'Bind-group layout + entry point; async variant avoids jank.'),
      r('device.createBindGroup({layout, entries})', 'bindings', 'documented', 'Buffers/textures bound by @group/@binding matching WGSL.'),
    ],
    operations: [
      r('pass.dispatchWorkgroups(x, y, z)', 'async dispatch', 'documented', 'Grid of workgroups; kernel guards tail invocations.'),
      r('pass.dispatchWorkgroupsIndirect(buffer, offset)', 'GPU-driven', 'documented', 'Grid dimensions from a buffer.'),
      r('@builtin(global_invocation_id / local_invocation_id / workgroup_id)', 'built-ins', 'documented', 'Indices without manual block arithmetic.'),
    ],
    internals: [
      r('Subgroup width', 'not exposed in core', 'not-guaranteed', 'Core WGSL does not guarantee lane-group width; subgroups are feature-gated.'),
      r('Workgroup scheduling', 'any order', 'documented', 'Workgroups independent; no grid-wide barrier.'),
    ],
    orderSemantics: 'Command buffers submit to the single queue in order; passes order within a buffer.',
    pitfalls: [
      'Exceeding device.limits workgroup/invocation maxima: validation error.',
      'Missing tail guard.',
      'Assuming subgroup width 32 (or any width) in core WGSL.',
    ],
    idiom: 'Size workgroups from device.limits, guard tails, create pipelines async, validate with error scopes.',
    sources: SOURCES,
  }),
  'memory-allocation-transfers': t('memory-allocation-transfers', 'supported', {
    facility: 'GPUBuffer with usage flags; queue.writeBuffer; staging buffers + mapAsync',
    imports: ['const buf = device.createBuffer({size, usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST})'],
    versions: 'Usage flags are mandatory and checked; mapped-at-creation is the initialization path.',
    constructions: [
      r('createBuffer({size, usage, mappedAtCreation})', 'allocation', 'documented', 'Usage must declare every later use (STORAGE/COPY_SRC/COPY_DST/MAP_*).'),
      r('createBuffer MAP_READ|COPY_DST staging', 'readback', 'documented', 'Readback goes through a mappable staging buffer, never direct storage mapping.'),
    ],
    operations: [
      r('queue.writeBuffer(buf, offset, data)', 'upload', 'documented', 'Convenience upload ordered on the queue timeline.'),
      r('encoder.copyBufferToBuffer(src, dst)', 'GPU copy', 'documented', 'Recorded copy in a command buffer.'),
      r('buffer.mapAsync(GPUMapMode.READ) → getMappedRange → unmap', 'async map', 'documented', 'Mapping is async and exclusive; unmap before GPU reuse.'),
    ],
    internals: [
      r('Buffer initialization', 'zero-initialized', 'documented', 'New buffers read as zero; no uninitialized-memory garbage by spec.'),
      r('Alignment rules', 'specified', 'documented', 'Copy offsets/sizes and uniform/storage alignment are spec constants to obey.'),
    ],
    orderSemantics: 'Writes/copies/dispatches order by queue submission; mapping waits for prior queue work on that buffer.',
    pitfalls: [
      'Missing usage flag: validation error at use site, not creation.',
      'Mapping a buffer still in use, or using it while mapped.',
      'Readback every frame through mapAsync stalling the pipeline.',
    ],
    idiom: 'Storage buffers GPU-resident, writeBuffer for small uploads, staging ring for readback, respect alignment.',
    sources: SOURCES,
  }),
  synchronization: t('synchronization', 'supported', {
    facility: 'workgroupBarrier/storageBarrier/textureBarrier in WGSL; queue order; onSubmittedWorkDone',
    imports: ['workgroupBarrier();', 'storageBarrier();'],
    versions: 'Uniformity analysis is mandatory: barriers must be in uniform control flow (spec-checked).',
    constructions: [
      r('queue.onSubmittedWorkDone()', 'host fence', 'documented', 'Promise fence for all previously submitted work.'),
    ],
    operations: [
      r('workgroupBarrier()', 'workgroup barrier', 'documented', 'Orders workgroup-storage accesses + execution within the workgroup.'),
      r('storageBarrier()', 'storage barrier', 'documented', 'Orders storage-buffer accesses within the workgroup scope of the barrier.'),
      r('textureBarrier()', 'texture barrier', 'documented', 'Orders texture accesses for storage textures.'),
      r('workgroupUniformLoad(ptr)', 'uniform load', 'documented', 'Load a workgroup value uniformly with barrier semantics.'),
    ],
    internals: [
      r('Uniformity requirements', 'statically analyzed', 'documented', 'Barrier in non-uniform control flow is a shader-creation error, not UB.'),
      r('Data races', 'defined behavior', 'documented', 'WGSL defines race outcomes (no UB); results are still not meaningful without synchronization.'),
    ],
    orderSemantics: 'Queue order between submissions; barriers order within a workgroup; no grid-wide barrier.',
    pitfalls: [
      'Barrier inside data-dependent branch: uniformity error.',
      'Expecting storageBarrier to synchronize across workgroups — it does not.',
      'Treating defined race behavior as correct results.',
    ],
    idiom: 'Uniform barriers for workgroup phases; separate dispatches for grid-wide phases; queue order for the rest.',
    sources: SOURCES,
  }),
  'workgroup-memory': t('workgroup-memory', 'supported', {
    facility: 'var<workgroup> storage in WGSL, zero-initialized, size-limited',
    imports: ['var<workgroup> tile: array<f32, 256>;'],
    versions: 'Limit: device.limits.maxComputeWorkgroupStorageSize (16 KB core guarantee class).',
    constructions: [
      r('var<workgroup> x: array<T, N>', 'static size', 'documented', 'Compile-time size; zero-initialized per workgroup by spec.'),
      r('override-sized workgroup arrays', 'pipeline constant', 'documented', 'Size via pipeline-overridable constants where the spec allows.'),
    ],
    operations: [
      r('Cooperative load + workgroupBarrier()', 'phase pattern', 'documented', 'Load → barrier → compute → barrier → next tile.'),
      r('Atomic workgroup counters', 'on-chip RMW', 'documented', 'atomic<u32> in workgroup storage for privatized histograms.'),
    ],
    internals: [
      r('Bank geometry', 'not specified', 'not-guaranteed', 'No bank model in the spec; padding is an implementation-note optimization only.'),
      r('Zero initialization', 'guaranteed', 'documented', 'Unlike CUDA/HIP shared memory, workgroup storage starts zeroed.'),
    ],
    orderSemantics: 'Visible within the workgroup for the dispatch; barrier between write/read phases.',
    pitfalls: [
      'Exceeding maxComputeWorkgroupStorageSize: pipeline creation fails.',
      'Assuming bank-conflict geometry from another platform.',
      'Missing barrier before tile overwrite.',
    ],
    idiom: 'Size tiles from device.limits, rely on zero-init where useful, barrier phases explicitly, measure padding.',
    sources: SOURCES,
  }),
  atomics: t('atomics', 'supported', {
    facility: 'WGSL atomic<u32>/atomic<i32> in storage (read_write) or workgroup storage',
    imports: ['@group(0) @binding(0) var<storage, read_write> counter: atomic<u32>;'],
    versions: 'Core atomics are integer-only; float atomics are not core WGSL.',
    constructions: [
      r('atomic<u32> in var<storage, read_write>', 'global atomic', 'documented', 'Only storage read_write or workgroup variables may be atomic.'),
      r('atomic<u32> in var<workgroup>', 'on-chip atomic', 'documented', 'Privatization target; zero-initialized.'),
    ],
    operations: [
      r('atomicAdd / atomicSub / atomicMin / atomicMax', 'RMW', 'documented', 'Return old value; same-address updates serialize.'),
      r('atomicCompareExchangeWeak', 'CAS', 'documented', 'Returns {old_value, exchanged}; weak form may fail spuriously.'),
      r('atomicLoad / atomicStore', 'ordered access', 'documented', 'Atomic access without RMW.'),
    ],
    internals: [
      r('No float atomics in core', 'absent', 'documented', 'Use CAS loops on bitcast u32 or fixed-point accumulation.'),
      r('Contention', 'same-address serialization', 'documented', 'Hot counters serialize; privatize per workgroup.'),
    ],
    orderSemantics: 'Atomics on one location are mutually ordered; they do not by themselves order other accesses (barriers for that).',
    pitfalls: [
      'Expecting atomicAdd on f32.',
      'Global atomic histogram under skew.',
      'Atomics in read-only storage binding: validation error.',
    ],
    idiom: 'Workgroup-privatized integer atomics, merge once; fixed-point or CAS for float accumulation.',
    sources: SOURCES,
  }),
  'matrix-tensor-ops': t('matrix-tensor-ops', 'partial', {
    facility: 'No core matrix-multiply-accumulate API; f16 and subgroups are feature-gated extensions',
    imports: ['enable f16; // only with shader-f16 feature', '// subgroups: feature-gated, check adapter.features'],
    versions: 'Core WGSL: f32 math, no tensor-core surface. shader-f16/subgroups require requiredFeatures.',
    constructions: [
      r('enable f16 (shader-f16 feature)', 'half precision', 'documented', 'Feature-gated; must be requested at device creation and enabled in WGSL.'),
      r('Subgroup operations (feature-gated)', 'lane-group ops', 'documented', 'Ballot/reduction/shuffle where the subgroups feature is granted; width still not a portable constant.'),
    ],
    operations: [
      r('Tiled GEMM from f32/f16 FMA', 'software MMA', 'documented', 'Matrix units are not exposed; performance is scalar/vector FMA + workgroup tiling.'),
      r('dot() / outerProduct built-ins', 'vector math', 'documented', 'Vector dot products, not matrix-fragment MMA.'),
    ],
    internals: [
      r('Tensor-core access', 'absent in core', 'documented', 'A WebGPU GEMM cannot assume matrix-unit throughput; roofline peak is the FMA peak.'),
      r('Backend lowering', 'implementation-specific', 'not-guaranteed', 'Whether a backend maps patterns to matrix hardware is not a spec promise.'),
    ],
    orderSemantics: 'Ordinary compute dispatch semantics; no collective MMA convergence requirement in core.',
    pitfalls: [
      'Sizing a WebGPU GEMM against tensor-core TFLOPS from a native platform.',
      'Using f16/subgroups without feature negotiation and fallback.',
    ],
    idiom: 'Workgroup-tiled FMA GEMM, f16 where granted with f32 fallback, roofline against FMA peak.',
    sources: SOURCES,
  }),
  'profiling-debugging': t('profiling-debugging', 'partial', {
    facility: 'Timestamp queries (feature-gated), error scopes, browser GPU tooling',
    imports: ["requiredFeatures: ['timestamp-query']"],
    versions: 'timestamp-query is an optional feature; precision/availability vary by implementation.',
    constructions: [
      r('createQuerySet({type: timestamp})', 'GPU timestamps', 'documented', 'Feature-gated; resolve into a buffer and read back via staging.'),
      r('pushErrorScope(validation) in development', 'validation', 'documented', 'Catch validation errors with messages instead of silent invalid objects.'),
    ],
    operations: [
      r('pass.writeTimestamp(querySet, index) / timestampWrites', 'timing', 'documented', 'Per-pass GPU timing where the feature is granted.'),
      r('getCompilationInfo() on shader modules', 'diagnostics', 'documented', 'WGSL compile messages with locations.'),
      r('Debug labels (label fields)', 'annotation', 'documented', 'Name objects/passes for browser GPU inspectors.'),
    ],
    internals: [
      r('Per-kernel counters (occupancy/bandwidth)', 'not in spec', 'not-guaranteed', 'No portable counter API; browser tooling varies and is not a spec surface.'),
      r('Timestamp precision', 'implementation-defined', 'not-guaranteed', 'Quantization/coarsening for privacy is allowed; treat small deltas as noise.'),
    ],
    orderSemantics: 'Timestamps order on the queue timeline; readback is async via staging buffers.',
    pitfalls: [
      'Assuming timestamp-query exists everywhere.',
      'Profiling only wall-clock around async submission.',
      'Shipping without error-scope checks during development.',
    ],
    idiom: 'Labels + error scopes always; timestamp queries where granted; browser GPU inspector for the timeline.',
    sources: SOURCES,
  }),
  'multi-device-collectives': t('multi-device-collectives', 'not-supported', {
    facility: 'Single adapter/device/queue model; no multi-device or collective API in core WebGPU',
    imports: ['// No multi-device API: one GPUDevice per requestDevice()'],
    versions: 'Core spec scope: one device. Multiple devices from multiple adapters are independent, uncoordinated contexts.',
    constructions: [
      r('requestAdapter + requestDevice (one device)', 'single device', 'documented', 'The programming model is one device with one queue.'),
    ],
    operations: [
      r('Collectives (all-reduce etc.)', 'absent', 'documented', 'No collective operations, communicators, or peer access in the spec.'),
      r('Cross-device transfer', 'via host only', 'documented', 'Data moves device→host staging→other device; no peer DMA surface.'),
    ],
    internals: [
      r('Multi-GPU topology', 'not exposed', 'not-guaranteed', 'No topology, interconnect, or peer-bandwidth information in the API.'),
    ],
    orderSemantics: 'Independent devices have independent queues; host promises are the only coordination.',
    pitfalls: [
      'Designing a WebGPU training system around collectives that do not exist.',
      'Assuming two adapters means two usable coordinated GPUs.',
    ],
    idiom: 'Single-device design; scale out at the application level (workers/host) if needed, with explicit host transfers.',
    sources: SOURCES,
  }),
}
