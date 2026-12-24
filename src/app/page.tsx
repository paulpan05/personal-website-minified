import type { Metadata } from 'next'
import { headers } from 'next/headers'
import Header from '@/components/Header/Header'
import About from '@/components/About/About'
import Experience from '@/components/Experience/Experience'
import HighlightedProjects from '@/components/HighlightedProjects/HighlightedProjects'
import StudyGate from '@/components/Study/StudyGate'
import StudyHub from '@/components/Study/StudyHub'
import { isStudyHost } from '@/lib/study/hosts'
import { NAV_ENTRIES } from '@/lib/study/sections'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const host = (await headers()).get('host') ?? ''
  if (isStudyHost(host.split(':')[0])) {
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
 * One root route, two hosts: study subdomains serve the study hub,
 * main hosts serve the homepage.
 */
export default async function Home() {
  const host = (await headers()).get('host') ?? ''
  if (isStudyHost(host.split(':')[0])) {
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
