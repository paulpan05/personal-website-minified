import {
  GPU_PLATFORM_FAMILIES,
  GPU_PLATFORM_GUARANTEE_LEGEND,
  type GpuPlatformReferenceTable,
  type GpuPlatformSupport,
  type GpuPlatformTableRow,
} from '@/lib/study/gpu/platforms'

/**
 * Direct3D track reference tables (DirectML named inside units) (GPU Platforms).
 * Official claims only: Microsoft Direct3D 12 and DirectML
 * documentation. Windows-only track, labeled as such. Two distinct
 * surfaces share the track and are never conflated: D3D12 compute
 * (HLSL shaders you write, dispatched on command lists) and
 * DirectML (prebuilt ML operators/graphs compiled and recorded
 * into D3D12 command lists).
 */

const r = (
  op: string,
  complexity: string,
  guarantee: string,
  note: string,
): GpuPlatformTableRow => ({ op, complexity, guarantee, note })

const SOURCES = [
  'Microsoft Direct3D 12 programming guide + reference (official documentation, Windows-only)',
  'Microsoft DirectML documentation (official documentation, Windows-only)',
]

function t(
  family: string,
  support: GpuPlatformSupport,
  entry: Omit<GpuPlatformReferenceTable['entry'], 'platform'>,
): GpuPlatformReferenceTable {
  return {
    family,
    platform: 'directx',
    support,
    relatedUnits:
      GPU_PLATFORM_FAMILIES.find((f) => f.id === family)?.relatedUnits ?? [],
    guaranteeLegend: GPU_PLATFORM_GUARANTEE_LEGEND,
    entry: { ...entry, platform: 'Direct3D' },
  }
}

