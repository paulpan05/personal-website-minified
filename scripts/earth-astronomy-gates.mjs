#!/usr/bin/env node
/**
 * Earth/Astronomy content gates. Run before lecture render and before ship:
 *   node scripts/earth-astronomy-gates.mjs [--self-test]
 *   node scripts/earth-astronomy-gates.mjs --lecture-metadata <dir|manifest.json>
 *   node scripts/earth-astronomy-gates.mjs --print-fingerprints
 *   npm run earth-astronomy:gates
 *
 * The corpus ships as static assets in
 * public/earth-astronomy-content/ loaded server-side via the
 * ASSETS binding (src/lib/content-store.ts), never imported —
 * bundling it broke the 65,536 KiB Worker upload limit
 * (Physics #206 / Biology #215 pattern). The externalized-
 * content pin in src/lib/earth-astronomy/meta.ts must describe
 * exactly those files (sha256/bytes/counts); every unit sits
 * in its normalized section file; no bundled content may creep
 * back into src/lib/earth-astronomy; disclosure wording absent.
 *
 * Gates (label/body coherence + production-residue absence):
 * - id/slug/title uniqueness; id and slug shapes
 * - canonical sectionId (earth-<letter> / astronomy-<letter>, never the
 *   legacy astro-* authoring form), one sectionTitle per sectionId with
 *   no letter prefix, half matching the sectionId prefix, contiguous
 *   section letters per half (derived, not hard-coded counts)
 * - accelerated plan is prerequisite-closed: no accelerated unit lists
 *   a prerequisite outside the accelerated plan
 * - prerequisites precede the unit in registry order (Earth units then
 *   Astronomy units, each numeric): the hub advertises every unit in
 *   order, so a later prerequisite is unreachable on either plan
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
 * - citation chronology: a dated claim (dated-fact year/as-of, or a
 *   year stated in a cited bullet/card/quiz) later than every cited
 *   source's publication year fires, as does a post-assessment claim
 *   cited only to that assessment, and a historical cutoff ("stated
 *   as of YYYY") supported by a source released after the cutoff.
 *   Future projection years and living-archive sources (no year in
 *   the citation) are exempt: a projection is assessed, not observed.
 * - editorial residue: imperative editorial instructions in student
 *   text fire ("refresh against later surveys", "must be dated when
 *   quoted", "should not be quoted as current"), as do bare-
 *   imperative items under the rendered "You can say" / "Be careful
 *   not to claim" headings, which invert into instructions to do the
 *   wrong thing or read as learning objectives, not statements.
 * - cross-unit references: "previous/next unit" topic references and
 *   explicit unit-id references must match the registry neighbour /
 *   named unit's topic; a topic matching a different unit's title
 *   while matching the referenced unit not at all fires.
 * - residue class: doubled words ("hand hand"), authoring-note
 *   fragments ("given these given", "stated without", "provenance
 *   as in E74", "supports post-2015", "postdating the"), template
 *   metadata in rendered text ("quantitative work here is",
 *   "computation is not the method", "diagrams carry"), and bare
 *   fragment quiz options ("Garnet-omphacite pack") fire. Spelled
 *   decimals and hyphen compounds are not doubled words. The
 *   internal codeNaReason field is authoring metadata: it must not
 *   be rendered (component gate), so template wording there is not
 *   student-facing, but doubled words there still fire.
 * - dated-fact staleness: prospective observation phrasing for an
 *   accomplished observation ("aims to resolve", "would image")
 *   in reading text fires unless explicitly future/planned, and a
 *   dated fact naming an edition year that differs from the cited
 *   source year fires.
 * - heading/content mismatch: a colon section title whose topic
 *   words appear in no bullet of its own section but in at least
 *   two topic words across other sections fires (the E42 case:
 *   Manning/Shields/power heading over meandering/gauge bullets).
 *
 * - science-contradiction class: defective phrasings from the
 *   reaudit6 musts (surge/tide, redshift addition, freeze-out
 *   direction, unqualified spin/inner-edge, inner-edge temperature
 *   normalisation, force-vs-stress, pre-animal Proterozoic, dry
 *   Bowen, dissipation power vs k2/Q, stale inventories) and the
 *   reaudit7 musts (chilled-margin proof, permafrost definition,
 *   sea-ice flux signs, bare-rock 33 K, symmetric-molecule IR,
 *   direct maximum-wind measurement, per-mole-silicate CO2,
 *   extinction-free modulus, impact-isotope overstatement,
 *   forbidden-line definition, one-galaxy resolution, neutron
 *   lifetime, BBN channels, Curie crust bound, horizon surface)
 *   fire wherever they appear; one chart version per unit.
 * - quiz cueing: the correct option must not repeat a three-word
 *   phrase from the question that no distractor shares (the
 *   "Sill parallel to bedding" case; exactly 1 of 1480 fired).
 * - quiz answer positions: per question number, each position
 *   holds 15-35% of answers across the inventory.
 * - dated-fact grammar: asOf is a complete dating phrase and the
 *   component must not prefix it with "as of" ("as of as
 *   summarised in", "as of assessed in", "as of through 2020").
 * - source-note residue: editorial specifications ("readability
 *   floor") must not appear in public source notes.
 * --self-test proves every gate can fail on known-bad fixtures; it must
 * pass before trusting a green run.
 */
import { createHash } from 'node:crypto'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import {
  canonicalJson,
  normalizeSectionId,
} from './generate-earth-astronomy-content.mjs'

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const contentDir = join(repoRoot, 'public/earth-astronomy-content')
const srcDir = join(repoRoot, 'src/lib/earth-astronomy')


const DISCLOSURE =
  /needs[- ]review|not[- ]human[- ]reviewed|awaiting[- ]review|AI[- ]generated|AI[- ]drafted/i

export function pinVersion(pinSections) {
  return createHash('sha256')
    .update(canonicalJson(pinSections))
    .digest('hex')
    .slice(0, 16)
}

function readPin() {
  const meta = readFileSync(join(srcDir, 'meta.ts'), 'utf8')
  const match = meta.match(
    /EARTH_ASTRONOMY_CONTENT_PIN: ContentPin = (\{[\s\S]*?\n\})\n/,
  )
  if (!match) {
    throw new Error('EARTH_ASTRONOMY_CONTENT_PIN missing from meta.ts')
  }
  return JSON.parse(match[1])
}

