import { validateDiagramData } from './diagram'
import { formulasIn, renderTex } from './render-math'
import type { MathSection, MathSourceRef, MathUnit } from './types'

/**
 * Executable Math content gates, run by tests/math.spec.ts against
 * the registry and against known-bad fixtures (each gate must be
 * able to fail). Pure: callers pass sections, so fixtures need no
 * files. Covers citation coverage, quiz cueing, KaTeX strictness
 * over every formula, diagram shapes, id/prereq integrity, and
 * the disclosure-absence rule.
 */

const ALLOWED_SOURCE_KINDS = new Set([
  'open-textbook',
  'textbook',
  'university-course',
  'official-reference',
  'paper',
  'preprint',
])

/** Wording that must never appear in math data/UI (owner rule). */
export const MATH_ABSENCE_PATTERN =
  /needs-review|AI-generated|not-human-reviewed|not yet owner-reviewed/i

function checkRefs(
  label: string,
  refs: MathSourceRef[] | undefined,
  sourceIds: Set<string>,
  required: boolean,
): string[] {
  if (!refs || refs.length === 0) {
    return required ? [`${label}: missing sourceRefs`] : []
  }
  const errors: string[] = []
  for (const ref of refs) {
    if (ref.synthesis !== undefined) {
      if (ref.synthesis.trim().length < 10) {
        errors.push(`${label}: synthesis justification too short`)
      }
      continue
    }
    if (!ref.source || !sourceIds.has(ref.source)) {
      errors.push(`${label}: unresolved source "${ref.source ?? ''}"`)
    }
    if (!ref.locator || ref.locator.trim().length < 3) {
      errors.push(`${label}: source "${ref.source}" missing locator`)
    }
  }
  return errors
}

function unitTexts(unit: MathUnit): Array<{ label: string; text: string }> {
  const texts: Array<{ label: string; text: string }> = [
    { label: 'title', text: unit.title },
    { label: 'entry', text: unit.entry },
    { label: 'codeNote', text: unit.codeNote },
  ]
  unit.objectives.forEach((text, i) =>
    texts.push({ label: `objectives[${i}]`, text }),
  )
  unit.blocks.forEach((block, i) => {
    const at = `blocks[${i}]`
    if ('text' in block) texts.push({ label: `${at}.text`, text: block.text })
    if ('title' in block && block.title) {
      texts.push({ label: `${at}.title`, text: block.title })
    }
    if (block.type === 'theorem' && block.proof) {
      texts.push({ label: `${at}.proof`, text: block.proof })
    }
    if (block.type === 'list') {
      block.items.forEach((text, j) =>
        texts.push({ label: `${at}.items[${j}]`, text }),
      )
    }
    if (block.type === 'diagram') {
      texts.push({ label: `${at}.caption`, text: block.caption })
    }
    if (block.type === 'code') {
      texts.push({ label: `${at}.caption`, text: block.caption })
    }
  })
  unit.cards.forEach((card, i) => {
    texts.push({ label: `cards[${i}].front`, text: card.front })
    texts.push({ label: `cards[${i}].back`, text: card.back })
  })
  unit.quiz.forEach((item, i) => {
    texts.push({ label: `quiz[${i}].q`, text: item.q })
    item.options.forEach((text, j) =>
      texts.push({ label: `quiz[${i}].options[${j}]`, text }),
    )
    texts.push({ label: `quiz[${i}].explanation`, text: item.explanation })
  })
  unit.practice.forEach((item, i) => {
    texts.push({ label: `practice[${i}].prompt`, text: item.prompt })
    item.rubric.forEach((text, j) =>
      texts.push({ label: `practice[${i}].rubric[${j}]`, text }),
    )
    texts.push({ label: `practice[${i}].solution`, text: item.solution })
  })
  return texts
}

