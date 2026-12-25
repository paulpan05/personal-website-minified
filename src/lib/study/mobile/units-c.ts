import type { Flashcard, QuizQuestion, StudyUnit } from '@/lib/study/types'
import {
  MOBILE_SOURCES,
  b,
  card,
  quiz,
  synth,
  androidDistributeRef,
  androidTestingRef,
  appleAppPrivacyRef,
  appleReviewGuidelinesRef,
  appleTestFlightRef,
  appleXctestRef,
  flutterDocsRef,
  kmpDocsRef,
  playDataSafetyRef,
  playReleaseRef,
  reactNativeDocsRef,
} from './shared'

/**
 * Mobile units M9-M11 (roadmap Module 5). Coverage-derived
 * assessment, no quotas. Honesty labels: store-review tactics
 * (M10) and cross-platform comparisons (M11) have no canonical
 * vetted source — labeled synthesis over official guidelines /
 * labeled vendor documentation; fast-staling specifics live in
 * the dated Reference appendix (as of Dec 25, 2026).
 *
 * Coverage map (claim -> assessment):
 *  M9 pyramid/doubles/migration tests/privacy -> cards + quiz,
 *    exercise mobile-ex-testable-state-logic, rubric
 *    mobile-test-plan.
 *  M10 signing/beta/review/rollout/flags -> cards + quiz, rubric
 *    mobile-release-plan.
 *  M11 shared-code boundary/criteria/evidence -> cards + quiz,
 *    rubric mobile-platform-decision.
 */

const U1 = "testing-quality"
const U2 = "release-engineering-stores"
const U3 = "cross-platform-vs-native"

