import type { Flashcard, QuizQuestion, StudyUnit } from '@/lib/study/types'
import {
  AI_SOURCES,
  b,
  card,
  fsdpRef,
  gpipeRef,
  hoffmannRef,
  megatronRef,
  micikeviciusRef,
  narayananRef,
  pytorchCheckpointRef,
  quiz,
  synth,
  vaswaniRef,
  zeroRef,
} from './shared'

/**
 * AI units 1–4 (roadmap Module 3, Training grouping). Counts are
 * coverage-derived: every assessable claim in notes/tradeoffs/
 * pitfalls maps to a card, a quiz item, or the unit's practice;
 * orientation-only claims are named as such in the unit reading.
 * No quotas.
 *
 * Coverage map (claim -> assessment):
 *  AI-1 parameter/FLOP/KV arithmetic, attention complexity,
 *    compute-optimal trade-off -> cards + quiz below, exercise
 *    ai-ex-transformer-arithmetic (calculation skill).
 *  AI-2 DP/TP/PP split, communication volume per type, pipeline
 *    bubble, placement vs topology -> cards + quiz, rubric prompt
 *    ai-parallelism-placement (design judgment).
 *  AI-3 ZeRO stages, per-device state bytes, collective schedule,
 *    FSDP prefetch/reshard -> cards + quiz, exercise
 *    ai-ex-zero-memory-accounting.
 *  AI-4 FP16/BF16/FP8 ranges, loss scaling, master weights,
 *    activation memory, rematerialization, checkpoint restart
 *    cost (synthesis-labeled) -> cards + quiz, exercise
 *    ai-ex-precision-checkpoint-arithmetic.
 */

const U1 = 'transformer-arithmetic-scaling'
const U2 = 'training-parallelism-1'
const U3 = 'training-parallelism-2-zero-fsdp'
const U4 = 'mixed-precision-checkpointing'

