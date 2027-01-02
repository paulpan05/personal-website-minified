/**
 * Spec-derived diagram structure and classification.
 *
 * Every diagram visual carries an authored `spec` describing the
 * intended schematic. This module extracts the labels the spec
 * itself authors and classifies the spec into a drawing type
 * (perspective construction, colour solid, plan, timeline, …)
 * that `diagram-draw.ts` actually draws. A spec that is only a
 * checklist — labelled boxes with no spatial, sequential, or
 * quantitative structure to draw — classifies as `outline`: it
 * renders as an honest study outline and is excluded from every
 * diagram count.
 *
 * Labels are never truncated: extraction either keeps a whole
 * authored label or drops the fragment, and production wording
 * ("own linework", "not traced", "labelled schematic not to
 * scale", rights/hosting clauses) is stripped before a label can
 * reach a reader.
 *
 * Pure and dependency-free so the gate script can import it
 * directly under Node's type stripping.
 */

export type DiagramLayout = 'sequence' | 'panels' | 'description'

export interface DiagramStructure {
  layout: DiagramLayout
  /** Panel / step labels, verbatim from the spec (cleaned only). */
  items: string[]
}

/** Drawing types the schematic engine can actually draw. */
export type DiagramKind =
  | 'worksheet'
  | 'eye-path'
  | 'mark-panels'
  | 'shape-form'
  | 'figure-ground'
  | 'value-scale'
  | 'color-solid'
  | 'color-mixing'
  | 'color-interaction'
  | 'swatch-bars'
  | 'symmetry'
  | 'balance'
  | 'armature'
  | 'space-systems'
  | 'handscroll'
  | 'gaze'
  | 'poses'
  | 'staircase'
  | 'frame-strip'
  | 'matrix'
  | 'flow'
  | 'layers'
  | 'timeline'
  | 'map'
  | 'plan'
  | 'section'
  | 'house-four'
  | 'proportion-figure'
  | 'head-construction'
  | 'rings'
  | 'venn'
  | 'shot-scale'
  | 'camera-plan'
  | 'letter-anatomy'
  | 'type-setting'
  | 'poster'
  | 'exploded'
  | 'weave'
  | 'process-sequence'
  | 'panel-scenes'
  | 'chart'
  | 'spectrum'
  | 'funnel'
  | 'ladder'
  | 'argument'
  | 'object-labels'
  | 'condition'
  | 'gallery'
  | 'girih'
  | 'transit'
  | 'phone-ui'
  | 'cross-section'
  | 'zones'
  | 'outline'

export interface DiagramClassification {
  kind: DiagramKind
  /** True only when the engine draws the subject; outlines are not diagrams. */
  drawn: boolean
  /** Labels authored by the spec, cleaned for readers. */
  labels: string[]
  /** Cleaned subject phrase from the spec (no production wording). */
  subject: string
}

const MAX_ITEM = 110

/**
 * Production/rights clauses that must never reach a reader, in
 * labels, captions, or alt text. Applied as whole-clause removal
 * so the descriptive remainder survives intact.
 */
