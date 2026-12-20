export interface SourceLink {
  title: string
  url: string
  kind: string
}

export interface StudyUnit {
  id: string
  title: string
  module: string
  reading: string
  hours: number
  normalWeek: number
  accelerated: boolean
  notes: string[]
  tradeoffs: string[]
  pitfalls: string[]
  sources: SourceLink[]
}

export interface Flashcard {
  id: string
  unitId: string
  front: string
  back: string
}

export interface QuizQuestion {
  id: string
  unitId: string
  question: string
  options: string[]
  correct: number
  explanation: string
}

export interface PracticePrompt {
  id: string
  title: string
  kind: 'system' | 'oo' | 'modern'
  difficulty: string
  clarifying: string[]
  outline: string[]
  sources: SourceLink[]
}

export interface ChecklistItem {
  topic: string
  unitId: string | null
  note: string
}
