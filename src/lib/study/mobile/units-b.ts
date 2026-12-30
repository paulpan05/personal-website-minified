import type { Flashcard, QuizQuestion, StudyUnit } from '@/lib/study/types'
import {
  MOBILE_SOURCES,
  b,
  card,
  quiz,
  synth,
  androidDataStoreRef,
  androidMacrobenchmarkRef,
  androidOfflineFirstRef,
  androidPerformanceRef,
  androidRoomRef,
  androidWorkManagerRef,
  appleBackgroundTasksRef,
  appleNotificationsRef,
  applePerformanceRef,
  appleSwiftConcurrencyRef,
  appleSwiftDataRef,
  crdtStudyRef,
  ddiaRef,
  kotlinCoroutinesRef,
  shapiroCrdtRef,
  sqliteDocsRef,
} from './shared'

/**
 * Mobile units M5-M8 (roadmap Module 5). Coverage-derived
 * assessment, no quotas.
 *
 * Coverage map (claim -> assessment):
 *  M5 storage classes/migrations/transactions -> cards + quiz,
 *    exercise mobile-ex-schema-migration, rubric
 *    mobile-storage-choice.
 *  M6 offline-first/version vectors/CRDT/tombstones -> cards +
 *    quiz, exercise mobile-ex-sync-conflict.
 *  M7 structured concurrency/background rationing/push -> cards
 *    + quiz, exercise mobile-ex-work-scheduling, rubric
 *    mobile-background-work-design.
 *  M8 startup/frames/memory/images/battery -> cards + quiz,
 *    exercise mobile-ex-image-sizing, rubric
 *    mobile-profile-diagnosis.
 */

const U1 = "persistence-local-data"
const U2 = "offline-first-sync"
const U3 = "concurrency-background-work"
const U4 = "performance-memory-battery"

