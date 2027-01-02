import type { ReactNode } from 'react'

/**
 * Home-depth standard (UI convergence, Jan 2, 2027): a surface home
 * is section cards like the Study hub — title, blurb, counts — not
 * every unit expanded down the page. The unit list lives one
 * disclosure deep in a native <details> whose summary is the same
 * pill control as the rest of the Study form, so the full list is
 * still in the DOM (find-in-page expands it, links stay crawlable)
 * without making the home thousands of pixels tall.
 *
 * Search, plan controls, and continue/start links stay OUTSIDE the
 * disclosure on every surface; only the unit list folds. Callers
 * pass a label naming the section/plan ("Units in Mechanics") so
 * repeated summaries stay distinguishable to assistive tech, and
 * keep their own list markup/status badges as children.
 *
 * Deliberately not a client component: server homes (Earth,
 * Geography) and client homes share it without pulling the
 * StudyForm client bundle into server-rendered pages.
 */
export function SectionUnitsDetails({
  label,
  count,
  countLabel,
  children,
}: {
  /** Summary text, naming the section or plan the list belongs to. */
  label: string
  count: number
  /** Noun for the count, e.g. "units" (default), "modules", "topics". */
  countLabel?: string
  children: ReactNode
}) {
  if (count === 0) return null
  return (
    <details className="sf-unit-details">
      <summary>
        <span>{label}</span>
        <span className="sf-meta">
          {count} {countLabel ?? (count === 1 ? 'unit' : 'units')}
        </span>
      </summary>
      {children}
    </details>
  )
}
