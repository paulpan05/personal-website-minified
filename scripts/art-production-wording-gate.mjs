#!/usr/bin/env node
/**
 * Production-wording gate for reader-facing Art source.
 *
 * Build notes authored alongside the content ("CC0/PD candidate
 * only; verify per-image rights record before use", "spec
 * partial", "not in pool", diagram briefs, internal synthesis
 * justifications, transcript voice/word-count headers) must never
 * reach a reader. Data-derived copy is cleaned by readerText()
 * (src/components/Art/readerText.ts, mirrored in
 * scripts/import-art-content.mjs); this gate bans the phrases
 * themselves from reader-facing Art source copy so they cannot be
 * reintroduced as literal strings, and bans rendering the internal
 * data fields that carry them.
 *
 * Usage:
 *   node scripts/art-production-wording-gate.mjs
 *       Scan src/components/Art and src/app/art (comments stripped;
 *       readerText.ts is allowlisted because it holds the pattern
 *       definitions and no reader copy).
 *   node scripts/art-production-wording-gate.mjs <path> [...]
 *       Scan the given files/directories instead.
 *   node scripts/art-production-wording-gate.mjs --self-test
 *       Prove the gate fails on the known-bad fixture in
 *       tests/fixtures/art-production-wording/ and passes clean
 *       copy.
 *
 * Exit 1 with file:line hits on any banned phrase.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, dirname, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '..')

/** Banned in reader-facing Art source copy (outside comments). */
export const BANNED = [
  [/diagram brief/i, 'diagram brief toggle/spec rendered to readers'],
  [/\bcandidate only\b/i, 'candidate-only build note'],
  [/\bCC0\/PD candidate\b/i, 'CC0/PD candidate build note'],
  [/\bright-checked candidate\b|\brights-checked candidate\b/i, 'rights-checked candidate build note'],
  [/\bverify per[- ]/i, 'verify-per-item build instruction'],
  [/\bverify (?:license|licence)\b/i, 'verify-licence build instruction'],
  [/\bat build\b/i, 'at-build build instruction'],
  [/\bproduction defect\b/i, 'production-defect build note'],
  [/\bspec partial\b/i, 'spec-partial build note'],
  [/\bnot in pool\b/i, 'not-in-pool build note'],
  [/\bhost only if\b/i, 'hosting-condition build instruction'],
  [/\bdescribe and link\b|\bdescribe-and-link\b/i, 'describe-and-link production instruction as reader copy'],
  [/\bprotocol screen\b/i, 'protocol-screen production wording as reader copy'],
  [/\bsynthesis\s*:/i, 'internal synthesis note as reader copy'],
  [/synthesis=\{/i, 'synthesis justification passed for rendering'],
  [/\.(?:rightsNote|auditNotes|sourceGap|substitution)\b/i, 'internal data field rendered to readers'],
  [/\bnot yet uploaded\b/i, 'upload-state build note as reader copy'],
  [/\bavocado(?:_v\d+)?\b/i, 'transcript voice identifier'],
  [/\bword ?count\b/i, 'transcript word-count header'],
  [/\b\d{3,}\s+(?:hosted images|image studies|diagrams|visuals)\b/i, 'hardcoded figure count (derive at render)'],
]

const ALLOWLIST = new Set(['src/components/Art/readerText.ts'])

/** Strip block comments and full-line comments; keep line numbers. */
function stripComments(source) {
  const noBlock = source.replace(/\/\*[\s\S]*?\*\//g, (match) =>
    match.replace(/[^\n]/g, ' '),
  )
  return noBlock
    .split('\n')
    .map((line) => (/^\s*\/\//.test(line) ? '' : line))
    .join('\n')
}

export function scanText(text, label) {
  const hits = []
  const lines = stripComments(text).split('\n')
  lines.forEach((line, i) => {
    for (const [pattern, why] of BANNED) {
      const match = line.match(pattern)
      if (match) {
        hits.push(`${label}:${i + 1}: "${match[0]}" — ${why}`)
      }
    }
  })
  return hits
}

function collectFiles(path) {
  const stat = statSync(path)
  if (stat.isFile()) return [path]
  return readdirSync(path, { withFileTypes: true }).flatMap((entry) => {
    const child = join(path, entry.name)
    if (entry.isDirectory()) return collectFiles(child)
    return /\.(?:ts|tsx|mts|mjs|js|jsx|md)$/.test(entry.name)
      ? [child]
      : []
  })
}

function scanPaths(paths) {
  const hits = []
  for (const path of paths) {
    for (const file of collectFiles(path)) {
      const rel = relative(repoRoot, file)
      if (ALLOWLIST.has(rel)) continue
      hits.push(...scanText(readFileSync(file, 'utf8'), rel))
    }
  }
  return hits
}

const args = process.argv.slice(2)
if (args.includes('--self-test')) {
  const fixture = join(
    repoRoot,
    'tests/fixtures/art-production-wording/known-bad.tsx',
  )
  const badHits = scanPaths([fixture])
  const cleanHits = scanText(
    '<p>119 hosted images are described with credit lines.</p>\n' +
      '<p>Text-only image studies show no image.</p>',
    '(clean sample)',
  )
  // The clean sample's hardcoded count must trip the count rule;
  // use a derived-count sample for the pass case instead.
  const derivedHits = scanText(
    '<p>{hosted} hosted images with credit lines.</p>',
    '(derived sample)',
  )
  const ok =
    badHits.length >= 10 && cleanHits.length === 1 && derivedHits.length === 0
  console.log(
    `self-test: known-bad fixture hits=${badHits.length} ` +
      `(want >=10), hardcoded-count hits=${cleanHits.length} (want 1), ` +
      `derived-count hits=${derivedHits.length} (want 0)`,
  )
  if (!ok) {
    console.error('art-production-wording gate self-test FAILED')
    process.exit(1)
  }
  console.log('art-production-wording gate self-test ok')
} else {
  const paths =
    args.length > 0
      ? args.map((a) => join(repoRoot, a))
      : [
          join(repoRoot, 'src/components/Art'),
          join(repoRoot, 'src/app/art'),
        ]
  const hits = scanPaths(paths)
  if (hits.length > 0) {
    console.error(
      `art-production-wording gate: ${hits.length} banned phrase(s) ` +
        'in reader-facing Art source:',
    )
    for (const hit of hits) console.error(`  ${hit}`)
    process.exit(1)
  }
  console.log(
    'art-production-wording gate ok: no production wording in ' +
      'reader-facing Art source',
  )
}
