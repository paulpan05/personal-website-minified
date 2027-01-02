import type { Flashcard, QuizQuestion, StudyUnit } from '@/lib/study/types'
import {
  DISTRIBUTED_SOURCES,
  b,
  card,
  quiz,
  synth,
  calmRef,
  chandyLamportRef,
  copsRef,
  deltaCrdtRef,
  hlcRef,
  lamportClocksRef,
  linearizabilityRef,
  rfc5905Ref,
  sessionGuaranteesRef,
  shapiroCrdtRef,
} from './shared'

/**
 * Distributed Deep units D4-D6 (roadmap Module 6).
 *
 * Coverage map (claim -> assessment):
 *  D4 happened-before, vector clocks, consistent cuts, NTP
 *    uncertainty, HLC -> cards + quiz, exercise
 *    distributed-ex-clocks, rubric distributed-snapshot-design.
 *  D5 linearizability as history property, session guarantees,
 *    causal+ (COPS) -> cards + quiz, exercise
 *    distributed-ex-linearizability-checker, rubric
 *    distributed-consistency-audit.
 *  D6 SEC, semilattices, delta dissemination, CALM boundary ->
 *    cards + quiz, exercise distributed-ex-crdt-convergence,
 *    rubric distributed-crdt-vs-coordination.
 */

const U4 = "time-causality-consistent-snapshots"
const U5 = "consistency-models-formally"
const U6 = "crdts-coordination-free-computation"

