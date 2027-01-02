#!/usr/bin/env node
/**
 * Art diagram gate: every diagram visual either draws its subject
 * (parameterized SVG schematic from its own spec, labels wrapped
 * and never truncated, alt text describing the drawing) or is a
 * checklist rendered as a study outline and excluded from diagram
 * counts. Hub/section/unit figure counts derive from the same
 * classification + image matching the unit pages render with.
 *
 * Known-bad fixtures prove the gate can fail: an icon-panel
 * rendering (labelled boxes with a generic glyph), a truncated
 * label ("s agreeable"), and an outline counted as a diagram.
 *
 * Usage: node scripts/art-diagram-gate.mjs [--self-test] [packsDir]
 * Default packsDir is public/art-content.
 */
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { register } from 'node:module'

// Source modules use extensionless imports (Next/TS convention);
// Node's type stripping needs the .ts extension spelled out.
register(
  'data:text/javascript,' +
    encodeURIComponent(`
      export async function resolve(specifier, context, next) {
        try {
          return await next(specifier, context)
        } catch (err) {
          if (specifier.startsWith('./') || specifier.startsWith('../')) {
            return next(specifier + '.ts', context)
          }
          throw err
        }
      }
    `),
)

const { classifyDiagram, diagramAlt, stripProductionPhrases } = await import(
  '../src/lib/art/diagram-spec.ts'
)
const { buildDiagram, textWidth } = await import(
  '../src/lib/art/diagram-draw.ts'
)
const { artFigureCounts } = await import('../src/lib/art/figure-counts.ts')
const { readerText } = await import('../src/components/Art/readerText.ts')

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
let failures = 0
const fail = (msg) => {
  failures++
  console.error(`FAIL ${msg}`)
}

const PRODUCTION =
  /own linework|not traced|labelled schematic|protocol-screened|no copied|drawn generically/i
const FRAGMENT = /^[b-hj-z]\s[a-z]|^[a-z]{2}$/ // cut word like "s agreeable"; "a ..." and glyphs are content

/**
 * Validate one built diagram. Returns a list of problems; the
 * known-bad fixtures below must produce problems here.
 */
