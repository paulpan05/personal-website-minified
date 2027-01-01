'use client'

import { dedupeSources } from '@/lib/study/source-list'
import ReferenceCoverage from '@/components/Study/ReferenceCoverage'

import StudySection, {
  type SectionContext,
} from '@/components/Study/StudySection'
import { CodeExerciseList, CodeProblemPage } from '@/components/Study/CodePractice'
import {
  RubricProblemPage,
  RubricPromptList,
} from '@/components/Study/RubricPractice'
import { useEstimatorFields as useFields } from '@/lib/study/use-estimator-fields'
import { nextAiPractice } from '@/lib/study/ai-engineering/next-practice'

import type { StudySectionContent } from '@/lib/study/types'

const SECTION = 'ai-engineering' as const

export default function AiEngineeringSection({
  content,
}: {
  content: StudySectionContent
}) {
  const { units: UNITS, cards: CARDS, quiz: QUIZ, practice: PRACTICE, sourcesByKey: AI_SOURCES, exercises: AI_EXERCISES } = content
  return (
    <StudySection
      section={SECTION}
      units={UNITS}
      cards={CARDS}
      quiz={QUIZ}
      learnIntro={
        <>
          <p>
            ML systems for engineers with linear-algebra literacy and
            distributed-systems basics. Transformer arithmetic is the
            basics entry; later units name their prerequisites in the
            assigned reading. Assigned reading comes from named, checkable sources only:
            peer-reviewed papers (Vaswani, Hoffmann, GPipe, Narayanan,
            ZeRO, FSDP, Micikevicius, Orca, PagedAttention, GQA, GPTQ,
            AWQ, speculative decoding, DPR, ColBERT, HNSW, FAISS, RAG,
            HELM, Zheng et al., ReAct, Toolformer, Sculley et al.,
            DataComp-LM, Jouppi et al. TPU), the Megatron-LM preprint
            (labeled), and XLA/JAX/PyTorch official documentation
            (labeled). GPU-1 (roofline) from the GPU section is
            recommended before the training/serving units.
          </p>
          <p>
            This section ships {UNITS.length} units ({CARDS.length} cards,{' '}
            {QUIZ.length} quiz questions, {AI_EXERCISES.length} judged
            exercises, {PRACTICE.length} rubric prompts). Counts are
            derived from the content, and assessment follows coverage, not
            a quota. Honesty labels: checkpointing practice, production
            RAG recipes, and the agent failure taxonomy have no canonical
            source and are labeled “Original synthesis”. Fast-staling areas
            are named in the dated Reference register, which states
            what stales and what the durable core is; it does not
            reproduce versioned API or hardware specifics — verify
            those against current official documentation.
          </p>
          <p>
            The judge has no GPU or TPU: judged practice is deterministic
            CPU simulations (transformer/ZeRO/precision arithmetic,
            paged-KV scheduling, speculative/quantization math, graph ANN
            recall, systolic padding), and design/diagnosis units are
            self-judged against a rubric. Real training and serving runs are unjudged
            local lab. The final unit (TPU &amp; XLA) is Normal-only and
            re-prices the same economics on a second accelerator family.
          </p>
        </>
      }
      todayPracticeNote="Work practice in unit order: judged simulation exercises for the calculation/implementation units, rubric design/diagnosis for parallelism placement, RAG, evals, agents, and data pipelines."
      nextPractice={(state) => nextAiPractice(state, { units: UNITS, exercises: AI_EXERCISES, practice: PRACTICE })}
      practiceTab={{
        id: 'practice',
        label: 'Practice',
        render: (ctx) => <Practice ctx={ctx} content={content} />,
      }}
      extraTabs={[
        { id: 'reference', label: 'Reference', render: () => <Reference content={content} /> },
      ]}
      footerNote="Exercises and rubrics are original problems traceable to the cited sources; scenario figures are hypothetical exercise assumptions. The Reference register (dated Dec 25, 2026) names the fast-staling areas — serving engines, quantization recipes, benchmarks, FSDP/XLA/JAX APIs, TPU generations — without reproducing versioned specifics; verify those against current official documentation."
    />
  )
}

