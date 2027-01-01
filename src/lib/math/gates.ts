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
  unit.lecture.shortOutline.forEach((text, i) =>
    texts.push({ label: `lecture.shortOutline[${i}]`, text }),
  )
  unit.lecture.deepOutline.forEach((text, i) =>
    texts.push({ label: `lecture.deepOutline[${i}]`, text }),
  )
  const refTexts = (
    label: string,
    refs: MathSourceRef[] | undefined,
  ) => {
    refs?.forEach((ref, i) => {
      if (ref.synthesis) {
        texts.push({ label: `${label}.sourceRefs[${i}].synthesis`, text: ref.synthesis })
      }
      if (ref.locator) {
        texts.push({ label: `${label}.sourceRefs[${i}].locator`, text: ref.locator })
      }
    })
  }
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
      // Table headers/cells render through KaTeX; SVG labels
      // (geometry names, tree/flow nodes) render as plain SVG
      // text, so TeX delimiters there would reach the reader raw
      // — the svg-label label lets the gate reject them.
      const data = block.data as Record<string, unknown> | null
      if (data && block.kind === 'table') {
        ;(data.headers as string[] | undefined)?.forEach((text, j) =>
          texts.push({ label: `${at}.headers[${j}]`, text }),
        )
        ;(data.rows as Array<Array<string | number>> | undefined)?.forEach(
          (row, j) =>
            row.forEach((cell, k) =>
              texts.push({ label: `${at}.rows[${j}][${k}]`, text: String(cell) }),
            ),
        )
      } else if (data && block.kind === 'plot') {
        ;(
          data.annotations as
            | Array<{ label?: string }>
            | undefined
        )?.forEach((annotation) => {
          if (annotation.label) {
            texts.push({ label: `${at}.svg-label`, text: annotation.label })
          }
        })
      } else if (data && block.kind === 'geometry') {
        Object.keys((data.points as Record<string, unknown>) ?? {}).forEach(
          (name) => texts.push({ label: `${at}.svg-label`, text: name }),
        )
      } else if (data && block.kind === 'flow') {
        ;(data.nodes as string[] | undefined)?.forEach((text) =>
          texts.push({ label: `${at}.svg-label`, text }),
        )
      } else if (data && block.kind === 'tree') {
        const walk = (node: unknown) => {
          if (typeof node === 'string') {
            texts.push({ label: `${at}.svg-label`, text: node })
            return
          }
          if (node && typeof node === 'object') {
            const record = node as Record<string, unknown>
            const label = record.root ?? record.label
            if (typeof label === 'string') {
              texts.push({ label: `${at}.svg-label`, text: label })
            }
            ;(record.children as unknown[] | undefined)?.forEach(walk)
          }
        }
        walk(data)
      }
    }
    if (block.type === 'code') {
      texts.push({ label: `${at}.caption`, text: block.caption })
      texts.push({ label: `${at}.language`, text: block.language })
    }
    if ('sourceRefs' in block) refTexts(at, block.sourceRefs)
  })
  unit.cards.forEach((card, i) => {
    texts.push({ label: `cards[${i}].front`, text: card.front })
    texts.push({ label: `cards[${i}].back`, text: card.back })
    refTexts(`cards[${i}]`, card.sourceRefs)
  })
  unit.quiz.forEach((item, i) => {
    texts.push({ label: `quiz[${i}].q`, text: item.q })
    item.options.forEach((text, j) =>
      texts.push({ label: `quiz[${i}].options[${j}]`, text }),
    )
    texts.push({ label: `quiz[${i}].explanation`, text: item.explanation })
    refTexts(`quiz[${i}]`, item.sourceRefs)
  })
  unit.practice.forEach((item, i) => {
    texts.push({ label: `practice[${i}].prompt`, text: item.prompt })
    item.rubric.forEach((text, j) =>
      texts.push({ label: `practice[${i}].rubric[${j}]`, text }),
    )
    texts.push({ label: `practice[${i}].solution`, text: item.solution })
    refTexts(`practice[${i}]`, item.sourceRefs)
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
    // Section chrome (hub cards, section header, metadata) renders
    // through KaTeX like unit text; gate it the same way.
    const sectionTexts = [
      { label: 'title', text: section.title },
      { label: 'tagline', text: section.tagline },
      { label: 'overview', text: section.overview },
      ...section.sources.flatMap((source) => [
        { label: `sources.${source.id}.title`, text: source.title },
        { label: `sources.${source.id}.author`, text: source.author },
        { label: `sources.${source.id}.publisher`, text: source.publisher },
      ]),
    ]
    for (const { label, text } of sectionTexts) {
      if (MATH_ABSENCE_PATTERN.test(text)) {
        errors.push(`${section.id} ${label}: banned disclosure wording`)
      }
      try {
        for (const formula of formulasIn(text)) {
          renderTex(formula.tex, formula.display)
        }
      } catch (e) {
        errors.push(
          `${section.id} ${label}: KaTeX strict failed: ${e instanceof Error ? e.message : e}`,
        )
      }
    }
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
        if (label.endsWith('.svg-label') && text.includes('$')) {
          errors.push(
            `${at} ${label}: TeX delimiters in SVG label "${text}" would render raw`,
          )
        }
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

/**
 * Visible-raw-TeX gate over rendered HTML: after removing script/
 * style payloads (RSC flight data carries source strings), code
 * blocks (literal $ is correct there), and KaTeX MathML
 * annotations (the TeX source, not visible), any remaining
 * $...$ in visible text is raw TeX that skipped the renderer.
 */
export function visibleRawTexErrors(html: string): string[] {
  const visible = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<pre[\s\S]*?<\/pre>/gi, ' ')
    .replace(/<code[\s\S]*?<\/code>/gi, ' ')
    .replace(/<annotation[\s\S]*?<\/annotation>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replaceAll('&amp;', '&')
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&quot;', '"')
    .replaceAll('&#x27;', "'")
  const errors: string[] = []
  for (const match of visible.matchAll(/\$[^$\n]{1,120}\$/g)) {
    errors.push(`visible raw TeX: ${match[0]}`)
  }
  return errors
}