export const UNITS_C: StudyUnit[] = [
  {
    id: U1,
    title: "Testing & quality",
    module: "Quality & release",
    reading: "Apple XCTest documentation (official); Google Android testing documentation (official); Apple App Privacy and Google Play Data safety documentation (official — dated appendix in Reference, as of Dec 25, 2026). Assumes M1–M6 (a complete app exists).",
    hours: 4,
    normalWeek: 9,
    accelerated: false,
    notes: [
      b("The mobile test pyramid: many fast unit tests for state logic/reducers/repositories (host/JVM, no device), fewer integration tests for database/network fakes and migrations, fewest UI tests for critical flows on device/emulator. Inverting it (mostly UI tests) buys slowness and flakiness.", androidTestingRef("Testing strategies; test pyramid for Android")),
      b("Testability is architecture (M3): pure reducers, injected clock/dispatchers/repositories, and fake data sources make the interesting logic testable without a device. Code that reaches for singletons, real time, and real network in business logic has chosen not to be unit tested.", synth("Original synthesis for testing-quality: testability consequences of M3 architecture.")),
      b("Test doubles by purpose: fakes (working in-memory implementations) for repositories/data sources, stubs for canned responses, mocks sparingly for interaction verification. Over-mocking tests the mock setup, not the behavior; fakes survive refactors better.", androidTestingRef("Test doubles; fakes vs mocks in Android testing")),
      b("[iOS] XCTest/XCUITest and [Android] JUnit/Compose testing/Espresso cover unit, UI, and performance tests; snapshot tests pin visual rendering of components/states (including empty/error/large-text) and catch layout regressions unit tests cannot see.", appleXctestRef("XCTest; UI and performance testing")),
      b("Migration tests (M5) and sync/conflict tests (M6) are release-blocking categories: upgrade from every shipped schema version with realistic data, and deterministic interleavings of offline edits. These failures destroy user data and cannot be hotfixed after the fact.", androidTestingRef("Testing migrations; database testing")),
      b("CI for mobile: build + unit tests per commit, UI tests on emulator/simulator matrix per merge/nightly, device-lab runs for release candidates, signing/beta distribution automated (M10). Flaky tests are quarantined and fixed, not retried into green — retry-until-pass trains the team to ignore red.", synth("Original synthesis for testing-quality: mobile CI practice; no canonical vetted source, labeled synthesis.")),
      b("Crash reporting and analytics are quality instrumentation with privacy duties: symbolication/dSYM or mapping files per release, crash-free-user metrics segmented by version/device, and event schemas that collect the minimum needed. [iOS] App Privacy labels and [Android] Play Data safety declarations must match actual collection, including SDKs.", appleAppPrivacyRef("App Privacy details; declaring data collection")),
      b("Accessibility testing is functional testing: screen-reader pass (VoiceOver/TalkBack), large-text layouts, contrast, and touch targets (M2) in the release checklist, with automated checks where the platforms provide them.", androidTestingRef("Accessibility testing; automated checks")),
    ],
    tradeoffs: [
      b("UI tests verify real flows and are slow/flaky/device-dependent; unit tests are fast and miss integration failures. The pyramid ratio is an economic choice: push verification down to the cheapest level that can catch the failure.", androidTestingRef("Test pyramid economics")),
      b("Snapshot tests catch visual regressions cheaply and break on intentional design changes, font rendering, and OS updates; approve diffs deliberately or they become rubber stamps.", synth("Original trade-off synthesis for testing-quality: snapshot testing.")),
      b("Rich analytics improve product decisions and expand privacy declarations, review risk, and user-trust surface. Collect events tied to decisions, not everything collectible.", playDataSafetyRef("Data safety section; declaring collection and sharing")),
    ],
    pitfalls: [
      b("Testing only the happy path on one flagship/emulator: process death, offline, denied permissions, old schema versions, and low-end devices are where field failures live (M1).", synth("Original pitfall synthesis for testing-quality: field-failure coverage.")),
      b("Real network/time/randomness in unit tests: flaky, slow, and order-dependent suites that the team learns to ignore.", androidTestingRef("Hermetic tests; fakes and test dispatchers")),
      b("Privacy declarations that omit an SDK’s collection: store rejection and trust damage when discovered (dated appendix, Reference).", appleAppPrivacyRef("Privacy labels include third-party SDK collection")),
      b("Crash reports without symbols/mapping for the exact release build: stacks you cannot read for the version users run.", synth("Original pitfall synthesis for testing-quality: symbolication discipline.")),
    ],
    sources: [MOBILE_SOURCES.appleXctest, MOBILE_SOURCES.androidTesting, MOBILE_SOURCES.appleAppPrivacy, MOBILE_SOURCES.playDataSafety],
  },
  {
    id: U2,
    title: "Release engineering & app stores",
    module: "Quality & release",
    reading: "Apple App Store Review Guidelines and TestFlight documentation (official — dated appendix in Reference, as of Dec 25, 2026); Google Play Console/release documentation (official — dated appendix). Assumes a complete app (M1–M6) and M9. Honesty label: store-review tactics have no canonical vetted source — official guidelines plus labeled synthesis only.",
    hours: 4,
    normalWeek: 10,
    accelerated: false,
    notes: [
      b("Signing and provisioning are identity: [iOS] certificates/profiles tied to the developer team, [Android] upload key vs app-signing key (Play App Signing). Losing keys or shipping with the wrong identity blocks updates for existing users; keys belong in managed secret storage with documented recovery.", androidDistributeRef("App signing; upload key and Play App Signing")),
      b("Beta distribution before production: [iOS] TestFlight internal/external groups, [Android] Play internal/closed/open tracks. Staged exposure finds device/OS-specific crashes while the blast radius is volunteers, not the whole user base.", appleTestFlightRef("TestFlight beta distribution")),
      b("Store review is a gate with published rules: [iOS] App Store Review Guidelines (safety, performance, business, design, legal) and [Android] Play policies. Review checks the submitted build and metadata; guideline specifics stale — the dated Reference appendix (as of Dec 25, 2026) is the replaceable layer, this unit is the durable process.", appleReviewGuidelinesRef("App Store Review Guidelines; introduction and sections")),
      b("Phased/staged rollout with halt criteria: release to a small percentage, watch crash-free rate, ANR/jetsam, key funnels, and support signals against pre-registered thresholds, then expand or halt. [Android] staged rollout percentages and [iOS] phased release automate the ramp; neither replaces watching the metrics.", playReleaseRef("Staged rollouts; halting and resuming releases")),
      b("Rollback on mobile is forward-fix: users who updated cannot be downgraded by the store, and old versions keep running against your backend for months. Server APIs must stay compatible with old clients, and feature flags/kill switches are the real rollback for risky behavior.", synth("Original synthesis for release-engineering-stores: no-downgrade consequence; honesty-labeled as no canonical source states the whole policy.")),
      b("Versioning discipline: marketing version + build number monotonic, release notes honest, minimum-OS bumps treated as dropping users (measure the affected share first), and forced-upgrade only for security/data-loss class reasons with a graceful in-app path.", synth("Original synthesis for release-engineering-stores: versioning/forced-upgrade policy, labeled synthesis.")),
      b("Feature flags decouple deploy from release: ship code dark, enable by cohort/percentage, kill instantly on bad metrics. Flags need owners and expiry — permanent flags become untested configuration space.", synth("Original synthesis for release-engineering-stores: feature-flag lifecycle, labeled synthesis.")),
      b("Release checklist as code: automated build/sign/upload, symbol upload (M9), privacy declarations verified against SDK changes, migration tests green, staged-rollout thresholds written down before submission. Manual release steps are where wrong-build/wrong-account errors live.", synth("Original synthesis for release-engineering-stores: release automation checklist, labeled synthesis.")),
    ],
    tradeoffs: [
      b("Fast release trains ship fixes quickly and multiply review/rollout overhead and regression surface; slow trains batch risk into big releases. Cadence follows change risk and monitoring quality, not habit.", synth("Original trade-off synthesis for release-engineering-stores: release cadence.")),
      b("Forced upgrade protects users from broken/insecure old versions and locks out users who cannot update (old OS/device); use sparingly with measured affected share and a clear message.", synth("Original trade-off synthesis for release-engineering-stores: forced upgrade.")),
      b("Phased rollout delays full availability and catches version-specific crashes at small blast radius; the delay is the price of the signal.", playReleaseRef("Staged rollout trade-offs")),
    ],
    pitfalls: [
      b("Assuming rollback means reverting the store listing: updated users stay on the bad build; only flags, server compatibility, and forward fixes help.", synth("Original pitfall synthesis for release-engineering-stores: mobile rollback reality.")),
      b("Breaking the API for old app versions still in the field: mobile clients upgrade on user time, not deploy time.", synth("Original pitfall synthesis for release-engineering-stores: old-client compatibility.")),
      b("Submitting with privacy declarations/metadata that no longer match the build (new SDK, new data use) — rejection or post-release enforcement (M9).", appleReviewGuidelinesRef("Guidelines: privacy and metadata accuracy")),
      b("Losing signing keys or letting certificates/profiles expire unnoticed until release day.", androidDistributeRef("Signing key management and recovery")),
    ],
    sources: [MOBILE_SOURCES.appleReviewGuidelines, MOBILE_SOURCES.appleTestFlight, MOBILE_SOURCES.playRelease, MOBILE_SOURCES.androidDistribute],
  },
  {
    id: U3,
    title: "Cross-platform vs native decision",
    module: "Quality & release",
    reading: "Official documentation: React Native, Flutter, Kotlin Multiplatform (vendor docs, labeled), paired against Apple/Google platform documentation. Honesty label: no vetted comparative study exists — this unit teaches decision criteria and labels synthesis as synthesis; vendor claims are labeled vendor claims. Assumes M1–M10.",
    hours: 5,
    normalWeek: 11,
    accelerated: false,
    notes: [
      b("The decision is where shared code stops: fully native (SwiftUI + Compose, shared nothing or shared backend), shared logic with native UI ([Kotlin Multiplatform] shared domain/data, native screens), cross-platform UI ([React Native] JS/TS components rendering native views; [Flutter] Dart with its own rendering engine), or web wrapper. Each moves the platform-boundary cost, none removes it.", kmpDocsRef("Kotlin Multiplatform: shared logic with native UI")),
      b("[React Native] renders real native views from a JS/TS component tree (new architecture: Fabric renderer, TurboModules for native interop); performance and behavior depend on how much crosses the JS/native boundary and which native modules the app needs.", reactNativeDocsRef("React Native architecture; Fabric and TurboModules")),
      b("[Flutter] draws its own UI with its rendering engine (Impeller) from Dart code, giving pixel-consistent cross-platform UI; platform conventions, accessibility behavior, and text/input nuances are reimplemented by the framework rather than inherited from the OS.", flutterDocsRef("Flutter architectural overview; rendering engine")),
      b("[Kotlin Multiplatform] shares business logic/data layers in Kotlin while UI stays native SwiftUI/Compose; it preserves platform UI/accessibility/conventions and shares the layers where duplication is pure cost (M3–M6 logic), at the price of two UI codebases.", kmpDocsRef("KMP shared modules; expect/actual platform APIs")),
      b("Decision criteria that actually bind: team skills and hiring, UI fidelity/convention requirements, performance-critical surfaces (camera, maps, heavy animation, background work), native API lag (new OS features arrive native-first), app size/startup, long-term maintenance and framework longevity risk, and existing codebase. Benchmarks from vendors are labeled vendor claims, not evidence.", synth("Original synthesis for cross-platform-vs-native: decision criteria; honesty label — no vetted comparative study exists.")),
      b("Hidden costs recur in every option: native modules/bridges for platform APIs, OS-update breakage in the framework layer, debugging across language boundaries, and store-review/privacy duties unchanged by framework choice (M9/M10). Cross-platform shares code, not accountability.", synth("Original synthesis for cross-platform-vs-native: hidden-cost analysis, labeled synthesis.")),
      b("Migration paths are incremental: adopt shared logic first (KMP-style) or embed cross-platform screens in a native shell (add-to-app), measure, then expand. Big-bang rewrites to change frameworks repeat the rewrite risk this decision was trying to avoid.", flutterDocsRef("Add Flutter to an existing app; incremental adoption")),
      b("The honest default: native for platform-differentiated, performance/accessibility-critical consumer apps with platform teams; shared-logic when business rules dominate and UI is conventional; cross-platform UI when one team must ship both platforms fast and convention fidelity is negotiable. State which criterion decided — a memo judged on criteria, not conclusion (practice).", synth("Original synthesis for cross-platform-vs-native: decision defaults, labeled synthesis with no vetted comparative source.")),
    ],
    tradeoffs: [
      b("One codebase halves feature implementation and couples both platforms to framework bugs, OS-feature lag, and hiring pool; two native codebases duplicate logic and inherit platform behavior/accessibility directly.", synth("Original trade-off synthesis for cross-platform-vs-native: shared vs native.")),
      b("Own-engine rendering (Flutter) guarantees visual consistency and must reimplement platform text/accessibility/conventions; native-view rendering (React Native/SwiftUI/Compose) inherits conventions and varies by OS version.", flutterDocsRef("Flutter rendering; platform integration")),
      b("Shared-logic/native-UI shares the expensive-to-duplicate layers and keeps two UIs to build/test; the boundary design (what is shared) becomes the architecture work.", kmpDocsRef("Structuring shared and platform code")),
    ],
    pitfalls: [
      b("Choosing by vendor benchmark or conference claim instead of prototyping your hardest screen (camera/maps/animation/background) on low-end devices.", synth("Original pitfall synthesis for cross-platform-vs-native: evidence discipline.")),
      b("Assuming cross-platform removes platform knowledge: signing, store review, permissions, lifecycle, and native-module work remain (M1/M10).", synth("Original pitfall synthesis for cross-platform-vs-native: platform duties remain.")),
      b("Sharing UI but duplicating business logic per platform — the worst boundary: convention costs paid, duplication kept.", synth("Original pitfall synthesis for cross-platform-vs-native: boundary placement.")),
      b("Big-bang rewrite to switch frameworks without incremental migration or measured criteria.", synth("Original pitfall synthesis for cross-platform-vs-native: rewrite risk.")),
    ],
    sources: [MOBILE_SOURCES.reactNativeDocs, MOBILE_SOURCES.flutterDocs, MOBILE_SOURCES.kmpDocs, MOBILE_SOURCES.appleSwiftUi, MOBILE_SOURCES.androidCompose],
  },
]

