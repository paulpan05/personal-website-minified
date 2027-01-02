/**
 * Shared helpers for externalized surface content (Physics #206 /
 * Biology #215 pattern, generalized): section corpora ship as
 * static assets under public/<surface>-content/, loaded
 * server-side via src/lib/content-store.ts, never imported into
 * the Worker bundle. Generators use pinFor() to emit the
 * ContentPin committed with the metadata registry; gates use
 * verifyPin() so pin, files, and counts cannot drift apart.
 */
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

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

export const sha256 = (body) => createHash('sha256').update(body).digest('hex')

/**
 * Build a ContentPin from emitted section files.
 * files: [{ key, body, units }] — key is the section/object id
 * (file is `<key>.json` under public/<surface>-content/).
 * counts: { units, cards, quiz } derived by the generator.
 */
export function pinFor(surface, files, counts) {
  const sections = {}
  for (const file of [...files].sort((a, b) => a.key.localeCompare(b.key))) {
    sections[file.key] = {
      sha256: sha256(file.body),
      bytes: Buffer.byteLength(file.body),
      units: file.units,
    }
  }
  return {
    surface,
    version: sha256(canonicalJson(sections)).slice(0, 16),
    counts: { sections: files.length, ...counts },
    sections,
  }
}

/**
 * Gate: pin hashes/bytes/unit counts agree with the files on
 * disk, no extra/missing files, raw-corpus 404 wiring present
 * (wrangler run_worker_first + middleware matcher + route), and
 * no payload-sized file remains under src/lib/<srcDir>.
 * Returns error strings (empty = pass).
 */
export function verifyPin(repo, pin, { srcDir = pin.surface } = {}) {
  const errors = []
  const dir = join(repo, 'public', `${pin.surface}-content`)
  if (!existsSync(dir)) return [`${pin.surface}: public/${pin.surface}-content missing`]
  const onDisk = readdirSync(dir).filter((f) => f.endsWith('.json')).sort()
  const pinned = Object.keys(pin.sections).map((k) => `${k}.json`).sort()
  if (JSON.stringify(onDisk) !== JSON.stringify(pinned)) {
    errors.push(
      `${pin.surface}: files on disk ${JSON.stringify(onDisk)} != pin ${JSON.stringify(pinned)}`,
    )
  }
  for (const [key, entry] of Object.entries(pin.sections)) {
    const path = join(dir, `${key}.json`)
    if (!existsSync(path)) continue
    const body = readFileSync(path, 'utf8')
    if (sha256(body) !== entry.sha256) errors.push(`${pin.surface}/${key}: sha256 drift`)
    if (Buffer.byteLength(body) !== entry.bytes) errors.push(`${pin.surface}/${key}: bytes drift`)
  }
  const version = sha256(canonicalJson(pin.sections)).slice(0, 16)
  if (version !== pin.version) errors.push(`${pin.surface}: pin version drift`)
  if (pin.counts.sections !== Object.keys(pin.sections).length) {
    errors.push(`${pin.surface}: pin section count drift`)
  }
  const unitSum = Object.values(pin.sections).reduce((n, s) => n + s.units, 0)
  if (unitSum !== pin.counts.units) {
    errors.push(`${pin.surface}: pin units ${pin.counts.units} != section sum ${unitSum}`)
  }
  // Raw corpus must never be served publicly.
  const wrangler = readFileSync(join(repo, 'wrangler.jsonc'), 'utf8')
  if (!wrangler.includes(`"/${pin.surface}-content/*"`)) {
    errors.push(`${pin.surface}: wrangler run_worker_first missing`)
  }
  const middleware = readFileSync(join(repo, 'src/middleware.ts'), 'utf8')
  if (!middleware.includes(`'/${pin.surface}-content/:path*'`)) {
    errors.push(`${pin.surface}: middleware matcher missing`)
  }
  if (!existsSync(join(repo, 'src/app', `${pin.surface}-content`, '[...path]', 'route.ts'))) {
    errors.push(`${pin.surface}: 404 route missing`)
  }
  // Absence gate: no content payload left bundled under src/lib.
  const src = join(repo, 'src/lib', srcDir)
  if (existsSync(src)) {
    const walk = (d) =>
      readdirSync(d, { withFileTypes: true }).flatMap((e) =>
        e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)],
      )
    for (const file of walk(src)) {
      const bytes = statSync(file).size
      if (bytes > 256 * 1024) {
        errors.push(`${pin.surface}: bundled payload remains ${file} (${bytes} bytes)`)
      }
    }
  }
  return errors
}

/** Read every pinned section file: [{ key, data }] in pin order. */
export function readPinned(repo, pin) {
  return Object.keys(pin.sections).map((key) => ({
    key,
    data: JSON.parse(
      readFileSync(join(repo, 'public', `${pin.surface}-content`, `${key}.json`), 'utf8'),
    ),
  }))
}