function Practice({
  ctx,
  content,
}: {
  ctx: SectionContext
  content: StudySectionContent
}) {
  const { units: UNITS, practice: PRACTICE, exercises: AI_EXERCISES } = content
  return (
    <section className="study-section">
      <h2>
        Practice — {AI_EXERCISES.length} judged exercises +{' '}
        {PRACTICE.length} rubric prompts
      </h2>
      <p>
        Mixed practice, interleaved by unit in the Today queue. Judged
        exercises are CPU simulations (the judge has no GPU/TPU) with
        exact fixed-decimal output where numeric; rubric prompts judge
        design and diagnosis decisions, never framework choice or spec
        recall.
      </p>
      <CodeExerciseList
        section={SECTION}
        units={UNITS}
        exercises={AI_EXERCISES}
        ctx={ctx}
        heading={(solved) => (
          <h3>
            Judged exercises — {AI_EXERCISES.length} ({solved} accepted)
          </h3>
        )}
        intro={
          <p>
            Original stdin/stdout simulation problems. Submit a whole
            program; hidden tests run in the isolated judge container.
            Numeric answers use the exact fixed-decimal format each
            statement specifies.
          </p>
        }
      />
      <RubricPromptList
        section={SECTION}
        prompts={PRACTICE}
        ctx={ctx}
        groups={[
          { kind: 'design', label: 'Design judgment' },
          { kind: 'diagnosis', label: 'Trace diagnosis' },
        ]}
        heading={
          <h3>
            Rubric prompts — {PRACTICE.length}, self-judged against rubrics
          </h3>
        }
        intro={
          <p>
            Write the design/diagnosis in its structured sections, reveal
            the rubric and self-judge, then compare with the model answer.
            A different decision scores full marks when the reasoning
            meets the criterion.
          </p>
        }
      />
    </section>
  )
}

/** Standalone practice page body (/ai-engineering/practice/[itemId]): dispatches by kind. */
export function AiProblem({
  itemId,
  content,
}: {
  itemId: string
  content: StudySectionContent
}) {
  const { exercises: AI_EXERCISES, practice: PRACTICE } = content
  if (AI_EXERCISES.some((e) => e.id === itemId)) {
    return (
      <CodeProblemPage
        section={SECTION}
        exercises={AI_EXERCISES}
        exerciseId={itemId}
        backHref="/ai-engineering?tab=practice"
        backLabel="← All practice"
      />
    )
  }
  return (
    <RubricProblemPage
      rubrics={content.rubrics}
      section={SECTION}
      prompts={PRACTICE}
      promptId={itemId}
      backHref="/ai-engineering?tab=practice"
      backLabel="← All practice"
    />
  )
}


function FieldInputs({
  fields,
  errors,
}: {
  fields: Array<{ label: string; value: string; set: (v: string) => void }>
  errors: string[]
}) {
  return (
    <>
      <div className="study-estimator">
        {fields.map((f) => (
          <label key={f.label}>
            {f.label}{' '}
            <input
              inputMode="decimal"
              value={f.value}
              onChange={(e) => f.set(e.target.value)}
            />
          </label>
        ))}
      </div>
      {errors.length > 0 && (
        <ul className="study-inline-error" role="alert">
          {errors.map((error) => (
            <li key={error}>{error}</li>
          ))}
        </ul>
      )}
    </>
  )
}

