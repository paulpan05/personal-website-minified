// Faith Tech gates over converted content + mutation fixtures.
// node scripts/faithtech-gates.mjs  (exit 1 on any failure)
import { readFileSync, readdirSync } from 'node:fs'
import { verifyPin } from './content-store-lib.mjs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
const repo = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const meta = JSON.parse(readFileSync(join(repo, 'src/lib/faithtech/meta-data.json'), 'utf8'))
const units = readdirSync(join(repo, 'public/faithtech-content'))
  .filter((f) => f.endsWith('.json'))
  .flatMap((f) => JSON.parse(readFileSync(join(repo, 'public/faithtech-content', f), 'utf8')))
  .sort((a, b) => a.section - b.section || a.id.localeCompare(b.id))
const data = { sections: meta.sections, sources: meta.sources, units }
// Mirror of src/lib/faithtech/gates.ts (script runs without TS);
// patterns come from the same gate-patterns.json gates.ts reads,
// so the two implementations cannot diverge silently.
const patterns = JSON.parse(readFileSync(join(repo, 'src/lib/faithtech/gate-patterns.json'), 'utf8'))
const ABSENCE = patterns.absence.map((p) => new RegExp(p, 'i'))
const LABELS = patterns.labels.map((p) => new RegExp(p, 'i'))
function errors(units, sourceIds) {
  const out = []; const ids = new Set(units.map((u) => u.id))
  let longest = 0, total = 0
  for (const u of units) {
    const text = JSON.stringify(u)
    if (ABSENCE.some((p) => p.test(text))) out.push(`${u.id}: disclosure wording`)
    if (LABELS.some((p) => p.test(text))) out.push(`${u.id}: claim-status label`)
    for (const p of u.prereqs) if (!ids.has(p)) out.push(`${u.id}: dangling prereq ${p}`)
    const refs = (r, w) => (r ?? []).forEach((x) => { if (!sourceIds.has(x.source)) out.push(`${u.id} ${w}: dangling source ${x.source}`) })
    for (const b of u.blocks) {
      refs(b.sourceRefs, b.type)
      if (b.type === 'diagram' && b.kind !== 'none' && !b.data?.headers && !b.data?.nodes?.length) out.push(`${u.id}: diagram without nodes`)
      for (const [a, c] of b.data?.edges ?? []) if (a >= (b.data.nodes?.length ?? 0) || c >= (b.data.nodes?.length ?? 0)) out.push(`${u.id}: edge out of range`)
      if (b.type === 'scripture' && !['BSB', 'WEB'].includes(b.translation) && !/paraphrase/i.test(b.translation)) out.push(`${u.id}: translation ${b.translation}`)
    }
    u.cards.forEach((c) => refs(c.sourceRefs, 'card'))
    for (const q of u.quiz) { refs(q.sourceRefs, 'quiz'); total++; const l = q.options.map((o) => o.length); if (l[q.answer] === Math.max(...l) && l.filter((x) => x === l[q.answer]).length === 1) longest++ }
    if (!u.fingerprint || u.fingerprint.length !== 64) out.push(`${u.id}: fingerprint`)
  }
  if (total && longest / total > 0.4) out.push(`quiz cueing longest-correct ${longest}/${total}`)
  return out
}
const sourceIds = new Set(data.sources.map((s) => s.id))
const real = errors(data.units, sourceIds)
console.log(`faithtech gates: ${data.units.length} units, errors=${real.length}`)
real.slice(0, 20).forEach((e) => console.log(' ', e))
// Mutation fixtures: each must be rejected.
const clone = () => JSON.parse(JSON.stringify(data.units.slice(0, 3)))
const fixtures = {
  absence: (u) => { u[0].entry += ' needs' + '-review' },
  danglingSource: (u) => { u[0].cards[0].sourceRefs = [{ source: 'src-9999' }] },
  diagramEdge: (u) => { const d = u.flatMap((x) => x.blocks).find((b) => b.type === 'diagram'); d.data.edges = [[0, 999, 'x']] },
  translation: (u) => { const s = u.flatMap((x) => x.blocks).find((b) => b.type === 'scripture'); if (s) s.translation = 'ESV' },
  fingerprint: (u) => { u[0].fingerprint = '' },
}
const pinErrors = verifyPin(repo, meta.pin)
pinErrors.forEach((e) => console.log(' pin:', e))
let failed = real.length > 0 || pinErrors.length > 0
for (const [name, mutate] of Object.entries(fixtures)) {
  const units = clone(); mutate(units)
  const got = errors(units, sourceIds)
  console.log(`fixture ${name}: ${got.length ? 'rejected' : 'NOT REJECTED'}`)
  if (!got.length) failed = true
}
// Claim-status label fixtures: label-position forms must be rejected
// as claim-status; ordinary prose ('framing:' heading a colon phrase,
// bare settled/majority/contested) must pass. Mirrored in
// tests/faithtech.spec.ts against gates.ts.
const labelFixtures = {
  labelColon: (u) => { u[0].entry += ' Settled: the claim stands.' },
  labelBracket: (u) => { u[0].entry += ' [contested]' },
  labelParen: (u) => { u[0].entry += ' (majority)' },
  labelStatusField: (u) => { u[0].entry += ' status: framing' },
  labelBadgeSuffix: (u) => { u[0].entry += ' The claim — settled.' },
}
for (const [name, mutate] of Object.entries(labelFixtures)) {
  const units = clone(); mutate(units)
  const got = errors(units, sourceIds).filter((e) => e.includes('claim-status'))
  console.log(`fixture ${name}: ${got.length ? 'rejected' : 'NOT REJECTED'}`)
  if (!got.length) failed = true
}
const proseFixtures = {
  proseFramingColon: (u) => { u[0].entry += ' Design-ethics framing: ranking as a moral choice.' },
  proseBareWords: (u) => { u[0].entry += ' The question was settled by the majority, though the reading remains contested in prose.' },
  proseVerbColon: (u) => { u[0].entry += ' The picture is not settled: a court held otherwise. The review must already have settled: who decides.' },
}
for (const [name, mutate] of Object.entries(proseFixtures)) {
  const units = clone(); mutate(units)
  const got = errors(units, sourceIds).filter((e) => e.includes('claim-status'))
  console.log(`fixture ${name}: ${got.length ? 'WRONGLY REJECTED' : 'passed'}`)
  if (got.length) failed = true
}
process.exit(failed ? 1 : 0)
