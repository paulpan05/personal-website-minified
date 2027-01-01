#!/usr/bin/env node
/** Generate src/lib/math/meta-data.json: section metadata, sources,
 * and unit summaries derived from content/*.json halves. Registry
 * imports only this; full units load lazy per section
 * (unit-data.ts) so the corpus is not duplicated across SSR/server
 * chunks of the single Worker (bundle dedupe Dec 31, 2026).
 * Re-run after any math content change. */
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const FILES = ['foundations-a','foundations-b','algebra-functions-a','algebra-functions-b','calculus-1-a','calculus-1-b','calculus-2-a','calculus-2-b','linear-algebra-a','linear-algebra-b','discrete-a','discrete-b','probability-a','probability-b']
const byId = new Map()
for (const name of FILES) {
  const file = JSON.parse(readFileSync(join(root, `src/lib/math/content/${name}.json`), 'utf8'))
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
writeFileSync(join(root, 'src/lib/math/meta-data.json'), JSON.stringify({ sections }))
console.log(`math meta: ${sections.length} sections, ${sections.reduce((n, s) => n + s.units.length, 0)} units`)
