'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { CARDS, PRACTICE, UNITS as SYSTEM_DESIGN_UNITS } from '@/lib/study/system-design/content'
import { DSA_EXERCISES, DSA_FLASHCARDS, DSA_UNITS } from '@/lib/dsa/content'
import {
  computeStreak,
  DEFAULT_NEW_CARDS_PER_DAY,
  dueCardCounts,
} from '@/lib/study/polish-logic'
import { loadLocalState } from '@/lib/study/local-state'

type SectionId = 'system-design' | 'dsa'
type ErrorKind = 'auth' | 'server'

interface Summary {
  done: number
  total: number
  dueReviews: number
  newCards: number
  newIncluded: number
  newCardsPerDay: number
  detail: string
  activityDays: string[]
}

interface SectionResult {
  summary: Summary | null
  error: ErrorKind | null
}

interface ContinueTarget {
  href: string
  label: string
  detail: string
}

const SECTION_LABELS: Record<SectionId, string> = {
  'system-design': 'System Design',
  dsa: 'Data Structures & Algorithms',
}

async function fetchSummary(
  section: SectionId,
  total: number,
  totalCards: number,
  settingsPrefix: string,
  detail: (body: Record<string, unknown>) => string,
): Promise<SectionResult> {
  try {
    const res = await fetch(`/api/state?section=${section}`)
    if (!res.ok && res.status !== 401 && res.status !== 403) {
      return { summary: null, error: 'server' }
    }
    // Signed out: summarize local progress; content is public.
    const body = (res.ok
      ? await res.json()
      : loadLocalState(section)) as Record<string, unknown> & {
      topics?: Array<{ status: string }>
      cards?: Array<{ card_id: string; due_at: string }>
      activity?: Array<{ day: string }>
      settings?: Record<string, string>
    }
    const done = (body.topics ?? []).filter((t) => t.status === 'done').length
    const { dueReviews, newCards } = dueCardCounts(
      totalCards,
      body.cards ?? [],
      Date.now(),
    )
    const capRaw = body.settings?.[`${settingsPrefix}newCardsPerDay`]
    const newCardsPerDay =
      capRaw === undefined || Number.isNaN(Number(capRaw))
        ? DEFAULT_NEW_CARDS_PER_DAY
        : Number(capRaw) // 0 = no cap
    return {
      error: null,
      summary: {
        done,
        total,
        dueReviews,
        newCards,
        newIncluded: newCardsPerDay <= 0 ? newCards : Math.min(newCards, newCardsPerDay),
        newCardsPerDay,
        detail: detail(body),
        activityDays: (body.activity ?? []).map((a) => a.day),
      },
    }
  } catch {
    return { summary: null, error: 'server' }
  }
}

/**
 * Most recent local draft problem, if any. Draft keys are
 * `study-draft:<kind>:<itemId>:<language>` with a JSON
 * `{ payload, updatedAt }` value (see draft-logic.ts).
 */
function mostRecentDraft(): ContinueTarget | null {
  const kinds = [
    {
      prefix: 'study-draft:dsa-code:',
      section: 'dsa' as SectionId,
      title: (id: string) => DSA_EXERCISES.find((e) => e.id === id)?.title,
    },
    {
      prefix: 'study-draft:system-design-rubric:',
      section: 'system-design' as SectionId,
      title: (id: string) => PRACTICE.find((p) => p.id === id)?.title,
    },
  ]
  let best: { target: ContinueTarget; updatedMs: number } | null = null
  for (let i = 0; i < window.localStorage.length; i++) {
    const key = window.localStorage.key(i)
    if (!key) continue
    const kind = kinds.find((k) => key.startsWith(k.prefix))
    if (!kind) continue
    const id = key.slice(kind.prefix.length).split(':')[0]
    const title = id ? kind.title(id) : undefined
    if (!id || !title) continue
    try {
      const parsed = JSON.parse(
        window.localStorage.getItem(key) ?? '',
      ) as { updatedAt?: unknown }
      if (typeof parsed.updatedAt !== 'string') continue
      const updatedMs = Date.parse(parsed.updatedAt)
      if (Number.isNaN(updatedMs)) continue
      if (!best || updatedMs > best.updatedMs) {
        best = {
          updatedMs,
          target: {
            href: `/${kind.section}/practice/${id}`,
            label: title,
            detail: `${SECTION_LABELS[kind.section]} draft · last edited ${new Date(updatedMs).toLocaleString()}`,
          },
        }
      }
    } catch {
      // Ignore malformed draft entries; they are not a continue target.
    }
  }
  return best?.target ?? null
}

