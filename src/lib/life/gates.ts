import type { LifeModule, LifeSummary } from './types'

/** Executable content gates; scripts/life-gates.mjs runs the same
 *  checks over the integrated static assets plus mutation fixtures
 *  that must fail. Patterns live in gate-patterns.json, shared with
 *  the script so the two implementations cannot diverge silently. */
// eslint-disable-next-line @typescript-eslint/no-require-imports
const patterns = require('./gate-patterns.json') as { absence: string[] }
const ABSENCE = patterns.absence.map((p) => new RegExp(p, 'i'))

// Label/body/lecture agreement (mirrored in scripts/life-gates.mjs).
// TRACKS must match scripts/generate-life-content.mjs.
const TRACKS: Record<string, [string, string]> = {
  A: ['health', 'Health, body, mind'],
  B: ['money', 'Money'],
  C: ['home-food-transport', 'Home, food, transport'],
  D: ['work-learning', 'Work, learning, productivity'],
  E: ['law-civic-safety', 'Law, civic, safety, emergencies'],
  F: ['relationships-family', 'Relationships, family, communication'],
  G: ['digital-life', 'Digital life, information'],
  H: ['life-admin', 'Life admin, decisions, environment, community'],
}
const STOP = new Set(
  'the and for with your you how what when why who are is of to in on a an or vs from into over under without within between everyday basics introduction using use used make making'.split(
    ' ',
  ),
)
function tokens(text: string): Set<string> {
  const out = new Set<string>()
  for (let w of text.toLowerCase().match(/[a-z0-9]+/g) ?? []) {
    if (w.length < 3 || STOP.has(w)) continue
    for (const suf of ['ing', 'ed', 'es', 's'])
      if (w.length > 4 && w.endsWith(suf) && !w.endsWith('ss')) {
        w = w.slice(0, -suf.length)
        break
      }
    if (w.length > 3 && w.endsWith('e')) w = w.slice(0, -1)
    out.add(w)
  }
  return out
}
// Calibrated 2027-01-01 on 210 modules (median 1.0, p5 0.5, clean
// min 0.4); threshold 1/3 catches label/body swaps, no false positives.
const TITLE_OVERLAP_MIN = 1 / 3

