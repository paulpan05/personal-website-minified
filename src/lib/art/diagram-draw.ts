/**
 * Parameterized SVG schematic engine for Art diagrams.
 *
 * `buildDiagram(spec)` classifies the authored spec (see
 * diagram-spec.ts) and draws its subject as SVG primitives:
 * a perspective construction has a horizon, vanishing point and
 * orthogonals; a colour solid has a hue ring, value axis and
 * chroma radius in real colour; a plan has walls, rooms and
 * circulation; a shot-scale ladder frames the same figure at
 * each scale. Labels come from the spec and are wrapped, never
 * clipped. A spec classified `outline` produces no drawing at
 * all — the caller renders it as a study outline and excludes
 * it from diagram counts.
 *
 * Pure and dependency-free: the React renderer maps primitives
 * to SVG elements, the gate script asserts on the same
 * primitives, and sample figures render to standalone SVG.
 */

import {
  classifyDiagram,
  diagramAlt,
  type DiagramKind,
} from './diagram-spec'

export interface Prim {
  t: 'rect' | 'circle' | 'ellipse' | 'line' | 'path' | 'polygon' | 'polyline' | 'text'
  x?: number
  y?: number
  w?: number
  h?: number
  cx?: number
  cy?: number
  r?: number
  rx?: number
  ry?: number
  x1?: number
  y1?: number
  x2?: number
  y2?: number
  d?: string
  points?: string
  text?: string
  /** CSS class for theme-aware stroke/fill (see _art.scss). */
  cls?: string
  /** Inline fill for real colour / grey values. */
  fill?: string
  stroke?: string
  sw?: number
  dash?: string
  opacity?: number
  anchor?: 'start' | 'middle' | 'end'
  size?: number
  weight?: number
  rotate?: number
  round?: number
}

export interface BuiltDiagram {
  kind: DiagramKind
  drawn: boolean
  width: number
  height: number
  prims: Prim[]
  labels: string[]
  subject: string
  alt: string
}

const W = 720
const INK = 'art-svg-ink'
const ACCENT = 'art-svg-accent'
const DIM = 'art-svg-dim'
const FILL = 'art-svg-fill'
const SOFT = 'art-svg-soft'
const AMBER = 'art-svg-amber'
const TEAL = 'art-svg-teal'
const RED = 'art-svg-red'

/** Conservative text width estimate; wrapping uses it so no label clips. */
export function textWidth(text: string, size: number): number {
  return text.length * size * 0.58
}

export function wrapText(text: string, maxWidth: number, size: number): string[] {
  const words = text.replace(/\s+/g, ' ').trim().split(' ').filter(Boolean)
  const lines: string[] = []
  let line = ''
  for (const word of words) {
    const next = line ? `${line} ${word}` : word
    if (line && textWidth(next, size) > maxWidth) {
      lines.push(line)
      line = word
    } else {
      line = next
    }
  }
  if (line) lines.push(line)
  return lines.length ? lines : ['']
}

class B {
  prims: Prim[] = []
  add(p: Prim): this {
    this.prims.push(p)
    return this
  }
  rect(x: number, y: number, w: number, h: number, cls = INK, extra: Partial<Prim> = {}): this {
    return this.add({ t: 'rect', x, y, w, h, cls, ...extra })
  }
  circle(cx: number, cy: number, r: number, cls = INK, extra: Partial<Prim> = {}): this {
    return this.add({ t: 'circle', cx, cy, r, cls, ...extra })
  }
  ellipse(cx: number, cy: number, rx: number, ry: number, cls = INK, extra: Partial<Prim> = {}): this {
    return this.add({ t: 'ellipse', cx, cy, rx, ry, cls, ...extra })
  }
  line(x1: number, y1: number, x2: number, y2: number, cls = INK, extra: Partial<Prim> = {}): this {
    return this.add({ t: 'line', x1, y1, x2, y2, cls, ...extra })
  }
  path(d: string, cls = INK, extra: Partial<Prim> = {}): this {
    return this.add({ t: 'path', d, cls, ...extra })
  }
  polygon(points: string, cls = INK, extra: Partial<Prim> = {}): this {
    return this.add({ t: 'polygon', points, cls, ...extra })
  }
  polyline(points: string, cls = INK, extra: Partial<Prim> = {}): this {
    return this.add({ t: 'polyline', points, cls, ...extra })
  }
  text(
    x: number,
    y: number,
    text: string,
    opts: { size?: number; anchor?: Prim['anchor']; cls?: string; weight?: number; rotate?: number } = {},
  ): this {
    return this.add({
      t: 'text',
      x,
      y,
      text,
      size: opts.size ?? 13,
      anchor: opts.anchor ?? 'middle',
      cls: opts.cls ?? 'art-svg-text',
      weight: opts.weight,
      rotate: opts.rotate,
    })
  }
  /** Wrapped label block; returns the height consumed. */
  label(
    x: number,
    y: number,
    w: number,
    text: string,
    opts: { size?: number; anchor?: Prim['anchor']; cls?: string; weight?: number } = {},
  ): number {
    const size = opts.size ?? 13
    const lines = wrapText(text, w, size)
    const anchor = opts.anchor ?? 'middle'
    const tx = anchor === 'middle' ? x + w / 2 : anchor === 'end' ? x + w : x
    lines.forEach((line, i) => {
      this.text(tx, y + size + i * (size + 3), line, { ...opts, size, anchor })
    })
    return lines.length * (size + 3)
  }
  arrow(x1: number, y1: number, x2: number, y2: number, cls = ACCENT, dash?: string): this {
    this.line(x1, y1, x2, y2, cls, { dash })
    const a = Math.atan2(y2 - y1, x2 - x1)
    const s = 7
    this.polyline(
      `${x2 - s * Math.cos(a - 0.42)},${y2 - s * Math.sin(a - 0.42)} ${x2},${y2} ${x2 - s * Math.cos(a + 0.42)},${y2 - s * Math.sin(a + 0.42)}`,
      cls,
    )
    return this
  }
  panel(x: number, y: number, w: number, h: number): this {
    return this.rect(x, y, w, h, DIM, { round: 6 })
  }
  /** Small numbered badge. */
  badge(cx: number, cy: number, n: number): this {
    this.circle(cx, cy, 11, ACCENT, { fill: 'var(--accent)' })
    this.add({
      t: 'text', x: cx, y: cy + 4, text: String(n), size: 12,
      anchor: 'middle', cls: 'art-svg-on-accent', weight: 700,
    })
    return this
  }
}

const cap = (s: string) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s)

/** Standing / seated / profile figure, height h, feet at groundY. */
function figure(
  b: B,
  cx: number,
  groundY: number,
  h: number,
  pose: 'standing' | 'contrapposto' | 'seated' | 'profile' | 'arms-up' = 'standing',
  cls = INK,
): void {
  const headR = h * 0.075
  if (pose === 'seated') {
    const hipY = groundY - h * 0.32
    b.circle(cx, hipY - h * 0.42, headR, cls, { fill: 'none' })
    b.path(`M${cx} ${hipY - h * 0.34} L${cx} ${hipY}`, cls) // torso
    b.path(`M${cx} ${hipY} L${cx + h * 0.22} ${hipY} L${cx + h * 0.22} ${groundY}`, cls) // legs
    b.path(`M${cx} ${hipY} L${cx - h * 0.18} ${hipY} L${cx - h * 0.18} ${groundY}`, cls)
    b.path(`M${cx} ${hipY - h * 0.3} L${cx + h * 0.16} ${hipY - h * 0.08}`, cls)
    b.path(`M${cx} ${hipY - h * 0.3} L${cx - h * 0.16} ${hipY - h * 0.08}`, cls)
    return
  }
  const headY = groundY - h + headR
  const neckY = headY + headR
  const hipY = groundY - h * 0.48
  const lean = pose === 'contrapposto' ? h * 0.04 : 0
  b.circle(cx + lean, headY, headR, cls, { fill: 'none' })
  b.path(`M${cx + lean} ${neckY} L${cx} ${hipY}`, cls) // torso
  if (pose === 'profile') {
    b.path(`M${cx} ${hipY} L${cx + h * 0.14} ${groundY}`, cls)
    b.path(`M${cx} ${hipY} L${cx - h * 0.12} ${groundY}`, cls)
    b.path(`M${cx + lean} ${neckY + h * 0.06} L${cx + h * 0.18} ${hipY + h * 0.04}`, cls)
  } else if (pose === 'arms-up') {
    b.path(`M${cx} ${hipY} L${cx - h * 0.13} ${groundY}`, cls)
    b.path(`M${cx} ${hipY} L${cx + h * 0.13} ${groundY}`, cls)
    b.path(`M${cx + lean} ${neckY + h * 0.05} L${cx - h * 0.2} ${neckY - h * 0.14}`, cls)
    b.path(`M${cx + lean} ${neckY + h * 0.05} L${cx + h * 0.2} ${neckY - h * 0.14}`, cls)
  } else {
    const shift = pose === 'contrapposto' ? h * 0.05 : 0
    b.path(`M${cx} ${hipY} L${cx - h * 0.11} ${groundY}`, cls) // straight leg
    b.path(
      pose === 'contrapposto'
        ? `M${cx} ${hipY} L${cx + h * 0.16} ${groundY - h * 0.22} L${cx + h * 0.1} ${groundY}`
        : `M${cx} ${hipY} L${cx + h * 0.11} ${groundY}`,
      cls,
    )
    b.path(`M${cx + lean} ${neckY + h * 0.05} L${cx - h * 0.17} ${hipY + h * 0.06}`, cls)
    b.path(`M${cx + lean} ${neckY + h * 0.05} L${cx + h * 0.17 + shift} ${hipY + h * 0.02}`, cls)
    if (pose === 'contrapposto') {
      b.line(cx - h * 0.09, hipY - h * 0.02, cx + h * 0.09, hipY + h * 0.03, DIM)
      b.line(cx - h * 0.09 + lean, neckY + h * 0.05, cx + h * 0.09 + lean, neckY + h * 0.02, DIM)
    }
  }
}

/** Simplified hand holding a tool at an angle, fingertip near (x,y). */
function handTool(b: B, x: number, y: number, angleDeg: number, tool: string): void {
  const a = (angleDeg * Math.PI) / 180
  const ux = Math.cos(a)
  const uy = Math.sin(a)
  const px = -uy
  const py = ux
  // Tool shaft from grip to tip.
  const gripX = x - ux * 34
  const gripY = y - uy * 34
  b.line(gripX - ux * 16, gripY - uy * 16, x, y, INK, { sw: 3 })
  if (/brush/.test(tool)) {
    b.polygon(`${x},${y} ${x - ux * 10 + px * 4},${y - uy * 10 + py * 4} ${x - ux * 10 - px * 4},${y - uy * 10 - py * 4}`, AMBER)
  } else if (/needle|knife|blade|gouge|chisel/.test(tool)) {
    b.line(x, y, x + ux * 8, y + uy * 8, ACCENT, { sw: 2 })
  } else if (/spoon/.test(tool)) {
    b.ellipse(x, y, 9, 6, INK, { fill: 'none', rotate: angleDeg })
  } else if (/brayer|roller/.test(tool)) {
    b.rect(x - 16, y - 7, 32, 14, INK, { fill: 'none', round: 7, rotate: angleDeg })
  } else if (/squeegee/.test(tool)) {
    b.line(x - px * 26, y - py * 26, x + px * 26, y + py * 26, INK, { sw: 5 })
  }
  // Hand: palm + fingers wrapped around the grip.
  const hx = gripX - ux * 8
  const hy = gripY - uy * 8
  b.ellipse(hx, hy, 17, 12, INK, { fill: 'var(--surface)', rotate: angleDeg })
  for (let i = 0; i < 3; i++) {
    const t = -8 + i * 8
    const fx = gripX + px * t
    const fy = gripY + py * t
    b.path(
      `M${fx - ux * 14 - px * 2} ${fy - uy * 14 - py * 2} Q${fx + ux * 6} ${fy + uy * 6} ${fx + ux * 12} ${fy + uy * 12}`,
      INK, { sw: 2.2 },
    )
  }
  b.path(`M${hx + px * 13} ${hy + py * 13} Q${gripX + px * 16} ${gripY + py * 16} ${gripX + ux * 10 + px * 5} ${gripY + uy * 10 + py * 5}`, INK, { sw: 2.2 })
  // Wrist/forearm leaving the frame.
  b.line(hx - ux * 13 + px * 8, hy - uy * 13 + py * 8, hx - ux * 46 + px * 18, hy - uy * 46 + py * 18, INK, { sw: 2.2 })
  b.line(hx - ux * 13 - px * 8, hy - uy * 13 - py * 8, hx - ux * 46 - px * 2, hy - uy * 46 - py * 2, INK, { sw: 2.2 })
  // Angle arc against the surface.
  b.path(`M${x - 30} ${y} A30 30 0 0 1 ${x - 30 * Math.cos(a)} ${y - 30 * Math.sin(a)}`, DIM, { dash: '3 3' })
}

/** Small house used by plan/section/elevation/axonometric panels. */
function housePlan(b: B, x: number, y: number, w: number, h: number): void {
  b.rect(x, y, w, h, INK, { sw: 3, fill: 'none' })
  const cw = w * 0.34
  const ch = h * 0.36
  const cx = x + (w - cw) / 2
  const cy = y + (h - ch) / 2
  b.rect(cx, cy, cw, ch, ACCENT, { fill: 'none' })
  b.text(cx + cw / 2, cy + ch / 2 + 4, 'courtyard', { size: 11, cls: 'art-svg-text-dim' })
  // Room divisions around the court.
  b.line(x, cy, cx, cy, INK); b.line(cx + cw, cy, x + w, cy, INK)
  b.line(x, cy + ch, cx, cy + ch, INK); b.line(cx + cw, cy + ch, x + w, cy + ch, INK)
  b.line(cx, y, cx, cy, INK); b.line(cx + cw, y, cx + cw, cy, INK)
  b.line(cx, cy + ch, cx, y + h, INK); b.line(cx + cw, cy + ch, cx + cw, y + h, INK)
  b.text(x + w * 0.16, y + h * 0.2, 'room', { size: 11, cls: 'art-svg-text-dim' })
  b.text(x + w * 0.84, y + h * 0.2, 'room', { size: 11, cls: 'art-svg-text-dim' })
  b.text(x + w * 0.16, y + h * 0.86, 'kitchen', { size: 11, cls: 'art-svg-text-dim' })
  b.text(x + w * 0.84, y + h * 0.86, 'store', { size: 11, cls: 'art-svg-text-dim' })
  // Entrance gap + door swing at bottom centre.
  b.rect(x + w / 2 - 14, y + h - 3, 28, 6, FILL, { stroke: 'none' })
  b.path(`M${x + w / 2 - 14} ${y + h} A28 28 0 0 1 ${x + w / 2 - 14} ${y + h - 28}`, DIM)
  b.line(x + w / 2 - 14, y + h, x + w / 2 - 14, y + h - 28, DIM)
  b.arrow(x + w / 2, y + h + 16, x + w / 2, y + h + 2, ACCENT)
}

function houseSection(b: B, x: number, y: number, w: number, h: number): void {
  const ground = y + h
  b.line(x - 8, ground, x + w + 8, ground, INK, { sw: 2 })
  for (let i = 0; i < 8; i++) b.line(x + i * (w / 7), ground, x + i * (w / 7) - 6, ground + 7, DIM)
  const wallH = h * 0.55
  const roofY = ground - wallH
  // Two room blocks with open courtyard between.
  b.rect(x, roofY, w * 0.34, wallH, INK, { fill: 'none', sw: 2 })
  b.rect(x + w * 0.66, roofY, w * 0.34, wallH, INK, { fill: 'none', sw: 2 })
  b.polygon(`${x - 6},${roofY} ${x + w * 0.17},${roofY - h * 0.3} ${x + w * 0.4},${roofY}`, INK, { fill: 'none', sw: 2 })
  b.polygon(`${x + w * 0.6},${roofY} ${x + w * 0.83},${roofY - h * 0.3} ${x + w + 6},${roofY}`, INK, { fill: 'none', sw: 2 })
  // Openings.
  b.rect(x + w * 0.06, ground - wallH * 0.55, w * 0.09, wallH * 0.55, ACCENT, { fill: 'none' })
  b.rect(x + w * 0.85, ground - wallH * 0.55, w * 0.09, wallH * 0.55, ACCENT, { fill: 'none' })
  b.rect(x + w * 0.2, roofY + 10, w * 0.09, wallH * 0.3, ACCENT, { fill: 'none' })
  // Sun + light into courtyard.
  b.circle(x + w / 2, y + 12, 10, AMBER, { fill: 'none' })
  b.arrow(x + w / 2 - 16, y + 24, x + w / 2 - 26, ground - 44, AMBER)
  b.arrow(x + w / 2 + 16, y + 24, x + w / 2 + 26, ground - 44, AMBER)
  figure(b, x + w / 2, ground, h * 0.42)
  b.text(x + w * 0.17, ground - 8, 'room', { size: 11, cls: 'art-svg-text-dim' })
  b.text(x + w * 0.83, ground - 8, 'room', { size: 11, cls: 'art-svg-text-dim' })
}

function houseElevation(b: B, x: number, y: number, w: number, h: number): void {
  const ground = y + h
  b.line(x - 8, ground, x + w + 8, ground, INK, { sw: 2 })
  const wallH = h * 0.55
  const roofY = ground - wallH
  b.rect(x, roofY, w, wallH, INK, { fill: 'none', sw: 2 })
  b.polygon(`${x - 8},${roofY} ${x + w / 2},${roofY - h * 0.34} ${x + w + 8},${roofY}`, INK, { fill: 'none', sw: 2 })
  b.rect(x + w / 2 - 13, ground - wallH * 0.72, 26, wallH * 0.72, ACCENT, { fill: 'none' })
  b.circle(x + w / 2 + 8, ground - wallH * 0.36, 2.5, ACCENT)
  for (const fx of [0.14, 0.78]) {
    b.rect(x + w * fx, roofY + wallH * 0.22, w * 0.13, wallH * 0.34, ACCENT, { fill: 'none' })
    b.line(x + w * fx + w * 0.065, roofY + wallH * 0.22, x + w * fx + w * 0.065, roofY + wallH * 0.56, ACCENT)
    b.line(x + w * fx, roofY + wallH * 0.39, x + w * fx + w * 0.13, roofY + wallH * 0.39, ACCENT)
  }
  figure(b, x + w * 0.36, ground, h * 0.4)
}

function houseAxonometric(b: B, x: number, y: number, w: number, h: number): void {
  const dx = w * 0.3
  const dy = -h * 0.22
  const baseY = y + h * 0.92
  const wallH = h * 0.34
  const fx = x + w * 0.08
  const fw = w * 0.58
  // Front and side walls.
  b.polygon(`${fx},${baseY} ${fx + fw},${baseY} ${fx + fw},${baseY - wallH} ${fx},${baseY - wallH}`, INK, { fill: 'none', sw: 2 })
  b.polygon(`${fx + fw},${baseY} ${fx + fw + dx},${baseY + dy} ${fx + fw + dx},${baseY + dy - wallH} ${fx + fw},${baseY - wallH}`, INK, { fill: 'none', sw: 2 })
  // Pitched roof planes.
  const ridgeY = baseY - wallH - h * 0.24
  b.polygon(`${fx - 6},${baseY - wallH} ${fx + fw / 2},${ridgeY} ${fx + fw / 2 + dx},${ridgeY + dy} ${fx + fw + dx + 6},${baseY - wallH + dy} ${fx + fw + 6},${baseY - wallH}`, INK, { fill: 'none', sw: 2 })
  b.line(fx + fw / 2, ridgeY, fx + fw / 2 + dx, ridgeY + dy, INK, { sw: 2 })
  b.line(fx + fw + 6, baseY - wallH, fx + fw / 2, ridgeY, INK)
  // Door + window on front, window on side.
  b.rect(fx + fw * 0.42, baseY - wallH * 0.78, fw * 0.16, wallH * 0.78, ACCENT, { fill: 'none' })
  b.rect(fx + fw * 0.12, baseY - wallH * 0.72, fw * 0.16, wallH * 0.36, ACCENT, { fill: 'none' })
  b.polygon(
    `${fx + fw + dx * 0.3},${baseY + dy * 0.3 - wallH * 0.7} ${fx + fw + dx * 0.72},${baseY + dy * 0.72 - wallH * 0.7} ${fx + fw + dx * 0.72},${baseY + dy * 0.72 - wallH * 0.34} ${fx + fw + dx * 0.3},${baseY + dy * 0.3 - wallH * 0.34}`,
    ACCENT, { fill: 'none' },
  )
  // Courtyard hint behind: inner court lines on the ground plane.
  b.polyline(`${fx + fw + dx},${baseY + dy} ${fx + dx},${baseY + dy} ${fx},${baseY}`, DIM, { dash: '4 3' })
}

/** Grey value fill, 0 = white … 1 = black. */
const grey = (v: number) => `rgb(${Math.round(255 * (1 - v))},${Math.round(255 * (1 - v))},${Math.round(255 * (1 - v))})`

/**
 * Miniature drawn scene for one labelled panel. The drawing is
 * chosen by what the label names — a relief block is drawn as a
 * raised surface taking ink, a vase as a vase, a temple as a
 * temple — never a generic icon.
 */
function scene(b: B, x: number, y: number, w: number, h: number, label: string, context = ''): void {
  // Match on the panel's own label; the spec-wide context names
  // every variant and would make all panels draw the first one.
  // Only generic labels (Work A, Version 2) borrow the context.
  const t = (
    /^(work|example|version|option|case)\b/i.test(label) || !label.includes(' ')
      ? `${label} ${context}`
      : label
  ).toLowerCase()
  const cx = x + w / 2
  const ground = y + h - 8
  const has = (...ps: RegExp[]) => ps.some((p) => p.test(t))

  if (has(/black-figure|red-figure/)) {
    const black = /black-figure/.test(t)
    // Amphora silhouette.
    b.path(
      `M${cx - 12} ${y + 14} L${cx + 12} ${y + 14} L${cx + 9} ${y + 30} C${cx + 34} ${y + 48} ${cx + 30} ${ground - 16} ${cx + 12} ${ground - 6} L${cx - 12} ${ground - 6} C${cx - 30} ${ground - 16} ${cx - 34} ${y + 48} ${cx - 9} ${y + 30} Z`,
      INK, { fill: black ? '#1c1c1c' : '#b4552d' },
    )
    b.path(`M${cx - 12} ${y + 18} C${cx - 34} ${y + 26} ${cx - 34} ${y + 52} ${cx - 24} ${y + 62}`, INK, { fill: 'none' })
    b.path(`M${cx + 12} ${y + 18} C${cx + 34} ${y + 26} ${cx + 34} ${y + 52} ${cx + 24} ${y + 62}`, INK, { fill: 'none' })
    // Figure reserved / painted on the body.
    figure(b, cx, ground - 18, h * 0.42, 'profile', black ? 'art-svg-on-dark' : INK)
    if (!black) b.rect(cx - 26, y + 40, 52, h * 0.42, INK, { fill: '#1c1c1c', opacity: 0.18, stroke: 'none' })
    return
  }
  if (has(/relief.*raised|raised surface|woodcut|linocut|relief print/)) {
    b.rect(x + 18, ground - 34, w - 36, 26, INK, { fill: 'none', sw: 2 })
    b.rect(x + 34, ground - 46, 16, 12, INK, { fill: '#1c1c1c' })
    b.rect(x + 66, ground - 46, 10, 12, INK, { fill: '#1c1c1c' })
    b.rect(x + 92, ground - 46, 20, 12, INK, { fill: '#1c1c1c' })
    b.line(x + 14, ground - 52, x + w - 14, ground - 52, ACCENT, { sw: 2 })
    b.text(cx, ground - 58, 'paper', { size: 11, cls: 'art-svg-text-dim' })
    b.arrow(cx - 30, ground - 48, cx - 30, ground - 56, ACCENT)
    b.text(cx, ground + 2, 'ink on raised surface', { size: 11, cls: 'art-svg-text-dim' })
    return
  }
  if (has(/intaglio|engrav|groove|drypoint|incised/)) {
    b.rect(x + 18, ground - 30, w - 36, 22, INK, { fill: 'none', sw: 2 })
    for (const gx of [0.3, 0.5, 0.7]) {
      b.path(`M${x + w * gx - 12} ${ground - 30} L${x + w * gx} ${ground - 14} L${x + w * gx + 12} ${ground - 30}`, INK, { fill: '#1c1c1c' })
    }
    b.line(x + 14, ground - 40, x + w - 14, ground - 40, ACCENT, { sw: 2 })
    b.text(cx, ground - 46, 'damp paper pressed in', { size: 11, cls: 'art-svg-text-dim' })
    b.text(cx, ground + 2, 'ink held in grooves', { size: 11, cls: 'art-svg-text-dim' })
    return
  }
  if (has(/lithograph|grease\/water|flat surface/)) {
    b.rect(x + 18, ground - 26, w - 36, 18, INK, { fill: 'none', sw: 2 })
    b.ellipse(cx - 26, ground - 32, 20, 6, INK, { fill: '#1c1c1c' })
    b.ellipse(cx + 28, ground - 32, 22, 6, TEAL, { fill: 'none' })
    b.text(cx - 26, ground - 44, 'grease', { size: 11, cls: 'art-svg-text-dim' })
    b.text(cx + 28, ground - 44, 'water', { size: 11, cls: 'art-svg-text-dim' })
    b.text(cx, ground + 2, 'flat stone, ink refuses water', { size: 11, cls: 'art-svg-text-dim' })
    return
  }
  if (has(/screen.*mesh|stencil mesh|screenprint|screen stencil/)) {
    for (let i = 0; i <= 8; i++) b.line(x + 20 + i * ((w - 40) / 8), y + 26, x + 20 + i * ((w - 40) / 8), ground - 26, DIM)
    for (let i = 0; i <= 4; i++) b.line(x + 20, y + 26 + i * ((h - 60) / 4), x + w - 20, y + 26 + i * ((h - 60) / 4), DIM)
    b.rect(x + 20, y + 26, (w - 40) * 0.45, h - 60, INK, { fill: grey(0.55), opacity: 0.75 })
    b.line(x + 14, ground - 18, x + w - 14, ground - 18, ACCENT, { sw: 2 })
    b.arrow(cx + 24, y + 34, cx + 24, ground - 24, ACCENT)
    b.text(cx, ground + 2, 'ink through open mesh', { size: 11, cls: 'art-svg-text-dim' })
    return
  }
  if (has(/temple|church|cathedral|mosque|stupa|pagoda|shrine/)) {
    if (/stupa/.test(t)) {
      b.path(`M${cx - 44} ${ground - 14} A44 40 0 0 1 ${cx + 44} ${ground - 14}`, INK, { fill: 'none', sw: 2 })
      b.rect(cx - 52, ground - 14, 104, 8, INK, { fill: 'none' })
      b.rect(cx - 10, y + 16, 20, 16, INK, { fill: 'none' })
      b.line(cx, y + 16, cx, y + 4, INK, { sw: 2 })
      for (let i = 0; i < 3; i++) b.line(cx - 14 + i * 4, y + 8 + i * 4, cx + 14 - i * 4, y + 8 + i * 4, DIM)
    } else if (/mosque|dome/.test(t)) {
      b.rect(cx - 46, ground - 44, 92, 44, INK, { fill: 'none', sw: 2 })
      b.path(`M${cx - 34} ${ground - 44} A34 34 0 0 1 ${cx + 34} ${ground - 44}`, INK, { fill: 'none', sw: 2 })
      b.line(cx, ground - 78, cx, ground - 88, INK, { sw: 2 })
      b.rect(cx + 56, ground - 84, 8, 84, INK, { fill: 'none' })
      b.polygon(`${cx + 52},${ground - 84} ${cx + 60},${ground - 98} ${cx + 68},${ground - 84}`, INK, { fill: 'none' })
      b.path(`M${cx - 10} ${ground} L${cx - 10} ${ground - 22} A10 10 0 0 1 ${cx + 10} ${ground - 22} L${cx + 10} ${ground}`, ACCENT, { fill: 'none' })
    } else {
      // Columned temple / church front.
      b.polygon(`${cx - 56},${y + 34} ${cx},${y + 12} ${cx + 56},${y + 34}`, INK, { fill: 'none', sw: 2 })
      b.line(cx - 56, y + 40, cx + 56, y + 40, INK, { sw: 2 })
      for (let i = 0; i < 5; i++) {
        const px = cx - 44 + i * 22
        b.line(px, y + 44, px, ground - 10, INK, { sw: 3 })
      }
      b.line(cx - 56, ground - 6, cx + 56, ground - 6, INK, { sw: 2 })
      b.line(cx - 62, ground, cx + 62, ground, INK, { sw: 2 })
    }
    return
  }
  if (has(/capital|doric|ionic|corinthian|column/)) {
    const kind = /ionic/.test(t) ? 'ionic' : /corinthian/.test(t) ? 'corinthian' : 'doric'
    b.rect(cx - 34, y + 12, 68, 10, INK, { fill: 'none', sw: 2 })
    if (kind === 'doric') {
      b.polygon(`${cx - 26},${y + 22} ${cx + 26},${y + 22} ${cx + 18},${y + 40} ${cx - 18},${y + 40}`, INK, { fill: 'none', sw: 2 })
    } else if (kind === 'ionic') {
      b.circle(cx - 22, y + 32, 10, INK, { fill: 'none', sw: 2 })
      b.circle(cx - 22, y + 32, 4, INK, { fill: 'none' })
      b.circle(cx + 22, y + 32, 10, INK, { fill: 'none', sw: 2 })
      b.circle(cx + 22, y + 32, 4, INK, { fill: 'none' })
      b.rect(cx - 18, y + 26, 36, 14, INK, { fill: 'none' })
    } else {
      for (let i = -2; i <= 2; i++) {
        b.path(`M${cx + i * 12} ${y + 44} Q${cx + i * 16} ${y + 24} ${cx + i * 10} ${y + 20}`, TEAL, { fill: 'none', sw: 2 })
      }
      b.polygon(`${cx - 28},${y + 22} ${cx + 28},${y + 22} ${cx + 16},${y + 46} ${cx - 16},${y + 46}`, INK, { fill: 'none' })
    }
    for (let i = -2; i <= 2; i++) b.line(cx + i * 9, y + 46, cx + i * 9, ground - 4, DIM)
    b.line(cx - 22, y + 46, cx - 22, ground - 4, INK, { sw: 2 })
    b.line(cx + 22, y + 46, cx + 22, ground - 4, INK, { sw: 2 })
    return
  }
  if (has(/vessel|vase|pot|bowl|cup|jar|ceramic|clay|coil|pinch|slab|wheel|centering|trimming|foot formation/)) {
    if (/coil/.test(t)) {
      for (let i = 0; i < 5; i++) {
        const ww = 30 + Math.sin(i * 0.9) * 14
        b.ellipse(cx, ground - 12 - i * 15, ww, 8, INK, { fill: 'none', sw: 2 })
      }
    } else if (/pinch/.test(t)) {
      b.path(`M${cx - 38} ${ground - 52} C${cx - 40} ${ground - 14} ${cx - 18} ${ground - 4} ${cx} ${ground - 4} C${cx + 18} ${ground - 4} ${cx + 40} ${ground - 14} ${cx + 38} ${ground - 52}`, INK, { fill: 'none', sw: 2 })
      b.ellipse(cx, ground - 52, 38, 8, INK, { fill: 'none' })
      b.path(`M${cx - 30} ${ground - 46} C${cx - 30} ${ground - 18} ${cx - 14} ${ground - 12} ${cx} ${ground - 12} C${cx + 14} ${ground - 12} ${cx + 30} ${ground - 18} ${cx + 30} ${ground - 46}`, DIM, { fill: 'none', dash: '4 3' })
    } else if (/slab/.test(t)) {
      b.polygon(`${cx - 36},${ground} ${cx + 20},${ground} ${cx + 20},${ground - 56} ${cx - 36},${ground - 56}`, INK, { fill: 'none', sw: 2 })
      b.polygon(`${cx + 20},${ground} ${cx + 42},${ground - 16} ${cx + 42},${ground - 72} ${cx + 20},${ground - 56}`, INK, { fill: 'none', sw: 2 })
      b.polygon(`${cx - 36},${ground - 56} ${cx - 14},${ground - 72} ${cx + 42},${ground - 72} ${cx + 20},${ground - 56}`, ACCENT, { fill: 'none' })
    } else {
      b.path(`M${cx - 16} ${y + 16} L${cx + 16} ${y + 16} L${cx + 12} ${y + 34} C${cx + 36} ${y + 54} ${cx + 32} ${ground - 12} ${cx + 14} ${ground - 4} L${cx - 14} ${ground - 4} C${cx - 32} ${ground - 12} ${cx - 36} ${y + 54} ${cx - 12} ${y + 34} Z`, INK, { fill: 'none', sw: 2 })
      b.ellipse(cx, y + 16, 16, 5, INK, { fill: 'none' })
    }
    return
  }
  if (has(/house|home|dwelling|hut|longhouse|compound|building|warehouse|school|museum|gallery|hall|slab with balconies|terrace|train shed|market/)) {
    if (/train shed|truss/.test(t)) {
      b.path(`M${x + 16} ${ground} L${x + 16} ${y + 44} A${w / 2 - 16} ${h * 0.42} 0 0 1 ${x + w - 16} ${y + 44} L${x + w - 16} ${ground}`, INK, { fill: 'none', sw: 2 })
      for (let i = 1; i < 5; i++) {
        const px = x + 16 + i * ((w - 32) / 5)
        b.line(px, ground, px, y + 34 + Math.abs(i - 2.5) * 8, DIM)
      }
      b.rect(cx - 34, ground - 26, 68, 20, ACCENT, { fill: 'none' })
      b.circle(cx - 20, ground - 4, 6, INK, { fill: 'none' })
      b.circle(cx + 20, ground - 4, 6, INK, { fill: 'none' })
    } else if (/slab|balconies|housing/.test(t)) {
      b.rect(cx - 52, y + 14, 104, ground - y - 14, INK, { fill: 'none', sw: 2 })
      for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
        b.rect(cx - 44 + c * 34, y + 24 + r * ((ground - y - 34) / 4), 24, 12, ACCENT, { fill: 'none' })
      }
    } else {
      houseElevation(b, x + 24, y + 8, w - 48, h - 24)
    }
    return
  }
  if (has(/figure|person|body|pose|silhouette|portrait|head|face|performer|viewer|sitter|passersby|audience|worker|labour|labor/)) {
    if (/head|face|portrait/.test(t)) {
      b.ellipse(cx, y + h * 0.44, w * 0.2, h * 0.34, INK, { fill: 'none', sw: 2 })
      b.line(cx - w * 0.2, y + h * 0.4, cx + w * 0.2, y + h * 0.4, DIM, { dash: '4 3' })
      b.circle(cx - w * 0.08, y + h * 0.4, 3, INK)
      b.circle(cx + w * 0.08, y + h * 0.4, 3, INK)
      b.path(`M${cx} ${y + h * 0.44} L${cx - 4} ${y + h * 0.56} L${cx + 4} ${y + h * 0.56}`, INK, { fill: 'none' })
      b.path(`M${cx - 12} ${y + h * 0.66} Q${cx} ${y + h * 0.7} ${cx + 12} ${y + h * 0.66}`, INK, { fill: 'none' })
    } else {
      figure(b, cx, ground, h - 26, /seated|meditation/.test(t) ? 'seated' : /profile|procession/.test(t) ? 'profile' : /contrapposto/.test(t) ? 'contrapposto' : 'standing')
      b.line(x + 14, ground, x + w - 14, ground, DIM)
    }
    return
  }
  if (has(/landscape|mountain|tree|garden|forest|river|lake|shore|field|view|scene|motif/)) {
    b.circle(x + w - 34, y + 26, 13, AMBER, { fill: 'none', sw: 2 })
    b.polygon(`${x + 8},${ground - 18} ${x + w * 0.36},${y + 30} ${x + w * 0.58},${ground - 18}`, INK, { fill: 'none', sw: 2 })
    b.polygon(`${x + w * 0.44},${ground - 18} ${x + w * 0.68},${y + 48} ${x + w - 8},${ground - 18}`, DIM, { fill: 'none' })
    b.path(`M${x + 8} ${ground - 6} Q${cx} ${ground - 22} ${x + w - 8} ${ground - 6}`, TEAL, { fill: 'none', sw: 2 })
    // Tree.
    b.line(x + 30, ground - 8, x + 30, ground - 38, INK, { sw: 3 })
    b.circle(x + 30, ground - 52, 17, TEAL, { fill: 'none', sw: 2 })
    return
  }
  if (has(/boat|canoe|ship|voyag|sail|sea|ocean|island|coast|swell|stars|birds|currents/)) {
    b.path(`M${cx - 52} ${ground - 26} Q${cx} ${ground - 6} ${cx + 52} ${ground - 26} L${cx + 40} ${ground - 38} L${cx - 40} ${ground - 38} Z`, INK, { fill: 'none', sw: 2 })
    b.line(cx, ground - 38, cx, y + 22, INK, { sw: 2 })
    b.polygon(`${cx},${y + 22} ${cx},${ground - 42} ${cx + 36},${ground - 42}`, ACCENT, { fill: 'none' })
    for (let i = 0; i < 3; i++) b.path(`M${x + 12 + i * 8} ${ground + 2} q12 -8 24 0 q12 8 24 0 q12 -8 24 0`, TEAL, { fill: 'none' })
    b.circle(x + 30, y + 24, 2.5, AMBER); b.circle(x + 52, y + 16, 2.5, AMBER); b.circle(x + w - 30, y + 20, 2.5, AMBER)
    return
  }
  if (has(/camera|photograph|photo|film|cinema|lens|projector|screen|video/)) {
    b.rect(cx - 42, y + 30, 62, 44, INK, { fill: 'none', sw: 2 })
    b.polygon(`${cx + 20},${y + 40} ${cx + 52},${y + 28} ${cx + 52},${y + 76} ${cx + 20},${y + 64}`, ACCENT, { fill: 'none', sw: 2 })
    b.circle(cx - 12, y + 52, 13, INK, { fill: 'none', sw: 2 })
    b.circle(cx - 12, y + 52, 6, ACCENT, { fill: 'none' })
    b.line(cx - 20, y + 74, cx - 34, ground, DIM)
    b.line(cx - 4, y + 74, cx + 8, ground, DIM)
    return
  }
  if (has(/poster|print|page|book|scroll|sheet|paper|card|label|text|letter|type|journal|magazine|catalogue/)) {
    b.rect(cx - 34, y + 12, 68, h - 30, INK, { fill: 'none', sw: 2 })
    b.circle(cx, y + 38, 13, AMBER, { fill: 'none', sw: 2 })
    for (let i = 0; i < 4; i++) b.line(cx - 24, y + 62 + i * 11, cx + 24 - (i % 2) * 12, y + 62 + i * 11, DIM, { sw: 2 })
    return
  }
  if (has(/chair|kettle|object|product|furniture|table|bench|stool/)) {
    if (/kettle/.test(t)) {
      b.path(`M${cx - 30} ${ground - 8} C${cx - 34} ${ground - 44} ${cx - 16} ${ground - 58} ${cx} ${ground - 58} C${cx + 16} ${ground - 58} ${cx + 34} ${ground - 44} ${cx + 30} ${ground - 8} Z`, INK, { fill: 'none', sw: 2 })
      b.path(`M${cx + 28} ${ground - 40} L${cx + 50} ${ground - 58}`, INK, { sw: 4 })
      b.path(`M${cx - 28} ${ground - 48} Q${cx - 52} ${ground - 30} ${cx - 30} ${ground - 16}`, INK, { fill: 'none', sw: 2 })
      b.circle(cx, ground - 64, 6, ACCENT, { fill: 'none' })
    } else {
      b.line(cx - 26, y + 18, cx - 26, ground, INK, { sw: 3 })
      b.line(cx - 26, y + 30, cx + 22, y + 30, INK, { sw: 3 })
      b.line(cx - 30, ground - 34, cx + 30, ground - 34, INK, { sw: 4 })
      b.line(cx + 24, ground - 34, cx + 24, ground, INK, { sw: 3 })
      b.line(cx - 26, ground - 34, cx - 26, ground, INK, { sw: 3 })
    }
    return
  }
  if (has(/animal|horse|bird|fish|dog|deer|bull|lion/)) {
    b.ellipse(cx, ground - 42, 42, 20, INK, { fill: 'none', sw: 2 })
    b.path(`M${cx + 36} ${ground - 52} L${cx + 58} ${ground - 72} L${cx + 66} ${ground - 62} L${cx + 46} ${ground - 42}`, INK, { fill: 'none', sw: 2 })
    b.circle(cx + 58, ground - 66, 3, INK)
    for (const lx of [-30, -14, 20, 34]) b.line(cx + lx, ground - 26, cx + lx, ground, INK, { sw: 3 })
    b.path(`M${cx - 42} ${ground - 50} Q${cx - 58} ${ground - 30} ${cx - 50} ${ground - 12}`, INK, { fill: 'none', sw: 2 })
    return
  }
  if (has(/sun|light|shadow|lamp|fire|flame|heat/)) {
    b.circle(cx, y + 40, 18, AMBER, { fill: 'none', sw: 2 })
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4
      b.line(cx + 24 * Math.cos(a), y + 40 + 24 * Math.sin(a), cx + 34 * Math.cos(a), y + 40 + 34 * Math.sin(a), AMBER, { sw: 2 })
    }
    b.polygon(`${cx - 14},${ground} ${cx + 44},${ground} ${cx + 14},${ground - 34} ${cx - 14},${ground - 34}`, DIM, { fill: grey(0.35), opacity: 0.5, stroke: 'none' })
    b.rect(cx - 14, ground - 34, 28, 34, INK, { fill: 'none', sw: 2 })
    return
  }
  if (has(/water|rain|river|flood|drain|well|channel|wave/)) {
    for (let r = 0; r < 4; r++) {
      b.path(`M${x + 16} ${y + 34 + r * 16} q14 -10 28 0 q14 10 28 0 q14 -10 28 0 q14 10 28 0`, TEAL, { fill: 'none', sw: 2 })
    }
    return
  }
  if (has(/block|stone|carv|quarry|megalith|stela|monument|sculpture|statue|head.*colossal|colossal/)) {
    b.polygon(`${cx - 30},${ground} ${cx - 24},${y + 22} ${cx + 26},${y + 16} ${cx + 34},${ground}`, INK, { fill: 'none', sw: 2 })
    b.circle(cx - 6, y + 46, 4, DIM, { fill: 'none' })
    b.circle(cx + 12, y + 46, 4, DIM, { fill: 'none' })
    b.path(`M${cx - 10} ${y + 66} Q${cx + 2} ${y + 72} ${cx + 14} ${y + 66}`, DIM, { fill: 'none' })
    b.path(`M${cx - 24} ${y + 22} L${cx - 6} ${y + 40} L${cx - 14} ${ground - 20}`, DIM, { dash: '4 3', fill: 'none' })
    return
  }
  if (has(/city|town|urban|street|skyline|settlement|village|district|quarters/)) {
    const heights = [0.45, 0.7, 0.55, 0.85, 0.5, 0.65]
    heights.forEach((hh, i) => {
      const bw = (w - 24) / heights.length
      const bx = x + 12 + i * bw
      b.rect(bx + 2, ground - h * hh, bw - 4, h * hh, INK, { fill: 'none', sw: 2 })
      for (let r = 0; r < 3; r++) b.rect(bx + 7, ground - h * hh + 8 + r * 16, 7, 9, ACCENT, { fill: 'none' })
    })
    b.line(x + 8, ground, x + w - 8, ground, INK, { sw: 2 })
    return
  }
  if (has(/coin|money|price|market|auction|gold|silver|brass|metal|ivory/)) {
    b.circle(cx, y + h * 0.44, Math.min(w, h) * 0.3, AMBER, { fill: 'none', sw: 3 })
    b.circle(cx, y + h * 0.44, Math.min(w, h) * 0.22, AMBER, { fill: 'none' })
    figure(b, cx, y + h * 0.44 + Math.min(w, h) * 0.16, Math.min(w, h) * 0.34, 'profile', AMBER)
    return
  }
  if (has(/weave|textile|cloth|fabric|tapestry|thread|warp|weft|loom|stitch|sew|garment|dress|wrapped|draped|tailored/)) {
    for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) {
      const over = (r + c) % 2 === 0
      b.rect(x + 22 + c * ((w - 44) / 6), y + 20 + r * ((h - 44) / 5), (w - 44) / 6 - 2, (h - 44) / 5 - 2,
        over ? ACCENT : AMBER, { fill: over ? 'var(--surface2)' : 'var(--amber-bg)' })
    }
    return
  }
  if (has(/hand|tool|brush|pencil|needle|knife|gouge|spoon|brayer|squeegee/)) {
    b.rect(x + 18, ground - 16, w - 36, 10, INK, { fill: 'none' })
    handTool(b, cx + 10, ground - 18, 48, t)
    return
  }
  if (has(/eye|gaze|look|vision|sight/)) {
    b.path(`M${x + 18} ${y + h / 2} Q${cx} ${y + 14} ${x + w - 18} ${y + h / 2} Q${cx} ${y + h - 14} ${x + 18} ${y + h / 2} Z`, INK, { fill: 'none', sw: 2 })
    b.circle(cx, y + h / 2, 17, ACCENT, { fill: 'none', sw: 2 })
    b.circle(cx, y + h / 2, 7, INK)
    return
  }
  if (has(/color|colour|hue|pigment|paint|dye|swatch|palette/)) {
    const hues = [0, 45, 90, 150, 210, 270, 330]
    hues.forEach((hue, i) => {
      b.rect(x + 16 + i * ((w - 32) / hues.length), y + 26, (w - 32) / hues.length - 3, h - 56, INK,
        { fill: `hsl(${hue} 70% 52%)`, stroke: 'none' })
    })
    return
  }
  if (has(/grid|pattern|tile|mosaic|ornament|geometric|repeat/)) {
    for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) {
      const px = x + 20 + c * ((w - 40) / 5)
      const py = y + 16 + r * ((h - 36) / 4)
      const s2 = Math.min((w - 40) / 5, (h - 36) / 4) - 4
      if ((r + c) % 2 === 0) b.polygon(`${px + s2 / 2},${py} ${px + s2},${py + s2 / 2} ${px + s2 / 2},${py + s2} ${px},${py + s2 / 2}`, ACCENT, { fill: 'none' })
      else b.circle(px + s2 / 2, py + s2 / 2, s2 / 2.4, AMBER, { fill: 'none' })
    }
    return
  }
  if (has(/sphere|circle|round|disc|disk|ball|globe|world/)) {
    b.circle(cx, y + h / 2, Math.min(w, h) * 0.34, INK, { fill: 'none', sw: 2 })
    b.ellipse(cx, y + h / 2, Math.min(w, h) * 0.16, Math.min(w, h) * 0.34, DIM, { fill: 'none' })
    b.ellipse(cx, y + h / 2, Math.min(w, h) * 0.34, Math.min(w, h) * 0.13, DIM, { fill: 'none' })
    return
  }
  if (has(/cube|box|block form|form|volume|mass|shape/)) {
    const s2 = Math.min(w, h) * 0.42
    const ox = s2 * 0.36
    const oy = -s2 * 0.28
    b.rect(cx - s2 / 2, ground - s2, s2, s2, INK, { fill: 'none', sw: 2 })
    b.rect(cx - s2 / 2 + ox, ground - s2 + oy, s2, s2, DIM, { fill: 'none' })
    for (const [px, py] of [[-s2 / 2, -s2], [s2 / 2, -s2], [s2 / 2, 0], [-s2 / 2, 0]] as const) {
      b.line(cx + px, ground + py, cx + px + ox, ground + py + oy, DIM)
    }
    return
  }
  // Abstract composition fallback: still a drawn arrangement of
  // shapes whose relations (overlap, scale, position) are visible.
  b.circle(cx - w * 0.16, y + h * 0.42, Math.min(w, h) * 0.24, ACCENT, { fill: 'none', sw: 2 })
  b.rect(cx - w * 0.02, y + h * 0.3, w * 0.34, h * 0.44, AMBER, { fill: 'none', sw: 2 })
  b.polygon(`${cx - w * 0.3},${ground - 6} ${cx + w * 0.05},${y + h * 0.52} ${cx + w * 0.34},${ground - 6}`, TEAL, { fill: 'none', sw: 2 })
  b.line(x + 14, ground, x + w - 14, ground, DIM)
}

