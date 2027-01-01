import type { BiologyDiagram } from '@/lib/biology/types'

/**
 * Original SVG diagrams rendered from the content diagram spec:
 * flow (left-to-right boxes), cycle (ring), layers (stacked bands),
 * compare (two columns), graph (computed curves). Text wraps by
 * word into fixed lines; the figure scrolls horizontally inside
 * its card on narrow screens instead of overflowing the page.
 */

const W = 720

function wrap(text: string, perLine: number, maxLines = 3): string[] {
  const lines: string[] = []
  let line = ''
  for (const word of text.split(/\s+/)) {
    if ((line + ' ' + word).trim().length > perLine && line) {
      lines.push(line)
      line = word
    } else {
      line = (line + ' ' + word).trim()
    }
  }
  if (line) lines.push(line)
  return lines.slice(0, maxLines)
}

function NodeText({
  x,
  y,
  label,
  detail,
  perLine,
  anchor = 'middle',
}: {
  x: number
  y: number
  label: string
  detail?: string
  perLine: number
  anchor?: 'middle' | 'start'
}) {
  const labelLines = wrap(label, perLine, 2)
  const detailLines = detail ? wrap(detail, perLine + 6, 2) : []
  return (
    <text x={x} y={y} textAnchor={anchor} className="biology-diagram-text">
      {labelLines.map((line, i) => (
        <tspan key={i} x={x} dy={i === 0 ? 0 : 15} className="biology-diagram-label">
          {line}
        </tspan>
      ))}
      {detailLines.map((line, i) => (
        <tspan key={`d${i}`} x={x} dy={14} className="biology-diagram-detail">
          {line}
        </tspan>
      ))}
    </text>
  )
}

function Arrow({ x1, y1, x2, y2, label }: { x1: number; y1: number; x2: number; y2: number; label?: string }) {
  const angle = Math.atan2(y2 - y1, x2 - x1)
  const head = 7
  const p = (a: number) =>
    `${x2 - head * Math.cos(angle - a)},${y2 - head * Math.sin(angle - a)}`
  return (
    <g className="biology-diagram-edge">
      <line x1={x1} y1={y1} x2={x2} y2={y2} />
      <polyline points={`${p(0.45)} ${x2},${y2} ${p(-0.45)}`} fill="none" />
      {label ? (
        <text x={(x1 + x2) / 2} y={(y1 + y2) / 2 - 5} textAnchor="middle" className="biology-diagram-detail">
          {label}
        </text>
      ) : null}
    </g>
  )
}

function FlowDiagram({ diagram }: { diagram: BiologyDiagram }) {
  const nodes = diagram.nodes
  const perRow = Math.min(nodes.length, 4)
  const rows = Math.ceil(nodes.length / perRow)
  const boxW = (W - 40) / perRow - 24
  const boxH = 86
  const H = rows * (boxH + 44) + 16
  const pos = nodes.map((_, i) => {
    const row = Math.floor(i / perRow)
    const colInRow = i % perRow
    // Snake layout so flow order stays readable across rows.
    const col = row % 2 === 0 ? colInRow : perRow - 1 - colInRow
    return { x: 20 + col * (boxW + 24), y: 16 + row * (boxH + 44) }
  })
  const edges =
    diagram.edges && diagram.edges.length
      ? diagram.edges
      : nodes.slice(1).map((_, i) => [i, i + 1] as [number, number])
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={diagram.title}>
      {edges.map(([from, to, label], i) => {
        const a = pos[from]
        const b = pos[to]
        if (!a || !b) return null
        const horizontal = a.y === b.y
        return (
          <Arrow
            key={i}
            x1={horizontal ? a.x + (b.x > a.x ? boxW : 0) : a.x + boxW / 2}
            y1={horizontal ? a.y + boxH / 2 : a.y + boxH}
            x2={horizontal ? b.x + (b.x > a.x ? 0 : boxW) : b.x + boxW / 2}
            y2={horizontal ? b.y + boxH / 2 : b.y}
            label={label}
          />
        )
      })}
      {nodes.map((node, i) => (
        <g key={i}>
          <rect x={pos[i].x} y={pos[i].y} width={boxW} height={boxH} rx={10} className="biology-diagram-box" />
          <NodeText x={pos[i].x + boxW / 2} y={pos[i].y + 30} label={node.label} detail={node.detail} perLine={Math.max(12, Math.floor(boxW / 8))} />
        </g>
      ))}
    </svg>
  )
}

function CycleDiagram({ diagram }: { diagram: BiologyDiagram }) {
  const nodes = diagram.nodes
  const H = 380
  const cx = W / 2
  const cy = H / 2
  const r = 128
  const pos = nodes.map((_, i) => {
    const angle = (i / nodes.length) * Math.PI * 2 - Math.PI / 2
    return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) }
  })
  const edges =
    diagram.edges && diagram.edges.length
      ? diagram.edges
      : nodes.map((_, i) => [i, (i + 1) % nodes.length] as [number, number])
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={diagram.title}>
      <circle cx={cx} cy={cy} r={r} className="biology-diagram-ring" fill="none" />
      {edges.map(([from, to, label], i) => {
        const a = pos[from]
        const b = pos[to]
        if (!a || !b) return null
        const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }
        const dx = mid.x - cx
        const dy = mid.y - cy
        const len = Math.hypot(dx, dy) || 1
        return (
          <Arrow
            key={i}
            x1={a.x + (dx / len) * 40}
            y1={a.y + (dy / len) * 10}
            x2={b.x - (dx / len) * 40}
            y2={b.y - (dy / len) * 10}
            label={label}
          />
        )
      })}
      {nodes.map((node, i) => (
        <g key={i}>
          <rect x={pos[i].x - 86} y={pos[i].y - 34} width={172} height={68} rx={10} className="biology-diagram-box" />
          <NodeText x={pos[i].x} y={pos[i].y - 8} label={node.label} detail={node.detail} perLine={22} />
        </g>
      ))}
    </svg>
  )
}

