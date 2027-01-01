import type { HistoryTimelineEvent } from '@/lib/history/types'
/** Dated timeline computed from unit data; ordered list is the
 * accessible form, visual rail is decorative enhancement. */
export function Timeline({ events }: { events: HistoryTimelineEvent[] }) {
  return (
    <section aria-labelledby="history-timeline-title" className="history-timeline">
      <h2 id="history-timeline-title">Timeline</h2>
      <ol>{events.map((e, i) => <li key={i}><span className="history-timeline-date">{e.dateLabel}</span> <strong>{e.label}</strong> — {e.note}</li>)}</ol>
    </section>
  )
}
