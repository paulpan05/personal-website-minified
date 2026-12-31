import type {
  ArgumentDiagram,
  BarsDiagram,
  CurveDiagram,
  DiagramSpec,
  StackDiagram,
  TimelineDiagram,
  ValueFormat,
} from '@/lib/big-ideas/types'

/**
 * Inline-SVG diagram primitives for visual lessons. Structured specs
 * in, themed SVG out (tones map to design tokens in
 * _etch.scss, so light/dark follow prefers-color-scheme).
 * Every numeric label is derived from spec values by formatValue —
 * content never hand-types a figure into a diagram.
 */

export function formatValue(value: number, format: ValueFormat): string {
  if (format === 'years') {
    return `${Number.isInteger(value) ? value : value.toFixed(1)} yrs`
  }
  if (format === 'percent') {
    const pct = value * 100
    return `${Number.isInteger(pct) ? pct : pct.toFixed(1)}%`
  }
  if (format === 'index') {
    return Number.isInteger(value) ? String(value) : value.toFixed(1)
  }
  const sign = format === 'money-delta' && value > 0 ? '+' : ''
  const abs = Math.abs(value)
  const rounded =
    abs >= 10000
      ? Math.round(abs).toLocaleString('en-US')
      : abs % 1 === 0
        ? abs.toLocaleString('en-US')
        : abs.toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })
  return `${sign}$${rounded}`
}

const W = 360
const H = 232

/**
 * Accessible name for a diagram: the authored summary plus every
 * displayed label/value derived from the spec (re-audit Dec 30,
 * 2026: the printing-press timeline displayed +60% that its
 * accessible label never mentioned). Derived here, never
 * hand-copied into content, so it cannot drift from the figure.
 */
export function diagramAccessibleLabel(spec: DiagramSpec): string {
  const shown: string[] = []
  if (spec.kind === 'curve') {
    for (const series of spec.series) {
      const last = series.points[series.points.length - 1]
      shown.push(`${series.label} ${formatValue(last[1], spec.yFormat)}`)
    }
  } else if (spec.kind === 'bars') {
    for (const bar of spec.bars) {
      shown.push(`${bar.label} ${formatValue(bar.value, spec.valueFormat)}`)
    }
  } else if (spec.kind === 'stack') {
    for (const bar of spec.bars) {
      const total = bar.segments.reduce((sum, seg) => sum + seg.value, 0)
      const parts = bar.segments
        .map((seg) => `${seg.label} ${formatValue(seg.value, spec.valueFormat)}`)
        .join(', ')
      shown.push(
        `${bar.label} ${formatValue(total, spec.valueFormat)} (${parts})`,
      )
    }
  } else if (spec.kind === 'timeline') {
    shown.push(
      `scale ticks yr 0, yr ${spec.xMax / 2}, yr ${spec.xMax} (${spec.xLabel})`,
    )
    for (const row of spec.rows) {
      const spans = row.spans.map((span) => span.label).join(', ')
      shown.push(`${row.label}: ${spans} — ${row.outcome}`)
    }
  } else {
    for (const premise of spec.premises) shown.push(premise.label)
    if (spec.inference) shown.push(spec.inference)
    shown.push(spec.conclusion.label)
  }
  return `${spec.ariaLabel} Displayed: ${shown.join('; ')}.`
}

