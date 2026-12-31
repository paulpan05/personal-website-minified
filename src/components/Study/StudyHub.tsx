'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import {
  computeStreak,
  DEFAULT_NEW_CARDS_PER_DAY,
  dueCardCounts,
  introducedTodayKey,
  newCardAllowance,
} from '@/lib/study/polish-logic'
import { loadLocalState } from '@/lib/study/local-state'
import { signedInProbe } from '@/lib/study/session-probe'
import {
  GPU_PLATFORMS_DEF,
  LIBRARY_DEF,
  SECTION_REGISTRY,
  practiceRoute,
  sectionDef,
  settingsPrefix,
  type StudySection,
} from '@/lib/study/sections'
import { parsePracticeDraftKind } from '@/lib/study/draft-logic'
import {
  destinationDetail,
  destinationHref,
  isVisitSection,
  readDestination,
  visitSectionDef,
  type LastDestination,
  type VisitSection,
} from '@/lib/study/last-visit'
import type { HubSectionData } from '@/components/Study/hub-sections'
import {
  fetchVideoMetadataResult,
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

function detailLine(
  content: HubSectionData,
  body: Record<string, unknown>,
): string {
  const attempts = (body.rubricAttempts as unknown[]) ?? []
  const parts: string[] = []
  if (content.exerciseCount > 0) {
    const subs =
      (body.submissions as Array<{ verdict: string; exercise_id: string }>) ??
      []
    const solved = new Set(
      subs.filter((x) => x.verdict === 'accepted').map((x) => x.exercise_id),
    )
    parts.push(`${solved.size}/${content.exerciseCount} exercises accepted`)
  }
  if (content.hasRubric) {
    parts.push(
      content.exerciseCount > 0
        ? `${attempts.length} rubric attempt${attempts.length === 1 ? '' : 's'}`
        : attempts.length
          ? `${attempts.length} self-judged rubric attempt${attempts.length === 1 ? '' : 's'}`
          : 'No rubric attempts yet',
    )
  }
  return parts.join(' · ')
}

async function fetchSummary(
  section: StudySection,
  content: HubSectionData,
): Promise<SectionResult> {
  try {
    // Signed out: summarize local progress without a 401 request.
    const res =
      (await signedInProbe()) === false
        ? null
        : await fetch(`/api/state?section=${section}`)
    if (res && !res.ok && res.status !== 401 && res.status !== 403) {
      return { summary: null, error: 'server' }
    }
    const body = (res?.ok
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
    // Cards already introduced today count against the cap (F-21):
    // same allowance formula as the section queue.
    const introducedToday =
      Number(
        window.localStorage.getItem(introducedTodayKey(section, Date.now())) ??
          0,
      ) || 0
    return {
      error: null,
      summary: {
        done,
        total: content.unitCount,
        dueReviews,
        newCards,
        newIncluded: newCardAllowance(newCardsPerDay, introducedToday, newCards),
        newCardsPerDay,
        detail: detailLine(content, body),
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
function mostRecentDraft(
  data: Record<StudySection, HubSectionData>,
): (ContinueTarget & { updatedMs: number }) | null {
  let best: { target: ContinueTarget & { updatedMs: number }; updatedMs: number } | null = null
  for (let i = 0; i < window.localStorage.length; i++) {
    const key = window.localStorage.key(i)
    if (!key?.startsWith('study-draft:')) continue
    const rest = key.slice('study-draft:'.length)
    const kindEnd = rest.indexOf(':')
    if (kindEnd < 0) continue
    const parsed = parsePracticeDraftKind(rest.slice(0, kindEnd))
    // Apologetics/Physics drafts belong to their own hosts, not
    // the hub.
    if (
      !parsed ||
      parsed.section === 'apologetics' ||
      parsed.section === 'physics'
    )
      continue
    const parts = rest.slice(kindEnd + 1).split(':')
    const id = parts[0]
    const language = parts[1] ?? ''
    const title = id
      ? data[parsed.section].practiceTitles[parsed.practice]?.[id]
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
            href: `${practiceRoute(parsed.section, id)}${language ? `?language=${encodeURIComponent(language)}` : ''}`,
            label: title,
            detail: `${sectionDef(parsed.section).label} draft${language ? ` (${language})` : ''} · last edited ${new Date(updatedMs).toLocaleString()}`,
            updatedMs,
          },
        }
      }
    } catch {
      // Ignore malformed draft entries; they are not a continue target.
    }
  }
  return best?.target ?? null
}

export function StudyHubIntro() {
  const [signedIn, setSignedIn] = useState<boolean | null>(null)
  useEffect(() => {
    let cancelled = false
    void signedInProbe().then((v) => {
      if (!cancelled) setSignedIn(v)
    })
    return () => {
      cancelled = true
    }
  }, [])
  if (signedIn === null) return null
  if (signedIn) {
    return (
      <p>
        Signed in — your progress is saved to your account and syncs
        across devices and domains.
      </p>
    )
  }
  return (
    <p>
      Signed out, your progress is saved in this browser, on this
      domain only — progress saved here will not appear on the mirror
      domain, or on another device. <Link href="/sign-in">Sign in</Link>{' '}
      to save it to your account and sync it across devices and
      domains; you are asked before this browser&apos;s progress merges
      into your account.
    </p>
  )
}

export default function StudyHub({
  data,
}: {
  data: Record<StudySection, HubSectionData>
}) {
  const [results, setResults] = useState<
    Partial<Record<StudySection, SectionResult>>
  >({})
  const [loaded, setLoaded] = useState(false)
  const [destinations, setDestinations] = useState<
    Partial<Record<VisitSection, LastDestination>>
  >({})
  const [continueTarget, setContinueTarget] = useState<ContinueTarget | null>(
    null,
  )
  const [videoMetadata, setVideoMetadata] = useState<VideoMetadata | null>(
    null,
  )
  const [metadataError, setMetadataError] = useState(false)
  // null = session not yet known; copy must not prompt a signed-in
  // learner to sign in (owner screenshot 2026-12-30).
  const [signedIn, setSignedIn] = useState<boolean | null>(null)
  useEffect(() => {
    let cancelled = false
    void signedInProbe().then((v) => {
      if (!cancelled) setSignedIn(v)
    })
    return () => {
      cancelled = true
    }
  }, [])
  const [metadataAttempt, setMetadataAttempt] = useState(0)

  useEffect(() => {
    let cancelled = false
    void fetchVideoMetadataResult().then((result) => {
      if (!cancelled) {
        setVideoMetadata(result.metadata)
        setMetadataError(result.error)
      }
    })
    return () => {
      cancelled = true
    }
  }, [metadataAttempt])

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const found: Partial<Record<VisitSection, LastDestination>> = {}
      const ids: VisitSection[] = [
        ...SECTION_REGISTRY.map((s) => s.id),
        GPU_PLATFORMS_DEF.id,
        LIBRARY_DEF.id,
      ]
      for (const id of ids) {
        const dest = readDestination(id)
        if (dest) found[id] = dest
      }
      setDestinations(found)

      const draft = mostRecentDraft(data)
      const stored = window.localStorage.getItem('study:last-section')
      const visited = ids.filter((id) => found[id])
      const lastSection: VisitSection | null = isVisitSection(stored)
        ? stored
        : visited.length === 1
          ? visited[0]
          : null
      const lastVisitMs = lastSection
        ? Number(window.localStorage.getItem(`study:last-visit:${lastSection}`) ?? 0) || 0
        : 0
      // Most recent activity wins: an old draft must not outrank a
      // section visited after it was edited (F-22).
      if (draft && draft.updatedMs >= lastVisitMs) {
        setContinueTarget(draft)
        return
      }
      if (lastSection) {
        const dest = found[lastSection]
        setContinueTarget({
          href: dest ? destinationHref(dest) : visitSectionDef(lastSection).route,
          label: visitSectionDef(lastSection).label,
          detail: dest ? destinationDetail(dest) : 'Last visited section',
        })
      } else if (draft) {
        setContinueTarget(draft)
      }
    })
    return () => cancelAnimationFrame(frame)
  }, [data])

  const sectionHref = (section: VisitSection) => {
    const dest = destinations[section]
    return dest ? destinationHref(dest) : visitSectionDef(section).route
  }

  useEffect(() => {
    let cancelled = false
    void (async () => {
      const entries = await Promise.all(
        SECTION_REGISTRY.map(
          async (section) =>
            [section.id, await fetchSummary(section.id, data[section.id])] as const,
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
  }, [data])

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

  const firstSection = SECTION_REGISTRY[0]
  return (
    <div className="study-study">
      {!continueTarget && firstSection && (
        <article className="study-continue">
          <p className="study-unit-meta">Start here</p>
          <h2>
            <Link href={sectionHref(firstSection.id)}>
              {firstSection.label} →
            </Link>
          </h2>
          <p className="study-unit-meta">
            Open a section, read today&apos;s first unit, then do its
            cards and practice.{' '}
            {signedIn === null
              ? 'Everything is open to browse and study.'
              : signedIn
                ? 'Your progress syncs to your account.'
                : 'Everything works signed out; progress is kept in this browser until you sign in.'}
          </p>
        </article>
      )}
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
            <Link href={sectionHref(GPU_PLATFORMS_DEF.id)}>{GPU_PLATFORMS_DEF.label}</Link>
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
            <Link href={sectionHref(GPU_PLATFORMS_DEF.id)} className="study-hub-open">
              Open {GPU_PLATFORMS_DEF.label} →
            </Link>
          </p>
        </article>
        <article className="study-hub-card">
          <h2>
            <Link href={sectionHref(LIBRARY_DEF.id)}>{LIBRARY_DEF.label}</Link>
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
            <Link href={sectionHref(LIBRARY_DEF.id)} className="study-hub-open">
              Open {LIBRARY_DEF.label} →
            </Link>
          </p>
        </article>
      </div>
      <p className="study-callout">
        {signedIn === null ? null : signedIn ? (
          <>
            Signed in — progress syncs to your account across devices
            and domains.
          </>
        ) : (
          <>
            Signed out, progress stays in this browser on this domain
            only; <Link href="/sign-in?next=/">sign in</Link> to sync
            it to your account across devices and domains (you will be
            asked before local progress merges).
          </>
        )}
        {metadataError ? (
          <>
            {' '}
            Lecture list failed to load.{' '}
            <button
              type="button"
              onClick={() => setMetadataAttempt((n) => n + 1)}
            >
              Retry
            </button>
          </>
        ) : null}
      </p>
    </div>
  )
}
