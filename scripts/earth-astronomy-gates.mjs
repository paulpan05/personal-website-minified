#!/usr/bin/env node
/**
 * Earth/Astronomy content gates. Run before lecture render and before ship:
 *   node scripts/earth-astronomy-gates.mjs [--self-test]
 *   node scripts/earth-astronomy-gates.mjs --lecture-metadata <dir|manifest.json>
 *   node scripts/earth-astronomy-gates.mjs --print-fingerprints
 *
 * Gates (label/body coherence + production-residue absence):
 * - id/slug/title uniqueness; id and slug shapes
 * - canonical sectionId (earth-<letter> / astronomy-<letter>, never the
 *   legacy astro-* authoring form), one sectionTitle per sectionId with
 *   no letter prefix, half matching the sectionId prefix, contiguous
 *   section letters per half (derived, not hard-coded counts)
 * - accelerated plan is prerequisite-closed: no accelerated unit lists
 *   a prerequisite outside the accelerated plan
 * - every diagram has a finished student-facing caption and meaningful
 *   alt text; the internal spec stays compose data and must not be
 *   rendered (component scan: no "Spec:" label, no spec in figcaption)
 * - residue absence across all unit strings: registry/production
 *   wording and review-status disclosure wording must be 0
 * - practice rubric/solution present; numeric checker expected finite
 * - every citation sourceId exists in the sources registry
 * - lecture metadata shape (when provided): chapter titles non-empty,
 *   startSec finite, strictly increasing, first chapter at 0; unit
 *   titles unique so lecture titles derived from units cannot collide
 * - diagram labels: in-figure text is complete finished wording only;
 *   the internal spec never reaches the figure (no spec reference, no
 *   label truncation in DiagramFigure), and every diagram title wraps
 *   losslessly within the figure (swept across all units)
 * - lecture SSR state: no unresolved "Checking for lecture media"
 *   placeholder in any component (honest static fallback instead)
 * - lecture/reading alignment (with --lecture-metadata): each unit's
 *   deployed lecture metadata/manifest fingerprint must match the
 *   current reading source fingerprint; missing metadata or missing
 *   fingerprint fails as alignment-unproven
 *
 * --self-test proves every gate can fail on known-bad fixtures; it must
 * pass before trusting a green run.
 */
