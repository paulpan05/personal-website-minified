#!/usr/bin/env node
/**
 * Generate src/lib/study/rubric-scoring.ts: scoring-only rubric data
 * (promptId, totalPoints, criterion id/points/gate) for every
 * rubric-judged section.
 *
 * Why: /api/state recomputes rubric scores server-side and needs
 * only criterion ids + points. Importing each surface's full
 * content module for its rubrics dragged every unit/card/quiz into
 * the state-handler chunk (9.75 MB measured Dec 31, 2026) on top of
 * the copies the surface pages already carry, pushing the single
 * Worker bundle over Cloudflare's 64 MiB limit. The practice UI
 * still renders criteria/model answers from the unit data it
 * already receives as props; only server scoring reads this file.
 *
 * Regenerate after any rubric content change:
 *   node scripts/generate-rubric-scoring.mjs
 * tests/bundle-rubrics.spec.ts fails when this file drifts from
 * the content modules.
 */
import { createRequire, register } from 'node:module'
import { writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')

// Some content modules use a require-cast for JSON metadata
// (physics registry) to keep tsc from inferring literal types;
// plain Node loads them as ESM where require is undefined, so
// provide one anchored at that module.
globalThis.require ??= createRequire(
  join(ROOT, 'src/lib/physics/registry.ts'),
)

// Resolve the app's "@/..." alias and extensionless relative imports
// to .ts files so plain Node can import the content modules (same
// mechanism as scripts/citation-coverage.mjs), plus JSON import
// attributes for the literature content packs.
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
            if (existsSync(path)) {
              const url = pathToFileURL(path).href
              return path.endsWith('.json')
                ? { url, importAttributes: { type: 'json' }, shortCircuit: true }
                : { url, shortCircuit: true }
            }
          }
        }
        return next(specifier, context)
      }
    `),
)

const lib = async (path) =>
  import(
    pathToFileURL(
      path.startsWith('content/') ? join(ROOT, path) : join(ROOT, 'src/lib', path),
    ).href,
  )

/** Section key -> [module path, export name]. Mirrors the keys of
 * RUBRICS_BY_SECTION in src/lib/study/rubric-registry.ts. */
const SOURCES = {
  'system-design': ['content/study/system-design/rubrics.ts', 'SYSTEM_DESIGN_RUBRICS'],
  leadership: ['content/study/leadership/rubrics.ts', 'LEADERSHIP_RUBRICS'],
  'ai-engineering': ['content/study/ai-engineering/rubrics.ts', 'AI_RUBRICS'],
  gpu: ['content/study/gpu/rubrics.ts', 'GPU_RUBRICS'],
  mobile: ['content/study/mobile/rubrics.ts', 'MOBILE_RUBRICS'],
  reliability: ['content/study/reliability/rubrics.ts', 'RELIABILITY_RUBRICS'],
  'distributed-deep': ['content/study/distributed-deep/rubrics.ts', 'DISTRIBUTED_RUBRICS'],
  'agentic-engineering': ['content/study/agentic-engineering/content.ts', 'AGENTIC_RUBRICS'],
  'agentic-platforms': ['content/study/agentic-platforms/content.ts', 'PLATFORM_RUBRICS'],
  apologetics: ['apologetics/content.ts', 'loadApologeticsRubrics'],
  history: ['history/rubrics.ts', 'loadHistoryRubrics'],
  literature: ['literature/content.ts', 'loadLiteratureRubrics'],
  art: ['art/rubrics.ts', 'loadArtRubrics'],
  physics: ['physics/rubrics.ts', 'loadPhysicsRubrics'],
  'econ-micro-theory': ['economics/unit-data.ts', 'loadEconomicsRubrics', 1],
  'econ-macroeconomics': ['economics/unit-data.ts', 'loadEconomicsRubrics', 2],
  'econ-econometrics': ['economics/unit-data.ts', 'loadEconomicsRubrics', 3],
  'econ-game-theory': ['economics/unit-data.ts', 'loadEconomicsRubrics', 4],
  'econ-behavioral': ['economics/unit-data.ts', 'loadEconomicsRubrics', 5],
  'econ-firms-competition-law': ['economics/unit-data.ts', 'loadEconomicsRubrics', 6],
  'econ-labor-health-education': ['economics/unit-data.ts', 'loadEconomicsRubrics', 7],
  'econ-public-finance-environment': ['economics/unit-data.ts', 'loadEconomicsRubrics', 8],
  'econ-trade-development': ['economics/unit-data.ts', 'loadEconomicsRubrics', 9],
  'econ-history-systems-cities': ['economics/unit-data.ts', 'loadEconomicsRubrics', 10],
  'econ-money-banking': ['economics/unit-data.ts', 'loadEconomicsRubrics', 11],
  'econ-corporate-finance': ['economics/unit-data.ts', 'loadEconomicsRubrics', 12],
  'econ-investments': ['economics/unit-data.ts', 'loadEconomicsRubrics', 13],
  'econ-fixed-income-derivatives': ['economics/unit-data.ts', 'loadEconomicsRubrics', 14],
  'econ-institutions-regulation': ['economics/unit-data.ts', 'loadEconomicsRubrics', 15],
  'econ-personal-finance': ['economics/unit-data.ts', 'loadEconomicsRubrics', 16],
}

const scoring = {}
for (const [section, [path, name, arg]] of Object.entries(SOURCES)) {
  const exported = (await lib(path))[name]
  const rubrics = typeof exported === 'function' ? await exported(arg) : exported
  if (!Array.isArray(rubrics)) throw new Error(`${path}: ${name} not an array`)
  scoring[section] = rubrics.map((r) => ({
    promptId: r.promptId,
    totalPoints: r.totalPoints,
    criteria: r.criteria.map((c) => ({
      id: c.id,
      points: c.points,
      ...(c.gate ? { gate: true } : {}),
    })),
  }))
  console.log(section, scoring[section].length, 'rubrics')
}

const out = `// GENERATED by scripts/generate-rubric-scoring.mjs — do not edit.
// Scoring-only rubric data for /api/state (see the generator for
// why full content modules must not be imported for scoring).
// Regenerate after rubric content changes; drift is gated by
// tests/bundle-rubrics.spec.ts.

export interface ScoringCriterion {
  id: string
  points: number
  gate?: boolean
}

export interface ScoringRubric {
  promptId: string
  totalPoints: number
  criteria: ScoringCriterion[]
}

export const RUBRIC_SCORING: Record<string, ScoringRubric[]> = ${JSON.stringify(scoring)}
`

writeFileSync(join(ROOT, 'src/lib/study/rubric-scoring.ts'), out)
console.log('wrote src/lib/study/rubric-scoring.ts', out.length, 'bytes')
