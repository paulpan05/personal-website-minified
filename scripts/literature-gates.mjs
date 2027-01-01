#!/usr/bin/env node
/**
 * Literature externalized-content gates.
 * Run: npm run literature:gates
 * (`--self-test` proves the gates can fail on known-bad input.)
 *
 * The Literature corpus ships as static assets in
 * public/literature-content/ loaded server-side via the ASSETS
 * binding (src/lib/content-store.ts), never imported — bundling
 * it broke the 65,536 KiB Worker upload limit. These gates
 * verify the content pin in src/lib/literature/meta.ts describes
 * exactly those files (sha256/bytes/counts), that module codes
 * reconcile with the section registry in sections.ts, that no
 * bundled content directory has crept back into
 * src/lib/literature, and that disclosure wording is absent.
 * Deep content gates (citations, rights, quiz cueing, lecture
 * fingerprints) live in src/lib/literature/gates.ts +
 * tests/literature.spec.ts.
 */
import { createHash } from 'node:crypto'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { canonicalJson } from './generate-literature-content.mjs'

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const contentDir = join(repoRoot, 'public/literature-content')
const srcDir = join(repoRoot, 'src/lib/literature')

const DISCLOSURE =
  /needs[- ]review|not[- ]human[- ]reviewed|awaiting[- ]review|AI[- ]generated|AI[- ]drafted/i

export function pinVersion(pinSections) {
  return createHash('sha256')
    .update(canonicalJson(pinSections))
    .digest('hex')
    .slice(0, 16)
}

function readPin() {
  const meta = readFileSync(join(srcDir, 'meta.ts'), 'utf8')
  const match = meta.match(
    /LITERATURE_CONTENT_PIN: ContentPin = (\{[\s\S]*?\n\})\n/,
  )
  if (!match) throw new Error('LITERATURE_CONTENT_PIN missing from meta.ts')
  return JSON.parse(match[1])
}

/** Planned codes/slugs from the section registry (source of truth
 * for order; parsed, never duplicated by hand here). */
function plannedSections() {
  const text = readFileSync(join(srcDir, 'sections.ts'), 'utf8')
  const sections = []
  for (const m of text.matchAll(
    /\{ n:(\d+), slug:'([^']+)', title:'(?:[^'\\]|\\.)*', wave:'[ABC]', codes:\[([^\]]+)\] \}/g,
  )) {
    sections.push({
      n: Number(m[1]),
      slug: m[2],
      codes: [...m[3].matchAll(/'([^']+)'/g)].map((c) => c[1]),
    })
  }
  return sections
}

export function runGates() {
  const errors = []
  if (existsSync(join(srcDir, 'content'))) {
    errors.push(
      'externalize gate: bundled content/ in src/lib/literature — corpus belongs in public/literature-content/',
    )
  }
  const pin = readPin()
  if (pin.surface !== 'literature') {
    errors.push(`pin surface ${pin.surface} != literature`)
  }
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
      `content pin: sections ${pinKeys} != literature-content files ${fileKeys}`,
    )
  }
  const planned = plannedSections()
  if (planned.length !== pin.counts.sections) {
    errors.push(
      `registry: ${planned.length} planned sections != pin ${pin.counts.sections}`,
    )
  }
  let units = 0
  let cards = 0
  let quiz = 0
  const codes = []
  for (const section of planned) {
    const path = join(contentDir, `${section.slug}.json`)
    if (!existsSync(path)) {
      errors.push(`missing section file ${section.slug}.json`)
      continue
    }
    const body = readFileSync(path)
    const pinned = pin.sections[section.slug]
    const sha256 = createHash('sha256').update(body).digest('hex')
    if (!pinned || pinned.sha256 !== sha256 || pinned.bytes !== body.length) {
      errors.push(
        `content pin: ${section.slug} hash/bytes drift — rerun scripts/generate-literature-content.mjs`,
      )
    }
    const text = body.toString('utf8')
    if (DISCLOSURE.test(text)) {
      errors.push(`disclosure absence: wording present in ${section.slug}.json`)
    }
    const parsed = JSON.parse(text)
    if (parsed.section !== section.n || parsed.slug !== section.slug) {
      errors.push(
        `${section.slug}: file header section/slug ${parsed.section}/${parsed.slug} != registry ${section.n}/${section.slug}`,
      )
    }
    const got = parsed.modules.map((m) => m.code)
    if (JSON.stringify(got) !== JSON.stringify(section.codes)) {
      errors.push(
        `${section.slug}: module codes ${got} != planned ${section.codes}`,
      )
    }
    if (pinned && pinned.units !== parsed.modules.length) {
      errors.push(
        `content pin: ${section.slug} count ${parsed.modules.length} != pinned ${pinned.units}`,
      )
    }
    for (const m of parsed.modules) {
      units += 1
      cards += m.cards.length
      quiz += m.quiz.length
      codes.push(m.code)
    }
  }
  if (new Set(codes).size !== codes.length) {
    errors.push('duplicate module codes in corpus')
  }
  const counts = { sections: planned.length, units, cards, quiz }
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
  const first = Object.keys(pin.sections)[0]
  const drifted = structuredClone(pin.sections)
  drifted[first].sha256 = '0'.repeat(64)
  check(
    'pin version drift detectable',
    pinVersion(drifted) !== pin.version &&
      pinVersion(pin.sections) === pin.version,
  )
  check(
    'disclosure wording detectable',
    DISCLOSURE.test('AI-drafted, needs review') &&
      !DISCLOSURE.test('close reading of the passage'),
  )
  check(
    'registry parse finds planned sections',
    plannedSections().length === pin.counts.sections,
  )
  return failed
}

function main() {
  if (process.argv.includes('--self-test')) {
    process.exit(selfTest() ? 1 : 0)
  }
  const { errors, counts } = runGates()
  console.log(
    `literature gates: ${counts.units} modules / ${counts.sections} sections / ${counts.cards} cards / ${counts.quiz} quiz`,
  )
  if (errors.length) {
    for (const error of errors.slice(0, 50)) console.error(`  FAIL ${error}`)
    if (errors.length > 50) console.error(`  …and ${errors.length - 50} more`)
    process.exit(1)
  }
  console.log('literature gates: all pass')
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main()
