import type { PromptRubric, RubricCriterion } from '@/lib/study/types'
import { DISTRIBUTED_SOURCES } from './shared'

/**
 * Distributed Deep rubric judging content for the PRACTICE
 * prompts in content.ts (D1-D10). Rubrics judge reasoning
 * properties — model naming, invariant statements, amplification
 * arithmetic, caveat handling (EPaxos 2025, no LevelDB paper,
 * Elle methodology, Kreps 2011 label) — never agreement with
 * the model answer's specific recommendation. Scenario figures
 * are hypothetical exercise assumptions.
 */

const c = (
  id: string,
  section: string,
  points: number,
  criterion: string,
  guidance: string,
): RubricCriterion => ({ id, section, criterion, points, guidance })

export const DISTRIBUTED_RUBRICS: PromptRubric[] = [
  {
    promptId: "distributed-classify-claims",
    totalPoints: 100,
    criteria: [
      c("dcc-classification", "classification", 40, "Each claim classified with model axes and correct theorem verdict", "Strong: (1) FLP-impossible, (2) CAP-impossible for linearizable+available, (3) DLS partial synchrony, (4) timing-dependent safety, (5) randomized escape. Weak: slogan verdicts without models."),
      c("dcc-safety-liveness", "safety-liveness", 30, "Safety/liveness correctly assigned per assumption", "Strong: timing carries liveness in (3), safety in (4) — the dangerous case named. Weak: all assumptions treated as liveness."),
      c("dcc-rewrites", "rewrites", 30, "Impossible claims rewritten to nearest possible forms", "Strong: (1) adds partial synchrony/randomization, (2) relaxes linearizability or availability explicitly. Weak: rewrites that keep the impossible core."),
    ],
    modelAnswer: {
      "classification": "(1) Deterministic + async + 1 crash + guaranteed termination: FLP-impossible. (2) Linearizable register + worst-case availability under partition: Gilbert–Lynch-impossible. (3) Async-safe, progress after GST/timeouts exceed delay: DLS partial synchrony, the Paxos pattern. (4) Lease safety conditional on skew bound: possible only in a synchronous-ish model; safety is timing-dependent. (5) Randomized async consensus, probability-1 termination, crash minority: possible; FLP binds determinism.",
      "safety-liveness": "In (3) timing assumptions carry liveness only; safety is async. In (4) the clock bound carries safety — violating it breaks mutual exclusion, not just progress. Randomization in (5) carries liveness probabilistically.",
      "rewrites": "(1) 'Terminates once the network is eventually synchronous (partial synchrony)' or 'randomized, terminates w.p. 1.' (2) 'Available under partition with causal/session consistency' or 'linearizable, minority partition blocks.'",
    },
    sources: [DISTRIBUTED_SOURCES.flp, DISTRIBUTED_SOURCES.dls, DISTRIBUTED_SOURCES.gilbertLynch],
  },
  {
    promptId: "distributed-consensus-comparison",
    totalPoints: 100,
    criteria: [
      c("dco-parameters", "parameters", 20, "Deciding parameters named and quantified as assumptions", "Strong: commute rate, hot-key contention, regional write spread, membership churn. Weak: generic pros/cons."),
      c("dco-comparison", "comparison", 30, "Latency/ordering/quorum comparison correct per protocol", "Strong: leader RTT vs dependency-graph fast path, fast-quorum size cost, VR primary ordering. Weak: 'leaderless is faster' without quorum/contention conditions."),
      c("dco-risk", "risk", 30, "Reconfiguration/recovery risk incl. EPaxos caveat handled", "Strong: joint consensus or in-log config, VR recovery gating, 2013 EPaxos bugs vs EPaxos* proof explicitly. Weak: EPaxos cited as proved 2013 protocol."),
      c("dco-recommendation", "recommendation", 20, "Recommendation follows parameters, with falsifiers", "Strong: choice conditioned on commute/contention measurements. Weak: unconditional winner."),
    ],
    modelAnswer: {
      "parameters": "Commute rate of concurrent writes, hot-key share, write-origin region distribution, membership-change frequency, client latency budget per region.",
      "comparison": "Multi-Paxos/VR: one RTT to leader region in steady state; remote-region writes pay leader distance. EPaxos*: any replica coordinates, non-interfering commands commit fast-path, but fast quorums are larger and dependency tracking/execution ordering is more machinery; hot-key contention serializes anyway.",
      "risk": "Monthly membership change needs joint consensus (Paxos) or VR epoch reconfiguration with quorum intersection preserved. VR recovery must gate serving until state is learned. Original EPaxos recovery has published bugs (Ryabinin et al., OPODIS 2025); only EPaxos* carries a proof — implementation risk is the deciding cost for most teams.",
      "recommendation": "Example defensible choice: Multi-Paxos with leader placement near write majority, unless measured commute rate is high and regional write spread is even, in which case EPaxos* with recovery implemented from the 2025 paper. Falsifier: contention measurements showing dependency graphs degenerating to a total order.",
    },
    sources: [DISTRIBUTED_SOURCES.paxosModeratelyComplex, DISTRIBUTED_SOURCES.vrRevisited, DISTRIBUTED_SOURCES.epaxosStar],
  },
  {
    promptId: "distributed-bft-design",
    totalPoints: 100,
    criteria: [
      c("dbf-fault-model", "fault-model", 30, "Fault model per system justified by trust boundary", "Strong: multi-org ledger Byzantine f=1; internal log crash tolerance argued. Weak: BFT everywhere or nowhere without trust analysis."),
      c("dbf-quorums", "quorums", 25, "3f+1 derivation and client reply rule correct", "Strong: 4 replicas/quorum 3 for f=1, f+1=2 matching client replies, intersection argument. Weak: 2f+1 imported from crash model."),
      c("dbf-protocol", "protocol", 25, "Protocol choice and view-change safety correct", "Strong: PBFT all-to-all fine at n=4, HotStuff QCs for scale; prepared certificates carried in view change. Weak: view change drops prepared requests."),
      c("dbf-non-goals", "non-goals", 20, "Sybil/confidentiality/liveness limits stated", "Strong: known authenticated replicas assumed; liveness needs partial synchrony. Weak: BFT claimed to solve admission or privacy."),
    ],
    modelAnswer: {
      "fault-model": "Settlement ledger: organizations do not trust each other, so a replica may equivocate — Byzantine, f=1. Internal audit log: single admin domain, authenticated replicas; crash tolerance plus tamper-evident hashing/auditing is the honest choice.",
      "quorums": "f=1 Byzantine: n=3f+1=4 (exactly the four organizations), quorum 2f+1=3, client accepts after f+1=2 matching replies. Derivation: quorum reachable without 1 silent replica and intersections contain an honest replica.",
      "protocol": "At n=4 PBFT's quadratic messaging is trivial; HotStuff QCs matter if the committee grows. View change must carry prepared certificates so a possibly-committed request is never dropped by the new primary.",
      "non-goals": "BFT assumes known authenticated replicas — admission/Sybil resistance is governance/identity, not consensus. It gives integrity/order, not confidentiality. Liveness still needs partial synchrony.",
    },
    sources: [DISTRIBUTED_SOURCES.pbft, DISTRIBUTED_SOURCES.hotstuff],
  },
  {
    promptId: "distributed-snapshot-design",
    totalPoints: 100,
    criteria: [
      c("dsn-cut", "cut", 25, "Consistent cut defined in transfer terms with inconsistent example", "Strong: closure under debit→credit causality. Weak: 'all shards at same wall time.'"),
      c("dsn-mechanism", "mechanism", 35, "Mechanism handles non-FIFO channels and 250ms skew explicitly", "Strong: marker adaptation (sequence numbers/acks) or HLC reads with causal closure; wall-clock cutoff rejected or uncertainty-bounded. Weak: Chandy–Lamport applied assuming FIFO."),
      c("dsn-cost", "cost", 20, "Metadata/coordination cost quantified", "Strong: per-message timestamps vs vector size, state retained for snapshot reads. Weak: cost-free claims."),
      c("dsn-contract", "contract", 20, "Consumer contract: valid conclusions and freshness limits", "Strong: totals conserved, state may never have existed simultaneously, staleness bounded stated. Weak: snapshot treated as instantaneous global state."),
    ],
    modelAnswer: {
      "cut": "A cut is consistent iff every credit in it has its debit (or the in-flight transfer recorded as channel state). Credit-without-debit is the inconsistent state reporting must never see.",
      "mechanism": "Options: Chandy–Lamport markers adapted to non-FIFO channels with per-channel sequence numbers so channel state is well-defined; or HLC timestamp reads where each shard serves state as of a causally closed timestamp, waiting for dependencies. Raw wall-clock cutoff at T is invalid under 250ms skew unless uncertainty intervals are carried and the cut waits out the bound.",
      "cost": "Markers: O(channels) control messages plus channel-state recording. HLC: O(1) timestamp per version, version retention until snapshot horizon passes. Vector cuts: O(shards) metadata per event.",
      "contract": "Reporting may conclude conservation (totals balance) and causal closure; it may not conclude simultaneity or freshness beyond the snapshot timestamp/cut. The recorded state is a possible global state, not necessarily one that existed at an instant.",
    },
    sources: [DISTRIBUTED_SOURCES.chandyLamport, DISTRIBUTED_SOURCES.hlc],
  },
  {
    promptId: "distributed-consistency-audit",
    totalPoints: 100,
    criteria: [
      c("dca-models", "models", 40, "Weakest sufficient model per feature, formally named", "Strong: (a) read-your-writes, (b) causal, (c) linearizable/serializable coordination, (d) eventual/CRDT counter, (e) session/causal with version token. Weak: linearizable everywhere."),
      c("dca-histories", "histories", 30, "Violating history per feature is concrete and minimal", "Strong: operation sequences with real-time/causal edges. Weak: prose anomalies."),
      c("dca-mechanisms", "mechanisms", 30, "Mechanism and partition behavior match the model", "Strong: session metadata, dependency tracking, quorum/consensus for owner, PN-Counter. Weak: mechanism stronger/weaker than claimed model."),
    ],
    modelAnswer: {
      "models": "(a) Read-your-writes session guarantee. (b) Causal consistency (reply causally follows parent). (c) Linearizable compare-and-swap / serializable transaction for exactly-one-owner. (d) Eventual convergence, PN-Counter CRDT. (e) Causal/session with explicit version token carried out-of-band ('read at least version v').",
      "histories": "(a) Update profile, reload from stale replica sees old value. (b) Reply visible, parent comment missing. (c) Two concurrent transfers both succeed. (d) Counts diverge permanently. (e) Colleague's saved version not visible despite token.",
      "mechanisms": "Session version vectors + replica selection for (a)/(e); dependency tracking (COPS-style) for (b); consensus/quorum CAS for (c), blocking in minority partition; CRDT merge for (d), available under partition.",
    },
    sources: [DISTRIBUTED_SOURCES.linearizability, DISTRIBUTED_SOURCES.sessionGuarantees, DISTRIBUTED_SOURCES.cops],
  },
  {
    promptId: "distributed-crdt-vs-coordination",
    totalPoints: 100,
    criteria: [
      c("dcr-calm", "calm", 30, "Monotonicity analysis correct per feature", "Strong: task list/notes monotonic with right semantics; inventory floor, unique numbers, quota non-monotonic with retracting input named. Weak: everything CRDT-able."),
      c("dcr-crdts", "crdts", 25, "CRDT types with conflict semantics stated as product choices", "Strong: OR-Set add-wins vs remove-wins argued, MV-Register siblings for notes. Weak: LWW by wall clock."),
      c("dcr-coordination", "coordination", 25, "Coordination/escrow designs preserve invariants under partition honestly", "Strong: escrowed inventory/quota reservations, server-sequenced job numbers with offline ranges. Weak: convergence claimed as invariant."),
      c("dcr-metadata", "metadata", 20, "Metadata growth and causal-stability compaction planned", "Strong: tombstone/vector growth, GC only at causal stability. Weak: delete tombstones on sight."),
    ],
    modelAnswer: {
      "calm": "Monotonic: task list (with chosen set semantics), notes as MV-Register. Non-monotonic: inventory ≥ 0 (a concurrent decrement can retract validity), unique job numbers (concurrent claim retracts), quota cap (concurrent dispatch retracts).",
      "crdts": "Tasks: OR-Set for add/remove (add-wins if a re-added task should survive concurrent removal; remove-wins for safety-critical cancellation — argue it), completion as monotonic flag/register. Notes: MV-Register siblings surfaced for human merge, or sequence CRDT if character-level merging is required.",
      "coordination": "Inventory/quota: escrow — pre-allocate bounded reservations per device/region so offline decrements cannot overshoot globally; reconcile on reconnect. Job numbers: server-sequenced ranges leased to devices, or UUIDs if human-readable sequence is not required.",
      "metadata": "Tombstones and version metadata grow with churn/concurrency; compact only at causal stability (all replicas past the update), with delta dissemination to bound bandwidth.",
    },
    sources: [DISTRIBUTED_SOURCES.shapiroCrdt, DISTRIBUTED_SOURCES.calm],
  },
  {
    promptId: "distributed-storage-engine-choice",
    totalPoints: 100,
    criteria: [
      c("dse-arithmetic", "arithmetic", 35, "Amplification estimates with explicit arithmetic per workload", "Strong: read/write/space numbers derived from stated sizes/ratios. Weak: adjectives without numbers."),
      c("dse-choice", "choice", 30, "Engine/policy choice follows RUM positioning", "Strong: tiered LSM for ingest, B-tree or leveled LSM for read-heavy p99, tombstone-aware choice for delete-heavy. Weak: one engine for all."),
      c("dse-memory", "memory", 20, "Bloom allocation follows Monkey; honesty label respected", "Strong: more bits to deeper levels; no LevelDB/RocksDB paper cited, engine claims labeled. Weak: uniform bits, invented citation."),
      c("dse-falsifiers", "falsifiers", 15, "Steady-state falsifying measurements named", "Strong: sustained compaction-bound throughput, probe counts, space amplification at steady state. Weak: fresh-database benchmarks."),
    ],
    modelAnswer: {
      "arithmetic": "State key/value sizes and dataset; estimate LSM write amplification from compaction policy (leveled ~10-30x class, tiered lower), read probes per lookup with/without Bloom, space amplification from obsolete versions/tombstones; B-tree page-rewrite write amplification and single-path reads.",
      "choice": "(A) Tiered LSM: sequential ingest, write amplification minimized, reads rare. (B) B-tree (or leveled LSM if write bursts dominate): predictable point/range reads for p99. (C) LSM with compaction tuned for tombstone reclamation, or B-tree if range scans dominate — argue from delete rate and scan share.",
      "memory": "Bloom bits allocated non-uniformly toward deeper/larger levels (Monkey); remaining memory split between block cache and memtable with recovery-replay cost noted. No LevelDB/RocksDB paper cited — none peer-reviewed exists.",
      "falsifiers": "Sustained write throughput after compaction steady state, measured probes/lookup, stored/live byte ratio, p99 read latency under compaction load.",
    },
    sources: [DISTRIBUTED_SOURCES.lsm, DISTRIBUTED_SOURCES.rum, DISTRIBUTED_SOURCES.monkey],
  },
  {
    promptId: "distributed-transaction-comparison",
    totalPoints: 100,
    criteria: [
      c("dtc-isolation", "isolation", 30, "Isolation guarantees formal and anomaly scope correct", "Strong: SI permits write skew (on-call rule unprotected), Calvin serial order forbids it, external consistency defined. Weak: SI called serializable."),
      c("dtc-coordination", "coordination", 25, "Coordination point and ordering assumptions compared", "Strong: commit locks+oracle vs sequencer+declared sets vs clock-uncertainty wait. Weak: coordination-free claims."),
      c("dtc-fit", "fit", 25, "Workload fit: interactive vs declared access, abort behavior", "Strong: recon cost for interactive, observer batches fit Percolator, hot-row aborts priced. Weak: single design for all without argument."),
      c("dtc-recommendation", "recommendation", 20, "Recommendation split or unified with falsifiers", "Strong: per-class choice, invariant feature routed to serializable path. Weak: winner by slogan."),
    ],
    modelAnswer: {
      "isolation": "Percolator SI: snapshot reads, first-committer-wins, write skew allowed — the on-call invariant needs extra protection (materialized conflict row, SSI-style validation, or serializable path). Calvin: deterministic total order, serializable execution. Spanner-style: external consistency via commit-wait on clock uncertainty.",
      "coordination": "Percolator coordinates at commit (prewrite locks in data, primary-lock decision, timestamp oracle). Calvin coordinates at sequencing (replicated sequencer, epochs), execution coordination-free. Spanner-style coordinates via synchronized clocks plus Paxos groups (prerequisite comparison).",
      "fit": "Interactive access discovery fits Percolator; declared-set batch/observer work fits Calvin; hot rows abort under first-committer-wins and serialize under deterministic order — price both.",
      "recommendation": "Example: Percolator-style SI for the general workload, serializable path (deterministic ordering or conflict-materialization) for the on-call invariant class. Falsifier: abort rates or recon failure rates measured on the real mix.",
    },
    sources: [DISTRIBUTED_SOURCES.percolator, DISTRIBUTED_SOURCES.calvin],
  },
  {
    promptId: "distributed-stream-design",
    totalPoints: 100,
    criteria: [
      c("dst-watermarks", "watermarks", 25, "Watermark strategy: per-partition minimum, idleness, completeness claim", "Strong: idle partition cannot stall or falsely advance global watermark. Weak: single global clock watermark."),
      c("dst-windows", "windows", 25, "Window/trigger/lateness arithmetic vs 10-minute disorder", "Strong: lateness/early-firing settings priced in latency and state. Weak: settings without numbers."),
      c("dst-late", "late-data", 20, "Late data refined or side-output with metrics, never silent", "Strong: accumulating re-emission for dashboard, drop counters. Weak: silent drops."),
      c("dst-recovery", "recovery", 30, "Exactly-once composition and state budget complete", "Strong: log offsets + barrier checkpoints + dedup/idempotent sink; state size arithmetic. Weak: exactly-once from broker alone; Kreps 2011 cited for modern guarantees."),
    ],
    modelAnswer: {
      "watermarks": "Per-partition watermarks from event-time progress with bounded disorder; global watermark is the minimum over active partitions, with idleness detection so the hour-idle partition neither stalls windows nor lets the watermark claim completeness it cannot support.",
      "windows": "5-minute tumbling windows; trigger at watermark = window end for first emission, allowed lateness 10 minutes to cover mobile disorder, early firings only if dashboard needs speculative values. State retained per key-window until end+lateness.",
      "late-data": "Accumulating mode: late events within lateness re-emit refined totals; beyond lateness, side-output with drop metrics and alerting — billing-adjacent consumers see refinement, never silent loss.",
      "recovery": "Replayable log offsets (Kreps et al. 2011 substrate, labeled), barrier checkpoint snapshots of window state, restore replays from checkpointed offsets, sink writes idempotent/transactional. State budget: keys × windows retained (lateness/window + 1) × aggregate size, with TTL/compaction policy.",
    },
    sources: [DISTRIBUTED_SOURCES.dataflow, DISTRIBUTED_SOURCES.flinkState],
  },
  {
    promptId: "distributed-verification-plan",
    totalPoints: 100,
    criteria: [
      c("dvp-claims", "claims", 25, "Claims mapped to layers with uncovered residue named", "Strong: linearizability vs SI claims separated, each layer's non-coverage stated. Weak: one method proves everything."),
      c("dvp-history", "history", 30, "Elle workload encoding, faults, anomaly classes per claim", "Strong: unique append values, list-append/register workloads, G-single for SI and G2/linearizability checking distinguished, sound-but-incomplete contract. Weak: opaque overwrites, Jepsen report as methodology."),
      c("dvp-tla", "tla", 25, "TLA+ lab spec includes environment actions, invariants, fairness, bounds", "Strong: crash/timeout/loss actions, safety invariants vs liveness fairness, parameter bounds reported; labeled unjudged local lab. Weak: happy-path spec, unbounded 'verified'."),
      c("dvp-refinement", "refinement", 20, "Refinement scope decision with cost honesty", "Strong: proof reserved for core protocol invariant if at all, residual risk stated. Weak: full refinement promised cheaply."),
    ],
    modelAnswer: {
      "claims": "Linearizable single-key ops: history checking + model checking of the replication protocol. SI multi-key: Elle G-single detection. Liveness/availability: fault-injection observation only, bounded claims. Nothing here proves the deployed binary correct in general.",
      "history": "Elle-style list-append and read/write-register workloads with unique values so ww/wr/rw dependencies are inferable; partitions, crashes, clock skew injected; anomaly classes mapped to claims (G-single refutes SI, G2 refutes serializability, register histories checked for linearizability). Sound but incomplete: passing is bounded evidence. Elle (PVLDB 2021) is the methodology citation; Jepsen reports are case material.",
      "tla": "Unjudged local lab: specify replica state, messages, ballots/views; actions include crash, timeout, message loss/reordering; invariants: at most one chosen value, committed prefix preserved; fairness for liveness; check bounded parameters (e.g. 3 replicas, bounded ballots/values) and report bounds with any claim.",
      "refinement": "IronFleet-style refinement only if the core protocol is small and the assurance requirement justifies proof-engineering cost; otherwise residual risk is carried by history checking + model checking + deterministic simulation, stated plainly.",
    },
    sources: [DISTRIBUTED_SOURCES.elle, DISTRIBUTED_SOURCES.awsFormal, DISTRIBUTED_SOURCES.ironfleet],
  },
]
