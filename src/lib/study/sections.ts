/**
 * Single registry of Study Hub sections (platform generalization,
 * Dec 23 2026). Every section-shaped surface derives from this list:
 * the StudySection type + guard, local-state section arrays,
 * state-handler merge/reset scoping, hub summaries/cards/continue
 * targets, StudyChrome nav, lecture manifest keys + whitelist, and
 * draft kinds (`<section>-rubric` / `<section>-code`).
 *
 * Adding a section (e.g. Leadership) = one entry here, its content
 * modules, a route page (`src/app/<id>/page.tsx`, host-guarded,
 * noindex), and the per-section content/practice wiring records
 * (hub-sections, rubric-registry, exercise-registry) — those are
 * `Record<StudySection, …>`, so the compiler enumerates what is
 * missing. No platform logic edits.
 *
 * The Language Library and GPU Platforms are a different shape
 * (families × languages/platforms, no plans/judged practice), so
 * they are not StudySections; they appear in nav/hub/assessment
 * lists via LIBRARY_DEF / GPU_PLATFORMS_DEF below.
 */

import {
  ECONOMICS_SECTION_IDS,
  isEconomicsSection,
  type EconomicsSection,
} from '@/lib/economics/sections'

export type PracticeKind = 'rubric' | 'code'

export interface StudySectionDef {
  /** Stable section id: state rows, settings prefix, draft kinds. */
  id: string
  /** Full label for hub cards and headings. */
  label: string
  /** Nav/footer label — the same name as the hub card and page
   * heading (F-65: one name per section everywhere). */
  navLabel: string
  /**
   * Unit-code prefix used in this section's prose (L1, M6, R3,
   * AI-4, GPU-2, D7), or '' when units are not coded. The code for
   * unit i is `${unitCodePrefix}${i + 1}`; headings show it so
   * in-text references resolve (F-65).
   */
  unitCodePrefix: string
  /** Top-level route on the study hosts. */
  route: string
  /** Practice engines this section uses (rubric self-judging, code judge). */
  practiceKinds: readonly PracticeKind[]
  /**
   * R2 lecture prefix segment: lectures/<lectureSectionId>/<unit-id>/.
   * Equals the section id today; kept separate so media layout can
   * diverge from routing/state ids without touching callers.
   */
  lectureSectionId: string
  /** Nav grouping for overflow ("More") menu sections. */
  navGroup: string
  /** Hub card blurb. Counts in copy are derived, never hardcoded. */
  blurb: string
}