interface Ctx {
  labels: string[]
  subject: string
  spec: string
}

type Renderer = (b: B, ctx: Ctx) => number

const cleanLabels = (labels: string[], max = 8): string[] => {
  const seen = new Set<string>()
  const out: string[] = []
  for (let label of labels) {
    label = label
      .replace(/\s+(?:as|with|showing|labelled|labeled|marked|drawn)\b.*$/i, '')
      .replace(/^(?:a|an|the)\s+/i, '')
      .trim()
    if (!label || label.length > 64) continue
    const key = label.toLowerCase()
    if (seen.has(key)) continue
    seen.add(key)
    out.push(cap(label))
    if (out.length >= max) break
  }
  return out
}

/** Panel grid with a drawn scene + wrapped caption per label. */
function panelGrid(b: B, items: string[], context: string, cols?: number): number {
  const n = Math.max(1, items.length)
  const c = cols ?? (n <= 2 ? n : n <= 4 ? 2 : 3)
  const rows = Math.ceil(n / c)
  const gap = 14
  const pw = (W - 32 - gap * (c - 1)) / c
  const sceneH = c === 1 ? 210 : c === 2 ? 168 : 138
  let y = 16
  for (let r = 0; r < rows; r++) {
    let rowH = 0
    for (let col = 0; col < c; col++) {
      const i = r * c + col
      if (i >= n) break
      const x = 16 + col * (pw + gap)
      const labelH = wrapText(items[i], pw - 16, 13).length * 16
      const ph = sceneH + labelH + 18
      rowH = Math.max(rowH, ph)
      b.panel(x, y, pw, ph)
      scene(b, x + 8, y + 8, pw - 16, sceneH, items[i], context)
      b.label(x + 8, y + sceneH + 10, pw - 16, items[i], { size: 13, weight: 600 })
    }
    y += rowH + gap
  }
  return y
}

const drawWorksheet: Renderer = (b, ctx) => {
  if (/value-map/i.test(ctx.spec)) {
    // Blank frame + tone legends + area bars.
    b.rect(36, 30, 380, 250, INK, { fill: 'none', sw: 2 })
    b.text(226, 22, 'Value map — block the big shapes', { size: 13, weight: 600 })
    b.path('M60 250 L170 110 L250 190 L320 90 L396 250 Z', DIM, { fill: grey(0.18) })
    b.circle(330, 92, 30, DIM, { fill: grey(0.45) })
    b.rect(60, 210, 336, 40, DIM, { fill: grey(0.7), opacity: 0.55, stroke: 'none' })
    let y = 44
    b.text(452, y, '3-tone legend', { size: 13, anchor: 'start', weight: 600 })
    ;[0.12, 0.5, 0.88].forEach((v, i) => {
      b.rect(452 + i * 62, y + 10, 54, 34, INK, { fill: grey(v) })
    })
    y += 86
    b.text(452, y, '4-tone legend', { size: 13, anchor: 'start', weight: 600 })
    ;[0.08, 0.36, 0.64, 0.92].forEach((v, i) => {
      b.rect(452 + i * 62, y + 10, 54, 34, INK, { fill: grey(v) })
    })
    y += 86
    b.text(452, y, 'Area proportion', { size: 13, anchor: 'start', weight: 600 })
    ;[['light', 0.45, 0.12], ['mid', 0.35, 0.5], ['dark', 0.2, 0.88]].forEach(([name, frac, v], i) => {
      const yy = y + 12 + i * 26
      b.rect(452, yy, 230 * (frac as number), 17, INK, { fill: grey(v as number) })
      b.text(458 + 230 * (frac as number), yy + 13, `${name} ${Math.round((frac as number) * 100)}%`, { size: 12, anchor: 'start' })
    })
    return 312
  }
  // Slow-looking worksheet: timeline bar over three columns.
  const cols = cleanLabels(ctx.labels, 3)
  const stages: [string, string][] = [
    ['0–3 min', 'Describe only'],
    ['3–7 min', 'Infer, with evidence'],
    ['7–10 min', 'Judge, with criteria'],
  ]
  let x = 36
  stages.forEach(([time, what], i) => {
    const w = (W - 72) / 3
    b.rect(x, 26, w - 6, 44, [TEAL, AMBER, ACCENT][i], { fill: 'none', sw: 2, round: 6 })
    b.text(x + (w - 6) / 2, 45, time, { size: 14, weight: 700 })
    b.text(x + (w - 6) / 2, 63, what, { size: 12, cls: 'art-svg-text-dim' })
    if (i < 2) b.arrow(x + w - 8, 48, x + w + 2, 48, DIM)
    x += w
  })
  const prompts: Record<string, string[]> = {
    observation: ['What is literally there?', 'Shapes, colours, marks, scale', 'No meaning words yet'],
    inference: ['What might it mean?', 'Tie each claim to a seen detail', 'Name a rival reading'],
    judgment: ['How well does it work?', 'State your criteria first', 'What would change your mind?'],
  }
  cols.forEach((col, i) => {
    const w = (W - 72 - 24) / 3
    const cx0 = 36 + i * (w + 12)
    b.panel(cx0, 92, w, 218)
    b.rect(cx0, 92, w, 38, [TEAL, AMBER, ACCENT][i], { fill: 'none', sw: 2, round: 6 })
    b.text(cx0 + w / 2, 117, col, { size: 15, weight: 700 })
    const lines = prompts[col.toLowerCase()] ?? ['Write what you notice', 'Support it with evidence']
    let ly = 150
    for (const line of lines) {
      ly += b.label(cx0 + 12, ly, w - 24, line, { size: 12.5, anchor: 'start' }) + 8
      b.line(cx0 + 12, ly, cx0 + w - 12, ly, DIM, { dash: '2 4' })
      ly += 16
    }
  })
  return 330
}

const drawEyePath: Renderer = (b) => {
  b.rect(70, 36, 580, 250, INK, { fill: 'none', sw: 2 })
  // Faint composition the path is traced over.
  b.circle(520, 110, 44, DIM, { fill: 'none', dash: '5 4' })
  b.polygon('110,260 260,120 400,260', DIM, { fill: 'none', dash: '5 4' })
  b.rect(150, 190, 90, 70, DIM, { fill: 'none', dash: '5 4' })
  const pts: [number, number][] = [[180, 220], [300, 150], [430, 190], [520, 110], [560, 220], [380, 250]]
  b.polyline(pts.map(([px, py]) => `${px},${py}`).join(' '), ACCENT, { dash: '6 4', sw: 2 })
  pts.forEach(([px, py], i) => {
    b.circle(px, py, 13, ACCENT, { fill: 'var(--surface)' })
    b.text(px, py + 4, String(i + 1), { size: 12, weight: 700 })
    if (i < pts.length - 1) {
      const [nx, ny] = pts[i + 1]
      b.arrow(px + (nx - px) * 0.72, py + (ny - py) * 0.72, px + (nx - px) * 0.84, py + (ny - py) * 0.84, ACCENT)
    }
  })
  b.label(70, 296, 580, 'Numbered fixations in order, joined by saccade arrows — overlay on any reproduction', { size: 13 })
  return 340
}

const drawMarkPanels: Renderer = (b, ctx) => {
  const items = /hand drawn three ways/i.test(ctx.spec)
    ? ['Blind contour', 'Modified contour', 'Gesture']
    : ['Contour', 'Hatching / cross-hatching', 'Calligraphic swelling stroke', 'Implied line']
  const c = items.length
  const pw = (W - 32 - 14 * (c - 1)) / c
  items.forEach((item, i) => {
    const x = 16 + i * (pw + 14)
    b.panel(x, 16, pw, 216)
    const cx = x + pw / 2
    if (/blind contour/i.test(item)) {
      // Wandering single line, eye never on page.
      b.path(`M${cx - 40} 170 C${cx - 55} 90 ${cx - 10} 60 ${cx + 18} 84 C${cx + 48} 110 ${cx + 30} 160 ${cx - 6} 176 C${cx - 30} 186 ${cx - 44} 182 ${cx - 40} 170`, INK, { fill: 'none', sw: 2 })
      b.text(cx, 52, 'eyes on hand only', { size: 11, cls: 'art-svg-text-dim' })
    } else if (/modified contour/i.test(item)) {
      b.path(`M${cx - 38} 176 L${cx - 38} 92 Q${cx - 38} 58 ${cx} 58 Q${cx + 38} 58 ${cx + 38} 92 L${cx + 38} 176`, INK, { fill: 'none', sw: 2 })
      for (let f = -1; f <= 1; f++) b.line(cx + f * 20, 66, cx + f * 20, 96, DIM)
      b.text(cx, 52, 'glance, then draw', { size: 11, cls: 'art-svg-text-dim' })
    } else if (/gesture/i.test(item)) {
      b.path(`M${cx - 44} 176 C${cx - 10} 70 ${cx + 6} 60 ${cx + 40} 84`, INK, { fill: 'none', sw: 4 })
      b.path(`M${cx - 30} 186 C${cx} 110 ${cx + 22} 120 ${cx + 46} 160`, DIM, { fill: 'none', sw: 2 })
      b.text(cx, 52, 'whole movement, fast', { size: 11, cls: 'art-svg-text-dim' })
    } else if (/contour/i.test(item)) {
      b.path(`M${cx - 42} 176 C${cx - 46} 96 ${cx - 16} 62 ${cx + 14} 70 C${cx + 46} 78 ${cx + 44} 140 ${cx + 26} 176`, INK, { fill: 'none', sw: 2.5 })
      b.line(cx - 52, 182, cx + 52, 182, DIM)
    } else if (/hatching/i.test(item)) {
      for (let l = 0; l < 7; l++) b.line(cx - 48 + l * 4, 176, cx - 6 + l * 9, 74, INK, { sw: 1.6 })
      for (let l = 0; l < 5; l++) b.line(cx + 2 + l * 10, 176, cx - 34 + l * 10, 104, DIM, { sw: 1.4 })
    } else if (/calligraphic/i.test(item)) {
      b.path(`M${cx - 52} 160 C${cx - 20} 84 ${cx + 22} 70 ${cx + 52} 96 C${cx + 24} 108 ${cx - 16} 128 ${cx - 44} 172 Z`, INK, { fill: 'var(--text)' })
    } else {
      // Implied line: dots + gaze arrow.
      for (let d2 = 0; d2 < 6; d2++) b.circle(cx - 52 + d2 * 17, 150 - d2 * 13, 3.5, ACCENT)
      figure(b, cx - 44, 196, 74, 'profile')
      b.arrow(cx - 30, 140, cx + 48, 84, AMBER)
      b.circle(cx + 54, 80, 6, AMBER, { fill: 'none', sw: 2 })
    }
    b.label(x + 8, 196, pw - 16, item, { size: 13, weight: 600 })
  })
  return 248
}

const drawShapeForm: Renderer = (b) => {
  const items = ['Shape — flat circle', 'Suggested form — shaded sphere', 'Real form — cross-section']
  items.forEach((item, i) => {
    const pw = (W - 32 - 28) / 3
    const x = 16 + i * (pw + 14)
    const cx = x + pw / 2
    b.panel(x, 16, pw, 240)
    if (i === 0) {
      b.circle(cx, 118, 62, INK, { fill: grey(0.25), sw: 2 })
    } else if (i === 1) {
      for (let r2 = 62; r2 > 8; r2 -= 9) {
        b.circle(cx - (62 - r2) * 0.34, 118 - (62 - r2) * 0.3, r2, INK, { fill: grey(0.12 + (62 - r2) / 90), stroke: 'none' })
      }
      b.circle(cx, 118, 62, INK, { fill: 'none', sw: 2 })
      b.ellipse(cx + 34, 176, 40, 9, INK, { fill: grey(0.55), opacity: 0.6, stroke: 'none' })
      b.arrow(cx - 78, 52, cx - 40, 84, AMBER)
      b.text(cx - 70, 44, 'light', { size: 12, cls: 'art-svg-text-dim' })
    } else {
      b.circle(cx, 118, 62, INK, { fill: 'none', sw: 2 })
      b.path(`M${cx} 56 A62 62 0 0 1 ${cx} 180 Z`, ACCENT, { fill: 'var(--surface2)' })
      for (let l = 0; l < 6; l++) b.line(cx + 6 + l * 9, 66 + l * 4, cx + 6 + l * 9, 170 - l * 4, DIM)
      b.line(cx, 56, cx, 180, ACCENT, { sw: 2 })
      b.text(cx + 30, 204, 'solid inside', { size: 12, cls: 'art-svg-text-dim' })
    }
    b.label(x + 8, 206, pw - 16, item, { size: 13, weight: 600 })
  })
  return 272
}

const drawFigureGround: Renderer = (b) => {
  // Rubin-style reversal: two profiles / one vase.
  b.panel(36, 16, 300, 250)
  b.rect(56, 36, 260, 190, INK, { fill: grey(0.82), stroke: 'none' })
  b.path(
    'M186 44 C160 60 158 84 168 100 L156 116 L170 124 C162 140 170 154 186 160 L186 226 L216 226 L216 160 C232 154 240 140 232 124 L246 116 L234 100 C244 84 242 60 216 44 Z',
    INK, { fill: grey(0.06) },
  )
  b.label(44, 232, 284, 'Vase or two faces — figure and ground swap', { size: 13, weight: 600 })
  b.panel(384, 16, 300, 250)
  for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) {
    const px = 404 + c * 52
    const py = 36 + r * 38
    if ((r + c) % 2 === 0) b.circle(px + 22, py + 16, 15, ACCENT, { fill: 'none', sw: 2 })
    else b.polygon(`${px + 22},${py} ${px + 40},${py + 32} ${px + 4},${py + 32}`, AMBER, { fill: 'none', sw: 2 })
  }
  b.label(392, 232, 284, 'All-over pattern — no focal figure', { size: 13, weight: 600 })
  return 282
}

function valueComposition(b: B, x: number, y: number, w: number, h: number, mode: string): void {
  const dark = /tenebrism/.test(mode)
  const flat = /flat/.test(mode)
  b.rect(x, y, w, h, INK, { fill: dark ? grey(0.92) : flat ? grey(0.35) : grey(0.55), stroke: 'none' })
  // Figure mass, drapery, background arch.
  b.path(`M${x + w * 0.18} ${y + h} L${x + w * 0.3} ${y + h * 0.34} L${x + w * 0.52} ${y + h * 0.34} L${x + w * 0.66} ${y + h} Z`,
    INK, { fill: flat ? grey(0.55) : grey(0.78), stroke: 'none' })
  b.circle(x + w * 0.41, y + h * 0.26, w * 0.09, INK, { fill: flat ? grey(0.2) : grey(0.16), stroke: 'none' })
  if (!flat) {
    b.polygon(`${x + w * 0.41},${y + h * 0.17} ${x + w * 0.52},${y + h * 0.34} ${x + w * 0.3},${y + h * 0.34}`, INK, { fill: grey(0.08), stroke: 'none' })
    b.path(`M${x + w * 0.72} ${y + h} L${x + w * 0.72} ${y + h * 0.3} A${w * 0.13} ${h * 0.2} 0 0 1 ${x + w * 0.98} ${y + h * 0.3} L${x + w * 0.98} ${y + h} Z`,
      INK, { fill: dark ? grey(0.75) : grey(0.3), stroke: 'none', opacity: dark ? 0.9 : 0.7 })
  } else {
    b.rect(x + w * 0.72, y + h * 0.18, w * 0.24, h * 0.82, INK, { fill: grey(0.68), stroke: 'none' })
    b.circle(x + w * 0.84, y + h * 0.34, w * 0.07, INK, { fill: grey(0.12), stroke: 'none' })
  }
  b.rect(x, y, w, h, INK, { fill: 'none', sw: 1.5 })
}

const drawValueScale: Renderer = (b) => {
  b.text(36, 30, 'Nine-step value scale', { size: 14, anchor: 'start', weight: 700 })
  for (let i = 0; i < 9; i++) {
    const x = 36 + i * 72
    b.rect(x, 42, 64, 54, INK, { fill: grey(i / 8) })
    b.text(x + 32, 114, String(i + 1), { size: 12, cls: 'art-svg-text-dim' })
  }
  b.text(36, 136, 'white', { size: 12, anchor: 'start', cls: 'art-svg-text-dim' })
  b.text(W - 36, 136, 'black', { size: 12, anchor: 'end', cls: 'art-svg-text-dim' })
  const modes = ['Chiaroscuro — gradual modelling', 'Tenebrism — dark ground, lit accents', 'Flat value — few even tones']
  modes.forEach((mode, i) => {
    const pw = (W - 72 - 28) / 3
    const x = 36 + i * (pw + 14)
    valueComposition(b, x, 156, pw, 150, mode.toLowerCase())
    b.label(x, 312, pw, mode, { size: 12.5, weight: 600 })
  })
  return 368
}

const drawColorSolid: Renderer = (b) => {
  const cx = 300
  const cy = 196
  // Hue ring in real colour.
  const hues = 12
  for (let i = 0; i < hues; i++) {
    const a0 = (i / hues) * Math.PI * 2 - Math.PI / 2
    const a1 = ((i + 1) / hues) * Math.PI * 2 - Math.PI / 2
    const rOut = 148
    const rIn = 96
    const p = (r: number, a: number) => `${cx + r * Math.cos(a)},${cy + r * Math.sin(a) * 0.52}`
    b.path(
      `M${p(rIn, a0)} L${p(rOut, a0)} A${rOut} ${rOut * 0.52} 0 0 1 ${p(rOut, a1)} L${p(rIn, a1)} A${rIn} ${rIn * 0.52} 0 0 0 ${p(rIn, a0)} Z`,
      INK, { fill: `hsl(${i * 30} 75% 52%)`, stroke: 'var(--surface)', sw: 1.5 },
    )
  }
  // Value axis through the ring: white top, black bottom.
  for (let i = 0; i < 9; i++) {
    b.rect(cx - 17, 34 + i * 36, 34, 36, INK, { fill: grey(i / 8) })
  }
  b.text(cx, 24, 'white', { size: 12, cls: 'art-svg-text-dim' })
  b.text(cx, 374, 'black', { size: 12, cls: 'art-svg-text-dim' })
  b.line(cx, 34, cx, 358, INK, { sw: 1.5 })
  // Chroma radius: grey centre to saturated edge, drawn as steps.
  const ry = cy + 96 * 0.52 + 44
  for (let i = 0; i < 6; i++) {
    b.rect(120 + i * 52, ry, 46, 30, INK, { fill: `hsl(210 ${i * 18}% ${52 - i * 2}%)` })
  }
  b.arrow(120, ry + 46, 120 + 6 * 52 - 6, ry + 46, ACCENT)
  b.text(120, ry + 66, 'neutral grey', { size: 12, anchor: 'start', cls: 'art-svg-text-dim' })
  b.text(120 + 6 * 52 - 6, ry + 66, 'full chroma', { size: 12, anchor: 'end', cls: 'art-svg-text-dim' })
  // Labels with leaders.
  b.arrow(500, 110, cx + 118, cy - 52, DIM)
  b.label(500, 84, 196, 'Hue — around the ring', { size: 13, anchor: 'start', weight: 600 })
  b.arrow(500, 196, cx + 20, 196, DIM)
  b.label(500, 172, 196, 'Value — up and down the axis', { size: 13, anchor: 'start', weight: 600 })
  b.arrow(500, 300, cx + 130, cy + 34, DIM)
  b.label(500, 276, 196, 'Chroma — outward from grey', { size: 13, anchor: 'start', weight: 600 })
  b.label(36, 84, 150, 'Munsell-style solid', { size: 14, anchor: 'start', weight: 700 })
  b.label(36, 112, 150, 'Every colour has a hue, a value and a chroma', { size: 12, anchor: 'start', cls: 'art-svg-text-dim' })
  return ry + 84
}

const drawColorMixing: Renderer = (b) => {
  const tri = (cx: number, cy: number, r: number, fills: string[], labels: string[], blend: string) => {
    const centres: [number, number][] = [[cx, cy - r * 0.52], [cx - r * 0.55, cy + r * 0.4], [cx + r * 0.55, cy + r * 0.4]]
    centres.forEach(([px, py], i) => {
      b.circle(px, py, r * 0.62, INK, { fill: fills[i], opacity: 0.72, stroke: 'none' })
    })
    centres.forEach(([px, py], i) => {
      b.text(px + (i === 0 ? 0 : i === 1 ? -r * 0.34 : r * 0.34), py + (i === 0 ? -r * 0.34 : r * 0.42), labels[i], { size: 13, weight: 700 })
    })
    b.text(cx, cy + 6, blend, { size: 12, weight: 700, cls: 'art-svg-text' })
  }
  b.label(36, 18, 300, 'Additive — light adds', { size: 14, weight: 700 })
  tri(186, 168, 118, ['#e5322d', '#2da84a', '#2456d6'], ['R', 'G', 'B'], 'white')
  b.label(36, 292, 300, 'Screens and stage light: all three together make white', { size: 12.5, cls: 'art-svg-text-dim' })
  b.line(360, 40, 360, 320, DIM, { dash: '4 4' })
  b.label(384, 18, 300, 'Subtractive — pigment subtracts', { size: 14, weight: 700 })
  tri(534, 168, 118, ['#18a7b8', '#c2187a', '#e8b400'], ['C', 'M', 'Y'], 'dark')
  b.label(384, 292, 300, 'Print and paint: each layer absorbs more light', { size: 12.5, cls: 'art-svg-text-dim' })
  return 344
}

const drawColorInteraction: Renderer = (b, ctx) => {
  const orange = /orange/.test(ctx.spec.toLowerCase())
  const sample = orange ? 'hsl(28 85% 52%)' : grey(0.5)
  // Same sample on two grounds.
  b.label(36, 14, 320, 'One identical sample, two grounds', { size: 14, weight: 700 })
  b.rect(52, 52, 140, 150, INK, { fill: orange ? 'hsl(210 70% 38%)' : grey(0.88) })
  b.rect(96, 96, 52, 62, INK, { fill: sample, stroke: 'none' })
  b.rect(208, 52, 140, 150, INK, { fill: orange ? 'hsl(45 90% 62%)' : grey(0.14) })
  b.rect(252, 96, 52, 62, INK, { fill: sample, stroke: 'none' })
  b.label(36, 212, 320, orange ? 'Same orange chip — it shifts against blue and against yellow' : 'Same mid-grey — it looks darker on white, lighter on black', { size: 12.5, cls: 'art-svg-text-dim' })
  // Two different samples made to match.
  b.label(384, 14, 320, 'Two different samples, made to match', { size: 14, weight: 700 })
  b.rect(400, 52, 140, 150, INK, { fill: grey(0.2) })
  b.rect(444, 96, 52, 62, INK, { fill: grey(0.62), stroke: 'none' })
  b.rect(556, 52, 140, 150, INK, { fill: grey(0.85) })
  b.rect(600, 96, 52, 62, INK, { fill: grey(0.42), stroke: 'none' })
  b.label(384, 212, 320, 'Different greys can be made to look the same by their grounds', { size: 12.5, cls: 'art-svg-text-dim' })
  b.label(36, 262, W - 72, 'Colour is relational: judge a colour against its surround, never alone', { size: 13, weight: 600 })
  return 306
}

const drawSwatchBars: Renderer = (b) => {
  const rows: [string, string[], string][] = [
    ['Complementary adjacency', ['hsl(222 70% 45%)', 'hsl(42 92% 52%)'], 'opposites intensify each other'],
    ['Analogous adjacency', ['hsl(160 55% 42%)', 'hsl(190 65% 45%)', 'hsl(222 70% 45%)'], 'neighbours sit quietly together'],
    ['Extension — small accent', ['hsl(222 55% 42%)', 'hsl(42 92% 52%)'], 'a little complement balances a lot of blue'],
    ['Extension — equal areas', ['hsl(222 70% 45%)', 'hsl(42 92% 52%)'], 'equal opposites fight'],
  ]
  let y = 26
  rows.forEach(([name, fills, note], ri) => {
    b.label(36, y, 210, name, { size: 13, anchor: 'start', weight: 600 })
    const bx = 262
    const bw = 250
    if (ri === 2) {
      b.rect(bx, y, bw * 0.82, 38, INK, { fill: fills[0], stroke: 'none' })
      b.rect(bx + bw * 0.82, y, bw * 0.18, 38, INK, { fill: fills[1], stroke: 'none' })
    } else {
      fills.forEach((fill, i) => {
        b.rect(bx + i * (bw / fills.length), y, bw / fills.length - 2, 38, INK, { fill, stroke: 'none' })
      })
    }
    b.label(528, y + 4, 168, note, { size: 12, anchor: 'start', cls: 'art-svg-text-dim' })
    y += 62
  })
  return y + 8
}

const drawSymmetry: Renderer = (b) => {
  const items = ['Translation', 'Rotation', 'Reflection', 'Glide reflection']
  const pw = (W - 32 - 42) / 4
  const motif = (cx: number, cy: number, rot: number, flip: boolean, cls: string) => {
    const s2 = flip ? -1 : 1
    const pts: [number, number][] = [[0, -20], [14, 8], [4, 8], [10, 20], [-10, 20], [-4, 8], [-14, 8]]
    const rad = (rot * Math.PI) / 180
    const str = pts.map(([px, py]) => {
      const rx = (px * s2) * Math.cos(rad) - py * Math.sin(rad)
      const ry = (px * s2) * Math.sin(rad) + py * Math.cos(rad)
      return `${cx + rx},${cy + ry}`
    }).join(' ')
    b.polygon(str, cls, { fill: 'none', sw: 2 })
  }
  items.forEach((item, i) => {
    const x = 16 + i * (pw + 14)
    const cx = x + pw / 2
    b.panel(x, 16, pw, 208)
    if (i === 0) {
      motif(cx - 38, 92, 0, false, ACCENT); motif(cx, 92, 0, false, ACCENT); motif(cx + 38, 92, 0, false, ACCENT)
      b.arrow(cx - 38, 140, cx + 38, 140, DIM)
    } else if (i === 1) {
      motif(cx, 62, 0, false, ACCENT); motif(cx + 34, 104, 90, false, ACCENT)
      motif(cx, 146, 180, false, ACCENT); motif(cx - 34, 104, 270, false, ACCENT)
      b.circle(cx, 104, 4, AMBER)
    } else if (i === 2) {
      motif(cx - 30, 104, 0, false, ACCENT); motif(cx + 30, 104, 0, true, AMBER)
      b.line(cx, 44, cx, 168, DIM, { dash: '5 4' })
    } else {
      motif(cx - 40, 84, 0, false, ACCENT); motif(cx, 124, 0, true, AMBER); motif(cx + 40, 84, 0, false, ACCENT)
      b.line(x + 16, 104, x + pw - 16, 104, DIM, { dash: '5 4' })
      b.arrow(x + 20, 162, x + pw - 20, 162, DIM)
    }
    b.label(x + 6, 182, pw - 12, item, { size: 13, weight: 600 })
  })
  b.label(16, 236, W - 32, 'One motif, four symmetry operations — plus edge and corner adaptation where the pattern meets a border', { size: 12.5, cls: 'art-svg-text-dim' })
  return 282
}

