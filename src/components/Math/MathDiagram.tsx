import {
  compilePlotFn,
  formatTick,
  parseDiagramData,
  treeNodeChildren,
  treeNodeLabel,
} from '@/lib/math/diagram'
import { renderMathText } from '@/lib/math/render-math'
import type { MathBlock, MathTreeNode } from '@/lib/math/types'

/**
 * Diagrams computed from data in code: plot samples fn/points,
 * geometry draws named points/segments, tree/flow lay out nodes
 * and edges as SVG, table renders a real table. No chart library.
 * Unknown shapes throw here and fail the gate in gates.ts first.
 */

type DiagramBlock = Extract<MathBlock, { type: 'diagram' }>

const W = 720
const H = 420
// Asymmetric plot padding: room on the left for y tick labels at
// the larger phone-legible label size, below for x tick labels.
const PAD_L = 72
const PAD_R = 24
const PAD_T = 24
const PAD_B = 48
const PAD = 44

function PlotSvg({
  data,
}: {
  data: Extract<ReturnType<typeof parseDiagramData>, { kind: 'plot' }>
}) {
  const points = data.points ?? []
  const xMin =
    data.xMin ??
    (points.length ? Math.min(...points.map((p) => p[0])) : -5)
  const xMax =
    data.xMax ??
    (points.length ? Math.max(...points.map((p) => p[0])) : 5)
  const samples: Array<[number, number]> = []
  if (data.fn) {
    const fn = compilePlotFn(data.fn)
    const n = 320
    for (let i = 0; i <= n; i++) {
      const x = xMin + ((xMax - xMin) * i) / n
      samples.push([x, fn(x)])
    }
  }
  const finiteYs = [...samples, ...points]
    .map((p) => p[1])
    .filter(Number.isFinite)
    .sort((a, b) => a - b)
  // Robust y-range so asymptotes do not flatten the curve.
  const lo = finiteYs[Math.floor(finiteYs.length * 0.02)] ?? -1
  const hi = finiteYs[Math.ceil(finiteYs.length * 0.98) - 1] ?? 1
  let yMin = Math.min(lo, ...points.map((p) => p[1]))
  let yMax = Math.max(hi, ...points.map((p) => p[1]))
  if (yMin > 0) yMin = Math.min(0, yMin)
  if (yMax < 0) yMax = Math.max(0, yMax)
  if (yMax - yMin < 1e-9) {
    yMin -= 1
    yMax += 1
  }
  const yPad = (yMax - yMin) * 0.08
  yMin -= yPad
  yMax += yPad
  const sx = (x: number) => PAD_L + ((x - xMin) / (xMax - xMin)) * (W - PAD_L - PAD_R)
  const sy = (y: number) => H - PAD_B - ((y - yMin) / (yMax - yMin)) * (H - PAD_T - PAD_B)
  // Break the polyline at non-finite samples and asymptote jumps.
  const paths: string[] = []
  let current: string[] = []
  let prevY: number | null = null
  for (const [x, y] of samples) {
    const jump =
      prevY !== null && Math.abs(y - prevY) > (yMax - yMin) * 1.5
    if (!Number.isFinite(y) || y < yMin - (yMax - yMin) || y > yMax + (yMax - yMin) || jump) {
      if (current.length > 1) paths.push(current.join(' '))
      current = []
      prevY = null
      if (!Number.isFinite(y)) continue
    }
    current.push(`${current.length ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(Math.max(yMin, Math.min(yMax, y))).toFixed(1)}`)
    prevY = y
  }
  if (current.length > 1) paths.push(current.join(' '))
  const ticks = [0, 0.25, 0.5, 0.75, 1]
  const xStep = (xMax - xMin) / (ticks.length - 1)
  const yStep = (yMax - yMin) / (ticks.length - 1)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" className="math-svg">
      {ticks.map((t) => {
        const x = xMin + (xMax - xMin) * t
        const y = yMin + (yMax - yMin) * t
        return (
          <g key={t}>
            <line x1={sx(x)} y1={PAD_T} x2={sx(x)} y2={H - PAD_B} className="math-svg-grid" />
            <line x1={PAD_L} y1={sy(y)} x2={W - PAD_R} y2={sy(y)} className="math-svg-grid" />
            <text x={sx(x)} y={H - PAD_B + 24} textAnchor="middle" className="math-svg-label">
              {formatTick(x, xStep)}
            </text>
            <text x={PAD_L - 8} y={sy(y) + 5} textAnchor="end" className="math-svg-label">
              {formatTick(y, yStep)}
            </text>
          </g>
        )
      })}
      {xMin < 0 && xMax > 0 ? (
        <line x1={sx(0)} y1={PAD_T} x2={sx(0)} y2={H - PAD_B} className="math-axis" />
      ) : null}
      {yMin < 0 && yMax > 0 ? (
        <line x1={PAD_L} y1={sy(0)} x2={W - PAD_R} y2={sy(0)} className="math-axis" />
      ) : null}
      {paths.map((d, i) => (
        <path key={i} d={d} className="math-curve" fill="none" />
      ))}
      {points.map(([x, y], i) => (
        <circle key={i} cx={sx(x)} cy={sy(y)} r={4.5} className="math-point" />
      ))}
      {(data.annotations ?? []).map((annotation, i) => (
        <g key={`annotation-${i}`} className="math-annotation">
          <circle
            cx={sx(annotation.x)}
            cy={sy(annotation.y)}
            r={7}
            className="math-open-circle"
          />
          {annotation.label ? (
            <text
              x={sx(annotation.x) + 12}
              y={sy(annotation.y) - 10}
              className="math-svg-label"
            >
              {annotation.label}
            </text>
          ) : null}
        </g>
      ))}
    </svg>
  )
}

