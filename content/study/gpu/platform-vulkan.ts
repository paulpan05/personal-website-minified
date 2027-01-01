import {
  GPU_PLATFORM_FAMILIES,
  GPU_PLATFORM_GUARANTEE_LEGEND,
  type GpuPlatformReferenceTable,
  type GpuPlatformSupport,
  type GpuPlatformTableRow,
} from '@/lib/study/gpu/platforms'

/**
 * Vulkan track reference tables (GPU Platforms). Official claims
 * only: the Khronos Vulkan API specification (core + registered
 * extensions). Compute is core; anything beyond core is an
 * extension/feature that must be queried and enabled explicitly —
 * rows label that status instead of implying portability.
 */

const r = (
  op: string,
  complexity: string,
  guarantee: string,
  note: string,
): GpuPlatformTableRow => ({ op, complexity, guarantee, note })

const SOURCES = [
  'Khronos Vulkan API specification (official, core + registered extensions)',
]

function t(
  family: string,
  support: GpuPlatformSupport,
  entry: Omit<GpuPlatformReferenceTable['entry'], 'platform'>,
): GpuPlatformReferenceTable {
  return {
    family,
    platform: 'vulkan',
    support,
    relatedUnits:
      GPU_PLATFORM_FAMILIES.find((f) => f.id === family)?.relatedUnits ?? [],
    guaranteeLegend: GPU_PLATFORM_GUARANTEE_LEGEND,
    entry: { ...entry, platform: 'Vulkan' },
  }
}

