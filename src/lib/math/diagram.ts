import type { MathDiagramData, MathDiagramKind, MathTreeNode } from './types'

/**
 * Diagram data validation + plot-function evaluation. Diagrams are
 * computed from data in code (never hand-typed SVG): plot samples
 * `fn`/`points`, geometry draws named points/segments, tree lays
 * out root/children, table renders headers/rows, flow lays out
 * nodes/edges. validateDiagramData is the gate: any shape outside
 * these contracts is an error, so a new shape fails tests instead
 * of silently rendering nothing.
 */

export const MATH_DIAGRAM_KINDS: MathDiagramKind[] = [
  'plot',
  'geometry',
  'tree',
  'table',
  'flow',
]

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v)
}

function isFiniteNumber(v: unknown): v is number {
  return typeof v === 'number' && Number.isFinite(v)
}

function isPoint(v: unknown): v is [number, number] {
  return Array.isArray(v) && v.length === 2 && v.every(isFiniteNumber)
}

function extraKeys(
  data: Record<string, unknown>,
  allowed: string[],
): string[] {
  return Object.keys(data).filter((k) => !allowed.includes(k))
}

function validateTreeNode(node: unknown, path: string): string[] {
  if (typeof node === 'string') {
    return node.trim() ? [] : [`${path}: empty tree label`]
  }
  if (!isRecord(node)) return [`${path}: tree node must be string or object`]
  const errors: string[] = []
  const extra = extraKeys(node, ['root', 'label', 'children'])
  if (extra.length) errors.push(`${path}: unknown tree keys ${extra.join(',')}`)
  const label = node.root ?? node.label
  if (typeof label !== 'string' || !label.trim()) {
    errors.push(`${path}: tree node needs a root or label string`)
  }
  if (node.children !== undefined) {
    if (!Array.isArray(node.children)) {
      errors.push(`${path}: children must be an array`)
    } else {
      node.children.forEach((child, i) => {
        errors.push(...validateTreeNode(child, `${path}.children[${i}]`))
      })
    }
  }
  return errors
}

