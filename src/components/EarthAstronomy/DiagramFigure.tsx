import type { UnitDiagram } from '@/lib/earth-astronomy/types'

/**
 * Original schematic SVG for a diagram. In-figure text is finished,
 * figure-specific wording from the diagram's authored labels: real
 * axis quantities with units and a series/legend line for axis
 * figures, or the actual named parts/stages for layout figures.
 * Generic placeholder labels are banned by the content gates.
 * The internal spec is
 * compose data and is never rendered; the finished caption under
 * the figure carries the data description and the alt field is the
 * accessible description. Geometry is seeded deterministically by
 * unit+diagram id; label text always wraps in full, never cut.
 */

export const DIAGRAM_TITLE_WRAP = 46
export const DIAGRAM_TITLE_MAX_LINES = 3

/** Wrap text by word without losing any of it. */
export function wrapComplete(text: string, perLine: number): string[] {
  const lines: string[] = []
  let line = ''
  for (const word of text.split(/\s+/).filter(Boolean)) {
    if (word.length > perLine) {
      if (line) lines.push(line)
      for (let i = 0; i < word.length; i += perLine) lines.push(word.slice(i, i + perLine))
      line = ''
    } else if (line && (line + ' ' + word).length > perLine) {
      lines.push(line)
      line = word
    } else {
      line = line ? line + ' ' + word : word
    }
  }
  if (line) lines.push(line)
  return lines
}

/** Deterministic seed hash. */
function seedHash(seed: string): number {
  let h = 2166136261
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

export function DiagramFigure({
  diagram,
  seed,
}: {
  diagram: UnitDiagram
  seed: string
}) {
  const h = seedHash(seed)
  const labels = diagram.labels
  const titleLines = wrapComplete(diagram.title, DIAGRAM_TITLE_WRAP)
  const titleFont = titleLines.length > 2 ? 28 : 34
  const bodyTop = 64 + titleLines.length * (titleFont + 8)

  let body: React.ReactNode
  if (labels.x && labels.y) {
    const pts = Array.from({ length: 8 }, (_, i) => {
      const y = 460 - (((h >> i) % 6) + 2) * 44 - i * 10
      return { x: 190 + i * 100, y: Math.max(y, bodyTop + 90 + (labels.series ? wrapComplete(labels.series, 52).length * 30 : 0)) }
    })
    const xLines = wrapComplete(labels.x, 58)
    const yLines = wrapComplete(labels.y, 40)
    const seriesLines = labels.series ? wrapComplete(labels.series, 52) : []
    body = (
      <>
        <line x1="170" y1="478" x2="990" y2="478" stroke="#12355b" strokeWidth="4" />
        <line x1="170" y1="478" x2="170" y2={bodyTop + 60} stroke="#12355b" strokeWidth="4" />
        <polyline
          points={pts.map((p) => `${p.x},${p.y}`).join(' ')}
          fill="none"
          stroke="#0f766e"
          strokeWidth="7"
        />
        {pts.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="9" fill="#b45309" />
        ))}
        {seriesLines.map((line, i) => (
          <text
            key={`s${i}`}
            x="990"
            y={bodyTop + 34 + i * 30}
            fontSize="24"
            fill="#0f766e"
            fontFamily="sans-serif"
            textAnchor="end"
          >
            {line}
          </text>
        ))}
        {xLines.map((line, i) => (
          <text
            key={`x${i}`}
            x="580"
            y={522 + i * 30}
            fontSize="25"
            fill="#12355b"
            fontFamily="sans-serif"
            textAnchor="middle"
          >
            {line}
          </text>
        ))}
        {yLines.map((line, i) => (
          <text
            key={`y${i}`}
            x={44 + i * 30}
            y="330"
            fontSize="25"
            fill="#12355b"
            fontFamily="sans-serif"
            textAnchor="middle"
            transform={`rotate(-90 ${44 + i * 30} 330)`}
          >
            {line}
          </text>
        ))}
      </>
    )
  } else {
    const parts = labels.parts ?? []
    const n = Math.max(parts.length, 1)
    const gap = 16
    const boxW = (1072 - 80 - (n - 1) * gap) / n
    const perLine = Math.max(6, Math.floor((boxW - 16) / 13.2))
    const boxY = bodyTop + 70
    const boxH = 596 - boxY - 70
    body = (
      <>
        {parts.map((part, i) => {
          const lines = wrapComplete(part, perLine)
          const x = 40 + i * (boxW + gap)
          return (
            <g key={i}>
              <rect
                x={x}
                y={boxY}
                width={boxW}
                height={boxH}
                rx="14"
                fill={i % 2 ? '#0f766e' : '#d97706'}
                opacity="0.82"
              />
              {lines.map((line, j) => (
                <text
                  key={j}
                  x={x + boxW / 2}
                  y={boxY + 46 + j * 30}
                  fontSize="23"
                  fill="#ffffff"
                  fontFamily="sans-serif"
                  textAnchor="middle"
                >
                  {line}
                </text>
              ))}
            </g>
          )
        })}
      </>
    )
  }

  return (
    <figure className="ea-diagram">
      <svg
        viewBox="0 0 1072 596"
        role="img"
        aria-label={diagram.alt}
        className="ea-diagram-svg"
      >
        <rect width="1072" height="596" fill="#fffdf8" />
        {titleLines.map((line, i) => (
          <text
            key={i}
            x="60"
            y={58 + i * (titleFont + 8)}
            fontSize={titleFont}
            fontWeight="700"
            fill="#12355b"
            fontFamily="sans-serif"
          >
            {line}
          </text>
        ))}
        {body}
      </svg>
      <figcaption>
        <strong>{diagram.title}.</strong> {diagram.caption}
      </figcaption>
    </figure>
  )
}
