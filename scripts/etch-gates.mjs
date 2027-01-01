#!/usr/bin/env node
/** Etch externalized-content gates: pin vs public/etch-content
 * files, counts, quiz-pool parity with track corpora, raw-corpus
 * 404 wiring, absence of bundled payload. Mutation fixture
 * proves the pin check can fail. */
import { readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { readPinned, verifyPin } from './content-store-lib.mjs'

const repo = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const meta = readFileSync(join(repo, 'src/lib/big-ideas/meta.ts'), 'utf8')
const pin = JSON.parse(meta.match(/ETCH_CONTENT_PIN: ContentPin = (\{[\s\S]*?\n\})\n/)[1])
const errors = verifyPin(repo, pin, { srcDir: 'big-ideas' })
let units = 0, cards = 0, quiz = 0
const trackQuiz = new Map()
let pool = []
for (const { key, data } of readPinned(repo, pin)) {
  if (key === 'quiz-pool') { pool = data.lessons; continue }
  units += data.lessons.length
  for (const l of data.lessons) {
    cards += l.cards.length; quiz += l.quiz.length
    trackQuiz.set(l.id, JSON.stringify(l.quiz))
  }
}
if (units !== pin.counts.units) errors.push(`etch: units ${units} != pin ${pin.counts.units}`)
if (cards !== pin.counts.cards) errors.push(`etch: cards ${cards} != pin ${pin.counts.cards}`)
if (quiz !== pin.counts.quiz) errors.push(`etch: quiz ${quiz} != pin ${pin.counts.quiz}`)
if (pool.length !== units) errors.push(`etch: quiz pool ${pool.length} != lessons ${units}`)
for (const l of pool) {
  if (trackQuiz.get(l.id) !== JSON.stringify(l.quiz)) errors.push(`etch: quiz pool drift for ${l.id}`)
}
const tampered = structuredClone(pin)
tampered.sections[Object.keys(tampered.sections)[0]].sha256 = '0'.repeat(64)
if (verifyPin(repo, tampered, { srcDir: 'big-ideas' }).length === 0) errors.push('etch: tampered-pin fixture NOT rejected')
console.log(`etch gates: ${units} lessons, ${cards} cards, ${quiz} quiz, pin ${pin.version}, errors=${errors.length}`)
errors.forEach((e) => console.log(' ', e))
process.exit(errors.length ? 1 : 0)