export const SECTION_REGISTRY = [
  {
    id: 'system-design',
    label: 'System Design',
    navLabel: 'System Design',
    route: '/system-design',
    practiceKinds: ['rubric'],
    lectureSectionId: 'system-design',
    navGroup: 'Engineering',
    unitCodePrefix: '',
    blurb:
      'How large systems are designed and scaled: storage, caching, queues, and consistency trade-offs. Based on Designing Data-Intensive Applications (DDIA), research papers, RFCs (internet standards), and official documentation. Normal and Accelerated plans, flashcards, quiz, and design practice you judge yourself against a scoring rubric. The System Design Primer is a coverage checklist only.',
  },
  {
    id: 'dsa',
    label: 'Data Structures & Algorithms',
    navLabel: 'Data Structures & Algorithms',
    route: '/dsa',
    practiceKinds: ['code'],
    lectureSectionId: 'dsa',
    navGroup: 'Engineering',
    unitCodePrefix: '',
    blurb:
      'Core data structures and algorithms, with original coding exercises judged automatically in C++, Java, Python, Go, and JavaScript. Based on CLRS (Introduction to Algorithms), Sedgewick & Wayne, and MIT OpenCourseWare. Normal and Accelerated plans, flashcards, and quiz.',
  },
  {
    id: 'leadership',
    label: 'Leadership',
    navLabel: 'Leadership',
    route: '/leadership',
    practiceKinds: ['rubric'],
    lectureSectionId: 'leadership',
    navGroup: 'Engineering',
    unitCodePrefix: 'L',
    blurb:
      'Senior-scope and project-leadership skills: design docs, estimation, stakeholder communication, and incident leadership. Based on practitioner books — experience reports, not controlled evidence. Normal and Accelerated plans, flashcards, quiz, lecture videos in Short and Deep-dive tiers, and writing practice you judge yourself against a scoring rubric.',
  },
  {
    id: 'ai-engineering',
    label: 'AI Engineering',
    navLabel: 'AI Engineering',
    route: '/ai-engineering',
    practiceKinds: ['code', 'rubric'],
    lectureSectionId: 'ai-engineering',
    navGroup: 'Engineering',
    unitCodePrefix: 'AI-',
    blurb:
      'How large AI models are trained and served: parallelism, inference serving, retrieval, evaluation, agents, and data pipelines. Based on published papers. Normal and Accelerated plans, flashcards, quiz, automatically judged exercises that simulate the arithmetic on a CPU (the judge has no GPU or TPU), and design practice you judge yourself against a scoring rubric. Where no canonical source exists, guidance is labeled as original synthesis.',
  },
  {
    id: 'gpu',
    label: 'GPU Systems',
    navLabel: 'GPU Systems',
    route: '/gpu',
    practiceKinds: ['code', 'rubric'],
    lectureSectionId: 'gpu',
    navGroup: 'Engineering',
    unitCodePrefix: 'GPU-',
    blurb:
      'Vendor-neutral GPU concepts: execution model, memory hierarchy, occupancy, and matrix units. Based on Programming Massively Parallel Processors (PMPP) and the Roofline and FlashAttention papers. Normal and Accelerated plans, flashcards, quiz, automatically judged exercises that simulate GPU arithmetic on a CPU (the judge has no GPU, so real kernel writing is unjudged local practice), and design practice you judge yourself against a scoring rubric. Platform APIs live in the separate GPU Platforms section.',
  },
  {
    id: 'mobile',
    label: 'Mobile',
    navLabel: 'Mobile',
    route: '/mobile',
    practiceKinds: ['code', 'rubric'],
    lectureSectionId: 'mobile',
    navGroup: 'Engineering',
    unitCodePrefix: 'M',
    blurb:
      'Mobile development from beginner to advanced, covering both iOS and Android in every unit (concepts first, platform specifics labeled): lifecycle, UI, state, networking, offline sync, performance, testing, and release. Based on official Apple/Google documentation and internet standards (RFC 9110/9111). Normal and Accelerated plans, flashcards, quiz, lecture videos in Short and Deep-dive tiers, automatically judged logic exercises, and design practice you judge yourself against a scoring rubric. Swift/Kotlin apps themselves are not judged — real app builds are unjudged local practice.',
  },
  {
    id: 'reliability',
    label: 'Reliability & Cost',
    navLabel: 'Reliability & Cost',
    route: '/reliability',
    practiceKinds: ['rubric'],
    lectureSectionId: 'reliability',
    navGroup: 'Engineering',
    unitCodePrefix: 'R',
    blurb:
      'Production reliability and cost engineering: SLOs (service-level objectives) and error budgets, observability, capacity, overload, incidents, and cloud cost. Based on Google\'s SRE books and other named sources, with vendor-adjacent sources labeled as such. Normal and Accelerated plans, flashcards, quiz, and practice you judge yourself against a scoring rubric.',
  },
  {
    id: 'agentic-engineering',
    label: 'Agentic Engineering',
    navLabel: 'Agentic Engineering',
    route: '/agentic-engineering',
    practiceKinds: ['rubric'],
    lectureSectionId: 'agentic-engineering',
    navGroup: 'Engineering',
    unitCodePrefix: 'AE',
    blurb:
      'How human work changes when AI agents do a large share of execution — harness design, context, delegation, parallel agents, automation, verification, security, and economics, across research, writing, operations, and ministry/community work, not only software. Evidence-strength labels on every quantitative claim; vendor-authored studies labelled, never neutral proof. Normal and Accelerated plans, flashcards, quiz, lecture videos in Short and Deep-dive tiers, and practice you judge yourself against a scoring rubric.',
  },
  {
    id: 'agentic-platforms',
    label: 'Agentic Platforms',
    navLabel: 'Agentic Platforms',
    route: '/agentic-platforms',
    practiceKinds: ['rubric'],
    lectureSectionId: 'agentic-platforms',
    navGroup: 'Engineering',
    unitCodePrefix: 'AP',
    blurb:
      'Per-platform fluency across real agent systems — coding, research, knowledge work, data, browser and computer use, personal agents, operations and workflow, and frameworks/SDKs: configuration and context, permissions and approvals, tools and connectors, delegation, automation, dated economics, failure modes and migration. Based on official vendor documentation, which is specification for each vendor\'s own system only, never superiority evidence; renames and status are dated in a Reference appendix refreshed quarterly, and the Muse unit is self-referential and disclosed. Normal and Accelerated plans, flashcards, quiz, and practice you judge yourself against a scoring rubric.',
  },
  {
    id: 'distributed-deep',
    label: 'Distributed Deep',
    navLabel: 'Distributed Deep',
    route: '/distributed-deep',
    practiceKinds: ['code', 'rubric'],
    lectureSectionId: 'distributed-deep',
    navGroup: 'Engineering',
    unitCodePrefix: 'D',
    blurb:
      'Advanced distributed systems: consensus (Paxos and successors), replication, time and causality, consistency models, and storage engines, from the original research papers. Assumes System Design is complete. Normal and Accelerated plans, flashcards, quiz, lecture videos in Short and Deep-dive tiers, automatically judged simulations and checkers, and comparison practice you judge yourself against a scoring rubric. Formal-specification (TLA+) work is unjudged local practice.',
  },
] as const satisfies readonly StudySectionDef[]

