'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import {
  computeStreak,
  DEFAULT_NEW_CARDS_PER_DAY,
  dueCardCounts,
} from '@/lib/study/polish-logic'
import { loadLocalState } from '@/lib/study/local-state'
import {
  GPU_PLATFORMS_DEF,
  LIBRARY_DEF,
  SECTION_REGISTRY,
  isStudySection,
  practiceRoute,
  sectionDef,
  settingsPrefix,
  type StudySection,
} from '@/lib/study/sections'
import { parsePracticeDraftKind } from '@/lib/study/draft-logic'
import { HUB_SECTIONS } from '@/components/Study/hub-sections'
import {
  fetchVideoMetadata,
  flattenLectureMap,
  lectureCountsLine,
  lectureTierCounts,
  type VideoMetadata,
} from '@/lib/study/lectures'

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

async function fetchSummary(section: StudySection): Promise<SectionResult> {
  const content = HUB_SECTIONS[section]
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
      content.cardCount,
      body.cards ?? [],
      Date.now(),
    )
    const capRaw =
      body.settings?.[`${settingsPrefix(section)}newCardsPerDay`]
    const newCardsPerDay =
      capRaw === undefined || Number.isNaN(Number(capRaw))
        ? DEFAULT_NEW_CARDS_PER_DAY
        : Number(capRaw) // 0 = no cap
    return {
      error: null,
      summary: {
        done,
        total: content.unitCount,
        dueReviews,
        newCards,
        newIncluded: newCardsPerDay <= 0 ? newCards : Math.min(newCards, newCardsPerDay),
        newCardsPerDay,
        detail: content.detail(body),
        activityDays: (body.activity ?? []).map((a) => a.day),
      },
    }
  } catch {
    return { summary: null, error: 'server' }
  }
}

/**
 * Most recent local draft problem, if any. Draft keys are
 * `study-draft:<section>-<practice>:<itemId>:<language>` with a JSON
 * `{ payload, updatedAt }` value (see draft-logic.ts); the section
 * and practice kind come from the registry-derived kind.
 */
