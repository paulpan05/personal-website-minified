import type { Flashcard, QuizQuestion, StudyUnit } from '@/lib/study/types'
import {
  DISTRIBUTED_SOURCES,
  b,
  card,
  quiz,
  synth,
  dlsRef,
  epaxosRef,
  epaxosStarRef,
  flpRef,
  gilbertLynchRef,
  hotstuffRef,
  paxosModeratelyComplexRef,
  paxosSimpleRef,
  pbftRef,
  vrRevisitedRef,
} from './shared'

/**
 * Distributed Deep units D1-D3 (roadmap Module 6). Advanced:
 * System Design (or equivalent interview-level distributed
 * systems) is a prerequisite; CAP slogans, quorum basics, Raft,
 * Dynamo, Spanner/TrueTime, Bigtable, GFS, and tail latency are
 * not re-taught (non-overlap rule). Counts are coverage-derived:
 * every assessable claim in notes/tradeoffs/pitfalls maps to a
 * card, a quiz item, or the unit's practice; no quotas.
 *
 * Coverage map (claim -> assessment):
 *  D1 models/FLP/partial synchrony/CAP-as-theorem -> cards +
 *    quiz, rubric distributed-classify-claims.
 *  D2 Paxos invariants/Multi-Paxos/reconfiguration, VR recovery,
 *    EPaxos dependency graphs + 2025 correctness caveat -> cards
 *    + quiz, exercise distributed-ex-paxos-simulation, rubric
 *    distributed-consensus-comparison.
 *  D3 3f+1, PBFT phases/view change, HotStuff QCs -> cards +
 *    quiz, exercise distributed-ex-pbft-quorums, rubric
 *    distributed-bft-design.
 */

const U1 = "models-impossibility-results"
const U2 = "paxos-viewstamped-replication-epaxos"
const U3 = "byzantine-fault-tolerant-replication"