export const CARDS_C: Flashcard[] = [
  card(U1, "pyramid", "Mobile test pyramid shape and why.", "Many host unit tests (logic/reducers/repos), fewer integration (DB/migration/fakes), fewest device UI tests (critical flows). Cheapest level that catches the failure wins.", androidTestingRef("Testing pyramid")),
  card(U1, "fake-vs-mock", "Fakes vs mocks: default choice and why.", "Fakes (working in-memory implementations) for data sources — behavior survives refactors; mocks sparingly for interaction checks, else tests assert mock setup.", androidTestingRef("Test doubles")),
  card(U1, "migration-tests", "Why are migration/sync tests release-blocking?", "Failures destroy or corrupt user data irreversibly; upgrade-from-every-version and deterministic conflict interleavings must pass before release.", androidTestingRef("Migration testing")),
  card(U1, "snapshot", "What do snapshot tests catch that unit tests miss?", "Visual/layout regressions across states (empty/error/large-text/dark mode) at component level, cheaply — with deliberate diff approval.", appleXctestRef("Snapshot and UI testing")),
  card(U1, "privacy-decl", "Privacy declarations must cover what, exactly?", "Actual collection/sharing including third-party SDKs: [iOS] App Privacy labels, [Android] Play Data safety. Mismatch risks rejection and trust.", playDataSafetyRef("Data safety declarations")),
  card(U1, "flaky", "Flaky test policy.", "Quarantine and fix; never retry-until-green as normal practice — it trains ignoring red and hides real intermittent failures.", synth("Original card synthesis for testing-quality: flaky-test discipline.")),
  card(U1, "crash-symbols", "Crash reporting completeness requirement per release.", "Symbols (dSYM/mapping) uploaded for the exact build, crash-free metrics segmented by version/device, minimal event schema.", synth("Original card synthesis for testing-quality: crash instrumentation.")),
  card(U2, "no-downgrade", "Why is mobile rollback really forward-fix?", "Stores cannot downgrade installed users; old versions run for months. Real rollback = feature flags/kill switches + backward-compatible APIs + forward fix.", synth("Original card synthesis for release-engineering-stores.")),
  card(U2, "staged", "Staged/phased rollout: mechanism and halt discipline.", "Release to a small percentage, expand against pre-registered crash/ANR/funnel thresholds, halt on breach. Automation ramps; humans watch metrics.", playReleaseRef("Staged rollouts")),
  card(U2, "signing", "Signing identity essentials per platform.", "[iOS] team certificates/profiles; [Android] upload key vs Play app-signing key. Keys in managed secret storage with recovery; loss blocks updates.", androidDistributeRef("App signing")),
  card(U2, "beta-tracks", "Beta channels per platform and their purpose.", "[iOS] TestFlight internal/external; [Android] Play internal/closed/open tracks — find device/OS crashes at volunteer blast radius before production.", appleTestFlightRef("TestFlight distribution")),
  card(U2, "flags", "Feature flags: purpose and lifecycle duty.", "Decouple deploy from release (dark ship, cohort enable, instant kill); every flag needs an owner and expiry or it becomes untested config space.", synth("Original card synthesis for release-engineering-stores: feature flags.")),
  card(U2, "forced-upgrade", "When is forced upgrade justified?", "Security/data-loss class reasons only, with measured affected share (old OS/device users locked out) and a graceful in-app path.", synth("Original card synthesis for release-engineering-stores: forced upgrade.")),
  card(U2, "review-gate", "What does store review check, and where do specifics live here?", "Submitted build + metadata against published guidelines/policies; fast-staling specifics live in the dated Reference appendix (as of Dec 25, 2026), process in this unit.", appleReviewGuidelinesRef("Review Guidelines overview")),
  card(U3, "boundary", "Frame the cross-platform decision in one sentence.", "Where shared code stops: fully native, shared logic + native UI (KMP), cross-platform UI (React Native/Flutter), or web wrapper — each moves platform-boundary cost, none removes it.", synth("Original card synthesis for cross-platform-vs-native: boundary framing.")),
  card(U3, "rn-vs-flutter", "React Native vs Flutter rendering model.", "RN: JS/TS tree rendering real native views (Fabric/TurboModules). Flutter: Dart + own engine (Impeller) drawing UI, pixel-consistent, conventions reimplemented.", reactNativeDocsRef("React Native architecture overview")),
  card(U3, "kmp", "What does Kotlin Multiplatform share and keep native?", "Shares domain/data logic in Kotlin; UI stays native SwiftUI/Compose, inheriting platform accessibility/conventions. Two UI codebases remain.", kmpDocsRef("KMP shared logic, native UI")),
  card(U3, "criteria", "Name binding decision criteria (not vendor claims).", "Team skills/hiring, convention fidelity, performance-critical surfaces, native-API lag, size/startup, maintenance/longevity risk, existing codebase.", synth("Original card synthesis for cross-platform-vs-native: criteria.")),
  card(U3, "honesty", "Evidence status for cross-platform comparisons in this unit.", "No vetted comparative study exists; vendor docs/benchmarks are labeled vendor claims, decision criteria are labeled synthesis.", synth("Original card synthesis for cross-platform-vs-native: honesty label.")),
  card(U3, "incremental", "Safe migration path between approaches.", "Incremental: shared logic first or embed cross-platform screens in native shell (add-to-app), measure hardest surfaces, expand. Avoid big-bang rewrites.", flutterDocsRef("Add-to-app incremental adoption")),
  card(U3, "duties-remain", "What platform duties survive any framework choice?", "Lifecycle/permissions (M1), signing/store review/privacy (M9/M10), native modules, OS-update breakage. Shared code, not shared accountability.", synth("Original card synthesis for cross-platform-vs-native.")),
]

