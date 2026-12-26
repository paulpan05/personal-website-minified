'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import type { DestinationSummary, PrepItem } from '@/lib/travel/data'
import { filterDestinations } from '@/lib/travel/destinations'

/**
 * Destination browser: search + region/status filters over the
 * server-rendered summaries. Counts are derived from the data,
 * never hardcoded.
 */
export function DestinationBrowser({
  summaries,
}: {
  summaries: DestinationSummary[]
}) {
  const [query, setQuery] = useState('')
  const [region, setRegion] = useState('')
  const [status, setStatus] = useState('')
  const [origin, setOrigin] = useState('')
  const regions = useMemo(
    () => [...new Set(summaries.map((s) => s.destination.region))].sort(),
    [summaries],
  )
  const statuses = useMemo(
    () => [...new Set(summaries.map((s) => s.destination.status))].sort(),
    [summaries],
  )
  const origins = useMemo(
    () => [...new Set(summaries.map((s) => s.destination.origin))].sort(),
    [summaries],
  )
  const visible = useMemo(() => {
    const matched = new Set(
      filterDestinations(
        summaries.map((s) => s.destination),
        { query, region, status, origin },
      ).map((d) => d.id),
    )
    return summaries.filter((s) => matched.has(s.destination.id))
  }, [summaries, query, region, status, origin])

  return (
    <div>
      <div className="travel-filters">
        <label>
          Search destinations
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="City, country, keyword…"
          />
        </label>
        <label>
          Region
          <select value={region} onChange={(e) => setRegion(e.target.value)}>
            <option value="">All regions</option>
            {regions.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </label>
        <label>
          Prep status
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">All statuses</option>
            {statuses.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <label>
          Origin
          <select value={origin} onChange={(e) => setOrigin(e.target.value)}>
            <option value="">All origins</option>
            {origins.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p className="travel-meta">
        {visible.length} of {summaries.length} destinations ·{' '}
        {
          summaries.filter((s) => s.destination.origin === 'objective-registry')
            .length
        }{' '}
        objective-registry ·{' '}
        {
          summaries.filter((s) => s.destination.origin === 'owner-interest')
            .length
        }{' '}
        owner-interest
      </p>
      {visible.length === 0 ? (
        <p className="travel-empty">
          No destinations match. Clear the search or filters.
        </p>
      ) : (
        <ul className="travel-cards">
          {visible.map(
            ({ destination: d, prepDone, prepTotal, knowledgeCount, placeCount }) => (
              <li key={d.id} className="travel-card">
                <p className="travel-meta">
                  {d.region} · {d.country} · {d.status} · {d.origin}
                </p>
                <h2>
                  <Link href={`/destinations/${d.id}`}>
                    {d.name}
                    {d.localName && d.localName !== d.name
                      ? ` ${d.localName}`
                      : ''}
                  </Link>
                </h2>
                <p>{d.summary}</p>
                <p className="travel-meta">
                  Prep {prepDone}/{prepTotal} · {knowledgeCount} knowledge ·{' '}
                  {placeCount} places
                  {d.recheck ? ' · recheck before relying' : ''}
                </p>
              </li>
            ),
          )}
        </ul>
      )}
    </div>
  )
}

/**
 * Destination prep checklist with persisted state. Optimistic
 * toggle with rollback + visible error on failure.
 */
export function PrepChecklist({ items }: { items: PrepItem[] }) {
  const [state, setState] = useState(items)
  const [error, setError] = useState<string | null>(null)
  const doneCount = state.filter((i) => i.done).length

  async function toggle(item: PrepItem) {
    const next = !item.done
    setError(null)
    setState((prev) =>
      prev.map((i) => (i.id === item.id ? { ...i, done: next } : i)),
    )
    try {
      const res = await fetch('/api/travel/prep', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ itemId: item.id, done: next }),
      })
      if (!res.ok) throw new Error(`save failed (${res.status})`)
    } catch {
      setState((prev) =>
        prev.map((i) => (i.id === item.id ? { ...i, done: item.done } : i)),
      )
      setError('Could not save — check connection and tap again.')
    }
  }

  if (state.length === 0) return <p className="travel-empty">No prep items yet.</p>
  return (
    <div>
      <p className="travel-meta">
        {doneCount} of {state.length} prepped
      </p>
      {error ? (
        <p className="travel-error" role="alert">
          {error}
        </p>
      ) : null}
      <ul className="travel-packing">
        {state.map((item) => (
          <li key={item.id}>
            <label className="travel-packing-row">
              <input
                type="checkbox"
                checked={item.done}
                onChange={() => void toggle(item)}
              />
              <span className={item.done ? 'travel-packed' : undefined}>
                {item.label}
              </span>
              <span className="travel-meta">{item.category}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  )
}