export const UNITS_A: StudyUnit[] = [
  {
    id: U1,
    title: 'Transformer arithmetic & scaling budgets',
    module: 'Training',
    reading:
      'Vaswani et al., “Attention Is All You Need,” NeurIPS 2017, §3 (model architecture, esp. §3.2 attention) and Table 1 (per-layer complexity); Hoffmann et al., “Training Compute-Optimal Large Language Models,” NeurIPS 2022, whole paper (the three estimation approaches and the compute-optimal frontier). Basics entry for the module: assumes linear-algebra literacy (matrix shapes, dot products) and general programming fluency; no prior ML-systems experience. GPU-1 (roofline) from the GPU section is recommended before AI-2/AI-5, not required here.',
    hours: 5,
    normalWeek: 1,
    accelerated: true,
    notes: [
      b('A decoder transformer layer is two blocks: multi-head self-attention (Q, K, V projections, scaled dot-product attention, output projection) and a position-wise feed-forward network (FFN), each wrapped in residual connections and normalization. Systems arithmetic starts from the shapes of these matrices, not from framework APIs.', vaswaniRef('§3.1–3.2, Encoder/decoder stacks and attention')),
      b('Parameter count per layer, model width d, FFN width d_ff (often 4d): attention projections ≈ 4d² (Q, K, V, output), FFN ≈ 2·d·d_ff ≈ 8d², so ≈ 12d² per layer before embeddings. The FFN, not attention, holds most parameters at typical shapes.', synth('Original arithmetic synthesis for transformer-arithmetic-scaling: parameter counting from the projection shapes in Vaswani et al. §3.2–3.3; the 12d² rule is derived, not quoted.')),
      b('Scaled dot-product attention: Attention(Q,K,V) = softmax(QKᵀ/√d_k)V. The √d_k scaling keeps dot-product variance near 1 as head dimension grows, so softmax does not saturate into near-one-hot outputs with vanishing gradients.', vaswaniRef('§3.2.1, Scaled dot-product attention')),
      b('Training FLOPs rule of thumb: ≈ 6·N·D for N parameters and D training tokens (2ND forward, ≈4ND backward). It is an approximation that ignores attention-score FLOPs, embeddings, and recomputation — state those exclusions when you use it for a budget.', synth('Original arithmetic synthesis for transformer-arithmetic-scaling: the 6ND approximation is standard derived accounting consistent with the compute accounting in Hoffmann et al.; labeled synthesis because neither assigned paper states it in this form.')),
      b('Attention-score FLOPs grow quadratically in sequence length s: per layer ≈ 4·s²·d (QKᵀ and attention×V) per sequence, versus ≈ 12·s·d² for the projections/FFN. Attention dominates only when s is comparable to or larger than ~3d; at short sequences the linear-in-s terms rule.', synth('Original arithmetic synthesis for transformer-arithmetic-scaling: derived from the per-layer complexity in Vaswani et al. Table 1.')),
      b('KV cache per token = 2 (K and V) × layers × KV heads × head dimension × bytes per element. It is per concurrent sequence and grows linearly with context length — the memory term that couples model shape to serving batch size (AI-5).', synth('Original arithmetic synthesis for transformer-arithmetic-scaling: KV-cache sizing derived from the attention shapes in Vaswani et al. §3.2.2; the cache itself is a serving construction treated in AI-5.')),
      b('Compute-optimal training (Hoffmann et al.): for a fixed FLOP budget, model size and training tokens should scale roughly in proportion — about 20 tokens per parameter at the fitted frontier. Training a much larger model on far fewer tokens wastes the same budget that a smaller, longer-trained model would use better (for loss; inference cost is a separate axis).', hoffmannRef('Abstract and §4, Compute-optimal frontier')),
      b('Hoffmann et al. estimate the frontier three ways — fixed model sizes varying tokens, fixed budgets varying size, and a parametric loss fit L(N,D) — and the three agree closely. A scaling claim supported by only one extrapolation method deserves less trust than one where independent methods converge.', hoffmannRef('§3, Estimating the optimal parameter/token allocation')),
      b('Inference cost inverts part of the training trade-off: a compute-optimally trained model is not inference-optimal, because every served token pays the parameter count forever while training tokens are paid once. Budget decisions must state which side of that ledger they optimize.', synth('Original design-judgment synthesis for transformer-arithmetic-scaling: consequence of the Hoffmann et al. frontier combined with per-token inference arithmetic; the paper optimizes training loss per FLOP, not serving cost.')),
    ],
    tradeoffs: [
      b('Wider (larger d) vs deeper (more layers) at fixed parameters: depth adds sequential latency and activation-checkpointing pressure; width adds per-layer matrix size and tensor-parallel communication volume (AI-2). Parameter count alone does not determine systems cost.', synth('Original design-judgment synthesis for transformer-arithmetic-scaling: shape consequences derived from the arithmetic in this unit and the parallelism costs in AI-2.')),
      b('Longer context vs batch/concurrency: KV cache grows linearly in context per sequence, so doubling context halves the sequences that fit in fixed memory at the same precision — context length is a capacity decision, not only a quality feature.', synth('Original arithmetic synthesis for transformer-arithmetic-scaling: direct consequence of the KV-cache formula in this unit.')),
      b('Compute-optimal (Chinchilla-style) vs overtrained smaller models: overtraining spends extra training FLOPs to buy cheaper inference per token. Which is right depends on expected served volume, a product quantity, not a scaling-law quantity.', synth('Original design-judgment synthesis for transformer-arithmetic-scaling: extends Hoffmann et al. beyond its training-loss objective; labeled synthesis.')),
    ],
    pitfalls: [
      b('Quoting parameter count as memory: training state is parameters + gradients + optimizer state + activations, commonly 12–20 bytes per parameter before activations in mixed-precision Adam training (AI-3/AI-4). Weights-only arithmetic under-budgets training memory by an order of magnitude.', synth('Original arithmetic synthesis for transformer-arithmetic-scaling: state accounting derived in AI-3/AI-4 from ZeRO and mixed-precision sources; previewed here as a budgeting pitfall.')),
      b('Applying 6ND where its exclusions bind: long-context training (attention FLOPs), activation recomputation (+~33% FLOPs), and small models with large vocabularies (embedding FLOPs) each break the approximation in a named direction.', synth('Original arithmetic synthesis for transformer-arithmetic-scaling: exclusion analysis of the 6ND approximation defined in this unit.')),
      b('Treating the ~20 tokens/parameter frontier as a law of nature: it is a fit over a studied range of sizes, data, and architecture. Extrapolating orders of magnitude beyond the fitted range, or to different data quality, is an assumption to label, not a citation.', hoffmannRef('§3–4, fitted range and parametric loss model')),
      b('Confusing FLOPs with time: achieved throughput depends on arithmetic intensity and memory bandwidth (GPU-1 roofline). A FLOP budget converts to wall-clock only through a measured model-FLOPs-utilization assumption, stated explicitly.', synth('Original design-judgment synthesis for transformer-arithmetic-scaling: connects the FLOP accounting here to the roofline bound in the GPU section (Williams et al. 2009).')),
    ],
    sources: [AI_SOURCES.vaswani, AI_SOURCES.hoffmann],
  },
  {
    id: U2,
    title: 'Training parallelism I: data, tensor, pipeline',
    module: 'Training',
    reading:
      'Shoeybi et al., “Megatron-LM,” arXiv:1909.08053, 2019 (preprint, labeled), §3 (tensor model parallelism); Huang et al., “GPipe,” NeurIPS 2019, §2–3 (pipeline parallelism and micro-batching); Narayanan et al., SC 2021, §3 (combining data, tensor, and pipeline parallelism; placement rules). Prerequisites: AI-1; System Design core or equivalent distributed-systems basics; GPU-10 (collectives) recommended. Practice is rubric-judged design: choosing degrees is judgment under topology constraints, not a calculation with one right answer.',
    hours: 7,
    normalWeek: 2,
    accelerated: false,
    notes: [
      b('Data parallelism (DP): every rank holds a full model replica, processes a different data shard, and all-reduces gradients each step. Communication volume per step ≈ 2× gradient bytes (ring all-reduce) regardless of rank count; it buys throughput, not model capacity — the model must fit on one device.', narayananRef('§3, Parallelism dimensions and communication')),
      b('Tensor parallelism (TP, Megatron-style): individual weight matrices are sharded across ranks within a layer (column-parallel then row-parallel linear layers), with all-reduces inside every layer, forward and backward. It buys capacity and per-layer speed but communicates so frequently that it belongs on the fastest interconnect, inside a node.', megatronRef('§3, Tensor model parallelism')),
      b('Pipeline parallelism (PP, GPipe-style): consecutive layer ranges live on different ranks (stages); a mini-batch is split into micro-batches that flow through stages. Communication is only activations at stage boundaries — small volume, but the schedule has idle “bubble” time.', gpipeRef('§2–3, Pipeline parallelism and micro-batching')),
      b('GPipe bubble fraction ≈ (stages − 1) / micro-batches (for the simple schedule, ignoring boundary communication): more micro-batches shrink the bubble but raise activation memory (more in-flight micro-batches) and shrink per-micro-batch matrix sizes. Bubble, memory, and efficiency trade against each other through one knob.', gpipeRef('§3, Bubble analysis')),
      b('The three dimensions compose: total ranks = DP × TP × PP, and each dimension is placed against the interconnect hierarchy — TP within the node (NVLink-class fabric, example), PP/DP across nodes. Narayanan et al. show the placement, not just the degrees, decides step time.', narayananRef('§3–4, Combining parallelism and placement')),
      b('Communication frequency separates the dimensions: TP synchronizes per layer (many times per step, latency-sensitive), PP sends point-to-point activations per micro-batch boundary, DP all-reduces once per step (bandwidth-bound, overlappable with backward). Choose the dimension whose communication pattern your fabric can afford.', narayananRef('§3, Communication volume and frequency per dimension')),
      b('Activation memory is the hidden coupling: PP stages store activations for in-flight micro-batches, TP shards some activations, DP replicates all of them. A degree choice that fits weights can still OOM on activations at the chosen micro-batch count (AI-4).', synth('Original design-judgment synthesis for training-parallelism-1: activation-memory consequences of the GPipe schedule and Megatron sharding, quantified in AI-4.')),
      b('Weak scaling vs strong scaling: DP adds throughput at fixed per-rank batch (global batch grows, optimization dynamics change); TP/PP split one step’s work (latency falls, communication fraction rises). “Add more GPUs” is not one decision but three, with different failure modes.', synth('Original design-judgment synthesis for training-parallelism-1: scaling-regime distinction derived from the three mechanisms in the assigned papers.')),
    ],
    tradeoffs: [
      b('TP degree vs fabric: raising TP shrinks per-rank weights/activations and can raise per-layer efficiency, but all-reduce latency per layer grows and eventually eats the gain — the crossover is a measurement on your topology, not a constant from a paper.', narayananRef('§4, Scaling measurements and crossovers')),
      b('PP stages vs micro-batches: more stages fit bigger models per rank but lengthen the bubble term (stages − 1); compensating with more micro-batches costs activation memory. Interleaved schedules (Narayanan et al.) cut the bubble at extra communication.', narayananRef('§3, Interleaved pipeline schedule')),
      b('DP degree vs global batch: more DP ranks at fixed global batch shrink per-rank batch (worse matrix efficiency); at fixed per-rank batch they grow global batch (fewer optimizer steps per token, learning-rate schedule consequences). Throughput claims must say which is held fixed.', synth('Original design-judgment synthesis for training-parallelism-1: batch-size coupling derived from DP mechanics in Narayanan et al. §3.')),
      b('Sharding state (AI-3) vs TP/PP: ZeRO/FSDP shard optimizer/gradient/parameter state across DP ranks without per-layer collectives, often delaying the need for TP/PP until a single layer or activation footprint forces it. Order of escalation matters for complexity.', zeroRef('§3, ZeRO stages as memory optimization')),
    ],
    pitfalls: [
      b('Placing TP across nodes: per-layer all-reduces over inter-node links turn every layer into a latency stall. If TP must cross nodes, the design — not the fabric — is usually wrong.', narayananRef('§3, Placement rules')),
      b('Reporting step time without decomposition: compute, exposed communication, bubble, and data stalls have different fixes (GPU-11). A parallelism change credited for a gain that came from overlap or batch change teaches the wrong lesson.', synth('Original design-judgment synthesis for training-parallelism-1: step-decomposition discipline from the GPU section applied to parallelism choices.')),
      b('Forgetting that PP stage imbalance idles the pipeline: embedding/loss stages and uneven layer assignment make the slowest stage the throughput ceiling; balanced FLOPs per stage is a design requirement, not an afterthought.', gpipeRef('§2, Balanced partitioning requirement')),
      b('Assuming collectives overlap for free: overlapped communication still consumes bandwidth and compute units; exposed (non-overlapped) communication is the quantity that costs step time.', synth('Original design-judgment synthesis for training-parallelism-1: overlap accounting consistent with Narayanan et al. §4 measurements.')),
    ],
    sources: [AI_SOURCES.megatron, AI_SOURCES.gpipe, AI_SOURCES.narayanan],
  },
  {
    id: U3,
    title: 'Training parallelism II: ZeRO & FSDP',
    module: 'Training',
    reading:
      'Rajbhandari et al., “ZeRO,” SC 2020, §3–4 (the three sharding stages and communication analysis); Zhao et al., “PyTorch FSDP,” PVLDB 16(12), 2023, whole paper (fully sharded data parallel in production: flat parameters, prefetching, mixed precision interaction). Prerequisites: AI-2. FSDP API specifics are fast-staling and live in the dated Reference appendix (as of Dec 25, 2026); the sharding math here is the durable core.',
    hours: 5,
    normalWeek: 3,
    accelerated: false,
    notes: [
      b('Training state per parameter in mixed-precision Adam: FP16/BF16 parameter (2 B) + FP16/BF16 gradient (2 B) + FP32 master weight, momentum, variance (4+4+4 B) ≈ 16 B/parameter before activations. Most of it is optimizer state, replicated identically on every DP rank — the redundancy ZeRO removes.', zeroRef('§2–3, Model-state memory analysis')),
      b('ZeRO stage 1 shards optimizer state across DP ranks; stage 2 also shards gradients; stage 3 also shards parameters. Each stage divides the corresponding term by DP degree; stage 3 per-rank state ≈ 16/DP bytes per parameter plus gathered-parameter buffers.', zeroRef('§3, ZeRO-DP stages 1–3')),
      b('Communication cost of sharding: stage 1/2 keep all-reduce-class volume (reduce-scatter replaces all-reduce for gradients); stage 3 adds parameter all-gathers in forward and backward, ≈ 1.5× the DP communication volume in the paper’s analysis. Memory is bought with collectives, at a stated exchange rate.', zeroRef('§4, Communication analysis')),
      b('FSDP is the PyTorch realization of stage-3-style sharding: parameters are flattened and sharded per unit, all-gathered just before use, and freed (resharded) after — so peak parameter memory is one unit’s gathered weights, not the whole model. Prefetching the next unit’s all-gather overlaps communication with compute.', fsdpRef('§3–4, FSDP design: flattening, prefetch, resharding')),
      b('The unit/wrap granularity is the FSDP tuning knob: smaller units lower peak gathered memory but add collective count and launch overhead; larger units do the reverse. It is the same bubble-vs-overhead shape as PP micro-batches (AI-2).', fsdpRef('§5, Granularity and performance trade-offs')),
      b('Sharding changes checkpointing: no rank holds the full model, so saving/loading is a distributed gather/reshard problem (AI-4), and changing DP degree between save and load must be supported by the format, not by luck.', pytorchCheckpointRef('Distributed checkpoint save/load and resharding')),
      b('ZeRO/FSDP and TP solve different problems: sharding removes replicated state across DP ranks; TP splits a single layer’s computation. A model whose one layer exceeds device memory still needs TP (or PP) no matter how far state is sharded.', synth('Original design-judgment synthesis for training-parallelism-2-zero-fsdp: boundary between ZeRO sharding and Megatron tensor parallelism from the assigned papers.')),
    ],
    tradeoffs: [
      b('Stage 2 vs stage 3: stage 3’s parameter all-gathers add exposed-communication risk on slower fabrics; if stage 2 already fits, stage 3 buys memory you may not need at latency you definitely pay.', zeroRef('§4, Stage communication comparison')),
      b('Reshard after forward vs keep gathered: keeping parameters gathered through backward saves one all-gather per unit and costs peak memory; the right choice flips with memory headroom and fabric speed.', fsdpRef('§4, Resharding policy')),
      b('CPU/NVMe offload (ZeRO-Offload family): moves optimizer state off-device to fit bigger models, trading step time for capacity. It is a capacity escape hatch, not a throughput strategy.', zeroRef('§3, Offload extensions (ZeRO-Offload)')),
    ],
    pitfalls: [
      b('Budgeting with 16 B/parameter after sharding but forgetting gathered buffers, activations, and fragmentation: peak memory, not steady-state sharded memory, is what OOMs.', fsdpRef('§5, Peak-memory accounting')),
      b('Small per-rank batches under stage 3: all-gather volume is batch-independent while compute shrinks with batch, so communication fraction explodes. Sharding degree and per-rank batch must be chosen together.', synth('Original arithmetic synthesis for training-parallelism-2-zero-fsdp: communication/compute ratio consequence of the ZeRO §4 volumes.')),
      b('Treating FSDP/ZeRO as transparent: wrapping order, mixed-precision policy, and gradient-clipping semantics (norm over shards) are correctness surfaces, not performance details.', fsdpRef('§6, Correctness and usability lessons')),
    ],
    sources: [AI_SOURCES.zero, AI_SOURCES.fsdp, AI_SOURCES.pytorchCheckpoint],
  },
  {
    id: U4,
    title: 'Mixed precision, activation memory & checkpointing',
    module: 'Training',
    reading:
      'Micikevicius et al., “Mixed Precision Training,” ICLR 2018, whole paper (FP16 storage/compute, FP32 master weights and accumulation, loss scaling); PyTorch torch.distributed.checkpoint official documentation (distributed save/load, resharding). Prerequisites: AI-1, AI-3. Honesty label: checkpointing practice has no canonical vetted source — restart-cost and retention guidance here is labeled synthesis from first principles plus official docs. FP8/FP4 format specifics are fast-staling: dated Reference appendix (as of Dec 25, 2026).',
    hours: 5,
    normalWeek: 4,
    accelerated: false,
    notes: [
      b('Mixed precision recipe (Micikevicius et al.): store weights/activations/gradients in FP16, keep an FP32 master copy of weights for the optimizer update, accumulate dot products in FP32, and scale the loss so small gradients do not underflow FP16’s range. Each element fixes a named failure; dropping one reintroduces it.', micikeviciusRef('§2–3, Mixed precision recipe')),
      b('FP16 vs BF16 is range vs precision: FP16 has 5 exponent bits (max ≈ 65,504, needs loss scaling) and 10 mantissa bits; BF16 has FP32’s 8 exponent bits (no loss scaling in practice) and 7 mantissa bits. BF16 trades mantissa precision for range safety.', synth('Original arithmetic synthesis for mixed-precision-checkpointing: format ranges derived from the IEEE 754 half/bfloat16 layouts, applied to the Micikevicius et al. recipe.')),
      b('Loss scaling works because gradients scale linearly with the loss: multiply loss by S before backward, divide gradients by S before the optimizer step. Dynamic scaling halves S on overflow (inf/NaN detected) and grows it after clean steps — a control loop, not a constant.', micikeviciusRef('§3, Loss scaling')),
      b('Activation memory scales with batch × sequence × width × layers and, without rematerialization, often exceeds model state at large batch/sequence. It is the term that makes “the model fits” an incomplete sentence: fits at what batch and sequence?', synth('Original arithmetic synthesis for mixed-precision-checkpointing: activation sizing from the layer shapes in Vaswani et al. §3; coefficients depend on implementation and are stated as assumptions in exercises.')),
      b('Activation checkpointing (rematerialization): store only layer-boundary activations, recompute interiors in backward. Costs ≈ one extra forward pass (~33% more FLOPs on the 6ND accounting) to cut activation memory by roughly the layers-per-segment factor. It trades compute for capacity at a computable rate.', synth('Original arithmetic synthesis for mixed-precision-checkpointing: rematerialization cost/memory exchange derived from AI-1 FLOP accounting; no canonical vetted source is assigned for checkpointing practice (honesty label).')),
      b('Distributed checkpointing: with sharded state (AI-3) a checkpoint is written cooperatively by all ranks and must support resharding to a different parallel degree on load. PyTorch’s distributed checkpoint API exists precisely because per-rank files plus manual stitching do not survive degree changes.', pytorchCheckpointRef('Distributed checkpoint save/load and resharding')),
      b('Checkpoint restart cost = bytes written/read ÷ sustained storage bandwidth + re-warm (data-loader, compilation, optimizer state restore). Checkpoint interval trades wasted recompute on failure against steady-state write overhead; both terms are arithmetic once failure rate is stated as an assumption.', synth('Original arithmetic synthesis for mixed-precision-checkpointing: restart-cost model from first principles (honesty label: no canonical vetted source for checkpointing practice).')),
      b('Asynchronous checkpointing moves the write off the training critical path (snapshot to host memory, write in background), but the snapshot copy still costs bandwidth and host RAM, and a crash during the window loses the in-flight checkpoint. Async changes which resource pays, not whether someone pays.', synth('Original design-judgment synthesis for mixed-precision-checkpointing: async-checkpoint resource accounting from first principles (honesty label).')),
    ],
    tradeoffs: [
      b('FP8 training: halves weight/activation bytes again and raises matrix-unit throughput, but range is so narrow that per-tensor/per-block scaling becomes part of the algorithm, and quality must be re-validated per model. Format details stale fast — see the dated appendix.', synth('Original design-judgment synthesis for mixed-precision-checkpointing: FP8 consequences extrapolated from the Micikevicius et al. scaling analysis; labeled synthesis, specifics dated in the Reference appendix.')),
      b('Selective rematerialization: recompute only cheap, memory-heavy activations (e.g. attention interiors) and store expensive, small ones. The optimum is per-operator arithmetic, not an all-or-nothing flag.', synth('Original design-judgment synthesis for mixed-precision-checkpointing: selective-rematerialization exchange rates derived from AI-1 arithmetic.')),
      b('Checkpoint frequency vs retention: frequent checkpoints bound lost work but multiply storage and write bandwidth; retaining many generations protects against silent corruption discovered late. Retention is a correctness policy, not housekeeping.', synth('Original design-judgment synthesis for mixed-precision-checkpointing: retention reasoning from first principles (honesty label).')),
    ],
    pitfalls: [
      b('FP32 master weights omitted to “save memory”: small updates round to zero in FP16/BF16 storage and training stalls silently — loss plateaus with no error. The master copy is load-bearing.', micikeviciusRef('§2, FP32 master weights')),
      b('Overflow treated as a data problem: inf/NaN gradients under FP16 usually mean loss scale or learning rate, and dynamic scaling skipping steps is the mechanism working, not failing — but a rising skip rate is a signal to investigate, not ignore.', micikeviciusRef('§3, Dynamic loss scaling and overflow handling')),
      b('Checkpoint that cannot restart: untested restore paths, degree-locked formats, and missing optimizer/RNG/data-position state produce checkpoints that are expensive write-only artifacts. A checkpoint is only real after a timed restore drill.', synth('Original design-judgment synthesis for mixed-precision-checkpointing: restore-drill discipline from first principles (honesty label: no canonical vetted source).')),
      b('Saving weights only and calling it a training checkpoint: without optimizer state and data position, resume is a warm restart with different dynamics — sometimes acceptable, never the same run.', pytorchCheckpointRef('State dict contents for resumable training')),
    ],
    sources: [AI_SOURCES.micikevicius, AI_SOURCES.pytorchCheckpoint],
  },
]

