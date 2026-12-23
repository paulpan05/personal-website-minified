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
if (report.errors.length > 0) process.exit(1)
