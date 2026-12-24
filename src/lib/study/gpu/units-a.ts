import type { Flashcard, QuizQuestion, StudyUnit } from '@/lib/study/types'
import {
  GPU_SOURCES,
  b,
  bestPracticesRef,
  card,
  cudaGuideRef,
  hopperRef,
  pmppRef,
  quiz,
  rooflineRef,
  synth,
} from './shared'

/**
 * GPU units 1–4 (roadmap Module 2). Counts are coverage-derived:
 * every assessable claim in notes/tradeoffs/pitfalls maps to a card,
 * a quiz item, or the unit's practice; orientation-only claims are
 * named as such in the unit reading. No quotas.
 *
 * Coverage map (claim -> assessment):
 *  GPU-1 SM/warp, hierarchy, intensity, roofline bound, ridge,
 *    precision peaks, capacity vs bandwidth -> cards + quiz below,
 *    exercise gpu-ex-roofline-verdict (calculation skill).
 *  GPU-2 hierarchy/indexing, block independence, memory spaces,
 *    launch limits, async errors, barrier scope -> cards + quiz,
 *    exercise gpu-ex-grid-indexing.
 *  GPU-3 SIMT divergence, coalescing sectors, AoS/SoA, banks,
 *    broadcast, padding -> cards + quiz, exercise
 *    gpu-ex-transaction-counting.
 *  GPU-4 occupancy definition/limiters/rounding, ILP trade-off,
 *    spilling, launch bounds -> cards + quiz, exercise
 *    gpu-ex-occupancy-calculator.
 */

const U1 = 'gpu-architecture-roofline'
const U2 = 'cuda-programming-model'
const U3 = 'coalescing-divergence-banks'
const U4 = 'occupancy-latency-hiding'

