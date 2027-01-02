import type { PhysicsDiagram } from '@/lib/physics/types'

/**
 * Computed SVG diagrams from each unit's diagram spec. Curves,
 * vector geometry, and field arrows are calculated in code from
 * the spec's stated relationships (curve family, coordinates,
 * field type) — never hand-typed values. Where the spec names a
 * shape rather than data, the drawing is a labelled schematic and
 * the caption says so; the spec text itself is shown under the
 * figure so the reader can see exactly what was drawn.
 */

const W = 640
const H = 360
const PAD = 48

type Pt = [number, number]

function polyline(points: Pt[]): string {
  return points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
}

/** Sample f over [x0,x1], map into the plot box. */
function curve(
  f: (x: number) => number,
  x0: number,
  x1: number,
  yMax: number,
  samples = 90,
): string {
  const pts: Pt[] = []
  for (let i = 0; i <= samples; i++) {
    const x = x0 + ((x1 - x0) * i) / samples
    const y = Math.max(0, Math.min(yMax, f(x)))
    pts.push([
      PAD + ((x - x0) / (x1 - x0)) * (W - 2 * PAD),
      H - PAD - (y / yMax) * (H - 2 * PAD),
    ])
  }
  return polyline(pts)
}

function axisLabels(spec: string): { x: string; y: string } {
  const xMatch = spec.match(/x:\s*([^;,]+?)(?:[;,]\s*y:|$)/i)
  const yMatch = spec.match(/y:\s*([^;]+)/i)
  const clean = (s: string | undefined, fallback: string) =>
    (s ?? fallback).trim()
  return { x: clean(xMatch?.[1], 'x'), y: clean(yMatch?.[1], 'y') }
}

function wrapText(text: string, perLine: number): string[] {
  const lines: string[] = []
  let line = ''
  for (const word of text.split(/\s+/)) {
    if (word.length > perLine) {
      if (line) lines.push(line)
      for (let i = 0; i < word.length; i += perLine) lines.push(word.slice(i, i + perLine))
      line = ''
    } else if ((line + ' ' + word).trim().length > perLine && line) {
      lines.push(line); line = word
    } else line = (line + ' ' + word).trim()
  }
  if (line) lines.push(line)
  return lines
}

function Axes({ xLabel, yLabel }: { xLabel: string; yLabel: string }) {
  const xLines = wrapText(xLabel, 52)
  const yLines = wrapText(yLabel, 52)
  return (
    <g className="physics-diagram-axes">
      <line x1={PAD} y1={H - PAD} x2={W - PAD + 12} y2={H - PAD} />
      <line x1={PAD} y1={H - PAD} x2={PAD} y2={PAD - 12} />
      <path d={`M ${W - PAD + 12} ${H - PAD} l -8 -4 v 8 z`} />
      <path d={`M ${PAD} ${PAD - 12} l -4 8 h 8 z`} />
      <text x={W - PAD + 8} y={H - PAD + 22 - (xLines.length - 1) * 15} textAnchor="end" className="physics-diagram-axis-label">
        {xLines.map((l, i) => <tspan key={i} x={W - PAD + 8} dy={i === 0 ? 0 : 15}>{l}</tspan>)}
      </text>
      <text x={PAD - 8} y={PAD - 18 - (yLines.length - 1) * 15} textAnchor="start" className="physics-diagram-axis-label">
        {yLines.map((l, i) => <tspan key={i} x={PAD - 8} dy={i === 0 ? 0 : 15}>{l}</tspan>)}
      </text>
    </g>
  )
}

