#!/usr/bin/env node
/**
 * Art externalized-content gates. Run: npm run art:gates
 * (`--self-test` proves the gates can fail on known-bad input.)
 *
 * The Art corpus ships as static assets in public/art-content/
 * loaded server-side via the ASSETS binding (src/lib/
 * content-store.ts), never imported — bundling it broke the
 * 65,536 KiB Worker upload limit. These gates verify the
 * content pin in src/lib/art/index-data.ts describes exactly
 * those files (sha256/bytes/counts), that no bundled content
 * module has crept back into src/lib/art, and that disclosure
 * wording is absent from every layer. Deep content gates
 * (citation XOR, quiz cueing, image rights, lecture
 * fingerprints) live in tests/art.spec.ts.
 */
import { createHash } from 'node:crypto'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const contentDir = join(repoRoot, 'public/art-content')
const srcDir = join(repoRoot, 'src/lib/art')

const DISCLOSURE =
  /AI[- ]drafted|AI[- ]generated|not human-reviewed|not yet (owner-)?reviewed|awaiting (owner )?review|needs[- ]review|review pending|pending review|unreviewed|not reviewed|review-pending/i

/** Stable stringify matching scripts/import-art-content.mjs. */
function canonicalJson(value) {
  if (Array.isArray(value)) return `[${value.map(canonicalJson).join(',')}]`
  if (value && typeof value === 'object') {
    return `{${Object.keys(value)
      .sort()
      .map((k) => `${JSON.stringify(k)}:${canonicalJson(value[k])}`)
      .join(',')}}`
  }
  return JSON.stringify(value)
}

export function pinVersion(pinSections) {
  return createHash('sha256')
    .update(canonicalJson(pinSections))
    .digest('hex')
    .slice(0, 16)
}

function readPin() {
  const meta = readFileSync(join(srcDir, 'index-data.ts'), 'utf8')
  const match = meta.match(/ART_CONTENT_PIN: ContentPin = (\{[\s\S]*?\n\})\n/)
  if (!match) throw new Error('ART_CONTENT_PIN missing from index-data.ts')
  return JSON.parse(match[1])
}

function countOf(key, parsed) {
  if (key.startsWith('section-')) return parsed.units?.length
  if (key === 'sources') return parsed.sources?.length
  if (key === 'rubrics') return parsed.rubrics?.length
  if (key === 'image-records') return parsed.records?.length
  return undefined
}

export function runGates() {
  const errors = []
  // No bundled content modules back in src.
  for (const banned of ['units', 'image-records.ts']) {
    if (existsSync(join(srcDir, banned))) {
      errors.push(
        `externalize gate: bundled content ${banned} in src/lib/art — rerun scripts/import-art-content.mjs`,
      )
    }
  }
  const pin = readPin()
  if (pin.surface !== 'art') errors.push(`pin surface ${pin.surface} != art`)
  if (pin.version !== pinVersion(pin.sections)) {
    errors.push('content pin: version does not match section manifest')
  }
  const files = existsSync(contentDir)
    ? readdirSync(contentDir).filter((f) => f.endsWith('.json'))
    : []
  const fileKeys = files.map((f) => f.slice(0, -5)).sort()
  const pinKeys = Object.keys(pin.sections).sort()
  if (JSON.stringify(fileKeys) !== JSON.stringify(pinKeys)) {
    errors.push(
      `content pin: sections ${pinKeys} != art-content files ${fileKeys}`,
    )
  }
  let units = 0
  let cards = 0
  let quiz = 0
  let sections = 0
  const ids = new Set()
  for (const key of pinKeys) {
    const path = join(contentDir, `${key}.json`)
    if (!existsSync(path)) continue
    const body = readFileSync(path)
    const pinned = pin.sections[key]
    const sha256 = createHash('sha256').update(body).digest('hex')
    if (pinned.sha256 !== sha256 || pinned.bytes !== body.length) {
      errors.push(
        `content pin: ${key} hash/bytes drift vs art-content file — rerun scripts/import-art-content.mjs`,
      )
    }
    const text = body.toString('utf8')
    if (DISCLOSURE.test(text)) {
      errors.push(`disclosure absence: wording present in ${key}.json`)
    }
    const parsed = JSON.parse(text)
    if (countOf(key, parsed) !== pinned.units) {
      errors.push(
        `content pin: ${key} count ${countOf(key, parsed)} != pinned ${pinned.units}`,
      )
    }
    if (key.startsWith('section-')) {
      sections += 1
      for (const unit of parsed.units) {
        units += 1
        cards += unit.cards.length
        quiz += unit.quiz.length
        if (ids.has(unit.id)) errors.push(`duplicate unit id ${unit.id}`)
        ids.add(unit.id)
        if (unit.section !== parsed.section) {
          errors.push(`${unit.id}: section ${unit.section} != file ${key}`)
        }
      }
    }
  }
  const counts = { sections, units, cards, quiz }
  if (JSON.stringify(counts) !== JSON.stringify(pin.counts)) {
    errors.push(
      `content pin: counts ${JSON.stringify(pin.counts)} != derived ${JSON.stringify(counts)}`,
    )
  }
  return { errors, counts }
}

function selfTest() {
  let failed = 0
  const check = (name, ok) => {
    console.log(`${ok ? 'PASS' : 'FAIL'} self-test: ${name}`)
    if (!ok) failed += 1
  }
  const pin = readPin()
  const drifted = structuredClone(pin.sections)
  drifted['section-01'].sha256 = '0'.repeat(64)
  check(
    'pin version drift detectable',
    pinVersion(drifted) !== pin.version &&
      pinVersion(pin.sections) === pin.version,
  )
  check(
    'disclosure wording detectable',
    DISCLOSURE.test('AI-drafted, needs review') &&
      !DISCLOSURE.test('The Art Institute of Chicago. CC0.'),
  )
  return failed
}

function main() {
  if (process.argv.includes('--self-test')) {
    process.exit(selfTest() ? 1 : 0)
  }
  const { errors, counts } = runGates()
  console.log(
    `art gates: ${counts.units} units / ${counts.sections} sections / ${counts.cards} cards / ${counts.quiz} quiz`,
  )
  if (errors.length) {
    for (const error of errors.slice(0, 50)) console.error(`  FAIL ${error}`)
    if (errors.length > 50) console.error(`  …and ${errors.length - 50} more`)
    process.exit(1)
  }
  console.log('art gates: all pass')
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main()
