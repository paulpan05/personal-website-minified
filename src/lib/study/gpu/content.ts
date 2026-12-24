import type {
  Flashcard,
  PracticePrompt,
  QuizQuestion,
  StudyUnit,
} from '@/lib/study/types'
import { CARDS_A, QUIZ_A, UNITS_A } from './units-a'
import { CARDS_B, QUIZ_B, UNITS_B } from './units-b'
import { CARDS_C, QUIZ_C, UNITS_C } from './units-c'
import { GPU_SOURCES, synth } from './shared'

export { GPU_EXERCISES } from './exercises'
export { GPU_SOURCES } from './shared'

/**
 * GPU/CUDA section (Dec 24, 2026): roadmap Module 2, units GPU-1..11
 * in dependency order. Accelerated = GPU-1,2,3,5,8,10 (roadmap A+N);
 * Normal adds 4,6,7,9,11. Groupings: Architecture (1), Programming
 * model (2,3), Optimization (4–8), Systems (9–11). Counts are
 * coverage-derived from the checklists in units-a/b/c.ts, never
 * quotas; copy derives counts from these arrays.
 *
 * Practice is mixed (P3): judged CPU-surrogate exercises for
 * GPU-1,2,3,4,5,6,8,10 (exercises.ts) plus rubric prompts for
 * GPU-7,9,11 below, where design/diagnosis judgment is the skill
 * and spec-recall judging would be worthless. Real kernel writing
 * is unjudged local lab — the judge has no GPU.
 */

export const UNITS: StudyUnit[] = [...UNITS_A, ...UNITS_B, ...UNITS_C]
export const CARDS: Flashcard[] = [...CARDS_A, ...CARDS_B, ...CARDS_C]
export const QUIZ: QuizQuestion[] = [...QUIZ_A, ...QUIZ_B, ...QUIZ_C]

