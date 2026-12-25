import type {
  CitationFields,
  CitedBullet,
  Flashcard,
  QuizQuestion,
  SourceLink,
} from '@/lib/study/types'

/**
 * AI Engineering shared sources + citation helpers (Dec 25, 2026).
 * Vetted spine is the roadmap Module 3 list: peer-reviewed papers
 * (Vaswani, Hoffmann, GPipe, Narayanan, ZeRO, FSDP, Micikevicius,
 * Orca, PagedAttention, GQA, GPTQ, AWQ, speculative decoding, DPR,
 * ColBERT, HNSW, FAISS, RAG, HELM, Zheng et al., ReAct, Toolformer,
 * Sculley et al., DataComp-LM), the Megatron-LM preprint (labeled),
 * plus the owner-added TPU/XLA unit sources (Jouppi et al. TPU
 * ISCA 2017 and TPU v4 ISCA 2023; XLA and JAX official docs,
 * labeled). PyTorch distributed-checkpoint official docs support
 * AI-4. Honesty labels: checkpointing practice (AI-4), production
 * RAG recipes (AI-8), and the agent failure taxonomy (AI-10) have
 * no canonical vetted source — those claims are labeled synthesis.
 * Fast-staling material (serving-engine features, quantization
 * recipes, named benchmarks, TPU generation specs, FSDP/XLA/JAX
 * APIs) lives only in the dated Reference-tab appendix (as of
 * Dec 25, 2026), never as durable claims in unit bullets.
 */

function src(title: string, url: string, kind: string): SourceLink {
  return { title, url, kind }
}

export const AI_SOURCES = {
  vaswani: src(
    'Vaswani et al., “Attention Is All You Need,” NeurIPS 2017 (arXiv:1706.03762)',
    'https://arxiv.org/abs/1706.03762',
    'peer-reviewed paper',
  ),
  hoffmann: src(
    'Hoffmann et al., “Training Compute-Optimal Large Language Models,” NeurIPS 2022 (arXiv:2203.15556)',
    'https://arxiv.org/abs/2203.15556',
    'peer-reviewed paper',
  ),
  megatron: src(
    'Shoeybi et al., “Megatron-LM: Training Multi-Billion Parameter Language Models Using Model Parallelism,” arXiv:1909.08053, 2019',
    'https://arxiv.org/abs/1909.08053',
    'preprint (labeled)',
  ),
  gpipe: src(
    'Huang et al., “GPipe: Efficient Training of Giant Neural Networks Using Pipeline Parallelism,” NeurIPS 2019 (arXiv:1811.06965)',
    'https://arxiv.org/abs/1811.06965',
    'peer-reviewed paper',
  ),
  narayanan: src(
    'Narayanan et al., “Efficient Large-Scale Language Model Training on GPU Clusters Using Megatron-LM,” SC 2021 (arXiv:2104.04473)',
    'https://doi.org/10.1145/3458817.3476209',
    'peer-reviewed paper',
  ),
  zero: src(
    'Rajbhandari et al., “ZeRO: Memory Optimizations Toward Training Trillion Parameter Models,” SC 2020 (arXiv:1910.02054)',
    'https://arxiv.org/abs/1910.02054',
    'peer-reviewed paper',
  ),
  fsdp: src(
    'Zhao et al., “PyTorch FSDP: Experiences on Scaling Fully Sharded Data Parallel,” PVLDB 16(12), 2023 (arXiv:2304.11277)',
    'https://arxiv.org/abs/2304.11277',
    'peer-reviewed paper',
  ),
  micikevicius: src(
    'Micikevicius et al., “Mixed Precision Training,” ICLR 2018 (arXiv:1710.03740)',
    'https://arxiv.org/abs/1710.03740',
    'peer-reviewed paper',
  ),
  pytorchCheckpoint: src(
    'PyTorch torch.distributed.checkpoint documentation (official documentation)',
    'https://pytorch.org/docs/stable/distributed.checkpoint.html',
    'official documentation',
  ),
  orca: src(
    'Yu et al., “Orca: A Distributed Serving System for Transformer-Based Generative Models,” OSDI 2022',
    'https://www.usenix.org/conference/osdi22/presentation/yu',
    'peer-reviewed paper',
  ),
  pagedAttention: src(
    'Kwon et al., “Efficient Memory Management for Large Language Model Serving with PagedAttention,” SOSP 2023',
    'https://doi.org/10.1145/3600006.3613165',
    'peer-reviewed paper',
  ),
  gqa: src(
    'Ainslie et al., “GQA: Training Generalized Multi-Query Transformer Models from Multi-Head Checkpoints,” EMNLP 2023 (arXiv:2305.13245)',
    'https://arxiv.org/abs/2305.13245',
    'peer-reviewed paper',
  ),
  gptq: src(
    'Frantar et al., “GPTQ: Accurate Post-Training Quantization for Generative Pre-Trained Transformers,” ICLR 2023 (arXiv:2210.17323)',
    'https://arxiv.org/abs/2210.17323',
    'peer-reviewed paper',
  ),
  awq: src(
    'Lin et al., “AWQ: Activation-Aware Weight Quantization for LLM Compression and Acceleration,” MLSys 2024 (arXiv:2306.00978)',
    'https://arxiv.org/abs/2306.00978',
    'peer-reviewed paper',
  ),
  speculative: src(
    'Leviathan, Kalman & Matias, “Fast Inference from Transformers via Speculative Decoding,” ICML 2023 (arXiv:2211.17192)',
    'https://arxiv.org/abs/2211.17192',
    'peer-reviewed paper',
  ),
  dpr: src(
    'Karpukhin et al., “Dense Passage Retrieval for Open-Domain Question Answering,” EMNLP 2020 (arXiv:2004.04906)',
    'https://arxiv.org/abs/2004.04906',
    'peer-reviewed paper',
  ),
  colbert: src(
    'Khattab & Zaharia, “ColBERT: Efficient and Effective Passage Search via Contextualized Late Interaction over BERT,” SIGIR 2020 (arXiv:2004.12832)',
    'https://arxiv.org/abs/2004.12832',
    'peer-reviewed paper',
  ),
  hnsw: src(
    'Malkov & Yashunin, “Efficient and Robust Approximate Nearest Neighbor Search Using Hierarchical Navigable Small World Graphs,” IEEE TPAMI 42(4), 2020 (arXiv:1603.09320)',
    'https://arxiv.org/abs/1603.09320',
    'peer-reviewed paper',
  ),
  faiss: src(
    'Johnson, Douze & Jégou, “Billion-Scale Similarity Search with GPUs,” IEEE Transactions on Big Data 7(3), 2021 (arXiv:1702.08734)',
    'https://arxiv.org/abs/1702.08734',
    'peer-reviewed paper',
  ),
  rag: src(
    'Lewis et al., “Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks,” NeurIPS 2020 (arXiv:2005.11401)',
    'https://arxiv.org/abs/2005.11401',
    'peer-reviewed paper',
  ),
  helm: src(
    'Liang et al., “Holistic Evaluation of Language Models,” Transactions on Machine Learning Research, 2023 (arXiv:2211.09110)',
    'https://arxiv.org/abs/2211.09110',
    'peer-reviewed paper',
  ),
  zhengJudge: src(
    'Zheng et al., “Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena,” NeurIPS 2023 Datasets & Benchmarks (arXiv:2306.05685)',
    'https://arxiv.org/abs/2306.05685',
    'peer-reviewed paper',
  ),
  react: src(
    'Yao et al., “ReAct: Synergizing Reasoning and Acting in Language Models,” ICLR 2023 (arXiv:2210.03629)',
    'https://arxiv.org/abs/2210.03629',
    'peer-reviewed paper',
  ),
  toolformer: src(
    'Schick et al., “Toolformer: Language Models Can Teach Themselves to Use Tools,” NeurIPS 2023 (arXiv:2302.04761)',
    'https://arxiv.org/abs/2302.04761',
    'peer-reviewed paper',
  ),
  sculley: src(
    'Sculley et al., “Hidden Technical Debt in Machine Learning Systems,” NeurIPS 2015',
    'https://proceedings.neurips.cc/paper/2015/hash/86df7dcfd896fcaf2674f757a155a3e6-Abstract.html',
    'peer-reviewed paper',
  ),
  dataCompLm: src(
    'Li et al., “DataComp-LM: In Search of the Next Generation of Training Sets for Language Models,” NeurIPS 2024 Datasets & Benchmarks (arXiv:2406.11794)',
    'https://arxiv.org/abs/2406.11794',
    'peer-reviewed paper',
  ),
  tpu2017: src(
    'Jouppi et al., “In-Datacenter Performance Analysis of a Tensor Processing Unit,” ISCA 2017',
    'https://doi.org/10.1145/3079856.3080246',
    'peer-reviewed paper',
  ),
  tpuV4: src(
    'Jouppi et al., “TPU v4: An Optically Reconfigurable Supercomputer for Machine Learning with Hardware Support for Embeddings,” ISCA 2023 (arXiv:2304.01433)',
    'https://arxiv.org/abs/2304.01433',
    'peer-reviewed paper',
  ),
  xlaDocs: src(
    'OpenXLA / XLA documentation (official documentation)',
    'https://openxla.org/xla',
    'official documentation',
  ),
  jaxDocs: src(
    'JAX documentation (official documentation)',
    'https://docs.jax.dev/en/latest/',
    'official documentation',
  ),
}