const drawBalance: Renderer = (b) => {
  const items = ['Symmetrical', 'Asymmetrical', 'Radial']
  const pw = (W - 32 - 28) / 3
  items.forEach((item, i) => {
    const x = 16 + i * (pw + 14)
    const cx = x + pw / 2
    b.panel(x, 16, pw, 232)
    if (i === 2) {
      for (let k = 0; k < 8; k++) {
        const a = (k * Math.PI) / 4
        b.line(cx, 116, cx + 62 * Math.cos(a), 116 + 62 * Math.sin(a), ACCENT, { sw: 2 })
        b.circle(cx + 70 * Math.cos(a), 116 + 70 * Math.sin(a), 9, AMBER, { fill: 'none', sw: 2 })
      }
      b.circle(cx, 116, 14, INK, { fill: 'none', sw: 2 })
    } else {
      b.line(x + 22, 96, x + pw - 22, 96, INK, { sw: 3 })
      b.polygon(`${cx - 16},168 ${cx + 16},168 ${cx},104`, INK, { fill: 'none', sw: 2 })
      b.text(cx, 188, 'fulcrum', { size: 11, cls: 'art-svg-text-dim' })
      if (i === 0) {
        b.rect(cx - 74, 52, 44, 44, ACCENT, { fill: 'none', sw: 2 })
        b.rect(cx + 30, 52, 44, 44, ACCENT, { fill: 'none', sw: 2 })
        b.line(cx, 30, cx, 96, DIM, { dash: '5 4' })
      } else {
        b.rect(cx - 82, 40, 56, 56, ACCENT, { fill: 'none', sw: 2 })
        b.circle(cx + 62, 76, 20, AMBER, { fill: 'none', sw: 2 })
        b.circle(cx + 30, 82, 12, TEAL, { fill: 'none', sw: 2 })
      }
    }
    b.label(x + 8, 204, pw - 16, `${item} balance`, { size: 13, weight: 600 })
  })
  return 264
}

const drawArmature: Renderer = (b) => {
  const x = 110
  const y = 30
  const w = 500
  const h = 300
  b.rect(x, y, w, h, INK, { fill: 'none', sw: 2 })
  // Thirds + diagonals + centre axes.
  for (const f of [1 / 3, 2 / 3]) {
    b.line(x + w * f, y, x + w * f, y + h, ACCENT, { dash: '6 4' })
    b.line(x, y + h * f, x + w, y + h * f, ACCENT, { dash: '6 4' })
  }
  b.line(x, y, x + w, y + h, DIM)
  b.line(x + w, y, x, y + h, DIM)
  b.line(x + w / 2, y, x + w / 2, y + h, AMBER, { dash: '2 4' })
  b.line(x, y + h / 2, x + w, y + h / 2, AMBER, { dash: '2 4' })
  // Eye path through intersections.
  const pts: [number, number][] = [[x + w / 3, y + h / 3], [x + (2 * w) / 3, y + h / 3], [x + (2 * w) / 3, y + (2 * h) / 3], [x + w / 3, y + (2 * h) / 3]]
  b.polyline(pts.map(([px, py]) => `${px},${py}`).join(' '), TEAL, { sw: 2 })
  pts.forEach(([px, py], i) => b.badge(px, py, i + 1))
  b.label(x, y + h + 12, w, 'Armature: thirds, diagonals and axes over a blank frame; numbered eye path', { size: 13, weight: 600 })
  return y + h + 58
}

const drawSpaceSystems: Renderer = (b) => {
  const items = ['Linear perspective', 'Isometric projection', 'Stacked registers', 'Tilted ground plane']
  const pw = (W - 32 - 14) / 2
  items.forEach((item, i) => {
    const x = 16 + (i % 2) * (pw + 14)
    const y = 16 + Math.floor(i / 2) * 196
    b.panel(x, y, pw, 182)
    const cx = x + pw / 2
    if (i === 0) {
      const vx = cx
      const vy = y + 74
      b.line(x + 18, vy, x + pw - 18, vy, DIM, { dash: '5 4' })
      b.circle(vx, vy, 4, RED)
      for (const [px, py] of [[x + 30, y + 152], [x + pw - 30, y + 152], [x + 30, y + 30], [x + pw - 30, y + 30]] as const) {
        b.line(px, py, vx, vy, ACCENT)
      }
      b.rect(cx - 34, y + 52, 68, 52, INK, { fill: 'none', sw: 2 })
      b.polygon(`${cx - 34},${y + 104} ${cx + 34},${y + 104} ${x + pw - 30},${y + 152} ${x + 30},${y + 152}`, DIM, { fill: 'none' })
      figure(b, cx - 92, y + 150, 62)
      figure(b, cx + 66, y + 118, 34)
    } else if (i === 1) {
      // Isometric town: boxes on a 30-degree grid, no vanishing point.
      const iso = (bx: number, by: number, s2: number, hh: number) => {
        b.polygon(`${bx},${by} ${bx + s2},${by - s2 / 2} ${bx + s2},${by - s2 / 2 - hh} ${bx},${by - hh}`, INK, { fill: 'none', sw: 1.8 })
        b.polygon(`${bx},${by} ${bx - s2},${by - s2 / 2} ${bx - s2},${by - s2 / 2 - hh} ${bx},${by - hh}`, DIM, { fill: 'none' })
        b.polygon(`${bx},${by - hh} ${bx + s2},${by - s2 / 2 - hh} ${bx},${by - s2 - hh} ${bx - s2},${by - s2 / 2 - hh}`, ACCENT, { fill: 'none' })
      }
      iso(cx - 70, y + 140, 44, 52)
      iso(cx + 30, y + 152, 52, 78)
      iso(cx + 96, y + 118, 36, 40)
      figure(b, cx - 118, y + 150, 44)
      figure(b, cx + 118, y + 150, 44)
    } else if (i === 2) {
      for (let r = 0; r < 3; r++) {
        const ry = y + 26 + r * 42
        b.line(x + 18, ry + 34, x + pw - 18, ry + 34, INK, { sw: 2 })
        for (let f = 0; f < 4; f++) figure(b, x + 62 + f * 72, ry + 34, 32, f % 2 ? 'profile' : 'standing')
        b.text(x + pw - 24, ry + 20, `register ${r + 1}`, { size: 10.5, anchor: 'end', cls: 'art-svg-text-dim' })
      }
    } else {
      // Tilted ground: plan tipped up, figures upright on it.
      b.polygon(`${x + 36},${y + 150} ${x + pw - 36},${y + 150} ${x + pw - 76},${y + 44} ${x + 76},${y + 44}`, TEAL, { fill: 'none', sw: 2 })
      for (let l = 1; l < 4; l++) {
        const fy = y + 44 + l * 26
        b.line(x + 76 - l * 10, fy, x + pw - 76 + l * 10, fy, DIM, { dash: '4 3' })
      }
      figure(b, cx - 70, y + 96, 40)
      figure(b, cx + 10, y + 122, 48)
      figure(b, cx + 84, y + 148, 56)
      b.rect(cx - 30, y + 52, 44, 30, INK, { fill: 'none', sw: 2 })
      b.polygon(`${cx - 34},${y + 52} ${cx - 8},${y + 34} ${cx + 18},${y + 52}`, INK, { fill: 'none', sw: 2 })
    }
    b.label(x + 8, y + 152, pw - 16, item, { size: 13, weight: 600 })
  })
  return 16 + 2 * 196
}

const drawHandscroll: Renderer = (b, ctx) => {
  const two = /hanging scroll|sanggam/i.test(ctx.spec)
  const scroll = (x: number, y: number, w: number, label: string) => {
    b.rect(x, y, w, 92, INK, { fill: 'none', sw: 2 })
    // Landscape inside, fading with distance.
    b.polygon(`${x + 16},${y + 78} ${x + w * 0.3},${y + 30} ${x + w * 0.48},${y + 78}`, INK, { fill: grey(0.3), opacity: 0.8, stroke: 'none' })
    b.polygon(`${x + w * 0.42},${y + 78} ${x + w * 0.62},${y + 42} ${x + w * 0.8},${y + 78}`, INK, { fill: grey(0.18), opacity: 0.7, stroke: 'none' })
    b.circle(x + w * 0.84, y + 26, 11, AMBER, { fill: 'none', sw: 2 })
    b.path(`M${x + 12} ${y + 84} Q${x + w / 2} ${y + 70} ${x + w - 12} ${y + 84}`, TEAL, { fill: 'none', sw: 2 })
    // Rollers at both ends.
    b.rect(x - 8, y - 8, 10, 108, INK, { fill: 'none', sw: 2, round: 5 })
    b.rect(x + w - 2, y - 8, 10, 108, INK, { fill: 'none', sw: 2, round: 5 })
    b.label(x - 8, y + 104, w + 16, label, { size: 12.5, weight: 600 })
  }
  if (/sanggam/i.test(ctx.spec)) {
    const steps = ['Cut the design', 'Fill with slip', 'Glaze', 'Reduction fire']
    steps.forEach((step, i) => {
      const pw = (W - 32 - 42) / 4
      const x = 16 + i * (pw + 14)
      b.panel(x, 16, pw, 150)
      scene(b, x + 8, 24, pw - 16, 96, i < 3 ? 'celadon vessel bowl' : 'fire flame kiln', '')
      if (i === 0) b.path(`M${x + pw / 2 - 26} 84 L${x + pw / 2 + 26} 60`, RED, { sw: 2, dash: '4 3' })
      if (i === 1) b.path(`M${x + pw / 2 - 26} 84 L${x + pw / 2 + 26} 60`, TEAL, { sw: 5 })
      b.label(x + 6, 126, pw - 12, step, { size: 12.5, weight: 600 })
      if (i < 3) b.arrow(x + pw + 1, 90, x + pw + 13, 90, DIM)
    })
    scroll(120, 196, 480, 'Emaki handscroll unrolling — one scene revealed at a time')
    return 340
  }
  // Moving viewpoint window over a long scroll.
  scroll(46, 44, 628, 'Handscroll: unroll right to left, one arm’s length at a time')
  b.rect(300, 30, 190, 120, RED, { fill: 'none', sw: 2.5, dash: '7 4' })
  b.text(395, 22, 'viewing window now', { size: 12, weight: 700, cls: 'art-svg-text' })
  b.arrow(640, 176, 90, 176, ACCENT)
  b.text(365, 196, 'time and travel move this way', { size: 12.5, cls: 'art-svg-text-dim' })
  if (two) {
    // Hanging scroll on a wall beside it.
    b.line(46, 232, 674, 232, DIM, { dash: '4 4' })
    b.rect(520, 246, 110, 130, INK, { fill: 'none', sw: 2 })
    b.polygon('536,356 575,286 614,356', INK, { fill: grey(0.3), opacity: 0.8, stroke: 'none' })
    b.rect(512, 238, 126, 10, INK, { fill: 'none', round: 5 })
    b.rect(512, 374, 126, 10, INK, { fill: 'none', round: 5 })
    figure(b, 430, 384, 104)
    b.line(442, 316, 516, 300, DIM, { dash: '4 3' })
    b.label(46, 246, 330, 'Hanging scroll: whole image on the wall, seen from a standing distance', { size: 13, anchor: 'start', weight: 600 })
    return 404
  }
  // Atmospheric fading scale.
  b.label(46, 224, 300, 'Atmospheric perspective', { size: 13, anchor: 'start', weight: 700 })
  for (let i = 0; i < 5; i++) {
    const x = 46 + i * 128
    const v = 0.78 - i * 0.16
    b.polygon(`${x},330 ${x + 44},${262 + i * 8} ${x + 92},330`, INK, { fill: grey(v), opacity: 0.9, stroke: 'none' })
    b.text(x + 46, 350, i === 0 ? 'foreground' : i === 4 ? 'distance' : '', { size: 12, cls: 'art-svg-text-dim' })
  }
  b.arrow(46, 366, 660, 366, DIM)
  b.text(353, 386, 'darker and sharper → paler and softer', { size: 12.5, cls: 'art-svg-text-dim' })
  return 404
}

const drawGaze: Renderer = (b) => {
  const items: [string, number][] = [['Outward gaze — meets the viewer', 0], ['Inward gaze — within the picture', 1], ['Averted gaze — refuses the viewer', 2]]
  const pw = (W - 32 - 28) / 3
  items.forEach(([item, mode], i) => {
    const x = 16 + i * (pw + 14)
    const cx = x + pw / 2
    b.panel(x, 16, pw, 236)
    figure(b, cx - 30, 196, 128, mode === 2 ? 'profile' : 'standing')
    if (mode === 0) {
      b.arrow(cx - 18, 92, cx + 66, 150, RED)
      b.circle(cx + 74, 156, 12, INK, { fill: 'none', sw: 2 })
      b.text(cx + 74, 186, 'viewer', { size: 11.5, cls: 'art-svg-text-dim' })
    } else if (mode === 1) {
      figure(b, cx + 58, 196, 104, 'profile')
      b.arrow(cx - 16, 96, cx + 40, 108, ACCENT)
    } else {
      b.arrow(cx - 6, 92, cx + 76, 62, DIM)
      b.line(cx + 52, 150, cx + 84, 182, RED, { sw: 2 })
      b.line(cx + 84, 150, cx + 52, 182, RED, { sw: 2 })
      b.text(cx + 68, 200, 'viewer refused', { size: 11.5, cls: 'art-svg-text-dim' })
    }
    b.label(x + 8, 206, pw - 16, item, { size: 12.5, weight: 600 })
  })
  return 268
}

const drawPoses: Renderer = (b, ctx) => {
  if (/wrapped|draped|tailored/i.test(ctx.spec)) {
    const items = ['Wrapped', 'Draped', 'Tailored']
    const pw = (W - 32 - 28) / 3
    items.forEach((item, i) => {
      const x = 16 + i * (pw + 14)
      const cx = x + pw / 2
      b.panel(x, 16, pw, 252)
      figure(b, cx, 216, 168)
      if (i === 0) {
        for (let l = 0; l < 4; l++) b.path(`M${cx - 34} ${92 + l * 26} L${cx + 34} ${112 + l * 26}`, TEAL, { sw: 2.5 })
        b.rect(cx - 36, 196, 72, 18, TEAL, { fill: 'none', sw: 2 })
      } else if (i === 1) {
        b.path(`M${cx - 16} 66 C${cx - 52} 120 ${cx - 44} 180 ${cx - 30} 214 L${cx + 34} 214 C${cx + 44} 160 ${cx + 30} 100 ${cx + 14} 66`, AMBER, { fill: 'none', sw: 2.5 })
        for (let l = 0; l < 4; l++) b.path(`M${cx - 24 + l * 16} 96 C${cx - 28 + l * 16} 150 ${cx - 22 + l * 16} 190 ${cx - 18 + l * 16} 212`, AMBER)
      } else {
        b.path(`M${cx - 30} 74 L${cx - 22} 140 L${cx - 26} 214 M${cx + 30} 74 L${cx + 22} 140 L${cx + 26} 214`, ACCENT, { fill: 'none', sw: 2.5 })
        b.line(cx - 22, 140, cx + 22, 140, ACCENT, { dash: '4 3' })
        b.line(cx, 74, cx, 214, ACCENT, { dash: '4 3' })
        for (const sy of [96, 122, 168, 196]) b.circle(cx, sy, 3, ACCENT)
      }
      b.label(x + 8, 224, pw - 16, `${item} fit`, { size: 13, weight: 600 })
    })
    return 284
  }
  const items: [string, 'standing' | 'contrapposto' | 'seated' | 'profile'][] = [
    ['Frontal symmetrical', 'standing'],
    ['Contrapposto', 'contrapposto'],
    ['Seated meditation', 'seated'],
    ['Profile procession', 'profile'],
  ]
  const pw = (W - 32 - 42) / 4
  items.forEach(([item, pose], i) => {
    const x = 16 + i * (pw + 14)
    const cx = x + pw / 2
    b.panel(x, 16, pw, 238)
    if (pose === 'profile') {
      figure(b, cx - 26, 200, 132, 'profile')
      figure(b, cx + 30, 200, 132, 'profile')
    } else if (pose === 'seated') {
      figure(b, cx, 200, 150, 'seated')
      b.ellipse(cx, 204, 52, 9, DIM, { fill: 'none' })
    } else {
      figure(b, cx, 200, 156, pose)
    }
    b.line(x + 14, 200, x + pw - 14, 200, DIM)
    b.label(x + 6, 208, pw - 12, item, { size: 12.5, weight: 600 })
  })
  return 270
}

const drawStaircase: Renderer = (b, ctx) => {
  const plato = /plato|form, bed/i.test(ctx.spec)
  const steps = plato
    ? [['Form', 'the idea of a bed'], ['Bed', 'the made thing'], ['Painting', 'an image of the thing']]
    : [['Description', 'what is seen'], ['Identification', 'what it represents'], ['Interpretation', 'what it means here']]
  steps.forEach(([name, note], i) => {
    const x = 70 + i * 200
    const y = plato ? 36 + i * 74 : 196 - i * 74
    b.rect(x, y, 190, 62, [ACCENT, TEAL, AMBER][i], { fill: 'none', sw: 2.5, round: 6 })
    b.text(x + 95, y + 28, name, { size: 16, weight: 700 })
    b.text(x + 95, y + 48, note, { size: 12, cls: 'art-svg-text-dim' })
    if (i < 2) {
      const ny = plato ? y + 74 : y - 74
      b.arrow(x + 190, y + 31, x + 200, ny + 31, DIM)
      if (!plato) {
        b.line(x + 195, y - 6, x + 195, y + 6, RED, { sw: 3 })
      }
    }
  })
  b.label(70, 292, 580, plato
    ? 'Each step is one remove further from the Form'
    : 'Evidence is required at each step — the gate between levels is where claims are checked', { size: 13, weight: 600 })
  return 338
}

const drawFrameStrip: Renderer = (b, ctx) => {
  const s = ctx.spec.toLowerCase()
  if (/bouncing|frame strip showing spacing/.test(s)) {
    const n = 9
    const fw = (W - 64) / n
    for (let i = 0; i < n; i++) {
      const x = 32 + i * fw
      b.panel(x, 40, fw - 6, 150)
      const t = i / (n - 1)
      const bounce = Math.abs(Math.sin(t * Math.PI * 1.5))
      const by = 168 - bounce * 92
      const squash = bounce < 0.18 ? 0.62 : 1
      b.ellipse(x + (fw - 6) / 2, by, 17, 17 * squash, ACCENT, { fill: 'none', sw: 2.5 })
      b.line(x + 6, 176, x + fw - 12, 176, DIM)
      b.text(x + (fw - 6) / 2, 208, String(i + 1), { size: 11.5, cls: 'art-svg-text-dim' })
    }
    b.label(32, 222, W - 64, 'Spacing wide where the ball falls fast, tight at the top of the arc; squash on contact, holds where it rests', { size: 13, weight: 600 })
    return 282
  }
  const items = /contact sheet/.test(s)
    ? ['Contact sheet', 'Crop', 'Caption', 'Layout', 'Venue', 'Reuse']
    : /photo-story/.test(s)
      ? ['Opening frame', 'Development', 'Climax', 'Closing frame']
      : ['Before', 'Climax', 'Aftermath']
  const n = items.length
  const fw = (W - 64 - 12 * (n - 1)) / n
  items.forEach((item, i) => {
    const x = 32 + i * (fw + 12)
    b.panel(x, 36, fw, 168)
    if (/contact/.test(s) && i === 0) {
      for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) {
        b.rect(x + 10 + c * (fw / 2 - 6), 48 + r * 40, fw / 2 - 14, 32, DIM, { fill: grey(0.2 + ((r + c) % 3) * 0.2), stroke: 'none' })
      }
      b.rect(x + 10, 48, fw / 2 - 14, 32, RED, { fill: 'none', sw: 2.5 })
    } else if (/crop/.test(item.toLowerCase())) {
      scene(b, x + 6, 44, fw - 12, 104, 'landscape scene', '')
      b.rect(x + fw * 0.3, 58, fw * 0.44, 76, RED, { fill: 'none', sw: 2.5, dash: '6 4' })
    } else {
      scene(b, x + 6, 44, fw - 12, 104, item, ctx.subject)
    }
    if (/caption|layout/.test(item.toLowerCase())) {
      for (let l = 0; l < 3; l++) b.line(x + 12, 160 + l * 12, x + fw - 12 - l * 14, 160 + l * 12, DIM, { sw: 2 })
    }
    b.label(x + 4, 210, fw - 8, item, { size: 12.5, weight: 600 })
    if (i < n - 1) b.arrow(x + fw + 1, 120, x + fw + 11, 120, DIM)
  })
  if (/narrative moment/.test(s)) {
    b.label(32, 252, W - 64, 'Continuous narrative: the same figure repeated across one strip, episode by episode', { size: 13, weight: 600 })
    for (let i = 0; i < 5; i++) figure(b, 110 + i * 126, 344, 62, 'profile')
    b.line(46, 344, 674, 344, DIM)
    return 362
  }
  return 262
}

const drawRings: Renderer = (b, ctx) => {
  const dhvani = /dhvani|denotation/.test(ctx.spec.toLowerCase())
  const rings = dhvani
    ? [['Suggestion (dhvani)', 'resonant meaning'], ['Indication', 'secondary sense'], ['Denotation', 'literal sense']]
    : [['Withheld knowledge', 'not shown'], ['Restricted knowledge', 'protocol governs access'], ['Public knowledge', 'open to all']]
  const cx = 270
  const cy = 190
  const radii = [168, 118, 68]
  rings.forEach(([name], i) => {
    b.circle(cx, cy, radii[i], [AMBER, TEAL, ACCENT][i], { fill: 'none', sw: 2.5 })
  })
  b.circle(cx, cy, 30, ACCENT, { fill: 'var(--surface2)' })
  rings.forEach(([name, note], i) => {
    const y = 84 + i * 84
    b.arrow(492, y + 12, cx + radii[i] * 0.72, cy - radii[i] * 0.7, DIM)
    b.label(492, y, 204, name, { size: 13.5, anchor: 'start', weight: 700 })
    b.label(492, y + 24, 204, note, { size: 12, anchor: 'start', cls: 'art-svg-text-dim' })
  })
  if (!dhvani) {
    figure(b, cx + 196, cy + 150, 84)
    b.text(cx + 196, cy + 172, 'viewer outside', { size: 12, cls: 'art-svg-text-dim' })
    b.line(cx + 168, cy + 60, cx + 168, cy + 150, RED, { dash: '5 4', sw: 2 })
  } else {
    b.text(cx, cy + 4, 'word', { size: 12, weight: 700 })
  }
  return 392
}

const drawVenn: Renderer = (b) => {
  const sets: [string, number, number][] = [
    ['Imitation', 250, 150],
    ['Expression', 470, 150],
    ['Form', 250, 290],
    ['Institution', 470, 290],
  ]
  sets.forEach(([name, cx, cy], i) => {
    b.circle(cx, cy, 118, [ACCENT, TEAL, AMBER, RED][i], { fill: 'none', sw: 2.5, opacity: 0.85 })
    b.text(cx + (cx < 360 ? -52 : 52), cy + (cy < 220 ? -72 : 84), name, { size: 14, weight: 700 })
  })
  // Hard cases in the overlaps.
  const cases: [string, number, number][] = [
    ['ready-made', 360, 150],
    ['abstract painting', 250, 220],
    ['ritual object', 470, 220],
    ['photograph', 360, 290],
    ['hard case', 360, 220],
  ]
  cases.forEach(([name, cx, cy]) => {
    b.circle(cx, cy, 4, INK)
    b.text(cx, cy - 10, name, { size: 12, weight: 600 })
  })
  b.label(36, 420, W - 72, 'Four definition families overlap; hard cases sit in the overlaps, not inside one circle', { size: 13, weight: 600 })
  return 466
}

const drawGirih: Renderer = (b) => {
  // Tile set: decagon, pentagon, rhombus, bowtie, hexagon.
  const poly = (cx: number, cy: number, r: number, n: number, rot = -Math.PI / 2) =>
    Array.from({ length: n }, (_, i) => {
      const a = rot + (i * 2 * Math.PI) / n
      return `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`
    }).join(' ')
  const tiles: [string, number][] = [['Decagon', 10], ['Pentagon', 5], ['Hexagon', 6], ['Rhombus', 4], ['Bowtie', 6]]
  tiles.forEach(([name, n], i) => {
    const cx = 86 + i * 92
    if (name === 'Rhombus') b.polygon(`${cx},52 ${cx + 30},92 ${cx},132 ${cx - 30},92`, ACCENT, { fill: 'none', sw: 2 })
    else if (name === 'Bowtie') b.polygon(`${cx - 34},62 ${cx + 34},62 ${cx + 12},92 ${cx + 34},122 ${cx - 34},122 ${cx - 12},92`, AMBER, { fill: 'none', sw: 2 })
    else b.polygon(poly(cx, 92, 40, n), [ACCENT, TEAL, AMBER, RED, TEAL][i], { fill: 'none', sw: 2 })
    b.text(cx, 152, name, { size: 12, weight: 600 })
  })
  b.label(36, 166, W - 72, 'Five girih tiles, all edges the same length, angles multiples of 36°', { size: 12.5, cls: 'art-svg-text-dim' })
  // Generated pattern: star-and-cross from decagons.
  const cy = 300
  for (let i = 0; i < 4; i++) {
    const cx = 130 + i * 154
    b.polygon(poly(cx, cy, 66, 10), ACCENT, { fill: 'none', sw: 2 })
    b.polygon(poly(cx, cy, 40, 10, -Math.PI / 2 + Math.PI / 10), TEAL, { fill: 'none', sw: 1.6 })
    b.polygon(poly(cx, cy, 20, 5), AMBER, { fill: 'none', sw: 1.6 })
    if (i < 3) {
      b.polygon(poly(cx + 77, cy, 30, 4, 0), RED, { fill: 'none', sw: 1.6 })
      b.polygon(poly(cx + 77, cy - 62, 24, 5), DIM, { fill: 'none' })
      b.polygon(poly(cx + 77, cy + 62, 24, 5), DIM, { fill: 'none' })
    }
  }
  b.label(36, 382, W - 72, 'One generated pattern: strapwork lines run tile to tile without breaking', { size: 12.5, cls: 'art-svg-text-dim' })
  return 426
}

const drawTransit: Renderer = (b) => {
  const lines: { name: string; cls: string; pts: [number, number][]; stations: string[] }[] = [
    { name: 'River line', cls: TEAL, pts: [[60, 300], [200, 300], [320, 210], [470, 210], [640, 120]], stations: ['Harbour', 'Old Town', 'Central', 'University', 'Airport'] },
    { name: 'Hill line', cls: RED, pts: [[110, 70], [240, 140], [320, 210], [430, 300], [600, 320]], stations: ['Castle', 'Market', 'Central', 'Stadium', 'Gardens'] },
    { name: 'Ring line', cls: AMBER, pts: [[200, 300], [240, 140], [430, 120], [470, 210]], stations: ['Old Town', 'Market', 'Museum', 'University'] },
  ]
  for (const line of lines) {
    b.polyline(line.pts.map(([px, py]) => `${px},${py}`).join(' '), line.cls, { sw: 5 })
  }
  const labelled = new Set<string>()
  for (const line of lines) {
    line.pts.forEach(([px, py], i) => {
      const name = line.stations[i]
      const interchange = ['Central', 'Old Town', 'Market', 'University'].includes(name)
      b.circle(px, py, interchange ? 10 : 7, INK, { fill: 'var(--surface)', sw: 2.5 })
      if (!labelled.has(name)) {
        labelled.add(name)
        b.text(px, py - 16, name, { size: 12, weight: interchange ? 700 : 500 })
      }
    })
  }
  lines.forEach((line, i) => {
    b.line(60, 356 + i * 24, 96, 356 + i * 24, line.cls, { sw: 5 })
    b.text(104, 360 + i * 24, line.name, { size: 12.5, anchor: 'start' })
  })
  b.label(330, 356, 354, 'Fictional city: geography distorted for clarity — straight lines, even station spacing', { size: 12.5, anchor: 'start', cls: 'art-svg-text-dim' })
  return 440
}

const drawPhoneUi: Renderer = (b) => {
  // Phone frame with a form.
  b.rect(120, 26, 210, 380, INK, { fill: 'none', sw: 3, round: 24 })
  b.rect(120, 26, 210, 52, ACCENT, { fill: 'none', sw: 2, round: 24 })
  b.text(225, 58, 'Book a visit', { size: 15, weight: 700 })
  b.text(142, 108, 'Name', { size: 12.5, anchor: 'start', cls: 'art-svg-text-dim' })
  b.rect(142, 116, 166, 48, INK, { fill: 'none', sw: 2, round: 8 })
  b.text(154, 146, 'Ada Lovelace', { size: 13, anchor: 'start' })
  b.text(142, 192, 'Date', { size: 12.5, anchor: 'start', cls: 'art-svg-text-dim' })
  b.rect(142, 200, 166, 48, RED, { fill: 'none', sw: 2.5, round: 8 })
  b.text(154, 230, '32 / 13 / 2027', { size: 13, anchor: 'start' })
  b.text(142, 270, 'Enter a real date, e.g. 12 / 03 / 2027', { size: 11.5, anchor: 'start', cls: 'art-svg-text' })
  b.rect(142, 292, 166, 52, ACCENT, { fill: 'var(--accent)', round: 10 })
  b.add({ t: 'text', x: 225, y: 324, text: 'Confirm booking', size: 14, anchor: 'middle', cls: 'art-svg-on-accent', weight: 700 })
  b.rect(142, 356, 78, 36, DIM, { fill: 'none', round: 8 })
  b.text(181, 379, 'Undo', { size: 13 })
  b.rect(230, 356, 78, 36, DIM, { fill: 'none', round: 8 })
  b.text(269, 379, 'Cancel', { size: 13 })
  // Annotations.
  const notes: [number, string][] = [
    [140, 'Touch target at least 44 px tall'],
    [224, 'Error state: message in words, not colour alone'],
    [318, 'Primary action, full width'],
    [374, 'Undo and cancel always reachable'],
  ]
  notes.forEach(([yy, note]) => {
    b.arrow(392, yy, 336, yy, DIM)
    b.label(398, yy - 12, 290, note, { size: 12.5, anchor: 'start' })
  })
  // Contrast pairs.
  b.label(398, 60, 290, 'Contrast pairs', { size: 13.5, anchor: 'start', weight: 700 })
  b.rect(398, 84, 130, 44, INK, { fill: '#16283d', stroke: 'none' })
  b.add({ t: 'text', x: 463, y: 112, text: 'White on navy', size: 12.5, anchor: 'middle', cls: 'art-svg-on-dark', weight: 600 })
  b.rect(540, 84, 130, 44, INK, { fill: '#c9d4e2', stroke: 'none' })
  b.add({ t: 'text', x: 605, y: 112, text: 'Pale on pale', size: 12.5, anchor: 'middle', cls: 'art-svg-text', weight: 600 })
  b.text(463, 146, 'passes', { size: 12, cls: 'art-svg-text-dim' })
  b.text(605, 146, 'fails', { size: 12, cls: 'art-svg-text-dim' })
  return 432
}

const drawExploded: Renderer = (b) => {
  // Exploded kettle along a vertical axis.
  const cx = 250
  b.line(cx, 30, cx, 400, DIM, { dash: '5 5' })
  const parts: [string, () => void][] = [
    ['Lid knob — screws off', () => { b.circle(cx, 58, 13, ACCENT, { fill: 'none', sw: 2.5 }); b.line(cx, 71, cx, 84, ACCENT, { sw: 3 }) }],
    ['Lid', () => { b.path(`M${cx - 44} 118 A46 30 0 0 1 ${cx + 44} 118 Z`, INK, { fill: 'none', sw: 2.5 }) }],
    ['Body', () => {
      b.path(`M${cx - 62} 226 C${cx - 66} 176 ${cx - 40} 152 ${cx} 152 C${cx + 40} 152 ${cx + 66} 176 ${cx + 62} 226 Z`, INK, { fill: 'none', sw: 2.5 })
      b.path(`M${cx + 56} 182 L${cx + 96} 152`, INK, { sw: 6 })
      b.path(`M${cx - 58} 176 Q${cx - 98} 196 ${cx - 60} 220`, INK, { fill: 'none', sw: 3 })
    }],
    ['Heating plate — repair point', () => { b.ellipse(cx, 262, 58, 13, AMBER, { fill: 'none', sw: 2.5 }) }],
    ['Base + switch', () => {
      b.rect(cx - 66, 292, 132, 30, INK, { fill: 'none', sw: 2.5, round: 8 })
      b.rect(cx + 34, 300, 22, 14, RED, { fill: 'none', sw: 2 })
    }],
    ['Fasteners (×4)', () => {
      for (let i = 0; i < 4; i++) {
        const sx = cx - 48 + i * 32
        b.circle(sx, 356, 8, DIM, { fill: 'none', sw: 2 })
        b.line(sx - 5, 356, sx + 5, 356, DIM)
        b.line(sx, 351, sx, 361, DIM)
      }
    }],
  ]
  const labelY = [58, 112, 196, 262, 312, 356]
  parts.forEach(([name, draw], i) => {
    draw()
    b.arrow(452, labelY[i], cx + 104, labelY[i], DIM)
    b.label(458, labelY[i] - 12, 236, name, { size: 13, anchor: 'start', weight: 600 })
  })
  b.label(36, 386, 400, 'Exploded along one axis: every part, fastener and repair point visible', { size: 12.5, anchor: 'start', cls: 'art-svg-text-dim' })
  return 436
}

const drawFunnel: Renderer = (b, ctx) => {
  const stages = cleanLabels(ctx.labels, 5)
  const names = stages.length >= 4 ? stages : ['Training', 'Patronage', 'Exhibition', 'Conservation', 'Textbook']
  names.forEach((name, i) => {
    const wTop = 520 - i * 84
    const wBot = 520 - (i + 1) * 84
    const y = 36 + i * 62
    b.polygon(`${360 - wTop / 2},${y} ${360 + wTop / 2},${y} ${360 + wBot / 2},${y + 54} ${360 - wBot / 2},${y + 54}`,
      [ACCENT, TEAL, AMBER, RED, DIM][i], { fill: 'none', sw: 2.5 })
    b.text(360, y + 34, name, { size: 14.5, weight: 700 })
    // Exclusion point at each narrowing.
    b.line(360 + wTop / 2 + 10, y + 27, Math.min(360 + wTop / 2 + 34, 606), y + 27, RED, { sw: 2 })
    b.text(Math.min(360 + wTop / 2 + 40, 612), y + 32, 'excluded', { size: 11.5, anchor: 'start', cls: 'art-svg-text-dim' })
  })
  b.label(36, 36 + names.length * 62 + 6, W - 72, 'The canon funnel: at every stage some work is filtered out — ask who, and by what rule', { size: 13, weight: 600 })
  return 36 + names.length * 62 + 52
}

const drawLadder: Renderer = (b, ctx) => {
  const items = cleanLabels(ctx.labels, 4)
  const names = items.length >= 3 ? items : ['Export licence', 'Sale record', 'Photograph', 'Dealer assurance']
  names.forEach((name, i) => {
    const x = 90 + i * 58
    const y = 330 - i * 76
    b.rect(x, y, 300, 58, [RED, AMBER, TEAL, ACCENT][i], { fill: 'none', sw: 2.5, round: 6 })
    b.label(x + 14, y + 10, 272, cap(name), { size: 14, anchor: 'start', weight: 700 })
    b.text(x + 286, y + 36, '★'.repeat(i + 1), { size: 14, anchor: 'end', cls: 'art-svg-text' })
  })
  b.arrow(70, 360, 70, 60, ACCENT)
  b.label(20, 196, 44, 'evidence strength', { size: 12, cls: 'art-svg-text-dim' })
  b.label(90, 402, 540, 'Strongest at the top: a document beats an assurance', { size: 13, anchor: 'start', weight: 600 })
  return 446
}

const drawSpectrum: Renderer = (b, ctx) => {
  const s = ctx.spec.toLowerCase()
  const stops = /policy spectrum|cc0/.test(s)
    ? [['CC0 open access', 'any reuse'], ['Non-commercial', 'no selling'], ['Fee licensing', 'pay per use'], ['No reuse', 'look only']]
    : [['Crop / caption', 'framing choices'], ['Colour adjustment', 'global changes'], ['Composite', 'parts combined'], ['Synthetic scene', 'nothing was there']]
  const x0 = 56
  const x1 = 664
  for (let i = 0; i < 48; i++) {
    const t = i / 47
    b.rect(x0 + t * (x1 - x0), 92, (x1 - x0) / 48 + 1, 40, INK,
      { fill: `hsl(${150 - t * 150} 62% ${52 - t * 8}%)`, stroke: 'none' })
  }
  stops.forEach(([name, note], i) => {
    const px = x0 + (i / (stops.length - 1)) * (x1 - x0)
    b.line(px, 132, px, 158, INK, { sw: 2 })
    b.circle(px, 112, 7, INK, { fill: 'var(--surface)', sw: 2.5 })
    b.label(Math.min(Math.max(px - 76, 8), W - 160), 164, 152, name, { size: 13, weight: 700 })
    b.label(Math.min(Math.max(px - 76, 8), W - 160), 164 + wrapText(name, 152, 13).length * 16 + 2, 152, note, { size: 12, cls: 'art-svg-text-dim' })
  })
  b.arrow(x0, 66, x1, 66, DIM)
  b.text(x0, 54, /cc0/.test(s) ? 'most open' : 'least intervention', { size: 12.5, anchor: 'start', cls: 'art-svg-text-dim' })
  b.text(x1, 54, /cc0/.test(s) ? 'most restricted' : 'most intervention', { size: 12.5, anchor: 'end', cls: 'art-svg-text-dim' })
  b.label(56, 252, W - 112, /cc0/.test(s)
    ? 'Example uses allowed shrink as you move right — check the licence, not the thumbnail'
    : 'At each point ask: what truth claim does this image still make?', { size: 13, weight: 600 })
  return 300
}

