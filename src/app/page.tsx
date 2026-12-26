import type { Metadata } from 'next'
import { headers } from 'next/headers'
import Header from '@/components/Header/Header'
import About from '@/components/About/About'
import Experience from '@/components/Experience/Experience'
import HighlightedProjects from '@/components/HighlightedProjects/HighlightedProjects'
import StudyGate from '@/components/Study/StudyGate'
import StudyHub from '@/components/Study/StudyHub'
import CookingHub from '@/components/Cooking/CookingHub'
import { EtchHome } from '@/components/Etch/EtchApp'
import { WritingIndex } from '@/components/Writing/WritingApp'
import { ApologeticsHome } from '@/components/Apologetics/ApologeticsApp'
import {
  TravelBlocked,
  TravelHome,
  TravelUnavailable,
} from '@/components/Travel/TravelApp'
import { getIdentity } from '@/lib/travel/auth'
import { loadPortalData, loadTripDetail } from '@/lib/travel/data-server'
import { nextUpcomingLeg } from '@/lib/travel/data'
import { SERIES_DEK, SERIES_TITLE } from '@/lib/writing/series'
import { listRecipeSummaries } from '@/lib/cooking/recipes-server'
import {
  isApologeticsHost,
  isCookingHost,
  isEtchHost,
  isStudyHost,
  isTravelHost,
  isWritingHost,
} from '@/lib/study/hosts'
import { NAV_ENTRIES } from '@/lib/study/sections'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const host = (await headers()).get('host') ?? ''
  if (isTravelHost(host)) {
    // Bare title only: no trip details in metadata, ever.
    return {
      title: 'Travel',
      description: 'Private travel portal.',
      robots: { index: false, follow: false },
    }
  }
  if (isCookingHost(host)) {
    return {
      title: 'Cooking',
      description: 'Recipes, cooked step by step.',
      robots: { index: false, follow: false },
    }
  }
  if (isWritingHost(host)) {
    return {
      title: `Writing · ${SERIES_TITLE}`,
      description: SERIES_DEK,
      robots: { index: false, follow: false },
    }
  }
  if (isApologeticsHost(host)) {
    return {
      title: 'Apologetics',
      description:
        'Apologetics training for Christians: argument-shaped units, flashcards, quiz, and practice judged on accuracy and gentleness.',
      robots: { index: false, follow: false },
    }
  }
  if (isEtchHost(host)) {
    return {
      title: 'Etch',
      description: 'Visual microlearning: two-minute diagram-first lessons.',
      robots: { index: false, follow: false },
    }
  }
  if (isStudyHost(host)) {
    return {
      title: 'Study Hub',
      description: `Study hub: ${NAV_ENTRIES.map((entry) =>
        entry.label.toLowerCase(),
      ).join(', ')}.`, 
      robots: { index: false, follow: false },
    }
  }
  return {}
}

/**
 * One root route, six hosts: writing subdomains serve the Writing
 * series index, apologetics subdomains the apologetics home,
 * cooking subdomains the cooking hub, etch
 * subdomains the Etch home, study subdomains the study hub, main
 * hosts the homepage.
 */
export default async function Home() {
  const requestHeaders = await headers()
  const host = requestHeaders.get('host') ?? ''
  if (isTravelHost(host)) {
    const identity = await getIdentity(requestHeaders)
    if (!identity || identity.role !== 'owner') return <TravelBlocked />
    const result = await loadPortalData(identity)
    if (!result.ok) return <TravelUnavailable error={result.error} />
    const nextLegs: Record<
      string,
      { departsAt: string; label: string } | null
    > = {}
    for (const trip of result.data.trips) {
      const detail = await loadTripDetail(identity, trip.id)
      const next =
        detail.ok && detail.data
          ? nextUpcomingLeg(detail.data.legs)
          : undefined
      nextLegs[trip.id] = next
        ? {
            departsAt: next.departsAt,
            label: `Next: ${next.flightNumber || next.airline} ${next.fromCode} → ${next.toCode}`,
          }
        : null
    }
    return (
      <TravelHome identity={identity} data={result.data} nextLegs={nextLegs} />
    )
  }
  if (isWritingHost(host)) {
    return <WritingIndex host={host} />
  }
  if (isApologeticsHost(host)) {
    return <ApologeticsHome homeHref="/" />
  }
  if (isEtchHost(host)) {
    return <EtchHome />
  }
  if (isCookingHost(host)) {
    return <CookingHub initial={await listRecipeSummaries()} />
  }
  if (isStudyHost(host)) {
    return (
      <StudyGate
        title="Study"
        intro={
          <p>
            Vetted-source study sections with plans, flashcards, quiz,
            and practice. Everything is open to browse — sign in only
            to save and sync progress.
          </p>
        }
      >
        <StudyHub />
      </StudyGate>
    )
  }
  return (
    <>
      <Header />
      <main className="content">
        <About />
        <Experience />
        <HighlightedProjects />
      </main>
    </>
  )
}