export type StudySection = (typeof SECTION_REGISTRY)[number]['id']

export const STUDY_SECTIONS: StudySection[] = SECTION_REGISTRY.map(
  (section) => section.id,
)

export function isStudySection(value: unknown): value is StudySection {
  return SECTION_REGISTRY.some((section) => section.id === value)
}

export function sectionDef(section: StudySection): StudySectionDef {
  // Registry-derived type: the entry always exists.
  return SECTION_REGISTRY.find((entry) => entry.id === section)!
}

/** Display code for the unit at `index` (e.g. "M6"), or null. */
export function unitCode(section: StudySection, index: number): string | null {
  const prefix = sectionDef(section).unitCodePrefix
  return prefix ? `${prefix}${index + 1}` : null
}

/** Settings keys are `<section>.*`-prefixed (plan, weeklyHours, …). */
export function settingsPrefix(section: string): string {
  return `${section}.`
}

/** Practice item route: /<section>/practice/<itemId>. */
export function practiceRoute(section: StudySection, itemId: string): string {
  return `${sectionDef(section).route}/practice/${itemId}`
}

/**
 * Language Library: nav/hub presence and card/quiz progress like a
 * section, but a different content shape — not a StudySection.
 */
export const GPU_PLATFORMS_DEF = {
  id: 'gpu-platforms',
  label: 'GPU Platforms',
  navLabel: 'GPU Platforms',
  route: '/gpu/platforms',
  navGroup: 'Reference',
  blurb:
    'One track per GPU programming platform — CUDA, Metal, WebGPU, HIP, Vulkan, Direct3D (the Windows graphics/compute API), Triton, and SYCL (whose track also covers its OpenCL and oneAPI layers inside the units): device and queue setup, dispatch, memory, synchronization, atomics, and profiling, from official documentation, with reference tables that label what each platform guarantees. Each platform has its own videos and tables; all tracks are always shown.',
} as const

export const LIBRARY_DEF = {
  id: 'library',
  label: 'Language Library',
  navLabel: 'Language Library',
  route: '/library',
  navGroup: 'Reference',
  blurb:
    'Standard-library families (heaps, hash maps, sorting, …), one version per programming language: imports, constructions, calls, and internals from official documentation, with reference tables. Each language has its own videos and reference table.',
} as const

/**
 * Big Ideas visual microlearning (Phase 0 pilot, Dec 24 2026):
 * tap-through visual lessons, a different shape from study sections
 * (no plans/practice/lectures), so — like the Library — it is not a
 * StudySection and deliberately absent from NAV_ENTRIES and the hub.
 * Owner decision (Dec 24, 2026): own product Etch on etch.* hosts,
 * not a Study-hub section; the progress key stays `big-ideas`, and assessment
 * membership below is what lets it reuse /api/state topics, quiz
 * attempts, settings (resume position), activity, and local merge.
 */