function mostRecentDraft(): ContinueTarget | null {
  let best: { target: ContinueTarget; updatedMs: number } | null = null
  for (let i = 0; i < window.localStorage.length; i++) {
    const key = window.localStorage.key(i)
    if (!key?.startsWith('study-draft:')) continue
    const rest = key.slice('study-draft:'.length)
    const kindEnd = rest.indexOf(':')
    if (kindEnd < 0) continue
    const parsed = parsePracticeDraftKind(rest.slice(0, kindEnd))
    // Apologetics drafts belong to their own hosts, not the hub.
    if (!parsed || parsed.section === 'apologetics') continue
    const id = rest.slice(kindEnd + 1).split(':')[0]
    const title = id
      ? HUB_SECTIONS[parsed.section].practiceTitle[parsed.practice]?.(id)
      : undefined
    if (!id || !title) continue
    try {
      const draft = JSON.parse(
        window.localStorage.getItem(key) ?? '',
      ) as { updatedAt?: unknown }
      if (typeof draft.updatedAt !== 'string') continue
      const updatedMs = Date.parse(draft.updatedAt)
      if (Number.isNaN(updatedMs)) continue
      if (!best || updatedMs > best.updatedMs) {
        best = {
          updatedMs,
          target: {
            href: practiceRoute(parsed.section, id),
            label: title,
            detail: `${sectionDef(parsed.section).label} draft · last edited ${new Date(updatedMs).toLocaleString()}`,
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
  const [results, setResults] = useState<
    Partial<Record<StudySection, SectionResult>>
  >({})
  const [loaded, setLoaded] = useState(false)
  const [lastTab, setLastTab] = useState<Record<string, string>>({})
  const [continueTarget, setContinueTarget] = useState<ContinueTarget | null>(
    null,
  )
  const [videoMetadata, setVideoMetadata] = useState<VideoMetadata | null>(
    null,
  )

  useEffect(() => {
    let cancelled = false
    void fetchVideoMetadata().then((metadata) => {
      if (!cancelled) setVideoMetadata(metadata)
    })
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const tabs: Record<string, string> = {}
      for (const section of SECTION_REGISTRY) {
        tabs[section.id] =
          window.localStorage.getItem(`study:last-tab:${section.id}`) ?? ''
      }
      setLastTab(tabs)

      const draft = mostRecentDraft()
      if (draft) {
        setContinueTarget(draft)
        return
      }
      const stored = window.localStorage.getItem('study:last-section')
      const tabbed = SECTION_REGISTRY.map((s) => s.id).filter((s) => tabs[s])
      const lastSection: StudySection | null = isStudySection(stored)
        ? stored
        : tabbed.length === 1
          ? tabbed[0]
          : null
      if (lastSection) {
        const tab = tabs[lastSection]
        setContinueTarget({
          href: `${sectionDef(lastSection).route}${tab && tab !== 'today' ? `?tab=${tab}` : ''}`,
          label: sectionDef(lastSection).label,
          detail: tab
            ? `Last visited · ${tab} tab`
            : 'Last visited section',
        })
      }
    })
    return () => cancelAnimationFrame(frame)
  }, [])

  const sectionHref = (section: StudySection) => {
    const tab = lastTab[section]
    return `${sectionDef(section).route}${tab && tab !== 'today' ? `?tab=${tab}` : ''}`
  }

  useEffect(() => {
    let cancelled = false
    void (async () => {
      const entries = await Promise.all(
        SECTION_REGISTRY.map(
          async (section) =>
            [section.id, await fetchSummary(section.id)] as const,
        ),
      )
      if (!cancelled) {
        setResults(Object.fromEntries(entries))
        setLoaded(true)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  // Activity is shared across sections; union every response in case
  // one section failed to load.
  const activityDays = SECTION_REGISTRY.flatMap(
    (section) => results[section.id]?.summary?.activityDays ?? [],
  )
  const streak =
    loaded &&
    SECTION_REGISTRY.some((section) => results[section.id]?.summary)
      ? computeStreak(activityDays, new Date().toISOString().slice(0, 10))
      : null

  const card = (
    key: string,
    href: string,
    title: string,
    blurb: string,
    result: SectionResult,
    lectureLine: string | null = null,
  ) => {
    const { summary, error } = result
    const heldBack = summary ? summary.newCards - summary.newIncluded : 0
    return (
      <article key={key} className="study-hub-card">
        <h2>
          <Link href={href}>{title}</Link>
        </h2>
        <p>{blurb}</p>
        {lectureLine && <p className="study-unit-meta">{lectureLine}</p>}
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
        {SECTION_REGISTRY.map((section) =>
          card(
            section.id,
            sectionHref(section.id),
            section.label,
            section.blurb,
            results[section.id] ?? { summary: null, error: null },
            lectureCountsLine(
              lectureTierCounts(videoMetadata?.lectures[section.id]),
            ),
          ),
        )}
        <article className="study-hub-card">
          <h2>
            <Link href={GPU_PLATFORMS_DEF.route}>{GPU_PLATFORMS_DEF.label}</Link>
          </h2>
          <p>{GPU_PLATFORMS_DEF.blurb}</p>
          {lectureCountsLine(
            lectureTierCounts(flattenLectureMap(videoMetadata?.gpuPlatforms)),
          ) && (
            <p className="study-unit-meta">
              {lectureCountsLine(
                lectureTierCounts(
                  flattenLectureMap(videoMetadata?.gpuPlatforms),
                ),
              )}
            </p>
          )}
          <p>
            <Link href={GPU_PLATFORMS_DEF.route} className="study-hub-open">
              Open {GPU_PLATFORMS_DEF.label} →
            </Link>
          </p>
        </article>
        <article className="study-hub-card">
          <h2>
            <Link href={LIBRARY_DEF.route}>{LIBRARY_DEF.label}</Link>
          </h2>
          <p>{LIBRARY_DEF.blurb}</p>
          {lectureCountsLine(
            lectureTierCounts(flattenLectureMap(videoMetadata?.library)),
          ) && (
            <p className="study-unit-meta">
              {lectureCountsLine(
                lectureTierCounts(flattenLectureMap(videoMetadata?.library)),
              )}
            </p>
          )}
          <p>
            <Link href={LIBRARY_DEF.route} className="study-hub-open">
              Open {LIBRARY_DEF.label} →
            </Link>
          </p>
        </article>
      </div>
      <p className="study-callout">
        ◐ Lecture videos accompany units and library families where
        uploaded.
        Signed out, progress stays in this browser; sign in to sync it to your account.
      </p>
    </div>
  )
}
