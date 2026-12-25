import type {
  CitationFields,
  CitedBullet,
  Flashcard,
  QuizQuestion,
  SourceLink,
} from '@/lib/study/types'

/**
 * Distributed Deep shared sources + citation helpers (Dec 25, 2026).
 * Vetted spine is the roadmap Module 6 list only: peer-reviewed
 * papers, one labeled technical report (Liskov & Cowling VR
 * Revisited, MIT-CSAIL-TR-2012-021), one canonical textbook
 * (Lamport, Specifying Systems), and RFC 5905. Caveats carried in
 * kind labels and unit copy: the original EPaxos protocol
 * (Moraru et al., SOSP 2013) has a published correctness bug;
 * Ryabinin, Gotsman & Sutra (OPODIS 2025) present EPaxos*, a
 * simpler proved variant — teach the caveat, never the 2013
 * protocol as settled. No peer-reviewed LevelDB/RocksDB design
 * paper exists, so none is cited in D7; individual Jepsen reports
 * are case material, and Elle (Kingsbury & Alvaro, PVLDB 2021) is
 * the vetted methodology source in D10. Kreps et al. (NetDB 2011)
 * predates modern Kafka and is labeled as such. Non-overlap rule:
 * CAP slogans, quorum basics, Raft, Dynamo eventual consistency,
 * Spanner/TrueTime, Bigtable, GFS, and tail-latency mitigation
 * are System Design prerequisites and are not re-taught here.
 */

function src(title: string, url: string, kind: string): SourceLink {
  return { title, url, kind }
}

