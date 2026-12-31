/**
 * Links for the free-text source lines in the Language Library and
 * GPU Platforms reference tables. Every URL is copied from the
 * SOURCE_REGISTRY entry for the same source (tests/reaudit.spec.ts
 * enforces that) — the registry itself is not imported, to keep it
 * out of the client bundle. A line with no URL on record stays
 * plain text: local headers, CPython/OpenJDK/Go/V8 source
 * references, ECMAScript, snippet-run notes, and documents the
 * repo has no URL for.
 */

/** Whole line names one specific registered document. */
export const EXACT_SOURCE_URLS: Record<string, string> = {
  'NVIDIA CUDA C++ Programming Guide (official, version-pinned CUDA 12.8.0 archive)':
    'https://docs.nvidia.com/cuda/archive/12.8.0/cuda-c-programming-guide/contents.html',
  'NVIDIA CUDA C++ Best Practices Guide (official, version-pinned CUDA 12.8.0 archive)':
    'https://docs.nvidia.com/cuda/archive/12.8.0/cuda-c-best-practices-guide/',
  'NVIDIA Nsight Compute documentation (official)':
    'https://docs.nvidia.com/nsight-compute/',
  'NVIDIA NCCL Documentation (official, version-pinned NCCL 2.28.9 archive)':
    'https://docs.nvidia.com/deeplearning/nccl/archives/nccl_2289/user-guide/docs/usage/collectives.html',
  'Apple Metal documentation — Performing calculations on a GPU (official)':
    'https://developer.apple.com/documentation/metal/performing-calculations-on-a-gpu',
  'Apple Metal Shading Language Specification (official)':
    'https://developer.apple.com/metal/Metal-Shading-Language-Specification.pdf',
  'W3C WebGPU specification (official, Candidate Recommendation track)':
    'https://www.w3.org/TR/webgpu/',
  'W3C WebGPU Shading Language (WGSL) specification (official)':
    'https://www.w3.org/TR/WGSL/',
  'AMD HIP documentation — HIP C++ language extensions (official)':
    'https://rocm.docs.amd.com/projects/HIP/en/latest/how-to/hip_cpp_language_extensions.html',
  'AMD ROCm documentation — GPU programming on ROCm (official)':
    'https://rocmdocs.amd.com/en/latest/reference/hip-programming.html',
  'Khronos Vulkan API specification (official, core + registered extensions)':
    'https://docs.vulkan.org/spec/latest/index.html',
  'Microsoft Direct3D 12 programming guide + reference (official documentation, Windows-only)':
    'https://learn.microsoft.com/en-us/windows/win32/direct3d12/directx-12-programming-guide',
  'Microsoft DirectML documentation (official documentation, Windows-only)':
    'https://learn.microsoft.com/en-us/windows/win32/api/_directml/',
  'Triton documentation (official, triton-lang.org — programming guide, tutorials, language API)':
    'https://triton-lang.org/',
  'Khronos OpenCL specification (official)':
    'https://registry.khronos.org/OpenCL/specs/unified/html/OpenCL_C.html',
  'Khronos SYCL 2020 specification (official)':
    'https://registry.khronos.org/SYCL/specs/sycl-2020/html/sycl-2020.html',
  'Intel oneAPI documentation (official, vendor layer)':
    'https://www.intel.com/content/www/us/en/docs/oneapi/programming-guide/2024-2/onednn-usage.html',
  'OpenJDK source: java.util.HashMap (implementation-specific)':
    'https://raw.githubusercontent.com/openjdk/jdk/jdk-21-ga/src/java.base/share/classes/java/util/HashMap.java',
}

/**
 * Line starts with a publisher's name: only that name is linked, to
 * the publisher's documentation home — the specific page or section
 * stays as text, so the link does not claim to open it.
 */
export const PUBLISHER_SOURCE_URLS: ReadonlyArray<readonly [string, string]> = [
  ['cppreference', 'https://en.cppreference.com/w/cpp'],
  ['Python documentation', 'https://docs.python.org/3/library/'],
  ['Python docs', 'https://docs.python.org/3/library/'],
  ['docs.python.org', 'https://docs.python.org/3/library/'],
  ['MDN Web Docs', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript'],
  ['MDN', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript'],
  // Registry entry mdn-javascript covers the ECMAScript spec too.
  ['ECMAScript', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript'],
  ['ECMA-262', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript'],
  ['Oracle Java SE', 'https://docs.oracle.com/en/java/javase/21/docs/api/'],
  ['Go language specification', 'https://go.dev/doc/'],
  ['Go language spec', 'https://go.dev/doc/'],
  ['Go specification', 'https://go.dev/doc/'],
  ['Go spec', 'https://go.dev/doc/'],
  ['Node.js docs', 'https://nodejs.org/api/'],
]

export interface LinkedSource {
  before: string
  linkText: string
  after: string
  url: string
}

export function linkReferenceSource(text: string): LinkedSource | null {
  const exact = EXACT_SOURCE_URLS[text]
  if (exact) return { before: '', linkText: text, after: '', url: exact }
  // A Go host/path written in the line is already the address.
  const go = /(?<![\w.])(?:pkg\.)?go\.dev(?:\/[\w-]+(?:[./][\w-]+)*)?/.exec(text)
  if (go) {
    return {
      before: text.slice(0, go.index),
      linkText: go[0],
      after: text.slice(go.index + go[0].length),
      url: `https://${go[0]}`,
    }
  }
  for (const [name, url] of PUBLISHER_SOURCE_URLS) {
    if (!text.startsWith(name)) continue
    return { before: '', linkText: name, after: text.slice(name.length), url }
  }
  return null
}
