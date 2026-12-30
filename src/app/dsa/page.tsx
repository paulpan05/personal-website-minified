import type { Metadata } from 'next'
import { Suspense } from 'react'
import StudyGate from '@/components/Study/StudyGate'
import { SectionFallback } from '@/components/Study/SectionFallback'
import DsaSection from '@/components/Study/DsaSection'
import { assertStudyHost } from '@/lib/study/host-guard'
import { sectionPageTitle } from '@/lib/study/learner-text'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}): Promise<Metadata> {
  return {
    title: sectionPageTitle('Data Structures & Algorithms', await searchParams),
    description: 'Data structures and algorithms study plan with automatically judged coding practice.',
    robots: { index: false, follow: false },
    alternates: { canonical: '/dsa' },
  }
}

export default async function DsaStudyPage() {
  await assertStudyHost()
  return (
    <StudyGate
      backHref="/"
      title="Data Structures & Algorithms"
      intro={<p>Curriculum from named sources (CLRS, Sedgewick & Wayne, MIT OpenCourseWare) with Normal and Accelerated plans, lecture videos in Short and Deep-dive tiers, flashcards, quiz, and original coding exercises judged automatically.</p>}
    >
      <Suspense fallback={<SectionFallback route="/dsa" />}><DsaSection /></Suspense>
    </StudyGate>
  )
}
