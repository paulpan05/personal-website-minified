import {
  GPU_PLATFORM_FAMILIES,
  GPU_PLATFORM_GUARANTEE_LEGEND,
  type GpuPlatformReferenceTable,
  type GpuPlatformSupport,
  type GpuPlatformTableRow,
} from '@/lib/study/gpu/platforms'

/**
 * CUDA track reference tables (GPU Platforms). Official-docs claims
 * only: NVIDIA CUDA C++ Programming Guide + Best Practices Guide,
 * version-pinned CUDA 12.8.0 archive; NCCL 2.28.9 archive for
 * collectives. Guarantee labels per row.
 */

const r = (
  op: string,
  complexity: string,
  guarantee: string,
  note: string,
): GpuPlatformTableRow => ({ op, complexity, guarantee, note })

const SOURCES = [
  'NVIDIA CUDA C++ Programming Guide (official, version-pinned CUDA 12.8.0 archive)',
  'NVIDIA CUDA C++ Best Practices Guide (official, version-pinned CUDA 12.8.0 archive)',
]

function t(
  family: string,
  support: GpuPlatformSupport,
  entry: Omit<GpuPlatformReferenceTable['entry'], 'platform'>,
): GpuPlatformReferenceTable {
  return {
    family,
    platform: 'cuda',
    support,
    relatedUnits:
      GPU_PLATFORM_FAMILIES.find((f) => f.id === family)?.relatedUnits ?? [],
    guaranteeLegend: GPU_PLATFORM_GUARANTEE_LEGEND,
    entry: { ...entry, platform: 'CUDA' },
  }
}