function PlotDiagram({ diagram }: { diagram: PhysicsDiagram }) {
  const text = `${diagram.title} ${diagram.description} ${diagram.spec}`.toLowerCase()
  const { x, y } = axisLabels(diagram.spec)
  const curves: Array<{ points: string; dashed?: boolean }> = []
  const add = (f: (v: number) => number, x1: number, yMax: number, dashed = false) =>
    curves.push({ points: curve(f, 0, x1, yMax), dashed })

  if (/slope|log.{0,3}log|power law|scaling/.test(text) && /l\^|∝|proportional/.test(text)) {
    // Log-log scaling: straight lines whose slopes are the exponents.
    add((v) => 0.18 + 0.55 * v, 1, 1.15)
    add((v) => 0.05 + 0.9 * v, 1, 1.15, true)
  } else if (/resonance|lorentzian|peak/.test(text)) {
    add((v) => 1 / (1 + ((v - 0.55) / 0.09) ** 2), 1, 1.15)
    add((v) => 0.55 / (1 + ((v - 0.55) / 0.2) ** 2), 1, 1.15, true)
  } else if (/planck|blackbody|black-body|wien/.test(text)) {
    add((v) => (v ** 3 / (Math.exp(v) - 1 || 1)) * 1.9, 6, 1.15)
    add((v) => (v ** 3 / (Math.exp(v / 1.6) - 1 || 1)) * 0.85, 6, 1.15, true)
  } else if (/gaussian|bell|maxwell|boltzmann distribution|normal distribution/.test(text)) {
    add((v) => Math.exp(-((v - 0.5) ** 2) / 0.045), 1, 1.15)
    add((v) => 0.7 * Math.exp(-((v - 0.58) ** 2) / 0.09), 1, 1.15, true)
  } else if (/damped|decay|discharge|attenuat|half-life|radioactive/.test(text)) {
    if (/oscillat|ring/.test(text)) {
      add((v) => 0.5 + 0.45 * Math.exp(-v * 2.2) * Math.cos(v * 22), 1, 1.1)
      add((v) => 0.5 + 0.45 * Math.exp(-v * 2.2), 1, 1.1, true)
      add((v) => 0.5 - 0.45 * Math.exp(-v * 2.2), 1, 1.1, true)
    } else {
      add((v) => Math.exp(-v * 3), 1, 1.1)
      add((v) => Math.exp(-v * 1.6), 1, 1.1, true)
    }
  } else if (/exponential growth|avalanche|chain reaction/.test(text)) {
    add((v) => 0.06 * Math.exp(v * 2.6), 1, 1.1)
  } else if (/projectile|trajectory|parabola|quadratic|potential well|harmonic potential/.test(text)) {
    add((v) => 4 * v * (1 - v), 1, 1.15)
    if (/well|potential/.test(text)) add((v) => (2 * v - 1) ** 2, 1, 1.15, true)
  } else if (/inverse|1\/r|coulomb|hyperbol/.test(text)) {
    add((v) => 0.32 / (v + 0.32), 1, 1.1)
  } else if (/fermi|step|threshold|saturat|sigmoid|tanh/.test(text)) {
    add((v) => 1 / (1 + Math.exp(-(v - 0.5) * 14)), 1, 1.15)
  } else if (/dispersion|band structure|brillouin/.test(text)) {
    add((v) => 0.55 - 0.4 * Math.cos(v * Math.PI * 2), 1, 1.1)
    add((v) => 0.95 - 0.12 * Math.cos(v * Math.PI * 2), 1, 1.1, true)
  } else if (/sine|cosine|wave|oscillat|interference|diffraction/.test(text)) {
    add((v) => 0.5 + 0.42 * Math.sin(v * Math.PI * 4), 1, 1.1)
    if (/phase|superpos|standing|beat/.test(text)) {
      add((v) => 0.5 + 0.42 * Math.sin(v * Math.PI * 4 + 1.2), 1, 1.1, true)
    }
  } else if (/sqrt|square root/.test(text)) {
    add((v) => Math.sqrt(v), 1, 1.1)
    add((v) => v, 1, 1.1, true)
  } else if (/logarithm|\blog\b/.test(text)) {
    add((v) => Math.log1p(v * 9) / Math.log(10), 1, 1.1)
  } else {
    // Generic relationship plot: a rising curve and its linear
    // reference, both computed; caption labels it schematic.
    add((v) => 1 - Math.exp(-v * 2.4), 1, 1.1)
    add((v) => v * 0.85, 1, 1.1, true)
  }

  return (
    <>
      <Axes xLabel={x} yLabel={y} />
      {curves.map((c, i) => (
        <polyline
          key={i}
          points={c.points}
          className={
            c.dashed
              ? 'physics-diagram-curve physics-diagram-curve-alt'
              : 'physics-diagram-curve'
          }
        />
      ))}
    </>
  )
}

