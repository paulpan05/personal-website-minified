import type {
  Flashcard,
  PracticePrompt,
  QuizQuestion,
  StudyUnit,
} from '@/lib/study/types'
import { CARDS_A, QUIZ_A, UNITS_A } from './units-a'
import { CARDS_B, QUIZ_B, UNITS_B } from './units-b'
import { CARDS_C, QUIZ_C, UNITS_C } from './units-c'
import { DISTRIBUTED_SOURCES, synth } from './shared'

export { DISTRIBUTED_EXERCISES } from './exercises'
export { DISTRIBUTED_SOURCES } from './shared'

/**
 * Distributed Deep section (roadmap Module 6, Dec 25, 2026):
 * advanced, optional/last. Assumes System Design complete;
 * non-overlap rule — CAP slogans, quorum basics, Raft, Dynamo
 * eventual consistency, Spanner/TrueTime, Bigtable, GFS, and
 * tail-latency mitigation are prerequisites, not re-taught.
 * Accelerated = D1, D2, D4, D5, D6 (D4 causality is D5's stated prerequisite, so it is not deferred). Groupings: Foundations
 * (D1, D4, D5), Coordination (D2, D3, D6), Data systems
 * (D7, D8, D9), Verification (D10). Counts are coverage-derived
 * from the checklists in units-a/b/c.ts, never quotas; copy
 * derives counts from these arrays.
 *
 * Practice is mixed (P3): judged deterministic simulations /
 * checkers for the D2-D10 code parts (fixed-seed schedules in
 * the input; no randomness or wall clocks) plus rubric
 * comparison/design prompts for every unit. TLA+ specification
 * work (D10) is an unjudged local lab — no TLA+ toolchain in
 * the judge. Caveats: original EPaxos (2013) carries the
 * OPODIS 2025 correctness caveat (EPaxos* is the proved
 * variant); no peer-reviewed LevelDB/RocksDB paper exists and
 * none is cited; Elle is the vetted methodology source and
 * individual Jepsen reports are case material; Kreps et al.
 * 2011 predates modern Kafka and is labeled.
 */

export const UNITS: StudyUnit[] = [...UNITS_A, ...UNITS_B, ...UNITS_C]
export const CARDS: Flashcard[] = [...CARDS_A, ...CARDS_B, ...CARDS_C]
export const QUIZ: QuizQuestion[] = [...QUIZ_A, ...QUIZ_B, ...QUIZ_C]