export const UNITS_B: StudyUnit[] = [
  {
    id: U4,
    title: "Time, causality, consistent snapshots (D4)",
    module: "Foundations",
    reading: "Lamport, CACM 1978 (happened-before, logical clocks); Chandy & Lamport, TOCS 1985 (consistent snapshots); Kulkarni et al., OPODIS 2014 (hybrid logical clocks); RFC 5905 (NTPv4), selected sections on clock uncertainty. Assumes D1 models; physical-clock slogans from System Design are replaced by uncertainty intervals.",
    hours: 7,
    normalWeek: 6,
    accelerated: true,
    notes: [
      b("Happened-before (→) is the smallest relation with: same-process order, send→receive, and transitivity. Events with neither a→b nor b→a are concurrent — not 'simultaneous', but causally unrelated, and any total order extending → is a valid linearization of causality.", lamportClocksRef("whole paper; happened-before definition")),
      b("Lamport clocks (increment locally, max+1 on receive) guarantee a→b implies C(a) < C(b), but the converse fails: C(a) < C(b) does not imply causality. Lamport timestamps order consistently with causality; they cannot detect concurrency.", lamportClocksRef("whole paper; logical clock condition and its one-way implication")),
      b("Vector clocks restore the converse: each process tracks a counter per process, merges by component-wise max, and a→b iff V(a) < V(b) component-wise with at least one strict. Concurrency is exactly incomparability — at O(n) metadata per event/message.", synth("Original synthesis for time-causality-consistent-snapshots: vector-clock characterization of happened-before, the standard strengthening of Lamport's condition; labeled synthesis.")),
      b("A consistent cut is a set of events closed under happened-before: if an event is in the cut, everything that caused it is too. A global state is meaningful (could have been observed) iff it corresponds to a consistent cut; inconsistent cuts show effects without causes, e.g. money received but never sent.", chandyLamportRef("whole paper; consistent global states")),
      b("Chandy–Lamport snapshots record a consistent cut without stopping the system: a marker propagates over FIFO channels; each process records its state on first marker and records channel contents until markers arrive on every channel. The recorded state may never have existed simultaneously — it is a consistent cut, which is what debugging/termination detection needs.", chandyLamportRef("whole paper; marker algorithm and FIFO assumption")),
      b("Physical clocks come with uncertainty, not values: NTP (RFC 5905) disciplines clocks and estimates offset/delay, but the honest output is an interval [earliest, latest] whose width grows with network asymmetry and clock drift. Designs that compare raw timestamps across machines assume an uncertainty they have not measured.", rfc5905Ref("selected sections: clock discipline, offset and delay estimation")),
      b("Hybrid logical clocks (HLC) pair a physical component with a logical counter: the timestamp stays close to wall-clock time while preserving happened-before (a→b implies HLC(a) < HLC(b)) and monotonicity per process even when the physical clock jumps backward. HLC gives causality-respecting timestamps that remain human-meaningful and indexable.", hlcRef("whole paper; HLC algorithm and properties")),
      b("Consistent snapshots from HLC/vector timestamps: reading 'as of' a timestamp that is closed under causality (a consistent cut) is what snapshot isolation and causal reads require; a wall-clock cutoff without causal closure can include an effect and exclude its cause.", hlcRef("whole paper; consistent snapshots in globally distributed databases")),
    ],
    tradeoffs: [
      b("Metadata vs precision: Lamport clocks are O(1) and only order; vector clocks are O(n) and detect concurrency; HLC is O(1) and tracks physical time but cannot characterize concurrency exactly. Choose by the question being asked, not by habit.", synth("Original trade-off synthesis for time-causality-consistent-snapshots, across Lamport/HLC/vector mechanisms.")),
      b("Waiting out clock uncertainty (commit-wait style) buys external consistency with latency proportional to uncertainty; causal/HLC designs avoid waiting but give weaker, causality-only ordering. The price is measurable: uncertainty interval width is added latency.", synth("Original trade-off synthesis for time-causality-consistent-snapshots: uncertainty intervals from RFC 5905 vs HLC causality.")),
      b("Snapshot mechanisms trade coordination against freshness: marker snapshots are exact cuts of a past state; timestamp reads are fresher but need causal closure discipline; stopping the world is simplest and unavailable. State which cut property the consumer actually needs.", chandyLamportRef("whole paper; snapshot properties vs stopping the system")),
    ],
    pitfalls: [
      b("Inferring causality from Lamport timestamps: C(a) < C(b) is consistent with concurrency. Use vector clocks (or explicit dependency tracking) when concurrency detection matters, e.g. conflict detection.", lamportClocksRef("whole paper; one-way implication")),
      b("Comparing wall-clock timestamps from different machines as if exact: without an uncertainty bound, 'later timestamp' may be the earlier event. Carry intervals or use HLC/causal metadata.", rfc5905Ref("selected sections: offset/delay uncertainty")),
      b("Applying Chandy–Lamport markers over non-FIFO channels without adaptation: the algorithm's channel-state recording assumes markers do not overtake messages; reordering breaks the cut.", chandyLamportRef("whole paper; FIFO channel assumption")),
      b("Letting HLC's physical component go backward with NTP steps: the algorithm's max() discipline is what preserves monotonicity; assigning raw wall time on each event reintroduces non-monotonic timestamps.", hlcRef("whole paper; monotonicity under physical clock jumps")),
    ],
    sources: [DISTRIBUTED_SOURCES.lamportClocks, DISTRIBUTED_SOURCES.chandyLamport, DISTRIBUTED_SOURCES.hlc, DISTRIBUTED_SOURCES.rfc5905],
  },
  {
    id: U5,
    title: "Consistency models, formally (D5)",
    module: "Foundations",
    reading: "Herlihy & Wing, ACM TOPLAS 1990 (linearizability); Terry et al., PDIS 1994 (session guarantees); Lloyd et al., COPS, SOSP 2011 (causal+). Assumes D4 causality; quorum/CAP basics are System Design prerequisites — this unit treats models as checkable properties of histories.",
    hours: 8,
    normalWeek: 8,
    accelerated: true,
    notes: [
      b("Linearizability is a property of a history: there exists a sequential ordering of operations that (1) respects real-time order (an operation that completes before another starts comes first), (2) respects each object's sequential specification, and (3) preserves per-process order. Each operation appears to take effect at one instant between its invocation and response.", linearizabilityRef("whole paper; definition via histories and linearization points")),
      b("Linearizability is local (composable): if every object in a system is linearizable, the whole system is. That compositionality is why it is the default strong model for single-object operations — and why multi-object invariants still need transactions (D8), not just linearizable objects.", linearizabilityRef("whole paper; locality theorem")),
      b("Checking a history for linearizability is a search problem (exponential in the worst case for a register history), which is why practical checkers (D10) exploit structure, bound concurrency, or check weaker properties. A finite history that passes is evidence, not proof, about the implementation.", synth("Original synthesis for consistency-models-formally: history-checking complexity consequence of the Herlihy–Wing definition.")),
      b("Sequential consistency drops real-time order: all processes see operations in one common order consistent with per-process order, but an operation that completed long ago may still appear after a later-started one. The gap between sequential consistency and linearizability is exactly real-time recency.", linearizabilityRef("whole paper; contrast with sequential consistency")),
      b("Session guarantees (Terry et al.) are per-client promises over a weakly consistent store: read-your-writes, monotonic reads, monotonic writes, and writes-follow-reads. They constrain what one session can observe without constraining how replicas order different sessions' writes — implementable by carrying version metadata with the session and refusing stale replicas.", sessionGuaranteesRef("whole paper; the four session guarantees")),
      b("Causal consistency orders by happened-before: if a write causally precedes another (same session, or read-then-write), every replica applies them in that order; concurrent writes may be ordered differently at different replicas. It is the strongest model that remains available under partition in the CAP sense.", copsRef("whole paper; causal consistency definition and availability")),
      b("Causal+ (COPS) adds convergent conflict handling to causal consistency: concurrent writes to the same key resolve by a deterministic rule (e.g. last-writer-wins by timestamp/version) so replicas converge, while causal dependencies are never violated. COPS tracks dependencies explicitly and delays visibility until dependencies arrive.", copsRef("whole paper; causal+ and dependency checking")),
      b("Models form a partial order, not a ladder: linearizability implies sequential and causal consistency; session guarantees are orthogonal client-centric constraints; causal+ adds convergence. Naming the model means naming which histories are forbidden — anything else is marketing.", synth("Original synthesis for consistency-models-formally: partial-order relationships among the assigned models.")),
    ],
    tradeoffs: [
      b("Linearizability costs coordination or latency under partition (D1 CAP): quorum reads/writes or leader leases, with minority-partition unavailability. Causal/session models stay available and push anomaly handling into the application. The choice is per-operation, not per-database.", gilbertLynchTradeoff()),
      b("Dependency tracking (COPS-style) buys causal visibility at metadata and garbage-collection cost: dependency lists must be stored, checked, and eventually pruned once universally visible. Bounded dependency metadata is an engineering problem, not a footnote.", copsRef("whole paper; dependency metadata management")),
      b("Session guarantees shift cost to the client session: sticky routing or version vectors per session, and requests must block/redirect when no reachable replica is fresh enough. Availability is preserved globally but a single session can still stall.", sessionGuaranteesRef("whole paper; implementation via version vectors")),
    ],
    pitfalls: [
      b("Calling a system 'strongly consistent' without naming the model and object scope: linearizable single-key operations do not give multi-key invariants, and sequential consistency does not give recency.", linearizabilityRef("whole paper; locality and scope")),
      b("Testing consistency with sequential clients only: linearizability violations need concurrency plus real-time constraints; a single-threaded test passes almost any implementation (see D10 history checking).", synth("Original pitfall synthesis for consistency-models-formally: concurrency requirement for history violations.")),
      b("Assuming causal consistency resolves concurrent writes: causality orders dependent writes only; without a convergence rule (causal+) replicas can diverge permanently on concurrent writes to the same key.", copsRef("whole paper; causal vs causal+")),
      b("Read-your-writes via cache luck: if the guarantee is not enforced by session metadata/replica selection, failover to a stale replica silently breaks it exactly when users notice.", sessionGuaranteesRef("whole paper; enforcement mechanism")),
    ],
    sources: [DISTRIBUTED_SOURCES.linearizability, DISTRIBUTED_SOURCES.sessionGuarantees, DISTRIBUTED_SOURCES.cops],
  },
  {
    id: U6,
    title: "CRDTs and coordination-free computation (D6)",
    module: "Coordination",
    reading: "Shapiro et al., SSS 2011 (CRDTs and strong eventual consistency); Almeida, Shoker & Baquero, JPDC 2018 (delta-state CRDTs); Hellerstein & Alvaro, Keeping CALM, CACM 2020. Assumes D5 models; Dynamo-style eventual consistency is a System Design prerequisite — this unit is about convergence by construction.",
    hours: 7,
    normalWeek: 9,
    accelerated: true,
    notes: [
      b("Strong eventual consistency (SEC): replicas that have received the same set of updates are in the same state, immediately, without waiting for further coordination. CRDTs achieve SEC by construction: state-based types merge by a join that is commutative, associative, and idempotent (a join-semilattice), so delivery order and duplication do not matter.", shapiroCrdtRef("whole paper; SEC definition and semilattice merge")),
      b("State-based (CvRDT) vs operation-based (CmRDT): state-based ships whole states and merges; operation-based ships operations and requires causal, exactly-once-ish delivery discipline for non-idempotent ops. The convergence proof obligation differs: semilattice join vs commutativity of concurrent operations.", shapiroCrdtRef("whole paper; CvRDT vs CmRDT")),
      b("Canonical types encode the conflict semantics: PN-Counter (per-replica increment/decrement vectors, merge by max), OR-Set (add-wins: each add carries a unique tag, remove deletes only observed tags), MV-Register (concurrent writes are kept as siblings for the application to resolve). Choosing a CRDT is choosing which concurrent outcome is acceptable.", shapiroCrdtRef("whole paper; counter, set, and register constructions")),
      b("Remove semantics are where set CRDTs differ: OR-Set is add-wins (a concurrent add survives a remove that did not observe it); remove-wins and observed-remove variants make the opposite choice. Tombstones (or dotted version vectors) are the metadata price of remembering removals.", shapiroCrdtRef("whole paper; observed-remove set and tombstones")),
      b("Delta-state CRDTs ship only the changed fragment (a delta-mutator's join-irreducible piece) instead of whole state, keeping the semilattice merge while cutting bandwidth; anti-entropy with delta intervals and causal context keeps replicas convergent under lossy dissemination.", deltaCrdtRef("whole paper; delta mutators and dissemination")),
      b("CALM theorem, informally: a program has a consistent, coordination-free distributed implementation iff it is monotonic — adding inputs never retracts outputs. Non-monotonic logic (negation, aggregation thresholds, uniqueness constraints) is exactly where coordination (consensus, locks, escrow) becomes necessary.", calmRef("whole paper; CALM theorem statement and intuition")),
      b("Coordination-free does not mean invariant-free: CRDTs converge, but global invariants (account balance ≥ 0, unique username, capacity limits) are non-monotonic and cannot be maintained coordination-free under partition. Escrow/reservation designs bound the violation instead of pretending it away.", calmRef("whole paper; non-monotonic programs and coordination")),
      b("Metadata growth is the operational cost: tombstones, version vectors, and sibling sets grow with concurrency and churn; compaction needs causal stability (knowing every replica has seen an update) before metadata can be discarded safely.", deltaCrdtRef("whole paper; causal context and metadata management")),
    ],
    tradeoffs: [
      b("CRDT vs consensus (D2): CRDTs are available under partition and converge without coordination, but only for data types whose concurrent merges are semantically acceptable; consensus enforces arbitrary invariants and total order at availability/latency cost. CALM tells you which side a given operation falls on.", calmRef("whole paper; monotonicity as the decision boundary")),
      b("State-based vs delta/operation-based dissemination: whole-state merge is simplest and robust to loss, delta shipping saves bandwidth but needs anti-entropy bookkeeping; operation-based is smallest on the wire and strictest about delivery guarantees.", deltaCrdtRef("whole paper; dissemination trade-offs")),
      b("Add-wins vs remove-wins vs MV-siblings is a product decision disguised as a data structure: shopping carts usually want add-wins, access revocation wants remove-wins, and registers with human resolution want siblings surfaced, not silently merged.", synth("Original design-judgment synthesis for crdts-coordination-free-computation, from Shapiro et al. type semantics.")),
    ],
    pitfalls: [
      b("Last-writer-wins by wall clock called a CRDT: LWW converges only if timestamps are unique and consistently compared; clock skew makes 'last' arbitrary and silently discards concurrent writes. Use version metadata (dots/vectors) and state the loss semantics.", synth("Original pitfall synthesis for crdts-coordination-free-computation: LWW timestamp assumptions vs semilattice merge.")),
      b("Deleting tombstones before causal stability: a lagging replica that never saw the remove reintroduces the element on merge (resurrection). Compaction requires knowing all replicas passed the removal.", shapiroCrdtRef("whole paper; tombstone garbage collection")),
      b("Assuming convergence implies correctness of invariants: all replicas can converge to a state that violates a global constraint (oversold inventory). Convergence is agreement, not validity.", calmRef("whole paper; invariants and monotonicity")),
      b("Non-idempotent operation-based delivery without dedup: duplicated increments double-count. Either make operations idempotent/state-based or carry exactly-once delivery metadata.", shapiroCrdtRef("whole paper; CmRDT delivery requirements")),
    ],
    sources: [DISTRIBUTED_SOURCES.shapiroCrdt, DISTRIBUTED_SOURCES.deltaCrdt, DISTRIBUTED_SOURCES.calm],
  },
]

