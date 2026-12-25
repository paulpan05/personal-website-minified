import type {
  GpuPlatform,
  GpuPlatformReferenceTable,
} from './platforms'
import { CUDA_TABLES } from './platform-cuda'
import { HIP_TABLES } from './platform-hip'
import { METAL_TABLES } from './platform-metal'
import { WEBGPU_TABLES } from './platform-webgpu'
import { VULKAN_TABLES } from './platform-vulkan'
import { DIRECTX_TABLES } from './platform-directx'
import { TRITON_TABLES } from './platform-triton'
import { OPENCL_SYCL_TABLES } from './platform-opencl-sycl'

/**
 * GPU Platforms reference tables: families × platforms, one table
 * per combination, authored separately per platform track (never
 * combined, except the owner-directed combined OpenCL/SYCL/oneAPI
 * track, whose tables distinguish the layers). Every family has a
 * table on every platform; where a
 * platform lacks the facility, the table says so explicitly with
 * support 'partial'/'not-supported' instead of omitting the track.
 */
export const GPU_PLATFORM_TABLES: Record<
  string,
  Partial<Record<GpuPlatform, GpuPlatformReferenceTable>>
> = {}

for (const tables of [
  CUDA_TABLES,
  METAL_TABLES,
  WEBGPU_TABLES,
  HIP_TABLES,
  VULKAN_TABLES,
  DIRECTX_TABLES,
  TRITON_TABLES,
  OPENCL_SYCL_TABLES,
]) {
  for (const [family, table] of Object.entries(tables)) {
    GPU_PLATFORM_TABLES[family] ??= {}
    GPU_PLATFORM_TABLES[family][table.platform] = table
  }
}
