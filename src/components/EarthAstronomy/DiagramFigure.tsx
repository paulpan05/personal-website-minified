import type { UnitDiagram } from '@/lib/earth-astronomy/types'

/**
 * Original schematic SVG for a diagram. The internal spec is compose
 * data (axes, units, series, values) and is never rendered to
 * students — not even as in-figure label fragments, which previously
 * truncated spec sentences into unreadable partial text. In-figure
 * text is therefore only complete, finished wording: the diagram
 * title wrapped in full (never truncated), complete generic axis /
 * part labels, and a schematic notice. The finished caption under
 * the figure carries the data description; the alt field is the
 * accessible description. Geometry is seeded deterministically by
 * unit+diagram id.
 */

export const DIAGRAM_TITLE_WRAP = 46
export const DIAGRAM_TITLE_MAX_LINES = 3

/** Wrap text by word without losing any of it. */
export function wrapComplete(text: string, perLine: number): string[] {
  const lines: string[] = []
  let line = ''
  for (const word of text.split(/\s+/).filter(Boolean)) {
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
  const kind = diagram.kind
  const titleLines = wrapComplete(diagram.title, DIAGRAM_TITLE_WRAP)
  const titleFont = titleLines.length > 2 ? 28 : 34

  let body: React.ReactNode
  if (['plot', 'spectrum', 'hr', 'profile', 'lightcurve'].includes(kind)) {
    const pts = Array.from({ length: 8 }, (_, i) => {
      const y = 470 - (((h >> i) % 6) + 2) * 52 - i * 14
      return { x: 150 + i * 105, y }
    })
    body = (
      <>
        <line x1="130" y1="500" x2="990" y2="500" stroke="#12355b" strokeWidth="4" />
        <line x1="130" y1="500" x2="130" y2="170" stroke="#12355b" strokeWidth="4" />
        <polyline
          points={pts.map((p) => `${p.x},${p.y}`).join(' ')}
          fill="none"
          stroke="#0f766e"
          strokeWidth="7"
        />
        {pts.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="9" fill="#b45309" />
        ))}
        <text x="560" y="545" fontSize="26" fill="#12355b" fontFamily="sans-serif" textAnchor="middle">
          Schematic horizontal axis — see caption
        </text>
        <text
          x="52"
          y="335"
          fontSize="26"
          fill="#12355b"
          fontFamily="sans-serif"
          textAnchor="middle"
          transform="rotate(-90 52 335)"
        >
          Schematic vertical axis — see caption
        </text>
        <text x="700" y="200" fontSize="27" fill="#0f766e" fontFamily="sans-serif">
          Schematic trend
        </text>
      </>
    )
  } else if (['cross-section', 'map', 'orbit', 'timeline'].includes(kind)) {
    body = (
      <>
        {[0, 1, 2, 3].map((i) => {
          const y = 200 + ((h >> i) % 3) * 45
          const ht = 300 - ((h >> i) % 3) * 45
          return (
            <g key={i}>
              <rect
                x={90 + i * 235}
                y={y}
                width="205"
                height={ht}
                rx="14"
                fill={i % 2 ? '#0f766e' : '#d97706'}
                opacity="0.72"
              />
              <text
                x={192 + i * 235}
                y={y + 44}
                fontSize="25"
                fill="#ffffff"
                fontFamily="sans-serif"
                textAnchor="middle"
              >
                {`Part ${i + 1} of 4`}
              </text>
            </g>
          )
        })}
        <text x="536" y="560" fontSize="26" fill="#12355b" fontFamily="sans-serif" textAnchor="middle">
          Schematic layout — full description in the caption below
        </text>
      </>
    )
  } else {
    body = (
      <>
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect
              x={70 + i * 245}
              y="245"
              width="200"
              height="150"
              rx="16"
              fill="#fffdf8"
              stroke="#0f766e"
              strokeWidth="5"
            />
            <text
              x={170 + i * 245}
              y="330"
              fontSize="26"
              fill="#12355b"
              fontFamily="sans-serif"
              textAnchor="middle"
            >
              {`Step ${i + 1} of 4`}
            </text>
            {i < 3 && (
              <text x={272 + i * 245} y="335" fontSize="46" fill="#b45309" textAnchor="middle">
                →
              </text>
            )}
          </g>
        ))}
        <text x="536" y="480" fontSize="26" fill="#12355b" fontFamily="sans-serif" textAnchor="middle">
          Schematic sequence — full description in the caption below
        </text>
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
