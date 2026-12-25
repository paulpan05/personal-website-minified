import type { Flashcard, QuizQuestion } from '@/lib/study/types'
import {
  GPU_PLATFORMS,
  GPU_PLATFORM_FAMILIES,
  GPU_PLATFORM_LABELS,
  gpuPlatformUnitId,
  type GpuPlatform,
} from './platforms'
import { GPU_PLATFORM_TABLES } from './platform-tables'

/**
 * GPU Platforms assessment: coverage-derived from the reference
 * tables, following the Language Library pattern (checklist = table
 * rows). Every construction/operation/internal row maps to one
 * flashcard (recall of the facility + its guarantee label); every
 * family×platform table maps to quiz items discriminating
 * guarantee/support distinctions its rows and pitfalls name.
 * Counts are an output of table coverage, never a quota. unitId
 * carries `<family>/<platform>`; progress section 'gpu-platforms'.
 */

const SOURCE_ID: Record<GpuPlatform, string> = {
  cuda: 'cuda-programming-guide-12-8',
  metal: 'apple-metal-docs',
  webgpu: 'w3c-webgpu-spec',
  hip: 'amd-hip-docs',
  vulkan: 'khronos-vulkan-spec',
  directx: 'microsoft-direct3d12-docs',
  triton: 'triton-docs',
  'opencl-sycl': 'khronos-opencl-spec',
}

const FAMILY_SOURCE_ID: Partial<Record<string, Partial<Record<GpuPlatform, string>>>> = {
  'multi-device-collectives': { cuda: 'nccl-docs-2-28-9', hip: 'amd-rocm-docs' },
  'profiling-debugging': {
    cuda: 'nsight-compute-docs',
    hip: 'amd-rocm-docs',
    directx: 'microsoft-pix-docs',
  },
  'matrix-tensor-ops': { directx: 'microsoft-directml-docs' },
  'kernel-launch-dispatch': { webgpu: 'w3c-wgsl-spec', metal: 'apple-msl-spec' },
  'workgroup-memory': { webgpu: 'w3c-wgsl-spec', metal: 'apple-msl-spec' },
  atomics: { webgpu: 'w3c-wgsl-spec', metal: 'apple-msl-spec' },
  synchronization: { webgpu: 'w3c-wgsl-spec', metal: 'apple-msl-spec' },
}

// The SYCL track cites its OpenCL and oneAPI layers inside units:
// its rows distinguish OpenCL, SYCL, and the oneAPI vendor layer,
// so no single source covers a card.
const EXTRA_SOURCE_IDS: Partial<Record<GpuPlatform, string[]>> = {
  'opencl-sycl': ['khronos-sycl-spec', 'intel-oneapi-docs'],
}

function sourceRef(family: string, platform: GpuPlatform, locator: string) {
  return {
    sourceRefs: [
      {
        sourceId: FAMILY_SOURCE_ID[family]?.[platform] ?? SOURCE_ID[platform],
        locator,
      },
      ...(EXTRA_SOURCE_IDS[platform] ?? []).map((sourceId) => ({
        sourceId,
        locator,
      })),
    ],
  }
}

function build(): { cards: Flashcard[]; quiz: QuizQuestion[] } {
  const cards: Flashcard[] = []
  const quiz: QuizQuestion[] = []
  for (const family of GPU_PLATFORM_FAMILIES) {
    for (const platform of GPU_PLATFORMS) {
      const table = GPU_PLATFORM_TABLES[family.id]?.[platform]
      if (!table) continue
      const unitId = gpuPlatformUnitId(family.id, platform)
      const label = GPU_PLATFORM_LABELS[platform]
      const rows = [
        ...table.entry.constructions.map((row) => ({ ...row, group: 'Construction' })),
        ...table.entry.operations.map((row) => ({ ...row, group: 'Call' })),
        ...table.entry.internals.map((row) => ({ ...row, group: 'Internal' })),
      ]
      rows.forEach((row, i) => {
        cards.push({
          id: `gpuplat-${family.id}-${platform}-c${i + 1}`,
          unitId,
          front: `${label} · ${family.title} · ${row.group}: ${row.op} — semantics and guarantee?`,
          back: `${row.note} Guarantee: ${row.guarantee}${row.complexity !== '—' ? ` · Cost: ${row.complexity}` : ''}.`,
          ...sourceRef(family.id, platform, `${family.title} (${label})`),
        })
      })
      // Quiz 1: guarantee discrimination on the least-guaranteed row.
      const weakest =
        rows.find((row) => row.guarantee === 'not-guaranteed') ??
        rows.find((row) => row.guarantee === 'implementation-note') ??
        rows[0]
      if (weakest) {
        const correct = `${weakest.note} (label: ${weakest.guarantee})`
        const distractors = [
          'It is guaranteed identical on every GPU platform.',
          'It synchronizes the whole device/grid.',
          'It is not supported on this platform at all.',
        ]
        const correctIdx = (family.id.length + platform.length) % 4
        const options = [...distractors]
        options.splice(correctIdx, 0, correct)
        quiz.push({
          id: `gpuplat-${family.id}-${platform}-q1`,
          unitId,
          question: `${label} · ${family.title}: which statement about “${weakest.op}” is correct?`,
          options,
          correct: correctIdx,
          explanation: `The table labels this ${weakest.guarantee}: ${table.guaranteeLegend[weakest.guarantee]}. Cross-platform identity, implicit device synchronization, and absence are the three classic misreadings.`,
          ...sourceRef(family.id, platform, `${family.title} (${label})`),
        })
      }
      // Quiz 2: pitfall discrimination.
      const pitfall = table.entry.pitfalls[0]
      if (pitfall) {
        const correctIdx = (family.id.length * 2 + platform.length) % 4
        const options = [
          table.entry.idiom,
          table.entry.orderSemantics,
          `Facility: ${table.entry.facility}.`,
        ]
        options.splice(correctIdx, 0, pitfall)
        quiz.push({
          id: `gpuplat-${family.id}-${platform}-q2`,
          unitId,
          question: `${label} · ${family.title}: which of these is a documented pitfall?`,
          options,
          correct: correctIdx,
          explanation: `Pitfall: ${pitfall} The other options are the idiom, the ordering semantics, and the facility description — none is a failure mode.`,
          ...sourceRef(family.id, platform, `${family.title} (${label})`),
        })
      }
      // Quiz 3 (only where support is not full): support-status discrimination.
      if (table.support !== 'supported') {
        const correct =
          table.support === 'not-supported'
            ? `Not supported: ${table.entry.facility}.`
            : `Partially supported: ${table.entry.facility}.`
        const correctIdx = (family.id.length + platform.length * 3) % 4
        const options = [
          'Fully supported with the same API shape as the other platforms.',
          'Supported only through a third-party compatibility layer.',
          'Supported, but hidden behind a toggle that hides other tracks.',
        ]
        options.splice(correctIdx, 0, correct)
        quiz.push({
          id: `gpuplat-${family.id}-${platform}-q3`,
          unitId,
          question: `${label} · ${family.title}: what is the support status?`,
          options,
          correct: correctIdx,
          explanation: `The track states it explicitly rather than omitting the combination: ${correct}`,
          ...sourceRef(family.id, platform, `${family.title} (${label})`),
        })
      }
    }
  }
  return { cards, quiz }
}

const built = build()
export const GPU_PLATFORM_CARDS: Flashcard[] = built.cards
export const GPU_PLATFORM_QUIZ: QuizQuestion[] = built.quiz