export const CARDS_A: Flashcard[] = [
  card(U1, 'params-per-layer', 'Parameters per transformer layer (width d, FFN 4d), and which block holds most?', '≈12d²: attention projections ≈4d², FFN ≈8d². The FFN holds most parameters at typical shapes.', synth('Original arithmetic synthesis: projection-shape counting from Vaswani et al. §3.2–3.3.')),
  card(U1, 'sqrt-dk', 'Why divide QKᵀ by √d_k?', 'Dot products of d_k-dimensional vectors grow in variance with d_k; scaling keeps softmax inputs O(1) so gradients do not vanish through saturated softmax.', vaswaniRef('§3.2.1, Scaled dot-product attention')),
  card(U1, '6nd', 'Training FLOPs rule of thumb and its exclusions?', '≈6·N·D (N params, D tokens). Excludes attention-score FLOPs, embeddings, and recomputation — name exclusions when budgeting.', synth('Original arithmetic synthesis: 6ND accounting consistent with Hoffmann et al. compute accounting.')),
  card(U1, 'attention-quadratic', 'When do attention-score FLOPs dominate a layer?', 'Attention ≈4s²d vs projections/FFN ≈12sd² per sequence; attention dominates only when sequence s is comparable to or larger than ~3d.', synth('Original arithmetic synthesis from Vaswani et al. Table 1 complexity.')),
  card(U1, 'kv-cache-formula', 'KV cache bytes per token?', '2 (K and V) × layers × KV heads × head dimension × bytes/element; per concurrent sequence, linear in context length.', synth('Original arithmetic synthesis from Vaswani et al. §3.2.2 shapes.')),
  card(U1, 'chinchilla', 'Hoffmann et al. compute-optimal allocation?', 'Model size and training tokens scale roughly in proportion at fixed FLOPs — about 20 tokens/parameter at the fitted frontier (for training loss).', hoffmannRef('Abstract and §4, Compute-optimal frontier')),
  card(U1, 'three-methods', 'Why trust the Hoffmann frontier more than a single extrapolation?', 'Three estimation approaches (fixed-size sweeps, fixed-budget sweeps, parametric loss fit) agree closely; convergent independent methods beat one fit.', hoffmannRef('§3, Estimating the optimal allocation')),
  card(U1, 'inference-ledger', 'Why is compute-optimal training not inference-optimal?', 'Training tokens are paid once; parameters are paid on every served token forever. Overtraining a smaller model can win on total cost.', synth('Original design-judgment synthesis extending Hoffmann et al. to serving cost.')),
  card(U1, 'flops-vs-time', 'What converts a FLOP budget to wall-clock?', 'A measured model-FLOPs-utilization (achieved vs peak, roofline-bound) assumption, stated explicitly. FLOPs alone are not time.', synth('Original synthesis connecting AI-1 accounting to the GPU-section roofline (Williams et al. 2009).')),
  card(U2, 'dp', 'Data parallelism: what is replicated, what communicates, what does it buy?', 'Full model per rank, different data shards, gradient all-reduce ≈2× gradient bytes/step. Buys throughput, not capacity.', narayananRef('§3, Parallelism dimensions')),
  card(U2, 'tp', 'Tensor parallelism: what is sharded, how often does it communicate, where does it belong?', 'Weight matrices within each layer (column/row-parallel); all-reduces inside every layer, fwd+bwd. Belongs on the fastest intra-node fabric.', megatronRef('§3, Tensor model parallelism')),
  card(U2, 'pp', 'Pipeline parallelism: what is split, what communicates, what is the cost?', 'Layer ranges across stages; micro-batches flow through; only boundary activations communicate. Cost is bubble idle time.', gpipeRef('§2–3, Pipeline parallelism')),
  card(U2, 'bubble', 'GPipe bubble fraction and the micro-batch trade-off?', 'Bubble ≈ (stages−1)/micro-batches. More micro-batches shrink bubble but raise activation memory and shrink matrix sizes.', gpipeRef('§3, Bubble analysis')),
  card(U2, 'compose', 'How do DP/TP/PP compose and get placed?', 'Ranks = DP×TP×PP. TP inside the node, PP/DP across nodes; placement against the interconnect hierarchy decides step time.', narayananRef('§3–4, Combining parallelism and placement')),
  card(U2, 'frequency', 'Communication frequency per parallelism dimension?', 'TP: per layer (latency-sensitive). PP: point-to-point per micro-batch boundary. DP: once per step (bandwidth-bound, overlappable).', narayananRef('§3, Communication volume and frequency')),
  card(U2, 'stage-balance', 'Why must PP stages be FLOP-balanced?', 'The slowest stage is the pipeline throughput ceiling; embedding/loss stages and uneven layers idle every other stage.', gpipeRef('§2, Balanced partitioning')),
  card(U2, 'weak-strong', 'Weak vs strong scaling in DP vs TP/PP?', 'DP at fixed per-rank batch grows global batch (optimization changes); TP/PP split one step (latency falls, communication fraction rises).', synth('Original synthesis from the three mechanisms in the assigned papers.')),
  card(U3, '16-bytes', 'Mixed-precision Adam state bytes per parameter, by component?', '≈16 B: FP16 param 2 + FP16 grad 2 + FP32 master/momentum/variance 4+4+4. Optimizer state dominates and is replicated under plain DP.', zeroRef('§2–3, Model-state memory analysis')),
  card(U3, 'zero-stages', 'ZeRO stages 1/2/3 shard what?', '1: optimizer state. 2: + gradients. 3: + parameters. Each term divided by DP degree; stage 3 ≈16/DP B/param + gathered buffers.', zeroRef('§3, ZeRO-DP stages 1–3')),
  card(U3, 'zero-comm', 'Communication price of ZeRO stage 3?', 'Parameter all-gathers in forward and backward on top of gradient reduce-scatter: ≈1.5× DP communication volume in the paper analysis.', zeroRef('§4, Communication analysis')),
  card(U3, 'fsdp-mechanism', 'How does FSDP bound peak parameter memory?', 'Flatten+shard per unit; all-gather a unit just before use, reshard/free after; prefetch next unit to overlap. Peak ≈ one gathered unit.', fsdpRef('§3–4, FSDP design')),
  card(U3, 'fsdp-granularity', 'FSDP wrap granularity trade-off?', 'Smaller units: lower peak gathered memory, more collectives/overhead. Larger units: the reverse.', fsdpRef('§5, Granularity trade-offs')),
  card(U3, 'shard-vs-tp', 'What does ZeRO/FSDP not solve that TP does?', 'A single layer larger than device memory: sharding removes replicated state across DP ranks; TP splits one layer computation.', synth('Original synthesis: boundary between ZeRO and Megatron TP.')),
  card(U4, 'mp-recipe', 'The four elements of the Micikevicius mixed-precision recipe?', 'FP16 storage/compute, FP32 master weights, FP32 accumulation, loss scaling. Each fixes a named failure.', micikeviciusRef('§2–3, Mixed precision recipe')),
  card(U4, 'fp16-bf16', 'FP16 vs BF16: range and mantissa?', 'FP16: 5 exponent bits (max ≈65,504, needs loss scaling), 10 mantissa. BF16: 8 exponent bits (FP32 range), 7 mantissa.', synth('Original arithmetic synthesis from IEEE 754 half/bfloat16 layouts.')),
  card(U4, 'loss-scaling', 'How does loss scaling work, including dynamic adjustment?', 'Scale loss by S, unscale gradients before the step. Dynamic: halve S on inf/NaN, grow after clean steps.', micikeviciusRef('§3, Loss scaling')),
  card(U4, 'master-weights', 'Why keep FP32 master weights?', 'Small updates round to zero in FP16/BF16 storage; without the master copy training stalls silently.', micikeviciusRef('§2, FP32 master weights')),
  card(U4, 'rematerialization', 'Activation checkpointing: cost and saving?', 'Store layer boundaries, recompute interiors in backward: ≈+33% FLOPs (extra forward) for activation memory cut by ~segment factor.', synth('Original arithmetic synthesis from AI-1 accounting (honesty label: no canonical source).')),
  card(U4, 'restart-cost', 'Checkpoint restart cost components?', 'Bytes ÷ sustained storage bandwidth + re-warm (data loader, compilation, optimizer restore). Interval trades lost recompute vs write overhead.', synth('Original arithmetic synthesis from first principles (honesty label).')),
  card(U4, 'distributed-ckpt', 'Why is checkpointing under sharding a distributed problem?', 'No rank holds the full model; save is cooperative and load must reshard to a possibly different parallel degree.', pytorchCheckpointRef('Distributed checkpoint save/load and resharding')),  card(U1, 'width-depth', 'Wider vs deeper at fixed parameters: systems difference?', 'Depth adds sequential latency/checkpointing pressure; width adds per-layer matrix size and TP communication. Parameter count alone does not determine cost.', synth('Original synthesis from AI-1 arithmetic and AI-2 costs.')),
  card(U1, 'context-capacity', 'Doubling context length at fixed memory does what to concurrency?', 'KV cache per sequence doubles, so sequences that fit roughly halve. Context is a capacity decision.', synth('Original arithmetic synthesis from KV formula.')),
  card(U1, 'frontier-range', 'Limits of the ~20 tokens/parameter frontier?', 'A fit over studied sizes/data/architecture; extrapolation far beyond range or to different data quality is a labeled assumption.', hoffmannRef('§3–4, Fitted range')),
  card(U2, 'activation-coupling', 'Why can a TP/PP choice that fits weights still OOM?', 'Activation memory: PP stores in-flight micro-batch activations, DP replicates them, TP shards some. Batch/sequence/micro-batches set the term.', synth('Original synthesis from GPipe/Megatron mechanisms.')),
  card(U2, 'interleaved', 'Interleaved pipeline schedule purpose?', 'Multiple stage chunks per rank cut bubble fraction at extra communication cost (Narayanan et al.).', narayananRef('§3, Interleaved pipeline schedule')),
  card(U2, 'escalation-order', 'Why try ZeRO/FSDP before TP/PP?', 'Sharding removes replicated state without per-layer collectives; TP/PP needed when one layer/activations force it. Escalation order controls complexity.', zeroRef('§3, ZeRO stages')),
  card(U3, 'checkpoint-shard', 'Checkpointing under ZeRO/FSDP requires what?', 'Cooperative distributed save and resharding to a possibly different DP degree on load.', pytorchCheckpointRef('Distributed checkpoint save/load and resharding')),
  card(U3, 'offload', 'CPU/NVMe offload trade?', 'Capacity escape hatch: bigger models fit, step time pays. Not a throughput strategy.', zeroRef('§3, Offload extensions')),
  card(U3, 'small-batch-shard', 'Stage 3 with small per-rank batch pathology?', 'All-gather volume is batch-independent while compute shrinks: communication fraction explodes.', synth('Original arithmetic synthesis from ZeRO §4 volumes.')),
  card(U4, 'activation-scaling', 'Activation memory scales with what?', 'Batch × sequence × width × layers (without rematerialization); often exceeds model state at large batch/sequence.', synth('Original arithmetic synthesis from layer shapes.')),
  card(U4, 'async-ckpt', 'Async checkpointing changes what?', 'Which resource pays (host RAM/bandwidth, crash window loses in-flight checkpoint), not whether someone pays.', synth('Original synthesis (honesty label).')),
  card(U4, 'restore-drill', 'When is a checkpoint real?', 'After a timed restore drill: untested paths, degree-locked formats, missing optimizer/RNG/data state make write-only artifacts.', synth('Original synthesis (honesty label).')),

]

