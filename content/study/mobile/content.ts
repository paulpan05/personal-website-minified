import type {
  Flashcard,
  PracticePrompt,
  QuizQuestion,
  StudyUnit,
} from '@/lib/study/types'
import { CARDS_A, QUIZ_A, UNITS_A } from './units-a'
import { CARDS_B, QUIZ_B, UNITS_B } from './units-b'
import { CARDS_C, QUIZ_C, UNITS_C } from './units-c'
import { MOBILE_SOURCES, synth } from './shared'

export { MOBILE_EXERCISES } from './exercises'
export { MOBILE_SOURCES } from './shared'

/**
 * Mobile section (roadmap Module 5, Dec 25, 2026): beginner
 * entry, M1-M3 basics assuming only general programming
 * fluency, both iOS and Android in every unit (concepts first,
 * platform specifics labeled), cross-platform last as a
 * decision. Accelerated = M1, M2, M3, M4, M5, M6 (the "ship a real
 * offline-capable app" core; M5 persistence is M6's stated
 * prerequisite, so it is not deferred); Normal adds M7-M11.
 * Groupings: Foundations (M1, M7), UI & state (M2, M3), Data
 * (M4-M6), Quality & release (M8-M11). Counts are
 * coverage-derived from the checklists in units-a/b/c.ts, never
 * quotas; copy derives counts from these arrays.
 *
 * Practice is mixed (P3): judged surrogate exercises for the
 * M1-M9 code parts (state restoration, reducer, navigation,
 * cache, pagination, backoff, migration, sync conflict,
 * scheduling, image sizing, testable state logic) plus rubric
 * prompts for M1, M2, M5, M7-M11. No Swift/Kotlin judging and
 * no mobile SDK in the judge; real simulator/device builds are
 * unjudged local lab. Honesty labels: M10 store-review tactics
 * and M11 cross-platform comparisons have no canonical vetted
 * source (labeled synthesis); store policies/privacy specifics
 * live in the dated Reference appendix (as of Dec 25, 2026).
 */

export const UNITS: StudyUnit[] = [...UNITS_A, ...UNITS_B, ...UNITS_C]
export const CARDS: Flashcard[] = [...CARDS_A, ...CARDS_B, ...CARDS_C]
export const QUIZ: QuizQuestion[] = [...QUIZ_A, ...QUIZ_B, ...QUIZ_C]

