// Convert Faith Tech content JSON (workspace content/s*.json) into the
// typed data bundle the site imports. Re-run before merge so parallel
// audit fixes land: node scripts/generate-faithtech-content.mjs [contentDir]
// Default contentDir: ../content relative to the repo root.
import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs'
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
const out = {
  generatedFrom: files,
  sections: [...sections.values()].sort((a, b) => a.number - b.number),
  sources: [...sourceRegistry.values()].sort((a, b) => a.id.localeCompare(b.id, undefined, { numeric: true })),
  units,
}
mkdirSync(join(repo, 'src/lib/faithtech'), { recursive: true })
writeFileSync(join(repo, 'src/lib/faithtech/content-data.json'), JSON.stringify(out))
console.log(`faithtech content: ${units.length} units, ${out.sections.length} sections, ${out.sources.length} sources from ${files.length} files`)