export default function StudyHub() {
  const [systemDesign, setSystemDesign] = useState<SectionResult>({ summary: null, error: null })
  const [dsa, setDsa] = useState<SectionResult>({ summary: null, error: null })
  const [loaded, setLoaded] = useState(false)
  const [lastTab, setLastTab] = useState<Record<string, string>>({})
  const [continueTarget, setContinueTarget] = useState<ContinueTarget | null>(
    null,
  )

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const readTab = (section: SectionId) =>
        window.localStorage.getItem(`study:last-tab:${section}`) ?? ''
      const tabs: Record<SectionId, string> = {
        'system-design': readTab('system-design'),
        dsa: readTab('dsa'),
      }
      setLastTab(tabs)

      const draft = mostRecentDraft()
      if (draft) {
        setContinueTarget(draft)
        return
      }
      const stored = window.localStorage.getItem('study:last-section')
      const tabbed = (Object.keys(tabs) as SectionId[]).filter(
        (s) => tabs[s],
      )
      const lastSection: SectionId | null =
        stored === 'system-design' || stored === 'dsa'
          ? stored
          : tabbed.length === 1
            ? tabbed[0]
            : null
      if (lastSection) {
        const tab = tabs[lastSection]
        setContinueTarget({
          href: `/${lastSection}${tab && tab !== 'today' ? `?tab=${tab}` : ''}`,
          label: SECTION_LABELS[lastSection],
          detail: tab
            ? `Last visited · ${tab} tab`
            : 'Last visited section',
        })
      }
    })
    return () => cancelAnimationFrame(frame)
  }, [])

  const sectionHref = (section: SectionId) => {
    const tab = lastTab[section]
    return `/${section}${tab && tab !== 'today' ? `?tab=${tab}` : ''}`
  }

  useEffect(() => {
    let cancelled = false
    void (async () => {
      const [systemDesignResult, dsaResult] = await Promise.all([
        fetchSummary('system-design', SYSTEM_DESIGN_UNITS.length, CARDS.length, 'system-design.', (body) => {
          const attempts = (body.rubricAttempts as unknown[]) ?? []
          return attempts.length
            ? `${attempts.length} self-judged rubric attempt${attempts.length === 1 ? '' : 's'}`
            : 'No rubric attempts yet'
        }),
        fetchSummary('dsa', DSA_UNITS.length, DSA_FLASHCARDS.length, 'dsa.', (body) => {
          const subs =
            (body.submissions as Array<{
              verdict: string
              exercise_id: string
            }>) ?? []
          const solved = new Set(
            subs
              .filter((s) => s.verdict === 'accepted')
              .map((s) => s.exercise_id),
          )
          return `${solved.size}/${DSA_EXERCISES.length} exercises accepted`
        }),
      ])
      if (!cancelled) {
        setSystemDesign(systemDesignResult)
        setDsa(dsaResult)
        setLoaded(true)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  // Activity is shared across sections; union both responses in case
  // one section failed to load.
  const activityDays = [
    ...(systemDesign.summary?.activityDays ?? []),
    ...(dsa.summary?.activityDays ?? []),
  ]
  const streak =
    loaded && (systemDesign.summary || dsa.summary)
      ? computeStreak(activityDays, new Date().toISOString().slice(0, 10))
      : null

  const card = (
    href: string,
    title: string,
    blurb: string,
    result: SectionResult,
  ) => {
    const { summary, error } = result
    const heldBack = summary ? summary.newCards - summary.newIncluded : 0
    return (
      <article className="study-hub-card">
        <h2>
          <Link href={href}>{title}</Link>
        </h2>
        <p>{blurb}</p>
        {!loaded ? (
          <>
            <span className="sr-only" role="status">
              Loading progress…
            </span>
            <div className="study-skeleton" aria-hidden="true">
              <span />
              <span />
            </div>
          </>
        ) : summary ? (
          <>
            <p className="study-unit-meta">
              {summary.done}/{summary.total} units done ·{' '}
              {summary.dueReviews} due review
              {summary.dueReviews === 1 ? '' : 's'} · {summary.newIncluded}{' '}
              new card{summary.newIncluded === 1 ? '' : 's'} today
              {summary.newCards > 0 &&
                ` (new-card cap ${summary.newCardsPerDay}/day${
                  heldBack > 0 ? `; ${heldBack} more held back` : ''
                })`}
            </p>
            <p className="study-unit-meta">{summary.detail}</p>
          </>
        ) : (
          <p className="study-unit-meta" role="alert">
            {error === 'auth'
              ? 'Progress unavailable.'
              : 'Progress unavailable (server error) — your saved progress is unaffected.'}
          </p>
        )}
        <p>
          <Link href={href} className="study-hub-open">
            Open {title} →
          </Link>
        </p>
      </article>
    )
  }

  return (
    <div className="study-study">
      {continueTarget && (
        <article className="study-continue">
          <p className="study-unit-meta">Continue where you left off</p>
          <h2>
            <Link href={continueTarget.href}>{continueTarget.label} →</Link>
          </h2>
          <p className="study-unit-meta">{continueTarget.detail}</p>
        </article>
      )}
      {streak !== null && (
        <p className="study-streak" role="status">
          {streak > 0
            ? `${streak}-day study streak`
            : 'No active streak — study today to start one.'}
        </p>
      )}
      <div className="study-hub-grid">
        {card(
          sectionHref('system-design'),
          'System Design',
          'Vetted-source curriculum (DDIA, papers, RFCs, official docs) with Normal and Accelerated plans, flashcards, quiz, and practice self-judged against rubrics. The Primer stays a checklist only.',
          systemDesign,
        )}
        {card(
          sectionHref('dsa'),
          'Data Structures & Algorithms',
          'Vetted-source curriculum (CLRS, Sedgewick & Wayne, MIT OCW) with Normal and Accelerated plans, flashcards, quiz, and original coding exercises judged in C++, Java, Python, Go, and JavaScript.',
          dsa,
        )}
      </div>
      <div className="study-hub-grid">
        <article className="study-hub-card">
          <h2>
            <Link href="/library">Language Library</Link>
          </h2>
          <p>
            Standard-library families (heaps, hash maps, sorting, …)
            generated separately per judge language — imports, constructions,
            calls, and internals from official documentation, with reference
            tables. Each language has its own videos and reference table.
          </p>
          <p>
            <Link href="/library" className="study-hub-open">
              Open Language Library →
            </Link>
          </p>
        </article>
      </div>
      <p className="study-callout">
        ◐ Units and library families carry short + deep-dive lecture
        videos. Signed out, progress stays in this browser; sign in to sync it to your account.
      </p>
    </div>
  )
}
