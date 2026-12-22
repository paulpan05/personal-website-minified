import type { Metadata } from 'next'
import { headers } from 'next/headers'
import Header from '@/components/Header/Header'
import About from '@/components/About/About'
import Experience from '@/components/Experience/Experience'
import HighlightedProjects from '@/components/HighlightedProjects/HighlightedProjects'
import StudyGate from '@/components/Study/StudyGate'
import StudyHub from '@/components/Study/StudyHub'
import { isStudyHost } from '@/lib/study/hosts'
import { SITE_NAME } from '@/lib/site'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const host = (await headers()).get('host') ?? ''
  if (isStudyHost(host.split(':')[0])) {
    return {
      title: `Study — ${SITE_NAME}`,
      description:
        'Private study hub: system design and data structures & algorithms.',
      robots: { index: false, follow: false },
    }
  }
  return {}
}

/**
 * One root route, two hosts: study subdomains serve the private hub,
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
            Two vetted-source sections with synced progress and judged
            practice. Pick a section to continue.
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