export const PRACTICE: PracticePrompt[] = [
  {
    id: "distributed-classify-claims",
    title: "Classify protocol claims by model and assumptions",
    kind: "comparison",
    difficulty: "Medium",
    unitId: "models-impossibility-results",
    clarifying: [
      "Hypothetical claims (exercise assumptions): (1) 'Deterministic consensus, guaranteed termination, fully asynchronous, one crash.' (2) 'Linearizable register, always available during partitions.' (3) 'Safe under arbitrary delay; progress once timeouts exceed actual delay.' (4) 'Lease lock, safe while clock skew < 100ms.' (5) 'Randomized consensus, terminates with probability 1, async, minority crashes.'",
      "Deliverable: for each claim, the model it needs (timing/failures/determinism), whether FLP/CAP/DLS permits it, and which property (safety or liveness) each assumption carries. Rewrite each impossible claim into the nearest possible one.",
      "Slogans without models score as errors; name the theorem and the exact definition used."
    ],
    outline: [
      "Per claim: model axes and verdict with theorem cited.",
      "Safety vs liveness assignment per assumption.",
      "Nearest possible rewrite of each impossible claim.",
    ],
    answerSections: [{ id: "classification", label: "Claim-by-claim classification", placeholder: "Model, verdict, theorem/definition for each of the five claims…" }, { id: "safety-liveness", label: "Safety vs liveness per assumption", placeholder: "Which property each timing/randomness assumption carries…" }, { id: "rewrites", label: "Nearest possible rewrites", placeholder: "Impossible claims restated in a model where they hold…" }],
    sources: [DISTRIBUTED_SOURCES.flp, DISTRIBUTED_SOURCES.dls, DISTRIBUTED_SOURCES.gilbertLynch],
    ...synth("Original comparison-prompt synthesis for models-impossibility-results: hypothetical vendor claims classified against FLP/DLS/Gilbert-Lynch."),
  },
  {
    id: "distributed-consensus-comparison",
    title: "Compare Multi-Paxos, VR, and EPaxos/EPaxos* for a geo-replicated store",
    kind: "comparison",
    difficulty: "Hard",
    unitId: "paxos-viewstamped-replication-epaxos",
    clarifying: [
      "Hypothetical system (exercise assumptions): geo-replicated key-value store, 5 replicas across 3 regions, writes mostly to disjoint keys with occasional hot-key contention, clients in every region, crash faults only, membership changes monthly.",
      "Deliverable: comparison of Multi-Paxos, Viewstamped Replication, and EPaxos as corrected by EPaxos* (OPODIS 2025) — commit latency by region, leader placement, reconfiguration, recovery, and implementation risk — ending in a recommendation with falsifiers. The 2013 EPaxos recovery path must be treated with its published correctness caveat, not as proved.",
      "State assumptions (contention rate, commute rate); a different recommendation scores full marks when the reasoning meets the rubric."
    ],
    outline: [
      "Workload parameters that decide the comparison.",
      "Latency/leader/dependency analysis per protocol.",
      "Reconfiguration and recovery risk, incl. EPaxos caveat.",
      "Recommendation with falsifiers.",
    ],
    answerSections: [{ id: "parameters", label: "Deciding workload parameters", placeholder: "Commute rate, hot keys, regional write distribution, membership churn…" }, { id: "comparison", label: "Protocol comparison", placeholder: "Multi-Paxos vs VR vs EPaxos*: latency, ordering, quorums…" }, { id: "risk", label: "Reconfiguration, recovery & correctness risk", placeholder: "Joint consensus, VR recovery, EPaxos 2013 bugs vs EPaxos* proof…" }, { id: "recommendation", label: "Recommendation & falsifiers", placeholder: "Choice, and evidence that would flip it…" }],
    sources: [DISTRIBUTED_SOURCES.paxosModeratelyComplex, DISTRIBUTED_SOURCES.vrRevisited, DISTRIBUTED_SOURCES.epaxosStar],
    ...synth("Original comparison-prompt synthesis for paxos-viewstamped-replication-epaxos: hypothetical geo-store; EPaxos caveat per Ryabinin et al. OPODIS 2025."),
  },
  {
    id: "distributed-bft-design",
    title: "BFT design: is Byzantine tolerance worth it here?",
    kind: "design",
    difficulty: "Hard",
    unitId: "byzantine-fault-tolerant-replication",
    clarifying: [
      "Hypothetical system (exercise assumptions): a settlement ledger run jointly by 4 organizations that do not fully trust each other, each running one replica; plus an internal audit log run by one organization on 3 replicas. Both need ordered, tamper-evident appends.",
      "Deliverable: fault-model decision per system (crash vs Byzantine, f, replica count with the 3f+1 derivation), protocol choice (PBFT-style vs HotStuff-style QCs) with communication complexity, client reply rule, view-change safety argument, and what BFT does not solve (identity/Sybil, confidentiality).",
      "Justify any decision not to use BFT as carefully as a decision to use it."
    ],
    outline: [
      "Trust boundaries and fault model per system.",
      "Replica/quorum arithmetic with derivation.",
      "Protocol and view-change safety.",
      "Non-goals: Sybil, confidentiality, liveness assumptions.",
    ],
    answerSections: [{ id: "fault-model", label: "Fault model per system", placeholder: "Who can be Byzantine, f, and why crash tolerance suffices or not…" }, { id: "quorums", label: "Replica & quorum arithmetic", placeholder: "3f+1 derivation applied; client reply rule…" }, { id: "protocol", label: "Protocol choice & view-change safety", placeholder: "PBFT vs HotStuff QCs; prepared-certificate carry-forward…" }, { id: "non-goals", label: "What BFT does not solve", placeholder: "Admission/Sybil, confidentiality, partial-synchrony liveness…" }],
    sources: [DISTRIBUTED_SOURCES.pbft, DISTRIBUTED_SOURCES.hotstuff],
    ...synth("Original design-prompt synthesis for byzantine-fault-tolerant-replication: hypothetical multi-organization ledger vs internal audit log."),
  },
  {
    id: "distributed-snapshot-design",
    title: "Consistent snapshot design for a sharded store",
    kind: "design",
    difficulty: "Medium",
    unitId: "time-causality-consistent-snapshots",
    clarifying: [
      "Hypothetical system (exercise assumptions): sharded store with asynchronous replication between shards, transfers that debit one shard and credit another, and a reporting job that needs a global state that could have existed (no credit without debit). Channels are not FIFO; wall clocks skew by up to 250ms.",
      "Deliverable: snapshot design — consistent-cut definition for this system, mechanism choice (marker algorithm adapted to non-FIFO channels, HLC timestamp reads with causal closure, or vector-clock cuts), metadata cost, and what the reporting job may and may not conclude from the snapshot.",
      "State assumptions about channel ordering and clock uncertainty; raw wall-clock cutoffs must be justified against the skew bound or rejected."
    ],
    outline: [
      "Consistent cut defined for transfers.",
      "Mechanism with channel/clock assumptions made explicit.",
      "Metadata and coordination cost.",
      "Consumer contract: valid conclusions from the snapshot.",
    ],
    answerSections: [{ id: "cut", label: "Consistent cut for this system", placeholder: "Closure property in transfer terms; inconsistent example…" }, { id: "mechanism", label: "Snapshot mechanism", placeholder: "Markers/HLC/vector choice; non-FIFO and skew handling…" }, { id: "cost", label: "Metadata & coordination cost", placeholder: "Per-message/per-read overhead, state retained…" }, { id: "contract", label: "Consumer contract", placeholder: "What reporting may conclude; freshness limits…" }],
    sources: [DISTRIBUTED_SOURCES.chandyLamport, DISTRIBUTED_SOURCES.hlc, DISTRIBUTED_SOURCES.rfc5905],
    ...synth("Original design-prompt synthesis for time-causality-consistent-snapshots: hypothetical sharded store with non-FIFO channels and clock skew."),
  },
  {
    id: "distributed-consistency-audit",
    title: "Consistency audit: name the model each feature actually needs",
    kind: "comparison",
    difficulty: "Medium",
    unitId: "consistency-models-formally",
    clarifying: [
      "Hypothetical product (exercise assumptions): collaborative document store with (a) profile reads after own update, (b) comment threads where replies must not appear before the comment they answer, (c) a global 'exactly one owner' transfer, (d) like counts, (e) read of a document version a colleague just told you they saved.",
      "Deliverable: per feature, the weakest sufficient model (linearizable, causal/causal+, session guarantee named, eventual), a history that would violate it, partition behavior, and implementation mechanism (quorum, dependency tracking, session metadata, CRDT).",
      "Over-claiming linearizability everywhere and under-claiming for the owner transfer both score as errors; justify weakest-sufficient."
    ],
    outline: [
      "Feature-by-feature weakest sufficient model.",
      "Violating history per feature.",
      "Partition behavior and mechanism per feature.",
    ],
    answerSections: [{ id: "models", label: "Weakest sufficient model per feature", placeholder: "Model named formally for (a)-(e)…" }, { id: "histories", label: "Violating histories", placeholder: "Concrete operation histories that break each guarantee…" }, { id: "mechanisms", label: "Mechanisms & partition behavior", placeholder: "Quorum/dependencies/session metadata/CRDT; what blocks or diverges…" }],
    sources: [DISTRIBUTED_SOURCES.linearizability, DISTRIBUTED_SOURCES.sessionGuarantees, DISTRIBUTED_SOURCES.cops],
    ...synth("Original comparison-prompt synthesis for consistency-models-formally: hypothetical document-store features mapped to formal models."),
  },
  {
    id: "distributed-crdt-vs-coordination",
    title: "CRDT vs coordination: draw the CALM boundary",
    kind: "comparison",
    difficulty: "Hard",
    unitId: "crdts-coordination-free-computation",
    clarifying: [
      "Hypothetical product (exercise assumptions): offline-first field-service app with (a) shared task list (add/remove/complete), (b) parts inventory that must not go negative, (c) unique job numbers, (d) per-technician notes edited concurrently, (e) a daily quota of 50 premium dispatches.",
      "Deliverable: per feature, monotonic or not (CALM), CRDT type and merge semantics where coordination-free, coordination mechanism where not (consensus, escrow/reservation, server sequencing), metadata/compaction plan, and partition behavior. Name the acceptable concurrent outcome for every CRDT choice (add-wins vs remove-wins vs siblings).",
      "Convergence alone does not score as correctness for invariant features."
    ],
    outline: [
      "Monotonicity analysis per feature.",
      "CRDT types and conflict semantics.",
      "Coordination/escrow designs for non-monotonic features.",
      "Metadata growth and causal-stability compaction.",
    ],
    answerSections: [{ id: "calm", label: "CALM boundary per feature", placeholder: "Monotonic or not, with the retracting input named…" }, { id: "crdts", label: "CRDT choices & conflict semantics", placeholder: "Type, merge rule, acceptable concurrent outcome…" }, { id: "coordination", label: "Coordination for non-monotonic features", placeholder: "Consensus/escrow/sequencing; partition behavior…" }, { id: "metadata", label: "Metadata & compaction", placeholder: "Tombstones/vectors growth; causal stability before GC…" }],
    sources: [DISTRIBUTED_SOURCES.shapiroCrdt, DISTRIBUTED_SOURCES.deltaCrdt, DISTRIBUTED_SOURCES.calm],
    ...synth("Original comparison-prompt synthesis for crdts-coordination-free-computation: hypothetical offline-first app across the CALM boundary."),
  },
  {
    id: "distributed-storage-engine-choice",
    title: "Storage engine choice by amplification accounting",
    kind: "comparison",
    difficulty: "Hard",
    unitId: "storage-engines-lsm-btrees",
    clarifying: [
      "Hypothetical workloads (exercise assumptions): (A) write-heavy ingest, 95% writes, point reads rare, space budget generous. (B) read-heavy serving, 95% point/range reads, tight p99, writes bursty. (C) delete-heavy queue-like store with range scans. Key/value sizes and dataset size are yours to state.",
      "Deliverable: per workload, engine family (LSM with named compaction policy, or B-tree), estimated read/write/space amplification with arithmetic, Bloom-filter allocation reasoning (Monkey) where LSM, and the measurement that would prove the choice wrong. No LevelDB/RocksDB paper may be cited — none peer-reviewed exists; engine-specific claims must be labeled synthesis/documentation.",
      "Benchmark claims without compaction steady state score as errors."
    ],
    outline: [
      "Workload parameters and amplification arithmetic.",
      "Engine + compaction policy per workload.",
      "Bloom/memory allocation where applicable.",
      "Falsifying measurements.",
    ],
    answerSections: [{ id: "arithmetic", label: "Amplification arithmetic", placeholder: "Read/write/space estimates per workload with numbers…" }, { id: "choice", label: "Engine & policy choice", placeholder: "LSM leveled/tiered vs B-tree per workload, RUM positioning…" }, { id: "memory", label: "Memory allocation", placeholder: "Bloom bits by level (Monkey), cache, memtable split…" }, { id: "falsifiers", label: "Falsifying measurements", placeholder: "Steady-state metrics that would flip each choice…" }],
    sources: [DISTRIBUTED_SOURCES.lsm, DISTRIBUTED_SOURCES.rum, DISTRIBUTED_SOURCES.monkey, DISTRIBUTED_SOURCES.btree],
    ...synth("Original comparison-prompt synthesis for storage-engines-lsm-btrees: hypothetical workloads; honesty label — no peer-reviewed LevelDB/RocksDB paper exists."),
  },
  {
    id: "distributed-transaction-comparison",
    title: "Percolator vs Calvin vs Spanner-style: where coordination sits",
    kind: "comparison",
    difficulty: "Hard",
    unitId: "distributed-transactions",
    clarifying: [
      "Hypothetical system (exercise assumptions): multi-row transactions over a sharded store; workload mixes interactive transactions that discover accesses mid-flight with batch observer-style updates; invariants include one write-skew-sensitive rule (at-least-one-on-call) and many single-row updates. Spanner/TrueTime is a System Design prerequisite and may be used as a comparison point only.",
      "Deliverable: comparison of Percolator-style SI+2PC, Calvin-style deterministic ordering, and a Spanner-style externally consistent design — isolation guarantee named formally, coordination point, oracle/sequencer/clock assumptions, abort behavior, and a recommendation split by workload class if one design does not fit all.",
      "Calling snapshot isolation serializable, or Calvin free for interactive access, scores as an error."
    ],
    outline: [
      "Isolation guarantees stated formally per design.",
      "Coordination point and ordering-service assumptions.",
      "Workload fit: interactive vs declared access sets.",
      "Recommendation, possibly split by workload class.",
    ],
    answerSections: [{ id: "isolation", label: "Isolation guarantees", placeholder: "SI/write skew, deterministic serial order, external consistency…" }, { id: "coordination", label: "Coordination point & assumptions", placeholder: "Commit locks + oracle vs sequencer vs clock uncertainty…" }, { id: "fit", label: "Workload fit", placeholder: "Interactive discovery, observer batches, hot rows, aborts…" }, { id: "recommendation", label: "Recommendation", placeholder: "Choice per workload class with falsifiers…" }],
    sources: [DISTRIBUTED_SOURCES.percolator, DISTRIBUTED_SOURCES.calvin],
    ...synth("Original comparison-prompt synthesis for distributed-transactions: hypothetical mixed workload; Spanner as prerequisite comparison point only."),
  },
  {
    id: "distributed-stream-design",
    title: "Stream design: watermarks, lateness, exactly-once state",
    kind: "design",
    difficulty: "Hard",
    unitId: "stream-processing-semantics-state",
    clarifying: [
      "Hypothetical system (exercise assumptions): clickstream aggregation into 5-minute per-campaign windows; events arrive out of order by up to 10 minutes from mobile clients, one source partition can go idle for an hour, results feed a billing-adjacent dashboard that tolerates refinement but not silent loss, and the job must recover from failure without double-counting.",
      "Deliverable: event-time design — watermark strategy (per-partition minimum, idleness), window/trigger/allowed-lateness settings with latency-completeness arithmetic, accumulation mode, late-data handling with metrics, checkpoint/barrier and restore design, and state-size budget. Kreps et al. 2011 may be cited only for the log/offset substrate, labeled as predating modern Kafka.",
      "Exactly-once claims must name every layer that composes them."
    ],
    outline: [
      "Time domain and watermark strategy.",
      "Window/trigger/lateness arithmetic.",
      "Late data and refinement contract.",
      "Checkpoint/restore and state budget.",
    ],
    answerSections: [{ id: "watermarks", label: "Watermark strategy", placeholder: "Per-partition progress, idle sources, completeness claim…" }, { id: "windows", label: "Windows, triggers & lateness", placeholder: "Settings with latency vs completeness numbers…" }, { id: "late-data", label: "Late data & refinement contract", placeholder: "Accumulation mode, side output, drop metrics…" }, { id: "recovery", label: "Checkpoint/restore & state budget", placeholder: "Barriers, offsets, dedup, state size arithmetic…" }],
    sources: [DISTRIBUTED_SOURCES.dataflow, DISTRIBUTED_SOURCES.millwheel, DISTRIBUTED_SOURCES.flinkState, DISTRIBUTED_SOURCES.kafkaNetdb],
    ...synth("Original design-prompt synthesis for stream-processing-semantics-state: hypothetical clickstream aggregation; Kreps 2011 labeled as predating modern Kafka."),
  },
  {
    id: "distributed-verification-plan",
    title: "Verification plan: history checking, TLA+ lab, refinement scope",
    kind: "design",
    difficulty: "Hard",
    unitId: "testing-verifying-distributed-systems",
    clarifying: [
      "Hypothetical system (exercise assumptions): a new consensus-backed metadata store claiming linearizable single-key operations and snapshot-isolation multi-key transactions, about to ship. Team can fund one serious verification effort plus routine testing.",
      "Deliverable: layered verification plan — Elle-style history checking (workload encoding for dependency inferability, fault injection, anomaly classes per claim), a TLA+ specification lab plan (state variables, environment actions: crash/timeout/message loss, invariants, fairness, checking bounds) to be done as unjudged local lab, and where refinement proof would or would not pay. State exactly what each layer does not prove. Individual Jepsen reports are case material; Elle is the methodology citation.",
      "Any unqualified 'verified/correct' claim scores as an error; bounds and coverage accompany every claim."
    ],
    outline: [
      "Claims inventory mapped to verification layers.",
      "History-checking workload and fault plan (Elle).",
      "TLA+ lab spec outline with bounds (unjudged local lab).",
      "Refinement scope decision and residual risk.",
    ],
    answerSections: [{ id: "claims", label: "Claims → layers map", placeholder: "Each guarantee, which layer checks it, what remains uncovered…" }, { id: "history", label: "History checking plan (Elle)", placeholder: "Workload encoding, faults, anomaly classes, sound-but-incomplete contract…" }, { id: "tla", label: "TLA+ lab plan (unjudged)", placeholder: "Variables, actions incl. environment, invariants, fairness, bounds…" }, { id: "refinement", label: "Refinement scope & residual risk", placeholder: "Where proof pays, where it does not, honest residual claims…" }],
    sources: [DISTRIBUTED_SOURCES.elle, DISTRIBUTED_SOURCES.awsFormal, DISTRIBUTED_SOURCES.specifyingSystems, DISTRIBUTED_SOURCES.ironfleet],
    ...synth("Original design-prompt synthesis for testing-verifying-distributed-systems: hypothetical metadata store; TLA+ lab unjudged, Elle as methodology source."),
  },
]