export function runGates() {
  const errors = []
  for (const banned of ['units', 'units-index.ts', 'sources.json']) {
    if (existsSync(join(srcDir, banned))) {
      errors.push(
        `externalize gate: bundled content ${banned} in src/lib/earth-astronomy — corpus belongs in public/earth-astronomy-content/`,
      )
    }
  }
  const pin = readPin()
  if (pin.surface !== 'earth-astronomy') {
    errors.push(`pin surface ${pin.surface} != earth-astronomy`)
  }
  if (pin.version !== pinVersion(pin.sections)) {
    errors.push('content pin: version does not match section manifest')
  }
  const files = existsSync(contentDir)
    ? readdirSync(contentDir).filter((f) => f.endsWith('.json'))
    : []
  const fileKeys = files.map((f) => f.slice(0, -5)).sort()
  const pinKeys = Object.keys(pin.sections).sort()
  if (JSON.stringify(fileKeys) !== JSON.stringify(pinKeys)) {
    errors.push(
      `content pin: sections ${pinKeys} != earth-astronomy-content files ${fileKeys}`,
    )
  }
  let units = 0
  let cards = 0
  let quiz = 0
  let sections = 0
  const ids = new Set()
  const slugs = new Set()
  for (const key of pinKeys) {
    const path = join(contentDir, `${key}.json`)
    if (!existsSync(path)) continue
    const body = readFileSync(path)
    const pinned = pin.sections[key]
    const sha256 = createHash('sha256').update(body).digest('hex')
    if (pinned.sha256 !== sha256 || pinned.bytes !== body.length) {
      errors.push(
        `content pin: ${key} hash/bytes drift — rerun scripts/generate-earth-astronomy-content.mjs`,
      )
    }
    const text = body.toString('utf8')
    if (DISCLOSURE.test(text)) {
      errors.push(`disclosure absence: wording present in ${key}.json`)
    }
    const parsed = JSON.parse(text)
    if (key === 'sources') {
      if (pinned.units !== parsed.sources.length) {
        errors.push(
          `content pin: sources count ${parsed.sources.length} != pinned ${pinned.units}`,
        )
      }
      continue
    }
    sections += 1
    if (parsed.sectionId !== key) {
      errors.push(`${key}: file sectionId ${parsed.sectionId} != filename`)
    }
    if (pinned.units !== parsed.units.length) {
      errors.push(
        `content pin: ${key} count ${parsed.units.length} != pinned ${pinned.units}`,
      )
    }
    for (const unit of parsed.units) {
      units += 1
      cards += unit.cards.length
      quiz += unit.quiz.length
      if (ids.has(unit.id)) errors.push(`duplicate unit id ${unit.id}`)
      ids.add(unit.id)
      if (slugs.has(unit.slug)) errors.push(`duplicate slug ${unit.slug}`)
      slugs.add(unit.slug)
      if (normalizeSectionId(unit.sectionId) !== key) {
        errors.push(
          `${unit.id}: sectionId ${unit.sectionId} does not belong in ${key}.json`,
        )
      }
    }
  }
  const counts = { sections, units, cards, quiz }
  if (JSON.stringify(counts) !== JSON.stringify(pin.counts)) {
    errors.push(
      `content pin: counts ${JSON.stringify(pin.counts)} != derived ${JSON.stringify(counts)}`,
    )
  }
  return { errors, counts }
}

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

  // Accelerated plan prerequisite closure, and prerequisite order:
  // registry order is Earth units then Astronomy units, each numeric
  // (derived from the ids, as in generate-earth-astronomy-content).
  // The hub advertises every unit in order, so a prerequisite at or
  // after the unit itself can never have been taken on either plan.
  const byId = new Map(units.map((u) => [u.id, u]))
  const registryRank = (id) =>
    (id.startsWith('AS') ? 10000 : 0) + Number(id.replace(/\D/g, ''))
  for (const u of units) {
    for (const pre of u.prereqs ?? []) {
      if (!byId.has(pre)) err(`${u.id}: prerequisite ${pre} does not resolve`)
      else if (registryRank(pre) >= registryRank(u.id))
        err(
          `${u.id}: prerequisite ${pre} does not precede it in registry order`,
        )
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
    if (src.includes('codeNaReason') || src.includes('Quantitative work'))
      errors.push(`${name}: renders internal codeNaReason template metadata`)
    if (src.includes('(as of {fact.asOf}'))
      errors.push(`${name}: prefixes complete asOf dating phrase with "as of" (grammar defect class)`)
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
// Citation-chronology, editorial-residue, and cross-unit reference gates.
// Added in fix loop 5 after re-audit 4 found the classes live: a 2022
// catalogue cited as evidence for a "stated as of 2020" survey, a
// 4.9-sigma figure from 2020+2022 results attached to a 2017 textbook,
// a post-AR6 claim cited only to AR6 (2021), an exposed "refresh
// against later surveys" editorial instruction, imperative items
// under "Be careful not to claim", and a mass-function reference to
// "the previous unit" when mass functions belong two units back.
// ---------------------------------------------------------------------------

/** Latest year named in a citation, or null for living archives. */
export function sourceYear(cite) {
  const years = [...String(cite ?? '').matchAll(/\b(19\d\d|20\d\d)\b/g)].map(
    (m) => Number(m[1]),
  )
  return years.length ? Math.max(...years) : null
}

// Claim years are observed/assessed years up to the present corpus
// vintage; later years are projections a source may legitimately
// assess (e.g. 2081-2100 warming assessed in IPCC AR6, 2021).
const CLAIM_YEAR_MAX = 2026
function claimYears(text) {
  return [...String(text ?? '').matchAll(/\b(19\d\d|20\d\d)\b/g)]
    .map((m) => Number(m[1]))
    .filter((y) => y <= CLAIM_YEAR_MAX)
}

export function citationChronologyErrors(units, sources) {
  const errors = []
  const citeById = new Map(sources.map((s) => [s.id, s.cite]))
  const yearOf = (id) => sourceYear(citeById.get(id))
  const checkCitedText = (where, text, refs) => {
    const allRefYears = (refs ?? []).map((r) => yearOf(r.sourceId))
    // A living archive (no publication year) can carry a current
    // dated claim alongside an older textbook citation.
    if (allRefYears.includes(null)) return
    const refYears = allRefYears.filter((y) => y !== null)
    if (!refYears.length) return
    const latestSource = Math.max(...refYears)
    const years = claimYears(text)
    if (years.length && Math.max(...years) > latestSource)
      errors.push(
        `${where}: dated claim year ${Math.max(...years)} is later than cited source year ${latestSource} (${(refs ?? []).map((r) => r.sourceId).join(', ')})`,
      )
    // Post-assessment claim cited only to that assessment or older.
    const postYear = String(text).match(/\bpost-(20\d\d)\b/)
    if (postYear && Number(postYear[1]) >= latestSource)
      errors.push(
        `${where}: post-${postYear[1]} claim cited only to source(s) from ${latestSource} or earlier`,
      )
    if (/\bpost-AR6\b/.test(text) && latestSource <= 2021)
      errors.push(
        `${where}: post-AR6 claim cited only to IPCC AR6 (2021) or earlier`,
      )
    // Historical cutoff supported by a source released after it:
    // the cited evidence was not available to the purported survey.
    const cutoff = String(text).match(
      /\b(?:stated as of|surveyed through|reported through) (20\d\d)\b/,
    )
    if (cutoff && latestSource > Number(cutoff[1]))
      errors.push(
        `${where}: stated as of ${cutoff[1]} but cited source released ${latestSource}, after the cutoff`,
      )
  }
  for (const u of units) {
    for (const [i, fact] of (u.datedFacts ?? []).entries()) {
      const y = yearOf(fact.sourceId)
      if (y === null) continue
      const years = [
        ...claimYears(fact.fact),
        ...claimYears(fact.asOf),
      ]
      if (years.length && Math.max(...years) > y)
        errors.push(
          `${u.id}.datedFacts[${i}]: dated claim/as-of year ${Math.max(...years)} is later than cited source ${fact.sourceId} (${y})`,
        )
      checkCitedText(`${u.id}.datedFacts[${i}]`, fact.fact, [
        { sourceId: fact.sourceId },
      ])
    }
    for (const section of u.sections ?? [])
      for (const [i, bullet] of (section.bullets ?? []).entries())
        checkCitedText(
          `${u.id}.sections.${section.id}.bullets[${i}]`,
          bullet.text,
          bullet.sourceRefs,
        )
    for (const card of u.cards ?? [])
      checkCitedText(
        `${u.id}.cards.${card.id}`,
        `${card.front} ${card.back}`,
        card.sourceRefs,
      )
    for (const q of u.quiz ?? [])
      checkCitedText(
        `${u.id}.quiz.${q.id}`,
        `${q.question} ${(q.options ?? []).join(' ')} ${q.explanation ?? ''}`,
        q.sourceRefs,
      )
  }
  return errors
}


// ---------------------------------------------------------------------------
// Loop 6 class gates: residue, dated-fact staleness, heading mismatch.
// Re-audit 5 found these classes live after earlier gates passed:
// "hand hand" in six codeNaReason fields (rendered as a Quantitative
// work card), "given these given" (E90), "stated without" (AS55
// dated fact), "provenance as in E74/E79" source notes, a bare
// "Garnet-omphacite pack" quiz fragment, prospective EHT wording for
// imaging published in 2019/2022, a Dingman edition-year conflict,
// and E42 section headings over the other section's bullets.
// ---------------------------------------------------------------------------

const NUMBER_WORDS = new Set([
  'zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven',
  'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen',
  'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty',
  'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety',
  'hundred', 'thousand', 'million', 'billion', 'point',
])

const AUTHORING_NOTE_PATTERNS = [
  [/\bgiven these given\b/i, 'authoring-note residue "given these given"'],
  [/\bstated without\b/i, 'authoring-note residue "stated without"'],
  [/\bprovenance as in (?:E|AS)\d{2}\b/i, 'cross-unit provenance note residue'],
  [/\bsupports post-\d{4}\b/i, 'authoring-note residue "supports post-YYYY"'],
  [/\bpostdating the\b/i, 'authoring-note residue "postdating the"'],
  [/\breadability floor\b/i, 'editorial specification "readability floor" in public text'],
]

// Template metadata is only residue where a student can read it.
// codeNaReason is internal authoring metadata and the component gate
// forbids rendering it, so it is excluded here (doubled words in it
// still fire above); diagram spec and code source are likewise
// internal/code, not lesson prose.
const TEMPLATE_METADATA_PATTERNS = [
  [/\bquantitative work here is\b/i, 'template metadata "quantitative work here is"'],
  [/\bcomputation is not the method\b/i, 'template metadata "computation is not the method"'],
  [/\bidentification and interpretation unit\b/i, 'template metadata unit-type label'],
  [/\bdiagrams carry\b/i, 'template metadata "diagrams carry"'],
  [/\bis carried in practice\b/i, 'template metadata "is carried in practice"'],
  [/\bworked by hand in the practice problem\b/i, 'template metadata practice wording'],
]

export function residueClassErrors(units) {
  const errors = []
  for (const u of units) {
    const walk = (value, path) => {
      if (typeof value === 'string') {
        // Doubled word: same word twice separated by whitespace.
        // Hyphen compounds ("real-time time-domain", "high-mass
        // mass-luminosity") and spelled decimals ("point four
        // four", "zero point zero one one") are not residue.
        for (const m of value.matchAll(
          /(?<![A-Za-z-])([A-Za-z]{2,})\s+\1(?![A-Za-z-])/gi,
        )) {
          if (!NUMBER_WORDS.has(m[1].toLowerCase()))
            errors.push(`${path}: doubled word "${m[0]}"`)
        }
        for (const [pattern, label] of AUTHORING_NOTE_PATTERNS)
          if (pattern.test(value)) errors.push(`${path}: ${label}`)
        if (!path.endsWith('.codeNaReason'))
          for (const [pattern, label] of TEMPLATE_METADATA_PATTERNS)
            if (pattern.test(value)) errors.push(`${path}: ${label}`)
      } else if (Array.isArray(value))
        value.forEach((v, i) => walk(v, `${path}[${i}]`))
      else if (value && typeof value === 'object')
        for (const [k, v] of Object.entries(value)) {
          if (k === 'spec') continue
          if (k === 'code' && path.endsWith('.code')) continue
          walk(v, `${path}.${k}`)
        }
    }
    walk(u, u.id)
    // Bare fragment quiz option: a short noun phrase ending in
    // "pack" with no verb ("Garnet-omphacite pack"). Finished
    // options mentioning a snowpack/ice pack in a sentence pass.
    for (const q of u.quiz ?? [])
      for (const option of q.options ?? []) {
        const words = String(option).trim().split(/\s+/)
        if (
          words.length <= 3 &&
          /\bpack$/i.test(String(option).trim()) &&
          !/\b(snowpack|gravel|ice)\b/i.test(option)
        )
          errors.push(
            `${u.id}.quiz.${q.id}: fragment quiz option "${option}"`,
          )
      }
  }
  return errors
}

// Science-contradiction class (loop7, reaudit6 musts): phrasings that
// are wrong as stated wherever they appear — surge/tide conflation,
// hazard independence, redshift addition, freeze-out direction,
// unqualified spin/inner-edge and inner-edge temperature
// normalisation, force-vs-stress, pre-animal Proterozoic, dry
// Bowen sequence with hydrous phases, silica-removal mass balance,
// overstated lower-stratospheric trend, inert outer-system comets,
// stale survey/interstellar inventories, and dissipation-power vs
// effective-factor conflation. Each pattern is the defective
// phrasing class, not a topic ban: corrected qualified wording
// passes. Also: one Chronostratigraphic Chart version per unit.
const SCIENCE_CONTRADICTION_PATTERNS = [
  [/pre-animal|animals to explain (the )?proterozoic/i, 'animals existed in late Proterozoic; restrict anachronism to early deposits'],
  [/useful map for dry|dry, low-pressure basaltic systems/i, 'Bowen sequence with hydrous phases is not a dry-system path'],
  [/removing olivine and pyroxene, typically/i, 'silica enrichment needs assemblage mass balance, pyroxene can exceed liquid silica'],
  [/force water exerts on the bed is boundary shear stress/i, 'shear stress is tangential force per unit area'],
  [/worst surges|surge is worst when|at high tide produce the worst/i, 'surge is anomaly above tide; storm tide is the total'],
  [/ceiling by roughly 3 to 5 percent/i, 'potential-intensity sensitivity needs stated held-fixed quantities'],
  [/vary independently/i, 'hazard quantities are coupled; category alone does not determine them'],
  [/half a degree per decade in the lower stratosphere/i, 'lower-stratospheric trend overstated; give layer/dataset/interval'],
  [/the two add for a galaxy|redshifts (simply )?add\b/i, 'redshift factors multiply: 1+z_obs=(1+z_cos)(1+z_pec)'],
  [/light speed for quasars/i, 'quasar systemic redshift is cosmological, not Doppler'],
  [/depletion inside its freeze-out|inside its freeze-out radius/i, 'CO freeze-out depletes gas outside the snow line'],
  [/implies the impact must have/i, 'isotopic similarity has candidate mechanisms, not a forced dichotomy'],
  [/lower average past dissipation|past average dissipation was lower|lower past ocean dissipation/i, 'effective dissipation factor (k2/Q), not total dissipated power'],
  [/is inert in the outer system/i, 'supervolatiles sustain distant comet activity'],
  [/largely complete for kilometre-scale|none known on impact trajectories/i, 'survey completeness needs dated contemporary assessment'],
  [/spin moves the inner edge and raises efficiency/i, 'qualify prograde vs retrograde spin'],
  [/temperature relative to inner edge|normalised to inner-edge|normalized to inner-edge|normalised at its inner edge|normalized at its inner edge/i, 'zero-torque disk temperature tends to zero at inner edge; normalise to maximum'],
  [/two objects cannot define a population|two interstellar objects,/i, 'stale interstellar-object inventory (3I/ATLAS 2025)'],
  // Loop 8 (reaudit7 musts): defective phrasing classes, corrected
  // qualified wording passes.
  [/prove intrusion into cooler/i, 'chilled/baked margin alone does not prove intrusion; lava flows bake substrates'],
  [/ground (that )?remains frozen|ground frozen (for )?at least/i, 'permafrost is at/below 0C for 2+ years regardless of ice'],
  [/freshwater and salt flux to the ocean/i, 'freezing removes freshwater from and rejects salt into the liquid ocean: opposite signs'],
  [/warmer than a bare rock/i, '33 K compares surface with effective temperature at present albedo, not a bare rock'],
  [/symmetric molecules lack infrared|symmetric diatomic molecules are largely infrared/i, 'CO2 has IR-active modes; homonuclear diatomics lack a changing dipole'],
  [/measure central pressure and maximum winds directly/i, 'flight-level winds need surface conversion; maximum sustained wind is analysed, not directly read'],
  [/per mole of silicate weathered|each mole of silicate weathered/i, 'CO2 stoichiometry is per divalent cation / specified mineral, not per mole of any silicate'],
  [/M equals m minus five log\(d over ten parsecs\)\./i, 'distance modulus needs extinction term or corrected magnitude stated'],
  [/best explains the Moon's size, small core, and Earth-like isotopes/i, 'isotopic similarity constrains impact/mixing models; it is not explained by the bare impact'],
  [/slow atomic transitions possible only in thin gas|transition is slow, needing low density/i, 'forbidden = selection-rule violation; low density lets slow decay beat collisions'],
  [/one galaxy whose stars we can resolve individually/i, 'stars are resolved in Magellanic Clouds/Andromeda; Milky Way precision/coverage is exceptional'],
  [/decayed with 10-minute lifetime/i, 'neutron mean life ~880 s; half-life ~10.2 min'],
  [/helium-3 plus neutron or deuterium to helium-4/i, 'balanced BBN channels: 3He+D->4He+p, T+D->4He+n, 3He+n->T+p'],
  [/limits magnetic sources to the crust/i, 'Curie isotherm follows thermal structure, can pass below crust in cold lithosphere'],
  [/horizon is not a surface/i, 'event horizon is a null hypersurface without a material surface'],
  [/all paths in the relativistic geometry lead inward/i, 'restrict to future-directed causal paths inside the horizon'],
]

export function scienceContradictionErrors(units) {
  const errors = []
  for (const u of units) {
    const chartVersions = new Set()
    const walk = (value, path) => {
      if (typeof value === 'string') {
        for (const [pattern, label] of SCIENCE_CONTRADICTION_PATTERNS)
          if (pattern.test(value)) errors.push(`${path}: ${label}`)
        for (const m of value.matchAll(/Chronostratigraphic Chart v(\d{4}\/\d{2})/g))
          chartVersions.add(m[1])
      } else if (Array.isArray(value))
        value.forEach((v, i) => walk(v, `${path}[${i}]`))
      else if (value && typeof value === 'object')
        for (const [k, v] of Object.entries(value)) {
          if (k === 'code' && path.endsWith('.code')) continue
          walk(v, `${path}.${k}`)
        }
    }
    walk(u, u.id)
    if (chartVersions.size > 1)
      errors.push(`${u.id}: multiple Chronostratigraphic Chart versions ${[...chartVersions].join(', ')}`)
  }
  return errors
}

const PROSPECTIVE_OBSERVATION =
  /\b(?:aims to (?:resolve|image|detect|measure)|would (?:image|resolve)|will (?:detect|image|resolve))\b/i

// Loop 8 quiz gates. Cueing: correct option repeating a 3-word
// question phrase no distractor shares is answer leakage by
// wording (reaudit7 E11 Q4; sweep fired exactly that 1 of 1480).
// Positions: inventory balance per question number, so a sampled
// positional pattern can be checked against the whole corpus.
export function quizCueErrors(units) {
  const errors = []
  const toks = (s) => String(s).toLowerCase().match(/[a-z0-9]+/g) ?? []
  const grams = (s) => {
    const t = toks(s)
    const out = new Set()
    for (let i = 0; i + 3 <= t.length; i++) out.add(t.slice(i, i + 3).join(' '))
    return out
  }
  for (const u of units)
    for (const q of u.quiz ?? []) {
      const correct = q.options?.[q.answerIndex]
      if (!correct) continue
      const shared = new Set([...grams(correct)].filter((g) => grams(q.question).has(g)))
      q.options.forEach((option, i) => {
        if (i !== q.answerIndex)
          for (const g of grams(option)) shared.delete(g)
      })
      if (shared.size)
        errors.push(`${u.id}.quiz.${q.id}: correct option repeats question phrase "${[...shared][0]}" (cueing)`)
    }
  return errors
}

export function quizPositionErrors(units) {
  const errors = []
  const byQuestion = new Map()
  for (const u of units)
    (u.quiz ?? []).forEach((q, i) => {
      if (!byQuestion.has(i)) byQuestion.set(i, [0, 0, 0, 0])
      if (q.answerIndex >= 0 && q.answerIndex < 4)
        byQuestion.get(i)[q.answerIndex]++
    })
  for (const [i, counts] of byQuestion) {
    const total = counts.reduce((a, b) => a + b, 0)
    if (total < 40) continue
    counts.forEach((n, pos) => {
      const share = n / total
      if (share < 0.15 || share > 0.35)
        errors.push(`quiz Q${i + 1} position ${pos}: ${n}/${total} (${(share * 100).toFixed(1)}%) outside 15-35% balance`)
    })
  }
  return errors
}

// Dated-fact grammar: asOf must be a complete dating phrase, not a
// fragment trailing off ("NSIDC record since") and not itself
// prefixed for the old "(as of ...)" render.
export function datedFactGrammarErrors(units) {
  const errors = []
  for (const u of units)
    for (const [i, fact] of (u.datedFacts ?? []).entries()) {
      const asOf = String(fact.asOf ?? '').trim()
      if (!asOf) errors.push(`${u.id}.datedFacts[${i}]: empty asOf`)
      if (/\b(since|from|to|through|as of)$/i.test(asOf))
        errors.push(`${u.id}.datedFacts[${i}]: incomplete asOf phrase "${asOf}"`)
    }
  return errors
}

export function datedFactStalenessErrors(units, sources) {
  const errors = []
  const citeById = new Map(sources.map((s) => [s.id, s.cite]))
  const checkProspective = (where, text) => {
    for (const sentence of String(text ?? '').split(/(?<=[.!?])\s+/)) {
      if (!PROSPECTIVE_OBSERVATION.test(sentence)) continue
      // Explicitly future instruments/plans are legitimately
      // prospective; an unqualified aim/would for an observation
      // is stale once the observation exists.
      if (/\bfuture (?:detectors?|instruments?|surveys?|missions?)\b/i.test(sentence))
        continue
      if (/\b(?:planned|upcoming|proposed)\b/i.test(sentence)) continue
      if (/\b20(?:2[7-9]|[3-9]\d)\b/.test(sentence)) continue
      errors.push(
        `${where}: prospective observation phrasing may be stale: "${sentence.trim().slice(0, 120)}"`,
      )
    }
  }
  for (const u of units) {
    checkProspective(`${u.id}.entry.shortAnswer`, u.entry?.shortAnswer)
    for (const section of u.sections ?? [])
      for (const [i, bullet] of (section.bullets ?? []).entries())
        checkProspective(
          `${u.id}.sections.${section.id}.bullets[${i}]`,
          bullet.text,
        )
    for (const [i, fact] of (u.datedFacts ?? []).entries()) {
      checkProspective(`${u.id}.datedFacts[${i}]`, fact.fact)
      // Edition-year conflict: "as of 2013 (Dingman 3rd ed.)" cited
      // to the 2015 third edition. An event year earlier than a
      // later source is fine; naming the edition's own year wrong
      // is not.
      const edition = String(fact.asOf ?? '').match(
        /\b(19\d\d|20\d\d)\b[^.;]*\b(?:\d+(?:st|nd|rd|th)\s+ed\.|edition\b)/i,
      )
      if (edition) {
        const citedYear = sourceYear(citeById.get(fact.sourceId))
        if (citedYear !== null && Number(edition[1]) !== citedYear)
          errors.push(
            `${u.id}.datedFacts[${i}]: edition year ${edition[1]} in as-of "${fact.asOf}" != cited source ${fact.sourceId} year ${citedYear}`,
          )
      }
    }
  }
  return errors
}

const HEADING_STOPWORDS = new Set([
  'mechanism', 'mechanisms', 'evidence', 'quantitative', 'reasoning',
  'reading', 'treatment', 'limits', 'limit', 'work', 'using', 'laws',
  'real', 'sources', 'ideal', 'three', 'ways', 'without',
])

function headingStem(word) {
  let w = word.toLowerCase()
  if (w.length > 5 && w.endsWith('ies')) w = `${w.slice(0, -3)}y`
  for (const suffix of [
    'ization', 'isation', 'ation', 'izing', 'ising', 'ized', 'ised',
    'izes', 'ises', 'ing', 'edly', 'ed', 'es', 's',
  ]) {
    if (w.length > suffix.length + 3 && w.endsWith(suffix)) {
      w = w.slice(0, -suffix.length)
      break
    }
  }
  if (w.length > 4 && w.endsWith('e')) w = w.slice(0, -1)
  return w
}

function headingWords(text) {
  return new Set(
    [...String(text ?? '').matchAll(/[A-Za-z]{4,}/g)].map((m) =>
      headingStem(m[0]),
    ),
  )
}

export function headingContentErrors(units) {
  const errors = []
  for (const u of units) {
    const sections = u.sections ?? []
    const bulletWords = sections.map((section) =>
      headingWords(
        (section.bullets ?? []).map((b) => b.text).join(' '),
      ),
    )
    sections.forEach((section, i) => {
      const colon = String(section.title ?? '').indexOf(':')
      if (colon < 0) return
      const topic = new Set(
        [...String(section.title).slice(colon + 1).matchAll(/[A-Za-z]{4,}/g)]
          .map((m) => m[0].toLowerCase())
          .filter((w) => !HEADING_STOPWORDS.has(w))
          .map(headingStem),
      )
      if (!topic.size) return
      const own = [...topic].filter((w) => bulletWords[i].has(w)).length
      const otherWords = new Set()
      bulletWords.forEach((words, j) => {
        if (j !== i) for (const w of words) otherWords.add(w)
      })
      const other = [...topic].filter((w) => otherWords.has(w)).length
      if (own === 0 && other >= 2)
        errors.push(
          `${u.id}.sections.${section.id}: heading "${section.title}" topic words absent from its own bullets but present in other sections (heading/content mismatch)`,
        )
    })
  }
  return errors
}

const EDITORIAL_PATTERNS = [
  [/\brefresh against\b/i, 'editorial refresh instruction'],
  [/\bupdate against later\b/i, 'editorial update instruction'],
  [/\bmust be dated\b/i, 'editorial dating instruction (must be dated when used/quoted)'],
  [/\bwhen quoted\b/i, 'editorial quoting instruction'],
  [/\bshould not be quoted as current\b/i, 'editorial currency instruction'],
  [/\bneed(s)? periodic refresh\b/i, 'editorial refresh instruction'],
  [/\bto be (updated|checked|verified) against\b/i, 'editorial update instruction'],
]

// Bare-imperative first words. Under "Be careful not to claim" these
// read as instructions to make the mistake; under "You can say" they
// read as learning objectives instead of statements a student can
// say. Proposition items ("That ...", "Do not ...", noun-phrase
// claims) pass. Noun-ambiguous openers (Map, Group, Survey, Read)
// are deliberately excluded; State is included because every live
// use was an imperative except one, reworded in loop 5.
const IMPERATIVE_OPENERS = new Set([
  'Add', 'Apply', 'Assume', 'Attribute', 'Average', 'Avoid', 'Base',
  'Blame', 'Borrow', 'Calculate', 'Call', 'Check', 'Cite', 'Claim',
  'Combine', 'Compare', 'Confuse', 'Construct', 'Convert',
  'Correlate', 'Credit', 'Date', 'Describe', 'Distinguish', 'Divide',
  'Estimate', 'Explain', 'Expect', 'Extrapolate', 'Fit',
  'Generalize', 'Give', 'Identify', 'Ignore', 'Infer', 'Interpret',
  'Judge', 'Keep', 'Label', 'List', 'Match', 'Measure', 'Mention',
  'Mix', 'Model', 'Multiply', 'Name', 'Note', 'Observe', 'Predict',
  'Present', 'Project', 'Propagate', 'Prove', 'Put', 'Quote', 'Rank',
  'Record', 'Refresh', 'Remember', 'Remove', 'Replace', 'Report',
  'Revise', 'Scale', 'Separate', 'Set', 'Show', 'Solve', 'State',
  'Subtract', 'Sum', 'Take', 'Tell', 'Test', 'Transfer', 'Treat',
  'Trust', 'Update', 'Use', 'Verify', 'Write',
])

export function editorialResidueErrors(units) {
  const errors = []
  for (const u of units) {
    // Student-facing strings only: the diagram spec is internal
    // compose data and source notes are provenance, not lesson text.
    const walk = (value, path) => {
      if (typeof value === 'string') {
        for (const [pattern, label] of EDITORIAL_PATTERNS)
          if (pattern.test(value))
            errors.push(`${path}: ${label} (${pattern})`)
      } else if (Array.isArray(value))
        value.forEach((v, i) => walk(v, `${path}[${i}]`))
      else if (value && typeof value === 'object')
        for (const [k, v] of Object.entries(value)) {
          if (k === 'spec') continue
          walk(v, `${path}.${k}`)
        }
    }
    const { sources: _sources, ...studentFacing } = u
    walk(studentFacing, u.id)
    for (const field of ['canSay', 'shouldNotClaim'])
      for (const item of u.entry?.[field] ?? []) {
        const first = String(item).match(/[A-Za-z']+/)?.[0]
        if (first && IMPERATIVE_OPENERS.has(first))
          errors.push(
            `${u.id}.entry.${field}: bare-imperative item under rendered heading inverts into an instruction: "${item}"`,
          )
      }
  }
  return errors
}

const TOPIC_STOPWORDS = new Set(
  ('the a an and or of to in on for with from by as at is are was were be been ' +
    'that this these those it its their they them then than so such into over ' +
    'under between within without about after before during through per via ' +
    'unit units previous next earlier later following preceding subject ' +
    'treated develops developed develop discussion covered covers cover ' +
    'where which what when how why who whom whose one two first second ' +
    'also more most other others same each every any all not no nor but if ' +
    'because while although however therefore thus hence instead rather ' +
    'often many much few several various given using used use uses make ' +
    'makes made take takes get gets set sets way ways part parts form forms ' +
    'near far high low large small long short strong weak full')
    .split(' '),
)

function topicWords(text) {
  return new Set(
    String(text ?? '')
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, ' ')
      .split(/[\s-]+/)
      .filter((w) => w.length >= 3 && !TOPIC_STOPWORDS.has(w))
      .map((w) => w.replace(/(ing|edly|edly|ed|es|s)$/, '')),
  )
}

export function crossUnitReferenceErrors(units) {
  const errors = []
  const ordered = [...units].sort((a, b) => {
    const rank = (u) => (u.id.startsWith('AS') ? 1 : 0)
    const num = (u) => Number(u.id.replace(/\D/g, ''))
    return rank(a) - rank(b) || num(a) - num(b)
  })
  const byId = new Map(ordered.map((u) => [u.id, u]))
  const indexOf = new Map(ordered.map((u, i) => [u.id, i]))
  const titleWords = new Map(
    ordered.map((u) => [u.id, topicWords(u.title)]),
  )
  const bodyWords = new Map(
    ordered.map((u) => [
      u.id,
      topicWords(
        `${u.title} ${u.summary ?? ''} ${u.question ?? ''} ` +
          (u.claims ?? []).map((c) => c.claim).join(' '),
      ),
    ]),
  )
  const overlap = (words, set) =>
    [...words].filter((w) => set.has(w)).length
  // A reference is wrong when its topic phrase matches a different
  // unit's title in at least two words and matches the referenced
  // unit's title less well (the AS71 mass-function case: previous
  // unit AS70 disk dynamics, mass functions in AS69's title).
  // The topic phrase is extracted syntactically around the
  // reference ("mass function of the previous unit", "next unit on
  // perturbations", "Model atmospheres, the next unit's subject"),
  // not from the whole sentence, so incidental mentions elsewhere
  // in the sentence do not fire. Vague references with no strong
  // title match elsewhere pass.
  const checkReference = (where, phrase, target) => {
    if (!target) {
      errors.push(`${where}: cross-unit reference has no registry target`)
      return
    }
    const words = topicWords(phrase)
    const targetTitleOverlap = overlap(words, titleWords.get(target.id))
    for (const other of ordered) {
      if (other.id === target.id) continue
      const otherOverlap = overlap(words, titleWords.get(other.id))
      if (otherOverlap >= 2 && otherOverlap > targetTitleOverlap) {
        errors.push(
          `${where}: topic reference "${phrase.trim()}" matches ${other.id} (${other.title}), not referenced ${target.id} (${target.title})`,
        )
        return
      }
    }
  }
  const lastWords = (text, n) =>
    String(text).trim().split(/\s+/).slice(-n).join(' ')
  const topicPhrase = (sentence) => {
    let m
    if ((m = sentence.match(/\b(?:previous|next) unit on ([^,.;]+)/i)))
      return m[1]
    if ((m = sentence.match(/([^,.;]+), the (?:previous|next) unit's subject/i)))
      return lastWords(m[1], 4)
    if ((m = sentence.match(/([^,.;]+), treated (?:in the )?(?:previous|next) unit/i)))
      return m[1].split(/\b(?:are|is|was|were)\b/i)[0]
    if ((m = sentence.match(/([^,.;]+) (?:of|in|from) the (?:previous|next) unit\b/i)))
      return lastWords(m[1], 5)
    if ((m = sentence.match(/([^,.;]+) (?:previous|next) unit's (\w+)/i)))
      return `${lastWords(m[1], 4)} ${m[2]}`
    if ((m = sentence.match(/([^,.;]+) (?:previous|next) unit\b/i)))
      return lastWords(m[1], 5)
    return sentence
  }
  const idTopicPhrase = (sentence, id) => {
    const m = sentence.match(
      new RegExp(`([^,.;:]+) (?:in|of|from) ${id}\\b`),
    )
    if (m) return lastWords(m[1], 5)
    const idx = sentence.indexOf(id)
    return lastWords(sentence.slice(0, idx), 6)
  }
  for (const u of ordered) {
    const strings = []
    const walk = (value, path) => {
      if (typeof value === 'string') strings.push([path, value])
      else if (Array.isArray(value))
        value.forEach((v, i) => walk(v, `${path}[${i}]`))
      else if (value && typeof value === 'object')
        for (const [k, v] of Object.entries(value)) {
          // Internal compose data and provenance notes are not
          // student-facing topic references.
          if (k === 'spec' || k === 'sources' || k === 'prereqs') continue
          walk(v, `${path}.${k}`)
        }
    }
    walk(u, u.id)
    for (const [path, text] of strings) {
      for (const sentence of String(text).split(/(?<=[.!?])\s+/)) {
        const rel = sentence.match(
          /\b(previous|preceding|next|following) unit\b/i,
        )
        if (rel) {
          const delta = /previous|preceding/i.test(rel[1]) ? -1 : 1
          checkReference(
            path,
            topicPhrase(sentence),
            ordered[indexOf.get(u.id) + delta],
          )
        }
        for (const m of sentence.matchAll(/\b(E\d{2}|AS\d{2})\b/g)) {
          if (m[1] === u.id) continue
          if (!byId.has(m[1]))
            errors.push(`${path}: reference to unknown unit ${m[1]}`)
          else
            checkReference(
              path,
              idTopicPhrase(sentence, m[1]),
              byId.get(m[1]),
            )
        }
      }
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
import { statSync } from 'node:fs'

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

function loadContent() {
  const units = []
  const unitTexts = new Map()
  for (const f of readdirSync(contentDir).filter((f) => f.endsWith('.json') && f !== 'sources.json').sort()) {
    const text = readFileSync(join(contentDir, f), 'utf8')
    const parsed = JSON.parse(text)
    units.push(...parsed.units)
    // Preserve each unit's raw JSON text (int/float lexemes) for
    // lecture fingerprinting: extract the top-level objects of
    // the "units" array by brace balance, string-aware.
    const arrStart = text.indexOf('[', text.indexOf('"units"'))
    let i = arrStart + 1
    for (const unit of parsed.units) {
      while (i < text.length && text[i] !== '{') i++
      const start = i
      let depth = 0
      let inStr = false
      for (; i < text.length; i++) {
        const c = text[i]
        if (inStr) {
          if (c === '\\') i++
          else if (c === '"') inStr = false
        } else if (c === '"') inStr = true
        else if (c === '{') depth++
        else if (c === '}' && --depth === 0) { i++; break }
      }
      unitTexts.set(unit.id, text.slice(start, i))
    }
  }
  const sources = JSON.parse(
    readFileSync(join(contentDir, 'sources.json'), 'utf8'),
  ).sources
  const compDir = join(repoRoot, 'src/components/EarthAstronomy')
  const components = {}
  for (const f of readdirSync(compDir).filter((f) => f.endsWith('.tsx')))
    components[f] = readFileSync(join(compDir, f), 'utf8')
  return { units, sources, components, unitTexts }
}

function pinSelfTest() {
  let failed = 0
  const check = (name, ok) => {
    console.log(`${ok ? 'PASS' : 'FAIL'} self-test: ${name}`)
    if (!ok) failed += 1
  }
  const pin = readPin()
  const first = Object.keys(pin.sections)[0]
  const drifted = structuredClone(pin.sections)
  drifted[first].sha256 = '0'.repeat(64)
  check(
    'pin version drift detectable',
    pinVersion(drifted) !== pin.version &&
      pinVersion(pin.sections) === pin.version,
  )
  check(
    'disclosure wording detectable',
    DISCLOSURE.test('AI-drafted, needs review') &&
      !DISCLOSURE.test('coupled reservoirs and fluxes'),
  )
  check(
    'section normalization',
    normalizeSectionId('astro-d') === 'astronomy-d' &&
      normalizeSectionId('earth-a') === 'earth-a',
  )
  return failed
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
    ['later prerequisite fires', [Object.assign(clone(), { prereqs: ['E02'] }), Object.assign(clone(), { id: 'E02', slug: 'b', title: 'B' })], {}, 1],
    ['self prerequisite fires', [Object.assign(clone(), { prereqs: ['E01'] })], {}, 1],
    ['earlier prerequisite passes', [clone(), Object.assign(clone(), { id: 'E02', slug: 'b', title: 'B', prereqs: ['E01'] })], {}, 0],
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

  // Citation chronology: dated claim after source, post-assessment
  // claim on the assessment alone, and a cutoff predating its source
  // must all fire; a projection year and a living archive must pass.
  const chronSources = [
    { id: 'old-book', cite: 'Old, Textbook (Cambridge 2017)' },
    { id: 'ar6', cite: 'IPCC AR6 Working Group I (2021)' },
    { id: 'gaia', cite: 'ESA Gaia DR3 (released 2022-06-13)' },
    { id: 'archive', cite: 'Living data archive (agency)' },
  ]
  const chronUnit = (over) => ({
    id: 'E01', title: 'Sample', summary: '', question: '', claims: [],
    entry: { canSay: [], shouldNotClaim: [] }, sections: [], cards: [],
    quiz: [], datedFacts: [], ...over,
  })
  expect('chronology dated fact after source fires',
    citationChronologyErrors([chronUnit({
      datedFacts: [{ fact: 'Modern value measured in 2024', asOf: '2024', sourceId: 'old-book' }],
    })], chronSources), 1)
  expect('chronology post-AR6 claim on AR6 alone fires',
    citationChronologyErrors([chronUnit({
      sections: [{ id: 's', bullets: [{ text: 'Some post-AR6 analyses find higher ratios.', sourceRefs: [{ sourceId: 'ar6' }] }] }],
    })], chronSources), 1)
  expect('chronology cutoff before source release fires',
    citationChronologyErrors([chronUnit({
      sections: [{ id: 's', bullets: [{ text: 'No error established, stated as of 2020.', sourceRefs: [{ sourceId: 'gaia' }] }] }],
    })], chronSources), 1)
  expect('chronology bullet year after source fires',
    citationChronologyErrors([chronUnit({
      sections: [{ id: 's', bullets: [{ text: 'The 2022 measurement gives 73.0.', sourceRefs: [{ sourceId: 'old-book' }] }] }],
    })], chronSources), 1)
  expect('chronology living archive alongside textbook passes',
    citationChronologyErrors([chronUnit({
      sections: [{ id: 's', bullets: [{ text: 'Present-day air exceeded 420 ppm as of 2025.', sourceRefs: [{ sourceId: 'old-book' }, { sourceId: 'archive' }] }] }],
    })], chronSources), 0)
  expect('chronology projection and living archive pass',
    citationChronologyErrors([chronUnit({
      datedFacts: [
        { fact: 'Assessed 2081-2100 warming medians', asOf: '2021', sourceId: 'ar6' },
        { fact: 'Record through 2024', asOf: '2024', sourceId: 'archive' },
      ],
    })], chronSources), 0)
  // Editorial residue: refresh/dating instructions and imperative
  // heading items fire; proposition items pass.
  expect('editorial refresh instruction fires',
    editorialResidueErrors([chronUnit({
      datedFacts: [{ fact: 'Peak as assessed in Mo et al. (2010); refresh against later surveys', asOf: '2010', sourceId: 'old-book' }],
    })]), 1)
  expect('editorial must-be-dated instruction fires',
    editorialResidueErrors([chronUnit({
      datedFacts: [{ fact: 'Later detections must be dated when quoted', asOf: '2017', sourceId: 'old-book' }],
    })]), 1)
  expect('editorial imperative shouldNotClaim inversion fires',
    editorialResidueErrors([chronUnit({
      entry: { canSay: [], shouldNotClaim: ['Apply a global mean rate as the local rate.'] },
    })]), 1)
  expect('editorial imperative canSay objective fires',
    editorialResidueErrors([chronUnit({
      entry: { canSay: ['Construct a sediment budget and predict shoreline trend.'], shouldNotClaim: [] },
    })]), 1)
  expect('editorial proposition items pass',
    editorialResidueErrors([chronUnit({
      entry: {
        canSay: ['Plates are the cold upper boundary layer.'],
        shouldNotClaim: ['That plates float on liquid magma.', 'Do not apply a global rate locally.'],
      },
    })]), 0)
  // Cross-unit references: mass-function topic pointing at the
  // previous unit fires when mass functions are two units back;
  // the corrected explicit reference and a correct next-unit
  // reference pass.
  const xrefUnits = [
    { id: 'AS69', title: 'Galaxy types, scaling relations, mass functions', summary: 'Scaling relations link mass and light.', question: '', claims: [], entry: { canSay: [], shouldNotClaim: [] }, sections: [], cards: [], quiz: [], datedFacts: [] },
    { id: 'AS70', title: 'Disk and elliptical dynamics; dark-matter halos', summary: 'Rotation curves require halos.', question: '', claims: [], entry: { canSay: [], shouldNotClaim: [] }, sections: [], cards: [], quiz: [], datedFacts: [] },
    { id: 'AS71', title: 'Star formation in galaxies', summary: 'Gas cycles set star formation.', question: '', claims: [], entry: { canSay: [], shouldNotClaim: [] },
      sections: [{ id: 's', bullets: [{ text: 'A consistency check linking surveys with the local mass function of the previous unit.', sourceRefs: [] }] }],
      cards: [], quiz: [], datedFacts: [] },
  ]
  expect('cross-unit previous-unit topic mismatch fires',
    crossUnitReferenceErrors(xrefUnits), 1)
  const xrefFixed = JSON.parse(JSON.stringify(xrefUnits))
  xrefFixed[2].sections[0].bullets[0].text =
    'A consistency check linking surveys with the local mass function of AS69.'
  expect('cross-unit explicit correct reference passes',
    crossUnitReferenceErrors(xrefFixed), 0)
  const xrefNext = JSON.parse(JSON.stringify(xrefUnits))
  xrefNext[1].sections = [{ id: 's', bullets: [{ text: 'Star formation in galaxies is treated in the next unit.', sourceRefs: [] }] }]
  xrefNext[2].sections = []
  expect('cross-unit next-unit topic match passes',
    crossUnitReferenceErrors(xrefNext), 0)
  // Loop 6 residue class: doubled word, authoring notes, template
  // metadata in rendered text, and fragment option fire; spelled
  // decimals, hyphen compounds, snowpack sentences, and internal
  // codeNaReason template wording (never rendered) pass.
  expect('residue doubled hand hand fires',
    residueClassErrors([chronUnit({ codeNaReason: 'The quantitative work here is a hand hand calculation.' })]), 1)
  expect('residue given these given fires',
    residueClassErrors([chronUnit({ practice: { prompt: 'You are given these given observations.' } })]), 1)
  expect('residue stated without fires',
    residueClassErrors([chronUnit({ datedFacts: [{ fact: 'Ringdown consistency stated without event counts', asOf: '2017', sourceId: 'old-book' }] })]), 1)
  expect('residue provenance as in fires',
    residueClassErrors([chronUnit({ sources: [{ sourceId: 'ar6', note: 'Assessment; provenance as in E74.' }] })]), 1)
  expect('residue supports post-2015 fires',
    residueClassErrors([chronUnit({ sources: [{ sourceId: 'old-book', note: 'Treatment; supports post-2015 results cited here' }] })]), 1)
  expect('residue template metadata in reading fires',
    residueClassErrors([chronUnit({ sections: [{ id: 's', title: 'S', bullets: [{ text: 'Identification and interpretation unit: computation is not the method; the diagrams carry the geometry.', sourceRefs: [] }] }] })]), 1)
  expect('residue fragment pack option fires',
    residueClassErrors([chronUnit({ quiz: [{ id: 'q1', question: 'Eclogite is:', options: ['Garnet-omphacite pack', 'Garnet and omphacite from basalt at high pressure'], explanation: '', sourceRefs: [] }] })]), 1)
  expect('residue spelled decimal and hyphen compounds pass',
    residueClassErrors([chronUnit({ sections: [{ id: 's', title: 'S', bullets: [{ text: 'Tilt is twenty-three point four four degrees; real-time time-domain data and the high-mass mass-luminosity relation follow.', sourceRefs: [] }] }] })]), 0)
  expect('residue snowpack sentence and internal codeNa pass',
    residueClassErrors([chronUnit({
      codeNaReason: 'The quantitative work here is a hand calculation; the diagrams carry the geometry.',
      quiz: [{ id: 'q1', question: 'Rain-on-snow floods are largest when:', options: ['Rain falls on a ripe snowpack', 'The pack is cold and dry'], explanation: '', sourceRefs: [] }],
    })]), 0)
  // Loop 7 science-contradiction class: each defective phrasing
  // fires; corrected qualified wording and one chart version pass.
  const sciBad = [
    'Late Proterozoic eon, pre-animal',
    "It is a useful map for dry, low-pressure basaltic systems.",
    'Removing olivine and pyroxene, typically 40 to 50 weight percent silica, drives melt onward.',
    'The force water exerts on the bed is boundary shear stress.',
    'Large storms at high tide produce the worst surges.',
    'Warming raises the ceiling by roughly 3 to 5 percent.',
    'Surge, rainfall, size, and speed vary independently.',
    'Cooling of roughly half a degree per decade in the lower stratosphere.',
    'The two add for a galaxy with recession and peculiar motion.',
    'Velocities to large fractions of light speed for quasars.',
    'Carbon monoxide depletion inside its freeze-out radius.',
    'Isotopic identity implies the impact must have mixed material.',
    'Geology requires lower average past dissipation.',
    'A comet nucleus is inert in the outer system.',
    'Surveys were largely complete for kilometre-scale objects.',
    'Spin moves the inner edge and raises efficiency.',
    'Disk temperature relative to inner edge (log scale)',
    'Two interstellar objects, 1I and 2I, had been observed.',
  ]
  sciBad.forEach((text, i) => expect(`science contradiction ${i + 1} fires`,
    scienceContradictionErrors([chronUnit({ summary: text })]), 1))
  expect('science corrected qualified wording passes',
    scienceContradictionErrors([chronUnit({ summary: 'Prograde spin moves the inner edge inward; surge is the anomaly above the tide and storm tide is the total; redshift factors multiply; CO depletes outside its snow line; a lower past effective dissipation factor (k2/Q) is required.' })]), 0)
  expect('science two chart versions in one unit fire',
    scienceContradictionErrors([chronUnit({ summary: 'International Chronostratigraphic Chart v2024/12', datedFacts: [{ fact: 'International Chronostratigraphic Chart v2026/06 ages', asOf: '2026', sourceId: 'old-book' }] })]), 1)
  expect('science one chart version passes',
    scienceContradictionErrors([chronUnit({ summary: 'International Chronostratigraphic Chart v2026/06' })]), 0)
  expect('component codeNaReason render fires',
    componentGateErrors({ 'EarthAstronomyApp.tsx': '<section aria-label="Quantitative work"><p>{unit.codeNaReason}</p></section>' }), 1)
  // Dated-fact staleness: prospective EHT wording and edition-year
  // conflict fire; future detectors and the correct edition pass.
  expect('staleness prospective imaging fires',
    datedFactStalenessErrors([chronUnit({
      sections: [{ id: 's', title: 'S', bullets: [{ text: 'Shadows would image the geometry. Horizon-scale radio interferometry aims to resolve ring-like emission around supermassive holes.', sourceRefs: [] }] }],
    })], chronSources), 1)
  expect('staleness future detectors pass',
    datedFactStalenessErrors([chronUnit({
      sections: [{ id: 's', title: 'S', bullets: [{ text: 'Future detectors with larger volumes will detect mergers to high redshift.', sourceRefs: [] }] }],
    })], chronSources), 0)
  expect('staleness edition year mismatch fires',
    datedFactStalenessErrors([chronUnit({
      datedFacts: [{ fact: 'Bankfull recurrence near 1.5 years', asOf: '2013 (Dingman 3rd ed.)', sourceId: 'dingman' }],
    })], [{ id: 'dingman', cite: 'Dingman, Physical Hydrology 3rd ed. (Waveland 2015)' }]), 1)
  expect('staleness correct edition year passes',
    datedFactStalenessErrors([chronUnit({
      datedFacts: [{ fact: 'Bankfull recurrence near 1.5 years', asOf: '2015 (Dingman 3rd ed.)', sourceId: 'dingman' }],
    })], [{ id: 'dingman', cite: 'Dingman, Physical Hydrology 3rd ed. (Waveland 2015)' }]), 0)
  // Loop 8 science class: reaudit7 defective phrasings fire,
  // corrected qualified wording passes.
  const sci8Bad = [
    'Chilled margins prove intrusion into cooler solid rock.',
    'Permafrost is ground frozen at least two consecutive years.',
    'Sea-ice formation is a freshwater and salt flux to the ocean.',
    'The surface is 33 degrees warmer than a bare rock.',
    'Symmetric molecules lack infrared modes.',
    'Aircraft measure central pressure and maximum winds directly.',
    'Net removal is one mole of CO2 per mole of silicate weathered.',
    'M equals m minus five log(d over ten parsecs).',
    "A giant impact best explains the Moon's size, small core, and Earth-like isotopes.",
    'Forbidden lines are slow atomic transitions possible only in thin gas.',
    'The Milky Way is the one galaxy whose stars we can resolve individually and date.',
    'Free neutrons decayed with 10-minute lifetime.',
    'Helium-3 plus neutron or deuterium to helium-4.',
    'Curie depth limits magnetic sources to the crust.',
    'The horizon is not a surface.',
    'Inside, all paths in the relativistic geometry lead inward.',
  ]
  sci8Bad.forEach((text, i) => expect(`science8 contradiction ${i + 1} fires`,
    scienceContradictionErrors([chronUnit({ summary: text })]), 1))
  expect('science8 corrected wording passes',
    scienceContradictionErrors([chronUnit({ summary: 'Permafrost remains at or below 0C for two years; freezing removes freshwater and rejects salt; the horizon is a null hypersurface with no material surface; neutron mean life is about 880 seconds.' })]), 0)
  expect('quiz cue correct-option phrase repeat fires',
    quizCueErrors([chronUnit({ quiz: [{ id: 'q4', question: 'A tabular intrusion parallel to bedding is a:', options: ['Dike', 'Sill parallel to bedding', 'Batholith', 'Neck'], answerIndex: 1 }] })]), 1)
  expect('quiz cue names-only options pass',
    quizCueErrors([chronUnit({ quiz: [{ id: 'q4', question: 'A tabular intrusion parallel to bedding is a:', options: ['Dike', 'Sill', 'Batholith', 'Neck'], answerIndex: 1 }] })]), 0)
  expect('quiz position imbalance fires',
    quizPositionErrors(Array.from({ length: 40 }, (_, i) => chronUnit({ id: `E${String(i + 1).padStart(2, '0')}`, quiz: [{ id: 'q1', question: 'Q?', options: ['a', 'b', 'c', 'd'], answerIndex: 0 }] }))), 1)
  expect('quiz position balance passes',
    quizPositionErrors(Array.from({ length: 40 }, (_, i) => chronUnit({ id: `E${String(i + 1).padStart(2, '0')}`, quiz: [{ id: 'q1', question: 'Q?', options: ['a', 'b', 'c', 'd'], answerIndex: i % 4 }] }))), 0)
  expect('dated-fact incomplete asOf fires',
    datedFactGrammarErrors([chronUnit({ datedFacts: [{ fact: 'Low years', asOf: 'NSIDC record since', sourceId: 'x' }] })]), 1)
  expect('dated-fact complete asOf passes',
    datedFactGrammarErrors([chronUnit({ datedFacts: [{ fact: 'Low years', asOf: 'NSIDC observations through 1 March 2025', sourceId: 'x' }] })]), 0)
  expect('component as-of prefix fires',
    componentGateErrors({ 'EarthAstronomyApp.tsx': '<span>(as of {fact.asOf}; cite)</span>' }), 1)
  expect('readability floor residue fires',
    residueClassErrors([chronUnit({ sources: [{ sourceId: 'x', note: 'Plain-entry readability floor.' }] })]), 1)
  // Heading/content mismatch: E42 old arrangement fires; corrected
  // arrangement (headings over their own bullets) passes.
  const headingUnit = (evidenceBullets, quantitativeBullets) => chronUnit({
    sections: [
      { id: 's0', title: 'Mechanisms: flow, stress, and entrainment', bullets: [{ text: 'Manning velocity, Shields stress and stream power set entrainment; gauges record patterns in deposits.', sourceRefs: [] }] },
      { id: 's1', title: 'Evidence: gauges, patterns, and deposits', bullets: evidenceBullets.map((text) => ({ text, sourceRefs: [] })) },
      { id: 's2', title: 'Quantitative reasoning: Manning, Shields, power', bullets: quantitativeBullets.map((text) => ({ text, sourceRefs: [] })) },
    ],
  })
  expect('heading E42 old arrangement fires',
    headingContentErrors([headingUnit(
      ['Suspended load and bedload transport formulas rise with excess stress.', 'Bankfull discharge and Lane balance describe channel equilibrium.'],
      ['Meandering channels migrate by outer-bank erosion.', 'Stream gauges record stage and velocity-area panels sum discharge.'],
    )]), 1)
  expect('heading E42 corrected arrangement passes',
    headingContentErrors([headingUnit(
      ['Meandering and braided patterns leave scroll ridges and bar deposits.', 'Stream gauges record stage; velocity-area panels sum discharge.'],
      ['Manning velocity and Shields stress give boundary shear.', 'Unit stream power indexes transport capacity.'],
    )]), 0)
  for (const [name, errors, min] of extra) {
    const ok = min === 0 ? errors.length === 0 : errors.length >= min
    if (!ok) { failed++; console.error(`self-test FAIL: ${name}: ${errors.join('; ') || 'no errors'}`) }
  }
  if (!failed) console.log(`earth-astronomy gates self-test: ${cases.length + 1 + extra.length} cases pass`)
  return failed
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href
if (isMain) {
  if (process.argv.includes('--self-test')) {
    if (pinSelfTest() + selfTest()) process.exit(1)
  }
  const { errors: pinErrors, counts } = runGates()
  const { units, sources, components, unitTexts } = loadContent()
  const fingerprintByUnit = new Map(
    [...unitTexts].map(([unitId, text]) => [unitId, unitSourceFingerprint(text)]),
  )
  if (process.argv.includes('--print-fingerprints')) {
    console.log(JSON.stringify(Object.fromEntries(fingerprintByUnit), null, 1))
    process.exit(0)
  }
  const metaArg = process.argv.indexOf('--lecture-metadata')
  const errors = [
    ...pinErrors,
    ...earthAstronomyGateErrors(units, sources),
    ...componentGateErrors(components),
    ...diagramLabelErrors(units),
    ...citationChronologyErrors(units, sources),
    ...editorialResidueErrors(units),
    ...residueClassErrors(units),
    ...scienceContradictionErrors(units),
    ...datedFactStalenessErrors(units, sources),
    ...quizCueErrors(units),
    ...quizPositionErrors(units),
    ...datedFactGrammarErrors(units),
    ...headingContentErrors(units),
    ...crossUnitReferenceErrors(units),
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
    `earth-astronomy gates: pass (${counts.units} units / ${counts.sections} sections / ${counts.cards} cards / ${counts.quiz} quiz; ${units.length} units, ${sources.length} sources, ` +
    `${units.reduce((n, u) => n + u.diagrams.length, 0)} diagrams, ` +
    `accelerated ${accelerated.length} units / ${accelerated.reduce((n, u) => n + u.hours, 0)}h` +
    `${metaArg >= 0 ? ', lecture alignment checked' : ''})`,
  )
}
