#!/usr/bin/env node
/**
 * Apologetics narration script generator.
 *
 * Derives one narration script per unit ONLY from unit content
 * (title, question, summary, section titles, bullet headings +
 * text; see src/lib/apologetics/audio.ts speakable()) and writes:
 *   ~/workspace/apologetics-audio/scripts/<unit>.txt   (plain script,
 *     also the transcript uploaded to R2)
 *   ~/workspace/apologetics-audio/scripts/<unit>.tts.txt
 *     (speaker-labeled input for `tts synthesize-script`)
 *   ~/workspace/apologetics-audio/manifest.json
 *     [{ unit, track, chars, words }] for the units generated
 *
 * Usage (Node >= 22.6 for type-stripping imports):
 *   node scripts/apologetics-audio-scripts.mjs <unit-id> [unit-id…]
 *   node scripts/apologetics-audio-scripts.mjs --all
 *   node scripts/apologetics-audio-scripts.mjs --out <dir> <unit-id>…
 *
 * Synthesis (zero marginal cost, one consistent default voice;
 * pace deliberately serial — concurrency 1, 1200-char chunks):
 *   /opt/hatch/bin/tts synthesize-script \
 *     --script ~/workspace/apologetics-audio/scripts/<unit>.tts.txt \
 *     --speaker Narrator=default \
 *     --output ~/workspace/apologetics-audio/audio/<unit>.mp3
 */
import { register } from 'node:module'
import { mkdirSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')

// Resolve the app's "@/..." alias and extensionless relative imports
// to .ts files so plain Node can import the content modules (same
// pattern as scripts/citation-coverage.mjs).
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

const { APOLOGETICS_UNITS } = await import(
  pathToFileURL(join(ROOT, 'src/lib/apologetics/content.ts')).href
)
const { buildNarrationScript } = await import(
  pathToFileURL(join(ROOT, 'src/lib/apologetics/audio.ts')).href
)

const args = process.argv.slice(2)
let outDir = join(homedir(), 'workspace', 'apologetics-audio')
const ids = []
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--out') outDir = args[++i]
  else if (args[i] === '--all') ids.push(...APOLOGETICS_UNITS.map((u) => u.id))
  else ids.push(args[i])
}
if (ids.length === 0) {
  console.error('usage: apologetics-audio-scripts.mjs [--out dir] <unit-id>… | --all')
  process.exit(2)
}

const scriptsDir = join(outDir, 'scripts')
mkdirSync(scriptsDir, { recursive: true })
mkdirSync(join(outDir, 'audio'), { recursive: true })

const manifest = []
for (const id of ids) {
  const unit = APOLOGETICS_UNITS.find((u) => u.id === id)
  if (!unit) {
    console.error(`unknown unit: ${id}`)
    process.exit(1)
  }
  const script = buildNarrationScript(unit)
  const words = script.split(/\s+/).filter(Boolean).length
  writeFileSync(join(scriptsDir, `${id}.txt`), script)
  // One speaker turn per paragraph for synthesize-script.
  const tts = script
    .trim()
    .split(/\n\n+/)
    .map((p) => `Narrator: ${p.replace(/\n/g, ' ')}`)
    .join('\n\n')
  writeFileSync(join(scriptsDir, `${id}.tts.txt`), `${tts}\n`)
  manifest.push({ unit: id, track: unit.trackId, chars: script.length, words })
  console.log(`${id}  chars=${script.length} words=${words}`)
}
writeFileSync(
  join(outDir, 'manifest.json'),
  `${JSON.stringify(manifest, null, 2)}\n`,
)
console.log(`wrote ${manifest.length} script(s) + manifest.json to ${outDir}`)
