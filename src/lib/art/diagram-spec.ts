/**
 * Spec-derived diagram structure.
 *
 * Every diagram visual carries an authored `spec` describing the
 * intended schematic (its panels, sequence steps, or subject).
 * The renderer draws exactly what this parser extracts from that
 * visual's own spec — labelled panels, an ordered sequence, or a
 * single labelled description panel — never a generic stock
 * drawing chosen by keyword. Alt text is built from the same
 * extracted labels, so it always describes what is rendered.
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

const MAX_ITEM = 90

function cleanItem(raw: string): string {
  let s = raw.trim().replace(/\s+/g, ' ').replace(/\.+$/, '')
  // Leading compose-data framing that survived into a first item.
  s = s.replace(
    /^original\s+(?:[\w-]+ )*(?:diagram|plan|section|map|schematic|still|worksheet)\s*(?:comparing|showing|marking|of|:)?\s*/i,
    '',
  )
  s = s.replace(/^(?:showing|marking|including|with)\s+/i, '')
  // Trailing production/rights clauses are not panel content.
  s = s.replace(/\s*(?:,|;|—|-)?\s*(?:without|no)\b[^,;]*\b(?:copied|copying|photograph|artwork image|character art|poster art|published data)\b.*$/i, '')
  s = s.replace(/\s*;\s*(?:no|drawn|labelled|labeled)\b.*$/i, '')
  s = s.replace(/\s+(?:technique\s+)?diagram$/i, '')
  return s.trim()
}

function usable(parts: string[], min: number, max: number): string[] | null {
  const items = parts.map(cleanItem).filter(Boolean)
  if (items.length < min || items.length > max) return null
  if (items.some((i) => i.length > MAX_ITEM)) return null
  // A list whose items are mostly sentence-length is prose that
  // happened to contain commas, not panel labels.
  const long = items.filter((i) => i.split(' ').length > 9).length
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
  s = s.replace(/^staged step-sequence stills[^:]*:\s*/i, '')
  s = s.replace(
    /^original\s+(?:[\w-]+ )*(?:diagram|plan|section|map|schematic|worksheet|still|redrawn schematic plans?)\s*(?:of|:|,)\s*/i,
    '',
  )
  s = s.replace(/^original\s+/i, '')
  return s.trim()
}

export function diagramStructure(spec: string): DiagramStructure {
  const raw = spec.trim()

  // 1. Explicit step sequence: "step -> step -> step".
  if (raw.includes('->')) {
    const body = raw
      .replace(/^staged step-sequence stills[^:]*:\s*/i, '')
      .split(/\.\s+Motion and pressure/i)[0]
    const parts = body.split('->').map((p, i) =>
      i === 0 ? p.replace(/^[^:]{0,50}:\s*/, '') : p,
    )
    const items = parts.map(cleanItem).filter(Boolean)
    if (items.length >= 3) return { layout: 'sequence', items }
  }

  // 2. Parenthetical label list: "(Observation | Inference | Judgment)",
  //    "(maker, shown, missing, action, evidence)".
  for (const m of raw.matchAll(/\(([^)]{8,200})\)/g)) {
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
  //    "shape / suggested form / real form".
  const slash = body.match(/[A-Za-z][\w -]{1,32}(?:\s*\/\s*[\w -]{1,32}){2,}/)
  if (slash) {
    const items = usable(slash[0].split('/'), 3, 10)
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
      const items = usable(splitList(seg), 3, 9)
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
  //    one labelled description panel stating the subject, never
  //    a stock drawing pretending to be it.
  const description = cleanItem(body)
  return {
    layout: 'description',
    items: [description.charAt(0).toUpperCase() + description.slice(1)],
  }
}

/** Alt text describing exactly what the renderer draws. */
export function diagramAlt(structure: DiagramStructure): string {
  const labels = structure.items.join('; ')
  if (structure.layout === 'sequence') {
    return `Schematic sequence diagram with steps in order: ${labels}.`
  }
  if (structure.layout === 'panels') {
    return `Schematic diagram with labelled panels: ${labels}.`
  }
  return `Schematic diagram: ${labels}.`
}