function GeometrySvg({
  data,
}: {
  data: Extract<ReturnType<typeof parseDiagramData>, { kind: 'geometry' }>
}) {
  const entries = Object.entries(data.points)
  const xs = entries.map(([, p]) => p[0])
  const ys = entries.map(([, p]) => p[1])
  let xMin = Math.min(...xs)
  let xMax = Math.max(...xs)
  let yMin = Math.min(...ys)
  let yMax = Math.max(...ys)
  if (xMax - xMin < 1e-9) { xMin -= 1; xMax += 1 }
  if (yMax - yMin < 1e-9) { yMin -= 1; yMax += 1 }
  const scale = Math.min(
    (W - 2 * PAD) / (xMax - xMin),
    (H - 2 * PAD) / (yMax - yMin),
  )
  const ox = (W - (xMax - xMin) * scale) / 2
  const oy = (H - (yMax - yMin) * scale) / 2
  const sx = (x: number) => ox + (x - xMin) * scale
  const sy = (y: number) => H - oy - (y - yMin) * scale
  const showLabels = entries.length <= 14
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" className="math-svg">
      {data.segments.map(([a, b], i) => (
        <line
          key={i}
          x1={sx(data.points[a][0])}
          y1={sy(data.points[a][1])}
          x2={sx(data.points[b][0])}
          y2={sy(data.points[b][1])}
          className="math-segment"
        />
      ))}
      {entries.map(([name, [x, y]]) => (
        <g key={name}>
          <circle cx={sx(x)} cy={sy(y)} r={4} className="math-point" />
          {showLabels ? (
            <text x={sx(x) + 8} y={sy(y) - 8} className="math-svg-label">
              {name}
            </text>
          ) : null}
        </g>
      ))}
    </svg>
  )
}

function wrapLabel(label: string, width: number): string[] {
  const words = label.split(/\s+/)
  const lines: string[] = []
  let line = ''
  for (const word of words) {
    if (word.length > width) {
      if (line) lines.push(line)
      for (let i = 0; i < word.length; i += width) lines.push(word.slice(i, i + width))
      line = ''
    } else if (line && (line + ' ' + word).length > width) {
      lines.push(line)
      line = word
    } else {
      line = line ? `${line} ${word}` : word
    }
  }
  if (line) lines.push(line)
  return lines.length ? lines : [label]
}

