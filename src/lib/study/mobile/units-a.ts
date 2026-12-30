import type { Flashcard, QuizQuestion, StudyUnit } from '@/lib/study/types'
import {
  MOBILE_SOURCES,
  b,
  card,
  quiz,
  synth,
  androidActivityRef,
  androidArchitectureRef,
  androidComposeRef,
  androidFundamentalsRef,
  androidNavigationRef,
  androidNetworkingRef,
  appleHigRef,
  appleLifecycleRef,
  appleSwiftUiRef,
  appleUrlSessionRef,
  fowlerPoeaaRef,
  materialDesignRef,
  rfc9110Ref,
  rfc9111Ref,
} from './shared'

/**
 * Mobile units M1-M4 (roadmap Module 5). Public-first basics:
 * M1-M3 assume only general programming fluency; both iOS and
 * Android in every unit, concepts first, platform specifics
 * labeled. Counts are coverage-derived: every assessable claim
 * in notes/tradeoffs/pitfalls maps to a card, a quiz item, or
 * the unit's practice; no quotas.
 *
 * Coverage map (claim -> assessment):
 *  M1 lifecycle/sandbox/permissions/state lifetimes -> cards +
 *    quiz, exercise mobile-ex-state-restoration, rubric
 *    mobile-lifecycle-trace.
 *  M2 declarative UI/hoisting/identity/layout/a11y -> cards +
 *    quiz, exercise mobile-ex-view-state-reducer, rubric
 *    mobile-screen-decomposition.
 *  M3 UDF/MVVM-MVI/navigation/DI/modularization -> cards + quiz,
 *    exercise mobile-ex-navigation-stack.
 *  M4 idempotency/tokens/pagination/caching/backoff/offline UX
 *    -> cards + quiz, exercises mobile-ex-cache-policy,
 *    mobile-ex-pagination-merge, mobile-ex-retry-backoff.
 */

const U1 = "mobile-platforms-lifecycle"
const U2 = "mobile-ui-architecture"
const U3 = "state-navigation-architecture"
const U4 = "networking-caching-api-clients"