export const DISTRIBUTED_SOURCES = {
  flp: src("Fischer, Lynch & Paterson, “Impossibility of Distributed Consensus with One Faulty Process,” JACM 32(2), 1985", "https://doi.org/10.1145/3149.214121", "peer-reviewed paper"),
  dls: src("Dwork, Lynch & Stockmeyer, “Consensus in the Presence of Partial Synchrony,” JACM 35(2), 1988", "https://doi.org/10.1145/42282.42283", "peer-reviewed paper"),
  gilbertLynch: src("Gilbert & Lynch, “Brewer's Conjecture and the Feasibility of Consistent, Available, Partition-Tolerant Web Services,” ACM SIGACT News 33(2), 2002", "https://doi.org/10.1145/564585.564601", "peer-reviewed paper"),
  paxosSimple: src("Lamport, “Paxos Made Simple,” ACM SIGACT News 32(4), 2001", "https://doi.org/10.1145/568425.568433", "peer-reviewed paper"),
  paxosModeratelyComplex: src("van Renesse & Altinbuken, “Paxos Made Moderately Complex,” ACM Computing Surveys 47(3), 2015", "https://doi.org/10.1145/2673577", "peer-reviewed survey paper"),
  vrRevisited: src("Liskov & Cowling, “Viewstamped Replication Revisited,” MIT-CSAIL-TR-2012-021, 2012 (technical report, labeled)", "https://sands.kaust.edu.sa/classes/CS240/F18/papers/vr-revisited.pdf", "technical report (labeled)"),
  epaxos: src("Moraru, Andersen & Kaminsky, “There Is More Consensus in Egalitarian Parliaments,” SOSP 2013 (original EPaxos; correctness caveat — see Ryabinin et al. 2025)", "https://doi.org/10.1145/2517349.2517350", "peer-reviewed paper (correctness caveat)"),
  epaxosStar: src("Ryabinin, Gotsman & Sutra, “Making Democracy Work: Fixing and Simplifying Egalitarian Paxos,” OPODIS 2025", "https://doi.org/10.4230/LIPIcs.OPODIS.2025.22", "peer-reviewed paper"),
  pbft: src("Castro & Liskov, “Practical Byzantine Fault Tolerance,” OSDI 1999", "https://www.usenix.org/conference/osdi-99/practical-byzantine-fault-tolerance", "peer-reviewed paper"),
  hotstuff: src("Yin et al., “HotStuff: BFT Consensus with Linearity and Responsiveness,” PODC 2019", "https://doi.org/10.1145/3293611.3331591", "peer-reviewed paper"),
  lamportClocks: src("Lamport, “Time, Clocks, and the Ordering of Events in a Distributed System,” CACM 21(7), 1978", "https://doi.org/10.1145/359545.359563", "peer-reviewed paper"),
  chandyLamport: src("Chandy & Lamport, “Distributed Snapshots: Determining Global States of Distributed Systems,” ACM TOCS 3(1), 1985", "https://doi.org/10.1145/214451.214456", "peer-reviewed paper"),
  hlc: src("Kulkarni et al., “Logical Physical Clocks and Consistent Snapshots in Globally Distributed Databases,” OPODIS 2014", "https://doi.org/10.1007/978-3-319-14472-6_8", "peer-reviewed paper"),
  rfc5905: src("RFC 5905: Network Time Protocol Version 4", "https://www.rfc-editor.org/info/rfc5905/", "RFC"),
  linearizability: src("Herlihy & Wing, “Linearizability: A Correctness Condition for Concurrent Objects,” ACM TOPLAS 12(3), 1990", "https://doi.org/10.1145/78969.78972", "peer-reviewed paper"),
  sessionGuarantees: src("Terry et al., “Session Guarantees for Weakly Consistent Replicated Data,” PDIS 1994", "https://pages.cs.wisc.edu/~remzi/Classes/739/Fall2018/Papers/bayou-sessions94.pdf", "peer-reviewed paper"),
  cops: src("Lloyd et al., “Don't Settle for Eventual: Scalable Causal Consistency for Wide-Area Storage with COPS,” SOSP 2011", "https://doi.org/10.1145/2043556.2043563", "peer-reviewed paper"),
  shapiroCrdt: src("Shapiro et al., “Conflict-free Replicated Data Types,” SSS 2011", "https://doi.org/10.1007/978-3-642-24550-3_29", "peer-reviewed paper"),
  deltaCrdt: src("Almeida, Shoker & Baquero, “Delta State Replicated Data Types,” Journal of Parallel and Distributed Computing 111, 2018", "https://doi.org/10.1016/j.jpdc.2017.08.003", "peer-reviewed paper"),
  calm: src("Hellerstein & Alvaro, “Keeping CALM: When Distributed Consistency Is Easy,” CACM 63(9), 2020", "https://doi.org/10.1145/3369736", "peer-reviewed paper"),
  btree: src("Bayer & McCreight, “Organization and Maintenance of Large Ordered Indexes,” Acta Informatica 1, 1972", "https://doi.org/10.1007/BF00288683", "peer-reviewed paper"),
  lsm: src("O'Neil et al., “The Log-Structured Merge-Tree (LSM-Tree),” Acta Informatica 33, 1996", "https://doi.org/10.1007/s002360050048", "peer-reviewed paper"),
  rum: src("Athanassoulis et al., “Designing Access Methods: The RUM Conjecture,” EDBT 2016", "https://users.cs.utah.edu/~pandey/courses/cs6530/fall22/papers/indexdesign/rum.pdf", "peer-reviewed paper"),
  monkey: src("Dayan, Athanassoulis & Idreos, “Monkey: Optimal Navigable Key-Value Store,” SIGMOD 2017", "https://doi.org/10.1145/3035918.3035963", "peer-reviewed paper"),
  percolator: src("Peng & Dabek, “Large-scale Incremental Processing Using Distributed Transactions and Notifications,” OSDI 2010", "https://files.ifi.uzh.ch/dbtg/sdbs13/T13.0.pdf", "peer-reviewed paper"),
  calvin: src("Thomson et al., “Calvin: Fast Distributed Transactions for Partitioned Database Systems,” SIGMOD 2012", "https://doi.org/10.1145/2213836.2213838", "peer-reviewed paper"),
  kafkaNetdb: src("Kreps, Narkhede & Rao, “Kafka: a Distributed Messaging System for Log Processing,” NetDB 2011 (predates modern Kafka, labeled)", "https://course.ece.cmu.edu/~ece845/sp18/docs/kafka.pdf", "peer-reviewed workshop paper (predates modern Kafka, labeled)"),
  millwheel: src("Akidau et al., “MillWheel: Fault-Tolerant Stream Processing at Internet Scale,” PVLDB 6(11), 2013", "https://doi.org/10.14778/2536222.2536229", "peer-reviewed paper"),
  dataflow: src("Akidau et al., “The Dataflow Model,” PVLDB 8(12), 2015", "https://qconsf.com/sf2017/pvldb/vol8/p1792-Akidau.pdf", "peer-reviewed paper"),
  flinkState: src("Carbone et al., “State Management in Apache Flink,” PVLDB 10(12), 2017", "https://doi.org/10.14778/3137765.3137777", "peer-reviewed paper"),
  elle: src("Kingsbury & Alvaro, “Elle: Inferring Isolation Anomalies from Experimental Observations,” PVLDB 14(3), 2021", "https://doi.org/10.14778/3430915.3430918", "peer-reviewed paper"),
  awsFormal: src("Newcombe et al., “How Amazon Web Services Uses Formal Methods,” CACM 58(4), 2015", "https://doi.org/10.1145/2699417", "peer-reviewed paper"),
  specifyingSystems: src("Lamport, Specifying Systems: The TLA+ Language and Tools for Hardware and Software Engineers (Addison-Wesley, 2002)", "https://lamport.azurewebsites.net/tla/book.html", "canonical textbook"),
  ironfleet: src("Hawblitzel et al., “IronFleet: Proving Practical Distributed Systems Correct,” SOSP 2015", "https://doi.org/10.1145/2815400.2815428", "peer-reviewed paper"),
}

