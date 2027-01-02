// Convert Faith Tech content JSON (workspace content/s*.json) into the
// typed data bundle the site imports. Re-run before merge so parallel
// audit fixes land: node scripts/generate-faithtech-content.mjs [contentDir]
// Default contentDir: ../content relative to the repo root.
import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { pinFor } from './content-store-lib.mjs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const repo = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const contentDir = resolve(process.argv[2] ?? join(repo, '..', 'content'))
const files = readdirSync(contentDir).filter((f) => /^s\d+.*\.json$/.test(f)).sort()
if (!files.length) throw new Error(`no s*.json in ${contentDir}`)

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const sections = new Map()
const units = []
const sourceRegistry = new Map()
for (const file of files) {
  const data = JSON.parse(readFileSync(join(contentDir, file), 'utf8'))
  const sectionSlug = `${data.section}-${slugify(data.sectionTitle.split(':')[0])}`
  if (!sections.has(data.section)) {
    sections.set(data.section, { number: data.section, slug: sectionSlug, title: data.sectionTitle })
  }
  const fileSources = new Map((data.sources ?? []).map((s) => [s.id, s]))
  for (const s of data.sources ?? []) {
    const prev = sourceRegistry.get(s.id)
    if (!prev || s.cite.length > prev.cite.length) sourceRegistry.set(s.id, s)
  }
  for (const u of data.units) {
    const used = new Set()
    const collect = (refs) => (refs ?? []).forEach((r) => used.add(r.source))
    u.blocks.forEach((b) => collect(b.sourceRefs))
    u.cards.forEach((c) => collect(c.sourceRefs))
    u.quiz.forEach((q) => collect(q.sourceRefs))
    const fingerprint = createHash('sha256').update(JSON.stringify(u)).digest('hex')
    units.push({
      ...u,
      section: data.section,
      sectionSlug,
      sectionTitle: data.sectionTitle,
      fingerprint,
      sources: [...used].sort().map((id) => fileSources.get(id) ?? sourceRegistry.get(id) ?? { id, cite: id, use: 'unresolved' }),
      lecture: {
        short: { title: u.lecture.short.title, chapters: u.lecture.short.chapters },
        deep: { title: u.lecture.deep.title, chapters: u.lecture.deep.chapters },
      },
    })
  }
}
units.sort((a, b) => a.section - b.section || a.id.localeCompare(b.id))
// Split output (bundle dedupe Dec 31, 2026): metadata registry
// (sections/sources/summaries/glossary) + one units file per
// section, lazy-loaded server-side by unit-data.ts. A single
// content-data.json duplicated the whole corpus across the SSR
// and server chunks of the single Worker bundle.
const summaries = units.map((u) => ({
  id: u.id, slug: u.slug, title: u.title, question: u.question, minutes: u.minutes,
  accelerated: u.accelerated, section: u.section, sectionSlug: u.sectionSlug,
  sectionTitle: u.sectionTitle, cards: u.cards.length, quiz: u.quiz.length,
}))
const glossaryMap = new Map()
for (const u of units) for (const g of u.glossary ?? [])
  if (!glossaryMap.has(g.term.toLowerCase())) glossaryMap.set(g.term.toLowerCase(), { ...g, unitId: u.id })
const meta = {
  generatedFrom: files,
  sections: [...sections.values()].sort((a, b) => a.number - b.number),
  sources: [...sourceRegistry.values()].sort((a, b) => a.id.localeCompare(b.id, undefined, { numeric: true })),
  summaries,
  glossary: [...glossaryMap.values()].sort((a, b) => a.term.localeCompare(b.term)),
}
// Section corpora ship as static assets (public/faithtech-content/),
// loaded server-side via the ASSETS binding (src/lib/content-store.ts),
// never imported: bundling the corpus into the Worker script broke
// the 65,536 KiB upload limit (Physics #206 / Biology #215 pattern).
// The pin in meta-data.json is generated with the files and committed
// with them; scripts/faithtech-gates.mjs verifies pin vs files.
const contentDirOut = join(repo, 'public/faithtech-content')
mkdirSync(contentDirOut, { recursive: true })
mkdirSync(join(repo, 'src/lib/faithtech'), { recursive: true })
const sectionFiles = meta.sections.map((section) => {
  const sectionUnits = units.filter((u) => u.sectionSlug === section.slug)
  const body = JSON.stringify(sectionUnits)
  writeFileSync(join(contentDirOut, `${section.slug}.json`), body)
  return { key: section.slug, body, units: sectionUnits.length }
})
for (const file of readdirSync(contentDirOut)) {
  if (file.endsWith('.json') && !sectionFiles.some((f) => `${f.key}.json` === file)) {
    rmSync(join(contentDirOut, file))
  }
}
meta.pin = pinFor('faithtech', sectionFiles, {
  units: units.length,
  cards: units.reduce((n, u) => n + u.cards.length, 0),
  quiz: units.reduce((n, u) => n + u.quiz.length, 0),
})
writeFileSync(join(repo, 'src/lib/faithtech/meta-data.json'), JSON.stringify(meta))
console.log(`faithtech content: ${units.length} units, ${meta.sections.length} sections, ${meta.sources.length} sources from ${files.length} files`)