export const UNITS_A: StudyUnit[] = [
  {
    id: U1,
    title: "Mobile platforms & app lifecycle (basics)",
    module: "Foundations",
    reading: "Apple Human Interface Guidelines (official) and UIKit/SwiftUI app life-cycle documentation (official); Google Android Developers: App fundamentals and Activity lifecycle (official). Basics entry: assumes only general programming fluency in one language; Swift/Kotlin are taught as needed from official language documentation, with Language Library cross-links where applicable. Both platforms are covered in every unit — concepts first, platform specifics labeled [iOS]/[Android].",
    hours: 4,
    normalWeek: 1,
    accelerated: true,
    notes: [
      b("A mobile app is not a long-running server process you control: the OS owns the process, can suspend it in the background, and can terminate it under memory pressure without running your cleanup code. Correctness therefore means surviving process death at any point, not preventing it.", synth("Original synthesis for mobile-platforms-lifecycle: the shared concept behind Apple life-cycle and Android activity/process documentation; neither states the cross-platform invariant in this form.")),
      b("[iOS] An app moves through not-running, inactive, active, background, and suspended states; scene-based apps get per-scene life-cycle callbacks (sceneWillResignActive, sceneDidEnterBackground), so one window can background while another stays active.", appleLifecycleRef("Managing your app’s life cycle; scene life-cycle states")),
      b("[Android] The unit of UI life cycle is the Activity (and Fragment): onCreate/onStart/onResume make it visible and interactive; onPause/onStop/onDestroy tear it down. Configuration changes such as rotation destroy and recreate the Activity by default.", androidActivityRef("The activity lifecycle; configuration changes")),
      b("State has three lifetimes and they must not be confused: transient UI state (scroll position, text field focus) dies with the screen; saved instance state (small, serializable) survives process death for restoration; persistent data (files/database) survives relaunch and process death, but is removed on uninstall except where the platform explicitly preserves it (for example backed-up or shared-container data). Putting persistent data only in memory, or transient state in the database, are symmetric bugs.", synth("Original synthesis for mobile-platforms-lifecycle: three-lifetime taxonomy derived from Apple state-restoration and Android saved-instance-state documentation.")),
      b("[Android] Saved instance state is a small Bundle written before the process may be killed; it is for restoration (ids, scroll, form fields), not a data store, and oversized bundles fail at transaction limits.", androidActivityRef("Save and restore activity state; saved instance state")),
      b("[iOS] State restoration similarly archives view-controller/scene state so a relaunched app can return the user to where they were; data the user created belongs in files or a database, not restoration archives.", appleLifecycleRef("Preserving your app’s UI across launches; state restoration")),
      b("Sandboxing: each app gets a private container; access to photos, location, microphone, notifications, and other apps' data goes through permission prompts and system-mediated pickers. Design for denial — every permission has a not-granted path that still leaves the app usable.", appleHigRef("Privacy; requesting permission and handling denial")),
      b("[Android] Runtime (dangerous) permissions are requested in context and can be revoked at any time in settings; the app must re-check at use time, not cache a grant from first launch. [iOS] Authorization status is likewise checked per capability (notDetermined/denied/authorized).", androidFundamentalsRef("App permissions; runtime permissions and revocation")),
      b("Why mobile differs from web/server: intermittent connectivity, metered battery and data, small screens with touch input, OS-enforced background limits, app-store distribution with review, and a device the user carries — sensors, interruptions (calls, notifications), and one-handed use are normal, not edge cases.", synth("Original synthesis for mobile-platforms-lifecycle: framing derived from Apple HIG platform considerations and Android app-fundamentals documentation.")),
    ],
    tradeoffs: [
      b("Restoring exact UI state after process death costs serialization discipline on every screen; restoring only navigation destination + persistent data is cheaper but loses in-progress input. Choose per screen by what the user would lose, not uniformly.", synth("Original design-judgment synthesis for mobile-platforms-lifecycle, from Apple/Android restoration documentation trade-offs.")),
      b("Requesting permissions up front maximizes grant context loss and denial; requesting just-in-time at the feature explains itself but adds branching at every entry point. Platform guidance favors just-in-time with a rationale.", appleHigRef("Privacy; requesting permission in context")),
      b("Holding state in a singleton/application object survives rotation but not process death; it feels like persistence during development and fails exactly in the field. Saved state + persistent store is more work and is the only correct layering.", androidActivityRef("Configuration changes; process death and state loss")),
    ],
    pitfalls: [
      b("Assuming onDestroy / applicationWillTerminate will run: when the OS kills a backgrounded process, no further callbacks are guaranteed. Anything not already persisted is lost.", androidActivityRef("Process lifecycle; when the system kills your app process")),
      b("Keeping the only copy of user input in view state: rotation, background kill, or a low-memory reclaim discards it. Persist drafts as the user types (M5/M6).", synth("Original pitfall synthesis for mobile-platforms-lifecycle, derived from Android configuration-change and iOS scene life-cycle documentation.")),
      b("Testing only on a simulator/emulator with plenty of memory: process death, permission denial, and interruption paths never trigger. Force-stop/kill-and-restore and denied-permission runs belong in the test plan (M9).", synth("Original pitfall synthesis for mobile-platforms-lifecycle: testing implication of the documented life-cycle model.")),
    ],
    sources: [MOBILE_SOURCES.appleHig, MOBILE_SOURCES.appleLifecycle, MOBILE_SOURCES.androidFundamentals, MOBILE_SOURCES.androidActivity],
  },
  {
    id: U2,
    title: "Mobile UI architecture (basics)",
    module: "UI & state",
    reading: "Apple SwiftUI documentation and Human Interface Guidelines (official); Google Jetpack Compose documentation and Material Design guidelines (official). Basics: assumes M1 and general programming fluency; no prior UI-framework experience assumed — declarative UI is built from first principles. Concepts first, platform specifics labeled [iOS]/[Android].",
    hours: 6,
    normalWeek: 2,
    accelerated: true,
    notes: [
      b("Declarative UI inverts the imperative model: you describe the screen as a function of state, UI = f(state), and the framework diffs/recomposes when state changes. You never mutate views directly; you change state and the screen follows. Most beginner bugs are fighting this inversion.", androidComposeRef("Thinking in Compose; declarative UI paradigm")),
      b("[iOS] SwiftUI views are lightweight value types recreated on state change; identity (which view is which across updates) comes from structural position or explicit id. [Android] Compose functions re-execute (recompose) when observed state changes, with identity from call position and key().", appleSwiftUiRef("View fundamentals; identity and lifetime of views")),
      b("State ownership rule: state lives at the lowest common ancestor of everything that reads or writes it (state hoisting), and flows down as values, up as events. A component that owns state nobody else needs is fine; two components each owning a copy of the same fact is a bug waiting for a sync path.", androidComposeRef("State hoisting; unidirectional data flow in Compose")),
      b("Layout is constraint-based, not absolute pixels: parents propose constraints (min/max width/height), children choose a size within them, parents place children. [iOS] SwiftUI layout negotiation and [Android] Compose measure policies are the same protocol with different names.", androidComposeRef("Compose layout basics; constraints and measurement")),
      b("Density-independent units are mandatory: [iOS] points, [Android] dp/sp. Layout in dp/points, text in sp/dynamic type so user font-size settings scale text without breaking layout; hard-coded pixel sizes break on other devices and accessibility settings.", materialDesignRef("Layout; density-independent pixels and scalable text")),
      b("Lists are virtualized: only visible rows are composed/created and cells are recycled. Row identity must be stable (item id, not index), or state (selection, swipe, text fields) attaches to the wrong row after inserts/deletes.", appleSwiftUiRef("Lists; identifiable rows and identity")),
      b("Accessibility is part of the component contract, not polish: semantic labels/roles for screen readers (VoiceOver/TalkBack), minimum touch targets (44pt [iOS] / 48dp [Android] guidance), sufficient contrast, and layouts that survive large text. Icon-only buttons without labels are invisible to screen-reader users.", appleHigRef("Accessibility; touch targets, labels, and Dynamic Type")),
      b("A design system is a component library with tokens (color, type scale, spacing) plus usage rules; building screens from shared components keeps behavior (loading, error, empty states) consistent and makes platform-convention changes one edit instead of fifty.", materialDesignRef("Design system; components and tokens")),
      b("Every screen has more states than the happy path: loading, empty, error, offline-stale, and permission-denied are first-class layouts designed with the content state, not spinners bolted on later.", synth("Original synthesis for mobile-ui-architecture: screen-state completeness derived from HIG/Material component-state guidance.")),
    ],
    tradeoffs: [
      b("Declarative UI removes manual view-sync bugs but makes identity/recomposition the new failure mode: unstable keys or state read in the wrong scope cause lost scroll, flicker, or whole-screen recomposition. The trade is worth it; the debugging skill changes.", androidComposeRef("Recomposition; stability and skipping")),
      b("Hoisting state up makes components reusable and testable but threads parameters through layers; keeping state local is simpler until a sibling needs it. Hoist to the lowest common ancestor — no higher.", androidComposeRef("State hoisting; where to hoist state")),
      b("Platform-native components (SwiftUI/Material) inherit accessibility, conventions, and OS updates for free but look platform-specific; a fully custom design system unifies brand across platforms at the cost of reimplementing behavior users already know.", appleHigRef("Platform conventions; designing with system components")),
    ],
    pitfalls: [
      b("Mutating a view or a plain variable and expecting the screen to update: only observable state ([iOS] @State/@Observable, [Android] MutableState/StateFlow collected as state) triggers re-render.", appleSwiftUiRef("State and data flow; observable state")),
      b("Using list index as row identity: after a deletion, per-row state (expanded, checked, typed text) shifts onto the wrong item.", androidComposeRef("Lazy lists; item keys and identity")),
      b("Fixed-height text containers and pixel-sized touch targets: large-text accessibility settings clip content and small targets fail motor-accessibility guidance.", materialDesignRef("Accessibility; touch targets and text scaling")),
      b("Reading state high in the tree (whole screen recomposes per keystroke) or writing state during composition (infinite recomposition loops).", androidComposeRef("Recomposition scope; side effects in Compose")),
    ],
    sources: [MOBILE_SOURCES.appleSwiftUi, MOBILE_SOURCES.appleHig, MOBILE_SOURCES.androidCompose, MOBILE_SOURCES.materialDesign],
  },
  {
    id: U3,
    title: "State, navigation & architecture patterns",
    module: "UI & state",
    reading: "Google Guide to App Architecture (official); Apple SwiftUI/Observation documentation (official); Fowler, Patterns of Enterprise Application Architecture (Addison-Wesley, 2002), presentation patterns. Assumes M1–M2. Concepts first, platform specifics labeled.",
    hours: 6,
    normalWeek: 3,
    accelerated: true,
    notes: [
      b("Unidirectional data flow (UDF): state flows down to the UI, events flow up to the state holder, and the holder produces new state through one path (a reducer: (state, event) -> state). One direction means every screen state is reproducible from an event sequence — which is what makes it testable (M9) and debuggable.", androidArchitectureRef("UI layer; unidirectional data flow and state holders")),
      b("MVVM/MVI are the same idea at different strictness: a ViewModel/presentation model holds screen state and exposes it as an observable stream ([Android] StateFlow, [iOS] @Observable); MVI formalizes intents/events and a single immutable state. Fowler’s Presentation Model is the ancestor: presentation logic separated from the view so it can be tested without UI.", fowlerPoeaaRef("Presentation patterns: Presentation Model, Model View Controller")),
      b("The ViewModel survives configuration changes ([Android] rotation) but not process death; process-death survival needs saved state for the small restoration subset and the persistent store for data (M1 lifetimes). Conflating the two is the classic architecture bug.", androidArchitectureRef("ViewModel; surviving configuration changes vs process death")),
      b("Navigation is state: a back stack of destinations (route + arguments) that can be modeled, saved, restored, and deep-linked. Treating navigation as imperative push/pop calls scattered in views makes deep links, restoration, and testing somebody else’s problem later.", androidNavigationRef("Navigation principles; back stack and deep links")),
      b("Deep links are an external API: a URL from a notification, browser, or another app must land on a coherent stack (synthetic back stack to the parent), handle signed-out and missing-content cases, and never trust link parameters as authorization.", androidNavigationRef("Deep links; synthetic back stack")),
      b("Layering that pays: UI layer (screens + state holders) -> domain/use-case layer only where logic is shared or complex -> data layer (repositories mediating network + database, M4–M6). A repository exposes one source of truth per data type; screens never call network and database separately and reconcile in the view.", androidArchitectureRef("Data layer; repositories and single source of truth")),
      b("Dependency injection is manual wiring made explicit: constructors take collaborators (repository, clock, dispatcher), so tests substitute fakes. Frameworks ([Android] Hilt, [iOS] manual composition/environment) automate the wiring; the architecture point is the seam, not the framework.", androidArchitectureRef("Dependency injection; manual DI and Hilt")),
      b("Modularization splits by feature with explicit dependencies (feature modules depend on core/data, never sideways into each other’s internals). It buys build parallelism and ownership boundaries; it costs interface design up front, so modularize at feature seams, not per class.", synth("Original synthesis for state-navigation-architecture: modularization trade-offs derived from Android architecture guidance on modularization.")),
    ],
    tradeoffs: [
      b("Single immutable state + reducer (MVI) makes every transition explicit and replayable, at the cost of boilerplate for trivial screens; multiple observable properties (classic MVVM) are lighter but allow inconsistent intermediate states. Choose per screen complexity.", synth("Original design-judgment synthesis for state-navigation-architecture comparing MVI/MVVM strictness.")),
      b("Navigation-as-state enables deep links/restoration/testing but requires modeling destinations as data; imperative navigation is faster to write for a prototype and expensive to retrofit when marketing wants links.", androidNavigationRef("Navigation as state; type-safe routes")),
      b("A domain layer everywhere adds indirection with no payoff; no domain layer makes shared business rules duplicate across screens. Add use-cases where logic is reused or intricate, call repositories directly elsewhere.", androidArchitectureRef("Domain layer; when use cases earn their place")),
    ],
    pitfalls: [
      b("State holders holding view references (Context/Activity/ViewController) — leaks and crashes after recreation. Pass ids and values, not views.", androidArchitectureRef("ViewModel; what not to store")),
      b("Two sources of truth for one fact (screen state + database + network cache reconciled in the UI) — they diverge offline first (M6).", androidArchitectureRef("Single source of truth; data layer")),
      b("Deep link that pushes a detail screen with no parent stack: Back exits the app instead of going up. Build the synthetic back stack.", androidNavigationRef("Deep links; back stack behavior")),
      b("Business logic in composables/views (formatting rules, validation, pricing) — untestable without UI tests and duplicated per platform surface.", fowlerPoeaaRef("Presentation Model; separating presentation logic")),
    ],
    sources: [MOBILE_SOURCES.androidArchitecture, MOBILE_SOURCES.appleSwiftUi, MOBILE_SOURCES.fowlerPoeaa, MOBILE_SOURCES.androidNavigation],
  },
  {
    id: U4,
    title: "Networking, caching & API clients",
    module: "Data",
    reading: "Apple URLSession documentation (official); Google Android networking guidance (official); RFC 9110 (HTTP Semantics) — methods, idempotency, conditional requests, Retry-After; RFC 9111 (HTTP Caching) — freshness and Cache-Control. Assumes M3; M5–M6 deepen the local side.",
    hours: 5,
    normalWeek: 4,
    accelerated: true,
    notes: [
      b("An API client is a layer, not scattered calls: one place owns base URL, auth header injection, token refresh, error mapping, retry policy, and logging/redaction. Screens and repositories see domain results or typed errors, never raw status codes and JSON.", androidNetworkingRef("Perform network operations; connecting to the network and managing network usage")),
      b("Idempotency decides what may be retried: GET/PUT/DELETE are idempotent by HTTP semantics; POST is not, unless the client sends an idempotency key the server deduplicates on. Retrying a non-idempotent request after a timeout can create duplicates — the timeout means unknown outcome, not failure.", rfc9110Ref("§9.2.2, Idempotent methods")),
      b("Auth tokens: short-lived access token in the Authorization header, refresh token stored in platform secure storage ([iOS] Keychain, [Android] Keystore-backed storage), single-flight refresh so parallel 401s trigger one refresh and replay, and logout that actually revokes/clears. Tokens never go in logs, URLs, or plain preferences.", synth("Original synthesis for networking-caching-api-clients: token handling from platform secure-storage documentation; no single vetted source states the whole policy.")),
      b("Pagination: cursor-based (opaque next-cursor from the server) survives inserts/deletes during scrolling; offset-based skips/duplicates when the collection changes. The client merges pages by stable id, deduplicates overlap, and treats end-of-list as an explicit signal, not a short page guess.", synth("Original synthesis for networking-caching-api-clients: cursor vs offset pagination consequences; labeled synthesis as no canonical mobile source covers it.")),
      b("HTTP caching semantics: freshness lifetime (Cache-Control max-age), validators (ETag/Last-Modified) with conditional revalidation (If-None-Match -> 304), and directives (no-store for sensitive responses, private vs shared). A correct client cache can serve fresh responses offline and revalidate cheaply instead of refetching bodies.", rfc9111Ref("§5.2, Cache-Control; §4.2, freshness; §4.3, validation")),
      b("App-level caching is a policy decision per data class: memory cache (fast, dies with process), disk cache (survives, needs eviction/TTL), and the database as source of truth (M5/M6). Image pipelines add downsampling to display size and memory-pressure eviction (M8).", synth("Original synthesis for networking-caching-api-clients: cache-tier policy derived from platform networking/image guidance.")),
      b("Retry with exponential backoff and jitter, honoring Retry-After, only for retryable failures (network errors, 429, 5xx) and idempotent or key-protected requests, with a bounded attempt budget. Synchronized retries without jitter create thundering herds against a recovering server.", rfc9110Ref("§10.2.3, Retry-After; §15.6, server-error status codes")),
      b("Offline error UX is designed, not defaulted: distinguish offline (show cached data + stale indicator + retry), server error, and client error (4xx — fix the request, do not retry). A spinner forever and a generic 'something went wrong' for all three are the failure modes.", synth("Original synthesis for networking-caching-api-clients: error-taxonomy UX derived from HIG/Material error-state guidance.")),
      b("[iOS] URLSession provides background sessions for transfers that continue while suspended; [Android] large/deferrable transfers belong in WorkManager with network constraints (M7). Foreground-only networking for uploads loses work when the user leaves.", appleUrlSessionRef("Background URL sessions; downloading files in the background")),
    ],
    tradeoffs: [
      b("Aggressive caching makes the app feel instant and work offline, at the cost of staleness bugs that look like data loss; no caching is always fresh and unusable on a train. Freshness policy per data class (TTL + revalidation + stale indicator) is the middle path.", rfc9111Ref("§4.2, freshness lifetime and stale responses")),
      b("Cursor pagination is stable under mutation but cannot jump to page N or show total counts cheaply; offset pagination supports random access and breaks under concurrent inserts. Feeds want cursors; admin tables want offsets.", synth("Original trade-off synthesis for networking-caching-api-clients: cursor vs offset pagination.")),
      b("Retrying more improves success on flaky networks and worsens server load, battery, and duplicate risk. Budget retries by idempotency and failure class, not uniformly.", synth("Original trade-off synthesis for networking-caching-api-clients: retry budget reasoning from RFC 9110 idempotency.")),
    ],
    pitfalls: [
      b("Retrying POST after timeout without an idempotency key: the first request may have succeeded, so the retry duplicates the order/message.", rfc9110Ref("§9.2.2, Idempotent methods; retrying non-idempotent requests")),
      b("Caching authenticated or sensitive responses without no-store/private discipline, then serving them after logout or to another account on the same device.", rfc9111Ref("§5.2, no-store and private directives")),
      b("Token refresh stampede: every parallel request 401s and refreshes independently, invalidating each other’s tokens. Single-flight the refresh.", synth("Original pitfall synthesis for networking-caching-api-clients: concurrent refresh race.")),
      b("Treating 4xx as retryable and 429 as fatal — exactly backwards: client errors need a changed request; rate limiting needs backoff honoring Retry-After.", rfc9110Ref("§15.5, client-error status codes; §10.2.3, Retry-After")),
    ],
    sources: [MOBILE_SOURCES.appleUrlSession, MOBILE_SOURCES.androidNetworking, MOBILE_SOURCES.rfc9110, MOBILE_SOURCES.rfc9111],
  },
]

