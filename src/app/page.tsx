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
import { SERIES_DEK, SERIES_TITLE } from '@/lib/writing/series'
import { listRecipeSummaries } from '@/lib/cooking/recipes-server'
import {
  isCookingHost,
  isEtchHost,
  isStudyHost,
  isWritingHost,
} from '@/lib/study/hosts'
import { NAV_ENTRIES } from '@/lib/study/sections'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const host = (await headers()).get('host') ?? ''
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
 * One root route, five hosts: writing subdomains serve the Writing
 * series index, cooking subdomains the cooking hub, etch
 * subdomains the Etch home, study subdomains the study hub, main
 * hosts the homepage.
 */
export default async function Home() {
  const host = (await headers()).get('host') ?? ''
  if (isWritingHost(host)) {
    return <WritingIndex host={host} />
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