// CAP trade-off citation reused from D1's assigned source.
function gilbertLynchTradeoff() {
  return {
    sourceRefs: [
      {
        sourceId: "brewer-cap-2002",
        locator: "whole paper; forced choice under partition",
      },
    ],
  }
}

export const CARDS_B: Flashcard[] = [
  card(U4, "happened-before", "Define happened-before and concurrency.", "→ is generated by same-process order, send→receive, and transitivity. a,b concurrent iff neither a→b nor b→a: causally unrelated, not necessarily simultaneous.", lamportClocksRef("whole paper; definition")),
  card(U4, "lamport-one-way", "What do Lamport clocks guarantee, and what can they not detect?", "a→b ⇒ C(a)<C(b). Converse false: C(a)<C(b) may be concurrent events. They order consistently with causality but cannot detect concurrency.", lamportClocksRef("whole paper; clock condition")),
  card(U4, "vector-clocks", "How do vector clocks characterize causality and concurrency?", "Per-process counters merged by component-wise max; a→b iff V(a)≤V(b) component-wise with one strict. Incomparable vectors = concurrent. Cost O(n) metadata.", synth("Original card synthesis for time-causality-consistent-snapshots: vector-clock characterization.")),
  card(U4, "consistent-cut", "What is a consistent cut?", "A set of events closed under happened-before: containing an event implies containing all its causes. Global states from consistent cuts are meaningful; others show effects without causes.", chandyLamportRef("whole paper; consistent states")),
  card(U4, "marker-algorithm", "How does Chandy–Lamport record a snapshot without stopping the system?", "Markers propagate over FIFO channels; a process records state on first marker, then records each channel's in-flight messages until its marker arrives. Result is a consistent cut, not a simultaneous state.", chandyLamportRef("whole paper; marker algorithm")),
  card(U4, "ntp-uncertainty", "What does NTP actually give a distributed design?", "A disciplined clock plus offset/delay estimates — honestly an uncertainty interval that widens with asymmetry and drift, not an exact global time. RFC 5905 specifies the discipline and estimation.", rfc5905Ref("selected sections: offset/delay estimation")),
  card(U4, "hlc", "What two properties does HLC combine?", "Timestamps stay close to physical time while preserving happened-before and per-process monotonicity even if the wall clock jumps backward (physical component + logical counter with max discipline).", hlcRef("whole paper; HLC properties")),
  card(U5, "linearizability-def", "Define linearizability as a history property.", "Exists a sequential order of operations respecting real-time order, per-process order, and each object's sequential spec; each op takes effect at one instant between invocation and response.", linearizabilityRef("whole paper; definition")),
  card(U5, "locality", "Why does linearizability's locality matter?", "Per-object linearizability composes to whole-system linearizability, so single-object operations can be reasoned about independently. Multi-object invariants still need transactions.", linearizabilityRef("whole paper; locality theorem")),
  card(U5, "seq-vs-lin", "Sequential consistency vs linearizability: the exact gap?", "Real-time recency. Sequential consistency keeps one common per-process-consistent order but lets a long-completed operation appear after later-started ones; linearizability forbids that.", linearizabilityRef("whole paper; contrast")),
  card(U5, "session-guarantees", "Name Terry et al.'s four session guarantees.", "Read-your-writes, monotonic reads, monotonic writes, writes-follow-reads — per-session promises over a weakly consistent store, enforced by session version metadata.", sessionGuaranteesRef("whole paper; four guarantees")),
  card(U5, "causal-plus", "Causal consistency vs causal+ (COPS)?", "Causal: dependent writes apply in causal order everywhere; concurrent writes may order differently per replica. Causal+: plus a deterministic convergence rule for concurrent writes to the same key.", copsRef("whole paper; causal+ definition")),
  card(U5, "checking-cost", "Why is linearizability checking a search problem?", "Deciding whether a history has a valid sequential order is exponential in the worst case; practical checkers bound concurrency or check weaker properties. Passing histories are evidence, not proof.", synth("Original card synthesis for consistency-models-formally: checking complexity.")),
  card(U6, "sec", "Define strong eventual consistency and how CRDTs get it.", "Replicas that received the same updates are immediately in the same state. State-based CRDTs merge by commutative/associative/idempotent join (join-semilattice), so order and duplication are irrelevant.", shapiroCrdtRef("whole paper; SEC and semilattice")),
  card(U6, "pn-counter", "How does a PN-Counter merge?", "Per-replica positive and negative count vectors; merge is component-wise max; value is sum(P)−sum(N). Concurrent increments/decrements all count, none are lost.", shapiroCrdtRef("whole paper; PN-Counter")),
  card(U6, "or-set", "OR-Set add-wins semantics in one sentence?", "Each add carries a unique tag; remove deletes only tags it observed, so a concurrent add survives a remove that never saw it.", shapiroCrdtRef("whole paper; OR-Set")),
  card(U6, "mv-register", "What does an MV-Register do with concurrent writes?", "Keeps them as siblings (versioned values) for the application to resolve, instead of silently discarding all but one as LWW does.", shapiroCrdtRef("whole paper; MV-Register")),
  card(U6, "delta-crdt", "What do delta-state CRDTs ship instead of whole state?", "Only the delta fragment produced by a mutation, merged with the same semilattice join; anti-entropy over delta intervals keeps convergence under loss.", deltaCrdtRef("whole paper; delta mutators")),
  card(U6, "calm", "State the CALM boundary informally.", "Coordination-free consistent implementation exists iff the program is monotonic (more inputs never retract outputs). Negation, thresholds, and uniqueness need coordination.", calmRef("whole paper; CALM theorem")),
  card(U6, "tombstone-gc", "When can CRDT tombstones/metadata be discarded?", "Only at causal stability — when every replica is known to have seen the removal/update. Earlier collection resurrects deleted elements on merge with a lagging replica.", shapiroCrdtRef("whole paper; tombstone GC")),
]