const drawChart: Renderer = (b, ctx) => {
  const s = ctx.spec.toLowerCase()
  if (/honest bar chart|cropped-axis/.test(s)) {
    const data: [string, number][] = [['A', 42], ['B', 47], ['C', 45], ['D', 52]]
    const panel = (x: number, title: string, base: number) => {
      b.label(x, 16, 300, title, { size: 14, weight: 700 })
      b.line(x + 44, 250, x + 292, 250, INK, { sw: 2 })
      b.line(x + 44, 250, x + 44, 56, INK, { sw: 2 })
      data.forEach(([name, v], i) => {
        const frac = (v - base) / (56 - base)
        const bh = frac * 186
        b.rect(x + 62 + i * 58, 250 - bh, 42, bh, i === 3 ? AMBER : ACCENT, { fill: 'none', sw: 2.5 })
        b.text(x + 83 + i * 58, 242 - bh, String(v), { size: 12.5, weight: 700 })
        b.text(x + 83 + i * 58, 270, name, { size: 12.5, cls: 'art-svg-text-dim' })
      })
      b.text(x + 38, 254, String(base), { size: 12, anchor: 'end', cls: 'art-svg-text-dim' })
    }
    panel(30, 'Honest axis — starts at 0', 0)
    panel(386, 'Cropped axis — starts at 40', 40)
    b.label(36, 292, W - 72, 'Same numbers, two impressions: the cropped axis makes a small lead look enormous', { size: 13, weight: 600 })
    return 340
  }
  if (/firing curve/.test(s)) {
    b.line(90, 300, 640, 300, INK, { sw: 2 })
    b.line(90, 300, 90, 50, INK, { sw: 2 })
    b.text(90, 36, 'temperature', { size: 12.5, cls: 'art-svg-text-dim' })
    b.text(640, 326, 'time', { size: 12.5, anchor: 'end', cls: 'art-svg-text-dim' })
    // Bisque ramp, hold, cool; glaze ramp higher.
    b.polyline('90,292 240,150 300,138 380,292', AMBER, { sw: 3 })
    b.polyline('400,292 540,74 590,66 640,250', RED, { sw: 3 })
    b.text(210, 128, 'bisque firing', { size: 13, weight: 600 })
    b.text(520, 52, 'glaze firing', { size: 13, weight: 600 })
    b.line(90, 138, 640, 138, DIM, { dash: '4 4' })
    b.text(646, 142, 'cone 06', { size: 11.5, anchor: 'start', cls: 'art-svg-text-dim' })
    b.line(90, 66, 640, 66, DIM, { dash: '4 4' })
    b.text(646, 70, 'cone 6', { size: 11.5, anchor: 'start', cls: 'art-svg-text-dim' })
    // Test-tile log grid.
    b.label(90, 340, 300, 'Test-tile log', { size: 13, anchor: 'start', weight: 700 })
    for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) {
      b.rect(90 + c * 52, 366 + r * 34, 46, 28, DIM, { fill: `hsl(${20 + c * 24} ${34 + r * 18}% ${58 - r * 12}%)` })
    }
    b.label(430, 340, 254, 'Heat-work (cone) is time × temperature, not temperature alone', { size: 12.5, anchor: 'start', cls: 'art-svg-text-dim' })
    return 486
  }
  if (/auction price/.test(s)) {
    const parts: [string, number, string][] = [
      ['Hammer price', 300, 'hsl(222 55% 46%)'],
      ['Buyer premium', 72, 'hsl(42 90% 52%)'],
      ['Seller commission', 44, 'hsl(160 50% 42%)'],
    ]
    let x = 70
    parts.forEach(([name, w, fill]) => {
      b.rect(x, 120, w, 64, INK, { fill, stroke: 'none' })
      b.label(x, 196, w, name, { size: 12.5, weight: 600 })
      x += w + 4
    })
    b.line(70, 96, 70 + 300, 96, DIM, { dash: '4 3' })
    b.line(70 + 300, 96, 70 + 300, 120, DIM)
    b.text(70 + 150, 84, 'estimate range', { size: 12.5, cls: 'art-svg-text-dim' })
    b.line(70 + 180, 240, 70 + 180, 120, RED, { dash: '5 4', sw: 2 })
    b.text(70 + 180, 262, 'reserve — below this, no sale', { size: 12.5, cls: 'art-svg-text-dim' })
    b.path(`M${70 + 416} 120 L${70 + 416} 84 L${640} 84`, TEAL, { fill: 'none', sw: 2 })
    b.text(640, 72, 'guarantee may sit behind the price', { size: 12.5, anchor: 'end', cls: 'art-svg-text-dim' })
    b.label(36, 292, W - 72, 'What the buyer pays is hammer + premium; what the seller keeps is hammer − commission', { size: 13, weight: 600 })
    return 340
  }
  if (/density scale|lead white/.test(s)) {
    b.label(36, 16, W - 72, 'X-radiograph density scale — simulation', { size: 14, weight: 700 })
    const stops: [string, number][] = [['Lead white', 0.06], ['Other whites', 0.3], ['Earth pigments', 0.55], ['Canvas / wood', 0.82]]
    stops.forEach(([name, v], i) => {
      const x = 56 + i * 156
      b.rect(x, 52, 140, 64, INK, { fill: grey(v) })
      b.label(x, 124, 140, name, { size: 12.5, weight: 600 })
    })
    b.arrow(56, 168, 664, 168, DIM)
    b.text(56, 190, 'bright — dense, absorbs X-rays', { size: 12.5, anchor: 'start', cls: 'art-svg-text-dim' })
    b.text(664, 190, 'dark — X-rays pass through', { size: 12.5, anchor: 'end', cls: 'art-svg-text-dim' })
    // Support joins + hidden form.
    b.rect(150, 222, 420, 150, INK, { fill: grey(0.72), stroke: 'none' })
    for (let i = 1; i < 4; i++) b.line(150 + i * 105, 222, 150 + i * 105, 372, INK, { sw: 2 })
    b.ellipse(360, 290, 62, 52, INK, { fill: 'none', sw: 2.5, dash: '7 5' })
    figure(b, 360, 352, 104, 'standing', INK)
    b.label(150, 382, 420, 'Plank joins show as lines; a hidden earlier form is outlined dashed', { size: 12.5, cls: 'art-svg-text-dim' })
    return 432
  }
  if (/plot arc/.test(s)) {
    b.line(70, 300, 650, 300, INK, { sw: 2 })
    b.line(70, 300, 70, 60, INK, { sw: 2 })
    for (let g = 1; g < 5; g++) b.line(70, 300 - g * 52, 650, 300 - g * 52, DIM, { opacity: 0.4 })
    b.path('M90 292 C240 292 300 90 430 84 C540 80 600 200 636 292', ACCENT, { fill: 'none', sw: 3 })
    const marks: [string, number, number][] = [['Pity builds', 250, 196], ['Fear peaks', 430, 66], ['Catharsis', 580, 196]]
    marks.forEach(([name, px, py]) => {
      b.circle(px, py + 14, 5, AMBER)
      b.text(px, py, name, { size: 13, weight: 700 })
    })
    b.text(90, 326, 'beginning', { size: 12.5, anchor: 'start', cls: 'art-svg-text-dim' })
    b.text(650, 326, 'end', { size: 12.5, anchor: 'end', cls: 'art-svg-text-dim' })
    b.label(36, 348, W - 72, 'Aristotle’s plot arc — what catharsis means is still disputed', { size: 13, weight: 600 })
    return 396
  }
  // Generic curves: cumulative exposure / performance comparison.
  b.line(90, 300, 640, 300, INK, { sw: 2 })
  b.line(90, 300, 90, 50, INK, { sw: 2 })
  for (let g = 1; g < 5; g++) {
    b.line(90, 300 - g * 52, 640, 300 - g * 52, DIM, { opacity: 0.4 })
    b.line(90 + g * 110, 50, 90 + g * 110, 300, DIM, { opacity: 0.4 })
  }
  b.path('M90 296 C260 290 420 220 636 84', RED, { fill: 'none', sw: 3 })
  b.path('M90 296 C280 294 460 262 636 196', TEAL, { fill: 'none', sw: 3 })
  b.path('M90 296 C300 296 500 288 636 262', ACCENT, { fill: 'none', sw: 3, dash: '7 5' })
  const labels = cleanLabels(ctx.labels, 3)
  const names = labels.length >= 2 ? labels : ['High level, short time', 'Low level, long time', 'Controlled']
  names.slice(0, 3).forEach((name, i) => {
    b.label(430, 66 + i * 56, 230, name, { size: 12.5, anchor: 'start', weight: 600 })
  })
  b.text(640, 326, 'time →', { size: 12.5, anchor: 'end', cls: 'art-svg-text-dim' })
  b.label(36, 348, W - 72, cap(ctx.subject), { size: 12.5, cls: 'art-svg-text-dim' })
  return 396
}

const drawArgument: Renderer = (b, ctx) => {
  const s = ctx.spec.toLowerCase()
  if (/argument map|return arguments/.test(s)) {
    const left = ['Consent', 'Repair', 'Identity', 'Access at origin']
    const right = ['Preservation', 'Comparison', 'Universal access', 'Title']
    b.label(36, 14, 280, 'Arguments for return', { size: 14.5, weight: 700 })
    b.label(404, 14, 280, 'Arguments for retention', { size: 14.5, weight: 700 })
    left.forEach((name, i) => {
      const y = 56 + i * 66
      b.rect(56, y, 240, 50, TEAL, { fill: 'none', sw: 2, round: 8 })
      b.text(176, y + 31, name, { size: 13.5, weight: 600 })
      b.arrow(296, y + 25, 348, 170, TEAL)
    })
    right.forEach((name, i) => {
      const y = 56 + i * 66
      b.rect(424, y, 240, 50, AMBER, { fill: 'none', sw: 2, round: 8 })
      b.text(544, y + 31, name, { size: 13.5, weight: 600 })
      b.arrow(424, y + 25, 372, 170, AMBER)
    })
    b.circle(360, 170, 34, INK, { fill: 'var(--surface)', sw: 2.5 })
    b.text(360, 176, 'object', { size: 13, weight: 700 })
    return 348
  }
  if (/agreeable/.test(s)) {
    const cols: [string, string, string][] = [
      ['Agreeable', 'pleases the senses', 'interested — I want it'],
      ['Beautiful', 'pleases in reflection', 'disinterested — no desire to possess'],
      ['Good', 'pleases through a concept', 'interested — it serves an end'],
    ]
    cols.forEach(([name, note, interest], i) => {
      const pw = (W - 72 - 28) / 3
      const x = 36 + i * (pw + 14)
      b.panel(x, 30, pw, 220)
      scene(b, x + 10, 44, pw - 20, 104, i === 0 ? 'food meal fruit' : i === 1 ? 'landscape scene' : 'tool object', '')
      b.label(x + 8, 158, pw - 16, name, { size: 15, weight: 700 })
      b.label(x + 8, 184, pw - 16, note, { size: 12.5, cls: 'art-svg-text-dim' })
      b.label(x + 8, 214, pw - 16, interest, { size: 12, weight: i === 1 ? 700 : 500 })
    })
    b.label(36, 264, W - 72, 'Kant: only the beautiful is judged with disinterest', { size: 13, weight: 600 })
    return 310
  }
  if (/six principles|qiyun/.test(s)) {
    const principles = [
      ['1. Qiyun shengdong', '氣韻生動', 'spirit resonance'],
      ['2. Gufa yongbi', '骨法用筆', 'bone method in brushwork'],
      ['3. Yingwu xiangxing', '應物象形', 'form from the object'],
      ['4. Suilei fucai', '隨類賦彩', 'colour by kind'],
      ['5. Jingying weizhi', '經營位置', 'planning and placement'],
      ['6. Chuanyi moxie', '傳移模寫', 'transmission by copying'],
    ]
    principles.forEach(([name, chars, gloss], i) => {
      const y = 30 + i * 52
      b.rect(56, y, 608, 42, i === 0 ? AMBER : DIM, { fill: 'none', sw: i === 0 ? 2.5 : 1.5, round: 6 })
      b.text(76, y + 28, name, { size: 13.5, anchor: 'start', weight: i === 0 ? 700 : 600 })
      b.text(400, y + 29, chars, { size: 17 })
      b.text(644, y + 28, gloss, { size: 12.5, anchor: 'end', cls: 'art-svg-text-dim' })
    })
    b.label(56, 352, 608, 'Xie He’s six principles — qiyun shengdong is glossed as spirit resonance, rhythmic vitality, or life-movement', { size: 12.5, cls: 'art-svg-text-dim' })
    return 404
  }
  if (/rasa-sutra|ingredients/.test(s)) {
    const inputs: [string, string][] = [
      ['Determinants (vibhāva)', 'causes: setting, beloved, season'],
      ['Consequents (anubhāva)', 'visible effects: glances, gestures'],
      ['Transitory states (vyabhicāri)', 'passing feelings: longing, doubt'],
    ]
    inputs.forEach(([name, note], i) => {
      const y = 44 + i * 92
      b.rect(46, y, 300, 74, [TEAL, ACCENT, AMBER][i], { fill: 'none', sw: 2.5, round: 8 })
      b.label(62, y + 10, 268, name, { size: 13.5, anchor: 'start', weight: 700 })
      b.label(62, y + 36, 268, note, { size: 12, anchor: 'start', cls: 'art-svg-text-dim' })
      b.arrow(346, y + 37, 452, 168, DIM)
    })
    b.circle(548, 168, 82, RED, { fill: 'none', sw: 3 })
    b.circle(548, 168, 62, AMBER, { fill: 'none', sw: 2 })
    b.text(548, 162, 'RASA', { size: 20, weight: 700 })
    b.text(548, 188, 'the tasted flavour', { size: 12, cls: 'art-svg-text-dim' })
    b.label(46, 330, W - 92, 'Ingredients combine; the flavour is new — rasa is relished, not just recognised', { size: 13, weight: 600 })
    return 378
  }
  if (/true-judge|hume/.test(s)) {
    const qualities = ['Delicacy of taste', 'Practice', 'Comparison', 'Freedom from prejudice', 'Good sense']
    qualities.forEach((name, i) => {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5
      const px = 360 + 190 * Math.cos(a)
      const py = 168 + 118 * Math.sin(a)
      b.circle(px, py, 56, [ACCENT, TEAL, AMBER, RED, DIM][i], { fill: 'none', sw: 2.5 })
      b.label(px - 50, py - 22, 100, name, { size: 12.5, weight: 700 })
    })
    figure(b, 360, 226, 104)
    b.line(70, 330, 650, 330, INK, { sw: 2 })
    for (let i = 0; i < 6; i++) {
      const px = 90 + i * 108
      b.line(px, 322, px, 338, INK, { sw: 2 })
      b.text(px, 358, ['1700', '1760', '1820', '1880', '1940', 'today'][i], { size: 12, cls: 'art-svg-text-dim' })
    }
    b.label(70, 372, 580, 'Hume’s test: verdicts that survive across centuries of true judges', { size: 13, weight: 600 })
    return 420
  }
  // Expression model beside formalist model.
  b.label(36, 14, 320, 'Expression model', { size: 14.5, weight: 700 })
  const chain = ['Artist', 'Feeling', 'Work', 'Audience']
  chain.forEach((name, i) => {
    const x = 46 + i * 82
    b.circle(x + 34, 104, 33, [ACCENT, RED, AMBER, TEAL][i], { fill: 'none', sw: 2.5 })
    b.label(x, 92, 68, name, { size: 12, weight: 700 })
    if (i < 3) b.arrow(x + 68, 104, x + 80, 104, DIM)
  })
  b.label(36, 156, 320, 'Feeling travels from artist to audience through the work', { size: 12.5, cls: 'art-svg-text-dim' })
  b.line(372, 40, 372, 220, DIM, { dash: '4 4' })
  b.label(396, 14, 288, 'Formalist model', { size: 14.5, weight: 700 })
  b.rect(436, 52, 208, 128, INK, { fill: 'none', sw: 2.5 })
  b.circle(496, 104, 34, ACCENT, { fill: 'none', sw: 2.5 })
  b.rect(540, 82, 72, 72, AMBER, { fill: 'none', sw: 2.5 })
  b.polygon('452,168 540,168 496,116', TEAL, { fill: 'none', sw: 2.5 })
  b.arrow(496, 140, 556, 118, DIM)
  b.label(396, 196, 288, 'Meaning lives in relations within the surface', { size: 12.5, cls: 'art-svg-text-dim' })
  return 262
}

const drawObjectLabels: Renderer = (b, ctx) => {
  const s = ctx.spec.toLowerCase()
  if (/label anatomy/.test(s)) {
    b.rect(120, 36, 360, 300, INK, { fill: 'none', sw: 2.5, round: 6 })
    const lines: [string, number, boolean][] = [
      ['Maker name', 76, true],
      ['Title, date', 112, true],
      ['Medium and dimensions', 146, false],
      ['Credit line — gift or purchase', 182, false],
      ['Interpretive claim: what to notice and why it matters', 226, false],
      ['Provenance line — where it has been', 292, false],
    ]
    lines.forEach(([text, y, bold]) => {
      b.label(146, y - 14, 308, text, { size: bold ? 16 : 13.5, anchor: 'start', weight: bold ? 700 : 500 })
    })
    const notes = ['who made it', 'what and when', 'what it is made of', 'how it arrived', 'the argument', 'its history']
    notes.forEach((note, i) => {
      const y = lines[i][1]
      b.arrow(560, y - 4, 486, y - 4, DIM)
      b.text(566, y, note, { size: 12.5, anchor: 'start', cls: 'art-svg-text-dim' })
    })
    return 368
  }
  if (/three elements|chair, photograph, definition/.test(s)) {
    const items: [string, string][] = [['Chair', 'the object'], ['Photograph', 'the image'], ['Definition', 'the words']]
    items.forEach(([name, note], i) => {
      const pw = (W - 72 - 28) / 3
      const x = 36 + i * (pw + 14)
      b.panel(x, 30, pw, 238)
      if (i === 0) scene(b, x + 10, 48, pw - 20, 140, 'chair', '')
      else if (i === 1) {
        b.rect(x + 26, 56, pw - 52, 120, INK, { fill: grey(0.32), stroke: 'none' })
        scene(b, x + 36, 66, pw - 72, 100, 'chair', '')
      } else {
        for (let l = 0; l < 6; l++) b.line(x + 28, 76 + l * 20, x + pw - 28 - (l % 3) * 18, 76 + l * 20, DIM, { sw: 2.5 })
      }
      b.label(x + 8, 200, pw - 16, name, { size: 15, weight: 700 })
      b.label(x + 8, 226, pw - 16, note, { size: 12.5, cls: 'art-svg-text-dim' })
    })
    b.label(36, 284, W - 72, 'Kosuth: object, image and definition side by side — which one is the artwork?', { size: 13, weight: 600 })
    return 332
  }
  if (/three legs/.test(s)) {
    const legs: [string, string][] = [
      ['Material', 'fails: aged materials can be reused'],
      ['Provenance', 'fails: documents can be forged'],
      ['Connoisseurship', 'fails: the eye can be fooled'],
    ]
    b.ellipse(360, 96, 190, 30, INK, { fill: 'none', sw: 2.5 })
    b.polygon('180,110 540,110 360,190', INK, { fill: 'none', sw: 2.5 })
    b.text(360, 104, 'authenticity', { size: 16, weight: 700 })
    legs.forEach(([name, note], i) => {
      const px = 200 + i * 160
      b.line(360, 190, px, 268, [ACCENT, TEAL, AMBER][i], { sw: 4 })
      b.circle(px, 272, 7, [ACCENT, TEAL, AMBER][i], { fill: 'none', sw: 2.5 })
      b.label(px - 78, 278, 156, name, { size: 14, weight: 700 })
      b.label(px - 78, 304, 156, note, { size: 12, cls: 'art-svg-text-dim' })
    })
    return 384
  }
  // One object, five labels.
  const labels = cleanLabels(ctx.labels, 5)
  const names = labels.length >= 4 ? labels : ['Workshop', 'Patron', 'Inscription language', 'Material', 'Power relation']
  scene(b, 260, 90, 200, 190, ctx.subject, '')
  b.circle(360, 185, 118, DIM, { fill: 'none', dash: '5 5' })
  names.slice(0, 5).forEach((name, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5
    const px = 360 + 252 * Math.cos(a)
    const py = 185 + 150 * Math.sin(a)
    b.arrow(px, py, 360 + 122 * Math.cos(a), 185 + 122 * Math.sin(a), DIM)
    b.label(px - 82, py - 14, 164, name, { size: 13, weight: 700 })
  })
  return 392
}

const drawCondition: Renderer = (b) => {
  // Object outline with numbered condition notes.
  b.path('M250 330 L250 150 C250 84 300 52 360 52 C420 52 470 84 470 150 L470 330 Z', INK, { fill: 'none', sw: 2.5 })
  b.ellipse(360, 330, 110, 16, INK, { fill: 'none' })
  b.path('M300 120 L330 170 L318 220', RED, { fill: 'none', sw: 2 })
  b.circle(420, 240, 20, AMBER, { fill: 'none', sw: 2, dash: '5 4' })
  b.rect(286, 262, 46, 34, TEAL, { fill: 'none', sw: 2, dash: '5 4' })
  b.path('M448 130 L470 158', RED, { sw: 3 })
  const notes: [number, number, string][] = [
    [316, 168, '1. Crack, stable'],
    [420, 240, '2. Loss, old fill'],
    [309, 279, '3. Retouching'],
    [458, 144, '4. Repair at rim'],
  ]
  notes.forEach(([px, py], i) => b.badge(px, py, i + 1))
  b.label(516, 84, 180, 'Condition key', { size: 14, anchor: 'start', weight: 700 })
  notes.forEach(([, , text], i) => {
    b.label(516, 116 + i * 40, 180, text, { size: 13, anchor: 'start' })
  })
  b.label(36, 360, W - 72, 'Every mark on the object is numbered on the outline and keyed to a written note', { size: 13, weight: 600 })
  return 408
}

const drawGallery: Renderer = (b, ctx) => {
  const s = ctx.spec.toLowerCase()
  // Wall elevation with hang heights, label, barrier, sightlines.
  b.line(46, 330, 674, 330, INK, { sw: 2.5 })
  b.rect(120, 70, 300, 200, INK, { fill: 'none', sw: 3 })
  scene(b, 140, 90, 260, 160, 'landscape scene', '')
  b.rect(448, 150, 74, 96, INK, { fill: 'none', sw: 2 })
  for (let l = 0; l < 4; l++) b.line(458, 172 + l * 16, 512 - l * 8, 172 + l * 16, DIM, { sw: 2 })
  b.text(485, 138, 'label', { size: 12, cls: 'art-svg-text-dim' })
  // Hang-height dimension.
  b.line(92, 170, 92, 330, ACCENT, { dash: '5 4' })
  b.line(84, 170, 100, 170, ACCENT, { sw: 2 })
  b.text(88, 158, 'centre 145 cm', { size: 11, anchor: 'end', cls: 'art-svg-text-dim' })
  // Barrier.
  b.line(150, 306, 520, 306, RED, { sw: 2 })
  for (const px of [150, 335, 520]) b.line(px, 306, px, 330, RED, { sw: 2 })
  b.text(335, 296, 'barrier distance', { size: 12, cls: 'art-svg-text-dim' })
  // Standing and seated viewers with sightlines.
  figure(b, 586, 330, 168)
  b.line(586, 176, 420, 150, AMBER, { dash: '5 4' })
  b.text(586, 352, 'standing', { size: 12, cls: 'art-svg-text-dim' })
  figure(b, 648, 330, 120, 'seated')
  b.line(648, 238, 420, 196, TEAL, { dash: '5 4' })
  b.text(648, 352, 'seated', { size: 12, cls: 'art-svg-text-dim' })
  if (/bench|peripheral/.test(s)) {
    b.rect(240, 314, 130, 10, INK, { fill: 'none', sw: 2 })
    b.line(254, 324, 254, 330, INK); b.line(356, 324, 356, 330, INK)
    b.text(305, 352, 'bench', { size: 12, cls: 'art-svg-text-dim' })
    b.path('M586 176 L120 70 M586 176 L120 270', AMBER, { fill: 'none', opacity: 0.55 })
    b.label(46, 372, W - 92, 'A taller-than-person canvas fills peripheral vision from the bench', { size: 13, weight: 600 })
    return 420
  }
  if (/museum gallery as argument|centre, labels, margins/.test(s)) {
    b.rect(120, 70, 300, 200, AMBER, { fill: 'none', sw: 4 })
    b.text(270, 56, 'centre — the argument', { size: 13, weight: 700 })
    b.rect(560, 96, 84, 64, DIM, { fill: 'none', dash: '6 4' })
    b.text(602, 84, 'missing work', { size: 12, cls: 'art-svg-text-dim' })
    b.label(46, 372, W - 92, 'Centre, labels and margins argue; the empty space argues too', { size: 13, weight: 600 })
    return 420
  }
  return 376
}

const drawWeave: Renderer = (b, ctx) => {
  const s = ctx.spec.toLowerCase()
  const grid = (x: number, y: number, w: number, h: number, mode: string) => {
    const cols = 8
    const rows = 7
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      let over: boolean
      if (mode === 'twill') over = ((c - r) % 4 + 4) % 4 < 2
      else if (mode === 'tapestry') over = c < 4 ? (r + c) % 2 === 0 : true
      else over = (r + c) % 2 === 0
      b.rect(x + c * (w / cols), y + r * (h / rows), w / cols - 2, h / rows - 2,
        over ? ACCENT : AMBER, { fill: over ? 'var(--surface2)' : 'var(--amber-bg)', sw: 1.2 })
    }
    // Warp ends above, weft arrow at side.
    for (let c = 0; c < cols; c++) b.line(x + c * (w / cols) + w / cols / 2, y - 14, x + c * (w / cols) + w / cols / 2, y, DIM)
    b.arrow(x - 26, y + h / 2, x - 6, y + h / 2, AMBER)
  }
  const items = /twill/.test(s) && /strip/.test(s)
    ? [['Plain weave', 'plain'], ['Twill', 'twill'], ['Strip-cloth join', 'tapestry']]
    : /tapestry/.test(s)
      ? [['Plain weave', 'plain'], ['Weft-faced tapestry', 'tapestry']]
      : [['Plain weave', 'plain'], ['Twill', 'twill']]
  items.forEach(([name, mode], i) => {
    const pw = (W - 72 - 14 * (items.length - 1)) / items.length
    const x = 52 + i * (pw + 14)
    grid(x, 56, pw - 24, 190, mode)
    b.label(x - 16, 258, pw, name, { size: 13.5, weight: 700 })
  })
  b.text(52, 36, 'warp ↓', { size: 12.5, anchor: 'start', cls: 'art-svg-text-dim' })
  b.text(52, 300, 'weft →', { size: 12.5, anchor: 'start', cls: 'art-svg-text-dim' })
  if (/draft/.test(s)) {
    b.label(420, 300, 264, 'Weave draft: the grid is the instruction — dark square, warp up', { size: 12.5, anchor: 'start', cls: 'art-svg-text-dim' })
    return 356
  }
  b.label(52, 316, W - 104, /tapestry/.test(s)
    ? 'In tapestry the weft covers the warp and builds the image'
    : 'Plain weave alternates every thread; twill steps diagonally', { size: 13, weight: 600 })
  return 362
}

const drawLetterAnatomy: Renderer = (b) => {
  // Latin letter with guides.
  const guides: [string, number][] = [['ascender', 64], ['cap height', 92], ['x-height', 140], ['baseline', 212], ['descender', 262]]
  guides.forEach(([name, y]) => {
    b.line(56, y, 300, y, name === 'baseline' ? RED : DIM, { dash: name === 'baseline' ? undefined : '5 4', sw: name === 'baseline' ? 2 : 1.2 })
    b.text(306, y + 4, name, { size: 12, anchor: 'start', cls: 'art-svg-text-dim' })
  })
  b.add({ t: 'text', x: 128, y: 212, text: 'R', size: 150, anchor: 'middle', cls: 'art-svg-text', weight: 700 })
  b.add({ t: 'text', x: 232, y: 212, text: 'g', size: 104, anchor: 'middle', cls: 'art-svg-text', weight: 700 })
  const parts: [string, number, number, number, number][] = [
    ['stem', 100, 150, 66, 150], ['bowl', 158, 116, 158, 100], ['leg', 178, 198, 206, 214],
    ['serif', 96, 212, 62, 232], ['ear', 258, 148, 282, 132], ['tail', 246, 252, 276, 266],
  ]
  parts.forEach(([name, px, py, tx, ty]) => {
    b.circle(px, py, 4, AMBER)
    b.line(px, py, tx, ty, DIM)
    b.text(tx, ty - 6, name, { size: 12, weight: 600 })
  })
  b.label(56, 286, 330, 'Latin: parts sit on the baseline; ascenders rise, descenders fall', { size: 12.5, anchor: 'start', cls: 'art-svg-text-dim' })
  // Arabic joining.
  b.label(440, 36, 244, 'Arabic — letters join', { size: 13.5, anchor: 'start', weight: 700 })
  b.line(440, 128, 684, 128, RED, { sw: 2 })
  b.add({ t: 'text', x: 562, y: 124, text: 'بـبـب', size: 54, anchor: 'middle', cls: 'art-svg-text' })
  b.label(440, 140, 244, 'Initial, medial and final forms join along the baseline, right to left', { size: 12, anchor: 'start', cls: 'art-svg-text-dim' })
  // Devanagari headline.
  b.label(440, 196, 244, 'Devanagari — headline', { size: 13.5, anchor: 'start', weight: 700 })
  b.add({ t: 'text', x: 500, y: 268, text: 'क', size: 64, anchor: 'middle', cls: 'art-svg-text' })
  b.add({ t: 'text', x: 576, y: 268, text: 'म', size: 64, anchor: 'middle', cls: 'art-svg-text' })
  b.line(462, 216, 614, 216, AMBER, { sw: 3 })
  b.label(440, 282, 244, 'Letters hang from the shirorekha headline', { size: 12, anchor: 'start', cls: 'art-svg-text-dim' })
  // Chinese guide grid.
  b.label(56, 330, 244, 'Chinese — character frame', { size: 13.5, anchor: 'start', weight: 700 })
  b.rect(76, 362, 104, 104, INK, { fill: 'none', sw: 2 })
  b.line(76, 362, 180, 466, DIM, { dash: '4 4' })
  b.line(180, 362, 76, 466, DIM, { dash: '4 4' })
  b.line(128, 362, 128, 466, DIM, { dash: '4 4' })
  b.line(76, 414, 180, 414, DIM, { dash: '4 4' })
  b.add({ t: 'text', x: 128, y: 442, text: '永', size: 78, anchor: 'middle', cls: 'art-svg-text' })
  b.label(200, 382, 220, 'Strokes balance inside a square frame; the grid guides proportion', { size: 12, anchor: 'start', cls: 'art-svg-text-dim' })
  return 492
}

const drawTypeSetting: Renderer = (b) => {
  const sample = 'Good type is invisible. The reader should notice the argument, not the letterforms, and the eye should travel line to line without losing its place or stumbling over the spacing.'
  const panels: [string, number, number, string][] = [
    ['Tight leading', 15, 196, 'lines crowd; ascenders touch descenders'],
    ['Long measure', 21, 300, 'the eye loses the next line start'],
    ['Clear grid', 21, 196, 'measure and leading in balance'],
  ]
  panels.forEach(([name, leading, measure, note], i) => {
    const pw = (W - 72 - 28) / 3
    const x = 36 + i * (pw + 14)
    b.panel(x, 30, pw, 252)
    const lines = wrapText(sample, Math.min(measure, pw - 24), 12.5)
    lines.slice(0, 11).forEach((line, li) => {
      b.text(x + 12, 66 + li * leading, line, { size: 12.5, anchor: 'start' })
    })
    b.label(x + 8, 248, pw - 16, name, { size: 13.5, weight: 700 })
    b.label(x + 8, 272, pw - 16, note, { size: 11.5, cls: 'art-svg-text-dim' })
  })
  // Leading + measure annotation.
  b.arrow(52, 66, 52, 81, RED)
  b.text(58, 62, 'leading', { size: 12, anchor: 'start', cls: 'art-svg-text-dim' })
  return 330
}

const drawPoster: Renderer = (b, ctx) => {
  if (/repetition|street/.test(ctx.spec.toLowerCase())) {
    b.line(36, 300, 684, 300, INK, { sw: 2.5 })
    for (let i = 0; i < 6; i++) {
      const x = 66 + i * 104
      const tilt = [-2, 1.5, -1, 2, -1.5, 1][i]
      b.rect(x, 128, 74, 118, INK, { fill: 'none', sw: 2, rotate: tilt })
      b.circle(x + 37, 164, 17, i % 2 ? AMBER : RED, { fill: 'none', sw: 2.5, rotate: tilt })
      for (let l = 0; l < 3; l++) b.line(x + 12, 198 + l * 15, x + 62 - l * 8, 198 + l * 15, DIM, { sw: 2.5, rotate: tilt })
      b.line(x + 37, 246, x + 37, 300, DIM)
    }
    figure(b, 120, 330, 76, 'profile')
    figure(b, 560, 330, 76, 'profile')
    b.label(36, 348, W - 72, 'Campaign repetition: the same poster along a street — placement is part of the message', { size: 13, weight: 600 })
    return 396
  }
  // Five-question frame around a blank poster.
  b.rect(272, 66, 176, 240, INK, { fill: 'none', sw: 3 })
  b.circle(360, 140, 34, AMBER, { fill: 'none', sw: 2.5 })
  for (let l = 0; l < 4; l++) b.line(300, 202 + l * 22, 420 - l * 16, 202 + l * 22, DIM, { sw: 3 })
  b.text(360, 52, 'the poster', { size: 12.5, cls: 'art-svg-text-dim' })
  const questions: [string, number, number][] = [
    ['Maker — who paid?', 130, 96],
    ['Shown — what is pictured?', 130, 196],
    ['Missing — who is absent?', 130, 296],
    ['Action — what must I do?', 590, 146],
    ['Evidence — how do I know?', 590, 256],
  ]
  questions.forEach(([q, px, py]) => {
    b.label(px - 104, py - 14, 208, q, { size: 13.5, weight: 700 })
    b.arrow(px < 360 ? px + 104 : px - 104, py, px < 360 ? 266 : 454, py + (186 - py) * 0.3, DIM)
  })
  return 346
}

const drawShotScale: Renderer = (b) => {
  const shots: [string, string][] = [
    ['Extreme long shot', 'ELS'],
    ['Long shot', 'LS'],
    ['Medium shot', 'MS'],
    ['Close-up', 'CU'],
    ['Extreme close-up', 'ECU'],
  ]
  const pw = (W - 64 - 48) / 5
  shots.forEach(([name, abbr], i) => {
    const x = 32 + i * (pw + 12)
    const cx = x + pw / 2
    b.rect(x, 44, pw, 168, INK, { fill: 'none', sw: 2.5 })
    // Frame corners.
    for (const [fx, fy, sx, sy] of [[x, 44, 1, 1], [x + pw, 44, -1, 1], [x, 212, 1, -1], [x + pw, 212, -1, -1]] as const) {
      b.polyline(`${fx + sx * 16},${fy} ${fx},${fy} ${fx},${fy + sy * 16}`, RED, { sw: 3 })
    }
    if (i === 0) {
      b.polygon(`${x + 6},176 ${x + pw * 0.42},92 ${x + pw * 0.72},176`, DIM, { fill: 'none' })
      b.circle(x + pw - 22, 72, 11, AMBER, { fill: 'none', sw: 2 })
      figure(b, cx, 196, 34)
      b.line(x + 6, 196, x + pw - 6, 196, DIM)
    } else if (i === 1) {
      b.line(x + 6, 196, x + pw - 6, 196, DIM)
      figure(b, cx, 196, 128)
    } else if (i === 2) {
      // Waist up: figure cropped by frame bottom.
      b.circle(cx, 92, 21, INK, { fill: 'none', sw: 2.5 })
      b.path(`M${cx - 30} 212 L${cx - 24} 128 Q${cx} 112 ${cx + 24} 128 L${cx + 30} 212`, INK, { fill: 'none', sw: 2.5 })
      b.path(`M${cx - 24} 136 L${cx - 44} 196 M${cx + 24} 136 L${cx + 44} 196`, INK, { fill: 'none', sw: 2.5 })
      b.line(x + 8, 212, x + pw - 8, 212, DIM, { dash: '4 3' })
    } else if (i === 3) {
      b.ellipse(cx, 128, 40, 54, INK, { fill: 'none', sw: 2.5 })
      b.circle(cx - 15, 116, 4, INK)
      b.circle(cx + 15, 116, 4, INK)
      b.path(`M${cx} 122 L${cx - 5} 140 L${cx + 5} 140`, INK, { fill: 'none' })
      b.path(`M${cx - 14} 158 Q${cx} 166 ${cx + 14} 158`, INK, { fill: 'none' })
      b.path(`M${cx - 40} 104 Q${cx} 62 ${cx + 40} 104`, DIM, { fill: 'none', sw: 2 })
    } else {
      // Eyes only.
      for (const ex of [cx - 30, cx + 30]) {
        b.path(`M${ex - 24} 128 Q${ex} 104 ${ex + 24} 128 Q${ex} 148 ${ex - 24} 128 Z`, INK, { fill: 'none', sw: 2.5 })
        b.circle(ex, 127, 10, ACCENT, { fill: 'none', sw: 2.5 })
        b.circle(ex, 127, 4.5, INK)
        b.path(`M${ex - 26} 104 Q${ex} 92 ${ex + 26} 104`, INK, { fill: 'none', sw: 3 })
      }
    }
    b.label(x - 4, 222, pw + 8, name, { size: 12.5, weight: 700 })
    b.text(cx, 34, abbr, { size: 12.5, weight: 700, cls: 'art-svg-text-dim' })
    if (i < 4) b.arrow(x + pw + 1, 128, x + pw + 11, 128, DIM)
  })
  b.label(32, 272, W - 64, 'Same figure, five framings: context falls away as intimacy rises', { size: 13, weight: 600 })
  return 318
}