const PRODUCTION_CLAUSES: RegExp[] = [
  /\bown linework\b/gi,
  /\bnot traced(?: from [^,;.]+)?/gi,
  /\blabelled schematic not to scale\b/gi,
  /\blabeled schematic not to scale\b/gi,
  /\bschematic,? not to scale\b/gi,
  /\bprotocol-screened\b/gi,
  /\bdrawn generically\b/gi,
  /\bdrawn,? not reproduced\b/gi,
  /\bwithout copying [^,;.]+/gi,
  /\bno copied [^,;.]+/gi,
  /\bno artwork image\b/gi,
  /\bno film stills\b/gi,
  /\bno character art\b/gi,
  /\bno poster art\b/gi,
  /\bno branded [^,;.]+/gi,
  /\bno fashion photography\b/gi,
  /\bno synthetic image presented as evidence\b/gi,
  /\bcomputed as abstract swatches\b/gi,
  /\bwith screen-calibration caveat\b/gi,
  /\band calibration caveat\b/gi,
  /\bno meaning encoded by color alone\b/gi,
  /\bnot color alone\b/gi,
  /\bvalues labeled in text \([^)]*\)/gi,
  /\bdrawn from factual descriptions\b/gi,
  /\bdrawn from geometry\b/gi,
  /\bdrawn as flat diagram and captioned as simulation[^,;.]*/gi,
  /\bnever as a real object's evidence\b/gi,
  /\blabeled simulation\b/gi,
  /\blabelled simulation\b/gi,
  /\bdiagram only;?/gi,
  /\bno model output presented as artwork\b/gi,
  /\bwithout quoting any product design\b/gi,
  /\bwithout quoting [^,;.]+/gi,
  /\bno quoted imagery\b/gi,
  /\bno single-source arrows\b/gi,
  /\bno single-arrow spread\b/gi,
  /\bno single road line\b/gi,
  /\bno arrows implying spread\b/gi,
  /\bno site coordinates\b/gi,
  /\bqualitative, not measured values\b/gi,
  /\bcomputed from stated numbers\b/gi,
  /\blater\/copyrighted posters described and linked, not reproduced\b/gi,
  /\bmeasurements left blank for learner observation\b/gi,
  /\bblank for learner use\b/gi,
  /\bschematic, labeled as framework summary\b/gi,
]

export function stripProductionPhrases(text: string): string {
  let s = text
  for (const pattern of PRODUCTION_CLAUSES) s = s.replace(pattern, '')
  return s
    .replace(/\s+/g, ' ')
    .replace(/\s+([,.;:])/g, '$1')
    .replace(/,\s*,/g, ',')
    .replace(/;\s*;/g, ';')
    .replace(/^[\s,;:]+|[\s,;:]+$/g, '')
    .trim()
}

function cleanItem(raw: string): string {
  let s = raw.trim().replace(/\s+/g, ' ').replace(/\.+$/, '')
  // Leading compose-data framing that survived into a first item.
  s = s.replace(
    /^original\s+(?:[\w-]+ )*(?:diagram|plan|section|map|schematic|still|worksheet|redrawn schematic plans?)\s*(?:comparing|showing|marking|of|:|,)?\s*/i,
    '',
  )
  s = s.replace(/^(?:showing|marking|including|with)\s+/i, '')
  s = stripProductionPhrases(s)
  // Trailing production/rights clauses are not panel content.
  s = s.replace(
    /\s*(?:,|;|—|-)?\s*(?:without|no)\b[^,;]*\b(?:copied|copying|photograph|artwork image|character art|poster art|published data|published map)\b.*$/i,
    '',
  )
  s = s.replace(/\s*;\s*(?:no|drawn|labelled|labeled)\b.*$/i, '')
  s = s.replace(/\s+(?:technique\s+)?diagram$/i, '')
  s = stripProductionPhrases(s)
  return s.trim()
}

/** A label fragment cut mid-word or mid-phrase is never usable. */
function isFragment(item: string): boolean {
  if (item.length < 2) return true
  // "s agreeable", "s of hands": a lone cut letter then a space
  // ("a stupa" is a whole label, not a fragment).
  if (/^[b-hj-z]\s/.test(item)) return true
  if (/^[a-z]{1,2}$/.test(item)) return true
  if (/^(?:and|or|the|a|an|of|to|with|as|in|on|for)$/i.test(item)) return true
  if (/^[;()[\]]/.test(item)) return true
  return false
}

function usable(parts: string[], min: number, max: number): string[] | null {
  const items = parts.map(cleanItem).filter(Boolean)
  if (items.length < min || items.length > max) return null
  if (items.some((i) => i.length > MAX_ITEM || isFragment(i))) return null
  // A list whose items are mostly sentence-length is prose that
  // happened to contain commas, not panel labels.
  const long = items.filter((i) => i.split(' ').length > 10).length
  if (long > Math.ceil(items.length / 3)) return null
  return items
}

function splitList(text: string): string[] {
  return text
    .split(/,\s*(?:and\s+)?|\s+and\s+/)
    .map((p) => p.trim())
    .filter(Boolean)
}

