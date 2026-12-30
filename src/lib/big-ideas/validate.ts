import type { DiagramSpec, VisualLesson, VisualTrack } from './types'

/**
 * Content-integrity validation for visual lessons, run by
 * tests/big-ideas.spec.ts. This is the static half of the clipping
 * gate: label-length and geometry budgets that keep every diagram
 * inside its 360-unit viewBox at phone widths. The browser half
 * (tests/big-ideas-ui.spec.ts) measures real rendered bounding
 * boxes for 100% of cards at 390px and 360px, and proves itself
 * with a known-bad DOM mutation it must fail on.
 *
 * Budgets are derived from the renderer geometry in Diagram.tsx:
 * bar labels get an 86-unit column at ~12px mono (~7.2 units/char),
 * end labels a 66–78 unit reserve, span labels must fit their span.
 */

const MAX_BAR_LABEL_CHARS = 13
const MAX_LEGEND_LABEL_CHARS = 24
const MAX_NOTE_CHARS = 64
export const MAX_CARD_WORDS = 40

function checkLabel(errors: string[], where: string, label: string, max: number) {
  if (!label.trim()) errors.push(`${where}: empty label`)
  if (label.length > max) {
    errors.push(`${where}: label "${label}" is ${label.length} chars (max ${max}) — would clip`)
  }
}

export function validateDiagram(spec: DiagramSpec, where: string): string[] {
  const errors: string[] = []
  if (!spec.ariaLabel.trim()) errors.push(`${where}: missing ariaLabel`)
  if (spec.kind === 'curve') {
    if (spec.series.length === 0) errors.push(`${where}: curve with no series`)
    for (const series of spec.series) {
      checkLabel(errors, where, series.label, MAX_LEGEND_LABEL_CHARS)
      if (series.points.length < 2) errors.push(`${where}: series "${series.label}" needs ≥2 points`)
      for (let i = 0; i < series.points.length; i++) {
        const [px, py] = series.points[i]
        if (!Number.isFinite(px) || !Number.isFinite(py)) {
          errors.push(`${where}: non-finite point in "${series.label}"`)
        }
        if (px < 0 || px > spec.xMax) errors.push(`${where}: point x=${px} outside 0..${spec.xMax}`)
        if (i > 0 && px <= series.points[i - 1][0]) {
          errors.push(`${where}: points not ascending in "${series.label}"`)
        }
      }
    }
  } else if (spec.kind === 'bars') {
    if (spec.bars.length === 0) errors.push(`${where}: bars with no bars`)
    for (const bar of spec.bars) {
      checkLabel(errors, where, bar.label, MAX_BAR_LABEL_CHARS)
      if (!Number.isFinite(bar.value) || bar.value < 0) {
        errors.push(`${where}: bar "${bar.label}" has invalid value ${bar.value}`)
      }
      if (bar.markerValue !== undefined && (!Number.isFinite(bar.markerValue) || bar.markerValue < 0)) {
        errors.push(`${where}: bar "${bar.label}" has invalid marker ${bar.markerValue}`)
      }
    }
    if (spec.note) checkLabel(errors, where, spec.note, MAX_NOTE_CHARS)
  } else if (spec.kind === 'stack') {
    if (spec.bars.length === 0) errors.push(`${where}: stack with no bars`)
    for (const bar of spec.bars) {
      checkLabel(errors, where, bar.label, MAX_BAR_LABEL_CHARS)
      if (bar.segments.length === 0) errors.push(`${where}: stack bar "${bar.label}" has no segments`)
      for (const segment of bar.segments) {
        checkLabel(errors, where, segment.label, MAX_LEGEND_LABEL_CHARS)
        if (!Number.isFinite(segment.value) || segment.value <= 0) {
          errors.push(`${where}: segment "${segment.label}" has invalid value ${segment.value}`)
        }
      }
    }
    if (spec.note) checkLabel(errors, where, spec.note, MAX_NOTE_CHARS)
  } else if (spec.kind === 'argument') {
    // Premise boxes share the 360-unit width: 3 across get ~112
    // units each (~17 chars/line at 11.5px), conclusion spans the
    // middle. Renderer wraps to at most 3 lines; budget chars so
    // wrapping can always fit (long single words cannot wrap).
    if (spec.premises.length < 1 || spec.premises.length > 3) {
      errors.push(`${where}: argument needs 1–3 premises, has ${spec.premises.length}`)
    }
    const charsPerLine = spec.premises.length === 3 ? 17 : spec.premises.length === 2 ? 26 : 52
    for (const premise of spec.premises) {
      checkLabel(errors, where, premise.label, charsPerLine * 3)
      for (const word of premise.label.split(/\s+/)) {
        if (word.length > charsPerLine) {
          errors.push(
            `${where}: premise word "${word}" (${word.length} chars) wider than its ${charsPerLine}-char line — would clip`,
          )
        }
      }
    }
    checkLabel(errors, where, spec.conclusion.label, 44 * 3)
    for (const word of spec.conclusion.label.split(/\s+/)) {
      if (word.length > 44) {
        errors.push(`${where}: conclusion word "${word}" too wide — would clip`)
      }
    }
    if (spec.inference) checkLabel(errors, where, spec.inference, 24)
    if (spec.note) checkLabel(errors, where, spec.note, MAX_NOTE_CHARS)
  } else {
    for (const row of spec.rows) {
      checkLabel(errors, where, row.label, 32)
      checkLabel(errors, where, row.outcome, 10)
      for (const span of row.spans) {
        if (span.from < 0 || span.to > spec.xMax || span.to <= span.from) {
          errors.push(`${where}: span ${span.from}..${span.to} outside 0..${spec.xMax}`)
        }
        // Span width in viewBox units: (360 - 8 - 76) * fraction.
        const spanUnits = 276 * ((span.to - span.from) / spec.xMax)
        if (span.label.length * 7.2 > spanUnits) {
          errors.push(
            `${where}: span label "${span.label}" (${span.label.length} chars) wider than its ${Math.round(spanUnits)}-unit span — would clip`,
          )
        }
      }
    }
    if (spec.note) checkLabel(errors, where, spec.note, MAX_NOTE_CHARS)
  }
  return errors
}