interface LaidOutNode {
  label: string
  lines: string[]
  x: number
  y: number
  children: LaidOutNode[]
}

function layoutTree(
  node: MathTreeNode | string,
  depth: number,
  counter: { leaf: number },
  leafWidth: number,
  levelHeight: number,
): LaidOutNode {
  const label = treeNodeLabel(node)
  const children = treeNodeChildren(node).map((child) =>
    layoutTree(child, depth + 1, counter, leafWidth, levelHeight),
  )
  let x: number
  if (children.length === 0) {
    x = counter.leaf * leafWidth + leafWidth / 2
    counter.leaf += 1
  } else {
    x = (children[0].x + children[children.length - 1].x) / 2
  }
  return {
    label,
    lines: wrapLabel(label, Math.max(8, Math.floor((Math.min(leafWidth - 8, 184) - 14) / 9.6))),
    x,
    y: depth * levelHeight + levelHeight / 2,
    children,
  }
}

function treeDepth(node: MathTreeNode | string): number {
  const children = treeNodeChildren(node)
  return children.length
    ? 1 + Math.max(...children.map(treeDepth))
    : 1
}

function treeLeaves(node: MathTreeNode | string): number {
  const children = treeNodeChildren(node)
  return children.length
    ? children.reduce((sum, c) => sum + treeLeaves(c), 0)
    : 1
}

function TreeSvg({ root }: { root: MathTreeNode }) {
  const leaves = Math.max(1, treeLeaves(root))
  const depth = treeDepth(root)
  const leafWidth = Math.max(110, W / leaves)
  const width = Math.max(W, leaves * leafWidth)
  const probe = layoutTree(root, 0, { leaf: 0 }, leafWidth, 96)
  const maxLines = Math.max(1, ...(() => { const acc: number[] = []; const w = (n: LaidOutNode) => { acc.push(n.lines.length); n.children.forEach(w) }; w(probe); return acc })())
  const levelHeight = Math.max(96, 34 + maxLines * 19 + 24)
  const height = depth * levelHeight + 16
  const laid = layoutTree(root, 0, { leaf: 0 }, leafWidth, levelHeight)
  const nodes: LaidOutNode[] = []
  const edges: Array<[LaidOutNode, LaidOutNode]> = []
  const walk = (node: LaidOutNode) => {
    nodes.push(node)
    for (const child of node.children) {
      edges.push([node, child])
      walk(child)
    }
  }
  walk(laid)
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      className="math-svg math-svg-wide"
    >
      {edges.map(([a, b], i) => (
        <line key={i} x1={a.x} y1={a.y + 16} x2={b.x} y2={b.y - 16} className="math-segment" />
      ))}
      {nodes.map((node, i) => (
        <g key={i}>
          <rect
            x={node.x - Math.min(leafWidth / 2 - 4, 92)}
            y={node.y - 16}
            width={Math.min(leafWidth - 8, 184)}
            height={18 + node.lines.length * 19}
            rx={8}
            className="math-node-box"
          />
          {node.lines.map((line, j) => (
            <text
              key={j}
              x={node.x}
              y={node.y + 4 + j * 19}
              textAnchor="middle"
              className="math-svg-label"
            >
              {line}
            </text>
          ))}
        </g>
      ))}
    </svg>
  )
}