import { readdirSync, readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const RESIDUE_PATTERNS = [
  [/\bregistry\b/i, 'registry/production wording'],
  [/diagram-only/i, 'diagram-only production wording'],
  [/\bSpec:/, 'Spec: authoring block'],
  [/cited in unit items/i, 'placeholder source note'],
  [/label the figure/i, 'instruction-voice figure label'],
  [/needs[- ]review/i, 'review-status disclosure wording'],
  [/not[- ]human[- ]reviewed/i, 'review-status disclosure wording'],
  [/ai[- ](drafted|generated|written)/i, 'review-status disclosure wording'],
  [/Schematic (horizontal|vertical) axis/, 'generic placeholder axis label'],
  [/Schematic (trend|layout|sequence)\b/, 'generic placeholder figure label'],
  [/\b(Part|Step) \d+ of \d+\b/, 'anonymous numbered figure part'],
  [/code demonstration above uses different/i, 'false code-demonstration claim'],
]

function walkStrings(value, path, fn) {
  if (typeof value === 'string') fn(value, path)
  else if (Array.isArray(value)) value.forEach((v, i) => walkStrings(v, `${path}[${i}]`, fn))
  else if (value && typeof value === 'object')
    for (const [k, v] of Object.entries(value)) walkStrings(v, `${path}.${k}`, fn)
}

export function earthAstronomyGateErrors(units, sources, lectureMetadataByUnit = {}) {
  const errors = []
  const err = (m) => errors.push(m)
  const sourceIds = new Set(sources.map((s) => s.id))

  const seen = { id: new Map(), slug: new Map(), title: new Map() }
  for (const u of units) {
    for (const key of ['id', 'slug', 'title']) {
      if (seen[key].has(u[key])) err(`duplicate ${key}: ${u[key]} (${seen[key].get(u[key])}, ${u.id})`)
      seen[key].set(u[key], u.id)
    }
    if (!/^(E|AS)\d{2}$/.test(u.id)) err(`${u.id}: id shape`)
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(u.slug)) err(`${u.id}: slug shape ${u.slug}`)
    if (!/^(earth|astronomy)-[a-z]$/.test(u.sectionId))
      err(`${u.id}: non-canonical sectionId ${u.sectionId}`)
    if (u.half !== (u.sectionId.startsWith('earth-') ? 'earth' : 'astronomy'))
      err(`${u.id}: half ${u.half} does not match sectionId ${u.sectionId}`)
    if (/^[A-Z][. ]\s/.test(u.sectionTitle) || /^[A-Z]\s/.test(u.sectionTitle))
      err(`${u.id}: sectionTitle carries a letter prefix: ${u.sectionTitle}`)
    for (const d of u.diagrams ?? []) {
      if (!d.caption?.trim()) err(`${u.id}/${d.id}: missing finished caption`)
      if (!d.alt?.trim() || d.alt.trim().length < 20) err(`${u.id}/${d.id}: alt text too thin`)
      if (!d.spec?.trim()) err(`${u.id}/${d.id}: missing internal spec`)
    }
    if (!u.practice?.rubric?.length) err(`${u.id}: practice rubric missing`)
    if (!u.practice?.solution?.trim()) err(`${u.id}: practice solution missing`)
    if (u.practice?.checker?.type === 'numeric' && !Number.isFinite(u.practice.checker.expected))
      err(`${u.id}: numeric checker expected not finite`)
    walkStrings(u, u.id, (s, path) => {
      for (const [pattern, label] of RESIDUE_PATTERNS)
        if (pattern.test(s)) err(`${path}: ${label} (${pattern})`)
    })
    const walkRefs = (v) => {
      if (Array.isArray(v)) v.forEach(walkRefs)
      else if (v && typeof v === 'object') {
        if (typeof v.sourceId === 'string' && !sourceIds.has(v.sourceId))
          err(`${u.id}: citation sourceId not in registry: ${v.sourceId}`)
        Object.values(v).forEach(walkRefs)
      }
    }
    walkRefs(u)
  }

  // One sectionTitle per sectionId; contiguous letters per half.
  const titleBySection = new Map()
  const lettersByHalf = { earth: new Set(), astronomy: new Set() }
  for (const u of units) {
    if (titleBySection.has(u.sectionId) && titleBySection.get(u.sectionId) !== u.sectionTitle)
      err(`${u.sectionId}: conflicting sectionTitles "${titleBySection.get(u.sectionId)}" vs "${u.sectionTitle}" (${u.id})`)
    titleBySection.set(u.sectionId, u.sectionTitle)
    lettersByHalf[u.half]?.add(u.sectionId.slice(-1))
  }
  for (const [half, letters] of Object.entries(lettersByHalf)) {
    const sorted = [...letters].sort()
    sorted.forEach((letter, i) => {
      if (letter !== String.fromCharCode(97 + i))
        err(`${half}: section letters not contiguous from a: ${sorted.join('')}`)
    })
  }

  // Accelerated plan prerequisite closure.
  const byId = new Map(units.map((u) => [u.id, u]))
  for (const u of units) {
    for (const pre of u.prereqs ?? []) {
      if (!byId.has(pre)) err(`${u.id}: prerequisite ${pre} does not resolve`)
      else if (u.accelerated && !byId.get(pre).accelerated)
        err(`${u.id}: accelerated plan skips prerequisite ${pre}`)
    }
  }

  // Lecture metadata shape vs unit (titles derive from unit titles,
  // whose uniqueness is checked above).
  for (const [unitId, meta] of Object.entries(lectureMetadataByUnit)) {
    if (!byId.has(unitId)) err(`lecture metadata for unknown unit ${unitId}`)
    for (const [tier, t] of Object.entries(meta?.tiers ?? {})) {
      const chapters = t?.chapters ?? []
      chapters.forEach((c, i) => {
        if (!c.title?.trim()) err(`${unitId}/${tier}: chapter ${i} title empty`)
        if (!Number.isFinite(c.startSec)) err(`${unitId}/${tier}: chapter ${i} startSec not finite`)
        if (i === 0 && c.startSec !== 0) err(`${unitId}/${tier}: first chapter must start at 0`)
        if (i > 0 && !(c.startSec > chapters[i - 1].startSec))
          err(`${unitId}/${tier}: chapter startSec not strictly increasing at ${i}`)
      })
    }
  }
  return errors
}