const drawCameraPlan: Renderer = (b) => {
  // Set plan with camera positions and movement arrows.
  b.rect(150, 60, 420, 250, INK, { fill: 'none', sw: 2.5 })
  b.text(360, 50, 'set plan', { size: 12.5, cls: 'art-svg-text-dim' })
  b.rect(300, 84, 120, 26, DIM, { fill: 'none' })
  b.text(360, 102, 'backdrop', { size: 12, cls: 'art-svg-text-dim' })
  figure(b, 330, 210, 74)
  figure(b, 402, 210, 74, 'profile')
  b.text(366, 232, 'actors', { size: 12, cls: 'art-svg-text-dim' })
  // Camera + view cone.
  b.rect(336, 272, 48, 30, INK, { fill: 'none', sw: 2.5 })
  b.polygon('344,272 300,150 420,150 376,272', AMBER, { fill: 'var(--amber-bg)', opacity: 0.55, stroke: 'none' })
  b.text(360, 322, 'camera', { size: 12.5, weight: 700 })
  const moves: [string, () => void][] = [
    ['Pan — rotate left/right', () => { b.path('M316 258 A52 52 0 0 1 404 258', ACCENT, { fill: 'none', sw: 2.5 }); b.arrow(404, 258, 396, 244, ACCENT) }],
    ['Tilt — rotate up/down', () => { b.path('M452 286 A40 40 0 0 0 452 214', TEAL, { fill: 'none', sw: 2.5 }); b.arrow(452, 214, 442, 228, TEAL) }],
    ['Track — move on rails', () => { b.line(180, 286, 300, 286, RED, { sw: 2.5 }); b.line(180, 298, 300, 298, RED, { sw: 2.5 }); b.arrow(300, 292, 322, 292, RED) }],
    ['Handheld — free, unsteady', () => { b.path('M500 150 q14 -16 28 0 q14 16 28 0 q14 -16 28 0', AMBER, { fill: 'none', sw: 2.5 }) }],
  ]
  moves.forEach(([name, draw], i) => {
    draw()
    const positions: [number, number][] = [[360, 352], [500, 196], [196, 352], [542, 122]]
    b.label(positions[i][0] - 90, positions[i][1], 180, name, { size: 12.5, weight: 600 })
  })
  // Angle note.
  b.label(36, 84, 120, 'High angle looks down; low angle looks up', { size: 12.5, anchor: 'start', cls: 'art-svg-text-dim' })
  return 404
}

const drawProportionFigure: Renderer = (b, ctx) => {
  const egyptian = /egypt|canon|grid diagram/.test(ctx.spec.toLowerCase())
  const cx = 300
  const ground = 400
  const h = 340
  // Grid behind figure.
  const units = egyptian ? 18 : 8
  for (let i = 0; i <= units; i++) {
    const y = ground - (h / units) * i
    b.line(cx - 120, y, cx + 120, y, DIM, { dash: '3 4', opacity: 0.8 })
    if (!egyptian || i % 3 === 0) b.text(cx - 130, y + 4, String(units - i), { size: 11, anchor: 'end', cls: 'art-svg-text-dim' })
  }
  for (let i = -2; i <= 2; i++) b.line(cx + i * 40, ground - h, cx + i * 40, ground, DIM, { dash: '3 4', opacity: 0.6 })
  figure(b, cx, ground, h, egyptian ? 'profile' : 'standing')
  b.line(cx - 150, ground, cx + 150, ground, INK, { sw: 2 })
  // Balance line + tilts.
  b.line(cx, ground - h - 16, cx, ground, RED, { dash: '6 4', sw: 2 })
  b.text(cx, ground - h - 26, 'balance line', { size: 12, cls: 'art-svg-text-dim' })
  const hipY = ground - h * 0.48
  const neckY = ground - h + h * 0.15
  b.line(cx - 44, neckY, cx + 44, neckY - 8, ACCENT, { sw: 2.5 })
  b.line(cx - 44, hipY, cx + 44, hipY + 8, ACCENT, { sw: 2.5 })
  b.label(468, 96, 216, egyptian ? 'Egyptian canon: 18 grid units to the hairline' : 'Head-unit divisions: measure the figure in heads', { size: 13, anchor: 'start', weight: 700 })
  b.arrow(462, 128, cx + 60, 128, DIM)
  b.label(468, 196, 216, 'Shoulder and pelvis tilt against each other', { size: 12.5, anchor: 'start', cls: 'art-svg-text-dim' })
  b.arrow(462, 222, cx + 48, hipY, DIM)
  b.label(468, 300, 216, egyptian ? 'The grid fixes proportion before carving begins' : 'Check landmarks against the unit system, then correct the largest error', { size: 12.5, anchor: 'start', cls: 'art-svg-text-dim' })
  return 436
}

const drawHeadConstruction: Renderer = (b) => {
  const cx = 280
  // Cranial mass + face plane.
  b.ellipse(cx, 150, 96, 104, INK, { fill: 'none', sw: 2.5 })
  b.polygon(`${cx - 58},128 ${cx + 58},128 ${cx + 40},286 ${cx - 40},286`, ACCENT, { fill: 'none', sw: 2.5 })
  // Thirds.
  const thirds: [string, number][] = [['hairline', 92], ['brow', 156], ['nose base', 220], ['chin', 286]]
  thirds.forEach(([name, y]) => {
    b.line(cx - 130, y, cx + 130, y, DIM, { dash: '5 4' })
    b.text(cx + 140, y + 4, name, { size: 12.5, anchor: 'start', cls: 'art-svg-text-dim' })
  })
  // Eye line + features.
  b.line(cx - 58, 176, cx + 58, 176, RED, { dash: '3 3' })
  b.text(cx + 140, 180, 'eye line', { size: 12.5, anchor: 'start', cls: 'art-svg-text-dim' })
  for (const ex of [cx - 30, cx + 30]) {
    b.path(`M${ex - 16} 176 Q${ex} 164 ${ex + 16} 176 Q${ex} 186 ${ex - 16} 176 Z`, INK, { fill: 'none', sw: 2 })
    b.circle(ex, 175, 4, INK)
  }
  b.path(`M${cx} 182 L${cx - 8} 216 L${cx + 8} 216`, INK, { fill: 'none', sw: 2 })
  b.path(`M${cx - 22} 248 Q${cx} 258 ${cx + 22} 248`, INK, { fill: 'none', sw: 2 })
  b.ellipse(cx - 92, 196, 14, 24, INK, { fill: 'none', sw: 2 })
  b.ellipse(cx + 92, 196, 14, 24, INK, { fill: 'none', sw: 2 })
  b.text(cx - 92, 240, 'ear', { size: 12, cls: 'art-svg-text-dim' })
  // Feature-width comparison.
  b.line(cx - 46, 330, cx + 46, 330, ACCENT, { sw: 2.5 })
  for (let i = 0; i <= 4; i++) b.line(cx - 46 + i * 23, 322, cx - 46 + i * 23, 338, ACCENT, { sw: 2 })
  b.label(cx - 130, 348, 260, 'Five eye-widths across the face', { size: 12.5, cls: 'art-svg-text-dim' })
  b.label(496, 84, 196, 'Cranial mass behind, face plane in front', { size: 13, anchor: 'start', weight: 700 })
  b.arrow(490, 116, cx + 84, 116, DIM)
  b.label(496, 196, 196, 'Landmarks placed by measurement, not symbol', { size: 12.5, anchor: 'start', cls: 'art-svg-text-dim' })
  return 404
}

const drawHouseFour: Renderer = (b) => {
  const pw = (W - 64 - 14) / 2
  const panels: [string, (x: number, y: number) => void][] = [
    ['Plan — from above', (x, y) => housePlan(b, x + 30, y + 16, pw - 60, 150)],
    ['Section — cut through', (x, y) => houseSection(b, x + 26, y + 22, pw - 52, 146)],
    ['Elevation — front view', (x, y) => houseElevation(b, x + 26, y + 22, pw - 52, 146)],
    ['Axonometric — measurable 3D', (x, y) => houseAxonometric(b, x + 18, y + 14, pw - 36, 156)],
  ]
  panels.forEach(([name, draw], i) => {
    const x = 32 + (i % 2) * (pw + 14)
    const y = 20 + Math.floor(i / 2) * 232
    b.panel(x, y, pw, 218)
    draw(x, y)
    b.label(x + 8, y + 186, pw - 16, name, { size: 13.5, weight: 700 })
  })
  return 20 + 2 * 232
}

const drawZones: Renderer = (b, ctx) => {
  const items = cleanLabels(ctx.labels, 6)
  b.ellipse(360, 196, 150, 104, INK, { fill: 'none', sw: 2.5, dash: '8 5' })
  b.text(360, 188, 'the site', { size: 15, weight: 700 })
  b.text(360, 212, 'void at its centre', { size: 12, cls: 'art-svg-text-dim' })
  items.slice(0, 6).forEach((name, i) => {
    const a = (i * 2 * Math.PI) / Math.min(6, items.length) - Math.PI / 2
    const px = 360 + 262 * Math.cos(a)
    const py = 196 + 148 * Math.sin(a)
    scene(b, px - 40, py - 44, 80, 62, name, ctx.subject)
    b.label(px - 84, py + 22, 168, name, { size: 12.5, weight: 600 })
    b.line(360 + 152 * Math.cos(a), 196 + 106 * Math.sin(a), px - 44 * Math.cos(a), py - 30 * Math.sin(a), DIM, { dash: '4 3' })
  })
  return 396
}

function flowNodes(ctx: Ctx): string[] {
  if (/piece-mould casting/i.test(ctx.spec)) {
    return ['Piece moulds made', 'Sections assembled', 'Bronze poured', 'Mould broken away', 'Casting finished']
  }
  if (/exchange valuables circulating/i.test(ctx.spec)) {
    return ['Valuable given', 'Obligation created', 'Counter-gift returned', 'Rank and alliance confirmed']
  }
  const s = ctx.subject
  const junk = /\s+(?:as|with|showing|labelled|labeled|marked|drawn|where|when)\b.*$/i
  const tidy = (parts: string[]) =>
    parts
      .map((p) => cap(p.replace(junk, '').replace(/^(?:a|an|the|from|through|to)\s+/i, '').trim()))
      .filter((p) => p.length >= 2 && p.length <= 52)
  // Parenthetical stage list.
  const paren = ctx.spec.match(/\(([^)]{8,200})\)/)
  if (paren && /[,|]/.test(paren[1])) {
    const parts = tidy(paren[1].split(/\s*[,|]\s*|\s+and\s+/))
    if (parts.length >= 3) return parts.slice(0, 9)
  }
  // "from A to B to C" / "A to B to C".
  if ((s.match(/\s+to\s+/g) ?? []).length >= 2) {
    const parts = tidy(s.split(/\s+to\s+/).map((p) => p.replace(/^.*?(?:from|flow|chain|loop|pipeline|diagram)\s+/i, '')))
    if (parts.length >= 3) return parts.slice(0, 9)
  }
  // Comma list in the subject.
  const commaSeg = s.split(/[:—-]\s*/).find((seg) => (seg.match(/,/g) ?? []).length >= 2)
  if (commaSeg) {
    const parts = tidy(commaSeg.split(/,\s*(?:and\s+)?|\s+and\s+/))
    if (parts.length >= 3) return parts.slice(0, 9)
  }
  const labels = cleanLabels(ctx.labels, 9)
  return labels.length >= 2 ? labels : [cap(ctx.subject)]
}

const drawFlow: Renderer = (b, ctx) => {
  const s = ctx.spec.toLowerCase()
  const nodes = flowNodes(ctx)
  const n = nodes.length
  if (/loop|circulating|circuit|relational work/.test(s) && n >= 4) {
    const cx = 360
    const cy = 210
    const rx = 252
    const ry = 138
    nodes.forEach((name, i) => {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / n
      const px = cx + rx * Math.cos(a)
      const py = cy + ry * Math.sin(a)
      b.rect(px - 76, py - 30, 152, 60, [ACCENT, TEAL, AMBER, RED, DIM][i % 5], { fill: 'var(--surface)', sw: 2.5, round: 10 })
      b.label(px - 70, py - 22, 140, name, { size: 12.5, weight: 600 })
      const a2 = -Math.PI / 2 + ((i + 1) * 2 * Math.PI) / n
      const mx = cx + (rx - 6) * Math.cos((a + a2) / 2)
      const my = cy + (ry - 6) * Math.sin((a + a2) / 2)
      const tx = cx + rx * Math.cos(a2)
      const ty = cy + ry * Math.sin(a2)
      b.arrow(mx, my, mx + (tx - mx) * 0.34, my + (ty - my) * 0.34, DIM)
    })
    b.label(260, 190, 200, /circuit/.test(s) ? 'the circuit' : 'the loop', { size: 13, cls: 'art-svg-text-dim' })
    return 404
  }
  if (/fork|versus|branching/.test(s)) {
    const trunk = nodes[0] ?? 'Object'
    b.rect(46, 150, 170, 64, INK, { fill: 'none', sw: 2.5, round: 10 })
    b.label(56, 162, 150, trunk, { size: 13.5, weight: 700 })
    const branches = nodes.slice(1, 5)
    const names = branches.length >= 2 ? branches : ['Allowed path', 'Barred path']
    names.forEach((name, i) => {
      const y = 44 + i * 92
      const barred = /barred|operating deficit|loan/.test(name.toLowerCase()) && i === names.length - 1
      b.path(`M216 182 C300 182 320 ${y + 32} 404 ${y + 32}`, barred ? RED : TEAL, { fill: 'none', sw: 2.5, dash: barred ? '7 5' : undefined })
      b.rect(404, y, 260, 64, barred ? RED : TEAL, { fill: 'none', sw: 2.5, round: 10 })
      b.circle(404, y + 32, 6, barred ? RED : TEAL, { fill: 'var(--surface)', sw: 2.5 })
      b.label(418, y + 12, 232, name, { size: 13, anchor: 'start', weight: 600 })
      if (barred) {
        b.line(404, y, 664, y + 64, RED, { sw: 2 })
        b.text(534, y + 88, 'barred', { size: 12, weight: 700 })
      }
    })
    return 44 + names.length * 92 + 30
  }
  // Serpentine chain, three per row.
  const perRow = n <= 4 ? n : 3
  const rows = Math.ceil(n / perRow)
  const nw = (W - 64 - 34 * (perRow - 1)) / perRow
  let maxY = 0
  nodes.forEach((name, i) => {
    const row = Math.floor(i / perRow)
    const colInRow = i % perRow
    const col = row % 2 === 0 ? colInRow : perRow - 1 - colInRow
    const x = 32 + col * (nw + 34)
    const y = 36 + row * 118
    maxY = Math.max(maxY, y + 84)
    const stop = /stop point|gate|decision/.test(s) && i > 0 && i < n - 1
    b.rect(x, y, nw, 84, [ACCENT, TEAL, AMBER, RED, DIM][i % 5], { fill: 'var(--surface)', sw: 2.5, round: 10 })
    b.badge(x + 18, y + 18, i + 1)
    b.label(x + 12, y + 34, nw - 24, name, { size: 13, weight: 600 })
    if (stop) {
      b.polygon(`${x + nw - 20},${y + 8} ${x + nw - 6},${y + 22} ${x + nw - 20},${y + 36} ${x + nw - 34},${y + 22}`, RED, { fill: 'none', sw: 2 })
      b.text(x + nw - 20, y + 27, '!', { size: 13, weight: 700 })
    }
    if (/risk|consent|gap|weak|failure/.test(s) && i > 0) {
      b.circle(x + nw - 16, y + 66, 8, AMBER, { fill: 'none', sw: 2 })
      b.text(x + nw - 16, y + 70, '!', { size: 11, weight: 700 })
    }
    if (i < n - 1) {
      const nextRow = Math.floor((i + 1) / perRow)
      if (nextRow === row) {
        const dir = row % 2 === 0 ? 1 : -1
        const ax = dir > 0 ? x + nw + 3 : x - 3
        b.arrow(ax, y + 42, ax + dir * 28, y + 42, DIM)
      } else {
        b.arrow(x + nw / 2, y + 88, x + nw / 2, y + 112, DIM)
      }
    }
  })
  if (/non-identity|separate boxes/.test(s)) {
    b.label(32, maxY + 12, W - 64, '≠  Each box is a different thing: owning the token is not owning the file, the copyright, or the work', { size: 13, weight: 600 })
    return maxY + 60
  }
  if (/stop point|gate/.test(s)) {
    b.label(32, maxY + 12, W - 64, '◆  Stop points: the process may legitimately end here', { size: 12.5, cls: 'art-svg-text-dim' })
    return maxY + 52
  }
  return maxY + 28
}

const drawMatrix: Renderer = (b, ctx) => {
  const s = ctx.spec.toLowerCase()
  let cols = cleanLabels(ctx.labels, 6)
  let rows: string[] = []
  const byMatch = ctx.subject.match(/\bby\s+([^.;]+)$/i) ?? ctx.subject.match(/\brows? for\s+([^.;]+)/i)
  if (byMatch) {
    rows = byMatch[1]
      .split(/,\s*(?:and\s+)?|\s+and\s+/)
      .map((r) => cap(r.replace(/\s+(?:as|with|labelled|labeled).*$/i, '').trim()))
      .filter((r) => r.length >= 3 && r.length <= 44)
      .slice(0, 5)
  }
  if (/comparison matrix|rows for line/.test(s)) {
    rows = cols.slice(0, 9)
    cols = ['Work A', 'Work B']
  }
  if (/ten-agents|risk matrix/.test(s)) {
    // Likelihood × loss grid.
    b.label(36, 14, W - 72, 'Risk matrix — likelihood against loss', { size: 14.5, weight: 700 })
    const gx = 150
    const gy = 56
    const cell = 104
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
      const risk = (r + c) / 4
      b.rect(gx + c * cell, gy + (2 - r) * cell, cell - 4, cell - 4, INK,
        { fill: `hsl(${140 - risk * 140} 58% ${62 - risk * 18}%)`, stroke: 'none' })
    }
    ;['low', 'medium', 'high'].forEach((name, i) => {
      b.text(gx + i * cell + cell / 2, gy + 3 * cell + 22, name, { size: 12.5, cls: 'art-svg-text-dim' })
      b.text(gx - 14, gy + (2 - i) * cell + cell / 2, name, { size: 12.5, anchor: 'end', cls: 'art-svg-text-dim' })
    })
    b.text(gx + 1.5 * cell, gy + 3 * cell + 48, 'loss if it happens →', { size: 13, weight: 600 })
    b.label(36, gy + 3 * cell + 66, W - 72, 'Plot each agent — dissociation included — then fund the top-right first', { size: 13, weight: 600 })
    return gy + 3 * cell + 116
  }
  if (cols.length < 2) cols = ['Option A', 'Option B']
  if (!rows.length) rows = ['What to look for', 'Evidence to cite']
  const labelW = 150
  const colW = (W - 64 - labelW) / cols.length
  const headerH = 76
  const rowH = rows.length > 5 ? 44 : 56
  // Header with a small scene per column.
  cols.forEach((col, i) => {
    const x = 32 + labelW + i * colW
    b.rect(x, 24, colW - 4, headerH, [ACCENT, TEAL, AMBER, RED, DIM, ACCENT][i % 6], { fill: 'none', sw: 2.5, round: 6 })
    if (colW > 110) scene(b, x + colW / 2 - 30, 30, 60, 38, /^work /i.test(col) ? (i === 0 ? 'landscape scene' : 'portrait figure') : col, ctx.subject)
    b.label(x + 6, 24 + headerH - 30, colW - 16, col, { size: 12.5, weight: 700 })
  })
  b.label(32, 44, labelW - 10, 'Compare ↓', { size: 12.5, anchor: 'start', cls: 'art-svg-text-dim' })
  rows.forEach((row, r) => {
    const y = 24 + headerH + 8 + r * rowH
    b.label(32, y + 8, labelW - 12, row, { size: 12.5, anchor: 'start', weight: 600 })
    cols.forEach((_, i) => {
      const x = 32 + labelW + i * colW
      b.rect(x, y, colW - 4, rowH - 6, DIM, { fill: 'none', round: 4 })
      b.line(x + 12, y + rowH - 22, x + colW - 22, y + rowH - 22, DIM, { dash: '2 4' })
      b.text(x + 12, y + 20, 'evidence:', { size: 11, anchor: 'start', cls: 'art-svg-text-dim' })
    })
  })
  return 24 + headerH + 8 + rows.length * rowH + 24
}

const drawTimeline: Renderer = (b, ctx) => {
  const s = ctx.spec.toLowerCase()
  if (/provenance chain/.test(s)) {
    const links = ['Maker’s studio', 'First sale', 'Collection A', 'Dealer', 'Museum']
    const dates = ['1908', '1912', '1924', '', '1958']
    links.forEach((name, i) => {
      const x = 30 + i * 128 + (i >= 3 ? 34 : 0)
      const weak = i === 3
      b.rect(x, 96, 118, 58, weak ? AMBER : ACCENT, { fill: 'var(--surface)', sw: 2.5, round: 8, dash: weak ? '7 5' : undefined })
      b.label(x + 8, 108, 102, name, { size: 12.5, weight: 700 })
      b.text(x + 59, 176, dates[i], { size: 12, cls: 'art-svg-text-dim' })
      if (i < links.length - 1) {
        if (i === 2) {
          // Bracketed gap.
          b.rect(x + 118, 96, 48, 58, RED, { fill: 'var(--red-bg)', stroke: 'none' })
          for (let hx = 0; hx < 9; hx++) b.line(x + 120 + hx * 5, 154, x + 128 + hx * 5, 96, RED, { opacity: 0.6 })
          b.line(x + 118, 84, x + 166, 84, RED, { sw: 2.5 })
          b.line(x + 118, 78, x + 118, 90, RED, { sw: 2.5 })
          b.line(x + 166, 78, x + 166, 90, RED, { sw: 2.5 })
          b.text(x + 142, 74, 'gap', { size: 12, weight: 700 })
        } else {
          b.line(x + 118, 125, x + 134, 125, INK, { sw: 3 })
        }
      }
      if (weak) {
        b.polygon(`${x + 98},70 ${x + 112},94 ${x + 84},94`, AMBER, { fill: 'none', sw: 2.5 })
        b.text(x + 98, 90, '!', { size: 14, weight: 700 })
        b.text(x + 98, 60, 'weak link', { size: 12, weight: 700 })
      }
    })
    b.label(36, 196, W - 72, 'Gap 1933–1951: bracketed and hatched — no document covers these years, and the chain does not pretend otherwise', { size: 13, weight: 600 })
    b.label(36, 244, W - 72, 'Solid links are documented; the dealer link is flagged weak until a record supports it', { size: 12.5, cls: 'art-svg-text-dim' })
    return 292
  }
  if (/itinerary/.test(s)) {
    const pts: [string, number, number, boolean][] = [
      ['Workshop', 90, 240, true],
      ['Port', 230, 150, true],
      ['Unknown', 370, 210, false],
      ['Court', 510, 110, true],
      ['Museum', 640, 190, true],
    ]
    pts.forEach(([name, px, py, known], i) => {
      if (i < pts.length - 1) {
        const [nx, ny] = [pts[i + 1][1], pts[i + 1][2]]
        b.line(px, py, nx, ny, known && pts[i + 1][3] ? INK : DIM, { sw: 2.5, dash: known && pts[i + 1][3] ? undefined : '7 6' })
      }
    })
    pts.forEach(([name, px, py, known]) => {
      b.circle(px, py, 13, known ? ACCENT : RED, { fill: 'var(--surface)', sw: 2.5, dash: known ? undefined : '4 3' })
      b.text(px, py + 5, known ? '●' : '?', { size: 13, weight: 700 })
      b.text(px, py - 24, name, { size: 13, weight: 700 })
    })
    b.label(36, 292, W - 72, 'Documented points solid, inferred route dashed, unknown steps marked ?', { size: 13, weight: 600 })
    return 340
  }
  if (/pigment timeline/.test(s)) {
    const bars: [string, number, number, string][] = [
      ['Earth and mineral colours', 0, 1, 'hsl(24 52% 42%)'],
      ['Lake pigments', 0.32, 1, 'hsl(340 55% 46%)'],
      ['Chrome yellow (1809)', 0.78, 0.94, 'hsl(46 92% 50%)'],
      ['Synthetic ultramarine (1828)', 0.8, 1, 'hsl(228 72% 44%)'],
      ['Cadmium colours (1840s)', 0.82, 0.97, 'hsl(36 94% 52%)'],
      ['Titanium white (1921)', 0.9, 1, 'hsl(210 12% 88%)'],
    ]
    bars.forEach(([name, from, to, fill], i) => {
      const y = 44 + i * 46
      b.label(36, y, 220, name, { size: 12.5, anchor: 'start', weight: 600 })
      b.rect(266 + from * 392, y + 2, (to - from) * 392, 26, INK, { fill })
    })
    b.line(266, 330, 658, 330, INK, { sw: 2 })
    ;[['ancient', 266], ['1500', 430], ['1800', 560], ['today', 658]].forEach(([name, px]) => {
      b.line(px as number, 324, px as number, 336, INK, { sw: 2 })
      b.text(px as number, 354, name as string, { size: 12, cls: 'art-svg-text-dim' })
    })
    return 384
  }
  if (/chronology bars/.test(s)) {
    const bars: [string, number, number][] = [
      ['Egypt', 0.02, 0.86],
      ['Nubia', 0.14, 0.8],
      ['Nok', 0.42, 0.72],
      ['Aksum', 0.66, 0.84],
    ]
    bars.forEach(([name, from, to], i) => {
      const y = 52 + i * 56
      b.label(36, y + 6, 110, name, { size: 14, anchor: 'start', weight: 700 })
      b.rect(156 + from * 500, y, (to - from) * 500, 34, [AMBER, TEAL, RED, ACCENT][i], { fill: 'none', sw: 2.5, round: 6 })
    })
    b.line(156, 292, 656, 292, INK, { sw: 2 })
    ;[['3000 BCE', 156], ['1000 BCE', 330], ['1 CE', 470], ['1000 CE', 656]].forEach(([name, px]) => {
      b.line(px as number, 286, px as number, 298, INK, { sw: 2 })
      b.text(px as number, 318, name as string, { size: 12, cls: 'art-svg-text-dim' })
    })
    b.label(36, 338, W - 72, 'These worlds overlap in time — none is simply “before” the others', { size: 13, weight: 600 })
    return 386
  }
  if (/timeline of terms|genji/.test(s)) {
    const terms: [string, number][] = [
      ['Genji c.1000', 0.04], ['Zeami', 0.34], ['Rikyū', 0.48], ['Norinaga', 0.68], ['Okakura / Kuki', 0.86], ['Tanizaki', 0.96],
    ]
    b.line(56, 170, 664, 170, INK, { sw: 2.5 })
    terms.forEach(([name, frac], i) => {
      const px = 56 + frac * 608
      b.circle(px, 170, 8, [ACCENT, TEAL, AMBER, RED, DIM, ACCENT][i], { fill: 'var(--surface)', sw: 2.5 })
      b.line(px, 170, px, i % 2 ? 226 : 114, DIM)
      b.label(px - 62, i % 2 ? 232 : 76, 124, name, { size: 12.5, weight: 700 })
    })
    b.text(56, 330, '1000', { size: 12, anchor: 'start', cls: 'art-svg-text-dim' })
    b.text(664, 330, 'today', { size: 12, anchor: 'end', cls: 'art-svg-text-dim' })
    b.label(36, 352, W - 72, 'Aesthetic terms have birthdays — none of them is timeless', { size: 13, weight: 600 })
    return 400
  }
  if (/fountain/.test(s)) {
    const events: [string, string][] = [
      ['1917', 'Submitted, hidden behind a screen'],
      ['1917', 'Original lost'],
      ['1917', 'Known through Stieglitz’s photograph'],
      ['Later', 'Authorised replicas enter museums'],
    ]
    b.line(70, 150, 650, 150, INK, { sw: 2.5 })
    events.forEach(([date, name], i) => {
      const px = 110 + i * 168
      b.circle(px, 150, 10, i === 1 ? RED : ACCENT, { fill: 'var(--surface)', sw: 2.5 })
      b.text(px, 122, date, { size: 13, weight: 700 })
      b.label(px - 78, 172, 156, name, { size: 12.5, weight: 600 })
      if (i === 0) {
        b.rect(px - 30, 44, 60, 52, DIM, { fill: 'none', dash: '5 4' })
        b.text(px, 36, 'screen', { size: 11.5, cls: 'art-svg-text-dim' })
      }
      if (i === 2) scene(b, px - 34, 44, 68, 52, 'camera photograph', '')
      if (i === 3) scene(b, px - 34, 44, 68, 52, 'museum building', '')
    })
    b.label(36, 252, W - 72, 'Lost original, photograph and replicas are different things — context and object both change', { size: 13, weight: 600 })
    return 300
  }
  if (/cinema industries|world timeline/.test(s)) {
    const regions = ['North America', 'Europe', 'East Asia', 'South Asia', 'Latin America', 'Africa & Middle East']
    regions.forEach((name, i) => {
      const y = 56 + i * 46
      b.label(36, y, 170, name, { size: 12.5, anchor: 'start', weight: 600 })
      b.line(216, y + 12, 664, y + 12, DIM, { dash: '3 5' })
      for (let d = 0; d < 6; d++) {
        if ((i * 7 + d * 3) % 5 !== 0) b.circle(246 + d * 78, y + 12, 7, [ACCENT, TEAL, AMBER, RED][(i + d) % 4], { fill: 'none', sw: 2 })
      }
    })
    for (let d = 0; d < 7; d++) {
      const px = 216 + d * 74
      b.line(px, 44, px, 332, DIM, { opacity: 0.5 })
      b.text(px, 356, `${1890 + d * 20}s`, { size: 12, cls: 'art-svg-text-dim' })
    }
    b.label(36, 374, W - 72, 'Cinema industries and movements by decade — place each movement on its row', { size: 13, weight: 600 })
    return 422
  }
  // Generic dated entries.
  const items = cleanLabels(ctx.labels, 6)
  const names = items.length >= 3 ? items : ['Beginning', 'Middle', 'End']
  b.line(56, 160, 664, 160, INK, { sw: 2.5 })
  names.forEach((name, i) => {
    const px = 86 + (i * 548) / Math.max(1, names.length - 1)
    b.circle(px, 160, 9, [ACCENT, TEAL, AMBER, RED, DIM, ACCENT][i % 6], { fill: 'var(--surface)', sw: 2.5 })
    b.line(px, 160, px, i % 2 ? 214 : 106, DIM)
    b.label(px - 74, i % 2 ? 220 : 62, 148, name, { size: 12.5, weight: 600 })
  })
  return 300
}

const drawLayers: Renderer = (b, ctx) => {
  const s = ctx.spec.toLowerCase()
  let bands = cleanLabels(ctx.labels, 8)
  if (/carrier stratigraphy/.test(s)) bands = ['Digital file — carrier / format / software / hardware', 'Acetate film base + emulsion', 'Silver gelatin paper', 'Albumen paper', 'Daguerreotype plate']
  else if (/same stack|failure-interface/.test(s)) bands = ['Varnish', 'Glaze', 'Paint', 'Underdrawing', 'Ground', 'Size', 'Support']
  else if (/panel stratigraphy/.test(s)) bands = ['Latest layer — recent dates', 'Middle layer', 'Earliest layer — oldest dates']
  else if (/rights-layer/.test(s)) bands = ['Protocol', 'Contract', 'Database', 'Photograph', 'Artwork']
  else if (/three-layer machinery/.test(s)) bands = ['AAMD / ICOM professional lines', 'UNIDROIT private claims', 'UNESCO state duties']
  if (bands.length < 3) bands = ['Top layer', 'Middle layer', 'Base layer']
  const x = /failure-interface/.test(s) ? 168 : 90
  const w = /failure-interface/.test(s) ? 330 : 400
  const bh = Math.min(52, 320 / bands.length)
  bands.forEach((name, i) => {
    const y = 44 + i * bh
    const v = 0.12 + (i / Math.max(1, bands.length - 1)) * 0.62
    b.rect(x, y, w, bh - 4, INK, { fill: grey(v), sw: 1.8 })
    // Texture: grain lines denser toward the support.
    for (let l = 0; l < 3 + i; l++) {
      const ly = y + 6 + l * ((bh - 16) / (2 + i))
      b.line(x + 10 + (l % 3) * 22, ly, x + w - 30 - (l % 2) * 40, ly, INK, { opacity: 0.28 })
    }
    b.label(x + w + 18, y + bh / 2 - 14, 196, cap(name), { size: 13, anchor: 'start', weight: 600 })
    b.line(x + w + 4, y + bh / 2 - 2, x + w + 14, y + bh / 2 - 2, DIM)
  })
  const bottom = 44 + bands.length * bh
  if (/failure-interface/.test(s)) {
    const notes = ['Varnish crazing', 'Delamination', 'Grain-direction cracking']
    notes.forEach((note, i) => {
      const y = 44 + (i * 2 + 1) * bh
      b.arrow(142, y, x - 6, y, RED)
      b.label(8, y - 30, 128, note, { size: 11.5, weight: 600 })
    })
    b.label(36, bottom + 14, W - 72, 'Failures start at interfaces — where one layer lets go of the next', { size: 13, weight: 600 })
    return bottom + 62
  }
  if (/rights-layer/.test(s)) {
    b.path(`M${x - 26} 44 L${x - 40} 44 L${x - 40} ${44 + bh * 3} L${x - 26} ${44 + bh * 3}`, TEAL, { fill: 'none', sw: 2.5 })
    b.label(8, 44 + bh * 1.5 - 30, 52, 'CC0 waives these', { size: 11.5, weight: 700 })
    b.label(36, bottom + 14, W - 72, 'One image, five rights layers — CC0 waives only the layers the holder controls', { size: 13, weight: 600 })
    return bottom + 62
  }
  if (/panel stratigraphy/.test(s)) {
    bands.forEach((_, i) => {
      const y = 44 + i * bh + bh / 2
      b.rect(516, y - 9, 150 - i * 34, 18, [RED, AMBER, TEAL][i], { fill: 'none', sw: 2, round: 4 })
    })
    b.text(516, 32, 'date ranges', { size: 12, anchor: 'start', cls: 'art-svg-text-dim' })
    b.label(36, bottom + 14, W - 72, 'Superimposition: upper images are later than the ones they cover', { size: 13, weight: 600 })
    return bottom + 62
  }
  b.label(36, bottom + 14, W - 72, cap(ctx.subject), { size: 12.5, cls: 'art-svg-text-dim' })
  return bottom + 62
}

const GAZETTEER: Record<string, [number, number]> = {
  rome: [12, 42], madrid: [-4, 40], paris: [2, 49], 'mexico city': [-99, 19], cusco: [-72, -13],
  goa: [74, 15], manila: [121, 15], 'new york': [-74, 41], ashiya: [135, 35], samarkand: [67, 39],
  turfan: [89, 42], dunhuang: [95, 40], tibet: [88, 31], 'al-andalus': [-4, 37], anatolia: [33, 39],
  iran: [53, 32], egypt: [30, 26], syria: [38, 35], india: [78, 21], khmer: [105, 13], champa: [109, 14],
  srivijaya: [104, -3], bagan: [95, 21], majapahit: [112, -7], ife: [5, 7], benin: [6, 6],
  'great zimbabwe': [31, -20], 'swahili coast': [39, -6], ethiopia: [39, 9], yoruba: [4, 8],
  akan: [-1, 7], igbo: [7, 6], kongo: [14, -5], korea: [128, 37], japan: [138, 37], china: [105, 35],
  mongol: [105, 47], seljuk: [36, 39], ilkhanid: [51, 35], mamluk: [31, 30], sultanate: [77, 28],
  tokyo: [140, 36], beijing: [116, 40], delhi: [77, 29], baghdad: [44, 33], cairo: [31, 30],
  istanbul: [29, 41], athens: [24, 38], london: [0, 51], 'los angeles': [-118, 34],
}

const drawMap: Renderer = (b, ctx) => {
  const s = `${ctx.subject} ${ctx.labels.join(' ')}`.toLowerCase()
  const found: [string, number, number][] = []
  for (const [name, [lon, lat]] of Object.entries(GAZETTEER)) {
    if (s.includes(name) && !found.some(([n]) => n === name)) {
      found.push([cap(name), lon, lat])
    }
  }
  // Map field with graticule + compass.
  b.rect(36, 30, W - 72, 330, DIM, { fill: 'var(--surface2)', round: 8 })
  for (let i = 1; i < 8; i++) b.line(36 + i * ((W - 72) / 8), 30, 36 + i * ((W - 72) / 8), 360, DIM, { opacity: 0.45 })
  for (let i = 1; i < 5; i++) b.line(36, 30 + i * 66, W - 36, 30 + i * 66, DIM, { opacity: 0.45 })
  b.arrow(W - 76, 84, W - 76, 52, INK)
  b.text(W - 76, 46, 'N', { size: 13, weight: 700 })
  b.text(52, 352, 'Schematic map — positions approximate', { size: 11.5, anchor: 'start', cls: 'art-svg-text-dim' })

  if (found.length >= 3) {
    const lons = found.map(([, lon]) => lon)
    const lats = found.map(([, , lat]) => lat)
    const lonMin = Math.min(...lons) - 14
    const lonMax = Math.max(...lons) + 14
    const latMin = Math.min(...lats) - 10
    const latMax = Math.max(...lats) + 10
    const px = (lon: number) => 66 + ((lon - lonMin) / (lonMax - lonMin)) * (W - 132)
    const py = (lat: number) => 330 - ((lat - latMin) / (latMax - latMin)) * 270
    // Network routes from the first named place to the rest.
    for (let i = 1; i < found.length; i++) {
      const [x1, y1] = [px(found[0][1]), py(found[0][2])]
      const [x2, y2] = [px(found[i][1]), py(found[i][2])]
      b.path(`M${x1} ${y1} Q${(x1 + x2) / 2} ${Math.min(y1, y2) - 26} ${x2} ${y2}`, ACCENT, { fill: 'none', dash: '6 5', sw: 2 })
    }
    const placed: [number, number][] = []
    found.forEach(([name, lon, lat], i) => {
      const x = px(lon)
      const y = py(lat)
      b.circle(x, y, 7, RED, { fill: 'var(--surface)', sw: 2.5 })
      const spots: [number, number, 'middle' | 'start' | 'end'][] = [
        [0, -16, 'middle'], [0, 28, 'middle'], [13, 5, 'start'], [-13, 5, 'end'],
        [0, -36, 'middle'], [0, 48, 'middle'],
      ]
      let spot = spots[i % spots.length]
      for (const cand of spots) {
        const lx = x + cand[0]
        const ly = y + cand[1]
        if (!placed.some(([qx, qy]) => Math.abs(qx - lx) < 76 && Math.abs(qy - ly) < 20)) {
          spot = cand
          break
        }
      }
      placed.push([x + spot[0], y + spot[1]])
      b.text(x + spot[0], y + spot[1], name, { size: 12.5, weight: 700, anchor: spot[2] })
    })
  } else {
    // Region panels inside the map field.
    const regions = cleanLabels(ctx.labels, 6)
    const names = regions.length >= 3 ? regions : ['Region A', 'Region B', 'Region C']
    const cols = Math.ceil(Math.sqrt(names.length))
    const rows = Math.ceil(names.length / cols)
    names.forEach((name, i) => {
      const cw = (W - 140) / cols
      const ch = 280 / rows
      const x = 70 + (i % cols) * cw
      const y = 56 + Math.floor(i / cols) * ch
      // Irregular region blob.
      const cx = x + cw / 2
      const cy = y + ch / 2
      const rx = cw * 0.4
      const ry = ch * 0.38
      const pts = Array.from({ length: 9 }, (_, k) => {
        const a = (k * 2 * Math.PI) / 9
        const wobble = 0.82 + ((i * 3 + k * 7) % 4) * 0.09
        return `${cx + rx * wobble * Math.cos(a)},${cy + ry * wobble * Math.sin(a)}`
      }).join(' ')
      b.polygon(pts, [ACCENT, TEAL, AMBER, RED, DIM, ACCENT][i % 6], { fill: 'var(--surface)', sw: 2.5 })
      b.label(cx - rx + 8, cy - 16, rx * 2 - 16, name, { size: 12.5, weight: 700 })
      if (i < names.length - 1) {
        const nx = 70 + ((i + 1) % cols) * cw + cw / 2
        const ny = 56 + Math.floor((i + 1) / cols) * ch + ch / 2
        b.line(cx + rx * 0.7, cy, nx - rx * 0.7, ny, DIM, { dash: '6 5', sw: 2 })
      }
    })
  }
  const mechanisms = ['trade', 'gift', 'conquest', 'migration', 'pilgrimage', 'captivity', 'brass', 'granite', 'coral rag', 'living rock']
    .filter((m) => ctx.spec.toLowerCase().includes(m))
  if (mechanisms.length) {
    b.label(36, 374, W - 72, `Movement labelled by mechanism: ${mechanisms.join(' · ')}`, { size: 13, weight: 600 })
    return 422
  }
  b.label(36, 374, W - 72, cap(ctx.subject), { size: 12.5, cls: 'art-svg-text-dim' })
  return 422
}

