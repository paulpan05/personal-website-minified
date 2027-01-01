import type { UnitDiagram } from '@/lib/earth-astronomy/types'

/**
 * Original schematic SVG generated from a diagram's kind + spec,
 * ported from scripts/gen_lecture_scripts.py `svg_diagram` so the
 * page figure matches the lecture slide figure: label fragments are
 * split from the spec text, geometry is seeded deterministically by
 * unit+diagram id. The spec is internal compose data (axes, units,
 * series, values/formula) and is never rendered to students: the
 * finished caption field renders under the figure, the alt field is
 * the accessible description, and in-figure labels are short cleaned
 * fragments of the spec's data description.
 */

/** Strip compose-instruction voice from a spec fragment for use as a
 * short in-figure label; the fragment's data content stays. */
function cleanLabel(t: string): string {
  return t
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/^(schematic|illustrative|plot|figure|diagram|chart|map|profile|cross-section|timeline|spectrum|orbit diagram)\s*:\s*/i, '')
    .replace(/^(x|y)([- ]axis)?\s*:\s*/i, '')
    .replace(/^(label|mark|annotate|shade|show|draw|plot|state|note|indicate|highlight)\s+(the\s+|a\s+)?/i, '')
    .replace(/\.$/, '')
    .trim()
}

function trunc(t: string, n: number): string {
  const clean = t.replace(/\s+/g, ' ').trim()
  if (clean.length <= n) return clean
  const cut = clean.slice(0, n - 1)
  const at = cut.lastIndexOf(' ')
  return `${at > 0 ? cut.slice(0, at) : cut}…`
}

/** Deterministic seed hash (same role as the md5 prefix in Python). */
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
  const frags = diagram.spec
    .split(/[;,]/)
    .map((f) => cleanLabel(f))
    .filter((f) => f.length > 3)
    .slice(0, 4)
  while (frags.length < 4) frags.push(diagram.title)
  const labels = frags.map((f) => trunc(f, 26))
  const h = seedHash(seed)
  const kind = diagram.kind

  let body: React.ReactNode
  if (['plot', 'spectrum', 'hr', 'profile', 'lightcurve'].includes(kind)) {
    const pts = Array.from({ length: 8 }, (_, i) => {
      const y = 470 - (((h >> i) % 6) + 2) * 52 - i * 14
      return { x: 150 + i * 105, y }
    })
    body = (
      <>
        <line x1="130" y1="500" x2="990" y2="500" stroke="#12355b" strokeWidth="4" />
        <line x1="130" y1="500" x2="130" y2="110" stroke="#12355b" strokeWidth="4" />
        <polyline
          points={pts.map((p) => `${p.x},${p.y}`).join(' ')}
          fill="none"
          stroke="#0f766e"
          strokeWidth="7"
        />
        {pts.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="9" fill="#b45309" />
        ))}
        <text x="560" y="545" fontSize="26" fill="#12355b" fontFamily="monospace" textAnchor="middle">
          {labels[0]}
        </text>
        <text
          x="52"
          y="310"
          fontSize="26"
          fill="#12355b"
          fontFamily="monospace"
          textAnchor="middle"
          transform="rotate(-90 52 310)"
        >
          {labels[1]}
        </text>
        <text x="700" y="150" fontSize="27" fill="#0f766e" fontFamily="sans-serif">
          {labels[2]}
        </text>
      </>
    )
  } else if (['cross-section', 'map', 'orbit', 'timeline'].includes(kind)) {
    body = (
      <>
        {[0, 1, 2, 3].map((i) => {
          const y = 170 + ((h >> i) % 3) * 55
          const ht = 330 - ((h >> i) % 3) * 55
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
                y={y + 42}
                fontSize="23"
                fill="#ffffff"
                fontFamily="sans-serif"
                textAnchor="middle"
              >
                {labels[i].slice(0, 20)}
              </text>
            </g>
          )
        })}
      </>
    )
  } else {
    body = (
      <>
        {[0, 1, 2, 3].map((i) => {
          const words = labels[i].split(' ')
          const lines: string[] = []
          for (let j = 0; j < Math.min(words.length, 6); j += 2) {
            lines.push(words.slice(j, j + 2).join(' '))
          }
          return (
            <g key={i}>
              <rect
                x={70 + i * 245}
                y="215"
                width="200"
                height="150"
                rx="16"
                fill="#fffdf8"
                stroke="#0f766e"
                strokeWidth="5"
              />
              {lines.slice(0, 3).map((ln, k) => (
                <text
                  key={k}
                  x={170 + i * 245}
                  y={270 + k * 34}
                  fontSize="24"
                  fill="#12355b"
                  fontFamily="sans-serif"
                  textAnchor="middle"
                >
                  {ln}
                </text>
              ))}
              {i < 3 && (
                <text x={272 + i * 245} y="305" fontSize="46" fill="#b45309" textAnchor="middle">
                  →
                </text>
              )}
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
        <text x="60" y="66" fontSize="34" fontWeight="700" fill="#12355b" fontFamily="sans-serif">
          {trunc(diagram.title, 52)}
        </text>
        {body}
      </svg>
      <figcaption>
        <strong>{diagram.title}.</strong> {diagram.caption}
      </figcaption>
    </figure>
  )
}