export const UNITS_A: StudyUnit[] = [
  {
    id: U1,
    title: "Models and impossibility results (D1)",
    module: "Foundations",
    reading: "Fischer, Lynch & Paterson, JACM 1985 (FLP); Dwork, Lynch & Stockmeyer, JACM 1988 (partial synchrony); Gilbert & Lynch, SIGACT News 2002 (CAP as a theorem). Advanced entry: assumes System Design complete — CAP slogans and quorum basics are prerequisites, not re-taught. Every claim in this unit is stated with its model: synchrony, failure type, and determinism are part of the claim.",
    hours: 6,
    normalWeek: 2,
    accelerated: true,
    notes: [
      b("A distributed-systems claim is meaningless without its model: timing (synchronous / partially synchronous / asynchronous), failures (crash / omission / Byzantine), and determinism (deterministic / randomized) are part of the theorem statement, not footnotes. Changing any one can flip an impossibility into a protocol.", synth("Original synthesis for models-impossibility-results: the model-first reading discipline the three assigned papers jointly impose; none states it in this form.")),
      b("FLP: in a fully asynchronous system with even one crash failure, no deterministic consensus protocol can guarantee termination — there is always an execution, constructible by delaying one message, in which the decision is postponed forever. Safety is not the problem; guaranteed liveness is.", flpRef("whole paper; bivalence argument")),
      b("FLP does not say consensus is impossible in practice. It says termination cannot be guaranteed in the pure async model, so every real protocol buys liveness with an extra assumption: timeouts that eventually hold (partial synchrony), randomization, or a failure detector.", flpRef("whole paper; model assumptions and discussion")),
      b("Partial synchrony (Dwork–Lynch–Stockmeyer) comes in two forms: bounds on message delay and process speed exist but are unknown, or they hold only after an unknown global stabilization time (GST). Consensus is solvable in both; before GST, safety must hold while liveness may stall.", dlsRef("whole paper; the two partial-synchrony models")),
      b("The safety/liveness split under partial synchrony is the design pattern behind Paxos-family protocols: safety is proved in the async model (no timing assumptions at all), and timing assumptions are used only to argue progress. A protocol whose safety needs a timeout is a different, weaker claim.", dlsRef("whole paper; safety vs liveness under partial synchrony")),
      b("CAP as Gilbert & Lynch prove it: a read/write register cannot be both linearizable (their formalization of consistency) and available — every request to a non-failing node gets a response — in an asynchronous network that can partition. The theorem is about that pair of formal properties, not about 'consistency' or 'availability' as slogans.", gilbertLynchRef("whole paper; formal definitions and impossibility proof")),
      b("CAP says nothing about latency, throughput, or behavior when there is no partition, and its availability is a worst-case guarantee (respond despite any partition), not an uptime percentage. Systems that 'choose AP' are usually relaxing linearizability or the response guarantee, which the theorem permits precisely.", gilbertLynchRef("whole paper; scope of the definitions")),
      b("Randomization escapes FLP because the adversary must fix the schedule without knowing coin outcomes: randomized consensus terminates with probability 1 in async systems with a minority of crashes. The impossibility is specifically about deterministic protocols.", synth("Original synthesis for models-impossibility-results: the determinism qualifier in FLP's statement and its standard randomized-consensus consequence.")),
      b("Failure detectors make the extra assumption explicit: an eventually-strong detector (eventually suspects every crashed process, and some correct process is never suspected) is the weakest oracle that solves consensus in async crash systems — the formal version of 'timeouts that eventually work.'", synth("Original synthesis for models-impossibility-results: failure-detector framing of the assumption FLP forces; labeled synthesis, no assigned source states it.")),
    ],
    tradeoffs: [
      b("Stronger timing assumptions buy simpler/faster protocols and weaker ones buy robustness: a lease-based design is fast exactly while clock bounds hold and unsafe when they break, while a quorum protocol stays safe under arbitrary delay and only stalls. Price the assumption, not just the protocol.", synth("Original design-judgment synthesis for models-impossibility-results, from the DLS safety/liveness split.")),
      b("Randomized termination trades a hard liveness guarantee for a probabilistic one with expected-rounds analysis; it removes the GST assumption but complicates reasoning about worst-case latency and adversarial scheduling.", synth("Original trade-off synthesis for models-impossibility-results: determinism qualifier of FLP.")),
      b("Relaxing linearizability (session/causal guarantees, D5) keeps availability under partition; relaxing availability (quorum writes that block in a minority partition) keeps linearizability. CAP's content is that this is a forced choice, not an engineering oversight.", gilbertLynchRef("whole paper; the forced choice and its relaxations")),
    ],
    pitfalls: [
      b("Citing FLP against a real system: FLP forbids guaranteed termination in pure asynchrony, not consensus with timeouts, randomization, or partial synchrony. If a claim does not name its model, it is not yet a claim.", flpRef("whole paper; model assumptions")),
      b("Reading CAP as 'pick two of three': partitions are not optional in an async network, and the real choice is which formal property — linearizability or worst-case availability — to relax when one occurs.", gilbertLynchRef("whole paper; definitions vs slogan")),
      b("Proving safety under a timeout and calling it async-safe: if correctness needs messages to arrive within a bound, a long GC pause or partition is a safety violation, not a liveness stall. Check which property each assumption carries.", dlsRef("whole paper; safety must not depend on timing bounds")),
      b("Confusing crash with Byzantine tolerance budgets: 2f+1 replicas for f crashes and 3f+1 for f Byzantine faults (D3) come from different quorum-intersection arguments; importing one number into the other model under-provisions by f replicas.", synth("Original pitfall synthesis for models-impossibility-results: failure-model confusion across D1/D3.")),
    ],
    sources: [DISTRIBUTED_SOURCES.flp, DISTRIBUTED_SOURCES.dls, DISTRIBUTED_SOURCES.gilbertLynch],
  },
  {
    id: U2,
    title: "Paxos, Viewstamped Replication, EPaxos (D2)",
    module: "Coordination",
    reading: "Lamport, Paxos Made Simple (SIGACT News 2001); van Renesse & Altinbuken, Paxos Made Moderately Complex (ACM Computing Surveys 2015); Liskov & Cowling, Viewstamped Replication Revisited (MIT-CSAIL-TR-2012-021, technical report, labeled); Moraru, Andersen & Kaminsky, EPaxos (SOSP 2013) read together with Ryabinin, Gotsman & Sutra, OPODIS 2025 — the 2025 correctness caveat is part of the assignment, not optional. Raft and quorum basics are System Design prerequisites.",
    hours: 10,
    normalWeek: 4,
    accelerated: true,
    notes: [
      b("Single-decree Paxos safety rests on one invariant: a proposer that wins a prepare quorum must adopt the value of the highest-ballot accepted proposal it sees, if any. Quorum intersection guarantees it sees any value that could already be chosen, so two different values can never both be chosen.", paxosSimpleRef("whole paper; proposer/acceptor rules and the safety argument")),
      b("Ballots (proposal numbers) are totally ordered and unique per proposer; an acceptor promises not to accept lower ballots after answering a prepare. A higher ballot can always preempt — which is why competing proposers can livelock (dueling proposers) and liveness needs a stable leader, not more ballots.", paxosSimpleRef("whole paper; proposal numbers and liveness caveat")),
      b("Multi-Paxos is an optimization, not a new protocol: a stable leader runs phase 1 once for a range of log slots, then each command needs only phase 2 (accept) — one round trip in the common case. Leader change re-runs phase 1 to learn what the previous leader may have chosen.", paxosModeratelyComplexRef("whole survey; Multi-Paxos and leader election")),
      b("Reconfiguration is where Paxos implementations break: changing the acceptor set must preserve quorum intersection between old and new configurations, e.g. by joint consensus (decisions need majorities of both) or by deciding the new configuration in the log itself. A config change that lets disjoint quorums decide is a safety bug, not an availability feature.", paxosModeratelyComplexRef("whole survey; reconfiguration")),
      b("Viewstamped Replication reaches the same safety point from the primary-backup side: views number successive primaries, the primary orders requests in its view, a request commits when f+1 of 2f+1 replicas hold it, and a view change must carry forward every committed request — the new primary is chosen from a quorum that intersects any commit quorum.", vrRevisitedRef("§§3–4, protocol overview and normal-case/view-change protocols (technical report, labeled)")),
      b("VR recovery is explicit: a crashed replica rejoins by learning the current view and log from a quorum before serving, and its status (normal / view-change / recovering) gates what it may answer. Answering from stale state during recovery is the classic VR/Paxos implementation bug.", vrRevisitedRef("§4, recovery protocol (technical report, labeled)")),
      b("EPaxos removes the distinguished leader: any replica can coordinate a command, replicas agree on a dependency graph (which concurrent commands interfere) rather than a single log order, and execution follows a deterministic topological order of strongly connected components. Non-interfering commands commit in one round trip in the fast path when a fast quorum agrees on dependencies.", epaxosRef("whole paper; dependency graphs and fast path — read with the 2025 caveat below")),
      b("Correctness caveat (2025): the original EPaxos protocol as published in 2013 is complex, ambiguously specified, and contains nontrivial bugs in failure recovery — replicas can disagree on dependencies after ballot changes. Ryabinin, Gotsman & Sutra (OPODIS 2025) present EPaxos*, a simpler variant with a rigorously proved recovery algorithm. Teach EPaxos as a design idea plus a cautionary tale; do not implement the 2013 recovery path as written.", epaxosStarRef("whole paper; bugs in original EPaxos and the EPaxos* recovery proof")),
      b("Fast quorums trade replica count for latency: EPaxos-style fast paths need larger quorums (classically n−1 for the original fast path at n=2f+1) so that any two fast quorums intersect in a majority that can be reconstructed during recovery. The 2025 generalization characterizes the optimal n for given crash threshold f and fast-path failure threshold e.", epaxosStarRef("whole paper; quorum sizing and optimal thresholds")),
      b("All three protocols are safe in pure asynchrony and live only under partial synchrony with a stable leader/coordinator (D1): dueling proposers, repeated view changes, and recovery contention stall progress without violating safety.", synth("Original synthesis for paxos-viewstamped-replication-epaxos: the shared D1 model across the three assigned protocols.")),
    ],
    tradeoffs: [
      b("Leader-based (Multi-Paxos/VR) vs leaderless (EPaxos): a stable leader gives one-round-trip commits and simple ordering but concentrates load and makes leader placement the latency decision; leaderless coordination spreads load and suits geo-replication with commuting commands, at the cost of dependency tracking, recovery complexity, and larger fast quorums.", epaxosRef("whole paper; motivation vs leader-based replication — with 2025 caveat")),
      b("Log order vs dependency graph: a single total order is simple to execute and reason about but serializes even independent commands; dependency graphs expose parallelism only when commands genuinely commute — write-heavy workloads on hot keys degenerate to the same serialization with more machinery.", epaxosStarRef("whole paper; when fast-path execution applies")),
      b("Reconfiguration mechanisms trade availability during membership change against implementation risk: joint consensus keeps serving throughout but doubles quorum logic; stop-the-world config swaps are simpler and briefly unavailable. Either is defensible; disjoint quorums are not.", paxosModeratelyComplexRef("whole survey; reconfiguration trade-offs")),
    ],
    pitfalls: [
      b("Implementing single-decree Paxos per slot with independent ballots and no leader: correct but livelock-prone and slow; the leader/phase-1 amortization is the protocol, not an optimization to skip.", paxosModeratelyComplexRef("whole survey; why Multi-Paxos needs a stable leader")),
      b("Forgetting that acceptors must persist promises/accepted values before replying: a crash-recovered acceptor that forgets a promise can help choose a second value. Paxos safety assumes stable storage (or VR-style quorum recovery that never lets a stale replica answer).", paxosSimpleRef("whole paper; acceptor state assumptions")),
      b("Citing EPaxos (2013) as a proved protocol: its recovery path has published bugs. Any design or implementation claim must reference the corrected EPaxos* (OPODIS 2025) or carry the caveat explicitly.", epaxosStarRef("whole paper; original-protocol bugs")),
      b("Treating client retries as new commands: without client request ids and a reply cache, a retried operation executes twice after a leader change. Exactly-once client semantics are part of the replication protocol, in VR explicitly via the client table.", vrRevisitedRef("§4, client table and duplicate suppression (technical report, labeled)")),
    ],
    sources: [DISTRIBUTED_SOURCES.paxosSimple, DISTRIBUTED_SOURCES.paxosModeratelyComplex, DISTRIBUTED_SOURCES.vrRevisited, DISTRIBUTED_SOURCES.epaxos, DISTRIBUTED_SOURCES.epaxosStar],
  },
  {
    id: U3,
    title: "Byzantine fault-tolerant replication (D3)",
    module: "Coordination",
    reading: "Castro & Liskov, Practical Byzantine Fault Tolerance (OSDI 1999); Yin et al., HotStuff (PODC 2019). Assumes D1 models and D2 quorum reasoning; the unit derives why Byzantine tolerance costs 3f+1 and what quorum certificates buy.",
    hours: 7,
    normalWeek: 5,
    accelerated: false,
    notes: [
      b("Why 3f+1: a quorum must be reachable without waiting for f silent replicas (quorum ≤ n−f), and two quorums must intersect in at least one honest replica even if f members of the intersection are Byzantine (intersection > f). Together: n ≥ 3f+1, quorum 2f+1. With 2f+1 replicas a Byzantine intersection can equivocate both sides.", pbftRef("whole paper; system model and quorum sizing")),
      b("PBFT's three phases separate ordering from commitment: pre-prepare (primary assigns a sequence number in a view), prepare (replicas attest they saw the same assignment — prepared means 2f+1 matching), commit (replicas attest the request is prepared — committed-local at 2f+1 commits). A client accepts a result after f+1 matching replies, guaranteeing at least one honest replica executed it.", pbftRef("whole paper; normal-case three-phase protocol")),
      b("Equivocation is the Byzantine move crash protocols never face: a faulty primary can assign the same sequence number to different requests for different backups. The prepare phase exists to detect and contain it — two conflicting requests cannot both collect 2f+1 prepares in the same view.", pbftRef("whole paper; equivocating primary and prepare phase")),
      b("View change is PBFT's safety-critical path: backups that suspect the primary broadcast view-change messages carrying their prepared certificates; the new primary must re-propose every request that could have committed, which the quorum intersection of view-change messages guarantees it learns. Skipping prepared-but-uncommitted requests is the classic safety bug.", pbftRef("whole paper; view-change protocol")),
      b("PBFT safety holds in full asynchrony; liveness needs partial synchrony (timeouts eventually long enough for a correct primary's view to complete). Authentication is assumed — replicas cannot forge each other's messages — so BFT is about arbitrary behavior by identified replicas, not Sybil resistance.", pbftRef("whole paper; assumptions: asynchrony, authentication, partial synchrony for liveness")),
      b("HotStuff replaces PBFT's all-to-all phases with a leader-collected quorum certificate (QC): replicas vote to the leader, the leader aggregates 2f+1 votes into a threshold-signed QC and broadcasts it — linear authenticator complexity per phase instead of quadratic. Chained HotStuff pipelines phases across consecutive proposals.", hotstuffRef("whole paper; quorum certificates and linear communication")),
      b("HotStuff's safety argument is QC-based: a block is committed when a QC for a descendant certifies a chain (the three-chain commit rule in the chained version), and view change carries the highest QC so a new leader cannot orphan a committed block. The lock is on certified branches, not on local votes.", hotstuffRef("whole paper; commit rule and view change with highest QC")),
      b("Responsiveness is HotStuff's liveness refinement: a correct leader can drive progress at actual network speed once messages arrive, without waiting for a known delay bound Δ — the protocol reacts to quorum arrival, not to timers, in the synchronous period.", hotstuffRef("whole paper; optimistic responsiveness")),
    ],
    tradeoffs: [
      b("BFT vs crash tolerance is a trust decision priced in replicas and messages: 3f+1 vs 2f+1, signature verification on the path, and view-change complexity. Inside one administrative domain with authenticated, non-adversarial replicas, crash tolerance plus auditing is usually the honest engineering choice; BFT earns its cost across trust boundaries.", synth("Original design-judgment synthesis for byzantine-fault-tolerant-replication, from PBFT/HotStuff cost structure.")),
      b("All-to-all (PBFT) vs leader-collected QCs (HotStuff): quadratic messages remove the leader bottleneck and single point of censorship per phase; linear QCs scale to large validator sets but concentrate bandwidth and proposal power in the leader, making leader rotation and censorship resistance separate design problems.", hotstuffRef("whole paper; linearity vs PBFT communication pattern")),
      b("Larger f buys tolerance at steep cost: replica count, quorum size, and view-change traffic all grow with f, so production BFT systems pick small f per shard/committee and scale by partitioning trust domains, not by growing one committee indefinitely.", synth("Original trade-off synthesis for byzantine-fault-tolerant-replication: cost growth in f from the 3f+1 bound.")),
    ],
    pitfalls: [
      b("Running BFT math with crash numbers: 4 replicas tolerate 1 Byzantine fault, not 1 crash plus optimism; 2f+1 with a Byzantine member can fork. State f and the fault type together, always.", pbftRef("whole paper; n=3f+1 requirement")),
      b("Accepting a client result from one replica (or f replies): f Byzantine replicas can fabricate a matching set; f+1 matching replies is the minimum that includes an honest executor.", pbftRef("whole paper; client reply rule")),
      b("View change that only carries committed requests: a request prepared at 2f+1 replicas may already be committed somewhere and answered to a client; dropping it in the new view breaks safety even though no honest replica 'committed' it locally.", pbftRef("whole paper; prepared certificates in view change")),
      b("Assuming BFT removes the need for authentication or admission control: PBFT/HotStuff assume known, authenticated replicas; open-membership Sybil resistance is a different mechanism (stake/work/identity) layered underneath.", synth("Original pitfall synthesis for byzantine-fault-tolerant-replication: authentication assumption in both assigned papers.")),
    ],
    sources: [DISTRIBUTED_SOURCES.pbft, DISTRIBUTED_SOURCES.hotstuff],
  },
]