function FlowSvg({
  data,
}: {
  data: Extract<ReturnType<typeof parseDiagramData>, { kind: 'flow' }>
}) {
  const indexOf = (end: string | number) =>
    typeof end === 'number' ? end : data.nodes.indexOf(end)
  const edges = data.edges.map(
    (e) => [indexOf(e[0]), indexOf(e[1]), e[2]] as const,
  )
  // Layer by longest path from a source (bounded relaxation).
  const layer = data.nodes.map(() => 0)
  for (let iter = 0; iter < data.nodes.length; iter++) {
    for (const [from, to] of edges) {
      if (layer[to] < layer[from] + 1) layer[to] = layer[from] + 1
    }
  }
  const layers = Math.max(...layer) + 1
  const byLayer: number[][] = Array.from({ length: layers }, () => [])
  layer.forEach((l, i) => byLayer[l].push(i))
  const colWidth = Math.max(150, W / layers)
  const width = Math.max(W, layers * colWidth)
  const flowPerLine = Math.max(8, Math.floor((Math.min(colWidth - 16, 190) - 14) / 9.6))
  const rowHeight = Math.max(104, 34 + Math.max(1, ...data.nodes.map((n) => wrapLabel(n, flowPerLine).length)) * 19 + 24)
  const height = Math.max(...byLayer.map((l) => l.length)) * rowHeight + 24
  const pos = data.nodes.map((_, i) => {
    const l = layer[i]
    const row = byLayer[l].indexOf(i)
    const rowsInLayer = byLayer[l].length
    return {
      x: l * colWidth + colWidth / 2,
      y:
        (height - rowsInLayer * rowHeight) / 2 + row * rowHeight + rowHeight / 2,
    }
  })
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      className="math-svg math-svg-wide"
    >
      <defs>
        <marker
          id="math-arrow"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M0,0 L10,5 L0,10 z" className="math-arrow-head" />
        </marker>
      </defs>
      {edges.map(([from, to, label], i) => {
        const a = pos[from]
        const b = pos[to]
        const dx = b.x - a.x
        const dy = b.y - a.y
        const len = Math.hypot(dx, dy) || 1
        const shrink = Math.min(52, len / 3)
        return (
          <g key={i}>
            <line
              x1={a.x + (dx / len) * shrink}
              y1={a.y + (dy / len) * shrink}
              x2={b.x - (dx / len) * (shrink + 4)}
              y2={b.y - (dy / len) * (shrink + 4)}
              className="math-segment"
              markerEnd="url(#math-arrow)"
            />
            {label !== undefined ? (
              <text
                x={(a.x + b.x) / 2}
                y={(a.y + b.y) / 2 - 6}
                textAnchor="middle"
                className="math-svg-label"
              >
                {label}
              </text>
            ) : null}
          </g>
        )
      })}
      {data.nodes.map((node, i) => {
        const lines = wrapLabel(node, flowPerLine)
        const boxW = Math.min(colWidth - 16, 190)
        return (
          <g key={i}>
            <rect
              x={pos[i].x - boxW / 2}
              y={pos[i].y - 16}
              width={boxW}
              height={18 + lines.length * 19}
              rx={8}
              className="math-node-box"
            />
            {lines.map((line, j) => (
              <text
                key={j}
                x={pos[i].x}
                y={pos[i].y + 4 + j * 19}
                textAnchor="middle"
                className="math-svg-label"
              >
                {line}
              </text>
            ))}
          </g>
        )
      })}
    </svg>
  )
}

export function MathDiagram({ block }: { block: DiagramBlock }) {
  const data = parseDiagramData(block.kind, block.data)
  return (
    <figure className="math-diagram">
      <div className="math-diagram-scroll">
        {data.kind === 'plot' ? (
          <PlotSvg data={data} />
        ) : data.kind === 'geometry' ? (
          <GeometrySvg data={data} />
        ) : data.kind === 'tree' ? (
          <TreeSvg root={data} />
        ) : data.kind === 'flow' ? (
          <FlowSvg data={data} />
        ) : (
          <table className="math-table">
            <thead>
              <tr>
                {data.headers.map((header, i) => (
                  <th
                    key={i}
                    scope="col"
                    dangerouslySetInnerHTML={{
                      __html: renderMathText(header),
                    }}
                  />
                ))}
              </tr>
            </thead>
            <tbody>
              {data.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td
                      key={j}
                      dangerouslySetInnerHTML={{
                        __html: renderMathText(String(cell)),
                      }}
                    />
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <figcaption
        dangerouslySetInnerHTML={{ __html: renderMathText(block.caption) }}
      />
    </figure>
  )
}
