import {
  GPU_PLATFORM_FAMILIES,
  GPU_PLATFORM_GUARANTEE_LEGEND,
  type GpuPlatformReferenceTable,
  type GpuPlatformSupport,
  type GpuPlatformTableRow,
} from '@/lib/study/gpu/platforms'

/**
 * SYCL track (OpenCL/oneAPI layers inside units) (GPU Platforms, owner
 * direction Dec 24, 2026: one combined track, layers distinguished
 * honestly in every table).
 *
 * The layers, kept separate in the rows:
 * - OpenCL: Khronos low-level C host API + OpenCL C kernel
 *   language (platform/device/context/command-queue/program/kernel,
 *   cl_mem buffers, events). OpenCL 3.0 made post-1.2 features
 *   optional and queryable.
 * - SYCL: Khronos single-source C++17 abstraction (SYCL 2020).
 *   Backend-independent by design: an implementation may run over
 *   OpenCL, Level Zero, CUDA, HIP, etc. SYCL is not "OpenCL with
 *   C++ syntax" and does not require an OpenCL backend.
 * - oneAPI: Intel\u2019s implementation + toolkit layer — the DPC++
 *   compiler (a SYCL implementation with sycl_ext_oneapi_*
 *   extensions), Level Zero backend, and vendor libraries
 *   (oneMKL, oneDNN, oneCCL, oneDPL). oneAPI library/extension
 *   surface is labeled vendor layer, never portable SYCL/OpenCL.
 *
 * Official claims only: Khronos OpenCL specification, Khronos
 * SYCL 2020 specification, Intel oneAPI documentation.
 */

const r = (
  op: string,
  complexity: string,
  guarantee: string,
  note: string,
): GpuPlatformTableRow => ({ op, complexity, guarantee, note })

const SOURCES = [
  'Khronos OpenCL specification (official)',
  'Khronos SYCL 2020 specification (official)',
  'Intel oneAPI documentation (official, vendor layer)',
]

function t(
  family: string,
  support: GpuPlatformSupport,
  entry: Omit<GpuPlatformReferenceTable['entry'], 'platform'>,
): GpuPlatformReferenceTable {
  return {
    family,
    platform: 'opencl-sycl',
    support,
    relatedUnits:
      GPU_PLATFORM_FAMILIES.find((f) => f.id === family)?.relatedUnits ?? [],
    guaranteeLegend: GPU_PLATFORM_GUARANTEE_LEGEND,
    entry: { ...entry, platform: 'SYCL' },
  }
}

