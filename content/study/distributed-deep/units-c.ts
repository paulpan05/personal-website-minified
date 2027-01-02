import type { Flashcard, QuizQuestion, StudyUnit } from '@/lib/study/types'
import {
  DISTRIBUTED_SOURCES,
  b,
  card,
  quiz,
  synth,
  awsFormalRef,
  btreeRef,
  calvinRef,
  dataflowRef,
  elleRef,
  flinkStateRef,
  ironfleetRef,
  kafkaNetdbRef,
  lsmRef,
  millwheelRef,
  monkeyRef,
  percolatorRef,
  rumRef,
  specifyingSystemsRef,
} from './shared'

/**
 * Distributed Deep units D7-D10 (roadmap Module 6).
 *
 * Coverage map (claim -> assessment):
 *  D7 LSM vs B-trees, amplification, compaction, Bloom
 *    allocation, RUM frontier -> cards + quiz, exercise
 *    distributed-ex-lsm-engine, rubric
 *    distributed-storage-engine-choice. No LevelDB/RocksDB
 *    paper is cited: none peer-reviewed exists (roadmap caveat).
 *  D8 Percolator SI/2PC vs Calvin deterministic ordering ->
 *    cards + quiz, exercise distributed-ex-percolator-txn,
 *    rubric distributed-transaction-comparison.
 *  D9 event time, watermarks, triggers, exactly-once state,
 *    barrier snapshots -> cards + quiz, exercise
 *    distributed-ex-stream-windows, rubric
 *    distributed-stream-design. Kreps et al. 2011 labeled as
 *    predating modern Kafka.
 *  D10 history checking, Elle isolation-anomaly inference,
 *    TLA+ model checking, refinement -> cards + quiz, exercise
 *    distributed-ex-elle-checker, rubric
 *    distributed-verification-plan (TLA+ lab unjudged).
 *    Individual Jepsen reports are case material; Elle is the
 *    vetted methodology source.
 */

const U7 = "storage-engines-lsm-btrees"
const U8 = "distributed-transactions"
const U9 = "stream-processing-semantics-state"
const U10 = "testing-verifying-distributed-systems"

