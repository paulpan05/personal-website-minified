import {
  GPU_PLATFORM_FAMILIES,
  GPU_PLATFORM_GUARANTEE_LEGEND,
  type GpuPlatformReferenceTable,
  type GpuPlatformSupport,
  type GpuPlatformTableRow,
} from '@/lib/study/gpu/platforms'

/**
 * HIP track reference tables (ROCm named inside units) (GPU Platforms). Official-docs
 * claims only: AMD HIP documentation (C++ language extensions,
 * runtime API), ROCm documentation (programming guide, rocprofv3),
 * and RCCL documentation for collectives. Wavefront width and
 * feature support are architecture-dependent (gfx targets).
 */

const r = (
  op: string,
  complexity: string,
  guarantee: string,
  note: string,
): GpuPlatformTableRow => ({ op, complexity, guarantee, note })

const SOURCES = [
  'AMD HIP documentation — HIP C++ language extensions (official)',
  'AMD ROCm documentation — GPU programming on ROCm (official)',
]

function t(
  family: string,
  support: GpuPlatformSupport,
  entry: Omit<GpuPlatformReferenceTable['entry'], 'platform'>,
): GpuPlatformReferenceTable {
  return {
    family,
    platform: 'hip',
    support,
    relatedUnits:
      GPU_PLATFORM_FAMILIES.find((f) => f.id === family)?.relatedUnits ?? [],
    guaranteeLegend: GPU_PLATFORM_GUARANTEE_LEGEND,
    entry: { ...entry, platform: 'HIP' },
  }
}

