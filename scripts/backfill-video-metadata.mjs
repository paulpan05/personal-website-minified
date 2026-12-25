#!/usr/bin/env node
/**
 * Generate (and optionally upload) R2 metadata sidecars for every
 * generated lecture, language-library, and GPU-platform unit.
 *
 * Video metadata is server-side only (see src/lib/study/lectures.ts):
 * each unit registers itself with a `metadata.json` object next to
 * its media in the private R2 bucket `study-lectures`:
 *
 *   lectures/<section>/<unit-id>/metadata.json
 *   library/<family>/<language>/metadata.json
 *   gpu-platforms/<family>/<platform>/metadata.json
 *
 * GET /api/video-metadata aggregates the sidecars; nothing about a
 * unit's videos is committed to this repo. This script is the
 * registration step: run it after generating + uploading a unit's
 * six media files (or for a full backfill) and the unit appears —
 * no commit, no deploy. Re-running it for a regenerated unit
 * refreshes that unit's sidecar in place.
 *
 * Usage:
 *   node scripts/backfill-video-metadata.mjs [--upload]
 *        [--only <section>/<unit> | library/<family>/<language>
 *                | gpu-platforms/<family>/<platform>]...
 *        [--lectures-root <dir>] [--out <dir>] [--r2-helper <path>]
 *
 *   --upload        upload each sidecar via the R2 helper
 *                   (default: generate + print only)
 *   --only          restrict to named unit(s); repeatable. This is
 *                   the per-regen registration form, e.g.
 *                   --only dsa/hash-tables
 *                   --only library/heaps-priority-queues/cpp
 *                   --only gpu-platforms/atomics/webgpu
 *   --lectures-root content tree root
 *                   (default ~/workspace/lectures, containing
 *                   system-design/, dsa/, leadership/,
 *                   ai-engineering/, gpu/, library/,
 *                   gpu-platforms/)
 *   --out           where generated sidecars are written before
 *                   upload (default: a temp directory)
 *   --r2-helper     r2.py path (default
 *                   ~/workspace/custom-connectors/custom.cloudflare-r2/bin/r2.py,
 *                   or $R2_HELPER)
 *
 * Sources per unit: meta.json (durations, generatedAt; falls back
 * to lectures/manifest.json / library/manifest.json when a
 * meta.json is missing or mid-regen), the two *-transcript.md
 * files (chapter lists), and the mp4 files themselves
 * (sizeBytes). A unit missing any of its six media
 * files or a positive duration fails loudly and nothing uploads
 * for it; other units still process, and the exit code is 1.
 */
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { homedir, tmpdir } from 'node:os'
import { dirname, join } from 'node:path'

const LANGUAGES = ['cpp', 'java', 'python', 'go', 'javascript']
const SECTIONS = ['system-design', 'dsa', 'leadership', 'ai-engineering', 'gpu', 'mobile', 'reliability', 'distributed-deep']
const GPU_PLATFORMS = ['cuda', 'metal', 'webgpu', 'hip', 'vulkan', 'directx', 'triton', 'opencl-sycl']
const TIERS = ['short', 'deep']

const args = process.argv.slice(2)
const upload = args.includes('--upload')
const only = []
let lecturesRoot = join(homedir(), 'workspace', 'lectures')
let outDir = join(tmpdir(), 'video-metadata-sidecars')
let r2Helper =
  process.env.R2_HELPER ??
  join(
    homedir(),
    'workspace',
    'custom-connectors',
    'custom.cloudflare-r2',
    'bin',
    'r2.py',
  )
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--only') only.push(args[++i])
  else if (args[i] === '--lectures-root') lecturesRoot = args[++i]
  else if (args[i] === '--out') outDir = args[++i]
  else if (args[i] === '--r2-helper') r2Helper = args[++i]
  else if (args[i] !== '--upload') throw new Error(`unknown argument: ${args[i]}`)
}

function chapters(transcriptPath) {
  const out = []
  let inChapters = false
  for (const line of readFileSync(transcriptPath, 'utf8').split('\n')) {
    if (line.startsWith('## Chapters')) {
      inChapters = true
      continue
    }
    if (inChapters && line.startsWith('## ')) break
    if (!inChapters) continue
    const m = /^- (?:(\d+):)?(\d+):(\d{2}) — (.+)$/.exec(line.trim())
    if (m) {
      out.push({
        atSec: Number(m[1] ?? 0) * 3600 + Number(m[2]) * 60 + Number(m[3]),
        title: m[4].trim(),
      })
    }
  }
  return out
}

// Manifest fallbacks (durations/title) for units whose meta.json
// is missing or empty mid-regeneration.
function manifestFallbacks() {
  const map = new Map()
  const lectureManifest = join(lecturesRoot, 'manifest.json')
  if (existsSync(lectureManifest)) {
    try {
      for (const unit of JSON.parse(readFileSync(lectureManifest, 'utf8')).units ?? []) {
        map.set(`${unit.section}/${unit.unitId}`, {
          title: unit.title,
          tiers: unit.tiers,
        })
      }
    } catch {}
  }
  const libraryManifest = join(lecturesRoot, 'library', 'manifest.json')
  if (existsSync(libraryManifest)) {
    try {
      for (const unit of JSON.parse(readFileSync(libraryManifest, 'utf8')).units ?? []) {
        map.set(`library/${unit.family}/${unit.language}`, {
          tiers: { short: unit.short, deep: unit.deep },
        })
      }
    } catch {}
  }
  return map
}
const fallbacks = manifestFallbacks()