function validateBuilt(spec, built) {
  const problems = []
  const classification = classifyDiagram(spec)
  if (built.drawn !== classification.drawn) {
    problems.push(`drawn=${built.drawn} but classification drawn=${classification.drawn}`)
  }
  if (!built.drawn) {
    if (built.prims.length !== 0) problems.push('outline carries drawing primitives')
    if (!built.labels.length) problems.push('outline lists no labels')
    return problems
  }
  const shapes = built.prims.filter((p) => p.t !== 'text')
  const texts = built.prims.filter((p) => p.t === 'text')
  // An icon panel (a box + a generic glyph + a label, repeated)
  // has almost no subject geometry. Real drawings of these
  // subjects have substantially more; text-led kinds (worksheet,
  // type setting, matrix) still draw their structure.
  if (shapes.length < 4) {
    problems.push(`only ${shapes.length} drawn shapes for kind ${built.kind}`)
  }
  // Icon-panel structure: repeated boxes + generic glyphs, no
  // subject geometry (no paths/lines/polygons/ellipses), no real
  // colour, and no text beyond the panel labels themselves.
  const subjectGeometry = shapes.some((p) =>
    ['path', 'line', 'polygon', 'polyline', 'ellipse'].includes(p.t),
  )
  const realColour = shapes.some(
    (p) => p.fill && !/var\(--/.test(p.fill) && p.fill !== 'none',
  )
  if (
    !subjectGeometry &&
    !realColour &&
    shapes.length <= 2 * Math.max(1, built.labels.length) &&
    texts.length <= built.labels.length + 1
  ) {
    problems.push('icon-panel structure: labelled boxes with generic glyphs, no subject drawing')
  }
  if (!texts.length) problems.push('drawing carries no labels')
  for (const p of texts) {
    const w = textWidth(p.text, p.size ?? 13)
    const x0 = p.anchor === 'middle' ? p.x - w / 2 : p.anchor === 'end' ? p.x - w : p.x
    if (x0 < -2 || x0 + w > built.width + 2 || p.y < 8 || p.y > built.height + 2) {
      problems.push(`label out of bounds: "${p.text}"`)
    }
    if (FRAGMENT.test(p.text.trim())) {
      problems.push(`truncated label fragment: "${p.text}"`)
    }
    if (PRODUCTION.test(p.text)) {
      problems.push(`production wording in label: "${p.text}"`)
    }
  }
  for (const label of built.labels) {
    if (FRAGMENT.test(label.trim())) problems.push(`truncated label: "${label}"`)
    if (PRODUCTION.test(label)) problems.push(`production wording in label: "${label}"`)
  }
  if (PRODUCTION.test(built.alt)) problems.push('production wording in alt text')
  if (/Step \d/.test(built.alt)) problems.push('generic step alt text')
  return problems
}

function checkSpec(name, spec, expectKind) {
  const built = buildDiagram(spec)
  if (expectKind && built.kind !== expectKind) {
    fail(`${name}: kind ${built.kind} != ${expectKind}`)
  }
  for (const problem of validateBuilt(spec, built)) fail(`${name}: ${problem}`)
  return built
}

// --- Fixtures: subjects that must actually be drawn ------------
const fixtures = [
  ['slow-looking worksheet', 'Original diagram: three-column worksheet (Observation | Inference | Judgment) with a 0-3 / 3-7 / 7-10 minute timeline bar above it; no artwork image.', 'worksheet'],
  ['Munsell solid', 'Original diagram: Munsell-style solid schematic (hue ring, value axis, chroma radius) computed as abstract swatches, with screen-calibration caveat and no meaning encoded by color alone.', 'color-solid'],
  ['colour mixing circles', 'Original diagram: additive light mixing (RGB) versus subtractive pigment mixing (CMY/RYB) as computed overlapping circles with labels.', 'color-mixing'],
  ['courtyard house four panels', 'Original redrawn schematic: same small courtyard house as plan, section, elevation, axonometric in four panels, own linework, not traced, labelled schematic not to scale', 'house-four'],
  ['letter anatomy', 'Original diagram: type anatomy of a Latin letter plus schematic Arabic, Devanagari, and Chinese character frames, drawn generically, not traced from a commercial font.', 'letter-anatomy'],
  ['shot-scale ladder', 'Original diagram: shot-scale ladder from extreme long shot to extreme close-up using generic figure outlines; no film stills.', 'shot-scale'],
  ['ellipses at eye level', 'Original diagram: three ellipses at, above, and below eye level with minor axes; a cylinder built from two ellipses.', 'panel-scenes'],
  ['perspective construction', 'Original perspective construction diagram: horizon, vanishing point, orthogonals, tiled floor', 'panel-scenes'],
  ['dhvani rings', 'Original diagram: denotation, indication, suggestion as three widening rings for dhvani.', 'rings'],
  ['provenance timeline with gap', 'Original diagram: provenance chain timeline with solid links, bracketed gap 1933-1951, and weak-link flags, for synthetic dossier A.', 'timeline'],
  ['studio step sequence', 'Numbered step-sequence diagram panels (original diagrams of hands, tool angle, and material state at each decision point; diagrams, not photographs): Clear and cover the table; set light from one side -> Place labeled materials and waste jar within reach -> Draw a household object from memory (symbol version) -> Compare versions, date them, and write one observation. Motion and pressure are inferred from the stages plus practice feedback.', 'process-sequence'],
  ['proportion grid figure', 'Original grid diagram over a standing figure showing proportion canon', 'proportion-figure'],
  ['stratigraphy layers', 'Original stratigraphy cross-section: support, size, ground, underdrawing, paint, glaze, varnish, each labeled with function and one failure mode; drawn as stacked bands, not a photograph.', 'layers'],
  ['Kant columns keep whole labels', "Original diagram: Kant's agreeable / beautiful / good as three columns with disinterest marked.", 'argument'],
]
for (const [name, spec, kind] of fixtures) checkSpec(name, spec, kind)

// Subject geometry spot-checks: the drawing must contain the
// parts its subject requires, in real colour where colour is
// the subject.
{
  const solid = buildDiagram(fixtures[1][1])
  const coloured = solid.prims.filter((p) => /^hsl\(/.test(p.fill ?? ''))
  if (coloured.length < 12) fail(`Munsell solid: only ${coloured.length} coloured segments`)
  const mixing = buildDiagram(fixtures[2][1])
  if (mixing.prims.filter((p) => p.t === 'circle').length < 6) {
    fail('colour mixing: fewer than six overlapping circles')
  }
  const shot = buildDiagram(fixtures[5][1])
  for (const want of ['Extreme long shot', 'Extreme close-up']) {
    if (!shot.prims.some((p) => p.text === want)) fail(`shot scale: missing "${want}"`)
  }
  const rings = buildDiagram(fixtures[8][1])
  if (rings.prims.filter((p) => p.t === 'circle').length < 3) {
    fail('dhvani: fewer than three concentric rings')
  }
}

// --- Known-bad fixtures: the gate must reject these -------------
if (process.argv.includes('--self-test') || true) {
  // 1. Icon-panel rendering of a drawn subject: three labelled
  //    boxes with a generic glyph each (the audited defect).
  const iconSpec = fixtures[1][1]
  const iconBuilt = {
    kind: 'color-solid',
    drawn: true,
    width: 720,
    height: 200,
    labels: ['hue ring', 'value axis', 'chroma radius'],
    subject: 'Munsell-style solid',
    alt: 'Schematic diagram with labelled panels: hue ring; value axis; chroma radius.',
    prims: ['hue ring', 'value axis', 'chroma radius'].flatMap((label, i) => [
      { t: 'rect', x: 20 + i * 230, y: 20, w: 210, h: 120 },
      { t: 'circle', cx: 125 + i * 230, cy: 70, r: 24 },
      { t: 'text', x: 125 + i * 230, y: 160, text: label, size: 13, anchor: 'middle' },
    ]),
  }
  if (!validateBuilt(iconSpec, iconBuilt).length) {
    fail('known-bad: icon-panel rendering passed validation')
  }

  // 2. Truncated label fragment.
  const truncated = {
    ...iconBuilt,
    kind: 'argument',
    labels: ['s agreeable', 'beautiful', 'good'],
    prims: Array.from({ length: 12 }, (_, i) => ({
      t: 'rect', x: 20 + i * 50, y: 20, w: 40, h: 40,
    })).concat([
      { t: 'text', x: 120, y: 120, text: 's agreeable', size: 13, anchor: 'middle' },
    ]),
  }
  if (!validateBuilt(fixtures[13][1], truncated).some((p) => /truncated/.test(p))) {
    fail('known-bad: truncated label passed validation')
  }

  // 3. Outline counted as a diagram.
  const counts = artFigureCounts(
    [
      {
        id: 'fixture-unit',
        visuals: [
          {
            kind: 'diagram',
            spec: 'Original diagram: consent checklist card (take, share, caption, reuse, metadata, risk) as a printable-style panel.',
            role: 'fixture',
            altDraft: '',
            captionDraft: 'fixture',
          },
          {
            kind: 'diagram',
            spec: fixtures[1][1],
            role: 'fixture',
            altDraft: '',
            captionDraft: 'fixture',
          },
        ],
      },
    ],
    [],
  )
  if (counts.diagrams !== 1 || counts.outlines !== 1) {
    fail(`known-bad: outline counted as diagram (${JSON.stringify(counts)})`)
  }

  // 4. Checklist spec must classify as outline, never drawn.
  const checklist = classifyDiagram(
    'Original diagram: consent checklist card (take, share, caption, reuse, metadata, risk) as a printable-style panel.',
  )
  if (checklist.drawn) fail('known-bad: checklist spec classified as drawn')

  // 5. Production wording must not survive into labels/alt.
  const house = buildDiagram(fixtures[3][1])
  if (PRODUCTION.test(house.alt) || house.labels.some((l) => PRODUCTION.test(l))) {
    fail('known-bad: production wording in house labels/alt')
  }
  if (stripProductionPhrases('own linework, not traced') !== '') {
    fail('known-bad: stripProductionPhrases left production wording')
  }
}

// --- Source absence: icon panels and fake zoom stay removed ----
const unit = readFileSync(join(root, 'src/components/Art/ArtUnit.tsx'), 'utf8')
for (const banned of ['DiagramGlyph', 'art-diagram-panel', 'art-diagram-glyph']) {
  if (unit.includes(banned)) fail(`ArtUnit.tsx still contains ${banned}`)
}
if (!unit.includes('buildDiagram(visual.spec)')) {
  fail('ArtUnit.tsx does not render from buildDiagram(visual.spec)')
}
if (!unit.includes('art-image-zoomed')) {
  fail('ArtUnit.tsx zoom does not enlarge the rendered image')
}
const hub = readFileSync(join(root, 'src/components/Art/ArtHub.tsx'), 'utf8')
if (!hub.includes('artFigureCounts')) {
  fail('ArtHub.tsx does not derive figure counts from artFigureCounts')
}

// --- Every diagram in the content packs -------------------------
const packsDir =
  process.argv.slice(2).find((a) => !a.startsWith('--')) ??
  join(root, 'public/art-content')
if (!existsSync(packsDir)) {
  fail(`packs dir not found: ${packsDir}`)
} else {
  const units = []
  for (const file of readdirSync(packsDir)
    .filter((f) => /^section-\d+\.json$/.test(f))
    .sort()) {
    const data = JSON.parse(readFileSync(join(packsDir, file), 'utf8'))
    units.push(...(data.units ?? data))
  }
  const recordsPath = join(packsDir, 'image-records.json')
  const records = existsSync(recordsPath)
    ? JSON.parse(readFileSync(recordsPath, 'utf8')).records
    : []
  let total = 0
  const kinds = {}
  for (const unitData of units) {
    for (const visual of unitData.visuals ?? []) {
      if (visual.kind !== 'diagram') continue
      total++
      const built = buildDiagram(visual.spec)
      kinds[built.kind] = (kinds[built.kind] ?? 0) + 1
      for (const problem of validateBuilt(visual.spec, built)) {
        fail(`${unitData.id} [${built.kind}]: ${problem} (${visual.spec.slice(0, 90)})`)
      }
      const renderedLabels = built.labels.map(readerText).filter(Boolean)
      if (!renderedLabels.length) fail(`${unitData.id}: diagram renders no labels`)
      if (/varnish/i.test(built.alt) && !/varnish/i.test(visual.spec)) {
        fail(`${unitData.id}: alt invents varnish label`)
      }
      const alt = diagramAlt(classifyDiagram(visual.spec))
      if (alt !== built.alt) fail(`${unitData.id}: alt mismatch`)
    }
  }
  const counts = artFigureCounts(units, records)
  console.log(`packs: ${total} diagram visuals`, kinds)
  console.log(
    `figures: ${counts.diagrams} drawn diagrams · ${counts.outlines} study outlines · ` +
      `${counts.hosted} hosted images · ${counts.textOnly} text-only image studies`,
  )
  if (counts.diagrams + counts.outlines !== total) {
    fail(
      `counts do not reconcile: ${counts.diagrams}+${counts.outlines} != ${total}`,
    )
  }
  if (total === 0) fail('packs: no diagrams found')
}

if (failures) {
  console.error(`art-diagram-gate: ${failures} failure(s)`)
  process.exit(1)
}
console.log('art-diagram-gate: PASS')