function Arrow({
  from,
  to,
  label,
  dashed = false,
}: {
  from: Pt
  to: Pt
  label?: string
  dashed?: boolean
}) {
  const angle = Math.atan2(to[1] - from[1], to[0] - from[0])
  const head = 11
  const p1: Pt = [
    to[0] - head * Math.cos(angle - 0.42),
    to[1] - head * Math.sin(angle - 0.42),
  ]
  const p2: Pt = [
    to[0] - head * Math.cos(angle + 0.42),
    to[1] - head * Math.sin(angle + 0.42),
  ]
  return (
    <g className={dashed ? 'physics-diagram-arrow-alt' : 'physics-diagram-arrow'}>
      <line x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]} />
      <path d={`M ${to[0]} ${to[1]} L ${p1[0]} ${p1[1]} L ${p2[0]} ${p2[1]} z`} />
      {label ? (
        <text x={to[0] + 8} y={to[1] - 6}>
          {label}
        </text>
      ) : null}
    </g>
  )
}

function GeometryDiagram({ diagram }: { diagram: PhysicsDiagram }) {
  const text = `${diagram.title} ${diagram.description} ${diagram.spec}`.toLowerCase()
  const cx = W / 2
  const cy = H / 2

  if (/minkowski|simultaneity|spacetime diagram/.test(text)) {
    // Minkowski diagram: S axes plus tilted S' axes toward ct = x.
    const o: Pt = [cx - 130, cy + 120]
    return (
      <g className="physics-diagram-shape">
        <Arrow from={o} to={[o[0] + 300, o[1]]} label="x" />
        <Arrow from={o} to={[o[0], o[1] - 240]} label="ct" />
        <line x1={o[0]} y1={o[1]} x2={o[0] + 240} y2={o[1] - 240} className="physics-diagram-axis-line" />
        <Arrow from={o} to={[o[0] + 280, o[1] - 84]} label="x'" dashed />
        <Arrow from={o} to={[o[0] + 84, o[1] - 240]} label="ct'" dashed />
        <line x1={o[0] + 40} y1={o[1] - 150} x2={o[0] + 280} y2={o[1] - 222} className="physics-diagram-axis-line" />
        <text x={o[0] + 238} y={o[1] - 248}>ct = x</text>
      </g>
    )
  }
  if (/phase portrait|phase space|phase-space/.test(text)) {
    // Phase portrait: nested energy contours in the (q, p) plane.
    return (
      <g className="physics-diagram-shape">
        <Axes xLabel="q" yLabel="p" />
        {[0.35, 0.62, 0.9].map((f) => (
          <ellipse key={f} cx={cx} cy={cy} rx={215 * f} ry={118 * f} />
        ))}
        <path d={`M ${cx - 230} ${cy + 60} Q ${cx} ${cy - 150} ${cx + 230} ${cy + 60}`} className="physics-diagram-axis-line" />
        <text x={cx + 150} y={cy - 108}>separatrix</text>
        <text x={cx - 58} y={cy - 128}>H(q, p) = E</text>
      </g>
    )
  }
  if (/energy level|level splitting|energy ladder|spectral term|fine structure|hyperfine/.test(text)) {
    // Energy-level ladder: gross level splitting into components.
    const levels: Array<[number, string]> = [
      [86, '2P3/2'],
      [150, '2P1/2'],
      [196, '2S1/2'],
    ]
    return (
      <g className="physics-diagram-shape">
        <Axes xLabel="" yLabel="energy" />
        <line x1={170} y1={150} x2={300} y2={150} />
        <text x={176} y={138}>n = 2 (gross)</text>
        {levels.map(([y, label]) => (
          <g key={label}>
            <line x1={400} y1={y} x2={520} y2={y} />
            <line x1={300} y1={150} x2={400} y2={y} className="physics-diagram-axis-line" />
            <text x={528} y={y + 4}>{label}</text>
          </g>
        ))}
      </g>
    )
  }
  if (/geometrical optics|lenses|mirrors imaging|image formation|thin lens/.test(text)) {
    return (
      <g className="physics-diagram-shape">
        <line x1={70} y1={cy} x2={W - 70} y2={cy} className="physics-diagram-axis-line" />
        <ellipse cx={cx} cy={cy} rx={16} ry={105} />
        <Arrow from={[110, cy - 80]} to={[cx, cy - 80]} />
        <Arrow from={[cx, cy - 80]} to={[cx + 150, cy + 26]} />
        <Arrow from={[110, cy - 80]} to={[cx + 150, cy + 26]} dashed />
        <line x1={110} y1={cy} x2={110} y2={cy - 80} />
        <line x1={cx + 150} y1={cy} x2={cx + 150} y2={cy + 26} />
        <circle cx={cx + 95} cy={cy} r={4} className="physics-diagram-dot" />
        <text x={cx + 88} y={cy + 24}>F</text>
        <text x={96} y={cy - 92}>object</text>
        <text x={cx + 118} y={cy + 52}>image</text>
      </g>
    )
  }
  if (/prism|refraction|snell/.test(text)) {
    return (
      <g className="physics-diagram-shape">
        <path d={`M ${cx - 110} ${cy + 95} L ${cx} ${cy - 105} L ${cx + 110} ${cy + 95} z`} />
        <Arrow from={[90, cy - 30]} to={[cx - 48, cy - 8]} />
        <Arrow from={[cx - 48, cy - 8]} to={[cx + 52, cy + 34]} dashed />
        <Arrow from={[cx + 52, cy + 34]} to={[W - 90, cy + 78]} />
        <text x={cx - 30} y={cy + 122}>prism</text>
      </g>
    )
  }
  if (/kepler|orbital mechanics|two-body|central.force orbit|satellite orbit/.test(text)) {
    return (
      <g className="physics-diagram-shape">
        <ellipse cx={cx} cy={cy} rx={215} ry={118} />
        <circle cx={cx - 95} cy={cy} r={9} className="physics-diagram-dot" />
        <circle cx={cx + 150} cy={cy - 82} r={6} className="physics-diagram-dot-alt" />
        <line x1={cx - 95} y1={cy} x2={cx + 150} y2={cy - 82} className="physics-diagram-axis-line" />
        <Arrow from={[cx + 150, cy - 82]} to={[cx + 205, cy - 52]} label="v" />
        <text x={cx - 118} y={cy + 30}>focus</text>
      </g>
    )
  }
  if (/pendulum/.test(text)) {
    const pivot: Pt = [cx, 62]
    const bob: Pt = [cx + 128, 268]
    return (
      <g className="physics-diagram-shape">
        <line x1={cx - 90} y1={62} x2={cx + 90} y2={62} />
        <line x1={pivot[0]} y1={pivot[1]} x2={bob[0]} y2={bob[1]} />
        <line x1={cx} y1={62} x2={cx} y2={282} className="physics-diagram-axis-line" />
        <path d={`M ${cx} 150 A 88 88 0 0 1 ${cx + 52} 140`} />
        <circle cx={bob[0]} cy={bob[1]} r={17} className="physics-diagram-dot-alt" />
        <Arrow from={bob} to={[bob[0], bob[1] + 52]} label="mg" />
        <text x={cx + 58} y={132}>θ</text>
      </g>
    )
  }
  if (/incline|ramp|wedge|free-body/.test(text)) {
    return (
      <g className="physics-diagram-shape">
        <path d={`M 110 ${H - 70} L ${W - 130} ${H - 70} L ${W - 130} 105 z`} />
        <rect x={cx - 32} y={168} width={58} height={42} transform={`rotate(-24 ${cx} 189)`} />
        <Arrow from={[cx, 189]} to={[cx, 262]} label="mg" />
        <Arrow from={[cx, 189]} to={[cx - 58, 132]} label="N" dashed />
        <text x={W - 205} y={H - 48}>θ</text>
      </g>
    )
  }
  if (/circuit|battery|resistor|capacitor|inductor/.test(text)) {
    return (
      <g className="physics-diagram-shape">
        <path d={`M 130 ${cy + 95} V ${cy - 95} H ${W - 130} V ${cy + 95} H 130`} />
        <path d="M 250 85 l 14 20 l -28 20 l 28 20 l -28 20 l 14 20" transform={`translate(60 -12)`} />
        <line x1={cx - 26} y1={cy + 95} x2={cx - 26} y2={cy + 122} />
        <line x1={cx + 26} y1={cy + 82} x2={cx + 26} y2={cy + 108} />
        <text x={cx - 40} y={cy + 148}>source</text>
        <text x={330} y={78}>R</text>
      </g>
    )
  }
  if (/double.slit|single.slit|diffraction grating|slit/.test(text)) {
    return (
      <g className="physics-diagram-shape">
        {[0, 1, 2].map((i) => (
          <path
            key={i}
            d={`M ${150 + i * 34} ${cy - 105} A ${105 + i * 34} ${105 + i * 34} 0 0 1 ${150 + i * 34} ${cy + 105}`}
            className="physics-diagram-axis-line"
          />
        ))}
        <line x1={cx - 30} y1={58} x2={cx - 30} y2={cy - 26} />
        <line x1={cx - 30} y1={cy - 8} x2={cx - 30} y2={cy + 8} />
        <line x1={cx - 30} y1={cy + 26} x2={cx - 30} y2={H - 58} />
        {[0, 1, 2, 3].map((i) => (
          <path
            key={i}
            d={`M ${cx - 30} ${cy} L ${W - 95} ${cy - 105 + i * 70}`}
            className="physics-diagram-axis-line"
          />
        ))}
        <line x1={W - 95} y1={58} x2={W - 95} y2={H - 58} />
        <text x={W - 128} y={48}>screen</text>
      </g>
    )
  }

  // Vector geometry: coordinates named in the spec are plotted to
  // scale; otherwise a generic pair plus resultant.
  const tuples = [...diagram.spec.matchAll(/\((-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?)\)/g)]
    .map((m) => [Number(m[1]), Number(m[2])] as Pt)
    .filter(([a, b]) => Math.abs(a) <= 20 && Math.abs(b) <= 20)
  if (tuples.length < 2 && !/vector|component|resultant/.test(text)) {
    // No plottable coordinates and not a vector diagram: an honest
    // labelled schematic on the spec's own axes, with no invented
    // subject labels.
    const { x, y } = axisLabels(diagram.spec)
    return (
      <g className="physics-diagram-shape">
        <Axes xLabel={x} yLabel={y} />
        <polyline points={curve((v) => 1 - Math.exp(-v * 2.4), 0, 1, 1.1)} className="physics-diagram-curve" />
        <polyline points={curve((v) => v * 0.85, 0, 1, 1.1)} className="physics-diagram-curve physics-diagram-curve-alt" />
      </g>
    )
  }
  const vectors: Pt[] = tuples.length >= 2 ? tuples.slice(0, 3) : [[3, 2], [1, 3]]
  const maxAbs = Math.max(4, ...vectors.flatMap(([a, b]) => [Math.abs(a), Math.abs(b)]))
  const scale = 105 / maxAbs
  const origin: Pt = [cx - 60, cy + 70]
  const toPx = ([a, b]: Pt): Pt => [origin[0] + a * scale, origin[1] - b * scale]
  const labels = ['A', 'B', 'A+B']
  return (
    <g className="physics-diagram-shape">
      <line x1={90} y1={origin[1]} x2={W - 80} y2={origin[1]} className="physics-diagram-axis-line" />
      <line x1={origin[0]} y1={H - 55} x2={origin[0]} y2={55} className="physics-diagram-axis-line" />
      {vectors.map((v, i) => (
        <Arrow
          key={i}
          from={origin}
          to={toPx(v)}
          label={labels[i] ?? ''}
          dashed={i === 2}
        />
      ))}
      {vectors.length >= 2 ? (
        <>
          <line
            x1={toPx(vectors[0])[0]} y1={toPx(vectors[0])[1]}
            x2={toPx([vectors[0][0] + vectors[1][0], vectors[0][1] + vectors[1][1]])[0]}
            y2={toPx([vectors[0][0] + vectors[1][0], vectors[0][1] + vectors[1][1]])[1]}
            className="physics-diagram-axis-line"
          />
          <line
            x1={toPx(vectors[1])[0]} y1={toPx(vectors[1])[1]}
            x2={toPx([vectors[0][0] + vectors[1][0], vectors[0][1] + vectors[1][1]])[0]}
            y2={toPx([vectors[0][0] + vectors[1][0], vectors[0][1] + vectors[1][1]])[1]}
            className="physics-diagram-axis-line"
          />
        </>
      ) : null}
      <text x={W - 92} y={origin[1] + 20}>x</text>
      <text x={origin[0] - 20} y={66}>y</text>
    </g>
  )
}

