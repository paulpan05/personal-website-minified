import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { LiteratureHome } from '@/components/Literature/LiteratureApp'
import { literatureHomeData } from '@/lib/literature/view'
import {
  LITERATURE_PREVIEW_HOME_ROUTE,
  isDevServingHost,
} from '@/lib/study/hosts'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Literature',
  description:
    "College-level literature across the world's traditions: close reading, form, theory, and criticism, with plans, flashcards, quiz, practice, and lectures.",
  robots: { index: false, follow: false },
}

/** Literature home on dev/preview hosts only; literature hosts serve it at `/`. */
export default async function Page() {
  const host = (await headers()).get('host') ?? ''
  if (!isDevServingHost(host)) notFound()
  return (
    <LiteratureHome
      homeHref={LITERATURE_PREVIEW_HOME_ROUTE}
      data={literatureHomeData()}
    />
  )
}
