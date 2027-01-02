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
import { nextDistributedPractice } from '@/lib/study/distributed-deep/next-practice'

import type { StudySectionContent } from '@/lib/study/types'

const SECTION = 'distributed-deep' as const

export default function DistributedDeepSection({
  content,
}: {
  content: StudySectionContent
}) {
  const { units: UNITS, cards: CARDS, quiz: QUIZ, practice: PRACTICE, sourcesByKey: DISTRIBUTED_SOURCES, exercises: DISTRIBUTED_EXERCISES } = content
  return (
    <StudySection
      section={SECTION}
      units={UNITS}
      cards={CARDS}
      quiz={QUIZ}
      learnIntro={
        <>
          <p>
            Distributed systems deep-dive, advanced and optional:
            this section assumes the System Design module (or
            equivalent interview-level distributed systems) is
            complete. By design it does not re-teach CAP slogans,
            quorum basics, Raft, Dynamo eventual consistency,
            Spanner/TrueTime, Bigtable, GFS, or tail-latency
            mitigation — each unit starts at that interview-level
            model and goes to definitions, proofs, invariants, or
            measured trade-offs.
          </p>
          <p>
            This section ships {UNITS.length} units ({CARDS.length}{' '}
            cards, {QUIZ.length} quiz questions,{' '}
            {DISTRIBUTED_EXERCISES.length} judged exercises,{' '}
            {PRACTICE.length} rubric prompts). Counts are derived
            from the content, and assessment follows coverage, not a
            quota. The Accelerated plan is models/impossibility,
            Paxos/VR/EPaxos, formal consistency models, and CRDTs;
            Normal adds Byzantine replication, time/causality,
            storage engines, distributed transactions, stream
            semantics, and verification. Assigned reading is
            published papers only, plus one labeled technical report
            and Lamport&apos;s textbook.
          </p>
          <p>
            Caveats carried in the open: the original EPaxos
            protocol (2013) has published correctness bugs —
            EPaxos* (Ryabinin, Gotsman &amp; Sutra, OPODIS 2025) is
            the proved variant taught here. No peer-reviewed
            LevelDB/RocksDB design paper exists, so none is cited.
            Elle is the cited testing-methodology source;
            individual Jepsen reports are case material. Judged
            practice is deterministic simulation/checking with
            fixed-seed schedules in the input; TLA+ specification
            work is an unjudged local lab (no TLA+ toolchain in
            the judge).
          </p>
        </>
      }
      todayPracticeNote="Work practice in unit order: judged deterministic simulations/checkers for the D2–D10 code parts, rubric comparisons/designs for every unit, TLA+ as unjudged local lab in D10."
      nextPractice={(state) => nextDistributedPractice(state, { units: UNITS, exercises: DISTRIBUTED_EXERCISES, practice: PRACTICE })}
      practiceTab={{
        id: 'practice',
        label: 'Practice',
        render: (ctx) => <Practice ctx={ctx} content={content} />,
      }}
      extraTabs={[
        { id: 'reference', label: 'Reference', render: () => <Reference content={content} /> },
      ]}
      footerNote="Exercises and rubrics are original problems traceable to the cited papers; scenario figures are hypothetical exercise assumptions. EPaxos is taught with its OPODIS 2025 correctness caveat; no LevelDB/RocksDB paper is cited because none peer-reviewed exists."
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
  const { units: UNITS, practice: PRACTICE, exercises: DISTRIBUTED_EXERCISES } = content
  return (
    <section className="study-section">
      <h2>
        Practice — {DISTRIBUTED_EXERCISES.length} judged exercises +{' '}
        {PRACTICE.length} rubric prompts
      </h2>
      <p>
        Mixed practice, interleaved by unit in the Today queue.
        Judged exercises are deterministic simulations and checkers
        — the input is the fixed-seed schedule or history, so every
        run is identical. Rubric prompts judge comparisons and
        designs on model naming, invariants, arithmetic, and caveat
        handling, never on agreeing with the model recommendation.
        TLA+ specification work in D10 is an unjudged local lab:
        there is no TLA+ toolchain in the judge.
      </p>
      <CodeExerciseList
        section={SECTION}
        units={UNITS}
        exercises={DISTRIBUTED_EXERCISES}
        ctx={ctx}
        heading={(solved) => (
          <h3>
            Judged exercises — {DISTRIBUTED_EXERCISES.length} ({solved}{' '}
            accepted)
          </h3>
        )}
        intro={
          <p>
            Original stdin/stdout simulation and checker problems:
            single-decree Paxos, PBFT quorums, Lamport/vector/HLC
            clocks, a linearizability checker with counterexample,
            CRDT convergence, an LSM engine with amplification
            reporting, Percolator-style transactions, event-time
            windows with checkpoint/restore, and an Elle-style
            isolation anomaly checker. Submit a whole program;
            hidden tests run in the isolated judge container.
          </p>
        }
      />
      <RubricPromptList
        section={SECTION}
        prompts={PRACTICE}
        ctx={ctx}
        groups={[
          { kind: 'comparison', label: 'Comparisons' },
          { kind: 'design', label: 'Designs & plans' },
        ]}
        heading={
          <h3>
            Rubric prompts — {PRACTICE.length}, self-judged against
            rubrics
          </h3>
        }
        intro={
          <p>
            Write the comparison/design in its structured sections,
            reveal the rubric and self-judge, then compare with the
            model answer. A different recommendation scores full
            marks when the reasoning meets the criterion.
          </p>
        }
      />
    </section>
  )
}

/** Standalone practice page body (/distributed-deep/practice/[itemId]): dispatches by kind. */
export function DistributedDeepProblem({
  itemId,
  content,
}: {
  itemId: string
  content: StudySectionContent
}) {
  const { exercises: DISTRIBUTED_EXERCISES, practice: PRACTICE } = content
  if (DISTRIBUTED_EXERCISES.some((e) => e.id === itemId)) {
    return (
      <CodeProblemPage
        section={SECTION}
        exercises={DISTRIBUTED_EXERCISES}
        exerciseId={itemId}
        backHref="/distributed-deep?tab=practice"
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
      backHref="/distributed-deep?tab=practice"
      backLabel="← All practice"
    />
  )
}

function Reference({ content }: { content: StudySectionContent }) {
  const { units: UNITS, sourcesByKey: DISTRIBUTED_SOURCES } = content
  return (
    <section className="study-section study-reference">
      <h2>Reference — model &amp; assumption table</h2>
      <ReferenceCoverage
        units={UNITS}
        appendix="model/assumption tables and a caveats register, not per-unit summaries"
        covered={{
          'models-impossibility-results': 'timing/failure model rows',
          'paxos-viewstamped-replication-epaxos': 'crash-quorum model row and caveats register',
          'byzantine-fault-tolerant-replication': 'Byzantine model row',
          'time-causality-consistent-snapshots': 'physical-clock model row',
          'consistency-models-formally': 'consistency-model history table',
          'crdts-coordination-free-computation': 'strong-eventual-consistency row',
          'storage-engines-lsm-btrees': 'storage trade-off model row and caveats register',
          'distributed-transactions': 'snapshot-isolation and clock model rows',
          'stream-processing-semantics-state': 'clock model row and caveats register',
          'testing-verifying-distributed-systems': 'checker rows in the consistency table and caveats register',
        }}
      />
      <p>
        Every claim in this section is stated against a model. This
        table collects the models, what each permits, and where the
        section uses them. Safety must never depend on a timing
        assumption unless the claim says so explicitly (D1).
      </p>

      <h3>Timing and failure models</h3>
      <div className="study-lib-table-wrap">
        <table className="study-lib-table">
          <thead>
            <tr>
              <th>Model</th>
              <th>Assumption</th>
              <th>What it permits / forbids</th>
              <th>Used in</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Fully asynchronous, deterministic, 1 crash</td>
              <td>No bound on message delay or process speed</td>
              <td>FLP: consensus safety yes, guaranteed termination no</td>
              <td>D1, D2, D3 safety arguments</td>
            </tr>
            <tr>
              <td>Partial synchrony (DLS)</td>
              <td>Delay/speed bounds unknown, or hold after unknown GST</td>
              <td>Consensus solvable; safety async, liveness after stabilization</td>
              <td>D1–D3, D8 ordering services</td>
            </tr>
            <tr>
              <td>Asynchronous + randomization</td>
              <td>Coin flips adversary cannot predict</td>
              <td>Consensus terminates with probability 1 (crash minority)</td>
              <td>D1</td>
            </tr>
            <tr>
              <td>Crash failures, 2f+1 replicas</td>
              <td>Replicas halt or are correct; stable storage or quorum recovery</td>
              <td>Quorum intersection with honest majority: Paxos/VR safety</td>
              <td>D2</td>
            </tr>
            <tr>
              <td>Byzantine failures, 3f+1 replicas</td>
              <td>Known, authenticated replicas; up to f arbitrary</td>
              <td>2f+1 quorums intersect in an honest replica: PBFT/HotStuff</td>
              <td>D3</td>
            </tr>
            <tr>
              <td>Partitionable async network</td>
              <td>Messages between groups delayed arbitrarily</td>
              <td>CAP: linearizable register or worst-case availability, not both</td>
              <td>D1, D5, D6</td>
            </tr>
            <tr>
              <td>Physical clocks with uncertainty</td>
              <td>NTP-disciplined clocks; honest output is an interval</td>
              <td>Ordering only outside uncertainty overlap; HLC adds causality</td>
              <td>D4, D8, D9</td>
            </tr>
            <tr>
              <td>Storage-engine trade-off (RUM)</td>
              <td>Read, update, and memory/space costs trade against each other; no engine minimizes all three</td>
              <td>LSM vs B-tree choice is a workload-dependent frontier decision, not a ranking</td>
              <td>D7</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>Consistency models as history properties</h3>
      <div className="study-lib-table-wrap">
        <table className="study-lib-table">
          <thead>
            <tr>
              <th>Model</th>
              <th>Forbidden histories</th>
              <th>Partition behavior</th>
              <th>Unit</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Linearizability</td>
              <td>Any history with no real-time-respecting sequential order</td>
              <td>Minority side must block (CAP)</td>
              <td>D5, D10 checker</td>
            </tr>
            <tr>
              <td>Sequential consistency</td>
              <td>No common per-process-consistent order</td>
              <td>Coordination required; no recency guarantee</td>
              <td>D5</td>
            </tr>
            <tr>
              <td>Snapshot isolation</td>
              <td>G-single dependency cycles; write skew permitted</td>
              <td>Depends on implementation; SI itself is an isolation level</td>
              <td>D8, D10 (Elle)</td>
            </tr>
            <tr>
              <td>Causal / causal+</td>
              <td>Effect visible before cause; causal+ adds convergent conflicts</td>
              <td>Available under partition</td>
              <td>D5</td>
            </tr>
            <tr>
              <td>Session guarantees</td>
              <td>Per-session regressions (RYW, monotonic reads/writes, WFR)</td>
              <td>Available; a session may stall for freshness</td>
              <td>D5</td>
            </tr>
            <tr>
              <td>Strong eventual consistency</td>
              <td>Same updates, different state (CRDT merge prevents it)</td>
              <td>Available; convergence by construction</td>
              <td>D6</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>Caveats register</h3>
      <div className="study-lib-table-wrap">
        <table className="study-lib-table">
          <thead>
            <tr>
              <th>Item</th>
              <th>Caveat</th>
              <th>How this section handles it</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>EPaxos (SOSP 2013)</td>
              <td>Ambiguously specified; nontrivial recovery bugs</td>
              <td>Taught with EPaxos* (OPODIS 2025), the proved variant; 2013 recovery never presented as settled</td>
            </tr>
            <tr>
              <td>LevelDB / RocksDB</td>
              <td>No peer-reviewed design paper exists</td>
              <td>None cited; LSM principles from O&apos;Neil/RUM/Monkey, engine claims labeled “Original synthesis”</td>
            </tr>
            <tr>
              <td>Jepsen reports</td>
              <td>Individual reports are version-pinned case material</td>
              <td>Elle (PVLDB 2021) cited as methodology; reports never cited as method</td>
            </tr>
            <tr>
              <td>Kafka (NetDB 2011)</td>
              <td>Predates replication, transactions, exactly-once</td>
              <td>Cited only for log/offset substrate, labeled with date</td>
            </tr>
            <tr>
              <td>Viewstamped Replication Revisited</td>
              <td>Technical report, not peer-reviewed</td>
              <td>Labeled technical report wherever cited</td>
            </tr>
            <tr>
              <td>RUM conjecture</td>
              <td>Conjecture, not a proved theorem</td>
              <td>Used as a frontier heuristic, never as impossibility</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>Reference sources</h3>
      <ul>
        {dedupeSources([
          DISTRIBUTED_SOURCES.flp,
          DISTRIBUTED_SOURCES.dls,
          DISTRIBUTED_SOURCES.gilbertLynch,
          DISTRIBUTED_SOURCES.epaxosStar,
          DISTRIBUTED_SOURCES.elle,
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