function sidecarFor(dir, identity, name) {
  const metaPath = join(dir, 'meta.json')
  let meta = {}
  if (existsSync(metaPath)) {
    try {
      meta = JSON.parse(readFileSync(metaPath, 'utf8'))
    } catch {
      meta = {}
    }
  }
  const fallback = fallbacks.get(name) ?? {}
  meta = { ...fallback, ...meta, tiers: { ...fallback.tiers, ...meta.tiers } }
  if (!meta.tiers?.short?.durationSec && !meta.tiers?.deep?.durationSec) {
    throw new Error(`${dir}: no durations in meta.json or manifest fallback`)
  }
  const updatedAt = meta.generatedAt ?? new Date().toISOString()
  const tiers = {}
  for (const tier of TIERS) {
    // Short-only sections (Leadership) legitimately lack a deep tier:
    // skip a tier only when neither its duration nor any file exists.
    const anyFile = ['mp4', 'vtt'].some((ext) =>
      existsSync(join(dir, `${tier}.${ext}`)),
    ) || existsSync(join(dir, `${tier}-transcript.md`))
    if (!meta.tiers?.[tier]?.durationSec && !anyFile) continue
    const files = {
      video: `${tier}.mp4`,
      captions: `${tier}.vtt`,
      transcript: `${tier}-transcript.md`,
    }
    for (const file of Object.values(files)) {
      if (!existsSync(join(dir, file))) {
        throw new Error(`${dir}: ${file} missing — upload media before registering metadata`)
      }
    }
    const duration = meta.tiers?.[tier]?.durationSec
    if (!duration || !(duration > 0)) {
      throw new Error(`${dir}: meta.json has no positive ${tier} durationSec`)
    }
    tiers[tier] = {
      durationSec: Math.round(duration),
      sizeBytes: statSync(join(dir, files.video)).size,
      chapters: chapters(join(dir, files.transcript)),
      ...files,
      updatedAt,
    }
  }
  return {
    version: 1,
    ...identity,
    ...(meta.title ? { title: meta.title } : {}),
    updatedAt,
    tiers,
  }
}

/** Every registrable unit in the content tree: {name, dir, key, identity}. */
function discover() {
  const units = []
  for (const section of SECTIONS) {
    const sectionDir = join(lecturesRoot, section)
    if (!existsSync(sectionDir)) continue
    for (const unitId of readdirSync(sectionDir).sort()) {
      const dir = join(sectionDir, unitId)
      if (!existsSync(join(dir, 'meta.json'))) continue
      units.push({
        name: `${section}/${unitId}`,
        dir,
        key: `lectures/${section}/${unitId}/metadata.json`,
        identity: { kind: 'lecture', section, unitId },
      })
    }
  }
  const libraryDir = join(lecturesRoot, 'library')
  if (existsSync(libraryDir)) {
    for (const family of readdirSync(libraryDir).sort()) {
      for (const language of LANGUAGES) {
        const dir = join(libraryDir, family, language)
        if (!existsSync(join(dir, 'meta.json'))) continue
        units.push({
          name: `library/${family}/${language}`,
          dir,
          key: `library/${family}/${language}/metadata.json`,
          identity: { kind: 'library', family, language },
        })
      }
    }
  }
  const gpuPlatformsDir = join(lecturesRoot, 'gpu-platforms')
  if (existsSync(gpuPlatformsDir)) {
    for (const family of readdirSync(gpuPlatformsDir).sort()) {
      for (const platform of GPU_PLATFORMS) {
        const dir = join(gpuPlatformsDir, family, platform)
        if (!existsSync(join(dir, 'meta.json'))) continue
        units.push({
          name: `gpu-platforms/${family}/${platform}`,
          dir,
          key: `gpu-platforms/${family}/${platform}/metadata.json`,
          identity: { kind: 'gpu-platform', family, platform },
        })
      }
    }
  }
  return units
}

const units = discover().filter(
  (unit) => only.length === 0 || only.includes(unit.name),
)
if (only.length > 0) {
  const found = new Set(units.map((u) => u.name))
  for (const name of only) {
    if (!found.has(name)) throw new Error(`--only ${name}: no such unit under ${lecturesRoot}`)
  }
}
if (units.length === 0) throw new Error(`no units found under ${lecturesRoot}`)

let failures = 0
let lectures = 0
let library = 0
let gpuPlatforms = 0
for (const unit of units) {
  try {
    const sidecar = sidecarFor(unit.dir, unit.identity, unit.name)
    const localPath = join(outDir, unit.key)
    mkdirSync(dirname(localPath), { recursive: true })
    writeFileSync(localPath, `${JSON.stringify(sidecar, null, 2)}\n`)
    if (upload) {
      execFileSync('python3', [r2Helper, 'put', localPath, unit.key], {
        stdio: 'inherit',
      })
    }
    if (unit.identity.kind === 'lecture') lectures++
    else if (unit.identity.kind === 'gpu-platform') gpuPlatforms++
    else library++
    console.log(
      `${upload ? 'uploaded' : 'generated'} ${unit.key} ` +
        `(${Object.entries(sidecar.tiers)
          .map(([t, v]) => `${t} ${v.durationSec}s/${v.chapters.length}ch`)
          .join(', ')})`,
    )
  } catch (error) {
    failures++
    console.error(`FAILED ${unit.name}: ${error.message}`)
  }
}
console.log(
  `done: ${lectures} lecture + ${library} library + ${gpuPlatforms} gpu-platform sidecars ` +
    `${upload ? 'uploaded' : 'generated (dry run; pass --upload to register)'}; ` +
    `${failures} failures; local copies in ${outDir}`,
)
process.exit(failures > 0 ? 1 : 0)
