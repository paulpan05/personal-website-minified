#!/usr/bin/env node
/**
 * Generate the Biology content registry from unit JSON files.
 *
 * Content lives outside the repo during the build waves:
 *   ~/workspace/biology-site/content/<section>/<unit>.json
 * (one file per unit, shape = src/lib/biology/types.ts). This
 * script emits committed data the site renders from:
 *   public/biology-content/<section>.json — slim units + per-unit
 *     fingerprints, loaded at runtime via the static-assets
 *     binding (src/lib/content-store.ts), never imported: the
 *     corpus in the Worker bundle broke the 65,536 KiB upload
 *     limit (Physics PR #206 pattern, generalized).
 *   src/lib/biology/meta.ts    — metadata index + content pin
 *     (version + per-section sha256/bytes + derived counts)
 *   src/lib/biology/lecture.ts — lecture manifest + serving helpers
 *
 * Usage:
 *   node scripts/generate-biology-registry.mjs [--content <dir>]
 *   BIOLOGY_CONTENT_DIR=<dir> node scripts/generate-biology-registry.mjs
 *   BIOLOGY_LECTURE_MANIFEST=<json> node scripts/generate-biology-registry.mjs
 *
 * With zero content files it emits the sample fixture
 * (src/lib/biology/sample-fixture.json) so the platform builds and
 * tests before content lands; the first real unit replaces it
 * wholesale (BIOLOGY_SAMPLE_FIXTURE flips to false). Counts are
 * always derived from the emitted units, never hardcoded.
 *
 * Lecture manifest input (optional JSON array, written by the
 * lecture render pipeline): entries
 *   { sectionId, unitId, tier: "short"|"deep", durationSec, bytes,
 *     chapters: [{title, startSec}], sourceHash }
 * where sourceHash is the unit fingerprint at render time. The
 * gates script fails when a manifest hash no longer matches the
 * unit JSON, so derivatives cannot lag source edits.
 */
import { createHash } from 'node:crypto'
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const args = process.argv.slice(2)
const contentArg = args.includes('--content')
  ? args[args.indexOf('--content') + 1]
  : null
const contentDir = resolve(
  contentArg ??
    process.env.BIOLOGY_CONTENT_DIR ??
    join(homedir(), 'workspace/biology-site/content'),
)
const manifestPath = process.env.BIOLOGY_LECTURE_MANIFEST
  ? resolve(process.env.BIOLOGY_LECTURE_MANIFEST)
  : join(contentDir, '..', 'lectures-manifest.json')

/** Keep in sync with BIOLOGY_SECTION_ALIASES in src/lib/biology/sections.ts. */
const SECTION_ALIASES = {
  'foundations-methods': 'foundations',
  'genetics-genomics-biotech': 'genetics',
  'genetics-genomics': 'genetics',
  'neuroscience-behavior': 'neuroscience',
  'microbiology-immunology': 'micro-immuno',
  'micro-immunology': 'micro-immuno',
  'evolution-ecology-computational': 'evolution-ecology',
  evolution: 'evolution-ecology',
}
export const canonicalSection = (id) => SECTION_ALIASES[id] ?? id

/** Stable stringify: object keys sorted, so fingerprints ignore key order. */
export function canonicalJson(value) {
  if (Array.isArray(value)) return `[${value.map(canonicalJson).join(',')}]`
  if (value && typeof value === 'object') {
    return `{${Object.keys(value)
      .sort()
      .map((k) => `${JSON.stringify(k)}:${canonicalJson(value[k])}`)
      .join(',')}}`
  }
  return JSON.stringify(value)
}

export function unitFingerprint(unit) {
  return createHash('sha256').update(canonicalJson(unit)).digest('hex')
}

function readUnits() {
  if (!existsSync(contentDir)) return []
  const units = []
  for (const sectionDir of readdirSync(contentDir, { withFileTypes: true })) {
    if (!sectionDir.isDirectory()) continue
    const dir = join(contentDir, sectionDir.name)
    for (const file of readdirSync(dir).sort()) {
      if (!file.endsWith('.json')) continue
      const unit = JSON.parse(readFileSync(join(dir, file), 'utf8'))
      unit.sectionId = canonicalSection(unit.sectionId ?? sectionDir.name)
      units.push(unit)
    }
  }
  return units
}