export const UNITS_B: StudyUnit[] = [
  {
    id: U1,
    title: "Persistence & local data",
    module: "Data",
    reading: "Apple SwiftData/Core Data documentation (official); Google Room/DataStore documentation (official); SQLite documentation (official). Assumes M3–M4. Concepts first, platform specifics labeled.",
    hours: 5,
    normalWeek: 5,
    accelerated: true,
    notes: [
      b("Choose storage by data class, not by habit: preferences/settings (small key-value: [Android] DataStore, [iOS] UserDefaults — never secrets or large data), structured/queryable records (SQLite via [Android] Room or [iOS] SwiftData/Core Data), files/blobs (app container files, database stores paths/metadata), secrets (Keychain/Keystore).", androidDataStoreRef("DataStore vs SharedPreferences; choosing storage")),
      b("SQLite is the on-device relational engine on both platforms: transactions, indexes, and constraints are the same discipline as server databases at smaller scale. Room/SwiftData/Core Data are mapping layers over it — they do not repeal indexing, N+1 query, or main-thread I/O costs.", sqliteDocsRef("SQLite documentation; transactions and query planning")),
      b("Schema migrations are a release feature: every schema change ships a tested migration from every version users actually run, because users upgrade from old versions and the store must never be wiped to make a release work. Destructive fallback is data loss with a flag name.", androidRoomRef("Migrating Room databases; testing migrations")),
      b("Model for the queries: entities, relations, and indexes follow access patterns (list by recency, search by prefix, join for detail). Denormalize deliberately for read-heavy screens; keep a single writable source per fact so sync (M6) has something coherent to replicate.", appleSwiftDataRef("Defining model data; relationships and schema design")),
      b("All disk I/O off the main thread, results delivered as observable streams ([Android] Flow from Room, [iOS] @Query/Observation): the UI renders the database, the database updates from network/sync, and no screen holds a stale private copy.", androidRoomRef("Room with Flow; observable queries")),
      b("Transactions make multi-row writes atomic: a crash or kill mid-write (M1) leaves either the old state or the new state, never half an order. Batch imports and sync application belong in one transaction per unit of consistency.", sqliteDocsRef("Atomic commit; transactions in SQLite")),
      b("Data at rest: platform file protection/encryption ([iOS] Data Protection classes, [Android] file-based encryption + Keystore keys) covers device theft; it does not cover backups, exports, or logging. Decide per data class what may leave the device (backup inclusion, M9 privacy).", synth("Original synthesis for persistence-local-data: at-rest protection scope from Apple/Android platform documentation.")),
      b("Cache vs source of truth: evictable cache data (images, API responses) must be distinguishable from user data that exists nowhere else. Storage-pressure eviction may delete the former; deleting the latter is data loss. Mark backup/exclusion and eviction policy per store.", synth("Original synthesis for persistence-local-data: cache vs user-data distinction from platform storage guidance.")),
    ],
    tradeoffs: [
      b("ORM/mapping layers (Room, SwiftData) give type safety, observable queries, and migration tooling, at the cost of abstraction leaks when queries get complex; raw SQLite gives control and makes every mistake yours. Default to the platform layer, drop down deliberately.", androidRoomRef("Room overview; compile-time query verification")),
      b("Normalizing keeps one writable copy per fact (sync-friendly) but costs joins on every list render; denormalizing speeds reads and multiplies update paths. On-device scale usually favors read-optimized models with disciplined writers.", synth("Original trade-off synthesis for persistence-local-data: normalization on device.")),
      b("Storing blobs in the database simplifies atomicity/backup and bloats every query/backup; files + metadata rows scale better and need orphan cleanup. Large media belongs in files.", sqliteDocsRef("Internal vs external BLOB storage guidance")),
    ],
    pitfalls: [
      b("Destructive migration fallback shipped to production: first schema change wipes every user’s local data.", androidRoomRef("Destructive migration fallback warning")),
      b("Main-thread database/file I/O: jank and [Android] StrictMode violations; on slow storage it becomes ANR/watchdog territory (M8).", androidRoomRef("Room threading; allowMainThreadQueries warning")),
      b("Secrets or tokens in UserDefaults/SharedPreferences/plain files instead of Keychain/Keystore (M4).", synth("Original pitfall synthesis for persistence-local-data from platform secure-storage guidance.")),
      b("Unbounded growth: caches, logs, and history tables with no eviction/TTL eventually fill the device and the OS deletes the app’s cache — or the user deletes the app.", synth("Original pitfall synthesis for persistence-local-data: storage growth management.")),
    ],
    sources: [MOBILE_SOURCES.appleSwiftData, MOBILE_SOURCES.androidRoom, MOBILE_SOURCES.androidDataStore, MOBILE_SOURCES.sqliteDocs],
  },
  {
    id: U2,
    title: "Offline-first & sync",
    module: "Data",
    reading: "Google Guide to App Architecture: offline-first (official); Kleppmann, Designing Data-Intensive Applications, replication chapters; Shapiro et al., Conflict-free Replicated Data Types (SSS 2011) and the INRIA CRDT study. Assumes M4–M5. Cross-link: distributed-deep D6 treats CRDTs formally.",
    hours: 6,
    normalWeek: 6,
    accelerated: true,
    notes: [
      b("Offline-first architecture: the local database is the source of truth the UI reads; the network is a synchronization mechanism that updates the local store, not a data source screens wait on. The app is fully usable offline for everything already synced, and writes queue for upload.", androidOfflineFirstRef("Offline-first architecture; local source of truth")),
      b("Writes go to the local store first (optimistic), marked dirty/pending, then a sync queue uploads them when connectivity allows. The UI shows pending state honestly; a write is not 'saved to server' until acknowledged, and the distinction matters for sharing/collaboration features.", androidOfflineFirstRef("Write path; queued writes and sync")),
      b("Sync needs identity and versioning per record: stable client-generated ids (UUIDs) so offline creates do not collide, plus a version/timestamp/vector per record so both sides can tell what changed and what conflicts. Server-assigned integer ids cannot be minted offline.", synth("Original synthesis for offline-first-sync: identity/versioning requirements derived from DDIA replication and offline-first guidance.")),
      b("Conflict resolution is a product decision with a mechanism: last-writer-wins (simple, silently loses edits, clock-skew sensitive), server-wins/client-wins, field-level merge, manual resolution UI, or CRDTs where the data type allows merge without coordination. Choose per data type; 'the server decides' is still a choice with user-visible loss.", ddiaRef("Replication chapters: multi-leader conflict handling")),
      b("CRDTs (Shapiro et al.) make replicas converge without coordination by construction: state-based (CvRDT) merge is a semilattice join — commutative, associative, idempotent — and operation-based (CmRDT) requires causal delivery. Counters, sets, and registers have standard CRDT forms; arbitrary documents are where it gets hard (see D6).", shapiroCrdtRef("§2, Strong eventual consistency; CvRDT/CmRDT definitions")),
      b("Version vectors track causality per replica: comparing vectors distinguishes 'happened after' (safe to overwrite) from 'concurrent' (true conflict needing merge/resolution). Wall-clock timestamps cannot make that distinction under clock skew.", ddiaRef("Replication chapters: detecting concurrent writes, version vectors")),
      b("Tombstones: deletes must replicate as records, not absence, or a stale replica resurrects deleted data on next sync. Tombstones are garbage-collected only when all replicas have seen them — which needs replica tracking or a retention horizon.", synth("Original synthesis for offline-first-sync: tombstone requirement derived from DDIA replication/deletion discussion.")),
      b("Sync transport discipline: delta sync (changes since a token/version) over full snapshots, idempotent upload batches (M4 idempotency keys) so retries after timeout are safe, resumable transfers, and backoff under OS background limits (M7).", androidOfflineFirstRef("Synchronization strategies; delta and pull/push sync")),
      b("Eventual-consistency UX: show sync state (synced/pending/conflict), make conflicts resolvable where data matters, and never silently discard a user’s offline edit. The consistency model is a user-facing feature, not only a protocol.", synth("Original synthesis for offline-first-sync: UX consequences of eventual consistency from offline-first guidance.")),
    ],
    tradeoffs: [
      b("Last-writer-wins is trivial to implement and loses concurrent edits silently, with clock skew deciding winners; CRDT/field-merge preserves edits at the cost of data-model constraints and metadata growth. Match mechanism to data value: settings can LWW, documents cannot.", shapiroCrdtRef("§3, CRDT constructions and metadata trade-offs")),
      b("Optimistic local writes make the app feel instant offline and create pending/conflict states the UI must explain; pessimistic server-first writes are simpler to reason about and unusable without connectivity.", androidOfflineFirstRef("Offline-first trade-offs; optimistic writes")),
      b("Delta sync saves bandwidth/battery and needs change tracking + tombstones + token management; full-snapshot sync is simple and collapses as data grows. Start delta-capable in the data model even if v1 syncs snapshots.", synth("Original trade-off synthesis for offline-first-sync: delta vs snapshot sync.")),
    ],
    pitfalls: [
      b("Deleting rows locally with no tombstone: the next sync from another device resurrects them.", synth("Original pitfall synthesis for offline-first-sync: resurrection without tombstones.")),
      b("Using wall-clock last-writer-wins across devices with skewed clocks: the 'later' edit loses because its clock was behind.", ddiaRef("Replication chapters: last-write-wins and clock skew")),
      b("Non-idempotent sync upload retried after timeout duplicates records server-side (M4).", synth("Original pitfall synthesis for offline-first-sync applying RFC 9110 idempotency to sync batches.")),
      b("Treating 'offline' as an error screen instead of a normal mode: the first tunnel/flight/airplane-mode user finds the app empty despite a full local database.", androidOfflineFirstRef("Offline-first: reading local data without network")),
    ],
    sources: [MOBILE_SOURCES.androidOfflineFirst, MOBILE_SOURCES.ddia, MOBILE_SOURCES.shapiroCrdt, MOBILE_SOURCES.crdtStudy],
  },
  {
    id: U3,
    title: "Concurrency & background work",
    module: "Foundations",
    reading: "Apple Swift Concurrency, BackgroundTasks, and UserNotifications documentation (official); Google Kotlin coroutines and WorkManager documentation (official). Assumes M3, M6. Concepts first, platform specifics labeled.",
    hours: 5,
    normalWeek: 7,
    accelerated: false,
    notes: [
      b("The main thread renders UI and handles input; blocking it drops frames (jank), and blocking it long enough triggers [Android] ANR / [iOS] watchdog termination. All I/O, parsing, and heavy compute run off-main; results hop back for UI update.", androidWorkManagerRef("Threading guidance; main-thread rules")),
      b("Structured concurrency: [iOS] Swift async/await with task groups and actors, [Android] Kotlin coroutines with scopes and dispatchers. Child tasks are cancelled with their parent, errors propagate, and lifetimes are lexical — the fix for fire-and-forget callbacks leaking past screen death.", kotlinCoroutinesRef("Structured concurrency; coroutine scopes and cancellation")),
      b("Cancellation is cooperative: cancelling a task sets a flag/checkpoint; long loops and blocking calls must check cancellation or they run to completion anyway. Screen-scoped work cancels when the screen leaves; app-scoped work (sync, upload) must not.", appleSwiftConcurrencyRef("Task cancellation; cooperative cancellation checks")),
      b("Shared mutable state needs isolation: [iOS] actors serialize access, [Android] confinement to a dispatcher/flow or synchronization. Data races on mobile present as intermittent corruption and crashes that never reproduce in the debugger.", appleSwiftConcurrencyRef("Actors; data-race safety in Swift concurrency")),
      b("Background execution is rationed by the OS for battery: [iOS] BackgroundTasks (app refresh / processing windows the system schedules), [Android] WorkManager (deferrable, constraint-based: network, charging, idle) with expedited quotas. Design work as deferrable and resumable; the OS chooses when, not you.", androidWorkManagerRef("WorkManager: deferrable work and constraints")),
      b("Unique work policies prevent duplicate background jobs: keep existing, replace, or append/chain ([Android] ExistingWorkPolicy; the same discipline applies to [iOS] scheduled tasks). Enqueueing sync on every launch without uniqueness multiplies uploads and battery cost.", androidWorkManagerRef("Unique work; ExistingWorkPolicy")),
      b("Push notifications are a wake-up hint, not a data channel: payloads are small, delivery is best-effort and throttled (silent pushes especially), and the app must fetch/validate actual data on receipt. [iOS] APNs / [Android] FCM; user-visible notifications need permission (M1) and honest content.", appleNotificationsRef("UserNotifications; remote notifications and delivery limits")),
      b("Work scheduling under limits: batch deferrable work, require unmetered network/charging for large transfers, back off failures exponentially (M4), and make every job idempotent and resumable from persisted state — the process may die between any two steps (M1).", androidWorkManagerRef("Constraints, backoff, and retry in WorkManager")),
    ],
    tradeoffs: [
      b("Expedited/immediate background work improves freshness and burns quota/battery; deferrable constraint-based work is battery-friendly and eventually-consistent. Freshness requirements per job decide, not developer impatience.", androidWorkManagerRef("Expedited work and quotas")),
      b("Fine-grained tasks/actors isolate state cleanly and add hop overhead and reentrancy surprises; coarse confinement (one serial executor for the data layer) is simpler and can bottleneck. Isolate at data-layer boundaries first.", appleSwiftConcurrencyRef("Actors; reentrancy and isolation trade-offs")),
      b("Polling is simple and battery-expensive and usually stale; push-triggered fetch is timely and best-effort. Push as hint + sync on launch/foreground covers both failure modes.", synth("Original trade-off synthesis for concurrency-background-work: polling vs push.")),
    ],
    pitfalls: [
      b("Fire-and-forget global tasks capturing screens: work outlives the UI, updates dead views, leaks. Scope tasks to screen/app lifetime deliberately.", kotlinCoroutinesRef("Coroutine scopes; lifecycle-aware launching")),
      b("Assuming background work runs at the scheduled time: both platforms treat it as a window under OS discretion; correctness must not depend on punctuality.", appleBackgroundTasksRef("BGTaskScheduler; system-scheduled execution windows")),
      b("Treating a silent push as guaranteed delivery for sync correctness; throttled/dropped pushes then mean permanently stale data. Sync also on foreground/launch.", appleNotificationsRef("Silent notifications; throttling and best-effort delivery")),
      b("Blocking the main thread on a lock/semaphore waiting for background work — deadlock/jank/ANR instead of async suspension.", kotlinCoroutinesRef("Blocking vs suspending; dispatchers")),
    ],
    sources: [MOBILE_SOURCES.appleSwiftConcurrency, MOBILE_SOURCES.appleBackgroundTasks, MOBILE_SOURCES.kotlinCoroutines, MOBILE_SOURCES.androidWorkManager],
  },
  {
    id: U4,
    title: "Performance, memory & battery",
    module: "Quality & release",
    reading: "Apple Xcode Instruments/performance documentation (official); Google Android performance and Macrobenchmark documentation (official). Assumes M2, M7. Concepts first, platform specifics labeled.",
    hours: 5,
    normalWeek: 8,
    accelerated: false,
    notes: [
      b("Measure before optimizing: profile on real, low-end devices with release builds ([iOS] Instruments Time Profiler/hangs, [Android] Perfetto/Macrobenchmark). Debug-build and flagship-only numbers mislead; the median user device is the target.", androidMacrobenchmarkRef("Macrobenchmark; measuring startup and frame timing")),
      b("Startup is a budget: cold start (process creation + app init + first frame) vs warm/hot start. Defer non-essential initialization, lazy-load features, and keep the first screen’s data path local (M6) — every synchronous SDK init on the launch path is paid by every user every cold start.", androidPerformanceRef("App startup time; cold/warm/hot starts")),
      b("Frame rendering: 60/120 Hz displays give ~16.7/8.3 ms per frame; work on the main thread (layout, image decode, JSON parsing) past budget is jank. [Android] jank stats/FrameMetrics and [iOS] hitch-rate metrics quantify it; fix by moving work off-main, simplifying layout, and virtualizing lists (M2).", androidPerformanceRef("Rendering performance; jank and frame budgets")),
      b("Memory pressure is an OS event, not a suggestion: [iOS] memory warnings and jetsam termination, [Android] low-memory killer and onTrimMemory. Caches must be evictable and sized to device class; holding decoded full-resolution images is the classic blow-up.", applePerformanceRef("Memory performance; responding to memory pressure")),
      b("Image pipelines dominate memory: decoded size = width × height × bytes-per-pixel regardless of compressed file size. Downsample to display size (power-of-two sampling), cache decoded bitmaps with a byte budget, and never decode full-resolution photos into list rows.", androidPerformanceRef("Loading large bitmaps; downsampling and bitmap memory")),
      b("Battery cost is wakeups, radio, GPS, and CPU: batch network work (M7 constraints), avoid polling, use significant-change location over continuous GPS where possible, and remember the radio tail energy after each transfer — many small requests cost more than one batched request.", synth("Original synthesis for performance-memory-battery: battery cost model derived from platform power guidance.")),
      b("Network cost is user money and latency: payload size, request count, and cache hit rate (M4) are performance features. Compress, paginate, send deltas, and measure bytes per session on metered connections.", synth("Original synthesis for performance-memory-battery: network cost from RFC 9111 caching and platform guidance.")),
      b("Regression discipline: startup/frame/memory metrics in CI or release gates (Macrobenchmark, Instruments signposts), budgets per metric, and bisection when a release regresses. Performance without a gate decays one feature at a time.", androidMacrobenchmarkRef("Benchmarking in CI; baseline profiles and regression detection")),
    ],
    tradeoffs: [
      b("Preloading/prefetching hides latency and costs memory, battery, and data for content never viewed; on-demand loading is lean and slower at tap time. Prefetch by probability and cost class, on unmetered/charging where possible.", synth("Original trade-off synthesis for performance-memory-battery: prefetch economics.")),
      b("Larger caches speed repeat views and invite memory-pressure kills; smaller caches survive and refetch. Size caches as a fraction of device memory class with pressure eviction, not a fixed MB number for all devices.", applePerformanceRef("Cache sizing under memory pressure")),
      b("Higher-fidelity visuals/animation sell the product and cost frame budget on low-end devices; adaptive quality by device capability beats one setting tuned on a flagship.", synth("Original trade-off synthesis for performance-memory-battery: adaptive quality.")),
    ],
    pitfalls: [
      b("Optimizing from intuition or debug builds on a flagship: the bottleneck is elsewhere and the median device never sees the win.", androidMacrobenchmarkRef("Measuring with release builds on representative devices")),
      b("Decoding full-resolution images into thumbnails: a 4000×3000 photo is ~48 MB decoded (RGBA) regardless of its 2 MB JPEG size.", androidPerformanceRef("Bitmap memory: decoded size calculation")),
      b("Synchronous third-party SDK initialization on the cold-start path, multiplied by every SDK the app embeds.", androidPerformanceRef("Startup: deferring initialization")),
      b("Polling location/network in background: battery drain that users attribute to your app in OS battery settings — and uninstall.", synth("Original pitfall synthesis for performance-memory-battery: background polling cost.")),
    ],
    sources: [MOBILE_SOURCES.applePerformance, MOBILE_SOURCES.androidPerformance, MOBILE_SOURCES.androidMacrobenchmark],
  },
]