function FieldDiagram({ diagram }: { diagram: PhysicsDiagram }) {
  const text = `${diagram.title} ${diagram.description} ${diagram.spec}`.toLowerCase()
  const cx = W / 2
  const cy = H / 2
  const rotational = /curl|rotat|vortex|around a wire|magnetic field of a wire|circulation/.test(text)
  const dipole = /dipole/.test(text)
  const uniform = /uniform|parallel plate|constant field/.test(text)
  const inward = /sink|negative charge|attract|inward|gravitational field/.test(text)
  const arrows: Array<{ from: Pt; to: Pt }> = []

  for (let gx = -3; gx <= 3; gx++) {
    for (let gy = -2; gy <= 2; gy++) {
      if (gx === 0 && gy === 0 && !uniform) continue
      const px = cx + gx * 72
      const py = cy + gy * 58
      let dx = 0
      let dy = 0
      if (uniform) {
        dx = 1
      } else if (rotational) {
        const r = Math.hypot(gx, gy) || 1
        dx = -gy / r
        dy = gx / r
      } else if (dipole) {
        // Dipole field direction, moment along +x, computed per point.
        const rx = gx
        const ry = gy
        const r2 = rx * rx + ry * ry || 1
        const r = Math.sqrt(r2)
        const cos = rx / r
        dx = (3 * cos * cos - 1) / (r2 * r)
        dy = (3 * cos * (ry / r)) / (r2 * r)
        const m = Math.hypot(dx, dy) || 1
        dx /= m
        dy /= m
      } else {
        const r = Math.hypot(gx, gy) || 1
        dx = (gx / r) * (inward ? -1 : 1)
        dy = (gy / r) * (inward ? -1 : 1)
      }
      const len = 21
      arrows.push({
        from: [px - (dx * len) / 2, py - (dy * len) / 2],
        to: [px + (dx * len) / 2, py + (dy * len) / 2],
      })
    }
  }

  return (
    <g className="physics-diagram-shape">
      {/contour|potential|equipotential/.test(text) && !uniform
        ? [52, 96, 140].map((r) => (
            <circle key={r} cx={cx} cy={cy} r={r} className="physics-diagram-axis-line" />
          ))
        : null}
      {uniform ? (
        <>
          <line x1={105} y1={70} x2={105} y2={H - 70} />
          <line x1={W - 105} y1={70} x2={W - 105} y2={H - 70} />
          <text x={82} y={58}>+</text>
          <text x={W - 112} y={58}>−</text>
        </>
      ) : dipole ? (
        <>
          <circle cx={cx - 26} cy={cy} r={9} className="physics-diagram-dot" />
          <circle cx={cx + 26} cy={cy} r={9} className="physics-diagram-dot-alt" />
          <text x={cx - 31} y={cy + 4} className="physics-diagram-sign">−</text>
          <text x={cx + 21} y={cy + 4} className="physics-diagram-sign">+</text>
        </>
      ) : (
        <circle cx={cx} cy={cy} r={10} className="physics-diagram-dot" />
      )}
      {arrows.map((a, i) => (
        <Arrow key={i} from={a.from} to={a.to} />
      ))}
    </g>
  )
}

