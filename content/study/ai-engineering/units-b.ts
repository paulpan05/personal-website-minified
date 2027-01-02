import type { Flashcard, QuizQuestion, StudyUnit } from '@/lib/study/types'
import {
  AI_SOURCES,
  awqRef,
  b,
  card,
  colbertRef,
  dprRef,
  faissRef,
  gptqRef,
  gqaRef,
  hnswRef,
  orcaRef,
  pagedRef,
  quiz,
  ragRef,
  speculativeRef,
  synth,
} from './shared'

/**
 * AI units 5–8 (roadmap Module 3: Serving AI-5/6, Retrieval
 * AI-7/8). Coverage map (claim -> assessment):
 *  AI-5 prefill/decode asymmetry, iteration-level scheduling,
 *    paged KV blocks, fragmentation, GQA/MQA KV reduction ->
 *    cards + quiz, exercise ai-ex-paged-kv-scheduler.
 *  AI-6 weight-only quantization error, GPTQ/AWQ mechanisms,
 *    speculative decoding exactness and acceptance math ->
 *    cards + quiz, exercise ai-ex-speculative-quantization.
 *  AI-7 bi-encoder vs late interaction, HNSW graph search,
 *    IVF/PQ, recall-latency measurement -> cards + quiz,
 *    exercise ai-ex-ann-recall.
 *  AI-8 retrieval-generation interface, freshness/index updates,
 *    failure attribution (synthesis-labeled production guidance)
 *    -> cards + quiz, rubric prompt ai-rag-design.
 */

const U5 = 'serving-kv-continuous-batching'
const U6 = 'serving-quantization-speculative'
const U7 = 'embeddings-ann-retrieval'
const U8 = 'rag-systems'

