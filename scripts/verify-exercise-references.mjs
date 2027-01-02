#!/usr/bin/env node
/**
 * Execute every judge exercise's Python and C++ reference solutions
 * against its sample and hidden tests, token-for-token (the judge's
 * whitespace-insensitive comparison).
 *
 * Usage: node scripts/verify-exercise-references.mjs [exerciseId ...]
 * With no arguments, verifies all sections. Requires python3 and g++.
 * Java/Go/JavaScript have no reference solutions in the repo; their
 * spec determinacy is covered by tests/exercises.spec.ts.
 */
import { execFileSync, spawnSync } from 'node:child_process'
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const SECTIONS = [
  ['dsa', 'content/dsa/content.ts', 'src/lib/dsa/exercises-server.ts'],
  [
    'ai-engineering',
    'content/study/ai-engineering/exercises.ts',
    'src/lib/study/ai-engineering/exercises-server.ts',
  ],
  ['gpu', 'src/lib/study/gpu/exercises.ts', 'src/lib/study/gpu/exercises-server.ts'],
  [
    'mobile',
    'content/study/mobile/exercises.ts',
    'src/lib/study/mobile/exercises-server.ts',
  ],
  [
    'distributed-deep',
    'content/study/distributed-deep/exercises.ts',
    'src/lib/study/distributed-deep/exercises-server.ts',
  ],
]

function loadServer(path) {
  const text = readFileSync(join(root, path), 'utf8')
  const start = text.indexOf('= [') + 2
  const json = text.slice(start).replace(/,(\s*\])/, '$1')
  // The array is JSON; parse up to its closing bracket via a decoder
  // trick: wrap and let JSON.parse fail on trailing content, then trim.
  let end = json.length
  for (;;) {
    try {
      return JSON.parse(json.slice(0, end))
    } catch {
      end = json.lastIndexOf(']', end - 1) + 1
      if (end <= 0) throw new Error(`cannot parse ${path}`)
    }
  }
}

/** Read a JS string literal starting at index i (quote char). */
function readStringLiteral(text, i) {
  const quote = text[i]
  let j = i + 1
  while (j < text.length) {
    if (text[j] === '\\') j += 2
    else if (text[j] === quote) break
    else j += 1
  }
  const literal = text.slice(i, j + 1)
  // Repo-local data file; the literal is a plain string.
  return Function(`"use strict"; return (${literal})`)()
}

function loadSamples(path) {
  const text = readFileSync(join(root, path), 'utf8')
  const samples = new Map()
  const idRe = /"?id"?:\s*['"]([^'"]+)['"]/g
  let m
  const positions = []
  while ((m = idRe.exec(text)) !== null) positions.push([m[1], m.index])
  for (let k = 0; k < positions.length; k++) {
    const [id, pos] = positions[k]
    const end = k + 1 < positions.length ? positions[k + 1][1] : text.length
    const block = text.slice(pos, end)
    const si = block.search(/"?sampleInput"?:\s*/)
    const so = block.search(/"?sampleOutput"?:\s*/)
    if (si === -1 || so === -1) continue
    const quoteAt = (from) => {
      const colon = block.indexOf(':', from)
      const q = block.slice(colon).search(/['"]/)
      return colon + q
    }
    samples.set(id, {
      stdin: readStringLiteral(block, quoteAt(si)),
      expectedStdout: readStringLiteral(block, quoteAt(so)),
    })
  }
  return samples
}

const tokens = (s) => s.split(/\s+/).filter(Boolean)
const sameTokens = (a, b) => {
  const ta = tokens(a)
  const tb = tokens(b)
  return ta.length === tb.length && ta.every((t, i) => t === tb[i])
}

const only = new Set(process.argv.slice(2))
const dir = mkdtempSync(join(tmpdir(), 'verify-exercises-'))
let failures = 0
let runs = 0
let slowest = { ms: 0, label: '' }

for (const [section, publicPath, serverPath] of SECTIONS) {
  const samples = loadSamples(publicPath)
  for (const exercise of loadServer(serverPath)) {
    if (only.size && !only.has(exercise.id)) continue
    const tests = [...exercise.tests]
    const sample = samples.get(exercise.id)
    if (!sample) {
      console.error(`FAIL ${section}/${exercise.id}: no sample found in ${publicPath}`)
      failures += 1
      continue
    }
    if (!tests.some((t) => t.stdin === sample.stdin)) tests.unshift(sample)

    const pyPath = join(dir, 'sol.py')
    const cppPath = join(dir, 'sol.cpp')
    const exePath = join(dir, 'sol')
    writeFileSync(pyPath, exercise.referencePython)
    writeFileSync(cppPath, exercise.referenceCpp)
    try {
      execFileSync('g++', ['-O2', '-std=c++17', '-o', exePath, cppPath], {
        stdio: 'pipe',
        timeout: 120_000,
      })
    } catch (e) {
      console.error(`FAIL ${section}/${exercise.id}: C++ reference does not compile`)
      console.error(String(e.stderr ?? e).slice(0, 2000))
      failures += 1
      continue
    }
    for (const [index, test] of tests.entries()) {
      for (const [lang, cmd] of [
        ['python', ['python3', pyPath]],
        ['cpp', [exePath]],
      ]) {
        runs += 1
        const started = Date.now()
        const result = spawnSync(cmd[0], cmd.slice(1), {
          input: test.stdin,
          encoding: 'utf8',
          timeout: 30_000,
          maxBuffer: 64 * 1024 * 1024,
        })
        const ms = Date.now() - started
        if (ms > slowest.ms) {
          slowest = { ms, label: `${section}/${exercise.id} test ${index} ${lang}` }
        }
        if (result.status !== 0 || !sameTokens(result.stdout ?? '', test.expectedStdout)) {
          failures += 1
          console.error(
            `FAIL ${section}/${exercise.id} test ${index} ${lang}: ` +
              `status=${result.status} got=${JSON.stringify((result.stdout ?? '').slice(0, 200))} ` +
              `expected=${JSON.stringify(test.expectedStdout.slice(0, 200))} ` +
              `stderr=${JSON.stringify((result.stderr ?? '').slice(0, 200))}`,
          )
        }
      }
    }
    console.log(`ok ${section}/${exercise.id} (${tests.length} tests incl. sample)`)
  }
}

console.log(
  `${runs} reference runs, ${failures} failures; slowest ${slowest.ms}ms (${slowest.label})`,
)
process.exit(failures ? 1 : 0)