export const CUDA_TABLES: Record<string, GpuPlatformReferenceTable> = {
  'device-queue-setup': t('device-queue-setup', 'supported', {
    facility: 'CUDA runtime API (implicit context per device) + streams',
    imports: ['#include <cuda_runtime.h>'],
    versions: 'Pinned: CUDA 12.8.0 documentation archive. Runtime API; driver API is the lower-level alternative.',
    constructions: [
      r('cudaGetDeviceCount / cudaSetDevice(i)', 'O(1)', 'documented', 'Enumerate/select device; context is created lazily on first use per device.'),
      r('cudaStreamCreate(&s) / cudaStreamCreateWithFlags', 'O(1)', 'documented', 'Non-blocking flag opts out of legacy default-stream implicit synchronization.'),
      r('cudaGetDeviceProperties / cudaDeviceGetAttribute', 'O(1)', 'documented', 'Query limits (threads/block, shared/block, warp size=32) instead of hardcoding.'),
    ],
    operations: [
      r('cudaGetLastError()', 'O(1)', 'documented', 'Catches launch-configuration errors only; async execution errors surface at synchronization.'),
      r('cudaDeviceSynchronize()', 'blocks host', 'documented', 'Waits for all work on the current device; drains all concurrency.'),
      r('cudaStreamQuery / cudaStreamSynchronize(s)', 'poll / blocks', 'documented', 'Per-stream completion without draining other streams.'),
    ],
    internals: [
      r('Legacy default stream', '—', 'documented', 'Implicitly synchronizes with all blocking streams; per-thread default stream is a compile/runtime opt-in.'),
      r('Context per device per process', '—', 'documented', 'Allocations/streams belong to a device context; switching device changes the current context.'),
    ],
    orderSemantics: 'In-order within a stream; across streams overlap subject to dependencies/resources. Legacy default stream orders against all blocking streams.',
    pitfalls: [
      'Checking cudaGetLastError after launch and declaring execution success.',
      'Assuming device 0 is the fastest/most memory; enumerate and query properties.',
      'Creating streams per iteration instead of reusing them.',
    ],
    idiom: 'Check every runtime call (macro), select device explicitly, create non-blocking streams once and reuse.',
    sources: SOURCES,
  }),
  'kernel-launch-dispatch': t('kernel-launch-dispatch', 'supported', {
    facility: '__global__ kernels, <<<grid, block, sharedMem, stream>>> launch syntax',
    imports: ['#include <cuda_runtime.h>', '__global__ void kernel(...) { /* device code */ }'],
    versions: 'Pinned: CUDA 12.8.0. Grid/block dims are dim3; limits from device properties.',
    constructions: [
      r('kernel<<<grid, block>>>(args)', 'async submission', 'documented', 'Grid of blocks, block of threads; blockIdx/threadIdx/blockDim/gridDim built-ins.'),
      r('kernel<<<grid, block, dynShared, stream>>>', 'async submission', 'documented', 'Dynamic shared memory bytes and target stream in the launch configuration.'),
      r('cudaFuncSetAttribute(kernel, cudaFuncAttributeMaxDynamicSharedMemorySize, n)', 'O(1)', 'documented', 'Opt-in above the default dynamic-shared limit where hardware allows.'),
    ],
    operations: [
      r('Bounds guard if (i < n)', 'per thread', 'documented', 'Tail block threads must be predicated off; no automatic clipping.'),
      r('__launch_bounds__(maxThreadsPerBlock, minBlocksPerMultiprocessor)', 'compile-time', 'documented', 'Compiler register budgeting promise; wrong promise forces spills/under-occupancy.'),
      r('Cooperative groups grid sync', 'grid-wide barrier', 'documented', 'Opt-in via cooperative launch with residency constraints; not the base model.'),
    ],
    internals: [
      r('Warp execution', '32 lanes lockstep', 'documented', 'Warp size 32 is architectural for CUDA; divergence serializes paths within a warp.'),
      r('Block scheduling', 'any order', 'documented', 'Blocks are independent; no ordering/concurrency guarantee between blocks.'),
    ],
    orderSemantics: 'Launches on one stream execute in issue order; launches on different streams may overlap. Launch is asynchronous w.r.t. host.',
    pitfalls: [
      'Missing tail-block bounds guard.',
      'Assuming blocks run in launch order or concurrently.',
      'Exceeding threads/block or shared/block maxima: launch error, kernel does not run.',
    ],
    idiom: 'grid = ceil(n/block), guard i<n, search block sizes in warp multiples, verify with occupancy calculator + profiler.',
    sources: SOURCES,
  }),
  'memory-allocation-transfers': t('memory-allocation-transfers', 'supported', {
    facility: 'cudaMalloc device memory, cudaMemcpy transfers, Unified Memory, pinned host memory',
    imports: ['#include <cuda_runtime.h>'],
    versions: 'Pinned: CUDA 12.8.0. cudaMallocAsync (stream-ordered pool allocator) since CUDA 11.2.',
    constructions: [
      r('cudaMalloc(&p, bytes) / cudaFree(p)', 'synchronizing-ish', 'documented', 'Device allocation, allocation lifetime; 256-byte aligned base.'),
      r('cudaMallocAsync(&p, bytes, stream)', 'stream-ordered', 'documented', 'Pool allocation ordered in stream; free is stream-ordered too.'),
      r('cudaMallocManaged(&p, bytes)', 'Unified Memory', 'documented', 'Page-migrating single pointer; migration/coherence still costs.'),
      r('cudaHostAlloc / cudaMallocHost (pinned)', 'page-locked', 'documented', 'Required for truly async copies at full interconnect bandwidth; scarce OS resource.'),
    ],
    operations: [
      r('cudaMemcpy(dst, src, bytes, cudaMemcpyHostToDevice)', 'blocks host', 'documented', 'Synchronous copy; direction enum explicit (or Default with UVA).'),
      r('cudaMemcpyAsync(..., stream)', 'async if pinned', 'documented', 'From pageable host memory it stages and may serialize.'),
      r('cudaMemsetAsync(p, v, bytes, stream)', 'async', 'documented', 'Byte-pattern fill ordered in stream.'),
    ],
    internals: [
      r('Local memory', 'global-backed', 'documented', 'Per-thread spills/arrays live in global memory despite local scope.'),
      r('Constant memory', 'broadcast cache', 'documented', 'Read-only, uniform access broadcast; divergent constant access serializes.'),
      r('L2 persistence / access policy windows', 'opt-in', 'documented', 'Carve-out controls exist on newer architectures; effect is workload-dependent.'),
    ],
    orderSemantics: 'Copies/kernels order within their stream; async copies overlap compute on other streams when pinned and resources allow.',
    pitfalls: [
      'Per-call host→device copies of inputs dwarfing kernel time.',
      'Async copy from pageable memory silently serializing.',
      'Unified Memory thrashing under alternating host/device access.',
    ],
    idiom: 'Allocate once, reuse buffers, pin staging buffers, overlap copies on a side stream with events.',
    sources: SOURCES,
  }),
  synchronization: t('synchronization', 'supported', {
    facility: '__syncthreads() block barrier, events, stream ordering, memory fences',
    imports: ['#include <cuda_runtime.h>', '#include <cooperative_groups.h> // optional'],
    versions: 'Pinned: CUDA 12.8.0. __syncwarp for warp-scoped barrier with mask.',
    constructions: [
      r('cudaEventCreate / cudaEventRecord(e, stream)', 'O(1)', 'documented', 'Stream marker for timing and cross-stream dependencies.'),
      r('cudaStreamWaitEvent(stream, e)', 'O(1)', 'documented', 'Make a stream wait on another stream’s event without host blocking.'),
    ],
    operations: [
      r('__syncthreads()', 'block barrier', 'documented', 'All block threads arrive; shared+global visibility within block. Must be reached uniformly.'),
      r('__syncwarp(mask)', 'warp barrier', 'documented', 'Synchronizes named lanes; required before relying on converged execution after divergence.'),
      r('__threadfence() / __threadfence_block()', 'fence', 'documented', 'Orders memory accesses at device/block scope; not a barrier by itself.'),
      r('cudaEventSynchronize / cudaEventElapsedTime', 'blocks / O(1)', 'documented', 'Host wait and GPU-side timing between events.'),
    ],
    internals: [
      r('Independent thread scheduling (Volta+)', 'per-thread PC', 'documented', 'Diverged lanes can make progress independently; still no implicit reconvergence guarantee — use __syncwarp.'),
      r('Memory consistency model', 'scoped', 'documented', 'Visibility is scoped (block/device/system); atomics/fences carry the ordering.'),
    ],
    orderSemantics: 'Stream order + events define the DAG; block barrier orders within a block only; no grid barrier in base model.',
    pitfalls: [
      '__syncthreads() in divergent control flow: undefined behavior/hang.',
      'Assuming warp lanes reconverge implicitly after a branch before exchanging data.',
      'cudaDeviceSynchronize in the inner loop draining all overlap.',
    ],
    idiom: 'Barriers uniformly reached, events for cross-stream edges, fences only where a flag protocol needs them.',
    sources: SOURCES,
  }),
  'workgroup-memory': t('workgroup-memory', 'supported', {
    facility: '__shared__ memory (static or extern dynamic), 32 banks × 4 B',
    imports: ['__shared__ float tile[32][33];', 'extern __shared__ float dyn[]; // sized at launch'],
    versions: 'Pinned: CUDA 12.8.0. Per-block/per-SM maxima are device properties; carveout configurable.',
    constructions: [
      r('__shared__ T x[N]', 'static', 'documented', 'Compile-time size; counts against occupancy shared limiter.'),
      r('extern __shared__ T x[] + launch sharedMem bytes', 'dynamic', 'documented', 'One dynamic array per kernel; partition manually with alignment care.'),
      r('cudaFuncSetAttribute MaxDynamicSharedMemorySize', 'opt-in', 'documented', 'Raise dynamic limit above default where hardware allows, at occupancy cost.'),
    ],
    operations: [
      r('Cooperative tile load + __syncthreads()', 'phase pattern', 'documented', 'Load → barrier → compute → barrier → next tile; both barriers load-bearing.'),
      r('Padding tile rows [32][33]', 'bank shift', 'documented', 'Removes column-access bank conflicts at small capacity cost.'),
      r('cp.async / TMA bulk copies (newer arch)', 'async staging', 'documented', 'Global→shared async copies bypass registers; architecture-gated.'),
    ],
    internals: [
      r('32 banks, 4 B each', '1 access/bank/cycle', 'documented', 'Same bank + different addresses serializes; same address broadcasts.'),
      r('Shared/L1 carveout', 'shared SRAM', 'documented', 'Max shared carveout shrinks L1 on many architectures.'),
    ],
    orderSemantics: 'Visible to the block for kernel duration; barrier required between write and read phases across threads.',
    pitfalls: [
      'Missing second barrier before overwriting a tile still in use.',
      'Column access to a 32-wide tile: 32-way bank conflict.',
      'Largest tile that fits shared memory may allow one block/SM and kill latency hiding.',
    ],
    idiom: 'Pad or swizzle tiles, double-buffer with async copies, size tiles against the occupancy limiter.',
    sources: SOURCES,
  }),
  atomics: t('atomics', 'supported', {
    facility: 'atomicAdd etc. on global/shared memory; scoped atomics via <cuda/atomic> (libcu++)',
    imports: ['#include <cuda_runtime.h>', '#include <cuda/atomic> // scoped atomics'],
    versions: 'Pinned: CUDA 12.8.0. atomicAdd for float/double/half variants are architecture-dependent.',
    constructions: [
      r('atomicAdd(ptr, val) global', 'contended RMW', 'documented', 'Returns old value; same-address updates serialize in hardware.'),
      r('atomicAdd on __shared__ counter', 'on-chip RMW', 'documented', 'Privatization target: per-block histogram counters in shared memory.'),
      r('cuda::atomic_ref<T, scope>', 'scoped', 'documented', 'Explicit memory order/scope (block/device/system) instead of legacy relaxed atomics.'),
    ],
    operations: [
      r('atomicCAS / atomicExch / atomicMin/Max', 'RMW', 'documented', 'Build custom atomics from CAS loops where no native op exists.'),
      r('Warp-aggregated atomic (ballot + one atomic)', 'traffic ÷ lanes', 'implementation-note', 'Pattern, not an API: one lane atomically adds the warp’s combined value.'),
      r('atomicAdd_system (UVA)', 'cross-device/host', 'documented', 'System-scope atomics over interconnect; far slower than device scope.'),
    ],
    internals: [
      r('Contention cost', 'scales with same-address concurrency', 'documented', 'Hot-bin histogram atomics collapse throughput under skew.'),
      r('FP atomic order', 'nondeterministic', 'documented', 'Accumulation order varies run to run; results not bitwise reproducible.'),
    ],
    orderSemantics: 'Legacy atomics are relaxed device-scope RMWs; ordering other accesses needs fences or scoped atomics with explicit order.',
    pitfalls: [
      'Global-atomic histogram on skewed data serializing on hot bins.',
      'Using atomics as synchronization without fences/ordering.',
      'Expecting bitwise-reproducible FP sums from atomic accumulation.',
    ],
    idiom: 'Privatize per block/warp, merge once; warp-aggregate; fixed tree reduction when reproducibility is required.',
    sources: SOURCES,
  }),
  'matrix-tensor-ops': t('matrix-tensor-ops', 'supported', {
    facility: 'Tensor cores via WMMA / mma PTX / WGMMA (Hopper), cuBLAS/CUTLASS libraries',
    imports: ['#include <mma.h> // nvcuda::wmma', '#include <cublas_v2.h> // library GEMM'],
    versions: 'Pinned: CUDA 12.8.0 guides. Fragment shapes/precisions are architecture-specific.',
    constructions: [
      r('wmma::fragment<matrix_a, 16,16,16, half, row_major>', 'register fragment', 'documented', 'Operand distributed across warp lanes; layout opaque by design.'),
      r('wmma::load_matrix_sync / store_matrix_sync', 'fragment IO', 'documented', 'Alignment/stride requirements gate the fast path.'),
      r('cublasGemmEx / cublasLtMatmul', 'library GEMM', 'documented', 'Per-architecture tuning, epilogues, heuristic selection.'),
    ],
    operations: [
      r('wmma::mma_sync(d, a, b, c)', 'warp MMA', 'documented', 'D=A·B+C collectively by the warp; FP32 accumulation for FP16 inputs.'),
      r('FP8 (E4M3/E5M2) with scaling', 'scaled MMA', 'documented', 'Per-tensor/block scaling factors are part of the algorithm.'),
      r('Structured sparsity (2:4)', '2× throughput', 'documented', 'Only hardware-pattern pruned weights engage the sparse path.'),
    ],
    internals: [
      r('Fragment lane mapping', 'opaque', 'not-guaranteed', 'Hand-indexing fragment elements is a portability bug across generations.'),
      r('Headline TFLOPS', 'often sparsity', 'implementation-note', 'Dense peak is roughly half the sparsity headline; name precision + density.'),
    ],
    orderSemantics: 'MMA is warp-collective: all lanes must execute it convergently with matching fragments.',
    pitfalls: [
      'Accumulating in FP16 for long dot products.',
      'Odd shapes/strides silently falling back off the tensor path.',
      'Quoting sparsity TFLOPS for dense models.',
    ],
    idiom: 'Library GEMM by default; hand MMA only for fused/unusual shapes; profile to confirm tensor-path engagement.',
    sources: SOURCES,
  }),
  'profiling-debugging': t('profiling-debugging', 'supported', {
    facility: 'Nsight Systems (timeline), Nsight Compute (per-kernel), compute-sanitizer, cuda-gdb',
    imports: ['nsys profile ./app', 'ncu --set full ./app', 'compute-sanitizer ./app'],
    versions: 'Tool UI/metrics fast-staling; workflow durable. Docs: NVIDIA Nsight Compute documentation (official).',
    constructions: [
      r('nsys profile (timeline trace)', 'low overhead', 'documented', 'Where wall time goes: gaps, copies, collectives, launch overhead.'),
      r('ncu (kernel metrics, replay)', 'perturbing', 'documented', 'Why a kernel is slow: roofline/Speed-of-Light, occupancy, stall reasons.'),
      r('compute-sanitizer (memcheck/racecheck)', 'instrumented', 'documented', 'Out-of-bounds, race, and synchronization error detection.'),
    ],
    operations: [
      r('Speed-of-Light vs roofline', 'diagnosis', 'documented', 'Near bandwidth roof → traffic; near compute roof → math; far from both → residency/divergence/launch.'),
      r('Achieved vs theoretical occupancy', 'metric pair', 'documented', 'Small grids and tail waves separate the two.'),
      r('NVTX ranges', 'annotation', 'documented', 'Name phases in timelines; cheap and permanent.'),
    ],
    internals: [
      r('Metric collection replay', 'timing distorted', 'documented', 'Never quote ncu replay times as wall time.'),
      r('Metric names per release', 'churn', 'not-guaranteed', 'Learn the questions; look up current metric names.'),
    ],
    orderSemantics: 'Timeline first, then per-kernel drill-down on kernels the timeline indicts.',
    pitfalls: [
      'Optimizing the hottest kernel while the timeline shows idle gaps.',
      'Comparing achieved rates to the wrong precision/sparsity peak.',
    ],
    idiom: 'nsys → decompose step → ncu on indicted kernels → sanitizer in CI for correctness.',
    sources: [...SOURCES, 'NVIDIA Nsight Compute documentation (official)'],
  }),
  'multi-device-collectives': t('multi-device-collectives', 'supported', {
    facility: 'Multi-GPU via per-device contexts, peer access, NCCL collectives',
    imports: ['#include <cuda_runtime.h>', '#include <nccl.h>'],
    versions: 'Pinned: NCCL 2.28.9 archive; CUDA 12.8.0. Topology figures dated in concepts Reference appendix.',
    constructions: [
      r('cudaSetDevice(i) per thread/process', 'context switch', 'documented', 'One current device per host thread; allocations belong to that device.'),
      r('cudaDeviceEnablePeerAccess(peer)', 'P2P mapping', 'documented', 'Direct peer loads/stores where topology supports it; query canAccessPeer first.'),
      r('ncclCommInitRank / ncclCommInitAll', 'communicator', 'documented', 'One communicator per rank/GPU; unique ID exchanged out of band.'),
    ],
    operations: [
      r('ncclAllReduce / AllGather / ReduceScatter / AlltoAll', 'async on stream', 'documented', 'Exact-match calling contract across ranks: same op, count, datatype, order.'),
      r('ncclGroupStart/End', 'batched issue', 'documented', 'Group collectives across devices from one thread without deadlock.'),
      r('cudaMemcpyPeerAsync', 'P2P copy', 'documented', 'Explicit peer transfer ordered in a stream.'),
    ],
    internals: [
      r('Ring/tree algorithm selection', 'size-dependent', 'implementation-note', 'Library chooses by message size/topology; bus bandwidth = 2(n−1)/n × S/time.'),
      r('Topology tiers', 'NVLink > PCIe > network', 'documented', 'Placement: tensor-parallel inside NVLink domain, pipeline/data across nodes.'),
    ],
    orderSemantics: 'Collectives order in their stream like kernels; overlap with compute on independent streams.',
    pitfalls: [
      'Mismatched collective order/count across ranks: hang that looks like a network failure.',
      'Tensor parallelism across nodes over slow links.',
      'Benchmarking S/time instead of bus bandwidth.',
    ],
    idiom: 'Topology first, degree second; bucket small collectives; overlap with backward compute and measure exposed time.',
    sources: [...SOURCES, 'NVIDIA NCCL Documentation (official, version-pinned NCCL 2.28.9 archive)'],
  }),
}