export const HIP_TABLES: Record<string, GpuPlatformReferenceTable> = {
  'device-queue-setup': t('device-queue-setup', 'supported', {
    facility: 'HIP runtime API (CUDA-like) + hipStream_t streams on ROCm',
    imports: ['#include <hip/hip_runtime.h>'],
    versions: 'ROCm release-dependent; compile with hipcc --offload-arch=<gfx target>.',
    constructions: [
      r('hipGetDeviceCount / hipSetDevice(i)', 'O(1)', 'documented', 'Enumerate/select device; per-device context like CUDA.'),
      r('hipStreamCreate(&s) / hipStreamCreateWithFlags', 'O(1)', 'documented', 'Non-blocking flag opts out of default-stream synchronization.'),
      r('hipGetDeviceProperties / hipDeviceGetAttribute', 'O(1)', 'documented', 'Query warpSize (32 or 64 by architecture), shared/block, threads/block.'),
    ],
    operations: [
      r('hipGetLastError()', 'O(1)', 'documented', 'Launch-configuration errors; async errors at synchronization. Check every call.'),
      r('hipDeviceSynchronize()', 'blocks host', 'documented', 'Drains all work on the current device.'),
      r('hipStreamSynchronize(s) / hipStreamQuery(s)', 'blocks / poll', 'documented', 'Per-stream completion.'),
    ],
    internals: [
      r('Default (null) stream', 'synchronizing', 'documented', 'Legacy default stream synchronizes with blocking streams, CUDA-like.'),
      r('Wavefront width', '32 or 64', 'documented', 'Architecture-dependent (RDNA 32, CDNA 64 class); query warpSize, never hardcode.'),
    ],
    orderSemantics: 'In-order within a stream; across streams overlap subject to dependencies/resources.',
    pitfalls: [
      'Hardcoding warpSize=32 from CUDA habits on 64-wide wavefronts.',
      'Unchecked HIP return codes (hipSuccess discipline).',
      'Assuming CUDA source compiles unchanged: HIPIFY is a starting point, not a guarantee.',
    ],
    idiom: 'HIP_CHECK every call, query properties including warpSize, explicit non-blocking streams reused.',
    sources: SOURCES,
  }),
  'kernel-launch-dispatch': t('kernel-launch-dispatch', 'supported', {
    facility: '__global__ kernels, <<<grid, block, sharedMem, stream>>> or hipLaunchKernelGGL',
    imports: ['#include <hip/hip_runtime.h>', '__global__ void kernel(...) { /* device code */ }'],
    versions: 'No dynamic parallelism in HIP (documented difference from CUDA).',
    constructions: [
      r('kernel<<<grid, block, dynShared, stream>>>(args)', 'async submission', 'documented', 'CUDA-style launch syntax supported by hipcc.'),
      r('hipLaunchKernelGGL(kernel, grid, block, dynShared, stream, args...)', 'async submission', 'documented', 'Standard-C++ launch form; first five parameters are the configuration.'),
      r('hipFuncSetAttribute / occupancy API (hipOccupancyMaxActiveBlocksPerMultiprocessor)', 'query', 'documented', 'Occupancy calculation against queried limits.'),
    ],
    operations: [
      r('Bounds guard if (i < n)', 'per thread', 'documented', 'Tail block predicated off manually.'),
      r('blockIdx/threadIdx/blockDim/gridDim built-ins', 'indices', 'documented', 'Same indexing model as CUDA.'),
      r('Cooperative groups grid sync', 'grid barrier', 'documented', 'Opt-in cooperative launch where supported; not the base model.'),
    ],
    internals: [
      r('Wavefront execution', '32/64 lanes lockstep', 'documented', 'Divergence serializes within a wavefront; width by architecture.'),
      r('Block scheduling', 'any order', 'documented', 'Blocks independent; no ordering guarantee.'),
    ],
    orderSemantics: 'Stream order for launches; async w.r.t. host.',
    pitfalls: [
      'Dynamic parallelism assumptions from CUDA code.',
      'Block sizes tuned for 32-wide warps on 64-wide wavefronts (half-empty wavefronts).',
      'Missing tail guard.',
    ],
    idiom: 'Size blocks in queried warpSize multiples, guard tails, verify occupancy with the occupancy API + profiler.',
    sources: SOURCES,
  }),
  'memory-allocation-transfers': t('memory-allocation-transfers', 'supported', {
    facility: 'hipMalloc device memory, hipMemcpy, managed memory, pinned host memory',
    imports: ['#include <hip/hip_runtime.h>'],
    versions: 'hipMallocAsync stream-ordered allocation in recent ROCm; check release notes for target version.',
    constructions: [
      r('hipMalloc(&p, bytes) / hipFree(p)', 'allocation', 'documented', 'Device memory, allocation lifetime.'),
      r('hipMallocManaged(&p, bytes)', 'managed', 'documented', 'Page-migrating single pointer where platform supports it.'),
      r('hipHostMalloc (pinned)', 'page-locked', 'documented', 'Required for async copies at full bandwidth; scarce resource.'),
      r('hipMallocAsync(&p, bytes, stream)', 'stream-ordered', 'documented', 'Pool allocation ordered in stream (recent ROCm).'),
    ],
    operations: [
      r('hipMemcpy(dst, src, bytes, hipMemcpyHostToDevice)', 'blocks host', 'documented', 'Synchronous copy with explicit direction.'),
      r('hipMemcpyAsync(..., stream)', 'async if pinned', 'documented', 'Pageable source stages and may serialize.'),
      r('hipMemsetAsync(p, v, bytes, stream)', 'async', 'documented', 'Byte fill ordered in stream.'),
    ],
    internals: [
      r('LDS (local data share)', 'on-chip scratchpad', 'documented', 'Hardware name for shared memory; capacity per CU is architecture-dependent.'),
      r('Infinity Cache / L2 hierarchy', 'architecture', 'implementation-note', 'Cache hierarchy differs CDNA vs RDNA; do not port CUDA cache assumptions blindly.'),
    ],
    orderSemantics: 'Stream-ordered copies/kernels; overlap across streams when pinned and resources allow.',
    pitfalls: [
      'Async copy from pageable memory serializing.',
      'Managed-memory thrashing under alternating access.',
      'Assuming CUDA memory-model details transfer without checking HIP docs.',
    ],
    idiom: 'Allocate once, pin staging, overlap copies on side streams with events.',
    sources: SOURCES,
  }),
  synchronization: t('synchronization', 'supported', {
    facility: '__syncthreads() block barrier, hipEvent_t events, fences',
    imports: ['#include <hip/hip_runtime.h>'],
    versions: '__syncwarp availability/semantics follow HIP documentation for the target ROCm.',
    constructions: [
      r('hipEventCreate / hipEventRecord(e, stream)', 'O(1)', 'documented', 'Stream marker for timing/dependencies.'),
      r('hipStreamWaitEvent(stream, e)', 'O(1)', 'documented', 'Cross-stream dependency without host blocking.'),
    ],
    operations: [
      r('__syncthreads()', 'block barrier', 'documented', 'Uniform reachability required; block-scoped visibility.'),
      r('__threadfence() / __threadfence_block()', 'fence', 'documented', 'Orders accesses at device/block scope.'),
      r('hipEventSynchronize / hipEventElapsedTime', 'blocks / O(1)', 'documented', 'Host wait and GPU timing.'),
    ],
    internals: [
      r('Wavefront convergence', 'width-dependent', 'documented', 'Reconvergence assumptions must respect 32/64-wide wavefronts.'),
      r('Memory scopes', 'block/device/system', 'documented', 'Scoped atomics/fences carry ordering.'),
    ],
    orderSemantics: 'Stream order + events define the DAG; block barrier is block-scoped only.',
    pitfalls: [
      'Divergent __syncthreads().',
      'Warp-synchronous assumptions ported from 32-wide code to 64-wide wavefronts.',
      'hipDeviceSynchronize in the inner loop.',
    ],
    idiom: 'Uniform barriers, events for cross-stream edges, fences for flag protocols.',
    sources: SOURCES,
  }),
  'workgroup-memory': t('workgroup-memory', 'supported', {
    facility: '__shared__ memory backed by LDS (local data share), banked',
    imports: ['__shared__ float tile[32][33];', 'extern __shared__ float dyn[];'],
    versions: 'LDS capacity/banking are architecture-dependent (CDNA vs RDNA); query properties.',
    constructions: [
      r('__shared__ T x[N]', 'static', 'documented', 'Compile-time LDS allocation; occupancy limiter.'),
      r('extern __shared__ T x[] + launch bytes', 'dynamic', 'documented', 'Host-sized at launch.'),
    ],
    operations: [
      r('Cooperative load + __syncthreads()', 'phase pattern', 'documented', 'Load → barrier → compute → barrier → next tile.'),
      r('Padding/swizzling tiles', 'bank management', 'implementation-note', 'Bank geometry differs by architecture; measure, do not assume CUDA geometry.'),
    ],
    internals: [
      r('LDS banks', 'architecture-dependent', 'documented', 'Banked on-chip memory; conflict behavior follows target architecture docs.'),
      r('LDS capacity per CU', 'query', 'documented', 'Occupancy limiter; values differ across gfx targets.'),
    ],
    orderSemantics: 'Block-visible for kernel duration; barrier between phases.',
    pitfalls: [
      'Porting CUDA tile/padding geometry without re-measuring on AMD banks.',
      'Missing second barrier before tile overwrite.',
      'Tile sized to CUDA shared limits exceeding LDS budget.',
    ],
    idiom: 'Query LDS limits, pad/swizzle per measured bank behavior, double-buffer where profitable.',
    sources: SOURCES,
  }),
  atomics: t('atomics', 'supported', {
    facility: 'atomicAdd etc. on global/LDS; scoped atomics via hip::atomic / std::atomic_ref equivalents',
    imports: ['#include <hip/hip_runtime.h>'],
    versions: 'Atomic float/double support is architecture-dependent; check HIP docs per gfx target.',
    constructions: [
      r('atomicAdd(ptr, val) global', 'contended RMW', 'documented', 'Returns old value; same-address serialization.'),
      r('atomicAdd on __shared__ counter', 'LDS RMW', 'documented', 'Privatized histogram counters.'),
    ],
    operations: [
      r('atomicCAS / atomicExch / atomicMin/Max', 'RMW', 'documented', 'Custom atomics via CAS loops.'),
      r('Wavefront-aggregated atomic', 'traffic ÷ lanes', 'implementation-note', 'Ballot + one atomic per wavefront; width-aware.'),
    ],
    internals: [
      r('Contention', 'same-address serialization', 'documented', 'Hot bins collapse throughput under skew.'),
      r('FP atomic order', 'nondeterministic', 'documented', 'No bitwise reproducibility from atomic accumulation.'),
    ],
    orderSemantics: 'Legacy atomics relaxed; ordering other accesses needs fences/scoped atomics.',
    pitfalls: [
      'Global-atomic histogram under skew.',
      'Assuming CUDA atomic feature parity on every gfx target.',
      'Atomics as synchronization without ordering.',
    ],
    idiom: 'Privatize per block/wavefront, merge once; tree reduction for reproducibility.',
    sources: SOURCES,
  }),
  'matrix-tensor-ops': t('matrix-tensor-ops', 'supported', {
    facility: 'Matrix cores via rocWMMA / MFMA intrinsics; hipBLAS/rocBLAS libraries',
    imports: ['#include <rocwmma/rocwmma.hpp>', '#include <hipblas/hipblas.h>'],
    versions: 'MFMA shapes/precisions are CDNA-architecture-specific; RDNA matrix support differs (WMMA).',
    constructions: [
      r('rocwmma::fragment<matrix_a, ...>', 'register fragment', 'documented', 'Warp/wavefront-collective fragment, layout opaque.'),
      r('hipblasGemmEx / rocblas_gemm_ex', 'library GEMM', 'documented', 'Tuned GEMM with precision options.'),
    ],
    operations: [
      r('rocwmma::mma_sync(d, a, b, c)', 'collective MMA', 'documented', 'D=A·B+C by the wavefront; FP32 accumulation for low-precision inputs.'),
      r('FP8/BF16/FP16 MFMA (CDNA)', 'scaled MMA', 'documented', 'Architecture-gated precisions; scaling discipline as concepts unit.'),
    ],
    internals: [
      r('Fragment layout', 'opaque', 'not-guaranteed', 'Do not hand-index fragment elements.'),
      r('Throughput figures', 'per-architecture', 'implementation-note', 'Name architecture + precision + density; no portable TFLOPS.'),
    ],
    orderSemantics: 'MMA is wavefront-collective with convergent execution.',
    pitfalls: [
      'Assuming CDNA MFMA shapes/precisions on RDNA parts.',
      'FP16 accumulation for long dot products.',
      'Odd shapes falling off the matrix path silently.',
    ],
    idiom: 'hipBLAS/rocBLAS by default; rocWMMA for fused kernels on known architectures; profile engagement.',
    sources: SOURCES,
  }),
  'profiling-debugging': t('profiling-debugging', 'supported', {
    facility: 'rocprofv3 (tracing + counters), ROCm Compute Profiler, rocgdb',
    imports: ['rocprofv3 --sys-trace -- ./app', 'rocgdb ./app'],
    versions: 'rocprofv3 is the current profiler (ROCprofiler-SDK); counter sets architecture-dependent.',
    constructions: [
      r('rocprofv3 --runtime-trace / --sys-trace', 'timeline trace', 'documented', 'HIP API, kernel dispatch, memory-copy, RCCL traces.'),
      r('rocprofv3 counter collection', 'per-kernel', 'documented', 'Hardware counters for indicted kernels.'),
      r('rocgdb', 'debugger', 'documented', 'GPU kernel debugging on supported targets.'),
    ],
    operations: [
      r('Kernel trace + copy trace decomposition', 'diagnosis', 'documented', 'Step decomposition: compute vs copies vs gaps vs collectives.'),
      r('ROCTx markers', 'annotation', 'documented', 'Name phases in traces.'),
    ],
    internals: [
      r('Counter semantics', 'architecture-specific', 'not-guaranteed', 'Counter names/meanings vary by gfx target and ROCm release.'),
    ],
    orderSemantics: 'Timeline first (sys-trace), counters second for indicted kernels.',
    pitfalls: [
      'Comparing counters across architectures as identical.',
      'Optimizing kernels while the trace shows copy/idle dominance.',
    ],
    idiom: 'rocprofv3 sys-trace → decompose → counters on hot kernels → rocgdb for correctness.',
    sources: [...SOURCES, 'AMD ROCm documentation — rocprofv3 (ROCprofiler-SDK, official)'],
  }),
  'multi-device-collectives': t('multi-device-collectives', 'supported', {
    facility: 'Multi-GPU HIP + RCCL collectives (NCCL-compatible API names)',
    imports: ['#include <hip/hip_runtime.h>', '#include <rccl/rccl.h>'],
    versions: 'RCCL API mirrors NCCL names (ncclAllReduce etc.); topology via Infinity Fabric/PCIe.',
    constructions: [
      r('hipSetDevice(i) per thread/process', 'context switch', 'documented', 'One current device per host thread.'),
      r('hipDeviceEnablePeerAccess(peer)', 'P2P mapping', 'documented', 'Query peer access capability first; topology-dependent.'),
      r('ncclCommInitRank / ncclCommInitAll (RCCL)', 'communicator', 'documented', 'One communicator per GPU; unique ID out of band.'),
    ],
    operations: [
      r('ncclAllReduce / AllGather / ReduceScatter / AlltoAll (RCCL)', 'async on stream', 'documented', 'Exact-match calling contract across ranks.'),
      r('ncclGroupStart/End', 'batched issue', 'documented', 'Group collectives across devices from one thread.'),
      r('hipMemcpyPeerAsync', 'P2P copy', 'documented', 'Explicit peer transfer in a stream.'),
    ],
    internals: [
      r('Algorithm/topology selection', 'size/topology-dependent', 'implementation-note', 'Library chooses ring/tree by size and fabric; bus-bandwidth accounting applies.'),
      r('Infinity Fabric tiers', 'intra-node > PCIe > network', 'documented', 'Tensor-parallel inside the fabric domain; pipeline/data across nodes.'),
    ],
    orderSemantics: 'Collectives order in their stream; overlap with compute on independent streams.',
    pitfalls: [
      'Mismatched collective order/count: hang.',
      'Tensor parallelism across nodes.',
      'Assuming NCCL environment variables/behavior identical in RCCL without checking docs.',
    ],
    idiom: 'Topology first; bucket small collectives; overlap and measure exposed communication.',
    sources: [...SOURCES, 'AMD ROCm documentation — RCCL collectives (official)'],
  }),
}
