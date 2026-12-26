'use client'

import { useState, useSyncExternalStore } from 'react'
import type { PackingItem } from '@/lib/travel/data'

/** Live countdown to the next leg; renders a stable label first. */
function subscribeMinute(onChange: () => void): () => void {
  const timer = setInterval(onChange, 30_000)
  return () => clearInterval(timer)
}

export function Countdown({ targetIso, label }: { targetIso: string; label: string }) {
  const minute = useSyncExternalStore(
    subscribeMinute,
    () => Math.floor(Date.now() / 30_000),
    () => null,
  )
  const now = minute === null ? null : minute * 30_000
  if (now === null) return <span className="travel-countdown">{label}</span>
  const diffMs = new Date(targetIso).getTime() - now
  if (diffMs <= 0) return <span className="travel-countdown">{label}: departed</span>
  const totalMinutes = Math.floor(diffMs / 60_000)
  const days = Math.floor(totalMinutes / 1440)
  const hours = Math.floor((totalMinutes % 1440) / 60)
  const minutes = totalMinutes % 60
  const parts = [
    days > 0 ? `${days}d` : null,
    hours > 0 || days > 0 ? `${hours}h` : null,
    `${minutes}m`,
  ].filter(Boolean)
  return (
    <span className="travel-countdown">
      {label} in {parts.join(' ')}
    </span>
  )
}

/**
 * Packing checklist with persisted state. Optimistic toggle with
 * rollback + visible error on failure; checkbox is the control,
 * label tap target is the full row.
 */
export function PackingChecklist({ items }: { items: PackingItem[] }) {
  const [state, setState] = useState(items)
  const [error, setError] = useState<string | null>(null)
  const packedCount = state.filter((i) => i.packed).length

  async function toggle(item: PackingItem) {
    const next = !item.packed
    setError(null)
    setState((prev) =>
      prev.map((i) => (i.id === item.id ? { ...i, packed: next } : i)),
    )
    try {
      const res = await fetch('/api/travel/packing', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ itemId: item.id, packed: next }),
      })
      if (!res.ok) throw new Error(`save failed (${res.status})`)
    } catch {
      setState((prev) =>
        prev.map((i) => (i.id === item.id ? { ...i, packed: item.packed } : i)),
      )
      setError('Could not save — check connection and tap again.')
    }
  }

  if (state.length === 0) return <p className="travel-empty">No packing items yet.</p>
  return (
    <div>
      <p className="travel-meta">
        {packedCount} of {state.length} packed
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
                checked={item.packed}
                onChange={() => void toggle(item)}
              />
              <span className={item.packed ? 'travel-packed' : undefined}>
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