export function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length
}

export function validateLesson(lesson: VisualLesson): string[] {
  const errors: string[] = []
  const cardIds = new Set<string>()
  for (const card of lesson.cards) {
    if (cardIds.has(card.id)) errors.push(`${lesson.id}: duplicate card id "${card.id}"`)
    cardIds.add(card.id)
    const words = wordCount(`${card.title} ${card.text}`)
    if (words > MAX_CARD_WORDS) {
      errors.push(`${lesson.id} card ${card.id}: ${words} words (max ${MAX_CARD_WORDS})`)
    }
    errors.push(...validateDiagram(card.visual, `${lesson.id} card ${card.id}`))
  }
  // The citation line renders its own "Synthesis:" prefix, so a
  // justification carrying the prefix doubles the label.
  for (const item of [...lesson.cards, ...lesson.quiz]) {
    if (item.synthesis && /^synthesis:/i.test(item.synthesis.justification.trim())) {
      errors.push(`${lesson.id} ${item.id}: synthesis justification repeats the "Synthesis:" prefix`)
    }
  }
  const quizIds = new Set<string>()
  for (const item of lesson.quiz) {
    if (quizIds.has(item.id)) errors.push(`${lesson.id}: duplicate quiz id "${item.id}"`)
    quizIds.add(item.id)
    if (item.options.length < 2) errors.push(`${lesson.id} quiz ${item.id}: needs ≥2 options`)
    if (item.correct < 0 || item.correct >= item.options.length) {
      errors.push(`${lesson.id} quiz ${item.id}: correct index out of range`)
    }
    if (!item.explanation.trim()) errors.push(`${lesson.id} quiz ${item.id}: missing explanation`)
  }
  // Coverage: every claim maps to real card + (quiz items or reason),
  // and every quiz item is claimed by at least one coverage row.
  const claimedQuiz = new Set<string>()
  for (const row of lesson.coverage) {
    if (!cardIds.has(row.cardId)) {
      errors.push(`${lesson.id} coverage: unknown card "${row.cardId}" for claim "${row.claim}"`)
    }
    if (row.quizItemIds.length === 0 && !row.notAssessedReason?.trim()) {
      errors.push(`${lesson.id} coverage: claim "${row.claim}" unmapped and unjustified`)
    }
    for (const id of row.quizItemIds) {
      if (!quizIds.has(id)) errors.push(`${lesson.id} coverage: unknown quiz item "${id}"`)
      claimedQuiz.add(id)
    }
  }
  for (const item of lesson.quiz) {
    if (!claimedQuiz.has(item.id)) {
      errors.push(`${lesson.id} quiz ${item.id}: not mapped from any coverage claim`)
    }
  }
  for (const card of lesson.cards) {
    if (!lesson.coverage.some((row) => row.cardId === card.id)) {
      errors.push(`${lesson.id} card ${card.id}: no coverage row`)
    }
  }
  if (lesson.sources.length === 0) errors.push(`${lesson.id}: no go-deeper sources`)
  for (const source of lesson.sources) {
    if (!/^https:\/\//.test(source.url)) errors.push(`${lesson.id}: source url not https: ${source.url}`)
  }
  return errors
}

/**
 * Track-registry integrity: unique track ids, unique lesson ids
 * across all tracks (progress is keyed by lesson id), every
 * lesson's trackId/topic matching its registry entry, and no
 * empty tracks (an empty track would render a dead index page).
 */
export function validateTracks(tracks: VisualTrack[]): string[] {
  const errors: string[] = []
  const trackIds = new Set<string>()
  const lessonIds = new Set<string>()
  for (const track of tracks) {
    if (trackIds.has(track.id)) errors.push(`duplicate track id "${track.id}"`)
    trackIds.add(track.id)
    if (!/^[a-z0-9][a-z0-9-]*$/.test(track.id)) {
      errors.push(`track id "${track.id}" is not a route slug`)
    }
    if (track.lessons.length === 0) errors.push(`track "${track.id}" has no lessons`)
    for (const lesson of track.lessons) {
      if (lessonIds.has(lesson.id)) {
        errors.push(`duplicate lesson id "${lesson.id}" across tracks (progress key collision)`)
      }
      lessonIds.add(lesson.id)
      if (lesson.trackId !== track.id) {
        errors.push(
          `lesson "${lesson.id}" trackId "${lesson.trackId}" != registry track "${track.id}"`,
        )
      }
      if (lesson.topic !== track.title) {
        errors.push(
          `lesson "${lesson.id}" topic "${lesson.topic}" != track title "${track.title}"`,
        )
      }
    }
  }
  return errors
}

/**
 * Quiz answer-cue gate (external audit Dec 30, 2026, finding F2):
 * stored options once put the correct answer second in 80% of
 * items and made it the single longest option in 71% (1.78x the
 * mean wrong-option length), so the daily quiz — which shows
 * options in stored order — could be passed by pattern. The fix
 * is authoring balance, not a runtime shuffle: positions rotate
 * near-uniformly and option lengths are written in parallel.
 * This aggregate check over a whole item pool keeps it that way.
 * Chance rates: correct is single-longest ~1/k of the time in a
 * k-option subset (~28% blended across the current pool), and
 * each position holds ~1/k of correct answers.
 */
export const QUIZ_CUE_LIMITS = {
  /** Correct answer single-longest (or single-shortest) share. */
  maxLengthExtremeShare: 0.35,
  /** Mean correct-length / mean wrong-length ratio bounds. */
  minLengthRatio: 0.85,
  maxLengthRatio: 1.15,
  /** Per-position correct share within an option-count subset. */
  minPositionShare: 0.15,
  maxPositionShare: 0.4,
  /** |absolute-word rate in wrong options − rate in correct|. */
  maxAbsoluteRateGap: 0.05,
  /** Subsets smaller than this are too noisy to gate. */
  minSubsetSize: 20,
} as const

const ABSOLUTE_WORDS = /\b(always|never|only|all|none|every)\b/i

export interface QuizCueItem {
  options: string[]
  correct: number
}

export function quizCueErrors(items: QuizCueItem[]): string[] {
  const errors: string[] = []
  const limits = QUIZ_CUE_LIMITS
  if (items.length < limits.minSubsetSize) return errors
  const pct = (share: number) => `${(share * 100).toFixed(1)}%`

  let singleLongest = 0
  let singleShortest = 0
  let ratioSum = 0
  let absoluteCorrect = 0
  let absoluteWrong = 0
  let wrongCount = 0
  const subsets = new Map<number, { n: number; positions: number[] }>()
  for (const item of items) {
    const lengths = item.options.map((o) => o.length)
    const correctLength = lengths[item.correct]
    const wrongLengths = lengths.filter((_, i) => i !== item.correct)
    if (correctLength > Math.max(...wrongLengths)) singleLongest++
    if (correctLength < Math.min(...wrongLengths)) singleShortest++
    ratioSum += correctLength / (wrongLengths.reduce((a, b) => a + b, 0) / wrongLengths.length)
    if (ABSOLUTE_WORDS.test(item.options[item.correct])) absoluteCorrect++
    item.options.forEach((option, i) => {
      if (i === item.correct) return
      wrongCount++
      if (ABSOLUTE_WORDS.test(option)) absoluteWrong++
    })
    const subset = subsets.get(item.options.length) ?? {
      n: 0,
      positions: Array(item.options.length).fill(0),
    }
    subset.n++
    subset.positions[item.correct]++
    subsets.set(item.options.length, subset)
  }

  const longestShare = singleLongest / items.length
  if (longestShare > limits.maxLengthExtremeShare) {
    errors.push(
      `quiz cues: correct answer is single longest in ${pct(longestShare)} of ${items.length} items (max ${pct(limits.maxLengthExtremeShare)})`,
    )
  }
  const shortestShare = singleShortest / items.length
  if (shortestShare > limits.maxLengthExtremeShare) {
    errors.push(
      `quiz cues: correct answer is single shortest in ${pct(shortestShare)} of ${items.length} items (max ${pct(limits.maxLengthExtremeShare)})`,
    )
  }
  const ratio = ratioSum / items.length
  if (ratio > limits.maxLengthRatio || ratio < limits.minLengthRatio) {
    errors.push(
      `quiz cues: correct options average ${ratio.toFixed(2)}x wrong-option length (allowed ${limits.minLengthRatio}–${limits.maxLengthRatio})`,
    )
  }
  const absoluteGap = Math.abs(absoluteWrong / wrongCount - absoluteCorrect / items.length)
  if (absoluteGap > limits.maxAbsoluteRateGap) {
    errors.push(
      `quiz cues: absolute-word rate gap ${pct(absoluteGap)} between wrong (${pct(absoluteWrong / wrongCount)}) and correct (${pct(absoluteCorrect / items.length)}) options (max ${pct(limits.maxAbsoluteRateGap)})`,
    )
  }
  for (const [optionCount, subset] of subsets) {
    if (subset.n < limits.minSubsetSize) continue
    subset.positions.forEach((count, position) => {
      const share = count / subset.n
      if (share < limits.minPositionShare || share > limits.maxPositionShare) {
        errors.push(
          `quiz cues: position ${position + 1} holds ${pct(share)} of correct answers among ${subset.n} ${optionCount}-option items (allowed ${pct(limits.minPositionShare)}–${pct(limits.maxPositionShare)})`,
        )
      }
    })
  }
  return errors
}
