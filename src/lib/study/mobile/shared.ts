import type {
  CitationFields,
  CitedBullet,
  Flashcard,
  QuizQuestion,
  SourceLink,
} from '@/lib/study/types'

/**
 * Mobile shared sources + citation helpers (Dec 25, 2026).
 * Vetted spine is the roadmap Module 5 list: official Apple and
 * Google platform documentation (labeled official documentation),
 * RFC 9110/9111, Kleppmann DDIA replication chapters, Shapiro et
 * al. CRDTs (SSS 2011) plus the INRIA CRDT study (preprint,
 * labeled), and Fowler POEAA presentation patterns (practitioner
 * book). Cross-platform vendor documentation (React Native,
 * Flutter, Kotlin Multiplatform) is labeled vendor documentation.
 * Honesty labels: cross-platform comparisons (M11) and
 * store-review tactics (M10) have no canonical vetted source —
 * those claims are labeled synthesis. Fast-staling material
 * (SwiftUI/Compose APIs, store policies, privacy requirements,
 * SDK minimum versions) lives only in the dated Reference-tab
 * appendix (as of Dec 25, 2026), never as durable claims in unit
 * bullets.
 */

function src(title: string, url: string, kind: string): SourceLink {
  return { title, url, kind }
}

export const MOBILE_SOURCES = {
  appleHig: src("Apple Human Interface Guidelines (official documentation)", "https://developer.apple.com/design/human-interface-guidelines", "official documentation"),
  appleLifecycle: src("Apple UIKit/SwiftUI app and scene life-cycle documentation (official documentation)", "https://developer.apple.com/documentation/uikit", "official documentation"),
  androidFundamentals: src("Google Android Developers: App fundamentals (official documentation)", "https://developer.android.com/guide/components/fundamentals", "official documentation"),
  androidActivity: src("Google Android Developers: Activity lifecycle (official documentation)", "https://developer.android.com/guide/components/activities/activity-lifecycle", "official documentation"),
  appleSwiftUi: src("Apple SwiftUI documentation (official documentation)", "https://developer.apple.com/documentation/swiftui", "official documentation"),
  androidCompose: src("Google Jetpack Compose documentation (official documentation)", "https://developer.android.com/jetpack/compose", "official documentation"),
  materialDesign: src("Material Design guidelines (official documentation)", "https://m3.material.io/", "official documentation"),
  androidArchitecture: src("Google Guide to App Architecture (official documentation)", "https://developer.android.com/topic/architecture", "official documentation"),
  androidNavigation: src("Google Android Navigation documentation (official documentation)", "https://developer.android.com/guide/navigation", "official documentation"),
  fowlerPoeaa: src("Fowler, Patterns of Enterprise Application Architecture (Addison-Wesley, 2002)", "https://martinfowler.com/books/eaa.html", "practitioner book"),
  appleUrlSession: src("Apple URLSession documentation (official documentation)", "https://developer.apple.com/documentation/foundation/urlsession", "official documentation"),
  androidNetworking: src("Google Android networking guidance (official documentation)", "https://developer.android.com/training/basics/network-ops", "official documentation"),
  rfc9110: src("RFC 9110: HTTP Semantics", "https://www.rfc-editor.org/info/rfc9110/", "RFC"),
  rfc9111: src("RFC 9111: HTTP Caching", "https://www.rfc-editor.org/info/rfc9111/", "RFC"),
  appleSwiftData: src("Apple SwiftData/Core Data documentation (official documentation)", "https://developer.apple.com/documentation/swiftdata", "official documentation"),
  androidRoom: src("Google Room persistence library documentation (official documentation)", "https://developer.android.com/training/data-storage/room", "official documentation"),
  androidDataStore: src("Google DataStore documentation (official documentation)", "https://developer.android.com/topic/libraries/architecture/datastore", "official documentation"),
  sqliteDocs: src("SQLite documentation (official documentation)", "https://www.sqlite.org/docs.html", "official documentation"),
  androidOfflineFirst: src("Google Guide to App Architecture: offline-first (official documentation)", "https://developer.android.com/topic/architecture/data-layer/offline-first", "official documentation"),
  ddia: src("Designing Data-Intensive Applications, 2nd edition", "https://www.oreilly.com/library/view/designing-data-intensive/9781098119058/", "canonical textbook"),
  shapiroCrdt: src("Shapiro et al., “Conflict-free Replicated Data Types,” SSS 2011", "https://doi.org/10.1007/978-3-642-24550-3_29", "peer-reviewed paper"),
  crdtStudy: src("A comprehensive study of Convergent and Commutative Replicated Data Types (INRIA RR-7506, 2011)", "https://hal.inria.fr/inria-00555588", "preprint (labeled)"),
  appleSwiftConcurrency: src("Apple Swift Concurrency documentation (official documentation)", "https://developer.apple.com/documentation/swift/concurrency", "official documentation"),
  appleBackgroundTasks: src("Apple BackgroundTasks documentation (official documentation)", "https://developer.apple.com/documentation/backgroundtasks", "official documentation"),
  appleNotifications: src("Apple UserNotifications documentation (official documentation)", "https://developer.apple.com/documentation/usernotifications", "official documentation"),
  kotlinCoroutines: src("Kotlin coroutines documentation (official documentation)", "https://kotlinlang.org/docs/coroutines-overview.html", "official documentation"),
  androidWorkManager: src("Google WorkManager documentation (official documentation)", "https://developer.android.com/topic/libraries/architecture/workmanager", "official documentation"),
  applePerformance: src("Apple Xcode performance/Instruments documentation (official documentation)", "https://developer.apple.com/documentation/xcode/improving-your-app-s-performance", "official documentation"),
  androidPerformance: src("Google Android performance documentation (official documentation)", "https://developer.android.com/topic/performance", "official documentation"),
  androidMacrobenchmark: src("Google Macrobenchmark documentation (official documentation)", "https://developer.android.com/topic/performance/benchmarking/macrobenchmark-overview", "official documentation"),
  appleXctest: src("Apple XCTest documentation (official documentation)", "https://developer.apple.com/documentation/xctest", "official documentation"),
  androidTesting: src("Google Android testing documentation (official documentation)", "https://developer.android.com/training/testing", "official documentation"),
  appleAppPrivacy: src("Apple App Privacy details documentation (official documentation, dated appendix)", "https://developer.apple.com/app-store/app-privacy-details/", "official documentation (dated appendix)"),
  playDataSafety: src("Google Play Data safety documentation (official documentation, dated appendix)", "https://support.google.com/googleplay/android-developer/answer/10787469", "official documentation (dated appendix)"),
  appleReviewGuidelines: src("Apple App Store Review Guidelines (official documentation, dated appendix)", "https://developer.apple.com/app-store/review/guidelines/", "official documentation (dated appendix)"),
  appleTestFlight: src("Apple TestFlight documentation (official documentation)", "https://developer.apple.com/testflight/", "official documentation"),
  playRelease: src("Google Play Console release documentation (official documentation, dated appendix)", "https://support.google.com/googleplay/android-developer/answer/9859348", "official documentation (dated appendix)"),
  androidDistribute: src("Google Android app distribution/signing documentation (official documentation)", "https://developer.android.com/distribute", "official documentation"),
  reactNativeDocs: src("React Native documentation (official vendor documentation, labeled)", "https://reactnative.dev/docs/getting-started", "official vendor documentation (labeled)"),
  flutterDocs: src("Flutter documentation (official vendor documentation, labeled)", "https://docs.flutter.dev/", "official vendor documentation (labeled)"),
  kmpDocs: src("Kotlin Multiplatform documentation (official vendor documentation, labeled)", "https://kotlinlang.org/docs/multiplatform.html", "official vendor documentation (labeled)"),
}

