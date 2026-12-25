/**
 * GPU Platforms structure: topic families × platform tracks, the
 * Language Library shape applied to GPU APIs (Dec 24, 2026 owner
 * direction). The vendor-neutral concepts live in the `gpu` section
 * (/gpu); this section (/gpu/platforms) holds the per-platform
 * surfaces — CUDA, Metal, WebGPU/WGSL, HIP/ROCm, Vulkan,
 * DirectX/DirectML (Windows-only), Triton, and the combined
 * OpenCL/SYCL/oneAPI track (owner direction Dec 24, 2026: one
 * combined track, layers distinguished in its tables) — as
 * separate tracks, all shown, never combined beyond that one
 * owner-directed combination and never hidden behind a
 * toggle/filter (owner rule from the Language Library).
 *
 * Videos live in the private R2 bucket `study-lectures` under
 * `gpu-platforms/<family>/<platform>/<file>` (same six files as
 * unit lectures); the only ingress is
 * GET|HEAD /api/gpu-platform/[family]/[platform]/[file].
 * Per-family×platform video metadata is server-side only: each
 * registers a `gpu-platforms/<family>/<platform>/metadata.json`
 * sidecar in R2, aggregated by GET /api/video-metadata (see
 * lectures.ts). A family×platform with no sidecar renders the
 * explicit "generating" state, never a placeholder player.
 * Reference tables are bundled in platform-tables.ts; assessment
 * (cards/quiz per family×platform, derived from the tables) is in
 * platform-assessment.ts, progress under section 'gpu-platforms'.
 */

export const GPU_PLATFORMS = [
  'cuda',
  'metal',
  'webgpu',
  'hip',
  'vulkan',
  'directx',
  'triton',
  'opencl-sycl',
] as const

export type GpuPlatform = (typeof GPU_PLATFORMS)[number]

export const GPU_PLATFORM_LABELS: Record<GpuPlatform, string> = {
  cuda: 'CUDA',
  metal: 'Metal',
  webgpu: 'WebGPU / WGSL',
  hip: 'HIP / ROCm',
  vulkan: 'Vulkan',
  directx: 'DirectX / DirectML',
  triton: 'Triton',
  'opencl-sycl': 'OpenCL / SYCL / oneAPI',
}

export function isGpuPlatform(value: unknown): value is GpuPlatform {
  return (GPU_PLATFORMS as readonly string[]).includes(value as string)
}

export interface GpuPlatformFamily {
  id: string
  title: string
  blurb: string
  /** Vendor-neutral concept unit ids this family applies (links both ways). */
  relatedUnits: string[]
}

export const GPU_PLATFORM_FAMILIES: GpuPlatformFamily[] = [
  {
    id: 'device-queue-setup',
    title: 'Device & queue setup',
    blurb:
      'Enumerating/selecting a device, creating queues/streams, capability and limit queries, error model at setup time.',
    relatedUnits: ['gpu-execution-model', 'async-queues-graphs'],
  },
  {
    id: 'kernel-launch-dispatch',
    title: 'Kernel launch & dispatch',
    blurb:
      'Kernel declaration, grid/workgroup geometry, argument binding, submission, and what is validated when.',
    relatedUnits: ['gpu-execution-model', 'coalescing-divergence-banks'],
  },
  {
    id: 'memory-allocation-transfers',
    title: 'Memory allocation & transfers',
    blurb:
      'Device allocations, host staging, copies, unified/shared memory, alignment and lifetime rules.',
    relatedUnits: ['gpu-architecture-roofline', 'gpu-execution-model'],
  },
  {
    id: 'synchronization',
    title: 'Synchronization',
    blurb:
      'Workgroup barriers, events/fences, queue ordering, memory visibility, and host synchronization points.',
    relatedUnits: ['gpu-execution-model', 'async-queues-graphs'],
  },
  {
    id: 'workgroup-memory',
    title: 'Shared / workgroup memory',
    blurb:
      'On-chip scratchpad declaration (static/dynamic), sizing limits, bank behavior, and barrier pairing.',
    relatedUnits: ['coalescing-divergence-banks', 'tiling-onchip-matmul'],
  },
  {
    id: 'atomics',
    title: 'Atomics',
    blurb:
      'Atomic operations and scopes, memory ordering, contention behavior, and deterministic alternatives.',
    relatedUnits: ['parallel-patterns'],
  },
  {
    id: 'matrix-tensor-ops',
    title: 'Matrix / tensor operations',
    blurb:
      'Matrix-multiply-accumulate surfaces where the platform has them, fragment layouts, precision and alignment rules — and explicit absence where it does not.',
    relatedUnits: ['matrix-units-low-precision', 'tiling-onchip-matmul'],
  },
  {
    id: 'profiling-debugging',
    title: 'Profiling & debugging',
    blurb:
      'Timeline and per-kernel profilers, counters, validation layers, and debugging tools per platform.',
    relatedUnits: ['multi-gpu-topology-profiling', 'occupancy-latency-hiding'],
  },
  {
    id: 'multi-device-collectives',
    title: 'Multi-device & collectives',
    blurb:
      'Multiple devices, peer access, collective libraries and calling contracts — and explicit absence where the platform has none.',
    relatedUnits: ['collectives-cost-models', 'multi-gpu-topology-profiling'],
  },
]

export function gpuPlatformFamily(id: string): GpuPlatformFamily | null {
  return GPU_PLATFORM_FAMILIES.find((f) => f.id === id) ?? null
}

/** Families applying a concept unit, for Learn-view links. */
export function gpuPlatformFamiliesForUnit(
  unitId: string,
): GpuPlatformFamily[] {
  return GPU_PLATFORM_FAMILIES.filter((f) =>
    f.relatedUnits.includes(unitId),
  )
}

/** Same-origin API URL for a platform lecture file (signed-token gated). */
export function gpuPlatformFileUrl(
  familyId: string,
  platform: GpuPlatform,
  file: string,
): string {
  return `/api/gpu-platform/${familyId}/${platform}/${file}`
}

/** Assessment unitId for one family×platform (cards/quiz scope). */
export function gpuPlatformUnitId(
  familyId: string,
  platform: GpuPlatform,
): string {
  return `${familyId}/${platform}`
}

/** Reference-table row: one operation/construction/internal fact. */
export interface GpuPlatformTableRow {
  op: string
  /** Cost/complexity note, or '—' where not applicable. */
  complexity: string
  /** documented | implementation-note | not-guaranteed */
  guarantee: string
  note: string
}

export type GpuPlatformSupport = 'supported' | 'partial' | 'not-supported'

export interface GpuPlatformReferenceTable {
  family: string
  platform: GpuPlatform
  support: GpuPlatformSupport
  relatedUnits: string[]
  guaranteeLegend: Record<string, string>
  entry: {
    platform: string
    facility: string
    imports: string[]
    versions: string
    constructions: GpuPlatformTableRow[]
    operations: GpuPlatformTableRow[]
    internals: GpuPlatformTableRow[]
    orderSemantics: string
    pitfalls: string[]
    idiom: string
    sources: string[]
  }
}

export const GPU_PLATFORM_GUARANTEE_LEGEND: Record<string, string> = {
  documented: 'stated in the official documentation/specification',
  'implementation-note':
    'true of current implementations or vendor guidance, not a portable guarantee',
  'not-guaranteed':
    'explicitly not promised; relying on it is a portability/correctness bug',
}