function LayersDiagram({ diagram }: { diagram: BiologyDiagram }) {
  const bandH = 62
  const H = diagram.nodes.length * (bandH + 8) + 16
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={diagram.title}>
      {diagram.nodes.map((node, i) => (
        <g key={i}>
          <rect x={60 + i * 18} y={12 + i * (bandH + 8)} width={W - 120 - i * 36} height={bandH} rx={10} className="biology-diagram-box" />
          <NodeText x={W / 2} y={12 + i * (bandH + 8) + 28} label={node.label} detail={node.detail} perLine={52} />
        </g>
      ))}
    </svg>
  )
}

function CompareDiagram({ diagram }: { diagram: BiologyDiagram }) {
  const half = Math.ceil(diagram.nodes.length / 2)
  const columns = [diagram.nodes.slice(0, half), diagram.nodes.slice(half)]
  const rows = Math.max(columns[0].length, columns[1].length)
  const boxH = 76
  const H = rows * (boxH + 14) + 16
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={diagram.title}>
      {columns.map((column, c) =>
        column.map((node, i) => {
          const x = c === 0 ? 24 : W / 2 + 16
          const y = 12 + i * (boxH + 14)
          return (
            <g key={`${c}-${i}`}>
              <rect x={x} y={y} width={W / 2 - 40} height={boxH} rx={10} className="biology-diagram-box" />
              <NodeText x={x + (W / 2 - 40) / 2} y={y + 30} label={node.label} detail={node.detail} perLine={36} />
            </g>
          )
        }),
      )}
      <line x1={W / 2} y1={8} x2={W / 2} y2={H - 8} className="biology-diagram-divider" />
    </svg>
  )
}

function GraphDiagram({ diagram }: { diagram: BiologyDiagram }) {
  const graph = diagram.graph
  if (!graph || !graph.curves.length) return <FlowDiagram diagram={diagram} />
  const H = 360
  const pad = { left: 70, right: 170, top: 24, bottom: 56 }
  const points = graph.curves.flatMap((c) => c.points)
  const xMin = Math.min(...points.map((p) => p[0]))
  const xMax = Math.max(...points.map((p) => p[0]))
  const yMin = Math.min(0, ...points.map((p) => p[1]))
  const yMax = Math.max(...points.map((p) => p[1]))
  const sx = (x: number) =>
    pad.left + ((x - xMin) / (xMax - xMin || 1)) * (W - pad.left - pad.right)
  const sy = (y: number) =>
    H - pad.bottom - ((y - yMin) / (yMax - yMin || 1)) * (H - pad.top - pad.bottom)
  const fmt = (n: number) => (Math.abs(n) >= 100 ? n.toFixed(0) : n.toPrecision(2))
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={diagram.title}>
      <line x1={pad.left} y1={pad.top} x2={pad.left} y2={H - pad.bottom} className="biology-diagram-axis" />
      <line x1={pad.left} y1={H - pad.bottom} x2={W - pad.right} y2={H - pad.bottom} className="biology-diagram-axis" />
      <text x={pad.left - 8} y={sy(yMax) + 4} textAnchor="end" className="biology-diagram-detail">{fmt(yMax)}</text>
      <text x={pad.left - 8} y={sy(yMin) + 4} textAnchor="end" className="biology-diagram-detail">{fmt(yMin)}</text>
      <text x={sx(xMin)} y={H - pad.bottom + 20} textAnchor="middle" className="biology-diagram-detail">{fmt(xMin)}</text>
      <text x={sx(xMax)} y={H - pad.bottom + 20} textAnchor="middle" className="biology-diagram-detail">{fmt(xMax)}</text>
      <text x={(pad.left + W - pad.right) / 2} y={H - 12} textAnchor="middle" className="biology-diagram-label">{graph.xLabel}</text>
      <text x={18} y={H / 2} textAnchor="middle" transform={`rotate(-90 18 ${H / 2})`} className="biology-diagram-label">{graph.yLabel}</text>
      {graph.curves.map((curve, i) => (
        <g key={i}>
          <polyline
            points={curve.points.map(([x, y]) => `${sx(x)},${sy(y)}`).join(' ')}
            fill="none"
            className={`biology-diagram-curve biology-diagram-curve-${i % 3}`}
          />
          <text x={W - pad.right + 14} y={pad.top + 16 + i * 22} className="biology-diagram-detail">
            {wrap(curve.label, 22, 1)[0]}
          </text>
        </g>
      ))}
    </svg>
  )
}

export function BiologyDiagramFigure({ diagram }: { diagram: BiologyDiagram }) {
  return (
    <figure className="biology-diagram">
      <figcaption className="biology-diagram-title">{diagram.title}</figcaption>
      <div className="biology-diagram-scroll">
        {diagram.type === 'cycle' ? (
          <CycleDiagram diagram={diagram} />
        ) : diagram.type === 'layers' ? (
          <LayersDiagram diagram={diagram} />
        ) : diagram.type === 'compare' ? (
          <CompareDiagram diagram={diagram} />
        ) : diagram.type === 'graph' ? (
          <GraphDiagram diagram={diagram} />
        ) : (
          <FlowDiagram diagram={diagram} />
        )}
      </div>
      <figcaption className="biology-meta">{diagram.caption}</figcaption>
    </figure>
  )
}
