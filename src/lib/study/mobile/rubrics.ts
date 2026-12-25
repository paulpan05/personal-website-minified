import type { PromptRubric, RubricCriterion } from '@/lib/study/types'
import { MOBILE_SOURCES } from './shared'

/**
 * Mobile rubric judging content for the PRACTICE prompts in
 * content.ts (M1, M2, M5, M7-M11). Rubrics judge artifact
 * properties — lifetime classification, state ownership,
 * evidence discipline, halt/rollback reasoning, decision
 * criteria — never agreement with the model answer's specific
 * choice (explicitly so for the M11 platform decision).
 * Scenario figures are hypothetical exercise assumptions.
 */

const c = (
  id: string,
  section: string,
  points: number,
  criterion: string,
  guidance: string,
): RubricCriterion => ({ id, section, criterion, points, guidance })

export const MOBILE_RUBRICS: PromptRubric[] = [
  {
    promptId: "mobile-lifecycle-trace",
    totalPoints: 100,
    criteria: [
      c("mlt-inventory", "inventory", 25, "State classified by lifetime with correct storage per class", "Strong: draft text and photo reference persistent, scroll/selection saved-state, focus transient; per-platform store named. Weak: everything in memory or everything in the database."),
      c("mlt-trace", "trace", 30, "Trace correct per platform, including no-callback kill", "Strong: background callbacks, kill with no guaranteed destroy/terminate, restoration path, rotation recreation [Android] vs scene behavior [iOS]. Weak: assumes cleanup callbacks run at kill."),
      c("mlt-loss", "loss-points", 25, "Every naive-design loss point found with a fix", "Strong: draft-in-view-state, photo URI without persisted permission/copy, sync queue in memory — each with storage fix. Weak: one generic “save state” claim."),
      c("mlt-branches", "branches", 20, "Denied/revoked permission and interruption paths handled", "Strong: usable denied path, re-check on return, interruption preserves draft. Weak: granted-path only."),
    ],
    modelAnswer: {
      "inventory": "Persistent: note draft text (autosaved to database as typed), photo copied into app container with metadata row, sync queue entries. Saved instance state: open note id, list scroll, editor selection. Transient: keyboard focus, picker presentation. [Android] Bundle/SavedStateHandle for the middle class; [iOS] scene state restoration. Secrets/tokens in Keychain/Keystore, not in any of the above.",
      "trace": "[Android] Background: onPause/onStop, draft already persisted by autosave; process kill: no further callbacks guaranteed, in-memory state gone. Return: process recreated, Activity restored with saved state, editor reloads draft from database. Rotation: Activity destroyed/recreated, ViewModel survives, saved state restores selection. [iOS] Scene backgrounds (sceneDidEnterBackground), suspension, jetsam kill without termination callback; relaunch restores scene + reloads persistent draft.",
      "loss-points": "Naive draft-in-view-state loses text at kill and rotation; photo content-URI without persisted grant/copy breaks after process death or permission revocation; in-memory sync queue loses pending uploads. Fixes: autosave drafts to the store, copy attachment into container (or persist URI permission), persist the sync queue (M6).",
      "branches": "Photo permission denied: editor remains usable, attachment entry explains and offers system picker/settings path; status re-checked on return because grants are revocable. Incoming call/interruption: draft already persisted, no special save path needed.",
    },
    sources: [MOBILE_SOURCES.appleLifecycle, MOBILE_SOURCES.androidActivity],
  },
  {
    promptId: "mobile-screen-decomposition",
    totalPoints: 100,
    criteria: [
      c("msd-components", "components", 20, "Decomposition by responsibility, reusable stateless leaves", "Strong: list, row, composer, banner separated; leaves stateless. Weak: one screen-sized component owning everything."),
      c("msd-state", "state", 30, "State hoisted to lowest common ancestor, single source per fact", "Strong: messages/composer/offline owned once, events up; no duplicated copies. Weak: per-component copies synced by callbacks."),
      c("msd-identity", "list", 25, "Stable row identity and media memory discipline", "Strong: message id keys, virtualization, downsampled images with byte-budget cache. Weak: index identity, full-resolution decode."),
      c("msd-a11y", "states-a11y", 25, "Complete screen states and accessibility contract", "Strong: loading/empty/error/offline designed; labels, 44pt/48dp targets, large-text layout. Weak: happy path plus spinner."),
    ],
    modelAnswer: {
      "components": "ConversationScreen (state holder wiring) -> MessageList, MessageRow (stateless), TypingIndicator, Composer (stateless: text value + events), OfflineBanner. Design-system components for buttons/banner/empty state.",
      "state": "Messages + send queue + connectivity owned by the screen state holder (ViewModel, M3) backed by the repository/database (M6); composer text hoisted to the screen because send enablement and draft persistence need it; per-row expanded state local to row keyed by message id. Values down, events up throughout.",
      "list": "Rows keyed by stable message id (never index); virtualized list; images downsampled to row size with byte-budgeted cache and memory-pressure eviction (M8); prepend history preserves scroll anchor by id.",
      "states-a11y": "Loading (skeleton), empty (no messages yet), error (retry), offline (cached messages + banner + queued sends marked pending), content. Every icon button labeled for VoiceOver/TalkBack, targets >=44pt/48dp, composer and rows survive largest text size without clipping.",
    },
    sources: [MOBILE_SOURCES.androidCompose, MOBILE_SOURCES.appleSwiftUi, MOBILE_SOURCES.appleHig],
  },
  {
    promptId: "mobile-storage-choice",
    totalPoints: 100,
    criteria: [
      c("mst-inventory", "inventory", 20, "Inventory complete with sizes/access patterns/sensitivity", "Strong: token, settings, records, photos, catalog, queue, cache each sized and classified. Weak: “store everything in the database.”"),
      c("mst-assignment", "assignment", 30, "Correct store per class on both platforms", "Strong: Keychain/Keystore token, DataStore/UserDefaults settings, SQLite records+queue, files for photos/catalog, evictable cache. Weak: secrets in preferences, blobs in DB."),
      c("mst-migrations", "migrations", 25, "Tested migrations from every shipped version, no destructive fallback", "Strong: migration tests with realistic old data, quarantine policy. Weak: destructive fallback or fresh-install-only testing."),
      c("mst-pressure", "pressure", 25, "Eviction/backup distinguishes cache from user data", "Strong: cache/catalog evictable and re-downloadable, user records/photos protected, backup inclusion decided per class. Weak: uniform policy."),
    ],
    modelAnswer: {
      "inventory": "Refresh token (secret, small); settings (small key-value); inspection records (50k structured, queried by date/site, user data); photos (large blobs, user data); reference catalog (200 MB searchable, re-downloadable); sync queue (structured, must survive kill); API response cache (evictable).",
      "assignment": "Token: [iOS] Keychain / [Android] Keystore-backed storage. Settings: UserDefaults/DataStore. Records + sync queue: SQLite via SwiftData/Room with indexes on access patterns, observable queries. Photos/catalog files in app container + metadata rows; catalog searchable via SQLite index. Response cache: disk cache with TTL/byte budget.",
      "migrations": "Schema versioned; every change ships a migration tested from each shipped version seeded with realistic data; invalid rows quarantined, never whole-store wipe; destructive fallback absent from production builds.",
      "pressure": "Eviction order: response cache, then catalog (re-download), never user records/photos/queue. Backup: user data included per platform rules, cache/catalog excluded, token excluded. Low-storage: block new photo capture with a clear message before writes fail.",
    },
    sources: [MOBILE_SOURCES.androidRoom, MOBILE_SOURCES.appleSwiftData, MOBILE_SOURCES.androidDataStore],
  },
  {
    promptId: "mobile-background-work-design",
    totalPoints: 100,
    criteria: [
      c("mbw-jobs", "jobs", 20, "Jobs classified by size/freshness/constraint tolerance", "Strong: downloads deferrable+unmetered, progress sync small+frequent, feed refresh daily window. Weak: everything immediate."),
      c("mbw-mechanisms", "mechanisms", 30, "Correct mechanism/constraints per platform, quota-aware", "Strong: [Android] WorkManager constraints/expedited sparingly, [iOS] BackgroundTasks + background URLSession; OS chooses timing. Weak: timers/polling, punctuality assumed."),
      c("mbw-reliability", "reliability", 25, "Unique work, backoff, resumable idempotent jobs", "Strong: KEEP/REPLACE per job, exponential backoff, resumable downloads, persisted queue. Weak: duplicate jobs, restart-from-zero."),
      c("mbw-freshness", "freshness", 25, "Push as hint and honest freshness promise", "Strong: silent push triggers fetch, foreground/launch sync covers throttling, promise stated as eventual. Weak: push as guaranteed data channel."),
    ],
    modelAnswer: {
      "jobs": "Downloads 50–200 MB: deferrable, unmetered preferred, resumable. Feed refresh: daily, small. Progress sync: tiny, frequent, loss-tolerant (latest wins). Notifications: user-visible on new episode.",
      "mechanisms": "[Android] WorkManager: downloads with unmetered+charging-optional constraints, unique work per episode; feed refresh periodic work with network constraint; progress sync expedited only when user-initiated. [iOS] background URLSession for downloads, BGAppRefresh/BGProcessing for feed, no assumption of exact timing on either platform.",
      "reliability": "Unique names with KEEP for downloads (REPLACE on re-request), exponential backoff honoring server Retry-After, range-resume downloads, all job state persisted so process death resumes rather than restarts; uploads idempotent (M4/M6).",
      "freshness": "Silent push = hint to fetch feed; throttling assumed, so launch/foreground also syncs. Promise: episodes appear eventually and on open; never “within X minutes” in background.",
    },
    sources: [MOBILE_SOURCES.androidWorkManager, MOBILE_SOURCES.appleBackgroundTasks, MOBILE_SOURCES.appleNotifications],
  },
  {
    promptId: "mobile-profile-diagnosis",
    totalPoints: 100,
    criteria: [
      c("mpd-ranking", "ranking", 25, "Ranking by user impact with evidence discipline", "Strong: kills/jank/startup ordered by harm, proven vs suggested separated, confirming measurement named. Weak: fix list without ranking or evidence."),
      c("mpd-startup", "startup-frames", 25, "Startup and jank causes correctly attributed and fixed", "Strong: synchronous SDK init deferred, first screen from local store, JSON parse off-main/precomputed, binding trivial. Weak: splash-screen or faster-library answers."),
      c("mpd-memory", "memory-battery", 25, "Memory/battery arithmetic and fixes", "Strong: decoded-size math (3000×2000×4 = 24 MB/image), downsample to cell, byte-budget cache, significant-change location, batched requests/radio tail. Weak: “use less memory.”"),
      c("mpd-gates", "gates", 25, "Budgets and measurement gates on representative devices", "Strong: cold-start/frame/memory budgets, low-end device, Macrobenchmark/Instruments in CI. Weak: flagship manual checks."),
    ],
    modelAnswer: {
      "ranking": "1) Memory kills (data loss/crash class): 480 MB peak with full-res decodes. 2) Jank 22% frames: main-thread parse+decode in binding. 3) Cold start 3.8 s: 1.7 s synchronous SDK init + network-gated first screen. 4) Battery: background location polling + 40 small calls. Profile proves timings/sizes; device representativeness and SDK necessity are suggested, to confirm on the median device.",
      "startup-frames": "Defer/lazy-init analytics/ads/crash off the first-frame path (ads after first frame or on demand); first screen renders cached local data immediately, refresh in background (M6). Parse JSON once in the data layer into row models; binding assigns views only; image decode off-main.",
      "memory-battery": "3000×2000 RGBA = 24 MB decoded per image vs 200×150 cell need (~120 KB): power-of-two downsample to cell size, byte-budgeted cache sized to device class with pressure eviction. Location: significant-change/geofence instead of per-minute polling. Batch 40 calls into few requests; cache with validators (M4) to cut radio wakeups/tails.",
      "gates": "Budgets: cold start, jank %, peak memory on a named low-end device; Macrobenchmark/Instruments in CI per release; halt staged rollout on regression (M10).",
    },
    sources: [MOBILE_SOURCES.androidPerformance, MOBILE_SOURCES.applePerformance, MOBILE_SOURCES.androidMacrobenchmark],
  },
  {
    promptId: "mobile-test-plan",
    totalPoints: 100,
    criteria: [
      c("mtp-pyramid", "pyramid", 20, "Pyramid allocation with economic rationale", "Strong: logic at host unit level, few device UI flows. Weak: mostly UI tests or no levels."),
      c("mtp-cases", "cases", 35, "Cases cover offline/conflict/migration/process-death", "Strong: deterministic conflict interleavings, upgrade from both schema versions with data, denied permission, kill-and-restore. Weak: happy path only."),
      c("mtp-ci", "ci", 20, "CI placement and flake discipline", "Strong: unit per commit, UI matrix nightly/release, quarantine-not-retry. Weak: everything manual or retry-to-green."),
      c("mtp-privacy", "privacy-a11y", 25, "Privacy declarations audited; a11y/perf checked", "Strong: SDK collection vs App Privacy/Data safety, VoiceOver/TalkBack + large text, startup/frame budgets. Weak: omitted."),
    ],
    modelAnswer: {
      "pyramid": "Host unit tests own reducer/state logic, validation, conflict resolution; integration tests own repository+database+migrations with fakes; device UI tests cover post-comment, attach-photo, offline-queue flows only. Snapshot tests pin comment states (pending/failed/offline/large-text).",
      "cases": "Reducer: submit gating, failure lockout analog, pending->acknowledged transitions. Sync: concurrent edit vs delete (tombstone), duplicate upload retry idempotency, deterministic interleavings. Migrations: seed both shipped schemas with realistic data, upgrade, verify. UI: denied photo permission, process kill mid-compose restores draft, airplane-mode queue then reconnect.",
      "ci": "Unit+integration per commit; UI/snapshot matrix per merge; device-lab + migration-from-oldest on release candidates. Flakes quarantined with owner and fix deadline, never retry-to-green.",
      "privacy-a11y": "Audit analytics/crash SDK collection against [iOS] App Privacy and [Android] Play Data safety before submission; symbol upload verified. Screen-reader pass, largest text, contrast/targets; startup/frame budgets on low-end device (M8).",
    },
    sources: [MOBILE_SOURCES.androidTesting, MOBILE_SOURCES.appleXctest, MOBILE_SOURCES.appleAppPrivacy],
  },
  {
    promptId: "mobile-release-plan",
    totalPoints: 100,
    criteria: [
      c("mrp-pre", "prerelease", 25, "Beta/migration/declaration readiness complete", "Strong: TestFlight/Play tracks, upgrade tests from shipped schemas, SDK privacy audit, signing verified. Weak: submit and see."),
      c("mrp-rollout", "rollout", 25, "Staged rollout with pre-registered halt thresholds", "Strong: percentages, crash/ANR/sync-error thresholds written before launch, owner watching. Weak: 100% immediately or thresholds invented after."),
      c("mrp-rollback", "rollback", 30, "Rollback correctly framed as flags + forward fix", "Strong: sync-engine kill switch, backward-compatible API window measured by client share, no store-downgrade fantasy. Weak: “revert the release.”"),
      c("mrp-upgrade", "upgrade-policy", 20, "Forced-upgrade/dropped-OS policy with measured impact", "Strong: 4% quantified, security/data-loss bar for forcing, graceful messaging. Weak: force everyone. "),
    ],
    modelAnswer: {
      "prerelease": "Internal -> closed beta (TestFlight external / Play closed track) with migration tests from every shipped schema, sync conflict suite, new SDK collection audited into App Privacy/Data safety, symbols/signing automated and verified. Review notes explain sync-engine change; policy specifics checked against the dated appendix (as of Dec 25, 2026).",
      "rollout": "Staged: 1% -> 5% -> 20% -> 50% -> 100% with dwell time per stage; halt thresholds pre-registered (crash-free drop, ANR/jetsam rise, sync-error rate, migration failure count) with a named owner and halt authority.",
      "rollback": "No downgrade exists: risky sync behavior behind a server kill switch/feature flag, schema migration reversible-or-quarantined by design, backend API compatible with old clients until measured share is negligible, forward-fix build prepared. Halting rollout stops new exposure only.",
      "upgrade-policy": "Dropped OS versions affect a measured 4%: communicate in-app before cutoff, keep backend/API working for them as long as safe, forced upgrade only if a security/data-loss flaw requires it — with clear messaging, never as routine release hygiene.",
    },
    sources: [MOBILE_SOURCES.playRelease, MOBILE_SOURCES.appleTestFlight, MOBILE_SOURCES.appleReviewGuidelines],
  },
  {
    promptId: "mobile-platform-decision",
    totalPoints: 100,
    criteria: [
      c("mpd-options", "options", 20, "Options framed by shared-code boundary", "Strong: native/KMP/RN/Flutter boundaries and what remains platform work in each. Weak: framework feature list."),
      c("mpd-criteria", "criteria", 30, "Criteria binding for this product/team, weighted honestly", "Strong: GPS/camera-ML/animation performance, accessibility value, TS strength vs no Swift, 6-month launch. Weak: generic pros/cons."),
      c("mpd-evidence", "evidence", 25, "Prototype plan measuring hardest surfaces on low-end devices", "Strong: camera ML + GPS background + animation prototypes, frame/battery/size thresholds pre-stated. Weak: vendor benchmarks as evidence."),
      c("mpd-decision", "decision", 25, "Decision with risks, longevity, incremental path, falsifiers", "Strong: stated decision, framework-longevity risk, add-to-app/shared-logic-first path, what evidence would flip it. Weak: conclusion without falsifiers."),
    ],
    modelAnswer: {
      "options": "Native: two UIs + duplicated logic, full platform inheritance. KMP: shared sync/domain logic, native UIs (Swift gap remains). React Native: TS team leverage, native views, native modules for GPS/camera-ML. Flutter: one Dart codebase, own-engine UI, Dart hiring/learning cost. All options keep signing/review/permissions/lifecycle duties.",
      "criteria": "Binding: background GPS reliability and camera-ML performance (native-module depth), accessibility as product value (inherited vs reimplemented), team TS strength/no Swift vs 6-month launch, animation fidelity. Vendor performance claims labeled claims, not evidence.",
      "evidence": "Prototype in the leading two options: background GPS track (battery, kill-resume), camera form-check (frame rate, ML latency), hero animation (jank %) on named low-end devices; pre-state pass thresholds and app-size/startup budgets before building.",
      "decision": "Example defensible decision: React Native for launch speed with native modules for GPS/camera, shared TS logic, accessibility audit gate; or KMP+native if prototypes show bridge costs. Either scores when criteria/evidence carry it. Incremental: shared logic boundary kept clean so UI can go native later; falsifier: prototype misses frame/battery thresholds.",
    },
    sources: [MOBILE_SOURCES.reactNativeDocs, MOBILE_SOURCES.flutterDocs, MOBILE_SOURCES.kmpDocs],
  },
]