export const UNITS_C: StudyUnit[] = [
  {
    id: U7,
    title: "Storage engines: LSM vs B-trees (D7)",
    module: "Data systems",
    reading: "Bayer & McCreight, Acta Informatica 1972 (B-trees); O'Neil et al., Acta Informatica 1996 (LSM-tree); Athanassoulis et al., EDBT 2016 (RUM conjecture); Dayan, Athanassoulis & Idreos, Monkey, SIGMOD 2017 (Bloom allocation). Honesty label: no peer-reviewed LevelDB/RocksDB design paper exists, so none is cited; engine-specific claims are labeled synthesis over the assigned papers.",
    hours: 9,
    normalWeek: 11,
    accelerated: false,
    notes: [
      b("B-trees update in place: a point write rewrites the leaf page (plus WAL), reads follow one root-to-leaf path, and range scans are sequential in leaf order. Read amplification is low and predictable; write amplification comes from page granularity — small updates rewrite whole pages and split/merge maintenance.", btreeRef("whole paper; B-tree organization and maintenance")),
      b("LSM-trees buffer writes in a memtable, flush sorted runs, and merge runs in background compaction; reads probe memtable then runs newest-to-oldest, deletes are tombstones reclaimed at compaction. Writes are sequential and batched; the cost moves to read probes and compaction I/O.", lsmRef("whole paper; LSM components and merge process")),
      b("Three amplifications price every design: read amplification (physical reads per logical read), write/update amplification (physical writes per logical write, dominated by compaction or page rewrites), and space amplification (stored bytes per live byte, from obsolete versions and fragmentation). Report all three; optimizing one in isolation is how benchmarks lie.", rumRef("whole paper; R/U/M overhead definitions")),
      b("RUM conjecture: an access method that bounds two of read, update, and memory overhead forces a lower bound on the third. It is a conjecture with supporting analysis, not a proved theorem — cite it as a frontier heuristic, not an impossibility result like FLP/CAP.", rumRef("whole paper; conjecture statement and status")),
      b("Compaction policy is the LSM tuning knob: leveled compaction keeps runs non-overlapping per level (low read/space amplification, high write amplification); tiered/size-tiered keeps multiple overlapping runs (low write amplification, higher read/space amplification). The policy chooses which amplification to pay.", synth("Original synthesis for storage-engines-lsm-btrees: leveled vs tiered compaction as amplification choice over O'Neil et al. and RUM; no LevelDB/RocksDB paper cited (none peer-reviewed exists).")),
      b("Bloom filters convert most negative run probes into memory checks: at roughly 10 bits/key a filter has ~1% false positives, so a point lookup for an absent key usually probes zero runs. Filters do nothing for present keys in old runs or for range scans.", synth("Original synthesis for storage-engines-lsm-btrees: Bloom-filter role in LSM point lookups, standard analysis labeled synthesis.")),
      b("Monkey's result: uniform bits-per-key across LSM levels is suboptimal — allocate more Bloom bits to larger, deeper levels (where most keys live and false positives cost a run probe) and fewer to small upper levels, minimizing expected I/O for a fixed memory budget. Filter allocation is an optimization problem with a closed-form-ish answer, not a constant.", monkeyRef("whole paper; optimal Bloom allocation across levels")),
      b("WAL + memtable is the durability contract: a write is acknowledged after WAL append (fsync policy decides the loss window), memtable flush makes it a run, and recovery replays WAL past the last flush. Compaction must never be on the correctness path — it is reclamation and read optimization.", synth("Original synthesis for storage-engines-lsm-btrees: WAL/memtable durability over the LSM structure; labeled synthesis, no engine paper cited.")),
    ],
    tradeoffs: [
      b("LSM vs B-tree by workload: write-heavy, ingest-shaped, space-tolerant workloads favor LSM sequential writes; read-heavy point/range workloads with tight tail latency favor B-tree single-path reads. Mixed workloads price the amplifications at the actual read/write ratio, not at the vendor's.", rumRef("whole paper; frontier positioning by workload")),
      b("Compaction bandwidth vs foreground latency: aggressive compaction lowers read/space amplification but steals I/O and CPU from foreground traffic (compaction debt shows up as read stalls); lazy compaction protects foreground latency until runs accumulate and reads degrade. Rate-limiting compaction is choosing where the pain appears.", synth("Original trade-off synthesis for storage-engines-lsm-btrees: compaction scheduling over LSM structure.")),
      b("Memory budget split: Bloom bits vs block cache vs memtable size. Monkey optimizes the filter share; beyond that, cache hits help present-key reads and larger memtables batch writes better but lengthen recovery replay. One budget, three claimants.", monkeyRef("whole paper; memory allocation framing")),
    ],
    pitfalls: [
      b("Citing a LevelDB/RocksDB 'paper': no peer-reviewed design paper exists for either. Cite LSM/RUM/Monkey for principles and label engine-specific behavior as documentation/synthesis.", synth("Original honesty-label synthesis for storage-engines-lsm-btrees: roadmap caveat — no peer-reviewed LevelDB/RocksDB paper exists.")),
      b("Benchmarking write throughput without compaction steady state: a fresh LSM absorbs writes into memtables/runs; sustained throughput is set by compaction keeping up. Short benchmarks measure the buffer, not the engine.", synth("Original pitfall synthesis for storage-engines-lsm-btrees: compaction steady state.")),
      b("Forgetting tombstone/range-delete debt: delete-heavy workloads accumulate tombstones that every read must probe past until compaction reaches the oldest run; space amplification reports that ignore tombstones understate reality.", lsmRef("whole paper; deletions and merge reclamation")),
      b("Uniform Bloom allocation copied from a default: at scale, equal bits/key wastes memory on small levels while deep-level false positives dominate lookup I/O (Monkey).", monkeyRef("whole paper; non-uniform allocation")),
    ],
    sources: [DISTRIBUTED_SOURCES.btree, DISTRIBUTED_SOURCES.lsm, DISTRIBUTED_SOURCES.rum, DISTRIBUTED_SOURCES.monkey],
  },
  {
    id: U8,
    title: "Distributed transactions (D8)",
    module: "Data systems",
    reading: "Peng & Dabek, Percolator, OSDI 2010 (snapshot isolation + 2PC over Bigtable); Thomson et al., Calvin, SIGMOD 2012 (deterministic ordering). Assumes D5 models; Spanner/TrueTime is a System Design prerequisite and appears only as a comparison point in practice.",
    hours: 8,
    normalWeek: 13,
    accelerated: false,
    notes: [
      b("Percolator layers distributed transactions on a versioned row store: each transaction reads a snapshot at its start timestamp (from a timestamp oracle), buffers writes, then commits by two-phase commit — prewrite locks on all write keys (checking no newer committed version: first-committer-wins), then a commit timestamp and lock release via the primary lock row.", percolatorRef("whole paper; transaction protocol: snapshot reads, prewrite, commit")),
      b("Snapshot isolation (SI) is Percolator's guarantee: reads see a consistent snapshot as of start timestamp, write-write conflicts abort, but write skew is allowed — two transactions can read overlapping state, write disjoint keys, and jointly break an invariant. SI is not serializability, and the paper says so.", percolatorRef("whole paper; snapshot isolation semantics and write skew")),
      b("Locks are data, not a lock manager: Percolator stores lock/write metadata in columns of the same store, with a designated primary lock whose state decides commit/abort for recovery. A crashed client's locks are cleaned up by later transactions checking the primary — no central coordinator to fail, at the cost of lock-cleanup work on the read path.", percolatorRef("whole paper; lock columns, primary lock, cleanup")),
      b("Notifications/observers are Percolator's incremental-processing mechanism: observers run when watched columns change, in their own transactions. They organize computation but do not maintain invariants atomically — the observer transaction is separate from the write that triggered it.", percolatorRef("whole paper; observers and notifications")),
      b("Calvin inverts the design: a sequencer assigns every transaction a position in a single deterministic order before execution; replicas execute the same order with deterministic locking (read/write sets declared up front), so no 2PC, no deadlock detection, and replicas cannot diverge. Ordering first, execution second.", calvinRef("whole paper; deterministic ordering architecture")),
      b("Deterministic execution buys Calvin cheap replication and recovery (replay the sequenced log) but requires knowing read/write sets before execution — interactive transactions that discover their accesses mid-flight need recon/prediction or fall back to slower paths. The workload shape decides whether Calvin's assumption is free or fatal.", calvinRef("whole paper; read/write set requirement and recon")),
      b("The contrast is where coordination sits: Percolator coordinates at commit (locks, conflict checks, oracle timestamps) and allows flexible interactive access; Calvin coordinates at sequencing (total order up front) and makes execution coordination-free. Both are answers to D1: safety without timing assumptions, liveness from the oracle/sequencer being reachable.", synth("Original synthesis for distributed-transactions: coordination-point contrast across the two assigned papers.")),
      b("Timestamp oracle / sequencer is the scalability and availability fulcrum in both designs: batched timestamp allocation amortizes it in Percolator; Calvin's sequencer is replicated and batches inputs into epochs. Either way, a single logical ordering service must be engineered like one.", percolatorRef("whole paper; timestamp oracle design")),
    ],
    tradeoffs: [
      b("SI vs serializable: SI (Percolator) allows write skew but reads never block and conflicts are only write-write; serializable execution (Calvin's deterministic order, or SSI-style validation) forbids write skew at coordination or abort cost. Choose by whether invariants span disjoint write sets.", percolatorRef("whole paper; SI anomaly scope")),
      b("Interactive flexibility vs deterministic efficiency: Percolator-style transactions discover accesses as they run (natural for observer pipelines); Calvin-style need declared sets but eliminate commit coordination and make replicas trivially consistent. Prediction/recon bridges the gap imperfectly.", calvinRef("whole paper; declared sets vs interactive access")),
      b("Lock-in-data vs lock manager: storing locks in the data plane removes a coordinator bottleneck/failure point but pushes cleanup and contention into reads; a central manager simplifies recovery reasoning and concentrates load. Percolator's primary-lock trick is the data-plane answer.", percolatorRef("whole paper; lock storage design")),
    ],
    pitfalls: [
      b("Calling snapshot isolation 'ACID serializable': write skew breaks invariants SI permits. If the invariant spans two rows written by different transactions, SI alone does not protect it.", percolatorRef("whole paper; SI vs serializability")),
      b("Ignoring lock cleanup latency: a crashed transaction's locks block/conflict later transactions until primary-lock state is checked and cleaned; timeouts on lock age are part of the protocol, not an operational afterthought.", percolatorRef("whole paper; lock cleanup and timeouts")),
      b("Assuming Calvin fits interactive OLTP unchanged: unknown read/write sets force recon passes or aborts; the deterministic win evaporates if most transactions cannot declare accesses up front.", calvinRef("whole paper; recon and its limits")),
      b("Treating the timestamp oracle/sequencer as free: every transaction touches it; unbatched allocation or a single unreplicated sequencer caps throughput and availability for the whole system.", synth("Original pitfall synthesis for distributed-transactions: ordering-service bottleneck in both designs.")),
    ],
    sources: [DISTRIBUTED_SOURCES.percolator, DISTRIBUTED_SOURCES.calvin],
  },
  {
    id: U9,
    title: "Stream-processing semantics and state (D9)",
    module: "Data systems",
    reading: "Kreps, Narkhede & Rao, NetDB 2011 (Kafka log; predates modern Kafka, labeled — replication/transactions are not in this paper); Akidau et al., MillWheel, PVLDB 2013; Akidau et al., The Dataflow Model, PVLDB 2015; Carbone et al., State Management in Apache Flink, PVLDB 2017. Assumes D4 time/causality.",
    hours: 9,
    normalWeek: 15,
    accelerated: false,
    notes: [
      b("The log is the stream substrate: Kreps et al.'s partitioned append-only log with consumer-owned offsets makes consumption replayable — a consumer can re-read from any retained offset, which is what makes exactly-once state recovery and reprocessing possible at all. (2011 paper: no replication or transactions; do not cite it for modern Kafka guarantees.)", kafkaNetdbRef("whole paper; partitioned log and offsets (predates modern Kafka, labeled)")),
      b("Event time vs processing time: event time is when the event happened (in the data), processing time is when the system sees it. Correct windowed results over out-of-order data require event-time semantics; processing-time windows answer a different, arrival-dependent question.", dataflowRef("whole paper; event time vs processing time")),
      b("A watermark is a completeness claim: 'event time has progressed to T; expect no more events with timestamp ≤ T' (modulo allowed lateness). Watermarks drive window triggering and state cleanup; an over-advanced watermark drops late data, an under-advanced one delays results and grows state.", dataflowRef("whole paper; watermarks")),
      b("The Dataflow model separates what (transformations), where in event time (windowing: tumbling/sliding/session), when results materialize (triggers: watermark, early/late firings), and how refinements relate (accumulation modes: accumulating, retracting, discarding). Most streaming bugs are conflating these four questions.", dataflowRef("whole paper; what/where/when/how framework")),
      b("Allowed lateness is the explicit correctness/latency dial: windows keep state until watermark passes window end + lateness; late events within the bound update results (re-emission/retraction per accumulation mode), later events are dropped or side-output. There is no setting that is both immediate and complete over unbounded lateness.", dataflowRef("whole paper; allowed lateness and triggers")),
      b("MillWheel's exactly-once state: persistent per-key state with checkpointing and deduplication of deliveries, so replays after failure do not double-apply. Exactly-once is a property of state updates + output commit together, not of message delivery alone — at-least-once delivery with idempotent/deduped state application is the mechanism.", millwheelRef("whole paper; exactly-once state and deduplication")),
      b("Flink barrier snapshots: checkpoint barriers flow through the dataflow graph; each operator snapshots its state when the barrier arrives (aligning inputs so the snapshot is a consistent cut, D4), giving a recoverable global state without stopping the stream. Restore replays sources from checkpointed offsets — the log substrate and the snapshot compose.", flinkStateRef("whole paper; barrier alignment and state backends")),
      b("State size is a first-class budget: windowed/keyed state grows with key cardinality × window retention × lateness; state TTL, incremental checkpointing, and late-data policy are capacity decisions. Unbounded state is the streaming equivalent of an unbounded queue.", flinkStateRef("whole paper; state management and checkpoint cost")),
    ],
    tradeoffs: [
      b("Latency vs completeness is set by watermark + lateness + trigger policy, not by hardware: early firings give speculative results that later firings refine (accumulating/retracting); waiting for completeness delays every result by the lateness bound. State which the consumer can tolerate.", dataflowRef("whole paper; triggers and accumulation modes")),
      b("Exactly-once scope: end-to-end exactly-once needs source replayability (log offsets), state checkpointing (barriers), and transactional/idempotent sinks. Claiming exactly-once from any one layer alone is the standard overclaim.", synth("Original synthesis for stream-processing-semantics-state: exactly-once composition across MillWheel/Flink/log substrate.")),
      b("Checkpoint interval trades recovery time against overhead: frequent barriers bound replay but cost state-snapshot I/O (incremental checkpoints soften this); rare barriers are cheap until a failure replays hours of log.", flinkStateRef("whole paper; checkpointing cost model")),
    ],
    pitfalls: [
      b("Citing Kreps et al. 2011 for Kafka replication, transactions, or exactly-once: the NetDB paper predates all of them. Cite it for the log/offset design and label the date.", kafkaNetdbRef("whole paper; scope of the 2011 design (labeled)")),
      b("Processing-time windows presented as event-time results: arrival-time aggregation silently changes answers under backpressure/replay. Name the time domain in every window definition.", dataflowRef("whole paper; time domains")),
      b("Watermark from a single fast partition: global watermark is the minimum over inputs; one idle partition stalls progress (needs idleness detection) and one racing partition must not advance the global claim.", synth("Original pitfall synthesis for stream-processing-semantics-state: watermark as minimum over inputs, from Dataflow/MillWheel semantics.")),
      b("Dropping late data silently: events past allowed lateness must be counted/side-output, or correctness loss is invisible. Late-drop metrics are part of the semantics.", dataflowRef("whole paper; late data handling")),
    ],
    sources: [DISTRIBUTED_SOURCES.kafkaNetdb, DISTRIBUTED_SOURCES.millwheel, DISTRIBUTED_SOURCES.dataflow, DISTRIBUTED_SOURCES.flinkState],
  },
  {
    id: U10,
    title: "Testing and verifying distributed systems (D10)",
    module: "Verification",
    reading: "Kingsbury & Alvaro, Elle, PVLDB 2021 (isolation-anomaly inference — the vetted methodology source; individual Jepsen reports are case material, not methodology); Newcombe et al., CACM 2015 (TLA+ at AWS); Lamport, Specifying Systems (2002), selected chapters; Hawblitzel et al., IronFleet, SOSP 2015 (refinement). Capstone: assumes D1–D9 vocabulary.",
    hours: 10,
    normalWeek: 17,
    accelerated: false,
    notes: [
      b("History checking turns consistency claims into falsifiable artifacts: record client-visible operations (invocations, responses, values), then check the history against the claimed model (D5). A violating history is a counterexample that needs no trust in the implementation's internals — black-box verification.", elleRef("whole paper; black-box history checking")),
      b("Elle infers an Adya-style dependency graph from observed histories: by encoding writes so reads reveal version history (list-append/read-write registers with unique values), it derives ww/wr/rw dependency edges and detects anomaly cycles — G0 (write cycles), G1a/G1b/G1c (aborted/intermediate/circular reads), G-single (one rw antidependency in the cycle: snapshot-isolation violation), G2 (any rw cycle: serializability violation) — in polynomial time, soundly (no false positives) though not completely.", elleRef("whole paper; dependency inference and anomaly classes")),
      b("Sound-but-incomplete is the honest checker contract: Elle reports only anomalies the history proves, but missing observations can hide real violations. Passing a checker run is evidence bounded by workload, fault injection, and history coverage — never a proof of the implementation.", elleRef("whole paper; soundness and incompleteness")),
      b("Workload design is methodology, not detail: unique values, read-your-writes probes, and append/read patterns are chosen so dependencies are inferable. A checker fed opaque overwrites cannot reconstruct version order and will under-report. (Individual Jepsen reports are case material applying this methodology; Elle is the citable method.)", elleRef("whole paper; workload encoding for inferability")),
      b("TLA+ model checking explores a specification's reachable states for invariant violations within bounded parameters: AWS's experience (Newcombe et al.) is that writing the spec finds design bugs — subtle protocol interactions — before code, and the model checker finds counterexamples humans miss. Bounded checking is not unbounded proof; parameter bounds are part of the claim.", awsFormalRef("whole paper; TLA+ use at AWS and bugs found")),
      b("Refinement closes the spec-to-code gap: IronFleet proves a distributed implementation refines a high-level specification (via an intermediate protocol spec and invariants), giving machine-checked safety for real code — at high proof-engineering cost, which is why it is selective, not default.", ironfleetRef("whole paper; refinement layers and proof cost")),
      b("Specifying Systems discipline: state the invariant, the next-state relation, and fairness assumptions separately; safety properties ('bad thing never happens') are checked as invariants, liveness ('good thing eventually happens') needs fairness. Most spec bugs are missing actions (crash, timeout, message loss) — the environment model is part of the spec.", specifyingSystemsRef("selected chapters: state machines, invariants, fairness")),
      b("The verification stack is layered by cost/coverage: history checking (black-box, finds real bugs, incomplete), model checking (design-level, bounded), refinement proof (code-level, expensive, complete for stated properties). A credible plan names which layer covers which claim and what remains uncovered.", synth("Original synthesis for testing-verifying-distributed-systems: layered verification across Elle/TLA+/IronFleet.")),
    ],
    tradeoffs: [
      b("Black-box checking vs white-box proof: history checking needs no cooperation from the implementation and catches integration/deployment bugs, but only for exercised histories; proof covers all executions of a model that may not match the deployed system. They answer different questions.", elleRef("whole paper; black-box stance vs verification")),
      b("Model-checking bounds trade state explosion against confidence: small parameters (3 nodes, bounded messages) find most design bugs cheaply; larger bounds explode. Report bounds with every 'verified' claim.", awsFormalRef("whole paper; bounded checking in practice")),
      b("Fault injection breadth vs reproducibility: aggressive partitions/clock skew/crashes find more anomalies but make counterexamples harder to replay; deterministic simulation with fixed seeds trades realism for debuggability. A serious harness has both modes.", synth("Original trade-off synthesis for testing-verifying-distributed-systems: fault injection vs deterministic replay.")),
    ],
    pitfalls: [
      b("Citing a Jepsen report as methodology: individual reports are case studies of specific systems/versions. The citable method is Elle (PVLDB 2021) plus the history-checking discipline; version-pin any case claim.", elleRef("whole paper; methodology vs case reports (roadmap caveat)")),
      b("'Passed Jepsen/model checking' stated as 'correct': bounded, incomplete methods give bounded evidence. State workload, faults, bounds, and duration with the claim.", synth("Original pitfall synthesis for testing-verifying-distributed-systems: bounded-evidence claims.")),
      b("Specifying only the happy path in TLA+: without crash/timeout/loss actions the checker verifies a system that does not exist. Environment actions are first-class spec content.", specifyingSystemsRef("selected chapters: modeling the environment")),
      b("Checking isolation with a workload that cannot reveal dependencies (blind overwrites, no unique values): the checker under-reports by construction. Encode writes for inferability, per Elle.", elleRef("whole paper; workload encoding")),
    ],
    sources: [DISTRIBUTED_SOURCES.elle, DISTRIBUTED_SOURCES.awsFormal, DISTRIBUTED_SOURCES.specifyingSystems, DISTRIBUTED_SOURCES.ironfleet],
  },
]