export const UNITS_A: StudyUnit[] = [
  {
    id: U1,
    title: 'Architecture & memory hierarchy; roofline',
    module: 'Architecture',
    reading:
      'Hwu, Kirk & El Hajj, Programming Massively Parallel Processors, 4th ed., Ch. 1 (introduction: throughput vs latency processors) and Ch. 4 (compute architecture and scheduling); Williams, Waterman & Patterson, “Roofline,” Communications of the ACM 52(4), 2009, whole paper. Basics entry for the module: assumes general programming fluency and basic computer architecture (caches, memory hierarchy). Per-generation specifications are deliberately not assigned here — they live in the dated Reference appendix (as of Dec 24, 2026).',
    hours: 5,
    normalWeek: 1,
    accelerated: true,
    notes: [
      b('A GPU is a throughput processor: many streaming multiprocessors (SMs), each issuing instructions for warps of 32 threads in lockstep (SIMT). It wins by having enormous numbers of independent threads, not by making any single thread fast.', pmppRef('Ch. 1, Introduction; Ch. 4, Compute architecture and scheduling')),
      b('Latency hiding is the core trick: when one warp stalls on a memory access, the SM issues instructions from other resident warps. Long memory latency is tolerated, not reduced — provided enough independent work is resident.', pmppRef('Ch. 4, Compute architecture and scheduling')),
      b('Memory hierarchy by scope and speed: registers (per thread, fastest), shared memory / L1 (per SM, explicitly managed scratchpad plus cache), L2 (whole device), and HBM global memory (largest, slowest, highest aggregate bandwidth). Each level is roughly an order of magnitude apart in bandwidth.', pmppRef('Ch. 5, Memory architecture and data locality')),
      b('Arithmetic intensity (AI) = floating-point operations performed per byte moved from the memory level in question. It is a property of the algorithm plus its data reuse, not of the hardware.', rooflineRef('§2, The Roofline model (operational intensity)')),
      b('The roofline bound: attainable performance ≤ min(peak FLOPS, AI × peak memory bandwidth). Below the ridge point the kernel is memory-bound and more FLOPS hardware cannot help; above it, compute-bound and more bandwidth cannot help.', rooflineRef('§2–3, Roofline model and ridge point')),
      b('Ridge point AI* = peak FLOPS ÷ peak bandwidth. Modern accelerators have ridge points in the hundreds of FLOP/byte for low-precision tensor math, so most elementwise and streaming kernels sit far left of the ridge — memory-bound by construction.', synth('Original arithmetic synthesis for gpu-architecture-roofline: ridge-point magnitude derived from the roofline formula in Williams et al. §2 applied to the dated appendix specifications; no single source states this range.')),
      b('Peak FLOPS is precision-specific: FP64, FP32, TF32, FP16/BF16 tensor, and FP8 tensor peaks differ by large factors on the same chip. A roofline without a named precision is meaningless.', cudaGuideRef('Technical specifications appendix (arithmetic instruction throughput by precision)')),
      b('Capacity and bandwidth are separate constraints: a model or dataset must fit in HBM capacity before bandwidth matters, and fitting says nothing about speed. Check both, in that order.', synth('Original synthesis for gpu-architecture-roofline: capacity-vs-bandwidth ordering derived from PMPP Ch. 5 memory hierarchy treatment; stated as a decision rule, not a sourced claim.')),
      b('Data reuse is what moves a kernel right on the roofline: tiling into shared memory or registers raises effective AI by serving repeated accesses from on-chip storage instead of HBM.', pmppRef('Ch. 5, Memory architecture and data locality (tiling)')),
    ],
    tradeoffs: [
      b('Throughput vs latency: GPUs sacrifice single-thread latency (deep pipelines, no large per-core caches or branch predictors of CPU class) for aggregate throughput. Latency-bound, sequential, or branchy code belongs on the CPU.', pmppRef('Ch. 1, Introduction')),
      b('More SMs vs richer SMs: at fixed die area, spreading resources across more SMs raises peak throughput but each SM holds fewer resident warps/registers, weakening latency hiding per SM.', synth('Original trade-off synthesis for gpu-architecture-roofline from PMPP Ch. 4 scheduling/resource discussion; the die-area framing is this module’s.')),
      b('HBM bandwidth vs capacity/cost: high-bandwidth memory is expensive per gigabyte; capacity-optimized parts trade bandwidth away. Sizing a job needs both numbers, not the headline one.', synth('Original synthesis for gpu-architecture-roofline; no vetted source in the spine prices HBM, so this is labeled design judgment.')),
      b('Dense vs sparsity peak: vendor headline tensor FLOPS often assume structured sparsity. Dense workloads get roughly half. Always state which peak a roofline uses.', hopperRef('Ch. 1, NVIDIA Hopper GPU Architecture (tensor core throughput)')),
    ],
    pitfalls: [
      b('Quoting the sparsity peak (or the wrong precision’s peak) makes a memory-bound kernel look compute-bound and sends optimization effort to the wrong side of the ridge.', synth('Original pitfall synthesis for gpu-architecture-roofline, combining the precision-peak and sparsity points above.')),
      b('Counting AI with bytes the algorithm touches logically instead of bytes actually moved from HBM: cache/shared-memory reuse changes the denominator. AI must name its memory level.', rooflineRef('§4, Applying the model (traffic vs intensity caveats)')),
      b('Treating the roofline as a prediction: it is an upper bound. Achieving 30% of the bound usually indicates a fixable inefficiency (coalescing, occupancy, divergence), not a hardware limit.', rooflineRef('§3, Insight from the model (bound, not prediction)')),
      b('Ignoring host↔device transfer and launch overhead for small kernels: a kernel at its roofline can still lose end-to-end if data crosses PCIe per call.', bestPracticesRef('Ch. 9, Memory Optimizations (data transfer between host and device)')),
    ],
    sources: [GPU_SOURCES.pmpp, GPU_SOURCES.roofline, GPU_SOURCES.cudaGuide, GPU_SOURCES.hopperTuning],
  },
  {
    id: U2,
    title: 'CUDA programming model',
    module: 'Programming model',
    reading:
      'NVIDIA CUDA C++ Programming Guide (pinned CUDA 12.8.0), Programming Model chapter (kernels, thread hierarchy, memory hierarchy, heterogeneous programming) and Programming Interface chapter (compilation, runtime, error handling); PMPP 4th ed., Ch. 2 (heterogeneous data parallel computing) and Ch. 3 (multidimensional grids and data). Prerequisite: GPU-1. Real kernel writing is unjudged local lab; judged practice is the index-arithmetic surrogate.',
    hours: 5,
    normalWeek: 2,
    accelerated: true,
    notes: [
      b('A kernel launch creates a grid of thread blocks; each block is a 1–3D array of threads. The canonical 1D index is blockIdx.x * blockDim.x + threadIdx.x, guarded by a bounds check when the problem size is not a multiple of the block size.', cudaGuideRef('Programming Model, Thread Hierarchy')),
      b('Blocks are independent and may execute in any order, concurrently or sequentially: there is no global barrier between blocks in the base model (cooperative groups grid sync is the opt-in exception with residency constraints). Correctness must never depend on block scheduling order.', cudaGuideRef('Programming Model, Thread Hierarchy (block independence); Cooperative Groups')),
      b('Threads within a block can cooperate: shared memory for data exchange and __syncthreads() as a block-wide barrier. Both are scoped to the block — no equivalent cheap primitive spans the grid.', pmppRef('Ch. 3, Multidimensional grids and data; Ch. 5, Memory architecture and data locality')),
      b('Memory spaces by scope/lifetime: registers and local memory (per thread), shared memory (per block, kernel lifetime), global memory (whole grid, allocation lifetime), constant memory (read-only, broadcast-cached). Choosing a space is choosing scope, lifetime, and speed together.', cudaGuideRef('Programming Model, Memory Hierarchy')),
      b('Local memory is not on-chip: per-thread arrays that do not fit in registers spill to local memory backed by global memory, at global-memory latency. “Local” describes scope, not location.', cudaGuideRef('Programming Interface, Device Memory (local memory)')),
      b('Host and device have separate memories in the explicit model: cudaMemcpy moves data, and transfers over PCIe/NVLink are far slower than HBM bandwidth. Unified Memory migrates pages on demand — convenient, but page faults and migration still cost.', cudaGuideRef('Programming Model, Heterogeneous Programming; Unified Memory chapter')),
      b('Kernel launches are asynchronous with respect to the host: launch returns immediately, errors from execution surface at the next synchronizing call (cudaDeviceSynchronize, a copy, or cudaGetLastError only catches launch-configuration errors).', cudaGuideRef('Programming Interface, Error Handling (asynchronous execution)')),
      b('Launch configuration limits are architectural: threads per block, block/grid dimensions, shared memory per block, and registers per thread all have maxima; exceeding them is a launch error, not a slowdown.', cudaGuideRef('Technical specifications appendix (feature support and technical specifications)')),
      b('Grid sizing is ceiling division: blocks = ceil(n / blockSize). The tail block is partially idle and its out-of-range threads must be predicated off — the guard is part of the algorithm, not boilerplate.', pmppRef('Ch. 2, Heterogeneous data parallel computing (vector addition pattern)')),
    ],
    tradeoffs: [
      b('Block size: larger blocks amortize scheduling and enable more shared-memory reuse per block, but reduce the number of blocks resident per SM and can strand SMs when the grid is small. Multiples of the 32-thread warp are the sane search space.', bestPracticesRef('Ch. 10, Execution Configuration Optimizations (thread and block heuristics)')),
      b('Explicit copies vs Unified Memory: explicit management is predictable and overlap-friendly; Unified Memory simplifies code but risks thrashing when host and device alternately touch the same pages.', cudaGuideRef('Unified Memory chapter (migration and performance considerations)')),
      b('One thread per element vs grid-stride loop: grid-stride decouples grid size from problem size, bounds launch overhead for huge inputs, and improves cache reuse — at the cost of slightly less obvious indexing.', synth('Original synthesis for cuda-programming-model: grid-stride pattern as taught in PMPP Ch. 3 multidimensional indexing, framed as a trade-off.')),
      b('2D/3D grids mirror data shape (images, matrices) and simplify index math, but the hardware still schedules warps linearly; shape is for the programmer, not the SM.', pmppRef('Ch. 3, Multidimensional grids and data')),
    ],
    pitfalls: [
      b('Missing bounds guard on the tail block: out-of-range threads read/write past the allocation — undefined behavior that often “works” until sizes change.', pmppRef('Ch. 2, Heterogeneous data parallel computing')),
      b('Assuming blocks run in launch order or concurrently (e.g., block 0 produces data block 1 consumes): deadlocks or races on different GPUs/occupancies. Use separate kernels or cooperative grid sync.', cudaGuideRef('Programming Model, Thread Hierarchy (no block ordering guarantee)')),
      b('Calling __syncthreads() inside divergent control flow where not all threads reach it: undefined behavior / hang. Barriers must be reached uniformly by the block.', cudaGuideRef('Programming Interface, Synchronization Functions (__syncthreads)')),
      b('Checking cudaGetLastError after launch and declaring success: asynchronous execution errors (illegal access, misaligned address) appear later and poison the context.', cudaGuideRef('Programming Interface, Error Handling')),
      b('Forgetting that kernel arguments and small constant data are cheap but bulk data is not: per-call host→device copies of inputs can exceed kernel time by orders of magnitude.', bestPracticesRef('Ch. 9, Memory Optimizations (minimize host-device transfers)')),
    ],
    sources: [GPU_SOURCES.cudaGuide, GPU_SOURCES.pmpp, GPU_SOURCES.cudaBestPractices],
  },
  {
    id: U3,
    title: 'Coalescing, divergence, bank conflicts',
    module: 'Programming model',
    reading:
      'NVIDIA CUDA C++ Best Practices Guide (pinned CUDA 12.8.0), Ch. 9 Memory Optimizations (coalesced access, shared memory, bank conflicts) and Ch. 12 Control Flow; PMPP 4th ed., Ch. 5 (memory architecture and data locality) and Ch. 6 (performance considerations). Prerequisite: GPU-2.',
    hours: 5,
    normalWeek: 3,
    accelerated: true,
    notes: [
      b('A warp executes one instruction at a time for its active lanes (SIMT). When lanes diverge at a branch, the paths serialize with inactive lanes masked off — divergence costs the sum of both paths, not the max.', pmppRef('Ch. 4, Compute architecture and scheduling (warp execution and divergence)')),
      b('Divergence is per-warp, not per-block: branches that split along warp boundaries (e.g., whole warps take different paths) cost nothing extra. Restructure data/conditions so lanes in a warp agree.', bestPracticesRef('Ch. 12, Control Flow (branch divergence)')),
      b('Global memory is accessed in transactions (32-byte sectors within cache lines). A warp’s accesses coalesce when consecutive lanes touch consecutive addresses: 32 lanes × 4-byte floats = 128 bytes = 4 sectors, the minimum.', bestPracticesRef('Ch. 9, Memory Optimizations (coalesced access to global memory)')),
      b('Strided access multiplies transactions: lane i touching element i×stride spreads the warp across stride× as many sectors, wasting bandwidth proportionally. This is the single most common cause of kernels running at a few percent of peak bandwidth.', bestPracticesRef('Ch. 9, Memory Optimizations (coalesced access patterns)')),
      b('Array-of-structures vs structure-of-arrays: AoS makes lane-consecutive field accesses strided by the struct size; SoA makes each field’s accesses consecutive. Layout is a performance decision on GPUs in a way it rarely is on CPUs.', bestPracticesRef('Ch. 9, Memory Optimizations (coalesced access; AoS vs SoA)')),
      b('Shared memory is divided into 32 banks, each 4 bytes wide, serving one access per bank per cycle. Lanes hitting distinct banks proceed in parallel; lanes hitting the same bank at different addresses serialize — a bank conflict.', bestPracticesRef('Ch. 9, Memory Optimizations (shared memory bank conflicts)')),
      b('Broadcast exception: lanes reading the same shared-memory address are served by broadcast/multicast in one transaction, not serialized. Same bank + same address is free; same bank + different addresses is the conflict.', cudaGuideRef('Hardware Implementation, Shared Memory (bank broadcast)')),
      b('Column access to a row-major shared tile is the classic conflict: with row width 32 floats, every lane in a column hits bank (row×32 + col) mod 32 = col — 32-way conflict. Padding each row by one element shifts banks per row and removes it.', pmppRef('Ch. 5, Memory architecture and data locality (shared memory bank conflicts and padding)')),
      b('Alignment matters at sector granularity: a coalesced pattern starting at an unaligned offset touches one extra sector. Align allocations and tile origins to at least 128 bytes where possible.', bestPracticesRef('Ch. 9, Memory Optimizations (coalesced access and alignment)')),
    ],
    tradeoffs: [
      b('Padding shared tiles wastes shared memory (lower occupancy ceiling) to buy conflict-free access — usually worth it, but the padding cost is real when shared memory is the occupancy limiter.', synth('Original trade-off synthesis for coalescing-divergence-banks combining PMPP Ch. 5 padding with occupancy limits from the Best Practices Guide Ch. 10.')),
      b('Sorting/bucketing work so warps are homogeneous removes divergence but costs a preprocessing pass and extra memory traffic; worth it when branch paths are long and imbalance is severe.', synth('Original synthesis for coalescing-divergence-banks; work-homogenization framed from PMPP Ch. 6 performance considerations.')),
      b('Vectorized loads (float4) reduce instruction count and can improve bandwidth utilization, but require 16-byte alignment and complicate tail handling.', bestPracticesRef('Ch. 9, Memory Optimizations (vectorized memory access)')),
      b('Transposing through shared memory converts uncoalesced global access into coalesced global + conflict-managed shared access: extra synchronization and shared capacity for full bandwidth.', pmppRef('Ch. 5, Memory architecture and data locality (matrix transpose pattern)')),
    ],
    pitfalls: [
      b('Reading a matrix column-wise from global memory with one thread per row element: stride = row width, near-worst-case coalescing. Stage through shared memory or swap thread mapping.', bestPracticesRef('Ch. 9, Memory Optimizations (strided access examples)')),
      b('Early-exit loops with data-dependent trip counts inside a warp: the warp runs until its slowest lane finishes; average work is irrelevant, max work is billed.', pmppRef('Ch. 6, Performance considerations (divergence and load imbalance)')),
      b('Assuming shared memory is automatically fast: a 32-way bank conflict makes it slower than a coalesced global access served from L2.', synth('Original pitfall synthesis for coalescing-divergence-banks from the bank-conflict model in the Best Practices Guide Ch. 9.')),
      b('Fixing coalescing in the inner loop while the outer data layout (AoS from a CPU-designed struct) reintroduces stride everywhere else.', bestPracticesRef('Ch. 9, Memory Optimizations (data layout)')),
    ],
    sources: [GPU_SOURCES.cudaBestPractices, GPU_SOURCES.pmpp, GPU_SOURCES.cudaGuide],
  },
  {
    id: U4,
    title: 'Occupancy & latency hiding',
    module: 'Optimization',
    reading:
      'NVIDIA CUDA C++ Best Practices Guide (pinned CUDA 12.8.0), Ch. 10 Execution Configuration Optimizations (occupancy, hiding register dependencies); PMPP 4th ed., Ch. 4 (compute architecture and scheduling) and Ch. 6 (performance considerations); Hopper Tuning Guide (pinned CUDA 12.8.0), Occupancy section for current-generation limits. Prerequisite: GPU-3. Normal-plan only: Accelerated learners meet occupancy again inside GPU-5/GPU-8.',
    hours: 4,
    normalWeek: 4,
    accelerated: false,
    notes: [
      b('Occupancy = active warps resident on an SM ÷ maximum warps the SM supports. It measures how much latency-hiding parallelism is available, not how fast the kernel is.', bestPracticesRef('Ch. 10, Execution Configuration Optimizations (occupancy)')),
      b('Three resource limiters cap resident blocks per SM: registers per thread × threads per block, shared memory per block, and hardware caps (max blocks/SM, max threads/SM). The binding limiter is whichever allows fewest blocks.', bestPracticesRef('Ch. 10, Execution Configuration Optimizations (occupancy limiters)')),
      b('Allocation granularity rounds up: registers are allocated per warp in fixed increments and shared memory in fixed chunks, so nominal per-thread counts understate consumption. Occupancy calculators exist because hand arithmetic misses the rounding.', cudaGuideRef('Hardware Implementation, Occupancy Calculator / technical specifications (allocation granularity)')),
      b('Latency hiding needs enough independent warps to cover memory latency: required concurrency ≈ latency × throughput demand (Little’s-law reasoning). Past the point where stalls are covered, extra occupancy buys nothing.', pmppRef('Ch. 4, Compute architecture and scheduling (latency tolerance)')),
      b('Instruction-level parallelism (ILP) substitutes for occupancy: a thread with several independent operations in flight hides latency within itself, so register-heavy kernels with high ILP can peak at modest occupancy.', bestPracticesRef('Ch. 10, Execution Configuration Optimizations (hiding register dependencies)')),
      b('Register pressure is a dial, not a cliff — until spilling: capping registers (maxrregcount, __launch_bounds__) raises occupancy but may spill to local memory, trading global-latency traffic for residency. Measure, do not assume.', cudaGuideRef('Programming Interface, Launch Bounds (__launch_bounds__)')),
      b('Theoretical occupancy (calculator) vs achieved occupancy (profiler) differ when the grid is too small to fill the device, blocks tail off unevenly, or warps stall on synchronization. Small grids are occupancy-limited by work, not resources.', synth('Original synthesis for occupancy-latency-hiding: theoretical-vs-achieved distinction as defined in Nsight Compute documentation, applied to grid-size effects from PMPP Ch. 6.')),
      b('Tail effect: when block count is not a multiple of resident capacity, the last wave runs partially empty. Persistent-kernel / grid-stride designs and right-sized grids mitigate wave quantization.', pmppRef('Ch. 6, Performance considerations (occupancy and wave quantization)')),
    ],
    tradeoffs: [
      b('Occupancy vs per-thread resources: more registers/shared per thread enables reuse and ILP but fewer resident warps. The optimum is empirical and kernel-specific; 100% occupancy is frequently not it.', bestPracticesRef('Ch. 10, Execution Configuration Optimizations (occupancy is not the goal)')),
      b('Block size: small blocks waste scheduler slots and shared-memory granularity; large blocks reduce resident block count and amplify tail effects. Search in warp multiples.', bestPracticesRef('Ch. 10, Execution Configuration Optimizations (thread and block heuristics)')),
      b('Launch bounds promise the compiler a block size (and optionally min blocks/SM), letting it budget registers — but a wrong promise forces spills or under-occupancy silently.', cudaGuideRef('Programming Interface, Launch Bounds')),
    ],
    pitfalls: [
      b('Chasing 100% occupancy by cutting registers until the kernel spills: the occupancy metric improves while runtime worsens.', bestPracticesRef('Ch. 10, Execution Configuration Optimizations (register spilling)')),
      b('Reporting theoretical occupancy as achieved: a grid of 40 blocks on a 100+ SM device cannot fill the machine regardless of per-SM residency.', synth('Original pitfall synthesis for occupancy-latency-hiding from the theoretical/achieved distinction above.')),
      b('Ignoring shared-memory carveout: shared memory and L1 share physical SRAM on many architectures; requesting max shared shrinks L1 and can slow global-access-heavy phases.', cudaGuideRef('Hardware Implementation, Shared Memory / L1 carveout (cudaFuncAttributePreferredSharedMemoryCarveout)')),
      b('Tuning occupancy before fixing coalescing: residency cannot hide bandwidth waste — a strided kernel at full occupancy still moves 8–32× the necessary bytes.', synth('Original synthesis for occupancy-latency-hiding, ordering GPU-3 coalescing before occupancy tuning per Best Practices Guide Ch. 7 optimization priorities.')),
    ],
    sources: [GPU_SOURCES.cudaBestPractices, GPU_SOURCES.pmpp, GPU_SOURCES.cudaGuide, GPU_SOURCES.hopperTuning],
  },
]