const ref =
  (sourceId: string) =>
  (locator: string): CitationFields => ({
    sourceRefs: [{ sourceId, locator }],
  })

export const flpRef = ref("flp-jacm-1985")
export const dlsRef = ref("dwork-lynch-stockmeyer-jacm-1988")
export const gilbertLynchRef = ref("brewer-cap-2002")
export const paxosSimpleRef = ref("lamport-paxos-made-simple-2001")
export const paxosModeratelyComplexRef = ref("van-renesse-altinbuken-paxos-moderately-complex-2015")
export const vrRevisitedRef = ref("liskov-cowling-vr-revisited-2012")
export const epaxosRef = ref("moraru-epaxos-sosp-2013")
export const epaxosStarRef = ref("ryabinin-epaxos-star-opodis-2025")
export const pbftRef = ref("castro-liskov-pbft-osdi-1999")
export const hotstuffRef = ref("yin-hotstuff-podc-2019")
export const lamportClocksRef = ref("lamport-time-clocks-cacm-1978")
export const chandyLamportRef = ref("chandy-lamport-snapshots-tocs-1985")
export const hlcRef = ref("kulkarni-hlc-opodis-2014")
export const rfc5905Ref = ref("rfc5905")
export const linearizabilityRef = ref("herlihy-wing-linearizability-toplas-1990")
export const sessionGuaranteesRef = ref("terry-session-guarantees-pdis-1994")
export const copsRef = ref("lloyd-cops-sosp-2011")
export const shapiroCrdtRef = ref("shapiro-crdt-sss-2011")
export const deltaCrdtRef = ref("almeida-delta-crdt-jpdc-2018")
export const calmRef = ref("hellerstein-alvaro-calm-cacm-2020")
export const btreeRef = ref("bayer-mccreight-btree-acta-1972")
export const lsmRef = ref("oneil-lsm-tree-acta-1996")
export const rumRef = ref("athanassoulis-rum-edbt-2016")
export const monkeyRef = ref("dayan-monkey-sigmod-2017")
export const percolatorRef = ref("peng-dabek-percolator-osdi-2010")
export const calvinRef = ref("thomson-calvin-sigmod-2012")
export const kafkaNetdbRef = ref("kreps-kafka-netdb-2011")
export const millwheelRef = ref("akidau-millwheel-pvldb-2013")
export const dataflowRef = ref("dataflow-model-vldb-2015")
export const flinkStateRef = ref("carbone-flink-state-pvldb-2017")
export const elleRef = ref("kingsbury-alvaro-elle-pvldb-2021")
export const awsFormalRef = ref("newcombe-aws-formal-methods-cacm-2015")
export const specifyingSystemsRef = ref("lamport-specifying-systems-2002")
export const ironfleetRef = ref("hawblitzel-ironfleet-sosp-2015")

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