/** Generic architectural plan: outer wall, labelled rooms, entrance, route. */
function genericPlan(b: B, x: number, y: number, w: number, h: number, rooms: string[], route = true): void {
  b.rect(x, y, w, h, INK, { fill: 'none', sw: 3.5 })
  const names = rooms.length ? rooms : ['Room']
  const cols = names.length <= 2 ? names.length : names.length <= 4 ? 2 : 3
  const rows = Math.ceil(names.length / cols)
  names.forEach((name, i) => {
    const cw = w / cols
    const ch = h / rows
    const rx = x + (i % cols) * cw
    const ry = y + Math.floor(i / cols) * ch
    if (i % cols > 0) b.line(rx, ry, rx, ry + ch, INK, { sw: 2 })
    if (Math.floor(i / cols) > 0) b.line(rx, ry, rx + cw, ry, INK, { sw: 2 })
    // Door gap + swing on one wall.
    b.rect(rx + cw / 2 - 11, ry + ch - 3, 22, 6, FILL, { stroke: 'none' })
    b.path(`M${rx + cw / 2 - 11} ${ry + ch} A22 22 0 0 1 ${rx + cw / 2 - 11} ${ry + ch - 22}`, DIM)
    b.label(rx + 8, ry + ch / 2 - 20, cw - 16, name, { size: 12.5, weight: 600 })
  })
  // Entrance at bottom centre.
  b.rect(x + w / 2 - 16, y + h - 4, 32, 8, FILL, { stroke: 'none' })
  b.arrow(x + w / 2, y + h + 20, x + w / 2, y + h + 4, ACCENT)
  if (route && names.length > 1) {
    const pts = names.map((_, i) => {
      const cw = w / cols
      const ch = h / rows
      return `${x + (i % cols) * cw + cw / 2},${y + Math.floor(i / cols) * ch + ch / 2 + 18}`
    }).join(' ')
    b.polyline(pts, TEAL, { dash: '7 5', sw: 2.5 })
  }
  // North arrow.
  b.arrow(x + w - 18, y + 30, x + w - 18, y + 12, INK)
  b.text(x + w - 18, y + 44, 'N', { size: 11, weight: 700 })
}

const drawPlan: Renderer = (b, ctx) => {
  const s = ctx.spec.toLowerCase()
  const labels = cleanLabels(ctx.labels, 8).filter(
    (l) => !/arrows|marked|labelled|labeled|compared|same graphic|plan view|generic room|scripted sequence/i.test(l),
  )
  // Multi-panel plan comparisons.
  const multi: [RegExp, string[]][] = [
    [/courtyard compound, longhouse/, ['Courtyard compound', 'Longhouse', 'Fale post grid']],
    [/siheyuan, hanok/, ['Siheyuan', 'Hanok', 'Machiya']],
    [/hypostyle mosque, domed mosque/, ['Hypostyle mosque', 'Domed mosque', 'Madrasa court', 'Caravanserai']],
    [/ziggurat precinct, egyptian temple/, ['Ziggurat precinct', 'Egyptian temple axis', 'Indus bath precinct', 'Mesoamerican plaza']],
    [/borobudur terraces/, ['Borobudur terraces', 'Angkor concentric galleries', 'Hindu temple axis']],
    [/greek temple, roman basilica/, ['Greek temple', 'Roman basilica', 'Bath sequence', 'Insula block']],
    [/pueblo plaza block/, ['Pueblo plaza block', 'Great Zimbabwe enclosures', 'Marae and meeting house']],
    [/kulliye complex/, ['Külliye complex', 'Isfahan square', 'Mughal garden tomb', 'Colonial plaza grid']],
    [/housing slab with balconies/, ['Housing slab', 'Tropical school', 'Sector diagram']],
    [/plans and sections.*housing|megastructure/, ['Megastructure frame', 'Exposed services', 'Incremental growth']],
  ]
  for (const [pattern, names] of multi) {
    if (pattern.test(s)) {
      const cols = names.length <= 3 ? names.length : 2
      const pw = (W - 64 - 14 * (cols - 1)) / cols
      const rows = Math.ceil(names.length / cols)
      names.forEach((name, i) => {
        const x = 32 + (i % cols) * (pw + 14)
        const y = 20 + Math.floor(i / cols) * 232
        b.panel(x, y, pw, 218)
        const cx = x + pw / 2
        const cy = y + 96
        if (/concentric|terraces|enclosures|galleries/.test(name.toLowerCase())) {
          for (let r = 0; r < 4; r++) {
            const inset = 14 + r * 20
            if (/borobudur/.test(name.toLowerCase()) && r === 3) b.circle(cx, cy, 24, ACCENT, { fill: 'none', sw: 2.5 })
            else b.rect(x + inset + 16, y + 18 + r * 16, pw - 2 * inset - 32, 150 - r * 32, r === 3 ? ACCENT : INK, { fill: 'none', sw: 2 })
          }
        } else if (/axis|temple|basilica/.test(name.toLowerCase())) {
          b.line(cx, y + 168, cx, y + 24, TEAL, { dash: '7 5', sw: 2.5 })
          b.rect(cx - 52, y + 24, 104, 44, INK, { fill: 'none', sw: 2.5 })
          b.rect(cx - 38, y + 84, 76, 34, DIM, { fill: 'none' })
          b.rect(cx - 64, y + 132, 128, 36, DIM, { fill: 'none' })
          for (let c = 0; c < 5; c++) b.circle(cx - 44 + c * 22, y + 46, 4, ACCENT)
        } else if (/post grid|fale/.test(name.toLowerCase())) {
          b.ellipse(cx, cy, pw * 0.36, 66, INK, { fill: 'none', sw: 2.5 })
          for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) {
            b.circle(cx - pw * 0.28 + c * pw * 0.14, cy - 36 + r * 36, 4.5, ACCENT)
          }
        } else if (/garden|square|plaza|sector/.test(name.toLowerCase())) {
          b.rect(x + 30, y + 24, pw - 60, 144, INK, { fill: 'none', sw: 2.5 })
          b.line(cx, y + 24, cx, y + 168, TEAL, { dash: '6 4' })
          b.line(x + 30, cy, x + pw - 30, cy, TEAL, { dash: '6 4' })
          b.circle(cx, cy, 20, AMBER, { fill: 'none', sw: 2.5 })
          for (const [tx, ty] of [[x + 58, y + 52], [x + pw - 58, y + 52], [x + 58, y + 140], [x + pw - 58, y + 140]] as const) {
            b.circle(tx, ty, 12, TEAL, { fill: 'none' })
          }
        } else if (/hypostyle/.test(name.toLowerCase())) {
          b.rect(x + 30, y + 24, pw - 60, 144, INK, { fill: 'none', sw: 2.5 })
          for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) {
            b.circle(x + 56 + c * ((pw - 112) / 5), y + 48 + r * 34, 5, ACCENT)
          }
          b.arrow(cx, y + 186, cx, y + 172, TEAL)
          b.text(cx, y + 200, 'qibla →', { size: 11, cls: 'art-svg-text-dim' })
        } else if (/domed/.test(name.toLowerCase())) {
          b.rect(x + 40, y + 34, pw - 80, 124, INK, { fill: 'none', sw: 2.5 })
          b.circle(cx, cy, 52, ACCENT, { fill: 'none', sw: 2.5 })
          b.circle(cx, cy, 30, DIM, { fill: 'none', dash: '5 4' })
        } else if (/longhouse|machiya|insula|slab/.test(name.toLowerCase())) {
          b.rect(x + 26, y + 56, pw - 52, 84, INK, { fill: 'none', sw: 2.5 })
          for (let c = 1; c < 5; c++) b.line(x + 26 + c * ((pw - 52) / 5), y + 56, x + 26 + c * ((pw - 52) / 5), y + 140, DIM)
          b.line(x + 26, y + 98, x + pw - 26, y + 98, DIM, { dash: '5 4' })
        } else {
          // Courtyard compound / siheyuan / hanok / madrasa / caravanserai / pueblo / marae.
          b.rect(x + 30, y + 24, pw - 60, 144, INK, { fill: 'none', sw: 2.5 })
          b.rect(cx - 44, cy - 36, 88, 72, ACCENT, { fill: 'none', sw: 2 })
          b.text(cx, cy + 4, 'court', { size: 11.5, cls: 'art-svg-text-dim' })
          b.line(x + 30, cy - 36, cx - 44, cy - 36, DIM)
          b.line(cx + 44, cy - 36, x + pw - 30, cy - 36, DIM)
          b.line(x + 30, cy + 36, cx - 44, cy + 36, DIM)
          b.line(cx + 44, cy + 36, x + pw - 30, cy + 36, DIM)
          b.rect(cx - 13, y + 164, 26, 8, FILL, { stroke: 'none' })
          b.arrow(cx, y + 192, cx, y + 176, TEAL)
          if (/siheyuan|hanok/.test(name.toLowerCase())) b.text(cx, y + 44, 'senior rooms', { size: 11, cls: 'art-svg-text-dim' })
        }
        b.label(x + 8, y + 188, pw - 16, name, { size: 13, weight: 700 })
      })
      return 20 + rows * 232
    }
  }

  if (/stupa/.test(s)) {
    const cx = 330
    const cy = 196
    b.circle(cx, cy, 158, INK, { fill: 'none', sw: 3 })
    b.circle(cx, cy, 132, DIM, { fill: 'none', dash: '6 5' })
    b.circle(cx, cy, 96, INK, { fill: 'none', sw: 2.5 })
    b.circle(cx, cy, 44, ACCENT, { fill: 'none', sw: 2.5 })
    b.text(cx, cy + 4, 'anda', { size: 13, weight: 700 })
    // Four gateways.
    for (const [gx, gy, rot] of [[cx, cy - 158, 0], [cx, cy + 158, 0], [cx - 158, cy, 90], [cx + 158, cy, 90]] as const) {
      b.rect(gx - 22, gy - 12, 44, 24, AMBER, { fill: 'var(--surface)', sw: 2.5, rotate: rot })
    }
    b.path(`M${cx + 114} ${cy} A114 114 0 1 1 ${cx + 80} ${cy - 80}`, TEAL, { fill: 'none', dash: '7 5', sw: 2.5 })
    b.arrow(cx + 80, cy - 80, cx + 96, cy - 62, TEAL)
    b.label(516, 84, 180, 'Railing (vedika)', { size: 13, anchor: 'start', weight: 700 })
    b.arrow(510, 96, cx + 128, cy - 88, DIM)
    b.label(516, 150, 180, 'Gateways (torana)', { size: 13, anchor: 'start', weight: 700 })
    b.arrow(510, 162, cx + 158, cy, DIM)
    b.label(516, 216, 180, 'Circumambulation path', { size: 13, anchor: 'start', weight: 700 })
    b.arrow(510, 228, cx + 104, cy + 46, DIM)
    return 392
  }
  if (/pyramid complex/.test(s)) {
    b.rect(70, 60, 190, 190, INK, { fill: 'none', sw: 3 })
    b.line(70, 60, 260, 250, DIM); b.line(260, 60, 70, 250, DIM)
    b.rect(140, 130, 50, 50, ACCENT, { fill: 'none', sw: 2 })
    b.label(70, 262, 190, 'Pyramid', { size: 13.5, weight: 700 })
    b.rect(300, 110, 110, 90, INK, { fill: 'none', sw: 2.5 })
    b.label(300, 212, 110, 'Mortuary temple', { size: 12.5, weight: 600 })
    b.rect(470, 138, 180, 34, TEAL, { fill: 'none', sw: 2.5 })
    b.label(470, 112, 180, 'Causeway', { size: 12.5, weight: 600 })
    b.rect(560, 196, 100, 80, INK, { fill: 'none', sw: 2.5 })
    b.label(560, 288, 100, 'Valley temple', { size: 12.5, weight: 600 })
    b.arrow(640, 330, 640, 282, ACCENT)
    b.text(640, 350, 'river / arrival', { size: 12, cls: 'art-svg-text-dim' })
    return 384
  }
  if (/geometric earthwork|circle-square-avenue/.test(s)) {
    b.circle(190, 180, 118, TEAL, { fill: 'none', sw: 3 })
    b.circle(190, 180, 84, DIM, { fill: 'none', dash: '6 5' })
    b.rect(392, 72, 216, 216, ACCENT, { fill: 'none', sw: 3 })
    b.rect(440, 120, 120, 120, DIM, { fill: 'none', dash: '6 5' })
    b.line(308, 180, 392, 180, AMBER, { sw: 5 })
    b.label(72, 312, 236, 'Circle enclosure', { size: 13.5, weight: 700 })
    b.label(392, 312, 216, 'Square enclosure', { size: 13.5, weight: 700 })
    b.text(350, 162, 'avenue', { size: 12.5, cls: 'art-svg-text-dim' })
    return 360
  }
  if (/teotihuacan|avenue, pyramids/.test(s)) {
    b.rect(336, 36, 48, 320, AMBER, { fill: 'none', sw: 2.5 })
    b.label(300, 366, 120, 'Avenue of the Dead', { size: 12.5, weight: 700 })
    b.rect(120, 60, 150, 150, INK, { fill: 'none', sw: 3 })
    b.line(120, 60, 270, 210, DIM); b.line(270, 60, 120, 210, DIM)
    b.label(120, 222, 150, 'Pyramid of the Sun', { size: 12.5, weight: 600 })
    b.rect(450, 44, 110, 110, INK, { fill: 'none', sw: 3 })
    b.line(450, 44, 560, 154, DIM); b.line(560, 44, 450, 154, DIM)
    b.label(450, 166, 110, 'Pyramid of the Moon', { size: 12.5, weight: 600 })
    for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) {
      b.rect(96 + c * 104, 256 + r * 40, 88, 30, DIM, { fill: 'none' })
      b.rect(436 + c * 104, 206 + r * 40, 88, 30, DIM, { fill: 'none' })
    }
    b.text(190, 392, 'apartment compounds', { size: 12, cls: 'art-svg-text-dim' })
    return 424
  }
  if (/city-grid|indus settlement|city plan|colonial city/.test(s)) {
    const districts = labels.length >= 3 ? labels.slice(0, 6) : ['Citadel', 'Lower town', 'Market', 'Workshops', 'Houses', 'Baths']
    b.rect(56, 44, 608, 280, INK, { fill: 'none', sw: 3 })
    for (let i = 1; i < 6; i++) b.line(56 + i * 101, 44, 56 + i * 101, 324, DIM, { sw: 2 })
    for (let i = 1; i < 4; i++) b.line(56, 44 + i * 70, 664, 44 + i * 70, DIM, { sw: 2 })
    b.line(56, 184, 664, 184, AMBER, { sw: 5 })
    districts.forEach((name, i) => {
      const px = 106 + (i % 3) * 202
      const py = i < 3 ? 96 : 262
      b.label(px - 84, py, 168, name, { size: 13, weight: 700 })
    })
    if (/indus|drains and wells/.test(s)) {
      for (let i = 0; i < 7; i++) b.circle(110 + i * 84, 184, 8, TEAL, { fill: 'none', sw: 2.5 })
      b.label(56, 336, W - 112, 'Covered drains under the main street; wells marked as circles', { size: 13, weight: 600 })
    } else if (/colonial|segregated/.test(s)) {
      b.line(56, 324, 664, 120, RED, { dash: '10 6', sw: 3 })
      b.text(560, 150, 'railway', { size: 12.5, weight: 700 })
      b.label(56, 336, W - 112, 'Segregated quarters: cantonment, civil lines and bazaar kept apart by design', { size: 13, weight: 600 })
    } else {
      b.label(56, 336, W - 112, 'Grid streets; public buildings on the main axis', { size: 13, weight: 600 })
    }
    return 384
  }
  if (/studio floor plan|studio portrait setup/.test(s)) {
    b.rect(80, 44, 560, 300, INK, { fill: 'none', sw: 3 })
    b.rect(240, 60, 240, 30, DIM, { fill: 'none' })
    b.text(360, 80, 'backdrop', { size: 12.5, cls: 'art-svg-text-dim' })
    b.circle(360, 150, 26, ACCENT, { fill: 'none', sw: 2.5 })
    b.text(360, 198, 'sitter', { size: 12.5, weight: 600 })
    b.rect(150, 120, 64, 44, AMBER, { fill: 'none' })
    b.text(182, 182, 'props', { size: 12, cls: 'art-svg-text-dim' })
    b.circle(540, 110, 22, AMBER, { fill: 'none', sw: 2.5 })
    b.arrow(522, 126, 392, 146, AMBER)
    b.text(540, 92, 'light', { size: 12.5, weight: 600 })
    b.polygon('336,292 384,292 430,170 290,170', TEAL, { fill: 'var(--teal-bg)', opacity: 0.5, stroke: 'none' })
    b.rect(330, 292, 60, 36, INK, { fill: 'none', sw: 2.5 })
    b.text(360, 352, 'camera', { size: 12.5, weight: 700 })
    if (/back of the card/.test(s)) {
      b.rect(540, 220, 84, 104, INK, { fill: 'none', sw: 2 })
      b.circle(582, 252, 16, RED, { fill: 'none', dash: '4 3' })
      b.text(582, 256, 'stamp', { size: 10.5, cls: 'art-svg-text-dim' })
      for (let l = 0; l < 3; l++) b.line(552, 284 + l * 13, 612 - l * 12, 284 + l * 13, DIM, { sw: 2 })
      b.text(582, 342, 'card back', { size: 12, cls: 'art-svg-text-dim' })
    }
    return 388
  }
  if (/tabletop workspace/.test(s)) {
    b.rect(70, 60, 580, 260, INK, { fill: 'none', sw: 3, round: 10 })
    b.rect(240, 100, 220, 160, INK, { fill: 'var(--surface)', sw: 2 })
    b.path('M280 220 C320 150 380 140 424 196', DIM, { fill: 'none', sw: 2 })
    b.text(350, 282, 'paper', { size: 12.5, cls: 'art-svg-text-dim' })
    b.circle(130, 110, 30, AMBER, { fill: 'none', sw: 2.5 })
    b.arrow(156, 128, 238, 168, AMBER)
    b.text(130, 92, 'light', { size: 12.5, weight: 600 })
    const jars: [string, number, number][] = [['materials', 540, 116], ['water jar', 596, 196], ['waste jar', 540, 272]]
    jars.forEach(([name, px, py]) => {
      b.circle(px, py, 27, TEAL, { fill: 'none', sw: 2.5 })
      b.text(px, py + 44, name, { size: 11.5, cls: 'art-svg-text-dim' })
    })
    b.line(70, 336, 650, 336, RED, { dash: '8 6', sw: 2.5 })
    b.text(360, 360, 'clear boundary from food areas', { size: 13, weight: 600 })
    return 392
  }
  if (/room plan with screens|interactive installation plan/.test(s)) {
    b.rect(70, 50, 580, 290, INK, { fill: 'none', sw: 3 })
    b.rect(150, 66, 130, 22, ACCENT, { fill: 'none', sw: 2.5 })
    b.rect(440, 66, 130, 22, ACCENT, { fill: 'none', sw: 2.5 })
    b.text(215, 58, 'screen', { size: 12, cls: 'art-svg-text-dim' })
    b.text(505, 58, 'screen', { size: 12, cls: 'art-svg-text-dim' })
    b.polygon('336,268 384,268 520,92 200,92', AMBER, { fill: 'var(--amber-bg)', opacity: 0.5, stroke: 'none' })
    b.rect(334, 268, 52, 30, INK, { fill: 'none', sw: 2.5 })
    b.text(360, 320, 'projector', { size: 12.5, weight: 700 })
    for (let r = 0; r < 2; r++) for (let c = 0; c < 5; c++) {
      b.rect(196 + c * 68, 176 + r * 40, 46, 26, DIM, { fill: 'none', round: 5 })
    }
    b.text(360, 168, 'seating', { size: 12, cls: 'art-svg-text-dim' })
    b.arrow(110, 372, 110, 344, TEAL)
    b.text(110, 392, 'entry', { size: 12.5, weight: 600 })
    b.arrow(610, 344, 610, 372, RED)
    b.text(610, 392, 'exit', { size: 12.5, weight: 600 })
    b.circle(120, 110, 18, TEAL, { fill: 'none', dash: '5 4' })
    b.text(120, 140, 'sound zone', { size: 11.5, cls: 'art-svg-text-dim' })
    return 420
  }
  if (/performer, audience zone/.test(s)) {
    b.rect(70, 50, 580, 280, INK, { fill: 'none', sw: 3 })
    b.rect(270, 70, 180, 110, RED, { fill: 'none', sw: 2.5 })
    figure(b, 360, 168, 76)
    b.text(360, 196, 'performer', { size: 12.5, weight: 700 })
    b.path('M150 300 A230 150 0 0 1 570 300', TEAL, { fill: 'none', sw: 2.5, dash: '7 5' })
    for (let i = 0; i < 7; i++) figure(b, 150 + i * 70, 316, 52)
    b.text(360, 262, 'audience zone', { size: 12.5, cls: 'art-svg-text-dim' })
    b.rect(596, 130, 40, 28, INK, { fill: 'none', sw: 2.5 })
    b.text(616, 122, 'camera', { size: 12, cls: 'art-svg-text-dim' })
    b.arrow(110, 96, 74, 96, ACCENT)
    b.text(122, 88, 'exit', { size: 12.5, anchor: 'start', weight: 600 })
    b.line(110, 362, 610, 362, AMBER, { sw: 3 })
    b.text(360, 386, 'duration — the work lasts as long as it lasts', { size: 12.5, cls: 'art-svg-text-dim' })
    return 414
  }
  if (/unit, interval, wall/.test(s)) {
    b.line(70, 120, 650, 120, INK, { sw: 4 })
    b.text(70, 104, 'wall', { size: 12.5, anchor: 'start', cls: 'art-svg-text-dim' })
    for (let i = 0; i < 5; i++) {
      const x = 110 + i * 108
      b.rect(x, 140, 54, 54, ACCENT, { fill: 'none', sw: 2.5 })
      if (i < 4) {
        b.line(x + 54, 226, x + 108, 226, DIM, { dash: '4 3' })
        b.line(x + 54, 218, x + 54, 234, DIM)
        b.line(x + 108, 218, x + 108, 234, DIM)
        if (i === 1) b.text(x + 81, 248, 'interval', { size: 12, cls: 'art-svg-text-dim' })
      }
    }
    b.text(137, 248, 'unit', { size: 12, cls: 'art-svg-text-dim' })
    b.path('M90 320 C240 280 420 320 620 284', TEAL, { fill: 'none', dash: '7 5', sw: 2.5 })
    figure(b, 620, 330, 62, 'profile')
    b.text(300, 348, 'viewer path', { size: 12.5, cls: 'art-svg-text-dim' })
    return 380
  }
  if (/market hall|stalls/.test(s)) {
    b.rect(60, 54, 600, 280, INK, { fill: 'none', sw: 3 })
    for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) {
      b.rect(110 + c * 92, 96 + r * 62, 72, 42, DIM, { fill: 'none' })
    }
    b.text(330, 84, 'stalls', { size: 12.5, cls: 'art-svg-text-dim' })
    b.rect(560, 54, 100, 120, AMBER, { fill: 'none', sw: 2 })
    b.label(566, 92, 88, 'Restricted storage', { size: 11.5, weight: 600 })
    b.rect(60, 254, 150, 80, TEAL, { fill: 'none', sw: 2 })
    b.label(66, 282, 138, 'Service yard', { size: 12.5, weight: 600 })
    b.arrow(360, 372, 360, 338, ACCENT)
    b.text(360, 392, 'entrance — shoppers', { size: 12.5, weight: 600 })
    b.arrow(135, 372, 135, 338, TEAL)
    b.text(135, 392, 'deliveries', { size: 12.5, cls: 'art-svg-text-dim' })
    b.path('M360 330 C360 260 300 220 240 180', ACCENT, { fill: 'none', dash: '7 5', sw: 2.5 })
    return 420
  }
  if (/floor-plan schematic|visitor route|climax room/.test(s)) {
    genericPlan(b, 90, 54, 540, 270, ['Entry', 'Gallery 1', 'Gallery 2', 'Climax room', 'Gallery 3', 'Exit'])
    b.label(90, 356, 540, 'The route is a script: rooms build toward the climax room, then release to the exit', { size: 13, weight: 600 })
    return 404
  }
  if (/memorial site in plan/.test(s)) {
    b.rect(70, 54, 580, 280, INK, { fill: 'none', sw: 3 })
    b.ellipse(330, 194, 120, 84, RED, { fill: 'none', sw: 2.5, dash: '8 5' })
    b.text(330, 188, 'ceremony space', { size: 13, weight: 700 })
    b.text(330, 212, 'void / names', { size: 12, cls: 'art-svg-text-dim' })
    b.path('M110 330 C200 260 460 260 560 120', TEAL, { fill: 'none', dash: '7 5', sw: 2.5 })
    b.text(500, 252, 'visitor route', { size: 12.5, cls: 'art-svg-text-dim' })
    b.rect(540, 64, 96, 60, AMBER, { fill: 'none', sw: 2 })
    b.label(546, 82, 84, 'Maintenance access', { size: 11.5, weight: 600 })
    figure(b, 130, 150, 64)
    b.text(130, 172, 'protest position', { size: 12, cls: 'art-svg-text-dim' })
    return 366
  }
  if (/temple plan from entrance|garbhagriha/.test(s)) {
    b.line(360, 380, 360, 70, TEAL, { dash: '7 5', sw: 2.5 })
    b.rect(286, 44, 148, 84, RED, { fill: 'none', sw: 3 })
    b.label(292, 72, 136, 'Garbhagriha', { size: 13.5, weight: 700 })
    b.rect(256, 150, 208, 76, INK, { fill: 'none', sw: 2.5 })
    b.text(360, 194, 'hall (mandapa)', { size: 13, weight: 600 })
    b.rect(226, 248, 268, 70, DIM, { fill: 'none', sw: 2 })
    b.text(360, 288, 'entrance hall', { size: 13, weight: 600 })
    b.arrow(360, 404, 360, 322, ACCENT)
    b.text(360, 424, 'entrance — darshan sightline to the shrine', { size: 13, weight: 600 })
    for (let i = 0; i < 4; i++) {
      b.circle(286 + i * 50, 188, 5, ACCENT)
      b.circle(266 + i * 63, 283, 5, DIM)
    }
    return 452
  }
  if (/pilgrimage church plan|ambulatory/.test(s)) {
    // Nave, aisles, apse, radiating chapels, relic route.
    b.rect(120, 130, 330, 150, INK, { fill: 'none', sw: 3 })
    b.line(120, 168, 450, 168, DIM)
    b.line(120, 242, 450, 242, DIM)
    for (let i = 0; i < 6; i++) {
      b.circle(160 + i * 54, 168, 5, ACCENT)
      b.circle(160 + i * 54, 242, 5, ACCENT)
    }
    b.text(280, 210, 'nave', { size: 13, weight: 700 })
    b.path('M450 130 A75 75 0 0 1 450 280', INK, { fill: 'none', sw: 3 })
    b.path('M450 168 A37 37 0 0 1 450 242', DIM, { fill: 'none', dash: '5 4' })
    b.text(492, 210, 'apse', { size: 12.5, cls: 'art-svg-text-dim' })
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 4
      const px = 450 + 104 * Math.cos(a + Math.PI / 2) * 0 + 104 * Math.sin(a + Math.PI / 2)
      const py = 205 + 104 * Math.cos(a + Math.PI / 2) * -1
      b.circle(px, py, 24, AMBER, { fill: 'none', sw: 2 })
    }
    b.text(586, 120, 'radiating chapels', { size: 12.5, cls: 'art-svg-text-dim' })
    b.path('M140 262 L440 262 A57 57 0 0 0 440 148 L140 148', TEAL, { fill: 'none', dash: '7 5', sw: 2.5 })
    b.arrow(140, 148, 116, 148, TEAL)
    b.label(90, 312, 540, 'Relic route: pilgrims circulate through aisles and ambulatory without entering the choir', { size: 13, weight: 600 })
    b.text(120, 118, 'portal', { size: 12.5, cls: 'art-svg-text-dim' })
    return 360
  }
  if (/megalithic tomb|phased plan/.test(s)) {
    b.circle(330, 200, 150, DIM, { fill: 'none', dash: '7 5', sw: 2 })
    b.circle(330, 200, 112, AMBER, { fill: 'none', sw: 2.5 })
    b.circle(330, 200, 72, TEAL, { fill: 'none', sw: 2.5 })
    b.rect(292, 162, 76, 76, INK, { fill: 'none', sw: 3 })
    b.text(330, 206, 'chamber', { size: 12.5, weight: 700 })
    b.rect(330, 238, 34, 130, INK, { fill: 'none', sw: 2.5 })
    b.text(392, 310, 'passage', { size: 12.5, cls: 'art-svg-text-dim' })
    b.label(500, 84, 196, 'Phase 3 — enlarged mound', { size: 12.5, anchor: 'start', weight: 600 })
    b.arrow(494, 96, 430, 110, DIM)
    b.label(500, 150, 196, 'Phase 2 — kerb ring', { size: 12.5, anchor: 'start', weight: 600 })
    b.arrow(494, 162, 438, 168, DIM)
    b.label(500, 216, 196, 'Phase 1 — first chamber', { size: 12.5, anchor: 'start', weight: 600 })
    b.arrow(494, 228, 406, 222, DIM)
    return 400
  }
  if (/upgrading diagram|informal settlement/.test(s)) {
    b.rect(56, 50, 608, 270, INK, { fill: 'none', sw: 3 })
    // Tenure plots.
    for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) {
      b.rect(76 + c * 76, 70 + r * 62, 64, 50, DIM, { fill: 'none' })
    }
    b.text(280, 262, 'tenure plots', { size: 12.5, cls: 'art-svg-text-dim' })
    b.path('M56 286 C220 250 420 300 664 258', TEAL, { fill: 'none', sw: 4 })
    b.text(560, 300, 'drainage', { size: 12.5, weight: 600 })
    b.rect(56, 300, 608, 20, TEAL, { fill: 'var(--teal-bg)', opacity: 0.7, stroke: 'none' })
    b.text(360, 314, 'flood landscape', { size: 12, cls: 'art-svg-text-dim' })
    for (const [px, py] of [[150, 150], [330, 110], [520, 170]] as const) {
      b.circle(px, py, 11, TEAL, { fill: 'var(--surface)', sw: 2.5 })
      b.text(px, py + 5, 'W', { size: 11, weight: 700 })
    }
    b.text(560, 96, 'water points', { size: 12.5, cls: 'art-svg-text-dim' })
    b.path('M76 320 C200 200 380 220 640 80', AMBER, { fill: 'none', dash: '7 5', sw: 2.5 })
    b.text(470, 150, 'paths', { size: 12.5, cls: 'art-svg-text-dim' })
    return 352
  }
  // Generic labelled-room plan.
  const rooms = labels.length >= 2 ? labels.slice(0, 6) : ['Entrance', 'Main space', 'Side rooms', 'Store']
  genericPlan(b, 90, 54, 540, 270, rooms)
  b.label(90, 356, 540, cap(ctx.subject), { size: 12.5, cls: 'art-svg-text-dim' })
  return 404
}

/** Building section: ground, walls, roof form, figure, labelled parts. */
function buildingSection(
  b: B,
  x: number,
  y: number,
  w: number,
  h: number,
  roof: 'pitched' | 'dome' | 'vault' | 'flat' | 'stepped' | 'tent',
  labels: string[],
): void {
  const ground = y + h
  b.line(x - 10, ground, x + w + 10, ground, INK, { sw: 2.5 })
  for (let i = 0; i < 9; i++) b.line(x + i * (w / 8), ground, x + i * (w / 8) - 7, ground + 8, DIM)
  const wallTop = y + h * 0.42
  b.rect(x + w * 0.14, wallTop, w * 0.72, ground - wallTop, INK, { fill: 'none', sw: 2.5 })
  if (roof === 'pitched' || roof === 'tent') {
    b.polygon(`${x + w * 0.08},${wallTop} ${x + w / 2},${y + h * 0.06} ${x + w * 0.92},${wallTop}`, INK, { fill: 'none', sw: 2.5 })
    b.line(x + w / 2, y + h * 0.06, x + w / 2, wallTop, DIM, { dash: '4 4' })
  } else if (roof === 'dome') {
    b.path(`M${x + w * 0.2} ${wallTop} A${w * 0.3} ${h * 0.42} 0 0 1 ${x + w * 0.8} ${wallTop}`, INK, { fill: 'none', sw: 2.5 })
    b.line(x + w / 2, y + 2, x + w / 2, y + h * 0.14, INK, { sw: 2.5 })
    b.path(`M${x + w * 0.14} ${wallTop} L${x + w * 0.2} ${wallTop - h * 0.1} M${x + w * 0.86} ${wallTop} L${x + w * 0.8} ${wallTop - h * 0.1}`, DIM)
  } else if (roof === 'vault') {
    b.path(`M${x + w * 0.14} ${wallTop} Q${x + w / 2} ${y - h * 0.08} ${x + w * 0.86} ${wallTop}`, INK, { fill: 'none', sw: 2.5 })
    for (let i = 1; i < 4; i++) {
      const fx = x + w * (0.14 + i * 0.18)
      b.line(fx, wallTop, x + w / 2, y + h * 0.1, DIM)
    }
  } else if (roof === 'stepped') {
    for (let i = 0; i < 4; i++) {
      const inset = i * w * 0.11
      b.rect(x + w * 0.08 + inset, wallTop - i * h * 0.11, w * 0.84 - inset * 2, h * 0.11, INK, { fill: 'none', sw: 2.5 })
    }
    b.rect(x + w * 0.42, y, w * 0.16, h * 0.1, ACCENT, { fill: 'none', sw: 2 })
  } else {
    b.line(x + w * 0.1, wallTop, x + w * 0.9, wallTop, INK, { sw: 4 })
  }
  // Openings + floor line + figure.
  b.rect(x + w * 0.44, ground - h * 0.34, w * 0.12, h * 0.34, ACCENT, { fill: 'none', sw: 2 })
  b.rect(x + w * 0.22, wallTop + h * 0.12, w * 0.11, h * 0.18, ACCENT, { fill: 'none' })
  b.rect(x + w * 0.67, wallTop + h * 0.12, w * 0.11, h * 0.18, ACCENT, { fill: 'none' })
  figure(b, x + w * 0.32, ground, h * 0.34)
  labels.slice(0, 4).forEach((name, i) => {
    const ly = y + 24 + i * ((h - 40) / Math.max(1, Math.min(4, labels.length)))
    b.label(x + w + 22, ly, 170, name, { size: 12.5, anchor: 'start', weight: 600 })
    b.arrow(x + w + 16, ly + 12, x + w * 0.86, Math.min(ground - 16, ly + 26), DIM)
  })
}