export const CARDS_A: Flashcard[] = [
  card(U1, "process-death", "Why must a mobile app be correct under process death at any point?", "The OS owns the process: it can suspend a backgrounded app and terminate it under memory pressure without running cleanup callbacks. Anything not already persisted or saved for restoration is lost.", synth("Original card synthesis for mobile-platforms-lifecycle from Apple/Android life-cycle documentation.")),
  card(U1, "three-lifetimes", "Name the three state lifetimes and one example of each.", "Transient UI state (scroll/focus — dies with the screen); saved instance state (small serializable bundle/archive — survives process death for restoration); persistent data (files/database — survives relaunch).", synth("Original card synthesis for mobile-platforms-lifecycle: three-lifetime taxonomy from platform restoration docs.")),
  card(U1, "android-rotation", "[Android] What happens to an Activity on rotation by default, and what survives?", "The Activity is destroyed and recreated (configuration change). ViewModel state survives; plain fields do not unless saved in the instance-state Bundle or a persistent store.", androidActivityRef("Configuration changes; ViewModel and saved state")),
  card(U1, "ios-scene", "[iOS] Why is life cycle per-scene rather than only per-app?", "Scene-based apps can have multiple windows/scenes in different states (one active, one backgrounded), so callbacks arrive per scene; app-level state alone cannot describe the UI.", appleLifecycleRef("Scene life cycle; managing multiple scenes")),
  card(U1, "saved-state-size", "What belongs in saved instance state, and what does not?", "Small restoration data: ids, scroll position, in-progress form fields. Not user data or large objects — [Android] oversized Bundles fail; persistent data belongs in files/database.", androidActivityRef("Save and restore activity state")),
  card(U1, "permission-denial", "What must every permission-gated feature implement besides the granted path?", "A denied/revoked path that leaves the app usable, with status re-checked at use time — grants can be revoked in settings at any moment on both platforms.", appleHigRef("Privacy; handling denied permission")),
  card(U1, "sandbox", "What does app sandboxing imply for accessing user data like photos?", "The app has a private container; outside data is reached through permission prompts and system-mediated pickers, never direct filesystem access to other apps’ data.", androidFundamentalsRef("App sandbox; storage and permissions model")),
  card(U2, "ui-f-state", "State the declarative UI equation and its consequence for updates.", "UI = f(state): describe the screen from state; change state and the framework re-renders/diffs. You never mutate views directly.", androidComposeRef("Thinking in Compose; declarative paradigm")),
  card(U2, "hoisting", "What is state hoisting and where should state live?", "Moving state to the lowest common ancestor of its readers/writers; values flow down, events flow up. Components become stateless, reusable, and testable.", androidComposeRef("State hoisting")),
  card(U2, "identity", "Why does row identity matter in virtualized lists?", "Recycled rows keep per-row state by identity; index-as-identity shifts state to the wrong item after inserts/deletes. Use stable item ids/keys.", appleSwiftUiRef("Lists; identifiable and identity")),
  card(U2, "layout-protocol", "Describe the constraint layout protocol in one sentence.", "Parent passes size constraints down, child chooses a size within them, parent places the child — no absolute pixel positioning.", androidComposeRef("Layout basics; measurement and placement")),
  card(U2, "units", "Which units for layout and text, and why?", "Layout in density-independent units ([iOS] points, [Android] dp); text in scalable units (Dynamic Type / sp) so user font settings work. Pixels break across densities and accessibility settings.", materialDesignRef("Density and scalable text units")),
  card(U2, "touch-target", "Minimum touch-target guidance on each platform?", "[iOS] 44×44 pt and [Android] 48×48 dp guidance, with semantic labels for screen readers on every interactive element.", appleHigRef("Accessibility; hit targets")),
  card(U2, "screen-states", "Which screen states must be designed besides content?", "Loading, empty, error, offline/stale, and permission-denied — as first-class layouts, not afterthoughts.", synth("Original card synthesis for mobile-ui-architecture from HIG/Material component-state guidance.")),
  card(U3, "udf", "Define unidirectional data flow and the reducer.", "State flows down to UI, events flow up to the state holder; new state = reducer(state, event) through one path, so screen state is reproducible from events.", androidArchitectureRef("Unidirectional data flow")),
  card(U3, "presentation-model", "What is Fowler’s Presentation Model and why does it matter on mobile?", "Presentation state/logic in a UI-independent model the view renders; it is the ancestor of ViewModel/MVI and makes screen logic unit-testable without a device.", fowlerPoeaaRef("Presentation patterns: Presentation Model")),
  card(U3, "vm-survival", "What does a ViewModel survive, and what does it not?", "Survives configuration changes (rotation); does not survive process death — that needs saved state (small subset) + persistent store (data).", androidArchitectureRef("ViewModel lifecycle")),
  card(U3, "nav-state", "Why model navigation as state (a back stack of destinations)?", "Deep links, process-death restoration, and navigation tests all become operations on data instead of scattered imperative calls.", androidNavigationRef("Navigation principles")),
  card(U3, "repository", "What is a repository’s job in the data layer?", "Mediate network + local store behind one interface and expose a single source of truth per data type, so UI never reconciles sources itself.", androidArchitectureRef("Data layer; repositories")),
  card(U3, "di-seam", "What is the architectural point of dependency injection?", "Explicit constructor seams for collaborators (repository, clock, dispatcher) so tests substitute fakes; frameworks only automate wiring.", androidArchitectureRef("Dependency injection")),
  card(U3, "deep-link-trust", "Two rules for deep-link parameters.", "Never treat them as authorization (re-check permissions/ownership), and handle signed-out/missing-content landings with a coherent synthetic back stack.", androidNavigationRef("Deep links; handling external entry")),
  card(U4, "idempotent-retry", "Which requests may be retried automatically, and what makes POST retryable?", "Idempotent methods (GET/PUT/DELETE) and any request carrying a server-deduplicated idempotency key. A timeout is unknown outcome, not failure.", rfc9110Ref("§9.2.2, Idempotent methods")),
  card(U4, "etag", "How does ETag revalidation save bandwidth?", "Client sends If-None-Match with the stored ETag; unchanged resource returns 304 with no body, and the cached copy is served as fresh.", rfc9111Ref("§4.3, validation; conditional requests")),
  card(U4, "cursor-vs-offset", "Cursor vs offset pagination under concurrent inserts?", "Cursor (opaque position token) is stable — no skips/duplicates; offset shifts when items are inserted/deleted, duplicating or skipping rows.", synth("Original card synthesis for networking-caching-api-clients: pagination stability.")),
  card(U4, "backoff-jitter", "Why jitter in exponential backoff?", "Without jitter, clients that failed together retry together (thundering herd) against a recovering server; jitter spreads retries. Honor Retry-After when present.", rfc9110Ref("§10.2.3, Retry-After")),
  card(U4, "token-storage", "Where do refresh tokens live, and where never?", "Platform secure storage ([iOS] Keychain, [Android] Keystore-backed); never logs, URLs, or plain preferences. Access tokens are short-lived and header-injected by the client layer.", synth("Original card synthesis for networking-caching-api-clients from platform secure-storage docs.")),
  card(U4, "cache-tiers", "Name the three app cache tiers and their lifetimes.", "Memory (process lifetime), disk cache (survives relaunch, needs TTL/eviction), database as source of truth (M5/M6). Policy is per data class.", synth("Original card synthesis for networking-caching-api-clients: cache-tier policy.")),
  card(U4, "error-taxonomy", "Three network error classes and the UX for each.", "Offline: cached data + stale indicator + retry. Server 5xx/429: backoff retry. Client 4xx: fix the request, surface the problem, do not retry unchanged.", synth("Original card synthesis for networking-caching-api-clients: error taxonomy.")),
]