export const UNITS_B: StudyUnit[] = [
  {
    id: U5,
    title: 'Serving I: KV cache, continuous batching, PagedAttention',
    module: 'Serving',
    reading:
      'Yu et al., “Orca,” OSDI 2022, §3–4 (iteration-level scheduling, selective batching); Kwon et al., “PagedAttention,” SOSP 2023, §3–5 (paged KV cache, block tables, scheduling); Ainslie et al., “GQA,” EMNLP 2023, §2 (grouped-query attention). Prerequisites: AI-1 (KV arithmetic); GPU-1 roofline recommended. Serving-engine feature specifics are fast-staling: dated Reference appendix (as of Dec 25, 2026).',
    hours: 6,
    normalWeek: 5,
    accelerated: true,
    notes: [
      b('Prefill and decode are different workloads sharing one engine: prefill processes the whole prompt in parallel (compute-bound, large matrices), decode generates one token per sequence per step (memory-bound: all weights read for a handful of FLOPs per sequence). Serving design is mostly managing this asymmetry.', synth('Original arithmetic synthesis for serving-kv-continuous-batching: phase asymmetry derived from AI-1 arithmetic and the Orca/PagedAttention workload descriptions.')),
      b('Decode arithmetic intensity ≈ batch size in FLOP/byte terms: each step reads all weights once to produce one token per sequence, so larger decode batch amortizes weight traffic. Batch size is the decode efficiency knob — and KV cache capacity (AI-1) is what limits it.', synth('Original arithmetic synthesis for serving-kv-continuous-batching: weight-traffic amortization derived from AI-1 shapes; capacity coupling from PagedAttention §3.')),
      b('Static batching wastes the engine: requests batched together must wait for the longest generation, and finished slots idle. Orca’s iteration-level scheduling re-forms the batch every decode iteration — finished requests leave, waiting requests join — so the batch is a per-step decision, not a per-request commitment.', orcaRef('§3, Iteration-level scheduling')),
      b('Selective batching (Orca): attention cannot batch across requests with different KV lengths the way linear layers can; the engine batches the operations that batch cleanly and runs attention per request (or with length-aware kernels). Knowing which ops batch is an architecture fact, not an implementation detail.', orcaRef('§4, Selective batching')),
      b('PagedAttention manages KV cache like virtual memory: fixed-size blocks, a per-sequence block table mapping logical positions to physical blocks, allocation on demand as generation proceeds. Internal fragmentation is bounded by one block per sequence instead of worst-case preallocation per request.', pagedRef('§4, PagedAttention and block tables')),
      b('Paging also enables sharing: sequences sharing a prompt prefix (or beam branches) reference the same physical blocks copy-on-write, so shared prefixes cost memory once. Prefix reuse is a memory feature before it is a latency feature.', pagedRef('§4–5, Block sharing and copy-on-write')),
      b('When KV blocks run out, the scheduler must preempt: recompute (discard blocks, re-prefill later) or swap (move blocks to host memory). Preemption policy is where memory management becomes latency policy — the victim choice is visible to users as tail latency.', pagedRef('§5, Scheduling and preemption')),
      b('Grouped-query attention (GQA) shares each KV head across a group of query heads; multi-query attention (MQA) is the one-KV-head extreme. KV cache and decode KV traffic shrink by the group factor at small quality cost — a model-architecture decision made for serving economics.', gqaRef('§2, Grouped-query attention')),
      b('Latency vocabulary must separate time-to-first-token (prefill + queueing) from inter-token latency (decode steps). A single “latency” number hides which phase a change helped and which it hurt.', synth('Original design-judgment synthesis for serving-kv-continuous-batching: metric separation derived from the prefill/decode asymmetry in Orca and PagedAttention.')),
    ],
    tradeoffs: [
      b('Batch size vs latency: larger decode batches raise throughput and per-token efficiency but lengthen each step and queueing delay. Throughput-optimal and latency-optimal operating points differ; the SLO picks the point.', orcaRef('§5, Throughput/latency evaluation')),
      b('Block size: larger KV blocks reduce block-table overhead and improve kernel efficiency but raise internal fragmentation (up to a block wasted per sequence); smaller blocks do the reverse. The optimum is workload length distribution, measured.', pagedRef('§6, Block-size analysis')),
      b('Chunked/mixed prefill-decode scheduling: interleaving prefill chunks with decode steps bounds decode stalls from long prompts, at some prefill efficiency cost. Fairness between phases is a scheduling policy choice.', synth('Original design-judgment synthesis for serving-kv-continuous-batching: phase-interleaving trade-off derived from Orca iteration-level scheduling; engine specifics dated in the Reference appendix.')),
      b('GQA group size vs quality: more sharing, less KV memory/traffic, more quality risk. It is chosen at model-design/training time (or by checkpoint conversion, Ainslie et al.), not toggled at serving time.', gqaRef('§3, Uptraining multi-head checkpoints to GQA')),
    ],
    pitfalls: [
      b('Sizing concurrency from weights alone: KV cache for the target context × concurrency is usually the binding memory term (AI-1 arithmetic). Engines OOM or preempt-thrash when this is discovered in production instead of on paper.', pagedRef('§3, KV-cache memory analysis')),
      b('Benchmarking with uniform short prompts: fragmentation, preemption, and scheduling pathologies appear under length variance and load. A serving claim without a length distribution and arrival process is not a claim.', synth('Original design-judgment synthesis for serving-kv-continuous-batching: evaluation discipline derived from Orca/PagedAttention workload analyses.')),
      b('Treating prefix-cache hits as free: shared blocks pin memory and complicate eviction; a cache that never evicts becomes the capacity limit it was meant to relax.', pagedRef('§5, Block management and eviction')),
      b('Head-of-line blocking by one long prefill: without chunking or phase separation, a single huge prompt stalls every decoding sequence’s inter-token latency.', synth('Original design-judgment synthesis for serving-kv-continuous-batching: consequence of phase asymmetry under iteration-level scheduling (Orca §3).')),
    ],
    sources: [AI_SOURCES.orca, AI_SOURCES.pagedAttention, AI_SOURCES.gqa],
  },
  {
    id: U6,
    title: 'Serving II: quantization & speculative decoding',
    module: 'Serving',
    reading:
      'Frantar et al., “GPTQ,” ICLR 2023, §3 (one-shot weight quantization with Hessian-aware updates); Lin et al., “AWQ,” MLSys 2024, §3 (activation-aware per-channel scaling); Leviathan, Kalman & Matias, “Speculative Decoding,” ICML 2023, §2–3 (draft–verify algorithm and exactness). Prerequisites: AI-5. Quantization recipes and kernel support are fast-staling: dated Reference appendix (as of Dec 25, 2026); error arithmetic and exactness are the durable core.',
    hours: 5,
    normalWeek: 6,
    accelerated: false,
    notes: [
      b('Weight-only quantization stores weights in fewer bits (e.g. INT4) and dequantizes on the fly; decode is weight-traffic-bound (AI-5), so fewer weight bytes directly raise decode speed and capacity, while activations stay higher precision. It is a bandwidth optimization wearing a compression costume.', synth('Original arithmetic synthesis for serving-quantization-speculative: bandwidth consequence of AI-5 decode analysis applied to GPTQ/AWQ weight-only schemes.')),
      b('Uniform quantization error: with step size Δ = (max−min)/(2^b − 1), round-to-nearest error per weight is at most Δ/2, and outliers stretch Δ for every weight in the group. Group-wise scales (per row/block of weights) exist to contain outlier damage.', synth('Original arithmetic synthesis for serving-quantization-speculative: quantization step/error bounds from first principles, the setting GPTQ/AWQ optimize within.')),
      b('GPTQ quantizes weights column by column, using second-order (Hessian) information from calibration data to update remaining unquantized weights so layer output error is minimized, not per-weight error. The objective is output fidelity, which is why naive round-to-nearest loses at 4 bits.', gptqRef('§3, GPTQ algorithm')),
      b('AWQ observes that a small fraction of weight channels — identified by activation magnitude — are salient: scaling those channels up (and activations down) before quantization protects them from relative error. Activation statistics, not weight magnitude alone, pick what to protect.', awqRef('§3, Activation-aware scaling')),
      b('Calibration data is part of the method: GPTQ/AWQ quality depends on representative calibration activations. Quantizing on unrepresentative data and evaluating on the target distribution is a silent quality regression with no error message.', gptqRef('§4, Calibration and evaluation setup')),
      b('Speculative decoding: a small draft model proposes γ tokens; the target model verifies them in one parallel forward pass, accepting each with probability min(1, p/q) and resampling on first rejection. The output distribution is exactly the target model’s — speed without quality change, when implemented exactly.', speculativeRef('§2, Speculative sampling algorithm')),
      b('Expected tokens per verification step grows with acceptance rate α: ≈ (1 − α^(γ+1))/(1 − α). Speedup therefore depends on draft/target agreement on your traffic, and γ trades draft cost against wasted verification on rejection.', speculativeRef('§3, Expected tokens and speedup analysis')),
      b('Speculation helps most when decode is latency-bound at small batch; at large batch the engine is already throughput-efficient and draft/verify overhead can erase gains. Like batching (AI-5), it is an operating-point decision.', synth('Original design-judgment synthesis for serving-quantization-speculative: batch-regime interaction derived from AI-5 decode economics and speculative §3 analysis.')),
    ],
    tradeoffs: [
      b('Bits vs quality vs kernel reality: 4-bit weights halve traffic again vs 8-bit, but dequantization kernels, group-size overhead (scales/zeros are bytes too), and quality validation decide the real win. Headline bit-width is not delivered speedup.', awqRef('§4, System and kernel considerations')),
      b('Draft model choice: a stronger draft raises acceptance but costs more per proposal; a weaker draft is cheap and often rejected. The optimum is measured acceptance × draft cost on representative prompts.', speculativeRef('§3–4, Draft model trade-offs')),
      b('Quantization-aware training vs post-training quantization: QAT can recover more quality but costs a training run; GPTQ/AWQ-style PTQ is one-shot on a frozen model. The decision is budget and quality bar, not fashion.', synth('Original design-judgment synthesis for serving-quantization-speculative: PTQ positioning from GPTQ/AWQ introductions.')),
    ],
    pitfalls: [
      b('“Lossless” quantization claims without a metric, dataset, and tolerance: quality is a measured distribution shift, and perplexity on one corpus does not certify task quality on yours.', synth('Original design-judgment synthesis for serving-quantization-speculative: validation discipline consistent with GPTQ/AWQ evaluation sections.')),
      b('Greedy-acceptance “speculation” that changes outputs: accepting draft tokens whenever they match argmax is not the exact algorithm for sampled decoding; exactness requires the min(1, p/q) test and residual resampling.', speculativeRef('§2, Exactness of speculative sampling')),
      b('Ignoring scale/zero-point overhead in memory math: group-wise quantization metadata adds bytes per group; effective bits per weight exceed the headline width, materially at small group sizes.', synth('Original arithmetic synthesis for serving-quantization-speculative: metadata overhead accounting for group-wise schemes in GPTQ/AWQ.')),
      b('Quantizing the KV cache and weights with one policy: KV quantization error compounds over context and interacts with attention; it is a separate validation from weight-only schemes.', synth('Original design-judgment synthesis for serving-quantization-speculative: KV-vs-weight error distinction from AI-5 cache structure.')),
    ],
    sources: [AI_SOURCES.gptq, AI_SOURCES.awq, AI_SOURCES.speculative],
  },
  {
    id: U7,
    title: 'Embeddings, ANN & retrieval',
    module: 'Retrieval',
    reading:
      'Karpukhin et al., “Dense Passage Retrieval,” EMNLP 2020, §3 (bi-encoder retrieval); Khattab & Zaharia, “ColBERT,” SIGIR 2020, §3 (late interaction); Malkov & Yashunin, HNSW, IEEE TPAMI 2020, §4 (graph construction/search); Johnson, Douze & Jégou, “Billion-Scale Similarity Search with GPUs,” IEEE TBD 2021, whole paper (IVF/PQ and the FAISS design space). Prerequisites: linear-algebra literacy; DSA graphs helpful. Index-library APIs are fast-staling; recall/latency methodology is the durable core.',
    hours: 6,
    normalWeek: 7,
    accelerated: true,
    notes: [
      b('A bi-encoder embeds query and passage independently into single vectors; retrieval is nearest-neighbor search by dot product/cosine. Independence is what makes it indexable at scale — passage vectors are precomputed once — and also its expressiveness ceiling: no query–passage interaction until scoring.', dprRef('§3, Dense Passage Retrieval model')),
      b('Training signal decides embedding quality: DPR trains with in-batch negatives plus mined hard negatives (BM25-retrieved passages the model must rank below gold). Easy negatives teach little; hard-negative mining is where retrieval quality is made.', dprRef('§3–4, Training with hard negatives')),
      b('ColBERT late interaction keeps per-token embeddings and scores by MaxSim: each query token takes its best match over passage tokens, summed. It recovers much cross-encoder interaction while staying indexable, at the cost of storing many vectors per passage.', colbertRef('§3, Late interaction and MaxSim')),
      b('Exact nearest-neighbor search is O(N·d) per query; approximate indexes trade recall for latency/memory. Recall@k against exact ground truth, at stated latency and memory, is the only honest ANN comparison — any single number alone can be gamed.', faissRef('§2, Similarity search problem and evaluation')),
      b('HNSW builds a layered navigable small-world graph: greedy routing from sparse top layers to the dense base layer, with efSearch controlling candidate list size at query time. Recall rises with efSearch and graph degree M; memory is vectors plus graph edges.', hnswRef('§4, HNSW algorithm')),
      b('IVF (inverted file) partitions vectors into Voronoi cells by coarse quantization; search probes the nearest nprobe cells only. Recall rises with nprobe; skewed cell sizes create latency tails that averages hide.', faissRef('§3, Inverted-file indexes')),
      b('Product quantization (PQ) compresses vectors into short codes (subvector codebooks), enabling billion-scale indexes in RAM and fast approximate distance via lookup tables — at recall cost that reranking with exact vectors can partially repay.', faissRef('§3, Product quantization')),
      b('Two-stage retrieval is the standard shape: cheap high-recall first stage (ANN over bi-encoder vectors) then expensive precise reranking (cross-encoder or late interaction) over tens of candidates. Each stage is optimized against its own metric: recall@K for stage one, ranking quality for stage two.', synth('Original design-judgment synthesis for embeddings-ann-retrieval: two-stage composition of DPR/ColBERT mechanisms.')),
      b('Index freshness is a systems property: inserts/deletes, embedding-model version changes (old and new vectors are incomparable — full re-embed), and compaction/rebuild windows belong in the design, not in incident response (AI-8).', synth('Original design-judgment synthesis for embeddings-ann-retrieval: index-lifecycle consequences of precomputed embeddings (DPR) and graph indexes (HNSW).')),
    ],
    tradeoffs: [
      b('Bi-encoder vs late interaction vs cross-encoder: indexability and latency fall, interaction expressiveness rises, in that order. The choice is a latency/memory/quality budget, often resolved by staging rather than picking one.', colbertRef('§2, Interaction model comparison')),
      b('HNSW vs IVF+PQ: HNSW typically wins recall/latency at moderate scale with higher memory and slower builds; IVF+PQ wins memory at billion scale. Scale and update rate, not benchmark screenshots, decide.', faissRef('§4, Index comparison methodology')),
      b('Dimension vs quality: higher embedding dimension costs memory and distance compute linearly; truncating/quantizing dimensions trades recall for capacity. Measure recall@k on your corpus before paying for dimensions.', synth('Original design-judgment synthesis for embeddings-ann-retrieval: dimension-cost arithmetic from FAISS index accounting.')),
      b('Recall target vs downstream need: retrieval recall beyond what the reranker/generator can use is wasted latency; too little recall caps everything downstream. The target comes from the consuming system (AI-8), not from ANN pride.', synth('Original design-judgment synthesis for embeddings-ann-retrieval: recall budgeting against AI-8 consumption.')),
    ],
    pitfalls: [
      b('Evaluating ANN on random vectors: real embeddings are clustered and anisotropic; recall/latency on synthetic uniform data does not transfer. Ground truth must be exact search over the real corpus.', faissRef('§2, Evaluation methodology')),
      b('Mixing embedding versions in one index: vectors from different model versions live in different spaces; similarity across versions is meaningless even at equal dimension. Version the index, re-embed on upgrade.', synth('Original design-judgment synthesis for embeddings-ann-retrieval: versioning consequence of learned embedding spaces (DPR).')),
      b('Tuning efSearch/nprobe on mean latency: ANN latency tails come from graph/cell skew; p95/p99 at target recall is the operating claim.', hnswRef('§5, Search complexity and parameters')),
      b('Deleting by tombstone forever: graph indexes degrade as deleted nodes accumulate; rebuild/compaction policy is part of correctness of recall over time.', synth('Original design-judgment synthesis for embeddings-ann-retrieval: HNSW update/deletion lifecycle from §4 structure.')),
    ],
    sources: [AI_SOURCES.dpr, AI_SOURCES.colbert, AI_SOURCES.hnsw, AI_SOURCES.faiss],
  },
  {
    id: U8,
    title: 'RAG systems',
    module: 'Retrieval',
    reading:
      'Lewis et al., “Retrieval-Augmented Generation,” NeurIPS 2020, §2–3 (retriever–generator architecture and training); AI-7 sources for the retrieval stage. Prerequisites: AI-7; System Design core (freshness, pipelines) for the systems half. Honesty label: production RAG recipes have no canonical vetted source — chunking, hybrid-search, and freshness guidance here is labeled synthesis from the assigned papers plus first principles. Framework/tooling specifics are fast-staling and excluded from the durable core.',
    hours: 4,
    normalWeek: 8,
    accelerated: true,
    notes: [
      b('RAG couples a retriever (non-parametric memory: an index over documents) with a generator conditioned on retrieved passages. Lewis et al. train retriever and generator jointly, marginalizing over retrieved documents; most production systems compose frozen parts instead — same interface, different training story, and the difference matters for failure analysis.', ragRef('§2–3, RAG architecture and training')),
      b('The retrieval–generation interface is a contract: what units are retrieved (chunk size/overlap), how many (top-k), in what order, with what metadata/citations, inside what context budget. Most RAG quality work is renegotiating this contract, not swapping models.', synth('Original design-judgment synthesis for rag-systems: interface-contract framing (honesty label: production recipes have no canonical vetted source).')),
      b('Chunking trades precision against context: small chunks retrieve precisely but fragment reasoning; large chunks carry context but dilute similarity and waste context budget. Chunk boundaries should follow document structure where it exists, not only character counts.', synth('Original design-judgment synthesis for rag-systems: chunking trade-off from first principles (honesty label).')),
      b('Freshness is a systems problem: source changes must propagate through extraction, chunking, embedding, and index update with a stated staleness bound, and deletions must actually delete (privacy/correctness), including from caches and replicas.', synth('Original design-judgment synthesis for rag-systems: freshness pipeline reasoning (honesty label), building on AI-7 index lifecycle.')),
      b('Failure attribution separates three buckets: retrieval failure (answer-bearing passage not in top-k), generation failure (passage present, answer wrong/ungrounded), and corpus failure (answer not in the corpus at all). Each bucket has a different fix and owner; aggregate answer accuracy alone cannot direct work.', synth('Original design-judgment synthesis for rag-systems: failure-attribution taxonomy (honesty label) consistent with Lewis et al. component structure.')),
      b('Groundedness must be evaluated separately from fluency: does every claim follow from retrieved passages, with citations that resolve to the supporting span? A fluent answer with fabricated citations is worse than an abstention.', synth('Original design-judgment synthesis for rag-systems: groundedness evaluation (honesty label), methodology in AI-9.')),
      b('Hybrid retrieval (sparse lexical + dense) covers complementary failures: exact identifiers/rare terms favor lexical matching; paraphrase favors dense. Fusion (e.g. reciprocal-rank) is a recall decision to validate on labeled queries, not a default to assume.', synth('Original design-judgment synthesis for rag-systems: hybrid-retrieval rationale from DPR contrast with lexical retrieval (honesty label).')),
      b('Access control belongs in retrieval, not in the prompt: permission filtering must happen before passages reach the generator, per requesting principal, or the model becomes a confused deputy leaking across tenants.', synth('Original design-judgment synthesis for rag-systems: authorization placement from first principles (honesty label).')),
    ],
    tradeoffs: [
      b('Top-k vs context budget and latency: more passages raise recall and cost, and can degrade generation through distraction. The optimum is measured answer quality per token/latency budget, not maximum k.', synth('Original design-judgment synthesis for rag-systems: top-k trade-off (honesty label).')),
      b('Re-embedding cadence vs index consistency: embedding-model upgrades force full re-embed (AI-7); dual-index migration doubles cost during cutover but avoids mixed-version similarity. Budget the migration when choosing the model.', synth('Original design-judgment synthesis for rag-systems: migration consequence of AI-7 versioning (honesty label).')),
      b('Query rewriting/expansion vs latency and drift: rewriting can raise recall on underspecified queries and can also retrieve for a question the user did not ask. Log rewrites; evaluate end-to-end.', synth('Original design-judgment synthesis for rag-systems: query-rewriting trade-off (honesty label).')),
    ],
    pitfalls: [
      b('Debugging generation for retrieval failures: prompt-tuning around passages that were never retrieved. Instrument retrieval recall on labeled queries first (AI-7 methodology).', synth('Original design-judgment synthesis for rag-systems: attribution discipline (honesty label).')),
      b('Evaluating on questions whose answers are in the generator’s parametric memory: the test passes even with retrieval disabled. RAG evaluation needs corpus-dependent questions and a retrieval-off ablation.', synth('Original design-judgment synthesis for rag-systems: evaluation design (honesty label), AI-9 methodology.')),
      b('Stale-index incidents treated as model incidents: yesterday’s deleted/updated document answering today is a pipeline SLO breach with a named owner, not a hallucination mystery.', synth('Original design-judgment synthesis for rag-systems: freshness ownership (honesty label).')),
      b('Citations as decoration: citation markers that do not resolve to supporting spans train users to trust unverified claims. Verify citation support mechanically where possible.', synth('Original design-judgment synthesis for rag-systems: citation verification (honesty label).')),
    ],
    sources: [AI_SOURCES.rag, AI_SOURCES.dpr, AI_SOURCES.colbert],
  },
]