const drawSection: Renderer = (b, ctx) => {
  const s = ctx.spec.toLowerCase()
  const labels = cleanLabels(ctx.labels, 8).filter(
    (l) => !/arrows|marked|labelled|labeled|own linework|not traced/i.test(l),
  )

  if (/desert thick-wall|vernacular|thick-wall house/.test(s)) {
    const items: [string, 'pitched' | 'tent' | 'flat'][] = [
      ['Desert — thick walls, small openings', 'flat'],
      ['Humid tropics — raised house, big roof', 'pitched'],
      ['Arctic — entrance tunnel traps cold air', 'tent'],
    ]
    items.forEach(([name, roof], i) => {
      const pw = (W - 64 - 28) / 3
      const x = 32 + i * (pw + 14)
      b.panel(x, 20, pw, 240)
      if (i === 0) {
        b.rect(x + 34, 110, 26, 110, INK, { fill: grey(0.4), stroke: 'none' })
        b.rect(x + pw - 60, 110, 26, 110, INK, { fill: grey(0.4), stroke: 'none' })
        b.line(x + 26, 110, x + pw - 26, 110, INK, { sw: 5 })
        b.line(x + 16, 220, x + pw - 16, 220, INK, { sw: 2.5 })
        b.circle(x + pw - 44, 58, 16, AMBER, { fill: 'none', sw: 2.5 })
        b.arrow(x + pw - 58, 74, x + pw - 84, 104, AMBER)
        figure(b, x + pw / 2, 220, 74)
      } else if (i === 1) {
        b.polygon(`${x + 16},104 ${x + pw / 2},44 ${x + pw - 16},104`, INK, { fill: 'none', sw: 2.5 })
        b.rect(x + 44, 104, pw - 88, 62, INK, { fill: 'none', sw: 2.5 })
        for (const fx of [0.24, 0.76]) b.line(x + pw * fx, 166, x + pw * fx, 220, INK, { sw: 4 })
        b.line(x + 16, 220, x + pw - 16, 220, INK, { sw: 2.5 })
        b.arrow(x + 30, 196, x + pw - 44, 196, TEAL)
        b.text(x + pw / 2, 188, 'air flows under', { size: 11, cls: 'art-svg-text-dim' })
        figure(b, x + pw / 2, 166, 52)
      } else {
        b.path(`M${x + 30} 220 L${x + 30} 150 A${pw * 0.32} 66 0 0 1 ${x + pw - 30} 150 L${x + pw - 30} 220`, INK, { fill: 'none', sw: 2.5 })
        b.path(`M${x + pw / 2 - 16} 220 L${x + pw / 2 - 16} 262 L${x + pw / 2 + 56} 262 L${x + pw / 2 + 56} 238`, TEAL, { fill: 'none', sw: 3 })
        b.arrow(x + pw / 2 + 48, 250, x + pw / 2 + 2, 250, TEAL)
        b.text(x + pw / 2 + 26, 282, 'cold air stays in tunnel', { size: 11, cls: 'art-svg-text-dim' })
        figure(b, x + pw / 2, 220, 70)
      }
      b.label(x + 8, 226, pw - 16, name, { size: 12, weight: 600 })
    })
    return 292
  }
  if (/train shed|bylaw terrace/.test(s)) {
    const items = ['Train shed — iron truss', 'Market hall', 'Bylaw terrace — privy + ventilation']
    items.forEach((name, i) => {
      const pw = (W - 64 - 28) / 3
      const x = 32 + i * (pw + 14)
      b.panel(x, 20, pw, 252)
      if (i === 0) scene(b, x + 10, 36, pw - 20, 160, 'train shed truss', '')
      else if (i === 1) {
        b.polygon(`${x + 20},110 ${x + pw / 2},52 ${x + pw - 20},110`, INK, { fill: 'none', sw: 2.5 })
        b.rect(x + 34, 110, pw - 68, 100, INK, { fill: 'none', sw: 2.5 })
        for (let c = 0; c < 3; c++) b.rect(x + 48 + c * ((pw - 96) / 3), 150, (pw - 96) / 3 - 8, 34, DIM, { fill: 'none' })
        b.text(x + pw / 2, 140, 'stalls', { size: 11.5, cls: 'art-svg-text-dim' })
      } else {
        b.rect(x + 40, 56, pw - 110, 154, INK, { fill: 'none', sw: 2.5 })
        for (let r = 0; r < 3; r++) b.line(x + 40, 108 + r * 52, x + pw - 70, 108 + r * 52, DIM)
        b.rect(x + pw - 62, 160, 40, 50, AMBER, { fill: 'none', sw: 2 })
        b.text(x + pw - 42, 228, 'privy', { size: 11, cls: 'art-svg-text-dim' })
        b.arrow(x + pw / 2, 210, x + pw / 2, 66, TEAL)
        b.text(x + pw / 2 + 8, 140, 'vent', { size: 11, anchor: 'start', cls: 'art-svg-text-dim' })
      }
      b.label(x + 8, 218, pw - 16, name, { size: 12, weight: 600 })
    })
    return 304
  }
  if (/pinch, coil, and slab/.test(s)) {
    const items = ['Pinch', 'Coil', 'Slab']
    items.forEach((name, i) => {
      const pw = (W - 64 - 28) / 3
      const x = 32 + i * (pw + 14)
      b.panel(x, 20, pw, 216)
      scene(b, x + 14, 36, pw - 28, 140, `${name} vessel clay`, '')
      b.line(x + 30, 196, x + 66, 196, RED, { sw: 2.5 })
      b.text(x + 48, 214, 'wall', { size: 11, cls: 'art-svg-text-dim' })
      b.label(x + 8, 196, pw - 16, name, { size: 13.5, weight: 700 })
    })
    // Shrinkage test bar.
    b.label(32, 256, 300, 'Shrinkage test bar', { size: 13, anchor: 'start', weight: 700 })
    b.rect(32, 286, 400, 26, INK, { fill: 'none', sw: 2.5 })
    for (let i = 0; i <= 10; i++) {
      b.line(32 + i * 40, 286, 32 + i * 40, 298, DIM)
      if (i % 5 === 0) b.text(32 + i * 40, 330, `${i * 10}`, { size: 11.5, cls: 'art-svg-text-dim' })
    }
    b.text(632, 304, '100 mm wet → measure dry', { size: 12.5, anchor: 'end', cls: 'art-svg-text-dim' })
    return 356
  }
  if (/cross-sections of an ink stroke|actual versus depicted texture|paper cross-section|bronze cross-section|ceramic\/glass|relief levels|mold with draft|plate surface, incised|looted-context/.test(s)) {
    // Object cross-sections: layered material with the working surface on top.
    const title = cap(ctx.subject)
    b.label(36, 14, W - 72, title, { size: 13.5, weight: 700 })
    if (/ink stroke|engraved groove|carved groove/.test(s)) {
      const items = ['Ink stroke on paper', 'Engraved groove holds ink', 'Carved groove catches light']
      items.forEach((name, i) => {
        const pw = (W - 64 - 28) / 3
        const x = 32 + i * (pw + 14)
        b.panel(x, 52, pw, 210)
        b.rect(x + 22, 168, pw - 44, 52, INK, { fill: grey(0.16), stroke: 'none' })
        if (i === 0) {
          b.ellipse(x + pw / 2, 164, 52, 15, INK, { fill: '#1c1c1c', stroke: 'none' })
          for (let f = 0; f < 7; f++) b.line(x + pw / 2 - 44 + f * 15, 172, x + pw / 2 - 50 + f * 16, 196, DIM)
          b.text(x + pw / 2, 140, 'ink sits in the tooth', { size: 11.5, cls: 'art-svg-text-dim' })
        } else if (i === 1) {
          b.polygon(`${x + pw / 2 - 40},168 ${x + pw / 2},212 ${x + pw / 2 + 40},168`, INK, { fill: '#1c1c1c', stroke: 'none' })
          b.text(x + pw / 2, 140, 'ink below the surface', { size: 11.5, cls: 'art-svg-text-dim' })
        } else {
          b.polygon(`${x + pw / 2 - 40},168 ${x + pw / 2},212 ${x + pw / 2 + 40},168`, INK, { fill: grey(0.42), stroke: 'none' })
          b.arrow(x + pw - 52, 92, x + pw / 2 + 18, 162, AMBER)
          b.text(x + pw / 2, 84, 'raking light', { size: 11.5, cls: 'art-svg-text-dim' })
        }
        b.label(x + 8, 228, pw - 16, name, { size: 12.5, weight: 600 })
      })
      return 294
    }
    if (/looted-context/.test(s)) {
      const bands: [string, number][] = [['Topsoil', 0.18], ['Occupation layer', 0.38], ['Burial layer', 0.58], ['Sterile subsoil', 0.8]]
      bands.forEach(([name, v], i) => {
        const y = 64 + i * 62
        b.rect(70, y, 580, 58, INK, { fill: grey(v), stroke: 'none' })
        b.label(84, y + 16, 200, name, { size: 13, anchor: 'start', weight: 600 })
      })
      // Looters' pit cutting the layers.
      b.polygon('330,64 430,64 396,272 364,272', RED, { fill: 'var(--surface)', stroke: 'none' })
      b.path('M330 64 L364 272 M430 64 L396 272', RED, { fill: 'none', sw: 2.5, dash: '7 5' })
      b.ellipse(380, 236, 20, 13, AMBER, { fill: 'none', sw: 2.5 })
      b.arrow(380, 218, 380, 92, RED)
      b.label(446, 84, 220, 'Object removed — its layer, neighbours and date are destroyed with it', { size: 12.5, anchor: 'start', weight: 600 })
      b.label(36, 330, W - 72, 'Knowledge loss: the object survives, its context does not', { size: 13, weight: 600 })
      return 378
    }
    if (/bronze cross-section/.test(s)) {
      b.ellipse(320, 210, 150, 140, INK, { fill: 'none', sw: 10 })
      b.ellipse(320, 210, 118, 108, DIM, { fill: grey(0.3), stroke: 'none' })
      b.text(320, 206, 'core', { size: 14, weight: 700 })
      b.text(320, 230, 'hollow wall', { size: 12, cls: 'art-svg-text-dim' })
      b.circle(452, 140, 9, RED, { fill: 'var(--surface)', sw: 2.5 })
      b.label(478, 116, 216, 'Core-pin hole', { size: 13, anchor: 'start', weight: 600 })
      b.arrow(472, 132, 458, 138, DIM)
      b.path('M320 70 L320 350', TEAL, { dash: '6 5', sw: 2.5 })
      b.label(478, 196, 216, 'Seam line', { size: 13, anchor: 'start', weight: 600 })
      b.arrow(472, 208, 330, 300, DIM)
      b.circle(216, 306, 14, AMBER, { fill: 'none', sw: 2.5, dash: '4 3' })
      b.label(478, 276, 216, 'Patina + active corrosion pit', { size: 13, anchor: 'start', weight: 600 })
      b.arrow(472, 288, 236, 302, DIM)
      return 392
    }
    if (/relief levels/.test(s)) {
      b.rect(90, 280, 540, 22, INK, { fill: grey(0.5), stroke: 'none' })
      b.text(90, 326, 'background plane', { size: 12.5, anchor: 'start', cls: 'art-svg-text-dim' })
      const levels = [26, 58, 94, 134]
      levels.forEach((hh, i) => {
        const x = 130 + i * 128
        b.rect(x, 280 - hh, 92, hh, [ACCENT, TEAL, AMBER, RED][i], { fill: 'none', sw: 2.5 })
        b.badge(x + 46, 280 - hh - 20, i + 1)
        b.line(x + 104, 280, x + 104, 280 - hh, DIM, { dash: '4 3' })
        b.text(x + 110, 284 - hh / 2, `${(i + 1) * 6} mm`, { size: 11.5, anchor: 'start', cls: 'art-svg-text-dim' })
      })
      b.label(36, 348, W - 72, 'Four numbered relief levels; pin depth measured in millimetres from the background', { size: 13, weight: 600 })
      return 396
    }
    if (/mold with draft|relief original/.test(s)) {
      b.polygon('150,300 210,150 510,150 570,300', INK, { fill: 'none', sw: 2.5 })
      b.path('M210 150 L246 252 L320 252 L356 176 L430 176 L466 252 L510 150', ACCENT, { fill: 'none', sw: 3 })
      b.line(120, 300, 600, 300, INK, { sw: 2.5 })
      b.path('M150 300 L196 190', RED, { dash: '6 5', sw: 2.5 })
      b.label(60, 150, 130, 'Draft angle — walls slope so the cast releases', { size: 12, anchor: 'start', weight: 600 })
      b.label(500, 84, 196, 'Mold body', { size: 13, anchor: 'start', weight: 700 })
      b.arrow(494, 96, 470, 140, DIM)
      b.label(500, 196, 196, 'Cast thickness', { size: 13, anchor: 'start', weight: 600 })
      b.arrow(494, 208, 452, 226, DIM)
      // Heat-peak timing marks.
      b.line(150, 348, 570, 348, DIM, { sw: 2 })
      ;['pour', 'heat peak', 'full set', 'release'].forEach((name, i) => {
        const px = 170 + i * 128
        b.circle(px, 348, 6, AMBER, { fill: 'var(--surface)', sw: 2.5 })
        b.text(px, 374, name, { size: 12, cls: 'art-svg-text-dim' })
      })
      return 404
    }
    if (/plate surface, incised/.test(s)) {
      b.rect(90, 190, 540, 90, INK, { fill: grey(0.24), stroke: 'none' })
      b.polygon('300,190 360,262 420,190', INK, { fill: '#1c1c1c', stroke: 'none' })
      b.path('M300 190 q-16 -22 -34 -26 M420 190 q16 -22 34 -26', RED, { fill: 'none', sw: 3 })
      b.label(120, 120, 200, 'Burr ridge holds extra ink', { size: 12.5, anchor: 'start', weight: 600 })
      b.arrow(250, 142, 292, 178, DIM)
      b.label(440, 120, 220, 'Ink below the surface', { size: 12.5, anchor: 'start', weight: 600 })
      b.arrow(452, 142, 404, 196, DIM)
      b.rect(150, 128, 420, 34, TEAL, { fill: 'none', sw: 2, dash: '6 4' })
      b.text(360, 110, 'damp paper under pressure', { size: 12.5, cls: 'art-svg-text-dim' })
      b.arrow(360, 96, 360, 124, TEAL)
      b.text(360, 312, 'plate surface', { size: 12.5, cls: 'art-svg-text-dim' })
      return 344
    }
    // Generic material stack with raking light.
    const bands = labels.length >= 3 ? labels.slice(0, 5) : ['Surface', 'Paint layer', 'Ground', 'Support']
    bands.forEach((name, i) => {
      const y = 70 + i * 52
      b.rect(110, y, 380, 46, INK, { fill: grey(0.14 + i * 0.16), sw: 1.8 })
      for (let l = 0; l < 4; l++) {
        b.line(126 + (l % 2) * 30, y + 10 + l * 9, 460 - (l % 3) * 36, y + 10 + l * 9, INK, { opacity: 0.3 })
      }
      if (i === 0) {
        for (let d = 0; d < 12; d++) b.circle(140 + d * 30, y + 23, 3.5, INK, { fill: grey(0.7), stroke: 'none' })
      }
      b.label(508, y + 10, 196, name, { size: 13, anchor: 'start', weight: 600 })
      b.line(494, y + 23, 504, y + 23, DIM)
    })
    b.arrow(560, 52, 470, 78, AMBER)
    b.text(566, 46, 'raking light', { size: 12, anchor: 'start', cls: 'art-svg-text-dim' })
    return 70 + bands.length * 52 + 36
  }

  if (/ziggurat/.test(s)) {
    buildingSection(b, 60, 60, 420, 260, 'stepped', ['Terraces', 'Stair ramps', 'Shrine on top', 'Access levels'])
    b.path('M120 320 L330 96', TEAL, { dash: '7 5', sw: 2.5 })
    b.arrow(330, 96, 344, 84, TEAL)
    return 364
  }
  if (/temple elevation|painted sculpture zones/.test(s)) {
    b.polygon('110,110 360,44 610,110', INK, { fill: 'none', sw: 3 })
    b.polygon('150,104 360,58 570,104', AMBER, { fill: 'var(--amber-bg)', opacity: 0.8, stroke: 'none' })
    b.text(360, 96, 'painted sculpture — pediment', { size: 12.5, weight: 600 })
    b.rect(110, 110, 500, 34, INK, { fill: 'none', sw: 2.5 })
    for (let i = 0; i < 8; i++) b.rect(126 + i * 62, 114, 40, 26, i % 2 ? TEAL : RED, { fill: 'none', sw: 2 })
    b.text(360, 164, 'painted metopes', { size: 12, cls: 'art-svg-text-dim' })
    for (let i = 0; i < 6; i++) {
      const px = 150 + i * 84
      b.line(px, 176, px, 316, INK, { sw: 5 })
      b.line(px - 14, 176, px + 14, 176, INK, { sw: 3 })
    }
    b.line(96, 324, 624, 324, INK, { sw: 3 })
    b.line(110, 340, 610, 340, DIM, { sw: 2 })
    figure(b, 360, 324, 92)
    return 376
  }
  if (/aksumite stela|false windows/.test(s)) {
    b.polygon('306,360 322,64 398,64 414,360', INK, { fill: 'none', sw: 3 })
    b.circle(360, 96, 20, AMBER, { fill: 'none', sw: 2.5 })
    for (let r = 0; r < 5; r++) for (let c = 0; c < 2; c++) {
      b.rect(330 + c * 38, 136 + r * 38, 24, 28, ACCENT, { fill: 'none', sw: 2 })
    }
    b.rect(338, 312, 44, 48, RED, { fill: 'none', sw: 2.5 })
    b.line(250, 360, 470, 360, INK, { sw: 2.5 })
    figure(b, 262, 360, 84)
    b.label(446, 110, 240, 'False windows — carved, not openings', { size: 13, anchor: 'start', weight: 600 })
    b.arrow(440, 128, 392, 150, DIM)
    b.label(446, 300, 240, 'False door at the base', { size: 13, anchor: 'start', weight: 600 })
    b.arrow(440, 312, 388, 330, DIM)
    b.label(36, 110, 200, 'A building drawn in stone, storey by storey', { size: 13, anchor: 'start', weight: 600 })
    return 404
  }
  if (/great-house section|room blocks, plaza, kiva/.test(s)) {
    for (let level = 0; level < 3; level++) {
      const w = 300 - level * 64
      b.rect(80, 280 - (level + 1) * 62, w, 62, INK, { fill: 'none', sw: 2.5 })
      for (let c = 1; c < 4 - level; c++) b.line(80 + c * (w / (4 - level)), 280 - (level + 1) * 62, 80 + c * (w / (4 - level)), 280 - level * 62, DIM)
    }
    b.text(190, 250, 'room blocks', { size: 13, weight: 700 })
    b.line(60, 280, 660, 280, INK, { sw: 2.5 })
    figure(b, 440, 280, 84)
    figure(b, 500, 280, 84, 'profile')
    b.text(470, 306, 'plaza', { size: 13, weight: 600 })
    b.ellipse(600, 280, 52, 16, RED, { fill: 'none', sw: 2.5 })
    b.path('M560 280 L560 330 L640 330 L640 280', RED, { fill: 'none', sw: 2 })
    b.text(600, 356, 'kiva below', { size: 12.5, cls: 'art-svg-text-dim' })
    return 392
  }
  if (/domed church|image zones/.test(s)) {
    buildingSection(b, 50, 70, 430, 260, 'dome', ['Dome — Christ Pantocrator', 'Apse — Virgin', 'Walls — saints and feasts', 'Eye level — worshippers'])
    b.line(90, 282, 470, 282, RED, { dash: '6 5', sw: 2 })
    figure(b, 280, 330, 72)
    return 374
  }
  if (/gothic|rib vault|flying buttress/.test(s)) {
    // Pointed vault, pier, flying buttress, thrust arrows.
    b.path('M170 320 L170 190 Q170 96 300 62 Q430 96 430 190 L430 320', INK, { fill: 'none', sw: 3 })
    b.path('M196 320 L196 196 Q196 118 300 88 Q404 118 404 196 L404 320', DIM, { fill: 'none' })
    for (const fx of [196, 248, 352, 404]) b.line(fx, 196, 300, 88, DIM)
    b.rect(258, 150, 84, 120, ACCENT, { fill: 'none', sw: 2 })
    b.line(300, 150, 300, 270, ACCENT)
    b.text(300, 142, 'glazed wall', { size: 12, cls: 'art-svg-text-dim' })
    b.path('M430 150 Q520 170 548 250', INK, { fill: 'none', sw: 4 })
    b.rect(532, 240, 36, 80, INK, { fill: 'none', sw: 2.5 })
    b.polygon('526,240 550,206 574,240', INK, { fill: 'none', sw: 2 })
    b.text(550, 340, 'buttress pier', { size: 12, cls: 'art-svg-text-dim' })
    b.arrow(380, 120, 452, 156, RED)
    b.text(430, 104, 'thrust', { size: 12.5, weight: 700 })
    b.arrow(520, 220, 556, 286, RED)
    b.line(90, 320, 640, 320, INK, { sw: 2.5 })
    figure(b, 300, 320, 84)
    b.label(60, 84, 130, 'Rib vault', { size: 13, anchor: 'start', weight: 700 })
    b.arrow(150, 104, 210, 130, DIM)
    return 368
  }
  if (/hagia sophia|pendentives/.test(s)) {
    b.path('M170 210 A130 110 0 0 1 430 210', INK, { fill: 'none', sw: 3 })
    b.path('M110 262 A76 62 0 0 1 262 262', DIM, { fill: 'none', sw: 2.5 })
    b.path('M338 262 A76 62 0 0 1 490 262', DIM, { fill: 'none', sw: 2.5 })
    b.rect(140, 262, 320, 70, INK, { fill: 'none', sw: 2.5 })
    for (let i = 0; i < 5; i++) b.rect(176 + i * 56, 278, 30, 40, ACCENT, { fill: 'none' })
    b.line(90, 332, 520, 332, INK, { sw: 2.5 })
    b.polygon('170,210 226,262 170,262', AMBER, { fill: 'var(--amber-bg)', opacity: 0.9, stroke: 'none' })
    b.polygon('430,210 374,262 430,262', AMBER, { fill: 'var(--amber-bg)', opacity: 0.9, stroke: 'none' })
    b.label(516, 92, 190, 'Main dome', { size: 13, anchor: 'start', weight: 700 })
    b.arrow(510, 104, 420, 128, DIM)
    b.label(516, 170, 190, 'Half domes carry thrust outward', { size: 12.5, anchor: 'start', weight: 600 })
    b.arrow(510, 192, 470, 226, DIM)
    b.label(516, 252, 190, 'Pendentives turn a square into a circle', { size: 12.5, anchor: 'start', weight: 600 })
    b.arrow(510, 274, 436, 252, DIM)
    b.arrow(240, 140, 168, 206, RED)
    b.arrow(360, 140, 432, 206, RED)
    figure(b, 300, 332, 76)
    return 376
  }
  if (/stepwell/.test(s)) {
    b.line(60, 70, 660, 70, INK, { sw: 2.5 })
    for (let i = 0; i < 7; i++) {
      const x = 90 + i * 62
      const y = 70 + i * 34
      b.polyline(`${x},${y} ${x + 62},${y} ${x + 62},${y + 34}`, INK, { sw: 2.5 })
      b.rect(x + 8, y - 34, 16, 34, DIM, { fill: 'none' })
    }
    b.rect(524, 276, 120, 44, TEAL, { fill: 'var(--teal-bg)', stroke: 'none' })
    b.text(584, 304, 'water table', { size: 12.5, weight: 700 })
    b.line(524, 240, 644, 240, TEAL, { dash: '6 5', sw: 2 })
    b.text(584, 230, 'monsoon level', { size: 12, cls: 'art-svg-text-dim' })
    figure(b, 250, 172, 66, 'profile')
    b.label(60, 348, W - 120, 'Steps descend to the water table; levels rise with the monsoon', { size: 13, weight: 600 })
    return 396
  }
  if (/timber bay|dougong/.test(s)) {
    for (const px of [180, 520]) {
      b.line(px, 340, px, 170, INK, { sw: 7 })
      // Dougong bracket sets.
      for (let tier = 0; tier < 3; tier++) {
        const w = 52 + tier * 30
        b.rect(px - w / 2, 150 - tier * 24, w, 17, AMBER, { fill: 'none', sw: 2.5 })
      }
    }
    b.line(120, 96, 580, 96, INK, { sw: 6 })
    b.polygon('90,96 350,40 610,96', INK, { fill: 'none', sw: 3 })
    b.arrow(350, 52, 350, 92, RED)
    b.text(362, 66, 'roof load', { size: 12.5, anchor: 'start', weight: 700 })
    b.arrow(180, 176, 180, 250, RED)
    b.arrow(520, 176, 520, 250, RED)
    b.text(196, 220, 'load to column', { size: 12, anchor: 'start', cls: 'art-svg-text-dim' })
    b.line(90, 340, 610, 340, INK, { sw: 2.5 })
    figure(b, 350, 340, 96)
    b.label(90, 362, 520, 'Dougong brackets spread the roof load onto the columns', { size: 13, weight: 600 })
    return 410
  }
  if (/wind catcher|courtyard house with/.test(s)) {
    houseSection(b, 90, 90, 420, 240)
    b.rect(420, 34, 44, 120, TEAL, { fill: 'none', sw: 2.5 })
    b.polygon('420,34 442,14 464,34', TEAL, { fill: 'none', sw: 2 })
    b.arrow(540, 44, 472, 52, TEAL)
    b.arrow(442, 70, 442, 140, TEAL)
    b.path('M442 150 C400 220 340 260 280 300', TEAL, { fill: 'none', dash: '7 5', sw: 2.5 })
    b.label(516, 84, 190, 'Wind catcher', { size: 13, anchor: 'start', weight: 700 })
    b.label(516, 190, 190, 'Screen + water channel cool the air', { size: 12.5, anchor: 'start', weight: 600 })
    b.arrow(510, 214, 430, 262, DIM)
    return 376
  }
  if (/brise-soleil|sun and airflow/.test(s)) {
    b.circle(110, 66, 26, AMBER, { fill: 'none', sw: 2.5 })
    for (let i = 0; i < 4; i++) b.arrow(150 + i * 8, 84 + i * 26, 330, 140 + i * 30, AMBER)
    // Screen fins.
    for (let i = 0; i < 6; i++) b.line(340, 96 + i * 34, 392, 118 + i * 34, INK, { sw: 5 })
    b.text(366, 84, 'brise-soleil', { size: 12.5, weight: 700 })
    b.rect(410, 96, 220, 220, INK, { fill: 'none', sw: 2.5 })
    b.text(520, 140, 'classroom', { size: 13, weight: 700 })
    figure(b, 480, 316, 88)
    figure(b, 560, 316, 88, 'seated')
    b.arrow(120, 300, 400, 300, TEAL)
    b.arrow(430, 250, 620, 250, TEAL)
    b.text(250, 288, 'cross-ventilation', { size: 12.5, cls: 'art-svg-text-dim' })
    b.label(60, 344, 600, 'Fins block high sun; air still moves through the veranda', { size: 13, weight: 600 })
    return 392
  }
  if (/lakeshore/.test(s)) {
    b.path('M46 300 C220 250 420 210 674 150', INK, { fill: 'none', sw: 2.5 })
    const levels: [string, number][] = [['2020 level', 196], ['1990 level', 232], ['1960 level', 268]]
    levels.forEach(([name, y], i) => {
      b.line(46, y, 674, y, TEAL, { dash: i === 0 ? undefined : '7 5', sw: 2.5 })
      b.text(60, y - 8, name, { size: 12, anchor: 'start', cls: 'art-svg-text-dim' })
    })
    // Coil profile in the water.
    for (let i = 0; i < 4; i++) b.ellipse(470, 252 - i * 4, 74 - i * 14, 20 - i * 3, AMBER, { fill: 'none', sw: 2.5 })
    b.text(470, 300, 'coil', { size: 12.5, weight: 600 })
    figure(b, 190, 262, 92)
    b.label(36, 340, W - 72, 'Water levels at three dates; the coil emerges or submerges with the lake', { size: 13, weight: 600 })
    return 388
  }
  if (/indus house well|covered street drain/.test(s)) {
    b.line(46, 300, 674, 300, INK, { sw: 2.5 })
    b.rect(110, 120, 170, 180, INK, { fill: 'none', sw: 2.5 })
    b.text(195, 150, 'house', { size: 13, weight: 700 })
    b.rect(150, 210, 54, 90, TEAL, { fill: 'none', sw: 2.5 })
    b.text(177, 196, 'well', { size: 12, cls: 'art-svg-text-dim' })
    b.rect(330, 220, 110, 80, ACCENT, { fill: 'none', sw: 2 })
    b.text(385, 206, 'bathing area', { size: 12.5, cls: 'art-svg-text-dim' })
    b.rect(480, 262, 170, 38, DIM, { fill: 'none', sw: 2.5 })
    b.text(565, 248, 'covered street drain', { size: 12.5, cls: 'art-svg-text-dim' })
    b.arrow(240, 262, 472, 278, TEAL)
    b.arrow(440, 278, 472, 278, TEAL)
    figure(b, 300, 300, 84)
    return 348
  }
  if (/terrace, storehouse/.test(s)) {
    b.path('M46 330 L674 90', DIM, { dash: '5 5' })
    for (let i = 0; i < 5; i++) {
      const x = 70 + i * 118
      const y = 318 - i * 44
      b.rect(x, y - 30, 104, 30, TEAL, { fill: 'none', sw: 2.5 })
      b.line(x, y, x + 104, y, INK, { sw: 3 })
    }
    b.rect(520, 92, 96, 72, AMBER, { fill: 'none', sw: 2.5 })
    b.polygon('512,92 568,58 624,92', AMBER, { fill: 'none', sw: 2.5 })
    b.text(568, 188, 'storehouse', { size: 12.5, weight: 600 })
    b.arrow(150, 250, 150, 316, ACCENT)
    b.text(162, 288, 'drainage', { size: 12, anchor: 'start', cls: 'art-svg-text-dim' })
    b.arrow(420, 120, 420, 190, RED)
    b.text(432, 160, 'cold air drains down — frost protection', { size: 12, anchor: 'start', cls: 'art-svg-text-dim' })
    figure(b, 250, 272, 72, 'profile')
    return 372
  }
  if (/warehouse reuse/.test(s)) {
    b.rect(90, 90, 470, 230, INK, { fill: 'none', sw: 3 })
    for (let i = 1; i < 4; i++) {
      b.line(90 + i * 117, 90, 90 + i * 117, 320, DIM, { sw: 2.5 })
      b.line(90, 90 + i * 76, 560, 90 + i * 76, DIM)
    }
    b.text(90, 76, 'retained frame', { size: 12.5, anchor: 'start', weight: 700 })
    b.rect(110, 106, 200, 60, TEAL, { fill: 'none', sw: 2.5 })
    b.text(210, 142, 'new housing', { size: 13, weight: 600 })
    b.rect(340, 182, 200, 60, AMBER, { fill: 'none', sw: 2.5 })
    b.text(440, 218, 'workshops', { size: 13, weight: 600 })
    b.rect(560, 150, 104, 170, RED, { fill: 'none', sw: 2.5, dash: '7 5' })
    b.label(566, 196, 92, 'Legible addition', { size: 12, weight: 600 })
    figure(b, 210, 320, 76)
    return 368
  }
  if (/megastructure|high-tech exposed|incremental housing/.test(s)) {
    const items = ['Megastructure frame + units', 'High-tech exposed services', 'Incremental housing growth']
    items.forEach((name, i) => {
      const pw = (W - 64 - 28) / 3
      const x = 32 + i * (pw + 14)
      b.panel(x, 20, pw, 240)
      if (i === 0) {
        b.rect(x + 30, 52, pw - 60, 160, INK, { fill: 'none', sw: 3 })
        for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) {
          if ((r + c) % 2 === 0) b.rect(x + 44 + c * ((pw - 88) / 2), 66 + r * 50, (pw - 88) / 2 - 8, 38, ACCENT, { fill: 'none', sw: 2 })
        }
      } else if (i === 1) {
        b.rect(x + 56, 70, pw - 112, 142, INK, { fill: 'none', sw: 2.5 })
        for (let t = 0; t < 3; t++) {
          b.line(x + 26 + t * 12, 70, x + 26 + t * 12, 212, [RED, TEAL, AMBER][t], { sw: 4 })
        }
        b.text(x + 40, 236, 'services outside', { size: 11, cls: 'art-svg-text-dim' })
      } else {
        b.rect(x + 30, 150, 62, 62, INK, { fill: 'none', sw: 2.5 })
        b.rect(x + 92, 118, 62, 94, TEAL, { fill: 'none', sw: 2.5, dash: '6 4' })
        b.rect(x + 154, 86, 52, 126, AMBER, { fill: 'none', sw: 2.5, dash: '3 4' })
        b.arrow(x + 40, 238, x + pw - 40, 238, DIM)
        b.text(x + pw / 2, 256, 'grows over time', { size: 11, cls: 'art-svg-text-dim' })
      }
      b.label(x + 8, 216, pw - 16, name, { size: 12, weight: 600 })
    })
    return 292
  }
  // Generic building section by roof keyword.
  const roof = /dome|mosque/.test(s) ? 'dome' : /vault|cathedral|church/.test(s) ? 'vault' : /flat|slab/.test(s) ? 'flat' : 'pitched'
  buildingSection(b, 50, 56, 420, 280, roof, labels.slice(0, 4))
  b.label(50, 360, 420, cap(ctx.subject), { size: 12.5, cls: 'art-svg-text-dim' })
  return 408
}

function perspectiveRoom(b: B, x: number, y: number, w: number, h: number): void {
  const vx = x + w / 2
  const vy = y + h * 0.44
  b.line(x + 8, vy, x + w - 8, vy, DIM, { dash: '6 4' })
  b.text(x + w - 10, vy + 18, 'horizon', { size: 11, anchor: 'end', cls: 'art-svg-text-dim' })
  // Back wall.
  b.rect(vx - w * 0.16, vy - h * 0.2, w * 0.32, h * 0.4, INK, { fill: 'none', sw: 2.5 })
  // Orthogonals from corners to vanishing point region.
  for (const [px, py] of [[x + w * 0.08, y + h * 0.1], [x + w * 0.92, y + h * 0.1], [x + w * 0.08, y + h * 0.94], [x + w * 0.92, y + h * 0.94]] as const) {
    b.line(px, py, vx, vy, ACCENT, { opacity: 0.8 })
  }
  b.circle(vx, vy, 5, RED)
  b.text(vx, vy - h * 0.26, 'vanishing point', { size: 11.5, weight: 600 })
  // Tiled floor: transversals + orthogonals.
  for (let i = 1; i < 5; i++) {
    const t = i / 5
    const fy = vy + h * 0.2 + (h * 0.36 - h * 0.2) * t * t + t * 14
    const inset = w * 0.16 + (w * 0.34) * t
    b.line(vx - inset, fy, vx + inset, fy, DIM)
  }
  for (let i = -2; i <= 2; i++) {
    b.line(vx + i * w * 0.07, vy + h * 0.2, vx + i * w * 0.21, y + h - 14, DIM)
  }
  // Door on back wall, window on side wall.
  b.rect(vx - 16, vy - h * 0.02, 32, h * 0.22, TEAL, { fill: 'none', sw: 2 })
  b.polygon(`${x + w * 0.78},${y + h * 0.3} ${x + w * 0.88},${y + h * 0.24} ${x + w * 0.88},${y + h * 0.52} ${x + w * 0.78},${y + h * 0.56}`, AMBER, { fill: 'none', sw: 2 })
  figure(b, vx - w * 0.3, y + h - 18, h * 0.42)
}

function perspectiveBox(b: B, x: number, y: number, w: number, h: number): void {
  const vy = y + h * 0.44
  b.line(x + 8, vy, x + w - 8, vy, DIM, { dash: '6 4' })
  const v1 = x + 26
  const v2 = x + w - 26
  b.circle(v1, vy, 5, RED)
  b.circle(v2, vy, 5, RED)
  b.text(v1, vy - 12, 'VP1', { size: 11.5, weight: 700 })
  b.text(v2, vy - 12, 'VP2', { size: 11.5, weight: 700 })
  // Box: front vertical edge, faces receding to both VPs.
  const cx = x + w / 2
  const top = y + h * 0.24
  const bot = y + h * 0.82
  const lx = cx - w * 0.24
  const rx = cx + w * 0.24
  const lTop = top + h * 0.1
  const rTop = top + h * 0.1
  b.line(cx, top, cx, bot, INK, { sw: 3 })
  b.line(lx, lTop, lx, bot - h * 0.08, INK, { sw: 2.5 })
  b.line(rx, rTop, rx, bot - h * 0.08, INK, { sw: 2.5 })
  b.line(cx, top, lx, lTop, INK, { sw: 2.5 })
  b.line(cx, top, rx, rTop, INK, { sw: 2.5 })
  b.line(cx, bot, lx, bot - h * 0.08, INK, { sw: 2.5 })
  b.line(cx, bot, rx, bot - h * 0.08, INK, { sw: 2.5 })
  b.line(lx, lTop, rx, rTop, DIM, { dash: '4 4' })
  // Construction lines to VPs.
  for (const [px, py, vx] of [[cx, top, v1], [cx, bot, v1], [cx, top, v2], [cx, bot, v2]] as const) {
    b.line(px, py, vx, vy, ACCENT, { opacity: 0.65 })
  }
  b.text(cx, y + h - 8, 'two vanishing points, one horizon', { size: 11.5, cls: 'art-svg-text-dim' })
}