export function componentGateErrors(componentSources) {
  const errors = []
  for (const [name, src] of Object.entries(componentSources)) {
    if (src.includes('Spec:')) errors.push(`${name}: renders a Spec: authoring block`)
    const caption = src.match(/<figcaption>[\s\S]*?<\/figcaption>/)?.[0] ?? ''
    if (caption.includes('.spec')) errors.push(`${name}: figcaption renders internal spec`)
    if (name === 'DiagramFigure.tsx') {
      if (/Schematic (horizontal|vertical) axis|Schematic (trend|layout|sequence)|Part \$\{|Step \$\{/.test(src))
        errors.push(`${name}: generic placeholder diagram label (author figure-specific labels in unit data)`)
      if (/\.spec\b/.test(src))
        errors.push(`${name}: figure renders internal spec text (truncated label fragments)`)
      if (/\btrunc\b|\.slice\(0,/.test(src))
        errors.push(`${name}: figure truncates label text instead of wrapping complete wording`)
    }
    if (/Checking for lecture/.test(src))
      errors.push(`${name}: unresolved lecture checking placeholder in server-rendered state`)
  }
  return errors
}


// ---------------------------------------------------------------------------
// Diagram label gate: in-figure text must be complete finished wording.
// The internal spec is compose data and must never reach the figure, not
// even as truncated label fragments; the title wraps in full.
// ---------------------------------------------------------------------------
export const DIAGRAM_TITLE_WRAP = 46
export const DIAGRAM_TITLE_MAX_LINES = 3

export function wrapComplete(text, perLine = DIAGRAM_TITLE_WRAP) {
  const lines = []
  let line = ''
  for (const word of String(text).split(/\s+/).filter(Boolean)) {
    if (line && (line + ' ' + word).length > perLine) {
      lines.push(line)
      line = word
    } else {
      line = line ? line + ' ' + word : word
    }
  }
  if (line) lines.push(line)
  return lines
}

const GENERIC_LABEL = /Schematic (horizontal|vertical) axis|Schematic (trend|layout|sequence)\b|\b(Part|Step) \d+ of \d+\b|see caption|full description in the caption/i

export function diagramLabelErrors(units) {
  const errors = []
  for (const u of units) {
    for (const d of u.diagrams ?? []) {
      const labels = d.labels ?? {}
      const hasAxes = Boolean(labels.x?.trim() && labels.y?.trim())
      const parts = labels.parts ?? []
      if (!hasAxes && parts.length < 2)
        errors.push(`${u.id}/${d.id}: diagram labels missing (need figure-specific x/y axes or named parts)`)
      if (hasAxes && labels.x.trim().toLowerCase() === labels.y.trim().toLowerCase())
        errors.push(`${u.id}/${d.id}: diagram x and y labels identical: ${labels.x}`)
      if (parts.length > 8)
        errors.push(`${u.id}/${d.id}: diagram has ${parts.length} labelled parts (max 8 fit the figure)`)
      if (new Set(parts.map((s) => s.trim().toLowerCase())).size !== parts.length)
        errors.push(`${u.id}/${d.id}: diagram part labels not distinct`)
      for (const [field, value] of [['x', labels.x], ['y', labels.y], ['series', labels.series],
                                    ...parts.map((s, i) => [`parts[${i}]`, s])]) {
        if (!value) continue
        if (GENERIC_LABEL.test(value))
          errors.push(`${u.id}/${d.id}: generic placeholder diagram label ${field}: ${value}`)
        if (value.length > 140)
          errors.push(`${u.id}/${d.id}: diagram label ${field} too long to wrap in figure: ${value}`)
      }
      const lines = wrapComplete(d.title ?? '')
      if (lines.join(' ') !== (d.title ?? '').split(/\s+/).filter(Boolean).join(' '))
        errors.push(`${u.id}/${d.id}: diagram title does not wrap losslessly: ${d.title}`)
      if (lines.length > DIAGRAM_TITLE_MAX_LINES)
        errors.push(
          `${u.id}/${d.id}: diagram title needs ${lines.length} lines at ${DIAGRAM_TITLE_WRAP} chars (max ${DIAGRAM_TITLE_MAX_LINES}); shorten it instead of truncating: ${d.title}`,
        )
    }
  }
  return errors
}

// ---------------------------------------------------------------------------
// Lecture/reading fingerprint alignment.
//
// A lecture tier is aligned only if the fingerprint stamped into its
// deployed metadata/manifest equals the fingerprint of the current
// reading source unit. The fingerprint is the one the lecture
// generator already stamps into lecture scripts:
//   sha256(json.dumps(unit, sort_keys=True))   [Python canonical JSON]
// Replicated exactly here (sorted keys, ", " / ": " separators,
// ensure_ascii escaping, Python int/float lexeme distinction and float
// repr) by canonicalising the raw unit JSON text, so a JS gate result
// matches the Python generator byte for byte.
//
// Runnable against deployed R2 metadata:
//   node scripts/earth-astronomy-gates.mjs --lecture-metadata <path>
// where <path> is either a directory holding <UNIT>/metadata.json
// (and/or <UNIT>/scripts/{short,deep}.json), or a manifest JSON file:
// a map unitId -> metadata object / fingerprint string, optionally
// nested under "units" or "metadataByUnit". Metadata may carry the
// fingerprint as sourceFingerprint at top level or per tier
// (tiers.short.sourceFingerprint). A unit with no metadata, or
// metadata with no fingerprint, is misalignment-unproven and fails:
// deployed lectures must stamp the fingerprint (recompose owns
// regeneration; --print-fingerprints emits the map to stamp).
// ---------------------------------------------------------------------------
import { createHash } from 'node:crypto'
import { existsSync, statSync } from 'node:fs'

function pythonFloatRepr(value) {
  if (value === 0) return Object.is(value, -0) ? '-0.0' : '0.0'
  const sign = value < 0 ? '-' : ''
  const abs = Math.abs(value)
  // Shortest round-trip digits, Python repr style.
  let digits = ''
  let exp = 0
  for (let prec = 1; prec <= 17; prec++) {
    const s = abs.toExponential(prec - 1)
    if (Number(s) === abs) {
      const [mant, e] = s.split('e')
      digits = mant.replace('.', '').replace(/0+$/, '') || '0'
      exp = Number(e)
      break
    }
  }
  if (!digits) {
    const s = abs.toExponential(16)
    const [mant, e] = s.split('e')
    digits = mant.replace('.', '').replace(/0+$/, '') || '0'
    exp = Number(e)
  }
  if (exp < -4 || exp >= 16) {
    const mant = digits.length > 1 ? `${digits[0]}.${digits.slice(1)}` : digits
    const eSign = exp < 0 ? '-' : '+'
    return `${sign}${mant}e${eSign}${String(Math.abs(exp)).padStart(2, '0')}`
  }
  if (exp >= digits.length - 1) return `${sign}${digits}${'0'.repeat(exp - digits.length + 1)}.0`
  if (exp >= 0) return `${sign}${digits.slice(0, exp + 1)}.${digits.slice(exp + 1)}`
  return `${sign}0.${'0'.repeat(-exp - 1)}${digits}`
}

function pythonJsonString(value) {
  let out = '"'
  for (const ch of value) {
    const code = ch.codePointAt(0)
    if (ch === '"') out += '\\"'
    else if (ch === '\\') out += '\\\\'
    else if (ch === '\n') out += '\\n'
    else if (ch === '\r') out += '\\r'
    else if (ch === '\t') out += '\\t'
    else if (ch === '\b') out += '\\b'
    else if (ch === '\f') out += '\\f'
    else if (code < 0x20 || code >= 0x7f) {
      if (code > 0xffff) {
        const v = code - 0x10000
        out += `\\u${(0xd800 + (v >> 10)).toString(16).padStart(4, '0')}\\u${(0xdc00 + (v & 0x3ff)).toString(16).padStart(4, '0')}`
      } else out += `\\u${code.toString(16).padStart(4, '0')}`
    } else out += ch
  }
  return out + '"'
}

/** Parse JSON text preserving int/float lexeme distinction. */
function parseJsonPreservingNumbers(text) {
  let i = 0
  const fail = () => { throw new Error(`invalid JSON at offset ${i}`) }
  const ws = () => { while (i < text.length && ' \t\n\r'.includes(text[i])) i++ }
  function value() {
    ws()
    const c = text[i]
    if (c === '{') {
      i++; const obj = {}; ws()
      if (text[i] === '}') { i++; return obj }
      for (;;) {
        ws(); const key = value()
        if (typeof key !== 'string') fail()
        ws(); if (text[i] !== ':') fail(); i++
        obj[key] = value(); ws()
        if (text[i] === ',') { i++; continue }
        if (text[i] === '}') { i++; return obj }
        fail()
      }
    }
    if (c === '[') {
      i++; const arr = []; ws()
      if (text[i] === ']') { i++; return arr }
      for (;;) {
        arr.push(value()); ws()
        if (text[i] === ',') { i++; continue }
        if (text[i] === ']') { i++; return arr }
        fail()
      }
    }
    if (c === '"') {
      let j = i + 1
      while (j < text.length && text[j] !== '"') { if (text[j] === '\\') j++; j++ }
      const raw = text.slice(i, j + 1); i = j + 1
      return JSON.parse(raw)
    }
    const num = /^-?\d+(\.\d+)?([eE][-+]?\d+)?/.exec(text.slice(i))
    if (num) {
      i += num[0].length
      return { __pyNumber: num[0], __pyFloat: Boolean(num[1] || num[2]) }
    }
    if (text.startsWith('true', i)) { i += 4; return true }
    if (text.startsWith('false', i)) { i += 5; return false }
    if (text.startsWith('null', i)) { i += 4; return null }
    fail()
  }
  const result = value(); ws()
  if (i !== text.length) fail()
  return result
}

function canonicalPythonJson(value) {
  if (value === null) return 'null'
  if (value === true) return 'true'
  if (value === false) return 'false'
  if (typeof value === 'string') return pythonJsonString(value)
  if (Array.isArray(value)) return `[${value.map(canonicalPythonJson).join(', ')}]`
  if (value && typeof value === 'object') {
    if ('__pyNumber' in value)
      return value.__pyFloat ? pythonFloatRepr(Number(value.__pyNumber)) : String(BigInt(value.__pyNumber))
    const keys = Object.keys(value).sort()
    return `{${keys.map((k) => `${pythonJsonString(k)}: ${canonicalPythonJson(value[k])}`).join(', ')}}`
  }
  throw new Error(`cannot canonicalise ${typeof value}`)
}

/** Fingerprint of a unit's raw JSON text, matching the lecture generator. */
export function unitSourceFingerprint(unitJsonText) {
  const canonical = canonicalPythonJson(parseJsonPreservingNumbers(unitJsonText))
  return createHash('sha256').update(canonical, 'utf8').digest('hex')
}

function metadataFingerprints(meta) {
  if (typeof meta === 'string') return [meta]
  if (!meta || typeof meta !== 'object') return []
  const out = []
  if (typeof meta.sourceFingerprint === 'string') out.push(meta.sourceFingerprint)
  for (const tier of Object.values(meta.tiers ?? {}))
    if (tier && typeof tier === 'object' && typeof tier.sourceFingerprint === 'string')
      out.push(tier.sourceFingerprint)
  return out
}

/**
 * fingerprintByUnit: Map unitId -> fingerprint of current reading source.
 * metadataByUnit: object unitId -> deployed metadata / fingerprint.
 * Every reading unit must have deployed metadata whose stamped
 * fingerprint(s) all match the reading source.
 */
export function lectureAlignmentErrors(fingerprintByUnit, metadataByUnit) {
  const errors = []
  for (const [unitId, expected] of fingerprintByUnit) {
    if (!(unitId in metadataByUnit)) {
      errors.push(`lecture alignment: ${unitId} has no deployed lecture metadata (alignment unproven)`)
      continue
    }
    const stamped = metadataFingerprints(metadataByUnit[unitId])
    if (stamped.length === 0) {
      errors.push(`lecture alignment: ${unitId} deployed metadata carries no sourceFingerprint (alignment unproven; stamp it at recompose)`)
      continue
    }
    for (const fp of stamped)
      if (fp !== expected)
        errors.push(`lecture alignment: ${unitId} lecture rendered from stale source (stamped ${fp.slice(0, 12)}… != reading ${expected.slice(0, 12)}…)`)
  }
  for (const unitId of Object.keys(metadataByUnit))
    if (!fingerprintByUnit.has(unitId))
      errors.push(`lecture alignment: deployed metadata for unknown unit ${unitId}`)
  return errors
}

export function loadLectureMetadata(path) {
  if (statSync(path).isDirectory()) {
    const byUnit = {}
    for (const entry of readdirSync(path, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue
      const unitId = entry.name
      const metaPath = join(path, unitId, 'metadata.json')
      if (existsSync(metaPath)) {
        // Deployed metadata is authoritative: a local script stamp
        // must not mask an unstamped deployed sidecar.
        byUnit[unitId] = JSON.parse(readFileSync(metaPath, 'utf8'))
        continue
      }
      for (const tier of ['short', 'deep']) {
        const scriptPath = join(path, unitId, 'scripts', `${tier}.json`)
        if (existsSync(scriptPath)) {
          const script = JSON.parse(readFileSync(scriptPath, 'utf8'))
          if (typeof script.sourceFingerprint === 'string') {
            byUnit[unitId] ??= { tiers: {} }
            byUnit[unitId].tiers ??= {}
            byUnit[unitId].tiers[tier] = {
              ...(byUnit[unitId].tiers[tier] ?? {}),
              sourceFingerprint: script.sourceFingerprint,
            }
          }
        }
      }
    }
    return byUnit
  }
  const manifest = JSON.parse(readFileSync(path, 'utf8'))
  return manifest.units ?? manifest.metadataByUnit ?? manifest
}

function loadContent(repoRoot) {
  const unitsDir = join(repoRoot, 'src/lib/earth-astronomy/units')
  const unitFiles = readdirSync(unitsDir).filter((f) => f.endsWith('.json')).sort()
  const unitTexts = new Map(
    unitFiles.map((f) => [f.replace(/\.json$/, ''), readFileSync(join(unitsDir, f), 'utf8')]),
  )
  const units = [...unitTexts.values()].map((t) => JSON.parse(t))
  const sources = JSON.parse(
    readFileSync(join(repoRoot, 'src/lib/earth-astronomy/sources.json'), 'utf8'),
  )
  const compDir = join(repoRoot, 'src/components/EarthAstronomy')
  const components = {}
  for (const f of readdirSync(compDir).filter((f) => f.endsWith('.tsx')))
    components[f] = readFileSync(join(compDir, f), 'utf8')
  return { units, sources, components, unitTexts }
}

function selfTest() {
  const base = {
    id: 'E01', slug: 'sample-unit', title: 'Sample', half: 'earth',
    sectionId: 'earth-a', sectionTitle: 'Foundations', prereqs: [], accelerated: true,
    diagrams: [{ id: 'd1', title: 'Fig', kind: 'plot', spec: 'x a; y b', caption: 'Finished caption.', alt: 'Schematic plot figure — Fig: takeaway sentence here.', labels: { x: 'Orbital distance (AU)', y: 'Heat flux (W/m²)', series: 'Io and Europa' } }],
    practice: { rubric: ['step'], solution: 'worked', checker: { type: 'numeric', expected: 1 } },
    sources: [{ sourceId: 's1', note: 'note' }],
  }
  const sources = [{ id: 's1' }]
  const clone = () => JSON.parse(JSON.stringify(base))
  const cases = [
    ['clean fixture passes', [clone()], {}, 0],
    ['legacy astro- sectionId fires', [Object.assign(clone(), { sectionId: 'astro-d', half: 'astronomy' })], {}, 1],
    ['duplicate slug fires', [clone(), Object.assign(clone(), { id: 'E02', title: 'Other' })], {}, 1],
    ['residue wording fires', [Object.assign(clone(), { codeNaReason: 'Registry marks this diagram-only (D).' })], {}, 1],
    ['missing caption fires', [(() => { const u = clone(); delete u.diagrams[0].caption; return u })()], {}, 1],
    ['accelerated prereq skip fires', [clone(), Object.assign(clone(), { id: 'E02', slug: 'b', title: 'B', accelerated: false, prereqs: [] }), Object.assign(clone(), { id: 'E03', slug: 'c', title: 'C', prereqs: ['E02'] })], {}, 1],
    ['bad lecture chapters fire', [clone()], { E01: { tiers: { short: { chapters: [{ title: 'Intro', startSec: 5 }] } } } }, 1],
    ['unknown citation fires', [Object.assign(clone(), { sources: [{ sourceId: 'nope', note: 'x' }] })], {}, 1],
  ]
  let failed = 0
  for (const [name, units, meta, minErrors] of cases) {
    const errors = earthAstronomyGateErrors(units, sources, meta)
    const ok = minErrors === 0 ? errors.length === 0 : errors.length >= minErrors
    if (!ok) { failed++; console.error(`self-test FAIL: ${name}: ${errors.join('; ') || 'no errors'}`) }
  }
  const compBad = componentGateErrors({ 'X.tsx': '<figcaption>Spec: {d.spec}</figcaption>' })
  if (compBad.length < 2) { failed++; console.error('self-test FAIL: component spec render') }
  const extra = []
  const expect = (name, errors, min) => extra.push([name, errors, min])
  expect('diagram spec-label truncation fires',
    componentGateErrors({ 'DiagramFigure.tsx': 'const labels = diagram.spec.split(/[;,]/).map((f) => trunc(f, 26))' }), 2)
  expect('lecture checking placeholder fires',
    componentGateErrors({ 'LecturePlayer.tsx': '<p>Checking for lecture media…</p>' }), 1)
  expect('overlong diagram title fires',
    diagramLabelErrors([{ id: 'E01', diagrams: [{ id: 'd1', title: 'word '.repeat(40).trim(), labels: { x: 'Distance (km)', y: 'Speed (km/s)' } }] }]), 1)
  expect('generic placeholder axis label fires',
    diagramLabelErrors([{ id: 'E01', diagrams: [{ id: 'd1', title: 'Fig', labels: { x: 'Schematic horizontal axis — see caption', y: 'Heat flux (W/m²)' } }] }]), 1)
  expect('anonymous part label fires',
    diagramLabelErrors([{ id: 'E01', diagrams: [{ id: 'd1', title: 'Fig', labels: { parts: ['Part 1 of 4', 'Ocean layer'] } }] }]), 1)
  expect('missing diagram labels fire',
    diagramLabelErrors([{ id: 'E01', diagrams: [{ id: 'd1', title: 'Fig' }] }]), 1)
  expect('figure-specific labels pass',
    diagramLabelErrors([{ id: 'E01', diagrams: [{ id: 'd1', title: 'Fig', labels: { parts: ['0 Ma stage', '50 Ma stage', '100 Ma stage'] } }] }]), 0)
  expect('generic label in component fires',
    componentGateErrors({ 'DiagramFigure.tsx': '<text>Schematic horizontal axis — see caption</text>' }), 1)
  expect('diagram title wrap is lossless',
    diagramLabelErrors([{ id: 'E01', diagrams: [{ id: 'd1', title: 'Euler pole velocity field (schematic plate, computed values)', labels: { x: 'Angular distance from pole (degrees)', y: 'Surface speed (mm/yr)' } }] }]), 0)
  // Lecture/reading alignment: aligned passes, stale/missing fail.
  const unitText = JSON.stringify({ id: 'E01', title: 'Sample', hours: 3.0, ratio: 2.5e-5 })
  const fp = unitSourceFingerprint(unitText)
  const fpByUnit = new Map([['E01', fp]])
  expect('lecture alignment aligned passes',
    lectureAlignmentErrors(fpByUnit, { E01: { tiers: { short: { sourceFingerprint: fp } } } }), 0)
  expect('lecture alignment stale fingerprint fires',
    lectureAlignmentErrors(fpByUnit, { E01: { sourceFingerprint: '0'.repeat(64) } }), 1)
  expect('lecture alignment missing fingerprint fires',
    lectureAlignmentErrors(fpByUnit, { E01: { tiers: { short: { durationSec: 60, chapters: [] } } } }), 1)
  expect('lecture alignment missing metadata fires',
    lectureAlignmentErrors(fpByUnit, {}), 1)
  expect('lecture alignment edited reading fires against old stamp',
    lectureAlignmentErrors(new Map([['E01', unitSourceFingerprint(unitText.replace('Sample', 'Corrected'))]]),
      { E01: { sourceFingerprint: fp } }), 1)
  for (const [name, errors, min] of extra) {
    const ok = min === 0 ? errors.length === 0 : errors.length >= min
    if (!ok) { failed++; console.error(`self-test FAIL: ${name}: ${errors.join('; ') || 'no errors'}`) }
  }
  if (failed) process.exit(1)
  console.log(`earth-astronomy gates self-test: ${cases.length + 1 + extra.length} cases pass`)
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href
if (isMain) {
  if (process.argv.includes('--self-test')) selfTest()
  const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
  const { units, sources, components, unitTexts } = loadContent(repoRoot)
  const fingerprintByUnit = new Map(
    [...unitTexts].map(([unitId, text]) => [unitId, unitSourceFingerprint(text)]),
  )
  if (process.argv.includes('--print-fingerprints')) {
    console.log(JSON.stringify(Object.fromEntries(fingerprintByUnit), null, 1))
    process.exit(0)
  }
  const metaArg = process.argv.indexOf('--lecture-metadata')
  const errors = [
    ...earthAstronomyGateErrors(units, sources),
    ...componentGateErrors(components),
    ...diagramLabelErrors(units),
    ...(metaArg >= 0
      ? lectureAlignmentErrors(fingerprintByUnit, loadLectureMetadata(resolve(process.argv[metaArg + 1])))
      : []),
  ]
  if (errors.length) {
    console.error(`earth-astronomy gates: ${errors.length} error(s)`)
    for (const e of errors.slice(0, 50)) console.error(`  ${e}`)
    process.exit(1)
  }
  const accelerated = units.filter((u) => u.accelerated)
  console.log(
    `earth-astronomy gates: pass (${units.length} units, ${sources.length} sources, ` +
    `${units.reduce((n, u) => n + u.diagrams.length, 0)} diagrams, ` +
    `accelerated ${accelerated.length} units / ${accelerated.reduce((n, u) => n + u.hours, 0)}h` +
    `${metaArg >= 0 ? ', lecture alignment checked' : ''})`,
  )
}