/** Strip the compose-data prefix, leaving the described subject. */
function specBody(spec: string): string {
  let s = spec.trim()
  s = s.replace(
    /^(?:numbered\s+)?(?:staged\s+)?step-sequence[^:]*:\s*/i,
    '',
  )
  s = s.replace(
    /^original\s+(?:[\w-]+ )*(?:diagram|plan|section|map|schematic|worksheet|still|redrawn schematic plans?|redrawn schematic|schematic plans?|schematic section|schematic diagrams?|schematic)\s*(?:of|:|,)\s*/i,
    '',
  )
  s = s.replace(/^original\s+/i, '')
  s = s.replace(/^timeline diagram:\s*/i, '')
  return s.trim()
}

export function diagramStructure(spec: string): DiagramStructure {
  const raw = spec.trim()

  // 1. Explicit step sequence: "step -> step -> step".
  if (raw.includes('->')) {
    const body = raw
      .replace(/^(?:numbered\s+)?(?:staged\s+)?step-sequence[^:]*:\s*/i, '')
      .split(/\.\s+Motion and pressure/i)[0]
    const parts = body.split('->').map((p, i) =>
      i === 0 ? p.replace(/^[^:]{0,60}:\s*/, '') : p,
    )
    const items = parts.map(cleanItem).filter(Boolean)
    if (items.length >= 3 && !items.some(isFragment)) {
      return { layout: 'sequence', items }
    }
  }

  // 2. Parenthetical label list: "(Observation | Inference | Judgment)",
  //    "(maker, shown, missing, action, evidence)".
  for (const m of raw.matchAll(/\(([^)]{8,220})\)/g)) {
    const inner = m[1]
    if (/[,|/]/.test(inner)) {
      const parts = inner.split(/\s*[|,]\s*|\s+and\s+/)
      const items = usable(parts, 3, 10)
      if (items) return { layout: 'panels', items }
    }
    // Hyphen chain: "(artist-feeling-work-audience)".
    if (/^[\w]+(?:-[\w]+){2,}$/.test(inner.trim())) {
      const items = usable(inner.trim().split('-'), 3, 8)
      if (items) return { layout: 'sequence', items }
    }
  }

  const body = specBody(raw)

  // 3. Slash label list: "line/shape/value/color/…",
  //    "shape / suggested form / real form". The match must start
  //    at a word boundary so a possessive ("Kant's agreeable /
  //    beautiful / good") is never cut to "s agreeable".
  const slash = body.match(
    /(?:^|[\s:(])([A-Za-z][\w'’ -]{1,40}?(?:\s*\/\s*[\w'’ -]{1,40}?){2,})(?=[,.;)]|$)/,
  )
  if (slash) {
    const items = usable(slash[1].split('/'), 3, 10)
    if (items) return { layout: 'panels', items }
  }

  // 4. Two-panel comparison / semicolon panels.
  const beside = body.split(/\s+(?:beside|versus|vs\.?)\s+/i)
  if (beside.length === 2) {
    const items = usable(beside, 2, 2)
    if (items) return { layout: 'panels', items }
  }
  const semis = body.split(/;\s*/)
  if (semis.length >= 2 && semis.length <= 3) {
    const items = usable(semis, 2, 3)
    if (items && items.every((i) => i.split(' ').length >= 3)) {
      return { layout: 'panels', items }
    }
  }

  // 5. Comma list, the common authored form:
  //    "forum, baths, temple, amphitheatre".
  const listBody = body.split(
    /;\s*(?:no |drawn|labelled|labeled|each |with dates)/i,
  )[0]
  const candidates: string[][] = []
  for (const seg of listBody.split(/:\s*/)) {
    if ((seg.match(/,/g) ?? []).length >= 2) {
      const items = usable(splitList(seg), 3, 10)
      if (items) candidates.push(items)
    }
  }
  if (candidates.length) {
    const items = candidates.reduce((a, b) => (b.length > a.length ? b : a))
    return { layout: 'panels', items }
  }

  // 6. Flow chain: "from subject regions to capital workshops to
  //    display/burial", "contact sheet to crop to caption …".
  const flow = body.match(/[\w][\w /-]{2,44}?(?:\s+to\s+[\w][\w /-]{2,44}?){2,}/)
  if (flow) {
    const parts = flow[0].split(/\s+to\s+/)
    parts[0] = parts[0].replace(/^.*?(?:from|strip|sheet)\s+/i, '')
    const items = usable(parts, 3, 8)
    if (items) return { layout: 'sequence', items }
  }

  // 7. Genuinely pictorial subject with no authored label list:
  //    one labelled description; classification decides whether a
  //    drawing type matches the subject or it stays an outline.
  const description = cleanItem(body)
  return {
    layout: 'description',
    items: [description.charAt(0).toUpperCase() + description.slice(1)],
  }
}

