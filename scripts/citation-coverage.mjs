#!/usr/bin/env node
/**
 * Citation coverage report: validates every study bullet/card/quiz/
 * exercise/prompt against the source registry and prints cited vs
 * labeled-synthesis counts per group. Exits nonzero on any error
 * (missing citation, unresolved sourceId, missing locator, disallowed
 * kind, synthesis without justification). Same rules as the content
 * test — both call src/lib/study/citations.ts.
 *
 * Usage: npm run citations   (Node >= 22.6 for type-stripping imports)
 */
import { register } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')

// Resolve the app's "@/..." alias and extensionless relative imports
// to .ts files so plain Node can import the content modules.
register(
  'data:text/javascript,' +
    encodeURIComponent(`
      import { existsSync } from 'node:fs'
      import { join } from 'node:path'
      import { pathToFileURL } from 'node:url'
      const ROOT = ${JSON.stringify(ROOT)}
      export async function resolve(specifier, context, next) {
        let candidate = null
        if (specifier.startsWith('@/')) candidate = join(ROOT, 'src', specifier.slice(2))
        else if (specifier.startsWith('.') && context.parentURL?.startsWith('file:')) {
          candidate = new URL(specifier, context.parentURL).pathname
        }
        if (candidate) {
          for (const path of [candidate, candidate + '.ts', candidate + '.tsx']) {
            if (existsSync(path)) return { url: pathToFileURL(path).href, shortCircuit: true }
          }
        }
        return next(specifier, context)
      }
    `),
)

const { citationReport, formatCitationReport } = await import(
  pathToFileURL(join(ROOT, 'src/lib/study/citations.ts')).href
)
const { citationGroups } = await import(
  pathToFileURL(join(ROOT, 'src/lib/study/citation-groups.ts')).href
)

const report = citationReport(citationGroups())
console.log(formatCitationReport(report))

// Claim-status gate: every apologetics bullet must carry a valid
// settled/majority/contested/framing label (no unlabeled bullets).
const { claimStatusErrors, claimStatusCounts } = await import(
  pathToFileURL(join(ROOT, 'src/lib/apologetics/claim-status.ts')).href
)
const { APOLOGETICS_UNITS } = await import(
  pathToFileURL(join(ROOT, 'src/lib/apologetics/content.ts')).href
)
const statusErrors = claimStatusErrors(APOLOGETICS_UNITS)
for (const unit of APOLOGETICS_UNITS) {
  const counts = claimStatusCounts(unit)
  console.log(
    `claim status ${unit.id}: settled ${counts.settled}, majority ${counts.majority}, contested ${counts.contested}, framing ${counts.framing}`,
  )
}
for (const error of statusErrors) console.error(`claim status: ${error}`)

// BSB inline-text gate: every Scripture locator cited in the
// apologetics content must resolve in the generated verse data
// (scripts/generate-bsb-verses.mjs), so a new citation can never
// ship with a dead expand. Offline — no source download here.
const { BSB_LOCATORS, BSB_META } = await import(
  pathToFileURL(join(ROOT, 'src/lib/apologetics/bsb-verses.ts')).href
)
const bsbLocators = new Set()
for (const unit of APOLOGETICS_UNITS) {
  const items = [
    ...unit.sections.flatMap((section) => section.bullets),
    ...(unit.connections ?? []),
    ...unit.cards,
    ...unit.quiz,
    ...unit.prompts,
  ]
  for (const item of items) {
    for (const ref of item.sourceRefs ?? []) {
      if (ref.sourceId === 'bsb') bsbLocators.add(ref.locator)
    }
  }
}
const bsbMissing = [...bsbLocators].filter(
  (locator) => !BSB_LOCATORS[locator]?.length,
)
console.log(
  `bsb inline: ${bsbLocators.size} unique locators, ` +
    `${BSB_META.uniqueVerses} verses (${BSB_META.omittedVerses} omitted in BSB), ` +
    `source retrieved ${BSB_META.retrieved}`,
)
for (const locator of bsbMissing) {
  console.error(
    `bsb inline: locator not in generated data (rerun npm run bsb): ${locator}`,
  )
}
if (
  report.errors.length > 0 ||
  statusErrors.length > 0 ||
  bsbMissing.length > 0
)
  process.exit(1)