const drawPanelScenes: Renderer = (b, ctx) => {
  const s = ctx.spec.toLowerCase()
  if (/perspective construction|horizon, vanishing point/.test(s)) {
    b.panel(90, 20, 540, 330)
    perspectiveRoom(b, 106, 36, 508, 282)
    b.label(106, 326, 508, 'One-point perspective: orthogonals converge, floor tiles shrink with depth', { size: 13, weight: 600 })
    return 374
  }
  if (/one-point room|two-point box/.test(s)) {
    const pw = (W - 64 - 14) / 2
    b.panel(32, 20, pw, 300)
    perspectiveRoom(b, 44, 34, pw - 24, 232)
    b.label(44, 274, pw - 24, 'One-point room — central vanishing point', { size: 13, weight: 700 })
    b.panel(46 + pw, 20, pw, 300)
    perspectiveBox(b, 58 + pw, 34, pw - 24, 232)
    b.label(58 + pw, 274, pw - 24, 'Two-point box — two vanishing points', { size: 13, weight: 700 })
    return 344
  }
  if (/ellipses at, above, and below eye level/.test(s)) {
    b.line(60, 196, 660, 196, RED, { dash: '7 5', sw: 2 })
    b.text(664, 184, 'eye level', { size: 12.5, anchor: 'end', weight: 700 })
    const rows: [string, number, number][] = [
      ['Above eye level — ellipse opens downward', 104, 30],
      ['At eye level — ellipse closes to a line', 196, 2],
      ['Below eye level — ellipse opens upward', 288, 30],
    ]
    rows.forEach(([name, cy, ry]) => {
      b.ellipse(240, cy, 118, Math.max(2, ry), INK, { fill: 'none', sw: 2.5 })
      b.line(240, cy - Math.max(14, ry + 12), 240, cy + Math.max(14, ry + 12), ACCENT, { dash: '4 3' })
      b.label(392, cy === 196 ? cy - 44 : cy - 16, 280, name, { size: 13, anchor: 'start', weight: 600 })
    })
    b.text(240, 64, 'minor axis stays vertical', { size: 12, cls: 'art-svg-text-dim' })
    // Cylinder built from two ellipses.
    b.ellipse(580, 330, 62, 17, INK, { fill: 'none', sw: 2.5 })
    b.line(518, 330, 518, 402, INK, { sw: 2.5 })
    b.line(642, 330, 642, 402, INK, { sw: 2.5 })
    b.path('M518 402 A62 17 0 0 0 642 402', INK, { fill: 'none', sw: 2.5 })
    b.label(392, 344, 110, 'Cylinder = two ellipses + sides', { size: 12.5, anchor: 'start', weight: 600 })
    return 440
  }
  if (/sphere, cube, cylinder under one light/.test(s)) {
    const items = ['Sphere', 'Cube', 'Cylinder']
    items.forEach((name, i) => {
      const pw = (W - 64 - 28) / 3
      const x = 32 + i * (pw + 14)
      const cx = x + pw / 2
      b.panel(x, 20, pw, 272)
      b.arrow(x + 30, 52, cx - 34, 104, AMBER)
      b.text(x + 30, 44, 'light', { size: 11.5, cls: 'art-svg-text-dim' })
      if (i === 0) {
        for (let r = 64; r > 8; r -= 9) {
          b.circle(cx - (64 - r) * 0.36, 150 - (64 - r) * 0.32, r, INK, { fill: grey(0.1 + (64 - r) / 82), stroke: 'none' })
        }
        b.circle(cx, 150, 64, INK, { fill: 'none', sw: 2 })
        b.ellipse(cx + 44, 222, 48, 10, INK, { fill: grey(0.6), opacity: 0.55, stroke: 'none' })
      } else if (i === 1) {
        b.polygon(`${cx - 52},214 ${cx + 10},214 ${cx + 10},110 ${cx - 52},110`, INK, { fill: grey(0.42), stroke: 'none' })
        b.polygon(`${cx + 10},214 ${cx + 58},182 ${cx + 58},82 ${cx + 10},110`, INK, { fill: grey(0.72), stroke: 'none' })
        b.polygon(`${cx - 52},110 ${cx + 10},110 ${cx + 58},82 ${cx - 4},82`, INK, { fill: grey(0.14), stroke: 'none' })
        b.polygon(`${cx - 52},214 ${cx + 58},214 ${cx + 92},232 ${cx - 18},232`, INK, { fill: grey(0.6), opacity: 0.55, stroke: 'none' })
      } else {
        for (let sIdx = 0; sIdx < 9; sIdx++) {
          const fx = cx - 46 + sIdx * 11.5
          const v = 0.12 + Math.abs(sIdx - 2.4) / 9
          b.rect(fx, 104, 11.5, 110, INK, { fill: grey(v), stroke: 'none' })
        }
        b.ellipse(cx, 104, 46, 13, INK, { fill: grey(0.16) })
        b.path(`M${cx - 46} 214 A46 13 0 0 0 ${cx + 46} 214`, INK, { fill: 'none', sw: 2 })
        b.ellipse(cx + 40, 230, 46, 9, INK, { fill: grey(0.6), opacity: 0.55, stroke: 'none' })
      }
      b.label(x + 8, 244, pw - 16, name, { size: 14, weight: 700 })
    })
    b.label(32, 308, W - 64, 'Each form: light, halftone, core shadow, reflected light, cast shadow', { size: 13, weight: 600 })
    return 356
  }
  if (/arm extended with pencil|sight lines to a mug/.test(s)) {
    figure(b, 170, 340, 220, 'profile')
    b.line(196, 196, 420, 176, INK, { sw: 4 })
    handTool(b, 428, 174, 84, 'pencil')
    scene(b, 520, 170, 130, 150, 'mug cup vessel', '')
    b.line(428, 120, 556, 196, ACCENT, { dash: '6 4', sw: 2 })
    b.line(428, 228, 556, 300, ACCENT, { dash: '6 4', sw: 2 })
    b.label(420, 84, 260, 'Thumb marks the mug’s height on the pencil', { size: 13, anchor: 'start', weight: 600 })
    b.label(420, 356, 260, 'Width = 0.8 × height — record the ratio', { size: 13, anchor: 'start', weight: 600 })
    return 404
  }
  if (/wash test strip|flat, graded, wet-in-wet/.test(s)) {
    const items = ['Flat wash', 'Graded wash', 'Wet-in-wet', 'Dry-brush', 'Glazed']
    items.forEach((name, i) => {
      const pw = (W - 64 - 56) / 5
      const x = 32 + i * (pw + 14)
      b.panel(x, 30, pw, 220)
      if (i === 0) b.rect(x + 14, 56, pw - 28, 140, INK, { fill: 'hsl(210 55% 58%)', stroke: 'none' })
      else if (i === 1) {
        for (let sIdx = 0; sIdx < 10; sIdx++) {
          b.rect(x + 14, 56 + sIdx * 14, pw - 28, 14, INK, { fill: `hsl(210 55% ${78 - sIdx * 5}%)`, stroke: 'none' })
        }
      } else if (i === 2) {
        b.rect(x + 14, 56, pw - 28, 140, INK, { fill: 'hsl(210 45% 76%)', stroke: 'none' })
        b.circle(x + pw / 2 - 12, 104, 26, INK, { fill: 'hsl(340 60% 58%)', opacity: 0.65, stroke: 'none' })
        b.circle(x + pw / 2 + 18, 140, 20, INK, { fill: 'hsl(45 90% 56%)', opacity: 0.65, stroke: 'none' })
        b.circle(x + pw / 2, 168, 16, INK, { fill: 'hsl(160 50% 48%)', opacity: 0.6, stroke: 'none' })
      } else if (i === 3) {
        for (let l = 0; l < 26; l++) {
          const ly = 60 + l * 5.4
          b.line(x + 16 + ((l * 37) % 30), ly, x + pw - 20 - ((l * 53) % 26), ly, ACCENT, { sw: 2.4, opacity: 0.75 })
        }
      } else {
        b.rect(x + 14, 56, pw - 28, 140, INK, { fill: 'hsl(36 80% 62%)', stroke: 'none' })
        b.rect(x + 14, 56, pw - 28, 140, INK, { fill: 'hsl(222 65% 44%)', opacity: 0.55, stroke: 'none' })
        b.rect(x + 14, 56, pw - 28, 46, INK, { fill: 'hsl(222 65% 44%)', opacity: 0.35, stroke: 'none' })
      }
      b.label(x + 4, 204, pw - 8, name, { size: 12.5, weight: 700 })
    })
    return 282
  }
  if (/fold types|pipe, zigzag, tension/.test(s)) {
    const items = ['Pipe folds', 'Zigzag folds', 'Tension folds']
    items.forEach((name, i) => {
      const pw = (W - 64 - 28) / 3
      const x = 32 + i * (pw + 14)
      const cx = x + pw / 2
      b.panel(x, 20, pw, 260)
      b.circle(cx, 66, 10, RED, { fill: 'none', sw: 2.5 })
      b.text(cx, 52, 'support point', { size: 11, cls: 'art-svg-text-dim' })
      if (i === 0) {
        for (let f = -2; f <= 2; f++) {
          b.path(`M${cx + f * 8} 76 C${cx + f * 26} 140 ${cx + f * 30} 190 ${cx + f * 34} 240`, INK, { fill: 'none', sw: 2.2 })
        }
      } else if (i === 1) {
        for (let f = -2; f <= 2; f++) {
          b.polyline(`${cx + f * 10},76 ${cx + f * 30 - 14},130 ${cx + f * 30 + 14},176 ${cx + f * 34 - 10},240`, INK, { sw: 2.2 })
        }
      } else {
        for (let f = -2; f <= 2; f++) {
          b.line(cx, 76, cx + f * 38, 240, INK, { sw: 2.2 })
        }
        b.circle(cx - 76, 240, 8, AMBER, { fill: 'none', sw: 2.5 })
        b.circle(cx + 76, 240, 8, AMBER, { fill: 'none', sw: 2.5 })
        b.text(cx, 264, 'tension points', { size: 11, cls: 'art-svg-text-dim' })
      }
      b.label(x + 8, 246, pw - 16, name, { size: 13.5, weight: 700 })
    })
    return 312
  }
  if (/shelf grid of repeated/.test(s)) {
    for (let r = 0; r < 4; r++) for (let c = 0; c < 8; c++) {
      const x = 66 + c * 76
      const y = 48 + r * 66
      const varied = r === 1 && c === 5
      b.rect(x, y, 58, 50, varied ? RED : DIM, { fill: varied ? 'var(--red-bg)' : 'var(--surface)', sw: varied ? 3 : 1.8, rotate: varied ? 4 : 0 })
      if (!varied) b.line(x + 10, y + 18, x + 48, y + 18, DIM)
    }
    b.label(36, 330, W - 72, 'Repetition with one small difference — the eye goes straight to it', { size: 13, weight: 600 })
    return 378
  }
  if (/thumbnail crops|six thumbnail/.test(s)) {
    for (let i = 0; i < 6; i++) {
      const pw = (W - 64 - 28) / 3
      const x = 32 + (i % 3) * (pw + 14)
      const y = 20 + Math.floor(i / 3) * 196
      b.panel(x, y, pw, 182)
      scene(b, x + 12 + (i % 3) * 10, y + 14, pw - 24 - (i % 2) * 26, 118, 'still life vessel landscape', '')
      const fx = x + pw * (0.3 + (i % 3) * 0.2)
      b.circle(fx, y + 70, 9, RED, { fill: 'none', sw: 2.5 })
      b.circle(fx, y + 70, 2.5, RED)
      if (i === 4) {
        b.line(x + 18, y + 150, x + pw - 18, y + 34, RED, { sw: 2.5 })
        b.label(x + 8, y + 146, pw - 16, 'Rejected — tangent', { size: 12, weight: 700 })
      } else if (i === 5) {
        b.line(x + 18, y + 150, x + pw - 18, y + 34, RED, { sw: 2.5 })
        b.label(x + 8, y + 146, pw - 16, 'Rejected — dead centre', { size: 12, weight: 700 })
      } else {
        b.label(x + 8, y + 146, pw - 16, `Crop ${i + 1} — focal point marked`, { size: 12, weight: 600 })
      }
    }
    return 20 + 2 * 196
  }
  if (/same still life at block-in|block-in, family, halftone/.test(s)) {
    const items = ['Block-in', 'Value families', 'Halftones', 'Finish']
    items.forEach((name, i) => {
      const pw = (W - 64 - 42) / 4
      const x = 32 + i * (pw + 14)
      const cx = x + pw / 2
      b.panel(x, 20, pw, 238)
      const detail = i / 3
      b.rect(x + 18, 178, pw - 36, 8, DIM, { fill: grey(0.4), stroke: 'none' })
      b.path(`M${cx - 30} 178 C${cx - 34} 128 ${cx - 14} 108 ${cx} 108 C${cx + 14} 108 ${cx + 34} 128 ${cx + 30} 178 Z`,
        INK, { fill: grey(0.72 - detail * 0.3), sw: 2 })
      b.circle(cx + 44, 152, 24, INK, { fill: grey(0.3 + detail * 0.2), sw: 2 })
      if (i >= 1) b.ellipse(cx + 44, 188, 34, 7, INK, { fill: grey(0.62), opacity: 0.6, stroke: 'none' })
      if (i >= 2) {
        b.path(`M${cx - 18} 122 C${cx - 24} 146 ${cx - 20} 166 ${cx - 12} 178`, INK, { fill: 'none', sw: 3, opacity: 0.5 })
        b.circle(cx - 12, 128, 6, INK, { fill: grey(0.06), stroke: 'none' })
      }
      if (i === 3) {
        b.path(`M${cx - 52} 178 C${cx - 56} 140 ${cx - 44} 124 ${cx - 34} 118`, TEAL, { fill: 'none', sw: 2.5 })
        b.circle(cx - 36, 112, 9, TEAL, { fill: 'none', sw: 2 })
      }
      b.label(x + 6, 200, pw - 12, name, { size: 13, weight: 700 })
    })
    return 290
  }
  if (/one view as thumbnail|three-value plan, and finished/.test(s)) {
    const items = ['Thumbnail', 'Three-value plan', 'Finished sketch']
    items.forEach((name, i) => {
      const pw = (W - 64 - 28) / 3
      const x = 32 + i * (pw + 14)
      b.panel(x, 20, pw, 240)
      if (i === 1) {
        b.rect(x + 16, 44, pw - 32, 64, INK, { fill: grey(0.14), stroke: 'none' })
        b.polygon(`${x + 16},188 ${x + pw * 0.44},108 ${x + pw * 0.72},188`, INK, { fill: grey(0.5), stroke: 'none' })
        b.rect(x + 16, 188, pw - 32, 34, INK, { fill: grey(0.84), stroke: 'none' })
      } else {
        scene(b, x + 12, 40, pw - 24, 160, 'landscape mountain tree', '')
        if (i === 0) b.rect(x + 12, 40, pw - 24, 160, DIM, { fill: 'none', dash: '5 4' })
      }
      b.label(x + 8, 212, pw - 16, name, { size: 13.5, weight: 700 })
    })
    b.arrow(120, 286, 600, 286, AMBER)
    b.text(360, 308, 'light direction kept through every stage', { size: 12.5, cls: 'art-svg-text-dim' })
    return 340
  }
  if (/four-panel schematic|visible, raking, uv|examination/.test(s)) {
    const items = ['Visible light', 'Raking light', 'UV fluorescence', 'Infrared']
    items.forEach((name, i) => {
      const pw = (W - 64 - 14) / 2
      const x = 32 + (i % 2) * (pw + 14)
      const y = 20 + Math.floor(i / 2) * 216
      b.panel(x, y, pw, 202)
      const bg = [grey(0.3), grey(0.55), '#2a2140', grey(0.68)][i]
      b.rect(x + 26, y + 22, pw - 52, 128, INK, { fill: bg, stroke: 'none' })
      if (i === 0) scene(b, x + 40, y + 32, pw - 80, 108, 'landscape scene', '')
      else if (i === 1) {
        for (let l = 0; l < 9; l++) b.path(`M${x + 40} ${y + 44 + l * 12} q30 -10 60 0 q30 10 60 0 q30 -10 60 0`, INK, { fill: 'none', opacity: 0.65 })
        b.arrow(x + pw - 40, y + 30, x + pw - 110, y + 44, AMBER)
      } else if (i === 2) {
        b.circle(x + pw * 0.36, y + 76, 30, INK, { fill: 'hsl(265 70% 62%)', opacity: 0.85, stroke: 'none' })
        b.rect(x + pw * 0.58, y + 52, 62, 72, INK, { fill: 'hsl(150 60% 52%)', opacity: 0.8, stroke: 'none' })
        b.text(x + pw / 2, y + 140, 'retouching fluoresces differently', { size: 11, cls: 'art-svg-on-dark' })
      } else {
        b.ellipse(x + pw / 2, y + 86, 62, 48, INK, { fill: 'none', sw: 2.5, dash: '7 5' })
        figure(b, x + pw / 2, y + 138, 88)
        b.text(x + pw / 2, y + 140, 'underdrawing revealed', { size: 11, cls: 'art-svg-text-dim' })
      }
      b.label(x + 8, y + 160, pw - 16, name, { size: 13.5, weight: 700 })
    })
    b.label(32, 460, W - 64, 'Simulation of an invented motif — not evidence from a real object', { size: 12.5, cls: 'art-svg-text-dim' })
    return 506
  }
  if (/loss area shown|tratteggio/.test(s)) {
    b.panel(36, 30, 320, 250)
    scene(b, 66, 56, 260, 170, 'landscape scene', '')
    b.rect(196, 116, 54, 44, RED, { fill: 'var(--surface)', dash: '5 4', sw: 2 })
    b.label(44, 238, 304, 'At viewing distance — loss reads as part of the image', { size: 12.5, weight: 600 })
    b.panel(384, 30, 320, 250)
    b.rect(414, 56, 260, 170, INK, { fill: grey(0.34), stroke: 'none' })
    for (let l = 0; l < 16; l++) {
      b.line(430 + l * 15, 216, 446 + l * 15, 66, l % 2 ? ACCENT : AMBER, { sw: 3 })
    }
    b.label(392, 238, 304, 'Magnified — tratteggio strokes stay distinguishable', { size: 12.5, weight: 600 })
    return 312
  }
  if (/geoglyph/.test(s)) {
    b.rect(70, 50, 580, 270, INK, { fill: grey(0.62), stroke: 'none' })
    // Light ground revealed where dark stones were removed: a figure.
    b.path('M330 280 L346 190 L300 150 L322 128 L360 168 L398 128 L420 150 L374 190 L390 280 L366 280 L360 220 L354 280 Z',
      INK, { fill: grey(0.1), stroke: 'none' })
    b.circle(360, 104, 26, INK, { fill: grey(0.1), stroke: 'none' })
    for (let i = 0; i < 42; i++) {
      const px = 92 + ((i * 137) % 536)
      const py = 70 + ((i * 89) % 230)
      b.circle(px, py, 4.5, INK, { fill: grey(0.78), stroke: 'none', opacity: 0.8 })
    }
    b.label(36, 336, W - 72, 'Dark surface stones removed to reveal light ground — the drawing is an absence', { size: 13, weight: 600 })
    return 384
  }
  if (/comparing relief woodcut|relief woodcut and intaglio/.test(s)) {
    return panelGrid(b, ['Relief woodcut — raised surface', 'Intaglio engraving — grooves'], ctx.subject, 2)
  }
  if (/one surface divided|calligraphic, geometric, and vegetal/.test(s)) {
    const bands: [string, string][] = [
      ['Calligraphic band — read up close', 'calligraphy'],
      ['Geometric band — pattern at middle distance', 'geometric'],
      ['Vegetal band — texture from afar', 'vegetal'],
    ]
    bands.forEach(([name, mode], i) => {
      const y = 40 + i * 104
      b.rect(70, y, 580, 88, INK, { fill: 'none', sw: 2.5 })
      if (mode === 'calligraphy') {
        b.add({ t: 'text', x: 360, y: y + 62, text: 'بسم الله', size: 52, anchor: 'middle', cls: 'art-svg-text' })
      } else if (mode === 'geometric') {
        for (let c = 0; c < 8; c++) {
          const cx = 116 + c * 70
          b.polygon(`${cx},${y + 14} ${cx + 28},${y + 44} ${cx},${y + 74} ${cx - 28},${y + 44}`, ACCENT, { fill: 'none', sw: 2 })
          b.circle(cx, y + 44, 9, AMBER, { fill: 'none', sw: 2 })
        }
      } else {
        for (let c = 0; c < 7; c++) {
          const cx = 116 + c * 82
          b.path(`M${cx} ${y + 78} C${cx - 26} ${y + 44} ${cx + 26} ${y + 44} ${cx} ${y + 12}`, TEAL, { fill: 'none', sw: 2.5 })
          b.circle(cx - 16, y + 40, 10, TEAL, { fill: 'none' })
          b.circle(cx + 16, y + 40, 10, TEAL, { fill: 'none' })
        }
      }
      b.label(70, y + 92, 580, name, { size: 12, cls: 'art-svg-text-dim' })
    })
    return 384
  }
  if (/landscape composition annotated/.test(s)) {
    scene(b, 70, 50, 460, 280, 'landscape mountain tree', '')
    b.line(70, 150, 530, 150, RED, { dash: '7 5', sw: 2 })
    b.label(546, 132, 150, 'Horizon', { size: 13, anchor: 'start', weight: 700 })
    figure(b, 210, 316, 62)
    b.label(546, 196, 150, 'Figure scale', { size: 13, anchor: 'start', weight: 700 })
    b.arrow(540, 208, 232, 292, DIM)
    b.label(546, 252, 150, 'Light source', { size: 13, anchor: 'start', weight: 700 })
    b.arrow(540, 264, 470, 96, DIM)
    b.label(70, 344, 580, 'Also ask: who is absent, who paid, and where was it first shown?', { size: 13, weight: 600 })
    return 392
  }
  if (/wall, street, passersby/.test(s)) {
    b.rect(70, 60, 420, 220, INK, { fill: 'none', sw: 3 })
    scene(b, 100, 86, 360, 168, 'poster city street', '')
    b.line(46, 320, 674, 320, INK, { sw: 2.5 })
    figure(b, 540, 320, 120)
    figure(b, 600, 320, 92, 'profile')
    figure(b, 648, 320, 64, 'profile')
    b.text(594, 344, 'passersby at three distances', { size: 12, cls: 'art-svg-text-dim' })
    figure(b, 150, 320, 96, 'arms-up')
    b.text(150, 344, 'maintenance crew', { size: 12, cls: 'art-svg-text-dim' })
    b.label(70, 364, 580, 'Who may remove it? The removal authority is part of the work’s life', { size: 13, weight: 600 })
    return 412
  }
  if (/everyday aesthetic attention/.test(s)) {
    const items = ['Street', 'Meal', 'Room', 'Weather']
    const pw = (W - 64 - 42) / 4
    items.forEach((name, i) => {
      const x = 32 + i * (pw + 14)
      b.panel(x, 30, pw, 190)
      scene(b, x + 10, 48, pw - 20, 118, name === 'Meal' ? 'bowl vessel food' : name === 'Weather' ? 'sun light rain' : name === 'Room' ? 'chair table interior' : 'city street', '')
      b.label(x + 6, 178, pw - 12, name, { size: 13, weight: 700 })
    })
    b.panel(180, 246, 360, 130)
    scene(b, 230, 262, 260, 84, 'landscape scene', '')
    b.label(188, 352, 344, 'Beside the gallery frame — same attention, no frame', { size: 12.5, weight: 600 })
    return 404
  }
  // Generic: drawn scene per labelled panel.
  let items = cleanLabels(ctx.labels, 6)
  if (items.length < 2) items = [cap(ctx.subject)]
  return panelGrid(b, items, ctx.subject)
}

const drawProcessSequence: Renderer = (b, ctx) => {
  const steps = ctx.labels
  const n = steps.length
  const cols = n <= 4 ? 2 : 3
  const rows = Math.ceil(n / cols)
  const gap = 14
  const pw = (W - 32 - gap * (cols - 1)) / cols
  const sceneH = 118
  let y = 16
  steps.forEach((step, i) => {
    const col = i % cols
    const row = Math.floor(i / cols)
    if (col === 0 && row > 0) {
      // Row height was fixed by the tallest label in the row; recompute below.
    }
    const x = 16 + col * (pw + gap)
    const rowSteps = steps.slice(row * cols, row * cols + cols)
    const rowLabelH = Math.max(...rowSteps.map((st) => wrapText(st, pw - 20, 12).length * 15))
    const rowY = 16 + Array.from({ length: row }, (_, r) => {
      const rs = steps.slice(r * cols, r * cols + cols)
      return sceneH + Math.max(...rs.map((st) => wrapText(st, pw - 20, 12).length * 15)) + 44
    }).reduce((a, c) => a + c, 0)
    const ph = sceneH + rowLabelH + 30
    y = rowY + ph
    b.panel(x, rowY, pw, ph)
    b.badge(x + 20, rowY + 20, i + 1)
    // Material state: surface + evolving work + hand/tool.
    const sx = x + 14
    const sy = rowY + 14
    const sw = pw - 28
    const progress = n > 1 ? i / (n - 1) : 1
    const t = step.toLowerCase()
    // Table line.
    b.line(sx + 6, sy + sceneH - 12, sx + sw - 6, sy + sceneH - 12, DIM, { sw: 2 })
    if (/clay|coil|pinch|slab|wheel|center|centering|trim|vessel|cylinder|mold|mould|cast|plaster/.test(t)) {
      const formH = 26 + progress * 52
      b.path(
        `M${sx + sw / 2 - 34} ${sy + sceneH - 12} C${sx + sw / 2 - 38} ${sy + sceneH - 12 - formH * 0.7} ${sx + sw / 2 - 16} ${sy + sceneH - 12 - formH} ${sx + sw / 2} ${sy + sceneH - 12 - formH} C${sx + sw / 2 + 16} ${sy + sceneH - 12 - formH} ${sx + sw / 2 + 38} ${sy + sceneH - 12 - formH * 0.7} ${sx + sw / 2 + 34} ${sy + sceneH - 12}`,
        INK, { fill: 'none', sw: 2.5 },
      )
      for (let ring = 1; ring < 4; ring++) {
        const ry = sy + sceneH - 12 - (formH / 4) * ring
        b.path(`M${sx + sw / 2 - 32 + ring * 3} ${ry} Q${sx + sw / 2} ${ry + 8} ${sx + sw / 2 + 32 - ring * 3} ${ry}`, DIM, { fill: 'none', opacity: 0.7 })
      }
    } else if (/block|carv|cut|gouge|linocut|woodcut|relief|print|ink|brayer|proof|register|burnish|plate|incise|needle|screen|stencil|squeegee|monotype|collagraph|spoon/.test(t)) {
      b.rect(sx + sw / 2 - 52, sy + sceneH - 44, 104, 32, INK, { fill: 'none', sw: 2.5 })
      for (let l = 0; l < 5; l++) {
        b.line(sx + sw / 2 - 40 + l * 20, sy + sceneH - 44, sx + sw / 2 - 28 + l * 20, sy + sceneH - 12, progress > l / 5 ? ACCENT : DIM, { sw: 2 })
      }
      if (/paper|proof|print|burnish|register/.test(t)) {
        b.rect(sx + sw / 2 - 58, sy + sceneH - 74, 116, 26, TEAL, { fill: 'none', sw: 2, dash: '5 4' })
      }
    } else if (/loom|warp|weft|weave|stitch|fiber|fibre|tapestry|draft/.test(t)) {
      for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) {
        const done = (r * 7 + c) / 35 <= progress + 0.15
        b.rect(sx + 26 + c * ((sw - 52) / 7), sy + 18 + r * 15, (sw - 52) / 7 - 2, 13,
          done ? ((r + c) % 2 ? ACCENT : AMBER) : DIM, { fill: done ? 'var(--surface2)' : 'none', opacity: done ? 1 : 0.5 })
      }
    } else if (/wire|armature|foil|assembl|join|balance|load|found material/.test(t)) {
      b.path(`M${sx + sw / 2} ${sy + sceneH - 12} C${sx + sw / 2 - 30} ${sy + 60} ${sx + sw / 2 + 26} ${sy + 44} ${sx + sw / 2 + 6} ${sy + 18}`, INK, { fill: 'none', sw: 3 })
      b.ellipse(sx + sw / 2 - 12, sy + 58, 30 + progress * 14, 22 + progress * 10, DIM, { fill: 'none', dash: '5 4' })
      b.rect(sx + sw / 2 - 46, sy + sceneH - 18, 92, 7, INK, { fill: 'none' })
    } else {
      // Paper / canvas surface: an object drawing taking shape.
      b.rect(sx + sw / 2 - 54, sy + 12, 108, sceneH - 30, INK, { fill: 'var(--surface)', sw: 2 })
      const ox = sx + sw / 2 - 20
      const oy = sy + sceneH - 24
      if (/negative space/.test(t)) {
        b.rect(sx + sw / 2 - 54, sy + 12, 108, sceneH - 30, INK, { fill: grey(0.72), stroke: 'none' })
        b.path(`M${ox - 22} ${oy} C${ox - 26} ${oy - 44} ${ox - 10} ${oy - 58} ${ox} ${oy - 58} C${ox + 10} ${oy - 58} ${ox + 26} ${oy - 44} ${ox + 22} ${oy} Z`,
          INK, { fill: 'var(--surface)', stroke: 'none' })
      } else if (/memory|symbol/.test(t)) {
        b.circle(ox, oy - 44, 17, INK, { fill: 'none', sw: 2.5 })
        b.rect(ox - 20, oy - 27, 40, 27, INK, { fill: 'none', sw: 2.5 })
      } else if (/compare|versions|critique|score|choose|thumbnail/.test(t)) {
        for (const dx of [-30, 30]) {
          b.rect(ox + dx - 24, sy + 24, 48, 62, DIM, { fill: 'none' })
          b.path(`M${ox + dx - 13} ${sy + 78} C${ox + dx - 15} ${sy + 50} ${ox + dx - 5} ${sy + 42} ${ox + dx} ${sy + 42} C${ox + dx + 5} ${sy + 42} ${ox + dx + 15} ${sy + 50} ${ox + dx + 13} ${sy + 78} Z`,
            INK, { fill: 'none', sw: 2 })
        }
      } else {
        // Contour of a vessel, more complete and modelled as steps progress.
        b.path(`M${ox - 24} ${oy} C${ox - 30} ${oy - 38} ${ox - 12} ${oy - 54} ${ox} ${oy - 54} C${ox + 12} ${oy - 54} ${ox + 30} ${oy - 38} ${ox + 24} ${oy}`,
          INK, { fill: 'none', sw: 2.5 })
        b.ellipse(ox, oy - 54, 13, 4.5, INK, { fill: 'none', sw: 2 })
        if (progress > 0.34) {
          b.path(`M${ox - 16} ${oy - 6} C${ox - 20} ${oy - 32} ${ox - 8} ${oy - 46} ${ox - 2} ${oy - 50}`, DIM, { fill: 'none', sw: 3, opacity: 0.6 })
          b.ellipse(ox + 30, oy + 2, 24, 5, INK, { fill: grey(0.55), opacity: 0.55, stroke: 'none' })
        }
        if (progress > 0.67) {
          b.circle(ox - 9, oy - 42, 5, INK, { fill: grey(0.08), stroke: 'none' })
          b.path(`M${ox + 14} ${oy - 48} C${ox + 22} ${oy - 34} ${ox + 22} ${oy - 16} ${ox + 16} ${oy - 4}`, INK, { fill: 'none', sw: 3, opacity: 0.45 })
        }
      }
      if (/value|wash|paint|color|colour|glaze|underpainting|mass/.test(t)) {
        b.rect(sx + sw / 2 - 54, sy + 12, 108 * progress, sceneH - 30, INK,
          { fill: `hsl(${210 - progress * 160} 55% 56%)`, opacity: 0.32, stroke: 'none' })
      }
    }
    // Hand + tool at the working point, angle from the step.
    const tool = /brush|wash|paint|glaze/.test(t) ? 'brush'
      : /needle|incise|drypoint/.test(t) ? 'needle'
        : /cut|knife|carv|gouge|blade/.test(t) ? 'knife'
          : /brayer|ink.*roll|roll/.test(t) ? 'brayer'
            : /squeegee|screen/.test(t) ? 'squeegee'
              : /spoon|burnish/.test(t) ? 'spoon'
                : 'pencil'
    const angle = /blind|gesture|fast|warm/.test(t) ? 32 : /measure|check|compare|photograph|record|write|read|choose|score|critique/.test(t) ? 64 : 48
    handTool(b, sx + sw / 2 + 30, sy + sceneH - 34, angle, tool)
    b.label(x + 10, rowY + sceneH + 16, pw - 20, step, { size: 12, weight: 500 })
    if (i < n - 1 && col < cols - 1) {
      b.arrow(x + pw + 2, rowY + sceneH / 2, x + pw + gap - 2, rowY + sceneH / 2, DIM)
    }
  })
  return y + 30
}

const RENDERERS: Partial<Record<DiagramKind, Renderer>> = {
  worksheet: drawWorksheet,
  'eye-path': drawEyePath,
  'mark-panels': drawMarkPanels,
  'shape-form': drawShapeForm,
  'figure-ground': drawFigureGround,
  'value-scale': drawValueScale,
  'color-solid': drawColorSolid,
  'color-mixing': drawColorMixing,
  'color-interaction': drawColorInteraction,
  'swatch-bars': drawSwatchBars,
  symmetry: drawSymmetry,
  balance: drawBalance,
  armature: drawArmature,
  'space-systems': drawSpaceSystems,
  handscroll: drawHandscroll,
  gaze: drawGaze,
  poses: drawPoses,
  staircase: drawStaircase,
  'frame-strip': drawFrameStrip,
  matrix: drawMatrix,
  flow: drawFlow,
  layers: drawLayers,
  timeline: drawTimeline,
  map: drawMap,
  plan: drawPlan,
  section: drawSection,
  'house-four': drawHouseFour,
  'proportion-figure': drawProportionFigure,
  'head-construction': drawHeadConstruction,
  rings: drawRings,
  venn: drawVenn,
  'shot-scale': drawShotScale,
  'camera-plan': drawCameraPlan,
  'letter-anatomy': drawLetterAnatomy,
  'type-setting': drawTypeSetting,
  poster: drawPoster,
  exploded: drawExploded,
  weave: drawWeave,
  'process-sequence': drawProcessSequence,
  'panel-scenes': drawPanelScenes,
  chart: drawChart,
  spectrum: drawSpectrum,
  funnel: drawFunnel,
  ladder: drawLadder,
  argument: drawArgument,
  'object-labels': drawObjectLabels,
  condition: drawCondition,
  gallery: drawGallery,
  girih: drawGirih,
  transit: drawTransit,
  'phone-ui': drawPhoneUi,
  zones: drawZones,
}

export function buildDiagram(spec: string): BuiltDiagram {
  const classification = classifyDiagram(spec)
  const alt = diagramAlt(classification)
  if (!classification.drawn) {
    return {
      kind: classification.kind,
      drawn: false,
      width: W,
      height: 0,
      prims: [],
      labels: classification.labels,
      subject: classification.subject,
      alt,
    }
  }
  const renderer = RENDERERS[classification.kind] ?? drawPanelScenes
  const b = new B()
  const height = renderer(b, {
    labels: classification.labels,
    subject: classification.subject,
    spec,
  })
  return {
    kind: classification.kind,
    drawn: true,
    width: W,
    height: Math.ceil(height),
    prims: b.prims,
    labels: classification.labels,
    subject: classification.subject,
    alt,
  }
}

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Standalone SVG (samples, gate fixtures) with theme variables inlined. */
export function diagramSvg(spec: string): string {
  const built = buildDiagram(spec)
  const style = `
    .art-svg-ink{stroke:#16283d;stroke-width:1.8}
    .art-svg-accent{stroke:#12355b;stroke-width:1.8}
    .art-svg-dim{stroke:#5b6b7f;stroke-width:1.4}
    .art-svg-amber{stroke:#b45309;stroke-width:1.8}
    .art-svg-teal{stroke:#0f766e;stroke-width:1.8}
    .art-svg-red{stroke:#b91c1c;stroke-width:1.8}
    .art-svg-fill{fill:#fffdf7;stroke:none}
    .art-svg-soft{fill:#eef2f7;stroke:none}
    .art-svg-text{fill:#16283d;font-family:system-ui,sans-serif}
    .art-svg-text-dim{fill:#5b6b7f;font-family:system-ui,sans-serif}
    .art-svg-on-accent{fill:#fff;font-family:system-ui,sans-serif}
    .art-svg-on-dark{fill:#fff;font-family:system-ui,sans-serif}
  `
  const primSvg = (p: Prim): string => {
    const attrs: string[] = []
    if (p.cls) attrs.push(`class="${p.cls}"`)
    if (p.fill) attrs.push(`fill="${esc(p.fill.replace('var(--surface)', '#fffdf7').replace('var(--surface2)', '#eef2f7').replace('var(--accent)', '#12355b').replace('var(--text)', '#16283d').replace('var(--amber-bg)', '#fef3c7').replace('var(--teal-bg)', '#ccfbf1').replace('var(--red-bg)', '#fee2e2'))}"`)
    if (p.stroke) attrs.push(`stroke="${esc(p.stroke)}"`)
    if (p.sw) attrs.push(`stroke-width="${p.sw}"`)
    if (p.dash) attrs.push(`stroke-dasharray="${p.dash}"`)
    if (p.opacity !== undefined) attrs.push(`opacity="${p.opacity}"`)
    if (p.rotate) {
      const cx = p.cx ?? (p.x ?? 0) + (p.w ?? 0) / 2
      const cy = p.cy ?? (p.y ?? 0) + (p.h ?? 0) / 2
      attrs.push(`transform="rotate(${p.rotate} ${cx} ${cy})"`)
    }
    if (!p.fill && p.t !== 'text' && !(p.cls ?? '').includes('art-svg-fill') && !(p.cls ?? '').includes('art-svg-soft')) attrs.push('fill="none"')
    const a = attrs.join(' ')
    switch (p.t) {
      case 'rect': return `<rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" ${p.round ? `rx="${p.round}"` : ''} ${a}/>`
      case 'circle': return `<circle cx="${p.cx}" cy="${p.cy}" r="${p.r}" ${a}/>`
      case 'ellipse': return `<ellipse cx="${p.cx}" cy="${p.cy}" rx="${p.rx}" ry="${p.ry}" ${a}/>`
      case 'line': return `<line x1="${p.x1}" y1="${p.y1}" x2="${p.x2}" y2="${p.y2}" ${a}/>`
      case 'path': return `<path d="${esc(p.d ?? '')}" ${a}/>`
      case 'polygon': return `<polygon points="${esc(p.points ?? '')}" ${a}/>`
      case 'polyline': return `<polyline points="${esc(p.points ?? '')}" ${a}/>`
      case 'text': return `<text x="${p.x}" y="${p.y}" font-size="${p.size ?? 13}" text-anchor="${p.anchor ?? 'middle'}" ${p.weight ? `font-weight="${p.weight}"` : ''} ${a}>${esc(p.text ?? '')}</text>`
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${built.width} ${built.height}" width="${built.width}" height="${built.height}" role="img" aria-label="${esc(built.alt)}"><style>${style}</style><rect width="100%" height="100%" fill="#fffdf7"/>${built.prims.map(primSvg).join('')}</svg>`
}