export const QUIZ_A: QuizQuestion[] = [
  quiz(U1, "kill-callback", "Your app saves a draft in onDestroy / applicationWillTerminate. Users report lost drafts after switching apps for an hour. Why?", ["The callback ran, but the disk was too full to accept the draft", "The OS may kill a backgrounded process without further callbacks", "The OS blocks storage writes once an app has moved to the background", "The save raced the next launch, which overwrote it with an empty draft"], 1, "Background process termination is not required to deliver destroy/terminate callbacks. The full-disk and race options invent causes; saving in background is allowed — the fix is persisting as the user types / on entering background, not at destroy time.", androidActivityRef("Process lifecycle; system-initiated process death")),
  quiz(U1, "rotation-state", "[Android] A form loses its text on rotation but keeps it when navigating back. Best fix?", ["Hold the text in a static field or singleton object", "Keep it in saved instance state or a ViewModel with SavedStateHandle", "Declare a fixed orientation in the app manifest", "Write every keystroke to a database"], 1, "Rotation recreates the Activity; saved instance state (or a ViewModel with SavedStateHandle) is the restoration mechanism sized for this. A singleton survives rotation but not process death (the field failure), disabling rotation dodges one trigger only, and database-per-keystroke confuses persistent data with transient input (though draft persistence is right for user-created content).", androidActivityRef("Configuration changes; save and restore UI state")),
  quiz(U1, "permission-timing", "When should a photo-backup app first request photo access?", ["On first launch, bundled with every other permission the app uses", "When the user first enables backup", "Never; the sandbox covers it", "In a background task, so the prompt does not interrupt setup"], 1, "Just-in-time, in-context requests are the platform guidance and explain themselves. Up-front bundles maximize denial; the sandbox does not contain the photo library.", appleHigRef("Privacy; requesting permission in context")),
  quiz(U1, "state-layer", "Which placement is correct for a half-written message the user expects to find tomorrow?", ["Transient view state owned by the composer", "The saved instance state bundle", "A persistent file or database", "An in-memory singleton object"], 2, "User-created content expected across relaunch is persistent data. Saved instance state is small restoration data for process death, and transient/singleton state dies with the screen/process.", synth("Original quiz synthesis for mobile-platforms-lifecycle: applying the three-lifetime taxonomy.")),
  quiz(U2, "no-update", "[Android] A counter variable increments in a click handler but the label never changes. Why?", ["Compose caches the label text after the first composition", "The counter is not observable state", "The click never reaches the handler on the composable", "The label is missing a key"], 1, "Only snapshot state (MutableState etc.) read during composition subscribes the composable to changes. Caching/keys are distractors; the handler clearly runs since the variable increments.", androidComposeRef("State in Compose; observable state and recomposition")),
  quiz(U2, "wrong-row", "After deleting the first row, the expanded detail moves to a different item. Cause?", ["The framework’s virtualization recycles rows incorrectly after deletes", "Rows are identified by index, so expansion state stays with the position", "The list is running low on memory", "Expansion state was not saved to the database before the delete ran"], 1, "Identity by position attaches state to position, not item. Stable ids/keys fix it; framework virtualization is working as specified.", androidComposeRef("Lazy lists; keys")),
  quiz(U2, "hoist-where", "Two sibling panels must show the same selected item. Where does selection state live?", ["In each panel, with callbacks keeping the two copies in sync", "In their lowest common ancestor", "In a global singleton", "In the database, with each panel observing the selected row"], 1, "Lowest common ancestor with values down/events up is state hoisting. Copies need sync paths, singletons hide ownership, and transient selection is not persistent data.", androidComposeRef("State hoisting; unidirectional data flow")),
  quiz(U2, "large-text", "At the largest accessibility text size, buttons clip their labels. Root cause and fix?", ["Too many buttons; remove some", "Fixed sizing; use scalable text units and layouts that grow or wrap", "Unsupported text setting; cap the app at the default size", "Oversized font; shrink label text in code until it fits"], 1, "Layout must adapt to Dynamic Type/sp scaling: flexible containers, wrapping, no fixed text heights. Overriding the user setting is an accessibility failure, not a fix.", appleHigRef("Accessibility; Dynamic Type")),
  quiz(U3, "two-truths", "A screen shows stale data offline while another shows fresh data for the same entity. Likely architecture cause?", ["A slow network delaying the refresh on one of the two screens", "Screens reconciling separate sources of truth", "Too many ViewModels competing to read the same database", "A missing database index"], 1, "Per-screen reconciliation diverges exactly when sources disagree (offline). One repository exposing a single source of truth is the fix; speed/indexing do not explain cross-screen inconsistency.", androidArchitectureRef("Single source of truth")),
  quiz(U3, "vm-process", "After the OS kills the backgrounded app, the ViewModel’s in-memory list is empty on return. Correct expectation?", ["A bug: ViewModel should persist", "It is expected; reload from the persistent store", "It is avoidable by moving the list into a singleton", "It is a sign that rotation is being handled wrongly"], 1, "A ViewModel survives rotation, not process death, which destroys all in-memory state including ViewModels and singletons. Reload from the data layer; saved state carries only the small restoration subset.", androidArchitectureRef("ViewModel; process death")),
  quiz(U3, "reducer-test", "Why is reducer-style state easier to unit test than scattered mutation?", ["Reducers execute faster, so large test suites finish much sooner", "A pure (state, event) -> state function needs no UI to test", "Tests cannot read mutable state, but can read reducer output", "Mutation is deprecated, so test tools no longer support it"], 1, "Purity is the point: feed events and assert states, with deterministic transitions testable on the JVM/host and no device needed. Speed and deprecation claims are false.", synth("Original quiz synthesis for state-navigation-architecture: testability consequence of UDF/reducer design.")),
  quiz(U3, "deep-back", "A notification deep link opens a detail screen; Back exits the app. Fix?", ["Disable Back on any screen opened from a deep link", "Synthesize the parent back stack beneath the deep-linked screen", "Open the home screen instead of the linked detail", "Require sign-in first so a session stack exists"], 1, "Deep links must construct a coherent stack so Back/Up behaves as if the user navigated there. Disabling Back traps the user; home/sign-in dodge the requirement.", androidNavigationRef("Deep links; synthetic back stack")),
  quiz(U4, "post-timeout", "A POST /orders times out. The client auto-retries and the user is charged twice. Root cause?", ["The server was too slow to answer within the client’s deadline", "A non-idempotent request was retried with no idempotency key", "Automatic retries are unsafe for every request and method", "The timeout was too short for the client to receive the reply"], 1, "POST is not idempotent and a timeout means an unknown outcome; the first request evidently succeeded. Idempotency keys (or a safe-method design) make retry safe; banning retries entirely or tuning timeouts does not fix duplicate creation.", rfc9110Ref("§9.2.2, Idempotent methods")),
  quiz(U4, "stale-feed", "Feed shows yesterday’s posts with no indicator while online. Most likely?", ["ETag revalidation is returning 304 and working as intended", "Cached data is served without revalidation or a stale cue", "Cursor pagination is skipping the newest page of posts", "An expired token is making the server return old posts"], 1, "Serving stale silently is a freshness-policy failure: TTL/revalidation plus a stale indicator. Correct 304 revalidation would still be current content.", rfc9111Ref("§4.2, freshness and stale responses")),
  quiz(U4, "refresh-stampede", "After token expiry, 20 parallel requests fail with 401 and the user is logged out. Cause?", ["Refresh tokens expire together with the access token they renew", "Parallel refreshes invalidated each other’s tokens", "The server rate-limits parallel calls by revoking the session", "401 means the account was deleted"], 1, "Each request refreshed independently, and concurrent refresh races invalidate rotated tokens. Make refresh single-flight: one in-flight refresh, others wait and replay with the new token.", synth("Original quiz synthesis for networking-caching-api-clients: single-flight refresh.")),
  quiz(U4, "retry-class", "Which failure should NOT be retried unchanged?", ["Connection reset on GET", "429 with Retry-After", "400 validation error", "503 during deploy"], 2, "4xx client errors require a changed request; the others are transient/retryable with backoff (429 honoring Retry-After).", rfc9110Ref("§15.5, client-error status codes")),
]
