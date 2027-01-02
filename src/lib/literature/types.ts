/** Literature module content shape (one JSON file per section). */
export interface LitSourceRef {
  sourceId: string
  locator: string
}
export interface LitSource {
  id: string
  title: string
  author?: string
  publisher?: string
  kind: string
  url?: string
}
export interface LitEntry {
  invitation: string
  whyItMatters: string
  shortAnswer: string
  canSay: string[]
  shouldNotClaim: string[]
  sixtySeconds: string
}
export interface LitPrimary {
  work: string
  edition: string
  translator: string | null
  rights: 'public-domain' | 'open' | 'in-copyright-brief-quote'
  excerpt: { text: string; attribution: string } | null
  readingNote: string
}
export interface LitBullet {
  text: string
  sourceRefs: LitSourceRef[]
}
export interface LitStudySection {
  id: 'context' | 'close-reading' | 'form' | 'readings' | 'limits'
  title: string
  bullets: LitBullet[]
}
export interface LitDiagram {
  kind: 'flow' | 'compare' | 'timeline' | 'table'
  title: string
  caption: string
  items: { label: string; detail: string }[]
}
export interface LitCard {
  id: string
  front: string
  back: string
  sourceRefs: LitSourceRef[]
}
export interface LitQuiz {
  id: string
  question: string
  options: string[]
  correct: number
  explanation: string
  sourceRefs: LitSourceRef[]
}
export interface LitPractice {
  id: string
  title: string
  prompt: string
  answerSections: { id: string; label: string; placeholder?: string }[]
  rubric: { section: string; criterion: string; points: number; guidance: string }[]
  modelAnswer: Record<string, string>
  sourceRefs: LitSourceRef[]
}
export interface LitModule {
  code: string
  slug: string
  title: string
  question: string
  prereqs: string[]
  hours: number
  accelerated: boolean
  entry: LitEntry
  primary: LitPrimary
  sections: LitStudySection[]
  diagram: LitDiagram
  sources: LitSource[]
  cards: LitCard[]
  quiz: LitQuiz[]
  practice: LitPractice
}
export interface LitSectionContent {
  section: number
  slug: string
  modules: LitModule[]
}

/** Metadata-index row (generated meta.ts): hub/section/nav data,
 * no body text. Full modules load server-side per section from
 * public/literature-content/ (static assets, never imported). */
export interface LitModuleMeta {
  code: string
  slug: string
  title: string
  question: string
  hours: number
  accelerated: boolean
  sectionSlug: string
  prereqs: string[]
  cardCount: number
  quizCount: number
}

/** Summary projection passed from server pages to client components.
 * Client components must not import literature/content: full
 * modules are externalized static assets loaded server-side
 * (Worker bundle limit). */
export interface LitModuleSummary {
  code: string
  slug: string
  title: string
  question: string
  hours: number
  accelerated: boolean
  sectionSlug: string
}

export interface LiteratureHomeData {
  total: number
  normalHours: number
  acceleratedCount: number
  acceleratedHours: number
  sections: Array<{
    slug: string
    title: string
    modules: LitModuleSummary[]
  }>
}

export interface LiteratureSectionData {
  slug: string
  title: string
  modules: LitModuleSummary[]
}

export interface LiteratureModuleNav {
  section: { slug: string; title: string } | null
  prev: LitModuleSummary | null
  next: LitModuleSummary | null
  prereqs: Array<{ code: string; href: string | null }>
}