export const PRACTICE: PracticePrompt[] = [
  {
    id: 'gpu-tensor-core-design',
    title: 'Tensor-core precision & shape plan for an inference GEMM stack',
    kind: 'design',
    difficulty: 'Hard',
    unitId: 'tensor-cores-low-precision',
    clarifying: [
      'Hypothetical workload (exercise assumptions, not measurements): a transformer inference service whose linear layers are GEMMs with K = N = 4096 and M varying by phase — prefill M in the thousands, decode M = 1..64. Weights are static; activations vary per request.',
      'You may choose per-phase precision (FP16, BF16, FP8 with scaling), accumulation precision, padding/alignment strategy, and library vs hand kernel. Quality must not regress beyond a stated tolerance you define and validate.',
      'Deliverable: a design note an engineer could implement and a reviewer could falsify. State every assumption; do not quote vendor peak TFLOPS without naming precision and dense-vs-sparsity.',
    ],
    outline: [
      'Analyze both phases on the roofline: intensity, bound, and whether tensor cores even matter at decode shapes.',
      'Precision plan per phase: input format, accumulation, scaling (if FP8), and where conversions happen.',
      'Shape/alignment strategy: padding waste vs fallback risk, and how odd M values are handled.',
      'Validation: quality metric, tolerance, test data, and the fallback if quality or speed misses.',
    ],
    answerSections: [
      { id: 'workload-analysis', label: 'Workload & roofline analysis', placeholder: 'Prefill vs decode intensity and bound; where tensor cores matter and where bandwidth decides…' },
      { id: 'precision-plan', label: 'Precision plan', placeholder: 'Per-phase input/accumulation precision, FP8 scaling if used, conversion points, range/precision risks…' },
      { id: 'shape-alignment', label: 'Shape & alignment strategy', placeholder: 'Padding vs fallback for odd M, alignment requirements, library vs hand kernel decision…' },
      { id: 'validation-fallback', label: 'Validation & fallback', placeholder: 'Quality metric and tolerance, evaluation data, speed verification, fallback trigger and path…' },
    ],
    sources: [GPU_SOURCES.cudaGuide, GPU_SOURCES.hopperTuning, GPU_SOURCES.pmpp],
    ...synth(
      'Original design-prompt synthesis for tensor-cores-low-precision: hypothetical inference workload and section set are this unit’s template, from WMMA/mixed-precision guidance in the pinned CUDA guides.',
    ),
  },
  {
    id: 'gpu-stream-graph-design',
    title: 'Stream & graph design for a copy/compute pipeline',
    kind: 'design',
    difficulty: 'Medium',
    unitId: 'streams-graphs-async',
    clarifying: [
      'Hypothetical workload (exercise assumptions): each iteration stages input batch i+1 host→device (8 MB), runs 40 small kernels (5–20 µs each) on batch i, copies results device→host (1 MB), and the host needs results before issuing iteration i+2. Shapes are static; batch count is large.',
      'You may use streams, events, pinned staging buffers, and CUDA Graphs. State where synchronization happens and what overlaps what; “use streams” without a dependency analysis scores poorly.',
      'All sizes/timings above are assumptions for the exercise. Derive launch-overhead and transfer-time estimates from them and label the arithmetic.',
    ],
    outline: [
      'Draw the dependency DAG: what truly depends on what across iterations.',
      'Assign streams/events/pinned buffers so copies hide under compute where legal.',
      'Decide graph capture: what is captured, what stays eager, and what would force re-capture.',
      'Name risks (default-stream sync, pageable copies, resource contention) and how you would measure overlap actually achieved.',
    ],
    answerSections: [
      { id: 'dependency-dag', label: 'Dependency DAG', placeholder: 'Operations, true dependencies across iterations, what is independent…' },
      { id: 'stream-plan', label: 'Stream / event / pinned-memory plan', placeholder: 'Stream assignment, event placement, pinned staging, expected overlap with arithmetic…' },
      { id: 'graph-decision', label: 'CUDA Graphs decision', placeholder: 'Capture scope, eager remainder, re-capture triggers, launch-overhead estimate…' },
      { id: 'risks-measurement', label: 'Risks & measurement', placeholder: 'Silent-serialization risks and the timeline evidence you would check…' },
    ],
    sources: [GPU_SOURCES.cudaGuide, GPU_SOURCES.cudaBestPractices],
    ...synth(
      'Original design-prompt synthesis for streams-graphs-async: hypothetical pipeline workload and section set are this unit’s template, from the pinned CUDA Programming Guide async/graph chapters.',
    ),
  },
  {
    id: 'gpu-profile-diagnosis-placement',
    title: 'Diagnose a synthetic profile; place TP/PP/DP',
    kind: 'diagnosis',
    difficulty: 'Hard',
    unitId: 'multi-gpu-topology-profiling',
    clarifying: [
      'Synthetic profile (hypothetical exercise data, not a real measurement): 16 GPUs in 2 nodes (8 per node, NVLink within node, InfiniBand between). Training step 900 ms: compute kernels 520 ms, exposed all-reduce 260 ms, pipeline bubble/idle gaps 90 ms, data loading stalls 30 ms. Hottest kernel: 88% of HBM bandwidth roof, 20% of compute roof, achieved occupancy 85%. Current mapping: TP=4 within node, PP=2 across nodes, DP=2.',
      'Deliverable: a diagnosis that separates what the evidence proves from what it merely suggests, a revised TP/PP/DP placement with communication reasoning, and the next measurements that would falsify your diagnosis.',
      'Do not invent additional profile numbers; label any assumption you add.',
    ],
    outline: [
      'Decompose the 900 ms: which fractions are compute, exposed communication, bubble, serial/data stalls — and which fix class each belongs to.',
      'Interpret the hottest kernel’s roofline/occupancy evidence: what optimization class it rules in and out.',
      'Propose placement: TP/PP/DP degrees and node mapping, justified by communication volume/frequency per type.',
      'State next measurements (timeline vs per-kernel) and what result would change your mind.',
    ],
    answerSections: [
      { id: 'diagnosis', label: 'Diagnosis from the evidence', placeholder: 'Step decomposition, bound classification, what is proven vs suggested…' },
      { id: 'placement', label: 'TP/PP/DP placement', placeholder: 'Degrees, node mapping, communication volume/frequency reasoning, expected effect on each step fraction…' },
      { id: 'next-measurements', label: 'Next measurements & falsifiers', placeholder: 'Timeline/kernel measurements to run and results that would overturn the diagnosis…' },
      { id: 'tradeoffs', label: 'Trade-offs & risks', placeholder: 'What the new placement gives up: bubble, memory, overlap contention, complexity…' },
    ],
    sources: [GPU_SOURCES.narayanan, GPU_SOURCES.nsightCompute, GPU_SOURCES.roofline],
    ...synth(
      'Original diagnosis-prompt synthesis for multi-gpu-topology-profiling: synthetic profile figures are hypothetical exercise assumptions; placement reasoning follows Narayanan et al. SC 2021 §3.',
    ),
  },
]