export const CARDS_A: Flashcard[] = [
  card(U1, 'sm-warp', 'What are an SM and a warp, and why does the distinction matter?', 'An SM (streaming multiprocessor) is the GPU’s compute unit; it issues instructions for warps of 32 threads executing in lockstep (SIMT). Parallelism is organized warp-first: divergence, coalescing, and occupancy are all warp-granular.', pmppRef('Ch. 4, Compute architecture and scheduling')),
  card(U1, 'latency-hiding', 'How does a GPU hide memory latency?', 'By residency: many warps live on each SM, and when one stalls on memory the scheduler issues from others. Latency is tolerated through parallelism, not reduced — which is why enough independent threads are mandatory.', pmppRef('Ch. 4, Compute architecture and scheduling')),
  card(U1, 'hierarchy', 'Name the GPU memory hierarchy from fastest to largest.', 'Registers (per thread) → shared memory/L1 (per SM) → L2 (device) → HBM global memory. Each step down is larger and slower per access, with higher aggregate bandwidth only at HBM scale.', pmppRef('Ch. 5, Memory architecture and data locality')),
  card(U1, 'intensity', 'Define arithmetic intensity. What two things determine it?', 'FLOPs performed per byte moved from a named memory level. Determined by the algorithm’s operation count and its data reuse (how much traffic actually reaches that level).', rooflineRef('§2, The Roofline model')),
  card(U1, 'roofline-bound', 'State the roofline bound.', 'Attainable FLOPS ≤ min(peak FLOPS, arithmetic intensity × peak memory bandwidth), for a named precision and memory level.', rooflineRef('§2, The Roofline model')),
  card(U1, 'ridge', 'What is the ridge point and what changes across it?', 'AI* = peak FLOPS ÷ peak bandwidth. Left of it: memory-bound (bandwidth improvements help, FLOPS do not). Right: compute-bound (the reverse).', rooflineRef('§2–3, Ridge point')),
  card(U1, 'precision-peak', 'Why must a roofline name its precision?', 'Peak FLOPS differs by large factors across FP64/FP32/TF32/FP16-tensor/FP8-tensor on one chip; the wrong peak puts the ridge in the wrong place.', cudaGuideRef('Technical specifications appendix (throughput by precision)')),
  card(U1, 'capacity-bandwidth', 'Capacity vs bandwidth: which do you check first, and why?', 'Capacity first — data must fit in HBM before speed matters. Then bandwidth, which bounds streaming performance. Fitting says nothing about speed.', synth('Original card synthesis for gpu-architecture-roofline from PMPP Ch. 5 hierarchy treatment.')),
  card(U1, 'reuse-moves-right', 'How does tiling change a kernel’s roofline position?', 'It raises effective arithmetic intensity: repeated accesses hit shared memory/registers instead of HBM, so fewer HBM bytes serve the same FLOPs — moving the kernel right toward compute-bound.', pmppRef('Ch. 5, Memory architecture and data locality (tiling)')),
  card(U1, 'sparsity-peak', 'What is wrong with using the headline tensor-core TFLOPS for a dense GEMM roofline?', 'Headline figures often assume structured sparsity; dense throughput is roughly half. The roofline would overstate the compute ceiling and misclassify the kernel.', hopperRef('Ch. 1, Hopper architecture (tensor throughput)')),
  card(U1, 'bound-not-prediction', 'A kernel achieves 25% of its roofline bound. What do you conclude?', 'Not that hardware is the limit — the bound is a ceiling. Low attainment points to fixable inefficiency: coalescing, divergence, occupancy, or launch/transfer overhead.', rooflineRef('§3, Insight from the model')),
  card(U1, 'throughput-vs-latency', 'When is a GPU the wrong processor despite huge peak FLOPS?', 'Latency-bound, sequential, or heavily branchy work with little independent parallelism: throughput hardware cannot hide latency it has no parallel work to cover.', pmppRef('Ch. 1, Introduction')),

  card(U2, 'index-formula', 'Canonical 1D thread index and its guard?', 'i = blockIdx.x * blockDim.x + threadIdx.x, with if (i < n) guarding the tail block when n is not a multiple of blockDim.x.', cudaGuideRef('Programming Model, Thread Hierarchy')),
  card(U2, 'block-independence', 'What ordering guarantees exist between thread blocks?', 'None in the base model: blocks may run in any order, concurrently or sequentially. Correctness must not depend on block scheduling; grid-wide sync needs cooperative groups with residency constraints.', cudaGuideRef('Programming Model, Thread Hierarchy')),
  card(U2, 'syncthreads-scope', 'What does __syncthreads() synchronize, and what is its reach limit?', 'All threads in the block (barrier + shared/global memory visibility within the block). It cannot synchronize across blocks.', cudaGuideRef('Programming Interface, Synchronization Functions')),
  card(U2, 'memory-spaces', 'Memory spaces by scope: registers, shared, global, constant.', 'Registers: per thread. Shared: per block, kernel lifetime. Global: whole grid, allocation lifetime. Constant: read-only, broadcast-cached. Scope, lifetime, and speed are chosen together.', cudaGuideRef('Programming Model, Memory Hierarchy')),
  card(U2, 'local-memory', 'Where does local memory physically live?', 'In global memory (off-chip), despite per-thread scope. Register spills and oversized per-thread arrays land there at global latency.', cudaGuideRef('Programming Interface, Device Memory (local memory)')),
  card(U2, 'async-errors', 'You launch a kernel and cudaGetLastError returns success. Is the kernel correct?', 'No — launches are asynchronous; that check catches launch-configuration errors only. Execution errors surface at the next synchronizing call.', cudaGuideRef('Programming Interface, Error Handling')),
  card(U2, 'grid-sizing', 'How many blocks for n elements at blockSize threads, and what about the remainder?', 'ceil(n / blockSize) blocks; the tail block has idle/out-of-range threads that must be predicated off with a bounds guard.', pmppRef('Ch. 2, Heterogeneous data parallel computing')),
  card(U2, 'unified-memory', 'What does Unified Memory actually do, and what still costs?', 'It migrates pages between host and device on demand behind one pointer. Convenience is real; page faults and migration traffic still cost, and alternating host/device access can thrash.', cudaGuideRef('Unified Memory chapter')),
  card(U2, 'launch-limits', 'What happens if a launch exceeds threads-per-block or shared-memory-per-block maxima?', 'Launch error — the kernel does not run. These are architectural maxima, not performance cliffs.', cudaGuideRef('Technical specifications appendix')),
  card(U2, 'grid-stride', 'What problem does a grid-stride loop solve?', 'It decouples grid size from problem size: a fixed grid loops over elements with stride gridDim*blockDim, bounding launch size for huge inputs and improving reuse.', synth('Original card synthesis for cuda-programming-model from PMPP Ch. 3 indexing patterns.')),
  card(U2, 'block-size-search', 'Why search block sizes in multiples of 32?', 'Warps are 32 threads; partial warps waste lanes and scheduler slots. Warp multiples keep every issued warp full.', bestPracticesRef('Ch. 10, Execution Configuration Optimizations')),

  card(U3, 'divergence-cost', 'Two lanes of a warp take different branch paths. What is the cost?', 'Both paths execute serially with lanes masked: cost is the sum of path costs for that warp, not the max.', pmppRef('Ch. 4, Compute architecture and scheduling (divergence)')),
  card(U3, 'divergence-granularity', 'When is a branch free despite splitting the block?', 'When it splits along warp boundaries — whole warps take one path each. Divergence only serializes within a warp.', bestPracticesRef('Ch. 12, Control Flow')),
  card(U3, 'coalescing-min', 'Minimum sectors for a warp reading 32 consecutive floats?', '32 × 4 B = 128 B = four 32-byte sectors. Consecutive lanes → consecutive addresses achieves it; that is coalescing.', bestPracticesRef('Ch. 9, Memory Optimizations (coalesced access)')),
  card(U3, 'stride-cost', 'Lane i reads element i×8 (floats). Roughly how many sectors vs coalesced?', 'Addresses span 32×8×4 = 1024 B; each lane lands in its own 32 B sector (stride 32 B) → 32 sectors vs 4 coalesced: 8× the traffic.', bestPracticesRef('Ch. 9, Memory Optimizations (strided access)')),
  card(U3, 'aos-soa', 'Why does structure-of-arrays beat array-of-structures on GPUs?', 'In AoS, consecutive lanes reading one field stride by struct size (uncoalesced). In SoA each field is its own array, so lane-consecutive field reads are consecutive addresses.', bestPracticesRef('Ch. 9, Memory Optimizations (data layout)')),
  card(U3, 'banks', 'Shared-memory bank model in one sentence.', '32 banks × 4 B; one access per bank per cycle in parallel, same-bank different-address accesses serialize (bank conflict).', bestPracticesRef('Ch. 9, Memory Optimizations (bank conflicts)')),
  card(U3, 'broadcast', 'All 32 lanes read the same shared-memory address. Conflict?', 'No — same address is broadcast/multicast in one transaction. Conflicts need same bank, different addresses.', cudaGuideRef('Hardware Implementation, Shared Memory')),
  card(U3, 'column-conflict', 'Why is column access to a 32-wide shared tile a 32-way conflict, and the fix?', 'Bank = (row×32 + col) mod 32 = col for every row, so all lanes hit one bank. Pad rows to 33 elements to shift banks per row.', pmppRef('Ch. 5, Memory architecture and data locality (padding)')),
  card(U3, 'alignment', 'Why align allocations/tile origins to 128 B?', 'A coalesced warp access starting unaligned touches an extra sector; alignment keeps transactions minimal.', bestPracticesRef('Ch. 9, Memory Optimizations (alignment)')),
  card(U3, 'slowest-lane', 'Data-dependent loop trip counts inside a warp: whose count is billed?', 'The maximum lane’s. The warp issues until every lane exits; early-finishing lanes idle masked.', pmppRef('Ch. 6, Performance considerations')),
  card(U3, 'transpose-staging', 'Standard fix for column-wise global reads?', 'Stage a tile through shared memory: coalesced global load, barrier, then read columns from shared with bank-conflict management (padding/swizzle).', pmppRef('Ch. 5, Memory architecture and data locality (transpose)')),

  card(U4, 'occupancy-def', 'Define occupancy. What does it not measure?', 'Active resident warps per SM ÷ maximum supported warps. It measures latency-hiding capacity, not speed or efficiency.', bestPracticesRef('Ch. 10, Execution Configuration Optimizations (occupancy)')),
  card(U4, 'limiters', 'The three occupancy limiters?', 'Registers per thread, shared memory per block, and hardware caps (blocks/SM, threads/SM). Fewest allowed blocks wins.', bestPracticesRef('Ch. 10, Execution Configuration Optimizations')),
  card(U4, 'rounding', 'Why does hand-computed occupancy disagree with the calculator?', 'Allocation granularity: registers allocated per warp in increments, shared memory in chunks — consumption rounds up beyond nominal counts.', cudaGuideRef('Hardware Implementation (allocation granularity)')),
  card(U4, 'ilp-substitute', 'How can a kernel peak at 50% occupancy?', 'Instruction-level parallelism: independent operations per thread hide latency within the thread, reducing the warp count needed to cover stalls.', bestPracticesRef('Ch. 10, Execution Configuration Optimizations (register dependencies)')),
  card(U4, 'spilling', 'You cap registers to raise occupancy and runtime worsens. Why?', 'Spilling: values that no longer fit in registers go to local memory (global-backed), adding high-latency traffic that outweighs extra residency.', cudaGuideRef('Programming Interface, Launch Bounds')),
  card(U4, 'theoretical-achieved', 'Theoretical vs achieved occupancy?', 'Theoretical: resource-calculator ceiling per SM. Achieved: profiler-measured residency, lower when the grid is small, waves tail off, or warps stall on sync.', synth('Original card synthesis for occupancy-latency-hiding from Nsight Compute metric definitions.')),
  card(U4, 'tail-effect', 'What is wave quantization / the tail effect?', 'Blocks execute in waves of resident capacity; a final partial wave leaves SMs idle. Block counts near a multiple of capacity waste the least.', pmppRef('Ch. 6, Performance considerations')),
  card(U4, 'launch-bounds', 'What does __launch_bounds__ promise, and what is the risk?', 'Promises max threads per block (optionally min blocks per SM) so the compiler budgets registers. A wrong promise forces spills or under-occupancy.', cudaGuideRef('Programming Interface, Launch Bounds')),
  card(U4, 'carveout', 'Shared memory vs L1: what is the carveout trade-off?', 'They share physical SRAM on many architectures; max shared-memory carveout shrinks L1, potentially slowing global-access phases.', cudaGuideRef('Hardware Implementation, Shared Memory / L1 carveout')),
  card(U4, 'order-of-optimization', 'Kernel at 5% of peak bandwidth, 100% occupancy. First fix?', 'Access pattern, not occupancy: residency cannot hide wasted bytes. Check coalescing (sectors per request) before tuning launch config.', synth('Original card synthesis for occupancy-latency-hiding ordering GPU-3 before GPU-4 per Best Practices Guide optimization priorities.')),
]

