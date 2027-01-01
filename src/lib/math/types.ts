/**
 * Math surface content schema. Content lives as JSON in
 * src/lib/math/content/ (one file per section-half, merged by
 * registry.ts); these types are the contract the renderer and the
 * gates in gates.ts enforce. Text fields may contain $...$ inline
 * and $$...$$ display TeX, rendered server-side with KaTeX
 * (render-math.ts) — raw TeX never reaches a reader.
 */

export type MathSourceRef =
  | { source: string; locator: string; synthesis?: undefined }
  | { synthesis: string; source?: undefined; locator?: undefined }

export interface MathSource {
  id: string
  title: string
  author: string
  kind: string
  publisher: string
}

export interface MathSectionMeta {
  id: string
  number: number
  title: string
  tagline: string
  overview: string
  normalWeeks: number
  acceleratedWeeks: number
}

export type MathDiagramKind = 'plot' | 'geometry' | 'tree' | 'table' | 'flow'

export interface MathTreeNode {
  root?: string
  label?: string
  children?: Array<MathTreeNode | string>
}

export type MathDiagramData =
  | {
      kind: 'plot'
      fn?: string
      points?: Array<[number, number]>
      xMin?: number
      xMax?: number
      /** Markers at data coordinates, e.g. an open circle for a hole. */
      annotations?: Array<{
        type: 'open-circle'
        x: number
        y: number
        label?: string
      }>
    }
  | {
      kind: 'geometry'
      points: Record<string, [number, number]>
      segments: Array<[string, string]>
    }
  | { kind: 'tree'; root: string; children?: Array<MathTreeNode | string> }
  | {
      kind: 'table'
      headers: string[]
      rows: Array<Array<string | number>>
    }
  | {
      kind: 'flow'
      nodes: string[]
      /** Endpoints by node name or index; optional numeric label. */
      edges: Array<
        | [string | number, string | number]
        | [string | number, string | number, number]
      >
    }

export type MathBlock =
  | { type: 'heading'; text: string }
  | { type: 'para'; text: string; sourceRefs?: MathSourceRef[] }
  | {
      type: 'definition' | 'example' | 'counterexample'
      title: string
      text: string
      sourceRefs?: MathSourceRef[]
    }
  | {
      type: 'theorem'
      title: string
      text: string
      proof?: string
      sourceRefs?: MathSourceRef[]
    }
  | {
      type: 'warning'
      title: string
      text: string
      sourceRefs?: MathSourceRef[]
    }
  | { type: 'list'; items: string[] }
  | { type: 'diagram'; kind: MathDiagramKind; caption: string; data: unknown }
  | { type: 'code'; language: string; code: string; caption: string }

export interface MathCard {
  front: string
  back: string
  sourceRefs: MathSourceRef[]
}

export interface MathQuizItem {
  q: string
  options: string[]
  answer: number
  explanation: string
  sourceRefs: MathSourceRef[]
}

export interface MathPracticeItem {
  kind: 'proof' | 'computation' | 'code'
  prompt: string
  rubric: string[]
  solution: string
  sourceRefs: MathSourceRef[]
}

export interface MathUnit {
  id: string
  title: string
  minutes: number
  accelerated: boolean
  prereqs: string[]
  entry: string
  objectives: string[]
  blocks: MathBlock[]
  cards: MathCard[]
  quiz: MathQuizItem[]
  practice: MathPracticeItem[]
  codeNote: string
  lecture: { shortOutline: string[]; deepOutline: string[] }
}

export interface MathSectionFile {
  section: MathSectionMeta
  sources: MathSource[]
  units: MathUnit[]
}

export interface MathSection extends MathSectionMeta {
  sources: MathSource[]
  units: MathUnit[]
}

/** Metadata-only unit summary for hub/section/plan rendering.
 * Full unit content loads server-side per section (unit-data.ts). */
export interface MathUnitSummary {
  id: string
  title: string
  minutes: number
  accelerated: boolean
  prereqs: string[]
  entry: string
  cards: number
  quiz: number
  practice: number
}

export interface MathSectionSummary extends MathSectionMeta {
  sources: MathSource[]
  units: MathUnitSummary[]
}
