import type { Metadata } from 'next'
import { Suspense } from 'react'
import StudyGate from '@/components/Study/StudyGate'
import { SectionFallback } from '@/components/Study/SectionFallback'
import MobileSection from '@/components/Study/MobileSection'
import { assertStudyHost } from '@/lib/study/host-guard'
import { sectionPageTitle, studyMetadata } from '@/lib/study/page-meta'
import { loadStudySection } from '@/lib/study/content-data'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}): Promise<Metadata> {
  return studyMetadata({
    title: sectionPageTitle('Mobile', await searchParams, (await loadStudySection('mobile')).units),
    description: 'Mobile development study plan, basics to advanced, both iOS and Android: lifecycle, UI, state and navigation, networking, persistence, offline sync, concurrency, performance, testing, release, and the cross-platform decision.',
    path: '/mobile',
  })
}

export default async function MobileStudyPage() {
  await assertStudyHost()
  const content = await loadStudySection('mobile')
  return (
    <StudyGate
      backHref="/"
      title="Mobile"
      intro={<p>Mobile development from basics to advanced — both iOS and Android in every unit, concepts first with platform specifics labeled. Normal and Accelerated plans, lecture videos in Short and Deep-dive tiers, flashcards, quiz, automatically judged logic exercises, and design practice you judge yourself against a scoring rubric. Units are coded M1–M11 in the text; each unit heading shows its code. Swift/Kotlin apps themselves are not judged: real app builds are unjudged local practice.</p>}
    >
      <Suspense fallback={<SectionFallback route="/mobile" />}><MobileSection content={content} /></Suspense>
    </StudyGate>
  )
}
