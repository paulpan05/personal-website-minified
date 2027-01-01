#!/usr/bin/env node
/**
 * Bundle + sourcemap measurement/gates for content
 * externalization (proper fix for the 65,536 KiB Worker limit
 * and the 60 MiB sourcemap upload limit, code 10021).
 *
 *   npx @opennextjs/cloudflare build
 *   node scripts/check-bundle.mjs [--label <name>]
 *
 * Measures, from the built .open-next output:
 *   - Worker script KiB: `wrangler deploy --dry-run --outdir`
 *     bundle (the exact upload), summed JS in the outdir.
 *   - Sourcemap KiB: the wrangler-generated worker.js.map from
 *     the dry-run bundle (what upload_source_maps would send;
 *     measured with --upload-source-maps regardless of the
 *     wrangler.jsonc flag, so the re-enable gate is measured,
 *     not assumed).
 *   - Largest single JS chunk KiB under .open-next (a content
 *     chunk reappearing shows up here).
 *   - Static-assets KiB (externalized corpora live here, out
 *     of the Worker script).
 *
 * Gates: Worker must be <= 65,536 KiB (hard fail). The
 * sourcemap re-enable gate (upload_source_maps=true in its
 * own PR) requires measured sourcemaps <= 45 MiB AND Worker
 * <= 20 MiB; this script reports that gate's state, it does
 * not flip the flag.
 */
import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, readdirSync, statSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const openNext = join(repoRoot, '.open-next')
const label = process.argv.includes('--label')
  ? process.argv[process.argv.indexOf('--label') + 1]
  : 'current'
const KiB = 1024

if (!existsSync(join(openNext, 'worker.js'))) {
  console.error(
    'check-bundle: .open-next/worker.js missing — run `npx @opennextjs/cloudflare build` first',
  )
  process.exit(2)
}

function walk(dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) walk(path, out)
    else out.push({ path, bytes: statSync(path).size })
  }
  return out
}

const all = walk(openNext)
const jsChunks = all
  .filter((f) => f.path.endsWith('.js') && !f.path.includes('/assets/'))
  .sort((a, b) => b.bytes - a.bytes)
const largestChunkKiB = (jsChunks[0]?.bytes ?? 0) / KiB
const assetsKiB =
  all
    .filter((f) => f.path.includes('/assets/'))
    .reduce((n, f) => n + f.bytes, 0) / KiB

// Exact upload size via wrangler dry-run bundle.
const outdir = mkdtempSync(join(tmpdir(), 'check-bundle-'))
let dryRun = ''
try {
  dryRun = execFileSync(
    'npx',
    ['wrangler', 'deploy', '--dry-run', '--upload-source-maps', '--outdir', outdir],
    { cwd: repoRoot, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] },
  )
} catch (err) {
  dryRun = `${err.stdout ?? ''}\n${err.stderr ?? ''}`
}
const uploadMatch = dryRun.match(/Total Upload:\s*([\d.]+)\s*KiB/)
const gzipMatch = dryRun.match(/gzip:\s*([\d.]+)\s*KiB/)
const bundledJsKiB =
  walk(outdir)
    .filter((f) => f.path.endsWith('.js'))
    .reduce((n, f) => n + f.bytes, 0) / KiB
const workerKiB = uploadMatch ? Number(uploadMatch[1]) : bundledJsKiB
const sourcemapKiB =
  walk(outdir)
    .filter((f) => f.path.endsWith('.map'))
    .reduce((n, f) => n + f.bytes, 0) / KiB

const fmt = (n) => Math.round(n).toLocaleString('en-US')
console.log(`check-bundle (${label})`)
console.log(`  Worker upload:    ${fmt(workerKiB)} KiB (limit 65,536 KiB${gzipMatch ? `, gzip ${fmt(Number(gzipMatch[1]))} KiB` : ''})`)
console.log(`  Sourcemaps:       ${fmt(sourcemapKiB)} KiB (upload limit 61,440 KiB / 60 MiB)`)
console.log(`  Largest JS chunk: ${fmt(largestChunkKiB)} KiB (${jsChunks[0]?.path.replace(`${openNext}/`, '') ?? 'none'})`)
console.log(`  Static assets:    ${fmt(assetsKiB)} KiB (externalized corpora, not in Worker)`)
const reenable = sourcemapKiB <= 45 * 1024 && workerKiB <= 20 * 1024
console.log(
  `  Sourcemap re-enable gate (maps <=45 MiB and Worker <=20 MiB): ${reenable ? 'PASS' : 'not yet'}`,
)
if (workerKiB > 65536) {
  console.error('check-bundle: FAIL Worker exceeds 65,536 KiB')
  process.exit(1)
}
console.log('check-bundle: Worker within limit')