export const QUIZ_A: QuizQuestion[] = [
  quiz(U1, 'budget-choice', 'Fixed training FLOP budget, goal is lowest loss. Model A: 70B params on 350B tokens. Model B: 35B on 700B tokens. Hoffmann et al. predict?', ['A, bigger model always wins', 'B, A is undertrained relative to the ~20 tokens/param frontier', 'Equal, same 6ND', 'Unknowable without serving volume'], 1, 'Same FLOPs, but A sits at 5 tokens/param, far under the frontier; B at 20 is near compute-optimal for loss. Serving volume (D) matters for total cost, not for the training-loss question asked.', hoffmannRef('§4, Compute-optimal frontier')),
  quiz(U1, 'kv-sizing', 'd=4096, 32 layers, 32 KV heads of dim 128, FP16. KV cache per token?', ['0.5 MB', '1 MB', '2 MB', '4 MB'], 0, '2 (K and V) × 32 layers × 32 heads × 128 dim × 2 B = 524,288 B = 0.5 MiB per token. Larger options double-count K/V or bytes.', synth('Original arithmetic synthesis from the KV-cache formula in this unit.')),
  quiz(U1, 'attention-dominance', 'd=4096, sequence 2048. Which dominates per-layer FLOPs?', ['Attention scores, because quadratic', 'Projections/FFN, because s < ~3d', 'Embeddings', 'They are exactly equal'], 1, 'Attention ≈4s²d, linear terms ≈12sd²; ratio s/(3d)=2048/12288≈1/6. Quadratic only wins at long context relative to width.', synth('Original arithmetic synthesis from Vaswani et al. Table 1.')),
  quiz(U1, 'memory-claim', '“The 7B model needs 14 GB, so training fits on one 24 GB card.” The error?', ['FP16 is 1 byte', 'Training state is ~16 B/param plus activations, not 2 B/param weights-only', '7B models cannot train', 'Gradients are free'], 1, 'Weights-only arithmetic: mixed-precision Adam state ≈16 B/param ≈112 GB before activations. Sharding/offload/TP-PP exist because of this gap.', zeroRef('§2–3, Model-state memory analysis')),
  quiz(U1, 'overtrain', 'A team overtrains a small model far past 20 tokens/param. When is that rational?', ['Never, it violates scaling laws', 'When expected served volume makes per-token inference savings repay extra training FLOPs', 'When data is unlimited', 'When GPUs are idle'], 1, 'The frontier optimizes training loss per FLOP; total cost includes inference forever. High served volume flips the optimum toward smaller, overtrained models.', synth('Original design-judgment synthesis extending Hoffmann et al.')),
  quiz(U2, 'tp-placement', 'TP=8 across two nodes over Ethernet-class links; step time is terrible. First diagnosis?', ['Batch too small', 'Per-layer all-reduces on a slow fabric: TP belongs inside the node', 'Too many micro-batches', 'Loss scaling'], 1, 'TP synchronizes inside every layer; inter-node latency is paid hundreds of times per step. Move TP intra-node, PP/DP across.', narayananRef('§3, Placement rules')),
  quiz(U2, 'bubble-math', 'PP=8 stages, 8 micro-batches. Bubble fraction (simple schedule)?', ['~12%', '~47%', '~87%', '0%'], 1, 'Bubble slots = stages−1 = 7 against 8 useful micro-batch slots: 7/(8+7) ≈ 47% of pipeline time idle. Micro-batches must far exceed stages.', gpipeRef('§3, Bubble analysis')),
  quiz(U2, 'capacity', 'Model does not fit on one device; fabric inside node is fast, across nodes slow. First escalation?', ['DP only, more ranks', 'TP within node and/or PP across nodes (DP alone never adds capacity)', 'Larger global batch', 'Gradient accumulation'], 1, 'DP replicates the full model per rank. Capacity comes from TP (split layers) or PP (split layer ranges), placed by fabric.', narayananRef('§3, Parallelism dimensions')),
  quiz(U2, 'dp-batch', 'Doubling DP ranks at fixed global batch halves step time in a vendor claim. Skepticism?', ['None, DP scales linearly', 'Per-rank batch halves: matrix efficiency falls and all-reduce fraction rises; claim must state what is held fixed', 'DP cannot exceed 8 ranks', 'Gradients stop synchronizing'], 1, 'Fixed global batch = strong scaling; smaller per-rank work, same collective volume. Throughput claims must name the held-fixed quantity.', synth('Original synthesis from DP mechanics in Narayanan et al. §3.')),
  quiz(U3, 'stage-choice', 'Stage 2 fits with headroom on a slow inter-node fabric. Move to stage 3?', ['Yes, more sharding is always better', 'No: stage 3 adds parameter all-gathers for memory you do not need, paid in exposed communication', 'Yes, stage 3 reduces communication', 'Stage 3 only affects checkpointing'], 1, 'Stage 3 buys memory with collectives (≈1.5× DP volume). If stage 2 fits, the exchange is negative on a slow fabric.', zeroRef('§4, Stage communication comparison')),
  quiz(U3, 'per-rank-state', '7B params, DP=8, ZeRO stage 3. Approx per-rank model state (excl. activations/buffers)?', ['112 GB', '56 GB', '14 GB', '1.75 GB'], 2, '16 B/param × 7B = 112 GB total; sharded by 8 ≈ 14 GB per rank, plus gathered buffers and activations.', zeroRef('§3, ZeRO-DP stages')),
  quiz(U3, 'fsdp-peak', 'FSDP job OOMs at first forward despite sharded state fitting. Likely cause?', ['Sharding is broken', 'Peak memory: gathered unit + activations + fragmentation, not steady-state sharded bytes, is what OOMs', 'DP degree too high', 'Loss scale'], 1, 'All-gathered units, activations, and fragmentation set peak. Wrap granularity and activation checkpointing are the levers.', fsdpRef('§5, Peak-memory accounting')),
  quiz(U4, 'bf16-scaling', 'Switching FP16→BF16, the team keeps aggressive loss scaling “for safety”. Assessment?', ['Required, BF16 underflows more', 'BF16 has FP32 exponent range; loss scaling is generally unnecessary and adds overflow risk at the top', 'Loss scaling affects only inference', 'BF16 needs FP64 master weights'], 1, 'Loss scaling exists for FP16 narrow range. BF16 trades mantissa for range; scaling it up invites overflow for no underflow benefit.', synth('Original synthesis from format ranges and Micikevicius et al. §3.')),
  quiz(U4, 'stall', 'Loss plateaus early, no NaNs, FP16 training without master weights. Mechanism?', ['Data exhausted', 'Small updates round to zero in FP16 weight storage; FP32 master copy is load-bearing', 'Too much loss scaling', 'Attention saturation'], 1, 'Update magnitude below FP16 ulp at weight magnitude vanishes. Master weights accumulate updates in FP32.', micikeviciusRef('§2, FP32 master weights')),
  quiz(U4, 'ckpt-interval', 'Checkpoint write takes 10 min; failures lose on average half the interval. Doubling checkpoint frequency?', ['Always good', 'Trades ~2× write overhead (steady tax) against halved expected lost recompute; optimum is arithmetic given failure rate', 'Only storage matters', 'Async checkpointing makes it free'], 1, 'Both terms are computable once failure rate is stated. Async moves cost to host RAM/bandwidth, not to zero.', synth('Original arithmetic synthesis from first principles (honesty label).')),
  quiz(U4, 'weights-only-ckpt', 'Resume from a weights-only checkpoint gives different loss trajectory. Why?', ['Corruption', 'Optimizer state and data position were not saved: it is a warm restart, not the same run', 'RNG is irrelevant', 'Checkpoints must be FP32'], 1, 'Resumable training state includes optimizer, RNG, and data position; weights alone change dynamics.', pytorchCheckpointRef('State dict contents for resumable training')),
  quiz(U1, 'shape-cost', 'Two 7B models, one deep-narrow, one shallow-wide. Serving latency claim from params alone?', ['Equal, same params', 'Invalid: depth is sequential, width changes matrix/KV shapes; shape determines systems cost', 'Deep always faster', 'Wide always faster'], 1, 'Parameter count is not a latency model. Layer count, width, KV heads, and batch decide.', synth('Original synthesis from AI-1 arithmetic.')),
  quiz(U2, 'overlap-free', '“Communication is overlapped, so it is free.” Error?', ['None', 'Overlapped collectives still consume bandwidth/compute; exposed communication is the cost metric', 'Overlap is impossible', 'Only DP overlaps'], 1, 'Overlap hides latency behind compute but contends for resources. Measure exposed fraction.', synth('Original synthesis from Narayanan et al. measurements.')),
  quiz(U3, 'reshard-policy', 'Keeping FSDP parameters gathered through backward trades?', ['Nothing', 'One saved all-gather per unit against higher peak memory; flips with headroom/fabric', 'Correctness', 'Checkpoint size'], 1, 'Resharding policy is a memory-vs-communication exchange, set by measurement.', fsdpRef('§4, Resharding policy')),
  quiz(U4, 'selective-remat', 'Selective rematerialization principle?', ['Recompute everything', 'Recompute cheap memory-heavy activations, store expensive small ones; per-operator arithmetic', 'Store everything', 'Checkpoint only optimizer'], 1, 'All-or-nothing flags leave the exchange rate unoptimized.', synth('Original synthesis from AI-1 arithmetic.')),
  quiz(U2, 'stage-imbalance', 'Pipeline throughput below prediction, bubble larger than (p-1)/m. Check first?', ['Loss scale', 'Stage imbalance: embedding/loss stages or uneven layers make slowest stage the ceiling', 'DP degree', 'Vocab size'], 1, 'Balanced FLOPs per stage is a design requirement (GPipe).', gpipeRef('§2, Balanced partitioning')),
  quiz(U4, 'skip-rate', 'Dynamic loss scaling skips increasing fraction of steps. Interpretation?', ['Mechanism working, ignore forever', 'Overflow signal: investigate scale/learning rate; rising skip rate is data', 'Switch to FP64', 'Disable scaling'], 1, 'Occasional skips are the control loop working; a rising rate indicates instability.', micikeviciusRef('§3, Dynamic loss scaling')),
]