export const QUIZ_C: QuizQuestion[] = [
  quiz(U1, "slow-suite", "CI takes 90 minutes, mostly device UI tests, and flakes daily. Structural fix?", ["More devices only", "Rebalance the pyramid: push logic verification to host unit tests, keep UI tests for critical flows", "Delete UI tests", "Retry flakes until green"], 1, "Inverted pyramid economics: UI tests are the slowest/flakiest level. More devices parallelize cost without fixing it; deleting/retrying removes signal.", androidTestingRef("Test pyramid; UI test costs")),
  quiz(U1, "untestable", "A pricing rule inside a composable/view cannot be unit tested. Root cause and fix?", ["Testing framework limitation", "Logic in the view layer; move to reducer/ViewModel/domain with injected dependencies (M3)", "Add a UI test instead", "Make the composable public"], 1, "Testability follows architecture: pure state logic with seams tests on host. UI-testing a pricing rule is the expensive workaround.", synth("Original quiz synthesis for testing-quality: architecture and testability.")),
  quiz(U1, "sdk-privacy", "An analytics SDK collects device identifiers not in your privacy declarations. Risk and fix?", ["None if the SDK is popular", "Store rejection/trust harm; audit SDK collection and declare it or remove the SDK", "Declare only first-party collection", "Move collection server-side silently"], 1, "Declarations cover SDK collection on both stores. Popularity and server-side moves do not change disclosure duties.", appleAppPrivacyRef("Third-party SDK privacy declarations")),
  quiz(U1, "upgrade-test", "Which test would have caught data loss on upgrade from v1.2 to v2.0?", ["Fresh-install UI test", "Migration test seeding a v1.2 schema with realistic data and upgrading through every shipped version", "Snapshot test", "Load test"], 1, "Only upgrade-path migration tests exercise old schemas with data. Fresh installs never run migrations.", androidTestingRef("Testing database migrations")),
  quiz(U2, "bad-release", "A release crashes for 8% of users at 20% rollout. Correct immediate actions?", ["Revert the store listing to the old version", "Halt rollout, kill the risky feature by flag if implicated, forward-fix; updated users cannot be downgraded", "Wait for reviews to confirm", "Force-upgrade everyone to the same build"], 1, "Halting stops new exposure; flags/forward-fix address installed users. Store reversion does not downgrade anyone.", playReleaseRef("Halting staged rollouts")),
  quiz(U2, "api-break", "Backend removes a field; old app versions crash parsing responses. Lesson?", ["Users should update faster", "Mobile APIs must stay compatible with old clients for months; version/deprecate with measured client share", "Add a forced upgrade for every release", "Parse errors are client bugs only"], 1, "Clients upgrade on user time. Compatibility windows and tolerant parsing are release-engineering duties.", synth("Original quiz synthesis for release-engineering-stores: API compatibility.")),
  quiz(U2, "key-loss", "[Android] The upload key is lost before a critical fix. What saves the release?", ["Rebuilding with a new key and same listing", "Play App Signing key-reset process for the upload key (app-signing key held by Play); without it, updates are blocked", "Emailing users an APK", "Changing the package name"], 1, "Upload-key reset exists precisely under Play App Signing; a new package name abandons existing users/updates.", androidDistributeRef("Upload key reset; Play App Signing")),
  quiz(U2, "flag-rot", "Fifty permanent feature flags, combinations never tested. Problem class?", ["Too much safety", "Flags without owners/expiry become untested configuration space; expire and remove after rollout", "Flags slow the app", "Stores ban flags"], 1, "Flag lifecycle discipline (owner, expiry, removal) is the fix; stores do not ban flags and runtime cost is negligible.", synth("Original quiz synthesis for release-engineering-stores: flag lifecycle.")),
  quiz(U3, "hardest-screen", "Evaluating Flutter vs native for a camera-heavy app. Best evidence?", ["Vendor benchmark page", "Prototype the camera/animation hardest screen on low-end devices in both, measure frame/startup/size", "Team preference poll", "App-store chart of framework usage"], 1, "Your binding surface on representative hardware is evidence; vendor claims are labeled claims, preference/usage do not measure fit.", synth("Original quiz synthesis for cross-platform-vs-native: evidence discipline.")),
  quiz(U3, "shared-logic-fit", "Business rules dominate; UI is conventional forms/lists; team has Kotlin but no Swift. Strong candidate?", ["Fully native both platforms", "Kotlin Multiplatform shared logic + native UI (SwiftUI still needed for iOS UI)", "Web wrapper", "Flutter with no prototype"], 1, "KMP shares the dominant logic; note iOS UI still needs SwiftUI skill — the memo must price that. Web wrapper risks convention/performance; unprototyped choices skip evidence.", kmpDocsRef("KMP adoption and platform UI")),
  quiz(U3, "convention-cost", "Pixel-identical UI on both platforms is required by brand. Which cost is being accepted?", ["None", "Reimplementing platform conventions/accessibility behaviors the OS would have provided (own-engine rendering)", "Slower backend", "Larger team only"], 1, "Own-engine consistency trades inherited platform behavior for reimplementation duty, including accessibility/text nuances.", flutterDocsRef("Flutter rendering and platform conventions")),
  quiz(U3, "rewrite", "Proposal: rewrite the working native app in a cross-platform framework to halve maintenance. First questions?", ["Which framework is newest", "Measured duplication cost today, hardest-surface prototype results, incremental migration path, framework longevity risk", "Can AI convert the code", "What do competitors use"], 1, "Decision criteria with evidence and an incremental path; novelty/competitor choices are not criteria.", synth("Original quiz synthesis for cross-platform-vs-native: rewrite evaluation.")),
]
