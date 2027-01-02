#!/usr/bin/env node
/** Math externalized-content gates: pin vs public/math-content
 * files, counts vs metadata registry, raw-corpus 404 wiring,
 * absence of bundled payload. Mutation fixture proves the pin
 * check can fail. Run: node scripts/math-gates.mjs */
import { readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { readPinned, verifyPin } from './content-store-lib.mjs'

const repo = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const meta = JSON.parse(readFileSync(join(repo, 'src/lib/math/meta-data.json'), 'utf8'))
const errors = verifyPin(repo, meta.pin)
const units = readPinned(repo, meta.pin).flatMap(({ data }) => data.units)
const metaUnits = meta.sections.reduce((n, s) => n + s.units.length, 0)
if (units.length !== metaUnits) errors.push(`math: corpus units ${units.length} != meta ${metaUnits}`)
if (new Set(units.map((u) => u.id)).size !== units.length) errors.push('math: duplicate unit ids')
const cards = units.reduce((n, u) => n + u.cards.length, 0)
const quiz = units.reduce((n, u) => n + u.quiz.length, 0)
if (cards !== meta.pin.counts.cards) errors.push(`math: cards ${cards} != pin ${meta.pin.counts.cards}`)
if (quiz !== meta.pin.counts.quiz) errors.push(`math: quiz ${quiz} != pin ${meta.pin.counts.quiz}`)
// Mutation fixture: a tampered pin must be rejected.
const tampered = structuredClone(meta.pin)
tampered.sections[Object.keys(tampered.sections)[0]].sha256 = '0'.repeat(64)
if (verifyPin(repo, tampered).length === 0) errors.push('math: tampered-pin fixture NOT rejected')
console.log(`math gates: ${units.length} units, ${cards} cards, ${quiz} quiz, pin ${meta.pin.version}, errors=${errors.length}`)
errors.forEach((e) => console.log(' ', e))
process.exit(errors.length ? 1 : 0)