export const CARDS_C: Flashcard[] = [
  card(U7, "btree-vs-lsm", "B-tree vs LSM write path in one contrast?", "B-tree: in-place leaf-page rewrite (+WAL), one-path reads. LSM: memtable → sorted runs → background compaction; sequential batched writes, multi-run read probes.", lsmRef("whole paper; LSM structure")),
  card(U7, "amplifications", "Name the three amplifications and what drives each in an LSM.", "Read (runs probed per lookup), write (compaction rewrites per logical write), space (obsolete versions/tombstones per live byte). Compaction policy trades among them.", rumRef("whole paper; R/U/M definitions")),
  card(U7, "rum-status", "What is the RUM conjecture's epistemic status?", "A conjecture with supporting analysis: bounding two of read/update/memory overhead forces a lower bound on the third. A frontier heuristic, not a proved impossibility like FLP/CAP.", rumRef("whole paper; conjecture status")),
  card(U7, "leveled-tiered", "Leveled vs tiered compaction: which amplification does each pay?", "Leveled: low read/space amplification, high write amplification. Tiered: low write amplification, higher read/space amplification from overlapping runs.", synth("Original card synthesis for storage-engines-lsm-btrees: compaction policy contrast.")),
  card(U7, "bloom-role", "What do Bloom filters do and not do in an LSM?", "They skip most negative run probes (~1% false positives at ~10 bits/key). They do not help present keys in old runs or range scans.", synth("Original card synthesis for storage-engines-lsm-btrees: Bloom filter role.")),
  card(U7, "monkey", "Monkey's allocation result?", "Uniform Bloom bits/key is suboptimal: give more bits to larger/deeper levels, fewer to small upper levels, minimizing expected lookup I/O for a fixed memory budget.", monkeyRef("whole paper; optimal allocation")),
  card(U7, "no-leveldb-paper", "What is the LevelDB/RocksDB citation rule in this unit?", "No peer-reviewed design paper exists for either, so none is cited. Principles cite LSM/RUM/Monkey; engine behavior is labeled synthesis/documentation.", synth("Original honesty-label card for storage-engines-lsm-btrees: roadmap caveat.")),
  card(U8, "percolator-commit", "Percolator commit protocol in outline?", "Read snapshot at start timestamp; prewrite locks on write keys with first-committer-wins check; commit timestamp from oracle; primary lock decides outcome for recovery/cleanup.", percolatorRef("whole paper; transaction protocol")),
  card(U8, "si-write-skew", "What anomaly does snapshot isolation permit?", "Write skew: concurrent transactions read overlapping state, write disjoint keys, jointly break an invariant. SI forbids write-write conflicts, not write skew; SI ≠ serializability.", percolatorRef("whole paper; SI semantics")),
  card(U8, "primary-lock", "Why does Percolator designate a primary lock?", "Its state is the commit/abort decision record: later transactions encountering secondary locks check the primary to decide cleanup vs roll-forward, without a central coordinator.", percolatorRef("whole paper; primary lock")),
  card(U8, "calvin-order", "Calvin's core inversion vs Percolator?", "Order first: a sequencer totally orders transactions before execution; deterministic execution with declared read/write sets needs no 2PC or deadlock detection. Percolator coordinates at commit instead.", calvinRef("whole paper; deterministic ordering")),
  card(U8, "calvin-cost", "What must Calvin transactions declare, and what if they cannot?", "Read/write sets up front. Unknown accesses need recon/prediction or slower fallback; interactive discovery is Percolator's home ground.", calvinRef("whole paper; declared sets and recon")),
  card(U9, "log-substrate", "Why does the partitioned log enable replayable stream processing?", "Append-only partitions with consumer-owned offsets: consumers can re-read retained data from any offset, so state can be rebuilt/replayed after failure. (Kreps 2011: log design only, labeled.)", kafkaNetdbRef("whole paper; log and offsets (labeled)")),
  card(U9, "watermark", "Define a watermark and its failure modes.", "A completeness claim: no more events ≤ T expected. Too advanced: late data dropped. Too conservative: delayed results, growing state.", dataflowRef("whole paper; watermarks")),
  card(U9, "dataflow-four", "Dataflow model's four questions?", "What (transformations), where in event time (windowing), when results materialize (triggers), how refinements relate (accumulation modes).", dataflowRef("whole paper; framework")),
  card(U9, "allowed-lateness", "Allowed lateness trades what against what?", "Correctness/completeness vs latency/state: state is kept until watermark passes window end + lateness; later events drop or side-output. No setting is immediate and complete over unbounded lateness.", dataflowRef("whole paper; allowed lateness")),
  card(U9, "exactly-once-state", "How is exactly-once state achieved (MillWheel/Flink)?", "At-least-once delivery + deduplicated/idempotent state application + checkpointed consistent-cut state (barrier snapshots) + replayable source offsets. No single layer suffices.", millwheelRef("whole paper; exactly-once state")),
  card(U9, "barrier", "What is a Flink checkpoint barrier snapshot?", "Barriers flow through the graph; operators snapshot state on barrier arrival with input alignment, yielding a consistent-cut global state without stopping the stream; restore replays from checkpointed offsets.", flinkStateRef("whole paper; barrier snapshots")),
  card(U10, "elle-method", "How does Elle detect isolation anomalies?", "Encode writes so reads reveal version history; infer ww/wr/rw dependency graph from the client history; anomaly = forbidden dependency cycle (G0/G1/G-single/G2 classes). Sound, polynomial, incomplete.", elleRef("whole paper; dependency inference")),
  card(U10, "g-single-g2", "G-single vs G2 in Elle/Adya terms?", "G-single: dependency cycle with exactly one rw antidependency — violates snapshot isolation. G2: any cycle containing rw edges — violates serializability.", elleRef("whole paper; anomaly classes")),
  card(U10, "sound-incomplete", "Elle's checker contract: sound but incomplete means?", "Reported anomalies are proven by the history (no false positives), but unobserved dependencies can hide real violations. Passing is bounded evidence, not proof.", elleRef("whole paper; soundness/incompleteness")),
  card(U10, "tla-bounds", "What must accompany a TLA+ 'verified' claim?", "The parameter bounds checked (nodes, messages, values) and the environment actions modeled (crash/timeout/loss). Bounded checking finds design bugs; it is not unbounded proof.", awsFormalRef("whole paper; bounded checking")),
  card(U10, "refinement", "What does IronFleet-style refinement prove, at what cost?", "The implementation refines a high-level spec (machine-checked safety for real code), at high proof-engineering cost — selective, not default.", ironfleetRef("whole paper; refinement")),
  card(U10, "jepsen-citation", "Jepsen reports vs Elle: citation rule?", "Individual Jepsen reports are version-pinned case material; Elle (PVLDB 2021) is the vetted methodology source to cite for the method.", elleRef("whole paper; methodology (roadmap caveat)")),
]

