'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { UNITS as SD_UNITS } from '@/lib/system-design/content'
import { DSA_UNITS, DSA_EXERCISES } from '@/lib/dsa/content'

interface Summary {
  done: number
  total: number
  dueCards: number
  detail: string
}

async function fetchSummary(
  section: string,
  total: number,
  detail: (body: Record<string, unknown>) => string,
): Promise<Summary | null> {
  try {
    const res = await fetch(`/api/study/state?section=${section}`)
    const body = (await res.json()) as Record<string, unknown> & {
      topics?: Array<{ status: string }>
      cards?: Array<{ due_at: string }>
      error?: string
    }
    if (!res.ok) return null
    const done = (body.topics ?? []).filter((t) => t.status === 'done').length
    return { done, total, dueCards: 0, detail: detail(body) }
  } catch {
    return null
  }
}

export default function StudyHub() {
  const [sd, setSd] = useState<Summary | null>(null)
  const [dsa, setDsa] = useState<Summary | null>(null)
  const [loaded, setLoaded] = useState(false)
  const [lastTab, setLastTab] = useState<Record<string, string>>({})
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const read = (section: string) =>
        window.localStorage.getItem(`study:last-tab:${section}`) ?? ''
      setLastTab({
        'system-design': read('system-design'),
        dsa: read('dsa'),
      })
    })
    return () => cancelAnimationFrame(frame)
  }, [])
  const sectionHref = (section: string) => {
    const tab = lastTab[section]
    return `/study/${section}${tab && tab !== 'today' ? `?tab=${tab}` : ''}`
  }

  useEffect(() => {
    let cancelled = false
    void (async () => {
      const [sdSummary, dsaSummary] = await Promise.all([
        fetchSummary('system-design', SD_UNITS.length, (body) => {
          const attempts = (body.rubricAttempts as unknown[]) ?? []
          return attempts.length
            ? `${attempts.length} rubric-judged attempt${attempts.length === 1 ? '' : 's'}`
            : 'No rubric attempts yet'
        }),
        fetchSummary('dsa', DSA_UNITS.length, (body) => {
          const subs = (body.submissions as Array<{ verdict: string; exercise_id: string }>) ?? []
          const solved = new Set(
            subs.filter((s) => s.verdict === 'accepted').map((s) => s.exercise_id),
          )
          return `${solved.size}/${DSA_EXERCISES.length} exercises accepted`
        }),
      ])
      if (!cancelled) {
        setSd(sdSummary)
        setDsa(dsaSummary)
        setLoaded(true)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  const card = (
    href: string,
    title: string,
    blurb: string,
    summary: Summary | null,
  ) => (
    <article className="sd-hub-card">
      <h2>
        <Link href={href}>{title}</Link>
      </h2>
      <p>{blurb}</p>
      <p className="sd-unit-meta">
        {summary
          ? `${summary.done}/${summary.total} units done · ${summary.detail}`
          : loaded
            ? 'Progress unavailable'
            : 'Loading progress…'}
      </p>
      <p>
        <Link href={href} className="sd-hub-open">
          Open {title} →
        </Link>
      </p>
    </article>
  )

  return (
    <div className="sd-study">
      <div className="sd-hub-grid">
        {card(
          sectionHref('system-design'),
          'System Design',
          'Vetted-source curriculum (DDIA, papers, RFCs, official docs) with Normal and Accelerated plans, flashcards, quiz, and rubric-judged practice. The Primer stays a checklist only.',
          sd,
        )}
        {card(
          sectionHref('dsa'),
          'Data Structures & Algorithms',
          'Vetted-source curriculum (CLRS, Sedgewick & Wayne, MIT OCW) with Normal and Accelerated plans, flashcards, quiz, and original coding exercises judged in C++, Java, Python, Go, and JavaScript.',
          dsa,
        )}
      </div>
      <p className="sd-callout">
        ◐ Lecture videos (generated narrated slides, short + deep-dive per
        unit) arrive in a later phase; each unit already carries its video
        slot. Progress, streak, and settings sync per user in D1.
      </p>
    </div>
  )
}