/**
 * Classify a spec into the drawing type that draws its subject.
 * Rules run specific-first; a spec matching no drawable structure
 * (a bare checklist/card of labelled boxes) is an `outline`.
 */
export function classifyDiagram(spec: string): DiagramClassification {
  const structure = diagramStructure(spec)
  const labels = structure.items
  const subject = stripProductionPhrases(cleanItem(specBody(spec)))
  const s = spec.toLowerCase()
  const has = (...patterns: RegExp[]) => patterns.some((p) => p.test(s))
  const done = (kind: DiagramKind): DiagramClassification => ({
    kind,
    drawn: kind !== 'outline',
    labels,
    subject,
  })

  // Studio step sequences: hands, tool angle, material state.
  if (structure.layout === 'sequence' && s.includes('->')) {
    return done('process-sequence')
  }
  // Named constructions first — these have exact geometry.
  if (has(/munsell|hue ring|colour solid|color solid/)) return done('color-solid')
  if (has(/additive light mixing|subtractive pigment mixing|overlapping circles/)) {
    return done('color-mixing')
  }
  if (has(/shot-scale ladder|extreme long shot to extreme close/)) {
    return done('shot-scale')
  }
  if (has(/type anatomy|latin letter plus/)) return done('letter-anatomy')
  if (has(/same small courtyard house as plan, section, elevation, axonometric/)) {
    return done('house-four')
  }
  if (has(/ellipses at, above, and below eye level/)) return done('panel-scenes')
  if (has(/perspective construction|one-point room|two-point box/)) {
    return done('panel-scenes')
  }
  if (has(/denotation, indication, suggestion|widening rings|three zones/)) {
    return done('rings')
  }
  if (has(/overlapping sets|hard cases placed in the overlaps/)) return done('venn')
  if (has(/girih/)) return done('girih')
  if (has(/transit-style route diagram/)) return done('transit')
  if (has(/phone form with labeled target/)) return done('phone-ui')
  if (has(/exploded generic/)) return done('exploded')
  if (has(/canon funnel/)) return done('funnel')
  if (has(/evidence-strength ladder/)) return done('ladder')
  if (has(/three-column worksheet|worksheet \(observation/)) return done('worksheet')
  if (has(/value-map worksheet/)) return done('worksheet')
  if (has(/eye-path trace/)) return done('eye-path')
  if (has(/armature overlay/)) return done('armature')
  if (has(/flat circle, shaded sphere/)) return done('shape-form')
  if (has(/figure-ground reversal/)) return done('figure-ground')
  if (has(/nine-step value scale|value scale plus/)) return done('value-scale')
  if (has(/identical gray|identical grey|albers-style|simultaneous-contrast|contrast cards|one identical/)) {
    return done('color-interaction')
  }
  if (has(/complementary adjacency|analogous adjacency|swatch bars/)) {
    return done('swatch-bars')
  }
  if (has(/translation, rotation, reflection, and glide/)) return done('symmetry')
  if (has(/symmetrical, asymmetrical, and radial balance|fulcrum/)) return done('balance')
  if (has(/same abstract town scene in linear perspective/)) return done('space-systems')
  if (has(/handscroll unrolling|emaki unrolling|hanging scroll/)) return done('handscroll')
  if (has(/gaze-vector/)) return done('gaze')
  if (has(/pose silhouettes|wrapped vs draped|wrapped versus draped|body outlines with cloth/)) {
    return done('poses')
  }
  if (has(/three-level staircase|descending steps|three levels —/)) return done('staircase')
  if (has(/four panels showing contour|one hand drawn three ways/)) return done('mark-panels')
  if (has(/grid diagram over a standing figure|standing figure scaffold|head-unit/)) {
    return done('proportion-figure')
  }
  if (has(/head as cranial mass|head volume with cranium/)) return done('head-construction')
  if (has(/camera angle and movement arrows/)) return done('camera-plan')
  if (has(/same short text set three ways/)) return done('type-setting')
  if (has(/reading frame \(maker|blank poster rectangle|campaign repetition map/)) {
    return done('poster')
  }
  if (has(/plain weave, twill|warp and weft interlacement|warp\/weft|weave diagram|thread grids/)) {
    return done('weave')
  }
  if (has(/condition-report|object outline with numbered condition/)) return done('condition')
  if (has(/gallery wall elevation|museum gallery as argument|gallery wall, label, bench/)) {
    return done('gallery')
  }
  if (has(/label anatomy, annotated example/)) return done('object-labels')
  if (has(/one object with five labels|three legs with failure|three elements — chair/)) {
    return done('object-labels')
  }
  if (has(/argument map|agreeable \/ beautiful|expression model|six principles as ordered list|five true-judge qualities|ingredients — determinants|rasa-sutra/)) {
    return done('argument')
  }
  if (has(/spectrum bar|policy spectrum/)) return done('spectrum')
  if (has(/firing curve|honest bar chart|cumulative-exposure|light level x duration|auction price anatomy|manipulation spectrum/)) {
    return done('chart')
  }
  if (has(/frame strip|photo-story sequence strip|narrative moment timeline|repeated-figure strip|contact sheet/)) {
    return done('frame-strip')
  }

  if (has(/density scale from lead white|plot arc|performance diagram comparing/)) {
    return done('chart')
  }
  if (has(/loss area shown|geoglyph formation|comparing relief woodcut|thumbnail crops|voyaging cues|landscape composition annotated|wall, street, passersby|portfolio spread|three-value plan|home city, diaspora city/)) {
    return done(has(/home city/) ? 'map' : 'panel-scenes')
  }
  if (has(/city-grid diagram|mosque complex|colonial city diagram|upgrading diagram|great-house section|gothic bay section|airflow section|timber bay/)) {
    return done(has(/section|timber bay/) ? 'section' : 'plan')
  }
  if (has(/piece-mould casting|strand diagram|labour diagram|one object traced through|branching paths|relational work map|market structure map|site, nonsite|consent and gap markers|benefit and permission arrows|essay structure flow/)) {
    return done('flow')
  }
  if (has(/sorting .* production by|comparing .* roles with|harlem, paris|ministry wall, salon canvas|evidence columns/)) {
    return done('matrix')
  }
  if (has(/stratigraphy|same stack|carrier stratigraphy|rights-layer stack|three-layer machinery/)) {
    return done('layers')
  }

  // Architectural drawings: plan / section / elevation subjects.
  if (has(/\bplan\b|floor-plan|floor plan|plan view|plans,|plans and sections|schematic plans/)) {
    // A plan named with sections of several buildings still reads
    // as plan panels; the plan renderer draws each labelled part.
    return done('plan')
  }
  if (has(/cross-section|section of|section diagram|section,|sections,|elevation of|elevation with|temple elevation/)) {
    return done('section')
  }

  // Maps: named places/regions in space.
  if (has(/world map|exchange map|network map|voyaging map|map-diagram|map outline|route diagram|network diagram|route map|three-city map|timeline\/map|map of|map with|map marking|map schematic/)) {
    return done('map')
  }

  // Timelines and dated bars.
  if (has(/timeline|chronology bars|dated .* bars|horizontal bars|provenance chain|itinerary diagram|world timeline/)) {
    return done('timeline')
  }

  // Layered stacks / stratigraphy.
  if (has(/stratigraphy|stacked bands|same stack|layer|carrier stratigraphy|rights-layer stack|three-layer machinery|panel stratigraphy/)) {
    return done('layers')
  }

  // Matrices and comparison tables with row/column structure.
  if (has(/matrix|comparison \(|four-column comparison|three columns|four cities|four scene boxes|five scene boxes|audit table|case cards|technique trace chart|preservation options chart|lifecycle tradeoff chart|risk matrix|removal-decision matrix|ten-agents/)) {
    return done('matrix')
  }

  // Flows, chains, circuits, systems: nodes with directed relations.
  if (has(/flow|chain|circuit|pipeline|loop|route map|nodes|system|journey|fork|gate flow|tribute flow|exchange valuables|division of labour|production systems|sorting .* production|roles with|as four stations|as five labeled elements|as labeled nodes|as a labeled system|as labeled boxes|separate boxes|four boxes with arrows|stations showing/)) {
    // A bare set of labelled boxes with no stated relation is a
    // checklist, not a flow.
    if (has(/checklist|five labeled boxes|seven labeled boxes|five labeled elements|context card|critique frame|access check panel/)) {
      return done('outline')
    }
    return done('flow')
  }
  if (structure.layout === 'sequence') return done('flow')

  if (has(/labeled elements around a site|labelled elements around a site/)) {
    return done('zones')
  }
  if (has(/tabletop workspace/)) return done('plan')

  // Checklists/cards with nothing spatial to draw.
  if (has(/checklist|context card|critique frame|access check panel|labeled elements around|five labeled boxes|seven labeled boxes|step-sequence[^:]*: read a glaze recipe/)) {
    return done('outline')
  }

  // Remaining authored panel subjects: each panel gets a drawn
  // scene of its labelled variant (print processes, media states,
  // building comparisons, framing variants, …). A single
  // description with no panel structure and no matched drawing
  // type above is an outline, not a pretend drawing.
  if (structure.layout === 'panels' && labels.length >= 2) {
    return done('panel-scenes')
  }
  return done('outline')
}

/** Alt text describing exactly what the renderer draws. */
export function diagramAlt(classification: DiagramClassification): string {
  const labels = classification.labels.join('; ')
  if (!classification.drawn) {
    return `Study outline listing: ${labels}.`
  }
  const kindText: Partial<Record<DiagramKind, string>> = {
    'color-solid':
      'Colour solid drawing: a hue ring of coloured segments around a vertical value axis from white to black, with a chroma radius reaching to saturated colour',
    'color-mixing':
      'Two sets of three overlapping coloured circles: red, green and blue light mixing to white, and cyan, magenta and yellow pigment mixing to dark',
    'shot-scale':
      'Shot-scale ladder: the same standing figure framed from extreme long shot, small in a landscape, through to extreme close-up of the eyes',
    'letter-anatomy':
      'Letter anatomy drawing: a Latin letter with baseline, x-height, cap height, ascender and descender guides, Arabic letters joining along a baseline, a Devanagari letter under its headline, and a Chinese character in a guide grid',
    'house-four':
      'The same small courtyard house drawn four ways: plan with rooms around a courtyard, section through roof and courtyard, front elevation, and axonometric view',
    rings:
      'Concentric rings drawing, widening outward',
    worksheet:
      'Worksheet drawing with labelled columns and a timeline bar',
    'process-sequence':
      'Numbered step-sequence drawing; each panel shows hands, tool angle and material state for its step',
    plan: 'Architectural plan drawing with walls, rooms, entrance and circulation',
    section:
      'Architectural section drawing with ground line, walls, roof and labelled parts',
    map: 'Schematic map drawing with labelled regions and routes',
    timeline: 'Timeline drawing with dated entries in order',
    flow: 'Flow diagram with labelled stages joined by arrows',
    matrix: 'Comparison table drawing with labelled rows and columns',
    layers: 'Layered cross-section drawing with labelled bands',
    'value-scale':
      'Nine-step value scale from white to black with tonal variants of one composition',
    'proportion-figure':
      'Standing figure drawing with a proportion grid and head-unit divisions',
    weave: 'Weave drawing showing warp and weft threads interlacing',
    chart: 'Chart drawing with axes and plotted values',
    'panel-scenes': 'Schematic drawing with a drawn panel for each labelled part',
  }
  const lead = kindText[classification.kind] ?? 'Schematic drawing'
  return `${lead}. Labels: ${labels}.`
}