/** Errors for one diagram block's data; empty = renderable. */
export function validateDiagramData(
  kind: string,
  data: unknown,
): string[] {
  if (!(MATH_DIAGRAM_KINDS as string[]).includes(kind)) {
    return [`unknown diagram kind "${kind}"`]
  }
  if (!isRecord(data)) return [`${kind} diagram data must be an object`]
  const errors: string[] = []
  switch (kind as MathDiagramKind) {
    case 'plot': {
      const extra = extraKeys(data, ['fn', 'points', 'xMin', 'xMax', 'annotations'])
      if (extra.length) errors.push(`plot: unknown keys ${extra.join(',')}`)
      if (data.fn === undefined && data.points === undefined) {
        errors.push('plot: needs fn and/or points')
      }
      if (data.fn !== undefined) {
        if (typeof data.fn !== 'string' || !data.fn.trim()) {
          errors.push('plot: fn must be a non-empty string')
        } else {
          try {
            compilePlotFn(data.fn)
          } catch (e) {
            errors.push(
              `plot: fn "${data.fn}" does not parse: ${e instanceof Error ? e.message : e}`,
            )
          }
        }
      }
      if (data.points !== undefined) {
        if (!Array.isArray(data.points) || data.points.length === 0) {
          errors.push('plot: points must be a non-empty array')
        } else if (!data.points.every(isPoint)) {
          errors.push('plot: every point must be [number, number]')
        }
      }
      for (const key of ['xMin', 'xMax'] as const) {
        if (data[key] !== undefined && !isFiniteNumber(data[key])) {
          errors.push(`plot: ${key} must be a finite number`)
        }
      }
      if (
        isFiniteNumber(data.xMin) &&
        isFiniteNumber(data.xMax) &&
        data.xMin >= data.xMax
      ) {
        errors.push('plot: xMin must be < xMax')
      }
      if (data.annotations !== undefined) {
        if (!Array.isArray(data.annotations)) {
          errors.push('plot: annotations must be an array')
        } else {
          data.annotations.forEach((annotation, i) => {
            if (!isRecord(annotation)) {
              errors.push(`plot: annotations[${i}] must be an object`)
              return
            }
            const extraAnnotation = extraKeys(annotation, [
              'type',
              'x',
              'y',
              'label',
            ])
            if (extraAnnotation.length) {
              errors.push(
                `plot: annotations[${i}] unknown keys ${extraAnnotation.join(',')}`,
              )
            }
            if (annotation.type !== 'open-circle') {
              errors.push(
                `plot: annotations[${i}] type must be "open-circle"`,
              )
            }
            if (!isFiniteNumber(annotation.x) || !isFiniteNumber(annotation.y)) {
              errors.push(`plot: annotations[${i}] needs finite x and y`)
            }
            if (
              annotation.label !== undefined &&
              typeof annotation.label !== 'string'
            ) {
              errors.push(`plot: annotations[${i}] label must be a string`)
            }
          })
        }
      }
      break
    }
    case 'geometry': {
      const extra = extraKeys(data, ['points', 'segments'])
      if (extra.length) errors.push(`geometry: unknown keys ${extra.join(',')}`)
      if (!isRecord(data.points) || Object.keys(data.points).length === 0) {
        errors.push('geometry: points must be a non-empty object')
        break
      }
      for (const [name, point] of Object.entries(data.points)) {
        if (!isPoint(point)) {
          errors.push(`geometry: point ${name} must be [number, number]`)
        }
      }
      if (!Array.isArray(data.segments)) {
        errors.push('geometry: segments must be an array')
      } else {
        data.segments.forEach((segment, i) => {
          if (
            !Array.isArray(segment) ||
            segment.length !== 2 ||
            segment.some(
              (name) =>
                typeof name !== 'string' ||
                !(name in (data.points as Record<string, unknown>)),
            )
          ) {
            errors.push(
              `geometry: segment[${i}] must name two points in points`,
            )
          }
        })
      }
      break
    }
    case 'tree': {
      errors.push(...validateTreeNode(data, 'tree'))
      break
    }
    case 'table': {
      const extra = extraKeys(data, ['headers', 'rows'])
      if (extra.length) errors.push(`table: unknown keys ${extra.join(',')}`)
      if (
        !Array.isArray(data.headers) ||
        data.headers.length === 0 ||
        data.headers.some((h) => typeof h !== 'string')
      ) {
        errors.push('table: headers must be a non-empty string array')
        break
      }
      const headers = data.headers as string[]
      if (!Array.isArray(data.rows) || data.rows.length === 0) {
        errors.push('table: rows must be a non-empty array')
      } else {
        data.rows.forEach((row, i) => {
          if (!Array.isArray(row) || row.length !== headers.length) {
            errors.push(
              `table: row[${i}] must have ${headers.length} cells`,
            )
          } else if (
            row.some((c) => typeof c !== 'string' && !isFiniteNumber(c))
          ) {
            errors.push(`table: row[${i}] cells must be string or number`)
          }
        })
      }
      break
    }
    case 'flow': {
      const extra = extraKeys(data, ['nodes', 'edges'])
      if (extra.length) errors.push(`flow: unknown keys ${extra.join(',')}`)
      if (
        !Array.isArray(data.nodes) ||
        data.nodes.length === 0 ||
        data.nodes.some((n) => typeof n !== 'string' || !n.trim())
      ) {
        errors.push('flow: nodes must be a non-empty string array')
        break
      }
      const nodes = data.nodes as string[]
      if (!Array.isArray(data.edges)) {
        errors.push('flow: edges must be an array')
      } else {
        data.edges.forEach((edge, i) => {
          if (!Array.isArray(edge) || edge.length < 2 || edge.length > 3) {
            errors.push(`flow: edge[${i}] must be [from, to, label?]`)
            return
          }
          for (const end of [edge[0], edge[1]]) {
            const ok =
              (typeof end === 'string' && nodes.includes(end)) ||
              (isFiniteNumber(end) &&
                Number.isInteger(end) &&
                end >= 0 &&
                end < nodes.length)
            if (!ok) errors.push(`flow: edge[${i}] endpoint ${String(end)} is not a node`)
          }
          if (edge.length === 3 && !isFiniteNumber(edge[2])) {
            errors.push(`flow: edge[${i}] label must be a number`)
          }
        })
      }
      break
    }
  }
  return errors
}

/** Narrow validated data to the typed union (throws if invalid). */
export function parseDiagramData(
  kind: MathDiagramKind,
  data: unknown,
): MathDiagramData {
  const errors = validateDiagramData(kind, data)
  if (errors.length) {
    throw new Error(`invalid ${kind} diagram: ${errors.join('; ')}`)
  }
  return { ...(data as Record<string, unknown>), kind } as MathDiagramData
}

export function treeNodeLabel(node: MathTreeNode | string): string {
  return typeof node === 'string' ? node : (node.root ?? node.label ?? '')
}