function main() {
  let units = readUnits()
  const sample = units.length === 0
  if (sample) {
    const fixture = JSON.parse(
      readFileSync(join(repoRoot, 'src/lib/biology/sample-fixture.json'), 'utf8'),
    )
    units = [fixture]
  }
  const seen = new Set()
  for (const unit of units) {
    if (seen.has(unit.id)) throw new Error(`duplicate biology unit id: ${unit.id}`)
    seen.add(unit.id)
  }
  // Ship slim records: lecture narration/items are ~60% of unit
  // JSON and nothing renders them (player uses the R2 manifest:
  // chapters/duration); the slide outline, claimIds, and summary
  // (kept in meta.ts) are likewise unrendered from full records.
  // Fingerprint stays over the full authoring JSON so
  // gates/manifests still bind to source.
  const stripClaimIds = (value) => {
    if (Array.isArray(value)) return value.map(stripClaimIds)
    if (value && typeof value === 'object') {
      return Object.fromEntries(
        Object.entries(value)
          .filter(([key]) => key !== 'claimIds')
          .map(([key, v]) => [key, stripClaimIds(v)]),
      )
    }
    return value
  }
  const records = units.map((unit) => {
    const { lecture, summary, ...rest } = unit
    return { ...stripClaimIds(rest), fingerprint: unitFingerprint(unit) }
  })
  // Metadata-only index: hub/section/plan surfaces import this
  // instead of full unit data (client-bundle dedupe).
  const meta = units.map((unit) => ({
    id: unit.id,
    sectionId: unit.sectionId,
    title: unit.title,
    summary: unit.summary,
    hours: unit.hours,
    core: unit.core,
    cards: unit.cards.length,
    quiz: unit.quiz.length,
    hasCode: Boolean(unit.practice?.code),
  }))
  // Section payloads ship as static assets (runtime-loaded via
  // the ASSETS binding through src/lib/content-store.ts), NOT
  // imported TS: bundling the ~5.5 MB corpus into the Worker
  // script is what broke the upload/sourcemap limits. The pin
  // (version + per-section sha256/bytes + counts) is generated
  // with the files and committed with them, so deploy/rollback
  // is atomic; biology-gates.mjs verifies pin vs files.
  const bySection = new Map()
  for (const record of records) {
    if (!bySection.has(record.sectionId)) bySection.set(record.sectionId, [])
    bySection.get(record.sectionId).push(record)
  }
  const contentOutDir = join(repoRoot, 'public/biology-content')
  mkdirSync(contentOutDir, { recursive: true })
  const pinSections = {}
  for (const [sectionId, sectionRecords] of bySection) {
    const body =
      JSON.stringify({ sectionId, units: sectionRecords }, null, 1) + '\n'
    writeFileSync(join(contentOutDir, `${sectionId}.json`), body)
    pinSections[sectionId] = {
      sha256: createHash('sha256').update(body).digest('hex'),
      bytes: Buffer.byteLength(body),
      units: sectionRecords.length,
    }
  }
  // Remove stale section files and the pre-externalize bundled
  // data modules, so nothing can silently re-enter the bundle.
  for (const file of readdirSync(contentOutDir)) {
    if (file.endsWith('.json') && !pinSections[file.slice(0, -5)]) {
      rmSync(join(contentOutDir, file))
    }
  }
  const biologySrcDir = join(repoRoot, 'src/lib/biology')
  for (const file of readdirSync(biologySrcDir)) {
    if (/^data(-.*)?\.ts$/.test(file)) rmSync(join(biologySrcDir, file))
  }
  const pin = {
    surface: 'biology',
    version: createHash('sha256')
      .update(canonicalJson(pinSections))
      .digest('hex')
      .slice(0, 16),
    counts: {
      sections: bySection.size,
      units: records.length,
      cards: units.reduce((n, u) => n + u.cards.length, 0),
      quiz: units.reduce((n, u) => n + u.quiz.length, 0),
    },
    sections: pinSections,
  }
  writeFileSync(
    join(repoRoot, 'src/lib/biology/meta.ts'),
    `// GENERATED by scripts/generate-biology-registry.mjs — do not edit.\n` +
      `// Metadata-only Biology unit index (${meta.length} units) + content pin.\n` +
      `// Full unit data loads server-side per section from\n` +
      `// public/biology-content/ via unit-data.ts (static assets,\n` +
      `// never imported — Worker bundle limit).\n` +
      `import type { ContentPin } from '../content-store'\n` +
      `import type { BiologyUnitMeta } from './types'\n\n` +
      `export const BIOLOGY_SAMPLE_FIXTURE = ${sample}\n\n` +
      `export const BIOLOGY_CONTENT_PIN: ContentPin = ${JSON.stringify(pin, null, 1)}\n\n` +
      `export const BIOLOGY_UNIT_META: BiologyUnitMeta[] = ${JSON.stringify(meta, null, 1)}\n`,
  )

  const manifest = existsSync(manifestPath)
    ? JSON.parse(readFileSync(manifestPath, 'utf8'))
    : []
  const entries = manifest.map((entry) => ({
    ...entry,
    sectionId: canonicalSection(entry.sectionId),
  }))
  const lectureTs = `// GENERATED by scripts/generate-biology-registry.mjs — do not edit.
// Lecture manifest + serving helpers. Objects live in the private
// R2 bucket \`study-lectures\` under biology/<section>/<unit>/ as
// short.mp4 / short.vtt / short-transcript.md and the deep tier
// likewise. Serving mirrors apologetics lectures: whitelist +
// signed expiring media token (scope = unit directory) + Range.
export type BiologyLectureTier = 'short' | 'deep'

export interface BiologyLectureEntry {
  sectionId: string
  unitId: string
  tier: BiologyLectureTier
  durationSec: number
  bytes: number
  chapters: { title: string; startSec: number }[]
  /** Unit fingerprint at render time; gates fail on drift. */
  sourceHash: string
}

export const BIOLOGY_LECTURE_MANIFEST: BiologyLectureEntry[] = ${JSON.stringify(entries, null, 1)}

export const BIOLOGY_LECTURE_FILES = [
  'short.mp4',
  'short.vtt',
  'short-transcript.md',
  'deep.mp4',
  'deep.vtt',
  'deep-transcript.md',
] as const
export type BiologyLectureFile = (typeof BIOLOGY_LECTURE_FILES)[number]

const CONTENT_TYPES: Record<BiologyLectureFile, string> = {
  'short.mp4': 'video/mp4',
  'deep.mp4': 'video/mp4',
  'short.vtt': 'text/vtt; charset=utf-8',
  'deep.vtt': 'text/vtt; charset=utf-8',
  'short-transcript.md': 'text/markdown; charset=utf-8',
  'deep-transcript.md': 'text/markdown; charset=utf-8',
}

/** Manifest entries for one unit, short tier first. */
export function biologyLecturesFor(
  sectionId: string,
  unitId: string,
): BiologyLectureEntry[] {
  return BIOLOGY_LECTURE_MANIFEST.filter(
    (e) => e.sectionId === sectionId && e.unitId === unitId,
  ).sort((a, b) => (a.tier === b.tier ? 0 : a.tier === 'short' ? -1 : 1))
}

export interface BiologyLectureKey {
  sectionId: string
  unitId: string
  file: BiologyLectureFile
  key: string
  contentType: string
}

/**
 * Validate route params against the whitelist: known file name and
 * a manifest entry for that section/unit/tier (no media, no route).
 */
export function parseBiologyLectureKey(
  sectionId: string,
  unitId: string,
  file: string,
): BiologyLectureKey | null {
  if (!(BIOLOGY_LECTURE_FILES as readonly string[]).includes(file)) return null
  const f = file as BiologyLectureFile
  const tier = f.startsWith('deep') ? 'deep' : 'short'
  const entry = BIOLOGY_LECTURE_MANIFEST.find(
    (e) => e.sectionId === sectionId && e.unitId === unitId && e.tier === tier,
  )
  if (!entry) return null
  return {
    sectionId,
    unitId,
    file: f,
    key: \`biology/\${sectionId}/\${unitId}/\${f}\`,
    contentType: CONTENT_TYPES[f],
  }
}

/** Media-token scope for a unit's lecture directory. */
export function biologyLectureScope(sectionId: string, unitId: string): string {
  return \`biology/\${sectionId}/\${unitId}\`
}

export function biologyLectureFileUrl(
  sectionId: string,
  unitId: string,
  file: BiologyLectureFile,
): string {
  return \`/api/biology-lecture/\${sectionId}/\${unitId}/\${file}\`
}

/** Chapter timestamp m:ss; rounds total seconds first so :60 never renders. */
export function formatBiologyTimestamp(sec: number): string {
  const total = Math.max(0, Math.round(sec))
  const m = Math.floor(total / 60)
  const s = total % 60
  return \`\${m}:\${String(s).padStart(2, '0')}\`
}
`
  writeFileSync(join(repoRoot, 'src/lib/biology/lecture.ts'), lectureTs)
  console.log(
    `biology registry: ${records.length} unit(s)${sample ? ' (sample fixture)' : ''} in ${bySection.size} section file(s) (pin ${pin.version}), ${entries.length} lecture manifest entr${entries.length === 1 ? 'y' : 'ies'} from ${contentDir}`,
  )
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main()