export const CARDS_B: Flashcard[] = [
  card(U5, 'prefill-decode', 'Prefill vs decode: bound and shape?', 'Prefill: whole prompt parallel, compute-bound. Decode: one token/sequence/step, weight-traffic (memory) bound. Serving manages this asymmetry.', synth('Original synthesis from AI-1 arithmetic and Orca/PagedAttention workloads.')),
  card(U5, 'decode-batch', 'Why does decode batch size drive efficiency, and what limits it?', 'Weights are read once per step for all sequences; larger batch amortizes traffic. KV-cache capacity limits batch×context.', synth('Original arithmetic synthesis from AI-1 shapes; capacity from PagedAttention §3.')),
  card(U5, 'iteration-scheduling', 'Orca iteration-level scheduling?', 'Re-form the batch every decode iteration: finished requests leave, waiting requests join. No waiting for the longest generation in a static batch.', orcaRef('§3, Iteration-level scheduling')),
  card(U5, 'selective-batching', 'Orca selective batching?', 'Batch linear layers across requests; run attention per request/length-aware, because KV lengths differ. Which ops batch is an architecture fact.', orcaRef('§4, Selective batching')),
  card(U5, 'paged-kv', 'PagedAttention block-table design?', 'Fixed-size KV blocks allocated on demand, per-sequence block table (logical→physical). Fragmentation bounded by one block per sequence.', pagedRef('§4, PagedAttention and block tables')),
  card(U5, 'block-sharing', 'What does KV block sharing enable?', 'Shared prefixes/beam branches reference the same physical blocks copy-on-write: shared prefix memory paid once.', pagedRef('§4–5, Block sharing')),
  card(U5, 'preemption', 'KV exhaustion options in PagedAttention scheduling?', 'Preempt by recompute (discard, re-prefill later) or swap to host memory. Victim choice is tail-latency policy.', pagedRef('§5, Scheduling and preemption')),
  card(U5, 'gqa', 'GQA/MQA and why they exist?', 'Query heads share KV heads (GQA groups; MQA one KV head): KV cache/traffic shrink by group factor at small quality cost. Serving economics in architecture.', gqaRef('§2, Grouped-query attention')),
  card(U5, 'ttft-itl', 'TTFT vs inter-token latency?', 'Time-to-first-token = queueing+prefill; inter-token latency = decode step time. One blended latency hides which phase changed.', synth('Original synthesis from prefill/decode asymmetry.')),
  card(U6, 'weight-only', 'Why does weight-only quantization speed decode?', 'Decode is weight-traffic-bound; fewer weight bytes per step raise speed/capacity while activations stay higher precision.', synth('Original synthesis from AI-5 decode economics.')),
  card(U6, 'quant-error', 'Uniform quantization step and max error; outlier effect?', 'Δ=(max−min)/(2^b−1), error ≤Δ/2 per weight. Outliers stretch Δ for the whole group; group-wise scales contain them.', synth('Original arithmetic synthesis from first principles.')),
  card(U6, 'gptq', 'GPTQ mechanism?', 'Column-by-column quantization with Hessian (second-order) updates to remaining weights from calibration data, minimizing layer output error.', gptqRef('§3, GPTQ algorithm')),
  card(U6, 'awq', 'AWQ mechanism?', 'Activation magnitude identifies salient weight channels; scale them up (activations down) pre-quantization to protect relative precision.', awqRef('§3, Activation-aware scaling')),
  card(U6, 'speculative-exact', 'Speculative decoding acceptance rule and exactness?', 'Draft proposes γ tokens; target verifies in parallel; accept each with prob min(1,p/q), resample residual on first rejection. Output distribution exactly target’s.', speculativeRef('§2, Speculative sampling')),
  card(U6, 'speculative-math', 'Expected tokens per verification step?', '≈(1−α^(γ+1))/(1−α) for acceptance rate α. Speedup lives or dies on draft/target agreement on your traffic.', speculativeRef('§3, Expected tokens analysis')),
  card(U7, 'bi-encoder', 'Bi-encoder retrieval: strength and ceiling?', 'Independent query/passage vectors, precomputable and indexable; ceiling is no query–passage interaction until dot product.', dprRef('§3, DPR model')),
  card(U7, 'hard-negatives', 'Why hard negatives in DPR training?', 'In-batch negatives are easy; mined hard negatives (e.g. BM25 hits ranked below gold) teach the discriminations retrieval actually needs.', dprRef('§3–4, Hard negatives')),
  card(U7, 'colbert', 'ColBERT MaxSim?', 'Per-token embeddings; score = sum over query tokens of max similarity to any passage token. Late interaction, indexable, many vectors/passage.', colbertRef('§3, Late interaction')),
  card(U7, 'ann-honesty', 'Honest ANN comparison requires which three numbers?', 'Recall@k vs exact ground truth, at stated latency (tail, not mean), and memory. Any one alone can be gamed.', faissRef('§2, Evaluation methodology')),
  card(U7, 'hnsw', 'HNSW search and its knobs?', 'Layered navigable graph, greedy routing top→base; efSearch (candidate list) and degree M trade recall vs latency/memory.', hnswRef('§4, HNSW algorithm')),
  card(U7, 'ivf-pq', 'IVF and PQ in one line each?', 'IVF: probe nearest nprobe Voronoi cells only. PQ: subvector codebooks compress vectors to short codes for RAM-scale indexes.', faissRef('§3, IVF and product quantization')),
  card(U7, 'two-stage', 'Two-stage retrieval metrics per stage?', 'Stage 1 (ANN): recall@K cheap. Stage 2 (rerank): ranking quality over tens of candidates. Optimize each against its own metric.', synth('Original synthesis composing DPR/ColBERT.')),
  card(U8, 'rag-interface', 'The RAG retrieval–generation contract includes what?', 'Chunk units, top-k, ordering, metadata/citations, context budget. Most RAG quality work renegotiates this contract.', synth('Original synthesis (honesty label: production recipes).')),
  card(U8, 'failure-attribution', 'Three RAG failure buckets?', 'Retrieval (passage not in top-k), generation (present but answer wrong/ungrounded), corpus (answer absent). Different fixes and owners.', synth('Original synthesis (honesty label).')),
  card(U8, 'freshness', 'RAG freshness as systems problem?', 'Source change → extract/chunk/embed/index update within a stated staleness bound; deletions must delete everywhere including caches.', synth('Original synthesis (honesty label).')),
  card(U8, 'authz-retrieval', 'Where does RAG access control belong?', 'In retrieval, per requesting principal, before passages reach the generator — never as a prompt instruction.', synth('Original synthesis (honesty label).')),
  card(U8, 'hybrid', 'Why hybrid sparse+dense retrieval?', 'Lexical wins exact identifiers/rare terms; dense wins paraphrase. Fusion is a recall decision validated on labeled queries.', synth('Original synthesis from DPR contrast (honesty label).')),  card(U5, 'block-size-trade', 'KV block size trade-off?', 'Larger: less table overhead, better kernels, more internal fragmentation. Smaller: reverse. Optimum follows length distribution.', pagedRef('§6, Block-size analysis')),
  card(U5, 'prefix-pin', 'Prefix-cache risk?', 'Shared blocks pin memory and complicate eviction; never-evict cache becomes the capacity limit.', pagedRef('§5, Block management and eviction')),
  card(U5, 'batch-latency', 'Decode batch size vs latency?', 'Larger batch: throughput/efficiency up, step time and queueing up. SLO picks operating point.', orcaRef('§5, Throughput/latency evaluation')),
  card(U6, 'calibration', 'GPTQ/AWQ calibration requirement?', 'Representative activation data; unrepresentative calibration silently regresses target-distribution quality.', gptqRef('§4, Calibration setup')),
  card(U6, 'metadata-overhead', 'Group-wise quantization hidden bytes?', 'Scales/zero-points per group: effective bits/weight exceed headline width, materially at small groups.', synth('Original arithmetic synthesis for group-wise schemes.')),
  card(U6, 'draft-choice', 'Draft model selection metric?', 'Measured acceptance × draft cost on representative prompts; stronger draft accepts more, costs more.', speculativeRef('§3–4, Draft trade-offs')),
  card(U7, 'dimension-cost', 'Embedding dimension cost?', 'Memory and distance compute linear in dimension; measure recall@k on your corpus before paying.', synth('Original synthesis from FAISS accounting.')),
  card(U7, 'hnsw-vs-ivfpq', 'HNSW vs IVF+PQ decision axes?', 'Scale, memory, build/update rate: HNSW recall/latency at moderate scale; IVF+PQ memory at billion scale.', faissRef('§4, Index comparison')),
  card(U7, 'tombstones', 'Graph index deletion debt?', 'Tombstoned nodes degrade recall over time; rebuild/compaction policy is part of recall correctness.', synth('Original synthesis from HNSW structure.')),
  card(U8, 'chunking', 'Chunk size trade-off?', 'Small: precise retrieval, fragmented reasoning. Large: context carried, similarity diluted, budget wasted. Follow document structure.', synth('Original synthesis (honesty label).')),
  card(U8, 'groundedness', 'Groundedness vs fluency?', 'Claims must follow from retrieved passages with resolving citations; fluent fabrication is worse than abstention.', synth('Original synthesis (honesty label).')),
  card(U8, 'query-rewrite', 'Query rewriting risk?', 'Raises recall on underspecified queries; can retrieve for a question not asked. Log rewrites, evaluate end-to-end.', synth('Original synthesis (honesty label).')),

]