export const CARDS_A: Flashcard[] = [
  card(U1, "flp", "State FLP precisely: model, fault, and what is impossible.", "Fully asynchronous, deterministic consensus, one crash failure: no protocol guarantees termination. Safety is achievable; guaranteed liveness is not — one delayed message can postpone decision forever.", flpRef("whole paper; theorem statement")),
  card(U1, "partial-synchrony", "What are DLS's two partial-synchrony models, and what does each buy?", "Unknown-but-existing delay/speed bounds, or bounds that hold after an unknown GST. Both make consensus solvable; before stabilization safety must hold while liveness may stall.", dlsRef("whole paper; the two models")),
  card(U1, "safety-liveness-split", "Which property may depend on timing assumptions, and which must not?", "Liveness may (timeouts eventually work); safety must not. A protocol whose safety needs a delay bound is unsafe under partition/GC pause, not merely stalled.", dlsRef("whole paper; safety vs liveness")),
  card(U1, "cap-formal", "What exactly does Gilbert & Lynch's CAP theorem forbid?", "A linearizable read/write register that is also available (every request to a non-failing node eventually answered) in an asynchronous network that can partition. Not a latency or uptime claim.", gilbertLynchRef("whole paper; formal statement")),
  card(U1, "cap-choice", "Under a partition, what is the forced CAP choice in formal terms?", "Relax linearizability (weaker consistency, keep responding) or relax worst-case availability (block in a minority partition, keep linearizability). Partitions themselves are not optional.", gilbertLynchRef("whole paper; relaxations")),
  card(U1, "randomization", "How does randomization escape FLP?", "FLP binds deterministic protocols. With coin flips the adversary cannot fix a bivalent schedule in advance; randomized consensus terminates with probability 1 under a crash minority.", synth("Original card synthesis for models-impossibility-results: determinism qualifier of FLP.")),
  card(U1, "model-first", "What three model axes must every distributed claim name?", "Timing (sync/partial-sync/async), failures (crash/omission/Byzantine), determinism (deterministic/randomized). Changing any axis can flip impossibility to protocol.", synth("Original card synthesis for models-impossibility-results: model-first discipline from the assigned papers.")),
  card(U2, "paxos-invariant", "What single rule makes single-decree Paxos safe?", "A proposer winning a prepare quorum must adopt the highest-ballot accepted value it sees, if any. Quorum intersection ensures it sees any possibly-chosen value, so two values cannot both be chosen.", paxosSimpleRef("whole paper; proposer rule")),
  card(U2, "dueling-proposers", "Why can Paxos livelock, and what fixes it?", "Competing proposers keep preempting each other with higher ballots, so no accept phase completes. A stable leader (Multi-Paxos) serializes proposals; ballots alone do not give liveness.", paxosSimpleRef("whole paper; liveness caveat")),
  card(U2, "multi-paxos", "What does Multi-Paxos actually optimize?", "Phase 1 runs once per leader for a range of slots; steady-state commands need only phase 2 (one round trip). Leader change re-runs phase 1 to recover possibly-chosen values.", paxosModeratelyComplexRef("whole survey; Multi-Paxos")),
  card(U2, "reconfiguration", "What invariant must Paxos reconfiguration preserve?", "Quorum intersection between old and new configurations — via joint consensus (majorities of both) or deciding config in the log. Disjoint deciding quorums are a safety bug.", paxosModeratelyComplexRef("whole survey; reconfiguration")),
  card(U2, "vr-commit", "In VR, when is a request committed and what must a view change preserve?", "Committed when f+1 of 2f+1 replicas hold it. The new primary, chosen from an intersecting quorum, must carry forward every committed request in log order.", vrRevisitedRef("§§3–4, commit rule and view change (technical report, labeled)")),
  card(U2, "vr-recovery", "Why must a recovering VR replica not answer requests immediately?", "Its log/view may be stale; it must learn current state from a quorum first. Answering from stale state can contradict committed requests.", vrRevisitedRef("§4, recovery protocol (technical report, labeled)")),
  card(U2, "epaxos-idea", "What does EPaxos agree on instead of a log order?", "A dependency graph: which concurrent commands interfere. Execution is a deterministic topological order of SCCs; non-interfering commands can commit in the fast path without a leader.", epaxosRef("whole paper; dependency graphs — with 2025 caveat")),
  card(U2, "epaxos-caveat", "What is the 2025 EPaxos correctness caveat?", "Original EPaxos (2013) is ambiguously specified with nontrivial recovery bugs; replicas can disagree on dependencies. EPaxos* (Ryabinin et al., OPODIS 2025) is the simpler proved variant — cite it, not the 2013 recovery path.", epaxosStarRef("whole paper; bugs and EPaxos*")),
  card(U2, "stable-storage", "What must a Paxos acceptor persist before replying, and why?", "Its promise (highest ballot seen) and any accepted (ballot, value). A crash-recovered acceptor that forgets can help choose a second value.", paxosSimpleRef("whole paper; acceptor state")),
  card(U3, "3f-plus-1", "Derive n ≥ 3f+1 for Byzantine tolerance.", "Quorum ≤ n−f (progress without f silent replicas) and quorum intersection > f (an honest replica in every intersection). With quorum 2f+1 both hold iff n ≥ 3f+1.", pbftRef("whole paper; quorum sizing")),
  card(U3, "pbft-phases", "What do PBFT's pre-prepare, prepare, and commit each establish?", "Pre-prepare: primary assigns sequence number. Prepare (2f+1 matching): assignment is agreed in this view, equivocation contained. Commit (2f+1): request is prepared widely enough to execute safely.", pbftRef("whole paper; three phases")),
  card(U3, "client-replies", "How many matching replies must a PBFT client wait for, and why?", "f+1 — the smallest set guaranteed to include an honest replica that executed the request. f matching replies could be entirely Byzantine fabrications.", pbftRef("whole paper; client reply rule")),
  card(U3, "pbft-view-change", "What must a PBFT view change carry forward?", "Every prepared request (with its prepare certificate), not only committed ones: a prepared request may already have been committed and answered elsewhere.", pbftRef("whole paper; view change")),
  card(U3, "qc", "What is a HotStuff quorum certificate and what does it buy?", "An aggregate (threshold) signature over 2f+1 votes, collected by the leader: linear authenticator complexity per phase instead of PBFT's quadratic all-to-all.", hotstuffRef("whole paper; quorum certificates")),
  card(U3, "hotstuff-commit", "How does chained HotStuff decide a block is committed?", "A QC chain certifying descendants (three-chain rule): once a block's descendant is certified, no conflicting branch can gather a QC, so the block is final. View change carries the highest QC.", hotstuffRef("whole paper; commit rule")),
  card(U3, "bft-assumptions", "What does BFT still assume about identity and timing?", "Known, authenticated replicas (no Sybil resistance) and partial synchrony for liveness; safety holds asynchronously. BFT is arbitrary behavior by identified replicas.", pbftRef("whole paper; assumptions")),
]

