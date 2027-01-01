import { CitationLine } from '@/components/Study/CitationLine'
import type { HistoryMap as HistoryMapData } from '@/lib/history/types'
/** Original schematic map: places/routes computed from cited unit
 * data, certainty declared per place, no traced boundaries and no
 * tile dependency. Text alternative lists every place, so the map
 * is fully usable without vision or at 390px. */
const CERTAINTY_LABEL = { attested: 'Attested location', approximate: 'Approximate location', contested: 'Contested location' } as const
export function HistoryMap({ map }: { map: HistoryMapData }) {
  return (
    <section aria-labelledby="history-map-title" className="history-map">
      <h2 id="history-map-title">{map.title}</h2>
      <p className="history-meta">{map.dateLabel}<CitationLine item={map} /></p>
      <p>{map.caveat}</p>
      <svg viewBox="0 0 100 56" role="img" aria-label={`${map.title}, ${map.dateLabel}. Schematic only; places listed in text below.`} className="history-map-svg">
        {map.routes?.map((route, i) => <line key={i} x1={12 + i * 8} y1={44} x2={88 - i * 8} y2={12} className="history-map-route" />)}
        {map.places.map((place, i) => {
          const x = 10 + (i % 4) * 27; const y = 12 + Math.floor(i / 4) * 28
          return (<g key={place.name}><circle cx={x} cy={y} r={place.certainty === 'attested' ? 2.4 : 3.2} className={`history-map-point history-map-${place.certainty}`} /><text x={x + 3.5} y={y + 1} className="history-map-label">{place.name}</text></g>)
        })}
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
