#!/usr/bin/env node
/** Generate src/lib/math/meta-data.json: section metadata, sources,
 * unit summaries, and the content pin derived from the section
 * halves in public/math-content/ (static assets, loaded
 * server-side via src/lib/content-store.ts, never imported —
 * Worker bundle limit). Registry imports only this metadata.
 * Re-run after any math content change. */
import { readFileSync, writeFileSync } from 'node:fs'
import { pinFor } from './content-store-lib.mjs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const FILES = ['foundations-a','foundations-b','algebra-functions-a','algebra-functions-b','calculus-1-a','calculus-1-b','calculus-2-a','calculus-2-b','linear-algebra-a','linear-algebra-b','discrete-a','discrete-b','probability-a','probability-b']
const byId = new Map()
const files = []
let cards = 0
let quiz = 0
for (const name of FILES) {
  const body = readFileSync(join(root, `public/math-content/${name}.json`), 'utf8')
  const file = JSON.parse(body)
  files.push({ key: name, body, units: file.units.length })
  cards += file.units.reduce((n, u) => n + u.cards.length, 0)
  quiz += file.units.reduce((n, u) => n + u.quiz.length, 0)
  const existing = byId.get(file.section.id)
  const summaries = file.units.map((u) => ({
    id: u.id, title: u.title, minutes: u.minutes, accelerated: u.accelerated,
    prereqs: u.prereqs, entry: u.entry,
    cards: u.cards.length, quiz: u.quiz.length, practice: u.practice.length,
  }))
  if (!existing) {
    byId.set(file.section.id, { ...file.section, sources: [...file.sources], units: summaries })
  } else {
    const known = new Set(existing.sources.map((s) => s.id))
    for (const s of file.sources) if (!known.has(s.id)) existing.sources.push(s)
    existing.units.push(...summaries)
  }
}
const sections = [...byId.values()].sort((a, b) => a.number - b.number)
const pin = pinFor('math', files, {
  units: sections.reduce((n, s) => n + s.units.length, 0),
  cards,
  quiz,
})
writeFileSync(join(root, 'src/lib/math/meta-data.json'), JSON.stringify({ sections, pin }))
console.log(`math meta: ${sections.length} sections, ${sections.reduce((n, s) => n + s.units.length, 0)} units`)