export function treeNodeChildren(
  node: MathTreeNode | string,
): Array<MathTreeNode | string> {
  return typeof node === 'string' ? [] : (node.children ?? [])
}

/**
 * Safe plot-function compiler: arithmetic over x with + - * / ^,
 * parentheses, pi/e, and exp/log/ln/sqrt/sin/cos/tan/abs. No eval,
 * no property access — anything else is a parse error (gate).
 */
const PLOT_FUNCTIONS: Record<string, (v: number) => number> = {
  exp: Math.exp,
  log: Math.log10,
  ln: Math.log,
  sqrt: Math.sqrt,
  sin: Math.sin,
  cos: Math.cos,
  tan: Math.tan,
  abs: Math.abs,
}

export function compilePlotFn(source: string): (x: number) => number {
  let pos = 0
  const peek = () => source[pos]
  const skipSpace = () => {
    while (source[pos] === ' ') pos++
  }
  function parseExpr(): (x: number) => number {
    let left = parseTerm()
    for (;;) {
      skipSpace()
      const op = peek()
      if (op !== '+' && op !== '-') return left
      pos++
      const right = parseTerm()
      const l = left
      left = op === '+' ? (x) => l(x) + right(x) : (x) => l(x) - right(x)
    }
  }
  function parseTerm(): (x: number) => number {
    let left = parseFactor()
    for (;;) {
      skipSpace()
      const op = peek()
      if (op !== '*' && op !== '/') return left
      pos++
      const right = parseFactor()
      const l = left
      left = op === '*' ? (x) => l(x) * right(x) : (x) => l(x) / right(x)
    }
  }
  function parseFactor(): (x: number) => number {
    const base = parseUnary()
    skipSpace()
    if (peek() !== '^') return base
    pos++
    const exponent = parseFactor() // right-associative
    return (x) => Math.pow(base(x), exponent(x))
  }
  function parseUnary(): (x: number) => number {
    skipSpace()
    if (peek() === '-') {
      pos++
      const inner = parseUnary()
      return (x) => -inner(x)
    }
    if (peek() === '+') {
      pos++
      return parseUnary()
    }
    return parseAtom()
  }
  function parseAtom(): (x: number) => number {
    skipSpace()
    const ch = peek()
    if (ch === '(') {
      pos++
      const inner = parseExpr()
      skipSpace()
      if (peek() !== ')') throw new Error(`expected ) at ${pos}`)
      pos++
      return inner
    }
    if (ch !== undefined && /[0-9.]/.test(ch)) {
      const match = /^\d*\.?\d+(?:[eE][+-]?\d+)?/.exec(source.slice(pos))
      if (!match) throw new Error(`bad number at ${pos}`)
      pos += match[0].length
      const value = Number(match[0])
      return () => value
    }
    if (ch !== undefined && /[a-zA-Z]/.test(ch)) {
      const match = /^[a-zA-Z]+/.exec(source.slice(pos))!
      const name = match[0]
      pos += name.length
      if (name === 'x') return (x) => x
      if (name === 'pi') return () => Math.PI
      if (name === 'e') return () => Math.E
      const fn = PLOT_FUNCTIONS[name]
      if (!fn) throw new Error(`unknown identifier "${name}"`)
      skipSpace()
      if (peek() !== '(') throw new Error(`expected ( after ${name}`)
      pos++
      const arg = parseExpr()
      skipSpace()
      if (peek() !== ')') throw new Error(`expected ) at ${pos}`)
      pos++
      return (x) => fn(arg(x))
    }
    throw new Error(`unexpected character "${ch ?? 'end'}" at ${pos}`)
  }
  const fn = parseExpr()
  skipSpace()
  if (pos !== source.length) {
    throw new Error(`trailing input at ${pos}: "${source.slice(pos)}"`)
  }
  return fn
}

/**
 * Axis tick label for a value on a grid with the given step.
 * Decimals derive from the step so small-scale axes keep their
 * digits, and a value that rounds to zero at that precision
 * labels as "0" — never a floating-point artifact like 2.2e-15
 * or "-0".
 */
export function formatTick(value: number, step: number): string {
  if (!Number.isFinite(value)) return ''
  const magnitude = Math.abs(step)
  const decimals =
    magnitude > 0
      ? Math.max(0, Math.min(6, Math.ceil(-Math.log10(magnitude)) + 2))
      : 2
  const rounded = Number(value.toFixed(decimals))
  if (rounded === 0) return '0'
  if (Math.abs(rounded) >= 10000) return rounded.toPrecision(3)
  return String(rounded)
}
