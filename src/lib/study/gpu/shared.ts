import type {
  CitationFields,
  CitedBullet,
  Flashcard,
  QuizQuestion,
  SourceLink,
} from '@/lib/study/types'

/**
 * GPU Systems (vendor-neutral concepts) shared sources + citation helpers (Dec 24, 2026).
 * Vetted spine: PMPP 4th ed. (canonical textbook), Roofline (CACM
 * 2009), FlashAttention (NeurIPS 2022) / FlashAttention-2 (ICLR
 * 2024), Narayanan et al. (SC 2021), and NVIDIA official
 * documentation version-pinned (CUDA 12.8.0 archive, NCCL 2.28.9
 * archive). Per-generation specifications are fast-staling: they
 * live only in the dated Reference-tab appendix (as of Dec 24,
 * 2026), never as durable claims in unit bullets.
 */

function src(title: string, url: string, kind: string): SourceLink {
  return { title, url, kind }
}

export const GPU_SOURCES = {
  pmpp: src(
    'Programming Massively Parallel Processors: A Hands-on Approach, 4th edition (Hwu, Kirk & El Hajj, Morgan Kaufmann, 2022)',
    'https://www.sciencedirect.com/book/monograph/9780323912310/programming-massively-parallel-processors',
    'canonical textbook (assigned)',
  ),
  roofline: src(
    'Williams, Waterman & Patterson, “Roofline: An Insightful Visual Performance Model for Multicore Architectures,” Communications of the ACM 52(4), 2009, pp. 65–76',
    'https://doi.org/10.1145/1498765.1498785',
    'peer-reviewed paper',
  ),
  cudaGuide: src(
    'NVIDIA CUDA C++ Programming Guide (official documentation, version-pinned: CUDA 12.8.0 archive)',
    'https://docs.nvidia.com/cuda/archive/12.8.0/cuda-c-programming-guide/contents.html',
    'official documentation (version-pinned)',
  ),
  cudaBestPractices: src(
    'NVIDIA CUDA C++ Best Practices Guide (official documentation, version-pinned: CUDA 12.8.0 archive)',
    'https://docs.nvidia.com/cuda/archive/12.8.0/cuda-c-best-practices-guide/',
    'official documentation (version-pinned)',
  ),
  hopperTuning: src(
    'NVIDIA Hopper Tuning Guide (official documentation, version-pinned: CUDA 12.8.0 archive)',
    'https://docs.nvidia.com/cuda/archive/12.8.0/pdf/Hopper_Tuning_Guide.pdf',
    'official documentation (version-pinned)',
  ),
  flashAttention: src(
    'Dao, Fu, Ermon, Rudra & Ré, “FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness,” NeurIPS 2022 (arXiv:2205.14135)',
    'https://arxiv.org/abs/2205.14135',
    'peer-reviewed paper',
  ),
  flashAttention2: src(
    'Dao, “FlashAttention-2: Faster Attention with Better Parallelism and Work Partitioning,” ICLR 2024 (arXiv:2307.08691)',
    'https://proceedings.iclr.cc/paper_files/paper/2024/file/98ed250b203d1ac6b24bbcf263e3d4a7-Paper-Conference.pdf',
    'peer-reviewed paper',
  ),
  nccl: src(
    'NVIDIA NCCL Documentation — Collective Operations (official documentation, version-pinned: NCCL 2.28.9 archive)',
    'https://docs.nvidia.com/deeplearning/nccl/archives/nccl_2289/user-guide/docs/usage/collectives.html',
    'official documentation (version-pinned)',
  ),
  narayanan: src(
    'Narayanan et al., “Efficient Large-Scale Language Model Training on GPU Clusters Using Megatron-LM,” SC 2021 (arXiv:2104.04473)',
    'https://doi.org/10.1145/3458817.3476209',
    'peer-reviewed paper',
  ),
  h100: src(
    'NVIDIA H100 Tensor Core GPU product specifications (official; dated appendix source, as of Dec 24, 2026)',
    'https://www.nvidia.com/en-us/data-center/h100.html',
    'official documentation (dated appendix)',
  ),
  a100: src(
    'NVIDIA A100 Tensor Core GPU datasheet (official; dated appendix source, as of Dec 24, 2026)',
    'https://images.nvidia.com/data-center/a100/a100-datasheet.pdf',
    'official documentation (dated appendix)',
  ),
  nsightCompute: src(
    'NVIDIA Nsight Compute documentation (official documentation)',
    'https://docs.nvidia.com/nsight-compute/',
    'official documentation',
  ),
}

const ref =
  (sourceId: string) =>
  (locator: string): CitationFields => ({
    sourceRefs: [{ sourceId, locator }],
  })

export const pmppRef = ref('pmpp-4e')
export const rooflineRef = ref('roofline-cacm-2009')
export const cudaGuideRef = ref('cuda-programming-guide-12-8')
export const bestPracticesRef = ref('cuda-best-practices-12-8')
export const hopperRef = ref('hopper-tuning-guide-12-8')
export const flashRef = ref('flashattention-neurips-2022')
export const flash2Ref = ref('flashattention2-iclr-2024')
export const ncclRef = ref('nccl-docs-2-28-9')
export const narayananRef = ref('narayanan-sc-2021')
export const nsightRef = ref('nsight-compute-docs')

export const synth = (justification: string): CitationFields => ({
  synthesis: { justification },
})

/** One cited unit bullet. */
export const b = (text: string, cite: CitationFields): CitedBullet => ({
  text,
  ...cite,
})

export const card = (
  unitId: string,
  id: string,
  front: string,
  back: string,
  cite: CitationFields,
): Flashcard => ({ id: `${unitId}-${id}`, unitId, front, back, ...cite })

export const quiz = (
  unitId: string,
  id: string,
  question: string,
  options: string[],
  correct: number,
  explanation: string,
  cite: CitationFields,
): QuizQuestion => ({
  id: `${unitId}-${id}`,
  unitId,
  question,
  options,
  correct,
  explanation,
  ...cite,
})
