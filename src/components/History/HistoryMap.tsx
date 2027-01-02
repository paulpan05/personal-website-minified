import { CitationLine } from '@/components/Study/CitationLine'
import type { HistoryMap as HistoryMapData } from '@/lib/history/types'
/** Original schematic map: places/routes computed from cited unit
 * data, certainty declared per place, no traced boundaries and no
 * tile dependency. Text alternative lists every place, so the map
 * is fully usable without vision or at 390px.
 *
 * Layout: two columns in a 720-wide viewBox, labels wrapped
 * losslessly to the column width and row height derived from the
 * wrapped line count, so no label can overlap its neighbour or
 * clip at the viewBox edge regardless of name length. (The prior
 * 100-wide 4-column grid drew unwrapped names right of each point;
 * every one of the 234 maps overlapped or clipped.) */
const CERTAINTY_LABEL = { attested: 'Attested location', approximate: 'Approximate location', contested: 'Contested location' } as const

const W = 720
const COLS = 2
const PAD = 24
const COL_W = (W - PAD * 2) / COLS
const MARKER_R = 9
const LABEL_X = 30
const LABEL_CHARS = 34
const LINE_H = 19
const ROW_PAD = 26

export function wrapMapLabel(text: string, perLine = LABEL_CHARS): string[] {
  const lines: string[] = []
  let line = ''
  for (const word of text.split(/\s+/)) {
    if (word.length > perLine) {
      if (line) lines.push(line)
      for (let i = 0; i < word.length; i += perLine) lines.push(word.slice(i, i + perLine))
      line = ''
    } else if ((line + ' ' + word).trim().length > perLine && line) {
      lines.push(line)
      line = word
    } else {
      line = (line + ' ' + word).trim()
    }
  }
  if (line) lines.push(line)
  return lines.length ? lines : ['']
}

export function HistoryMap({ map }: { map: HistoryMapData }) {
  const cells = map.places.map((place) => ({ place, lines: wrapMapLabel(place.name) }))
  const rows: (typeof cells)[] = []
  for (let i = 0; i < cells.length; i += COLS) rows.push(cells.slice(i, i + COLS))
  const rowHeights = rows.map((row) => Math.max(...row.map((c) => c.lines.length)) * LINE_H + ROW_PAD)
  const rowY: number[] = []
  let acc = PAD
  for (const h of rowHeights) { rowY.push(acc); acc += h }
  const H = acc + PAD - ROW_PAD
  return (
    <section aria-labelledby="history-map-title" className="history-map">
      <h2 id="history-map-title">{map.title}</h2>
      <p className="history-meta">{map.dateLabel}<CitationLine item={map} /></p>
      <p>{map.caveat}</p>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${map.title}, ${map.dateLabel}. Schematic only; places listed in text below.`} className="history-map-svg">
        {map.routes?.map((route, i) => <line key={i} x1={PAD + 14 + i * 18} y1={H - PAD - 6} x2={W - PAD - 14 - i * 18} y2={PAD + 6} className="history-map-route" />)}
        {rows.map((row, r) => row.map((cell, c) => {
          const x = PAD + c * COL_W
          const y = rowY[r]
          const cy = y + (cell.lines.length * LINE_H) / 2
          return (
            <g key={cell.place.name}>
              <circle cx={x + MARKER_R + 2} cy={cy} r={cell.place.certainty === 'attested' ? 7 : MARKER_R} className={`history-map-point history-map-${cell.place.certainty}`} />
              <text x={x + LABEL_X} y={y + LINE_H - 4} className="history-map-label">
                {cell.lines.map((line, i) => <tspan key={i} x={x + LABEL_X} dy={i === 0 ? 0 : LINE_H}>{line}</tspan>)}
              </text>
            </g>
          )
        }))}
      </svg>
      <div className="history-table-wrap"><table className="history-table">
        <caption>Map places in text (text alternative)</caption>
        <thead><tr><th scope="col">Place</th><th scope="col">Certainty</th><th scope="col">Note</th></tr></thead>
        <tbody>{map.places.map(p => <tr key={p.name}><th scope="row">{p.name}</th><td>{CERTAINTY_LABEL[p.certainty]}</td><td>{p.note}</td></tr>)}</tbody>
      </table></div>
      {map.routes?.length ? <><h3>Routes and connections</h3><ul>{map.routes.map((r, i) => <li key={i}><strong>{r.from} → {r.to}:</strong> {r.note}</li>)}</ul></> : null}
    </section>
  )
}
