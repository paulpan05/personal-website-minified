// Convert Practical Life content JSON (workspace content/wave*/track-*.json)
// into the integrated site data. Re-run before merge so parallel audit
// fixes land in one command; never hand-copy:
//   node scripts/generate-life-content.mjs [contentDir]
// Default contentDir: ../content relative to the repo root.
//
// Output is split for Worker bundle size (siblings crossed the
// Cloudflare 64MiB uncompressed limit): full module data (2.6MB
// after stripping lecture slides to chapter titles) is written as
// per-track static assets in public/life-data/, served by the
// assets binding and fetched per track at render; only the small
// summaries index is bundled (src/lib/life/summaries.json).
// Lecture slide bullets/narration stay in the source content for
// the render pipeline; each module carries a sha256 fingerprint of
// its full source record so rendered media can be checked against
// the exact source it was rendered from.
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const repo = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const contentDir = resolve(process.argv[2] ?? join(repo, '..', 'content'))

export const TRACKS = [
  { code: 'A', slug: 'health', title: 'Health, body, mind' },
  { code: 'B', slug: 'money', title: 'Money' },
  { code: 'C', slug: 'home-food-transport', title: 'Home, food, transport' },
  { code: 'D', slug: 'work-learning', title: 'Work, learning, productivity' },
  { code: 'E', slug: 'law-civic-safety', title: 'Law, civic, safety, emergencies' },
  { code: 'F', slug: 'relationships-family', title: 'Relationships, family, communication' },
  { code: 'G', slug: 'digital-life', title: 'Digital life, information' },
  { code: 'H', slug: 'life-admin', title: 'Life admin, decisions, environment, community' },
]

function canonicalJson(value) {
  if (Array.isArray(value)) return `[${value.map(canonicalJson).join(',')}]`
  if (value && typeof value === 'object') {
    return `{${Object.keys(value).sort()
      .map((k) => `${JSON.stringify(k)}:${canonicalJson(value[k])}`).join(',')}}`
  }
  return JSON.stringify(value)
}

const byTrack = new Map(TRACKS.map((t) => [t.code, []]))
const seen = new Set()
let files = 0
for (const wave of ['wave1', 'wave2', 'wave3']) {
  for (const track of TRACKS) {
    const path = join(contentDir, wave, `track-${track.code.toLowerCase()}.json`)
    if (!existsSync(path)) continue
    files++
    const data = JSON.parse(readFileSync(path, 'utf8'))
    if (data.track !== track.code) throw new Error(`${path}: track ${data.track} != ${track.code}`)
    for (const m of data.modules) {
      if (seen.has(m.id)) throw new Error(`duplicate module id ${m.id}`)
      seen.add(m.id)
      const fingerprint = createHash('sha256').update(canonicalJson(m)).digest('hex')
      byTrack.get(track.code).push({
        ...m,
        track: track.code,
        trackSlug: track.slug,
        trackTitle: track.title,
        fingerprint,
        lecture: {
          short: { chapters: m.lecture.short.slides.map((s) => s.title) },
          deep: { chapters: m.lecture.deep.slides.map((s) => s.title) },
        },
      })
    }
  }
}
if (!files) throw new Error(`no wave*/track-*.json under ${contentDir}`)

const summaries = []
mkdirSync(join(repo, 'public/life-data'), { recursive: true })
mkdirSync(join(repo, 'src/lib/life'), { recursive: true })
for (const track of TRACKS) {
  const modules = byTrack.get(track.code).sort((a, b) => a.code.localeCompare(b.code))
  writeFileSync(
    join(repo, 'public/life-data', `track-${track.code.toLowerCase()}.json`),
    JSON.stringify({ track: track.code, slug: track.slug, title: track.title, modules }),
  )
  for (const m of modules) {
    summaries.push({
      id: m.id, code: m.code, title: m.title, tier: m.tier, hours: m.hours,
      jurisdiction: m.jurisdiction, track: m.track, trackSlug: m.trackSlug,
      cards: m.cards.length, quiz: m.quiz.length,
    })
  }
}
writeFileSync(
  join(repo, 'src/lib/life/summaries.json'),
  JSON.stringify({ tracks: TRACKS, summaries }),
)
const accelerated = summaries.filter((s) => s.tier === 'accelerated').length
console.log(
  `life content: ${summaries.length} modules (${accelerated} accelerated, ` +
  `${summaries.length - accelerated} normal-only), ${TRACKS.length} tracks from ${files} files`,
)
