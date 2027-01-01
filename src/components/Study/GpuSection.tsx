'use client'

import { dedupeSources } from '@/lib/study/source-list'
import ReferenceCoverage from '@/components/Study/ReferenceCoverage'

import Link from 'next/link'
import StudySection, {
  type SectionContext,
} from '@/components/Study/StudySection'
import { CodeExerciseList, CodeProblemPage } from '@/components/Study/CodePractice'
import {
  RubricProblemPage,
  RubricPromptList,
} from '@/components/Study/RubricPractice'
import { useEstimatorFields as useFields } from '@/lib/study/use-estimator-fields'
import { nextGpuPractice } from '@/lib/study/gpu/next-practice'
import {
  GPU_PLATFORMS,
  GPU_PLATFORM_FAMILIES,
  GPU_PLATFORM_LABELS,
} from '@/lib/study/gpu/platforms'

import type { StudySectionContent } from '@/lib/study/types'

const SECTION = 'gpu' as const

export default function GpuSection({
  content,
}: {
  content: StudySectionContent
}) {
  const { units: UNITS, cards: CARDS, quiz: QUIZ, practice: PRACTICE, sourcesByKey: GPU_SOURCES, exercises: GPU_EXERCISES } = content
  return (
    <StudySection
      section={SECTION}
      units={UNITS}
      cards={CARDS}
      quiz={QUIZ}
      learnIntro={
        <>
          <p>
            Vendor-neutral GPU concepts for engineers with general
            programming fluency and basic computer architecture (caches,
            memory hierarchy). Architecture &amp; roofline is the basics
            entry; later units name their prerequisites in the assigned
            reading. Core assigned reading is vendor-neutral: PMPP 4th
            edition, the Roofline and FlashAttention papers, and
            Narayanan et al. (SC 2021). Some units also list vendor
            documentation (for example NVIDIA architecture and tuning
            guides) as labeled platform-example sources for concrete
            figures — those are examples, never the core claim, and no
            vendor API is core here. Platform names appear
            only as labeled examples; CUDA, Metal, WebGPU,
            HIP, Vulkan, Direct3D, Triton, and
            SYCL surfaces live in the
            separate GPU Platforms tracks.
          </p>
          <p>
            This section ships {UNITS.length} units ({CARDS.length} cards,{' '}
            {QUIZ.length} quiz questions, {GPU_EXERCISES.length} judged
            exercises, {PRACTICE.length} rubric prompts). Counts are
            derived from the content, and assessment follows coverage, not
            a quota. Per-generation specifications are fast-staling and
            live only in the dated Reference appendix.
          </p>
          <p>
            The judge has no GPU: judged practice is deterministic
            CPU simulations (roofline/occupancy arithmetic, index and
            transaction counting, online softmax, collective cost
            models), and design/diagnosis units are self-judged against a rubric. Real
            kernel writing is unjudged local lab on your own GPU.
          </p>
        </>
      }
      todayPracticeNote="Work practice in unit order: judged simulation exercises for the calculation/implementation units, rubric design/diagnosis for matrix units, async queues/graphs, and topology/profiling."
      nextPractice={(state) => nextGpuPractice(state, { units: UNITS, exercises: GPU_EXERCISES, practice: PRACTICE })}
      practiceTab={{
        id: 'practice',
        label: 'Practice',
        render: (ctx) => <Practice ctx={ctx} content={content} />,
      }}
      extraTabs={[
        { id: 'platforms', label: 'Platforms', render: () => <Platforms /> },
        { id: 'reference', label: 'Reference', render: () => <Reference content={content} /> },
      ]}
      footerNote="Exercises and rubrics are original problems traceable to the cited sources; scenario figures are hypothetical exercise assumptions. Vendor names in this section are labeled examples only; per-generation specifications in the Reference appendix (NVIDIA example) are dated Dec 24, 2026 and will stale."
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
  const { units: UNITS, practice: PRACTICE, exercises: GPU_EXERCISES } = content
  return (
    <section className="study-section">
      <h2>
        Practice — {GPU_EXERCISES.length} judged exercises +{' '}
        {PRACTICE.length} rubric prompts
      </h2>
      <p>
        Mixed practice, interleaved by unit in the Today queue. Judged
        exercises are CPU simulations (the judge has no GPU) with
        exact fixed-decimal output where numeric; rubric prompts judge
        design and diagnosis decisions, never spec recall.
      </p>
      <CodeExerciseList
        section={SECTION}
        units={UNITS}
        exercises={GPU_EXERCISES}
        ctx={ctx}
        heading={(solved) => (
          <h3>
            Judged exercises — {GPU_EXERCISES.length} ({solved} accepted)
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
          { kind: 'diagnosis', label: 'Profile diagnosis' },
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

/** Standalone practice page body (/gpu/practice/[itemId]): dispatches by kind. */
export function GpuProblem({
  itemId,
  content,
}: {
  itemId: string
  content: StudySectionContent
}) {
  const { exercises: GPU_EXERCISES, practice: PRACTICE } = content
  if (GPU_EXERCISES.some((e) => e.id === itemId)) {
    return (
      <CodeProblemPage
        section={SECTION}
        exercises={GPU_EXERCISES}
        exerciseId={itemId}
        backHref="/gpu?tab=practice"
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
      backHref="/gpu?tab=practice"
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

function Platforms() {
  return (
    <section className="study-section">
      <h2>GPU Platforms — separate track per platform</h2>
      <p>
        This section is vendor-neutral concepts. Each platform API
        surface lives in its own track, named by platform API
        only — never hidden behind
        a toggle: {GPU_PLATFORM_FAMILIES.length} families ×{' '}
        {GPU_PLATFORMS.length} platforms, with guarantee-labeled
        reference tables, cards/quiz, and per-platform lectures.
      </p>
      <ul>
        {GPU_PLATFORMS.map((platform) => (
          <li key={platform}>
            <Link href={`/gpu/platforms?family=${GPU_PLATFORM_FAMILIES[0].id}&platform=${platform}`}>
              {GPU_PLATFORM_LABELS[platform]} track
            </Link>
          </li>
        ))}
      </ul>
      <p>
        <Link href="/gpu/platforms">Open GPU Platforms →</Link>
      </p>
    </section>
  )
}

function Reference({ content }: { content: StudySectionContent }) {
  const { units: UNITS, sourcesByKey: GPU_SOURCES } = content
  const roof = useFields('gpu-roofline', [
    ['Peak TFLOPS (named precision, dense)', '989', { min: 0, exclusiveMin: true }],
    ['Device-memory bandwidth GB/s', '3350', { min: 0, exclusiveMin: true }],
    ['Arithmetic intensity FLOP/byte', '10', { min: 0 }],
  ])
  const [peak, bw, ai] = roof.nums
  const ridge = bw > 0 ? (peak * 1000) / bw : 0
  const bound = Math.min(peak, (ai * bw) / 1000)

  const occ = useFields('gpu-occupancy', [
    ['Threads per workgroup', '256', { min: 0, exclusiveMin: true, integer: true }],
    ['Registers per thread', '64', { min: 0, exclusiveMin: true, integer: true }],
    ['Scratchpad per workgroup KB', '48', { min: 0 }],
    ['Max threads per compute unit', '2048', { min: 0, exclusiveMin: true, integer: true }],
    ['Max workgroups per compute unit', '32', { min: 0, exclusiveMin: true, integer: true }],
    ['Registers per compute unit', '65536', { min: 0, exclusiveMin: true, integer: true }],
    ['Scratchpad per compute unit KB', '228', { min: 0 }],
    ['Max lane groups per compute unit', '64', { min: 0, exclusiveMin: true, integer: true }],
  ])
  const [tpb, rpt, spb, mt, mb, rsm, ssm, mwarp] = occ.nums
  const byThreads = tpb > 0 ? Math.floor(mt / tpb) : 0
  const byRegs = rpt > 0 && tpb > 0 ? Math.floor(rsm / (rpt * tpb)) : Infinity
  const byShared = spb > 0 ? Math.floor(ssm / spb) : Infinity
  const occLimits: Array<[string, number]> = [
    ['registers', byRegs],
    ['scratchpad', byShared],
    ['threads', byThreads],
    ['workgroups', mb],
  ]
  const blocks = Math.min(...occLimits.map(([, v]) => v))
  const limiter = occLimits.find(([, v]) => v === blocks)?.[0]
  const warps = Math.min(mwarp, blocks * Math.ceil(tpb / 32))
  const occPct = mwarp > 0 ? (warps / mwarp) * 100 : 0

  return (
    <section className="study-section study-reference">
      <h2>Reference — calculators & dated specifications appendix</h2>
      <ReferenceCoverage
        units={UNITS}
        appendix="roofline and occupancy calculators plus a dated per-generation specifications table (NVIDIA example)"
        covered={{
          'gpu-architecture-roofline': 'roofline calculator and dated device figures',
          'occupancy-latency-hiding': 'occupancy calculator (simplified model)',
          'matrix-units-low-precision': 'dated matrix-unit figures in the specifications table',
          'collectives-cost-models': 'dated interconnect figures in the specifications table',
        }}
      />
      <p>
        Calculators implement the unit models exactly (roofline bound;
        simplified occupancy without allocation-granularity rounding).
        Inputs are your assumptions; defaults are H100-class figures (NVIDIA example)
        from the dated appendix below.
      </p>

      <h3>Roofline calculator</h3>
      <FieldInputs fields={roof.fields} errors={roof.errors} />
      {roof.errors.length === 0 && (
        <ul className="study-estimator-results">
          <li>Ridge point: {ridge.toFixed(2)} FLOP/byte</li>
          <li>
            Bound: {bound.toFixed(3)} TFLOPS —{' '}
            {bound < peak ? 'memory-bound' : 'compute-bound'}
          </li>
        </ul>
      )}

      <h3>Occupancy calculator (simplified model)</h3>
      <FieldInputs fields={occ.fields} errors={occ.errors} />
      {occ.errors.length === 0 && (
        <ul className="study-estimator-results">
          <li>
            Resident workgroups/compute unit: {blocks} (limiter: {limiter})
            {blocks === 0
              ? ' — a workgroup does not fit under these limits'
              : ''}
          </li>
          <li>
            Active lane groups: {warps} · occupancy {occPct.toFixed(2)}%
          </li>
          <li>
            Occupancy is latency-hiding capacity, not speed — see the occupancy unit
            before tuning toward 100%.
          </li>
        </ul>
      )}

      <h3>Dated specifications appendix (NVIDIA example) — as of Dec 24, 2026</h3>
      <p>
        Per-generation figures stale quickly; this appendix is the only
        place they live, and it is dated. Dense matrix-unit figures (halve
        vendor sparsity headlines). Verify against current official
        datasheets before sizing real work.
      </p>
      <div className="study-lib-table-wrap">
        <table className="study-lib-table">
          <thead>
            <tr>
              <th>Specification</th>
              <th>A100 SXM 80GB (Ampere)</th>
              <th>H100 SXM 80GB (Hopper)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>SMs</td><td>108</td><td>132</td></tr>
            <tr><td>FP64 / FP32 TFLOPS</td><td>9.7 / 19.5</td><td>34 / 67</td></tr>
            <tr><td>TF32 tensor TFLOPS (dense)</td><td>156</td><td>494</td></tr>
            <tr><td>FP16/BF16 tensor TFLOPS (dense)</td><td>312</td><td>989</td></tr>
            <tr><td>FP8 tensor TFLOPS (dense)</td><td>—</td><td>1,979</td></tr>
            <tr><td>HBM capacity / bandwidth</td><td>80 GB HBM2e / 2,039 GB/s</td><td>80 GB HBM3 / 3.35 TB/s</td></tr>
            <tr><td>L2 cache</td><td>40 MB</td><td>50 MB</td></tr>
            <tr><td>Shared memory per SM (max)</td><td>164 KB</td><td>228 KB</td></tr>
            <tr><td>NVLink per GPU</td><td>600 GB/s</td><td>900 GB/s</td></tr>
            <tr><td>Host link</td><td>PCIe Gen4</td><td>PCIe Gen5</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Ridge points from these figures (dense FP16): A100 ≈ 153
        FLOP/byte, H100 ≈ 295 FLOP/byte — most streaming kernels sit far
        left of either ridge.
      </p>
      <h3>Appendix sources</h3>
      <ul>
        {dedupeSources([GPU_SOURCES.a100, GPU_SOURCES.h100, GPU_SOURCES.hopperTuning]).map(
          (source) => (
            <li key={`${source.url}-${source.title}`}>
              <a href={source.url} target="_blank" rel="noreferrer">
                {source.title}
              </a>{' '}
              ({source.kind})
            </li>
          ),
        )}
      </ul>
    </section>
  )
}