export const PRACTICE: PracticePrompt[] = [
  {
    id: "mobile-lifecycle-trace",
    title: "Lifecycle trace: what survives backgrounding, kill, and rotation",
    kind: "trace",
    difficulty: "Medium",
    unitId: "mobile-platforms-lifecycle",
    clarifying: [
      "Hypothetical app (exercise assumptions): a notes app with a list screen, an editor with unsaved text, a photo attachment picker, and a sync engine. The user writes half a note, attaches a photo, backgrounds the app, the OS kills the process under memory pressure, then the user returns via Recents and rotates the device.",
      "Deliverable: a trace for [iOS] and [Android] separately — at each step (background, kill, return, rotation) what state survives, where it was stored (transient / saved instance state / persistent), and what the user sees. Name every data-loss point in a naive implementation that keeps the draft only in view state.",
      "State assumptions about when drafts persist; do not invent platform guarantees the documentation does not make."
],
    outline: [
      "State inventory by lifetime (transient, saved, persistent) for list/editor/picker/sync.",
      "Step-by-step trace per platform: background -> kill -> return -> rotation.",
      "Data-loss points in the naive design and the fix per point.",
      "Permission/interruption branches (photo access denied, incoming call)."
],
    answerSections: [{ id: "inventory", label: "State inventory by lifetime", placeholder: "Each piece of state, its lifetime class, and where it is stored on each platform…" }, { id: "trace", label: "Step-by-step trace ([iOS] and [Android])", placeholder: "Background, kill, return, rotation: callbacks, survival, what the user sees…" }, { id: "loss-points", label: "Data-loss points & fixes", placeholder: "Where the naive design loses the draft/photo/sync state, and the storage change that fixes each…" }, { id: "branches", label: "Permission & interruption branches", placeholder: "Denied photo permission, interruption during editing, revoked permission on return…" }],
    sources: [MOBILE_SOURCES.appleLifecycle, MOBILE_SOURCES.androidActivity],
    ...synth("Original trace-prompt synthesis for mobile-platforms-lifecycle: hypothetical notes app; life-cycle behavior per Apple/Android official documentation."),
  },
  {
    id: "mobile-screen-decomposition",
    title: "Screen decomposition: declarative UI, state hoisting, accessibility",
    kind: "design",
    difficulty: "Medium",
    unitId: "mobile-ui-architecture",
    clarifying: [
      "Hypothetical screen (exercise assumptions): a messaging conversation screen — message list with images, typing indicator, composer with attachment button, send button disabled when empty/offline-queued state, pull-to-refresh history, and a banner when offline. Both [iOS] SwiftUI and [Android] Compose; concepts first, platform specifics labeled.",
      "Deliverable: component decomposition with state ownership (what is hoisted where), identity strategy for list rows, the full screen-state set (loading/empty/error/offline/content), and accessibility contract (labels, targets, large text).",
      "State assumptions; framework API details are not scored, state/identity/accessibility reasoning is."
],
    outline: [
      "Component tree and responsibilities.",
      "State inventory: owner per state, values down / events up.",
      "List identity, virtualization, image sizing.",
      "Screen states and accessibility contract."
],
    answerSections: [{ id: "components", label: "Component decomposition", placeholder: "Tree of components, each with one responsibility…" }, { id: "state", label: "State ownership & hoisting", placeholder: "Every state, its owner (lowest common ancestor), event flow…" }, { id: "list", label: "List identity & media", placeholder: "Stable ids, recycling, image downsampling/cache…" }, { id: "states-a11y", label: "Screen states & accessibility", placeholder: "Loading/empty/error/offline layouts; labels, targets, large text…" }],
    sources: [MOBILE_SOURCES.androidCompose, MOBILE_SOURCES.appleSwiftUi, MOBILE_SOURCES.appleHig],
    ...synth("Original design-prompt synthesis for mobile-ui-architecture: hypothetical conversation screen; declarative-UI reasoning per Compose/SwiftUI official documentation."),
  },
  {
    id: "mobile-storage-choice",
    title: "Storage choice per data class, with migrations",
    kind: "design",
    difficulty: "Medium",
    unitId: "persistence-local-data",
    clarifying: [
      "Hypothetical app (exercise assumptions): a field-inspection app — user account with refresh token, settings, 50k inspection records with photos, downloaded reference catalog (200 MB, searchable), offline edits queued for sync, and a response cache. Devices include low-storage Android phones; users upgrade from two-year-old versions.",
      "Deliverable: storage assignment per data class ([iOS] and [Android] named), schema/migration plan from every shipped version, eviction/backup policy per store, and what happens under storage pressure.",
      "State assumptions (record sizes, growth); justify each assignment by access pattern, not habit."
],
    outline: [
      "Data-class inventory with size/access pattern.",
      "Store assignment per class per platform.",
      "Migration plan and tests.",
      "Eviction, backup, storage-pressure behavior."
],
    answerSections: [{ id: "inventory", label: "Data-class inventory", placeholder: "Each class: size, growth, access pattern, sensitivity…" }, { id: "assignment", label: "Store assignment per platform", placeholder: "Settings/records/media/secrets/cache with justification…" }, { id: "migrations", label: "Schema & migration plan", placeholder: "Versioning, tested upgrade paths, quarantine/fallback policy…" }, { id: "pressure", label: "Eviction, backup & storage pressure", placeholder: "What is evictable, what is backed up, low-storage behavior…" }],
    sources: [MOBILE_SOURCES.androidRoom, MOBILE_SOURCES.appleSwiftData, MOBILE_SOURCES.androidDataStore],
    ...synth("Original design-prompt synthesis for persistence-local-data: hypothetical inspection app; storage guidance per Room/SwiftData/DataStore official documentation."),
  },
  {
    id: "mobile-background-work-design",
    title: "Background work design under OS limits",
    kind: "design",
    difficulty: "Hard",
    unitId: "concurrency-background-work",
    clarifying: [
      "Hypothetical app (exercise assumptions): a podcast app — episode downloads (50–200 MB), daily feed refresh, playback progress sync, new-episode notifications. Users on metered connections and aggressive battery savers; both platforms.",
      "Deliverable: background-work design per job (mechanism per platform, constraints, uniqueness, backoff, idempotency/resume), push usage, and what freshness you can honestly promise.",
      "State assumptions; punctuality guarantees the OS does not make are scored as errors."
],
    outline: [
      "Job inventory with freshness/size constraints.",
      "Mechanism + constraints per platform.",
      "Uniqueness, backoff, resume/idempotency.",
      "Push as hint; honest freshness promise."
],
    answerSections: [{ id: "jobs", label: "Job inventory & requirements", placeholder: "Each job: size, freshness need, metered/charging tolerance…" }, { id: "mechanisms", label: "Mechanisms & constraints per platform", placeholder: "WorkManager/BackgroundTasks/background sessions, constraints, quotas…" }, { id: "reliability", label: "Uniqueness, backoff, resume", placeholder: "Unique-work policies, retry budgets, resumable transfers…" }, { id: "freshness", label: "Push & freshness promise", placeholder: "Push as wake-up hint, foreground sync, what is promised…" }],
    sources: [MOBILE_SOURCES.androidWorkManager, MOBILE_SOURCES.appleBackgroundTasks, MOBILE_SOURCES.appleNotifications],
    ...synth("Original design-prompt synthesis for concurrency-background-work: hypothetical podcast app; limits per WorkManager/BackgroundTasks official documentation."),
  },
  {
    id: "mobile-profile-diagnosis",
    title: "Diagnose a synthetic performance profile",
    kind: "diagnosis",
    difficulty: "Hard",
    unitId: "performance-memory-battery",
    clarifying: [
      "Synthetic profile (hypothetical exercise data): cold start 3.8 s on a low-end Android device (SDK inits: analytics 600 ms, ads 900 ms, crash 200 ms, all synchronous on main thread; first screen waits on network despite cached data). Scroll jank: 22% frames over 16.7 ms, row binding parses JSON and decodes 3000×2000 images into 200×150 cells. Memory: peak 480 MB, killed by low-memory killer twice in testing. Battery: location polled every minute in background; 40 small API calls per session.",
      "Deliverable: diagnosis ranked by user impact with the measurement that proves each cause, fixes per cause, and regression gates. Distinguish what the profile proves from what it suggests.",
      "Do not invent additional profile facts; label assumptions."
],
    outline: [
      "Rank causes by user impact.",
      "Startup, frame, memory, battery diagnoses with evidence.",
      "Fix per cause with expected effect.",
      "Gates: budgets, devices, CI measurement."
],
    answerSections: [{ id: "ranking", label: "Impact ranking & evidence", placeholder: "Causes ranked; proven vs suggested; confirming measurement per cause…" }, { id: "startup-frames", label: "Startup & frame fixes", placeholder: "Deferred init, local-first screen, off-main parsing, row model precompute…" }, { id: "memory-battery", label: "Memory & battery fixes", placeholder: "Downsampling, cache budget, location mode, request batching…" }, { id: "gates", label: "Regression gates", placeholder: "Budgets, representative devices, CI benchmarks…" }],
    sources: [MOBILE_SOURCES.androidPerformance, MOBILE_SOURCES.applePerformance, MOBILE_SOURCES.androidMacrobenchmark],
    ...synth("Original diagnosis-prompt synthesis for performance-memory-battery: synthetic profile is hypothetical exercise data; methods per Android/Apple performance documentation."),
  },
  {
    id: "mobile-test-plan",
    title: "Test plan for a feature: pyramid, migrations, privacy",
    kind: "design",
    difficulty: "Medium",
    unitId: "testing-quality",
    clarifying: [
      "Hypothetical feature (exercise assumptions): offline-capable comments with photo attachments, shipped to users on app versions spanning two schema versions, both platforms, with analytics and crash reporting.",
      "Deliverable: test plan by pyramid level with concrete cases (reducer/state logic, repository/sync conflicts, migrations, UI flows, accessibility, performance), CI placement, and privacy-declaration verification.",
      "State assumptions; “test everything” without levels/cases is scored as no plan."
],
    outline: [
      "Pyramid allocation with rationale.",
      "Concrete cases per level, incl. offline/conflict/migration.",
      "CI placement and flake policy.",
      "Privacy/accessibility/performance verification."
],
    answerSections: [{ id: "pyramid", label: "Pyramid allocation", placeholder: "Levels, proportions, what each level owns…" }, { id: "cases", label: "Concrete cases", placeholder: "State logic, sync conflicts, migrations, UI flows, edge cases…" }, { id: "ci", label: "CI placement & flake policy", placeholder: "Per-commit/merge/nightly/release; quarantine rules…" }, { id: "privacy-a11y", label: "Privacy, accessibility, performance", placeholder: "Declaration audit vs SDKs, screen-reader/large-text, budgets…" }],
    sources: [MOBILE_SOURCES.androidTesting, MOBILE_SOURCES.appleXctest, MOBILE_SOURCES.appleAppPrivacy],
    ...synth("Original design-prompt synthesis for testing-quality: hypothetical comments feature; strategy per Android testing/XCTest official documentation."),
  },
  {
    id: "mobile-release-plan",
    title: "Release plan with rollback and forced-upgrade policy",
    kind: "design",
    difficulty: "Hard",
    unitId: "release-engineering-stores",
    clarifying: [
      "Hypothetical release (exercise assumptions): v3.0 replaces the sync engine and database schema, drops OS versions used by 4% of users, adds a new analytics SDK. 2M monthly users, both stores, old versions must keep working against the backend.",
      "Deliverable: release plan — beta tracks, staged rollout with pre-registered halt thresholds, rollback/forward-fix strategy, forced-upgrade policy, API compatibility window, privacy/review readiness. Store-policy specifics must be dated (as of Dec 25, 2026 appendix), not asserted as permanent.",
      "Honesty label applies: review tactics have no canonical source; official guidelines plus labeled synthesis."
],
    outline: [
      "Pre-release: beta, migration tests, declarations.",
      "Staged rollout with halt thresholds.",
      "Rollback = flags + forward fix; API compatibility.",
      "Forced upgrade and dropped-OS policy."
],
    answerSections: [{ id: "prerelease", label: "Pre-release readiness", placeholder: "Beta tracks, migration/sync tests, signing, declarations…" }, { id: "rollout", label: "Staged rollout & halt criteria", placeholder: "Percentages, metrics, pre-registered thresholds…" }, { id: "rollback", label: "Rollback / forward-fix & API compatibility", placeholder: "Flags, kill switches, old-client window…" }, { id: "upgrade-policy", label: "Forced-upgrade & dropped-OS policy", placeholder: "Who is locked out, measured share, messaging…" }],
    sources: [MOBILE_SOURCES.playRelease, MOBILE_SOURCES.appleTestFlight, MOBILE_SOURCES.appleReviewGuidelines],
    ...synth("Original design-prompt synthesis for release-engineering-stores: hypothetical v3.0; honesty label — store tactics are labeled synthesis over official guidelines, dated as of Dec 25, 2026."),
  },
  {
    id: "mobile-platform-decision",
    title: "Platform decision memo: native vs shared-logic vs cross-platform UI",
    kind: "design",
    difficulty: "Hard",
    unitId: "cross-platform-vs-native",
    clarifying: [
      "Hypothetical product (exercise assumptions): a fitness app — GPS tracking, camera form-check with on-device ML, rich animation, offline sync, small team (2 mobile engineers, strong TypeScript, one has Kotlin, none has Swift), launch both platforms in 6 months, accessibility is a stated product value.",
      "Deliverable: decision memo judged on criteria and evidence, not conclusion — options (native, KMP shared-logic, React Native, Flutter), binding criteria for this product, prototype evidence plan for the hardest surfaces, risks/longevity, incremental path. Vendor claims labeled as vendor claims; honesty label: no vetted comparative study exists.",
      "A different conclusion scores full marks when criteria/evidence reasoning meets the rubric."
],
    outline: [
      "Options and where shared code stops.",
      "Binding criteria for this product/team.",
      "Prototype evidence plan (hardest surfaces, low-end devices).",
      "Risks, longevity, incremental path, decision."
],
    answerSections: [{ id: "options", label: "Options & shared-code boundary", placeholder: "Native / KMP / React Native / Flutter for this app…" }, { id: "criteria", label: "Binding criteria", placeholder: "Team, performance surfaces, accessibility, native-API lag, timeline…" }, { id: "evidence", label: "Prototype evidence plan", placeholder: "Hardest screens, devices, measurements, decision thresholds…" }, { id: "decision", label: "Risks, incremental path & decision", placeholder: "Longevity, migration, what would change the decision…" }],
    sources: [MOBILE_SOURCES.reactNativeDocs, MOBILE_SOURCES.flutterDocs, MOBILE_SOURCES.kmpDocs],
    ...synth("Original decision-prompt synthesis for cross-platform-vs-native: hypothetical fitness app; honesty label — no vetted comparative study, vendor docs labeled, criteria labeled synthesis."),
  },
]