export const QUIZ_B: QuizQuestion[] = [
  quiz(U4, "lamport-infer", "Events a,b on different processes have Lamport timestamps C(a)=3, C(b)=5. What can you conclude?", ["Nothing; they may well be concurrent", "a happened before b, since C(a) < C(b)", "b happened before a, since C(b) is later", "a and b are causally linked in some order"], 0, "Lamport clocks give a→b ⇒ C(a)<C(b), not the converse. Detecting concurrency needs vector clocks or dependency metadata.", lamportClocksRef("whole paper; one-way implication")),
  quiz(U4, "cut", "A snapshot shows account B credited $100 by a transfer, but account A's debit is absent, and no channel state accounts for it. The cut is…", ["Inconsistent, recording an effect without its cause", "Consistent but stale, since A was recorded before the debit", "A valid Chandy–Lamport cut, since channels are recorded late", "Linearizable, since the credit appears at one instant in time"], 0, "Consistent cuts are closed under happened-before. A credit whose causing debit is missing (and not in channel state) violates closure.", chandyLamportRef("whole paper; consistent cuts")),
  quiz(U4, "hlc-backward", "A machine's wall clock steps backward 2s (NTP correction). Correct HLC behavior for its next event?", ["Keep the physical part from going back via max, and increment the logical counter", "Follow the wall clock down 2s, then increment the logical counter from there", "Halt all new events until the wall clock catches up with the previous timestamp", "Adopt the corrected wall time and reset the logical counter to zero"], 0, "HLC's max discipline preserves monotonicity and happened-before despite physical jumps; the logical counter absorbs the step.", hlcRef("whole paper; monotonicity")),
  quiz(U4, "ntp-compare", "Two events on different machines have NTP timestamps 1ms apart; each clock's uncertainty is ±5ms. Ordering conclusion?", ["Order is unknown from timestamps, since the intervals overlap", "The earlier timestamp happened first, since NTP syncs both", "The events were concurrent, since they fall within 1 ms", "The later event was caused by the one stamped before it"], 0, "Honest physical time is an interval. Overlapping uncertainty intervals cannot order events; use causal metadata if order matters.", rfc5905Ref("selected sections: uncertainty")),
  quiz(U5, "lin-history", "Register x=0. W(x,1) completes at t=2. R(x) starts at t=3, returns 0, completes t=4. No other ops. Linearizable?", ["No, since real-time order requires a read begun after the write to return 1", "Yes, since any history that is sequentially consistent also qualifies", "Yes, since a read may return the old value until replicas have caught up", "Yes, provided the reader and the writer are two different clients"], 0, "Linearizability respects real-time order: a read starting after the write completed must observe it (or a later write). Sequential consistency would allow this history; that is the gap.", linearizabilityRef("whole paper; real-time order")),
  quiz(U5, "session", "A user updates their profile, then reloads and sees the old profile from a different replica. Which guarantee was broken?", ["Read-your-writes within the session", "Monotonic reads across separate sessions", "Monotonic writes within the session", "Convergence of replicas under causal+"], 0, "Read-your-writes is exactly the per-session promise that a session observes its own prior writes, enforced by session metadata/replica selection.", sessionGuaranteesRef("whole paper; read-your-writes")),
  quiz(U5, "causal-concurrent", "Two replicas concurrently write different values to the same key under causal consistency (not causal+). Guaranteed outcome?", ["Causal order holds, but replicas may disagree on the key forever", "Replicas converge on one value by a deterministic rule", "The write that arrives second is rejected as a conflict", "Both writes are discarded until a later write orders them"], 0, "Causal order is preserved, but causality does not order concurrent writes; convergence needs causal+'s deterministic conflict rule.", copsRef("whole paper; causal vs causal+")),
  quiz(U5, "locality-scope", "Every key in a store is linearizable. Two keys must satisfy x+y=100; a transfer updates x then y as separate ops and a reader sees the intermediate sum. Verdict?", ["Each key is still linearizable; an invariant across two keys needs a transaction", "Linearizability is violated, since by locality the two keys form one object", "Sequential consistency is violated, since the reader saw the writes out of order", "The CAP bound is violated, since a consistent store exposed a partial update"], 0, "Locality composes per-object guarantees only. Cross-object invariants are a transaction/isolation property (D8).", linearizabilityRef("whole paper; locality and scope")),
  quiz(U6, "or-set-race", "Replica A adds element e (tag t1). Concurrently replica B, which has seen e from an earlier add (tag t0), removes e. After merge, e is…", ["Present, since the remove deleted only tag t0, so the concurrent add t1 survives", "Absent, since a remove of an element overrides any concurrent add of it", "Present only if the wall-clock time of the add is later than the remove", "Held as two siblings until the application picks add or remove"], 0, "OR-Set remove deletes observed tags only. The concurrent add was unobserved, so it survives: add-wins semantics.", shapiroCrdtRef("whole paper; OR-Set")),
  quiz(U6, "calm-unique", "Which feature cannot be implemented coordination-free under partition, per CALM?", ["Globally unique usernames", "Append-only activity feed", "Grow-only like counter", "Add-wins shopping cart"], 0, "Uniqueness can be retracted by a concurrent claim — non-monotonic — so it needs coordination. Counters/feeds/carts are monotonic merges.", calmRef("whole paper; monotonicity boundary")),
  quiz(U6, "lww", "A register resolves concurrent writes by highest wall-clock timestamp; clocks skew by seconds. The honest description is…", ["Convergence rests on timestamp assumptions, and concurrent writes are silently lost", "Convergence is guaranteed, since taking the maximum wall time loses no write", "It behaves as a multi-value register that keeps every concurrent write", "It gives causal+ consistency, since timestamp order respects causal order"], 0, "LWW's 'last' is arbitrary under skew and discards concurrent writes silently. CRDT convergence comes from join semantics and version metadata, not wall time.", synth("Original quiz synthesis for crdts-coordination-free-computation: LWW assumptions.")),
  quiz(U6, "delta", "Delta-state CRDTs reduce bandwidth by…", ["Shipping only mutation deltas, which peers merge with the same join", "Compressing the whole state with a better codec before each sync", "Dropping tombstones as soon as the local replica applies a remove", "Sending raw operations that peers apply in any order without dedup"], 0, "Delta mutators produce join-irreducible fragments; merge semantics are unchanged and dissemination carries less, with anti-entropy covering loss.", deltaCrdtRef("whole paper; delta dissemination")),
]