export const BIG_IDEAS_DEF = {
  id: 'big-ideas',
  label: 'Etch',
  navLabel: 'Etch',
  // Etch home is the etch.* root; no study-host route exists.
  route: '/',
  navGroup: 'Etch',
  blurb:
    'Visual microlearning: two-minute tap-through lessons where the diagram carries the explanation, from vetted sources with per-card citations.',
} as const

/**
 * Apologetics (Phase 0, Dec 24, 2026): training curriculum for
 * Christians studying apologetics, argument-shaped units (objection
 * steelmanned -> biblical case -> evidence -> honest limits -> how
 * to say it -> practice). Owner decision: own product on
 * apologetics.* hosts with Study format, NOT a Study-hub section
 * and NOT Etch tap-cards — so, like Etch/Library, it is not a
 * StudySection and is deliberately absent from NAV_ENTRIES and the
 * hub. Assessment membership below is what lets it reuse
 * /api/state topics/cards/quiz/rubric attempts, settings, activity,
 * and local merge under the stable key `apologetics`.
 */
export const APOLOGETICS_DEF = {
  id: 'apologetics',
  label: 'Apologetics',
  navLabel: 'Apologetics',
  // Apologetics home is the apologetics.* root; unit routes live
  // under /apologetics/* on serving hosts. No study-host route.
  route: '/',
  navGroup: 'Apologetics',
  blurb:
    'Apologetics training for Christians: argument-shaped units with steelmanned objections, cited evidence, honest limits, flashcards, quiz, and conversation practice judged on accuracy and tone.',
} as const

/**
 * Geography: own product on geography.* hosts with Study format,
 * NOT a Study-hub section — like Etch/Apologetics it is absent
 * from NAV_ENTRIES and the hub. Assessment membership below lets
 * it reuse /api/state topics/cards/quiz/settings/activity and
 * local merge under the stable key `geography`.
 */
export const GEOGRAPHY_DEF = {
  id: 'geography',
  label: 'Geography',
  navLabel: 'Geography',
  // Geography home is the geography.* root; section/unit routes
  // live under /geography/* on serving hosts. No study-host route.
  route: '/',
  navGroup: 'Geography',
  blurb:
    'College geography: physical, human, and regional geography plus GIS, cartography, remote sensing, and methods, with maps as core evidence.',
} as const


/**
 * Biology (Dec 31, 2026): separate Study-form college site on
 * biology.* hosts, NOT a Study-hub section — like Etch/Apologetics
 * it is absent from NAV_ENTRIES and the hub. Assessment membership
 * lets it reuse /api/state topics/cards/quiz/practice, settings,
 * activity, and local merge under the stable key `biology`.
 */
export const BIOLOGY_DEF = {
  id: 'biology',
  label: 'Biology',
  navLabel: 'Biology',
  // Biology hub is the biology.* root; sections/units live at
  // /<section>[/<unit>] there, /biology/... on previews.
  route: '/',
  navGroup: 'Biology',
  blurb:
    'College biology from molecules to ecosystems: mechanism-first units with diagrams, flashcards, quiz, practice, and lectures.',
} as const

/**
 * History (Dec 31, 2026): college-level world history on history.* hosts with Study format, NOT a Study-hub
 * section (and distinct from the Study attempt-history log and Language Library, key
 * `library`). Assessment membership below reuses /api/state topics/
 * cards/quiz/rubric attempts, settings, activity, and local merge
 * under the stable key `history`.
 */
export const HISTORY_DEF = {
  id: 'history',
  label: 'History',
  navLabel: 'History',
  route: '/',
  navGroup: 'History',
  blurb:
    'College-level world history, c. 15,000 BCE to 2000: every region, cited study layers, maps, timelines, flashcards, quiz, and source-criticism practice.',
} as const

/** Literature: separate Study-form college site on literature.*
 * hosts (owner-approved plan Dec 31 2026), NOT a Study section and
 * absent from Study nav/hub. Assessment membership reuses
 * /api/state under the stable key `literature`.
 */
export const LITERATURE_DEF = {
  id: 'literature',
  label: 'Literature',
  navLabel: 'Literature',
  route: '/',
  navGroup: 'Literature',
  blurb:
    'College-level literature across the world\'s traditions: close reading, form, theory, and criticism, with excerpt-first reading in named editions and translations, flashcards, quiz, practice, and lectures.',
} as const