function Curve({ spec }: { spec: CurveDiagram }) {
  const padT = 14
  const padB = 30
  const values = spec.series.flatMap((s) => s.points.map((p) => p[1]))
  const hi = Math.max(0, ...values)
  const lo = Math.min(0, ...values)
  const span = (hi - lo) || 1
  const yMax = hi + span * 0.08
  const yMin = lo - span * 0.08
  const ticks = [lo, lo + span / 2, hi]
  // Margins sized from the actual formatted labels (mono axis/end
  // labels) so long values like $4,321.94 never clip the viewBox;
  // the 100%-card browser gate verifies this on every card.
  const tickChars = Math.max(
    ...ticks.map((tick) => formatValue(tick, spec.yFormat).length),
  )
  const endChars = Math.max(
    ...spec.series.map(
      (series) =>
        formatValue(series.points[series.points.length - 1][1], spec.yFormat)
          .length,
    ),
  )
  const padL = Math.max(48, tickChars * 8.6 + 12)
  const padR = Math.max(60, endChars * 9.2 + 16)
  const x = (v: number) => padL + (v / spec.xMax) * (W - padL - padR)
  const y = (v: number) =>
    H - padB - ((v - yMin) / (yMax - yMin)) * (H - padT - padB)
  // End labels de-overlapped (audit F11: near-equal ends like
  // $57,435 / $56,628 printed on top of each other). Greedy
  // top-down pass enforcing a minimum gap, then a bottom-up pass
  // if the stack ran past the plot floor.
  const endLabelY = (() => {
    const minGap = 20
    const top = padT + 6
    const bottom = H - padB + 4
    const ys = spec.series.map((series) => {
      const last = series.points[series.points.length - 1]
      return Math.max(top, Math.min(bottom, y(last[1]) + 4))
    })
    const order = ys.map((_, i) => i).sort((a, b) => ys[a] - ys[b])
    for (let k = 1; k < order.length; k++) {
      const prev = order[k - 1]
      const cur = order[k]
      if (ys[cur] < ys[prev] + minGap) ys[cur] = ys[prev] + minGap
    }
    for (let k = order.length - 1; k >= 0; k--) {
      const cur = order[k]
      const limit = k === order.length - 1 ? bottom : ys[order[k + 1]] - minGap
      if (ys[cur] > limit) ys[cur] = Math.max(top, limit)
    }
    return ys
  })()
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={diagramAccessibleLabel(spec)} className="bi-diagram">
      {ticks.map((tick) => (
        <g key={tick}>
          <line x1={padL} x2={W - padR} y1={y(tick)} y2={y(tick)} className="bi-grid" />
          <text x={padL - 6} y={y(tick) + 4} textAnchor="end" className="bi-axis">
            {formatValue(tick, spec.yFormat)}
          </text>
        </g>
      ))}
      {spec.series.map((series, seriesIndex) => {
        const last = series.points[series.points.length - 1]
        const d = series.points
          .map(([px, py], i) => `${i === 0 ? 'M' : 'L'}${x(px).toFixed(1)},${y(py).toFixed(1)}`)
          .join(' ')
        return (
          <g key={series.label} className={`bi-tone-${series.tone}`}>
            <path d={d} className={`bi-line${series.dashed ? ' bi-dashed' : ''}`} />
            <circle cx={x(last[0])} cy={y(last[1])} r={3.5} className="bi-dot" />
            <text
              x={x(last[0]) + 7}
              y={endLabelY[seriesIndex]}
              className="bi-end-label"
            >
              {formatValue(last[1], spec.yFormat)}
            </text>
          </g>
        )
      })}
      <text x={padL} y={H - 8} className="bi-axis">
        0
      </text>
      <text x={W - padR} y={H - 8} textAnchor="end" className="bi-axis">
        {spec.xMax} {spec.xLabel.toLowerCase()}
      </text>
    </svg>
  )
}

