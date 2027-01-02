'use client'

import Link from 'next/link'
import ReferenceCoverage from '@/components/Study/ReferenceCoverage'
import dynamic from 'next/dynamic'
import StudySection from '@/components/Study/StudySection'
import {
  CodeExerciseList,
  CodeProblemPage,
  JUDGE_MEMORY_LIMIT_MB,
  JUDGE_TIME_LIMIT_MS,
} from '@/components/Study/CodePractice'
import { practiceRoute } from '@/lib/study/sections'
const Visualizer = dynamic(() => import('@/components/Study/Visualizer'), {
  ssr: false,
  loading: () => <p className="study-loading">Loading visualizer…</p>,
})
import { VISUALIZERS } from '@/lib/dsa/visualizer/traces'
import type { StudySectionContent } from '@/lib/study/types'

const SECTION = 'dsa' as const

export { JUDGE_MEMORY_LIMIT_MB, JUDGE_TIME_LIMIT_MS }

export default function DsaSection({
  content,
}: {
  content: StudySectionContent
}) {
  const {
    units: DSA_UNITS,
    cards: DSA_FLASHCARDS,
    quiz: DSA_QUIZ,
    exercises: DSA_EXERCISES,
  } = content
  return (
    <StudySection
      section={SECTION}
      units={DSA_UNITS}
      cards={DSA_FLASHCARDS}
      quiz={DSA_QUIZ}
      learnIntro={
        <p>
          Assigned reading from named materials only: CLRS and Sedgewick
          &amp; Wayne by chapter/section, MIT 6.006/6.046 course materials,
          and canonical papers. Textbook text is assigned, not reproduced.{' '}
          Standard-library depth lives in the{' '}
          <Link href="/library">Language Library</Link> (per-language
          videos + reference tables).
        </p>
      }
      todayPracticeNote="Solve judged exercises from the current unit; hidden tests run server-side in the judge container."
      nextPractice={(state) => {
        const accepted = new Set(
          state.submissions.filter((x) => x.verdict === 'accepted').map((x) => x.exercise_id),
        )
        const next = DSA_EXERCISES.find((e) => !accepted.has(e.id))
        return next
          ? { label: `Next exercise: ${next.title}`, href: practiceRoute(SECTION, next.id) }
          : null
      }}
      practiceTab={{
        id: 'practice',
        label: 'Practice',
        render: (ctx) => (
          <CodeExerciseList
            section={SECTION}
            units={DSA_UNITS}
            exercises={DSA_EXERCISES}
            ctx={ctx}
          />
        ),
      }}
      extraTabs={[
        {
          id: 'visualize',
          label: 'Visualize',
          render: () => (
            <>
              <h2>Visualize — traces and GPU scale</h2>
              <p>
                Learn mode steps through each algorithm with its invariant
                and counters. Scale mode runs parallel algorithms on your
                GPU via WebGPU, verified against a CPU reference.
              </p>
              <Visualizer />
            </>
          ),
        },
        { id: 'reference', label: 'Reference', render: () => <Reference content={content} /> },
      ]}
      unitLinks={Object.fromEntries(
        DSA_UNITS.map((u) => [
          u.id,
          VISUALIZERS.filter((v) => v.unitId === u.id).map((v) => ({
            label: `Visualize: ${v.title}`,
            href: `/dsa?tab=visualize&mode=learn&algo=${v.id}`,
          })),
        ]).filter(([, links]) => (links as unknown[]).length > 0),
      )}
      footerNote="Exercises are original problems; statements, hidden tests, and reference solutions were authored for this site and trace to the cited sources. No interview-site problem statements are reproduced."
    />
  )
}

/** Standalone per-problem page body (/dsa/practice/[exerciseId]). */
export function DsaProblem({
  exerciseId,
  content,
}: {
  exerciseId: string
  content: StudySectionContent
}) {
  return (
    <CodeProblemPage
      section={SECTION}
      exercises={content.exercises}
      exerciseId={exerciseId}
      backHref="/dsa?tab=practice"
    />
  )
}

function Reference({ content }: { content: StudySectionContent }) {
  const { units: DSA_UNITS } = content
  return (
    <section className="study-section study-reference">
      <h2>Reference</h2>
      <ReferenceCoverage
        units={DSA_UNITS}
        appendix="growth-rate strip and the judge contract"
        covered={{
          'complexity-amortized': 'growth-rate order strip',
        }}
      />
      <h3>Growth-rate order (asymptotic)</h3>
      <p className="study-code-block">
        1 &lt; log n &lt; √n &lt; n &lt; n log n &lt; n² &lt; n³ &lt; 2ⁿ &lt; n!
      </p>
      <p>
        Definitions (O, Ω, Θ) and proofs are in the assigned CLRS chapters;
        this strip is a memory aid, not a substitute.
      </p>
      <h3>Judge contract</h3>
      <ul>
        <li>Whole program: read all stdin, write stdout, exit 0.</li>
        <li>Run uses sample/custom stdin and stores nothing; Check compile-checks only; Submit runs hidden tests and stores the submission.</li>
        <li>Limits: {JUDGE_TIME_LIMIT_MS / 1000}s and {JUDGE_MEMORY_LIMIT_MB} MB per test.</li>
        <li>Comparison is token-based (whitespace-insensitive); print exact values, no prompts or debug output.</li>
        <li>On a wrong answer, the first failing test is disclosed with a token diff; the rest stay hidden.</li>
        <li>Hidden tests include edge cases from the constraints; solutions must meet the stated bounds in the worst case, not just on samples.</li>
        <li>Java: public class must be <code>Main</code>. C++17, Python 3, Go, Node JavaScript.</li>
      </ul>
    </section>
  )
}