export const LIFE_DEF = {
  id: 'life',
  label: 'Practical Life',
  navLabel: 'Practical Life',
  route: '/',
  navGroup: 'Practical Life',
  blurb:
    'The practical competence of adult life: health, money, home, work, law and safety, relationships, digital life, and life administration.',
} as const

export const FAITHTECH_DEF = {
  id: 'faithtech',
  label: 'Faith Tech',
  navLabel: 'Faith Tech',
  route: '/',
  navGroup: 'Faith Tech',
  blurb:
    'Technology in service of the church: theology, Bible software, AI ethics, media, missions, discipleship, privacy, and tentmaking.',
} as const

/**
 * Earth/Astronomy: own product on earth-astronomy.* hosts with Study
 * format, NOT a Study-hub section — like Etch/Apologetics it is not a
 * StudySection and is deliberately absent from NAV_ENTRIES and the
 * hub. Assessment membership below is what lets it reuse /api/state
 * topics/cards/quiz/settings, activity, and local merge under the
 * stable key `earth-astronomy`.
 */
export const EARTH_ASTRONOMY_DEF = {
  id: 'earth-astronomy',
  label: 'Earth & Astronomy',
  navLabel: 'Earth & Astronomy',
  // Earth/Astronomy home is the earth-astronomy.* root; section and
  // unit routes live at /<section> and /<section>/<slug> there.
  // No study-host route.
  route: '/',
  navGroup: 'Earth & Astronomy',
  blurb:
    'College-depth Earth-system science and astronomy/astrophysics: cited units with diagrams, quantitative practice, flashcards, quiz, and short/deep lectures.',
} as const

/** Sections with card/quiz progress in /api/state (library has no units/plans). */
/** Math (Wave A, Dec 31 2026): own product on math.* hosts, NOT a
 * Study-hub section; assessment membership reuses /api/state
 * topics/cards/quiz/practice/settings and local merge under the
 * stable key `math`. */
export const MATH_DEF = {
  id: 'math',
  label: 'Math',
  navLabel: 'Math',
  route: '/',
  navGroup: 'Math',
  blurb:
    'University mathematics with plans, flashcards, quiz, and self-judged practice from vetted textbooks.',
} as const

/** Sections with card/quiz progress in /api/state (library has no units/plans). */
/**
 * Art (Dec 31, 2026): visual-art college survey on art.* hosts,
 * Study format, own surface like Apologetics — absent from Study
 * nav/hub/registry. Assessment membership reuses /api/state
 * topics/cards/quiz/rubric attempts, settings, activity, and local
 * merge under the stable key `art`.
 */
export const ART_DEF = {
  id: 'art',
  label: 'Art',
  navLabel: 'Art',
  // Art home is the art.* root; section/unit routes under /art/*.
  route: '/',
  navGroup: 'Art',
  blurb:
    'Visual art as a college survey: seeing, materials, global history, architecture, design and film, studio practice, theory, and museums, with cited study layers, cards, quiz, rubric practice, and lectures.',
} as const

/** Physics: college physics on physics.* hosts with Study
 * format, NOT a Study-hub section — like Etch/Apologetics it is
 * absent from NAV_ENTRIES and the hub. Assessment membership
 * below reuses /api/state topics/cards/quiz/rubric attempts,
 * settings, activity, and local merge under the stable key
 * `physics`. */
export const PHYSICS_DEF = {
  id: 'physics',
  label: 'Physics',
  navLabel: 'Physics',
  // Physics home is the physics.* root; section/unit routes live
  // under /physics/* on serving hosts. No study-host route.
  route: '/',
  navGroup: 'Physics',
  blurb:
    'College physics from foundations to advanced theory: plain-English entry, derivations with regimes of validity, computed diagrams, flashcards, quiz, practice, and lectures.',
} as const

export type AssessmentSection =
  | StudySection
  | typeof LIBRARY_DEF.id
  | typeof GPU_PLATFORMS_DEF.id
  | typeof BIG_IDEAS_DEF.id
  | typeof APOLOGETICS_DEF.id
  | typeof GEOGRAPHY_DEF.id
  | typeof HISTORY_DEF.id
  | typeof MATH_DEF.id
  | typeof BIOLOGY_DEF.id
  | typeof LITERATURE_DEF.id
  | typeof ART_DEF.id
  | typeof FAITHTECH_DEF.id
  | typeof EARTH_ASTRONOMY_DEF.id
  | typeof PHYSICS_DEF.id
  // Economics & Finance live sections (own hosts, own registry in
  // src/lib/economics/sections.ts; never in Study nav/hub). Each
  // live section is its own progress key, like a Study section.
  | EconomicsSection
  | typeof LIFE_DEF.id

