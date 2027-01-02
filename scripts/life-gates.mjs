// Practical Life gates over integrated content + mutation fixtures.
// node scripts/life-gates.mjs  (exit 1 on any failure)
// Mirrors src/lib/life/gates.ts; absence patterns come from the
// same gate-patterns.json gates.ts reads, so the two cannot
// diverge silently. Also greps every integrated layer (static
// assets, summaries, UI/component/route/style files) for disclosure
// wording and reports counts; target 0.
import { readFileSync, readdirSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
const repo = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const patterns = JSON.parse(readFileSync(join(repo, 'src/lib/life/gate-patterns.json'), 'utf8'))
const ABSENCE = patterns.absence.map((p) => new RegExp(p, 'i'))

const modules = []
for (const f of readdirSync(join(repo, 'public/life-data')).sort()) {
  modules.push(...JSON.parse(readFileSync(join(repo, 'public/life-data', f), 'utf8')).modules)
}
const summaries = JSON.parse(readFileSync(join(repo, 'src/lib/life/summaries.json'), 'utf8'))

// Label/body/lecture agreement (mirrored in src/lib/life/gates.ts).
// TRACKS must match scripts/generate-life-content.mjs.
const TRACKS = {
  A: ['health', 'Health, body, mind'], B: ['money', 'Money'],
  C: ['home-food-transport', 'Home, food, transport'],
  D: ['work-learning', 'Work, learning, productivity'],
  E: ['law-civic-safety', 'Law, civic, safety, emergencies'],
  F: ['relationships-family', 'Relationships, family, communication'],
  G: ['digital-life', 'Digital life, information'],
  H: ['life-admin', 'Life admin, decisions, environment, community'],
}
const STOP = new Set('the and for with your you how what when why who are is of to in on a an or vs from into over under without within between everyday basics introduction using use used make making'.split(' '))
function tokens(text) {
  const out = new Set()
  for (let w of (text ?? '').toLowerCase().match(/[a-z0-9]+/g) ?? []) {
    if (w.length < 3 || STOP.has(w)) continue
    for (const suf of ['ing', 'ed', 'es', 's'])
      if (w.length > 4 && w.endsWith(suf) && !w.endsWith('ss')) { w = w.slice(0, -suf.length); break }
    if (w.length > 3 && w.endsWith('e')) w = w.slice(0, -1)
    out.add(w)
  }
  return out
}
// Title-token overlap vs full module text. Calibrated 2027-01-01 on
// 210 modules: median 1.0, p5 0.5, min after label fixes 0.4; a
// swapped/mismatched body scores near 0. Threshold 1/3 is
// false-positive-free on clean data and catches label/body swaps.
const TITLE_OVERLAP_MIN = 1 / 3

function errors(mods, sums = null) {
  const out = []
  const ids = new Set()
  let longest = 0, total = 0
  const positions = [0, 0, 0, 0]
  for (const m of mods) {
    if (ids.has(m.id)) out.push(`${m.id}: duplicate`)
    ids.add(m.id)
    if (ABSENCE.some((p) => p.test(JSON.stringify(m)))) out.push(`${m.id}: disclosure wording`)
    if (!m.plainEntry || m.outcomes.length < 3) out.push(`${m.id}: entry/outcomes`)
    const sourceIds = new Set(m.sources.map((s) => s.id))
    if (m.sources.length < 2) out.push(`${m.id}: <2 sources`)
    for (const s of m.sources)
      if (!/^https?:\/\//.test(s.url) || !s.provenance) out.push(`${m.id}: source ${s.id} url/provenance`)
    const refs = (r, w) => r.forEach((x) => { if (!sourceIds.has(x)) out.push(`${m.id} ${w}: dangling source ${x}`) })
    for (const section of m.sections) for (const b of section.bullets) {
      refs(b.sourceIds, 'section')
      if (!b.sourceIds.length && !/\bsynthesis\b/i.test(b.text)) out.push(`${m.id}: uncited unlabelled bullet`)
    }
    if (!m.diagram?.title || !(m.diagram.rows?.length || m.diagram.nodes?.length)) out.push(`${m.id}: diagram`)
    if (m.cards.length < 8) out.push(`${m.id}: <8 cards`)
    for (const q of m.quiz) {
      refs(q.sourceIds, 'quiz'); total++; positions[q.answerIndex]++
      const l = q.options.map((o) => o.length)
      if (l[q.answerIndex] === Math.max(...l) && l.filter((x) => x === l[q.answerIndex]).length === 1) longest++
      if (q.options.length !== 4 || !q.explanation) out.push(`${m.id}: quiz shape`)
    }
    if (!m.exercise?.rubric.length || !m.exercise.modelAnswer) out.push(`${m.id}: practice`)
    for (const f of m.fastStaling) if (!f.asOf || !f.refresh) out.push(`${m.id}: fast-staling undated`)
    if (!m.lecture.short.chapters.length || !m.lecture.deep.chapters.length) out.push(`${m.id}: lecture outline`)
    if (!/^[0-9a-f]{64}$/.test(m.fingerprint ?? '')) out.push(`${m.id}: fingerprint format`)
    // slug/track consistency: id is the module slug, code letter is the track
    if (m.id !== m.code.toLowerCase() || m.track !== m.code[0] ||
        TRACKS[m.track]?.[0] !== m.trackSlug || TRACKS[m.track]?.[1] !== m.trackTitle)
      out.push(`${m.id}: slug/track drift ${m.code}/${m.track}/${m.trackSlug}`)
    const headings = m.sections.map((x) => x.heading.toLowerCase())
    if (headings.some((h) => !h.trim()) || new Set(headings).size !== headings.length)
      out.push(`${m.id}: section headings empty/duplicate`)
    for (const tier of ['short', 'deep']) {
      const chapters = m.lecture[tier].chapters
      if (chapters.some((c) => !c.trim())) out.push(`${m.id}: ${tier} empty chapter`)
      if (chapters[0] !== m.title)
        out.push(`${m.id}: ${tier} first chapter ${JSON.stringify(chapters[0])} != title`)
    }
    const titleToks = tokens(m.title)
    const bodyToks = tokens([
      m.plainEntry, ...m.outcomes,
      ...m.sections.flatMap((x) => [x.heading, ...x.bullets.map((b) => b.text)]),
      JSON.stringify([m.diagram, m.cards, m.quiz, m.exercise]),
    ].join(' '))
    const overlap = titleToks.size
      ? [...titleToks].filter((t) => bodyToks.has(t)).length / titleToks.size : 1
    if (overlap < TITLE_OVERLAP_MIN)
      out.push(`${m.id}: title/body token overlap ${overlap.toFixed(2)} < 1/3`)
  }
  if (total && longest / total > 0.4) out.push(`quiz cueing longest-correct ${longest}/${total}`)
  if (total && Math.max(...positions) / total > 0.4) out.push(`quiz positions ${positions.join('/')}`)
  if (sums) {
    const byId = new Map(mods.map((m) => [m.id, m]))
    if (sums.length !== mods.length) out.push(`summaries ${sums.length} != modules ${mods.length}`)
    for (const s of sums) {
      const m = byId.get(s.id)
      if (!m || s.code !== m.code || s.title !== m.title || s.tier !== m.tier ||
          s.track !== m.track || s.trackSlug !== m.trackSlug ||
          s.cards !== m.cards.length || s.quiz !== m.quiz.length)
        out.push(`${s.id}: summary drift vs module`)
    }
  }
  return { out, longest, total, positions }
}

const real = errors(modules, summaries.summaries)
const accelerated = modules.filter((m) => m.tier === 'accelerated').length
console.log(
  `life gates: ${modules.length} modules (${accelerated} accelerated, ${modules.length - accelerated} normal-only), ` +
  `${summaries.tracks.length} tracks, quiz longest-correct ${real.longest}/${real.total} ` +
  `(${(100 * real.longest / real.total).toFixed(1)}%), positions ${real.positions.join('/')}, errors=${real.out.length}`,
)
real.out.slice(0, 40).forEach((e) => console.log(' ', e))
if (summaries.summaries.length !== modules.length) {
  console.log(`summaries ${summaries.summaries.length} != modules ${modules.length}`)
  real.out.push('summary count')
}

// Disclosure absence across every integrated layer, counts reported.
const layers = [
  ...readdirSync(join(repo, 'public/life-data')).map((f) => `public/life-data/${f}`),
  'src/lib/life/summaries.json',
  'src/lib/life/content.ts', 'src/lib/life/types.ts', 'src/lib/life/lecture.ts',
  'src/components/Life/LifeApp.tsx', 'src/styles/_life.scss',
  'src/app/life/page.tsx', 'src/app/life/[track]/page.tsx',
  'src/app/life/[track]/[module]/page.tsx', 'src/app/life/sources/page.tsx',
  'src/app/life/review/page.tsx',
]
let absenceTotal = 0
for (const layer of layers) {
  let text
  try { text = readFileSync(join(repo, layer), 'utf8') } catch { continue }
  const count = ABSENCE.reduce((n, p) => n + (text.match(new RegExp(p.source, 'gi')) ?? []).length, 0)
  absenceTotal += count
  console.log(`absence ${layer}: ${count}`)
}
console.log(`absence total: ${absenceTotal}`)

// Mutation fixtures: each must be rejected.
const clone = () => JSON.parse(JSON.stringify(modules.slice(0, 3)))
const cloneSums = () => JSON.parse(JSON.stringify(
  summaries.summaries.filter((s) => modules.slice(0, 3).some((m) => m.id === s.id))))
const fixtures = {
  absence: (u) => { u[0].plainEntry += ' needs' + '-review' },
  danglingSource: (u) => { u[0].sections[0].bullets[0].sourceIds = ['s999'] },
  uncitedBullet: (u) => { u[0].sections[0].bullets[0] = { text: 'A claim.', sourceIds: [] } },
  fingerprint: (u) => { u[0].fingerprint = '' },
  diagram: (u) => { u[0].diagram = { type: 'x', title: 'x', description: 'x' } },
  fastStalingUndated: (u) => { u[0].fastStaling = [{ item: 'x', asOf: '', refresh: '' }] },
  swappedTitle: (u) => { const t = u[0].title; u[0].title = u[1].title; u[1].title = t },
  chapterMismatch: (u) => { u[0].lecture.short.chapters[0] = 'A different lecture' },
  summaryTitleDrift: (u, sums) => { sums[0].title = 'A different module' },
  slugDrift: (u) => { u[0].trackSlug = 'wrong-track' },
}
let failed = real.out.length > 0 || absenceTotal > 0
for (const [name, mutate] of Object.entries(fixtures)) {
  const mods = clone(); const sums = cloneSums(); mutate(mods, sums)
  const got = errors(mods, sums).out
  console.log(`fixture ${name}: ${got.length ? 'rejected' : 'NOT REJECTED'}`)
  if (!got.length) failed = true
}
process.exit(failed ? 1 : 0)