export const QUIZ_B: QuizQuestion[] = [
  quiz(U5, 'static-batch', 'Static batching throughput collapses under variable generation lengths because?', ['GPU kernels must be recompiled each time sequence lengths in the batch diverge', 'Finished slots sit idle until the longest sequence in the whole batch completes', 'KV cache fragments as short sequences free memory that no later request can reuse', 'Prefill repeats for every unfinished sequence whenever a shorter one completes'], 1, 'Iteration-level scheduling (Orca) exists precisely to refill slots every decode step instead of per batch.', orcaRef('§3, Iteration-level scheduling')),
  quiz(U5, 'concurrency-sizing', 'Weights use 16 GB of 80 GB. “64 GB free, huge concurrency.” Missing term?', ['Optimizer state, which must stay resident beside the weights for each request', 'KV cache: context × concurrency × per-token bytes, which is usually the binding limit', 'Saved activations for every layer, held per request until its decoding finishes', 'A second weight copy for each concurrent request, so 16 GB multiplies per user'], 1, 'Serving memory is weights + KV cache. Concurrency is set by KV bytes at target context, discovered on paper or in preemption thrash.', pagedRef('§3, KV-cache memory analysis')),
  quiz(U5, 'block-size', 'Doubling KV block size: expected effects?', ['Less internal fragmentation, but more block-table overhead to manage', 'Less block-table overhead, but more internal fragmentation per sequence', 'More external fragmentation, since larger blocks must be contiguous per sequence', 'Less block-table overhead and less fragmentation, since fewer blocks are wasted'], 1, 'Block size trades metadata/kernel efficiency against wasted tail space per sequence; optimum follows length distribution.', pagedRef('§6, Block-size analysis')),
  quiz(U5, 'gqa-effect', 'GQA with group size 4 vs MHA, same model otherwise?', ['KV cache ~4× smaller, with a small quality risk', 'Model weights ~4× smaller, with KV cache size unchanged', 'Prefill compute ~4× lower, with decode memory traffic unchanged', 'Usable context ~4× longer, with no change at all in quality risk'], 0, 'Sharing KV heads shrinks cache/traffic by the group factor; weights and prefill compute barely move.', gqaRef('§2, Grouped-query attention')),
  quiz(U5, 'preempt-choice', 'Under KV pressure, recompute-preemption hurts most when?', ['Contexts are short, since the fixed scheduling cost then dominates the work redone', 'Prompts or contexts are long, since the re-prefill cost is large and swapping may win instead', 'The decode batch is large, since recompute must then restart every running sequence', 'Host bandwidth is scarce, since recompute must first copy the KV cache to host memory'], 1, 'Recompute pays prefill again; swap pays host bandwidth. Long context tilts toward swap, short toward recompute.', pagedRef('§5, Scheduling and preemption')),
  quiz(U6, 'rtn-vs-gptq', 'Naive round-to-nearest INT4 loses much more quality than GPTQ INT4 because?', ['GPTQ gives outlier weights extra bits, so its effective precision is well above INT4', 'GPTQ minimizes layer output error with Hessian-aware compensation, unlike per-weight RTN', 'GPTQ retrains the whole model with gradient descent so the weights adapt to INT4 rounding', 'GPTQ calibrates on the evaluation set, so its measured quality is inflated over RTN'], 1, 'Objective mismatch: output fidelity vs weight fidelity. Calibration activations supply the Hessian information.', gptqRef('§3, GPTQ algorithm')),
  quiz(U6, 'awq-salient', 'AWQ protects salient channels identified by?', ['Weight magnitude statistics', 'Activation magnitude statistics', 'Gradient magnitude statistics', 'Hessian diagonal statistics'], 1, 'Channels with large activations matter disproportionately; scaling protects their relative precision under quantization.', awqRef('§3, Activation-aware scaling')),
  quiz(U6, 'spec-exactness', 'An implementation accepts draft tokens matching target argmax, else takes argmax. For sampled decoding this is?', ['Exact, since every accepted token is one the target model itself would rank first', 'Not exact: it changes the output distribution relative to sampling the target model', 'Exact but slower, since each rejected draft forces a second full target-model pass', 'Exact provided the draft and target models were trained on the same data and tokenizer'], 1, 'Greedy matching is a different algorithm. Acceptance with probability min(1,p/q) plus residual resampling is what proves distributional exactness.', speculativeRef('§2, Exactness')),
  quiz(U6, 'spec-batch', 'Speculative decoding speedup vanishes at very large decode batch because?', ['The draft model runs out of memory, so most requests fall back to plain decoding', 'The engine is already throughput-efficient, so there is little idle capacity to exploit', 'Acceptance falls toward zero, since drafts grow less accurate as more requests share them', 'Verification must run one sequence at a time, so the target model can no longer batch'], 1, 'Speculation monetizes latency-bound idle capacity. A large batch already makes the engine throughput-efficient, so draft and verify overhead has nothing to spend.', synth('Original synthesis from AI-5 economics + speculative §3.')),
  quiz(U7, 'recall-claim', '“Index X: 0.99 recall” with no latency/memory/corpus stated is?', ['A strong result, since recall against exact ground truth does not depend on settings', 'Unfalsifiable, since recall alone can be bought with latency, memory, or an easier corpus', 'Impossible, since any approximate index must lose far more than 1% of true neighbors', 'Valid for graph indexes, since their recall is fixed once the graph has been built'], 1, 'ANN comparisons are three-dimensional (recall, latency, memory) against exact ground truth on real embeddings.', faissRef('§2, Evaluation methodology')),
  quiz(U7, 'version-mix', 'New embedding model, same dimension: append its vectors to the old index?', ['Yes, since matching dimensions mean the old and new vectors are directly comparable', 'No: the two models learned different spaces, so their similarity scores are meaningless', 'Yes, provided both sets of vectors are L2-normalized so their cosine scores share a scale', 'Yes for new documents, provided queries keep using the old embedding model'], 1, 'Equal dimension does not imply shared space. Mixed-version indexes silently corrupt retrieval, so re-embed and version the index.', synth('Original synthesis from learned embedding spaces (DPR).')),
  quiz(U7, 'colbert-cost', 'ColBERT’s main systems cost vs bi-encoder?', ['Query encoding, since each passage is re-encoded together with every query', 'Index size, since it stores one vector per token rather than a single vector per passage', 'Training time, since its index must be retrained whenever new passages are added', 'Recall, since token-level scoring discards the semantics of the whole passage'], 1, 'Late interaction keeps token-level embeddings; memory/index footprint is the price of interaction.', colbertRef('§3, Late interaction')),
  quiz(U7, 'efsearch', 'Raising efSearch at query time?', ['Raises recall after a graph rebuild that adds more links to each node', 'Raises recall and latency, with no rebuild, by widening the per-query candidate list', 'Lowers latency by letting the search stop at the first local minimum it reaches', 'Raises recall by re-scoring the stored vectors at higher precision, at extra memory'], 1, 'efSearch widens search exploration per query. M (degree) is the build-time knob.', hnswRef('§4, HNSW algorithm')),
  quiz(U8, 'attribution', 'Answers wrong; labeled queries show answer passage in top-k 98% of time. Invest in?', ['A bigger embedding model, to rank the answer passage higher', 'Generation and grounding rather than retrieval', 'More retrieved chunks, to give the generator additional evidence', 'Hybrid keyword and vector search, to recover the missed exact terms'], 1, 'Attribution first: passage present but answer wrong is generation failure. Retrieval spend cannot fix it.', synth('Original synthesis (honesty label): failure attribution.')),
  quiz(U8, 'eval-ablation', 'RAG eval passes even with retrieval disabled. Conclusion?', ['Retrieval adds nothing in production, so the index can safely be removed to save cost', 'The questions are answerable from parametric memory, so the eval never tests retrieval at all', 'The generator is too capable for RAG, so a weaker model should be used in production', 'The corpus is too small, so adding more documents will make the same questions need it'], 1, 'A RAG test that cannot fail without retrieval measures the generator, not the system. Use corpus-dependent questions and keep a retrieval-off ablation.', synth('Original synthesis (honesty label): evaluation design.')),
  quiz(U8, 'deleted-doc', 'A deleted document still answers queries a day later. Classify as?', ['Model hallucination that happens to reproduce the deleted text', 'A breach of the deletion-propagation SLO, owned by the pipeline', 'Embedding drift that keeps the old vectors closest to new queries', 'Prompt defect that fails to tell the model the document is gone'], 1, 'Deletion propagation is a systems guarantee with a named owner. Treating it as model behavior hides the fixable pipeline.', synth('Original synthesis (honesty label): freshness ownership.')),
  quiz(U5, 'hol-blocking', 'One huge prompt stalls all decoding sequences inter-token latency. Mitigation class?', ['A larger batch, so the long prefill is amortized over more sequences', 'Chunked or mixed prefill-decode scheduling, or phase separation', 'More KV cache blocks, so the huge prompt fits without preemption', 'Lower sampling temperature, so decode steps finish in less time'], 1, 'Phase fairness is scheduling policy: interleave prefill chunks with decode steps.', synth('Original synthesis from Orca scheduling.')),
  quiz(U6, 'kv-quant', 'Weight quantization validated; same policy applied to KV cache without new validation. Problem?', ['None, since the weight results already bound the error of every tensor in the model', 'KV error compounds over context and interacts with attention, so it needs its own validation', 'KV entries cannot be quantized, since attention requires them to be stored in FP32', 'Quantizing the KV cache changes the stored weights, so weights must be re-quantized'], 1, 'KV error compounds over context and interacts with attention: different error dynamics, different evidence required.', synth('Original synthesis from AI-5 cache structure.')),
  quiz(U7, 'random-vectors', 'ANN benchmarked on uniform random vectors transfers to production embeddings?', ['Yes, since recall depends on dimension and vector count rather than on distribution', 'No: real embeddings are clustered and anisotropic, which changes how recall behaves', 'Yes for graph indexes, since only cell-based indexes are sensitive to clustering', 'Yes at large scale, since real and random vectors converge as the corpus grows'], 1, 'Real embeddings are clustered and anisotropic, so synthetic distributions hide graph/cell skew; take ground truth from exact search on the real corpus.', faissRef('§2, Evaluation methodology')),
  quiz(U8, 'topk', 'Raising top-k always improves RAG answers?', ['Yes, since retrieval recall can only rise and the generator ignores irrelevant text', 'No: recall and cost both rise, and distracting passages can degrade the generated answer', 'Yes, provided a reranker orders the passages, since order removes any distraction', 'Yes for small corpora, since every extra passage there is likely to be relevant'], 1, 'Top-k is a budget allocation, not a maximization: pick the value with the best measured quality per budget.', synth('Original synthesis (honesty label).')),
  quiz(U6, 'lossless-claim', '“Lossless INT4” claim needs what to be falsifiable?', ['Vendor name, hardware generation, driver release, and price', 'Quality metric, dataset, tolerance, and comparison baseline', 'Bit width, group size, rounding mode, and file format', 'Kernel name, batch size, sequence length, and throughput'], 1, 'Quality is measured distribution shift; unnamed metric means unmeasured.', synth('Original synthesis: validation discipline.')),
  quiz(U7, 'recall-budget', 'Retrieval recall target should come from?', ['The best recall on a public ANN leaderboard for a similar vector count', 'The downstream consumer: what the reranker or generator can actually make use of', 'The index size, with larger indexes held to proportionally higher targets', 'The embedding dimension, which sets the highest recall an index can reach'], 1, 'Recall beyond what the reranker or generator uses is wasted latency; too little caps everything. Stage metrics serve the system budget (AI-8).', synth('Original synthesis: recall budgeting.')),
]