const ref =
  (sourceId: string) =>
  (locator: string): CitationFields => ({
    sourceRefs: [{ sourceId, locator }],
  })

export const appleHigRef = ref("apple-human-interface-guidelines")
export const appleLifecycleRef = ref("apple-app-life-cycle-docs")
export const androidFundamentalsRef = ref("android-app-fundamentals")
export const androidActivityRef = ref("android-activity-lifecycle")
export const appleSwiftUiRef = ref("apple-swiftui-docs")
export const androidComposeRef = ref("android-jetpack-compose-docs")
export const materialDesignRef = ref("material-design-guidelines")
export const androidArchitectureRef = ref("android-guide-app-architecture")
export const androidNavigationRef = ref("android-navigation-docs")
export const fowlerPoeaaRef = ref("fowler-poeaa-2002")
export const appleUrlSessionRef = ref("apple-urlsession-docs")
export const androidNetworkingRef = ref("android-networking-docs")
export const rfc9110Ref = ref("rfc9110")
export const rfc9111Ref = ref("rfc9111")
export const appleSwiftDataRef = ref("apple-swiftdata-docs")
export const androidRoomRef = ref("android-room-docs")
export const androidDataStoreRef = ref("android-datastore-docs")
export const sqliteDocsRef = ref("sqlite-documentation")
export const androidOfflineFirstRef = ref("android-offline-first-guide")
export const ddiaRef = ref("ddia-2e")
export const shapiroCrdtRef = ref("shapiro-crdt-sss-2011")
export const crdtStudyRef = ref("crdt-study-inria-2011")
export const appleSwiftConcurrencyRef = ref("apple-swift-concurrency-docs")
export const appleBackgroundTasksRef = ref("apple-backgroundtasks-docs")
export const appleNotificationsRef = ref("apple-usernotifications-docs")
export const kotlinCoroutinesRef = ref("kotlin-coroutines-docs")
export const androidWorkManagerRef = ref("android-workmanager-docs")
export const applePerformanceRef = ref("apple-performance-docs")
export const androidPerformanceRef = ref("android-performance-docs")
export const androidMacrobenchmarkRef = ref("android-macrobenchmark-docs")
export const appleXctestRef = ref("apple-xctest-docs")
export const androidTestingRef = ref("android-testing-docs")
export const appleAppPrivacyRef = ref("apple-app-privacy-docs")
export const playDataSafetyRef = ref("google-play-data-safety-docs")
export const appleReviewGuidelinesRef = ref("apple-app-store-review-guidelines")
export const appleTestFlightRef = ref("apple-testflight-docs")
export const playReleaseRef = ref("google-play-release-docs")
export const androidDistributeRef = ref("android-distribute-docs")
export const reactNativeDocsRef = ref("react-native-docs")
export const flutterDocsRef = ref("flutter-docs")
export const kmpDocsRef = ref("kotlin-multiplatform-docs")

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