function Bars({ spec }: { spec: BarsDiagram }) {
  // Margins sized from actual labels/values so nothing clips.
  const labelW = Math.max(
    64,
    Math.max(...spec.bars.map((b) => b.label.length)) * 8.8 + 16,
  )
  const valueW = Math.max(
    56,
    Math.max(
      ...spec.bars.map((b) => formatValue(b.value, spec.valueFormat).length),
    ) *
      9.2 +
      16,
  )
  const rowH = 40
  const height = spec.bars.length * rowH + 8
  const max = Math.max(
    ...spec.bars.map((b) => Math.max(b.value, b.markerValue ?? 0)),
    1,
  )
  const scale = (v: number) => (v / max) * (W - labelW - valueW)
  return (
    <svg
      viewBox={`0 0 ${W} ${height}`}
      role="img"
      aria-label={diagramAccessibleLabel(spec)}
      className="bi-diagram"
    >
      {spec.bars.map((bar, i) => {
        const top = i * rowH + 8
        return (
          <g key={bar.label}>
            <text x={labelW - 8} y={top + 17} textAnchor="end" className="bi-bar-label">
              {bar.label}
            </text>
            <rect
              x={labelW}
              y={top}
              width={Math.max(bar.value > 0 ? 3 : 0, scale(bar.value))}
              height={22}
              rx={4}
              className={`bi-bar bi-tone-${bar.tone}`}
            />
            {bar.markerValue !== undefined && (
              <line
                x1={labelW + scale(bar.markerValue)}
                x2={labelW + scale(bar.markerValue)}
                y1={top - 3}
                y2={top + 25}
                className="bi-marker"
              />
            )}
            <text
              x={labelW + scale(bar.value) + 7}
              y={top + 17}
              className="bi-end-label"
            >
              {formatValue(bar.value, spec.valueFormat)}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

function Stack({ spec }: { spec: StackDiagram }) {
  const rowH = 44
  const height = spec.bars.length * rowH + 8
  const totals = spec.bars.map((b) => b.segments.reduce((s, seg) => s + seg.value, 0))
  const labelW = Math.max(
    64,
    Math.max(...spec.bars.map((b) => b.label.length)) * 8.8 + 16,
  )
  const valueW = Math.max(
    56,
    Math.max(...totals.map((t) => formatValue(t, spec.valueFormat).length)) *
      9.2 +
      16,
  )
  const max = Math.max(...totals, 1)
  const scale = (v: number) => (v / max) * (W - labelW - valueW)
  return (
    <svg
      viewBox={`0 0 ${W} ${height}`}
      role="img"
      aria-label={diagramAccessibleLabel(spec)}
      className="bi-diagram"
    >
      {spec.bars.map((bar, i) => {
        const top = i * rowH + 8
        let cursor = labelW
        return (
          <g key={bar.label}>
            <text x={labelW - 8} y={top + 18} textAnchor="end" className="bi-bar-label">
              {bar.label}
            </text>
            {bar.segments.map((segment) => {
              const width = scale(segment.value)
              const rect = (
                <rect
                  key={segment.label}
                  x={cursor}
                  y={top}
                  width={Math.max(0, width - 1.5)}
                  height={24}
                  rx={3}
                  className={`bi-bar bi-tone-${segment.tone}`}
                />
              )
              cursor += width
              return rect
            })}
            <text x={cursor + 7} y={top + 18} className="bi-end-label">
              {formatValue(totals[i], spec.valueFormat)}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

function Timeline({ spec }: { spec: TimelineDiagram }) {
  const padL = 8
  const rowH = 62
  const height = spec.rows.length * rowH + 26
  const x = (v: number) => padL + (v / spec.xMax) * (W - padL * 2)
  return (
    <svg
      viewBox={`0 0 ${W} ${height}`}
      role="img"
      aria-label={diagramAccessibleLabel(spec)}
      className="bi-diagram"
    >
      {spec.rows.map((row, i) => {
        const top = i * rowH + 6
        return (
          <g key={row.label}>
            <text x={padL} y={top + 12} className="bi-bar-label">
              {row.label}
            </text>
            <text x={W - padL} y={top + 12} textAnchor="end" className="bi-end-label">
              {row.outcome}
            </text>
            {row.spans.map((span) => (
              <g key={`${span.from}-${span.to}-${span.label}`}>
                <rect
                  x={x(span.from)}
                  y={top + 19}
                  width={Math.max(3, x(span.to) - x(span.from) - 1.5)}
                  height={24}
                  rx={4}
                  className={`bi-bar bi-tone-${span.tone}`}
                />
                <text
                  x={(x(span.from) + x(span.to)) / 2}
                  y={top + 36}
                  textAnchor="middle"
                  className="bi-span-label"
                  // Shrink to fit the span: UI-font bold 14px
                  // measures ~9.8 units/char rendered (bbox gate),
                  // keep 5 units padding each side, floor 13 so
                  // labels stay >= ~12px rendered at phone widths
                  // (re-audit Dec 30, 2026: dense diagram labels
                  // rendered at ~11px and below).
                  // Inline style, not the fontSize attribute: the
                  // .bi-span-label CSS rule would override the latter.
                  style={{
                    fontSize: Math.min(
                      14,
                      Math.max(
                        13,
                        ((x(span.to) - x(span.from) - 10) /
                          Math.max(1, span.label.length * 9.8)) *
                          14,
                      ),
                    ),
                  }}
                >
                  {span.label}
                </text>
              </g>
            ))}
          </g>
        )
      })}
      {[0, spec.xMax / 2, spec.xMax].map((tick) => (
        <text
          key={tick}
          x={x(tick)}
          y={height - 6}
          textAnchor={tick === 0 ? 'start' : tick === spec.xMax ? 'end' : 'middle'}
          className="bi-axis"
        >
          yr {tick}
        </text>
      ))}
    </svg>
  )
}

/**
 * Greedy word wrap to a character budget per line. A single word
 * longer than the budget is hard-split so it can never overflow
 * its box; lines are never truncated (box height derives from
 * the line count).
 */
function wrapLabel(label: string, charsPerLine: number): string[] {
  const budget = Math.max(4, charsPerLine)
  const words = label
    .split(/\s+/)
    .flatMap((word) =>
      word.length <= budget
        ? [word]
        : (word.match(new RegExp(`.{1,${budget}}`, 'g')) ?? [word]),
    )
  const lines: string[] = []
  let current = ''
  for (const word of words) {
    const next = current ? `${current} ${word}` : word
    if (next.length > budget && current) {
      lines.push(current)
      current = word
    } else {
      current = next
    }
  }
  if (current) lines.push(current)
  return lines
}

// Argument-box text is the UI font at 14px semibold in
// _etch.scss: measured advance ≈ 0.67em ≈ 9.4 viewBox
// units/char (bbox gate). Budget chars from the actual box
// width with padding, never a fixed per-count guess — the old
// fixed budgets (26 chars in a 168-wide box ≈ 179 units of
// text) overflowed every multi-box diagram. The label-vs-box
// gate verifies rendered fit on every card.
const ARG_CHAR_W = 9.4
const ARG_PAD_X = 20
const charsForBox = (boxWidth: number) =>
  Math.floor((boxWidth - ARG_PAD_X) / ARG_CHAR_W)

function Argument({ spec }: { spec: ArgumentDiagram }) {
  const n = spec.premises.length
  const gap = 8
  const boxW = (W - 16 - gap * (n - 1)) / n
  const premiseLines = spec.premises.map((p) =>
    wrapLabel(p.label, charsForBox(boxW)),
  )
  const conclusionW = Math.min(W - 16, 300)
  const conclusionLines = wrapLabel(
    spec.conclusion.label,
    charsForBox(conclusionW),
  )
  const lineH = 16.5
  const premiseH = Math.max(...premiseLines.map((l) => l.length)) * lineH + 18
  const conclusionH = conclusionLines.length * lineH + 18
  const arrowH = 34
  const height = premiseH + arrowH + conclusionH + 12
  const conclusionX = (W - conclusionW) / 2
  const conclusionY = premiseH + arrowH + 6
  const boxText = (
    lines: string[],
    cx: number,
    top: number,
    boxHeight: number,
    className: string,
  ) => (
    <text
      x={cx}
      y={top + boxHeight / 2 - ((lines.length - 1) * lineH) / 2 + 4}
      textAnchor="middle"
      className={className}
    >
      {lines.map((line, i) => (
        <tspan key={i} x={cx} dy={i === 0 ? 0 : lineH}>
          {line}
        </tspan>
      ))}
    </text>
  )
  return (
    <svg
      viewBox={`0 0 ${W} ${height}`}
      role="img"
      aria-label={diagramAccessibleLabel(spec)}
      className="bi-diagram"
    >
      {spec.premises.map((premise, i) => {
        const bx = 8 + i * (boxW + gap)
        const cx = bx + boxW / 2
        return (
          <g key={premise.label}>
            <rect
              x={bx}
              y={6}
              width={boxW}
              height={premiseH}
              rx={8}
              className={`bi-arg-box bi-tone-${premise.tone ?? 'dim'}`}
            />
            {boxText(premiseLines[i], cx, 6, premiseH, 'bi-arg-text')}
            <line
              x1={cx}
              x2={W / 2}
              y1={6 + premiseH}
              y2={conclusionY - 4}
              className="bi-arg-arrow"
            />
          </g>
        )
      })}
      <path
        d={`M${W / 2 - 5},${conclusionY - 10} L${W / 2 + 5},${conclusionY - 10} L${W / 2},${conclusionY - 2} Z`}
        className="bi-arg-head"
      />
      {spec.inference && (
        <text x={W / 2 + 10} y={premiseH + arrowH / 2 + 10} className="bi-axis">
          {spec.inference}
        </text>
      )}
      <rect
        x={conclusionX}
        y={conclusionY}
        width={conclusionW}
        height={conclusionH}
        rx={8}
        className={`bi-arg-box bi-arg-conclusion bi-tone-${spec.conclusion.tone ?? 'accent'}`}
      />
      {boxText(
        conclusionLines,
        W / 2,
        conclusionY,
        conclusionH,
        'bi-arg-text bi-arg-conclusion-text',
      )}
    </svg>
  )
}

function legendItems(spec: DiagramSpec): Array<{ label: string; tone: string }> {
  if (spec.kind === 'curve') {
    return spec.series.map((s) => ({ label: s.label, tone: s.tone }))
  }
  if (spec.kind === 'stack') {
    const seen = new Map<string, string>()
    for (const bar of spec.bars) {
      for (const segment of bar.segments) seen.set(segment.label, segment.tone)
    }
    return [...seen.entries()].map(([label, tone]) => ({ label, tone }))
  }
  return []
}

export default function Diagram({ spec }: { spec: DiagramSpec }) {
  const legend = legendItems(spec)
  const note = spec.kind === 'curve' ? undefined : spec.note
  return (
    <figure className="bi-figure">
      {legend.length > 1 && (
        <figcaption className="bi-legend">
          {legend.map((item) => (
            <span key={item.label} className="bi-legend-item">
              <span className={`bi-swatch bi-tone-${item.tone}`} aria-hidden="true" />
              {item.label}
            </span>
          ))}
        </figcaption>
      )}
      {spec.kind === 'curve' && <Curve spec={spec} />}
      {spec.kind === 'bars' && <Bars spec={spec} />}
      {spec.kind === 'stack' && <Stack spec={spec} />}
      {spec.kind === 'timeline' && <Timeline spec={spec} />}
      {spec.kind === 'argument' && <Argument spec={spec} />}
      {note && <figcaption className="bi-note">{note}</figcaption>}
    </figure>
  )
}