export const DIRECTX_TABLES: Record<string, GpuPlatformReferenceTable> = {
  'device-queue-setup': t('device-queue-setup', 'supported', {
    facility: 'Windows-only: DXGI adapter → ID3D12Device + direct/compute/copy command queues; DirectML device wraps the D3D12 device',
    imports: ['#include <d3d12.h> <dxgi1_6.h>', '#include <DirectML.h> // DMLCreateDevice(d3d12Device, ...)'],
    versions: 'Windows-only (DirectX 12 / DirectML ship with Windows). Capability is feature-level + CheckFeatureSupport queries, not a single version number.',
    constructions: [
      r('CreateDXGIFactory + EnumAdapters / EnumAdapterByGpuPreference', 'setup', 'documented', 'Enumerate adapters (including WARP software adapter); pick by description/capabilities, not index assumption.'),
      r('D3D12CreateDevice(adapter, D3D_FEATURE_LEVEL_11_0+)', 'setup', 'documented', 'Fails if the adapter cannot meet the feature level; higher features are queried individually.'),
      r('CreateCommandQueue (DIRECT / COMPUTE / COPY)', 'queues', 'documented', 'Separate queue types map to GPU engines; a compute queue accepts compute+copy work, a copy queue only copies.'),
      r('DMLCreateDevice(d3d12Device, DML_CREATE_DEVICE_FLAG_NONE)', 'DirectML setup', 'documented', 'DirectML is a layer on a D3D12 device (any DirectX 12 GPU); it creates no queues or memory of its own.'),
    ],
    operations: [
      r('ID3D12Device::CheckFeatureSupport(...)', 'capability query', 'documented', 'Shader model, wave lane counts, atomic widths, etc. are queried per device.'),
      r('HRESULT returns + GetDeviceRemovedReason()', 'error model', 'documented', 'Device removal (driver reset/hang) is a terminal state diagnosed via the removed reason and DRED.'),
    ],
    internals: [
      r('Debug layer (D3D12GetDebugInterface)', 'opt-in validation', 'implementation-note', 'Development-time validation layer; not present/enabled in production by default.'),
      r('Same code on non-Windows platforms', 'absent', 'not-guaranteed', 'DirectX/DirectML are Windows APIs; portability layers are third-party and not a Microsoft guarantee.'),
    ],
    orderSemantics: 'Queues execute independently; cross-queue ordering exists only through fences (queue Signal/Wait).',
    pitfalls: [
      'Treating the track as cross-platform — it is Windows-only.',
      'Assuming feature support from the adapter name instead of CheckFeatureSupport.',
      'Conflating DirectML with D3D12 compute: operators vs your own HLSL shaders.',
    ],
    idiom: 'Enumerate adapters, create device at a baseline feature level, query optional features, separate compute/copy queues where concurrency pays.',
    sources: SOURCES,
  }),
  'kernel-launch-dispatch': t('kernel-launch-dispatch', 'supported', {
    facility: 'D3D12 compute: HLSL [numthreads] shaders + compute PSO + Dispatch; DirectML: compiled operators/graphs via RecordDispatch',
    imports: ['[numthreads(256,1,1)] void CSMain(uint3 id : SV_DispatchThreadID) {} // HLSL', 'cmdList->Dispatch(x, y, z); // D3D12  |  recorder->RecordDispatch(cmdList, compiledOp, &bindingTable); // DirectML'],
    versions: 'HLSL shader models 5.1/6.x by queried support (wave intrinsics from SM 6.0). DirectML operator availability is by DirectML feature level.',
    constructions: [
      r('Root signature + descriptor heaps/tables', 'bindings', 'documented', 'Declares CBV/SRV/UAV bindings the shader sees; root constants cover small per-dispatch data.'),
      r('CreateComputePipelineState (DXIL shader bytecode)', 'pipeline', 'documented', 'HLSL compiled offline (DXC) to DXIL; thread-group size is fixed in the shader by [numthreads].'),
      r('IDMLDevice::CreateOperator + CompileOperator / CompileGraph', 'DirectML compile', 'documented', 'DirectML operators/graphs compile to a dispatchable object; the graph form schedules nodes/edges for you.'),
    ],
    operations: [
      r('ID3D12GraphicsCommandList::Dispatch(x, y, z)', 'async dispatch', 'documented', 'Thread groups per dimension; shader guards tail threads. Recorded on a command list, executed on queue submission.'),
      r('ExecuteIndirect (command signature)', 'GPU-driven', 'documented', 'Dispatch arguments read from a GPU buffer (with optional count buffer).'),
      r('IDMLCommandRecorder::RecordDispatch', 'DirectML dispatch', 'documented', 'Records a compiled operator/graph into a D3D12 command list with a binding table; resources must be in UNORDERED_ACCESS state.'),
    ],
    internals: [
      r('Wave (lane-group) size', 'queried range', 'not-guaranteed', 'WaveLaneCountMin/Max are queried; no fixed 32/64 width is guaranteed across vendors.'),
      r('Thread-group scheduling', 'any order', 'documented', 'Thread groups are independent; there is no grid-wide barrier in D3D12 compute.'),
    ],
    orderSemantics: 'Command lists execute in submission order per queue, but adjacent dispatches may overlap on the GPU unless a UAV barrier separates them.',
    pitfalls: [
      'Assuming adjacent dispatches are serialized without a UAV barrier.',
      'Hardcoding wave width 32 (or 64).',
      'Recording DirectML dispatches with resources in the wrong resource state.',
    ],
    idiom: 'Offline DXC compile, PSOs up front, descriptor tables per frame-in-flight; DirectML graphs for ML operator chains, HLSL for custom kernels.',
    sources: SOURCES,
  }),
  'memory-allocation-transfers': t('memory-allocation-transfers', 'supported', {
    facility: 'ID3D12Resource buffers on DEFAULT/UPLOAD/READBACK heaps; DirectML tensors are D3D12 buffers with tensor descriptors',
    imports: ['device->CreateCommittedResource(&heapProps, D3D12_HEAP_FLAG_NONE, &desc, state, ...)', 'cmdList->CopyBufferRegion(dst, 0, src, 0, bytes);'],
    versions: 'Explicit heaps/states are core D3D12. DirectML adds no allocator: tensor, persistent, and temporary resources are D3D12 resources you allocate and bind.',
    constructions: [
      r('CreateCommittedResource (DEFAULT heap)', 'device allocation', 'documented', 'GPU-local resource with its own implicit heap; the compute working set lives here.'),
      r('CreatePlacedResource + CreateHeap', 'suballocation', 'documented', 'Place many resources in one heap at aligned offsets; aliasing barriers govern reuse of overlapping placements.'),
      r('UPLOAD / READBACK heap resources', 'staging', 'documented', 'CPU-mappable staging for upload (write-combined) and readback; copies move data to/from DEFAULT resources.'),
    ],
    operations: [
      r('Map / Unmap (upload & readback resources)', 'host access', 'documented', 'Only UPLOAD/READBACK (and custom-heap) resources map; DEFAULT resources never map.'),
      r('CopyBufferRegion / CopyResource on a copy queue', 'GPU copy', 'documented', 'Recorded transfers; resource states must transition to COPY_SOURCE/COPY_DEST around them.'),
      r('DirectML binding properties (persistent/temporary sizes)', 'DirectML memory', 'documented', 'Compiled operators report required persistent/temporary resource sizes; you allocate and bind them via the binding table.'),
    ],
    internals: [
      r('Residency (MakeResident / Evict, budgets)', 'explicit management', 'documented', 'On discrete GPUs residency is budgeted and queryable; overcommitment pages instead of failing cleanly.'),
      r('Unified memory behavior', 'architecture-specific', 'not-guaranteed', 'Integrated vs discrete memory behavior differs; heap-type performance is not a portable guarantee.'),
    ],
    orderSemantics: 'Copies/dispatches order by queue submission plus resource barriers and fences; mapped writes need the copy recorded after them on the same timeline.',
    pitfalls: [
      'Mapping or CPU-reading a DEFAULT-heap resource.',
      'Forgetting resource-state transitions around copies and dispatches.',
      'Under-allocating DirectML temporary/persistent resources.',
    ],
    idiom: 'DEFAULT-heap working set, upload/readback staging rings, placed resources for many small buffers, fence-gated reuse.',
    sources: SOURCES,
  }),
  synchronization: t('synchronization', 'supported', {
    facility: 'ID3D12Fence (queue Signal/Wait, host events); resource barriers (transition/UAV/aliasing); HLSL group barriers',
    imports: ['queue->Signal(fence, value); queue->Wait(fence, value);', 'cmdList->ResourceBarrier(1, &uavBarrier); // D3D12_RESOURCE_BARRIER_TYPE_UAV'],
    versions: 'Fences/barriers are core D3D12. Enhanced barriers are a newer feature-level surface; the classic barrier API remains the baseline.',
    constructions: [
      r('CreateFence(initialValue, flags)', 'sync object', 'documented', 'A monotonic UINT64 counter shared by queues and the host; shared fences cross processes/adapters.'),
      r('Fence event (SetEventOnCompletion)', 'host wait', 'documented', 'Host blocks on an OS event until the fence reaches a value.'),
    ],
    operations: [
      r('Queue Signal / Wait(fence, value)', 'queue sync', 'documented', 'Signal enqueues a fence update after prior queue work; Wait stalls that queue (not the CPU) until the value is reached.'),
      r('ResourceBarrier: transition / UAV / aliasing', 'in-stream barrier', 'documented', 'Transitions change resource state; UAV barriers order dependent dispatches (incl. DirectML RecordDispatch chains).'),
      r('GroupMemoryBarrierWithGroupSync() (HLSL)', 'thread-group barrier', 'documented', 'Orders groupshared accesses and execution within the thread group; must be in uniform control flow.'),
    ],
    internals: [
      r('Adjacent dispatch overlap', 'allowed', 'documented', 'Without a UAV barrier, dependent dispatches on one command list may execute in parallel — the classic D3D12 race.'),
      r('Implicit cross-queue ordering', 'absent', 'not-guaranteed', 'Direct/compute/copy queues have no implicit ordering; fences declare every dependency.'),
    ],
    orderSemantics: 'Fences between queues and to the host, barriers inside a command list, group barriers inside a thread group — all explicit.',
    pitfalls: [
      'Missing UAV barrier between dependent dispatches (or DirectML operators).',
      'CPU-waiting on fences in the hot path instead of queue Waits/frames-in-flight.',
      'Barrier in non-uniform HLSL control flow.',
    ],
    idiom: 'Monotonic fence values per submission, UAV barriers only where data actually flows, 2–3 frames in flight.',
    sources: SOURCES,
  }),
  'workgroup-memory': t('workgroup-memory', 'supported', {
    facility: 'groupshared variables in HLSL compute shaders, sized at shader compile time',
    imports: ['groupshared float tile[256];', 'GroupMemoryBarrierWithGroupSync();'],
    versions: 'Core D3D12 compute (HLSL). Documented capacity: 32 KB of groupshared memory per thread group; thread-group size max 1024 threads.',
    constructions: [
      r('groupshared T tile[N] (compile-time size)', 'static size', 'documented', 'Fixed in the shader; no per-dispatch dynamic sizing. Total groupshared is capped (32 KB documented limit).'),
      r('[numthreads(x,y,z)] thread-group shape', 'group size', 'documented', 'Product of dimensions ≤ 1024; occupancy trades groupshared against threads per group.'),
    ],
    operations: [
      r('Cooperative load + GroupMemoryBarrierWithGroupSync phases', 'phase pattern', 'documented', 'Load tile → barrier → compute → barrier → next tile.'),
      r('InterlockedAdd on groupshared counters', 'on-chip RMW', 'documented', 'Privatized histograms/reductions in groupshared memory.'),
    ],
    internals: [
      r('Initial contents', 'undefined', 'not-guaranteed', 'groupshared memory is not zero-initialized; write before read.'),
      r('Bank geometry', 'not specified', 'not-guaranteed', 'No bank model in HLSL/D3D12 documentation; padding gains are per-vendor measurements.'),
    ],
    orderSemantics: 'Visible within the thread group for the dispatch; group barrier between write and read phases.',
    pitfalls: [
      'Exceeding the 32 KB groupshared budget: shader compile/PSO failure.',
      'Reading groupshared before writing it.',
      'Missing group barrier before tile overwrite.',
    ],
    idiom: 'Tile to the documented groupshared budget, barrier phases explicitly, privatize atomics, measure padding per vendor.',
    sources: SOURCES,
  }),
  atomics: t('atomics', 'supported', {
    facility: 'HLSL Interlocked* intrinsics on UAVs and groupshared; wave intrinsics (SM 6.0+) for lane-group reductions',
    imports: ['InterlockedAdd(counter[0], 1u, oldValue);', 'WaveActiveSum(value); // SM 6.0+'],
    versions: '32-bit integer Interlocked* is baseline. 64-bit atomics and float InterlockedAdd are shader-model/feature gated (SM 6.6 class) — query CheckFeatureSupport.',
    constructions: [
      r('RWStructuredBuffer / RWByteAddressBuffer UAV atomics', 'global atomic', 'documented', 'Atomics target UAV resources (or groupshared); plain SRV/CBV storage cannot be atomic.'),
      r('groupshared atomic counters', 'on-chip atomic', 'documented', 'Privatization target; merge to global once per thread group.'),
    ],
    operations: [
      r('InterlockedAdd/Min/Max/And/Or/Xor/Exchange/CompareExchange', 'RMW', 'documented', 'Optional original-value output; same-address updates serialize.'),
      r('WaveActiveSum / WavePrefixSum / WaveReadLaneAt (SM 6.0)', 'wave ops', 'documented', 'Lane-group reductions/shuffles where SM 6.0+ is supported; wave width itself is queried, not fixed.'),
      r('64-bit / float atomics (feature-gated)', 'wider RMW', 'documented', 'Only where the shader model and feature support say so — never assumed from D3D12 alone.'),
    ],
    internals: [
      r('Memory ordering of Interlocked*', 'no fence implied', 'documented', 'Atomics do not order other accesses; DeviceMemoryBarrier/UAV barriers provide ordering.'),
      r('Contention', 'same-address serialization', 'documented', 'Hot global counters serialize; privatize per thread group/wave.'),
    ],
    orderSemantics: 'Same-location atomics are mutually ordered; visibility of other data needs barriers/fences.',
    pitfalls: [
      'Assuming 64-bit or float atomics on baseline hardware.',
      'Global atomic histogram under skew.',
      'Treating an atomic flag as a memory fence for payload data.',
    ],
    idiom: 'groupshared/wave-privatized integer atomics, one global merge; feature-check wider atomics, CAS loops as fallback.',
    sources: SOURCES,
  }),
  'matrix-tensor-ops': t('matrix-tensor-ops', 'partial', {
    facility: 'Matrix work via DirectML operators (GEMM/convolution graphs); no portable cooperative-matrix intrinsic in baseline HLSL compute',
    imports: ['DML_GEMM_OPERATOR_DESC + CompileOperator / CompileGraph // DirectML', 'dot4add_i8packed(...) // HLSL SM 6.4 packed-int8 dot product'],
    versions: 'DirectML operator/tensor support is by DirectML feature level. Whether an operator uses dedicated AI/matrix cores is implementation choice, not an API promise.',
    constructions: [
      r('DML_OPERATOR_GEMM descriptor + CompileOperator', 'DirectML GEMM', 'documented', 'Alpha/Beta/transpose/fused-activation GEMM over 4D (later feature levels: 2–4D) tensors; compiled once, dispatched many times.'),
      r('DirectML graph of operators (CompileGraph)', 'operator graph', 'documented', 'Nodes/edges compiled together; DirectML schedules and may fuse operators internally.'),
      r('HLSL packed dot products (SM 6.4 ML intrinsics)', 'shader MMA-adjacent', 'documented', 'dot4add_i8packed/dot2add for quantized inference in your own shader where SM 6.4 is supported.'),
    ],
    operations: [
      r('RecordDispatch of compiled GEMM/graph', 'dispatch', 'documented', 'Recorded into a D3D12 command list with binding table; UAV barriers between dependent operators.'),
      r('Tiled GEMM from HLSL FMA (fallback)', 'software MMA', 'documented', 'Custom-kernel path; roofline peak is the FMA peak unless a DirectML operator takes the matrix path.'),
    ],
    internals: [
      r('Tensor/AI-core execution of DirectML ops', 'implementation choice', 'not-guaranteed', 'DirectML may run on AI-acceleration cores if present or on shader cores; the API does not promise which, or a TFLOPS figure.'),
      r('Cooperative-matrix fragment API in HLSL', 'not baseline', 'not-guaranteed', 'Baseline HLSL compute has no portable subgroup matrix-fragment type; do not design a D3D12 GEMM around one.'),
    ],
    orderSemantics: 'D3D12 command-list semantics: UAV barriers between dependent DirectML dispatches, fences to other queues/host.',
    pitfalls: [
      'Expecting a CUDA-style WMMA/cooperative-matrix intrinsic in HLSL.',
      'Assuming DirectML GEMM always hits matrix hardware at peak TFLOPS.',
      'Ignoring DirectML feature levels for tensor shapes/data types.',
    ],
    idiom: 'DirectML GEMM/graph for ML-shaped matrix work, HLSL tiled FMA (or packed dot) for custom kernels, measure which path actually runs.',
    sources: SOURCES,
  }),
  'profiling-debugging': t('profiling-debugging', 'partial', {
    facility: 'PIX (Microsoft GPU capture/timing tool) + D3D12 debug layer/GPU-based validation/DRED; timestamp queries in-API',
    imports: ['D3D12GetDebugInterface -> EnableDebugLayer() // development only', 'ID3D12QueryHeap (D3D12_QUERY_TYPE_TIMESTAMP) + ResolveQueryData'],
    versions: 'Windows-only tooling. PIX is a separate Microsoft tool, not an API guarantee; counters are vendor/PIX surfaces.',
    constructions: [
      r('Debug layer + GPU-based validation', 'validation', 'implementation-note', 'Development-time layer catching API/resource errors; significant overhead, off in production.'),
      r('CreateQueryHeap (TIMESTAMP) + readback buffer', 'GPU timestamps', 'documented', 'EndQuery timestamps resolved into a readback buffer; queue timestamp frequency is queried.'),
    ],
    operations: [
      r('EndQuery(timestamp) + ResolveQueryData', 'timing', 'documented', 'Per-dispatch GPU timing on the queue timeline.'),
      r('PIX GPU/Timing captures + PIX events', 'profiler', 'implementation-note', 'Microsoft\u2019s D3D12 profiler: captures, per-dispatch timings, counters where the vendor exposes them.'),
      r('DRED (device-removed extended data)', 'crash diagnosis', 'documented', 'Auto-breadcrumbs and page-fault data after device removal, enabled via debug settings.'),
    ],
    internals: [
      r('Portable hardware counters via API', 'limited', 'not-guaranteed', 'Counter availability is vendor/driver-specific; PIX surfaces what exists, the API promises little.'),
      r('DirectML internal scheduling visibility', 'opaque', 'not-guaranteed', 'Compiled operator/graph internals are not an inspectable kernel list; profile at dispatch granularity.'),
    ],
    orderSemantics: 'Timestamps order on the queue timeline; readback after the fence for that submission.',
    pitfalls: [
      'Shipping with the debug layer/GPU validation enabled.',
      'Profiling wall-clock around ExecuteCommandLists instead of GPU timestamps.',
      'Expecting per-kernel counters inside a DirectML graph.',
    ],
    idiom: 'Debug layer + GBV in development, PIX captures for the timeline, timestamp queries for in-app pass timing, DRED on device removal.',
    sources: SOURCES,
  }),
  'multi-device-collectives': t('multi-device-collectives', 'partial', {
    facility: 'Multiple DXGI adapters/devices, linked-adapter node masks, shared resources/fences; no collective library in DirectX/DirectML',
    imports: ['EnumAdapters -> one ID3D12Device per adapter', 'CreateSharedHandle / OpenSharedHandle (resources + fences)'],
    versions: 'Windows-only. Multi-adapter is core D3D12; collectives (all-reduce etc.) are not part of DirectX or DirectML at any feature level.',
    constructions: [
      r('One device + queues per adapter', 'multi-device', 'documented', 'Independent devices; each has its own resources, queues, and fences.'),
      r('Linked adapter (LDA) node mask', 'linked devices', 'documented', 'Identical linked GPUs appear as one device with node bits; resources/queues are created per node mask.'),
    ],
    operations: [
      r('Shared resources + shared fences across devices', 'peer sharing', 'documented', 'Cross-adapter sharing via shared handles; synchronization is shared-fence Signal/Wait.'),
      r('Cross-adapter copies', 'transfer', 'documented', 'Data moves through shared resources (possibly via system memory); no peer-DMA guarantee.'),
      r('Collectives (all-reduce etc.)', 'absent', 'documented', 'No communicators or collective operations; build them from copies/fences or use a library above DirectX.'),
    ],
    internals: [
      r('Interconnect topology/bandwidth', 'not exposed', 'not-guaranteed', 'No NVLink-class topology or bandwidth information in the API.'),
      r('DirectML across adapters', 'per-device', 'documented', 'A DirectML device binds to one D3D12 device; multi-GPU ML is application-level sharding.'),
    ],
    orderSemantics: 'Per-device queues order independently; cross-device ordering is shared fences plus host coordination.',
    pitfalls: [
      'Designing around NCCL-style collectives DirectX does not provide.',
      'Assuming shared-resource access is zero-copy peer DMA.',
      'Assuming linked-adapter mode exists on arbitrary multi-GPU systems.',
    ],
    idiom: 'Single-adapter design by default; explicit sharding with shared fences/resources where multi-GPU pays, collectives built above the API.',
    sources: SOURCES,
  }),
}