export const QUIZ_C: QuizQuestion[] = [
  quiz(U7, "compaction-choice", "Read-heavy workload, tight point-lookup tail latency, write rate moderate. LSM compaction leaning?", ["Leveled, to keep few runs per point lookup", "Tiered, to cut rewrites and so speed lookups", "None, to keep every flushed run immutable", "Tiered with a larger memtable, to absorb reads"], 0, "Leveled compaction buys predictable few-probe reads and low space amplification, paying for them with write amplification from compaction rewrites. Tiered optimizes the write side this workload does not stress.", synth("Original quiz synthesis for storage-engines-lsm-btrees: compaction policy by workload.")),
  quiz(U7, "rum-claim", "A vendor claims an access method simultaneously minimizes read, update, and memory overhead. RUM-informed response?", ["Be skeptical and ask which overhead is being paid", "Reject it as formally disproven by the FLP result", "Accept it if Bloom filters cover every level on disk", "Accept it if the memory overhead is left unmeasured"], 0, "RUM conjectures that bounding two overheads forces a lower bound on the third. It frames the frontier; the honest move is measuring all three amplifications. It is a conjecture, so the claim is implausible, not formally refuted.", rumRef("whole paper; conjecture and status")),
  quiz(U7, "bloom-alloc", "Fixed Bloom memory budget across LSM levels with 100x more keys in the deepest level. Monkey-optimal allocation?", ["More bits per key in the larger, deeper levels", "The same number of bits per key at every level", "Every filter bit in the smallest, newest level", "No filters, with the memory given to the memtable"], 0, "False positives in deep levels dominate lookup I/O; Monkey shows non-uniform allocation toward larger levels minimizes expected I/O.", monkeyRef("whole paper; allocation")),
  quiz(U8, "write-skew", "Two doctors concurrently check 'at least one on call' (both on call), each goes off call writing only their own row. Both commit under SI. Result?", ["Write skew, leaving no doctor on call", "SI aborts one for a write-write conflict", "Both commit, in a serializable order", "They deadlock on each other's read locks"], 0, "Disjoint write sets, overlapping read sets: exactly the anomaly snapshot isolation allows and serializability forbids.", percolatorRef("whole paper; write skew")),
  quiz(U8, "calvin-fit", "Workload: interactive transactions discovering read/write sets mid-execution, unpredictable accesses. Calvin fit?", ["Poor, since Calvin needs read and write sets declared before execution", "Ideal, since determinism removes any need to know access sets", "Ideal, provided the sequencer is replicated so it can reorder mid-run", "Poor, since Calvin needs 3f+1 replicas to run interactive transactions"], 0, "Calvin's win assumes declared access sets. Interactive discovery forces reconnaissance, prediction, or aborts; Percolator-style commit-time coordination handles it natively.", calvinRef("whole paper; declared sets")),
  quiz(U8, "lock-cleanup", "A Percolator client crashes after prewriting locks, before commit. Later transactions touching those keys…", ["Check the primary lock to roll forward or clean up", "Block until the crashed client restarts and releases them", "Delete the stale locks at once, without consulting the primary", "Read the prewritten values as if the transaction had committed"], 0, "Locks are data with a primary decision record; cleanup is protocol work on later transactions, bounded by lock timeouts.", percolatorRef("whole paper; lock cleanup")),
  quiz(U9, "late-event", "Window [10:00,10:05), allowed lateness 2m, watermark at 10:08. An event timestamped 10:04 arrives. Outcome?", ["Dropped or side-output, and counted", "Added to the window, which re-emits", "Admitted after the watermark rewinds", "Held for a window extended to 10:10"], 0, "State is kept until watermark > end+lateness (10:07 here). Past that, late events are dropped or side-output with metrics, never silently lost.", dataflowRef("whole paper; allowed lateness")),
  quiz(U9, "kafka-cite", "Citing Kreps et al. NetDB 2011 as evidence for Kafka transactions/exactly-once is…", ["Invalid, since the paper predates transactions", "Valid, since the paper defines transactions in §3", "Valid, provided the doc pins the Kafka version used", "Invalid, since the paper does not treat Kafka as a log"], 0, "The NetDB paper describes the original partitioned log with consumer offsets and predates replication; cite it for log and offset design, labeled. Modern guarantees came later and need other sources.", kafkaNetdbRef("whole paper; scope (labeled)")),
  quiz(U9, "exactly-once-claim", "A pipeline claims exactly-once because the broker delivers at-least-once and the sink is a database. Missing pieces?", ["Replayable offsets, checkpointed state, and an atomic or idempotent sink", "Nothing, since a database sink turns redelivered records into single writes", "A larger allowed lateness, so that redelivered records still land in their window", "Processing-time windows, so each record is counted in the order it is delivered"], 0, "Exactly-once is a composition: replayable source, consistent-cut state snapshots, dedup/idempotent application, and atomic sink commit. Delivery alone proves nothing.", synth("Original quiz synthesis for stream-processing-semantics-state: exactly-once composition.")),
  quiz(U10, "elle-cycle", "Elle infers a dependency cycle containing exactly one rw antidependency edge (rest ww/wr). Classification and violated claim?", ["G-single, violating snapshot isolation", "G0, violating only read uncommitted", "G1c, violating only read committed", "No anomaly, since rw edges are benign"], 0, "One rw edge in the cycle is G-single, the SI-violating class; any rw cycle (G2) violates serializability, so that is violated too.", elleRef("whole paper; anomaly classes")),
  quiz(U10, "checker-pass", "A database passes an Elle-checked Jepsen run (one workload, 10 minutes, partitions injected). Strongest honest claim?", ["No anomaly was observed in that history under those faults", "The database is serializable for every workload of this shape", "The database stays correct under partitions of any duration", "Elle has proved the isolation level that the vendor advertises"], 0, "Elle is sound but incomplete and history-bounded. Passing is evidence with stated workload, faults, duration, and version, not proof.", elleRef("whole paper; soundness/incompleteness")),
  quiz(U10, "tla-spec", "A TLA+ spec of a consensus protocol has no crash or message-loss actions and checks clean. The verification gap is…", ["The environment model is missing the very faults the protocol exists to survive", "The model bounds are too large for the checker to have explored them", "The spec lacks fairness, which safety checking needs to reach all states", "The safety invariants should have been written as liveness properties"], 0, "Specifying Systems discipline: environment actions (crash/timeout/loss) are first-class spec content; omitting them verifies the wrong system.", specifyingSystemsRef("selected chapters: environment modeling")),
]
