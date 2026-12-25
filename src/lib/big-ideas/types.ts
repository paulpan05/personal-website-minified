import type { CitationFields, SourceLink } from '@/lib/study/types'

/**
 * Visual microlearning content model (Phase 0 spike, Dec 24 2026).
 *
 * Lessons are deliberately NOT StudyUnits: no hours/weeks/plans, no
 * practice engines, no lectures. A lesson is a short tap-through deck
 * where every card is one diagram + at most 40 words, and every card
 * carries the same citation discipline as study content
 * (`sourceRefs` into src/lib/study/sources.ts, or a labeled
 * `synthesis`). Assessment is coverage-derived: each lesson keeps a
 * coverage checklist mapping assessable claims to quiz items or an
 * explicit not-assessed reason — counts are an output, never a quota.
 *
 * Host-agnostic by design: nothing here knows whether the surface
 * lands on its own subdomain or inside the Study hub. Progress uses
 * the section-keyed state machinery under the stable key
 * `big-ideas` (see BIG_IDEAS_DEF in src/lib/study/sections.ts).
 */

export type DiagramTone = 'accent' | 'teal' | 'amber' | 'red' | 'dim'

/**
 * How diagram values render. `percent` values are fractions
 * (0.05 -> "5.0%"); `index` values are plain numbers (e.g. a
 * price level or count) with one decimal trimmed.
 */
export type ValueFormat = 'money' | 'years' | 'money-delta' | 'percent' | 'index'

/** Line chart: one or more series over a shared x domain (years). */
export interface CurveDiagram {
  kind: 'curve'
  /** Accessible description of what the chart shows. */
  ariaLabel: string
  xMax: number
  xLabel: string
  yFormat: ValueFormat
  series: Array<{
    label: string
    tone: DiagramTone
    /** [x, y] points, x ascending. End label is derived from the last point. */
    points: Array<[number, number]>
    dashed?: boolean
  }>
}

/** Horizontal comparison bars, optionally with an exact-value marker. */
export interface BarsDiagram {
  kind: 'bars'
  ariaLabel: string
  valueFormat: ValueFormat
  bars: Array<{
    label: string
    value: number
    tone: DiagramTone
    /** Secondary exact value drawn as a tick (e.g. exact vs Rule-of-72). */
    markerValue?: number
    markerLabel?: string
  }>
  /** Caption under the bars, e.g. what a tick means. */
  note?: string
}

/** Stacked breakdown bars: segments must sum to each bar's total. */
export interface StackDiagram {
  kind: 'stack'
  ariaLabel: string
  valueFormat: ValueFormat
  bars: Array<{
    label: string
    segments: Array<{ label: string; value: number; tone: DiagramTone }>
  }>
  note?: string
}

/** Contribution/activity spans on a year timeline, with end outcomes. */
export interface TimelineDiagram {
  kind: 'timeline'
  ariaLabel: string
  xMax: number
  xLabel: string
  rows: Array<{
    label: string
    spans: Array<{ from: number; to: number; tone: DiagramTone; label: string }>
    /** Outcome text at the right edge, e.g. a derived money value. */
    outcome: string
  }>
  note?: string
}

/**
 * Argument map: premise boxes converging on a conclusion box.
 * The visual carries the inference structure (what is assumed,
 * what follows) that prose would have to spell out. Premise and
 * conclusion text wraps inside its box; budgets in validate.ts
 * keep every box inside the viewBox at phone widths.
 */
export interface ArgumentDiagram {
  kind: 'argument'
  ariaLabel: string
  /** 1–3 premises, each a short claim (wraps to ≤3 lines). */
  premises: Array<{ label: string; tone?: DiagramTone }>
  conclusion: { label: string; tone?: DiagramTone }
  /** Optional label on the inference arrow, e.g. "therefore". */
  inference?: string
  note?: string
}

export type DiagramSpec =
  | CurveDiagram
  | BarsDiagram
  | StackDiagram
  | TimelineDiagram
  | ArgumentDiagram

export interface VisualCard extends CitationFields {
  id: string
  title: string
  /** Card body. Title + body together stay within the 40-word cap. */
  text: string
  visual: DiagramSpec
}

export interface VisualQuizItem extends CitationFields {
  id: string
  question: string
  options: string[]
  correct: number
  explanation: string
}

/**
 * One assessable claim from the lesson, mapped to the quiz item(s)
 * that assess it or an explicit reason it is not assessed.
 */
export interface CoverageRow {
  claim: string
  /** Card that teaches the claim. */
  cardId: string
  quizItemIds: string[]
  notAssessedReason?: string
}

export interface VisualLesson {
  id: string
  title: string
  /**
   * Track slug this lesson belongs to (route segment:
   * /<trackId>/<lesson id>). Must match a VisualTrack id in
   * tracks.ts; validated. Progress keys use the lesson id only,
   * so moving a lesson between tracks never orphans progress.
   */
  trackId: string
  /** Display name of the track, denormalized for eyebrows. */
  topic: string
  /** One-line orientation shown before starting; depth honesty lives here. */
  summary: string
  cards: VisualCard[]
  quiz: VisualQuizItem[]
  coverage: CoverageRow[]
  /** "Go deeper" sources; also the registry spine for sourceRefs. */
  sources: SourceLink[]
}

/**
 * A track is one subject area (Finance, Philosophy, …). Adding a
 * track is pure content: register it in tracks.ts with its
 * lessons and the home page, track index route, lesson routes,
 * and daily-quiz pool all derive from the registry. Lesson ids
 * must be unique across ALL tracks (progress is keyed by lesson
 * id under the `big-ideas` section).
 */
export interface VisualTrack {
  /** Route segment and registry key, e.g. `finance`. */
  id: string
  title: string
  /** One-line orientation shown on home and the track index. */
  summary: string
  lessons: VisualLesson[]
}
