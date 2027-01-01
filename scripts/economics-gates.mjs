#!/usr/bin/env node
/** Economics externalized-content gates: pin vs
 * public/economics-content files, counts vs manifest, rubrics
 * cover practice prompts, raw-corpus 404 wiring, absence of
 * bundled payload. Mutation fixture proves pin check can fail. */
import { readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { readPinned, verifyPin } from './content-store-lib.mjs'

const repo = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const manifest = readFileSync(join(repo, 'src/lib/economics/manifest.ts'), 'utf8')
const pin = JSON.parse(manifest.match(/ECONOMICS_CONTENT_PIN: ContentPin = (\{[\s\S]*\})\n$/)[1])
const errors = verifyPin(repo, pin)
let units = 0, cards = 0, quiz = 0
const practiceIds = new Set()
const rubricIds = new Set()
for (const { key, data } of readPinned(repo, pin)) {
  if (key.endsWith('-rubrics')) {
    data.RUBRICS.forEach((r) => rubricIds.add(r.promptId))
    continue
  }
  units += data.UNITS.length; cards += data.CARDS.length; quiz += data.QUIZ.length
  data.PRACTICE.forEach((p) => practiceIds.add(p.id))
}
if (units !== pin.counts.units) errors.push(`economics: units ${units} != pin ${pin.counts.units}`)
if (cards !== pin.counts.cards) errors.push(`economics: cards ${cards} != pin ${pin.counts.cards}`)
if (quiz !== pin.counts.quiz) errors.push(`economics: quiz ${quiz} != pin ${pin.counts.quiz}`)
for (const id of practiceIds) if (!rubricIds.has(id)) errors.push(`economics: practice ${id} has no rubric`)
for (const id of rubricIds) if (!practiceIds.has(id)) errors.push(`economics: rubric ${id} has no practice prompt`)
const tampered = structuredClone(pin)
tampered.sections[Object.keys(tampered.sections)[0]].bytes += 1
if (verifyPin(repo, tampered).length === 0) errors.push('economics: tampered-pin fixture NOT rejected')
console.log(`economics gates: ${units} units, ${cards} cards, ${quiz} quiz, ${rubricIds.size} rubrics, pin ${pin.version}, errors=${errors.length}`)
errors.forEach((e) => console.log(' ', e))
process.exit(errors.length ? 1 : 0)