export function lifeGateErrors(
  modules: LifeModule[],
  summaries?: LifeSummary[],
): string[] {
  const errors: string[] = []
  const ids = new Set<string>()
  let longestCorrect = 0
  let quizTotal = 0
  const positions = [0, 0, 0, 0]
  for (const m of modules) {
    if (ids.has(m.id)) errors.push(`${m.id}: duplicate module id`)
    ids.add(m.id)
    if (ABSENCE.some((p) => p.test(JSON.stringify(m))))
      errors.push(`${m.id}: disclosure wording present`)
    if (!m.plainEntry || m.outcomes.length < 3)
      errors.push(`${m.id}: missing plain entry/outcomes`)
    const sourceIds = new Set(m.sources.map((s) => s.id))
    if (m.sources.length < 2) errors.push(`${m.id}: fewer than 2 sources`)
    for (const s of m.sources)
      if (!/^https?:\/\//.test(s.url) || !s.provenance)
        errors.push(`${m.id}: source ${s.id} missing url/provenance`)
    const checkRefs = (refs: string[], where: string) => {
      for (const r of refs)
        if (!sourceIds.has(r)) errors.push(`${m.id} ${where}: dangling source ${r}`)
    }
    for (const section of m.sections)
      for (const bullet of section.bullets) {
        checkRefs(bullet.sourceIds, 'section')
        if (!bullet.sourceIds.length && !/\bsynthesis\b/i.test(bullet.text))
          errors.push(`${m.id}: uncited, unlabelled bullet in ${section.heading}`)
      }
    if (!m.diagram?.title || !(m.diagram.rows?.length || m.diagram.nodes?.length))
      errors.push(`${m.id}: diagram without rows/nodes`)
    if (m.cards.length < 8) errors.push(`${m.id}: fewer than 8 cards`)
    for (const q of m.quiz) {
      checkRefs(q.sourceIds, 'quiz')
      quizTotal++
      positions[q.answerIndex]++
      const lens = q.options.map((o) => o.length)
      if (
        lens[q.answerIndex] === Math.max(...lens) &&
        lens.filter((l) => l === lens[q.answerIndex]).length === 1
      )
        longestCorrect++
      if (q.options.length !== 4) errors.push(`${m.id}: quiz options != 4`)
      if (!q.explanation) errors.push(`${m.id}: quiz item without explanation`)
    }
    if (!m.exercise?.rubric.length || !m.exercise.modelAnswer)
      errors.push(`${m.id}: practice without rubric/model answer`)
    for (const f of m.fastStaling)
      if (!f.asOf || !f.refresh) errors.push(`${m.id}: fast-staling item undated`)
    if (!m.lecture.short.chapters.length || !m.lecture.deep.chapters.length)
      errors.push(`${m.id}: lecture outline missing a tier`)
    if (!/^[0-9a-f]{64}$/.test(m.fingerprint ?? ''))
      errors.push(`${m.id}: fingerprint format`)
    if (
      m.id !== m.code.toLowerCase() ||
      m.track !== m.code[0] ||
      TRACKS[m.track]?.[0] !== m.trackSlug ||
      TRACKS[m.track]?.[1] !== m.trackTitle
    )
      errors.push(`${m.id}: slug/track drift ${m.code}/${m.track}/${m.trackSlug}`)
    const headings = m.sections.map((x) => x.heading.toLowerCase())
    if (headings.some((h) => !h.trim()) || new Set(headings).size !== headings.length)
      errors.push(`${m.id}: section headings empty/duplicate`)
    for (const tier of ['short', 'deep'] as const) {
      const chapters = m.lecture[tier].chapters
      if (chapters.some((c) => !c.trim()))
        errors.push(`${m.id}: ${tier} empty chapter`)
      if (chapters[0] !== m.title)
        errors.push(
          `${m.id}: ${tier} first chapter ${JSON.stringify(chapters[0])} != title`,
        )
    }
    const titleToks = tokens(m.title)
    const bodyToks = tokens(
      [
        m.plainEntry,
        ...m.outcomes,
        ...m.sections.flatMap((x) => [x.heading, ...x.bullets.map((b) => b.text)]),
        JSON.stringify([m.diagram, m.cards, m.quiz, m.exercise]),
      ].join(' '),
    )
    const overlap = titleToks.size
      ? [...titleToks].filter((t) => bodyToks.has(t)).length / titleToks.size
      : 1
    if (overlap < TITLE_OVERLAP_MIN)
      errors.push(`${m.id}: title/body token overlap ${overlap.toFixed(2)} < 1/3`)
  }
  if (quizTotal && longestCorrect / quizTotal > 0.4)
    errors.push(`quiz cueing: longest-correct ${longestCorrect}/${quizTotal} > 40%`)
  if (quizTotal && Math.max(...positions) / quizTotal > 0.4)
    errors.push(`quiz cueing: answer positions ${positions.join('/')} skewed`)
  if (summaries) {
    const byId = new Map(modules.map((m) => [m.id, m]))
    if (summaries.length !== modules.length)
      errors.push(`summaries ${summaries.length} != modules ${modules.length}`)
    for (const s of summaries) {
      const m = byId.get(s.id)
      if (
        !m ||
        s.code !== m.code ||
        s.title !== m.title ||
        s.tier !== m.tier ||
        s.track !== m.track ||
        s.trackSlug !== m.trackSlug ||
        s.cards !== m.cards.length ||
        s.quiz !== m.quiz.length
      )
        errors.push(`${s.id}: summary drift vs module`)
    }
  }
  return errors
}
