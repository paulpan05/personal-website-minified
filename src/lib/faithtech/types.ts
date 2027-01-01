export interface SourceRef { source: string; locator?: string }
export interface FaithTechSource { id: string; cite: string; use?: string }
export type FaithTechBlock =
  | { type: 'heading'; text: string }
  | { type: 'para'; text: string; sourceRefs?: SourceRef[] }
  | { type: 'diagram'; kind: string; caption: string; data?: { nodes?: string[]; edges?: [number, number, string?][]; headers?: string[]; rows?: string[][] }; sourceRefs?: SourceRef[] }
  | { type: 'code'; language?: string; title?: string; code: string; explanation?: string; sourceRefs?: SourceRef[] }
  | { type: 'code-na'; reason: string }
  | { type: 'objection'; text: string; sourceRefs?: SourceRef[] }
  | { type: 'scripture'; ref: string; translation: string; text: string; sourceRefs?: SourceRef[] }
export interface FaithTechUnit {
  id: string; slug: string; title: string; question: string; minutes: number
  wave: string; accelerated: boolean; prereqs: string[]; entry: string
  objectives: string[]; blocks: FaithTechBlock[]
  cards: { front: string; back: string; sourceRefs?: SourceRef[] }[]
  quiz: { q: string; options: string[]; answer: number; why: string; sourceRefs?: SourceRef[] }[]
  practice: { title: string; task: string; rubric: string[]; model: string }
  lecture: { short: { title: string; chapters: string[] }; deep: { title: string; chapters: string[] } }
  glossary: { term: string; def: string }[]
  section: number; sectionSlug: string; sectionTitle: string
  fingerprint: string; sources: FaithTechSource[]
}
export interface FaithTechSection { number: number; slug: string; title: string }
export interface UnitSummary {
  id: string; slug: string; title: string; question: string; minutes: number
  accelerated: boolean; section: number; sectionSlug: string; sectionTitle: string
  cards: number; quiz: number
}
