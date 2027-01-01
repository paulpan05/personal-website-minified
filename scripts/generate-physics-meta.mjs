#!/usr/bin/env node
/** Generate src/lib/physics/meta-data.json: section/unit summaries
 * (entry, counts, estMinutes, flags) derived from manifest +
 * per-section content. Registry imports only this; full units load
 * at runtime from public/physics-content/ via the ASSETS binding
 * (unit-data.ts) so the corpus stays out of the Worker bundle
 * entirely. Re-run after any physics content change. */
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dir = join(root, 'src/lib/physics/content')
const sectionDir = join(root, 'public/physics-content')
const manifest = JSON.parse(readFileSync(join(dir, 'manifest.json'), 'utf8'))
const wordCount = (t) => t.split(/\s+/).filter(Boolean).length
function estimateMinutes(u) {
  const words = wordCount(u.entry) + u.study.reduce((n, b) => n + wordCount(b.body), 0) + wordCount(u.regime) + wordCount(u.workedExample.solution)
  const minutes = words / 130 + u.cards.length * 0.75 + u.quiz.length * 1.5 + u.practice.length * 18 + (u.codeExercise ? 25 : 0)
  return Math.max(10, Math.round(minutes / 5) * 5)
}
const sections = manifest.sections.map((section) => {
  const file = JSON.parse(readFileSync(join(sectionDir, `section-${section.index}.json`), 'utf8'))
  const byId = new Map(file.units.map((u) => [u.id, u]))
  return {
    id: section.id, index: section.index, title: section.title, wave: section.wave,
    units: section.units.map((meta) => {
      const u = byId.get(meta.id)
      if (!u) throw new Error(`physics: manifest unit ${meta.id} has no content`)
      return {
        id: u.id, title: u.title, entry: u.entry,
        sectionId: section.id, sectionIndex: section.index, sectionTitle: section.title,
        n: meta.n, accelerated: meta.accelerated, estMinutes: estimateMinutes(u),
        cards: u.cards.length, quiz: u.quiz.length, practice: u.practice.length,
        hasCode: Boolean(u.codeExercise), hasDiagram: u.diagram.kind !== 'none',
        equations: u.study.reduce((n, b) => n + b.equations.length, 0),
      }
    }),
  }
})
writeFileSync(join(root, 'src/lib/physics/meta-data.json'), JSON.stringify({ sections }))
const units = sections.flatMap((s) => s.units)
console.log(`physics meta: ${sections.length} sections, ${units.length} units`)
