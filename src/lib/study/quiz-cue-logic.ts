import type { QuizQuestion } from '@/lib/study/types'

/**
 * Quiz answer-cue gate (Dec 30, 2026 external audit, F-38/F-39).
 *
 * The Dec 30 audits measured the correct option as the single
 * longest in 713/876 items across all banks (81%, vs ~25% chance
 * for four options), the single shortest in 62/163 GPU-Platforms
 * items, and a lone "documented" wording cue in the Library bank.
 * Length/wording must not predict the key: distractors carry
 * comparable length and specificity, and the rationale lives in
 * the explanation. This module measures those cues so
 * tests/content.spec.ts can fail a bank that regresses.
 *
 * Thresholds: uniquely-longest and uniquely-shortest rates must
 * stay under 40% per bank (chance is ~25% for four options, less
 * with ties), and mean correct-option length must stay within
 * 0.8–1.25× mean distractor length. A bank of four-option items
 * authored without a length cue sits near chance on all three.
 */

export interface QuizCueStats {
  n: number
  longestCorrect: number
  shortestCorrect: number
  longestRate: number
  shortestRate: number
  meanCorrectLength: number
  meanDistractorLength: number
  lengthRatio: number
}

export function quizCueStats(
  quiz: readonly QuizQuestion[],
): QuizCueStats {
  let longestCorrect = 0
  let shortestCorrect = 0
  let correctChars = 0
  let distractorChars = 0
  let distractorCount = 0
  for (const q of quiz) {
    const lengths = q.options.map((o) => o.length)
    const max = Math.max(...lengths)
    const min = Math.min(...lengths)
    if (
      lengths[q.correct] === max &&
      lengths.filter((l) => l === max).length === 1
    ) {
      longestCorrect += 1
    }
    if (
      lengths[q.correct] === min &&
      lengths.filter((l) => l === min).length === 1
    ) {
      shortestCorrect += 1
    }
    correctChars += lengths[q.correct]
    lengths.forEach((l, i) => {
      if (i !== q.correct) {
        distractorChars += l
        distractorCount += 1
      }
    })
  }
  const n = quiz.length
  const meanCorrectLength = n ? correctChars / n : 0
  const meanDistractorLength = distractorCount
    ? distractorChars / distractorCount
    : 0
  return {
    n,
    longestCorrect,
    shortestCorrect,
    longestRate: n ? longestCorrect / n : 0,
    shortestRate: n ? shortestCorrect / n : 0,
    meanCorrectLength,
    meanDistractorLength,
    lengthRatio: meanDistractorLength
      ? meanCorrectLength / meanDistractorLength
      : 0,
  }
}

export const QUIZ_CUE_RATE_LIMIT = 0.4
export const QUIZ_LENGTH_RATIO_RANGE = [0.8, 1.25] as const

/**
 * Wording cues: a term that appears in exactly one option must not
 * systematically mark the key. Checked for the guarantee-label
 * vocabulary the audits flagged ("documented", "label:") — terms
 * whose presence is a writing-style tell, not subject content.
 */
const CUE_TERMS = ['documented', '(label:'] as const

export function quizCueErrors(
  bankName: string,
  quiz: readonly QuizQuestion[],
): string[] {
  const errors: string[] = []
  const stats = quizCueStats(quiz)
  const pct = (r: number) => `${(r * 100).toFixed(1)}%`
  if (stats.longestRate >= QUIZ_CUE_RATE_LIMIT) {
    errors.push(
      `${bankName}: correct option is uniquely longest in ` +
        `${stats.longestCorrect}/${stats.n} (${pct(stats.longestRate)}), ` +
        `limit <${pct(QUIZ_CUE_RATE_LIMIT)}`,
    )
  }
  if (stats.shortestRate >= QUIZ_CUE_RATE_LIMIT) {
    errors.push(
      `${bankName}: correct option is uniquely shortest in ` +
        `${stats.shortestCorrect}/${stats.n} (${pct(stats.shortestRate)}), ` +
        `limit <${pct(QUIZ_CUE_RATE_LIMIT)}`,
    )
  }
  const [lo, hi] = QUIZ_LENGTH_RATIO_RANGE
  if (stats.lengthRatio < lo || stats.lengthRatio > hi) {
    errors.push(
      `${bankName}: mean correct/distractor length ratio ` +
        `${stats.lengthRatio.toFixed(2)} outside ${lo}–${hi} ` +
        `(correct ${stats.meanCorrectLength.toFixed(1)} chars vs ` +
        `distractor ${stats.meanDistractorLength.toFixed(1)})`,
    )
  }
  for (const term of CUE_TERMS) {
    let lone = 0
    let loneCorrect = 0
    for (const q of quiz) {
      const hits = q.options
        .map((o, i) => (o.toLowerCase().includes(term) ? i : -1))
        .filter((i) => i >= 0)
      if (hits.length === 1) {
        lone += 1
        if (hits[0] === q.correct) loneCorrect += 1
      }
    }
    if (lone >= 10 && loneCorrect / lone >= QUIZ_CUE_RATE_LIMIT) {
      errors.push(
        `${bankName}: lone "${term}" option is correct in ` +
          `${loneCorrect}/${lone} (${pct(loneCorrect / lone)}), ` +
          `limit <${pct(QUIZ_CUE_RATE_LIMIT)}`,
      )
    }
  }
  return errors
}

/**
 * Explanations must not reference fixed option letters: options
 * are shuffled at display, so "option A" / "(C)" can point at a
 * different choice than the author meant (F-39). Refer to option
 * content instead.
 */
const LETTER_REFERENCE =
  /\b(?:option|choice)\s+[A-D]\b|\([A-D]\)|\b[A-D]\s+(?:ignores|forgets|inverts|is exactly the bug)\b/

export function quizLetterReferenceErrors(
  bankName: string,
  quiz: readonly QuizQuestion[],
): string[] {
  return quiz
    .filter(
      (q) =>
        LETTER_REFERENCE.test(q.explanation) ||
        LETTER_REFERENCE.test(q.question),
    )
    .map(
      (q) =>
        `${bankName}/${q.id}: explanation or stem references a fixed ` +
        `option letter, which display shuffling invalidates`,
    )
}