/** All content errors for a set of sections; empty = pass. */
export function mathContentErrors(sections: MathSection[]): string[] {
  const errors: string[] = []
  const unitIds = new Set<string>()
  for (const section of sections) {
    for (const unit of section.units) {
      if (unitIds.has(unit.id)) errors.push(`duplicate unit id "${unit.id}"`)
      unitIds.add(unit.id)
    }
  }
  for (const section of sections) {
    const sourceIds = new Set(section.sources.map((s) => s.id))
    if (sourceIds.size !== section.sources.length) {
      errors.push(`${section.id}: duplicate source id`)
    }
    for (const source of section.sources) {
      if (!ALLOWED_SOURCE_KINDS.has(source.kind)) {
        errors.push(
          `${section.id}: source "${source.id}" kind "${source.kind}" not allowed`,
        )
      }
      if (!source.title.trim() || !source.author.trim()) {
        errors.push(`${section.id}: source "${source.id}" missing title/author`)
      }
    }
    for (const unit of section.units) {
      const at = `${section.id}/${unit.id}`
      for (const prereq of unit.prereqs) {
        if (!unitIds.has(prereq)) {
          errors.push(`${at}: prereq "${prereq}" does not resolve`)
        }
        if (prereq === unit.id) errors.push(`${at}: prereq is itself`)
      }
      if (!unit.entry.trim()) errors.push(`${at}: empty entry`)
      if (unit.objectives.length === 0) errors.push(`${at}: no objectives`)
      if (unit.cards.length === 0) errors.push(`${at}: no cards`)
      if (unit.quiz.length === 0) errors.push(`${at}: no quiz`)
      if (unit.practice.length === 0) errors.push(`${at}: no practice`)
      if (!unit.codeNote.trim()) errors.push(`${at}: empty codeNote`)
      if (
        unit.lecture.shortOutline.length === 0 ||
        unit.lecture.deepOutline.length === 0
      ) {
        errors.push(`${at}: lecture outlines must be non-empty`)
      }
      // Citations: blocks that carry claims, plus every card/quiz/
      // practice item. Headings, lists, diagrams, code, and
      // warnings (common-error guidance) may omit refs.
      unit.blocks.forEach((block, i) => {
        const label = `${at} blocks[${i}] (${block.type})`
        if (
          block.type === 'definition' ||
          block.type === 'theorem' ||
          block.type === 'example' ||
          block.type === 'counterexample'
        ) {
          errors.push(...checkRefs(label, block.sourceRefs, sourceIds, true))
        } else if (block.type === 'para' || block.type === 'warning') {
          errors.push(...checkRefs(label, block.sourceRefs, sourceIds, false))
        } else if (block.type === 'diagram') {
          for (const error of validateDiagramData(block.kind, block.data)) {
            errors.push(`${label}: ${error}`)
          }
        }
      })
      unit.cards.forEach((card, i) =>
        errors.push(
          ...checkRefs(`${at} cards[${i}]`, card.sourceRefs, sourceIds, true),
        ),
      )
      unit.quiz.forEach((item, i) => {
        const label = `${at} quiz[${i}]`
        errors.push(...checkRefs(label, item.sourceRefs, sourceIds, true))
        if (item.options.length !== 4) {
          errors.push(`${label}: must have exactly 4 options`)
        }
        if (item.answer < 0 || item.answer >= item.options.length) {
          errors.push(`${label}: answer index out of range`)
        }
        if (new Set(item.options).size !== item.options.length) {
          errors.push(`${label}: duplicate options`)
        }
        if (!item.explanation.trim()) {
          errors.push(`${label}: empty explanation`)
        }
      })
      unit.practice.forEach((item, i) => {
        const label = `${at} practice[${i}]`
        errors.push(...checkRefs(label, item.sourceRefs, sourceIds, true))
        if (item.rubric.length === 0) errors.push(`${label}: empty rubric`)
        if (!item.solution.trim()) errors.push(`${label}: empty solution`)
      })
      // KaTeX strict over every formula + absence wording.
      for (const { label, text } of unitTexts(unit)) {
        if (MATH_ABSENCE_PATTERN.test(text)) {
          errors.push(`${at} ${label}: banned disclosure wording`)
        }
        try {
          for (const formula of formulasIn(text)) {
            renderTex(formula.tex, formula.display)
          }
        } catch (e) {
          errors.push(
            `${at} ${label}: KaTeX strict failed: ${e instanceof Error ? e.message : e}`,
          )
        }
      }
    }
  }
  return errors
}

export interface QuizCueing {
  total: number
  /** Fraction where the correct option is the unique longest. */
  longestCorrectRate: number
  /** Answer-position shares, index 0..3. */
  positionShares: number[]
}

/**
 * Quiz cueing at chance: the correct option must not be the
 * longest more often than chance (~25% for 4 options; gate allows
 * headroom), and answer positions must stay roughly uniform.
 */
export function quizCueing(sections: MathSection[]): QuizCueing {
  let total = 0
  let longestCorrect = 0
  const positions = [0, 0, 0, 0]
  for (const section of sections) {
    for (const unit of section.units) {
      for (const item of unit.quiz) {
        total++
        if (item.answer >= 0 && item.answer < 4) positions[item.answer]++
        const lengths = item.options.map((o) => o.length)
        const max = Math.max(...lengths)
        const uniqueLongest =
          lengths.filter((l) => l === max).length === 1 &&
          lengths[item.answer] === max
        if (uniqueLongest) longestCorrect++
      }
    }
  }
  return {
    total,
    longestCorrectRate: total ? longestCorrect / total : 0,
    positionShares: positions.map((n) => (total ? n / total : 0)),
  }
}

export function quizCueingErrors(sections: MathSection[]): string[] {
  const cueing = quizCueing(sections)
  const errors: string[] = []
  if (cueing.longestCorrectRate > 0.35) {
    errors.push(
      `quiz cueing: longest option correct ${(cueing.longestCorrectRate * 100).toFixed(1)}% of ${cueing.total} (chance ~25%, gate 35%)`,
    )
  }
  cueing.positionShares.forEach((share, i) => {
    if (share < 0.15 || share > 0.35) {
      errors.push(
        `quiz cueing: answer position ${i} share ${(share * 100).toFixed(1)}% outside 15-35%`,
      )
    }
  })
  return errors
}