export const VULKAN_TABLES: Record<string, GpuPlatformReferenceTable> = {
  'device-queue-setup': t('device-queue-setup', 'supported', {
    facility: 'VkInstance → VkPhysicalDevice → VkDevice with explicit queue families (compute is core)',
    imports: ['#include <vulkan/vulkan.h>', 'vkCreateInstance / vkEnumeratePhysicalDevices / vkCreateDevice'],
    versions: 'Core Vulkan 1.0+; features/extensions are queried per physical device and enabled at vkCreateDevice — nothing beyond core is implicit.',
    constructions: [
      r('vkCreateInstance + vkEnumeratePhysicalDevices', 'setup', 'documented', 'Instance first; enumerate physical devices and pick by properties/queue families, not by index assumption.'),
      r('vkGetPhysicalDeviceQueueFamilyProperties', 'capability query', 'documented', 'Queue families advertise flags (VK_QUEUE_COMPUTE_BIT etc.) and queue counts; a compute-capable family must be selected explicitly.'),
      r('vkCreateDevice(queueCreateInfos, enabledFeatures, enabledExtensions)', 'setup', 'documented', 'Queues, features, and device extensions are all requested here; unrequested features must not be used.'),
      r('vkGetPhysicalDeviceProperties / Features2 (pNext chain)', 'limits query', 'documented', 'Limits (workgroup sizes, shared memory, allocations) and feature structs are queried, never assumed from another device.'),
    ],
    operations: [
      r('vkGetDeviceQueue(device, familyIndex, queueIndex)', 'queue handle', 'documented', 'Queues are created with the device; there is no later queue creation.'),
      r('VkResult return codes (VK_ERROR_DEVICE_LOST etc.)', 'error model', 'documented', 'Errors are return values; device loss is a terminal state for the logical device.'),
    ],
    internals: [
      r('Validation layers (VK_LAYER_KHRONOS_validation)', 'opt-in layer', 'implementation-note', 'Validation is a layer enabled at instance creation, not core behavior; valid-usage violations without it are undefined behavior.'),
      r('Portability subset (e.g. MoltenVK on Apple platforms)', 'subset driver', 'not-guaranteed', 'A Vulkan implementation may expose a portability subset; full core feature/limit guarantees do not automatically hold there.'),
    ],
    orderSemantics: 'No implicit synchronization: work on different queues is unordered until semaphores/fences/barriers say otherwise.',
    pitfalls: [
      'Assuming queue family 0 supports compute, or that graphics+compute+transfer are one family.',
      'Using a feature/extension without querying support and enabling it at device creation.',
      'Treating validation-layer silence in release builds as proof of valid usage.',
    ],
    idiom: 'Enumerate, query properties/features/limits, enable exactly what is needed, keep validation layers on in development.',
    sources: SOURCES,
  }),
  'kernel-launch-dispatch': t('kernel-launch-dispatch', 'supported', {
    facility: 'SPIR-V compute shaders + VkPipeline (compute) + vkCmdDispatch into a command buffer',
    imports: ['vkCreateShaderModule (SPIR-V bytecode)', 'vkCmdBindPipeline / vkCmdBindDescriptorSets / vkCmdDispatch(cmd, x, y, z)'],
    versions: 'Compute pipelines and dispatch are core 1.0. Subgroup operations are core from 1.1 (feature-gated per operation class); subgroup size is a queried property.',
    constructions: [
      r('vkCreateShaderModule + VkComputePipelineCreateInfo', 'pipeline', 'documented', 'Shader is SPIR-V (compiled offline from GLSL/HLSL); entry point and specialization constants are fixed at pipeline creation.'),
      r('Descriptor set layout + pipeline layout + descriptor sets', 'bindings', 'documented', 'Buffers/images bind through descriptor sets matching the shader layout; push constants cover small per-dispatch data.'),
      r('layout(local_size_x = N) in shader / specialization constant', 'workgroup size', 'documented', 'Workgroup size is a shader/pipeline property bounded by queried limits (maxComputeWorkGroupSize/Invocations).'),
    ],
    operations: [
      r('vkCmdDispatch(cmd, groupCountX, groupCountY, groupCountZ)', 'async dispatch', 'documented', 'Recorded into a command buffer; executed on submit. Kernel guards tail invocations.'),
      r('vkCmdDispatchIndirect(cmd, buffer, offset)', 'GPU-driven', 'documented', 'Group counts read from a buffer; the buffer contents need a barrier before the dispatch reads them.'),
      r('vkQueueSubmit / vkQueueSubmit2', 'submission', 'documented', 'Command buffers submit to a queue with semaphore waits/signals and an optional fence.'),
    ],
    internals: [
      r('Subgroup size (subgroupSize property)', 'queried, not fixed', 'not-guaranteed', 'No portable subgroup width (32/64/...); query it, and full-subgroup execution needs the relevant feature — partial subgroups are allowed.'),
      r('Workgroup scheduling', 'any order', 'documented', 'Workgroups are independent; there is no grid-wide barrier in core Vulkan.'),
    ],
    orderSemantics: 'Commands record in order; execution dependencies between commands/submissions exist only where barriers and semaphores declare them.',
    pitfalls: [
      'Exceeding queried workgroup/dispatch limits: valid-usage violation, not a clean error.',
      'Updating descriptor sets or buffers still in use by submitted work.',
      'Assuming subgroup width or lockstep execution in core compute.',
    ],
    idiom: 'Offline SPIR-V, pipelines created up front, descriptor sets per frame-in-flight, dispatch sizes from queried limits, tail guards.',
    sources: SOURCES,
  }),
  'memory-allocation-transfers': t('memory-allocation-transfers', 'supported', {
    facility: 'VkBuffer + VkDeviceMemory from explicit memory types/heaps; staging buffers for host transfers',
    imports: ['vkCreateBuffer / vkGetBufferMemoryRequirements / vkAllocateMemory / vkBindBufferMemory', 'vkMapMemory / vkCmdCopyBuffer'],
    versions: 'Explicit memory is core: the application chooses memory type (device-local, host-visible, host-coherent) per allocation.',
    constructions: [
      r('vkCreateBuffer(size, usage) + memory requirements', 'allocation', 'documented', 'Usage flags declare every later use; requirements give size/alignment/memory-type bits.'),
      r('vkAllocateMemory(memoryTypeIndex) + vkBindBufferMemory', 'backing store', 'documented', 'One allocation can back many buffers at offsets; suballocation is the application\u2019s job.'),
      r('HOST_VISIBLE staging buffer', 'transfer path', 'documented', 'Upload/readback through mapped host-visible memory plus vkCmdCopyBuffer to device-local buffers.'),
    ],
    operations: [
      r('vkMapMemory / vkUnmapMemory', 'host access', 'documented', 'Only host-visible memory maps; non-coherent memory needs vkFlushMappedMemoryRanges / vkInvalidateMappedMemoryRanges.'),
      r('vkCmdCopyBuffer / vkCmdFillBuffer / vkCmdUpdateBuffer', 'GPU copy', 'documented', 'Recorded transfers; updateBuffer is size-limited and recorded inline.'),
      r('Buffer device address (core 1.2 feature)', 'pointer-like access', 'documented', 'Feature-gated: buffers created with SHADER_DEVICE_ADDRESS usage expose a device address for shader pointer access.'),
    ],
    internals: [
      r('maxMemoryAllocationCount limit', 'queried limit', 'documented', 'Simultaneous vkAllocateMemory calls are capped by a queried limit — allocate big blocks and suballocate.'),
      r('Unified memory behavior', 'implementation-specific', 'not-guaranteed', 'Whether device-local memory is host-visible (integrated GPUs) is a memory-type property to query, never an assumption.'),
    ],
    orderSemantics: 'Copies and dispatches order only via barriers/semaphores; host writes to mapped memory need flush (non-coherent) plus a submission dependency before GPU reads.',
    pitfalls: [
      'One vkAllocateMemory per buffer until the allocation-count limit is hit.',
      'Forgetting flush/invalidate on non-coherent host-visible memory.',
      'Freeing or rebinding memory still referenced by in-flight submissions.',
    ],
    idiom: 'Suballocate from large blocks per memory type; device-local storage, staging ring for transfers, barriers around copies.',
    sources: SOURCES,
  }),
  synchronization: t('synchronization', 'supported', {
    facility: 'Pipeline/memory barriers in command buffers; binary + timeline semaphores; fences for host waits',
    imports: ['vkCmdPipelineBarrier2 (synchronization2, core 1.3)', 'VkSemaphore (timeline, core 1.2) / VkFence'],
    versions: 'Explicit synchronization is the core model. Timeline semaphores are core 1.2; synchronization2 barriers are core 1.3 (extensions before that).',
    constructions: [
      r('vkCreateSemaphore (binary or timeline)', 'GPU-GPU sync', 'documented', 'Binary semaphores order queue submissions; timeline semaphores carry a monotonic counter host and queues can wait/signal.'),
      r('vkCreateFence', 'host sync', 'documented', 'Signaled when a submission completes; vkWaitForFences blocks the host.'),
    ],
    operations: [
      r('vkCmdPipelineBarrier2 (stage/access masks)', 'in-stream barrier', 'documented', 'Declares execution + memory dependencies between command ranges; the masks must name the actual stages/accesses.'),
      r('barrier() / memoryBarrier*() in GLSL (OpControlBarrier)', 'workgroup barrier', 'documented', 'Orders shared-memory (and named) accesses within the workgroup; must be in uniform control flow.'),
      r('vkQueueSubmit waits/signals + vkWaitForFences', 'submission sync', 'documented', 'Cross-queue ordering is semaphore wait/signal pairs; host completion is the fence.'),
    ],
    internals: [
      r('Vulkan memory model (core 1.2)', 'formal model', 'documented', 'Visibility is defined by happens-before through barriers/atomics with scopes and semantics — races without it are undefined.'),
      r('Implicit ordering within a queue', 'mostly absent', 'not-guaranteed', 'Same-queue submission order does not by itself make writes visible to later commands; barriers declare the dependency.'),
    ],
    orderSemantics: 'Everything is explicit: barriers inside a stream, semaphores between queues/submissions, fences to the host, barrier() inside a workgroup.',
    pitfalls: [
      'Missing or too-narrow stage/access masks: works on one driver, corrupts on another.',
      'Using vkDeviceWaitIdle as the synchronization strategy (correct but serializing).',
      'Barrier in non-uniform control flow.',
    ],
    idiom: 'Narrow barriers naming real dependencies, timeline semaphores for queue/host progress, fences per frame-in-flight — never waitIdle in the hot path.',
    sources: SOURCES,
  }),
  'workgroup-memory': t('workgroup-memory', 'supported', {
    facility: 'shared variables in GLSL / Workgroup storage class in SPIR-V, sized at shader compile time',
    imports: ['shared float tile[256]; // GLSL', 'barrier();'],
    versions: 'Core compute. Capacity is the queried maxComputeSharedMemorySize limit (spec-required minimum is small — query the device).',
    constructions: [
      r('shared T tile[N] (compile-time size)', 'static size', 'documented', 'Fixed at SPIR-V compile time (or via specialization constants); no dynamic shared-memory sizing per dispatch.'),
      r('maxComputeSharedMemorySize limit query', 'capacity', 'documented', 'Exceeding the queried limit is a pipeline-creation/valid-usage failure, so tile sizes derive from the limit.'),
    ],
    operations: [
      r('Cooperative load + barrier() phases', 'phase pattern', 'documented', 'Load tile → barrier → compute → barrier → next tile; barrier also orders shared accesses.'),
      r('Atomic counters in shared memory', 'on-chip RMW', 'documented', 'atomicAdd on shared variables for privatized histograms/reductions.'),
    ],
    internals: [
      r('Initial contents', 'undefined', 'not-guaranteed', 'Shared memory is not zero-initialized; every element must be written before it is read.'),
      r('Bank geometry', 'not specified', 'not-guaranteed', 'No bank model in the spec; padding/swizzling gains are implementation-note optimizations to measure per device.'),
    ],
    orderSemantics: 'Visible within the workgroup for the dispatch; barrier() between write and read phases.',
    pitfalls: [
      'Reading shared memory before writing it (no zero-init guarantee).',
      'Sizing tiles from another platform\u2019s shared-memory capacity.',
      'Missing barrier before tile overwrite.',
    ],
    idiom: 'Size tiles from the queried limit, write-then-barrier phases, privatize atomics in shared memory, measure padding per device.',
    sources: SOURCES,
  }),
  atomics: t('atomics', 'supported', {
    facility: 'GLSL atomic* functions / SPIR-V OpAtomic* on storage-buffer and shared variables',
    imports: ['atomicAdd(counter, 1u); // SSBO or shared', 'atomicCompSwap(ptr, compare, value);'],
    versions: '32-bit integer atomics are core. 64-bit atomics are a core-1.2 feature (shaderBufferInt64Atomics etc.); float atomics need VK_EXT_shader_atomic_float.',
    constructions: [
      r('atomic counters in storage buffers (SSBO)', 'global atomic', 'documented', 'Declared in shader storage blocks; scope/semantics follow the Vulkan memory model.'),
      r('atomics in shared memory', 'on-chip atomic', 'documented', 'Privatization target; merge to global once per workgroup.'),
    ],
    operations: [
      r('atomicAdd/Sub/Min/Max/And/Or/Xor/Exchange', 'RMW', 'documented', 'Return the old value; same-address updates serialize.'),
      r('atomicCompSwap (compare-exchange)', 'CAS', 'documented', 'Basis for float accumulation via bit-cast CAS loops where float atomics are absent.'),
      r('64-bit / float atomics (feature / extension)', 'wider RMW', 'documented', 'Only where the feature (int64) or VK_EXT_shader_atomic_float is queried and enabled — never assumed.'),
    ],
    internals: [
      r('Memory scope and semantics', 'explicit in SPIR-V', 'documented', 'Atomics carry scope (subgroup/workgroup/device) and acquire/release semantics; device scope is required for cross-workgroup communication.'),
      r('Contention', 'same-address serialization', 'documented', 'Hot global counters serialize; privatize per workgroup/subgroup.'),
    ],
    orderSemantics: 'Atomics on one location are mutually ordered; ordering other accesses requires the right scope/semantics or a barrier.',
    pitfalls: [
      'Assuming float or 64-bit atomics without the feature/extension check.',
      'Global atomic histogram under skew.',
      'Workgroup-scope atomics used for cross-workgroup flags.',
    ],
    idiom: 'Shared-memory privatized integer atomics, one global merge; CAS loops or fixed-point where float atomics are not enabled.',
    sources: SOURCES,
  }),
  'matrix-tensor-ops': t('matrix-tensor-ops', 'partial', {
    facility: 'No core matrix-multiply-accumulate; VK_KHR_cooperative_matrix extension (subgroup-scope coopmat) where supported',
    imports: ['#extension GL_KHR_cooperative_matrix : enable // GLSL', 'VK_KHR_cooperative_matrix device extension + feature enable'],
    versions: 'Extension, not core: support, matrix shapes, and component types are queried per device. Without it, GEMM is scalar/vector FMA tiling.',
    constructions: [
      r('Enable VK_KHR_cooperative_matrix + cooperativeMatrix feature', 'extension gate', 'documented', 'Ratified KHR extension; must be present in the device extension list and the feature enabled at vkCreateDevice.'),
      r('vkGetPhysicalDeviceCooperativeMatrixPropertiesKHR', 'capability query', 'documented', 'Enumerates supported M/N/K shapes, component types, and scope — shapes are implementation properties, not constants.'),
    ],
    operations: [
      r('coopmat load / mulAdd / store (GLSL)', 'cooperative MMA', 'documented', 'Fragment distributed across the subgroup; all invocations in scope must participate in uniform control flow.'),
      r('Tiled GEMM from FMA (fallback)', 'software MMA', 'documented', 'The portable path where the extension is absent; roofline peak is the FMA peak, not a matrix-unit peak.'),
      r('shaderFloat16 feature (core 1.2 feature)', 'half precision', 'documented', 'Feature-gated f16 arithmetic/storage, independent of cooperative matrix support.'),
    ],
    internals: [
      r('Fragment layout', 'opaque', 'not-guaranteed', 'Which invocation holds which elements is unspecified; only load/store through the API is portable.'),
      r('Matrix-unit throughput', 'device-specific', 'not-guaranteed', 'Extension presence does not promise a particular TFLOPS or that every shape hits dedicated matrix hardware.'),
    ],
    orderSemantics: 'Ordinary dispatch semantics plus subgroup-uniform participation for cooperative operations.',
    pitfalls: [
      'Hardcoding a cooperative-matrix shape from one vendor\u2019s device.',
      'Using coopmat without the extension/feature check and an FMA fallback.',
      'Sizing a portable Vulkan GEMM against matrix-unit TFLOPS.',
    ],
    idiom: 'Query shapes/types, dispatch coopmat kernels where supported, keep a tiled-FMA fallback, roofline each path separately.',
    sources: SOURCES,
  }),
  'profiling-debugging': t('profiling-debugging', 'partial', {
    facility: 'Validation layers + VK_EXT_debug_utils labels; timestamp queries core; counters via VK_KHR_performance_query extension',
    imports: ['VK_LAYER_KHRONOS_validation (instance layer)', 'vkCmdWriteTimestamp2 / VK_EXT_debug_utils object names + labels'],
    versions: 'Timestamps are core; validation/debug-utils/performance-query are layer/extension surfaces whose availability is queried, not guaranteed.',
    constructions: [
      r('Enable validation layer + debug messenger', 'validation', 'implementation-note', 'SDK layer, not core: catches valid-usage violations in development; absent in most production installs.'),
      r('vkCreateQueryPool (TIMESTAMP)', 'GPU timestamps', 'documented', 'Core query pool; timestampPeriod and valid bits are queried device/queue properties.'),
    ],
    operations: [
      r('vkCmdWriteTimestamp2 + vkGetQueryPoolResults', 'timing', 'documented', 'Per-command GPU timestamps read back after completion; availability/precision vary by queue family.'),
      r('Debug labels (vkCmdBeginDebugUtilsLabelEXT)', 'annotation', 'documented', 'Extension-gated names/labels surfaced in vendor profilers and validation messages.'),
      r('VK_KHR_performance_query counters', 'counters', 'documented', 'Extension: counter set is implementation-defined and must be enumerated; profiling lock may be required.'),
    ],
    internals: [
      r('Portable per-kernel counters (occupancy/bandwidth)', 'not in core', 'not-guaranteed', 'No core counter API; vendor tools/counters differ per implementation.'),
      r('Timestamp validity', 'queue-family property', 'not-guaranteed', 'Some queue families report zero timestamp valid bits — timestamps there are meaningless.'),
    ],
    orderSemantics: 'Timestamps order on the queue timeline; query results are read after the submission fence.',
    pitfalls: [
      'Assuming validation layers exist on end-user machines.',
      'Trusting timestamps from a queue family with no valid bits.',
      'Profiling wall-clock around vkQueueSubmit instead of GPU timestamps.',
    ],
    idiom: 'Validation + labels in development, timestamp queries for pass timing, vendor profiler for counters — each labeled by availability.',
    sources: SOURCES,
  }),
  'multi-device-collectives': t('multi-device-collectives', 'partial', {
    facility: 'Multiple physical devices and device groups (core 1.1) with peer memory; no collective operations in the spec',
    imports: ['vkEnumeratePhysicalDeviceGroups', 'vkGetDeviceGroupPeerMemoryFeatures / deviceMask in submissions'],
    versions: 'Device groups are core 1.1 (VK_KHR_device_group before). Collectives (all-reduce etc.) are not part of Vulkan at any version.',
    constructions: [
      r('One VkDevice per physical device', 'multi-device', 'documented', 'Independent devices with independent queues/memory; coordination is the application\u2019s, via host or external sync.'),
      r('Device group (linked identical devices)', 'device group', 'documented', 'A logical device spanning a group; submissions carry a device mask, shaders can address per-device resources.'),
    ],
    operations: [
      r('Peer memory access within a device group', 'peer access', 'documented', 'Feature-queried per heap: peer read/write/copy between group devices where the implementation supports it.'),
      r('External memory/semaphore extensions', 'interop', 'documented', 'VK_KHR_external_memory/semaphore share allocations and synchronization with other APIs/processes — extension-gated.'),
      r('Collectives (all-reduce etc.)', 'absent', 'documented', 'No communicators or collective operations; build them from copies, barriers, and semaphores, or use a library above Vulkan.'),
    ],
    internals: [
      r('Interconnect topology/bandwidth', 'not exposed', 'not-guaranteed', 'The spec exposes peer-access feature bits, not link topology or bandwidth guarantees.'),
      r('Device-group availability', 'implementation-specific', 'not-guaranteed', 'Most single-GPU systems expose a group of one; multi-device groups are not a portable assumption.'),
    ],
    orderSemantics: 'Per-device queues order independently; cross-device ordering is semaphores (external where needed) plus host coordination.',
    pitfalls: [
      'Designing around NCCL-style collectives that Vulkan does not provide.',
      'Assuming peer memory access without querying peer-memory features.',
      'Assuming a device group larger than one exists.',
    ],
    idiom: 'Single-device design by default; explicit multi-device with per-device queues, peer copies where queried, collectives built or library-provided above the API.',
    sources: SOURCES,
  }),
}
