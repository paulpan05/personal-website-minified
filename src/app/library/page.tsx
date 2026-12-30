import type { Metadata } from 'next'
import { Suspense } from 'react'
import StudyGate from '@/components/Study/StudyGate'
import { SectionFallback } from '@/components/Study/SectionFallback'
import LibrarySection from '@/components/Study/LibrarySection'
import { assertStudyHost } from '@/lib/study/host-guard'
import { sectionPageTitle } from '@/lib/study/learner-text'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}): Promise<Metadata> {
  return {
    title: sectionPageTitle('Language Library', await searchParams),
    description: 'Standard-library study per programming language: imports, constructions, calls, and internals, with reference tables.',
    robots: { index: false, follow: false },
    alternates: { canonical: '/library' },
  }
}

export default async function LibraryStudyPage() {
  await assertStudyHost()
  return (
    <StudyGate
      backHref="/"
      title="Language Library"
      intro={
        <p>
          Standard-library families for each programming language
          supported by the judge: imports, constructions, calls, and
          internal implementation. Sources are official documentation
          and standard references (for example cppreference and MDN);
          where a table describes implementation internals, it cites
          the implementation source and labels those rows
          implementation-specific. Guarantee labels apply to the
          reference-table rows; the surrounding prose (idiom, pitfalls,
          order semantics) is summarized from the listed sources and
          is not badged claim by claim. Each language has its own
          videos and reference table.
        </p>
      }
    >
      <Suspense fallback={<SectionFallback route="/library" />}>
        <LibrarySection />
      </Suspense>
    </StudyGate>
  )
}
