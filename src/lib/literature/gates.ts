import type { LitModule } from './types'
import { LITERATURE_SECTIONS } from './sections'

/**
 * Executable content gates for Literature (plan §7). Pure functions
 * so tests can mutation-prove each one: feed a known-bad fixture,
 * expect errors; feed shipped content, expect none.
 */
export const BANNED_WORDING =
  /needs[- ]review|not[- ]human[- ]reviewed|awaiting[- ]review|AI[- ]generated|AI[- ]drafted/i
export const CLAIM_LABELS =
  /\b(claim status|verdict score|verdict stamp)\b/i

function words(text: string): number {
  return text.split(/\s+/).filter(Boolean).length
}

export function moduleText(m: LitModule): string {
  return JSON.stringify(m)
}

/** Accent-folded content tokens for label/body agreement checks. */
function labelTokens(text: string): string[] {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .split(/[^a-z]+/)
    .filter((t) => t.length > 2)
}

function tokenPresent(token: string, body: Set<string>): boolean {
  if (body.has(token)) return true
  for (const b of body) if (b.slice(0, 5) === token.slice(0, 5)) return true
  return false
}

/**
 * Label/body agreement (all-sites label audit, Jan 1 2027): the slug
 * must name the module its title/question/body actually teach, and a
 * reproduced excerpt's attribution must name the assigned work.
 * Inventory of all 224 modules found 0 true mismatches; this gate
 * keeps the class from regressing. Generic section headings
 * (Context/Form/Limits…) are structural, not topic labels, and are
 * exempt by design.
 */
export function labelBodyErrors(m: LitModule): string[] {
  const errors: string[] = []
  // Body = everything the module teaches (title, question, entry,
  // sections, primary, diagram), excluding the slug itself.
  const { slug: _slug, ...rest } = m
  const body = new Set(labelTokens(JSON.stringify(rest)))
  const slugTokens = m.slug
    .split('-')
    .filter((t) => t.length > 2 && !['the', 'and'].includes(t))
  const missing = slugTokens.filter((t) => !tokenPresent(t, body))
  if (missing.length >= 2)
    errors.push(
      `${m.code}: slug label/body mismatch, slug tokens absent from title/body: ${missing.join(', ')}`,
    )
  if (m.primary.excerpt) {
    const workTokens = labelTokens(m.primary.work)
    const attr = new Set(labelTokens(m.primary.excerpt.attribution))
    if (
      workTokens.length > 0 &&
      !workTokens.some((t) => tokenPresent(t, attr))
    )
      errors.push(
        `${m.code}: excerpt attribution does not name the assigned work`,
      )
  }
  return errors
}

/** Registry reconciliation: every planned code exactly once, in order. */
export function registryErrors(modules: LitModule[]): string[] {
  const errors: string[] = []
  const planned = LITERATURE_SECTIONS.flatMap((s) => s.codes)
  const got = modules.map((m) => m.code)
  if (got.length !== planned.length)
    errors.push(`module count ${got.length} != planned ${planned.length}`)
  const seen = new Set<string>()
  for (const code of got) {
    if (seen.has(code)) errors.push(`duplicate module ${code}`)
    seen.add(code)
  }
  for (const code of planned)
    if (!seen.has(code)) errors.push(`missing module ${code}`)
  const slugs = new Set<string>()
  for (const m of modules) {
    if (slugs.has(m.slug)) errors.push(`duplicate slug ${m.slug}`)
    slugs.add(m.slug)
    for (const p of m.prereqs)
      if (!planned.includes(p)) errors.push(`${m.code}: unknown prereq ${p}`)
  }
  return errors
}

