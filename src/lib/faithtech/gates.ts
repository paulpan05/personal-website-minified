import type { FaithTechUnit } from './types'

/** Executable content gates; scripts/faithtech-gates.mjs runs these
 *  over the converted data plus mutation fixtures that must fail.
 *  Patterns live in gate-patterns.json, shared with the script so
 *  the two implementations cannot diverge silently. */
// eslint-disable-next-line @typescript-eslint/no-require-imports
const patterns = require('./gate-patterns.json') as { absence: string[]; labels: string[] }
const ABSENCE = patterns.absence.map((p) => new RegExp(p, 'i'))
const LABELS = patterns.labels.map((p) => new RegExp(p, 'i'))

export function faithtechGateErrors(units: FaithTechUnit[], sourceIds: Set<string>): string[] {
  const errors: string[] = []
  const ids = new Set(units.map((u) => u.id))
  let longestCorrect = 0, quizTotal = 0
  const positions = [0, 0, 0, 0]
  for (const u of units) {
    const text = JSON.stringify(u)
    if (ABSENCE.some((p) => p.test(text))) errors.push(`${u.id}: disclosure wording present`)
    if (LABELS.some((p) => p.test(text))) errors.push(`${u.id}: claim-status label present`)
    if (!u.entry || u.objectives.length < 1) errors.push(`${u.id}: missing entry/objectives`)
    for (const p of u.prereqs) if (!ids.has(p)) errors.push(`${u.id}: dangling prereq ${p}`)
    const checkRefs = (refs: { source: string }[] | undefined, where: string) => {
      for (const r of refs ?? []) if (!sourceIds.has(r.source)) errors.push(`${u.id} ${where}: dangling source ${r.source}`)
    }
    for (const b of u.blocks) {
      checkRefs('sourceRefs' in b ? b.sourceRefs : undefined, b.type)
      if (b.type === 'diagram' && b.kind !== 'none') {
        const d = b.data ?? {}
        if (d.headers) { if (!d.rows?.length) errors.push(`${u.id}: table diagram without rows`) }
        else if (!d.nodes?.length) errors.push(`${u.id}: diagram without nodes`)
        for (const [a, c] of d.edges ?? [])
          if (a < 0 || c < 0 || a >= (d.nodes?.length ?? 0) || c >= (d.nodes?.length ?? 0))
            errors.push(`${u.id}: diagram edge out of range ${a}->${c}`)
      }
      if (b.type === 'scripture' && !['BSB', 'WEB'].includes(b.translation) && !/paraphrase/i.test(b.translation))
        errors.push(`${u.id}: unregistered translation ${b.translation}`)
    }
    u.cards.forEach((c) => checkRefs(c.sourceRefs, 'card'))
    for (const q of u.quiz) {
      checkRefs(q.sourceRefs, 'quiz')
      quizTotal++; positions[q.answer]++
      const lens = q.options.map((o) => o.length)
      if (lens[q.answer] === Math.max(...lens) && lens.filter((l) => l === lens[q.answer]).length === 1) longestCorrect++
      if (q.options.length !== 4) errors.push(`${u.id}: quiz options != 4`)
    }
    if (!u.fingerprint || u.fingerprint.length !== 64) errors.push(`${u.id}: missing fingerprint`)
  }
  if (quizTotal && longestCorrect / quizTotal > 0.4)
    errors.push(`quiz cueing: longest-correct ${longestCorrect}/${quizTotal} > 40%`)
  return errors
}