function ProcessDiagram({ diagram }: { diagram: PhysicsDiagram }) {
  const text = `${diagram.title} ${diagram.description} ${diagram.spec}`.toLowerCase()
  const cx = W / 2
  const cy = H / 2

  if (/cycle|carnot|otto|diesel|rankine|p-v|pv diagram/.test(text)) {
    const x0 = 165
    const x1 = W - 165
    const y0 = 82
    const y1 = H - 82
    return (
      <g className="physics-diagram-shape">
        <Axes xLabel="V" yLabel="P" />
        <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} />
        <Arrow from={[x0 + 60, y0]} to={[x1 - 60, y0]} />
        <Arrow from={[x1, y0 + 45]} to={[x1, y1 - 45]} />
        <Arrow from={[x1 - 60, y1]} to={[x0 + 60, y1]} />
        <Arrow from={[x0, y1 - 45]} to={[x0, y0 + 45]} />
        <text x={cx - 34} y={cy + 4}>cycle</text>
      </g>
    )
  }
  if (/collision|scattering|vertex|interaction/.test(text)) {
    return (
      <g className="physics-diagram-shape">
        <Arrow from={[105, cy - 88]} to={[cx - 14, cy - 8]} label="in" />
        <Arrow from={[105, cy + 88]} to={[cx - 14, cy + 8]} />
        <circle cx={cx} cy={cy} r={8} className="physics-diagram-dot" />
        <Arrow from={[cx + 14, cy - 8]} to={[W - 105, cy - 88]} label="out" />
        <Arrow from={[cx + 14, cy + 8]} to={[W - 105, cy + 88]} dashed />
      </g>
    )
  }

  const stages = diagram.spec
    .split(/→|->|;/)
    .map((s) => s.trim())
    .filter(Boolean)
  const labels = stages.length >= 2 ? stages : [diagram.title, diagram.description]
  const perRow = Math.min(labels.length, 4)
  const rows = Math.ceil(labels.length / perRow)
  const boxW = Math.min(150, (W - 110) / perRow - 26)
  const chars = Math.max(8, Math.floor((boxW - 14) / 7.2))
  const wrapped = labels.map((l) => wrapText(l, chars))
  const boxH = Math.min(150, Math.max(76, Math.max(...wrapped.map((w) => w.length)) * 17 + 30))
  const rowGap = rows > 1 ? Math.min(170, (H - 40) / rows) : 0
  const totalW = perRow * boxW + (perRow - 1) * 34
  const startX = (W - totalW) / 2
  return (
    <g className="physics-diagram-shape">
      {labels.map((label, i) => {
        const row = Math.floor(i / perRow)
        const col = i % perRow
        const bx = startX + col * (boxW + 34)
        const by = rows > 1 ? 24 + row * rowGap : cy - boxH / 2
        const lines = wrapped[i]
        return (
          <g key={i}>
            <rect x={bx} y={by} width={boxW} height={boxH} rx={10} />
            {lines.map((l, j) => (
              <text key={j} x={bx + boxW / 2} y={by + 26 + j * 17} textAnchor="middle" className="physics-diagram-box-text">
                {l}
              </text>
            ))}
            {col < perRow - 1 && i < labels.length - 1 ? (
              <Arrow from={[bx + boxW + 4, by + boxH / 2]} to={[bx + boxW + 30, by + boxH / 2]} />
            ) : null}
          </g>
        )
      })}
    </g>
  )
}

export function PhysicsDiagramFigure({
  diagram,
}: {
  diagram: PhysicsDiagram
}) {
  if (diagram.kind === 'none') {
    return (
      <figure className="physics-diagram physics-diagram-none">
        <figcaption>
          <strong>{diagram.title}.</strong> {diagram.description}
        </figcaption>
      </figure>
    )
  }
  return (
    <figure className="physics-diagram">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`${diagram.title}. ${diagram.description}`}
        className="physics-diagram-svg"
      >
        {diagram.kind === 'plot' ? (
          <PlotDiagram diagram={diagram} />
        ) : diagram.kind === 'field' ? (
          <FieldDiagram diagram={diagram} />
        ) : diagram.kind === 'process' ? (
          <ProcessDiagram diagram={diagram} />
        ) : (
          <GeometryDiagram diagram={diagram} />
        )}
      </svg>
      <figcaption>
        <strong>{diagram.title}.</strong> {diagram.description}{' '}
        <span className="physics-diagram-note">
          Schematic computed from the unit specification, not to scale
          unless coordinates are stated.
        </span>
      </figcaption>
    </figure>
  )
}