export const ASSESSMENT_SECTIONS: AssessmentSection[] = [
  ...STUDY_SECTIONS,
  LIBRARY_DEF.id,
  GPU_PLATFORMS_DEF.id,
  BIG_IDEAS_DEF.id,
  APOLOGETICS_DEF.id,
  GEOGRAPHY_DEF.id,
  HISTORY_DEF.id,
  MATH_DEF.id,
  BIOLOGY_DEF.id,
  LITERATURE_DEF.id,
  ART_DEF.id,
  FAITHTECH_DEF.id,
  EARTH_ASTRONOMY_DEF.id,
  PHYSICS_DEF.id,
  ...(ECONOMICS_SECTION_IDS as EconomicsSection[]),
  LIFE_DEF.id,
]

export function isAssessmentSection(
  value: unknown,
): value is AssessmentSection {
  return (
    isStudySection(value) ||
    value === LIBRARY_DEF.id ||
    value === GPU_PLATFORMS_DEF.id ||
    value === BIG_IDEAS_DEF.id ||
    value === APOLOGETICS_DEF.id ||
    value === GEOGRAPHY_DEF.id ||
    value === HISTORY_DEF.id ||
    value === MATH_DEF.id ||
    value === BIOLOGY_DEF.id ||
    value === LITERATURE_DEF.id ||
    value === ART_DEF.id ||
    value === FAITHTECH_DEF.id ||
    value === EARTH_ASTRONOMY_DEF.id ||
    value === PHYSICS_DEF.id ||
    isEconomicsSection(value) ||
    value === LIFE_DEF.id
  )
}

export interface NavEntry {
  id: string
  label: string
  navLabel: string
  route: string
  navGroup: string
}

/** Every top-level study destination, registry order, library last. */
export const NAV_ENTRIES: NavEntry[] = [
  ...SECTION_REGISTRY,
  GPU_PLATFORMS_DEF,
  LIBRARY_DEF,
]

/**
 * The single active nav entry for a pathname: the longest route
 * that matches on a segment boundary (exact, or a prefix followed
 * by `/`). Longest-match matters when one entry's route nests
 * under another's (e.g. a platforms entry under its concepts
 * section) — plain prefix matching would light both pills.
 * Returns null outside every entry (hub, auth, unknown routes).
 */
export function activeNavEntry(pathname: string): NavEntry | null {
  let best: NavEntry | null = null
  for (const entry of NAV_ENTRIES) {
    const matches =
      pathname === entry.route || pathname.startsWith(`${entry.route}/`)
    if (matches && (best === null || entry.route.length > best.route.length)) {
      best = entry
    }
  }
  return best
}

/**
 * Nav layout for many sections: a fixed-capacity set of primary
 * links (a bar-width budget, not a section count) plus the library
 * stay visible; every later registry section moves into a grouped
 * "More" dropdown, so adding modules needs no nav change.
 */
export const NAV_PRIMARY_SECTION_COUNT = 3

export function navLayout(): { primary: NavEntry[]; overflow: NavEntry[] } {
  const sections: NavEntry[] = [...SECTION_REGISTRY]
  return {
    primary: [
      ...sections.slice(0, NAV_PRIMARY_SECTION_COUNT),
      LIBRARY_DEF,
    ],
    overflow: [...sections.slice(NAV_PRIMARY_SECTION_COUNT), GPU_PLATFORMS_DEF],
  }
}

/** Overflow entries grouped by navGroup, registry order preserved. */
export function groupNavEntries(
  entries: NavEntry[],
): Array<{ group: string; entries: NavEntry[] }> {
  const groups: Array<{ group: string; entries: NavEntry[] }> = []
  for (const entry of entries) {
    const existing = groups.find((g) => g.group === entry.navGroup)
    if (existing) existing.entries.push(entry)
    else groups.push({ group: entry.navGroup, entries: [entry] })
  }
  return groups
}