const ref =
  (sourceId: string) =>
  (locator: string): CitationFields => ({
    sourceRefs: [{ sourceId, locator }],
  })

export const vaswaniRef = ref('vaswani-neurips-2017')
export const hoffmannRef = ref('hoffmann-neurips-2022')
export const megatronRef = ref('megatron-lm-2019')
export const gpipeRef = ref('gpipe-neurips-2019')
export const narayananRef = ref('narayanan-sc-2021')
export const zeroRef = ref('zero-sc-2020')
export const fsdpRef = ref('fsdp-pvldb-2023')
export const micikeviciusRef = ref('micikevicius-iclr-2018')
export const pytorchCheckpointRef = ref('pytorch-distributed-checkpoint-docs')
export const orcaRef = ref('orca-osdi-2022')
export const pagedRef = ref('pagedattention-sosp-2023')
export const gqaRef = ref('gqa-emnlp-2023')
export const gptqRef = ref('gptq-iclr-2023')
export const awqRef = ref('awq-mlsys-2024')
export const speculativeRef = ref('speculative-decoding-icml-2023')
export const dprRef = ref('dpr-emnlp-2020')
export const colbertRef = ref('colbert-sigir-2020')
export const hnswRef = ref('hnsw-tpami-2020')
export const faissRef = ref('faiss-ieee-tbd-2021')
export const ragRef = ref('rag-neurips-2020')
export const helmRef = ref('helm-tmlr-2023')
export const zhengRef = ref('zheng-judge-neurips-2023')
export const reactRef = ref('react-iclr-2023')
export const toolformerRef = ref('toolformer-neurips-2023')
export const sculleyRef = ref('sculley-neurips-2015')
export const dataCompRef = ref('datacomp-lm-neurips-2024')
export const tpuRef = ref('jouppi-tpu-isca-2017')
export const tpuV4Ref = ref('jouppi-tpuv4-isca-2023')
export const xlaRef = ref('xla-docs')
export const jaxRef = ref('jax-docs')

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