function Reference({ content }: { content: StudySectionContent }) {
  const { units: UNITS, sourcesByKey: AI_SOURCES } = content
  const model = useFields('ai-model', [
    ['Layers', '32', { min: 0, exclusiveMin: true, integer: true }],
    ['Model width d', '4096', { min: 0, exclusiveMin: true, integer: true }],
    ['FFN width', '16384', { min: 0, exclusiveMin: true, integer: true }],
    ['Vocab', '32000', { min: 0, exclusiveMin: true, integer: true }],
    ['KV heads', '8', { min: 0, exclusiveMin: true, integer: true }],
    ['Head dimension', '128', { min: 0, exclusiveMin: true, integer: true }],
    ['KV bytes/element', '2', { min: 0, exclusiveMin: true }],
    ['Context tokens', '8192', { min: 0, exclusiveMin: true, integer: true }],
    ['Concurrent sequences', '32', { min: 0, exclusiveMin: true, integer: true }],
  ])
  const [layers, d, dff, vocab, kvHeads, headDim, kvBytes, context, seqs] =
    model.nums
  const params = layers * (4 * d * d + 2 * d * dff) + vocab * d
  const kvPerToken = 2 * layers * kvHeads * headDim * kvBytes
  const kvTotalGb = (kvPerToken * context * seqs) / 1e9
  const trainStateGb = (params * 16) / 1e9

  const zero = useFields('ai-zero', [
    ['Parameters (billions)', '70', { min: 0, exclusiveMin: true }],
    ['Data-parallel degree', '8', { min: 0, exclusiveMin: true, integer: true }],
  ])
  const [paramsB, dp] = zero.nums
  const stageGb = (stage: number) => {
    const p = paramsB * 1e9
    const bytes =
      stage === 0
        ? 16 * p
        : stage === 1
          ? 4 * p + (12 * p) / Math.max(dp, 1)
          : stage === 2
            ? 2 * p + (14 * p) / Math.max(dp, 1)
            : (16 * p) / Math.max(dp, 1)
    return bytes / 1e9
  }

  const spec = useFields('ai-spec', [
    ['Acceptance rate alpha (0–1)', '0.8', { min: 0, max: 1 }],
    ['Draft length gamma', '4', { min: 0, integer: true }],
    ['Draft/target step cost ratio', '0.1', { min: 0 }],
  ])
  const [alpha, gamma, ratio] = spec.nums
  const expected =
    alpha >= 1
      ? gamma + 1
      : alpha <= 0
        ? 1
        : (1 - Math.pow(alpha, gamma + 1)) / (1 - alpha)
  const speedup = expected / (1 + gamma * ratio)

  return (
    <section className="study-section study-reference">
      <h2>Reference — sizing calculators & dated fast-staling appendix</h2>
      <ReferenceCoverage
        units={UNITS}
        appendix="sizing calculators and a dated fast-staling register; versioned API/hardware specifics are not reproduced here — verify against current official documentation"
        covered={{
          'transformer-arithmetic-scaling': 'model/KV sizing calculator',
          'training-parallelism-1': 'fast-staling register row (parallelism/placement tooling)',
          'training-parallelism-2-zero-fsdp': 'ZeRO calculator and fast-staling register row',
          'mixed-precision-checkpointing': 'fast-staling register row (FSDP/checkpoint APIs)',
          'serving-kv-continuous-batching': 'fast-staling register row (serving engines)',
          'serving-quantization-speculative': 'speculative-decoding calculator and fast-staling register row',
          'embeddings-ann-retrieval': 'fast-staling register row (ANN index libraries)',
          'rag-systems': 'fast-staling register row (RAG/agent tooling)',
          'evals-reliability': 'fast-staling register row (benchmarks)',
          'agents-tool-use-failures': 'fast-staling register row (RAG/agent tooling)',
          'data-pipelines-ml': 'fast-staling register row (data curation recipes)',
          'tpu-xla-accelerators-compilers': 'fast-staling register row (TPU generations and XLA/JAX APIs)',
        }}
      />
      <p>
        Calculators implement the unit models exactly (parameter/KV
        arithmetic from AI-1, ZeRO stage accounting from AI-3,
        speculative-decoding expectations from AI-6). Inputs are your
        assumptions; defaults are illustrative shapes, not product
        specifications.
      </p>

      <h3>Model & KV-cache sizing</h3>
      <FieldInputs fields={model.fields} errors={model.errors} />
      {model.errors.length === 0 && (
        <ul className="study-estimator-results">
          <li>Parameters: {(params / 1e9).toFixed(3)}B</li>
          <li>KV cache: {(kvPerToken / 1024).toFixed(1)} KiB/token</li>
          <li>
            KV cache at stated context × concurrency: {kvTotalGb.toFixed(2)}{' '}
            GB — compare against device memory left after weights.
          </li>
          <li>
            Unsharded mixed-precision Adam state (16 B/param):{' '}
            {trainStateGb.toFixed(1)} GB before activations.
          </li>
        </ul>
      )}

      <h3>ZeRO per-rank state by stage</h3>
      <FieldInputs fields={zero.fields} errors={zero.errors} />
      {zero.errors.length === 0 && (
        <ul className="study-estimator-results">
          {[0, 1, 2, 3].map((stage) => (
            <li key={stage}>
              Stage {stage}: {stageGb(stage).toFixed(2)} GB/rank
              {stage === 3 ? ' (collective volume ≈1.5× plain DP)' : ''}
            </li>
          ))}
          <li>Excludes activations, gathered buffers, fragmentation — peak is what OOMs.</li>
        </ul>
      )}

      <h3>Speculative decoding expectation</h3>
      <FieldInputs fields={spec.fields} errors={spec.errors} />
      {spec.errors.length === 0 && (
        <ul className="study-estimator-results">
          <li>Expected tokens/verification step: {expected.toFixed(3)}</li>
          <li>
            Speedup vs plain decoding: {speedup.toFixed(3)}× — valid only
            at latency-bound batch; re-measure acceptance on your traffic.
          </li>
        </ul>
      )}

      <h3>Fast-staling register — as of Dec 25, 2026</h3>
      <p>
        The following stale quickly and are deliberately excluded from
        unit bullets; verify against current official documentation
        before sizing real work. Refresh cadence: re-date this appendix
        whenever a unit is revised.
      </p>
      <div className="study-lib-table-wrap">
        <table className="study-lib-table">
          <thead>
            <tr>
              <th>Fast-staling area</th>
              <th>What stales</th>
              <th>Durable core (in units)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Serving engines</td>
              <td>Feature sets, scheduler options, kernel support</td>
              <td>Prefill/decode asymmetry, iteration scheduling, paged KV (AI-5)</td>
            </tr>
            <tr>
              <td>Quantization recipes</td>
              <td>Formats (FP8/FP4), group sizes, kernel availability</td>
              <td>Error arithmetic, GPTQ/AWQ mechanisms (AI-6)</td>
            </tr>
            <tr>
              <td>FSDP / checkpoint APIs</td>
              <td>PyTorch API surface and defaults</td>
              <td>Sharding math, resharding requirement (AI-3/4)</td>
            </tr>
            <tr>
              <td>Benchmarks</td>
              <td>Named suites, leaderboards, contamination status</td>
              <td>Taxonomy, judge-bias controls, gating (AI-9)</td>
            </tr>
            <tr>
              <td>RAG / agent tooling</td>
              <td>Frameworks, chunking recipes, tool protocols</td>
              <td>Failure attribution, freshness, guardrails (AI-8/10, labeled “Original synthesis”)</td>
            </tr>
            <tr>
              <td>TPU generations & XLA/JAX APIs</td>
              <td>Per-generation specs, compiler flags, sharding APIs</td>
              <td>Systolic padding, fusion/tiling/sharding economics (AI-12)</td>
            </tr>
            <tr>
              <td>Parallelism / placement tooling</td>
              <td>Mesh/placement APIs, collective-library versions, topology labels</td>
              <td>Data/tensor/pipeline placement arithmetic and communication volume (AI-2)</td>
            </tr>
            <tr>
              <td>ANN index libraries</td>
              <td>Index types, build/search parameters, library versions and defaults</td>
              <td>Recall/latency/memory trade-offs and exact-search baselines (AI-7)</td>
            </tr>
            <tr>
              <td>Data curation recipes</td>
              <td>Filter models, mixture ratios, synthetic-data recipes</td>
              <td>Debt analysis, controlled ablations (AI-11)</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h3>Appendix sources</h3>
      <ul>
        {dedupeSources([
          AI_SOURCES.pytorchCheckpoint,
          AI_SOURCES.xlaDocs,
          AI_SOURCES.jaxDocs,
          AI_SOURCES.tpu2017,
          AI_SOURCES.tpuV4,
        ]).map((source) => (
          <li key={`${source.url}-${source.title}`}>
            <a href={source.url} target="_blank" rel="noreferrer">
              {source.title}
            </a>{' '}
            ({source.kind})
          </li>
        ))}
      </ul>
    </section>
  )
}