export const QUIZ_A: QuizQuestion[] = [
  quiz(U1, 'q-memory-bound', 'Kernel: AI = 2 FLOP/byte. GPU: 60 TFLOPS FP32 peak, 3 TB/s HBM. Roofline bound and classification?', ['60 TFLOPS, compute-bound', '6 TFLOPS, memory-bound', '3 TFLOPS, memory-bound', '120 TFLOPS, compute-bound'], 1, 'min(60, 2 × 3) = 6 TFLOPS; AI is far left of the ridge (60/3 = 20 FLOP/byte), so memory-bound. Option A ignores bandwidth; C forgets to multiply by AI; D inverts the formula.', rooflineRef('§2, The Roofline model')),
  quiz(U1, 'q-ridge-move', 'A new GPU doubles tensor FLOPS, same HBM bandwidth. What happens to a memory-bound kernel and to the ridge point?', ['Kernel doubles in speed; ridge unchanged', 'Kernel unchanged; ridge AI doubles', 'Kernel unchanged; ridge AI halves', 'Kernel halves; ridge doubles'], 1, 'Memory-bound performance is AI × bandwidth — FLOPS do not enter. Ridge = peak/BW doubles, so more kernels classify as memory-bound.', rooflineRef('§2–3, Ridge point')),
  quiz(U1, 'q-ai-denominator', 'Tiled matmul reads each matrix element from HBM once but reuses it 32× from shared memory. Which AI belongs on an HBM roofline?', ['FLOPs per logical element touch', 'FLOPs per byte actually moved from HBM (reuse raises it ~32×)', 'FLOPs per shared-memory byte', 'AI is undefined for tiled kernels'], 1, 'The denominator must match the roofline’s memory level: HBM bytes actually moved. Logical touches (A) understate AI; shared-memory bytes (C) belong on a different roofline.', rooflineRef('§4, Applying the model')),
  quiz(U1, 'q-capacity', 'A 70B-parameter model in FP16 (140 GB) on an 80 GB GPU with huge bandwidth. Verdict?', ['Runs at bandwidth-bound speed', 'Does not fit; bandwidth is irrelevant until capacity is solved (sharding/quantization)', 'Fits because HBM bandwidth implies capacity', 'Runs slowly due to ridge point'], 1, 'Capacity is checked before bandwidth. 140 GB > 80 GB needs sharding across GPUs or lower precision; no bandwidth figure changes that.', synth('Original quiz synthesis for gpu-architecture-roofline: capacity-first rule applied to a hypothetical model size.')),
  quiz(U1, 'q-sparsity', 'Vendor sheet: “1,979 TFLOPS FP16 tensor.” Your dense GEMM roofline should use…', ['1,979 TFLOPS', 'About half, if the headline assumes structured sparsity — verify dense figure', 'Double it for FMA counting', 'FP64 peak instead'], 1, 'Headline tensor figures commonly assume sparsity. Dense peak is roughly half; using the headline misplaces the ridge. FMA is already counted in TFLOPS.', hopperRef('Ch. 1, Hopper architecture (tensor throughput)')),
  quiz(U1, 'q-low-attainment', 'Kernel attains 20% of its (correctly computed) roofline bound. Most likely cause class?', ['Hardware is slower than spec', 'Fixable inefficiency: coalescing, divergence, occupancy, or overhead', 'Roofline model is invalid', 'Precision is too high'], 1, 'The bound is a ceiling under ideal access; large gaps indicate access-pattern or residency problems, which are the subject of GPU-3/GPU-4.', rooflineRef('§3, Insight from the model')),
  quiz(U1, 'q-latency-workload', 'Which workload is worst suited to a GPU?', ['Dense matmul, large matrices', 'Elementwise map over 1 GB', 'Pointer-chasing linked-list traversal, one chain', 'Image convolution, large batch'], 2, 'A single dependent chain has no parallel work to hide latency with. The others expose massive independent parallelism (matmul compute-bound; map/convolution memory-bound but parallel).', pmppRef('Ch. 1, Introduction')),

  quiz(U2, 'q-tail-guard', 'n = 1000, blockSize = 256. Grid and guard?', ['3 blocks, no guard', '4 blocks, guard i < 1000', '4 blocks, no guard needed since 4×256 > 1000', '1000 blocks of 1 thread'], 1, 'ceil(1000/256) = 4 blocks = 1024 threads; 24 threads are out of range and must be predicated off. C is exactly the bug the guard prevents.', pmppRef('Ch. 2, Heterogeneous data parallel computing')),
  quiz(U2, 'q-block-order', 'Kernel design: block 0 writes a flag, block 1 spins waiting for it. Problem?', ['None, blocks run in order', 'Deadlock risk: no block ordering/concurrency guarantee; block 1 may occupy the SM while block 0 never runs', 'Only a performance issue', 'Works if block size is 32'], 1, 'Blocks are independent with no scheduling guarantee. Cross-block dependencies need separate kernel launches or cooperative grid sync.', cudaGuideRef('Programming Model, Thread Hierarchy')),
  quiz(U2, 'q-async-error', 'Illegal memory access inside a kernel is reported…', ['At launch, via cudaGetLastError', 'At the next synchronizing call (e.g., cudaDeviceSynchronize or a copy)', 'Never; it is silently ignored', 'At compile time'], 1, 'Launches are asynchronous. Launch-configuration errors are immediate; execution errors surface on synchronization and poison the context.', cudaGuideRef('Programming Interface, Error Handling')),
  quiz(U2, 'q-local', 'A per-thread float array[64] indexed dynamically is slow. Why?', ['Arrays are always slow', 'It likely spilled to local memory backed by global memory — dynamic indexing prevents register allocation', 'Shared memory contention', 'Bank conflicts'], 1, 'Registers need statically known indices; dynamically indexed arrays go to local memory at global latency. B and D are shared-memory phenomena, not per-thread arrays.', cudaGuideRef('Programming Interface, Device Memory (local memory)')),
  quiz(U2, 'q-syncthreads-divergent', '__syncthreads() inside if (threadIdx.x < 16) { ... } in a 256-thread block:', ['Fine; half the block syncs', 'Undefined behavior/hang: barrier must be reached uniformly by all block threads', 'Syncs only warp 0', 'Equivalent to a grid sync'], 1, 'Barriers require uniform reachability. Divergent barriers are undefined behavior; restructure so all threads arrive, with the conditional work inside.', cudaGuideRef('Programming Interface, Synchronization Functions')),
  quiz(U2, 'q-unified-thrash', 'Unified Memory code alternates host writes and kernel reads of the same pages each iteration and is slow. Cause?', ['Unified Memory is always slow', 'Page migration thrashing between host and device', 'Bank conflicts', 'Occupancy'], 1, 'Each alternation migrates pages across the interconnect. Explicit copies with overlap, or keeping data resident on one side, fixes it.', cudaGuideRef('Unified Memory chapter')),
  quiz(U2, 'q-shared-scope', 'Data placed in shared memory is visible to…', ['The whole grid', 'Threads of the same block, for the kernel’s duration', 'The host after launch', 'All future kernel launches'], 1, 'Shared memory is per-block scratchpad with kernel lifetime. Grid-wide sharing needs global memory; host visibility needs a copy.', cudaGuideRef('Programming Model, Memory Hierarchy')),

  quiz(U3, 'q-stride-sectors', 'Warp reads floats at element stride 4 (lane i → element 4i). Sectors touched?', ['4', '8', '16', '32'], 2, 'Byte stride 16 B; addresses span 32×16 = 512 B with lanes landing 2 per 32 B sector → 16 sectors, 4× the coalesced minimum of 4.', bestPracticesRef('Ch. 9, Memory Optimizations (coalesced access)')),
  quiz(U3, 'q-divergence-warp-boundary', 'Branch condition: blockIdx.x % 2 == 0. Divergence cost?', ['Full serialization', 'None: whole warps (indeed whole blocks) take one path', 'Half speed', 'Depends on occupancy'], 1, 'The condition is uniform within every warp, so no warp serializes. Divergence is a within-warp phenomenon.', bestPracticesRef('Ch. 12, Control Flow')),
  quiz(U3, 'q-bank-same-address', 'All lanes read shared[0]. Cost?', ['32-way conflict, fully serialized', 'One broadcast transaction', 'Illegal', 'Depends on padding'], 1, 'Same-address reads broadcast. Conflicts require same bank, different addresses.', cudaGuideRef('Hardware Implementation, Shared Memory')),
  quiz(U3, 'q-aos', 'struct Particle { float x,y,z,w; }; lane i reads particles[i].x. Access pattern?', ['Coalesced', 'Stride 16 B between lanes — 4× sectors vs SoA', 'Broadcast', 'Bank conflict'], 1, 'AoS field access strides by sizeof(Particle) = 16 B. SoA (separate x array) makes it consecutive. Bank conflicts are shared-memory only.', bestPracticesRef('Ch. 9, Memory Optimizations (data layout)')),
  quiz(U3, 'q-padding-cost', 'Padding a shared tile from [32][32] to [32][33] floats primarily trades…', ['Correctness for speed', 'Shared-memory capacity (occupancy ceiling) for conflict-free column access', 'Registers for bandwidth', 'Nothing; padding is free'], 1, 'Padding consumes more shared memory per block, potentially lowering resident blocks, in exchange for removing column bank conflicts.', synth('Original quiz synthesis for coalescing-divergence-banks combining PMPP Ch. 5 padding with occupancy limits.')),
  quiz(U3, 'q-slowest-lane', 'Warp lanes loop 1..32 iterations respectively (lane i loops i times). Warp instruction issue count ≈', ['Average, ~16.5 iterations', 'Maximum, 32 iterations', 'Minimum, 1 iteration', 'Sum, 528 iterations'], 1, 'The warp issues until the slowest lane exits; finished lanes are masked idle. Billed work is the max, not average or sum.', pmppRef('Ch. 6, Performance considerations')),
  quiz(U3, 'q-column-global', 'One thread per row reads column 0 of a row-major float matrix (row width 1024). Pattern and fix?', ['Coalesced; no fix needed', 'Stride 4096 B — near-worst coalescing; stage tiles through shared memory or remap threads', 'Bank conflict; pad rows', 'Divergence; sort rows'], 1, 'Consecutive lanes are a full row apart in memory. Shared-memory tiling converts this to coalesced loads plus managed shared access.', bestPracticesRef('Ch. 9, Memory Optimizations (strided access)')),

  quiz(U4, 'q-limiter', 'Block: 256 threads, 64 registers/thread, 48 KB shared. SM: 65536 registers, 164 KB shared, max 32 blocks, 2048 threads. Blocks/SM by each limiter (ignore granularity)?', ['Registers 4, shared 3, threads 8 → 3 blocks', 'Registers 8, shared 3, threads 8 → 3 blocks', 'Registers 4, shared 4, threads 4 → 4 blocks', 'Registers 2, shared 3, threads 8 → 2 blocks'], 0, 'Registers: 65536/(256×64) = 4. Shared: floor(164/48) = 3. Threads: 2048/256 = 8. Binding limiter is shared memory at 3 blocks (768 threads, 37.5% of 2048).', bestPracticesRef('Ch. 10, Execution Configuration Optimizations (occupancy)')),
  quiz(U4, 'q-occupancy-goal', 'Kernel A: 100% occupancy, spills registers. Kernel B: 50% occupancy, high ILP, no spills, faster. Lesson?', ['Profiler is wrong', 'Occupancy is a means to latency hiding, not the goal; ILP and no-spill can win', 'Always cap registers', 'Occupancy above 50% is harmful'], 1, 'Latency hiding is the goal; occupancy and ILP are two ways to get it. Spilling adds global traffic that residency cannot repay.', bestPracticesRef('Ch. 10, Execution Configuration Optimizations')),
  quiz(U4, 'q-small-grid', 'Grid has 40 blocks; device has 132 SMs; per-SM theoretical occupancy 100%. Achieved occupancy ceiling?', ['100%', 'About 30% of SMs busy at once — grid too small to fill the device', '50%', 'Occupancy is undefined for small grids'], 1, 'Residency per SM is irrelevant when most SMs have no block. Achieved occupancy is bounded by available work.', synth('Original quiz synthesis for occupancy-latency-hiding: small-grid bound on achieved occupancy.')),
  quiz(U4, 'q-tail', 'Resident capacity 8 blocks/SM × 100 SMs = 800 blocks; grid = 850 blocks. Inefficiency?', ['None', 'Second wave runs 50/800 full — tail effect wastes most of a wave duration', 'Register spilling', 'Bank conflicts'], 1, 'Wave quantization: 850 = 800 + 50, so the last wave is ~6% full yet takes a wave’s time. Right-size grids or use persistent designs.', pmppRef('Ch. 6, Performance considerations (wave quantization)')),
  quiz(U4, 'q-granularity', 'Hand arithmetic says 5 blocks/SM fit by registers; calculator says 4. Why?', ['Calculator bug', 'Register allocation granularity rounds per-warp allocation up', 'Shared memory carveout', 'Tail effect'], 1, 'Registers allocate in fixed increments per warp; nominal per-thread counts understate consumption, so fewer blocks fit.', cudaGuideRef('Hardware Implementation (allocation granularity)')),
  quiz(U4, 'q-first-fix', 'Strided-access kernel, 100% occupancy, 6% of peak bandwidth. First optimization?', ['Raise occupancy further', 'Fix coalescing/layout — residency cannot hide wasted bytes', 'Larger blocks', 'Launch bounds'], 1, 'Bandwidth waste is multiplicative in bytes moved; occupancy only hides latency. Fix the access pattern first (GPU-3 before GPU-4).', synth('Original quiz synthesis for occupancy-latency-hiding ordering coalescing before occupancy.')),
]