export const QUIZ_A: QuizQuestion[] = [
  quiz(U1, "flp-claim", "A vendor claims: 'Our deterministic consensus protocol guarantees termination in a fully asynchronous network with one crash failure.' Correct assessment?", ["Impossible by FLP — guaranteed termination needs partial synchrony, randomization, or a failure detector", "Possible if messages are eventually delivered", "Possible with 2f+1 replicas and stable storage", "Possible if the protocol is leader-based"], 0, "FLP forbids exactly this: deterministic termination in pure asynchrony with one crash. Eventual delivery is already in the async model; replica count and leadership do not change the model.", flpRef("whole paper; theorem statement")),
  quiz(U1, "lease-safety", "A lease-based lock is safe only while clock skew stays under the lease margin. During a long partition with skew beyond the margin, two holders write concurrently. Which property failed, in DLS terms?", ["Safety depended on a timing assumption — the design is not async-safe", "Only liveness failed; safety is intact", "FLP was violated", "CAP availability was relaxed"], 0, "Correct quorum protocols keep safety without timing bounds and only stall. Here correctness itself needed the clock bound, so breaking it breaks safety, not just progress.", dlsRef("whole paper; safety vs liveness")),
  quiz(U1, "cap-read", "During a partition, a store keeps answering reads on both sides but may return stale values. In Gilbert & Lynch's terms it has relaxed…", ["Linearizability, keeping worst-case availability", "Availability, keeping linearizability", "Partition tolerance", "Nothing — CAP does not apply to reads"], 0, "CAP's consistency is linearizability of a register; answering with stale reads relaxes exactly that while preserving the response guarantee. Partitions cannot be 'not chosen.'", gilbertLynchRef("whole paper; definitions")),
  quiz(U1, "gst", "Before GST in a partially synchronous system, a correct protocol may…", ["Stall (no liveness) but must never violate safety", "Violate safety if delays are extreme", "Terminate deterministically with certainty", "Ignore quorum intersection"], 0, "Partial synchrony buys eventual liveness; safety is proved without timing assumptions and must hold even before stabilization.", dlsRef("whole paper; GST model")),
  quiz(U2, "adopt-value", "A Paxos proposer wins prepare at ballot 7 and sees accepted (ballot 5, value A) and (ballot 6, value B). It wanted to propose C. What must it propose?", ["B — the highest-ballot accepted value", "A — the earliest accepted value", "C — its own value, since ballot 7 is highest", "Any of A/B/C; majority will sort it out"], 0, "The adoption rule is Paxos safety: proposing C could let B (possibly already chosen) and C both be chosen. Highest accepted ballot wins.", paxosSimpleRef("whole paper; proposer rule")),
  quiz(U2, "config-change", "A Paxos group swaps all 3 acceptors for 3 new ones in one step; old and new majorities are disjoint. The risk is…", ["Two different values chosen by disjoint quorums — safety violation", "Only a brief liveness stall", "Higher latency from joint consensus", "None, if the new group is larger"], 0, "Without quorum intersection across configurations (joint consensus or in-log config), both sides can decide independently. Size does not fix disjointness.", paxosModeratelyComplexRef("whole survey; reconfiguration")),
  quiz(U2, "epaxos-cite", "A design doc says 'We implement EPaxos (SOSP 2013), a proved leaderless protocol.' The accurate correction is…", ["Original EPaxos recovery has published bugs; reference EPaxos* (OPODIS 2025) or carry the caveat", "EPaxos is proved but only for crash faults", "EPaxos needs 3f+1 replicas", "EPaxos was superseded by Raft"], 0, "Ryabinin, Gotsman & Sutra (2025) show the 2013 protocol is ambiguously specified with nontrivial recovery bugs and give the proved EPaxos*. Crash-only and 2f+1 were always the model.", epaxosStarRef("whole paper; correctness caveat")),
  quiz(U2, "vr-stale", "A VR replica crashes, restarts with its old log, and immediately answers reads before recovery completes. The bug class is…", ["Serving from stale state that may contradict committed requests", "Dueling proposers", "Byzantine equivocation", "CAP availability relaxation"], 0, "VR status gates serving: a recovering replica must first learn the current view/log from a quorum. Its old log may miss committed requests.", vrRevisitedRef("§4, recovery (technical report, labeled)")),
  quiz(U3, "replica-count", "You must tolerate f=2 Byzantine replicas. Minimum replica count and quorum?", ["7 replicas, quorum 5", "5 replicas, quorum 3", "6 replicas, quorum 4", "7 replicas, quorum 4"], 0, "n=3f+1=7, quorum 2f+1=5: reachable without 2 silent replicas, and any two quorums intersect in 3, more than f=2 Byzantine.", pbftRef("whole paper; quorum sizing")),
  quiz(U3, "equivocation", "A Byzantine primary sends pre-prepare (view 1, seq 10, digest X) to half the backups and (view 1, seq 10, digest Y) to the other half. What stops both from committing?", ["Prepare phase: conflicting assignments cannot both collect 2f+1 matching prepares in one view", "Client reply counting", "View change timeouts", "Threshold signatures"], 0, "Equivocation is contained by prepare quorums: two 2f+1 prepare sets would intersect in an honest replica that only prepares one digest per (view, seq).", pbftRef("whole paper; prepare phase")),
  quiz(U3, "hotstuff-linear", "HotStuff's linearity claim is about…", ["Authenticator/message complexity per phase via leader-collected QCs, vs PBFT's quadratic all-to-all", "Linearizable reads", "O(n) replica count for f faults", "Linearizability of the commit rule"], 0, "QCs aggregate 2f+1 votes into one certificate the leader broadcasts: O(n) authenticators per phase. Replica count is still 3f+1.", hotstuffRef("whole paper; linearity")),
  quiz(U3, "bft-scope", "Which problem does PBFT/HotStuff not solve by itself?", ["Sybil resistance in open membership — replicas are known and authenticated", "Equivocating primaries", "Crash failures", "Asynchronous safety"], 0, "BFT assumes identified, authenticated replicas; admitting unknown participants needs a separate identity/stake/work mechanism.", synth("Original quiz synthesis for byzantine-fault-tolerant-replication: authentication assumption in PBFT/HotStuff.")),
]