export const CARDS_B: Flashcard[] = [
  card(U1, "storage-choice", "Match data class to store: settings, records, media, secrets.", "Settings: DataStore/UserDefaults. Structured records: SQLite via Room/SwiftData/Core Data. Media: files + metadata rows. Secrets: Keychain/Keystore.", androidDataStoreRef("Choosing local storage")),
  card(U1, "migration-rule", "The migration rule for shipped apps.", "Every schema change ships a tested migration from every version in the field; destructive fallback is data loss, never a release strategy.", androidRoomRef("Migrating Room databases")),
  card(U1, "observable-db", "Why should UI observe the database instead of holding copies?", "Single source of truth: sync/network write the store, UI re-renders from observable queries; no stale private copies to reconcile.", androidRoomRef("Observable queries with Flow")),
  card(U1, "transaction", "What does a transaction guarantee under process kill mid-write?", "Atomicity: old state or new state, never a partial multi-row write — essential because the OS can kill the process at any point (M1).", sqliteDocsRef("Atomic commit in SQLite")),
  card(U1, "cache-vs-truth", "Cache data vs user data: the operational difference.", "Cache is evictable/rebuildable; user data may exist nowhere else. Eviction, backup, and storage-pressure policies must treat them differently.", synth("Original card synthesis for persistence-local-data.")),
  card(U1, "orm-layer", "What do Room/SwiftData not repeal?", "SQLite realities: indexing, N+1 queries, main-thread I/O costs, migration discipline. They are mapping layers, not a different database.", sqliteDocsRef("Query planning; indexes")),
  card(U1, "at-rest", "What does platform at-rest encryption not cover?", "Backups/exports, logs, and data already decrypted in memory or shared to other apps. Per-class backup/egress decisions still required (M9).", synth("Original card synthesis for persistence-local-data from platform protection docs.")),
  card(U2, "local-truth", "Offline-first: what is the source of truth and what is the network?", "Local database is the UI’s source of truth; network is a sync mechanism updating that store. Screens never wait on the network for already-synced data.", androidOfflineFirstRef("Offline-first architecture")),
  card(U2, "client-ids", "Why client-generated UUIDs for offline-created records?", "Server integer ids cannot be minted offline without collision; stable client ids let creates queue and sync idempotently.", synth("Original card synthesis for offline-first-sync: offline identity.")),
  card(U2, "version-vector", "What can a version vector distinguish that a timestamp cannot?", "Causal order vs true concurrency: happened-after (safe overwrite) vs concurrent (conflict). Timestamps under clock skew cannot.", ddiaRef("Replication: version vectors and concurrent writes")),
  card(U2, "crdt-join", "State-based CRDT merge must be which three properties?", "Commutative, associative, idempotent (semilattice join) — replicas converge regardless of merge order or duplication: strong eventual consistency.", shapiroCrdtRef("§2, CvRDT definition and convergence")),
  card(U2, "tombstone", "Why replicate deletes as tombstones?", "Absence is indistinguishable from not-yet-synced; without tombstones stale replicas resurrect deleted records. GC only after all replicas pass the delete.", synth("Original card synthesis for offline-first-sync: tombstones.")),
  card(U2, "lww-loss", "Last-writer-wins: mechanism and failure mode.", "Highest timestamp wins; concurrent edits are silently lost and clock skew can make the truly later edit lose. Acceptable for low-value settings, not documents.", ddiaRef("Replication: last-write-wins conflict resolution")),
  card(U2, "pending-ux", "What must the UI show for offline writes?", "Pending vs acknowledged state, sync/conflict status, and a resolution path — never silently discard an offline edit.", androidOfflineFirstRef("Sync state and user-facing consistency")),
  card(U3, "main-thread", "Main-thread rule and its violation costs.", "UI/input only; I/O and heavy compute off-main. Violations: jank, [Android] ANR, [iOS] watchdog kill.", androidWorkManagerRef("Main-thread rules")),
  card(U3, "structured", "What does structured concurrency guarantee?", "Child tasks live within parent scope: cancellation and errors propagate, lifetimes are lexical — no orphaned fire-and-forget work past screen death.", kotlinCoroutinesRef("Structured concurrency")),
  card(U3, "cooperative-cancel", "Cancellation is cooperative — meaning?", "Cancelling sets a flag; code must check at suspension points/loops or it keeps running. Blocking calls ignore cancellation until they return.", appleSwiftConcurrencyRef("Task cancellation")),
  card(U3, "deferrable", "How do [iOS] BackgroundTasks and [Android] WorkManager ration background work?", "OS-scheduled windows/constraints (network, charging, idle) with quotas; work must be deferrable, resumable, idempotent. The OS picks when.", androidWorkManagerRef("Deferrable work and constraints")),
  card(U3, "unique-work", "Unique-work policies and why they exist.", "Keep / replace / append for named work, preventing duplicate sync/upload jobs from repeated enqueueing.", androidWorkManagerRef("Unique work policies")),
  card(U3, "push-hint", "Push notifications: channel or hint?", "Hint: small, best-effort, throttled (silent especially). Fetch and validate real data on receipt; also sync on launch/foreground.", appleNotificationsRef("Remote notification delivery limits")),
  card(U3, "actor", "What problem do actors / dispatcher confinement solve?", "Serialized access to shared mutable state, preventing data races that present as intermittent corruption.", appleSwiftConcurrencyRef("Actors and isolation")),
  card(U4, "frame-budget", "Frame budget at 60 Hz and 120 Hz, and what breaks it.", "~16.7 ms / ~8.3 ms per frame; main-thread layout, decode, or parsing past budget is jank. Move work off-main, simplify layout, virtualize lists.", androidPerformanceRef("Frame timing and jank")),
  card(U4, "decoded-size", "Decoded image memory formula and the downsampling rule.", "width × height × bytes-per-pixel (RGBA = 4), independent of compressed size. Downsample (power-of-two) to display size before decode.", androidPerformanceRef("Loading large bitmaps efficiently")),
  card(U4, "cold-start", "Cold vs warm start, and the cold-start budget rule.", "Cold: process creation + init + first frame. Defer/lazy-init everything not needed for first frame; local data path for first screen.", androidPerformanceRef("App startup time")),
  card(U4, "memory-pressure", "How do the platforms signal memory pressure and what must caches do?", "[iOS] memory warnings/jetsam, [Android] onTrimMemory/low-memory killer. Caches evict under pressure and size to device class.", applePerformanceRef("Responding to memory warnings")),
  card(U4, "radio-tail", "Why do many small requests cost more battery than one batched request?", "Radio tail energy: the modem stays in high-power state after each transfer; batching amortizes wakeups and tails.", synth("Original card synthesis for performance-memory-battery: radio energy model.")),
  card(U4, "measure-first", "Performance work rule zero.", "Profile release builds on representative low-end devices ([iOS] Instruments, [Android] Macrobenchmark/Perfetto) before optimizing; gate regressions in CI.", androidMacrobenchmarkRef("Benchmark methodology")),
  card(U4, "cache-sizing", "How should cache size be chosen across devices?", "As a fraction of device memory class with pressure eviction — not one fixed MB value for flagship and budget devices alike.", applePerformanceRef("Memory cache sizing")),
]

