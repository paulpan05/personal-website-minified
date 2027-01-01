#!/usr/bin/env node
/**
 * Copy writer content JSON into the externalized corpus
 * (public/geography-content/, static assets loaded server-side
 * via the ASSETS binding — never imported), then regenerate
 * the metadata registry + content pin (meta.ts):
 *   node scripts/geography-sync-content.mjs [--from <dir>]
 * Default source: $GEOGRAPHY_CONTENT_DIR or
 * ~/workspace/geography-site/content. Split section files with
 * the same slug merge. Validation (scripts/geography-gates.mjs)
 * runs before anything is written; on failure nothing changes.
 * With no source files, the platform fixture stays registered.
 */
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { loadSectionsFromDir, validateSections } from './geography-gates.mjs'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const DEST = join(ROOT, 'public/geography-content')
const fromArg = process.argv.indexOf('--from')
const SOURCE =
  fromArg >= 0
    ? process.argv[fromArg + 1]
    : process.env.GEOGRAPHY_CONTENT_DIR ||
      join(homedir(), 'workspace/geography-site/content')

if (!existsSync(SOURCE) || readdirSync(SOURCE).filter((f) => f.endsWith('.json')).length === 0) {
  console.log(`geography sync: no content JSON in ${SOURCE}; fixture stays registered`)
  process.exit(0)
}

const sections = loadSectionsFromDir(SOURCE)
const { errors, stats } = validateSections(sections)
console.log('geography sync candidate:', JSON.stringify(stats))
if (errors.length > 0) {
  console.error(`geography sync REFUSED (${errors.length} gate errors):\n` + errors.slice(0, 60).join('\n'))
  if (errors.length > 60) console.error(`…and ${errors.length - 60} more`)
  process.exit(1)
}

mkdirSync(DEST, { recursive: true })
const keep = new Set(['map-data.json'])
for (const section of sections) {
  const { file, ...rest } = section
  void file
  const name = `${section.slug}.json`
  keep.add(name)
  writeFileSync(
    join(DEST, name),
    JSON.stringify({ section: { ...rest, units: undefined }, units: section.units }, null, 1) + '\n',
  )
}
for (const existing of readdirSync(DEST)) {
  if (existing.endsWith('.json') && !keep.has(existing)) {
    rmSync(join(DEST, existing))
    console.log(`geography sync: removed stale ${existing}`)
  }
}
execFileSync(
  process.execPath,
  [join(ROOT, 'scripts/generate-geography-registry.mjs')],
  { stdio: 'inherit' },
)
console.log(
  `geography sync: ${stats.sections} sections, ${stats.units} units, ${stats.cards} cards, ${stats.quiz} quiz, ${stats.maps} maps registered`,
)