/** Per-module structural + citation + rights + readability gates. */
export function moduleErrors(m: LitModule): string[] {
  const errors: string[] = []
  const at = (msg: string) => errors.push(`${m.code}: ${msg}`)
  if (m.sections.length !== 5) at(`study sections ${m.sections.length} != 5`)
  for (const s of m.sections)
    if (s.bullets.length < 2 || s.bullets.length > 4)
      at(`section ${s.id} bullets ${s.bullets.length} outside 2-4`)
  if (m.cards.length !== 6) at(`cards ${m.cards.length} != 6`)
  if (m.quiz.length !== 6) at(`quiz ${m.quiz.length} != 6`)
  // Cap raised 6 -> 12 after audit-6: comparative modules legitimately
  // cite more primary/critical sources than the original schema allowed
  // (LF8 cites 12); the floor still guards against thin sourcing.
  if (m.sources.length < 3 || m.sources.length > 12)
    at(`sources ${m.sources.length} outside 3-12`)
  if (m.diagram.items.length < 3 || m.diagram.items.length > 6)
    at(`diagram items ${m.diagram.items.length} outside 3-6`)
  for (const item of m.diagram.items)
    if (!item?.label?.trim() || !item?.detail?.trim())
      at('diagram item missing label/detail')
  if (!m.primary.readingNote?.trim()) at('primary.readingNote missing')
  if (!m.primary.work?.trim() || !m.primary.edition?.trim())
    at('primary work/edition missing')
  // Filler padding in quiz options is a cueing defect (Dec 31 audit).
  for (const q of m.quiz)
    for (const o of q.options)
      if (/\b(in this account|in practice|as a rule|in the main|as the module describes|as the passage presents)\b/i.test(o))
        at(`quiz ${q.id} filler-padded option: ${o}`)
  const sourceIds = new Set(m.sources.map((s) => s.id))
  const checkRefs = (refs: { sourceId: string; locator: string }[], what: string) => {
    if (!refs?.length) at(`${what} has no sourceRefs`)
    for (const r of refs ?? []) {
      if (!sourceIds.has(r.sourceId)) at(`${what} cites unknown source ${r.sourceId}`)
      if (!r.locator?.trim()) at(`${what} citation missing locator`)
    }
  }
  for (const s of m.sections)
    s.bullets.forEach((b, i) => checkRefs(b.sourceRefs, `${s.id}[${i}]`))
  m.cards.forEach((c) => checkRefs(c.sourceRefs, `card ${c.id}`))
  m.quiz.forEach((q) => checkRefs(q.sourceRefs, `quiz ${q.id}`))
  checkRefs(m.practice.sourceRefs, 'practice')
  // Excerpt rights budget.
  if (m.primary.excerpt) {
    const n = words(m.primary.excerpt.text)
    const cap = m.primary.rights === 'in-copyright-brief-quote' ? 60 : 180
    if (n > cap) at(`excerpt ${n} words exceeds ${cap} for ${m.primary.rights}`)
    if (!m.primary.excerpt.attribution.trim()) at('excerpt missing attribution')
  }
  // Entry readability budget.
  const short = words(m.entry.shortAnswer)
  if (short < 80 || short > 260) at(`shortAnswer ${short} words outside 80-260`)
  if (m.entry.canSay.length < 2) at('canSay needs at least 2')
  if (m.entry.shouldNotClaim.length < 1) at('shouldNotClaim needs at least 1')
  // Quiz shape.
  for (const q of m.quiz) {
    if (q.options.length !== 4) at(`quiz ${q.id} options ${q.options.length} != 4`)
    if (q.correct < 0 || q.correct > 3) at(`quiz ${q.id} correct out of range`)
    if (new Set(q.options).size !== q.options.length)
      at(`quiz ${q.id} duplicate options`)
    if (!q.explanation.trim()) at(`quiz ${q.id} missing explanation`)
  }
  // Practice rubric covers every answer section.
  for (const sec of m.practice.answerSections) {
    if (!m.practice.rubric.some((r) => r.section === sec.id))
      at(`practice rubric missing section ${sec.id}`)
    if (!m.practice.modelAnswer[sec.id]?.trim())
      at(`practice model answer missing section ${sec.id}`)
  }
  // Disclosure absence + no claim-status labels, every layer of data.
  const text = moduleText(m)
  if (BANNED_WORDING.test(text)) at('banned disclosure wording present')
  if (CLAIM_LABELS.test(text)) at('claim-status label wording present')
  errors.push(...labelBodyErrors(m))
  return errors
}

/** Quiz cueing across the whole set: longest-correct, length-rank
 * distribution of the correct option, and position rates. Rank gate
 * added after audit-6 found second-longest correct on 41.3% of the
 * bank (chance 25%) — checking only longest-correct missed it. */
export function quizCueStats(modules: LitModule[]): {
  total: number; longestCorrect: number; positions: number[]
  lengthRanks: number[]
} {
  let total = 0
  let longestCorrect = 0
  const positions = [0, 0, 0, 0]
  const lengthRanks = [0, 0, 0, 0]
  for (const m of modules)
    for (const q of m.quiz) {
      total++
      positions[q.correct]++
      const lens = q.options.map((o) => o.length)
      if (lens[q.correct] === Math.max(...lens)) longestCorrect++
      const order = [0, 1, 2, 3].sort((a, b) => lens[b] - lens[a])
      lengthRanks[order.indexOf(q.correct)]++
    }
  return { total, longestCorrect, positions, lengthRanks }
}

export function allContentErrors(modules: LitModule[]): string[] {
  const errors = [...registryErrors(modules)]
  for (const m of modules) errors.push(...moduleErrors(m))
  const cue = quizCueStats(modules)
  if (cue.total > 0 && cue.longestCorrect / cue.total > 0.4)
    errors.push(
      `quiz longest-correct ${cue.longestCorrect}/${cue.total} above 40% (chance 25%)`,
    )
  cue.lengthRanks.forEach((n, i) => {
    const rate = cue.total > 0 ? n / cue.total : 0
    if (rate < 0.15 || rate > 0.35)
      errors.push(
        `quiz correct-answer length-rank ${i + 1} rate ${(rate * 100).toFixed(1)}% outside 15-35% (chance 25%)`,
      )
  })
  return errors
}