export const QUIZ_B: QuizQuestion[] = [
  quiz(U1, "wipe-upgrade", "After an update, users’ local notes vanish but the app works. Likely cause?", ["SQLite file corruption caused by the installer", "A destructive migration fallback wiped the data", "Users deleted the notes while updating the app", "The OS evicted the notes from the app’s cache"], 1, "A schema bump with destructive fallback deletes the database by design. Notes are user data, not cache, so eviction does not explain it.", androidRoomRef("Destructive migration fallback")),
  quiz(U1, "settings-store", "Where should a 50 MB downloaded catalog with search live?", ["UserDefaults or DataStore, as one serialized value", "SQLite with indexes, or files plus metadata", "Keychain or Keystore, so the data stays protected", "Saved instance state, so it survives recreation"], 1, "Queryable structured data belongs in SQLite (Room/SwiftData); key-value stores and secure storage are sized/purposed for small values and secrets; saved state is restoration data.", androidDataStoreRef("Storage selection guidance")),
  quiz(U1, "main-thread", "List scrolling stutters when each row reads a file synchronously. Fix class?", ["Enlarge the cache so that each file is read less often", "Move the I/O off the main thread", "Disable scroll animations", "Store the files as database rows and query them per row"], 1, "Main-thread I/O blocks frame rendering. Async delivery via observable state, with media prefetched or downsampled (M8), is the fix; cache size and storage location do not unblock the thread.", androidRoomRef("Threading and main-thread queries")),
  quiz(U1, "blob-choice", "Storing 200 MB of videos as database BLOBs causes slow backups and queries. Better design?", ["Compress the database file", "Keep videos as files, with metadata rows and orphan cleanup", "Split the BLOBs across several smaller tables", "Encode the videos into the key-value store"], 1, "Large blobs belong in files in the app container; the database holds metadata (path, size, hash), with orphan cleanup. Compression does not fix backup/query bloat architecture.", sqliteDocsRef("BLOB storage guidance")),
  quiz(U2, "resurrect", "A note deleted on the phone reappears after the tablet syncs. Cause?", ["Clock skew made the tablet’s older copy look newer to sync", "No tombstone was recorded, so the tablet re-uploaded it", "A CRDT merge bug reverted the phone’s delete operation", "The two devices generated colliding UUIDs for the note"], 1, "A local delete is only an absence. Without a replicated tombstone, deletion cannot propagate and stale replicas resurrect data. Skew affects LWW winners, not resurrection.", synth("Original quiz synthesis for offline-first-sync: tombstone resurrection.")),
  quiz(U2, "concurrent", "Two devices edit the same record offline; version vectors are incomparable. Meaning?", ["One edit is newer, and its vector identifies which", "The edits are concurrent and need conflict resolution", "A version vector was corrupted and must be discarded", "The replicas are out of sync and must be fully re-seeded"], 1, "Incomparable vectors are the definition of concurrency. Overwriting either side loses an edit; merge/CRDT/manual resolution applies.", ddiaRef("Replication: detecting concurrent writes")),
  quiz(U2, "offline-empty", "In airplane mode the app shows an error instead of yesterday’s synced content. Architecture flaw?", ["The cache is too small to hold a full day of content", "Screens read the network, not a local source of truth", "Requests lack a retry policy with exponential backoff", "The auth token expired while the device was offline"], 1, "Offline-first means UI reads the local store; network failure should degrade to stale-with-indicator, not empty.", androidOfflineFirstRef("Reading local data offline")),
  quiz(U2, "crdt-fit", "Which data fits a CRDT best?", ["A bank balance that must never be overdrawn", "A shared set of tags edited on many devices", "A username that must be unique across all users", "A seat booking that only one person may hold"], 1, "Counters/sets/registers have standard CRDTs. Invariants like no-overdraft or uniqueness need coordination — CRDTs cannot enforce them under partition.", crdtStudyRef("CRDT constructions; limits under invariants")),
  quiz(U3, "anr", "[Android] ANR dialogs after adding a synchronous database query on button tap. Cause/fix?", ["The database is too large; delete old rows to shrink it", "The main thread is blocked on I/O; move the query off it", "Taps are queuing up; debounce the button’s click handler", "A storage permission is missing; request it before querying"], 1, "Main-thread I/O blocks input handling past the ANR threshold. Async data layer (M5) is the fix.", androidWorkManagerRef("Main thread and ANR")),
  quiz(U3, "bg-punctual", "A nightly sync scheduled for 02:00 sometimes runs at 05:00 or not until launch. Bug?", ["Yes, a scheduler defect; switch to an exact repeating timer", "No, background run windows are at the OS’s discretion", "Yes, but only on iOS, since Android honors exact times", "Yes, a missed wake-up; poll every minute until it runs"], 1, "Both platforms ration background execution, so the design must tolerate delay and also sync on foreground. Polling burns battery and still is not guaranteed.", appleBackgroundTasksRef("Background task scheduling windows")),
  quiz(U3, "cancel-loop", "Cancelling a task does not stop its CPU loop. Why?", ["Cancellation only takes effect for tasks started on the main thread", "The loop never checks for cancellation or suspends", "The task’s thread must be interrupted by the OS scheduler instead", "Loops can never be cancelled"], 1, "Cancellation is cooperative: a flag checked at suspension/cancellation points; a tight loop must check explicitly.", kotlinCoroutinesRef("Cancellation and cooperative checks")),
  quiz(U3, "silent-push", "Data is stale for users who rarely open the app; sync relies on silent pushes. Fix?", ["Send larger payloads so each push carries all the data", "Treat push as a hint and also sync on other triggers", "Send silent pushes more often so that some get through", "Require notification permission so none are throttled"], 1, "Silent pushes are throttled/best-effort and cannot carry correctness. Layered triggers (push hint + foreground + WorkManager/BackgroundTasks) cover the gaps.", appleNotificationsRef("Silent push throttling")),
  quiz(U4, "oom-photo", "App is killed viewing a photo grid; each JPEG is only ~2 MB. Likely cause?", ["Corrupt JPEG files make the decoder leak memory on each retry", "Full-resolution bitmaps are decoded; downsample to cell size", "Too many grid columns create more views than memory can hold", "The image cache is too small; raise its limit to hold all JPEGs"], 1, "Compressed size is irrelevant; decoded size rules memory (~48 MB each at 4000×3000 RGBA). Downsampling + byte-budgeted cache is the fix.", androidPerformanceRef("Bitmap downsampling")),
  quiz(U4, "slow-start", "Cold start regressed 800 ms after adding analytics/crash/ads SDKs. First move?", ["Rewrite the launch code in a lower-level language", "Profile the launch path and defer non-essential SDK init", "Show the splash screen until every SDK is ready", "Shrink the app binary and re-measure cold start"], 1, "Synchronous init on the launch path is the usual cause; measure, then defer. A longer splash hides nothing and worsens perceived start.", androidPerformanceRef("Startup optimization; deferred init")),
  quiz(U4, "jank-scroll", "Scroll jank with JSON parsing inside row binding. Fix class?", ["Swap in a faster JSON library for row binding", "Parse off-main and bind precomputed row models", "Disable list recycling so each row parses once", "Raise the display refresh rate while scrolling"], 1, "Row binding is main-thread frame work; precompute models once in the data layer and keep binding to view assignment. Library speed does not change the threading architecture.", androidPerformanceRef("Rendering; main-thread work")),
  quiz(U4, "battery-drain", "OS battery settings blame your app; it polls location every minute in background. Fix?", ["Poll every 30 seconds so each fix is more accurate", "Replace polling with geofences and batched work", "Ask the OS to hide the app from battery settings", "Request a battery-optimization exemption for all users"], 1, "Background polling is the drain. Significant-change or geofence location and constraint-based deferrable work (M7) exist precisely for this; exemption requests are policy-sensitive and do not fix cost.", synth("Original quiz synthesis for performance-memory-battery: background location cost.")),
]
