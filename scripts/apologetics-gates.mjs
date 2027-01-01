#!/usr/bin/env node
/**
 * Apologetics externalized-content gates: pin hashes/counts
 * against public/apologetics-content/, entry coverage,
 * glossary/BSB/lecture parity, raw-corpus wiring, absence of
 * bundled payload, and a tampered-pin mutation fixture.
 */
import { readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { readPinned, verifyPin } from './content-store-lib.mjs'

const repo = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const meta = readFileSync(join(repo, 'src/lib/apologetics/meta.ts'), 'utf8')
const pin = JSON.parse(
  meta.match(/APOLOGETICS_CONTENT_PIN: ContentPin = (\{[\s\S]*?\n\})/)[1],
)
const errors = verifyPin(repo, pin, { srcDir: 'apologetics' })
const files = Object.fromEntries(readPinned(repo, pin).map(({ key, data }) => [key, data]))
let units = 0
let cards = 0
let quiz = 0
const unitIds = new Set()
const citedLocators = new Set()
for (const [key, data] of Object.entries(files)) {
  if (!key.startsWith('track-')) continue
  for (const unit of data.units) {
    units += 1
    unitIds.add(unit.id)
    const entry = data.entry[unit.id]
    if (!entry) errors.push(`${unit.id}: missing entry layer`)
    cards += unit.cards.length + (entry ? 1 : 0)
    quiz += unit.quiz.length + (entry ? 1 : 0)
    const walk = (v) => {
      if (Array.isArray(v)) return v.forEach(walk)
      if (!v || typeof v !== 'object') return
      if (v.sourceId === 'bsb' && v.locator) citedLocators.add(v.locator)
      Object.values(v).forEach(walk)
    }
    walk(unit)
  }
}
if (units !== pin.counts.units) errors.push(`units ${units} != pin ${pin.counts.units}`)
if (cards !== pin.counts.cards) errors.push(`cards ${cards} != pin ${pin.counts.cards}`)
if (quiz !== pin.counts.quiz) errors.push(`quiz ${quiz} != pin ${pin.counts.quiz}`)
const glossary = files['glossary']
if (!glossary?.terms?.length) errors.push('glossary empty')
const bsb = files['bsb']
for (const locator of citedLocators) {
  if (!bsb?.locators?.[locator]?.length) errors.push(`bsb missing locator ${locator}`)
}
const lecture = files['lecture-manifest']
if (lecture?.entries?.length !== units) {
  errors.push(`lecture entries ${lecture?.entries?.length} != units ${units}`)
}
for (const entry of lecture?.entries ?? []) {
  if (!unitIds.has(entry.unitId)) errors.push(`lecture for unknown unit ${entry.unitId}`)
}
// Mutation fixture: a tampered pin must fail verification.
const tampered = structuredClone(pin)
tampered.sections['track-a'].sha256 = '0'.repeat(64)
if (verifyPin(repo, tampered, { srcDir: 'apologetics' }).length === 0) {
  errors.push('mutation fixture: tampered pin passed verification')
}
console.log(
  `apologetics gates: ${units} units, ${cards} cards, ${quiz} quiz, ` +
    `${glossary?.terms?.length ?? 0} glossary terms, pin ${pin.version}, errors=${errors.length}`,
)
for (const e of errors) console.error(`  ${e}`)
process.exit(errors.length ? 1 : 0)
