'use client'

import type { StudyUnit, UnitFigure } from '@/lib/study/types'
import { Formula } from './Formula'

/**
 * Plain-language entry layer: rendered first in a unit's Learn
 * detail, before assigned reading and the study layer. Same shape
 * across units — why it matters, the plain answer, what the learner
 * can say, what not to claim, where it lands.
 */
export function EconomicsUnitEntry({ unit }: { unit: StudyUnit }) {
  const entry = unit.entry
  if (!entry) return null
  return (
    <section className="econ-entry" aria-label="Plain-language entry">
      <p>
        <strong>Why this matters:</strong> {entry.why}
      </p>
      <p>
        <strong>The plain answer:</strong> {entry.plainAnswer}
      </p>
      <div className="econ-entry-columns">
        <div>
          <h5>You can say</h5>
          <ul>
            {entry.canSay.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h5>Do not claim</h5>
          <ul>
            {entry.shouldNotClaim.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
      <p>
        <strong>Where it lands:</strong> {entry.whereItLands}
      </p>
      {(unit.mathTier || unit.jel?.length || unit.prerequisites?.length) && (
        <p className="study-unit-meta">
          {unit.mathTier ? `Math tier ${unit.mathTier}` : ''}
          {unit.jel?.length ? ` · JEL ${unit.jel.join(', ')}` : ''}
          {unit.prerequisites?.length
            ? ` · Prerequisites: ${unit.prerequisites.join(', ')}`
            : ''}
        </p>
      )}
    </section>
  )
}

/**
 * Figure: inline SVG line plot when the data table is numeric x/y,
 * always with the description as caption, the alt text, and the full
 * data table (visible for table figures, in a disclosure for
 * diagrams) so the figure is never the only carrier of the numbers.
 */
export function EconomicsFigure({ figure }: { figure: UnitFigure }) {
  const [header, ...rows] = figure.dataTable
  const numericRows = rows
    .map((row) => row.map((cell) => Number(cell)))
    .filter((row) => row.length >= 2 && row.every((n) => Number.isFinite(n)))
  const showPlot =
    figure.kind === 'diagram' && numericRows.length >= 2 && header.length >= 2
  return (
    <figure className="econ-figure">
      {showPlot && <FigurePlot rows={numericRows} alt={figure.alt} />}
      <figcaption>
        {figure.description}{' '}
        <span className="study-unit-meta">{figure.alt}</span>
      </figcaption>
      {figure.kind === 'table' ? (
        <FigureTable header={header} rows={rows} />
      ) : (
        <details>
          <summary>Figure data table</summary>
          <FigureTable header={header} rows={rows} />
        </details>
      )}
    </figure>
  )
}

function FigureTable({
  header,
  rows,
}: {
  header: Array<string | number>
  rows: Array<Array<string | number>>
}) {
  return (
    <div className="econ-table-scroll">
      <table className="econ-table">
        <thead>
          <tr>
            {header.map((cell, i) => (
              <th key={i} scope="col">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function FigurePlot({ rows, alt }: { rows: number[][]; alt: string }) {
  const width = 520
  const height = 260
  const pad = 36
  const xs = rows.map((r) => r[0])
  const ys = rows.map((r) => r[1])
  const xMin = Math.min(...xs)
  const xMax = Math.max(...xs)
  const yMin = Math.min(...ys, 0)
  const yMax = Math.max(...ys)
  const xScale = (x: number) =>
    pad + ((x - xMin) / (xMax - xMin || 1)) * (width - pad * 2)
  const yScale = (y: number) =>
    height - pad - ((y - yMin) / (yMax - yMin || 1)) * (height - pad * 2)
  const points = rows
    .map((r) => `${xScale(r[0]).toFixed(1)},${yScale(r[1]).toFixed(1)}`)
    .join(' ')
  return (
    <svg
      className="econ-figure-plot"
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={alt}
      preserveAspectRatio="xMidYMid meet"
    >
      <line
        x1={pad}
        y1={height - pad}
        x2={width - pad}
        y2={height - pad}
        className="econ-figure-axis"
      />
      <line
        x1={pad}
        y1={pad}
        x2={pad}
        y2={height - pad}
        className="econ-figure-axis"
      />
      <polyline points={points} className="econ-figure-line" fill="none" />
      {rows.map((r, i) => (
        <circle
          key={i}
          cx={xScale(r[0])}
          cy={yScale(r[1])}
          r={3.5}
          className="econ-figure-point"
        />
      ))}
      <text x={pad} y={height - 10} className="econ-figure-label">
        {xMin}
      </text>
      <text x={width - pad} y={height - 10} textAnchor="end" className="econ-figure-label">
        {xMax}
      </text>
      <text x={6} y={pad} className="econ-figure-label">
        {yMax}
      </text>
      <text x={6} y={height - pad} className="econ-figure-label">
        {yMin}
      </text>
    </svg>
  )
}

/**
 * Study-layer extras after the lecture slot: formulas (KaTeX),
 * figure, worked example, and dated facts with vintage/jurisdiction.
 */
export function EconomicsUnitExtras({ unit }: { unit: StudyUnit }) {
  const hasFormulas = (unit.formulas?.length ?? 0) > 0
  const hasDated = (unit.datedFacts?.length ?? 0) > 0
  if (!hasFormulas && !unit.figure && !unit.workedExample && !hasDated) {
    return null
  }
  return (
    <>
      {hasFormulas && (
        <>
          <h4>Formulas</h4>
          <ul className="econ-formula-list">
            {unit.formulas!.map((formula) => (
              <li key={formula.tex}>
                <Formula tex={formula.tex} spoken={formula.spoken} display />
                <span className="study-unit-meta">{formula.meaning}</span>
              </li>
            ))}
          </ul>
        </>
      )}
      {unit.figure && (
        <>
          <h4>Figure</h4>
          <EconomicsFigure figure={unit.figure} />
        </>
      )}
      {unit.workedExample && (
        <>
          <h4>Worked example — {unit.workedExample.title}</h4>
          <ol>
            {unit.workedExample.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <p>
            <strong>Result:</strong> {unit.workedExample.result}
          </p>
        </>
      )}
      {hasDated && (
        <>
          <h4>Dated facts</h4>
          <ul>
            {unit.datedFacts!.map((fact) => (
              <li key={`${fact.value}-${fact.vintage}`}>
                {fact.value}{' '}
                <span className="study-unit-meta">
                  ({fact.source}; vintage {fact.vintage}; {fact.jurisdiction})
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  )
}