export const OPENCL_SYCL_TABLES: Record<string, GpuPlatformReferenceTable> = {
  'device-queue-setup': t('device-queue-setup', 'supported', {
    facility: 'OpenCL: platform → device → context → command-queue (C API). SYCL: platform/device/queue objects selected in C++. oneAPI: DPC++ runtime over Level Zero/OpenCL backends (vendor layer)',
    imports: ['#include <CL/opencl.h> // OpenCL', '#include <sycl/sycl.hpp> // SYCL'],
    versions: 'OpenCL 3.0: features beyond 1.2 are optional and must be queried (device info / feature macros). SYCL 2020 is the current Khronos revision; aspects (sycl::aspect) gate optional capabilities per device.',
    constructions: [
      r('OpenCL: clGetPlatformIDs / clGetDeviceIDs / clCreateContext', 'enumeration', 'documented', 'A platform is one vendor runtime; devices are queried by type and info, never assumed — CPU, GPU, and accelerator devices share the API.'),
      r('OpenCL: clCreateCommandQueueWithProperties', 'queue', 'documented', 'In-order by default; out-of-order execution and profiling are explicit queue properties.'),
      r('SYCL: sycl::queue{device_selector} / platform::get_platforms()', 'queue', 'documented', 'Queue binds one device in a context; device selection is a selector or explicit device, capabilities via device.has(aspect) and get_info.'),
      r('oneAPI: SYCL_DEVICE_FILTER / sycl-ls (DPC++)', 'backend selection', 'implementation-note', 'Vendor-layer tooling: which backends/devices the DPC++ runtime exposes is an Intel implementation property, not SYCL semantics.'),
    ],
    operations: [
      r('Capability/limit queries (clGetDeviceInfo; sycl::info::device::*)', 'query', 'documented', 'Work-group limits, local memory size, USM/SVM support, atomic scopes: queried per device in both layers.'),
      r('Error model (cl_int codes; SYCL exceptions)', 'errors', 'documented', 'OpenCL returns error codes per call; SYCL throws sycl::exception (async errors via the queue async handler).'),
    ],
    internals: [
      r('SYCL backend (OpenCL / Level Zero / CUDA / HIP)', 'implementation choice', 'not-guaranteed', 'Which backend a SYCL implementation uses for a device is not specified; portable code must not assume OpenCL objects exist underneath.'),
      r('oneAPI DPC++ extensions (sycl_ext_oneapi_*)', 'vendor extensions', 'implementation-note', 'Extensions are Intel implementation surface until/unless standardized; using one leaves portable SYCL.'),
    ],
    orderSemantics: 'OpenCL in-order queues and SYCL in-order queues order submissions; default SYCL queues are out-of-order with dependence-based ordering (accessors/events).',
    pitfalls: [
      'Assuming SYCL implies an OpenCL backend, or reaching for cl_* objects under a SYCL queue portably.',
      'Using OpenCL 2.x/3.0 optional features (SVM, subgroups, device enqueue) without the feature query.',
      'Treating DPC++/oneAPI behavior (device filter, extensions) as SYCL specification behavior.',
    ],
    idiom: 'Enumerate and query everything; pick the layer deliberately (OpenCL C API, portable SYCL, or labeled oneAPI vendor surface) and do not mix assumptions across layers.',
    sources: SOURCES,
  }),
  'kernel-launch-dispatch': t('kernel-launch-dispatch', 'supported', {
    facility: 'OpenCL: program built from OpenCL C source/SPIR-V, kernel args set by index, clEnqueueNDRangeKernel. SYCL: single-source C++ lambda/functor via queue submit + handler::parallel_for(nd_range)',
    imports: ['clCreateProgramWithSource / clBuildProgram / clCreateKernel', 'q.submit([&](sycl::handler& h){ h.parallel_for(nd_range, kernel); })'],
    versions: 'OpenCL kernels compile at runtime (source or SPIR-V IL where supported) per device. SYCL kernels compile with the host program (implementation-defined device compilation); nd_range gives explicit work-group size, plain range lets the runtime choose.',
    constructions: [
      r('OpenCL: clSetKernelArg per argument index', 'argument binding', 'documented', 'Buffers, scalars, and __local sizes bind by position; type mismatches are runtime errors, not compile errors.'),
      r('SYCL: nd_range{global, local} + nd_item/group/sub_group in kernel', 'geometry', 'documented', 'nd_item exposes global/local ids, group and sub_group objects; sub-group size is a device property (queried, with required-sub-group-size as an opt-in constraint).'),
      r('OpenCL: get_global_id / get_local_id / get_group_id', 'geometry', 'documented', 'Work-items in work-groups over a 1–3D ND-range; local size may be NULL to let the implementation choose.'),
    ],
    operations: [
      r('clEnqueueNDRangeKernel(queue, kernel, dims, global, local, wait_list, &event)', 'async dispatch', 'documented', 'Returns an event; dependencies are the wait-list plus queue order.'),
      r('SYCL: handler::parallel_for / queue::parallel_for shortcuts', 'async dispatch', 'documented', 'Submission returns a sycl::event; command-group dependencies come from accessors or depends_on.'),
      r('Work-group collective / sub-group algorithms (SYCL group algorithms; OpenCL work_group_* builtins)', 'collectives in-kernel', 'documented', 'Reduce/scan/broadcast within group or sub-group are specified operations; availability of OpenCL variants is feature-gated in 3.0.'),
    ],
    internals: [
      r('Sub-group (SIMD lane group) width', 'queried, not fixed', 'not-guaranteed', 'No portable width across devices/vendors; algorithms must query or be width-agnostic.'),
      r('Work-group scheduling', 'any order', 'documented', 'Work-groups are independent; neither layer provides a grid-wide barrier.'),
    ],
    orderSemantics: 'Dispatch order is queue/event/accessor dependence order; work-groups within a dispatch are unordered relative to each other.',
    pitfalls: [
      'Hardcoding a sub-group width or work-group size from one vendor\u2019s device.',
      'OpenCL kernel-arg index/type errors surfacing only at enqueue time.',
      'Assuming SYCL plain-range launches give work-group guarantees that only nd_range provides.',
    ],
    idiom: 'nd_range / explicit local size where local memory or barriers are used; query limits; width-agnostic sub-group code; events for cross-queue order.',
    sources: SOURCES,
  }),
  'memory-allocation-transfers': t('memory-allocation-transfers', 'supported', {
    facility: 'OpenCL: cl_mem buffers + explicit enqueue read/write/map; SVM optional. SYCL: buffer/accessor model or USM pointers (malloc_device/host/shared). oneAPI libraries consume USM/buffers (vendor layer)',
    imports: ['clCreateBuffer(ctx, CL_MEM_READ_WRITE, bytes, NULL, &err)', 'sycl::malloc_device<T>(n, q) / sycl::buffer<T> + accessor'],
    versions: 'OpenCL SVM (shared virtual memory) is an optional 3.0 feature with capability levels to query. SYCL 2020 USM kinds are aspect-gated per device (usm_device_allocations, usm_host_allocations, usm_shared_allocations).',
    constructions: [
      r('OpenCL: clCreateBuffer + clEnqueueWriteBuffer/ReadBuffer/MapBuffer', 'explicit transfers', 'documented', 'Allocation flags declare host/device access intent; transfers and mapping are queued commands with events.'),
      r('SYCL: buffer + accessor (read/write/read_write, no_init)', 'managed data', 'documented', 'The runtime tracks accessor dependencies and moves data between host/device as needed; host_accessor synchronizes back.'),
      r('SYCL: USM malloc_device / malloc_host / malloc_shared', 'pointer model', 'documented', 'Device USM is device-only with explicit q.memcpy; host USM is host-resident device-accessible; shared USM is accessible to both with implementation-managed migration.'),
    ],
    operations: [
      r('q.memcpy / q.copy / q.fill (SYCL); clEnqueueCopyBuffer (OpenCL)', 'copies', 'documented', 'Queued, event-returning copies; ordering via queue order or events, not implicit host blocking.'),
      r('OpenCL: clSVMAlloc + clEnqueueSVMMap/Unmap (where supported)', 'shared pointers', 'documented', 'SVM capability (coarse/fine-grained, atomics) is queried; absent the feature, buffers are the portable path.'),
    ],
    internals: [
      r('Shared USM migration performance', 'implementation-managed', 'not-guaranteed', 'Page migration/coherence behavior and cost are implementation properties; shared USM convenience does not promise device-resident performance.'),
      r('Buffer/accessor data placement', 'runtime-chosen', 'not-guaranteed', 'Where a SYCL buffer physically resides between accesses is the runtime\u2019s decision; only accessor semantics are specified.'),
    ],
    orderSemantics: 'Accessor dependencies order SYCL buffer accesses automatically; USM and OpenCL buffers order by queue order and events — mixing models needs explicit events.',
    pitfalls: [
      'Using USM kinds or SVM without the aspect/capability query for that device.',
      'Shared-USM code that page-faults across the link instead of staging explicitly.',
      'Host access to device USM, or freeing USM while queued work still references it.',
    ],
    idiom: 'Device USM + explicit copies for predictable performance, buffers/accessors where the dependence graph pays, shared USM only where migration cost is measured acceptable.',
    sources: SOURCES,
  }),
  synchronization: t('synchronization', 'supported', {
    facility: 'OpenCL: events, clFinish, in-order queues, barrier() in kernel. SYCL: events/depends_on, queue::wait, group_barrier, accessor dependencies',
    imports: ['clWaitForEvents / clFinish(queue)', 'sycl::group_barrier(group) / event.wait()'],
    versions: 'Core in both layers. Memory-scope/fence capabilities for atomics and barriers are queried (OpenCL 3.0 optional features; SYCL atomic fence scope capabilities).',
    constructions: [
      r('OpenCL: cl_event wait-lists on every enqueue', 'dependence edges', 'documented', 'Each command takes a wait-list and produces an event; cross-queue order is explicit event edges.'),
      r('SYCL: handler::depends_on(event) / in-order queue property', 'dependence edges', 'documented', 'USM code declares event dependencies explicitly; in-order queues serialize submissions instead.'),
    ],
    operations: [
      r('barrier(CLK_LOCAL_MEM_FENCE | CLK_GLOBAL_MEM_FENCE) (OpenCL C)', 'work-group barrier', 'documented', 'All work-items in the group must reach it (uniform control flow); fence flags select which memory is ordered.'),
      r('sycl::group_barrier(group, memory_scope) (SYCL)', 'work-group barrier', 'documented', 'Group-scope barrier with an explicit memory scope argument; sub-group barrier is a separate operation.'),
      r('clFinish / queue::wait_and_throw', 'host sync', 'documented', 'Blocks the host until queued work completes; the blunt instrument, not the per-step strategy.'),
    ],
    internals: [
      r('Default SYCL queue ordering', 'dependence-based', 'documented', 'Out-of-order by default: without accessor/event dependencies, submissions may overlap or reorder.'),
      r('Cross-device / system-scope visibility', 'capability-gated', 'not-guaranteed', 'System-scope fences/atomics exist only where the device reports the capability; device scope is the portable assumption.'),
    ],
    orderSemantics: 'Events and accessor dependencies between commands; barriers inside a work-group; host waits at queue/event granularity. No grid-wide barrier in either layer.',
    pitfalls: [
      'USM kernels submitted to a default SYCL queue with no depends_on, racing each other.',
      'Barrier in divergent control flow within a work-group.',
      'clFinish/queue.wait() after every step, serializing host and device.',
    ],
    idiom: 'Accessor dependencies or explicit events, in-order queues only where serialization is intended, group barriers paired with local-memory phases.',
    sources: SOURCES,
  }),
  'workgroup-memory': t('workgroup-memory', 'supported', {
    facility: 'OpenCL: __local address space (static or clSetKernelArg-sized). SYCL: sycl::local_accessor in the command group',
    imports: ['__local float tile[256]; // OpenCL C', 'sycl::local_accessor<float> tile(range, h); // SYCL'],
    versions: 'Core in both layers. Capacity is queried (CL_DEVICE_LOCAL_MEM_SIZE; sycl::info::device::local_mem_size) and shared with other per-group resources.',
    constructions: [
      r('OpenCL: __local static array or NULL-arg dynamic sizing', 'scratchpad', 'documented', 'Dynamic local memory is sized per launch through a kernel argument with a NULL pointer and byte size.'),
      r('SYCL: local_accessor<T>(range, handler)', 'scratchpad', 'documented', 'Declared in the command group, captured by the kernel; sized per launch from the range.'),
    ],
    operations: [
      r('Cooperative load + barrier phases', 'phase pattern', 'documented', 'Load tile, barrier, compute, barrier — identical discipline in both layers.'),
      r('Local-memory atomics / privatized histograms', 'on-chip RMW', 'documented', 'Atomics on __local / local_accessor storage privatize contention before a global merge.'),
    ],
    internals: [
      r('Initial contents', 'undefined', 'not-guaranteed', 'Local memory is not zero-initialized in either layer; write before read.'),
      r('Bank geometry', 'not specified', 'not-guaranteed', 'No bank model in either specification; padding gains are per-device measurements.'),
    ],
    orderSemantics: 'Visible within the work-group for the dispatch; barrier between write and read phases.',
    pitfalls: [
      'Sizing tiles from another platform\u2019s local-memory capacity instead of the queried limit.',
      'Reading local memory before writing it.',
      'Local-memory demand silently capping occupancy/work-group count.',
    ],
    idiom: 'Size from the queried limit, write-then-barrier phases, privatize atomics locally, measure padding per device.',
    sources: SOURCES,
  }),
  atomics: t('atomics', 'supported', {
    facility: 'OpenCL C: C11-style atomic_* with memory order/scope. SYCL: sycl::atomic_ref<T, order, scope, space>. oneAPI: same SYCL surface via DPC++ (vendor layer only for extensions)',
    imports: ['atomic_fetch_add_explicit(&counter, 1, memory_order_relaxed, memory_scope_device)', 'sycl::atomic_ref<int, sycl::memory_order::relaxed, sycl::memory_scope::device, sycl::access::address_space::global_space>'],
    versions: 'OpenCL 2.0-style atomics are optional features in 3.0 (query __opencl_c_atomic_scope_* / device capabilities); 1.2-era atomic_* integer functions are the older surface. SYCL 2020 atomic_ref is core; supported types/orders/scopes are device capabilities to query.',
    constructions: [
      r('SYCL: atomic_ref over global/local USM or accessor storage', 'typed RMW', 'documented', 'Order, scope, and address space are template parameters; fetch_add/sub, exchange, compare_exchange_strong/weak are specified operations.'),
      r('OpenCL: atomic_int in __global/__local with explicit order/scope', 'typed RMW', 'documented', 'Scope selects work-item/sub-group/work-group/device/system visibility where supported.'),
    ],
    operations: [
      r('fetch_add / fetch_min / fetch_max / exchange / compare_exchange', 'RMW set', 'documented', 'Return the old value; same-address updates serialize. Floating-point fetch_add availability is a queried capability, not universal.'),
      r('atomic_fence (OpenCL) / sycl::atomic_fence', 'fence', 'documented', 'Orders non-atomic accesses at a stated scope/order, paired with atomic flag operations.'),
    ],
    internals: [
      r('Scope capability (device vs system)', 'queried', 'not-guaranteed', 'System-scope atomics/fences require reported capability; assuming them breaks on discrete-GPU configurations without it.'),
      r('Contention', 'same-address serialization', 'documented', 'Hot global counters serialize in both layers; privatize per work-group/sub-group.'),
    ],
    orderSemantics: 'Atomics order per their memory order and scope; other accesses need acquire/release pairing or barriers — relaxed atomics alone order nothing else.',
    pitfalls: [
      'Assuming 64-bit or floating-point atomics, or system scope, without the capability query.',
      'Mixing OpenCL 1.2 atomic_* assumptions into 3.0 feature-gated code paths.',
      'Global atomic histograms under skew instead of local privatization.',
    ],
    idiom: 'Local privatized integer atomics, one global merge; weakest order/scope that is correct, stated explicitly; capability checks at setup.',
    sources: SOURCES,
  }),
  'matrix-tensor-ops': t('matrix-tensor-ops', 'partial', {
    facility: 'No core matrix-multiply-accumulate in OpenCL or SYCL 2020: integer dot-product builtins/extensions, vendor matrix extensions, and oneMKL/oneDNN library GEMM (oneAPI vendor layer)',
    imports: ['dot / cl_khr_integer_dot_product builtins (OpenCL, where supported)', 'oneapi::mkl::blas::gemm(queue, ...) // oneAPI vendor layer'],
    versions: 'cl_khr_integer_dot_product was promoted toward OpenCL C 3.1; SYCL joint_matrix is an extension (ext_oneapi_matrix in DPC++), not SYCL 2020 core. Vendor OpenCL extensions (e.g. cl_intel_subgroup_matrix_multiply_accumulate) are device-specific.',
    constructions: [
      r('Tiled GEMM from FMA + local memory (both layers)', 'software MMA', 'documented', 'The portable path: roofline peak is the FMA peak, not a matrix-unit peak.'),
      r('SYCL joint_matrix extension (DPC++)', 'cooperative MMA', 'implementation-note', 'Vendor-extension surface for matrix units on supporting Intel devices; shapes/types are queried and code using it is not portable SYCL 2020.'),
      r('oneMKL GEMM / oneDNN matmul (oneAPI libraries)', 'library GEMM', 'implementation-note', 'Vendor-layer libraries taking a SYCL queue + USM/buffers; performance and shape coverage are Intel implementation properties.'),
    ],
    operations: [
      r('Integer dot-product builtins (packed 4x8-bit)', 'dot product', 'documented', 'Where the feature/extension is reported, packed integer dot products map to dedicated instructions; absence requires a fallback.'),
      r('Sub-group shuffle/block loads for register tiling', 'data movement', 'documented', 'Sub-group operations support hand-tiled GEMM; widths and shuffle availability are queried per device.'),
    ],
    internals: [
      r('Matrix-unit throughput via extensions/libraries', 'device-specific', 'not-guaranteed', 'Extension or library presence does not promise a TFLOPS figure or coverage of every shape/dtype.'),
      r('Fragment layout (joint_matrix)', 'opaque', 'not-guaranteed', 'Element distribution across the sub-group is unspecified; only load/store through the extension API is meaningful.'),
    ],
    orderSemantics: 'Ordinary dispatch/queue semantics; cooperative matrix operations additionally require uniform sub-group participation.',
    pitfalls: [
      'Writing joint_matrix or vendor-extension code and calling it portable SYCL/OpenCL.',
      'Sizing a portable GEMM against matrix-unit TFLOPS the portable path cannot reach.',
      'Assuming oneMKL/oneDNN availability or performance on non-Intel devices.',
    ],
    idiom: 'Library GEMM (labeled vendor layer) where available, tiled-FMA fallback everywhere, extension paths feature-gated with queried shapes.',
    sources: SOURCES,
  }),
  'profiling-debugging': t('profiling-debugging', 'partial', {
    facility: 'OpenCL: queue profiling + event timestamps (core). SYCL: event profiling info where the queue enables it. Counters/timeline tools are vendor layer (Intel VTune/Advisor in oneAPI; other vendors\u2019 tools for their OpenCL/SYCL)',
    imports: ['CL_QUEUE_PROFILING_ENABLE + clGetEventProfilingInfo', 'sycl::property::queue::enable_profiling{} + event.get_profiling_info<...>()'],
    versions: 'Timestamp profiling is specified in both layers but opt-in per queue; SYCL profiling info is only valid on queues created with enable_profiling. No portable hardware-counter API exists in either specification.',
    constructions: [
      r('OpenCL: profiling command-queue', 'timestamps', 'documented', 'Events report queued/submit/start/end timestamps; resolution and overhead are implementation properties.'),
      r('SYCL: enable_profiling queue property', 'timestamps', 'documented', 'Without the property, get_profiling_info is invalid — profiling must be decided at queue creation.'),
    ],
    operations: [
      r('Per-kernel duration from event timestamps', 'timing', 'documented', 'Start/end deltas per dispatch/copy, read after completion.'),
      r('Vendor timeline/counter tools (VTune, Advisor; vendor OpenCL profilers)', 'counters', 'implementation-note', 'Occupancy/bandwidth/counter analysis is tool- and vendor-specific, labeled vendor layer.'),
    ],
    internals: [
      r('Portable counters (occupancy/bandwidth)', 'absent', 'not-guaranteed', 'Neither specification defines counter collection; numbers do not transfer across vendors/tools.'),
      r('Profiling overhead / timestamp validity', 'implementation-specific', 'not-guaranteed', 'Enabling profiling can change scheduling; timestamps are for relative analysis, not cycle truth.'),
    ],
    orderSemantics: 'Timestamps sit on the device timeline of their queue; cross-queue comparison needs a common reference the specs do not fully provide.',
    pitfalls: [
      'Creating the SYCL queue without enable_profiling and expecting profiling info later.',
      'Comparing vendor counter numbers across vendors as if one metric.',
      'Wall-clock timing around asynchronous enqueue instead of event timestamps.',
    ],
    idiom: 'Event timestamps for per-kernel timing in both layers, vendor tools for counters — each labeled by layer and vendor.',
    sources: SOURCES,
  }),
  'multi-device-collectives': t('multi-device-collectives', 'partial', {
    facility: 'Multiple devices/queues in both layers; no collectives in OpenCL or SYCL core. oneCCL is the oneAPI vendor collective library; MPI is the usual multi-node layer above either',
    imports: ['clCreateContext with multiple devices; one queue per device', 'ccl::allreduce(...) // oneCCL, oneAPI vendor layer'],
    versions: 'OpenCL contexts may span devices of one platform; SYCL contexts/queues span devices an implementation exposes. Collectives (all-reduce etc.) are not in either core specification at any current revision.',
    constructions: [
      r('One queue per device + explicit copies/events', 'multi-device', 'documented', 'Coordination is the application\u2019s: per-device queues, buffer/USM copies between devices where supported, event edges for order.'),
      r('SYCL sub-devices (partitioned device)', 'device partition', 'documented', 'create_sub_devices exposes tiles/units as devices where the implementation supports partitioning; topology meaning is implementation-defined.'),
      r('oneCCL communicator over SYCL queue/USM', 'collectives', 'implementation-note', 'Vendor-layer library: allreduce/allgather etc. over Intel-supported configurations, typically with MPI for multi-node bootstrap.'),
    ],
    operations: [
      r('Peer copies between devices', 'transfer', 'documented', 'Buffer copies across devices in a context (OpenCL) or USM memcpy between queues (SYCL) where the implementation supports the pairing — queried, not assumed.'),
      r('Collectives in core OpenCL/SYCL', 'absent', 'documented', 'No communicator or collective operation exists in either core; build from copies+events or use a labeled library layer (oneCCL/MPI).'),
    ],
    internals: [
      r('Interconnect topology/bandwidth', 'not exposed', 'not-guaranteed', 'Neither spec exposes link topology or bandwidth guarantees between devices.'),
      r('USM pointer validity across devices', 'allocation-scoped', 'not-guaranteed', 'Device USM belongs to its device/context; dereferencing it from another device is not portable — copy or use shared allocations deliberately.'),
    ],
    orderSemantics: 'Per-queue order plus explicit event edges across devices; collective ordering is the library layer\u2019s contract (oneCCL stream semantics).',
    pitfalls: [
      'Expecting NCCL-style collectives from core SYCL/OpenCL instead of the oneCCL/MPI layer.',
      'Assuming peer access or shared-USM performance between arbitrary device pairs.',
      'Treating sub-device partitioning as a portable topology description.',
    ],
    idiom: 'Single-device by default; explicit per-device queues and copies; collectives only through a labeled library layer with its own ordering contract.',
    sources: SOURCES,
  }),
}
