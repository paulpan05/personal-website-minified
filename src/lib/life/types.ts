export interface LifeSource {
  id: string
  title: string
  url: string
  kind: string
  provenance: string
}
export interface LifeModule {
  id: string
  code: string
  title: string
  tier: 'accelerated' | 'normal'
  hours: number
  jurisdiction: string
  plainEntry: string
  outcomes: string[]
  sections: { heading: string; bullets: { text: string; sourceIds: string[] }[] }[]
  diagram: {
    type: string
    title: string
    description: string
    rows?: string[][]
    nodes?: string[]
    edges?: [string, string, string][]
  }
  cards: { front: string; back: string }[]
  quiz: {
    q: string
    options: string[]
    answerIndex: number
    explanation: string
    sourceIds: string[]
  }[]
  exercise: { title: string; prompt: string; rubric: string[]; modelAnswer: string }
  adviceBoundary: string | null
  fastStaling: { item: string; asOf: string; refresh: string }[]
  sources: LifeSource[]
  lecture: { short: { chapters: string[] }; deep: { chapters: string[] } }
  track: string
  trackSlug: string
  trackTitle: string
  fingerprint: string
}
export interface LifeTrack {
  code: string
  slug: string
  title: string
}
export interface LifeSummary {
  id: string
  code: string
  title: string
  tier: 'accelerated' | 'normal'
  hours: number
  jurisdiction: string
  track: string
  trackSlug: string
  cards: number
  quiz: number
}
