import type { Flashcard, QuizQuestion } from '@/lib/study/types'
import {
  GPU_PLATFORMS,
  GPU_PLATFORM_FAMILIES,
  GPU_PLATFORM_LABELS,
  gpuPlatformUnitId,
  type GpuPlatform,
} from '@/lib/study/gpu/platforms'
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
 *
 * Answer-cue discipline (Dec 30, 2026 audit F-38/F-40): every
 * option in an item carries the same form, so formatting cannot
 * mark the key. Q1 options are the same row note under four
 * guarantee labels (only the label discriminates); Q2 distractors
 * are the same family's documented pitfalls on other platform
 * tracks, chosen for comparable length; Q3 options are four
 * parallel support-status statements with the facility detail in
 * the explanation. No option is the lone carrier of "(label: …)",
 * a "Partially/Not supported:" prefix, or the shortest text by
 * construction.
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

const GUARANTEE_LABELS = [
  'documented',
  'implementation-note',
  'not-guaranteed',
  // The classic misreading: assuming a facility behaves identically
  // on every platform. Not a label the tables ever assign.
  'guaranteed-everywhere',
] as const

const SUPPORT_OPTIONS: Record<string, string> = {
  supported:
    'Fully supported on this platform with its own complete API surface.',
  partial:
    'Partially supported on this platform, with gaps the track states.',
  'not-supported':
    'Not supported on this platform; the absence is stated explicitly.',
  'compatibility-layer':
    'Supported only through a third-party compatibility layer here.',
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
          ...sourceRef(
            family.id,
            platform,
            `${family.title} (${label}): ${row.op}`,
          ),
        })
      })
      // Quiz 1: guarantee discrimination on the least-guaranteed row.
      // All four options state the same note; only the guarantee
      // label differs, so neither length nor a lone "(label: …)"
      // suffix can mark the key.
      const weakest =
        rows.find((row) => row.guarantee === 'not-guaranteed') ??
        rows.find((row) => row.guarantee === 'implementation-note') ??
        rows[0]
      if (weakest) {
        const correctIdx = (family.id.length + platform.length) % 4
        const labels = GUARANTEE_LABELS.filter(
          (l) => l !== weakest.guarantee,
        )
        const options = labels.map(
          (l) => `${weakest.note} (label: ${l})`,
        )
        options.splice(
          correctIdx,
          0,
          `${weakest.note} (label: ${weakest.guarantee})`,
        )
        quiz.push({
          id: `gpuplat-${family.id}-${platform}-q1`,
          unitId,
          question: `${label} · ${family.title}: which statement about “${weakest.op}” is correct?`,
          options,
          correct: correctIdx,
          explanation: `The table labels this ${weakest.guarantee}: ${table.guaranteeLegend[weakest.guarantee]}. The other labels overclaim: documented means the specification states it, implementation-note means current implementations do it without a portable promise, and no row is guaranteed identical on every platform.`,
          ...sourceRef(
            family.id,
            platform,
            `${family.title} (${label}): ${weakest.op}`,
          ),
        })
      }
      // Quiz 2: pitfall discrimination. Distractors are the same
      // family's documented pitfalls on other platform tracks —
      // same statement form, comparable length (nearest lengths
      // chosen deterministically) — so the key is not the lone
      // short failure-mode text among idiom/order/facility prose.
      const pitfall = table.entry.pitfalls[0]
      if (pitfall) {
        // Punctuation-only variants of the key (e.g. hyphenated vs
        // spaced) are the same answer; never offer both.
        const norm = (s: string) =>
          s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()
        const others = GPU_PLATFORMS.filter((p) => p !== platform)
          .map((p) => GPU_PLATFORM_TABLES[family.id]?.[p]?.entry.pitfalls[0])
          .filter(
            (p): p is string =>
              p !== undefined && p !== '' && norm(p) !== norm(pitfall),
          )
          .sort(
            (a, b) =>
              Math.abs(a.length - pitfall.length) -
                Math.abs(b.length - pitfall.length) ||
              a.localeCompare(b),
          )
        const seen = new Set<string>()
        const distractors = others
          .filter((o) => {
            const n = norm(o)
            if (seen.has(n)) return false
            seen.add(n)
            return true
          })
          .slice(0, 3)
        const correctIdx = (family.id.length * 2 + platform.length) % 4
        const options = [...distractors]
        options.splice(correctIdx, 0, pitfall)
        quiz.push({
          id: `gpuplat-${family.id}-${platform}-q2`,
          unitId,
          question: `${label} · ${family.title}: which of these is the documented pitfall for this track?`,
          options,
          correct: correctIdx,
          explanation: `Pitfall on the ${label} track: ${pitfall} The other options are documented pitfalls for this family on other platform tracks, not this one.`,
          ...sourceRef(
            family.id,
            platform,
            `${family.title} (${label}): pitfalls`,
          ),
        })
      }
      // Quiz 3 (only where support is not full): support-status
      // discrimination. Four parallel status statements of
      // comparable length; the facility detail that proves the
      // status lives in the explanation, not only in the key.
      if (table.support !== 'supported') {
        const correctIdx = (family.id.length + platform.length * 3) % 4
        const options = Object.entries(SUPPORT_OPTIONS)
          .filter(([status]) => status !== table.support)
          .map(([, text]) => text)
        options.splice(correctIdx, 0, SUPPORT_OPTIONS[table.support])
        quiz.push({
          id: `gpuplat-${family.id}-${platform}-q3`,
          unitId,
          question: `${label} · ${family.title}: what is the support status?`,
          options,
          correct: correctIdx,
          explanation: `The track states it explicitly rather than omitting the combination: ${table.entry.facility}`,
          ...sourceRef(
            family.id,
            platform,
            `${family.title} (${label}): support status`,
          ),
        })
      }
    }
  }
  return { cards, quiz }
}

const built = build()
export const GPU_PLATFORM_CARDS: Flashcard[] = built.cards
export const GPU_PLATFORM_QUIZ: QuizQuestion[] = built.quiz
